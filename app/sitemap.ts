import type { MetadataRoute } from 'next'
import { getSiteUrl, siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const now = new Date()

  return siteConfig.locales.flatMap(locale => [
    {
      url: `${siteUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${siteUrl}/${locale}/about`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9
    }
  ])
}
