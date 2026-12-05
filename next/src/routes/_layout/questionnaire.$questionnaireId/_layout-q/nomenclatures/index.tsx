import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import { nomenclaturesQueryOptions } from '@/api/nomenclatures'
import ErrorComponent from '@/components/layout/ErrorComponent'
import NomenclaturesOverview from '@/components/nomenclatures/NomenclatureOverview'
import NomenclatureOverviewLayout from '@/components/nomenclatures/NomenclatureOverviewLayout'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { type Nomenclature } from '@/models/nomenclature'

/**
 * Main nomenclatures page where we display the various nomenclatures used by
 * our questionnaire for information.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/nomenclatures/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <CustomLayout>
      <ErrorComponent error={error} />
    </CustomLayout>
  ),
  loader: async ({ context: { queryClient }, params: { questionnaireId } }) =>
    queryClient.ensureQueryData(nomenclaturesQueryOptions(questionnaireId)),
})

function RouteComponent() {
  const questionnaireId = Route.useParams().questionnaireId
  const { data }: { data: Nomenclature[] } = useSuspenseQuery(
    nomenclaturesQueryOptions(questionnaireId),
  )
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <NomenclatureOverviewLayout isReadonly={!permissions.WRITE}>
      <NomenclaturesOverview nomenclatures={data} />
    </NomenclatureOverviewLayout>
  )
}

function CustomLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { permissions } = useContext(QuestionnairePermissionContext)

  return (
    <NomenclatureOverviewLayout isReadonly={!permissions.WRITE}>
      {children}
    </NomenclatureOverviewLayout>
  )
}
