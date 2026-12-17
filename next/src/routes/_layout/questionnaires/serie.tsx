import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { questionnairesQueryOptions } from '@/api/questionnaires'
import { seriesQueryOptions } from '@/api/series'
import ErrorComponent from '@/components/layout/ErrorComponent'
import Questionnaires from '@/components/questionnaires/overview/Questionnaires'
import QuestionnairesOverviewLayout from '@/components/questionnaires/overview/QuestionnairesOverviewLayout'
import { loginLoader } from '@/utils/loginLoader'

const questionnairesBySerieSchema = z.object({
  serieId: z.string().optional(),
})

export const Route = createFileRoute('/_layout/questionnaires/serie')({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loaderDeps: ({ search: { serieId } }) => ({ serieId }),
  beforeLoad: async () => loginLoader(),
  loader: async ({ context: { queryClient }, deps: { serieId } }) => {
    await Promise.all([
      queryClient.query({
        ...seriesQueryOptions(),
        staleTime: 'static',
      }),
      serieId
        ? queryClient.query({
            ...questionnairesQueryOptions(undefined, serieId),
            staleTime: 'static',
          })
        : undefined,
    ])

    return { serieId }
  },
  validateSearch: questionnairesBySerieSchema,
})

function RouteComponent() {
  const { serieId } = Route.useLoaderData()
  const { data: series } = useSuspenseQuery(seriesQueryOptions())
  const { data: questionnaires } = useQuery({
    ...questionnairesQueryOptions(undefined, serieId),
    enabled: !!serieId,
  })

  return (
    <CustomLayout>
      <Questionnaires
        selectorType="serie"
        selectedSerieId={serieId}
        series={series}
        questionnaires={questionnaires}
      />
    </CustomLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { t } = useTranslation()
  return (
    <QuestionnairesOverviewLayout title={t('questionnaires.bySerieTitle')}>
      {children}
    </QuestionnairesOverviewLayout>
  )
}
