/**
 * Content / asset sanity check — run with `npm run verify`.
 *
 * 1. Every image or video referenced in src/data/content.js or index.html must exist in public/.
 * 2. Every bilingual field must be a complete { en, zh } pair (no missing translations).
 */
import fs from 'node:fs'
import path from 'node:path'
import * as content from '../src/data/content.js'

const root = path.resolve(import.meta.dirname, '..')
const problems = []

function walk(value, trail) {
  if (typeof value === 'string') return
  if (Array.isArray(value)) {
    value.forEach((item, index) => walk(item, `${trail}[${index}]`))
    return
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.includes('en') || keys.includes('zh')) {
      const en = value.en
      const zh = value.zh
      if (typeof en !== 'string' || !en.trim()) problems.push(`missing "en" at ${trail}`)
      if (typeof zh !== 'string' || !zh.trim()) problems.push(`missing "zh" at ${trail}`)
    }
    keys.forEach((key) => walk(value[key], `${trail}.${key}`))
  }
}

walk(content, 'content')

const referenced = new Set()
const serialised = JSON.stringify(content)
for (const match of serialised.matchAll(/(?:images|videos)\/[A-Za-z0-9_/.-]+/g)) referenced.add(match[0])

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
for (const match of indexHtml.matchAll(/(?:images|videos)\/[A-Za-z0-9_/.-]+/g)) referenced.add(match[0])

for (const rel of referenced) {
  if (!fs.existsSync(path.join(root, 'public', rel))) problems.push(`missing asset: public/${rel}`)
}

const distDir = path.join(root, 'dist')
if (fs.existsSync(distDir)) {
  for (const rel of referenced) {
    if (!fs.existsSync(path.join(distDir, rel))) problems.push(`not copied to build: dist/${rel}`)
  }
}

console.log(`checked ${referenced.size} asset references and ${Object.keys(content).length} content groups`)

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`)
  problems.forEach((problem) => console.error(` - ${problem}`))
  process.exitCode = 1
} else {
  console.log('all checks passed ✔')
}
