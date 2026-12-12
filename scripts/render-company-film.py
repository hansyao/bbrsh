"""Render the silent English company film locally (Python stdlib + FFmpeg).

Run: python3 scripts/render-company-film.py
Source photographs are from the website's PPT-derived image collection.
"""
import argparse
import base64
import json
import os
import subprocess
import tempfile
from functools import lru_cache
from pathlib import Path
from xml.sax.saxutils import escape
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / 'public/images'
OUTPUT = ROOT / 'public/videos'
NAME = 'barbara-company-film-en'
W, H, FPS = 1920, 1080, 25
INK, PAPER, ORANGE = '#18262b', '#f7f6f1', '#f26b1d'
MUTED, PALE = '#4b6068', '#b8c8c8'
SANS, MONO = 'Liberation Sans', 'DejaVu Sans Mono'

# In/out times, headers and burned-in captions are also used for the SRT.
SHOTS = [
    (5, 'COMPONENT STUDY', 'A machined aluminum connector fits inside a door or window frame.'),
    (6, 'APPLICATIONS', 'Our range spans architectural hardware, vehicle parts and solar carport systems.'),
    (7, 'MANUFACTURING', 'The Nantong JZ base brings aluminum extrusion and CNC machining together.'),
    (6, 'INSPECTION', 'We can check dimensions, corrosion resistance and fatigue performance.'),
    (6, 'PROJECT ENQUIRIES', 'Share your specifications and expected annual volume with our Shanghai export team.'),
]


def ff(*args, data=None):
    return subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y', *args],
                          input=data, check=True, stdout=subprocess.PIPE).stdout


def rect(x, y, w, h, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>'


def line(x1, y1, x2, y2, color, width=2):
    return f'<path d="M{x1},{y1} L{x2},{y2}" stroke="{color}" stroke-width="{width}" fill="none"/>'


def text(x, y, value, size, color=INK, bold=False, mono=False, anchor='start'):
    font = 'WenQuanYi Zen Hei' if any('\u3400' <= ch <= '\u9fff' for ch in value) else (MONO if mono else SANS)
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="{color}" '
            f'font-family="{font}" font-size="{size}" '
            f'font-weight="{"bold" if bold else "normal"}">{escape(value)}</text>')


@lru_cache(None)
def image_uri(name, crop):
    path = IMAGES / name
    if name == 'ppt:escalator':
        # Only use product details, never the third-party logos below them.
        if not crop:
            raise ValueError('Slide 8 requires a product crop')
        with ZipFile(ROOT / 'bbrsh.pptx') as deck:
            source = deck.read('ppt/media/image15.jpeg')
    else:
        source = None
    if crop:
        data = ff('-i', 'pipe:0' if source else str(path), '-vf', f'crop={crop}', '-frames:v', '1',
                  '-threads', '1', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1', data=source)
    else:
        data = path.read_bytes()
    mime = 'png' if crop or path.suffix == '.png' else 'jpeg'
    return f'data:image/{mime};base64,' + base64.b64encode(data).decode('ascii')


def photo(name, x, y, w, h, crop=None):
    return (f'<image x="{x}" y="{y}" width="{w}" height="{h}" '
            f'preserveAspectRatio="xMidYMid meet" xlink:href="{image_uri(name, crop)}"/>')


def plate(x, y, w, h, title):
    # Printed specimen plate: a white image field, registration marks and caption.
    marks = ''.join(line(px, y + 20, px, y + 32, '#93a1a1') +
                    line(px - 6, y + 26, px + 6, y + 26, '#93a1a1') for px in (x + 22, x + w - 22))
    return (rect(x, y, w, h, '#ffffff') + marks + rect(x, y + h - 56, w, 56, '#e9ede9') +
            rect(x + 18, y + h - 36, 5, 20, ORANGE) + text(x + 39, y + h - 18, title, 23, MUTED, mono=True))


def layout(i):
    dark = i in (0, 2, 4)
    fg, secondary, edge = ('#ffffff', PALE, '#405158') if dark else (INK, MUTED, '#c1cdca')
    bg = rect(0, 0, W, H, INK if dark else PAPER)
    bg += photo('brand-mark.png', 90, 50, 60, 60) + text(167, 96, 'BARBARA', 44, fg, True)
    bg += text(1824, 92, 'SHANGHAI  /  COMPANY PROFILE', 25, secondary, mono=True, anchor='end')
    bg += line(96, 137, 1824, 137, edge) + rect(96, 200, 45, 5, ORANGE)
    bg += text(158, 213, f'{i + 1:02d}   /   {SHOTS[i][1]}', 26, secondary, mono=True)
    # A five-chapter index shares the same baseline in every shot.
    bg += line(96, 884, 1824, 884, edge) + text(96, 1017, 'BARBARA   /   ALUMINUM COMPONENTS', 21, secondary, mono=True)
    for j in range(5):
        bg += rect(1512 + 65 * j, 1003, 52, 5, ORANGE if j == i else edge)

    copy, art = '', ''
    if i == 0:
        copy += text(90, 433, 'Inside a', 126, fg, True) + text(90, 558, 'window joint.', 126, fg, True)
        copy += text(98, 696, 'Door & window spigots', 44, secondary)
        art += plate(947, 252, 852, 550, 'FIG. 01   /   GLAZING CONNECTORS')
        art += photo('product-spigots.jpg', 1000, 305, 746, 176, '328:80:173:16')
        art += line(1014, 503, 1732, 503, '#dbe0dd')
        art += photo('product-spigots.jpg', 1016, 531, 710, 178, '300:80:176:108')
    elif i == 1:
        copy += text(91, 349, 'Beyond the window frame.', 96, fg, True)
        for j, (label, file, crop) in enumerate([
            ('Door hardware', 'product-hardware.jpg', '350:230:28:16'),
            ('Vehicle components', 'product-vehicle-parts.jpg', '380:202:13:39'),
            ('Solar carports', 'product-solar-parts.jpg', None),
        ]):
            x = 96 + j * 582
            art += plate(x, 407, 554, 381, f'0{j + 1}   /   {label.upper()}')
            art += photo(file, x + 39, 452, 476, 244, crop)
    elif i == 2:
        copy += text(90, 393, 'Made in', 114, fg, True) + text(90, 508, 'Nantong.', 114, fg, True)
        copy += rect(97, 587, 96, 5, ORANGE) + text(94, 699, '150,000 m²', 84, fg, True)
        copy += text(98, 754, 'JZ manufacturing site', 35, secondary)
        art += plate(868, 240, 931, 303, '01   /   ALUMINUM EXTRUSION')
        art += photo('capability-extrusion.jpg', 915, 266, 834, 201, '398:107:60:153')
        art += plate(868, 567, 931, 263, '02   /   CNC MACHINING')
        art += photo('capability-cnc.jpg', 950, 585, 770, 171, '206:198:53:32')
    elif i == 3:
        copy += text(91, 344, 'How we test.', 104, fg, True)
        for j, label in enumerate(('Dimensional checks', 'Salt spray testing', 'Dynamic fatigue testing')):
            y = 480 + 118 * j
            copy += text(98, y, f'0{j + 1}', 28, MUTED, mono=True) + text(184, y, label, 50, INK, True)
            copy += line(98, y + 38, 795, y + 38, edge)
        art += plate(893, 347, 906, 464, 'FIG. 04   /   INSPECTION EQUIPMENT')
        art += photo('capability-testing.jpg', 940, 382, 810, 345)
    else:
        copy += text(90, 415, 'Send us your', 112, fg, True) + text(90, 531, 'part drawings.', 112, fg, True)
        copy += text(98, 637, 'Steve Zhang   /   Export enquiries', 35, secondary)
        copy += text(93, 730, 'steve.zhang@bbrsh.com', 69, fg, True) + rect(98, 761, 788, 5, ORANGE)
        art += rect(1178, 277, 618, 473, '#23363b')
        art += photo('brand-mark.png', 1357, 321, 260, 260)
        art += text(1487, 633, 'BARBARA', 62, fg, True, anchor='middle')
        art += text(1487, 696, 'Shanghai Barbara Co., Ltd.', 36, secondary, anchor='middle')
    copy += text(96, 951, SHOTS[i][2], 40, fg)
    return bg, art, copy


def render_layer(tmp, name, markup):
    svg, png = tmp / f'{name}.svg', tmp / f'{name}.png'
    svg.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" '
                   f'xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}">'
                   + markup + '</svg>', encoding='utf-8')
    ff('-i', str(svg), '-frames:v', '1', '-pix_fmt', 'rgba', '-threads', '1', str(png))
    return str(png)


def render_shot(tmp, i, duration, layers, hold=False):
    inputs = []
    for n, markup in enumerate(layers):
        inputs.extend(['-framerate', str(FPS), '-i', render_layer(tmp, f'{i}-{n}', markup)])
    # Decode each static plate once. Move the artwork independently of the
    # subtitles; hold the final enquiry card still once the entrance settles.
    repeat = f'loop=loop={duration * FPS - 1}:size=1:start=0,setpts=N/({FPS}*TB)'
    drift = '' if hold else f'-8*t/{duration}'
    graph = (f'[0:v]format=yuv420p,{repeat}[bg];'
             f'[1:v]format=yuva420p,{repeat},fade=in:st=0:d=0.28:alpha=1[art];'
             f'[2:v]format=yuva420p,{repeat},fade=in:st=0:d=0.24:alpha=1[type];'
             f"[bg][art]overlay=x='30*pow(max(0,1-t/0.48),3){drift}':y=0[base];"
             "[base][type]overlay=x=0:y='12*pow(max(0,1-t/0.38),3)',setsar=1[out]")
    ff(*inputs, '-filter_complex_threads', '2', '-filter_complex', graph, '-map', '[out]',
       '-frames:v', str(duration * FPS), '-an', '-c:v', 'libx264', '-threads', '4',
       '-profile:v', 'high', '-level:v', '4.0', '-pix_fmt', 'yuv420p',
       '-preset', 'fast', '-crf', '17', str(tmp / f'shot-{i}.mp4'))


def timestamp(seconds):
    return f'{seconds // 3600:02d}:{seconds // 60 % 60:02d}:{seconds % 60:02d},000'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--seconds', type=int, choices=(30, 60), default=30)
    parser.add_argument('--lang', choices=('en', 'zh'), default='en')
    args = parser.parse_args()
    seconds = args.seconds
    if args.lang == 'zh' and seconds != 60:
        parser.error('Use --seconds 60 for the Mandarin edition')
    if seconds == 60:
        from film_minute import CUES, CUTS, compose
        cues = [(duration, caption) for duration, caption in CUES]
        if args.lang == 'zh':
            from film_zh import CAPTIONS
            cues = [(duration, caption) for (duration, _), caption in zip(CUES, CAPTIONS, strict=True)]
        cuts = [duration for _, duration, _ in CUTS]
        def layers_for(i):
            return compose(i, rect, line, text, photo, plate, args.lang)
        name = f'barbara-company-film-{args.lang}-60s'
    else:
        cues = [(duration, caption) for duration, _, caption in SHOTS]
        cuts = [duration for duration, _ in cues]
        layers_for = layout
        name = NAME
    if sum(cuts) != seconds or sum(t for t, _ in cues) != seconds:
        raise ValueError('Picture or caption timeline has the wrong length')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=OUTPUT) as directory:
        tmp = Path(directory)
        for i, duration in enumerate(cuts):
            print(f'Rendering {name}: cut {i + 1}/{len(cuts)}', flush=True)
            render_shot(tmp, i, duration, layers_for(i), hold=i == len(cuts)-1)
        manifest = tmp / 'shots.txt'
        manifest.write_text(''.join(f"file 'shot-{i}.mp4'\n" for i in range(len(cuts))))
        mp4 = tmp / (name + '.mp4')
        ff('-f', 'concat', '-i', str(manifest), '-c:v', 'copy', '-an', '-movflags', '+faststart',
           '-metadata', 'title=' + ('BARBARA｜铝制件与五金解决方案' if args.lang == 'zh' else
                                    'BARBARA | Aluminum components and hardware'), str(mp4))
        probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams',
                          '-show_format', '-of', 'json', str(mp4)]))
        stream, = probe['streams']
        total = sum(cuts)
        if not (stream['codec_name'] == 'h264' and stream['width'] == W and stream['height'] == H
                and stream['pix_fmt'] == 'yuv420p' and int(stream['nb_frames']) == total * FPS
                and float(probe['format']['duration']) == total):
            raise RuntimeError('Unexpected video format, frame count or running time')
        subs, cursor = [], 0
        for i, (duration, caption) in enumerate(cues, start=1):
            subs.append(f'{i}\n{timestamp(cursor)} --> {timestamp(cursor + duration)}\n{caption}\n')
            cursor += duration
        srt = tmp / (name + '.srt')
        srt.write_text('\n'.join(subs), encoding='utf-8')
        poster = tmp / (name + '.jpg')
        ff('-ss', '8' if seconds == 60 else '2', '-i', str(mp4), '-frames:v', '1', '-q:v', '2', str(poster))
        for final in (srt, poster, mp4):
            os.replace(final, OUTPUT / final.name)
    print(OUTPUT / (name + '.mp4'))


if __name__ == '__main__':
    main()