import type { Metadata } from 'next'
import { JudgeDashboardClient } from '../_components/JudgeDashboardClient'
import { findWinterPublicAsset } from '../_lib/assets'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { buildWinterPageMetadata } from '../_lib/seo'

export const metadata: Metadata = buildWinterPageMetadata({
  title: 'dd-eval Зима 2026: мета-эвал судей (Claude vs Codex vs Agy) — Deksden',
  description:
    'Сравнение 3 судей на 32 L4-ячейках (96 вердиктов): Discrimination Gap, Self-Bias, корреляции Spearman/Kendall, глубина поиска дефектов и 8 разборов споров.',
  ogTitle: 'dd-eval Зима 2026: кто и как судил матрицу (96 вердиктов)',
  ogDescription:
    'Калибровка Claude, Codex gpt-6.2-sol и Agy gemini-4-neon на реальных кейсах L4 + выгрузка PDF / XLSX.',
  routePath: DD_EVAL_WINTER_CONFIG.ROUTES.judge,
})

export default function JudgeWinterPage() {
  const heroImageSrc = findWinterPublicAsset('hero-judge')
  return <JudgeDashboardClient heroImageSrc={heroImageSrc} />
}
