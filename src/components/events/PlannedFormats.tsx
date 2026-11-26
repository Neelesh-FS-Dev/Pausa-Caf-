import { ArchImage } from '@/components/shared/ArchImage'
import { plannedFormats } from '@/lib/data/events'

/** Planned workshop and pop-up formats, with Pausa's own photos. No dates, prices or bookings. */
export function PlannedFormats() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {plannedFormats.map((f) => (
        <li key={f.id} className="glass flex flex-col gap-5 p-5">
          <ArchImage photo={f.photo} alt={f.alt} sizes="(min-width: 768px) 30vw, 90vw" />
          <div className="px-1 pb-2">
            <p className="eyebrow text-[0.65rem]">Planned · dates to be announced</p>
            <h3 className="mt-3 text-2xl">{f.title}</h3>
            <p className="mt-2 text-ink-muted">{f.body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
