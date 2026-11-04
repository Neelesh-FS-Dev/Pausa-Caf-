import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLenis } from '@/components/animations/lenisContext'

/** Top of page on a route change, or the anchor if a hash is present. Focus moves to <main>. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  const previous = useRef({ pathname, hash })

  useEffect(() => {
    lenisRef.current = lenis
  }, [lenis])

  useEffect(() => {
    const prev = previous.current
    previous.current = { pathname, hash }
    if (prev.pathname === pathname && prev.hash === hash) return // first load or re-render

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        if (lenisRef.current) lenisRef.current.scrollTo(target)
        else target.scrollIntoView({ block: 'start' })
        return
      }
    }

    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])

  return null
}
