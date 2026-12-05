import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { loopMembersQueryOptions, loopQueryOptions } from '@/api/loops'
import { scopesQueryOptions } from '@/api/scopes'
import { variablesQueryOptions } from '@/api/variables'
import ErrorComponent from '@/components/layout/ErrorComponent'
import EditLoop from '@/components/loop/edit/EditLoop'
import EditLoopLayout from '@/components/loop/edit/EditLoopLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Page that allow to update an existing loop.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/loops/loop/$loopId',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <EditLoopLayout>
      <ErrorComponent error={error} />
    </EditLoopLayout>
  ),
  loader: async ({
    context: { queryClient, t },
    params: { questionnaireId, loopId },
  }) => {
    await Promise.all([
      queryClient.ensureQueryData(loopQueryOptions(questionnaireId, loopId)),
      queryClient.ensureQueryData(scopesQueryOptions(questionnaireId)),
      queryClient.ensureQueryData(loopMembersQueryOptions(questionnaireId)),
    ])
    return { crumb: t('crumb.loop', { id: loopId }) }
  },
})

function RouteComponent() {
  const { questionnaireId, loopId } = Route.useParams()

  const { data: loop } = useSuspenseQuery(
    loopQueryOptions(questionnaireId, loopId),
  )
  const { data: scopes } = useSuspenseQuery(scopesQueryOptions(questionnaireId))
  const { data: loopMembers } = useSuspenseQuery(
    loopMembersQueryOptions(questionnaireId),
  )
  const { data: variables } = useSuspenseQuery(
    variablesQueryOptions(questionnaireId),
  )

  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <EditLoopLayout loop={loop} isReadonly={isReadonly}>
      <EditLoop
        questionnaireId={questionnaireId}
        loop={loop}
        scopes={scopes}
        loopMembers={loopMembers}
        variables={variables}
      />
    </EditLoopLayout>
  )
}
