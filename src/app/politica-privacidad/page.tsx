import { PrivacyContent } from '@/components/legal/PrivacyContent'
import { AGENT } from '@/lib/contact'

export const metadata = {
  title: `Política de privacidad | ${AGENT.name}`,
  description: `Política de privacidad y protección de datos de ${AGENT.name}.`,
}

export default function PoliticaPrivacidadPage() {
  return <PrivacyContent />
}
