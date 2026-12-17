import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { userSeriesQueryOptions } from '@/api/series'
import Home from '@/components/home/Home'
import ContentHeader from '@/components/layout/ContentHeader'
import ContentMain from '@/components/layout/ContentMain'
import ErrorComponent from '@/components/layout/ErrorComponent'
import { loginLoader } from '@/utils/loginLoader'
import { computeUserName } from '@/utils/user'

const questionnairesSchema = z.object({
  stamp: z.string().optional(),
})

export const Route = createFileRoute('/_layout/home/')({
  component: RouteComponent,
  errorComponent: ({ error }) => <ErrorComponent error={error} />,
  loaderDeps: ({ search: { stamp } }) => ({ stamp }),
  beforeLoad: async () => loginLoader(),
  loader: async ({ context: { queryClient, user }, deps: { stamp } }) => {
    const name = computeUserName(user)
    const selectedStamp = stamp ?? user!.stamp ?? ''
    const series = await queryClient.query(userSeriesQueryOptions())

    return { name, selectedStamp, series }
  },
  validateSearch: questionnairesSchema,
})

function RouteComponent() {
  const { name, selectedStamp, series } = Route.useLoaderData()

  return (
    <ComponentWrapper>
      <Home name={name} stamp={selectedStamp} series={series} />
    </ComponentWrapper>
  )
}
function ComponentWrapper({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { t } = useTranslation()
  return (
    <>
      <ContentHeader title={t('home.title')} isReadonly={false} />
      <ContentMain>{children}</ContentMain>
    </>
  )
}
