import { useEffect } from 'react'
import { useNavigation, useOutlet } from 'react-router'
import { prefetchAllRoutes } from '@/lib/routeModules'
import { LenisProvider } from '@/components/animations/LenisProvider'
import { PageTransition } from '@/components/animations/PageTransition'
import { CursorRing } from '@/components/animations/CursorRing'
import { Backdrop } from './Backdrop'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { RouteAnnouncer } from './RouteAnnouncer'
import { RouteLoader } from './RouteLoader'
import { ScrollToTop } from './ScrollToTop'

export default function RootLayout() {
  const navigation = useNavigation()
  const outlet = useOutlet()

  useEffect(() => {
    // Idle time after the first paint: fetch the other pages so every tap is instant
    const id = window.setTimeout(prefetchAllRoutes, 1200)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <LenisProvider>
      <div className="site">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollToTop />
        <RouteAnnouncer />
        <Backdrop />
        <Navbar />
        <main id="main" tabIndex={-1} className="min-h-[70svh] outline-none">
          <PageTransition>{outlet}</PageTransition>
        </main>
        <Footer />
        <CursorRing />
        {navigation.state === 'loading' && <RouteLoader overlay />}
      </div>
    </LenisProvider>
  )
}
