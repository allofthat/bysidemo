import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const ky: LocaleOverrides = {
  valueType: {
    fact: 'Факт',
    calculation: 'Эсептөө',
    estimate: 'Баалоо',
    forecast: 'Божомол, кепилдик эмес',
  },
  source: { whereFrom: 'Бул сан кайдан алынды?' },
  action: { proposeOwn: 'Өз вариантын сунуштоо' },
  assistant: { saveChoice: 'Тандалган вариант катары сакталсынбы?' },
};
