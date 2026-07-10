'use client'

import { PropertyCard } from '@/components/properties/PropertyCard'
import { PropertyFilters } from '@/components/properties/PropertyFilters'
import { useTranslation } from '@/components/i18n/LanguageProvider'
import { formatAvailableCount } from '@/lib/i18n/dict-properties-ui'
import type { Property } from '@/types'

type Props = {
  properties: Property[]
  availableProvinces: string[]
}

export function PropertiesPageClient({ properties, availableProvinces }: Props) {
  const { t } = useTranslation()
  const ui = t.propertiesUi

  return (
    <div className="pt-24 md:pt-[8.5rem]">
      <div className="bg-stone-950 text-white py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">{ui.eyebrow}</p>
          <h1 className="font-display text-5xl md:text-6xl font-light">{ui.title}</h1>
          <p className="text-stone-400 mt-4 text-lg font-light">
            {formatAvailableCount(properties.length, ui)}
          </p>
        </div>
      </div>

      <PropertyFilters availableProvinces={availableProvinces} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        {properties.length === 0 ? (
          <div className="border border-dashed border-stone-200 py-32 text-center">
            <p className="mb-2 text-lg text-stone-400">{ui.noResults}</p>
            <p className="mb-6 text-sm text-stone-400">{ui.noResultsHint}</p>
            <a href="/propiedades" className="btn-primary px-8 py-3 text-sm">
              {ui.viewAllProperties}
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
