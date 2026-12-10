import { screen } from '@testing-library/react'

import { renderWithI18n } from '@/testing/render'

import AccessibilityPage from './Accessibility'

describe('AccessibilityPage', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('renders the declaration and technologies used by the application', () => {
    renderWithI18n(<AccessibilityPage />)

    expect(
      screen.getByRole('heading', {
        name: 'Accessibility statement',
        level: 2,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Compliance status', level: 3 }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /This accessibility statement applies to the Pogues application\./,
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /The Pogues application is not compliant with the General Accessibility Improvement Framework/,
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('HTML5')).toBeInTheDocument()
    expect(screen.getByText('CSS')).toBeInTheDocument()
    expect(
      screen.getByText('JavaScript / TypeScript (React, Tailwind CSS)'),
    ).toBeInTheDocument()

    const expectedDate = new Intl.DateTimeFormat('en', {
      dateStyle: 'short',
    }).format(new Date(2026, 10, 30))

    expect(
      screen.getByText(`This statement was prepared on ${expectedDate}.`),
    ).toBeInTheDocument()
  })

  it('renders the conception email as mail link', () => {
    vi.stubEnv('VITE_CONTACT_MAIL_CONCEPTION', 'conception@example.com')

    renderWithI18n(<AccessibilityPage />)

    expect(
      screen.getByRole('link', {
        name: 'conception@example.com (Send email)',
      }),
    ).toHaveAttribute('href', 'mailto:conception@example.com')
  })

  it('renders appeal links with accessible labels and new-window attributes', () => {
    renderWithI18n(<AccessibilityPage />)

    const defenderLink = screen.getByRole('link', {
      name: 'Defender of Rights (open in a new window)',
    })
    const delegateLink = screen.getByRole('link', {
      name: 'Defender of Rights delegate near you (open in a new window)',
    })

    expect(defenderLink).toHaveAttribute(
      'href',
      'https://www.defenseurdesdroits.fr/nous-contacter-355',
    )
    expect(delegateLink).toHaveAttribute(
      'href',
      'https://www.defenseurdesdroits.fr/carte-des-delegues',
    )

    for (const link of [defenderLink, delegateLink]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
