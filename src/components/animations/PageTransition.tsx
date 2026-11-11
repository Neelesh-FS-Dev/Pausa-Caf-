import { useEffect, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useNavigation } from 'react-router'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { EASE_ENTER, EASE_EXIT, RISE_PX } from '@/lib/motion'

const EXIT_S = 0.15 // the old page fades out while the next route loads
const ENTER_S = 0.3 // the new page rises in: 150ms + 300ms is inside the 300 to 450ms window

/**
 * The current page fades out while a route loads (150ms, ease-exit). The new page then enters with a
 * small rise (300ms, ease-enter). Under reduced motion the change is instant.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const reduced = useReducedMotion()
  const leaving = navigation.state === 'loading' && navigation.location?.pathname !== pathname
  // The first page is already painted by the prerendered HTML: it must not hide while JavaScript starts
  const firstPage = useRef(true)
  useEffect(() => {
    firstPage.current = false
  }, [])

  return (
    <motion.div
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: reduced || !leaving ? 0 : EXIT_S, ease: EASE_EXIT }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={pathname}
          initial={reduced || firstPage.current ? false : { opacity: 0, y: RISE_PX / 2 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ENTER_S, ease: EASE_ENTER }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
