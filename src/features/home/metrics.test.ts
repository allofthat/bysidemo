import { i18n } from '@/shared/i18n';
import { createFormatters } from '@/shared/i18n/format';
import { formatMetric, greetingKey } from './metrics';

const format = createFormatters('ru');
const t = i18n.getFixedT('ru');

describe('formatMetric', () => {
  it('форматирует единицы', () => {
    expect(formatMetric({ unit: 'days', value: 2 }, format, t)).toBe('2 дня');
    expect(formatMetric({ unit: 'months', value: 5 }, format, t)).toBe('5 месяцев');
    expect(formatMetric({ unit: 'count', value: 1200 }, format, t).replace(/\s/g, ' ')).toBe('1 200');
  });
});

describe('greetingKey', () => {
  it('выбирает приветствие по времени суток', () => {
    expect([2, 8, 14, 21].map(greetingKey)).toEqual(['night', 'morning', 'day', 'evening']);
  });
});
