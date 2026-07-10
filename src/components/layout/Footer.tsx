'use client'

import Link from 'next/link'
import {
  AGENT,
  BUSINESS_HOURS,
  CONTACT,
  OFFICES,
  emailHref,
  hasEmail,
  mapsHref,
  phoneHref,
  whatsappHref,
} from '@/lib/contact'
import { Logo } from '@/components/Logo'
import { useTranslation } from '@/components/i18n/LanguageProvider'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mt-24 border-t border-stone-200 bg-white text-stone-600">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-stone-600 max-w-md">
              {OFFICES.primary.full}
              <br />
              <br />
              {AGENT.tagline}
            </p>
          </div>
          <div>
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-4">{t.footer.navigation}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/propiedades" className="transition-colors hover:text-brand-green">{t.nav.properties}</Link></li>
              <li><Link href="/sobre-nosotros" className="transition-colors hover:text-brand-green">{t.nav.services}</Link></li>
              <li><Link href="/contacto" className="transition-colors hover:text-brand-green">{t.nav.contact}</Link></li>
              <li><Link href="/aviso-legal" className="transition-colors hover:text-brand-green">{t.footer.legal}</Link></li>
              <li><Link href="/politica-privacidad" className="transition-colors hover:text-brand-green">{t.footer.privacy}</Link></li>
              <li><Link href="/politica-cookies" className="transition-colors hover:text-brand-green">{t.footer.cookies}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-4">{t.footer.contact}</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={phoneHref} className="transition-colors hover:text-brand-green">
                  {t.common.phone}: {CONTACT.phone.display}
                </a>
              </li>
              {hasEmail && (
                <li>
                  <a href={emailHref} className="transition-colors hover:text-brand-green">{CONTACT.email}</a>
                </li>
              )}
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-green">
                  {t.footer.whatsapp}: +34 {CONTACT.phone.display}
                </a>
              </li>
              <li className="text-stone-600">{BUSINESS_HOURS}</li>
              <li className="pt-2">
                <p className="text-stone-500 text-xs mb-0.5">{t.common.office}</p>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-green">
                  {OFFICES.primary.full}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-200 pt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 text-xs text-stone-500">
          <span className="shrink-0">© {new Date().getFullYear()} {AGENT.name}. {t.footer.rights}</span>
          <p className="text-[10px] leading-snug text-stone-500 lg:whitespace-nowrap lg:text-right">
            {t.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}
