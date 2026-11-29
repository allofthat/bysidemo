import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const kk: LocaleOverrides = {
  valueType: {
    fact: 'Факт',
    calculation: 'Есептеу',
    estimate: 'Бағалау',
    forecast: 'Болжам, кепілдік емес',
  },
  source: { whereFrom: 'Бұл сан қайдан алынды?' },
  action: { proposeOwn: 'Өз нұсқаңызды ұсыну' },
  assistant: { saveChoice: 'Таңдалған нұсқа ретінде сақтау керек пе?' },
};
