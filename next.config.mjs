import nextra from 'nextra'

const withNextra = nextra({
  defaultShowCopyCode: true,
  readingTime: true,
  contentDirBasePath: '/'
})

export default withNextra({
  reactStrictMode: true,
  experimental: {
    staleTimes: {
      dynamic: 30
    }
  },
  turbopack: {
    root: process.cwd()
  },
  i18n: {
    locales: ['ru', 'en'],
    defaultLocale: 'ru'
  },
  outputFileTracingIncludes: {
    '/course/[accessKey]/handbook': ['./app/course/_assets/ai-agents-handbook.pdf']
  },
  async headers() {
    return [
      {
        source: '/course/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive'
          },
          {
            key: 'Referrer-Policy',
            value: 'no-referrer'
          }
        ]
      },
      {
        source: '/course-assets/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive'
          }
        ]
      },
      {
        source: '/offer/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive'
          },
          {
            key: 'Referrer-Policy',
            value: 'no-referrer'
          }
        ]
      },
      {
        source: '/ai-pm/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive'
          },
          {
            key: 'Referrer-Policy',
            value: 'no-referrer'
          }
        ]
      },
      {
        source: '/ai-pm-kp/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive'
          },
          {
            key: 'Referrer-Policy',
            value: 'no-referrer'
          }
        ]
      }
    ]
  }
})
