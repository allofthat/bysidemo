import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { BUNDLED_OVERRIDES } from './locales';
import { ru } from './ru';
import type { RuResources } from './ru';

export const DEFAULT_LOCALE = 'ru';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: RuResources };
  }
}

export type NavLabelKey = `nav.${keyof RuResources['nav']}`;

void i18n.use(initReactI18next).init({
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  resources: {
    [DEFAULT_LOCALE]: { translation: ru },
    ...Object.fromEntries(Object.entries(BUNDLED_OVERRIDES).map(([code, translation]) => [code, { translation }])),
  },
  interpolation: { escapeValue: false },
  returnNull: false,
});

/**
 * Подключение дополнительного языка (список языков и их ресурсы приходят с сервера, ТЗ М44):
 * новые языки добавляются данными, без изменения экранов.
 */
export async function registerLocale(code: string, resources: unknown): Promise<void> {
  i18n.addResourceBundle(code, 'translation', resources, true, true);
  await i18n.changeLanguage(code);
}

export { i18n };
