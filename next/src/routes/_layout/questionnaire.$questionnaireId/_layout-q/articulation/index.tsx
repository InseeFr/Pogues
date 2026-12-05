import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { articulationQueryOptions } from '@/api/articulation'
import { ArticulationOverview } from '@/components/articulation/overview/ArticulationOverview'
import ArticulationOverviewErrorComponent from '@/components/articulation/overview/layout/ArticulationOverviewErrorComponent'
import ArticulationOverviewLayout from '@/components/articulation/overview/layout/ArticulationOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Main articulation page where we display the articulation items of our
 * questionnaire and allow to set them.
 *
 * This functionality is only available to questionnaire in CATI or CAPI,
 * with a roundabout.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/articulation/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ArticulationOverviewErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) =>
    queryClient.ensureQueryData(articulationQueryOptions(questionnaireId)),
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data: articulation } = useSuspenseQuery(
    articulationQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <ArticulationOverviewLayout isReadonly={isReadonly}>
      <ArticulationOverview
        questionnaireId={questionnaireId}
        articulationItems={articulation.items}
        readonly={isReadonly}
      />
    </ArticulationOverviewLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <ArticulationOverviewLayout isReadonly={!permissions.WRITE}>
      {children}
    </ArticulationOverviewLayout>
  )
}
