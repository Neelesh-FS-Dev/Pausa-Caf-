import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { useLenis } from '@/components/animations/lenisContext'

/**
 * A new navigation starts at the top, or at the hash target. Back and forward return to the position
 * the visitor left. Pages load lazily, so the browser cannot restore that position itself: it is kept
 * in memory per history entry instead.
 */
export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  const previous = useRef({ pathname, hash })
  const entryKey = useRef(key)
  const positions = useRef(new Map<string, number>())
  // True while a navigation settles. The old page leaving can clamp scrollY, and that value must not be stored
  const restoring = useRef(false)

  useEffect(() => {
    lenisRef.current = lenis
  }, [lenis])

  useEffect(() => {
    // The app restores positions itself. Stop the browser from doing it too, before the page is ready
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const onScroll = () => {
      if (!restoring.current) positions.current.set(entryKey.current, window.scrollY)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Layout effect: runs before the browser fires any scroll event for the new page
  useLayoutEffect(() => {
    const prev = previous.current
    previous.current = { pathname, hash }
    const previousKey = entryKey.current
    entryKey.current = key
    if (prev.pathname === pathname && prev.hash === hash) return // first load or re-render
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
    if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true })
    else window.scrollTo({ top: y, left: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
    requestAnimationFrame(done)
  }, [pathname, hash, key, navType])

  return null
}
