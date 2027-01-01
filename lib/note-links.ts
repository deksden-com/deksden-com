const BARE_TG_NOTE_URL_RE =
  /^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\/deksden_notes\/[1-9]\d{0,9}(?:\/?(?:\?single(?:=1)?)?)?$/i

const ISO_DATETIME_RE =
  /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?)?$/

export function isBareTelegramNoteUrl(raw: string): boolean {
  return BARE_TG_NOTE_URL_RE.test(raw.trim())
}

export function isValidNoteRefId(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 1 && value <= 9_999_999_999
}

export function isNonEmptyNoteTitle(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function isValidNoteRefDate(value: unknown): value is string {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  const match = ISO_DATETIME_RE.exec(trimmed)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return false
  const cal = new Date(Date.UTC(year, month - 1, day))
  if (
    cal.getUTCFullYear() !== year ||
    cal.getUTCMonth() !== month - 1 ||
    cal.getUTCDate() !== day
  ) {
    return false
  }
  return !Number.isNaN(Date.parse(trimmed))
}
