import type { Metadata } from 'next'
import { EvalDashboardClient } from '../_components/EvalDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC — Deksden',
  description:
    'Матрица из 40 рабочих и 12 архивных прогонов dd-eval на L2–L4 (direct и risk-audit:v2): SOTA v2.3, Astra 6.2/6.3, Sol+Terra, Gemini Neon/Hydrogen/Helium и три схемы SDLC.',
  ogTitle: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC',
  ogDescription:
    '52 прогона, 140 вердиктов (включая волну risk-audit:v2), графики токенов и времени, оценки по 20 критериям и выгрузка в PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.eval,
})

export default function EvalWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-eval')
  const flowsTriptychSrc = findWinterPublicAsset('flows-triptych')
  return <EvalDashboardClient heroImageSrc={heroImageSrc} flowsTriptychSrc={flowsTriptychSrc} />
}
