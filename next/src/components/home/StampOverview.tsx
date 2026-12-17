import { useTranslation } from 'react-i18next'

import ButtonLink from '../ui/ButtonLink'

interface StampOverviewProps {
  stamp?: string
}

/** Display user stamps */
export default function StampOverview({ stamp }: Readonly<StampOverviewProps>) {
  const { t } = useTranslation()
  return (
    <div className="relative mx-auto my-4 w-full max-w-5xl bg-default p-4 border border-default shadow-md grid grid-rows-[auto_1fr_auto]">
      <div className="flex items-baseline justify-between gap-4">
        <h3>{t('home.myStamp')}</h3>
        {stamp ? (
          <ButtonLink to={'/questionnaires/stamp'} search={{ stamp }}>
            {stamp}
          </ButtonLink>
        ) : (
          <div>{t('home.noStamp')}</div>
        )}
      </div>
    </div>
  )
}
