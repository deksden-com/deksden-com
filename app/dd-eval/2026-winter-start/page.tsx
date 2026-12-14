import { redirect } from 'next/navigation'
import { DD_EVAL_WINTER_CONFIG } from './_lib/config'

export default function WinterStartIndexPage() {
  redirect(DD_EVAL_WINTER_CONFIG.ROUTES.eval)
}
