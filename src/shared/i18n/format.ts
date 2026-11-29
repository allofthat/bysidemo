import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Money } from '@/shared/api/contracts/common';
import { intlLocale } from './locales';

export interface Formatters {
  money: (value: Money) => string;
  number: (value: number) => string;
  percent: (value: number) => string;
  date: (iso: string) => string;
  hour: () => number;
}

/** Числа, валюты и даты по локали интерфейса (ТЗ М00.7, М44). */
export function createFormatters(language: string): Formatters {
  const locale = intlLocale(language);
  return {
    money: ({ amount, currency }) =>
      new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount),
    number: (value) => new Intl.NumberFormat(locale).format(value),
    percent: (value) =>
      new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(value / 100),
    date: (iso) => new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(iso)),
    hour: () => new Date().getHours(),
  };
}

export function useFormat(): Formatters {
  const { i18n } = useTranslation();
  return useMemo(() => createFormatters(i18n.language), [i18n.language]);
}
