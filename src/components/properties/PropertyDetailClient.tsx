'use client'

import Link from 'next/link'
import { CONTACT, phoneHref, whatsappHref } from '@/lib/contact'
import { getPropertyExtras } from '@/lib/property-extras'
import { getLocalizedProperty } from '@/lib/i18n/property-localized'
import { formatPriceLocalized, getLabel } from '@/lib/i18n/format'
import { useTranslation } from '@/components/i18n/LanguageProvider'
import { cn } from '@/lib/utils'
import { PropertyImageViewer } from '@/components/properties/PropertyImageViewer'
import type { Property } from '@/types'

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.87 19.87 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.87 19.87 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.35 1.77.68 2.6a2 2 0 0 1-.45 2.11L8.1 9.91a16 16 0 0 0 6 6l1.48-1.24a2 2 0 0 1 2.11-.45c.83.33 1.7.56 2.6.68A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

const statusColors: Record<string, string> = {
  disponible: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  reservado: 'text-stone-600 bg-stone-100 border-stone-300',
  vendido: 'text-red-600 bg-red-50 border-red-200',
}

type Props = {
  property: Property
  images: string[]
  hasElevator: boolean
  floorLabel?: string
  showFloorCard: boolean
  heatingDetail: string | null
}

export function PropertyDetailClient({
  property,
  images,
  hasElevator,
  floorLabel,
  showFloorCard,
  heatingDetail,
}: Props) {
  const { t, locale } = useTranslation()
  const ui = t.propertiesUi
  const localized = getLocalizedProperty(property, locale)

  const extrasSummary = getPropertyExtras(property)
    .map((extraId) => getLabel(locale, 'extras', extraId))
    .join(', ')

  const whatsappText = `${ui.whatsappIntro} ${localized.title}`
  const whatsappUrl = `${whatsappHref}?text=${encodeURIComponent(whatsappText)}`

  const featureItems = [
    { label: ui.propertyTypeFeature, value: getLabel(locale, 'types', property.type) },
    { label: ui.availability, value: property.availability },
    { label: ui.hotWater, value: property.hotWater },
    { label: ui.heatingType, value: heatingDetail },
    { label: ui.condition, value: property.condition },
    { label: ui.age, value: property.propertyAge },
    { label: ui.extras, value: extrasSummary || null },
    {
      label: ui.energy,
      value:
        property.energyRating || property.energyValue != null
          ? `${property.energyRating ?? '-'}${property.energyValue != null ? ` · ${property.energyValue} ${ui.co2Unit}` : ''}`
          : null,
    },
    {
      label: ui.emissions,
      value:
        property.emissionsRating || property.emissionsValue != null
          ? `${property.emissionsRating ?? '-'}${property.emissionsValue != null ? ` · ${property.emissionsValue} ${ui.co2Unit}` : ''}`
          : null,
    },
  ].filter((item) => item.value)

  return (
    <div className="pt-24 md:pt-[8.5rem]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-xs text-stone-400">
          <Link href="/" className="hover:text-stone-600 transition-colors">{ui.home}</Link>
          <span>/</span>
          <Link href="/propiedades" className="hover:text-stone-600 transition-colors">{ui.properties}</Link>
          <span>/</span>
          <span className="text-stone-600 truncate max-w-[200px]">{localized.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <PropertyImageViewer images={images} title={localized.title} />

            <div className="lg:hidden bg-stone-900 p-6 mb-6">
              <p className="text-xs text-stone-400 tracking-widest uppercase mb-1">{ui.price}</p>
              <p className="font-display text-4xl font-light text-white">
                {formatPriceLocalized(property.price, property.operation, locale)}
              </p>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-light text-stone-900 mb-4">{ui.description}</h2>
              <p className="text-stone-600 leading-relaxed text-sm whitespace-pre-line">{localized.description}</p>
            </div>

            {featureItems.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-light text-stone-900 mb-4">{ui.features}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {featureItems.map((item) => (
                    <div key={item.label} className="border border-stone-100 p-4">
                      <p className="text-xs uppercase tracking-wide text-stone-400 mb-1">{item.label}</p>
                      <p className="text-sm text-stone-700 font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={cn(
                    'text-xs font-medium px-2.5 py-1 border',
                    statusColors[property.status] || statusColors.disponible
                  )}
                >
                  {getLabel(locale, 'statuses', property.status)}
                </span>
                <span className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1">
                  {getLabel(locale, 'types', property.type)}
                </span>
                <span className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1">
                  {getLabel(locale, 'operations', property.operation || 'venta')}
                </span>
              </div>

              <h1 className="font-display text-3xl font-light text-stone-900 leading-tight mb-2">
                {localized.title}
              </h1>

              <p className="text-stone-500 text-sm mb-6">
                <span className="mr-1 text-stone-300">—</span> {property.location}
              </p>

              <div className="hidden lg:block bg-stone-900 p-6 mb-6">
                <p className="text-xs text-stone-400 tracking-widest uppercase mb-1">{ui.price}</p>
                <p className="font-display text-4xl font-light text-white">
                  {formatPriceLocalized(property.price, property.operation, locale)}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {property.sqMeters && (
                  <div className="text-center p-4 border border-stone-100">
                    <p className="text-xl font-light text-stone-900">{property.sqMeters}</p>
                    <p className="text-xs text-stone-400 mt-1">m²</p>
                  </div>
                )}
                {property.bedrooms != null && property.bedrooms > 0 && (
                  <div className="text-center p-4 border border-stone-100">
                    <p className="text-xl font-light text-stone-900">{property.bedrooms}</p>
                    <p className="text-xs text-stone-400 mt-1">{ui.bedrooms}</p>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="text-center p-4 border border-stone-100">
                    <p className="text-xl font-light text-stone-900">{property.bathrooms}</p>
                    <p className="text-xs text-stone-400 mt-1">{ui.bathrooms}</p>
                  </div>
                )}
                {showFloorCard && (
                  <div className="text-center p-4 border border-stone-100">
                    <p className="text-xl font-light text-stone-900">{floorLabel || '-'}</p>
                    <p className="text-xs text-stone-400 mt-1">{ui.floor}</p>
                    {hasElevator && (
                      <p className="text-[11px] text-stone-500 mt-1">{ui.withElevator}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center text-sm py-4"
                >
                  {ui.requestInfo}
                </a>
                {property.fotocasaUrl && (
                  <a
                    href={property.fotocasaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center text-sm py-4 border border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-colors duration-200"
                  >
                    {ui.viewOnPortal}
                  </a>
                )}
                <a
                  href={phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 text-sm py-4 border border-stone-300 text-stone-700 hover:border-stone-900 hover:text-stone-900 transition-colors duration-200"
                >
                  <PhoneIcon />
                  +34 {CONTACT.phone.display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-6 pb-16">
        <Link href="/propiedades" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
          {ui.backToProperties}
        </Link>
      </div>
    </div>
  )
}
