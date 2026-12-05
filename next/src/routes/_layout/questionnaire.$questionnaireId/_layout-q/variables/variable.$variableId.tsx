import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { scopesQueryOptions } from '@/api/scopes'
import { variablesQueryOptions } from '@/api/variables'
import ErrorComponent from '@/components/layout/ErrorComponent'
import EditVariable from '@/components/variables/edit/EditVariable'
import EditVariableLayout from '@/components/variables/edit/EditVariableLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Page that allow to update an existing variable.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/variables/variable/$variableId',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <EditVariableLayout>
      <ErrorComponent error={error} />
    </EditVariableLayout>
  ),
  loader: async ({
    context: { queryClient, t },
    params: { questionnaireId, variableId },
  }) => {
    queryClient.ensureQueryData(scopesQueryOptions(questionnaireId))
    queryClient.ensureQueryData(variablesQueryOptions(questionnaireId))
    return { crumb: t('crumb.variable', { id: variableId }) }
  },
})

function RouteComponent() {
  const { questionnaireId, variableId } = Route.useParams()

  const { data: scopes } = useSuspenseQuery(scopesQueryOptions(questionnaireId))
  const { data: variables } = useSuspenseQuery(
    variablesQueryOptions(questionnaireId),
  )

  const variable = variables.find((v) => v.id === variableId)
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <EditVariableLayout variable={variable} isReadonly={isReadonly}>
      <EditVariable
        questionnaireId={questionnaireId}
        variable={variable}
        scopes={scopes}
        variables={variables}
      />
    </EditVariableLayout>
  )
}
