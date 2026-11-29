import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const hy: LocaleOverrides = {
  valueType: {
    fact: 'Փաստ',
    calculation: 'Հաշվարկ',
    estimate: 'Գնահատական',
    forecast: 'Կանխատեսում',
  },
  source: { whereFrom: 'Որտեղի՞ց է այս թիվը' },
  action: { proposeOwn: 'Առաջարկել սեփական տարբերակը' },
  assistant: { saveChoice: 'Պահպանե՞լ որպես ընտրված տարբերակ' },
};
