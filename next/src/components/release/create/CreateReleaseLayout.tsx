import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

export default function CreateReleaseLayout({
  children,
  isReadonly,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper title={t('release.create.title')} isReadonly={isReadonly}>
      {children}
    </ContentWrapper>
  )
}
