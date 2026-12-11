<script setup>
import SectionHeading from './SectionHeading.vue'
import { footprint } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section id="global" class="section footprint">
    <div class="container">
      <SectionHeading
        v-reveal
        index="06"
        :label="footprint.eyebrow"
        :title="footprint.title"
        :intro="footprint.intro"
        wide
      />

      <div class="footprint__grid">
        <figure class="footprint__map" v-reveal>
          <img
            :src="asset(footprint.map)"
            :alt="t(footprint.mapAlt)"
            width="1824"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div class="footprint__markets" v-reveal="{ delay: 90 }">
          <p class="footprint__label">{{ t(footprint.countriesLabel) }}</p>
          <ul class="footprint__countries">
            <li v-for="country in footprint.countries" :key="country.en" class="country">
              {{ t(country) }}
            </li>
          </ul>
        </div>
      </div>

      <div class="base" v-reveal>
        <figure class="base__media">
          <img
            :src="asset(footprint.workshopImage)"
            :alt="t(footprint.workshopAlt)"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div class="base__body">
          <p class="base__label">{{ t(footprint.baseLabel) }}</p>
          <dl class="base__stats">
            <div v-for="stat in footprint.baseStats" :key="stat.value" class="base__stat">
              <dt>{{ t(stat.label) }}</dt>
              <dd>{{ stat.value }}</dd>
            </div>
          </dl>
        </div>
      </div>



    </div>
  </section>
</template>

<style scoped>
.footprint__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 40px;
  align-items: start;
  margin-top: 44px;
}

.footprint__map {
  margin: 0;
  padding: 12px;
  border: 1px solid var(--c-line);
  background: #fff;
}

.footprint__map img {
  width: 100%;
  height: auto;
}

.footprint__markets {
  padding-top: 6px;
}

.footprint__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-muted);
}

.footprint__countries {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.country {
  position: relative;
  padding: 6px 12px 6px 22px;
  border: 1px solid var(--c-line);
  background: var(--c-bg);
  font-size: 13px;
  color: var(--c-slate);
  line-height: 1.4;
  transition: border-color 0.2s var(--ease), background-color 0.2s var(--ease);
}

.country::before {
  content: "";
  position: absolute;
  left: 10px;
  top: 50%;
  width: 5px;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 50%;
  background: var(--c-orange);
}

.country:hover {
  border-color: var(--c-orange);
  background: #fff;
}

/* Manufacturing base ----------------------------------------------------- */
.base {
  margin-top: 40px;
  border: 1px solid var(--c-line);
  background: #fff;
}

.base__media {
  position: relative;
  margin: 0;
  height: 176px;
  overflow: hidden;
}

.base__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

.base__media::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(34, 40, 45, 0.6) 0%, rgba(34, 40, 45, 0.06) 70%);
}

.base__body {
  padding: 26px 30px 30px;
}

.base__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-orange);
}

.base__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 18px 0 0;
}

.base__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
  padding-left: 16px;
  border-left: 2px solid var(--c-line);
}

.base__stat dt {
  font-size: 13px;
  color: var(--c-slate);
  line-height: 1.45;
}

.base__stat dd {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 700;
  color: var(--c-ink);
  letter-spacing: -0.02em;
  line-height: 1.15;
}

@media (max-width: 980px) {
  .footprint__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}

@media (max-width: 640px) {
  .base__stats {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .base__media {
    height: 130px;
  }

  .base__body {
    padding: 20px 20px 24px;
  }
}
@media (hover: none) {
  .country:hover {
    border-color: var(--c-line);
    background: var(--c-bg);
  }
}
</style>
