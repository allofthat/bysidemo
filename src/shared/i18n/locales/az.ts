import type { LocaleOverrides } from './types';

/** Переводы получены из пакета Gemini: требуется вычитка носителями языка. Недостающие ключи берутся из ru. */
export const az: LocaleOverrides = {
  valueType: {
    fact: 'Fakt',
    calculation: 'Hesablama',
    estimate: 'Qiymətləndirmə',
    forecast: 'Proqnoz, zəmanət deyil',
  },
  source: { whereFrom: 'Bu rəqəm haradandır?' },
  action: { proposeOwn: 'Öz variantınızı təklif edin' },
  assistant: { saveChoice: 'Seçilmiş variant kimi saxlanılsın?' },
};
