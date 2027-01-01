import assert from 'node:assert/strict'
import test from 'node:test'
import { isBareTelegramNoteUrl, isNonEmptyNoteTitle, isValidNoteRefDate, isValidNoteRefId } from '../lib/note-links.ts'

test('isBareTelegramNoteUrl accepts bare deksden_notes links and rejects comments/external/custom text', () => {
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/1707'), true)
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/1707?single'), true)
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/1707?single=1'), true)
  assert.equal(isBareTelegramNoteUrl('http://www.telegram.me/deksden_notes/42/'), true)
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/1707?comment=5'), false)
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/1707#foo'), false)
  assert.equal(isBareTelegramNoteUrl('https://t.me/other_channel/1707'), false)
  assert.equal(isBareTelegramNoteUrl('разбирал раньше'), false)
  assert.equal(isBareTelegramNoteUrl('https://t.me/deksden_notes/0'), false)
})

test('isValidNoteRefId, isNonEmptyNoteTitle, and isValidNoteRefDate guard note enrichment props', () => {
  assert.equal(isValidNoteRefId(1707), true)
  assert.equal(isValidNoteRefId(0), false)
  assert.equal(isValidNoteRefId(-1), false)
  assert.equal(isValidNoteRefId(1.5), false)
  assert.equal(isValidNoteRefId('1707'), false)
  assert.equal(isNonEmptyNoteTitle('Заголовок'), true)
  assert.equal(isNonEmptyNoteTitle('   '), false)
  assert.equal(isNonEmptyNoteTitle({}), false)
  assert.equal(isValidNoteRefDate('2026-12-31T10:00:00.000Z'), true)
  assert.equal(isValidNoteRefDate('2026-02-31'), false)
  assert.equal(isValidNoteRefDate('1'), false)
  assert.equal(isValidNoteRefDate('note 42'), false)
  assert.equal(isValidNoteRefDate('not-a-date'), false)
  assert.equal(isValidNoteRefDate(null), false)
})
