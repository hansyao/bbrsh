<script setup>
import SectionHeading from './SectionHeading.vue'
import ProductCard from './ProductCard.vue'
import { products } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'

const featured = products.featured
</script>

<template>
  <section id="products" class="section section--muted products">
    <div class="container">
      <SectionHeading
        v-reveal
        index="03"
        :label="products.eyebrow"
        :title="products.title"
        :intro="products.intro"
        wide
      />

      <div class="products__grid">
        <ProductCard
          v-for="(item, i) in products.items"
          :key="item.id"
          v-reveal="{ delay: (i % 3) * 80 }"
          :product="item"
          :index="i"
          :class="{ 'products__card--wide': i === products.items.length - 1 }"
        />
      </div>

      <article class="featured" v-reveal>
        <figure class="featured__media">
          <img
            :src="asset(featured.image)"
            :alt="t(featured.alt)"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="featured__caption">{{ t(featured.imageCaption) }}</figcaption>
        </figure>

        <div class="featured__body">
          <p class="featured__eyebrow">{{ t(featured.eyebrow) }}</p>
          <h3 class="featured__title">{{ t(featured.title) }}</h3>
          <p class="featured__desc">{{ t(featured.desc) }}</p>

          <div class="featured__specs">
            <p class="featured__label">{{ t(products.specLabel) }}</p>
            <dl class="featured__spec-grid">
              <div v-for="spec in featured.specs" :key="spec.label.en" class="featured__spec">
                <dt>{{ t(spec.label) }}</dt>
                <dd>{{ t(spec.value) }}</dd>
              </div>
            </dl>

            <div class="featured__standards">
              <p class="featured__sublabel">{{ t(featured.standards.label) }}</p>
              <ul class="featured__chips">
                <li v-for="standard in featured.standards.list" :key="standard" class="chip">
                  {{ standard }}
                </li>
              </ul>
            </div>
          </div>

          <div class="featured__benefits">
            <p class="featured__label">{{ t(products.benefitsLabel) }}</p>
            <ul class="featured__benefit-list">
              <li v-for="(benefit, i) in featured.benefits" :key="i" class="featured__benefit">
                {{ t(benefit) }}
              </li>
            </ul>
          </div>
        </div>



      </article>
    </div>
  </section>
</template>

<style scoped>
.products__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 48px;
}

/* Featured solution ------------------------------------------------------ */
.featured {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: 0;
  margin-top: 24px;
  background: #fff;
  border: 1px solid var(--c-line);
}

.featured__media {
  margin: 0;
  padding: 28px 28px 22px;
  background: #fbfbfc;
  border-right: 1px solid var(--c-line-soft);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.featured__media img {
  width: 100%;
  height: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.featured__caption {
  font-size: 12px;
  line-height: 1.55;
  color: var(--c-muted);
  padding-top: 14px;
  border-top: 1px solid var(--c-line);
}

.featured__body {
  padding: 34px 38px 38px;
}

.featured__eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-orange);
}

.featured__eyebrow::before {
  content: "";
  width: 20px;
  height: 2px;
  background: currentColor;
}

.featured__title {
  margin-top: 12px;
  font-size: clamp(22px, 2.4vw, 28px);
}

.featured__desc {
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--c-slate);
  max-width: 62ch;
}

.featured__specs {
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--c-line-soft);
}

.featured__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-muted);
  margin-bottom: 14px;
}

.featured__spec-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 24px;
  margin: 0;
}

.featured__spec {
  padding-left: 12px;
  border-left: 2px solid var(--c-orange-100);
  min-width: 0;
}

.featured__spec dt {
  font-size: 11px;
  color: var(--c-muted);
  line-height: 1.4;
}

.featured__spec dd {
  margin: 3px 0 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--c-ink);
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.featured__standards {
  margin-top: 20px;
}

.featured__sublabel {
  font-size: 11px;
  color: var(--c-slate);
  font-weight: 700;
  margin-bottom: 10px;
}

.featured__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.featured__chips .chip {
  font-size: 11px;
  padding: 4px 10px;
  background: var(--c-bg);
  border-color: var(--c-line-soft);
}

.featured__benefits {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--c-line-soft);
}

.featured__benefit-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 22px;
}

.featured__benefit {
  position: relative;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--c-slate);
}

.featured__benefit::before {
  content: "✓";
  position: absolute;
  left: 0;
  top: 0;
  color: var(--c-orange);
  font-size: 12px;
  font-weight: 700;
}

/* Responsive ------------------------------------------------------------- */
@media (max-width: 1080px) {
  .products__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .products__card--wide {
    grid-column: span 2;
  }

  .featured {
    grid-template-columns: minmax(0, 1fr);
  }

  .featured__media {
    border-right: 0;
    border-bottom: 1px solid var(--c-line-soft);
    padding: 22px;
  }

  .featured__body {
    padding: 26px 24px 30px;
  }
}

@media (max-width: 700px) {
  .products__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .products__card--wide {
    grid-column: auto;
  }

  .featured__spec-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .featured__benefit-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 480px) {
  .featured__spec-grid {
    gap: 14px 16px;
  }

  .featured__spec dd {
    font-size: 13px;
  }

  .featured__chips .chip {
    font-size: 10px;
    padding: 4px 8px;
  }
}
</style>
