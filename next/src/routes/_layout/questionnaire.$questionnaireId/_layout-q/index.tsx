import { createFileRoute } from '@tanstack/react-router'

import { useContext } from 'react'

import ReadonlyWarning from '@/components/layout/ReadonlyWarning'
import { LegacyComponent } from '@/components/legacy'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'

/**
 * Main questionnaire page where we display the various questions and allow to
 * edit them and create new ones.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/',
)({
  component: RouteComponent,
})

function RouteComponent() {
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
