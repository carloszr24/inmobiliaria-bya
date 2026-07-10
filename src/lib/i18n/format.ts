import type { Locale } from '@/lib/i18n/dictionaries'
import { getDictionary } from '@/lib/i18n/dictionaries'

export function formatPriceLocalized(price: number, operation: string | undefined, locale: Locale): string {
  const t = getDictionary(locale)
  if (!price || price <= 0) return t.propertiesUi.consultPrice

  const localeTag = locale === 'es' ? 'es-ES' : locale === 'de' ? 'de-DE' : 'en-GB'
  const base = new Intl.NumberFormat(localeTag, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)

  return operation === 'alquiler' ? `${base}${t.propertiesUi.perMonth}` : base
}

export function getLabel(
  locale: Locale,
  group: 'types' | 'statuses' | 'operations' | 'extras',
  key: string
): string {
  const labels = getDictionary(locale).labels[group]
  return labels[key] ?? key
}
