import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderWithI18n } from '@/testing/render'

import StampsSelector from './StampsSelector'

const mockNavigate = vi.fn()

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const stamps = [
  { id: 'stamp-b', label: 'Stamp B' },
  { id: 'stamp-a', label: 'Stamp A' },
]

describe('StampsSelector', () => {
  beforeEach(() => {
    mockNavigate.mockReset()
  })

  it('navigates to the questionnaires of the chosen stamp', async () => {
    const user = userEvent.setup()
    renderWithI18n(<StampsSelector stamps={stamps} selectedStamp="stamp-a" />)

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: 'Stamp B' }))

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/questionnaires/stamp',
      search: { stamp: 'stamp-b' },
    })
  })
})
