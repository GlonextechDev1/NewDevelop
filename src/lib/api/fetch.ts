/**
 * API — Typed Fetch Wrapper
 *
 * Single entry point for every backend HTTP call from the API layer.
 * Responsibilities:
 *
 *   1. Resolve a relative `path` (e.g. `/profiles/abc`) against
 *      `API_BASE_URL`.
 *   2. Apply default headers (`Accept: application/json`, plus
 *      `Content-Type: application/json` when a body is present).
 *   3. Forward Next.js cache hints (`tags`, `revalidate`) so server
 *      components participate in fetch dedupe / on-demand
 *      revalidation.
 *   4. Throw a typed `ApiError` for non-2xx responses, with the parsed
 *      body when JSON.
 *   5. Return parsed JSON for 2xx; `null` for `204 No Content`.
 *
 * What this file deliberately does NOT do:
 *   - Validate response shape. Schema validation belongs to per-resource
 *     callers (`getProfileById` runs `ProfileDtoSchema.parse(...)`),
 *     not to a generic transport layer.
 *   - Retry. TanStack Query handles client-side retry for `useX` hooks;
 *     server-component callers can wrap in their own `try` if needed.
 *   - Auth-token injection. Auth interception will land in its own
 *     ticket; for now this is a thin transport wrapper.
 */
import {
  API_BASE_URL,
  DEFAULT_REVALIDATE_SECONDS,
  USE_MOCK_API,
} from "@/lib/api/config";
import { ApiError } from "@/lib/api/errors";

/**
 * Cache directives forwarded to the underlying `fetch`. Keys mirror
 * Next.js's `next` request init exactly so call sites read naturally.
 */
export interface ApiCacheOptions {
  /** Cache tags for `revalidateTag(...)` invalidation. */
  tags?: readonly string[];
  /**
   * Revalidate window in seconds. Pass `0` to opt out of caching for a
   * single call (e.g. session-bound endpoints). Defaults to
   * `DEFAULT_REVALIDATE_SECONDS`.
   */
  revalidate?: number;
}

export interface ApiFetchOptions extends ApiCacheOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  /**
   * When `true`, a `404` response resolves to `null` instead of
   * throwing. Used by single-resource readers that want to surface
   * "not found" via `notFound()` rather than as an `ApiError`.
   */
  treat404AsNull?: boolean;
}

/* ── Internal helpers ───────────────────────────────────────────────────── */

function assertConfigured(): void {
  if (USE_MOCK_API) {
    throw new Error(
      "apiFetch was called while NEXT_PUBLIC_USE_MOCK_API is on. The API layer should be reading from mock fixtures instead.",
    );
  }
  if (!API_BASE_URL) {
    throw new Error(
      "apiFetch requires NEXT_PUBLIC_API_BASE_URL to be set when NEXT_PUBLIC_USE_MOCK_API=false.",
    );
  }
}

function buildUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
}

async function parseBodySafely(res: Response): Promise<unknown> {
  if (res.status === 204) return undefined;
  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return undefined;
  }
  try {
    return await res.json();
  } catch {
    return undefined;
  }
}

/* ── Public ─────────────────────────────────────────────────────────────── */

/**
 * Issue a typed JSON request against the backend. Returns the parsed
 * response body typed as `T`; the **caller** is responsible for running
 * the body through the appropriate `XxxDtoSchema.parse(...)` to enforce
 * the wire contract.
 *
 * Throws `ApiError` on non-2xx responses (except `204` and the
 * `treat404AsNull` opt-in).
 *
 * Network failures surface as `ApiError` with `status: 0`.
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T | null> {
  assertConfigured();

  const {
    method = "GET",
    body,
    headers,
    tags,
    revalidate = DEFAULT_REVALIDATE_SECONDS,
    treat404AsNull = false,
  } = options;

  const url = buildUrl(path);
  const requestHeaders: Record<string, string> = {
    Accept: "application/json",
    ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...headers,
  };

  const init: RequestInit & { next?: { tags?: string[]; revalidate?: number } } =
    {
      method,
      headers: requestHeaders,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      next: {
        ...(tags && tags.length > 0 ? { tags: [...tags] } : {}),
        revalidate,
      },
    };

  let res: Response;
  try {
    res = await fetch(url, init);
  } catch (cause) {
    throw new ApiError({
      status: 0,
      endpoint: path,
      message: `Network error calling ${path}: ${(cause as Error).message}`,
    });
  }

  if (res.status === 404 && treat404AsNull) {
    return null;
  }

  if (!res.ok) {
    const parsedBody = await parseBodySafely(res);
    throw new ApiError({
      status: res.status,
      endpoint: path,
      body: parsedBody,
      message: `API ${res.status} ${res.statusText} on ${path}`,
    });
  }

  const parsed = await parseBodySafely(res);
  return parsed as T;
}
