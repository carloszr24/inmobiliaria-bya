import type { Property } from '@/types'
import type { Locale } from '@/lib/i18n/dictionaries'
import { getPropertyTranslation } from '@/lib/i18n/property-translations'

export function getLocalizedProperty(property: Property, locale: Locale) {
  const localized = getPropertyTranslation(property.id, locale, {
    title: property.title,
    description: property.description,
  })

  return {
    ...property,
    title: localized.title,
    description: localized.description,
  }
}
