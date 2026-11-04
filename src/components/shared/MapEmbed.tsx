import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/data/site'

/** Placeholder until the visitor asks for the map. Nothing loads from Google before that. */
export function MapEmbed({ title = 'Map of PAUSA, Baner–Balewadi' }: { title?: string }) {
  const [loaded, setLoaded] = useState(false)

  if (!loaded) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-[2rem] bg-surface p-6 text-center">
        <MapPin aria-hidden="true" className="size-7 text-olive" />
        <p className="max-w-xs text-sm text-ink-muted">
          The map loads from Google only when you ask for it.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="secondary" onClick={() => setLoaded(true)}>
            Show map
          </Button>
          <Button variant="outline" asChild>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <iframe
      title={title}
      src={site.mapsEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="aspect-[4/3] w-full rounded-[2rem]"
    />
  )
}
