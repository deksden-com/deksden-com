import type { MetadataRoute } from 'next'
import { getSiteUrl, siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const now = new Date()

  const staticStandalone = [
    {
      url: `${siteUrl}/dd-eval/2026-winter-start/eval`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9
    },
    {
      url: `${siteUrl}/dd-eval/2026-winter-start/judge`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9
    }
  ]

  return [
    ...siteConfig.locales.flatMap(locale => [
      {
        url: `${siteUrl}/${locale}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 1
      },
      {
        url: `${siteUrl}/${locale}/about`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.9
      }
    ]),
    ...staticStandalone
  ]
}
