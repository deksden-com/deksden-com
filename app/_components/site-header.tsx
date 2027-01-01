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
    <header className="dd-top-header not-prose">
      <div className="dd-top-header-container">
        <div className="dd-top-header-inner">
          <div className="dd-header-left">
            <Link href={`/${locale}`} className="dd-site-logo">
              deksDen.com
            </Link>
          </div>

          <nav aria-label={locale === 'ru' ? 'Основное меню' : 'Main menu'} className="dd-main-nav">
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
      </div>
    </header>
  )
}
