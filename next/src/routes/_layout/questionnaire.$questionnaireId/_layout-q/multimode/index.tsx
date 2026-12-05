import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { multimodeQueryOptions } from '@/api/multimode'
import MultimodeOverview from '@/components/multimode/overview/MultimodeOverview'
import MultimodeOverviewErrorComponent from '@/components/multimode/overview/layout/MultimodeOverviewErrorComponent'
import MultimodeOverviewLayout from '@/components/multimode/overview/layout/MultimodeOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { type MultimodeIsMovedRules } from '@/models/multimode'

/**
 * Display the current questionnaire multimode and allow to set them.
 *
 * This functionality is only available to questionnaire in CAWI
 * and (CATI or CAPI).
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/multimode/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <MultimodeOverviewErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) =>
    queryClient.ensureQueryData(multimodeQueryOptions(questionnaireId)),
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data }: { data: MultimodeIsMovedRules } = useSuspenseQuery(
    multimodeQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <MultimodeOverviewLayout isReadonly={isReadonly}>
      <MultimodeOverview
        questionnaireId={questionnaireId}
        isMovedRules={data}
        readonly={isReadonly}
      />
    </MultimodeOverviewLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <MultimodeOverviewLayout isReadonly={!permissions.WRITE}>
      {children}
    </MultimodeOverviewLayout>
  )
}
