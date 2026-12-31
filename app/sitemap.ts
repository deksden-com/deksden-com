import type { MetadataRoute } from 'next'
import { getSiteUrl, siteConfig } from '@/lib/site-config'
import { noteIndex } from '@/lib/bloggy-notes'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await noteIndex().catch(() => {
    console.warn('Notes unavailable while rendering sitemap')
    return null
  })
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
    ...staticStandalone,
    ...(notes ? [{ url: siteUrl + '/ru/notes' }, ...notes.map(entry => ({
      url: siteUrl + '/ru/notes/' + entry.id, lastModified: new Date(entry.updatedAt)
    }))] : [])
  ]
}
