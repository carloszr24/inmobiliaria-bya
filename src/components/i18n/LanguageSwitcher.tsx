'use client'

import { LOCALES } from '@/lib/i18n/dictionaries'
import { useTranslation } from '@/components/i18n/LanguageProvider'
import { cn } from '@/lib/utils'

type Props = {
  transparent?: boolean
}

export function LanguageSwitcher({ transparent = false }: Props) {
  const { locale, setLocale } = useTranslation()

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-md border p-1',
        transparent ? 'border-white/30 bg-black/10' : 'border-stone-200 bg-white'
      )}
      role="group"
      aria-label="Idioma / Language"
    >
      {LOCALES.map((item) => {
        const isActive = locale === item.code

        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-label={item.ariaLabel}
            title={item.ariaLabel}
            aria-pressed={isActive}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded text-lg leading-none transition-all',
              isActive
                ? transparent
                  ? 'bg-white ring-2 ring-white/90 scale-105'
                  : 'bg-brand-green/10 ring-2 ring-brand-green scale-105'
                : transparent
                  ? 'opacity-70 hover:opacity-100 hover:bg-white/15'
                  : 'opacity-60 hover:opacity-100 hover:bg-stone-100'
            )}
          >
            <span aria-hidden="true">{item.flag}</span>
          </button>
        )
      })}
    </div>
  )
}
