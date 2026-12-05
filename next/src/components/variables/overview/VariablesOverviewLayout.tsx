import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'
import ButtonLink from '@/components/ui/ButtonLink'

type Props = {
  children: React.ReactNode
  questionnaireId?: string
  isReadonly?: boolean
}

/** Display "variables" title and use default content style. */
export default function VariablesOverviewLayout({
  children,
  questionnaireId = '',
  isReadonly = true,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper
      action={
        isReadonly ? undefined : (
          <ButtonLink
            to="/questionnaire/$questionnaireId/variables/new"
            params={{ questionnaireId }}
          >
            {t('variables.create')}
          </ButtonLink>
        )
      }
      isReadonly={isReadonly}
      title={t('variables.title')}
    >
      {children}
    </ContentWrapper>
  )
}
