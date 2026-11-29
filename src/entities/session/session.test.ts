import type { SessionDto } from '@/shared/api/contracts/session';
import { pickActiveProfile } from './session';

const session: SessionDto = {
  account: { id: 'a', name: 'n', locale: 'ru', isMinor: false, parentalConsentApproved: false },
  profiles: [
    { id: 'p1', role: 'entrepreneur', status: 'active', verified: false, unreadNotifications: 0 },
    { id: 'p2', role: 'investor', status: 'pending_review', verified: false, unreadNotifications: 0 },
    { id: 'p3', role: 'expert', status: 'active', verified: true, unreadNotifications: 2 },
  ],
};

describe('pickActiveProfile', () => {
  it('берёт выбранный профиль, если он активен', () => {
    expect(pickActiveProfile(session, 'p3')?.id).toBe('p3');
  });
  it('не входит в профиль на проверке', () => {
    expect(pickActiveProfile(session, 'p2')?.id).toBe('p1');
  });
  it('без выбора берёт первый активный', () => {
    expect(pickActiveProfile(session, null)?.id).toBe('p1');
  });
});
