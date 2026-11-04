import { describe, expect, it } from 'vitest'
import { captionSrc, posterAvifPath, shouldLoadVideo, sourceList } from './video'

const withWebm = { sources: { webm: '/video/a.webm', mp4: '/video/a.mp4' } }
const mp4Only = { sources: { mp4: '/video/b.mp4' } }

describe('sourceList (source selection)', () => {
  it('lists WebM first, then MP4, when both exist', () => {
    expect(sourceList(withWebm)).toEqual([
      { src: '/video/a.webm', type: 'video/webm' },
      { src: '/video/a.mp4', type: 'video/mp4' },
    ])
  })

  it('falls back to MP4 alone when no WebM is provided', () => {
    expect(sourceList(mp4Only)).toEqual([{ src: '/video/b.mp4', type: 'video/mp4' }])
  })
})

describe('shouldLoadVideo (reduced-motion and network fallback)', () => {
  it('loads on a normal connection with motion allowed', () => {
    expect(shouldLoadVideo(false, { effectiveType: '4g', saveData: false })).toBe(true)
    expect(shouldLoadVideo(false, {})).toBe(true)
  })

  it('never loads when reduced motion is requested', () => {
    expect(shouldLoadVideo(true, { effectiveType: '4g' })).toBe(false)
  })

  it('never loads when data saving is on', () => {
    expect(shouldLoadVideo(false, { saveData: true, effectiveType: '4g' })).toBe(false)
  })

  it('never loads on 2g or slow-2g', () => {
    expect(shouldLoadVideo(false, { effectiveType: '2g' })).toBe(false)
    expect(shouldLoadVideo(false, { effectiveType: 'slow-2g' })).toBe(false)
  })

  it('still loads on 3g', () => {
    expect(shouldLoadVideo(false, { effectiveType: '3g' })).toBe(true)
  })
})

describe('captions and posters', () => {
  it('ignores TODO caption placeholders so no broken <track> is rendered', () => {
    expect(captionSrc({ captions: 'TODO: /video/captions/x.vtt' })).toBeUndefined()
    expect(captionSrc({})).toBeUndefined()
  })

  it('passes through a real .vtt path', () => {
    expect(captionSrc({ captions: '/video/captions/x.vtt' })).toBe('/video/captions/x.vtt')
  })

  it('derives the AVIF poster path from the WebP one', () => {
    expect(posterAvifPath('/video/posters/hero.webp')).toBe('/video/posters/hero.avif')
  })
})
