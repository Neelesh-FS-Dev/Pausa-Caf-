import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/shared/Logo'
import { cn } from '@/lib/utils'
import { MobileMenu } from './MobileMenu'
import { NAV_LEFT, NAV_RIGHT } from '@/lib/nav'
import { prefetchRoute } from '@/lib/routeModules'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'text-sm font-medium tracking-wide text-ink transition-colors hover:text-ink/70',
    isActive && 'underline underline-offset-8',
  )

/** Transparent over the home hero, solid parchment with a fine rule once the page scrolls. */
export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = pathname !== '/' || scrolled

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[60] border-b transition-[background-color,box-shadow,border-color] duration-200',
        // A visible rule always, so the bar reads as its own band over the home content and the banner
        solid
          ? 'border-ink/20 bg-paper/95 shadow-[0_10px_28px_-20px_rgb(20_10_40/0.45)] backdrop-blur-md'
          : 'border-ink/15 bg-transparent',
      )}
    >
      {/* Desktop: links either side of the centred logo. Mobile: logo, then the menu button. */}
      <nav
        aria-label="Primary"
        className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:h-20 md:grid-cols-[1fr_auto_1fr] lg:px-10"
      >
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LEFT.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onPointerEnter={() => prefetchRoute(link.to)}
                onFocus={() => prefetchRoute(link.to)}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          aria-label="PAUSA, home"
          className="flex min-h-11 items-center md:justify-self-center"
        >
          <Logo variant="wordmark" className="h-7 w-auto md:h-8" />
        </Link>

        <div className="flex items-center justify-end gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_RIGHT.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onPointerEnter={() => prefetchRoute(link.to)}
                  onFocus={() => prefetchRoute(link.to)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button
            ref={menuButton}
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </nav>
      <MobileMenu
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onCloseFocus={() => menuButton.current?.focus()}
      />
    </header>
  )
}
