import { createFileRoute, redirect } from '@tanstack/react-router'

import { isHomePageEnabled } from '@/utils/homePage'

export const Route = createFileRoute('/_layout/home')({
  // The homepage is behind a feature flag: redirect to the previous landing page when disabled.
  beforeLoad: () => {
    if (!isHomePageEnabled)
      throw redirect({ to: '/questionnaires/stamp', replace: true })
  },
  loader: ({ context: { t } }) => ({ crumb: t('crumb.home') }),
})
