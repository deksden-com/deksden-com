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
  return process.env.NEXT_PUBLIC_SITE_URL || `https://${siteConfig.domain}`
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
    subtitle: 'AI-архитектура, агентные процессы и практические заметки.',
    footer: '© Deksden · AI-агенты, архитектура и заметки',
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
    subtitle: 'AI architecture, agentic workflows, and practical engineering notes.',
    footer: '© Deksden · AI agents, architecture & notes',
    noArticles: 'No published articles yet.',
    filteredBy: 'Filtered by tags',
    read: 'Read',
    minutes: 'min',
    backToAll: 'Show all',
    viewAll: 'View all'
  }
}
