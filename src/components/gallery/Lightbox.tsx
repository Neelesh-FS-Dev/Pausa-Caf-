import { useRef, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DialogContent, DialogDescription, DialogTitle, Dialog } from '@/components/ui/dialog'
import { ArchImage } from '@/components/shared/ArchImage'
import { Button } from '@/components/ui/button'
import { useLenis } from '@/components/animations/lenisContext'
import { useEffect } from 'react'
import type { GalleryItem } from '@/types'

interface LightboxProps {
  items: GalleryItem[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
  onCloseFocus?: () => void // where focus goes back to when the viewer closes
}

/**
 * Focus is trapped and returned by Radix. Arrow keys step through the set. Swipe on touch.
 * Esc closes. Smooth scroll pauses while it is open. Loaded only on first open (see Gallery).
 */
export default function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  onCloseFocus,
}: LightboxProps) {
  const item = items[index]
  const lenis = useLenis()
  const startX = useRef<number | null>(null)
  const count = items.length

  useEffect(() => {
    if (!lenis) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis])

  const prev = () => onIndexChange((index - 1 + count) % count)
  const next = () => onIndexChange((index + 1) % count)

  if (!item) return null

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.pointerType === 'touch' ? e.clientX : null
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="inset-0 flex flex-col bg-ink/95 p-4 text-paper sm:p-8"
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          onCloseFocus?.()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') prev()
          if (e.key === 'ArrowRight') next()
        }}
      >
        <DialogTitle className="sr-only">Photo viewer</DialogTitle>
        <DialogDescription className="sr-only">
          Use the left and right arrow keys to move between photos. Press Escape to close.
        </DialogDescription>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <div className="h-full max-h-[72svh] w-full max-w-md">
            <ArchImage
              key={item.id}
              photo={item.photo}
              alt={item.alt}
              arch={false}
              aspect="h-full w-full"
              className="size-full"
              sizes="90vw"
              priority
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-paper hover:bg-paper/10"
            onClick={prev}
            aria-label="Previous photo"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <div className="min-w-0 text-center">
            <p className="text-sm text-paper/70">
              {index + 1} / {count} · {item.category}
            </p>
            {item.caption && <p className="mt-1 truncate text-sm">{item.caption}</p>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-paper hover:bg-paper/10"
            onClick={next}
            aria-label="Next photo"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
