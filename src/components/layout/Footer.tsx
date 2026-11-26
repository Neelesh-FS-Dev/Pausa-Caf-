import { Link } from 'react-router'
import { Logo } from '@/components/shared/Logo'
import { InstagramIcon } from '@/components/shared/Icons'
import { Container } from '@/components/shared/Container'
import { Prop } from '@/components/shared/Prop'
import { mailUrl, site, telUrl } from '@/lib/data/site'
import { useOpenNow } from '@/hooks/useOpenNow'
import { formatClock } from '@/lib/time'
import { NAV_LINKS } from '@/lib/nav'
import { confirmed } from '@/lib/placeholder'

// Only confirmed details appear: until the owner confirms them, the street address and hours are left out
const addressLine = [confirmed(site.address.line), site.address.locality, site.address.city]
  .filter(Boolean)
  .join(', ')
const hoursLine = site.hoursConfirmed
  ? `Daily ${formatClock(site.hours.opens)} – ${formatClock(site.hours.closes)}`
  : 'Hours to be confirmed'

/** One compact band: brand, links and visit details side by side, then a thin rule with the legal line. */
export function Footer() {
  const { state } = useOpenNow()
  const links = [...NAV_LINKS, { to: '/visit', label: 'Visit & directions' }]

  return (
    <footer className="tone-olive relative overflow-hidden">
      {/* The spec's props, kept at the edges as before. Smaller now, and desktop only. */}
      <Prop name="cone" width="7rem" rotate={-14} className="-left-3 -top-2 hidden md:block" />
      <Prop name="blue" width="6rem" className="right-4 -top-3 hidden md:block" />
      <Prop name="rasp" width="4rem" className="left-28 top-1 hidden lg:block" />
      <Prop name="spoonL" width="6rem" className="-bottom-4 left-2 hidden lg:block" />
      <Prop name="spoonR" width="6rem" className="-bottom-4 right-2 hidden lg:block" />

      <Container
        as="div"
        className="grid items-center gap-8 py-10 md:grid-cols-[auto_1fr_auto] md:py-12"
      >
        <div className="flex items-center gap-5">
          <Logo variant="full" className="w-10 shrink-0 text-ink" />
          <div>
            <p className="font-display text-xl italic">{site.tagline}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink/70"
            >
              <InstagramIcon className="size-4" />@{site.instagram.handle}
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-ink/70"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-center text-sm leading-relaxed md:text-right">
          <p aria-live="polite" className="text-ink-muted">
            {site.hoursConfirmed && state === 'open' && (
              <span className="text-olive">Open now · </span>
            )}
            {site.hoursConfirmed && state === 'closed' && <span>Closed now · </span>}
            {hoursLine}
          </p>
          {addressLine && <p>{addressLine}</p>}
          <p className="mt-1 flex flex-wrap justify-center gap-x-4 md:justify-end">
            {confirmed(site.phone.display) && (
              <a
                href={telUrl()}
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink/70"
              >
                {site.phone.display}
              </a>
            )}
            {confirmed(site.email) && (
              <a
                href={mailUrl()}
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink/70"
              >
                Email
              </a>
            )}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink/70"
            >
              Directions
            </a>
          </p>
        </div>
      </Container>

      <div className="border-t border-ink/15">
        <Container
          as="div"
          className="flex flex-col gap-1 py-4 text-xs text-ink-muted md:flex-row md:justify-between"
        >
          <p>© {new Date().getFullYear()} PAUSA · Baner–Balewadi, Pune</p>
          <p>A moment to slow down.</p>
        </Container>
      </div>
    </footer>
  )
}
