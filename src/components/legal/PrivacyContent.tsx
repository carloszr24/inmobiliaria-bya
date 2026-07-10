'use client'

import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/LegalPageShell'
import { AGENT, CONTACT, LEGAL, hasEmail } from '@/lib/contact'
import { useTranslation } from '@/components/i18n/LanguageProvider'
import type { Locale } from '@/lib/i18n/dictionaries'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://inmobiliaria-bya.vercel.app'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl md:text-2xl text-stone-900 mb-4 text-left">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function getSections(locale: Locale, siteHost: string) {
  const ownerBlock = (
    <>
      <strong>{LEGAL.ownerName}</strong>, {LEGAL.legalForm}.
      <br />
      {locale === 'es' ? 'Domicilio profesional' : locale === 'de' ? 'Geschäftsadresse' : 'Business address'}: {LEGAL.address}.
      <br />
      {locale === 'es' ? 'Denominación comercial' : locale === 'de' ? 'Handelsname' : 'Trading name'}: <strong>{AGENT.name}</strong>.
      {hasEmail && (
        <>
          <br />
          {locale === 'es' ? 'Correo de contacto' : locale === 'de' ? 'Kontakt-E-Mail' : 'Contact email'}:{' '}
          <a href={`mailto:${CONTACT.email}`} className="text-brand-green hover:underline">
            {CONTACT.email}
          </a>
        </>
      )}
    </>
  )

  const cookiesLink = (
    <Link href="/politica-cookies" className="text-brand-green hover:underline">
      {locale === 'es' ? 'Política de cookies' : locale === 'de' ? 'Cookie-Richtlinie' : 'Cookie policy'}
    </Link>
  )

  if (locale === 'en') {
    return [
      {
        title: 'Privacy policy',
        body: (
          <>
            <p>
              <strong>{AGENT.name}</strong> is committed to informing users of this website about the processing and
              protection of personal data that may be collected when browsing or using the services offered.
            </p>
            <p>Personal data means any information relating to an identified or identifiable natural person.</p>
          </>
        ),
      },
      {
        title: 'Who is the data controller?',
        body: (
          <>
            <p>
              In accordance with Regulation (EU) 2016/679 (GDPR) and Spanish data protection law, the controller of
              personal data provided through <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a> is:
            </p>
            <p>{ownerBlock}</p>
            <p>
              {AGENT.name} is responsible for the confidentiality and security of data processed for the purposes
              stated in this policy.
            </p>
          </>
        ),
      },
      {
        title: 'Are you required to provide your personal data?',
        body: (
          <>
            <p>Simply visiting the website does not require you to provide personal data. However, using the contact or valuation forms requires certain data so we can respond to your request.</p>
            <p>Required fields are strictly necessary for the stated purpose. Refusing to provide them will prevent us from handling your request properly.</p>
          </>
        ),
      },
      {
        title: 'What do we use your personal data for?',
        body: (
          <>
            <p>We process the data you provide for the following purposes:</p>
            <ul className="list-disc pl-5 space-y-2 text-left">
              <li><strong>Contact form:</strong> to respond to your enquiry and communicate about our real estate services.</li>
              <li><strong>Free valuation form:</strong> to manage your valuation request and contact you with market guidance.</li>
              <li><strong>Phone, email or WhatsApp:</strong> to respond to requests made through these channels.</li>
            </ul>
            <p>We do not use your data for unsolicited marketing unrelated to your own enquiry, unless you expressly authorise us or a prior commercial relationship exists under applicable law.</p>
            <p>The admin panel uses a technical session cookie. See our {cookiesLink} for more information.</p>
          </>
        ),
      },
      {
        title: 'What is the legal basis for processing?',
        body: (
          <p>
            Processing is based on your consent when submitting forms, on pre-contractual measures at your request,
            and, where applicable, on the legitimate interest of {AGENT.name} in responding to enquiries. You may
            withdraw consent at any time without affecting prior lawful processing.
          </p>
        ),
      },
      {
        title: 'What categories of data are processed?',
        body: (
          <ul className="list-disc pl-5 space-y-2 text-left">
            <li>Identification data: name.</li>
            <li>Contact data: phone and email.</li>
            <li>Information included in your message.</li>
            <li>Valuation form: property type, location, size, rooms, condition, sale timeline and other details you choose to provide.</li>
          </ul>
        ),
      },
      {
        title: 'How long do we keep the data?',
        body: (
          <p>
            Data is kept for as long as necessary to handle your request and maintain the resulting relationship,
            and for legally required periods to meet potential liabilities.
          </p>
        ),
      },
      {
        title: 'Who receives the data?',
        body: (
          <p>
            Your data is not shared with third parties except where legally required or necessary to provide the
            requested service. We may use processors such as hosting and database providers (e.g. Supabase) and
            email services solely under our instructions and with appropriate safeguards.
          </p>
        ),
      },
      {
        title: 'What are your rights?',
        body: (
          <>
            <p>
              You may exercise rights of access, rectification, erasure, objection, restriction and portability,
              and withdraw consent, by writing to {LEGAL.ownerName} at {LEGAL.address}
              {hasEmail && (
                <> or <a href={`mailto:${CONTACT.email}`} className="text-brand-green hover:underline">{CONTACT.email}</a></>
              )}
              , with proof of identity.
            </p>
            <p>
              You may also lodge a complaint with the Spanish Data Protection Agency (
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-brand-green hover:underline">www.aepd.es</a>).
            </p>
          </>
        ),
      },
      {
        title: 'Is it safe to provide personal data?',
        body: (
          <p>
            {AGENT.name} adopts reasonable technical and organisational measures to protect your data against
            unauthorised access, loss, alteration or unlawful processing.
          </p>
        ),
      },
      {
        title: 'Can this privacy policy change?',
        body: (
          <p>
            We may update this policy to reflect legislative changes or changes to our services. The current
            version will always be published on this page.
          </p>
        ),
      },
    ]
  }

  if (locale === 'de') {
    return [
      {
        title: 'Datenschutzerklärung',
        body: (
          <>
            <p>
              <strong>{AGENT.name}</strong> informiert die Nutzer dieser Website über die Verarbeitung und den Schutz
              personenbezogener Daten, die beim Surfen oder bei der Nutzung der angebotenen Dienste erhoben werden können.
            </p>
            <p>Personenbezogene Daten sind alle Informationen über eine identifizierte oder identifizierbare natürliche Person.</p>
          </>
        ),
      },
      {
        title: 'Wer ist für die Datenverarbeitung verantwortlich?',
        body: (
          <>
            <p>
              Verantwortlicher gemäß DSGVO und spanischem Datenschutzrecht für über{' '}
              <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a> übermittelte Daten ist:
            </p>
            <p>{ownerBlock}</p>
          </>
        ),
      },
      {
        title: 'Sind Sie verpflichtet, Daten anzugeben?',
        body: (
          <p>
            Der bloße Besuch der Website erfordert keine Angabe personenbezogener Daten. Für Kontakt- oder
            Bewertungsformulare sind jedoch bestimmte Angaben erforderlich, um Ihre Anfrage bearbeiten zu können.
          </p>
        ),
      },
      {
        title: 'Wofür nutzen wir Ihre Daten?',
        body: (
          <ul className="list-disc pl-5 space-y-2 text-left">
            <li><strong>Kontaktformular:</strong> Bearbeitung Ihrer Anfrage.</li>
            <li><strong>Bewertungsformular:</strong> Verwaltung Ihrer Immobilienbewertung.</li>
            <li><strong>Telefon, E-Mail oder WhatsApp:</strong> Beantwortung Ihrer Anfragen.</li>
          </ul>
        ),
      },
      {
        title: 'Rechtsgrundlage',
        body: <p>Die Verarbeitung basiert auf Ihrer Einwilligung, vorvertraglichen Maßnahmen und berechtigtem Interesse an der Beantwortung von Anfragen.</p>,
      },
      {
        title: 'Welche Datenkategorien?',
        body: <p>Identifikations-, Kontakt- und inhaltsbezogene Daten sowie Immobiliendetails im Bewertungsformular.</p>,
      },
      {
        title: 'Speicherdauer',
        body: <p>Daten werden so lange gespeichert, wie es für die Bearbeitung Ihrer Anfrage und gesetzliche Pflichten erforderlich ist.</p>,
      },
      {
        title: 'Empfänger',
        body: <p>Keine Weitergabe an Dritte, außer bei gesetzlicher Pflicht oder zur Erbringung des Dienstes über Auftragsverarbeiter mit angemessenen Garantien.</p>,
      },
      {
        title: 'Ihre Rechte',
        body: (
          <p>
            Sie können Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit geltend machen
            sowie eine Beschwerde bei der spanischen Datenschutzbehörde (
            <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-brand-green hover:underline">www.aepd.es</a>) einreichen.
          </p>
        ),
      },
      {
        title: 'Sicherheit',
        body: <p>{AGENT.name} ergreift angemessene technische und organisatorische Maßnahmen zum Schutz Ihrer Daten.</p>,
      },
      {
        title: 'Änderungen',
        body: <p>Diese Erklärung kann aktualisiert werden. Die aktuelle Version wird auf dieser Seite veröffentlicht.</p>,
      },
    ]
  }

  return [
    {
      title: 'Política de privacidad',
      body: (
        <>
          <p>
            Es compromiso de <strong>{AGENT.name}</strong> informar a los usuarios de este sitio web sobre el
            tratamiento y la protección de los datos personales que puedan recabarse con motivo de la navegación
            o del uso de los servicios ofrecidos en el mismo.
          </p>
          <p>
            Por dato personal se entiende cualquier información concerniente a una persona física identificada o
            identificable.
          </p>
        </>
      ),
    },
    {
      title: '¿Quién es el responsable del tratamiento?',
      body: (
        <>
          <p>
            De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la normativa española de protección de datos,
            le informamos de que el responsable del tratamiento de los datos personales facilitados a través de{' '}
            <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a> es:
          </p>
          <p>{ownerBlock}</p>
        </>
      ),
    },
    {
      title: '¿Para qué utilizamos sus datos personales?',
      body: (
        <>
          <ul className="list-disc pl-5 space-y-2 text-left">
            <li><strong>Formulario de contacto:</strong> atender su consulta.</li>
            <li><strong>Valoración gratuita:</strong> gestionar su solicitud de valoración.</li>
            <li><strong>Teléfono, email o WhatsApp:</strong> responder a sus solicitudes.</li>
          </ul>
          <p>Consulte también nuestra {cookiesLink}.</p>
        </>
      ),
    },
    {
      title: '¿Qué derechos tiene el usuario?',
      body: (
        <p>
          Puede ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
          escribiendo a {LEGAL.ownerName}, {LEGAL.address}
          {hasEmail && (
            <> o <a href={`mailto:${CONTACT.email}`} className="text-brand-green hover:underline">{CONTACT.email}</a></>
          )}
          . También puede reclamar ante la AEPD (
          <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-brand-green hover:underline">www.aepd.es</a>).
        </p>
      ),
    },
  ]
}

export function PrivacyContent() {
  const { t, locale } = useTranslation()
  const siteHost = SITE_URL.replace(/^https?:\/\//, '')
  const sections = getSections(locale, siteHost)

  return (
    <LegalPageShell eyebrow={t.misc.legalEyebrow} title={t.misc.privacyTitle}>
      {sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.body}
        </Section>
      ))}
    </LegalPageShell>
  )
}
