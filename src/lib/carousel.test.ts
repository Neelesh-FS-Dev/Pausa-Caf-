import { describe, expect, it } from 'vitest'
import { FLAVOUR_COLOURS, HERO_ART, bowlPose, cubicBezier, heroLayout, mixHex } from './carousel'

describe('cubicBezier (the ring turn easing)', () => {
  const ease = cubicBezier(0.42, 0, 0.58, 1)

  it('starts at 0, ends at 1 and passes the middle', () => {
    expect(ease(0)).toBe(0)
    expect(ease(1)).toBe(1)
    expect(ease(0.5)).toBeCloseTo(0.5, 4)
  })

  it('eases in and out, so it is slow at the ends and monotonic', () => {
    expect(ease(0.1)).toBeLessThan(0.1)
    expect(ease(0.9)).toBeGreaterThan(0.9)
    let last = 0
    for (let x = 0; x <= 1; x += 0.01) {
      const y = ease(x)
      expect(y).toBeGreaterThanOrEqual(last - 1e-9)
      last = y
    }
  })
})

describe('bowlPose (the bowls on the ring)', () => {
  const L = heroLayout(1440, 900)

  it('puts the front bowl at the bottom centre, full size, at rest', () => {
    const pose = bowlPose(0, 0, L)
    expect(pose.x).toBeCloseTo(720)
    expect(pose.y).toBeCloseTo(418)
    expect(pose.scale).toBe(1)
  })

  it('puts the next bowl at 18 degrees, upper right, at the small scale', () => {
    const pose = bowlPose(1, 0, L)
    expect(pose.x).toBeCloseTo(720 + 430 * Math.cos(Math.PI / 10), 4)
    expect(pose.y).toBeCloseTo(-12 + 430 * Math.sin(Math.PI / 10), 4)
    expect(pose.scale).toBeCloseTo(292 / 470, 4)
  })

  it('wraps round: a full loop of five flavours lands every bowl where it started', () => {
    for (let i = 0; i < 5; i++) {
      const start = bowlPose(i, 0, L)
      const end = bowlPose(i, 5, L)
      expect(end.x).toBeCloseTo(start.x, 6)
      expect(end.y).toBeCloseTo(start.y, 6)
      expect(end.scale).toBeCloseTo(start.scale, 6)
    }
  })
})

describe('heroLayout', () => {
  it('uses the 1440 × 900 desktop frame on a landscape screen', () => {
    const L = heroLayout(1440, 900)
    expect(L.portrait).toBe(false)
    expect(L.u).toBe(1)
    expect(L.cy).toBe(-12)
    expect(L.titleFit).toBe(1062)
  })

  it('switches to the portrait stack on a phone', () => {
    const L = heroLayout(390, 844)
    expect(L.portrait).toBe(true)
    expect(L.sw).toBe(390)
    expect(L.titleFit).toBe(350)
    expect(L.sh).toBeCloseTo(844)
  })
})

describe('art and colours', () => {
  it('uses the spec URL for the first bowl', () => {
    expect(HERO_ART.bowls[0]).toBe(
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_062631_ec34a231-9141-457a-afd9-637effe7ec03.png&w=1400&q=90',
    )
    expect(HERO_ART.bowls).toHaveLength(5)
    expect(FLAVOUR_COLOURS).toHaveLength(5)
  })

  it('blends two colours linearly', () => {
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('rgb(128,128,128)')
    expect(mixHex('#9C8FD0', '#9C8FD0', 0.7)).toBe('rgb(156,143,208)')
  })
})
