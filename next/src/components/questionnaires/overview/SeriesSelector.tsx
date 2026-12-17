import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { useState } from 'react'

import ButtonIcon from '@/components/ui/ButtonIcon'
import Autocomplete from '@/components/ui/form/Autocomplete'
import Field from '@/components/ui/form/Field'
import DeleteIcon from '@/components/ui/icons/DeleteIcon'
import type { SerieItem } from '@/models/series'

interface SeriesSelectorProps {
  series?: SerieItem[]
  selectedSerieId?: string
}

/**
 * Allow to select a serie to fetch its questionnaires: selecting one navigates
 * to the questionnaires page of this serie.
 *
 * The field can be cleared to quickly choose another serie: this does not
 * change the page until a new serie is selected. If the list is closed without
 * choosing one, the current serie is displayed again.
 */
export default function SeriesSelector({
  series = [],
  selectedSerieId,
}: Readonly<SeriesSelectorProps>) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [isCleared, setIsCleared] = useState(false)

  const options = series
    .toSorted((a, b) => a.label.localeCompare(b.label))
    .map((serie) => ({ label: serie.label, value: serie.id }))

  const displayedSerieId = isCleared ? undefined : selectedSerieId

  /** Change page based on serie chosen from the selector. */
  function handleSerieSelection(serieId: string) {
    if (!serieId) {
      return
    }
    setIsCleared(false)
    navigate({
      to: '/questionnaires/serie',
      search: { serieId },
    })
  }

  /** Empty the field (without changing page) and open the list of series. */
  function handleClear() {
    setIsCleared(true)
    setIsOpen(true)
  }

  /**
   * When the list is closed without choosing a serie, display the current one
   * again so that the field stays consistent with the displayed questionnaires.
   */
  function handleOpenChange(open: boolean) {
    setIsOpen(open)
    if (!open) {
      setIsCleared(false)
    }
  }

  return (
    <Field label={t('questionnaires.serie')}>
      <div className="flex items-center gap-1">
        <div className="flex-1">
          <Autocomplete
            options={options}
            value={displayedSerieId}
            open={isOpen}
            onOpenChange={handleOpenChange}
            onChange={handleSerieSelection}
            placeholder={t('questionnaires.selectSerie')}
          />
        </div>
        {displayedSerieId ? (
          <ButtonIcon
            Icon={DeleteIcon}
            title={t('common.delete')}
            onClick={handleClear}
          />
        ) : null}
      </div>
    </Field>
  )
}
