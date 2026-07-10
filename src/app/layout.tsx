import type { Metadata } from 'next'
import { DM_Sans, Poppins } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LanguageProvider } from '@/components/i18n/LanguageProvider'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '700'],
})

const display = DM_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-logo',
  weight: ['500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Inmobiliaria ByA | Agencia inmobiliaria en Torrox Costa',
  description:
    'Compra, venta y alquiler de inmuebles en Torrox Costa y la Axarquía. Atención en español, inglés y alemán.',
  keywords:
    'inmobiliaria bya, inmobiliaria torrox costa, agencia inmobiliaria malaga, compra vivienda, venta vivienda, alquiler torrox',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${sans.variable} ${display.variable} ${poppins.variable}`}>
      <body className="bg-white text-stone-900 antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
