import type { Account, Profile } from '@/shared/api/contracts/session';
import { canEnterProfile, getRestriction } from './guards';

const adult: Account = { id: 'a', name: 'n', locale: 'ru', isMinor: false, parentalConsentApproved: false };
const teen: Account = { ...adult, isMinor: true };
const teenOk: Account = { ...teen, parentalConsentApproved: true };
const profile = (role: Profile['role'], status: Profile['status'] = 'active'): Profile => ({
  id: role, role, status, verified: false, unreadNotifications: 0,
});

describe('ограничения 14–17 лет (М01.7)', () => {
  it('взрослому всё доступно', () => {
    expect(getRestriction(adult, 'payments')).toBeNull();
  });
  it('без согласия родителя ограничено всё', () => {
    for (const a of ['payments', 'marketplace_exchange', 'credits_financing', 'autonomous_ai_employees', 'investor_messaging'] as const) {
      expect(getRestriction(teen, a)).toBe('parent_consent_required');
    }
  });
  it('с согласием: покупки — по каждому действию, остальное — с 18 лет', () => {
    expect(getRestriction(teenOk, 'payments')).toBe('parent_approval_per_action');
    expect(getRestriction(teenOk, 'credits_financing')).toBe('adult_only');
    expect(getRestriction(teenOk, 'investor_messaging')).toBe('adult_only');
  });
});

describe('вход в профиль', () => {
  it('профиль на проверке и отклонённый недоступны', () => {
    expect(canEnterProfile(adult, profile('investor', 'pending_review'))).toEqual({ allowed: false, block: 'pending_review' });
    expect(canEnterProfile(adult, profile('investor', 'rejected'))).toEqual({ allowed: false, block: 'rejected' });
  });
  it('подросток не входит в роли инвестора, франчайзера, рекламодателя, эксперта', () => {
    for (const role of ['investor', 'franchisor', 'advertiser', 'expert'] as const) {
      expect(canEnterProfile(teenOk, profile(role))).toEqual({ allowed: false, block: 'adult_only_role' });
    }
    expect(canEnterProfile(teenOk, profile('entrepreneur')).allowed).toBe(true);
    expect(canEnterProfile(teenOk, profile('jobseeker')).allowed).toBe(true);
  });
  it('без согласия родителя вход закрыт для любого профиля', () => {
    expect(canEnterProfile(teen, profile('entrepreneur'))).toEqual({ allowed: false, block: 'parent_consent_required' });
  });
});
