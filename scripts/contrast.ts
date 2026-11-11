/**
 * Computes WCAG 2.2 contrast for every text and background pair the site uses, reading the colour
 * tokens from src/styles/globals.css, and writes docs/contrast.md.
 *
 *   npx tsx scripts/contrast.ts          writes the report; exits 1 when a text pair is under 4.5:1
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')

type RGB = [number, number, number]

const hex = (h: string): RGB => {
  const v = h.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as RGB
}

/** Blend a colour with an alpha over a background, as the browser does. */
const over = (fg: RGB, alpha: number, bg: RGB): RGB =>
  fg.map((c, i) => c * alpha + (bg[i] ?? 0) * (1 - alpha)) as RGB

const lum = ([r, g, b]: RGB): number => {
  const f = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

export const ratio = (a: RGB, b: RGB): number => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

// Read the tokens from the stylesheet, so the report can never drift from the palette
function tokens(): Record<string, RGB> {
  const css = readFileSync(path.join(ROOT, 'src', 'styles', 'globals.css'), 'utf8')
  const out: Record<string, RGB> = {}
  for (const m of css.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6});/g)) {
    out[m[1] ?? ''] = hex(m[2] ?? '#000000')
  }
  // --line is rgb(30 26 23 / 0.28) over the page; treated as ink at that alpha
  const line = /--line:\s*rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/.exec(css)
  if (line) out['line-alpha'] = [Number(line[1]), Number(line[2]), Number(line[3])]
  return out
}

interface Pair {
  use: string
  fg: string
  fgAlpha?: number
  bg: string
  bgAlpha?: number
  bgOver?: string // a background that the bgAlpha layer sits on
  minimum: 4.5 | 3
}

const t = tokens()
const need = (name: string): RGB => {
  const v = t[name]
  if (!v) throw new Error(`token --${name} not found in globals.css`)
  return v
}

const PAIRS: Pair[] = [
  { use: 'Body text, headings', fg: 'ink', bg: 'paper', minimum: 4.5 },
  { use: 'Muted body text, notes', fg: 'ink-muted', bg: 'paper', minimum: 4.5 },
  { use: 'Muted text on card surfaces', fg: 'ink-muted', bg: 'surface', minimum: 4.5 },
  { use: 'Ember text: script lines, text links', fg: 'ember-deep', bg: 'paper', minimum: 4.5 },
  { use: 'Ember text on card surfaces', fg: 'ember-deep', bg: 'surface', minimum: 4.5 },
  { use: '"Open now" label', fg: 'olive', bg: 'paper', minimum: 4.5 },
  { use: 'Form error messages', fg: 'maroon', bg: 'paper', minimum: 4.5 },
  { use: 'Primary button label', fg: 'paper', bg: 'ink', minimum: 4.5 },
  {
    use: 'Dietary badge label',
    fg: 'olive',
    bg: 'surface',
    bgAlpha: 0.15,
    bgOver: 'surface',
    minimum: 4.5,
  },
  {
    use: 'Status notice text',
    fg: 'ink',
    bg: 'rose',
    bgAlpha: 0.4,
    bgOver: 'surface',
    minimum: 4.5,
  },
  {
    use: 'Lightbox caption (paper at 70% on ink)',
    fg: 'paper',
    fgAlpha: 0.7,
    bg: 'ink',
    bgAlpha: 0.95,
    bgOver: 'paper',
    minimum: 4.5,
  },
  { use: 'Focus ring against the page', fg: 'ink', bg: 'paper', minimum: 3 },
  { use: 'Input border against the field', fg: 'ink', fgAlpha: 0.6, bg: 'surface', minimum: 3 },
  {
    use: 'Outline button border against the page',
    fg: 'ink',
    fgAlpha: 0.6,
    bg: 'paper',
    minimum: 3,
  },
]

// Brand ember is for shapes only: about 2.7:1 on cream, below the 3:1 text-free threshold for text
const EMBER_NOTE = 'brand ember (#D9793A) is for shapes and decoration only'

function compute(p: Pair) {
  let bg = need(p.bg)
  if (p.bgAlpha !== undefined && p.bgOver) bg = over(need(p.bg), p.bgAlpha, need(p.bgOver))
  let fg = need(p.fg)
  if (p.fgAlpha !== undefined) fg = over(fg, p.fgAlpha, bg)
  return ratio(fg, bg)
}

function main() {
  const rows = PAIRS.map((p) => {
    const r = compute(p)
    return { ...p, ratio: r, pass: r >= p.minimum }
  })
  const hexOf = (c: RGB) =>
    '#' +
    c
      .map((v) => Math.round(v).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()

  const lines = [
    '# Contrast',
    '',
    'Every text and background pair the site uses, computed from the tokens in `src/styles/globals.css` by',
    '`scripts/contrast.ts`. Text needs 4.5:1 (WCAG 2.2 AA, normal text); UI boundaries and focus rings need 3:1.',
    'Alpha layers are blended over the surface they sit on, the way the browser draws them.',
    '',
    '| Use | Text | Background | Ratio | Needs | Result |',
    '| --- | --- | --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.use} | ${r.fg}${r.fgAlpha ? ` at ${r.fgAlpha * 100}%` : ''} | ${r.bg}${r.bgAlpha ? ` at ${r.bgAlpha * 100}% over ${r.bgOver}` : ''} | ${r.ratio.toFixed(2)}:1 | ${r.minimum}:1 | ${r.pass ? 'pass' : '**fail**'} |`,
    ),
    '',
    `Note: ${EMBER_NOTE}. On cream it reaches about 2.7:1, so it never carries text.`,
    '',
    '## Tokens',
    '',
    ...Object.entries(t)
      .filter(([k]) => k !== 'line-alpha')
      .map(([k, v]) => `- \`--${k}\`: ${hexOf(v)}`),
    '',
  ]
  writeFileSync(path.join(ROOT, 'docs', 'contrast.md'), lines.join('\n'))
  const failing = rows.filter((r) => !r.pass)
  for (const r of rows) console.log(`${r.pass ? 'pass' : 'FAIL'} ${r.ratio.toFixed(2)}:1 ${r.use}`)
  if (failing.length) process.exit(1)
}

if (path.resolve(process.argv[1] ?? '') === path.resolve(import.meta.filename)) main()
