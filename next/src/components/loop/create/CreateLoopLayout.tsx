import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly: boolean
}

/** Display "new loop" title and use default content style. */
export default function CreateLoopLayout({
  children,
  isReadonly = true,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper title={t('loop.create.title')} isReadonly={isReadonly}>
      {children}
    </ContentWrapper>
  )
}
