import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/** Direct children fade up 40px, staggered by 0.1s, once, when the block nears the viewport. */
export function RevealOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const node = ref.current
      if (reduced || !node) return
      // immediateRender: false keeps children visible until the trigger fires, so they can't stay hidden
      gsap.from(node.children, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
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
