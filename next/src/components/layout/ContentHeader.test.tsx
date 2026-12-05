import { renderWithRouter } from '@/testing/render'

import ContentHeader from './ContentHeader'

describe('ContentHeader', () => {
  it('display readonly banner', async () => {
    const { getByText } = await renderWithRouter(
      <ContentHeader isReadonly title="my title" />,
    )

    expect(
      getByText(/You do not have permission to edit this questionnaire./i),
    ).toBeInTheDocument()
  })

  it('display readonly banner with version', async () => {
    const { getByText } = await renderWithRouter(
      <ContentHeader title="my title" isReadonly versionId="id" />,
    )

    expect(
      getByText(/This version of the questionnaire is read-only./i),
    ).toBeInTheDocument()
  })

  it('do not display the readonly banner', async () => {
    const { queryByText } = await renderWithRouter(
      <ContentHeader title="my title" isReadonly={false} />,
    )

    expect(
      queryByText(/This version of the questionnaire is read-only./i),
    ).not.toBeInTheDocument()
    expect(
      queryByText(/You do not have permission to edit this questionnaire./i),
    ).not.toBeInTheDocument()
  })
})
