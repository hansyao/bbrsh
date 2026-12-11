import { ref, watch } from 'vue'

const STORAGE_KEY = 'bbrsh.locale'
const SUPPORTED = ['en', 'zh']

function readInitialLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED.includes(saved)) return saved
    const browser = (navigator.language || '').toLowerCase()
    if (browser.startsWith('zh')) return 'zh'
  } catch (error) {
    /* localStorage may be unavailable (private mode / file://) */
  }
  return 'en'
}

/** Current UI language: 'en' | 'zh' */
export const locale = ref(readInitialLocale())

export const languages = [
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'zh', label: '中文', title: '简体中文' }
]

watch(
  locale,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch (error) {
      /* ignore */
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = value === 'zh' ? 'zh-CN' : 'en'
    }
  },
  { immediate: true }
)

export function setLocale(value) {
  if (SUPPORTED.includes(value)) locale.value = value
}

/**
 * Resolve a bilingual field.
 * Accepts either a plain string or an object shaped { en, zh }.
 */
export function t(value) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string') return value
  return value[locale.value] ?? value.en ?? ''
}
