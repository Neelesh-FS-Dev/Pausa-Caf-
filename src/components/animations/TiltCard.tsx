import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { useFinePointer } from '@/hooks/useFinePointer'
import { cn } from '@/lib/utils'

/** Tilts up to 4 degrees toward the cursor. Fine pointers only. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const enabled = useFinePointer()

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!enabled || !node) return
    const r = node.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    node.style.setProperty('--tilt-x', `${(0.5 - py) * 8}deg`) // rotateX, within ±4°
    node.style.setProperty('--tilt-y', `${(px - 0.5) * 8}deg`) // rotateY, within ±4°
  }

  const onLeave = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
  }

  const style = {
    transform: 'perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
    transition: 'transform 500ms cubic-bezier(0.22, 0.61, 0.36, 1)',
  } satisfies CSSProperties

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={enabled ? style : undefined}
      className={cn('relative', className)}
    >
      {children}
    </div>
  )
}
