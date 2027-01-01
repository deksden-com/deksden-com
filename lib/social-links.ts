import type { SiteLocale } from '@/lib/site-config'

export type SocialLinkItem = {
  id: 'telegram' | 'x' | 'vk' | 'dzen' | 'vc_ru' | 'github'
  href: string
  iconPath: string
  label: Record<SiteLocale, string>
}

export const SITE_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'telegram',
    href: 'https://t.me/deksden_notes',
    iconPath: '/icons/social/telegram.svg',
    label: { ru: 'Telegram', en: 'Telegram' }
  },
  {
    id: 'x',
    href: 'https://x.com/deksden_notes',
    iconPath: '/icons/social/x.svg',
    label: { ru: 'X', en: 'X' }
  },
  {
    id: 'vk',
    href: 'https://vk.ru/deksden_notes',
    iconPath: '/icons/social/vk.svg',
    label: { ru: 'VK', en: 'VK' }
  },
  {
    id: 'dzen',
    href: 'https://dzen.ru/deksden_notes',
    iconPath: '/icons/social/dzen.svg',
    label: { ru: 'Дзен', en: 'Dzen' }
  },
  {
    id: 'vc_ru',
    href: 'https://vc.ru/deksden_notes',
    iconPath: '/icons/social/vc-ru.svg',
    label: { ru: 'vc.ru', en: 'vc.ru' }
  },
  {
    id: 'github',
    href: 'https://github.com/deksden',
    iconPath: '/icons/social/github.svg',
    label: { ru: 'GitHub', en: 'GitHub' }
  }
]

const ICON_BY_LABEL = new Map<string, string>([
  ['telegram', '/icons/social/telegram.svg'],
  ['x', '/icons/social/x.svg'],
  ['twitter', '/icons/social/x.svg'],
  ['vk', '/icons/social/vk.svg'],
  ['dzen', '/icons/social/dzen.svg'],
  ['дзен', '/icons/social/dzen.svg'],
  ['vc.ru', '/icons/social/vc-ru.svg'],
  ['vc', '/icons/social/vc-ru.svg'],
  ['github', '/icons/social/github.svg']
])

const ICON_BY_HOST = new Map<string, string>([
  ['t.me', '/icons/social/telegram.svg'],
  ['x.com', '/icons/social/x.svg'],
  ['twitter.com', '/icons/social/x.svg'],
  ['vk.ru', '/icons/social/vk.svg'],
  ['vk.com', '/icons/social/vk.svg'],
  ['dzen.ru', '/icons/social/dzen.svg'],
  ['vc.ru', '/icons/social/vc-ru.svg'],
  ['github.com', '/icons/social/github.svg']
])

export function sanitizeSocialHref(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim())
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null
    if (parsed.username || parsed.password) return null
    return parsed.toString()
  } catch {
    return null
  }
}

export function getSocialIconPath(label: string, url?: string): string | null {
  if (url !== undefined) {
    const safe = sanitizeSocialHref(url)
    if (!safe) return null
    const host = new URL(safe).hostname.toLowerCase().replace(/^(?:www|m|mobile)\./, '')
    return ICON_BY_HOST.get(host) ?? null
  }
  return ICON_BY_LABEL.get(label.trim().toLowerCase()) ?? null
}
