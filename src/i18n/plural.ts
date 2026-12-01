/** Русские формы множественного числа для vue-i18n: «нет | 1, 21 | 2–4, 22–24 | остальные». */
export function ruPlural(choice: number, choicesLength: number): number {
  const teen = choice % 100 > 10 && choice % 100 < 20
  const lastDigit = choice % 10
  const form = !teen && lastDigit === 1 ? 0 : !teen && lastDigit >= 2 && lastDigit <= 4 ? 1 : 2
  if (choicesLength === 4) return choice === 0 ? 0 : form + 1
  return choicesLength === 2 ? Math.min(form, 1) : form
}

export function plPlural(choice: number, choicesLength: number): number {
  if (choice === 0 && choicesLength === 4) return 0
  const few = choice % 10 >= 2 && choice % 10 <= 4 && !(choice % 100 >= 12 && choice % 100 <= 14)
  const form = choice === 1 ? 0 : few ? 1 : 2
  return form + (choicesLength === 4 ? 1 : 0)
}

export function roPlural(choice: number, choicesLength: number): number {
  if (choice === 0 && choicesLength === 4) return 0
  const form = choice === 1 ? 0 : choice === 0 || (choice % 100 >= 1 && choice % 100 <= 19) ? 1 : 2
  return form + (choicesLength === 4 ? 1 : 0)
}
