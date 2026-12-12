"""Add local neural narration and an original instrumental score to the English film.

Render-only dependency: kokoro-onnx==0.6.1 (not required by the website build).
Pass the Kokoro v1.0 ONNX model and voice bank as --model and --voices.
"""
import argparse
import os
import re
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro


VIDEOS = Path(__file__).resolve().parents[1] / 'public/videos'
BASE = 'barbara-company-film-en'
RATE = 24000
VOICE = 'af_heart'


def read_cues(base=BASE, lang='en'):
    def timestamp(s):
        h, m, sec, ms = map(int, re.split('[:,]', s))
        return h * 3600 + m * 60 + sec + ms / 1000

    cues = []
    for block in (VIDEOS / (base + '.srt')).read_text(encoding='utf-8').strip().split('\n\n'):
        _, timing, *lines = block.splitlines()
        start, end = map(timestamp, timing.split(' --> '))
        if end <= start or (cues and start < cues[-1][1]):
            raise ValueError(f'Overlapping or invalid subtitle: {timing}')
        cues.append((start, end, ('' if lang == 'zh' else ' ').join(lines)))
    return cues


def narrate(tts, text, budget, mandarin=None):
    # Change pronunciation only, not the wording of the on-screen captions.
    if mandarin is not None:
        phones, _ = mandarin(text)
        voice = 'zf_xiaoxiao'
        if not phones.strip() or set(phones) - set(tts.tokenizer.vocab):
            raise ValueError(f'Unrecognized Mandarin phonemes in: {text}')
    else:
        text = text.replace('JZ', 'Jay Zee').replace('CNC', 'C N C').replace('HongBang', 'Hong Bang')
        phones = tts.tokenizer.phonemize(text, 'en-us')
        voice = VOICE
        if 'Nantong' in text:
            phones = phones.replace(tts.tokenizer.phonemize('Nantong', 'en-us'), 'nɑnˈtʊŋ')
    speed = 0.97
    for _ in range(4):
        samples, sr = tts.create(phones, voice=voice, speed=speed, is_phonemes=True)
        if sr != RATE or not np.isfinite(samples).all() or np.max(abs(samples)) < .01:
            raise ValueError('Unexpected speech synthesis result')
        duration = len(samples) / sr
        if duration <= budget:
            # A gentle envelope prevents waveform discontinuities at the edits.
            n = min(sr // 100, len(samples) // 2)
            samples[:n] *= np.linspace(0, 1, n)
            samples[-n:] *= np.linspace(1, 0, n)
            return samples
        speed = max(speed + .04, speed * duration / budget * 1.025)
        if speed > 1.25:
            break
    raise ValueError(f'Line does not fit naturally in {budget:.2f}s: {text}')


def score(seconds):
    """A 96 bpm instrumental bed; resolve on the last bar of either edit."""
    music = np.zeros((round(seconds * RATE), 2), np.float32)
    beat = 60 / 96

    def note(start, duration, midi, gain, pan, kind):
        left = round(start * RATE)
        n = min(round(duration * RATE), len(music) - left)
        if n <= 0:
            return
        t = np.arange(n) / RATE
        ph = 2 * np.pi * 440 * 2 ** ((midi - 69) / 12) * t
        if kind == 'keys':
            tone = np.sin(ph + .7 * np.exp(-4*t) * np.sin(2*ph)) + .13*np.sin(2*ph)
            envelope = (1 - np.exp(-38*t)) * np.exp(-1.6*t)
        elif kind == 'bass':
            tone = np.sin(ph) + .18*np.sin(2*ph)
            envelope = (1 - np.exp(-25*t)) * np.exp(-2.2*t)
        else:
            tone = np.sin(2*np.pi*(52*t + 1.8*(1-np.exp(-30*t))))
            envelope = (1 - np.exp(-180*t)) * np.exp(-20*t)
        signal = gain * tone * envelope * np.clip((duration - t) / .09, 0, 1)
        music[left:left+n] += signal[:, None] * np.array([np.cos(pan), np.sin(pan)])

    changes = [(38, (54, 57, 61, 64)), (37, (52, 57, 59, 64)),
               (35, (54, 57, 59, 62)), (31, (50, 54, 57, 59))]
    bars = round(seconds / (4 * beat))
    for bar in range(bars):
        bass, chord = changes[bar % 4 if bar < bars - 1 else 0]
        at = 4 * bar * beat
        for j, pitch in enumerate(chord):
            note(at + .019*j, beat*4, pitch, .047, .46 + .21*j, 'keys')
        note(at, beat*1.9, bass, .09, np.pi/4, 'bass')
        if bars == 24 and 7 <= bar < 17:
            # A high, quiet answering figure connects the step line to the factory.
            note(at + beat*3.5, .8, chord[1]+12, .019, .38, 'keys')
        if bar != bars - 1:
            note(at + beat*2.5, beat*1.3, bass+12, .036, np.pi/4, 'bass')
            for b, j in ((.75, 2), (1.5, 1), (2.75, 3)):
                note(at + b*beat, .65, chord[j]+12, .025, .8 + .17*(j-2), 'keys')
            for b in (0, 2):
                note(at + b*beat, .26, 0, .055, np.pi/4, 'pulse')
    t = np.arange(len(music)) / RATE
    music *= (np.clip(t/.55, 0, 1) * np.clip((seconds-t)/1.2, 0, 1))[:, None]
    return music


def save_wav(path, audio):
    with wave.open(str(path), 'wb') as w:
        w.setparams((1 if audio.ndim == 1 else audio.shape[1], 2, RATE, 0, 'NONE', ''))
        w.writeframes((np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model', type=Path, required=True)
    parser.add_argument('--voices', type=Path, required=True)
    parser.add_argument('--seconds', type=int, choices=(30, 60), default=30)
    parser.add_argument('--lang', choices=('en', 'zh'), default='en')
    parser.add_argument('--preview', type=Path, help='Render only the opening sentence to this WAV')
    args = parser.parse_args()
    mandarin = None
    if args.lang == 'zh':
        if args.seconds != 60:
            parser.error('Use --seconds 60 for the Mandarin edition')
        from misaki.zh import ZHG2P
        mandarin = ZHG2P()  # Neutral v1.0 Mandarin frontend for the v1.0 voice bank.
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 3
    opts.inter_op_num_threads = 1
    session = ort.InferenceSession(str(args.model), opts, providers=['CPUExecutionProvider'])
    tts = Kokoro.from_session(session, str(args.voices))
    base = f'barbara-company-film-{args.lang}' + ('-60s' if args.seconds == 60 else '')
    cues = read_cues(base, args.lang)
    seconds = cues[-1][1]
    if seconds != args.seconds:
        raise ValueError('Subtitle duration does not match the requested edit')
    speech = np.zeros(round(seconds * RATE), np.float32)
    music = score(seconds) if not args.preview else None
    for i, (start, end, text) in enumerate(cues):
        begin = start + (.4 if not i else .22)
        line = narrate(tts, text, end - begin - (.78 if i == len(cues)-1 else .15), mandarin)
        print(f'{begin:.2f}–{begin + len(line)/RATE:.2f}s  {text}', flush=True)
        if args.preview:
            save_wav(args.preview, line)
            return
        left = round(RATE * begin)
        rms = np.sqrt(np.mean(line**2))
        speech[left:left+len(line)] = line * min(.95 / np.max(abs(line)), .14 / rms)
        # Lower the score just before each line and let it rise after the line.
        t = np.arange(len(music)) / RATE
        duck = np.minimum(np.clip((t-begin+.15)/.15, 0, 1),
                          np.clip((begin+len(line)/RATE+.38-t)/.38, 0, 1))
        music *= (1-.55*duck)[:, None]
    mix = 1.35 * music + speech[:, None]
    with tempfile.TemporaryDirectory(dir=VIDEOS) as temp:
        wav = Path(temp) / 'mix.wav'
        mp4 = Path(temp) / (base + '-voiced.mp4')
        save_wav(wav, mix / max(1, np.max(abs(mix))/.97))
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(VIDEOS / (base+'.mp4')),
                        '-i', str(wav), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy',
                        '-af', 'loudnorm=I=-16:TP=-1.5:LRA=7,aformat=sample_rates=48000:channel_layouts=stereo', '-c:a', 'aac',
                        '-b:a', '192k', '-metadata:s:a:0', 'language=' + ('zho' if args.lang == 'zh' else 'eng'),
                        '-movflags', '+faststart',
                        str(mp4)], check=True)
        os.replace(mp4, VIDEOS / mp4.name)
        print(VIDEOS / mp4.name)


if __name__ == '__main__':
    main()