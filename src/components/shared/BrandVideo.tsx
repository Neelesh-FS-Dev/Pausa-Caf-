import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { SiteVideo } from '@/lib/data/videos'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import {
  captionSrc,
  posterAvifPath,
  readNetworkHints,
  shouldLoadVideo,
  sourceList,
} from '@/lib/video'

/**
 * loop:  decorative, muted. Loads when near the viewport (200px margin), pauses when it leaves.
 * hover: plays on mouse hover, on tap for touch. Poster until the first interaction.
 * click: film with sound. Poster and a play button; the file loads only on press.
 */
export type BrandVideoMode = 'loop' | 'hover' | 'click'

export interface BrandVideoProps {
  video: SiteVideo
  mode?: BrandVideoMode
  className?: string
  priority?: boolean // hero poster: eager, fetchpriority high
  sizes?: string
  /** Fill the parent box (a fixed frame), instead of taking the clip's own proportions */
  fill?: boolean
}

// Only one loop or hover clip plays at a time. Starting one pauses the previous.
let activeVideo: HTMLVideoElement | null = null

function claimPlayback(el: HTMLVideoElement) {
  if (activeVideo && activeVideo !== el) activeVideo.pause()
  activeVideo = el
}

export function BrandVideo({
  video,
  mode,
  className,
  priority = false,
  sizes = '(min-width: 1024px) 40vw, 90vw',
  fill = false,
}: BrandVideoProps) {
  const resolvedMode: BrandVideoMode = mode ?? (video.muted ? 'loop' : 'click')
  const reduced = useReducedMotion()
  const allowed = useMemo(() => shouldLoadVideo(reduced, readNetworkHints()), [reduced])
  const sources = useMemo(() => sourceList(video), [video])
  const captions = captionSrc(video)

  const figureRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const loadedRef = useRef(false)
  const wantPlay = useRef(false)
  const userPaused = useRef(false)
  const [loaded, setLoaded] = useState(false)
  const [playing, setPlaying] = useState(false)
  // Hover clips play silently; the Sound button turns the sound on (a click, so browsers allow it)
  const soundRef = useRef(false)
  const [soundOn, setSoundOn] = useState(false)

  const markLoaded = useCallback(() => {
    loadedRef.current = true
    setLoaded(true)
  }, [])

  const play = useCallback(() => {
    const el = videoRef.current
    if (!el) return
    try {
      claimPlayback(el)
      el.muted = !soundRef.current
      const result = el.play()
      if (result) result.catch(() => setPlaying(false))
    } catch {
      setPlaying(false)
    }
  }, [])

  const toggleSound = useCallback(() => {
    const next = !soundRef.current
    soundRef.current = next
    setSoundOn(next)
    const el = videoRef.current
    if (!el) return
    el.muted = !next
    if (next) play()
  }, [play])

  // The source is attached on first need. load() then play() runs once the <source> nodes exist.
  useEffect(() => {
    if (!loaded) return
    const el = videoRef.current
    if (!el) return
    el.load()
    if (wantPlay.current) play()
  }, [loaded, play])

  // loop: watch the figure. Attach and play inside the margin, pause when it leaves.
  useEffect(() => {
    if (!allowed || resolvedMode !== 'loop') return
    const node = figureRef.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          if (userPaused.current) return
          wantPlay.current = true
          if (loadedRef.current) play()
          else markLoaded()
        } else {
          wantPlay.current = false
          videoRef.current?.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [allowed, resolvedMode, play, markLoaded])

  const startPlayback = () => {
    wantPlay.current = true
    if (loadedRef.current) play()
    else markLoaded()
  }

  const togglePlayback = () => {
    const el = videoRef.current
    if (el && !el.paused) {
      userPaused.current = true
      wantPlay.current = false
      el.pause()
    } else {
      userPaused.current = false
      startPlayback()
    }
  }

  const onPointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (resolvedMode !== 'hover' || !allowed || e.pointerType !== 'mouse') return
    startPlayback()
  }

  const onPointerLeave = (e: PointerEvent<HTMLElement>) => {
    if (resolvedMode !== 'hover' || e.pointerType !== 'mouse') return
    wantPlay.current = false
    videoRef.current?.pause()
  }

  // Touch has no hover, so a tap toggles the clip. Mouse clicks do nothing extra.
  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    if (resolvedMode !== 'hover' || !allowed || e.pointerType === 'mouse') return
    togglePlayback()
  }

  const showVideo = allowed
  const showLoopControl = allowed && resolvedMode === 'loop'
  const isFilm = resolvedMode === 'click'

  return (
    <>
      <figure
        ref={figureRef}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerUp={onPointerUp}
        className={cn(
          'group relative m-0 overflow-hidden bg-rose',
          // Rounded corners, unless the caller gives the frame an arch
          !className?.includes('arch') && 'rounded-card',
          className,
        )}
        // The clip's own proportions (720 × 1280 for every brand video), so nothing is cropped
        style={
          fill
            ? undefined
            : {
                aspectRatio: `${video.width} / ${video.height}`,
                // Never taller than 92% of the screen, so a portrait clip fits a short laptop screen
                width: `min(100%, calc(92svh * ${video.width} / ${video.height}))`,
              }
        }
      >
        {/* Poster: the first visible frame, and the only thing shown when video is off */}
        <picture className="absolute inset-0 block size-full">
          <source type="image/avif" srcSet={posterAvifPath(video.poster)} sizes={sizes} />
          <img
            src={video.poster}
            alt=""
            width={video.width}
            height={video.height}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="absolute inset-0 size-full object-cover"
          />
        </picture>

        {showVideo && (
          <video
            ref={videoRef}
            aria-label={video.title}
            poster={video.poster}
            muted={resolvedMode === 'hover' ? !soundOn : video.muted}
            loop={video.loop}
            playsInline
            preload="none"
            autoPlay={resolvedMode === 'loop'}
            controls={isFilm && playing}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover"
          >
            {loaded && sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
            {captions && (
              <track kind="captions" src={captions} srcLang="en" label="English" default />
            )}
          </video>
        )}

        {resolvedMode === 'hover' && loaded && (
          <button
            type="button"
            onClick={toggleSound}
            onPointerUp={(e) => e.stopPropagation()}
            aria-pressed={soundOn}
            aria-label={
              soundOn ? `Turn sound off: ${video.title}` : `Turn sound on: ${video.title}`
            }
            className="absolute bottom-3 right-3 z-10 inline-flex h-11 items-center gap-2 rounded-full bg-paper/90 px-4 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {soundOn ? (
              <Volume2 aria-hidden="true" className="size-4" />
            ) : (
              <VolumeX aria-hidden="true" className="size-4" />
            )}
            <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
          </button>
        )}
        {showLoopControl && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? 'Pause background video' : 'Play background video'}
            className="absolute bottom-3 right-3 z-10 inline-flex h-11 items-center gap-2 rounded-full bg-paper/90 px-4 text-sm text-ink opacity-0 transition-opacity duration-300 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink group-hover:opacity-100 group-focus-within:opacity-100"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        )}

        {isFilm && allowed && !playing && (
          <button
            type="button"
            onClick={startPlayback}
            aria-label={
              video.muted ? `Play clip: ${video.title}` : `Play film with sound: ${video.title}`
            }
            className="absolute left-1/2 top-1/2 z-10 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-ink transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <Play aria-hidden="true" className="size-6 translate-x-0.5" />
          </button>
        )}

        {isFilm && !allowed && (
          <p className="absolute inset-x-0 bottom-0 bg-paper/85 p-3 text-sm text-ink">
            Film paused for your motion or data settings. The description below covers it.
          </p>
        )}

        {/* Text alternative. Decorative loops keep it for screen readers only. */}
        {!isFilm && <span className="sr-only">{video.description}</span>}
      </figure>
      {/* A film's transcript is visible, outside the aspect box so the frame keeps its shape */}
      {isFilm && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {video.description}
        </p>
      )}
    </>
  )
}
