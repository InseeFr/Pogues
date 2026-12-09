import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import ReadonlyWarning from '@/components/layout/ReadonlyWarning'
import { LegacyComponent } from '@/components/legacy'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext'

export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/_legacy-layout',
)({
  component: LegacyLayout,
})

function LegacyLayout() {
  const questionnaireId = Route.useParams().questionnaireId
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE

  return (
    <>
      {isReadonly && <ReadonlyWarning questionnaireId={questionnaireId} />}
      <LegacyComponent isReadonly={isReadonly} />
    </>
  )
}
