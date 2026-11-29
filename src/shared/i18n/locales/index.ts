import type { LocaleCode } from '@/shared/api/contracts/common';
import { az } from './az';
import { be } from './be';
import { hy } from './hy';
import { kk } from './kk';
import { ky } from './ky';
import { tg } from './tg';
import { uz } from './uz';
import type { LocaleOverrides } from './types';

export const LOCALE_META: Record<LocaleCode, { label: string; intl: string }> = {
  ru: { label: 'Русский', intl: 'ru-RU' },
  be: { label: 'Беларуская', intl: 'be-BY' },
  kk: { label: 'Қазақша', intl: 'kk-KZ' },
  uz: { label: 'Oʻzbekcha', intl: 'uz-UZ' },
  ky: { label: 'Кыргызча', intl: 'ky-KG' },
  tg: { label: 'Тоҷикӣ', intl: 'tg-TJ' },
  hy: { label: 'Հայերեն', intl: 'hy-AM' },
  az: { label: 'Azərbaycan', intl: 'az-AZ' },
};

export const BUNDLED_OVERRIDES: Record<Exclude<LocaleCode, 'ru'>, LocaleOverrides> = { be, kk, uz, ky, tg, hy, az };

/** Региональная локаль Intl для чисел, дат и валют (ТЗ М44: форматирование по локали языка). */
export const intlLocale = (code: string): string => LOCALE_META[code as LocaleCode]?.intl ?? LOCALE_META.ru.intl;
