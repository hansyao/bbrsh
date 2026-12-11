<script setup>
import SectionHeading from './SectionHeading.vue'
import { principles } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section class="section principles">
    <div class="container principles__inner">
      <div class="principles__copy">
        <SectionHeading
          v-reveal
          :label="principles.eyebrow"
          :title="principles.title"
          :intro="principles.intro"
        />

        <ul class="principles__list">
          <li
            v-for="(item, i) in principles.items"
            :key="item.index"
            class="principle"
            v-reveal="{ delay: i * 80 }"
          >
            <span class="principle__index">{{ item.index }}</span>
            <div>
              <h3 class="principle__title">{{ t(item.title) }}</h3>
              <p class="principle__text">{{ t(item.text) }}</p>
            </div>
          </li>
        </ul>
      </div>

      <figure class="principles__figure" v-reveal="{ delay: 120 }">
        <img
          :src="asset(principles.image)"
          :alt="t(principles.imageAlt)"
          width="800"
          height="576"
          loading="lazy"
          decoding="async"
        />
      </figure>



    </div>
  </section>
</template>

<style scoped>
.principles__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 64px;
  align-items: center;
}

.principles__list {
  display: grid;
  margin-top: 40px;
  border-top: 1px solid var(--c-line);
}

.principle {
  display: flex;
  gap: 20px;
  padding: 22px 0;
  border-bottom: 1px solid var(--c-line);
}

.principle__index {
  flex: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--c-orange);
  padding-top: 4px;
}

.principle__title {
  font-size: 17px;
}

.principle__text {
  margin-top: 6px;
  font-size: 14px;
  color: var(--c-slate);
}

/* Figure ----------------------------------------------------------------- */
.principles__figure {
  position: relative;
  margin: 0;
  padding: 24px;
  background: #fff;
  border: 1px solid var(--c-line);
}

.principles__figure::before {
  content: "";
  position: absolute;
  top: -1px;
  left: -1px;
  width: 68px;
  height: 68px;
  border-top: 3px solid var(--c-orange);
  border-left: 3px solid var(--c-orange);
}

.principles__figure img {
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

@media (max-width: 980px) {
  .principles__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .principles__figure {
    order: -1;
    padding: 18px;
  }
}
</style>
