import type { Metadata } from 'next'
import { Golos_Text, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { getSiteUrl } from '@/lib/site-config'
import { EvalLocaleProvider } from './2026-winter-start/_components/EvalLocaleContext'
import { getServerEvalLocale } from './2026-winter-start/_lib/locale.server'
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

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getServerEvalLocale()
  const isEn = locale === 'en'

  return {
    metadataBase: new URL(siteUrl),
    title: isEn
      ? 'dd-eval · Winter 2026 | AI Pipeline Benchmarks — Deksden'
      : 'dd-eval · Зима 2026 | Бенчмарки ИИ-пайплайнов — Deksden',
    description: isEn
      ? 'Winter dd-eval benchmark results across L2–L5 tasks: Codex, Agy, and OpenCode models, SDLC flows, and three LLM judges.'
      : 'Результаты зимних прогонов dd-eval на задачах L2–L5: сравнение моделей Codex, Agy и OpenCode, потоков SDLC и трёх LLM-судей.',
    openGraph: {
      type: 'article',
      locale: isEn ? 'en_US' : 'ru_RU',
      alternateLocale: isEn ? ['ru_RU'] : ['en_US'],
      siteName: 'Deksden',
      title: isEn
        ? 'dd-eval · Winter 2026 — Models, Harnesses & Judges'
        : 'dd-eval · Зима 2026 — Замеры моделей, упряжек и судей',
      description: isEn
        ? '105 runs across L2–L5 tasks and 299 verdicts from three judges (Claude, Codex gpt-6.2-sol, Agy gemini-4-neon).'
        : '105 прогонов на задачах L2–L5 и 299 вердиктов трёх судей (Claude, Codex gpt-6.2-sol, Agy gemini-4-neon).',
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
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('dd_eval_report_theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`

export default async function DdEvalLayout({ children }: { children: ReactNode }) {
  const { locale, hasExplicitChoice, matchedServerSignal, fromQuery } =
    await getServerEvalLocale()

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${golosText.variable} ${ibmPlexSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="ev-body">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <EvalLocaleProvider
          initialLocale={locale}
          hasExplicitChoice={hasExplicitChoice}
          matchedServerSignal={matchedServerSignal}
          fromQuery={fromQuery}
        >
          {children}
        </EvalLocaleProvider>
      </body>
    </html>
  )
}
