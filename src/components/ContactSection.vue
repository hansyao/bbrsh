<script setup>
import SectionHeading from './SectionHeading.vue'
import { contact, ui } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section id="contact" class="section section--muted contact">
    <div class="container">
      <SectionHeading
        v-reveal
        index="07"
        :label="contact.eyebrow"
        :title="contact.title"
        :intro="contact.intro"
        wide
      />

      <div class="contact__grid">
        <div class="contact__details" v-reveal>
          <p class="contact__company">{{ t(contact.company) }}</p>

          <ul class="contact__rows">
            <li v-for="row in contact.rows" :key="row.label.en" class="contact__row">
              <span class="contact__icon">
                <img :src="asset(row.icon)" alt="" width="20" height="20" />
              </span>
              <div class="contact__row-body">
                <span class="contact__row-label">{{ t(row.label) }}</span>
                <a
                  v-if="row.href"
                  class="contact__row-value contact__row-value--link"
                  :href="row.href"
                  :target="row.href.startsWith('http') ? '_blank' : undefined"
                  :rel="row.href.startsWith('http') ? 'noopener' : undefined"
                >{{ t(row.value) }}</a>
                <span v-else class="contact__row-value">{{ t(row.value) }}</span>
              </div>
            </li>
          </ul>

          <a class="btn btn--primary contact__cta" href="mailto:steve.zhang@bbrsh.com">
            {{ t(ui.contactUs) }}
            <span class="btn__arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <article class="contact__card" v-reveal="{ delay: 90 }">
          <figure class="contact__media">
            <img
              :src="asset(contact.card.image)"
              :alt="t(contact.card.imageAlt)"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div class="contact__card-body">
            <p class="contact__card-eyebrow">{{ t(contact.card.eyebrow) }}</p>
            <h3 class="contact__card-title">{{ t(contact.card.title) }}</h3>
            <p class="contact__card-text">{{ t(contact.card.text) }}</p>
          </div>
        </article>



      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 48px;
  margin-top: 48px;
  align-items: start;
}

.contact__company {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-ink);
}

.contact__rows {
  display: grid;
  margin-top: 20px;
  border-top: 1px solid var(--c-line);
}

.contact__row {
  display: flex;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid var(--c-line);
}

.contact__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  background: #fff;
  border: 1px solid var(--c-line);
}

.contact__icon img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.contact__row-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.contact__row-label {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-muted);
  font-weight: 700;
}

.contact__row-value {
  font-size: 16px;
  color: var(--c-ink);
  line-height: 1.45;
  word-break: break-word;
}

.contact__row-value--link {
  border-bottom: 1px solid transparent;
  transition: color 0.2s var(--ease), border-color 0.2s var(--ease);
}

.contact__row-value--link:hover {
  color: var(--c-orange);
  border-bottom-color: var(--c-orange);
}

.contact__cta {
  margin-top: 28px;
}

/* Card ------------------------------------------------------------------- */
.contact__card {
  background: #fff;
  border: 1px solid var(--c-line);
}

.contact__media {
  position: relative;
  margin: 0;
  height: 232px;
  overflow: hidden;
}

.contact__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
}

.contact__card-body {
  padding: 26px 28px 30px;
  background: var(--c-ink);
  color: #b3bac2;
}

.contact__card-eyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-orange);
}

.contact__card-title {
  margin-top: 12px;
  color: #fff;
  font-size: 20px;
  line-height: 1.35;
}

.contact__card-text {
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.7;
  color: #b3bac2;
}

@media (max-width: 940px) {
  .contact__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}

@media (max-width: 520px) {
  .contact__row {
    padding: 14px 0;
  }

  .contact__cta {
    width: 100%;
  }
}
</style>
