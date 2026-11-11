import { Link } from 'react-router'
import { Logo } from '@/components/shared/Logo'
import { InstagramIcon } from '@/components/shared/Icons'
import { NewsletterForm } from '@/components/shared/NewsletterForm'
import { Container } from '@/components/shared/Container'
import { mailUrl, site, telUrl } from '@/lib/data/site'
import { useOpenNow } from '@/hooks/useOpenNow'
import { formatClock } from '@/lib/time'
import { NAV_LINKS } from '@/lib/nav'

const addressLine = `${site.address.line}, ${site.address.locality}, ${site.address.city}`
const hoursLine = `Daily ${formatClock(site.hours.opens)} – ${formatClock(site.hours.closes)}`

/** Compact footer: brand, quick links, and visit details on three columns; newsletter below. */
export function Footer() {
  const { state } = useOpenNow()

  return (
    <footer className="mt-24 bg-surface">
      <Container as="div" className="py-14 md:text-left">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr_1.2fr] md:gap-10">
          <div className="flex flex-col items-center md:items-start">
            <Logo variant="full" className="w-14 text-ink" />
            <p className="mt-5 font-display text-2xl italic">{site.tagline}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 min-w-11 items-center gap-2 text-sm underline underline-offset-4 hover:text-ember-deep"
            >
              <InstagramIcon className="size-4" />
              Instagram
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-5 font-display text-2xl">Explore</h2>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:flex-col md:items-start md:justify-start">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 min-w-11 items-center hover:text-ember-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/visit"
                  className="inline-flex min-h-11 min-w-11 items-center hover:text-ember-deep"
                >
                  Visit &amp; directions
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 font-display text-2xl">Visit</h2>
            <p className="text-base text-ink-muted" aria-live="polite">
              {state === 'open' && <span className="text-olive">Open now · </span>}
              {state === 'closed' && <span>Closed now · </span>}
              {hoursLine}
            </p>
            <address className="mt-4 not-italic leading-relaxed">{addressLine}</address>
            <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-start">
              <a
                href={telUrl()}
                className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:text-ember-deep"
              >
                {site.phone.display}
              </a>
              <a
                href={mailUrl()}
                className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:text-ember-deep"
              >
                Email
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:text-ember-deep"
              >
                Directions
              </a>
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <NewsletterForm variant="newsletter" className="md:text-left" />
        </div>

        <p className="mt-10 text-sm text-ink-muted">
          © {new Date().getFullYear()} PAUSA · Baner–Balewadi, Pune
        </p>
      </Container>
    </footer>
  )
}
