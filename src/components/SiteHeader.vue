<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { nav, brand, ui } from '../data/content'
import { asset } from '../data/assets'
import { languages, locale, setLocale, t } from '../i18n'

const scrolled = ref(false)
const open = ref(false)
const active = ref('')

let sectionObserver = null

function onScroll() {
  scrolled.value = window.scrollY > 12
}

function closeMenu() {
  open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)

  if ('IntersectionObserver' in window) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) active.value = entry.target.id
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    nav.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) sectionObserver.observe(el)
    })
  }
})

function onResize() {
  if (window.innerWidth > 1160 && open.value) open.value = false
}

watch(open, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  if (sectionObserver) sectionObserver.disconnect()
  document.body.style.overflow = ''
})

watch(locale, closeMenu)
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="container header__inner">
      <a class="brand" href="#top" @click="closeMenu">
        <img class="brand__mark" :src="asset(brand.mark)" alt="" width="36" height="36" />
        <span class="brand__text">
          <span class="brand__name">{{ brand.name }}</span>
          <span class="brand__tagline">{{ t(brand.tagline) }}</span>
        </span>
      </a>

      <nav
        id="primary-nav"
        class="nav"
        :class="{ 'is-open': open }"
        :aria-label="t(ui.navLabel)"
      >
        <a
          v-for="item in nav"
          :key="item.id"
          class="nav__link"
          :class="{ 'is-active': active === item.id }"
          :href="`#${item.id}`"
          @click="closeMenu"
        >
          {{ t(item.label) }}
        </a>
      </nav>

      <div class="header__actions">
        <div class="lang" role="group" :aria-label="t(ui.langLabel)">
          <button
            v-for="language in languages"
            :key="language.code"
            class="lang__btn"
            :class="{ 'is-active': locale === language.code }"
            type="button"



            :aria-pressed="locale === language.code"
            :title="language.title"
            @click="setLocale(language.code)"
          >
            {{ language.label }}
          </button>
        </div>

        <a class="btn btn--primary header__cta" href="#contact" @click="closeMenu">
          {{ t(ui.contactUs) }}
        </a>

        <button
          class="burger"
          type="button"
          :aria-expanded="open"
          aria-controls="primary-nav"
          @click="open = !open"
        >
          <span class="sr-only">{{ open ? t(ui.close) : t(ui.menu) }}</span>
          <span class="burger__box" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: saturate(140%) blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease);
}

.header.is-scrolled {
  border-bottom-color: var(--c-line);
  box-shadow: 0 6px 20px -18px rgba(34, 40, 45, 0.6);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: var(--header-h);
}

/* Brand ------------------------------------------------------------------ */
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
  min-width: 0;
}

.brand__mark {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  min-width: 0;
}

.brand__name {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--c-ink);
}

.brand__tagline {
  margin-top: 4px;
  font-size: 10px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--c-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Primary navigation ----------------------------------------------------- */
.nav {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-left: auto;
  min-width: 0;
}

.nav__link {
  position: relative;
  font-size: 14px;
  font-weight: 700;
  color: var(--c-slate);
  padding-block: 6px;
  white-space: nowrap;
  transition: color 0.2s var(--ease);
}

.nav__link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--c-orange);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease);
}

.nav__link:hover {
  color: var(--c-ink);
}

.nav__link:hover::after,
.nav__link.is-active::after {
  transform: scaleX(1);
}

.nav__link.is-active {
  color: var(--c-ink);
}

/* Actions ---------------------------------------------------------------- */
.header__actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: none;
  min-width: 0;
}

.lang {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--c-line);
  border-radius: 999px;
  background: #fff;
}

.lang__btn {
  border: 0;
  background: transparent;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: var(--c-muted);
  line-height: 1.4;
  transition: background-color 0.2s var(--ease), color 0.2s var(--ease);
}

.lang__btn.is-active {
  background: var(--c-ink);
  color: #fff;
}

.header__cta {
  padding: 10px 18px;
  font-size: 13px;
}

.burger {
  display: none;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--c-line);
  border-radius: var(--radius);
}

.burger__box {
  display: grid;
  gap: 4px;
  width: 18px;
}

.burger__box i {
  display: block;
  height: 2px;
  background: var(--c-ink);
  transition: transform 0.25s var(--ease), opacity 0.2s var(--ease);
}

.is-open .burger__box i:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.is-open .burger__box i:nth-child(2) {
  opacity: 0;
}

.is-open .burger__box i:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

/* Responsive ------------------------------------------------------------- */
/* 1280 px and up: full navigation + contact button */
/* Seven navigation items need the room: the tagline returns only on very wide screens. */
@media (max-width: 1599px) {
  .brand__tagline {
    display: none;
  }
}

@media (max-width: 1279px) {
  .header__cta {
    display: none;
  }
}

/* 1161–1279 px: inline navigation, slightly tighter */
@media (max-width: 1279px) and (min-width: 1161px) {
  .nav {
    gap: 14px;
  }

  .nav__link {
    font-size: 13px;
  }
}

/* 1160 px and below: burger + slide-down drawer */
@media (max-width: 1160px) {
  .burger {
    display: inline-flex;
  }

  .nav {
    position: fixed;
    inset: var(--header-h) 0 auto 0;
    display: grid;
    gap: 0;
    margin: 0;
    padding: 8px var(--gutter) 28px;
    background: #fff;
    border-bottom: 1px solid var(--c-line);
    box-shadow: var(--shadow-2);
    max-height: calc(100vh - var(--header-h));
    max-height: calc(100dvh - var(--header-h));
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    transform: translateY(-12px);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s var(--ease), transform 0.25s var(--ease), visibility 0.25s;
  }

  .nav.is-open {
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  .nav__link {
    padding-block: 15px;
    border-bottom: 1px solid var(--c-line-soft);
    font-size: 16px;
  }

  .nav__link::after {
    display: none;
  }

  .nav__link.is-active {
    color: var(--c-orange);
  }

  .lang__btn {
    min-height: 30px;
    padding-inline: 10px;
  }
}

/* Phones ---------------------------------------------------------------- */
@media (max-width: 560px) {
  .brand__tagline {
    display: none;
  }

  .brand__name {
    font-size: 16px;
    letter-spacing: 0.14em;
  }

  .header__inner {
    gap: 10px;
  }

  .header__actions {
    gap: 10px;
  }

  .burger {
    width: 40px;
    height: 40px;
  }
}

/* Small phones (iPhone SE / 320–420 px) ---------------------------------- */
@media (max-width: 420px) {
  .brand {
    gap: 8px;
  }

  .brand__mark {
    width: 30px;
    height: 30px;
  }

  .brand__name {
    font-size: 14px;
    letter-spacing: 0.06em;
  }

  .header__inner,
  .header__actions {
    gap: 8px;
  }

  .lang {
    padding: 2px;
  }

  .lang__btn {
    min-height: 28px;
    padding-inline: 7px;
    font-size: 11px;
  }

  .burger {
    width: 36px;
    height: 36px;
  }
}
</style>
