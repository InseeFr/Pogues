import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { questionnairesQueryOptions } from '@/api/questionnaires'
import { stampsQueryOptions } from '@/api/stamps'
import ContentHeader from '@/components/layout/ContentHeader'
import ContentMain from '@/components/layout/ContentMain'
import ErrorComponent from '@/components/layout/ErrorComponent'
import Questionnaires from '@/components/questionnaires/overview/Questionnaires'
import ButtonLink from '@/components/ui/ButtonLink'
import { loginLoader } from '@/utils/loginLoader'

const questionnairesSchema = z.object({
  stamp: z.string().optional(),
})

export const Route = createFileRoute('/_layout/questionnaires/')({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorComponent error={error} />,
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
    <ComponentWrapper>
      <Questionnaires
        selectedStamp={selectedStamp}
        stamps={stamps}
        questionnaires={questionnaires}
      />
    </ComponentWrapper>
  )
}

function ComponentWrapper({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { t } = useTranslation()
  return (
    <>
      <ContentHeader
        isReadonly={false}
        title={t('questionnaires.title')}
        action={
          <ButtonLink to="/questionnaires/new">
            {t('questionnaires.create')}
          </ButtonLink>
        }
      />
      <ContentMain>{children}</ContentMain>
    </>
  )
}
