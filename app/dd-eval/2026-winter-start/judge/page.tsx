import type { Metadata } from 'next'
import { JudgeDashboardClient } from '../_components/JudgeDashboardClient'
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
      ? 'dd-eval Winter 2026: judge meta-eval (Claude vs Codex vs Agy) — Deksden'
      : 'dd-eval Зима 2026: мета-эвал судей (Claude vs Codex vs Agy) — Deksden',
    description: isEn
      ? 'How three judges (Claude, Codex gpt-6.2-sol, and Agy gemini-4-neon) scored 93 L2–L5 triples (33 direct + 21 v2 + 25 v2.1 + 14 v1 = 279 verdicts): calibration, Self-Bias with neutral OpenCode, correlations, and 19 dispute case studies.'
      : 'Как три судьи (Claude, Codex gpt-6.2-sol и Agy gemini-4-neon) оценили 93 тройки L2–L5 (33 direct + 21 v2 + 25 v2.1 + 14 v1 = 279 вердиктов): калибровка, Self-Bias с нейтральным OpenCode, корреляции и разбор 19 споров.',
    ogTitle: isEn
      ? 'dd-eval Winter 2026: who judged the L2–L5 matrix and how (279 verdicts)'
      : 'dd-eval Зима 2026: кто и как судил матрицу L2–L5 (279 вердиктов)',
    ogDescription: isEn
      ? 'Score comparison of Claude, Codex gpt-6.2-sol, and Agy gemini-4-neon across L2–L5 (direct, v1, v2, and v2.1, incl. OpenCode) + PDF / XLSX downloads.'
      : 'Сравнение оценок Claude, Codex gpt-6.2-sol и Agy gemini-4-neon на задачах L2–L5 (direct, v1, v2 и v2.1, вкл. OpenCode) + выгрузка PDF / XLSX.',
    routePath: DD_EVAL_WINTER_CONFIG.ROUTES.judge,
  })
}

export default async function JudgeWinterPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>
}) {
  const sp = await searchParams
  const heroImageSrc = findWinterPublicAsset('hero-judge')
  return <JudgeDashboardClient heroImageSrc={heroImageSrc} initialSearchParams={sp} />
}
