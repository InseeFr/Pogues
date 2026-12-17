import { screen } from '@testing-library/react'

import { renderWithRouter } from '@/testing/render'

import SerieLine from './SerieLine'

describe('SerieLine', () => {
  it('renders the series label as a questionnaires link', async () => {
    await renderWithRouter(
      <SerieLine
        serie={{ id: 'series-1', uri: '/series/1', label: 'My superb serie' }}
      />,
    )

    expect(
      screen.getByRole('link', { name: 'My superb serie' }),
    ).toHaveAttribute('href', '/questionnaires/serie?serieId=series-1')
  })
})
