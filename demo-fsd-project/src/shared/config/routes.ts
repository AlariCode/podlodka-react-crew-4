export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
} as const

export type RouteKey = keyof typeof ROUTES
