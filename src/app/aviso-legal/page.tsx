import { AvisoLegalContent } from '@/components/legal/AvisoLegalContent'
import { AGENT } from '@/lib/contact'

export const metadata = {
  title: `Aviso legal | ${AGENT.name}`,
  description: `Aviso legal del sitio web de ${AGENT.name}.`,
}

export default function AvisoLegalPage() {
  return <AvisoLegalContent />
}
