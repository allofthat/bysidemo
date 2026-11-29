import { ApiError, kindFromStatus, toApiError } from './errors';
import { request } from './http';

const respond = (status: number, body?: unknown) =>
  vi.fn(async () => new Response(body === undefined ? null : JSON.stringify(body), { status }));

describe('request', () => {
  it('возвращает JSON при успехе', async () => {
    const fetchImpl = respond(200, { ok: 1 });
    await expect(request('/x', { fetchImpl, baseUrl: '' })).resolves.toEqual({ ok: 1 });
  });
  it('переводит статусы в виды ошибок', async () => {
    await expect(request('/x', { fetchImpl: respond(401), baseUrl: '' })).rejects.toMatchObject({
      kind: 'unauthorized',
    });
    await expect(request('/x', { fetchImpl: respond(503), baseUrl: '' })).rejects.toMatchObject({
      kind: 'server',
      retryable: true,
    });
  });
  it('сетевой сбой — kind network', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError('Failed to fetch');
    });
    await expect(request('/x', { fetchImpl, baseUrl: '' })).rejects.toMatchObject({ kind: 'network' });
  });
});

describe('errors', () => {
  it('kindFromStatus', () => {
    expect(kindFromStatus(402)).toBe('paywall');
    expect(kindFromStatus(404)).toBe('not_found');
    expect(kindFromStatus(429)).toBe('rate_limited');
    expect(kindFromStatus(418)).toBe('unknown');
  });
  it('toApiError не оборачивает повторно', () => {
    const e = new ApiError('forbidden');
    expect(toApiError(e)).toBe(e);
    expect(toApiError(new Error('x')).kind).toBe('unknown');
  });
});
