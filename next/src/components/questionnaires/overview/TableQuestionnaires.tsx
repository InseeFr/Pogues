import { useTranslation } from 'react-i18next'

import { QuestionnaireDTO } from '@/api/models/questionnaireDTO'

import QuestionnaireLine from './QuestionnaireLine'

interface TableQuestionnaireProps {
  questionnaires: QuestionnaireDTO[]
  /** Whether the serie column is displayed. Default to `true`. */
  showSerie?: boolean
  /** Whether the stamp column is displayed. Default to `false`. */
  showStamp?: boolean
}

/** Display questionnaires in a table format. */
export default function TableQuestionnaires({
  questionnaires,
  showSerie = true,
  showStamp = false,
}: Readonly<TableQuestionnaireProps>) {
  const { t } = useTranslation()
  return (
    <table className="table-auto border border-default w-full shadow-xl">
      <caption className="sr-only">{t('questionnaires.title')}</caption>
      <thead className="bg-accent">
        <tr className="*:font-semibold *:p-4 text-left">
          <th scope="col">{t('questionnaires.title')}</th>
          {showSerie ? <th scope="col">{t('questionnaires.series')}</th> : null}
          {showStamp ? <th scope="col">{t('questionnaires.stamp')}</th> : null}
          <th scope="col">{t('common.lastUpdated')}</th>
          <th className="w-0" />
        </tr>
      </thead>
      <tbody className="text-default">
        {questionnaires
          .toSorted((a, b) => {
            return b.lastUpdatedDate && a.lastUpdatedDate
              ? Date.parse(b.lastUpdatedDate) - Date.parse(a.lastUpdatedDate)
              : 0
          })
          .map((questionnaire) => (
            <QuestionnaireLine
              questionnaire={questionnaire}
              showSerie={showSerie}
              showStamp={showStamp}
              key={questionnaire.id}
            />
          ))}
      </tbody>
    </table>
  )
}
