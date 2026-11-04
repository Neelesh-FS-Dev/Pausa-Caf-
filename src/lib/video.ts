import type { SiteVideo } from '@/lib/data/videos'

export interface NetworkHints {
  saveData?: boolean
  effectiveType?: string
}

export interface VideoSource {
  src: string
  type: 'video/webm' | 'video/mp4'
}

/** Reads navigator.connection where the browser supports it. Safari and Firefox return {}. */
export function readNetworkHints(nav: Navigator = globalThis.navigator): NetworkHints {
  const conn = (nav as Navigator & { connection?: NetworkHints }).connection
  return { saveData: conn?.saveData, effectiveType: conn?.effectiveType }
}

/**
 * Whether a video element may load at all. Reduced motion, data saving and slow
 * connections all keep the poster on screen and never fetch the video.
 */
export function shouldLoadVideo(reducedMotion: boolean, network: NetworkHints): boolean {
  if (reducedMotion) return false
  if (network.saveData) return false
  if (network.effectiveType === '2g' || network.effectiveType === 'slow-2g') return false
  return true
}

/** WebM first (smaller where supported), then MP4. The browser picks the first it can play. */
export function sourceList(video: Pick<SiteVideo, 'sources'>): VideoSource[] {
  const list: VideoSource[] = []
  if (video.sources.webm) list.push({ src: video.sources.webm, type: 'video/webm' })
  list.push({ src: video.sources.mp4, type: 'video/mp4' })
  return list
}

/** Captions are ignored until a real .vtt path is set. "TODO:" placeholders never reach a <track>. */
export function captionSrc(video: Pick<SiteVideo, 'captions'>): string | undefined {
  const c = video.captions
  return c && !c.startsWith('TODO') ? c : undefined
}

export function posterAvifPath(posterWebp: string): string {
  return posterWebp.replace(/\.webp$/, '.avif')
}
