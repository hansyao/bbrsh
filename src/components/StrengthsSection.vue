<script setup>
import SectionHeading from './SectionHeading.vue'
import { capabilities } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'

const tags = [
  { en: 'Die casting', zh: '压铸' },
  { en: 'Precision machining', zh: '精密加工' },
  { en: 'Laser cutting', zh: '激光切割' },
  { en: 'Stamping', zh: '冲压' },
  { en: 'Laboratory testing', zh: '实验室检测' }
]
</script>

<template>
  <section id="capabilities" class="section strengths">
    <div class="container">
      <div class="strengths__head">
        <SectionHeading
          v-reveal
          index="04"
          :label="capabilities.eyebrow"
          :title="capabilities.title"
          :intro="capabilities.intro"
          wide
        />
        <ul class="strengths__tags" v-reveal="{ delay: 90 }">
          <li v-for="tag in tags" :key="tag.en" class="chip">{{ t(tag) }}</li>
        </ul>
      </div>

      <div class="strengths__grid">
        <article
          v-for="(item, i) in capabilities.items"
          :key="item.title.en"
          class="strength"
          v-reveal="{ delay: (i % 3) * 80 }"
        >
          <figure class="strength__media">
            <img
              :src="asset(item.image)"
              :alt="t(item.alt)"
              loading="lazy"
              decoding="async"
            />
            <span class="strength__index">{{ String(i + 1).padStart(2, '0') }}</span>
          </figure>
          <div class="strength__body">
            <h3 class="strength__title">{{ t(item.title) }}</h3>
            <p class="strength__label">{{ t(capabilities.cardLabel) }}</p>
            <ul class="strength__list">
              <li v-for="(point, p) in item.points" :key="p" class="strength__point">
                {{ t(point) }}
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>



</template>

<style scoped>
.strengths__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.strengths__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 6px;
}

.strengths__tags .chip {
  background: var(--c-bg);
  border-color: var(--c-line-soft);
  font-size: 12px;
}

.strengths__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px;
  margin-top: 44px;
}

.strength {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--c-line);
  transition: border-color 0.28s var(--ease), box-shadow 0.28s var(--ease),
    transform 0.28s var(--ease);
}

.strength:nth-child(4),
.strength:nth-child(5) {
  grid-column: span 3;
}

.strength:hover {
  transform: translateY(-3px);
  border-color: var(--c-orange);
  box-shadow: var(--shadow-2);
}

.strength__media {
  position: relative;
  margin: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--c-bg);
}

.strength__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease);
}

.strength:hover .strength__media img {
  transform: scale(1.03);
}

.strength__index {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 3px 8px;
  background: rgba(34, 40, 45, 0.82);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.strength__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 20px 22px 24px;
}

.strength__title {
  font-size: 17px;
}

.strength__label {
  margin-top: 14px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--c-muted);
}

.strength__list {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}

.strength__point {
  position: relative;
  padding-left: 15px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--c-slate);
}

.strength__point::before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  width: 5px;
  height: 1px;
  background: var(--c-orange);
}

@media (max-width: 1080px) {
  .strength,
  .strength:nth-child(4),
  .strength:nth-child(5) {
    grid-column: span 3;
  }
}

@media (max-width: 720px) {
  .strength,
  .strength:nth-child(4),
  .strength:nth-child(5) {
    grid-column: span 6;
  }
}
@media (hover: none) {
  .strength:hover {
    transform: none;
    border-color: var(--c-line);
    box-shadow: none;
  }

  .strength:hover .strength__media img {
    transform: none;
  }
}
</style>
