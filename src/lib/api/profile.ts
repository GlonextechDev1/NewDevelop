/**
 * Profile API — boundary layer (PD-866).
 *
 * Exports the typed read functions every consumer (server components,
 * route handlers, query hooks) calls. Each function returns a
 * **validated** DTO; callers never see raw JSON.
 *
 * Dual-mode resolver:
 *   - `USE_MOCK_API === true` (default): serve from
 *     `_mocks/profile-fixtures.ts`. Validated through the same
 *     `ProfileDtoSchema.parse(...)` so mock drift fails the same way
 *     real backend drift would.
 *   - `USE_MOCK_API === false`: hit `${API_BASE_URL}/profiles/:id`
 *     through `apiFetch`. The 404 response collapses to `null` so
 *     `notFound()` in the caller handles it; any other non-2xx surfaces
 *     as `ApiError` and is caught by the segment's `error.tsx`.
 *
 * Cache contract:
 *   - Read responses are tagged `profile:<id>` so future mutation
 *     endpoints can `revalidateTag("profile:<id>")` for precise,
 *     no-collateral-damage invalidation.
 *   - Default `revalidate` is the API-layer default (60s). Override on
 *     a per-call basis when needed.
 */
import { cache } from "react";

import {
  SEEDED_PROFILES_DTO,
  synthesizeProfileDto,
} from "@/lib/api/_mocks/profile-fixtures";
import { USE_MOCK_API } from "@/lib/api/config";
import { apiFetch } from "@/lib/api/fetch";
import { type ProfileDto, ProfileDtoSchema } from "@/lib/dto/profile";
import { NOT_FOUND_TEST_ID } from "@/lib/profile-detail/types";

/**
 * Cache-tag helper — keeps the tag format in one place so mutation
 * endpoints (PD-879 inline edits, etc.) can import the same builder.
 */
export function profileCacheTag(profileId: string): string {
  return `profile:${profileId}`;
}

/**
 * Resolve a profile by id.
 *
 *   - Returns the validated `ProfileDto` for known / synthesized ids.
 *   - Returns `null` for the reserved not-found sentinel and for
 *     backend 404s (caller calls `notFound()` to render `not-found.tsx`).
 *
 * Throws:
 *   - `ZodError` if the response fails schema validation (boundary
 *     contract bug; deserves its own telemetry path).
 *   - `ApiError` for any other non-2xx response or network failure.
 */
export async function getProfileById(
  profileId: string,
): Promise<ProfileDto | null> {
  if (USE_MOCK_API) {
    return resolveFromMocks(profileId);
  }

  const raw = await apiFetch<unknown>(`/profiles/${profileId}`, {
    tags: [profileCacheTag(profileId)],
    treat404AsNull: true,
  });
  if (raw === null) return null;
  return ProfileDtoSchema.parse(raw);
}

/**
 * Deduplicate profile reads across the same request (e.g. `layout.tsx`
 * + `page.tsx`) so the resolver runs once per navigation.
 */
export const getProfileByIdCached = cache(getProfileById);

/* ── Mock-mode resolution ──────────────────────────────────────────────── */

function resolveFromMocks(profileId: string): ProfileDto | null {
  if (profileId === NOT_FOUND_TEST_ID) {
    return null;
  }
  const raw =
    SEEDED_PROFILES_DTO[profileId] ?? synthesizeProfileDto(profileId);
  return ProfileDtoSchema.parse(raw);
}
