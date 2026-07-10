'use client'

import Link from 'next/link'
import { useTranslation } from '@/components/i18n/LanguageProvider'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 md:pt-[8.5rem]">
      <div className="text-center">
        <p className="font-display text-8xl font-light text-stone-200 mb-6">404</p>
        <h1 className="font-display text-3xl font-light text-stone-900 mb-4">{t.misc.notFoundTitle}</h1>
        <p className="text-stone-500 mb-10">{t.misc.notFoundBody}</p>
        <Link href="/" className="btn-primary px-8 py-3 text-sm">
          {t.misc.notFoundCta}
        </Link>
      </div>
    </div>
  )
}
