import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: 'Sendero de Luz | Terapias Holísticas',
  description:
    'Reiki Usui, Meditación, Técnica Metamórfica y Constelaciones Familiares. Un espacio de bienestar y transformación personal acompañado por Florencia Méndez.',
  keywords: [
    'bienestar',
    'terapia holística',
    'Reiki',
    'meditación',
    'constelaciones familiares',
    'transformación personal',
  ],

  openGraph: {
    title: 'Sendero de Luz | Terapias Holísticas',
    description:
      'Reiki Usui, Meditación, Técnica Metamórfica y Constelaciones Familiares. Un espacio de bienestar y transformación personal acompañado por Florencia Méndez.',
    images: ['/Logo.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#FAF8F4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${cormorantGaramond.variable} ${inter.variable} bg-background scroll-smooth`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
