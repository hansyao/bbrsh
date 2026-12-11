<script setup>
import SectionHeading from './SectionHeading.vue'
import { about } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="about__head">
        <SectionHeading
          v-reveal
          index="01"
          :label="about.eyebrow"
          :title="about.title"
        />
        <div class="about__body" v-reveal="{ delay: 80 }">
          <p v-for="(paragraph, i) in about.paragraphs" :key="i" class="about__paragraph">
            {{ t(paragraph) }}
          </p>
        </div>
      </div>

      <div class="structure" v-reveal>
        <article class="structure__base">
          <img class="structure__icon" :src="asset('images/icons/factory.png')" alt="" width="44" height="44" />
          <p class="structure__kicker">{{ t(about.structure.baseLabel) }}</p>
          <h3 class="structure__title">{{ t(about.structure.base) }}</h3>
          <dl class="structure__facts">
            <div v-for="fact in about.structure.baseFacts" :key="fact.value" class="structure__fact">
              <dt>{{ t(fact.label) }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
        </article>

        <div class="structure__connector" aria-hidden="true">
          <span class="structure__line"></span>
          <span class="structure__dot"></span>
        </div>

        <div class="structure__arms">
          <p class="structure__kicker">{{ t(about.structure.armsLabel) }}</p>
          <ul class="structure__arm-list">
            <li v-for="(arm, i) in about.structure.arms" :key="i" class="structure__arm">
              <span class="structure__arm-index">0{{ i + 1 }}</span>
              <div>
                <h4 class="structure__arm-name">{{ t(arm.name) }}</h4>
                <p class="structure__arm-scope">{{ t(arm.scope) }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>




      <p class="structure__note" v-reveal>{{ t(about.structure.note) }}</p>
    </div>
  </section>
</template>

<style scoped>
.about__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: start;
}

.about__body {
  display: grid;
  gap: 18px;
  padding-top: 8px;
}

.about__paragraph {
  font-size: 16px;
  line-height: 1.78;
}

.about__paragraph:first-child {
  font-size: 17px;
  color: var(--c-ink);
}

/* Corporate structure ---------------------------------------------------- */
.structure {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) 92px minmax(0, 1fr);
  align-items: stretch;
  margin-top: 56px;
}

.structure__base {
  padding: 30px 32px;
  border: 1px solid var(--c-line);
  border-top: 3px solid var(--c-orange);
  background: #fff;
}

.structure__icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.structure__kicker {
  margin-top: 18px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-orange);
}

.structure__title {
  margin-top: 8px;
  font-size: 20px;
  line-height: 1.35;
  max-width: 28ch;
}

.structure__facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin: 26px 0 0;
  padding-top: 22px;
  border-top: 1px solid var(--c-line-soft);
}

.structure__fact {
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
}

.structure__fact dt {
  font-size: 11px;
  line-height: 1.4;
  color: var(--c-muted);
}

.structure__fact dd {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--c-ink);
  letter-spacing: -0.01em;
}

.structure__connector {
  position: relative;
  display: grid;
  place-items: center;
}

.structure__line {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, var(--c-line), var(--c-orange));
}

.structure__line::after {
  content: "";
  display: block;
  width: 100%;
  height: 1px;
}

.structure__dot {
  position: absolute;
  right: -5px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--c-orange);
}

.structure__arms {
  padding: 30px 32px;
  border: 1px solid var(--c-line);
  background: var(--c-bg);
}

.structure__arms .structure__kicker {
  margin-top: 0;
}

.structure__arm-list {
  display: grid;
  gap: 14px;
  margin-top: 18px;
}

.structure__arm {
  display: flex;
  gap: 16px;
  padding: 18px 20px;
  background: #fff;
  border-left: 3px solid var(--c-line);
  transition: border-color 0.25s var(--ease);
}

.structure__arm:hover {
  border-left-color: var(--c-orange);
}

.structure__arm-index {
  font-size: 12px;
  font-weight: 700;
  color: var(--c-orange);
  letter-spacing: 0.08em;
  padding-top: 3px;
}

.structure__arm-name {
  font-size: 16px;
  line-height: 1.35;
}

.structure__arm-scope {
  margin-top: 4px;
  font-size: 13px;
  color: var(--c-slate);
}

.structure__note {
  margin-top: 16px;
  font-size: 13px;
  color: var(--c-muted);
}

/* Responsive ------------------------------------------------------------- */
@media (max-width: 980px) {
  .about__head {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .structure {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }

  .structure__connector {
    height: 42px;
    place-items: start center;
  }

  .structure__line {
    width: 1px;
    height: 100%;
    background: linear-gradient(180deg, var(--c-line), var(--c-orange));
  }

  .structure__dot {
    right: auto;
    bottom: 0;
  }
}

@media (max-width: 620px) {
  .structure__base,
  .structure__arms {
    padding: 22px;
  }

  .structure__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (hover: none) {
  .structure__arm:hover {
    border-left-color: var(--c-line);
  }
}
</style>
