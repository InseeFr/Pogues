import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { questionnairesQueryOptions } from '@/api/questionnaires'
import { stampsQueryOptions } from '@/api/stamps'
import ErrorComponent from '@/components/layout/ErrorComponent'
import Questionnaires from '@/components/questionnaires/overview/Questionnaires'
import QuestionnairesOverviewLayout from '@/components/questionnaires/overview/QuestionnairesOverviewLayout'
import { loginLoader } from '@/utils/loginLoader'

const questionnairesSchema = z.object({
  stamp: z.string().optional(),
})

export const Route = createFileRoute('/_layout/questionnaires/stamp')({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loaderDeps: ({ search: { stamp } }) => ({ stamp }),
  beforeLoad: async () => loginLoader(),
  loader: async ({ context: { queryClient, user }, deps: { stamp } }) => {
    const selectedStamp = stamp ?? user!.stamp ?? ''

    await Promise.all([
      queryClient.query({
        ...questionnairesQueryOptions(selectedStamp),
        staleTime: 'static',
      }),
      queryClient.query({
        ...stampsQueryOptions(),
        staleTime: 'static',
      }),
    ])

    return { selectedStamp }
  },
  validateSearch: questionnairesSchema,
})

function RouteComponent() {
  const { selectedStamp } = Route.useLoaderData()
  const { data: questionnaires } = useSuspenseQuery(
    questionnairesQueryOptions(selectedStamp),
  )
  const { data: stamps } = useSuspenseQuery(stampsQueryOptions())

  return (
    <CustomLayout>
      <Questionnaires
        selectorType="stamp"
        selectedStamp={selectedStamp}
        stamps={stamps}
        questionnaires={questionnaires}
      />
    </CustomLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { t } = useTranslation()
  return (
    <QuestionnairesOverviewLayout title={t('questionnaires.title')}>
      {children}
    </QuestionnairesOverviewLayout>
  )
}
