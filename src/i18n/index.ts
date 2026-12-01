import { createI18n } from 'vue-i18n'
import type { Language } from '../api/types'
import type en from './en.json'
import { plPlural, roPlural, ruPlural } from './plural'

const dictionaries = import.meta.glob<typeof en>('./*.json', { eager: true, import: 'default' })
export const messages = Object.fromEntries(Object.entries(dictionaries).map(([path, dictionary]) => [path.slice(2, -5), dictionary]))

/** Языки интерфейса: единый список для боковой панели и «Настроек». */
export const LANGUAGES = ['ru', 'en', ...Object.keys(messages).filter(language => language !== 'ru' && language !== 'en')]

export const i18n = createI18n({
  legacy: false,
  locale: 'ru',
  fallbackLocale: { ru: ['en'], default: ['en'] },
  messages,
  pluralRules: { ru: ruPlural, uk: ruPlural, pl: plPlural, ro: roPlural },
})

export function setLocale(language: Language) {
  if (!LANGUAGES.includes(language)) language = 'ru'
  i18n.global.locale.value = language
  document.documentElement.lang = language
}
