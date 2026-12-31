'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LocaleSwitch } from '@/app/_components/locale-switch'
import { ThemeModeSwitch } from '@/app/_components/theme-mode-switch'
import { type SiteLocale } from '@/lib/site-config'

type SiteHeaderProps = {
  locale: SiteLocale
  showNotes?: boolean
}

type NavItem = {
  href: string
  label: string
}

type SocialItem = {
  href: string
  iconPath: string
  label: string
}

const socialLinks: SocialItem[] = [
  {
    href: 'https://t.me/deksden_notes',
    iconPath: '/icons/social/telegram.svg',
    label: 'Telegram'
  },
  {
    href: 'https://x.com/deksden_notes',
    iconPath: '/icons/social/x.svg',
    label: 'X'
  },
  {
    href: 'https://dzen.ru/deksden_notes',
    iconPath: '/icons/social/dzen.svg',
    label: 'Dzen'
  },
  {
    href: 'https://vk.ru/deksden_notes',
    iconPath: '/icons/social/vk.svg',
    label: 'VK'
  },
  {
    href: 'https://github.com/deksden',
    iconPath: '/icons/social/github.svg',
    label: 'GitHub'
  }
]

export function SiteHeader({ locale, showNotes }: SiteHeaderProps) {
  const pathname = usePathname()

  const navItems: NavItem[] =
    locale === 'ru'
      ? [
          { href: `/${locale}`, label: 'Главная' },
          ...(showNotes ? [{ href: '/ru/notes', label: 'Заметки' }] : []),
          { href: `/${locale}/about`, label: 'Обо мне' }
        ]
      : [
          { href: `/${locale}`, label: 'Home' },
          ...(showNotes ? [{ href: '/ru/notes', label: 'Notes (RU)' }] : []),
          { href: `/${locale}/about`, label: 'About me' }
        ]

  return (
    <header className="dd-top-header">
      <div className="dd-top-header-container">
        <div className="dd-top-header-inner">
          <div className="dd-header-left">
            <Link href={`/${locale}`} className="dd-site-logo">
              deksDen.com
            </Link>
          </div>

          <nav aria-label="Main menu" className="dd-main-nav">
            {navItems.map(item => {
              const isActive =
                item.href === `/${locale}`
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={isActive ? 'dd-nav-link active' : 'dd-nav-link'}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="dd-header-right">
            <LocaleSwitch locale={locale} />
            <ThemeModeSwitch locale={locale} />
          </div>
        </div>

        <div className="dd-social-row">
          {socialLinks.map(item => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={item.label}
              className="dd-social-link"
            >
              <img
                src={item.iconPath}
                width={16}
                height={16}
                alt=""
                aria-hidden="true"
                className="dd-social-icon"
              />
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
