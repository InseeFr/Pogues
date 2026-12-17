import { useTranslation } from 'react-i18next'

import { SerieItem } from '@/models/series'

import SeriesOverview from './SeriesOverview'
import StampOverview from './StampOverview'

interface HomeProps {
  name: string
  stamp?: string
  series?: SerieItem[]
}

export default function Home({ name, stamp, series }: Readonly<HomeProps>) {
  const { t } = useTranslation()

  return (
    <div>
      <div className="flex items-center justify-center pb-4">
        <h2 className="text-3xl font-bold">
          {t('home.welcome', { name: name })}
        </h2>
      </div>
      <StampOverview stamp={stamp} />
      <SeriesOverview series={series} />
    </div>
  )
}
