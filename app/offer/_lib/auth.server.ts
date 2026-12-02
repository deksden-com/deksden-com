import { createHash, timingSafeEqual } from 'node:crypto'

const DEFAULT_OFFER_ACCESS_KEY = '4c8a2d19-7e53-4b6f-9a04-1d6e8f3c5b2a'

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

export function getOfferAccessKey(): string {
  const raw = (process.env.OFFER_ACCESS_KEY ?? '').trim()
  return raw || DEFAULT_OFFER_ACCESS_KEY
}

export function isValidOfferKey(accessKey: string): boolean {
  const candidate = accessKey.trim()
  if (!candidate) {
    return false
  }
  return timingSafeEqual(sha256(candidate), sha256(getOfferAccessKey()))
}
