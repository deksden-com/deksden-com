import { useMDXComponents as getThemeMDXComponents } from 'nextra-theme-blog'
import type { MDXComponents } from 'nextra/mdx-components'
import { SocialLinks } from '@/app/_components/social-links'

export function useMDXComponents(components?: MDXComponents) {
  return {
    ...getThemeMDXComponents(components ?? {}),
    SocialLinks
  }
}
