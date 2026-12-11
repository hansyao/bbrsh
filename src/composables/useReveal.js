/**
 * v-reveal — fades elements in the first time they enter the viewport.
 * Usage:  <div v-reveal>…</div>  or  <div v-reveal="{ delay: 120 }">…</div>
 * A single shared IntersectionObserver keeps this cheap on long pages.
 */
let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  )
  return observer
}

export default {
  mounted(el, binding) {
    const options = binding.value || {}
    el.setAttribute('data-reveal', '')
    if (options.delay) el.style.transitionDelay = `${options.delay}ms`

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof window === 'undefined' || !('IntersectionObserver' in window) || reduced) {
      el.classList.add('is-visible')
      return
    }

    getObserver().observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  }
}
