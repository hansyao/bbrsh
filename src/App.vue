<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import FilmSection from './components/FilmSection.vue'
import VisionSection from './components/VisionSection.vue'
import PrinciplesSection from './components/PrinciplesSection.vue'
import GrowthSection from './components/GrowthSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import StrengthsSection from './components/StrengthsSection.vue'
import QualitySection from './components/QualitySection.vue'
import FootprintSection from './components/FootprintSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { ui } from './data/content'
import { t } from './i18n'

const showTop = ref(false)

function onScroll() {
  showTop.value = window.scrollY > 880
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t(ui.skip) }}</a>

  <SiteHeader />

  <main id="main">
    <HeroSection />
    <AboutSection />
    <FilmSection />
    <VisionSection />
    <PrinciplesSection />
    <GrowthSection />
    <ProductsSection />
    <StrengthsSection />
    <QualitySection />
    <FootprintSection />
    <ContactSection />
  </main>

  <SiteFooter />

  <a
    class="to-top"
    :class="{ 'is-visible': showTop }"
    href="#top"
    :aria-label="t(ui.toTop)"
    :tabindex="showTop ? 0 : -1"
  >
    <span aria-hidden="true">↑</span>
  </a>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 90;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  background: var(--c-ink);
  color: #fff;
  font-size: 16px;
  border-radius: 50%;
  box-shadow: var(--shadow-2);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease),
    background-color 0.2s var(--ease), visibility 0.25s;
}

.to-top.is-visible {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.to-top:hover {
  background: var(--c-orange);
}

@media (max-width: 560px) {
  .to-top {
    right: 14px;
    bottom: 14px;
    width: 38px;
    height: 38px;
  }
}
</style>
