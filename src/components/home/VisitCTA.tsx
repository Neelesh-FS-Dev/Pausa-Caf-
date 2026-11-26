import { Link } from 'react-router'
import { Navigation } from 'lucide-react'
import { HoursTable } from '@/components/shared/HoursTable'
import { MapEmbed } from '@/components/shared/MapEmbed'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/data/site'
import { confirmed } from '@/lib/placeholder'

export function VisitCTA() {
  return (
    <section
      aria-labelledby="visit-cta-title"
      className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 md:grid-cols-2 lg:px-10"
    >
      <div className="glass p-6 md:p-10 md:text-left">
        <h2 id="visit-cta-title" className="mt-4 text-4xl">
          Find us in Baner–Balewadi
        </h2>
        <address className="mt-6 not-italic text-lg">
          {confirmed(site.address.line) && (
            <>
              {site.address.line}
              <br />
            </>
          )}
          {site.address.locality}, {site.address.city}
        </address>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <Button asChild>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation aria-hidden="true" />
              Get directions
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/visit">Parking &amp; more</Link>
          </Button>
        </div>
        <div className="mx-auto mt-10 max-w-sm md:mx-0">
          <HoursTable />
        </div>
      </div>
      <MapEmbed title="Map: PAUSA, Baner–Balewadi" />
    </section>
  )
}
