import type { Metadata } from 'next'
import { EvalDashboardClient } from '../_components/EvalDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { getServerEvalLocale } from '../_lib/locale.server'
import { buildWinterPageMetadata } from '../_lib/seo'
import type { RawSearchParams } from '../_lib/url-state'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { locale, fromQuery } = await getServerEvalLocale()
  const isEn = locale === 'en'

  return buildWinterPageMetadata({
    locale,
    fromQuery,
    title: isEn
      ? 'dd-eval Winter 2026: L2–L5 results, Codex vs Agy vs OpenCode & SDLC — Deksden'
      : 'dd-eval Зима 2026: результаты L2–L5, Codex vs Agy vs OpenCode и SDLC — Deksden',
    description: isEn
      ? 'Matrix of 89 active and 17 archived dd-eval runs on L2–L5 (direct, risk-audit:v1, v2, and v2.1): Helium vs Hydrogen 3D matrix, 3+3 Neon High vs XHigh, r2 repeats, OpenCode Go (DeepSeek v4.1 Flash rev 1214, Kimi K3.2 Flash max 4/4, Muse Ember 1.1 max 4/4, Hy4.1 Flash), Codex (Terra 6.1 xhigh 4/4, Luna 6 max 4/4), and L5 baseline.'
      : 'Матрица из 89 активных и 17 архивных прогонов dd-eval на L2–L5 (direct, risk-audit:v1, v2 и v2.1): 3D-матрица Helium vs Hydrogen, серия 3+3 Neon High vs XHigh, повторы r2, OpenCode Go (DeepSeek v4.1 Flash rev 1214, Kimi K3.2 Flash max 4/4, Muse Ember 1.1 max 4/4, Hy4.1 Flash), Codex (Terra 6.1 xhigh 4/4, Luna 6 max 4/4) и база L5.',
    ogTitle: isEn
      ? 'dd-eval Winter 2026: L2–L5 results, Codex vs Agy vs OpenCode'
      : 'dd-eval Зима 2026: результаты L2–L5, Codex vs Agy vs OpenCode',
    ogDescription: isEn
      ? '106 runs, 302 verdicts (incl. L5 webhooks/outbox, DeepSeek 1214, Kimi K3.2 & Muse Ember 1.1 4/4, Hy4.1, Terra 6.1 xhigh 4/4 & Luna 6 max 4/4), token/duration/API-equivalent charts, and PDF / XLSX downloads.'
      : '106 прогонов, 302 вердикта (вкл. L5 webhooks/outbox, DeepSeek 1214, Kimi K3.2 и Muse Ember 1.1 4/4, Hy4.1, Terra 6.1 xhigh 4/4 и Luna 6 max 4/4), графики токенов/времени/API-эквивалента и выгрузка PDF / XLSX.',
    routePath: DD_EVAL_WINTER_CONFIG.ROUTES.eval,
  })
}

export default async function EvalWinterPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>
}) {
  const sp = await searchParams
  const heroImageSrc = findWinterPublicAsset('hero-eval')
  const flowsTriptychSrc = findWinterPublicAsset('flows-triptych')
  return (
    <EvalDashboardClient
      heroImageSrc={heroImageSrc}
      flowsTriptychSrc={flowsTriptychSrc}
      initialSearchParams={sp}
    />
  )
}
