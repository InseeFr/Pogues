import { useTranslation } from 'react-i18next'

import { useState } from 'react'

import { QuestionnaireDTO } from '@/api/models/questionnaireDTO'
import Field from '@/components/ui/form/Field'
import Input from '@/components/ui/form/Input'
import type { SerieItem } from '@/models/series'
import type { Stamp } from '@/models/stamps'

import SeriesSelector from './SeriesSelector'
import StampsSelector from './StampsSelector'
import TableQuestionnaires from './TableQuestionnaires'

type QuestionnairesProps = {
  questionnaires?: QuestionnaireDTO[]
} & (
  | {
      /** Questionnaires are fetched by stamp. */
      selectorType: 'stamp'
      selectedStamp: string
      stamps?: Stamp[]
    }
  | {
      /** Questionnaires are fetched by serie */
      selectorType: 'serie'
      selectedSerieId?: string
      series?: SerieItem[]
    }
)

/** Display the page with the questionnaires and various filters options. */
export default function Questionnaires(props: Readonly<QuestionnairesProps>) {
  const { questionnaires = [], selectorType } = props
  const { t } = useTranslation()
  const [filter, setFilter] = useState<string>('')
  const isSerieMissing = selectorType === 'serie' && !props.selectedSerieId

  return (
    <>
      <div className="grid grid-cols-[1fr_3fr] space-x-4">
        <div>
          {selectorType === 'stamp' ? (
            <StampsSelector
              selectedStamp={props.selectedStamp}
              stamps={props.stamps}
            />
          ) : (
            <SeriesSelector
              selectedSerieId={props.selectedSerieId}
              series={props.series}
            />
          )}
        </div>
        <div>
          <Field label={t('questionnaires.search')}>
            <Input
              placeholder={t('questionnaires.search')}
              value={filter}
              onValueChange={(value) => setFilter(value)}
              disabled={isSerieMissing}
            />
          </Field>
        </div>
      </div>
      {isSerieMissing ? (
        <p className="text-secondary italic">
          {t('questionnaires.noSerieSelected')}
        </p>
      ) : (
        <TableQuestionnaires
          showSerie={selectorType === 'stamp'}
          showStamp={selectorType === 'serie'}
          questionnaires={questionnaires.filter((q) => {
            return (
              q.label.toLowerCase().includes(filter.toLowerCase()) ||
              q.id.toLowerCase().includes(filter.toLowerCase())
            )
          })}
        />
      )}
    </>
  )
}
