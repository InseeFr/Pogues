import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import Field from '@/components/ui/form/Field'
import Select from '@/components/ui/form/Select'
import type { Stamp } from '@/models/stamps'

interface StampsSelectorProps {
  stamps?: Stamp[]
  selectedStamp?: string
}

/**
 * Allow to select a stamp to fetch its questionnaires: selecting one navigates
 * to the questionnaires page of this stamp.
 */
export default function StampsSelector({
  stamps = [],
  selectedStamp,
}: Readonly<StampsSelectorProps>) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const options = stamps
    .toSorted((a, b) => a.label.localeCompare(b.label))
    .map((stamp) => ({ label: stamp.label, value: stamp.id }))

  /** Change page based on stamp chosen from the selector. */
  function handleStampSelection(stamp: string | null) {
    navigate({
      to: '/questionnaires/stamp',
      search: stamp ? { stamp } : {},
    })
  }

  return (
    <Field label={t('questionnaires.stamp')}>
      <Select
        onChange={handleStampSelection}
        options={options}
        value={selectedStamp}
      />
    </Field>
  )
}
