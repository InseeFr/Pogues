import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { questionnaireDetailsQueryOptions } from '@/api/questionnaireDetails'
import { seriesQueryOptions } from '@/api/series'
import { stampsQueryOptions } from '@/api/stamps'
import ErrorComponent from '@/components/layout/ErrorComponent'
import EditQuestionnaireDetails from '@/components/questionnaires/editDetails/EditQuestionnaireDetails'
import DetailsOverviewLayout from '@/components/questionnaires/editDetails/EditQuestionnaireDetailsLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

//import { agencyQueryOptions } from '@/api/agency'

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
    const series = await queryClient.fetchQuery(seriesQueryOptions())
    //const agencies = await queryClient.fetchQuery(agencyQueryOptions())
    const questionnaireDetails = await queryClient.fetchQuery(
      questionnaireDetailsQueryOptions(questionnaireId),
    )
    const stamps = await queryClient.fetchQuery(stampsQueryOptions())
    return {
      series,
      questionnaireDetails,
      stamps,
      //agencies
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
