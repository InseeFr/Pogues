import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { scopesQueryOptions } from '@/api/scopes'
import { variablesQueryOptions } from '@/api/variables'
import ErrorComponent from '@/components/layout/ErrorComponent'
import CreateVariable from '@/components/variables/create/CreateVariable'
import CreateVariableLayout from '@/components/variables/create/CreateVariableLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { Variable } from '@/models/variables'

/**
 * Page that allow to create a new code list.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/variables/new',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CreateVariableLayout>
      <ErrorComponent error={error} />
    </CreateVariableLayout>
  ),
  loader: async ({
    context: { queryClient, t },
    params: { questionnaireId },
  }) => {
    queryClient.ensureQueryData(scopesQueryOptions(questionnaireId))
    return { crumb: t('crumb.new') }
  },
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId

  const { data: scopes } = useSuspenseQuery(scopesQueryOptions(questionnaireId))

  const { data: variables }: { data: Variable[] } = useSuspenseQuery(
    variablesQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <CreateVariableLayout isReadonly={isReadonly}>
      <CreateVariable
        questionnaireId={questionnaireId}
        scopes={scopes}
        variables={variables}
      />
    </CreateVariableLayout>
  )
}
