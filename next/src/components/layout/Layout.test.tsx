import { screen } from '@testing-library/react'

import { renderWithI18n } from '@/testing/render'

import Layout from './Layout'

vi.mock('@tanstack/react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-router')>()

  return {
    ...actual,
    useRouteContext: () => ({ user: undefined }),
  }
})

vi.mock('./Footer', () => ({
  default: () => null,
}))

vi.mock('./Header', () => ({
  default: () => null,
}))

describe('Layout', () => {
  it('renders skip links targeting the main content and footer', () => {
    renderWithI18n(
      <Layout>
        <p>Page content</p>
      </Layout>,
    )

    const skipNavigation = screen.getByRole('navigation', {
      name: 'Skip navigation',
    })
    const mainContentLink = screen.getByRole('link', {
      name: 'Skip to main content',
    })
    const footerLink = screen.getByRole('link', { name: 'Skip to footer' })

    expect(skipNavigation).toContainElement(mainContentLink)
    expect(skipNavigation).toContainElement(footerLink)
    expect(mainContentLink).toHaveAttribute('href', '#main-content')
    expect(footerLink).toHaveAttribute('href', '#page-footer')
  })

  it('provides a focusable main-content target', () => {
    renderWithI18n(
      <Layout>
        <p>Page content</p>
      </Layout>,
    )

    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
  })
})
