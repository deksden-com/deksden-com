import type { Metadata } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'
import { Layout } from 'nextra-theme-blog'
import { Head } from 'nextra/components'
import { notesConfigured } from '@/lib/bloggy-notes'
import { SiteHeader } from '@/app/_components/site-header'
import { SiteFooter } from '@/app/_components/site-footer'
import { copyByLocale, getSiteUrl, isSiteLocale, siteConfig } from '@/lib/site-config'
import 'nextra-theme-blog/style.css'
import './styles.css'
import './editorial.css'

const sans = IBM_Plex_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700']
})

const mono = IBM_Plex_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  weight: ['400', '500', '700']
})

type LayoutProps = Readonly<{
  children: React.ReactNode
  params?: Promise<{
    lang?: string
  }>
}>

export function generateStaticParams() {
  return siteConfig.locales.map(lang => ({ lang }))
}

export async function generateMetadata(props: LayoutProps): Promise<Metadata> {
  const lang = (await props.params)?.lang
  if (!lang || !isSiteLocale(lang)) {
    return {}
  }

  const localized = copyByLocale[lang]
  const siteUrl = getSiteUrl()

  return {
    title: {
      default: siteConfig.siteName,
      template: `%s - ${siteConfig.siteName}`
    },
    description: localized.subtitle,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ru: '/ru',
        en: '/en',
        'x-default': '/ru'
      }
    },
    openGraph: {
      type: 'website',
      locale: lang,
      title: siteConfig.siteName,
      description: localized.subtitle,
      siteName: siteConfig.siteName,
      images: [`/api/og?locale=${lang}&title=${encodeURIComponent(siteConfig.siteName)}`]
    },
    twitter: {
      card: 'summary_large_image'
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon.png', sizes: '512x512', type: 'image/png' }
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }]
    }
  }
}

export default async function RootLayout(props: LayoutProps) {
  const { children } = props
  const lang = (await props.params)?.lang
  if (!lang || !isSiteLocale(lang)) {
    notFound()
  }

  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <Head
        backgroundColor={{ dark: '#0d0f12', light: '#fcfcfa' }}
        color={{
          hue: { dark: 213, light: 221 },
          saturation: { dark: 94, light: 83 }
        }}
      />
      <body>
        <Layout>
          <SiteHeader locale={lang} showNotes={notesConfigured()} />
          {children}
          <SiteFooter locale={lang} />
        </Layout>
      </body>
    </html>
  )
}
