import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import OpenInNewIcon from '../ui/icons/OpenInNewIcon'

/** Application footer featuring documentation, contact information and accessibility declaration pages */
export default function Footer() {
  const { t } = useTranslation()
  const isContactEnabled = import.meta.env.VITE_ENABLE_CONTACT === 'true'

  return (
    <footer
      id="page-footer"
      className="flex flex-col gap-3 bg-negative px-6 py-4 text-negative sm:flex-row sm:items-center sm:justify-between sm:px-12"
      role="contentinfo"
    >
      <p className="text-sm">© {new Date().getFullYear()} Insee</p>
      <nav aria-label={t('common.navigation')}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <Link
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              to="/"
            >
              {t('common.home')}
            </Link>
          </li>
          <li>
            <div className="flex flex-row fill-negative gap-1 items-center">
              <a
                className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                href="https://inseefr.github.io/Bowie/1._Pogues/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('common.documentation')} (${t('common.opensInNewWindow')})`}
              >
                {t('common.documentation')}
              </a>
              <div>
                <OpenInNewIcon height="16" width="16" />
              </div>
            </div>
          </li>
          <li>
            <Link
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              to="/accessibility"
            >
              {t('common.accessibility')}
            </Link>
          </li>
          {isContactEnabled && (
            <li>
              <Link
                className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                to="/contactUs"
              >
                {t('common.contactUs.title')}
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </footer>
  )
}
