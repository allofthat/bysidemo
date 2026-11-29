import { i18n } from './index';
import { createFormatters } from './format';
import { BUNDLED_OVERRIDES, LOCALE_META, intlLocale } from './locales';

describe('языки СНГ (М44)', () => {
  it('для каждого языка есть метаданные и региональная локаль Intl', () => {
    expect(Object.keys(LOCALE_META)).toHaveLength(8);
    for (const code of Object.keys(LOCALE_META)) expect(() => new Intl.NumberFormat(intlLocale(code))).not.toThrow();
  });
  it('все дополнительные языки переводят типы значений и «Откуда эта цифра?»', () => {
    for (const [code, bundle] of Object.entries(BUNDLED_OVERRIDES)) {
      expect(bundle.valueType?.calculation, code).toBeTruthy();
      expect(bundle.source?.whereFrom, code).toBeTruthy();
    }
  });
  it('непереведённый ключ откатывается на русский', async () => {
    await i18n.changeLanguage('tg');
    expect(i18n.t('home.blocks.stats')).toBe('Ключевые цифры');
    expect(i18n.t('source.whereFrom')).not.toBe('Откуда эта цифра?');
    await i18n.changeLanguage('ru');
  });
  it('неизвестный язык форматируется как русский, а не падает', () => {
    expect(() => createFormatters('xx').money({ amount: 1000, currency: 'RUB' })).not.toThrow();
  });
});
