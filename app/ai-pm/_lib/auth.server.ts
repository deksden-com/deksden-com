import { createHash, timingSafeEqual } from 'node:crypto'

const DEFAULT_AI_PM_ACCESS_KEY = 'a9e4c1b7-3d82-4f16-8e50-2b7c9d4a6f31'

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

export function getAiPmAccessKey(): string {
  const raw = (process.env.AI_PM_ACCESS_KEY ?? '').trim()
  return raw || DEFAULT_AI_PM_ACCESS_KEY
}

export function isValidAiPmKey(accessKey: string): boolean {
  const candidate = accessKey.trim()
  if (!candidate) {
    return false
  }
  return timingSafeEqual(sha256(candidate), sha256(getAiPmAccessKey()))
}
