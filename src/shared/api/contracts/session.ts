import type { PaywallOffer, UsageLimit } from './common';

/** Профили внутри аккаунта (ТЗ М01.3). */
export type ProfileRole =
  | 'entrepreneur'
  | 'investor'
  | 'franchisor'
  | 'advertiser'
  | 'jobseeker'
  | 'partner'
  | 'contractor'
  | 'expert';

export type ProfileStatus = 'active' | 'pending_review' | 'rejected';

export interface Profile {
  id: string;
  role: ProfileRole;
  status: ProfileStatus;
  verified: boolean;
  unreadNotifications: number;
  /** Причина отказа при статусе rejected (ТЗ М01.3). */
  rejectionReason?: string;
}

export interface Account {
  id: string;
  name: string;
  /** Язык интерфейса (ТЗ М44). */
  locale: string;
  /** 14–17 лет: действует режим несовершеннолетних (ТЗ М01.7). */
  isMinor: boolean;
  /** Родитель подтвердил согласие (ТЗ М01.7). Актуально, только если isMinor. */
  parentalConsentApproved: boolean;
}

export interface SessionDto {
  account: Account;
  profiles: Profile[];
}

export interface EntitlementsDto {
  /** Идентификатор тарифа профиля; названия берутся из языковых ресурсов. */
  plan: string;
  limits: {
    assistantMessages: UsageLimit;
  };
  /** Что показать в окне «Платная функция» при исчерпании лимита ИИ. */
  assistantOffer: PaywallOffer;
}

export interface RequestCodeResult {
  /** Через сколько секунд можно запросить код повторно (в ТЗ — 60). */
  resendAfterSeconds: number;
  codeLength: number;
}

export interface VerifyCodeInput {
  phone: string;
  code: string;
  rememberDevice: boolean;
}
