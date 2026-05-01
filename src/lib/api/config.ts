/**
 * API — Environment Config
 *
 * Single source of truth for the API layer's runtime configuration.
 * Reads `NEXT_PUBLIC_*` env vars at module load (so values are inlined
 * into both the server bundle and the client bundle by Next.js) and
 * exposes typed constants the rest of `src/lib/api/*` consumes.
 *
 * Mock-vs-real switch:
 *   - Default behaviour is mocks-on. Backend integration is opt-in via
 *     `NEXT_PUBLIC_USE_MOCK_API="false"` so a developer who sets only
 *     `NEXT_PUBLIC_API_BASE_URL` (the default `.env.example` shape)
 *     does NOT accidentally start hitting a non-existent backend.
 *   - When `NEXT_PUBLIC_USE_MOCK_API="false"`, every API call goes
 *     through `apiFetch` against `NEXT_PUBLIC_API_BASE_URL`.
 */

/**
 * The deployed backend's base URL. Empty string when unset, in which
 * case `apiFetch` will throw at call time — only relevant when
 * `USE_MOCK_API` is `false`.
 *
 * Trailing slash is stripped so callers can write `apiFetch("/foo")`
 * without worrying about double slashes.
 */
export const API_BASE_URL: string = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? ""
).replace(/\/+$/, "");

/**
 * When `true`, the API layer serves data from local mock fixtures and
 * never opens a network connection. Default is `true` (mocks-on) so
 * fresh checkouts and CI without a backend keep working. Set
 * `NEXT_PUBLIC_USE_MOCK_API=false` to switch to real fetches.
 */
export const USE_MOCK_API: boolean =
  process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";

/**
 * Default Next.js `revalidate` window (seconds) for read-only fetches.
 * 60s is a conservative default — short enough that edits made
 * elsewhere become visible quickly, long enough to deduplicate burst
 * navigation. Per-call `revalidate` overrides this on a case-by-case
 * basis (e.g. session-bound endpoints may use `0`).
 */
export const DEFAULT_REVALIDATE_SECONDS = 60 as const;
