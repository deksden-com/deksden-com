import type { Metadata } from 'next'
import { JudgeDashboardClient } from '../_components/JudgeDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: мета-эвал судей (Claude vs Codex vs Agy) — Deksden',
  description:
    'Как три судьи (Claude, Codex gpt-6.2-sol и Agy gemini-4-neon) оценили 39 прогонов L4 (33 direct + 6 risk-audit:v2 = 117 вердиктов): строгость, Self-Bias, корреляции и разбор 10 споров.',
  ogTitle: 'dd-eval Зима 2026: кто и как судил матрицу (117 вердиктов)',
  ogDescription:
    'Сравнение оценок Claude, Codex gpt-6.2-sol и Agy gemini-4-neon на задачах L4 (direct и risk-audit:v2) + выгрузка PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.judge,
})

export default function JudgeWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-judge')
  return <JudgeDashboardClient heroImageSrc={heroImageSrc} />
}
