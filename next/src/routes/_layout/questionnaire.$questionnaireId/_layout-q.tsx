import { useSuspenseQuery } from '@tanstack/react-query'
import { Outlet, createFileRoute } from '@tanstack/react-router'

import { questionnairePermissionQueryOptions } from '@/api/questionnaires'
import QuestionnaireLayout from '@/components/layout/QuestionnaireLayout'
import { QuestionnairePermissionProvider } from '@/context/QuestionnairePermissionProvider'
import { loginLoader } from '@/utils/loginLoader'

/** Display a layout for questionnaire page with additional options. */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q',
)({
  beforeLoad: async () => loginLoader(),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) => {
    await queryClient.query({
      ...questionnairePermissionQueryOptions(questionnaireId),
      //TODO: Set a proper stale time
      staleTime: 'static',
    })
  },
  component: RouteComponent,
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data: permission } = useSuspenseQuery(
    questionnairePermissionQueryOptions(questionnaireId),
  )

  return (
    <QuestionnairePermissionProvider
      questionnaireId={questionnaireId}
      permissions={permission}
    >
      <QuestionnaireLayout>
        <Outlet />
      </QuestionnaireLayout>
    </QuestionnairePermissionProvider>
  )
}
