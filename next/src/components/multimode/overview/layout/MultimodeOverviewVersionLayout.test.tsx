import { renderWithRouter } from '@/testing/render'

import MultimodeOverviewVersionLayout from './MultimodeOverviewVersionLayout'

describe('MultimodeOverviewVersionLayout', () => {
  it('is readonly and displays title and children', async () => {
    const { getByText } = await renderWithRouter(
      <MultimodeOverviewVersionLayout
        questionnaireId="my-q-id"
        versionId="my-v-id"
      >
        Hello world
      </MultimodeOverviewVersionLayout>,
    )

    expect(getByText('Mode-change rules')).toBeInTheDocument()
    expect(getByText('Hello world')).toBeInTheDocument()
    expect(
      getByText('This version of the questionnaire is read-only.'),
    ).toBeInTheDocument()
  })
})
