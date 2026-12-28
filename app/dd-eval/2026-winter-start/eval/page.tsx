import type { Metadata } from 'next'
import { EvalDashboardClient } from '../_components/EvalDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: результаты L2–L5, Codex vs Agy vs OpenCode и SDLC — Deksden',
  description:
    'Матрица из 81 активного и 17 архивных прогонов dd-eval на L2–L5 (direct, risk-audit:v1, v2 и v2.1): 3D-матрица Helium vs Hydrogen, серия 3+3 Neon High vs XHigh, повторы r2, OpenCode Go (DeepSeek v4.1 Flash rev 1214, Kimi K3.2 Flash max 4/4, Muse Ember 1.1 max 4/4 и Hy4.1 Flash) и база L5.',
  ogTitle: 'dd-eval Зима 2026: результаты L2–L5, Codex vs Agy vs OpenCode',
  ogDescription:
    '98 прогонов, 278 вердиктов (вкл. L5 webhooks/outbox, DeepSeek 1214, полные 4/4 матрицы Kimi K3.2 и Muse Ember 1.1, Hy4.1), графики токенов/времени/API-эквивалента и выгрузка PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.eval,
})

export default function EvalWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-eval')
  const flowsTriptychSrc = findWinterPublicAsset('flows-triptych')
  return <EvalDashboardClient heroImageSrc={heroImageSrc} flowsTriptychSrc={flowsTriptychSrc} />
}
