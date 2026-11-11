import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { motion } from 'motion/react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Logo } from '@/components/shared/Logo'
import { useLenis } from '@/components/animations/lenisContext'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { NAV_LINKS } from '@/lib/nav'
import { prefetchRoute } from '@/lib/routeModules'
import { EASE_ENTER, STAGGER } from '@/lib/motion'

/** Full-screen cream overlay with staggered serif links. Smooth scroll pauses while open. */
export function MobileMenu({
  open,
  onOpenChange,
  onCloseFocus,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCloseFocus?: () => void
}) {
  const lenis = useLenis()
  const reduced = useReducedMotion()
  const { pathname } = useLocation()

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
    return () => lenis.start()
  }, [open, lenis])

  // Safety net: any route change (back button, programmatic) also closes the menu
  useEffect(() => {
    onOpenChange(false)
  }, [pathname, onOpenChange])

  const items = [{ to: '/', label: 'Home' }, { to: '/visit', label: 'Visit' }, ...NAV_LINKS]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="mobile-menu"
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          onCloseFocus?.()
        }}
        className="inset-0 flex flex-col bg-paper px-6 pb-10 pt-24 text-ink"
      >
        <DialogTitle className="sr-only">Site menu</DialogTitle>
        <DialogDescription className="sr-only">Navigate PAUSA</DialogDescription>
        <Logo variant="full" className="mb-10 w-16 text-ink" />
        <nav aria-label="Mobile">
          <ul className="space-y-3">
            {items.map((item, i) => (
              <motion.li
                key={item.to}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : STAGGER * i, duration: 0.5, ease: EASE_ENTER }}
              >
                <Link
                  to={item.to}
                  onPointerDown={() => prefetchRoute(item.to)}
                  onFocus={() => prefetchRoute(item.to)}
                  onClick={() => onOpenChange(false)}
                  className="font-display text-5xl leading-tight hover:text-ember-deep"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </DialogContent>
    </Dialog>
  )
}
