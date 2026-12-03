export const ROUTES = {
  HOME: '/',
  PROFILE: '/profile',
  CATALOG: '/catalog',
  CATALOG_SEARCH: (query: string) => `/catalog?search=${encodeURIComponent(query.trim())}`,
  PRODUCT: (id: string | number = ':id') => `/product/${id}`,
  CART: '/cart',

  APPROACH: '/approach'
} as const


export const AUTH_ROUTES = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  VERIFY: '/auth/verify',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
} as const