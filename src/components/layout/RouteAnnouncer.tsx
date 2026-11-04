import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { routeFor } from '@/lib/routes'

/** Screen-reader announcement of each new page title. */
export function RouteAnnouncer() {
  const { pathname } = useLocation()
  const [message, setMessage] = useState('')

  useEffect(() => {
    const route = routeFor(pathname)
    setMessage(route ? route.title : 'Page not found')
  }, [pathname])

  return (
    <div role="status" aria-live="polite" className="sr-only">
      {message}
    </div>
  )
}
