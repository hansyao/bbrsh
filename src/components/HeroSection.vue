<script setup>
import { hero, ui } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__glow" aria-hidden="true"></div>

    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="eyebrow">{{ t(hero.eyebrow) }}</p>
        <h1 class="hero__title">{{ t(hero.title) }}</h1>
        <p class="hero__lead">{{ t(hero.lead) }}</p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#products">
            {{ t(ui.viewProducts) }}
            <span class="btn__arrow" aria-hidden="true">→</span>
          </a>
          <a class="btn btn--ghost" href="#contact">{{ t(ui.contactUs) }}</a>
        </div>
      </div>

      <div class="hero__visual">
        <span class="hero__rule" aria-hidden="true"></span>
        <figure class="hero__figure">
          <img
            :src="asset(hero.image)"
            :alt="t(hero.imageAlt)"
            width="512"
            height="576"
            loading="eager"
            decoding="async"
          />
        </figure>
        <div class="hero__badge">
          <strong class="hero__badge-value">{{ hero.highlight.value }}</strong>
          <span class="hero__badge-label">{{ t(hero.highlight.label) }}</span>
          <em class="hero__badge-note">{{ t(hero.highlight.note) }}</em>
        </div>
      </div>
    </div>

    <div class="container">
      <dl class="hero__stats">
        <div v-for="stat in hero.stats" :key="stat.value" class="hero__stat">
          <dt class="hero__stat-label">{{ t(stat.label) }}</dt>
          <dd class="hero__stat-value">{{ stat.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding-top: calc(var(--header-h) + 64px);
  padding-bottom: 56px;
  background: linear-gradient(180deg, #ffffff 0%, #ffffff 62%, var(--c-bg) 100%);
  overflow: hidden;
}

.hero__glow {
  position: absolute;
  top: -180px;
  right: -160px;
  width: 620px;
  height: 620px;
  background: radial-gradient(circle, rgba(242, 107, 29, 0.14), transparent 66%);
  pointer-events: none;
}

.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 64px;
  align-items: center;
}

.hero__copy {
  max-width: 620px;
}

.hero__title {
  margin-top: 20px;
  font-size: clamp(32px, 4.2vw, 54px);
  letter-spacing: -0.025em;
  line-height: 1.08;
}

.hero__lead {
  margin-top: 22px;
  font-size: 17px;
  line-height: 1.72;
  color: var(--c-slate);
  max-width: 60ch;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

/* Visual ----------------------------------------------------------------- */
.hero__visual {
  position: relative;
  padding: 18px 18px 0 0;
}

.hero__rule {
  position: absolute;
  top: 0;
  right: 0;
  width: 108px;
  height: 108px;
  border-top: 3px solid var(--c-orange);
  border-right: 3px solid var(--c-orange);
}

.hero__figure {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: 2px;
  aspect-ratio: 5 / 5.9;
  background: var(--c-bg);
  box-shadow: var(--shadow-2);
}

.hero__figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__figure::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(34, 40, 45, 0.04) 0%, rgba(34, 40, 45, 0.22) 100%);
  pointer-events: none;
}

.hero__badge {
  position: absolute;
  left: -26px;
  bottom: 34px;
  display: grid;
  gap: 2px;
  padding: 18px 22px;
  background: #fff;
  border-left: 3px solid var(--c-orange);
  box-shadow: var(--shadow-2);
  max-width: 240px;
}

.hero__badge-value {
  font-size: 28px;
  line-height: 1.1;
  color: var(--c-ink);
  letter-spacing: -0.02em;
}

.hero__badge-label {
  font-size: 13px;
  color: var(--c-slate);
}

.hero__badge-note {
  font-size: 12px;
  font-style: normal;
  color: var(--c-orange);
  font-weight: 700;
}

/* Stats ------------------------------------------------------------------ */
.hero__stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: 56px 0 0;
  padding: 0;
  background: var(--c-line);
  border: 1px solid var(--c-line);
}

.hero__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
  padding: 22px 24px;
  background: #fff;
}

.hero__stat-label {
  font-size: 13px;
  color: var(--c-slate);
  line-height: 1.45;
}

.hero__stat-value {
  margin: 0;
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 700;
  color: var(--c-ink);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

/* Responsive ------------------------------------------------------------- */
@media (max-width: 980px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }

  .hero__copy {
    max-width: none;
  }

  .hero__visual {
    max-width: 420px;
    padding: 14px 14px 0 0;
  }

  .hero__badge {
    left: -16px;
  }

  .hero__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 44px;
  }
}

@media (max-width: 520px) {
  .hero {
    padding-top: calc(var(--header-h) + 40px);
  }

  .hero__visual {
    max-width: none;
  }

  .hero__badge {
    left: 0;
    bottom: 16px;
    padding: 14px 16px;
  }

  .hero__stat {
    padding: 16px;
  }
}
</style>

