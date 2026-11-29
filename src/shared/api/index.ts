import { env } from '@/shared/config/env';
import type { ApiGateway } from './gateway';
import { createMockGateway } from './mock/mockGateway';

/**
 * Выбор реализации шлюза. HTTP-адаптер появится, когда будут согласованы
 * контракты с Backend-ТЗ; до тех пор запуск в режиме http — явная ошибка конфигурации.
 */
export function createGateway(): ApiGateway {
  if (env.apiMode === 'http') {
    throw new Error('VITE_API_MODE=http: HTTP-адаптер ещё не реализован (нет контрактов Backend).');
  }
  return createMockGateway();
}

export { ApiError } from './errors';
export type { ApiGateway } from './gateway';
