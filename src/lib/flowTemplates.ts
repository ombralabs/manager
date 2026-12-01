import type { Language } from '../api/types'
import { LANGUAGES, messages } from '../i18n'

const files = import.meta.glob<string>('../../tools/flows/examples/google-search*.json', { eager: true, query: '?raw', import: 'default' })

export const templateCategories = ['search'] as const
export type TemplateCategory = typeof templateCategories[number]
export interface FlowTemplate {
  id: string
  category: TemplateCategory
  sources: Record<Language, string>
  summary: Record<Language, string>
  instructions: Record<Language, readonly string[]>
}

export const flowTemplates: readonly FlowTemplate[] = [{
  id: 'google-search', category: 'search',
  sources: Object.fromEntries(LANGUAGES.map(language => [language,
    files[`../../tools/flows/examples/google-search${language === 'ru' ? '' : `.${language}`}.json`]!,
  ])),
  summary: Object.fromEntries(LANGUAGES.map(language => [language, messages[language]!.templates.googleSearch.summary])),
  instructions: Object.fromEntries(LANGUAGES.map(language => [language, messages[language]!.templates.googleSearch.instructions])),
}]
