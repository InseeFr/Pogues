import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderWithI18n } from '@/testing/render'

import SeriesSelector from './SeriesSelector'

const mockNavigate = vi.fn()

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const series = [
  { id: 's2', uri: 'uri2', label: 'Serie B' },
  { id: 's1', uri: 'uri1', label: 'Serie A' },
]

describe('SeriesSelector', () => {
  beforeEach(() => {
    mockNavigate.mockReset()
  })

  it('displays the selected serie', () => {
    renderWithI18n(<SeriesSelector series={series} selectedSerieId="s1" />)

    expect(screen.getByRole('combobox')).toHaveValue('Serie A')
  })

  it('does not display the reset button when no serie is selected', () => {
    renderWithI18n(<SeriesSelector series={series} />)

    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()
  })

  it('clears the field without changing page', async () => {
    const user = userEvent.setup()
    renderWithI18n(<SeriesSelector series={series} selectedSerieId="s1" />)

    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(screen.getByRole('combobox')).toHaveValue('')
    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('displays the current serie again when the list is closed without choosing one', async () => {
    const user = userEvent.setup()
    renderWithI18n(<SeriesSelector series={series} selectedSerieId="s1" />)

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByRole('combobox')).toHaveValue('')

    await user.keyboard('{Escape}')

    expect(screen.getByRole('combobox')).toHaveValue('Serie A')
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('navigates to the new serie chosen after clearing the field', async () => {
    const user = userEvent.setup()
    renderWithI18n(<SeriesSelector series={series} selectedSerieId="s1" />)

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    await user.click(await screen.findByRole('option', { name: 'Serie B' }))

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/questionnaires/serie',
      search: { serieId: 's2' },
    })
  })

  it('navigates to the questionnaires of the chosen serie', async () => {
    const user = userEvent.setup()
    renderWithI18n(<SeriesSelector series={series} />)

    await user.type(screen.getByRole('combobox'), 'Serie B')
    await user.click(await screen.findByRole('option', { name: 'Serie B' }))

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/questionnaires/serie',
      search: { serieId: 's2' },
    })
  })
})
