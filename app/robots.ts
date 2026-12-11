import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/course',
          '/course/',
          '/course-assets/',
          '/offer',
          '/offer/',
          '/ai-pm',
          '/ai-pm/',
          '/ai-pm-kp',
          '/ai-pm-kp/'
        ]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  }
}
