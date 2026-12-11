<script setup>
import SectionHeading from './SectionHeading.vue'
import GrowthChart from './GrowthChart.vue'
import { growth } from '../data/content'
import { locale, t } from '../i18n'
</script>

<template>
  <section class="section growth">
    <div class="container growth__inner">
      <div class="growth__copy">
        <SectionHeading
          v-reveal
          :label="growth.eyebrow"
          :title="growth.title"
          :intro="growth.intro"
        />

        <div class="growth__highlights" v-reveal="{ delay: 100 }">
          <div v-for="item in growth.highlights" :key="item.value" class="highlight">
            <strong class="highlight__value">{{ item.value }}</strong>
            <span class="highlight__label">{{ t(item.label) }}</span>
          </div>
        </div>

        <p class="growth__note" v-reveal>{{ t(growth.note) }}</p>
      </div>

      <div class="growth__chart" v-reveal="{ delay: 60 }">
        <GrowthChart
          :data="growth.revenue"
          :benchmark="growth.benchmark"
          :title="t(growth.chartTitle)"
          :caption="locale === 'zh' ? '单位：百万美元' : 'US$ millions'"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.growth__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 56px;
  align-items: center;
}

.growth__highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 36px;
}

.highlight {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 22px 24px;
  background: var(--c-bg);
  border-left: 3px solid var(--c-orange);
}

.highlight__value {
  font-size: clamp(24px, 2.6vw, 32px);
  font-weight: 700;
  color: var(--c-ink);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.highlight__label {
  font-size: 13px;
  color: var(--c-slate);
  line-height: 1.45;
}

.growth__note {
  margin-top: 16px;
  font-size: 12px;
  color: var(--c-muted);
}

@media (max-width: 1020px) {
  .growth__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .growth__chart {
    order: 2;
  }
}

@media (max-width: 520px) {
  .growth__highlights {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

