import type { Account, Profile, ProfileRole } from '@/shared/api/contracts/session';

/** Действия, которые ТЗ М01.7 ограничивает подросткам 14–17 лет. */
export type RestrictedAction =
  | 'payments'
  | 'marketplace_exchange'
  | 'credits_financing'
  | 'autonomous_ai_employees'
  | 'investor_messaging';

/**
 * Почему действие недоступно (текст — в языковых ресурсах `guards.reason.*`):
 *  - parent_consent_required — родитель ещё не подтвердил согласие;
 *  - parent_approval_per_action — «доступно с согласия родителя по каждому действию»;
 *  - adult_only — «доступно с 18 лет».
 */
export type RestrictionReason = 'parent_consent_required' | 'parent_approval_per_action' | 'adult_only';

/**
 * ПРЕДПОЛОЖЕНИЕ, требующее подтверждения владельцем ТЗ: М01.7 перечисляет ограничения одним списком
 * с двумя формулировками. Здесь покупки и автономные режимы ИИ отнесены к «по каждому действию»
 * (в ТЗ покупка — пример запроса родителю), остальное — «с 18 лет».
 */
const PER_ACTION_APPROVAL: ReadonlySet<RestrictedAction> = new Set(['payments', 'autonomous_ai_employees']);

/** Роли, недоступные подросткам (ТЗ М01.7). */
export const ADULT_ONLY_ROLES: ReadonlySet<ProfileRole> = new Set(['investor', 'franchisor', 'advertiser', 'expert']);

export const isMinorMode = (account: Account): boolean => account.isMinor;

export function getRestriction(account: Account, action: RestrictedAction): RestrictionReason | null {
  if (!account.isMinor) return null;
  if (!account.parentalConsentApproved) return 'parent_consent_required';
  return PER_ACTION_APPROVAL.has(action) ? 'parent_approval_per_action' : 'adult_only';
}

export type EnterBlock = 'pending_review' | 'rejected' | 'adult_only_role' | 'parent_consent_required';

export type EnterDecision = { allowed: true } | { allowed: false; block: EnterBlock };

/** Можно ли войти в профиль: статус проверки (М01.3) и ограничения для подростков (М01.7). */
export function canEnterProfile(account: Account, profile: Profile): EnterDecision {
  if (profile.status === 'pending_review') return { allowed: false, block: 'pending_review' };
  if (profile.status === 'rejected') return { allowed: false, block: 'rejected' };
  if (account.isMinor && !account.parentalConsentApproved) return { allowed: false, block: 'parent_consent_required' };
  if (account.isMinor && ADULT_ONLY_ROLES.has(profile.role)) return { allowed: false, block: 'adult_only_role' };
  return { allowed: true };
}
