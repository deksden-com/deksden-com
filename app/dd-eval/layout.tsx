import type { Metadata } from 'next'
import { Golos_Text, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { getSiteUrl } from '@/lib/site-config'
import './dd-eval.css'

const golosText = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-ev-display',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ev-sans',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-ev-mono',
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'dd-eval · Зима 2026 | Бенчмарки агентных систем — Deksden',
  description:
    'Интерактивные результаты зимних бенчмарков агентных систем dd-eval: L2/L3/L4-матрицы, упряжки Codex и Agy, потоки SDLC и калибровка 3 судей.',
  openGraph: {
    type: 'article',
    locale: 'ru_RU',
    siteName: 'Deksden',
    title: 'dd-eval · Зима 2026 — Бенчмарки моделей, упряжек и судей',
    description:
      '42 прогона по L2–L4 и 96 вердиктов 3 судей (Claude, Codex gpt-6.2-sol, Agy gemini-4-neon).',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('dd_eval_report_theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`

export default function DdEvalLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${golosText.variable} ${ibmPlexSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="ev-body">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {children}
      </body>
    </html>
  )
}
