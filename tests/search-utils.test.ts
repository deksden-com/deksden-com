import assert from 'node:assert/strict'
import test from 'node:test'
import { cleanCitationPunctuation } from '../app/[lang]/notes/search-utils.ts'
import { getSocialIconPath, sanitizeSocialHref } from '../lib/social-links.ts'

test('cleanCitationPunctuation removes trailing periods after citation chips while preserving prose, ellipses and code', () => {
  assert.equal(
    cleanCitationPunctuation('- **Grok 5** — разбор бета-доступа [1](https://deksden.com/ru/notes/1).'),
    '- **Grok 5** — разбор бета-доступа [1](https://deksden.com/ru/notes/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- **Новогоднее поздравление** [3](https://deksden.com/ru/notes/3).'),
    '- **Новогоднее поздравление** [3](https://deksden.com/ru/notes/3)'
  )
  assert.equal(
    cleanCitationPunctuation('1. Первый пост [1](https://deksden.com/ru/notes/1).'),
    '1. Первый пост [1](https://deksden.com/ru/notes/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Факт один [1](https://a.test/1). Факт два [2](https://a.test/2).'),
    '- Факт один. [1](https://a.test/1) Факт два. [2](https://a.test/2)'
  )
  assert.equal(
    cleanCitationPunctuation('Факт один [1](https://a.test/1). Факт два [2](https://a.test/2) [3](https://a.test/3).'),
    'Факт один. [1](https://a.test/1) Факт два. [2](https://a.test/2) [3](https://a.test/3)'
  )
  assert.equal(
    cleanCitationPunctuation('Вышел ли Grok 5? [1](https://a.test/1).'),
    'Вышел ли Grok 5? [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('Вышел Grok 5. [1](https://a.test/1).'),
    'Вышел Grok 5. [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('См. подробнее [1](https://a.test/1)...'),
    'См. подробнее [1](https://a.test/1)...'
  )
  assert.equal(
    cleanCitationPunctuation('Факт [1]. Следующее [2], [3].'),
    'Факт. [1] Следующее. [2], [3]'
  )
  assert.equal(
    cleanCitationPunctuation('Смотри [DEKSDEN notes](https://deksden.com/ru/notes).'),
    'Смотри [DEKSDEN notes](https://deksden.com/ru/notes).'
  )
  assert.equal(
    cleanCitationPunctuation('# Заголовок [1](https://a.test/1).'),
    '# Заголовок [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('Inline `[1](https://x.test/1).` stays.'),
    'Inline `[1](https://x.test/1).` stays.'
  )
  assert.equal(
    cleanCitationPunctuation('```md\nФакт [1](https://x.test/1).\n```\nСнаружи [1](https://x.test/1).'),
    '```md\nФакт [1](https://x.test/1).\n```\nСнаружи. [1](https://x.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Инструменты: Cursor, Windsurf и т.д. для команд [1](https://a.test/1).'),
    '- Инструменты: Cursor, Windsurf и т.д. для команд [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Пост за 2025 г. о релизе [1](https://a.test/1).'),
    '- Пост за 2025 г. о релизе [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Подробнее см. разбор [1](https://a.test/1).'),
    '- Подробнее см. разбор [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Пост №1. Обзор [1](https://a.test/1).'),
    '- Пост №1. Обзор [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('- Вызов `a. b` [1](https://a.test/1).'),
    '- Вызов `a. b` [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('> - Пункт в цитате [1](https://a.test/1).'),
    '> - Пункт в цитате [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('    Факт [1](https://a.test/1).'),
    '    Факт [1](https://a.test/1).'
  )
  assert.equal(
    cleanCitationPunctuation('Факт, [1](https://a.test/1).'),
    'Факт, [1](https://a.test/1)'
  )
  assert.equal(
    cleanCitationPunctuation('Literal \\` [1](https://a.test/1). `code`'),
    'Literal \\`. [1](https://a.test/1) `code`'
  )
  const t0 = performance.now()
  const stress = `${'[1](https://a.b/1) '.repeat(3000)}.x`
  assert.equal(cleanCitationPunctuation(stress), stress)
  assert.ok(performance.now() - t0 < 100)
})

test('sanitizeSocialHref and getSocialIconPath enforce URL validation and subdomain matching', () => {
  assert.equal(sanitizeSocialHref('javascript:alert(1)'), null)
  assert.equal(sanitizeSocialHref('https://user:pass@vk.ru/x'), null)
  assert.equal(getSocialIconPath('VC', 'javascript:alert(1)'), null)
  assert.equal(getSocialIconPath('Telegram', 'https://not-telegram.example/foo'), null)
  assert.equal(getSocialIconPath('Пост ВКонтакте', 'https://m.vk.com/wall-123'), '/icons/social/vk.svg')
  assert.equal(getSocialIconPath('Твит', 'https://mobile.x.com/deksden_notes/status/1'), '/icons/social/x.svg')
  assert.equal(getSocialIconPath('Твит', 'https://mobile.twitter.com/deksden_notes/status/1'), '/icons/social/x.svg')
  assert.equal(getSocialIconPath('Дзен'), '/icons/social/dzen.svg')
})
