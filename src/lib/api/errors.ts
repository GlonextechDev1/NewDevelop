/**
 * API — Typed Error Surface
 *
 * `ApiError` is the single error class every `apiFetch` caller sees for
 * transport / status problems. It captures the HTTP status, the
 * endpoint that was called, and the parsed-body (when JSON) so an
 * `error.tsx` boundary or telemetry hook can render meaningful copy
 * without re-fetching anything.
 *
 * Call sites should use `isApiError(err)` rather than `instanceof
 * ApiError` so the check stays robust across module-instance boundaries
 * (e.g. server / client bundles in Next.js).
 *
 * Note: `ZodError` (from response-schema validation) is intentionally
 * NOT wrapped in `ApiError` — it indicates a backend contract bug, not
 * a transport problem, and deserves its own telemetry path. Callers
 * that need to distinguish should branch on `instanceof ZodError`
 * before catching `ApiError`.
 */

interface ApiErrorOptions {
  status: number;
  endpoint: string;
  body?: unknown;
  message?: string;
}

export class ApiError extends Error {
  /** HTTP status code returned by the backend (or `0` for network errors). */
  public readonly status: number;
  /** The path (e.g. `/profiles/abc`) the failing request targeted. */
  public readonly endpoint: string;
  /** Parsed response body, if it was JSON; otherwise `undefined`. */
  public readonly body?: unknown;

  constructor({ status, endpoint, body, message }: ApiErrorOptions) {
    super(message ?? `API ${status} on ${endpoint}`);
    this.name = "ApiError";
    this.status = status;
    this.endpoint = endpoint;
    this.body = body;

    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, ApiError);
    }
  }
}

/**
 * Robust type guard for `ApiError`. Prefer this over `instanceof
 * ApiError` because `instanceof` can return `false` when the error
 * crosses a module-instance boundary (e.g. RSC server bundle vs.
 * client bundle, or duplicate modules in dev HMR).
 */
export function isApiError(err: unknown): err is ApiError {
  return (
    typeof err === "object" &&
    err !== null &&
    (err as { name?: unknown }).name === "ApiError" &&
    typeof (err as { status?: unknown }).status === "number" &&
    typeof (err as { endpoint?: unknown }).endpoint === "string"
  );
}
