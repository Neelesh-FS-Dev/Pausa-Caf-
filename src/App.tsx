import {
  createBrowserRouter,
  isRouteErrorResponse,
  RouterProvider,
  useRouteError,
} from 'react-router'
import type { ComponentType } from 'react'
import { routeModules } from '@/lib/routeModules'
import RootLayout from '@/components/layout/RootLayout'

// Each page is its own chunk. The loader resolves to the page's default export.
const page = (load: () => Promise<{ default: ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
})

function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Something went wrong on our side.'
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="mt-4 text-4xl">A small hiccup</h1>
      <p className="mt-4 text-ink-muted">{message}</p>
      <a href="/" className="mt-8 inline-block underline underline-offset-4">
        Back to the start
      </a>
    </section>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    errorElement: <RouteError />,
    children: [
      { index: true, ...page(routeModules['/']!) },
      { path: 'menu', ...page(routeModules['/menu']!) },
      { path: 'gallery', ...page(routeModules['/gallery']!) },
      { path: 'space', ...page(routeModules['/space']!) },
      { path: 'story', ...page(routeModules['/story']!) },
      { path: 'visit', ...page(routeModules['/visit']!) },
      { path: 'events', ...page(routeModules['/events']!) },
      { path: 'contact', ...page(routeModules['/contact']!) },
      { path: '*', ...page(() => import('@/routes/NotFound')) },
    ],
  },
])

export default function App() {
  // RootLayout shows the branded loader while a route chunk is loading (navigation.state)
  return <RouterProvider router={router} />
}
