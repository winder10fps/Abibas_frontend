export const ROUTES = {
  HOME: '/',
  PROFILE: '/profile',
  CATALOG: '/catalog',
  PRODUCT: (id: string | number = ':id') => `/product/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',

  ABOUT: '/about',
  APPROACH: '/approach',
  MATERIALS: '/materials',
  SIZES: '/sizes',
} as const


export const AUTH_ROUTES = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  VERIFY: '/auth/verify',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
} as const