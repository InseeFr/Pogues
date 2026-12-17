import { screen } from '@testing-library/react'

import { renderWithRouter } from '@/testing/render'

import SeriesOverview from './SeriesOverview'

describe('SeriesOverview', () => {
  it('renders each series under the translated heading', async () => {
    await renderWithRouter(
      <SeriesOverview
        series={[
          { id: 'series-1', uri: '/series/1', label: 'My superb serie' },
          { id: 'series-2', uri: '/series/2', label: 'Another superb serie' },
        ]}
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'My series' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'My superb serie' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Another superb serie' }),
    ).toBeInTheDocument()
  })

  it('renders the heading without series links when the list is empty', async () => {
    await renderWithRouter(<SeriesOverview series={[]} />)

    expect(
      screen.getByRole('heading', { name: 'My series' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('You do not have access to any serie'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('renders no serie message when series is not provided', async () => {
    await renderWithRouter(<SeriesOverview />)

    expect(
      screen.getByRole('heading', { name: 'My series' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('You do not have access to any serie'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
