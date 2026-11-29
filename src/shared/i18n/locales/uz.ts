import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const uz: LocaleOverrides = {
  valueType: {
    fact: 'Fakt',
    calculation: 'Hisob-kitob',
    estimate: 'Baholash',
    forecast: 'Prognoz, kafolat emas',
  },
  source: { whereFrom: 'Bu raqam qayerdan olingan?' },
  action: { proposeOwn: 'Oʻz variantingizni taklif qilish' },
  assistant: { saveChoice: 'Tanlangan variant sifatida saqlansinmi?' },
};
