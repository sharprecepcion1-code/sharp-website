import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
})
const bebasNeue = Bebas_Neue({
  variable: '--font-bebas-neue',
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'SHARP | Create Your Look · Córdoba',
  description:
    'Especialistas en color, cortes y tendencias. El salón de referencia en Nueva Córdoba, donde tu estilo cobra vida.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${bebasNeue.variable} bg-background`}
    >
     <head>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XYKZ80W6B4"></script>
  <script dangerouslySetInnerHTML={{__html: `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XYKZ80W6B4');
  `}} />
</head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
