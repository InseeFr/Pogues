import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

/** Display "edit personalization" title and use default content style. */
export default function EditPersonalizationLayout({
  children,
  isReadonly,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper
      title={t('personalization.edit.title')}
      isReadonly={isReadonly}
    >
      {children}
    </ContentWrapper>
  )
}
