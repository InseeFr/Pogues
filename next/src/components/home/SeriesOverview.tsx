import { useTranslation } from 'react-i18next'

import { SerieItem } from '@/models/series'

import SerieLine from './SerieLine'

interface SerieOverviewProps {
  series?: SerieItem[]
}

/** Display series in a table format. */
export default function SeriesOverview({
  series,
}: Readonly<SerieOverviewProps>) {
  const { t } = useTranslation()
  return (
    <div className="relative mx-auto my-4 w-full max-w-5xl bg-default p-4 border border-default shadow-md grid grid-rows-[auto_1fr_auto]">
      <div className="grid grid-cols-[1fr_auto]">
        <h3>{t('home.mySeries')}</h3>
      </div>
      {series && series.length > 0 ? (
        <div
          className={`grid overflow-hidden grid-rows-[1fr] transition-all mt-2`}
        >
          <div className="overflow-hidden space-y-1">
            <div className="max-h-100 overflow-y-auto pt-3">
              {series.map((serie) => (
                <SerieLine key={serie.id} serie={serie} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3">{t('home.noSerie')}</div>
      )}
    </div>
  )
}
