'use client'

import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/LegalPageShell'
import { AGENT, CONTACT, LEGAL, hasEmail } from '@/lib/contact'
import { useTranslation } from '@/components/i18n/LanguageProvider'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://inmobiliaria-bya.vercel.app'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl md:text-2xl text-stone-900 mb-4 text-left">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export function AvisoLegalContent() {
  const { t, locale } = useTranslation()
  const siteHost = SITE_URL.replace(/^https?:\/\//, '')

  const content = {
    es: {
      owner: 'Titular del sitio web',
      object: 'Objeto',
      use: 'Condiciones de uso',
      ip: 'Propiedad intelectual',
      data: 'Protección de datos y cookies',
      ownerP1: `${LEGAL.ownerName}, ${LEGAL.legalForm}. Domicilio profesional: ${LEGAL.address}.`,
      tradeName: 'Denominación comercial:',
      contactEmail: 'Correo de contacto:',
      objectP: `El sitio web ${siteHost} tiene carácter informativo y comercial. Su finalidad es presentar los servicios inmobiliarios de ${AGENT.name} y facilitar el contacto con personas interesadas en compra, venta, alquiler o asesoramiento relacionado con inmuebles.`,
      useP: 'El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de las condiciones aquí recogidas. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos, conforme a la ley, la moral, el orden público y las presentes condiciones.',
      ipP: `Los contenidos de este sitio web, incluidos textos, imágenes, logotipos y diseño, son propiedad de ${AGENT.name} o de terceros que han autorizado su uso, quedando prohibida su reproducción sin autorización expresa.`,
      dataP: 'El tratamiento de datos personales y el uso de cookies se rigen por documentos específicos:',
      privacyLink: 'Política de privacidad',
      cookiesLink: 'Política de cookies',
    },
    en: {
      owner: 'Website owner',
      object: 'Purpose',
      use: 'Terms of use',
      ip: 'Intellectual property',
      data: 'Data protection and cookies',
      ownerP1: `${LEGAL.ownerName}, ${LEGAL.legalForm}. Business address: ${LEGAL.address}.`,
      tradeName: 'Trading name:',
      contactEmail: 'Contact email:',
      objectP: `The website ${siteHost} is for information and commercial purposes. It presents the real estate services of ${AGENT.name} and makes it easier to contact people interested in buying, selling, renting or seeking advice on property.`,
      useP: 'Accessing and using this website makes you a user and implies acceptance of these terms. Users agree to make appropriate use of the content and services offered, in accordance with the law, morality, public order and these conditions.',
      ipP: `The contents of this website, including text, images, logos and design, are owned by ${AGENT.name} or third parties who have authorised their use. Reproduction without express authorisation is prohibited.`,
      dataP: 'Personal data processing and the use of cookies are governed by specific documents:',
      privacyLink: 'Privacy policy',
      cookiesLink: 'Cookie policy',
    },
    de: {
      owner: 'Betreiber der Website',
      object: 'Zweck',
      use: 'Nutzungsbedingungen',
      ip: 'Geistiges Eigentum',
      data: 'Datenschutz und Cookies',
      ownerP1: `${LEGAL.ownerName}, ${LEGAL.legalForm}. Geschäftsadresse: ${LEGAL.address}.`,
      tradeName: 'Handelsname:',
      contactEmail: 'Kontakt-E-Mail:',
      objectP: `Die Website ${siteHost} dient Informations- und Werbezwecken. Sie stellt die Immobiliendienstleistungen von ${AGENT.name} vor und erleichtert den Kontakt mit Personen, die an Kauf, Verkauf, Miete oder Beratung zu Immobilien interessiert sind.`,
      useP: 'Der Zugriff auf und die Nutzung dieser Website machen Sie zum Nutzer und setzen die Annahme dieser Bedingungen voraus. Nutzer verpflichten sich, die angebotenen Inhalte und Dienste angemessen zu nutzen, im Einklang mit Gesetz, Moral, öffentlicher Ordnung und diesen Bedingungen.',
      ipP: `Die Inhalte dieser Website, einschließlich Texte, Bilder, Logos und Design, sind Eigentum von ${AGENT.name} oder Dritter, die ihre Nutzung autorisiert haben. Eine Vervielfältigung ohne ausdrückliche Genehmigung ist untersagt.`,
      dataP: 'Die Verarbeitung personenbezogener Daten und die Verwendung von Cookies unterliegen besonderen Dokumenten:',
      privacyLink: 'Datenschutzerklärung',
      cookiesLink: 'Cookie-Richtlinie',
    },
  }[locale]

  return (
    <LegalPageShell eyebrow={t.misc.legalEyebrow} title={t.misc.avisoTitle}>
      <Section title={content.owner}>
        <p>{content.ownerP1}</p>
        <p>
          {content.tradeName} <strong>{AGENT.name}</strong>.
        </p>
        {hasEmail && (
          <p>
            {content.contactEmail}{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-brand-green hover:underline">
              {CONTACT.email}
            </a>
          </p>
        )}
      </Section>

      <Section title={content.object}>
        <p>{content.objectP}</p>
      </Section>

      <Section title={content.use}>
        <p>{content.useP}</p>
      </Section>

      <Section title={content.ip}>
        <p>{content.ipP}</p>
      </Section>

      <Section title={content.data}>
        <p>{content.dataP}</p>
        <ul className="list-disc pl-5 space-y-2 text-left">
          <li>
            <Link href="/politica-privacidad" className="text-brand-green hover:underline">
              {content.privacyLink}
            </Link>
          </li>
          <li>
            <Link href="/politica-cookies" className="text-brand-green hover:underline">
              {content.cookiesLink}
            </Link>
          </li>
        </ul>
      </Section>
    </LegalPageShell>
  )
}
