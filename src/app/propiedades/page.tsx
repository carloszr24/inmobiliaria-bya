import { Suspense } from 'react'
import { filterProperties, getPublicProperties } from '@/lib/properties-store'
import { listProvincesFromProperties } from '@/lib/property-location'
import { PropertiesPageClient } from '@/components/properties/PropertiesPageClient'

export const dynamic = 'force-dynamic'

interface SearchParams {
  type?: string
  operation?: string
  status?: string
  minPrice?: string
  maxPrice?: string
  extra?: string
  extras?: string
  bedrooms?: string
  bathrooms?: string
  province?: string
}

export default async function PropiedadesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const allProperties = await getPublicProperties()
  const availableProvinces = listProvincesFromProperties(allProperties)
  const properties = filterProperties(allProperties, searchParams)

  return (
    <Suspense fallback={<div className="skeleton h-40 w-full" />}>
      <PropertiesPageClient properties={properties} availableProvinces={availableProvinces} />
    </Suspense>
  )
}
