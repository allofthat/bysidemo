import type { Profile, SessionDto } from '@/shared/api/contracts/session';
import { canEnterProfile } from './guards';

/** Профиль для входа: выбранный пользователем, если в него можно войти, иначе первый доступный (М01.3, М01.7). */
export function pickActiveProfile(session: SessionDto, preferredId: string | null): Profile | undefined {
  const enterable = (profile: Profile) => canEnterProfile(session.account, profile).allowed;
  const preferred = session.profiles.find((profile) => profile.id === preferredId);
  if (preferred && enterable(preferred)) return preferred;
  return session.profiles.find(enterable);
}
