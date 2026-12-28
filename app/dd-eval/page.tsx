import { redirect } from 'next/navigation'
import { DD_EVAL_WINTER_CONFIG } from './2026-winter-start/_lib/config'
import {
  buildRedirectWithParams,
  type RawSearchParams,
} from './2026-winter-start/_lib/url-state'

export default async function DdEvalIndexPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>
}) {
  const sp = await searchParams
  redirect(buildRedirectWithParams(DD_EVAL_WINTER_CONFIG.ROUTES.eval, sp))
}
