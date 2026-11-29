import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const tg: LocaleOverrides = {
  valueType: {
    fact: 'Факт',
    calculation: 'Ҳисоб',
    estimate: 'Арзёбӣ',
    forecast: 'Пешгӯӣ, кафолат нест',
  },
  source: { whereFrom: 'Ин рақам аз куҷост?' },
  action: { proposeOwn: 'Варианти худро пешниҳод кунед' },
  assistant: { saveChoice: 'Ҳамчун варианти интихобшуда захира шавад?' },
};
