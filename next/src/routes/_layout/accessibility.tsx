import {
  ErrorComponent as RouteErrorComponent,
  createFileRoute,
} from '@tanstack/react-router'

import AccessibilityPage from '@/components/accessibility/Accessibility'
import ContentMain from '@/components/layout/ContentMain'

export const Route = createFileRoute('/_layout/accessibility')({
  component: RouteComponent,
  errorComponent: ({ error }) => <RouteErrorComponent error={error} />,
  loader: ({ context: { t } }) => ({
    crumb: t('common.accessibility'),
  }),
})

function RouteComponent() {
  return (
    <ContentMain>
      <AccessibilityPage />
    </ContentMain>
  )
}
