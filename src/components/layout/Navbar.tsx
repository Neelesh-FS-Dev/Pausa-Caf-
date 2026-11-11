import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/shared/Logo'
import { cn } from '@/lib/utils'
import { MobileMenu } from './MobileMenu'
import { NAV_LINKS } from '@/lib/nav'
import { prefetchRoute } from '@/lib/routeModules'

/** Transparent over the home hero, solid cream once the page scrolls. */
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
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        solid ? 'bg-paper' : 'bg-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        <Link to="/" aria-label="PAUSA, home" className="flex min-h-11 items-center gap-2">
          <Logo variant="wordmark" className="h-6 w-auto" />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onPointerEnter={() => prefetchRoute(link.to)}
                onFocus={() => prefetchRoute(link.to)}
                className={({ isActive }) =>
                  cn(
                    'text-sm text-ink transition-colors hover:text-ember-deep',
                    isActive && 'underline underline-offset-8',
                  )
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link
              to="/visit"
              onPointerEnter={() => prefetchRoute('/visit')}
              onFocus={() => prefetchRoute('/visit')}
            >
              Visit
            </Link>
          </Button>
          <Button
            ref={menuButton}
            variant="ghost"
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
