'use client'

import { LegalPageShell } from '@/components/legal/LegalPageShell'
import { AGENT } from '@/lib/contact'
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
  if (locale === 'en') {
    return [
      {
        title: '1. Introduction',
        body: (
          <p>
            Our website <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a> uses cookies
            and similar technologies. This document explains their use on the <strong>{AGENT.name}</strong> site.
            Ordinary browsing does not install advertising, analytics or social media cookies. Only a technical
            session cookie is used for internal admin access.
          </p>
        ),
      },
      {
        title: '2. What are cookies?',
        body: <p>Cookies are small files sent with web pages that your browser may store on your device and send back on future visits.</p>,
      },
      {
        title: '3. Cookies used on this site',
        body: (
          <p>
            We use a strictly necessary technical session cookie for the admin panel. We do not use analytics,
            advertising or third-party tracking cookies on the public site.
          </p>
        ),
      },
      {
        title: '4. Your rights',
        body: (
          <p>
            You can configure your browser to block or delete cookies. For personal data rights, see our privacy
            policy. You may contact us through the contact page for any questions about cookies.
          </p>
        ),
      },
    ]
  }

  if (locale === 'de') {
    return [
      {
        title: '1. Einleitung',
        body: (
          <p>
            Unsere Website <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a> verwendet
            Cookies und ähnliche Technologien. Beim normalen Surfen werden keine Werbe-, Statistik- oder
            Social-Media-Cookies installiert. Für den internen Admin-Zugang wird nur ein technisches Sitzungs-Cookie verwendet.
          </p>
        ),
      },
      {
        title: '2. Was sind Cookies?',
        body: <p>Cookies sind kleine Dateien, die mit Webseiten gesendet und im Browser gespeichert werden können.</p>,
      },
      {
        title: '3. Verwendete Cookies',
        body: <p>Wir verwenden ein technisch notwendiges Sitzungs-Cookie für das Admin-Panel. Auf der öffentlichen Website gibt es keine Tracking-Cookies.</p>,
      },
      {
        title: '4. Ihre Rechte',
        body: <p>Sie können Cookies in Ihrem Browser blockieren oder löschen. Weitere Informationen zu personenbezogenen Daten finden Sie in unserer Datenschutzerklärung.</p>,
      },
    ]
  }

  return [
    {
      title: '1. Introducción',
      body: (
        <p>
          Nuestra web, <a href={SITE_URL} className="text-brand-green hover:underline">{siteHost}</a>, utiliza
          cookies y tecnologías similares. La navegación ordinaria no instala cookies de publicidad, estadísticas
          ni redes sociales. Solo se emplea una cookie técnica de sesión para el acceso al panel de administración interno.
        </p>
      ),
    },
    {
      title: '2. ¿Qué son las cookies?',
      body: <p>Una cookie es un pequeño archivo que se envía junto con las páginas de una web y que su navegador puede almacenar en su dispositivo.</p>,
    },
    {
      title: '3. Cookies utilizadas en esta web',
      body: <p>Utilizamos una cookie técnica de sesión estrictamente necesaria para el panel de administración. No usamos cookies de analítica, publicidad ni seguimiento en la web pública.</p>,
    },
    {
      title: '4. Sus derechos',
      body: <p>Puede configurar su navegador para bloquear o eliminar cookies. Para derechos sobre datos personales, consulte nuestra política de privacidad.</p>,
    },
  ]
}

export function CookiesContent() {
  const { t, locale } = useTranslation()
  const siteHost = SITE_URL.replace(/^https?:\/\//, '')
  const sections = getSections(locale, siteHost)

  return (
    <LegalPageShell eyebrow={t.misc.legalEyebrow} title={t.misc.cookiesTitle}>
      {sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.body}
        </Section>
      ))}
    </LegalPageShell>
  )
}
