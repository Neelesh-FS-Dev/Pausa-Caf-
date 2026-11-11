import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { useLenis } from '@/components/animations/lenisContext'

const STORE_KEY = 'pausa:scroll'

/** Positions kept for a reload. sessionStorage is per tab, and any storage failure falls back to memory. */
function readStored(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? '{}') as Record<string, number>
  } catch {
    return {}
  }
}

function writeStored(positions: Map<string, number>) {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(Object.fromEntries(positions)))
  } catch {
    // Storage blocked: back and forward still work, a reload starts at the top
  }
}

function isReload(): boolean {
  const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return nav?.type === 'reload'
}

/**
 * A new navigation starts at the top, or at the hash target. Back and forward return to the position the
 * visitor left, kept per history entry. A reload restores the position of the entry it was on.
 * Pages load lazily, so a restore waits until the page is tall enough before it scrolls.
 */
export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  const previous = useRef({ pathname, hash })
  const entryKey = useRef(key)
  const positions = useRef(new Map<string, number>())
  // True while a navigation or a restore settles. Scroll events then are not stored
  const restoring = useRef(false)
  const started = useRef(false)

  useEffect(() => {
    lenisRef.current = lenis
  }, [lenis])

  useEffect(() => {
    // The app restores positions itself. Stop the browser from doing it too, before the page is ready
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const onScroll = () => {
      if (!restoring.current) positions.current.set(entryKey.current, window.scrollY)
    }
    const onHide = () => writeStored(positions.current)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', onHide)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', onHide)
    }
  }, [])

  // Layout effect: runs before the browser fires any scroll event for the new page
  useLayoutEffect(() => {
    const prev = previous.current
    previous.current = { pathname, hash }
    const previousKey = entryKey.current
    entryKey.current = key

    const scrollTo = (y: number) => {
      if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true })
      else window.scrollTo({ top: y, left: 0, behavior: 'instant' })
    }

    if (!started.current) {
      started.current = true
      if (isReload()) {
        const y = readStored()[key]
        if (y !== undefined && y > 0) {
          restoring.current = true
          const begun = performance.now()
          const tick = () => {
            const tall = document.documentElement.scrollHeight >= y + window.innerHeight * 0.9
            if (tall || performance.now() - begun > 1500) {
              scrollTo(y)
              requestAnimationFrame(() => {
                restoring.current = false
              })
              return
            }
            requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      }
      return
    }
    if (prev.pathname === pathname && prev.hash === hash) return // re-render
    if (previousKey === key) return

    restoring.current = true
    const done = () => {
      restoring.current = false
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        if (lenisRef.current) lenisRef.current.scrollTo(target)
        else target.scrollIntoView({ block: 'start' })
        requestAnimationFrame(done)
        return
      }
    }

    const y = navType === 'POP' ? (positions.current.get(key) ?? 0) : 0
    scrollTo(y)
    document.getElementById('main')?.focus({ preventScroll: true })
    requestAnimationFrame(done)
  }, [pathname, hash, key, navType])

  return null
}
