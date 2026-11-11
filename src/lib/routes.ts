// Pure data, no React imports. Shared by the app, the prerender script and the sitemap.
import { HOURS } from './hours'
import { formatClock } from './time'

const HOURS_TEXT = `${formatClock(HOURS.opens)} to ${formatClock(HOURS.closes)}`

export interface RouteDef {
  path: string
  title: string
  description: string
  priority: number
}

export const ROUTES: RouteDef[] = [
  {
    path: '/',
    title: 'PAUSA: Café & all-day diner in Baner–Balewadi, Pune',
    description: `PAUSA, a café in Baner and Balewadi: slow coffee, matcha, wood-fired pizza and a cosy European corner in Pune. Open ${HOURS_TEXT}.`,
    priority: 1,
  },
  {
    path: '/space',
    title: 'The space: PAUSA café, Baner Pune',
    description:
      'Inside PAUSA in Baner–Balewadi: the seating corners, the plant wall and the windows that bring the light in.',
    priority: 0.6,
  },
  {
    path: '/menu',
    title: 'Menu: PAUSA café, Baner Pune',
    description:
      'Coffee, matcha, signature sips, pastries, wood-fired Neapolitan pizza and plates at PAUSA, Baner–Balewadi.',
    priority: 0.9,
  },
  {
    path: '/gallery',
    title: 'Gallery: PAUSA, Baner–Balewadi',
    description:
      'Photographs of the space, the coffee, the plates and the team at PAUSA café in Pune.',
    priority: 0.6,
  },
  {
    path: '/story',
    title: 'Our story: PAUSA café',
    description:
      'How PAUSA began: a slow café and all-day diner for unhurried mornings in Baner–Balewadi, Pune.',
    priority: 0.6,
  },
  {
    path: '/visit',
    title: 'Visit PAUSA: address, hours and directions, Baner Pune',
    description: `Find PAUSA café in Baner–Balewadi, Pune. Hours ${HOURS_TEXT}, parking and directions.`,
    priority: 0.9,
  },
  {
    path: '/events',
    title: 'Events & workshops: PAUSA, Pune',
    description: 'Workshops, pop-ups and small gatherings at PAUSA café, Baner–Balewadi.',
    priority: 0.5,
  },
  {
    path: '/contact',
    title: 'Contact & enquiries: PAUSA café, Pune',
    description: 'Reach PAUSA café in Baner–Balewadi for enquiries, large groups and events.',
    priority: 0.7,
  },
]

export function routeFor(pathname: string): RouteDef | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return ROUTES.find((r) => r.path === clean)
}
