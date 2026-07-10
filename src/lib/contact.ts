export const CONTACT_EMAIL = ''

export const AGENT = {
  name: 'Inmobiliaria ByA',
  title: 'Agencia inmobiliaria',
  tagline:
    'Compra, venta y alquiler en Torrox Costa y la Axarquía. Asesoramiento cercano y profesional en varios idiomas.',
} as const

export const BUSINESS_HOURS_SCHEDULE = [
  { day: 'Lunes', hours: '10:00–14:00' },
  { day: 'Martes', hours: '10:00–14:00' },
  { day: 'Miércoles', hours: '10:00–14:00' },
  { day: 'Jueves', hours: '10:00–14:00' },
  { day: 'Viernes', hours: '10:00–14:00' },
  { day: 'Sábado', hours: 'Cerrado' },
  { day: 'Domingo', hours: 'Cerrado' },
] as const

export const BUSINESS_HOURS = 'Lun–Vie: 10:00–14:00'

export const LEGAL = {
  ownerName: 'Inmobiliaria ByA',
  legalForm: 'empresa',
  taxId: '',
  address: 'Av. América blq. 84 bajo, 29770 Torrox Costa, Málaga',
} as const

export const OFFICES = {
  primary: {
    label: 'Oficina',
    line1: 'Av. América blq. 84 bajo',
    line2: '29770 Torrox Costa, Málaga',
    full: 'Av. América blq. 84 bajo, 29770 Torrox Costa, Málaga',
    mapsQuery: 'Av.+America+blq.+84+bajo,+29770+Torrox+Costa,+Malaga',
  },
} as const

const contactEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? CONTACT_EMAIL).trim()

export const CONTACT = {
  address: OFFICES.primary,
  offices: OFFICES,
  province: 'Málaga',
  hours: BUSINESS_HOURS,
  phone: {
    display: '620 25 61 36',
    e164: '+34620256136',
    wa: '34620256136',
    label: 'Teléfono',
  },
  email: contactEmail,
} as const

export const mapsHref = `https://maps.google.com/?q=${CONTACT.address.mapsQuery}`
export const phoneHref = `tel:${CONTACT.phone.e164}`
export const hasEmail = CONTACT.email.length > 0
export const emailHref = hasEmail ? `mailto:${CONTACT.email}` : ''
export const whatsappHref = `https://wa.me/${CONTACT.phone.wa}`
export const whatsappDisplay = `+34 ${CONTACT.phone.display}`
