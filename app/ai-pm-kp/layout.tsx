import type { Metadata } from 'next'
import { Golos_Text, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import './kp.css'

const golosText = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-kp-display',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-kp-sans',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-kp-mono',
})

export const metadata: Metadata = {
  title: 'Страница не найдена',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
}

export default function AiPmKpRootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html
      lang="ru"
      className={`${golosText.variable} ${ibmPlexSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="kp-body">{children}</body>
    </html>
  )
}
