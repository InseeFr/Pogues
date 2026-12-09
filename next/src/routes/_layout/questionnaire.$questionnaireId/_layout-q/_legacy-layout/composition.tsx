import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_layout/questionnaire/$questionnaireId/_layout-q/_legacy-layout/composition',
)({
  component: () => null,
})
