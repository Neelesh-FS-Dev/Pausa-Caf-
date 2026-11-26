// Geometry, motion and art for the home banner's lazy-susan carousel. The values come from the
// Gelato Lab spec: the bowls, the ring and the props are its art. Pure functions only, so
// Hero.tsx just applies them to the DOM. Text is never here; it comes from src/lib/data.

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/'
const higgs = (file: string, w: number): string =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=${w}&q=90`

export const HERO_ART = {
  bowls: [
    higgs('hf_20261123_062631_ec34a231-9141-457a-afd9-637effe7ec03.png', 1400),
    higgs('hf_20261123_062744_ac87ceec-2040-4078-80fd-6b6bf016f675.png', 1400),
    higgs('hf_20261123_062753_b99d867d-9f15-4cde-a4b0-08e68fe96931.png', 1400),
    higgs('hf_20261123_062803_7758f16c-7b82-4eb3-9c3e-aca45f2feda3.png', 1400),
    higgs('hf_20261123_062812_b00d1221-9fcc-425e-9c6e-a51ed94ea059.png', 1400),
  ],
  ring: higgs('hf_20261123_061250_28696685-24a2-408e-8365-47c9b892d5cc.png', 1024),
  props: higgs('hf_20261123_061331_a11a52ac-d35b-4489-afdc-0e3d97464d02.png', 1024),
}

/** Page background and ink for each bowl. Bowl i carries flavour i. */
export const FLAVOUR_COLOURS = [
  { bg: '#9C8FD0', ink: '#34284A' },
  { bg: '#E8A0B4', ink: '#4A1F33' },
  { bg: '#F5D4BA', ink: '#5A3216' },
  { bg: '#C49A9A', ink: '#3B2222' },
  { bg: '#EBD98A', ink: '#2D2F63' },
] as const

/** Ms the ring rests on one flavour, then turns to the next. One step is 1.9 s. */
export const HOLD_MS = 1400
export const TURN_MS = 500

const STEP_DEG = 72
/** The ring's visible band sits at this fraction of its outer radius (spec §3.3). */
const RING_BAND = (462.5 + 354) / 2 / 462.5
/** Props: a box [x, y, w, h] in the 1024 × 688 props sheet. */
export const PROP_BOX = {
  cone: [100, 63, 249, 276],
  rasp: [405, 214, 137, 132],
  blue: [691, 130, 186, 160],
  spoonL: [127, 381, 234, 211],
  spoonR: [658, 380, 233, 218],
} as const

export type Box = readonly [number, number, number, number]
export type Pos = { x: number; y: number; w?: number }
export type Prop = { box: Box; x: number; y: number; w: number; rot: number }
export type Layout = {
  portrait: boolean
  /** Pixels per design unit. */
  u: number
  /** Stage size in design units. */
  sw: number
  sh: number
  /** Ring centre, in design units. */
  cx: number
  cy: number
  R: number
  big: number
  small: number
  ringD: number
  /** The title's fitted width, in design units. */
  titleFit: number
  eyebrow: Pos
  flavour: Pos
  buy: Pos
  notify: Pos
  title: Pos
  props: Prop[]
}

/** Layout for a viewport W × H in px. Desktop is a 1440 × 900 frame; a narrow one is a 390 frame. */
export function heroLayout(W: number, H: number): Layout {
  if (W / H >= 0.9) {
    const R = 430
    const big = 470
    const bowlY = 418
    return {
      portrait: false,
      u: Math.min(W / 1440, H < 560 ? H / 770 : H / 900),
      sw: 1440,
      sh: 900,
      cx: 720,
      cy: bowlY - R,
      R,
      big,
      small: 292,
      ringD: (2 * R) / RING_BAND,
      titleFit: 1062,
      eyebrow: { x: 158, y: 455 },
      // Copy stays left of the front bowl (it starts at x 485)
      flavour: { x: 190, y: 497, w: 290 },
      buy: { x: 190, y: 572 },
      notify: { x: 158, y: 318, w: 300 },
      title: { x: 190, y: 632 },
      props: [
        { box: PROP_BOX.cone, x: -34, y: 168, w: 190, rot: -14 },
        { box: PROP_BOX.rasp, x: 34, y: 340, w: 118, rot: 0 },
        { box: PROP_BOX.blue, x: 1238, y: 360, w: 168, rot: 0 },
        { box: PROP_BOX.spoonL, x: 86, y: 760, w: 210, rot: 0 },
        { box: PROP_BOX.spoonR, x: 1146, y: 760, w: 210, rot: 0 },
      ],
    }
  }

  const u = Math.min(W / 390, H / 760)
  const sh = H / u
  const R = 222
  const big = 262
  // One centred column: bowl, then the copy, then the title, between the nav and the spoons.
  const top = 82
  const stackH = big + 22 + 138 + 20 + 50
  const bowlY = top + Math.max(0, (sh - 70 - top - stackH) * 0.45) + big / 2
  const copyTop = bowlY + big / 2 + 22
  const titleTop = copyTop + 158
  const low = Math.max(titleTop, sh - 170)
  return {
    portrait: true,
    u,
    sw: 390,
    sh,
    cx: 195,
    cy: bowlY - R,
    R,
    big,
    small: 158,
    ringD: (2 * R) / RING_BAND,
    titleFit: 350,
    eyebrow: { x: 0, y: copyTop, w: 390 },
    flavour: { x: 70, y: copyTop + 30, w: 250 },
    buy: { x: 110, y: copyTop + 92 },
    notify: { x: 45, y: titleTop + 92, w: 300 },
    title: { x: 0, y: titleTop, w: 390 },
    props: [
      { box: PROP_BOX.cone, x: -50, y: bowlY + 150, w: 104, rot: -14 },
      { box: PROP_BOX.rasp, x: -26, y: bowlY + 250, w: 70, rot: 0 },
      { box: PROP_BOX.blue, x: 312, y: bowlY + 170, w: 96, rot: 0 },
      { box: PROP_BOX.spoonL, x: -44, y: low + 62, w: 150, rot: 0 },
      { box: PROP_BOX.spoonR, x: 284, y: low + 62, w: 150, rot: 0 },
    ],
  }
}

export type Pose = { x: number; y: number; scale: number; rot: number; z: number }

/**
 * Where bowl i sits when the ring is at position p (0…5, one unit per flavour). Bowls are spaced
 * STEP_DEG apart on the ring; the front one is at the bottom centre, the next at the upper right.
 */
export function bowlPose(
  i: number,
  p: number,
  L: Pick<Layout, 'cx' | 'cy' | 'R' | 'big' | 'small'>,
): Pose {
  let diff = (((i - p) % 5) + 5) % 5
  if (diff >= 2.5) diff -= 5
  const angle = ((90 - diff * STEP_DEG) * Math.PI) / 180
  const ad = Math.abs(diff)
  const ratio = L.small / L.big
  const scale = ad <= 1 ? 1 + (ratio - 1) * ad : ratio - (ad - 1) * 0.08
  return {
    x: L.cx + L.R * Math.cos(angle),
    y: L.cy + L.R * Math.sin(angle),
    scale,
    rot: (p - i) * STEP_DEG,
    z: 4 + Math.round(100 - ad * 20),
  }
}

/** CSS cubic-bezier(x1, y1, x2, y2) as a function of progress: Newton steps on x, then read y. */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t
  const slopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx
  return (x) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let t = x
    for (let i = 0; i < 8; i++) {
      const err = sampleX(t) - x
      const slope = slopeX(t)
      if (Math.abs(err) < 1e-7 || Math.abs(slope) < 1e-7) break
      t = Math.min(1, Math.max(0, t - err / slope))
    }
    return sampleY(t)
  }
}

/** Linear RGB blend of two #RRGGBB colours, as an rgb() string. */
export function mixHex(a: string, b: string, t: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
  const mixed = [0, 1, 2].map((i) =>
    Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * t),
  )
  return `rgb(${mixed.join(',')})`
}
