import type { Metadata } from 'next'
import { getSiteUrl } from '@/lib/site-config'
import { findWinterPublicAsset } from './assets'
import type { EvalLocale } from './locale'

export function buildWinterPageMetadata(opts: {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  routePath: string
  locale?: EvalLocale
  fromQuery?: boolean
}): Metadata {
  const siteUrl = getSiteUrl()
  const baseCanonicalUrl = `${siteUrl}${opts.routePath}`
  const isEn = opts.locale === 'en'
  const effectiveLocale: EvalLocale = isEn ? 'en' : 'ru'
  const localizedUrl = `${baseCanonicalUrl}?lang=${effectiveLocale}`
  const canonicalUrl = opts.fromQuery ? localizedUrl : baseCanonicalUrl
  const ogImg = findWinterPublicAsset('og-winter-start')

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseCanonicalUrl}?lang=en`,
        ru: `${baseCanonicalUrl}?lang=ru`,
        'x-default': `${baseCanonicalUrl}?lang=en`,
      },
    },
    openGraph: {
      type: 'article',
      locale: isEn ? 'en_US' : 'ru_RU',
      alternateLocale: isEn ? ['ru_RU'] : ['en_US'],
      siteName: 'Deksden',
      url: localizedUrl,
      title: opts.ogTitle,
      description: opts.ogDescription,
      ...(ogImg ? { images: [{ url: ogImg, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: ogImg ? 'summary_large_image' : 'summary',
      title: opts.ogTitle,
      description: opts.ogDescription,
      ...(ogImg ? { images: [ogImg] } : {}),
    },
  }
}
