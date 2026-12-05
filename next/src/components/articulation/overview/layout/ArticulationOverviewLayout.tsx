import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

/** Display "articulations" title and use default content style. */
export default function ArticulationOverviewLayout({
  children,
  isReadonly = true,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper title={t('articulation.title')} isReadonly={isReadonly}>
      {children}
    </ContentWrapper>
  )
}
