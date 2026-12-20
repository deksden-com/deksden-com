import type { Metadata } from 'next'
import { EvalDashboardClient } from '../_components/EvalDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC — Deksden',
  description:
    'Матрица из 54 активных и 16 архивных прогонов dd-eval на L2–L4 (direct, risk-audit:v1, v2 и v2.1): полная 3D-матрица Helium vs Hydrogen, серия 3+3 Neon High vs XHigh, SOTA v2.3, Astra 6.2/6.3 и три схемы SDLC.',
  ogTitle: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC',
  ogDescription:
    '70 прогонов, 194 вердикта (3D-матрица Helium vs Hydrogen и серия 3+3 Neon), графики токенов и времени, 20 критериев рубрики и выгрузка PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.eval,
})

export default function EvalWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-eval')
  const flowsTriptychSrc = findWinterPublicAsset('flows-triptych')
  return <EvalDashboardClient heroImageSrc={heroImageSrc} flowsTriptychSrc={flowsTriptychSrc} />
}
