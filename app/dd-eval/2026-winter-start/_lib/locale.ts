export type EvalLocale = 'en' | 'ru'

export const EVAL_LANG_COOKIE = 'dd_eval_lang'
export const EVAL_LANG_STORAGE_KEY = 'dd_eval_report_lang'
export const EVAL_QUERY_LANG_HEADER = 'x-dd-eval-query-lang'

export const POST_SOVIET_COUNTRIES = new Set<string>([
  'RU',
  'BY',
  'UA',
  'KZ',
  'UZ',
  'KG',
  'TJ',
  'TM',
  'AM',
  'AZ',
  'GE',
  'MD',
  'EE',
  'LV',
  'LT',
])

// Note: Intentionally excludes 'ro' so ro-RO resolves to 'en', while ro-MD resolves to 'ru' via country subtag 'MD'.
export const POST_SOVIET_LANGS = new Set<string>([
  'ru',
  'be',
  'uk',
  'kk',
  'uz',
  'ky',
  'tg',
  'tk',
  'hy',
  'az',
  'ka',
  'et',
  'lv',
  'lt',
  'tt',
  'ba',
  'cv',
  'ce',
  'os',
  'sah',
  'ab',
  'mo',
])

export const POST_SOVIET_TIMEZONES = new Set<string>([
  // Russia
  'Europe/Moscow',
  'Europe/Kaliningrad',
  'Europe/Kirov',
  'Europe/Volgograd',
  'Europe/Astrakhan',
  'Europe/Saratov',
  'Europe/Ulyanovsk',
  'Europe/Samara',
  'Europe/Simferopol',
  'Asia/Yekaterinburg',
  'Asia/Omsk',
  'Asia/Novosibirsk',
  'Asia/Barnaul',
  'Asia/Tomsk',
  'Asia/Novokuznetsk',
  'Asia/Krasnoyarsk',
  'Asia/Irkutsk',
  'Asia/Chita',
  'Asia/Yakutsk',
  'Asia/Khandyga',
  'Asia/Vladivostok',
  'Asia/Ust-Nera',
  'Asia/Magadan',
  'Asia/Sakhalin',
  'Asia/Srednekolymsk',
  'Asia/Kamchatka',
  'Asia/Anadyr',
  // Belarus
  'Europe/Minsk',
  // Ukraine
  'Europe/Kyiv',
  'Europe/Kiev',
  'Europe/Uzhgorod',
  'Europe/Zaporozhye',
  // Kazakhstan
  'Asia/Almaty',
  'Asia/Qyzylorda',
  'Asia/Qostanay',
  'Asia/Aqtobe',
  'Asia/Aqtau',
  'Asia/Atyrau',
  'Asia/Oral',
  // Uzbekistan
  'Asia/Tashkent',
  'Asia/Samarkand',
  // Kyrgyzstan
  'Asia/Bishkek',
  // Tajikistan
  'Asia/Dushanbe',
  // Turkmenistan
  'Asia/Ashgabat',
  'Asia/Ashkhabad',
  // Armenia
  'Asia/Yerevan',
  // Azerbaijan
  'Asia/Baku',
  // Georgia
  'Asia/Tbilisi',
  // Moldova
  'Europe/Chisinau',
  'Europe/Tiraspol',
  // Baltics
  'Europe/Tallinn',
  'Europe/Riga',
  'Europe/Vilnius',
])

export function normalizeEvalLocale(value: string | null | undefined): EvalLocale | null {
  if (!value) return null
  const v = value.trim().toLowerCase()
  if (v === 'en' || v === 'ru') return v
  return null
}

export function isPostSovietLocaleTag(tag: string): boolean {
  const cleaned = tag.trim()
  if (!cleaned || cleaned === '*') return false
  const parts = cleaned.split(/[-_]/)
  const primary = parts[0]?.toLowerCase()
  if (primary && POST_SOVIET_LANGS.has(primary)) return true
  for (let i = 1; i < parts.length; i++) {
    const sub = parts[i]
    if (sub.length === 1) break
    if (/^[a-z]{2}$/i.test(sub) && POST_SOVIET_COUNTRIES.has(sub.toUpperCase())) {
      return true
    }
  }
  return false
}

export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return []
  const entries = header
    .split(',')
    .map((part, idx) => {
      const pieces = part.trim().split(';').map((s) => s.trim())
      const tag = pieces[0]
      if (!tag || tag === '*') return null
      let q = 1
      for (let i = 1; i < pieces.length; i++) {
        if (/^q\s*=/i.test(pieces[i])) {
          const m = pieces[i].match(/^q\s*=\s*([0-9]*\.?[0-9]+)$/i)
          if (!m) return null
          q = Number.parseFloat(m[1])
        }
      }
      if (!Number.isFinite(q) || q <= 0) return null
      return { tag, q, idx }
    })
    .filter((x): x is { tag: string; q: number; idx: number } => x !== null)

  entries.sort((a, b) => (b.q !== a.q ? b.q - a.q : a.idx - b.idx))
  return entries.map((e) => e.tag)
}

export interface ServerEvalLocaleResult {
  locale: EvalLocale
  hasExplicitChoice: boolean
  matchedServerSignal: boolean
  fromQuery: boolean
}

export function detectServerEvalLocale(input: {
  queryLang?: string | null
  cookieLang?: string | null
  acceptLanguage?: string | null
  countryCode?: string | null
}): ServerEvalLocaleResult {
  const qLang = normalizeEvalLocale(input.queryLang)
  if (qLang) {
    return {
      locale: qLang,
      hasExplicitChoice: false,
      matchedServerSignal: true,
      fromQuery: true,
    }
  }

  const cLang = normalizeEvalLocale(input.cookieLang)
  if (cLang) {
    return {
      locale: cLang,
      hasExplicitChoice: true,
      matchedServerSignal: true,
      fromQuery: false,
    }
  }

  const country = input.countryCode?.trim().toUpperCase()
  if (country && POST_SOVIET_COUNTRIES.has(country)) {
    return {
      locale: 'ru',
      hasExplicitChoice: false,
      matchedServerSignal: true,
      fromQuery: false,
    }
  }

  const tags = parseAcceptLanguage(input.acceptLanguage)
  if (tags.some(isPostSovietLocaleTag)) {
    return {
      locale: 'ru',
      hasExplicitChoice: false,
      matchedServerSignal: true,
      fromQuery: false,
    }
  }

  return {
    locale: 'en',
    hasExplicitChoice: false,
    matchedServerSignal: false,
    fromQuery: false,
  }
}

export function detectClientEvalLocale(): EvalLocale {
  if (typeof navigator === 'undefined') return 'en'
  const tags: string[] = []
  if (Array.isArray(navigator.languages)) {
    tags.push(...navigator.languages)
  }
  if (navigator.language) {
    tags.push(navigator.language)
  }
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions()
    if (resolved.locale) tags.push(resolved.locale)
    if (tags.some(isPostSovietLocaleTag)) return 'ru'
    if (resolved.timeZone && POST_SOVIET_TIMEZONES.has(resolved.timeZone)) return 'ru'
  } catch {
    if (tags.some(isPostSovietLocaleTag)) return 'ru'
  }
  return 'en'
}
