/*
 * ПРЕДЛАГАЕМЫЕ контракты (DTO) фронтенда. Backend-ТЗ не приложено, поэтому
 * это не существующий API, а описание того, что интерфейсу нужно от сервера.
 * Их нужно сверить с Backend-ТЗ (нумерация модулей совпадает).
 */

export type CurrencyCode = string;

export interface Money {
  /** Сумма в основных единицах валюты. */
  amount: number;
  currency: CurrencyCode;
}

/** Четыре типа значений (ТЗ М00.6). */
export type ValueType = 'fact' | 'calculation' | 'estimate' | 'forecast';

/** Плашка источника (ТЗ М00.5). */
export interface SourceRef {
  name: string;
  /** Дата проверки, ISO 8601. */
  checkedAt: string;
  url?: string;
  /** Как получено значение — для окна «Откуда эта цифра?» (ТЗ М00.5). */
  methodology?: string;
}

/** Языки интерфейса (ТЗ М44). Список доступных приходит с сервера. */
export type LocaleCode = 'ru' | 'be' | 'kk' | 'uz' | 'ky' | 'tg' | 'hy' | 'az';

export type ModuleId = `M${number}${number}`;

/** Лимит бесплатного тарифа (ТЗ М40.4). `limit: null` — без ограничений. */
export interface UsageLimit {
  used: number;
  limit: number | null;
  /** Когда счётчик обновится, ISO 8601. */
  resetsAt?: string;
}

/** Функции с замками (ТЗ, приложение Б). Список растёт вместе с модулями. */
export type FeatureKey = 'assistant_messages';

export type PaywallOptionKind = 'one_time' | 'in_pro' | 'trial';

export interface PaywallOption {
  kind: PaywallOptionKind;
  /** Цена приходит с сервера и не хранится в интерфейсе. */
  price?: Money;
  /** Период для подписочных вариантов. */
  period?: 'month' | 'year';
  trialDays?: number;
}

export interface PaywallOffer {
  feature: FeatureKey;
  options: PaywallOption[];
}
