import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

/** Display "personalization" title and use default content style. */
export default function PersonalizationOverviewLayout({
  children,
  isReadonly = true,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper title={t('personalization.title')} isReadonly={isReadonly}>
      {children}
    </ContentWrapper>
  )
}
