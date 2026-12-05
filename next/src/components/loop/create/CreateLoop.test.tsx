import { screen } from '@testing-library/react'

import { renderWithQuestionnairePermissions } from '@/testing/render'

import CreateLoop from './CreateLoop'

vi.mock('@/components/ui/form/VTLEditor')

describe('CreateLoop', () => {
  it('should show the loop form', async () => {
    await renderWithQuestionnairePermissions(
      <CreateLoop questionnaireId="q-id" scopes={new Map()} loopMembers={[]} />,
    )

    expect(
      screen.getByRole('textbox', { name: /Loop name/i }),
    ).toBeInTheDocument()
  })
})
