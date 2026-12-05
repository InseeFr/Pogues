import { ErrorComponent, createFileRoute } from '@tanstack/react-router'

import ContentHeader from '@/components/layout/ContentHeader'
import ReadonlyWarning from '@/components/layout/ReadonlyWarning'
import { LegacyComponent } from '@/components/legacy'

/**
 * Questionnaire page that provide a recap of the various questions used by our
 * questionnaire backup.
 */
export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/version/$versionId/',
)({
  component: RouteComponent,
  errorComponent: ({ error }) => (
    <div className="p-4">
      <ContentHeader title="Questionnaire" />
      <ErrorComponent error={error} />
    </div>
  ),
})

function RouteComponent() {
  const { questionnaireId, versionId } = Route.useParams()

  return (
    <>
      <ReadonlyWarning
        questionnaireId={questionnaireId}
        versionId={versionId}
      />
      <LegacyComponent isReadonly />
    </>
  )
}
