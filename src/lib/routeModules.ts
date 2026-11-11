import type { ComponentType } from 'react'

// One loader per route. The router uses these to lazy-load pages, and navigation uses them to
// preload a page's code before the visitor taps, so the next page is ready when it's needed.
export const routeModules: Record<string, () => Promise<{ default: ComponentType }>> = {
  '/': () => import('@/routes/Home'),
  '/menu': () => import('@/routes/Menu'),
  '/gallery': () => import('@/routes/Gallery'),
  '/space': () => import('@/routes/Space'),
  '/story': () => import('@/routes/Story'),
  '/visit': () => import('@/routes/Visit'),
  '/events': () => import('@/routes/Events'),
  '/contact': () => import('@/routes/Contact'),
}

export function prefetchRoute(path: string): void {
  const load = routeModules[path]
  if (load) void load().catch(() => undefined)
}

export function prefetchAllRoutes(): void {
  Object.keys(routeModules).forEach(prefetchRoute)
}
