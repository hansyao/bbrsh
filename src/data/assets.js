/**
 * Resolve a path inside /public so the site keeps working when dist/ is
 * deployed under a sub-directory (vite `base: './'`).
 */
const base = import.meta.env.BASE_URL || '/'

export function asset(path) {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return base.replace(/\/$/, '/') + String(path).replace(/^\//, '')
}
