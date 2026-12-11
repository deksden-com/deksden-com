export const siteConfig = {
  siteName: 'Deksden',
  domain: 'deksden.com',
  defaultLocale: 'ru',
  locales: ['ru', 'en'] as const
} as const

export type SiteLocale = (typeof siteConfig.locales)[number]

export function isSiteLocale(value: string): value is SiteLocale {
  return siteConfig.locales.includes(value as SiteLocale)
}

export function getSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim()
  return configured || `https://${siteConfig.domain}`
}

export const copyByLocale: Record<
  SiteLocale,
  {
    home: string
    articles: string
    tags: string
    pricing: string
    filter: string
    subtitle: string
    footer: string
    noArticles: string
    filteredBy: string
    read: string
    minutes: string
    backToAll: string
    viewAll: string
  }
> = {
  ru: {
    home: 'Главная',
    articles: 'Статьи',
    tags: 'Теги',
    pricing: 'Цены',
    filter: 'Фильтр',
    subtitle: 'Серийный предприниматель, ИИ-эксперт. Решения для бизнеса, консультации и обучение.',
    footer: '© Deksden · @deksden_notes',
    noArticles: 'Пока нет опубликованных статей.',
    filteredBy: 'Фильтр по тегам',
    read: 'Чтение',
    minutes: 'мин',
    backToAll: 'Показать все',
    viewAll: 'Посмотреть все'
  },
  en: {
    home: 'Home',
    articles: 'Articles',
    tags: 'Tags',
    pricing: 'Pricing',
    filter: 'Filter',
    subtitle: 'Serial entrepreneur & AI expert: business systems, advisory, training.',
    footer: '© Deksden · @deksden_notes',
    noArticles: 'No published articles yet.',
    filteredBy: 'Filtered by tags',
    read: 'Read',
    minutes: 'min',
    backToAll: 'Show all',
    viewAll: 'View all'
  }
}
