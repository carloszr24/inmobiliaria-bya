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
        'inline-flex items-center gap-0.5 rounded-md border p-0.5',
        transparent ? 'border-white/30 bg-black/10' : 'border-stone-200 bg-white'
      )}
      role="group"
      aria-label="Idioma / Language"
    >
      {LOCALES.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLocale(item.code)}
          className={cn(
            'min-w-[2rem] rounded px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors',
            locale === item.code
              ? transparent
                ? 'bg-white text-stone-900'
                : 'bg-brand-green text-white'
              : transparent
                ? 'text-white/80 hover:text-white'
                : 'text-stone-500 hover:text-stone-900'
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
