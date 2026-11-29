import { i18n } from './index';
import { createFormatters } from './format';

describe('i18n', () => {
  it('склоняет числительные по правилам русского языка', () => {
    const t = i18n.getFixedT('ru');
    expect(t('home.units.days', { count: 1 })).toBe('1 день');
    expect(t('home.units.days', { count: 3 })).toBe('3 дня');
    expect(t('home.units.days', { count: 11 })).toBe('11 дней');
    expect(t('home.units.months', { count: 22 })).toBe('22 месяца');
  });
  it('форматирует деньги и проценты по локали', () => {
    const f = createFormatters('ru');
    expect(f.money({ amount: 1500000, currency: 'RUB' }).replace(/\s/g, ' ')).toBe('1 500 000 ₽');
    expect(f.percent(45).replace(/\s/g, ' ')).toBe('45 %');
  });
});
