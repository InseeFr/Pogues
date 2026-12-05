import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { versionsQueryOptions } from '@/api/versions'
import ErrorComponent, {
  type LegacyPoguesError,
} from '@/components/layout/ErrorComponent'
import VersionsOverview from '@/components/versions/VersionsOverview'
import VersionsOverviewLayout from '@/components/versions/VersionsOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { type Version } from '@/models/version'

const FORBIDDEN_ERROR: LegacyPoguesError = {
  statusCode: 403,
  message: 'Forbidden',
  name: 'Error',
}

/**
 * Versions page where we display the previous questionnaire save and allow to
 * access them in readonly.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/versions',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorComponent error={error} />,
  loader: ({ context: { t } }) => ({ crumb: t('crumb.history') }),
})

function RouteComponent() {
  const { permissions } = useContext(QuestionnairePermissionContext)

  if (!permissions.WRITE) {
    return <ErrorComponent error={FORBIDDEN_ERROR} />
  }

  return <AuthorizedRouteComponent />
}

function AuthorizedRouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data }: { data: Version[] } = useSuspenseQuery(
    versionsQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <VersionsOverviewLayout isReadonly={isReadonly}>
      <VersionsOverview questionnaireId={questionnaireId} versions={data} />
    </VersionsOverviewLayout>
  )
}
