import { createHash, timingSafeEqual } from 'node:crypto'

const DEFAULT_AI_PM_KP_ACCESS_KEY = 'f3c91a4e-6b20-4d85-9e12-8a4c7b5d2e90'

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

export function getAiPmKpAccessKey(): string {
  const raw = (process.env.AI_PM_KP_ACCESS_KEY ?? '').trim()
  return raw || DEFAULT_AI_PM_KP_ACCESS_KEY
}

export function isValidAiPmKpKey(accessKey: string): boolean {
  const candidate = accessKey.trim()
  if (!candidate) {
    return false
  }
  return timingSafeEqual(sha256(candidate), sha256(getAiPmKpAccessKey()))
}
