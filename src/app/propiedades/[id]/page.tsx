import { notFound } from 'next/navigation'
import { getPropertyById } from '@/lib/properties-store'
import { propertyHasExtra } from '@/lib/property-extras'
import { parseImages } from '@/lib/utils'
import { PropertyDetailClient } from '@/components/properties/PropertyDetailClient'

export const dynamic = 'force-dynamic'

export default async function PropertyDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const property = await getPropertyById(params.id)
  if (!property) notFound()

  const images = parseImages(property.images)
  const floorLabel = property.floor?.trim()
  const hasElevator = propertyHasExtra(property, 'elevator')
  const showFloorCard = Boolean(floorLabel || hasElevator)
  const heatingDetail =
    property.heating && !['sí', 'si', 's'].includes(property.heating.trim().toLowerCase())
      ? property.heating
      : null

  return (
    <PropertyDetailClient
      property={property}
      images={images}
      hasElevator={hasElevator}
      floorLabel={floorLabel}
      showFloorCard={showFloorCard}
      heatingDetail={heatingDetail}
    />
  )
}
