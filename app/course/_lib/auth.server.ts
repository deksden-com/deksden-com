import { createHash, timingSafeEqual } from 'node:crypto'

const DEFAULT_COURSE_ACCESS_KEY = '7f3c9a2e-4b81-4d6e-9c12-8a5e0f4b21d9'

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

export function getCourseAccessKey(): string {
  const raw = (process.env.COURSE_ACCESS_KEY ?? '').trim()
  return raw || DEFAULT_COURSE_ACCESS_KEY
}

export function isValidAccessKey(accessKey: string): boolean {
  const candidate = accessKey.trim()
  if (!candidate) {
    return false
  }
  const expectedDigest = sha256(getCourseAccessKey())
  const actualDigest = sha256(candidate)
  return timingSafeEqual(actualDigest, expectedDigest)
}

export function getTelegramSupportUrl(): string | null {
  const raw = (
    process.env.COURSE_TELEGRAM_URL ||
    process.env.NEXT_PUBLIC_COURSE_TELEGRAM_URL ||
    ''
  ).trim()

  if (!raw || !raw.startsWith('https://') || raw.includes('REPLACE_WITH')) {
    return null
  }

  return raw
}
