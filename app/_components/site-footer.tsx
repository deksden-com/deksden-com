import { type SiteLocale } from '@/lib/site-config'
import { SITE_SOCIAL_LINKS } from '@/lib/social-links'

type SiteFooterProps = {
  locale: SiteLocale
}

export function SiteFooter({ locale }: SiteFooterProps) {
  return (
    <footer className="dd-footer not-prose">
      <div className="dd-footer-inner">
        <div className="dd-footer-meta">
          <span>© {new Date().getFullYear()} Deksden</span>
          <span aria-hidden="true">·</span>
          <a href="https://t.me/deksden" target="_blank" rel="noopener noreferrer">
            @deksden
          </a>
        </div>

        <nav
          className="dd-footer-socials"
          aria-label={locale === 'ru' ? 'Соцсети и площадки' : 'Social networks and platforms'}
        >
          {SITE_SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label[locale]}
              title={item.label[locale]}
              className="dd-footer-social-link"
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
        </nav>
      </div>
    </footer>
  )
}
