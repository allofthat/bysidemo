// Контракты данных BusiVerse v3.0 (М00–М44). До подключения Backend-ТЗ данные помечаются [MOCK].

export type LocaleCode = 'ru' | 'be' | 'kk' | 'uz' | 'ky' | 'tg' | 'hy' | 'az';

export type ValueType = 'fact' | 'calculation' | 'estimate' | 'forecast';

export type ScreenLoadState = 'normal' | 'loading' | 'empty' | 'error' | 'locked' | 'stale';

export type UserRole =
  | 'entrepreneur'
  | 'investor'
  | 'franchisor'
  | 'advertiser'
  | 'jobseeker'
  | 'partner'
  | 'contractor'
  | 'expert'
  | 'admin';

export type ProfileStatus = 'active' | 'pending_review' | 'rejected';

export type AssistantReplyMode =
  | 'ANSWER_WITH_SOURCE'
  | 'CALCULATION'
  | 'CLARIFY'
  | 'INSUFFICIENT_DATA'
  | 'CONFLICTING_SOURCES'
  | 'OUT_OF_SCOPE'
  | 'HANDOFF';

export interface SourceRef {
  name: string;
  checkedAt: string; // ISO 8601
  url?: string;
  methodology?: string;
}

export interface Money {
  amount: number;
  currency: 'RUB' | 'BYN' | 'KZT' | 'UZS' | 'KGS' | 'TJS' | 'AMD' | 'AZN' | 'USD';
}

export interface MetricValue<T = number | string> {
  value: T;
  formatted: string;
  valueType: ValueType;
  source?: SourceRef;
  formulaHint?: string;
  staleAsOf?: string;
}

export interface PaywallOffer {
  featureCode: string;
  title: string;
  benefit: string;
  price: Money;
  billingPeriod: 'month' | 'year' | 'one_time';
  trialDays?: number;
  isMock?: true;
}

export interface UsageLimit {
  code: string;
  used: number;
  limit: number;
  resetAt?: string;
  isMock?: true;
}

export interface ServerConfigDTO {
  isMock: boolean;
  configVersion: string;
  authProviders: Array<'phone_sms' | 't_id' | 'sber_id' | 'telegram' | 'max'>;
  features: {
    partnerClientBaseM42Enabled: boolean;
    aiEmployeesAutonomousEnabled: boolean;
  };
  tariffs: PaywallOffer[];
  limits: Record<string, UsageLimit>;
  fxRatesToRub: Record<Money['currency'], number>;
}

export interface RoleProfileDTO {
  id: string;
  role: UserRole;
  status: ProfileStatus;
  rejectionReason?: string;
  displayName: string;
}

export interface UserSessionDTO {
  userId: string;
  ageYears: number;
  parentalConsentApproved: boolean;
  locale: LocaleCode;
  activeProfileId: string;
  profiles: RoleProfileDTO[];
}
