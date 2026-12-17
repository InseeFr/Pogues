import { renderWithRouter } from '@/testing/render'

import QuestionnairesOverviewLayout from './QuestionnairesOverviewLayout'

describe('QuestionnairesOverviewLayout', () => {
  it('displays title, children and create questionnaire button', async () => {
    const { getByRole, getByText } = await renderWithRouter(
      <QuestionnairesOverviewLayout title="My title">
        Hello world
      </QuestionnairesOverviewLayout>,
    )

    expect(getByText('My title')).toBeInTheDocument()
    expect(getByText('Hello world')).toBeInTheDocument()

    const createButton = getByRole('link', { name: /Create a questionnaire/i })

    expect(createButton).toBeEnabled()
    expect(createButton).toHaveAttribute('href', '/questionnaires/new')
  })
})
