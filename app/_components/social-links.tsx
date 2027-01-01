import { type SiteLocale } from '@/lib/site-config'
import { SITE_SOCIAL_LINKS } from '@/lib/social-links'

type SocialLinksProps = {
  locale?: SiteLocale
}

export function SocialLinks({ locale = 'ru' }: SocialLinksProps) {
  return (
    <nav
      className="dd-social-chips not-prose"
      aria-label={locale === 'ru' ? 'Соцсети и площадки' : 'Social networks and platforms'}
    >
      {SITE_SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="dd-social-chip"
        >
          <img
            src={item.iconPath}
            width={14}
            height={14}
            alt=""
            aria-hidden="true"
            className="dd-social-icon"
          />
          <span>{item.label[locale]}</span>
        </a>
      ))}
    </nav>
  )
}
