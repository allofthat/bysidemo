/** Страны СНГ для телефона (ТЗ М01.1) — набор совпадает с языками интерфейса из М44. */
export const PHONE_COUNTRIES = [
  { code: 'RU', dial: '7' },
  { code: 'BY', dial: '375' },
  { code: 'KZ', dial: '7' },
  { code: 'UZ', dial: '998' },
  { code: 'KG', dial: '996' },
  { code: 'TJ', dial: '992' },
  { code: 'AM', dial: '374' },
  { code: 'AZ', dial: '994' },
] as const;

export type PhoneCountryCode = (typeof PHONE_COUNTRIES)[number]['code'];
