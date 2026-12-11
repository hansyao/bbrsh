<script setup>
import { computed } from 'vue'
import { asset } from '../data/assets'
import { t } from '../i18n'
import { products } from '../data/content'

const props = defineProps({
  product: { type: Object, required: true },
  index: { type: Number, default: 0 }
})

const hasImage = computed(() => Boolean(props.product.image))
const fitClass = computed(() =>
  props.product.fit === 'cover' ? 'card__media--cover' : 'card__media--contain'
)
const number = computed(() => String(props.index + 1).padStart(2, '0'))
</script>

<template>
  <article class="card">
    <div class="card__media" :class="fitClass">
      <img
        v-if="hasImage"
        :src="asset(product.image)"
        :alt="t(product.alt)"
        loading="lazy"
        decoding="async"
      />
      <span v-else class="card__icon-wrap">
        <img class="card__icon" :src="asset(product.icon)" alt="" width="56" height="56" />
      </span>
      <span class="card__number">{{ number }}</span>
    </div>

    <div class="card__body">
      <h3 class="card__title">{{ t(product.title) }}</h3>
      <p class="card__desc">{{ t(product.desc) }}</p>

      <div v-if="product.process" class="card__block">
        <p class="card__label">{{ t(products.processLabel) }}</p>
        <ol class="card__process">
          <li v-for="(step, i) in product.process" :key="i" class="card__step">
            <span class="card__step-index">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="card__step-name">{{ t(step) }}</span>
          </li>
        </ol>
      </div>

      <ul v-else-if="product.bullets" class="card__list">
        <li v-for="(item, i) in product.bullets" :key="i" class="card__list-item">
          {{ t(item) }}
        </li>
      </ul>
    </div>
  </article>
</template>


<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
  border: 1px solid var(--c-line);
  transition: transform 0.28s var(--ease), border-color 0.28s var(--ease),
    box-shadow 0.28s var(--ease);
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--c-orange);
  box-shadow: var(--shadow-2);
}

@media (hover: none) {
  .card:hover {
    transform: none;
    border-color: var(--c-line);
    box-shadow: none;
  }
}

/* Media ------------------------------------------------------------------ */
.card__media {
  position: relative;
  aspect-ratio: 16 / 10;
  background: #fbfbfc;
  border-bottom: 1px solid var(--c-line-soft);
  overflow: hidden;
}

.card__media img {
  width: 100%;
  height: 100%;
  transition: transform 0.5s var(--ease);
}

.card__media--cover img {
  object-fit: cover;
}

.card__media--contain img {
  object-fit: contain;
  padding: 10px;
}

.card:hover .card__media--cover img {
  transform: scale(1.04);
}

.card__icon-wrap {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: repeating-linear-gradient(-45deg, #fff, #fff 9px, #f7f8fa 9px, #f7f8fa 18px);
}

.card__media .card__icon {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.card__number {
  position: absolute;
  top: 12px;
  left: 12px;
  min-width: 30px;
  padding: 3px 7px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--c-line);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-slate);
  text-align: center;
}

/* Body ------------------------------------------------------------------- */
.card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 24px 26px;
}

.card__title {
  font-size: 18px;
  line-height: 1.32;
}

.card__desc {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--c-slate);
}

.card__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-orange);
  margin-bottom: 12px;
}

.card__block {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--c-line-soft);
}

/* Bullet list ------------------------------------------------------------ */
.card__list {
  display: grid;
  gap: 7px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--c-line-soft);
}

.card__list-item {
  position: relative;
  padding-left: 16px;
  font-size: 13px;
  color: var(--c-slate);
  line-height: 1.5;
}

.card__list-item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 6px;
  height: 6px;
  background: var(--c-orange);
  border-radius: 1px;
}

/* Process flow ----------------------------------------------------------- */
.card__process {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card__step {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px 4px 6px;
  background: var(--c-bg);
  border: 1px solid var(--c-line-soft);
  font-size: 12px;
  color: var(--c-slate);
  line-height: 1.4;
}

.card__step-index {
  font-size: 9px;
  font-weight: 700;
  color: var(--c-orange);
}

@media (max-width: 520px) {
  .card__body {
    padding: 18px 18px 22px;
  }
}
</style>
