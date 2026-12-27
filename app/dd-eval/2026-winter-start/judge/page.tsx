import type { Metadata } from 'next'
import { JudgeDashboardClient } from '../_components/JudgeDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: мета-эвал судей (Claude vs Codex vs Agy) — Deksden',
  description:
    'Как три судьи (Claude, Codex gpt-6.2-sol и Agy gemini-4-neon) оценили 80 троек L2–L5 (33 direct + 14 v2 + 19 v2.1 + 14 v1 = 240 вердиктов): калибровка, Self-Bias с нейтральным OpenCode, корреляции и разбор 17 споров.',
  ogTitle: 'dd-eval Зима 2026: кто и как судил матрицу L2–L5 (240 вердиктов)',
  ogDescription:
    'Сравнение оценок Claude, Codex gpt-6.2-sol и Agy gemini-4-neon на задачах L2–L5 (direct, v1, v2 и v2.1, вкл. OpenCode) + выгрузка PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.judge,
})

export default function JudgeWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-judge')
  return <JudgeDashboardClient heroImageSrc={heroImageSrc} />
}
