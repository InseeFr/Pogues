import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ParseResult } from 'papaparse'

import { useContext, useEffect } from 'react'

import {
  basePersonalizationQueryOptions,
  personalizationFromPoguesQueryOptions,
  personalizationKeys,
} from '@/api/personalization'
import ErrorComponent from '@/components/layout/ErrorComponent'
import PersonalizationOverview from '@/components/personalization/overview/PersonalizationOverview'
import PersonalizationOverviewLayout from '@/components/personalization/overview/PersonalizationOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { InterrogationModeDataResponse } from '@/models/personalizationQuestionnaire'

/**
 * Previously handled by Public Enemy
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/personalization/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <CustomErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) => {
    queryClient.invalidateQueries({
      queryKey: personalizationKeys.fromPogues(questionnaireId),
    })
    await queryClient.ensureQueryData({
      ...personalizationFromPoguesQueryOptions(questionnaireId),
    })
  },
  loaderDeps() {
    return { timestamp: Date.now() }
  },
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const navigate = useNavigate()
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  const { data: questionnaire } = useSuspenseQuery(
    personalizationFromPoguesQueryOptions(questionnaireId),
  )
  const {
    data = [
      {} as InterrogationModeDataResponse,
      '' as ParseResult<unknown> | string,
    ],
  } = useQuery<[InterrogationModeDataResponse, ParseResult<unknown> | string]>({
    ...basePersonalizationQueryOptions(questionnaire?.poguesId),
    enabled: !!questionnaire?.id,
    retry: false,
    throwOnError: false,
  })

  const [interrogationData, fileData] = data
  //If questionnaire.id is null or undefined, redirect to personalization creation
  if (!questionnaire?.id) {
    navigate({
      to: '/questionnaire/$questionnaireId/personalization/new',
      params: { questionnaireId },
      replace: true,
    })
    return null
  }

  return (
    <PersonalizationOverviewLayout isReadonly={isReadonly}>
      <PersonalizationOverview
        questionnaireId={questionnaireId}
        data={questionnaire}
        fileData={fileData}
        interrogationData={interrogationData || null}
        isReadonly={isReadonly}
      />
    </PersonalizationOverviewLayout>
  )
}

function CustomErrorComponent({ error }: Readonly<{ error: Error }>) {
  const navigate = useNavigate()
  const questionnaireId = Route.useParams().questionnaireId

  // If no data is found, redirect to the creation page
  useEffect(() => {
    if (error?.message?.includes('404')) {
      navigate({
        to: '/questionnaire/$questionnaireId/personalization/new',
        params: { questionnaireId },
        replace: true,
      })
    }
  }, [error, navigate, questionnaireId])

  return <ErrorComponent error={error} />
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <PersonalizationOverviewLayout isReadonly={!permissions.WRITE}>
      {children}
    </PersonalizationOverviewLayout>
  )
}
