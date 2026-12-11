<script setup>
import SectionHeading from './SectionHeading.vue'
import { vision } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section id="vision" class="section section--muted vision">
    <div class="container">
      <SectionHeading
        v-reveal
        index="02"
        :label="vision.eyebrow"
        :title="vision.title"
        wide
      />

      <div class="vision__statements">
        <article class="statement" v-reveal>
          <p class="statement__label">{{ t(vision.vision.label) }}</p>
          <p class="statement__text">{{ t(vision.vision.text) }}</p>
        </article>
        <article class="statement statement--accent" v-reveal="{ delay: 90 }">
          <p class="statement__label">{{ t(vision.mission.label) }}</p>
          <p class="statement__text">{{ t(vision.mission.text) }}</p>
        </article>
      </div>

      <div class="focus">
        <p class="focus__label" v-reveal>{{ t(vision.focusLabel) }}</p>
        <ul class="focus__grid">
          <li
            v-for="(item, i) in vision.focus"
            :key="item.title.en"
            class="focus__item"
            v-reveal="{ delay: i * 70 }"
          >
            <img class="focus__icon" :src="asset(item.icon)" alt="" width="34" height="34" />
            <h3 class="focus__title">{{ t(item.title) }}</h3>
            <p class="focus__text">{{ t(item.text) }}</p>
          </li>
        </ul>
      </div>
    </div>



  </section>
</template>

<style scoped>
.vision__statements {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin-top: 48px;
  background: var(--c-line);
  border: 1px solid var(--c-line);
}

.statement {
  padding: 36px 34px;
  background: #fff;
}

.statement--accent {
  background: #fff;
  box-shadow: inset 0 3px 0 var(--c-orange);
}

.statement__label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-orange);
}

.statement__text {
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.8;
  color: var(--c-slate);
}

.statement__text :deep(em) {
  font-style: normal;
}

/* Focus areas ------------------------------------------------------------ */
.focus {
  margin-top: 56px;
}

.focus__label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-muted);
}

.focus__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
  margin-top: 20px;
}

.focus__item {
  padding: 24px 20px 26px;
  background: #fff;
  border: 1px solid var(--c-line);
  transition: transform 0.25s var(--ease), border-color 0.25s var(--ease),
    box-shadow 0.25s var(--ease);
}

.focus__item:hover {
  transform: translateY(-4px);
  border-color: var(--c-orange);
  box-shadow: var(--shadow-1);
}

.focus__icon {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.focus__title {
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.focus__text {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--c-slate);
}

@media (max-width: 1080px) {
  .focus__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .vision__statements {
    grid-template-columns: minmax(0, 1fr);
  }

  .statement {
    padding: 26px 24px;
  }
}

@media (max-width: 620px) {
  .focus__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .focus__item {
    padding: 20px 16px 22px;
  }

  .focus__item:last-child {
    grid-column: span 2;
  }
}

@media (max-width: 420px) {
  .focus__item {
    padding: 16px 13px 18px;
  }

  .focus__icon {
    width: 30px;
    height: 30px;
  }

  .focus__title {
    margin-top: 12px;
    font-size: 14px;
  }

  .focus__text {
    font-size: 12px;
  }
}
@media (hover: none) {
  .focus__item:hover {
    transform: none;
    border-color: var(--c-line);
    box-shadow: none;
  }
}
</style>
