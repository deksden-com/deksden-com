import { cookies, headers } from 'next/headers'
import {
  EVAL_LANG_COOKIE,
  EVAL_QUERY_LANG_HEADER,
  detectServerEvalLocale,
  type ServerEvalLocaleResult,
} from './locale'

export async function getServerEvalLocale(): Promise<ServerEvalLocaleResult> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()])
  return detectServerEvalLocale({
    queryLang: headerStore.get(EVAL_QUERY_LANG_HEADER),
    cookieLang: cookieStore.get(EVAL_LANG_COOKIE)?.value ?? null,
    acceptLanguage: headerStore.get('accept-language'),
    countryCode: headerStore.get('x-vercel-ip-country'),
  })
}
