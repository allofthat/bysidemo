import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LocaleCode } from '@/shared/api/contracts/common';
import { i18n } from './index';

interface LocaleState {
  /** Язык выбран пользователем вручную; при выборе страны в анкете не меняется (ТЗ М44). */
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist((set) => ({ locale: 'ru', setLocale: (locale) => set({ locale }) }), { name: 'bv.locale' }),
);

/** Применяет сохранённый язык и держит <html lang> и i18next в синхроне со стором. */
export function startLocaleSync(): () => void {
  const apply = (locale: LocaleCode) => {
    void i18n.changeLanguage(locale);
    document.documentElement.lang = locale;
  };
  apply(useLocaleStore.getState().locale);
  return useLocaleStore.subscribe((state) => apply(state.locale));
}
