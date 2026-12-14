import { redirect } from 'next/navigation'
import { DD_EVAL_WINTER_CONFIG } from './2026-winter-start/_lib/config'

export default function DdEvalIndexPage() {
  redirect(DD_EVAL_WINTER_CONFIG.ROUTES.eval)
}
