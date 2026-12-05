import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { scopesQueryOptions } from '@/api/scopes'
import { variablesQueryOptions } from '@/api/variables'
import ErrorComponent from '@/components/layout/ErrorComponent'
import VariablesOverview from '@/components/variables/overview/VariablesOverview'
import VariablesOverviewLayout from '@/components/variables/overview/VariablesOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { type Variable } from '@/models/variables'

export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/variables/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) => {
    queryClient.ensureQueryData(variablesQueryOptions(questionnaireId))
    queryClient.ensureQueryData(scopesQueryOptions(questionnaireId))
  },
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data }: { data: Variable[] } = useSuspenseQuery(
    variablesQueryOptions(questionnaireId),
  )
  const { data: scopes } = useSuspenseQuery(scopesQueryOptions(questionnaireId))
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <CustomLayout>
      <VariablesOverview
        questionnaireId={questionnaireId}
        variables={data}
        scopeLabels={scopes}
        readonly={isReadonly}
      />
    </CustomLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { questionnaireId } = Route.useParams()
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <VariablesOverviewLayout
      questionnaireId={questionnaireId}
      isReadonly={!permissions.WRITE}
    >
      {children}
    </VariablesOverviewLayout>
  )
}
