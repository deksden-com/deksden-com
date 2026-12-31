import { redirect } from 'next/navigation'
import { DD_EVAL_WINTER_CONFIG } from './_lib/config'
import { buildRedirectWithParams, type RawSearchParams } from './_lib/url-state'

export default async function WinterStartIndexPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>
}) {
  const sp = await searchParams
  redirect(buildRedirectWithParams(DD_EVAL_WINTER_CONFIG.ROUTES.eval, sp))
}
