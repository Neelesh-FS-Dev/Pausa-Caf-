import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * The new page fades in with a slight lift. The previous page is removed immediately, with no exit
 * fade, so a visitor never sees the old page sliding out after tapping a link.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
