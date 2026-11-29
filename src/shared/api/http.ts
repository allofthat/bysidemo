import { env } from '@/shared/config/env';
import { ApiError, kindFromStatus } from './errors';

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  /** Для тестов; по умолчанию глобальный fetch. */
  fetchImpl?: typeof fetch;
  baseUrl?: string;
}

/**
 * Единственная точка HTTP-обращений. Реальные адаптеры шлюза (когда появятся
 * контракты Backend-ТЗ) строятся поверх неё. Предполагается cookie-сессия
 * (credentials: include); при другой схеме авторизации меняется только здесь.
 */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal, fetchImpl = fetch, baseUrl = env.apiBaseUrl } = options;
  let response: Response;
  try {
    const init: RequestInit = {
      method,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
    };
    if (body !== undefined) init.body = JSON.stringify(body);
    if (signal) init.signal = signal;
    response = await fetchImpl(`${baseUrl}${path}`, init);
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
    throw new ApiError('network', { cause });
  }

  if (!response.ok) {
    throw new ApiError(kindFromStatus(response.status), { status: response.status });
  }
  if (response.status === 204) return undefined as T;
  try {
    return (await response.json()) as T;
  } catch (cause) {
    throw new ApiError('server', { status: response.status, cause });
  }
}
