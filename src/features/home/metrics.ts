import type { TFunction } from 'i18next';
import type { MetricValue } from '@/shared/api/contracts/project';
import type { Formatters } from '@/shared/i18n/format';

export function formatMetric(metric: MetricValue, format: Formatters, t: TFunction): string {
  switch (metric.unit) {
    case 'money':
      return format.money(metric.money);
    case 'count':
      return format.number(metric.value);
    case 'percent':
      return format.percent(metric.value);
    case 'days':
      return t('home.units.days', { count: metric.value });
    case 'months':
      return t('home.units.months', { count: metric.value });
  }
}

export function greetingKey(hour: number): 'night' | 'morning' | 'day' | 'evening' {
  if (hour < 5) return 'night';
  if (hour < 12) return 'morning';
  if (hour < 18) return 'day';
  return 'evening';
}
