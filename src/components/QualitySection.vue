<script setup>
import SectionHeading from './SectionHeading.vue'
import { quality } from '../data/content'
import { t } from '../i18n'
</script>

<template>
  <section id="quality" class="section quality">
    <div class="container">
      <SectionHeading
        v-reveal
        index="05"
        :label="quality.eyebrow"
        :title="quality.title"
        :intro="quality.intro"
        wide
      />

      <div class="flow">
        <article
          v-for="(column, i) in quality.columns"
          :key="column.label.en"
          class="flow__card"
          v-reveal="{ delay: i * 90 }"
        >
          <div class="flow__head">
            <span class="flow__index">0{{ i + 1 }}</span>
            <h3 class="flow__title">{{ t(column.label) }}</h3>
          </div>
          <ul class="flow__list">
            <li v-for="(item, j) in column.items" :key="j" class="flow__item">
              {{ t(item) }}
            </li>
          </ul>
          <span v-if="i < quality.columns.length - 1" class="flow__arrow" aria-hidden="true">
            <i></i>
          </span>
        </article>
      </div>

      <p class="quality__partner" v-reveal>{{ t(quality.partnerNote) }}</p>

      <div class="kpis" v-reveal>
        <p class="kpis__label">{{ t(quality.kpiLabel) }}</p>
        <ul class="kpis__list">
          <li v-for="kpi in quality.kpis" :key="kpi" class="kpi">{{ kpi }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quality {
  background: var(--c-ink);
  color: #c9cfd6;
}

.quality :deep(.section-title) {
  color: #fff;
}

.quality :deep(.section-intro) {
  color: #b3bac2;
}

.quality :deep(.heading__sep) {
  color: #4c545d;
}

/* Flow ------------------------------------------------------------------- */
.flow {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;
}

.flow__card {
  position: relative;
  padding: 26px 26px 28px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: background-color 0.25s var(--ease), border-color 0.25s var(--ease);
}

.flow__card:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(242, 107, 29, 0.55);
}

.flow__head {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.flow__index {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--c-orange);
}

.flow__title {
  color: #fff;
  font-size: 19px;
}

.flow__list {
  display: grid;
  gap: 8px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.flow__item {
  position: relative;
  padding-left: 16px;
  font-size: 14px;
  color: #c9cfd6;
}

.flow__item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 9px;
  width: 6px;
  height: 1px;
  background: var(--c-orange);
}

.flow__arrow {
  position: absolute;
  top: 50%;
  right: -14px;
  transform: translateY(-50%);
  z-index: 2;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--c-orange);
}

.flow__arrow i {
  display: block;
  width: 8px;
  height: 8px;
  margin-left: -3px;
  border-top: 2px solid #fff;
  border-right: 2px solid #fff;
  transform: rotate(45deg);
}

.quality__partner {
  margin-top: 22px;
  max-width: 78ch;
  font-size: 13px;
  color: #96a0aa;
}

/* KPIs ------------------------------------------------------------------- */
.kpis {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 28px;
  margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.kpis__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #96a0aa;
}

.kpis__list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.kpi {
  padding: 10px 22px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #fff;
  background: rgba(255, 255, 255, 0.03);
}

@media (max-width: 980px) {
  .flow {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .flow__arrow {
    top: auto;
    bottom: -14px;
    right: 50%;
    transform: translateX(50%) rotate(90deg);
  }
}
@media (hover: none) {
  .flow__card:hover {
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.12);
  }
}
</style>

