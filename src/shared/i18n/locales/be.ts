import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const be: LocaleOverrides = {
  valueType: {
    fact: 'Факт',
    calculation: 'Разлік',
    estimate: 'Ацэнка',
    forecast: 'Прагноз, не гарантыя',
  },
  source: { whereFrom: 'Адкуль гэта лічба?' },
  action: { proposeOwn: 'Прапанаваць свой варыянт' },
  assistant: { saveChoice: 'Захаваць як абраны варыянт?' },
};
