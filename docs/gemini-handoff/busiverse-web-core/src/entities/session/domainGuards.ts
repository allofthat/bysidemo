import type {
  ProfileStatus,
  RoleProfileDTO,
  UserRole,
  UserSessionDTO,
} from '../../shared/api/contracts/index';

export function isProfileEnterable(status: ProfileStatus): boolean {
  return status === 'active';
}

export function isMinor(session: UserSessionDTO): boolean {
  return session.ageYears >= 14 && session.ageYears < 18;
}

const MINOR_FORBIDDEN_ROLES: ReadonlySet<UserRole> = new Set([
  'investor',
  'franchisor',
  'advertiser',
  'expert',
  'admin',
]);

export type RestrictedAction =
  | 'payments'
  | 'marketplace_exchange'
  | 'credits_financing'
  | 'autonomous_ai_employees'
  | 'investor_messaging';

export function getMinorRestrictionReason(
  session: UserSessionDTO,
  action: RestrictedAction,
): string | null {
  if (!isMinor(session)) return null;

  if (!session.parentalConsentApproved) {
    return 'Действие недоступно для пользователей 14–17 лет до подтверждения согласия родителя (М01.7).';
  }

  const alwaysRestrictedForMinors: ReadonlySet<RestrictedAction> = new Set([
    'payments',
    'marketplace_exchange',
    'credits_financing',
    'autonomous_ai_employees',
    'investor_messaging',
  ]);

  if (alwaysRestrictedForMinors.has(action)) {
    return 'Раздел или операция ограничены правилами безопасности для пользователей 14–17 лет (М01.7).';
  }

  return null;
}

export function canActivateProfile(
  session: UserSessionDTO,
  profile: RoleProfileDTO,
): { allowed: boolean; reason?: string } {
  if (!isProfileEnterable(profile.status)) {
    if (profile.status === 'pending_review') {
      return { allowed: false, reason: 'Профиль находится на проверке модератором (М01.3).' };
    }
    return {
      allowed: false,
      reason: profile.rejectionReason || 'Профиль отклонён. Исправьте данные и отправьте повторно.',
    };
  }

  if (isMinor(session) && MINOR_FORBIDDEN_ROLES.has(profile.role)) {
    return {
      allowed: false,
      reason: 'Эта роль недоступна в режиме 14–17 лет (М01.7).',
    };
  }

  return { allowed: true };
}
