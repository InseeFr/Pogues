import { screen } from '@testing-library/react'

import { renderWithRouter } from '@/testing/render'

import StampOverview from './StampOverview'

describe('StampOverview', () => {
  it('renders the stamp as a questionnaires link with the stamp search value', async () => {
    await renderWithRouter(<StampOverview stamp="maelle-stamp" />)

    expect(
      screen.getByRole('heading', { name: 'My stamps' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'maelle-stamp' })).toHaveAttribute(
      'href',
      '/questionnaires/stamp?stamp=maelle-stamp',
    )
  })
  it('renders no stamp message when no stamp is provided', async () => {
    await renderWithRouter(<StampOverview />)

    expect(
      screen.getByRole('heading', { name: 'My stamps' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('You do not have access to any stamp'),
    ).toBeInTheDocument()
  })
})
