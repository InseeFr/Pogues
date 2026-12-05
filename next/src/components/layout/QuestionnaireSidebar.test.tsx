import { QuestionnairePermissionProvider } from '@/context/QuestionnairePermissionProvider'
import { renderWithRouter } from '@/testing/render'

import QuestionnaireSidebar from './QuestionnaireSidebar'

describe('QuestionnaireSidebar', () => {
  it('displays navigation links', async () => {
    const { getByText } = await renderWithRouter(
      <QuestionnairePermissionProvider
        questionnaireId="questionnaire-id"
        permissions={{ WRITE: true }}
      >
        <QuestionnaireSidebar />
      </QuestionnairePermissionProvider>,
    )

    expect(getByText(/Home/i)).toBeInTheDocument()
    expect(getByText(/Questionnaire/i)).toBeInTheDocument()
    expect(getByText(/Details/i)).toBeInTheDocument()
    expect(getByText(/Codes lists/i)).toBeInTheDocument()
    expect(getByText(/Nomenclatures/i)).toBeInTheDocument()
    expect(getByText(/History/i)).toBeInTheDocument()
    expect(getByText(/Personalization/i)).toBeInTheDocument()
    expect(getByText(/Releases/i)).toBeInTheDocument()
  })

  it('disables the history item when the user cannot edit the questionnaire', async () => {
    const { getByRole } = await renderWithRouter(
      <QuestionnairePermissionProvider
        questionnaireId="questionnaire-id"
        permissions={{ WRITE: false }}
      >
        <QuestionnaireSidebar />
      </QuestionnairePermissionProvider>,
    )

    const historyLink = getByRole('link', { name: /History/i })

    expect(historyLink).toHaveAttribute('aria-disabled', 'true')
    expect(historyLink).toHaveAttribute('tabindex', '-1')
  })
})
