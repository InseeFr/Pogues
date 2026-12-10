import { useTranslation } from 'react-i18next'

import OpenInNewIcon from '../ui/icons/OpenInNewIcon'

export default function AccessibilityPage() {
  const conceptionMail = import.meta.env.VITE_CONTACT_MAIL_CONCEPTION as string
  const { t, i18n } = useTranslation()

  const declarationDate = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: 'short',
  }).format(new Date(2026, 10, 30))
  return (
    <div className="flex items-center justify-center bg-main p-4">
      <div className="flex w-full max-w-5xl flex-col gap-4 ">
        <h2 className="mb-2 text-2xl font-bold md:text-3xl">
          {t('common.accessibilityDeclaration.title')}
        </h2>

        <p>
          {t('common.accessibilityDeclaration.commitment')}
          <br />
          <strong>
            {t('common.accessibilityDeclaration.appliesTo', {
              appName: t('common.appName'),
            })}
          </strong>
        </p>

        <h3 className="text-xl font-bold">
          {t('common.accessibilityDeclaration.conformityHeading')}
        </h3>
        <p className="mb-2">
          <strong>
            {t('common.accessibilityDeclaration.conformityStatus', {
              appName: t('common.appName'),
            })}
          </strong>
        </p>

        <h3 className="text-xl font-bold">
          {t('common.accessibilityDeclaration.establishmentHeading')}
        </h3>
        <p className="mb-2">
          {t('common.accessibilityDeclaration.establishedDate', {
            date: declarationDate,
          })}
        </p>

        <h3 className="text-lg font-bold">
          {t('common.accessibilityDeclaration.technologiesHeading')}
        </h3>
        <ul className="mb-2 list-disc pl-6">
          <li>{t('common.accessibilityDeclaration.technologies.html')}</li>
          <li>{t('common.accessibilityDeclaration.technologies.css')}</li>
          <li>
            {t('common.accessibilityDeclaration.technologies.javascript')}
          </li>
        </ul>

        <h3 className="text-xl font-bold">
          {t('common.accessibilityDeclaration.feedbackHeading')}
        </h3>
        <p className="mb-2">
          {t('common.accessibilityDeclaration.feedbackInstructions')}
        </p>
        <div className="mb-2 flex flex-row items-baseline gap-1">
          {t('common.accessibilityDeclaration.emailLabel')}
          <a
            href={`mailto:${conceptionMail}`}
            className="mt-1 block underline"
            aria-label={t(
              'common.accessibilityDeclaration.emailLinkAriaLabel',
              {
                email: conceptionMail,
                sendEmail: t('common.contactUs.sendEmail'),
              },
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            {conceptionMail}
          </a>
        </div>

        <h3 className="text-xl font-bold">
          {t('common.accessibilityDeclaration.appealsHeading')}
        </h3>
        <p className="mb-2">
          {t('common.accessibilityDeclaration.appealProcedureIntro')}
          <br />
          {t('common.accessibilityDeclaration.appealProcedureCondition')}
        </p>
        <ul className="mb-2 list-disc space-y-2 pl-6">
          <li>
            <div className="flex flex-row items-baseline gap-1">
              {t('common.accessibilityDeclaration.writeMessageTo')}
              <a
                href={`https://www.defenseurdesdroits.fr/nous-contacter-355`}
                className="mt-1 block underline"
                aria-label={t(
                  'common.accessibilityDeclaration.defenderMessageAriaLabel',
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('common.accessibilityDeclaration.defenderName')}
              </a>
              <div>
                <OpenInNewIcon height="16" width="16" />
              </div>
            </div>
          </li>
          <li>
            <div className="flex flex-row items-baseline gap-1">
              {t('common.accessibilityDeclaration.contactDelegate')}
              <a
                href={`https://www.defenseurdesdroits.fr/carte-des-delegues`}
                className="mt-1 block underline"
                aria-label={t(
                  'common.accessibilityDeclaration.delegateAriaLabel',
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('common.accessibilityDeclaration.delegateLink')}
              </a>
              <div>
                <OpenInNewIcon height="16" width="16" />
              </div>
            </div>
          </li>
          <li>
            {t('common.accessibilityDeclaration.postalInstructions')}
            <address className="mt-2 not-italic">
              {t('common.accessibilityDeclaration.defenderName')}
              <br />
              {t('common.accessibilityDeclaration.postalAddressLine1')}
              <br />
              {t('common.accessibilityDeclaration.postalAddressLine2')}
            </address>
          </li>
        </ul>
      </div>
      <div className="w-92 shrink-0 lg:block ml-15">
        <img src="/ContactPenguin.svg" alt="" aria-hidden="true" />
      </div>
    </div>
  )
}
