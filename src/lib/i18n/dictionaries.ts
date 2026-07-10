import { labelsDe, labelsEn, labelsEs, type LabelsDictionary } from '@/lib/i18n/dict-labels'
import { miscUiDe, miscUiEn, miscUiEs, type MiscUiDictionary } from '@/lib/i18n/dict-misc'
import {
  propertiesUiDe,
  propertiesUiEn,
  propertiesUiEs,
  type PropertiesUiDictionary,
} from '@/lib/i18n/dict-properties-ui'
import { valuationDe, valuationEn, valuationEs, type ValuationDictionary } from '@/lib/i18n/dict-valuation'

export type Locale = 'es' | 'en' | 'de'

export const LOCALES: { code: Locale; label: string; flag: string; ariaLabel: string }[] = [
  { code: 'es', label: 'ES', flag: '🇪🇸', ariaLabel: 'Español' },
  { code: 'en', label: 'EN', flag: '🇬🇧', ariaLabel: 'English' },
  { code: 'de', label: 'DE', flag: '🇩🇪', ariaLabel: 'Deutsch' },
]

export const DEFAULT_LOCALE: Locale = 'es'

export type Dictionary = {
  nav: {
    properties: string
    services: string
    contact: string
    freeValuation: string
    callUs: string
  }
  footer: {
    navigation: string
    contact: string
    legal: string
    privacy: string
    cookies: string
    rights: string
    disclaimer: string
    whatsapp: string
  }
  home: {
    heroTitle: string
    heroTitleHighlight: string
    heroSubtitle: string
    buyCta: string
    sellCta: string
    servicesEyebrow: string
    servicesTitle: string
    servicesSubtitle: string
    service1Title: string
    service1Desc: string
    service2Title: string
    service2Desc: string
    service3Title: string
    service3Desc: string
    reviewsEyebrow: string
    reviewsTitle: string
    reviewsSubtitle: string
    featuredTitle: string
    featuredHighlight: string
    viewAll: string
    noFeatured: string
    ctaTitle: string
    ctaSubtitle: string
    talkWith: string
    viewProperties: string
  }
  services: {
    sale: string
    saleDesc: string
    rent: string
    rentDesc: string
    valuation: string
    valuationDesc: string
    investment: string
    investmentDesc: string
    inheritance: string
    inheritanceDesc: string
    advice: string
    adviceDesc: string
  }
  about: {
    eyebrow: string
    title: string
    subtitle: string
    description: string
    paragraph2: string
    paragraph3: string
    stat1Value: string
    stat1Desc: string
    stat2Value: string
    stat2Desc: string
    stat3Value: string
    stat3Desc: string
    whatWeDo: string
    servicesTitle: string
    contactCta: string
    talkTitle: string
    talkSubtitle: string
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    formTitle: string
    formName: string
    formEmail: string
    formPhone: string
    formMessage: string
    formSubmit: string
    formSending: string
    formSuccess: string
    formSuccessDetail: string
    sendAnother: string
    formError: string
    infoTitle: string
    hoursTitle: string
    channelsTitle: string
    otherChannels: string
    privacyNote: string
    privacyLink: string
    closed: string
    googleMaps: string
  }
  common: {
    office: string
    phone: string
  }
  propertiesUi: PropertiesUiDictionary
  valuation: ValuationDictionary
  misc: MiscUiDictionary
  labels: LabelsDictionary
}

const es: Dictionary = {
  nav: {
    properties: 'Propiedades',
    services: 'Servicios',
    contact: 'Contacto',
    freeValuation: 'Valoración gratuita',
    callUs: 'Llámanos y te damos la solución que buscas →',
  },
  footer: {
    navigation: 'Navegación',
    contact: 'Contacto',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    rights: 'Todos los derechos reservados.',
    disclaimer:
      'Toda la información contenida en esta web carece de carácter contractual, siendo su contenido meramente informativo.',
    whatsapp: 'WhatsApp',
  },
  home: {
    heroTitle: 'Compra o vende tu vivienda en Torrox Costa',
    heroTitleHighlight: 'con confianza',
    heroSubtitle:
      'Te acompañamos durante toda la operación con un servicio personalizado y atención en español, inglés y alemán.',
    buyCta: 'Quiero comprar',
    sellCta: 'Quiero vender',
    servicesEyebrow: 'Servicio completo',
    servicesTitle: 'Todo lo que necesitas para vender, comprar o alquilar con confianza',
    servicesSubtitle:
      'Venta, alquiler, tasación y gestión integral en Torrox Costa y la Axarquía.',
    service1Title: 'Venta y alquiler',
    service1Desc: 'Intermediación inmobiliaria con acompañamiento completo en cada operación.',
    service2Title: 'Tasación profesional',
    service2Desc: 'Valoraciones de mercado para compraventa, alquiler o inversión.',
    service3Title: 'Gestión integral',
    service3Desc: 'Herencias, escrituras y tramitación documental con un servicio de calidad.',
    reviewsEyebrow: 'Opiniones',
    reviewsTitle: 'Nuestra prioridad: el cliente',
    reviewsSubtitle: 'Un servicio adaptado a las necesidades de cada persona',
    featuredTitle: 'Nuevas',
    featuredHighlight: 'oportunidades',
    viewAll: 'Ver todas →',
    noFeatured: 'Pronto añadiremos propiedades destacadas.',
    ctaTitle: '¿Listo para encontrar tu próximo hogar?',
    ctaSubtitle: 'Cuéntanos qué necesitas y prepararemos la mejor estrategia para ti.',
    talkWith: 'Habla con',
    viewProperties: 'Ver propiedades',
  },
  services: {
    sale: 'Venta de inmuebles',
    saleDesc:
      'Intermediación y acompañamiento integral en la compraventa de viviendas, locales y terrenos en Torrox y la Axarquía.',
    rent: 'Alquiler',
    rentDesc: 'Gestión de alquileres residenciales y vacacionales con asesoramiento en contratos.',
    valuation: 'Tasación',
    valuationDesc: 'Valoraciones de mercado para compraventa, alquiler o inversión.',
    investment: 'Inversión inmobiliaria',
    investmentDesc: 'Asesoramiento para identificar oportunidades en la Costa del Sol.',
    inheritance: 'Herencias y escrituras',
    inheritanceDesc: 'Tramitación de herencias, adjudicaciones y documentación notarial y registral.',
    advice: 'Asesoramiento en Torrox',
    adviceDesc: 'Experiencia en el sector inmobiliario con un servicio cercano, profesional y multilingüe.',
  },
  about: {
    eyebrow: 'Quiénes somos',
    title: 'Sobre',
    subtitle: 'Agencia inmobiliaria en Torrox Costa con atención personalizada.',
    description:
      'Inmobiliaria ByA es una agencia de servicios inmobiliarios en Torrox Costa, especializada en la venta, alquiler y tasación de inmuebles. Ofrecemos administración de alquileres y tramitación de herencias y escrituras, con atención en español, inglés y alemán.',
    paragraph2:
      'Nuestro equipo te acompaña en cada fase del proceso: desde la valoración inicial hasta la firma en notaría, pasando por la negociación, la documentación y los trámites en el Registro de la Propiedad.',
    paragraph3:
      'Ya sea que busques vender, comprar, alquilar o necesites gestionar una herencia, en Inmobiliaria ByA encontrarás profesionales preparados que se encargan de todo con transparencia y dedicación.',
    stat1Value: 'Torrox Costa',
    stat1Desc: 'Ubicados en una de las zonas más demandadas de la Axarquía.',
    stat2Value: 'Confianza',
    stat2Desc: 'Servicio profesional y transparente en cada operación.',
    stat3Value: 'Multilingüe',
    stat3Desc: 'Atención en español, inglés y alemán.',
    whatWeDo: 'Lo que hacemos',
    servicesTitle: 'Servicios inmobiliarios',
    contactCta: 'Contactar ahora',
    talkTitle: '¿Hablamos?',
    talkSubtitle: 'Cuéntanos tu situación y encontraremos la mejor solución para ti.',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Estamos aquí para ayudarte',
    subtitle: 'Escríbenos o llámanos. Te respondemos lo antes posible.',
    formTitle: 'Envíanos un mensaje',
    formName: 'Nombre',
    formEmail: 'Email',
    formPhone: 'Teléfono',
    formMessage: 'Mensaje',
    formSubmit: 'Enviar mensaje',
    formSending: 'Enviando…',
    formSuccess: 'Mensaje enviado',
    formSuccessDetail: 'Nos pondremos en contacto contigo en las próximas horas.',
    sendAnother: 'Enviar otro mensaje',
    formError: 'No se pudo enviar el formulario. Prueba de nuevo en unos minutos.',
    infoTitle: 'Información',
    hoursTitle: 'Horario',
    channelsTitle: 'Canales',
    otherChannels: 'Otros canales',
    privacyNote: 'Al enviar aceptas nuestra',
    privacyLink: 'política de privacidad',
    closed: 'Cerrado',
    googleMaps: 'Google Maps',
  },
  common: {
    office: 'Oficina',
    phone: 'Teléfono',
  },
  propertiesUi: propertiesUiEs,
  valuation: valuationEs,
  misc: miscUiEs,
  labels: labelsEs,
}

const en: Dictionary = {
  nav: {
    properties: 'Properties',
    services: 'Services',
    contact: 'Contact',
    freeValuation: 'Free valuation',
    callUs: 'Call us and we will find the right solution for you →',
  },
  footer: {
    navigation: 'Navigation',
    contact: 'Contact',
    legal: 'Legal notice',
    privacy: 'Privacy',
    cookies: 'Cookies',
    rights: 'All rights reserved.',
    disclaimer:
      'All information on this website is for informational purposes only and is not contractual.',
    whatsapp: 'WhatsApp',
  },
  home: {
    heroTitle: 'Buy or sell your home in Torrox Costa',
    heroTitleHighlight: 'with confidence',
    heroSubtitle:
      'We guide you through the entire process with personalised service in Spanish, English and German.',
    buyCta: 'I want to buy',
    sellCta: 'I want to sell',
    servicesEyebrow: 'Full service',
    servicesTitle: 'Everything you need to buy, sell or rent with confidence',
    servicesSubtitle: 'Sales, rentals, valuations and full management in Torrox Costa and the Axarquía.',
    service1Title: 'Sales and rentals',
    service1Desc: 'Real estate brokerage with full support throughout every transaction.',
    service2Title: 'Professional valuation',
    service2Desc: 'Market valuations for sales, rentals or investment.',
    service3Title: 'Full management',
    service3Desc: 'Inheritances, deeds and documentation handled with care.',
    reviewsEyebrow: 'Reviews',
    reviewsTitle: 'Our priority: the client',
    reviewsSubtitle: 'A service tailored to each person’s needs',
    featuredTitle: 'New',
    featuredHighlight: 'opportunities',
    viewAll: 'View all →',
    noFeatured: 'Featured properties coming soon.',
    ctaTitle: 'Ready to find your next home?',
    ctaSubtitle: 'Tell us what you need and we will prepare the best strategy for you.',
    talkWith: 'Talk to',
    viewProperties: 'View properties',
  },
  services: {
    sale: 'Property sales',
    saleDesc: 'Full support in buying and selling homes, commercial premises and land in Torrox and the Axarquía.',
    rent: 'Rentals',
    rentDesc: 'Residential and holiday rentals with contract advice.',
    valuation: 'Valuation',
    valuationDesc: 'Market valuations for sales, rentals or investment.',
    investment: 'Property investment',
    investmentDesc: 'Advice on opportunities on the Costa del Sol.',
    inheritance: 'Inheritances and deeds',
    inheritanceDesc: 'Processing of inheritances, allocations and notarial and land registry documentation.',
    advice: 'Advice in Torrox',
    adviceDesc: 'Experienced real estate service that is close, professional and multilingual.',
  },
  about: {
    eyebrow: 'About us',
    title: 'About',
    subtitle: 'Real estate agency in Torrox Costa with personalised attention.',
    description:
      'Inmobiliaria ByA is a real estate agency in Torrox Costa specialising in sales, rentals and valuations. We also handle rental management and inheritance and deed processing, with service in Spanish, English and German.',
    paragraph2:
      'Our team supports you at every stage: from the initial valuation to signing at the notary, including negotiation, documentation and land registry procedures.',
    paragraph3:
      'Whether you want to sell, buy, rent or manage an inheritance, at Inmobiliaria ByA you will find prepared professionals who handle everything with transparency and dedication.',
    stat1Value: 'Torrox Costa',
    stat1Desc: 'Located in one of the most sought-after areas of the Axarquía.',
    stat2Value: 'Trust',
    stat2Desc: 'Professional and transparent service in every transaction.',
    stat3Value: 'Multilingual',
    stat3Desc: 'Service in Spanish, English and German.',
    whatWeDo: 'What we do',
    servicesTitle: 'Real estate services',
    contactCta: 'Contact now',
    talkTitle: 'Shall we talk?',
    talkSubtitle: 'Tell us your situation and we will find the best solution for you.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'We are here to help',
    subtitle: 'Write or call us. We will get back to you as soon as possible.',
    formTitle: 'Send us a message',
    formName: 'Name',
    formEmail: 'Email',
    formPhone: 'Phone',
    formMessage: 'Message',
    formSubmit: 'Send message',
    formSending: 'Sending…',
    formSuccess: 'Message sent',
    formSuccessDetail: 'We will contact you within the next few hours.',
    sendAnother: 'Send another message',
    formError: 'Could not send the form. Please try again in a few minutes.',
    infoTitle: 'Information',
    hoursTitle: 'Opening hours',
    channelsTitle: 'Channels',
    otherChannels: 'Other channels',
    privacyNote: 'By submitting you accept our',
    privacyLink: 'privacy policy',
    closed: 'Closed',
    googleMaps: 'Google Maps',
  },
  common: {
    office: 'Office',
    phone: 'Phone',
  },
  propertiesUi: propertiesUiEn,
  valuation: valuationEn,
  misc: miscUiEn,
  labels: labelsEn,
}

const de: Dictionary = {
  nav: {
    properties: 'Immobilien',
    services: 'Leistungen',
    contact: 'Kontakt',
    freeValuation: 'Kostenlose Bewertung',
    callUs: 'Rufen Sie uns an – wir finden die passende Lösung für Sie →',
  },
  footer: {
    navigation: 'Navigation',
    contact: 'Kontakt',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    cookies: 'Cookies',
    rights: 'Alle Rechte vorbehalten.',
    disclaimer:
      'Alle Informationen auf dieser Website dienen nur zur Information und sind nicht vertraglich bindend.',
    whatsapp: 'WhatsApp',
  },
  home: {
    heroTitle: 'Kaufen oder verkaufen Sie Ihre Immobilie in Torrox Costa',
    heroTitleHighlight: 'mit Vertrauen',
    heroSubtitle:
      'Wir begleiten Sie durch den gesamten Prozess mit persönlichem Service auf Spanisch, Englisch und Deutsch.',
    buyCta: 'Ich möchte kaufen',
    sellCta: 'Ich möchte verkaufen',
    servicesEyebrow: 'Rundum-Service',
    servicesTitle: 'Alles, was Sie zum Kaufen, Verkaufen oder Mieten brauchen',
    servicesSubtitle: 'Verkauf, Vermietung, Bewertung und Verwaltung in Torrox Costa und der Axarquía.',
    service1Title: 'Verkauf und Vermietung',
    service1Desc: 'Immobilienvermittlung mit vollständiger Begleitung bei jeder Transaktion.',
    service2Title: 'Professionelle Bewertung',
    service2Desc: 'Marktbewertungen für Verkauf, Miete oder Investition.',
    service3Title: 'Ganzheitliche Betreuung',
    service3Desc: 'Erbschaften, Urkunden und Dokumentation mit Sorgfalt.',
    reviewsEyebrow: 'Bewertungen',
    reviewsTitle: 'Unsere Priorität: der Kunde',
    reviewsSubtitle: 'Ein Service, der auf die Bedürfnisse jedes Einzelnen zugeschnitten ist',
    featuredTitle: 'Neue',
    featuredHighlight: 'Angebote',
    viewAll: 'Alle ansehen →',
    noFeatured: 'Bald zeigen wir hier ausgewählte Immobilien.',
    ctaTitle: 'Bereit, Ihr nächstes Zuhause zu finden?',
    ctaSubtitle: 'Sagen Sie uns, was Sie brauchen, und wir bereiten die beste Strategie für Sie vor.',
    talkWith: 'Sprechen Sie mit',
    viewProperties: 'Immobilien ansehen',
  },
  services: {
    sale: 'Immobilienverkauf',
    saleDesc: 'Vollständige Begleitung beim Kauf und Verkauf von Wohnungen, Gewerbe und Grundstücken in Torrox und der Axarquía.',
    rent: 'Vermietung',
    rentDesc: 'Wohn- und Ferienvermietung mit Vertragsberatung.',
    valuation: 'Bewertung',
    valuationDesc: 'Marktbewertungen für Verkauf, Miete oder Investition.',
    investment: 'Immobilieninvestition',
    investmentDesc: 'Beratung zu Chancen an der Costa del Sol.',
    inheritance: 'Erbschaften und Urkunden',
    inheritanceDesc: 'Abwicklung von Erbschaften, Zuteilungen und notariellen sowie grundbuchlichen Dokumenten.',
    advice: 'Beratung in Torrox',
    adviceDesc: 'Erfahrener Immobilienservice – persönlich, professionell und mehrsprachig.',
  },
  about: {
    eyebrow: 'Über uns',
    title: 'Über',
    subtitle: 'Immobilienagentur in Torrox Costa mit persönlicher Betreuung.',
    description:
      'Inmobiliaria ByA ist eine Immobilienagentur in Torrox Costa, spezialisiert auf Verkauf, Vermietung und Bewertung. Wir bieten auch Mietverwaltung sowie Erbschafts- und Urkundenabwicklung – auf Spanisch, Englisch und Deutsch.',
    paragraph2:
      'Unser Team begleitet Sie in jeder Phase: von der ersten Bewertung bis zur Unterzeichnung beim Notar, einschließlich Verhandlung, Dokumentation und Grundbuchverfahren.',
    paragraph3:
      'Ob Sie verkaufen, kaufen, mieten oder eine Erbschaft verwalten möchten – bei Inmobiliaria ByA finden Sie erfahrene Fachleute, die alles transparent und engagiert erledigen.',
    stat1Value: 'Torrox Costa',
    stat1Desc: 'In einer der gefragtesten Gegenden der Axarquía.',
    stat2Value: 'Vertrauen',
    stat2Desc: 'Professioneller und transparenter Service bei jeder Transaktion.',
    stat3Value: 'Mehrsprachig',
    stat3Desc: 'Betreuung auf Spanisch, Englisch und Deutsch.',
    whatWeDo: 'Was wir tun',
    servicesTitle: 'Immobiliendienstleistungen',
    contactCta: 'Jetzt kontaktieren',
    talkTitle: 'Sprechen wir?',
    talkSubtitle: 'Erzählen Sie uns von Ihrer Situation und wir finden die beste Lösung für Sie.',
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Wir sind für Sie da',
    subtitle: 'Schreiben oder rufen Sie uns an. Wir melden uns so schnell wie möglich.',
    formTitle: 'Senden Sie uns eine Nachricht',
    formName: 'Name',
    formEmail: 'E-Mail',
    formPhone: 'Telefon',
    formMessage: 'Nachricht',
    formSubmit: 'Nachricht senden',
    formSending: 'Wird gesendet…',
    formSuccess: 'Nachricht gesendet',
    formSuccessDetail: 'Wir melden uns in den nächsten Stunden bei Ihnen.',
    sendAnother: 'Weitere Nachricht senden',
    formError: 'Das Formular konnte nicht gesendet werden. Bitte versuchen Sie es in einigen Minuten erneut.',
    infoTitle: 'Informationen',
    hoursTitle: 'Öffnungszeiten',
    channelsTitle: 'Kanäle',
    otherChannels: 'Weitere Kanäle',
    privacyNote: 'Mit dem Absenden akzeptieren Sie unsere',
    privacyLink: 'Datenschutzerklärung',
    closed: 'Geschlossen',
    googleMaps: 'Google Maps',
  },
  common: {
    office: 'Büro',
    phone: 'Telefon',
  },
  propertiesUi: propertiesUiDe,
  valuation: valuationDe,
  misc: miscUiDe,
  labels: labelsDe,
}

export const dictionaries: Record<Locale, Dictionary> = { es, en, de }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.es
}

export function getTranslatedServices(t: Dictionary['services']) {
  return [
    { title: t.sale, desc: t.saleDesc },
    { title: t.rent, desc: t.rentDesc },
    { title: t.valuation, desc: t.valuationDesc },
    { title: t.investment, desc: t.investmentDesc },
    { title: t.inheritance, desc: t.inheritanceDesc },
    { title: t.advice, desc: t.adviceDesc },
  ]
}

export const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const

export const DAY_LABELS: Record<Locale, string[]> = {
  es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  de: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
}
