import { CookiesContent } from '@/components/legal/CookiesContent'
import { AGENT } from '@/lib/contact'

export const metadata = {
  title: `Política de cookies | ${AGENT.name}`,
  description: `Información sobre el uso de cookies en el sitio web de ${AGENT.name}.`,
}

export default function PoliticaCookiesPage() {
  return <CookiesContent />
}
