import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { codesListsQueryOptions } from '@/api/codesLists'
import CodesListOverviewLayout from '@/components/codesLists/overview/CodesListOverviewLayout'
import CodesListsOverview from '@/components/codesLists/overview/CodesListsOverview'
import ErrorComponent from '@/components/layout/ErrorComponent'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Main code lists page where we display the various codes lists related to our
 * questionnaire and allow to edit them and create new ones.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/codes-lists/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) =>
    queryClient.ensureQueryData(codesListsQueryOptions(questionnaireId)),
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data: codesLists } = useSuspenseQuery(
    codesListsQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <CustomLayout>
      <CodesListsOverview
        questionnaireId={questionnaireId}
        codesLists={codesLists}
        readonly={isReadonly}
      />
    </CustomLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { questionnaireId } = Route.useParams()
  const { permissions } = useContext(QuestionnairePermissionContext)
  return (
    <CodesListOverviewLayout
      questionnaireId={questionnaireId}
      isReadonly={!permissions.WRITE}
    >
      {children}
    </CodesListOverviewLayout>
  )
}
