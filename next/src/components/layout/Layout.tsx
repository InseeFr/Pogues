import { useRouteContext } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import Footer from './Footer'
import Header from './Header'

interface LayoutProps {
  children: React.ReactNode
}

/** Global layout of the app, used for every page. */
export default function Layout({ children }: Readonly<LayoutProps>) {
  const { t } = useTranslation()
  const { user } = useRouteContext({
    from: '__root__',
  })
  return (
    <div className="grid min-h-screen grid-rows-[var(--header-height)_1fr_auto] bg-main">
      <nav
        className="sr-only focus-within:not-sr-only focus-within:fixed focus-within:left-4 focus-within:top-4 focus-within:z-50 focus-within:flex focus-within:flex-wrap focus-within:gap-x-6 focus-within:gap-y-2 focus-within:bg-negative focus-within:px-6 focus-within:py-2 focus-within:text-negative"
        aria-label={t('common.skipNavigation')}
      >
        <a
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          href="#main-content"
        >
          {t('common.skipToMainContent')}
        </a>
        <a
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          href="#page-footer"
        >
          {t('common.skipToFooter')}
        </a>
      </nav>
      <Header user={user} />
      <main id="main-content" className="min-h-0 bg-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
