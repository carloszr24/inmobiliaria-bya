import { getFeaturedPropertiesForHome } from '@/lib/properties-store'
import { HomePageClient } from '@/components/home/HomePageClient'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const featured = await getFeaturedPropertiesForHome()
  return <HomePageClient featured={featured} />
}
