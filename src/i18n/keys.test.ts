import { describe, expect, it } from 'vitest'
import { baseCompile } from '@intlify/message-compiler'
import en from './en.json'
import ru from './ru.json'
import { plPlural, roPlural, ruPlural } from './plural'
import { i18n, LANGUAGES, setLocale } from './index'

const dictionaries = import.meta.glob<typeof en>('./*.json', { eager: true, import: 'default' })

function leaves(value: unknown, prefix = ''): [string, unknown][] {
  if (typeof value !== 'object' || value === null) return [[prefix, value]]
  return Object.entries(value).flatMap(([key, child]) => leaves(child, prefix ? `${prefix}.${key}` : key))
}

/** Имена подстановок `{name}` и номера `{0}` во всех формах строки; литералы вроде `{'@'}` — не подстановки. */
function placeholders(text: string): string[] {
  const names = [...text.matchAll(/\{\s*([A-Za-z_]\w*|\d+)\s*\}/g)].map((match) => match[1])
  return [...new Set(names)].sort()
}

describe('словари', () => {
  it('показывают собственное название языка и переведённое системное меню', () => {
    expect(i18n.global.t('languages.native', {}, { locale: 'en' })).toBe('English')
    expect(i18n.global.t('menu.quit', {}, { locale: 'en' })).toBe('Quit Ombra')
    expect(i18n.global.t('menu.quit', {}, { locale: 'ru' })).toBe('Выйти из Ombra')
  })

  it('каждый поставляемый словарь зарегистрирован и переключает язык документа', () => {
    try {
      for (const path of Object.keys(dictionaries)) {
        const language = path.slice(2, -5)
        expect(LANGUAGES).toContain(language)
        setLocale(language)
        expect(document.documentElement.lang).toBe(language)
        expect(i18n.global.t('common.cancel')).toBe(dictionaries[path]!.common.cancel)
      }
    } finally { setLocale('ru') }
  })

  it('неизвестный язык возвращает интерфейс и документ к русскому', () => {
    try {
      setLocale('xx-Unknown')
      expect(document.documentElement.lang).toBe('ru')
      expect(i18n.global.t('common.cancel')).toBe('Отмена')
    } finally { setLocale('ru') }
  })
  it('содержат одни и те же ключи по-русски и по-английски', () => {
    const keys = (dictionary: unknown) => leaves(dictionary).map(([key]) => key).sort()
    expect(keys(en)).toEqual(keys(ru))
  })

  it('не содержат пустых строк', () => {
    for (const [key, value] of [...leaves(ru), ...leaves(en)]) {
      expect(typeof value === 'string' && value.trim() !== '', key).toBe(true)
    }
  })

  it('выбирают русскую форму множественного числа', () => {
    expect([0, 1, 2, 5, 11, 21, 22, 25, 111].map((n) => ruPlural(n, 4))).toEqual([0, 1, 2, 3, 3, 1, 2, 3, 3])
    expect([1, 2, 5, 21].map((n) => ruPlural(n, 3))).toEqual([0, 1, 2, 0])
  })

  it('выбирают польские и румынские формы числа', () => {
    expect([0, 1, 2, 5, 11, 21, 22, 25, 112].map((n) => plPlural(n, 4))).toEqual([0, 1, 2, 3, 3, 3, 2, 3, 3])
    expect([0, 1, 2, 19, 20, 21, 101, 120].map((n) => roPlural(n, 4))).toEqual([0, 1, 2, 2, 3, 3, 2, 3])
  })

  it('подстановки находятся, литералы пропускаются', () => {
    expect(placeholders("Строка {line}: {reason}, снова {line}; {'@'} и { n } | {0}")).toEqual([
      '0',
      'line',
      'n',
      'reason',
    ])
  })

  it('у каждого ключа одинаковые подстановки {…} по-русски и по-английски', () => {
    const english = new Map(leaves(en))
    const differ = leaves(ru)
      .filter(([key, value]) => {
        const other = english.get(key)
        return (
          typeof value === 'string' &&
          typeof other === 'string' &&
          placeholders(value).join() !== placeholders(other).join()
        )
      })
      .map(([key]) => key)
    expect(differ).toEqual([])
  })
})

describe.each(Object.entries(dictionaries))('%s', (_path, dictionary) => {
  it('имеет полный набор непустых сообщений с сохранёнными подстановками', () => {
    const english = new Map(leaves(en))
    expect(leaves(dictionary).map(([key]) => key).sort()).toEqual([...english.keys()].sort())
    for (const [key, value] of leaves(dictionary)) {
      expect(typeof value === 'string' && value.trim() !== '', key).toBe(true)
      expect(placeholders(String(value)), key).toEqual(placeholders(String(english.get(key))))
      expect(value, key).not.toMatch(/__PH\d+__|⟦\d+⟧/)
      if (['./uk.json', './pl.json', './ro.json'].includes(_path) && String(english.get(key)).includes(' | ')) {
        expect(String(value).split(' | '), key).toHaveLength(4)
      }
    }
  })

  it('каждое сообщение компилируется без ошибок', () => {
    const errors: string[] = []
    for (const [key, value] of leaves(dictionary)) {
      baseCompile(String(value), { onError: error => errors.push(`${key}: ${error.message}`) })
    }
    expect(errors).toEqual([])
  })

  it('сохраняет рабочие примеры прокси, имена полей и параметры запуска', () => {
    expect(dictionary.proxies.import.placeholder).toBe(en.proxies.import.placeholder)
    expect(dictionary.profiles.importMenu.noNameColumn).toContain('name')
    expect(dictionary.editor.basic.platformDomainHint).toContain('amazon.com')
    expect(dictionary.editor.launch.extraArgsHint).toContain('--name=value')
    expect(dictionary.bulk.create.extraArgsHint).toContain('--name=value')
    expect(dictionary.proxies.import.formatUrl).toContain('://')
    expect(dictionary.proxies.import.formatUrl).toContain("{'@'}")
    expect(dictionary.proxies.import.formatColon.split(':')).toHaveLength(4)
    expect(dictionary.editor.cookies.formatHint).toContain('cookies.txt')
    expect(dictionary.bulk.export.netscape).toContain('cookies.txt')
    expect(dictionary.extensions.format.manifestDetails).toContain('manifest.json')
    expect(dictionary.editor.humanize.details).toContain('Puppeteer')
    expect(dictionary.editor.humanize.details).toContain('Playwright')
    expect(dictionary.validation.not_a_flag).toContain('--')
  })
})
