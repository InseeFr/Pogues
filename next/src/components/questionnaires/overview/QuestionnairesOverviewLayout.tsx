import { useTranslation } from 'react-i18next'

import ContentWrapper from '@/components/layout/ContentWrapper'
import ButtonLink from '@/components/ui/ButtonLink'

type Props = {
  children: React.ReactNode
  /** Title of the page. */
  title: string
}

/**
 * Display the questionnaires list title with the "create a questionnaire"
 * action and use default content style.
 */
export default function QuestionnairesOverviewLayout({
  children,
  title,
}: Readonly<Props>) {
  const { t } = useTranslation()

  return (
    <ContentWrapper
      title={title}
      isReadonly={false}
      action={
        <ButtonLink to="/questionnaires/new">
          {t('questionnaires.create')}
        </ButtonLink>
      }
    >
      {children}
    </ContentWrapper>
  )
}
