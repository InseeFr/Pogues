import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

/** Display "create personalization" title and use default content style. */
export default function CreatePersonalizationLayout({
  children,
  isReadonly = true,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper
      title={t('personalization.create.title')}
      isReadonly={isReadonly}
    >
      {children}
    </ContentWrapper>
  )
}
