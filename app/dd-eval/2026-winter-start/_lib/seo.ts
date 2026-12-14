import type { Metadata } from 'next'
import { getSiteUrl } from '@/lib/site-config'
import { findWinterPublicAsset } from './assets'

export function buildWinterPageMetadata(opts: {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  routePath: string
}): Metadata {
  const siteUrl = getSiteUrl()
  const canonicalUrl = `${siteUrl}${opts.routePath}`
  const ogImg = findWinterPublicAsset('og-winter-start')

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'ru_RU',
      siteName: 'Deksden',
      url: canonicalUrl,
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
