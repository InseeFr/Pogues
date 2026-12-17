import { renderWithRouter } from '@/testing/render'

import TableQuestionnaires from './TableQuestionnaires'

const questionnaires = [
  {
    id: 'my-id',
    label: 'My questionnaire',
    lastUpdatedDate: '2023-02-01T00:00:00.000Z',
    owner: 'my-owner',
    serie: {
      id: 'my-serie-id',
      uri: 'my-serie-uri',
      label: 'My serie label',
      altLabel: 'My serie alt label',
    },
  },
]

describe('TableQuestionnaires', () => {
  it('displays the serie column by default', async () => {
    const { getByRole, queryByRole } = await renderWithRouter(
      <TableQuestionnaires questionnaires={questionnaires} />,
    )

    expect(
      getByRole('columnheader', { name: 'Serie (short name)' }),
    ).toBeInTheDocument()
    expect(queryByRole('columnheader', { name: 'Stamp' })).toBeNull()
  })

  it('displays the stamp column instead of the serie one', async () => {
    const { getByRole, getByText, queryByRole } = await renderWithRouter(
      <TableQuestionnaires
        questionnaires={questionnaires}
        showSerie={false}
        showStamp
      />,
    )

    expect(getByRole('columnheader', { name: 'Stamp' })).toBeInTheDocument()
    expect(
      queryByRole('columnheader', { name: 'Serie (short name)' }),
    ).toBeNull()
    expect(getByText('my-owner')).toBeInTheDocument()
  })
})
