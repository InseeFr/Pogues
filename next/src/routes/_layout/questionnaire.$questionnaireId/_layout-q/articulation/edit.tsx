import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import {
  articulationQueryOptions,
  articulationVariablesQueryOptions,
} from '@/api/articulation'
import EditArticulation from '@/components/articulation/edit/EditArticulation'
import EditArticulationLayout from '@/components/articulation/edit/EditArticulationLayout'
import ErrorComponent from '@/components/layout/ErrorComponent'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Page for editing the existing articulation items of a questionnaire.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/articulation/edit',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <EditArticulationLayout>
      <ErrorComponent error={error} />
    </EditArticulationLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) => {
    await Promise.all([
      queryClient.ensureQueryData(articulationQueryOptions(questionnaireId)),
      queryClient.ensureQueryData(
        articulationVariablesQueryOptions(questionnaireId),
      ),
    ])
  },
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data: articulation } = useSuspenseQuery(
    articulationQueryOptions(questionnaireId),
  )
  const { data: variables } = useSuspenseQuery(
    articulationVariablesQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <EditArticulationLayout isReadonly={isReadonly}>
      <EditArticulation
        questionnaireId={questionnaireId}
        variables={variables}
        articulationItems={articulation.items}
      />
    </EditArticulationLayout>
  )
}
