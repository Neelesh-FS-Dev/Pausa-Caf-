import { site } from '@/lib/data/site'
import { formatClock } from '@/lib/time'
import { useOpenNow } from '@/hooks/useOpenNow'
import { cn } from '@/lib/utils'
import { showOpenNow } from '@/lib/launch'

const ORDER = [1, 2, 3, 4, 5, 6, 0] // Monday first, IST weekday indexes
const NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Weekly hours. Today's row is highlighted. The status comes from IST, not the visitor's clock. */
export function HoursTable({ compact = false }: { compact?: boolean }) {
  const { state, label, weekday } = useOpenNow()
  const hours = `${formatClock(site.hours.opens)} – ${formatClock(site.hours.closes)}`

  // The brief: do not publish unverified hours. The table appears once the owner confirms them.
  if (!site.hoursConfirmed) {
    return <p className="text-sm text-ink-muted">Opening hours to be confirmed.</p>
  }

  return (
    <div className={cn('text-sm', compact && 'text-sm')}>
      <p className="text-sm" aria-live="polite">
        {state === 'open' && <span className="text-olive">Open now · </span>}
        {state === 'closed' && <span className="text-ink-muted">Closed · </span>}
        <span className="text-ink-muted">
          {showOpenNow(site.launchMode) ? label : 'Indicative hours, to be confirmed'}
        </span>
      </p>
      <table className="mt-3 w-full border-collapse">
        <caption className="sr-only">Opening hours, IST</caption>
        <tbody>
          {ORDER.map((day) => {
            const today = weekday === day
            return (
              <tr
                key={day}
                aria-current={today ? 'date' : undefined}
                className={cn(today && 'bg-sage/25 font-medium')}
              >
                <th scope="row" className="py-2 pr-4 text-left font-normal">
                  {NAMES[day]}
                  {today && <span className="sr-only"> (today)</span>}
                </th>
                <td className="py-2 text-right tabular-nums">{hours}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
