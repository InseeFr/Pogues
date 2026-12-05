import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'

type Props = {
  children: React.ReactNode
  isReadonly?: boolean
}

/** Display "new articulation" title and use default content style. */
export default function CreateArticulationLayout({
  children,
  isReadonly,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper
      title={t('articulation.create.title')}
      isReadonly={isReadonly}
    >
      {children}
    </ContentWrapper>
  )
}
