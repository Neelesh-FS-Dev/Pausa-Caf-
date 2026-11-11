import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { RISE_PX, STAGGER } from '@/lib/motion'

/**
 * Direct children fade and rise once, staggered by about 70ms, when the block nears the viewport.
 * Children stay visible until the trigger fires, so a failed script never leaves them hidden.
 */
export function RevealOnScroll({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const node = ref.current
      if (reduced || !node) return
      // immediateRender: false keeps children visible until the trigger fires, so they can't stay hidden
      gsap.from(node.children, {
        y: RISE_PX,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: STAGGER,
        immediateRender: false,
        scrollTrigger: { trigger: node, start: 'top 85%', once: true },
      })
      const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(frame)
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
