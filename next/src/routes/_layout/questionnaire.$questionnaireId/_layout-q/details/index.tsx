import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { questionnaireDetailsQueryOptions } from '@/api/questionnaireDetails'
import { userSeriesQueryOptions } from '@/api/series'
import { stampsQueryOptions } from '@/api/stamps'
import ErrorComponent from '@/components/layout/ErrorComponent'
import EditQuestionnaireDetails from '@/components/questionnaires/editDetails/EditQuestionnaireDetails'
import DetailsOverviewLayout from '@/components/questionnaires/editDetails/EditQuestionnaireDetailsLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/details/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ params: { questionnaireId }, context: { queryClient } }) => {
    // user series only
    const series = await queryClient.query(userSeriesQueryOptions())
    const questionnaireDetails = await queryClient.query(
      questionnaireDetailsQueryOptions(questionnaireId),
    )
    const stamps = await queryClient.query(stampsQueryOptions())
    return {
      series,
      questionnaireDetails,
      stamps,
    }
  },
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { questionnaireDetails, series, stamps } = Route.useLoaderData()
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <CustomLayout>
      <EditQuestionnaireDetails
        questionnaireId={questionnaireId}
        questionnaireDetails={questionnaireDetails}
        series={series}
        stamps={stamps}
        readOnly={isReadonly}
      />
    </CustomLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <DetailsOverviewLayout isReadonly={!permissions.WRITE}>
      {children}
    </DetailsOverviewLayout>
  )
}
