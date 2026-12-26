import { API_TIMEOUT_MS } from '@/config/api';
import type { ApiErrorBody, ApiErrorCode } from './contracts';

const SERVER_CODES: readonly ApiErrorCode[] = ['slot_unavailable', 'validation', 'rate_limited', 'server'];

export class ApiError extends Error {
  constructor(
    readonly code: ApiErrorCode,
    readonly fields: Record<string, string> = {},
  ) {
    super(code);
    this.name = 'ApiError';
  }

  /** Après un POST, on ignore si le serveur a traité la demande : ne pas annoncer d'échec. */
  get outcomeUnknown(): boolean {
    return ['network', 'timeout', 'invalid_response', 'server'].includes(this.code);
  }
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

function toApiError(body: unknown): ApiError {
  if (!isRecord(body) || !isRecord(body.error)) return new ApiError('server');
  const { code, fields } = (body as unknown as ApiErrorBody).error;
  return new ApiError(SERVER_CODES.includes(code) ? code : 'server', isRecord(fields) ? fields : {});
}

async function request<T>(url: string, init: RequestInit, isValid: (value: unknown) => value is T): Promise<T> {
  let response: Response;
  let body: unknown;
  try {
    response = await fetch(url, { ...init, signal: AbortSignal.timeout(API_TIMEOUT_MS) });
    const isJson = response.headers.get('Content-Type')?.includes('application/json');
    body = isJson ? await response.json() : undefined;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') throw new ApiError('timeout');
    throw new ApiError(error instanceof SyntaxError ? 'invalid_response' : 'network');
  }
  if (!response.ok) throw toApiError(body);
  if (!isValid(body)) throw new ApiError('invalid_response');
  return body;
}

export function getJson<T>(url: string, params: Record<string, string>, isValid: (value: unknown) => value is T) {
  return request(`${url}?${new URLSearchParams(params)}`, { headers: { Accept: 'application/json' } }, isValid);
}

/** `idempotencyKey` : la même pour un nouvel essai, afin que le backend ne crée pas de doublon. */
export function postJson<T>(
  url: string,
  payload: unknown,
  idempotencyKey: string,
  isValid: (value: unknown) => value is T,
) {
  return request(
    url,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(payload),
    },
    isValid,
  );
}
