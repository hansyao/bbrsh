<script setup>
import { computed, ref, watch } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { film } from '../data/content'
import { asset } from '../data/assets'
import { locale, t } from '../i18n'

const version = computed(
  () => film.versions.find((item) => item.lang === locale.value) ?? film.versions[0]
)

const player = ref(null)
const resume = ref(null)

// Runs before the re-render, so the position is captured from the current file.
watch(locale, () => {
  const video = player.value
  if (!video) return
  resume.value = { time: video.currentTime, playing: !video.paused && !video.ended }
})

function continuePlayback() {
  const video = player.value
  const state = resume.value
  if (!video || !state) return
  const end = Number.isFinite(video.duration) ? Math.max(0, video.duration - 0.25) : state.time
  video.currentTime = Math.min(state.time, end)
  if (state.playing) video.play().catch(() => {})
  resume.value = null
}
</script>

<template>
  <section id="film" class="section film">
    <div class="container">
      <div class="film__head">
        <SectionHeading
          v-reveal
          :label="film.eyebrow"
          :title="film.title"
          :intro="film.intro"
          wide
        />
        <p class="film__tag" v-reveal="{ delay: 80 }">
          <span class="film__tag-dot" aria-hidden="true"></span>
          {{ t(version.narration) }} · {{ t(film.duration) }}
        </p>
      </div>

      <figure class="film__frame" v-reveal>
        <video
          ref="player"
          class="film__video"
          :src="asset(version.src)"
          :poster="asset(version.poster)"
          controls
          playsinline
          preload="none"
          :aria-label="t(film.playerLabel)"
          @loadedmetadata="continuePlayback"
        ></video>
        <figcaption class="film__meta">
          <span>{{ t(film.note) }}</span>
          <span class="film__links">
            <a class="film__link" :href="asset(version.src)" download>{{ t(film.download) }}</a>
            <a class="film__link" :href="asset(version.subtitles)" download>
              {{ t(film.subtitlesLabel) }}
            </a>
          </span>
        </figcaption>
      </figure>

      <p class="film__hint">{{ t(film.switchHint) }}</p>
    </div>
  </section>
</template>

<style scoped>
.film {
  background: var(--c-ink);
  color: #b3bac2;
}

.film :deep(.section-title) {
  color: #fff;
}

.film :deep(.section-intro) {
  color: #b3bac2;
}

.film :deep(.heading__sep) {
  color: #4c545d;
}

.film__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.film__tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 15px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #c9cfd6;
  white-space: nowrap;
}

.film__tag-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--c-orange);
}

.film__frame {
  margin: 40px 0 0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #0d1416;
}

.film__video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0d1416;
}

.film__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 13px;
  line-height: 1.5;
  color: #96a0aa;
}

.film__links {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 18px;
}

.film__link {
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 2px;
  transition: color 0.2s var(--ease), border-color 0.2s var(--ease);
}

.film__link:hover {
  color: var(--c-orange);
  border-color: var(--c-orange);
}

.film__hint {
  margin-top: 14px;
  font-size: 12px;
  color: #7c858e;
}

@media (max-width: 560px) {
  .film__tag {
    white-space: normal;
    font-size: 11px;
    letter-spacing: 0.06em;
  }

  .film__frame {
    margin-top: 28px;
  }

  .film__meta {
    padding: 14px 16px;
  }

  .film__links {
    gap: 12px;
  }
}
</style>
