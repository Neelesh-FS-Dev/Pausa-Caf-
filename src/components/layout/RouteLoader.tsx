import { Logo } from '@/components/shared/Logo'
import { cn } from '@/lib/utils'

/** Branded loader: the arch draws itself while a route chunk loads. */
export function RouteLoader({ overlay = false }: { overlay?: boolean }) {
  return (
    <div
      role="status"
      aria-label="Loading PAUSA"
      className={cn(
        'route-veil flex items-center justify-center bg-paper text-ink',
        overlay ? 'fixed inset-0 z-[80]' : 'min-h-[70svh]',
      )}
    >
      <Logo variant="full" animate className="w-20 text-ink" />
    </div>
  )
}
