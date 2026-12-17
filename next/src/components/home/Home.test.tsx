import { screen } from '@testing-library/react'

import { renderWithRouter } from '@/testing/render'

import Home from './Home'

describe('Home', () => {
  it('renders the welcome message and both sections', async () => {
    await renderWithRouter(<Home name="Maelle" />)

    expect(
      screen.getByRole('heading', { name: 'Welcome Maelle' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'My stamps' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'My series' }),
    ).toBeInTheDocument()
  })

  it('renders stamp and series overviews when data is provided', async () => {
    await renderWithRouter(
      <Home
        name="Ada"
        stamp="ada-stamp"
        series={[
          { id: 'series-1', uri: '/series/1', label: 'My superb serie' },
        ]}
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'My stamps' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ada-stamp' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'My series' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'My superb serie' }),
    ).toBeInTheDocument()
  })
})
