/**
 * Feature flag for the homepage (stamp and series selection).
 *
 * When disabled, the app falls back to the questionnaires list by stamp as its
 * landing page.
 */
export const isHomePageEnabled =
  import.meta.env.VITE_ENABLE_HOME_PAGE === 'true'

/** Route on which the user lands on the app root or after login. */
export const DEFAULT_ROUTE = isHomePageEnabled
  ? '/home'
  : '/questionnaires/stamp'
