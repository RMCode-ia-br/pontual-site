import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Pontual | Esquadrias de Alumínio e Vidro Temperado em Macaé',
  description:
    'Soluções modernas em vidro temperado e esquadrias de alumínio em Macaé e Região dos Lagos. Box, sacadas, espelhos, portas e janelas sob medida.',
  generator: 'v0.app',
  openGraph: {
    images: ['/images/logo-pontual-round.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} scroll-smooth bg-background`}>
      <head>
        {/* Marca que há JavaScript antes da primeira pintura: só então o conteúdo pode começar "escondido" (revelação ao rolar). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
