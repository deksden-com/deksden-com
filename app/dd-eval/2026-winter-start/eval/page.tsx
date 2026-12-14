import type { Metadata } from 'next'
import { EvalDashboardClient } from '../_components/EvalDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC — Deksden',
  description:
    'Интерактивная матрица 33 активных и 9 архивных прогонов dd-eval (L2, L3, L4): сравнение Astra 6.2/6.3, Sol+Terra, Gemini Neon/Hydrogen и потоков deep/free/balanced.',
  ogTitle: 'dd-eval Зима 2026: результаты L2–L4, Codex vs Agy и SDLC',
  ogDescription:
    '42 прогона, 110 вердиктов, Парето токены/качество, тепловая карта 20 критериев и выгрузка в PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.eval,
})

export default function EvalWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-eval')
  const flowsTriptychSrc = findWinterPublicAsset('flows-triptych')
  return <EvalDashboardClient heroImageSrc={heroImageSrc} flowsTriptychSrc={flowsTriptychSrc} />
}
