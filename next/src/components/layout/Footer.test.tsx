import { screen } from '@testing-library/react'

import { renderWithRouter } from '@/testing/render'

import Footer from './Footer'

describe('Footer', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('renders a link back to the home page', async () => {
    await renderWithRouter(<Footer />)

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    )
  })

  it('provides the target for the footer skip link', async () => {
    await renderWithRouter(<Footer />)

    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', 'page-footer')
  })
})
