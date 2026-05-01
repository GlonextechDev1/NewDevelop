/**
 * Family Profile API — boundary layer.
 *
 * The list-endpoint sibling of `src/lib/api/profile.ts`. Exposes
 * `getFamilyProfiles()` for `GET /profiles` consumers (today: the
 * family-vault page; tomorrow: dashboard summary, mobile shell, etc.).
 *
 * Dual-mode resolver:
 *   - `USE_MOCK_API === true` (default): serve from
 *     `_mocks/family-profile-fixtures.ts`, validated through the same
 *     `FamilyProfileListDtoSchema.parse(...)` so mock drift fails the
 *     same way real backend drift would.
 *   - `USE_MOCK_API === false`: hit `${API_BASE_URL}/profiles` through
 *     `apiFetch`. Any non-2xx surfaces as `ApiError`.
 *
 * Cache contract:
 *   - The list response is tagged `profiles:list` so future mutation
 *     endpoints (`POST /profiles`, `DELETE /profiles/:id`) can call
 *     `revalidateTag("profiles:list")` to refresh every grid in flight
 *     without invalidating per-detail caches.
 *   - `revalidate` uses the API-layer default (60s).
 */
import { SEEDED_FAMILY_PROFILES_DTO } from "@/lib/api/_mocks/family-profile-fixtures";
import { USE_MOCK_API } from "@/lib/api/config";
import { apiFetch } from "@/lib/api/fetch";
import {
  type FamilyProfileListDto,
  FamilyProfileListDtoSchema,
} from "@/lib/dto/family-profile";

/**
 * Single source of truth for the list cache tag. Mutation endpoints
 * (PD-XXX create, PD-XXX delete) import this so a tag rename becomes
 * a single-file change.
 */
export const FAMILY_PROFILES_LIST_TAG = "profiles:list" as const;

export function familyProfilesCacheTag(): string {
  return FAMILY_PROFILES_LIST_TAG;
}

/**
 * Resolve the family-vault profile list.
 *
 * Returns the validated `FamilyProfileListDto` (wrapped under `data`
 * to leave room for additive pagination metadata). Callers that just
 * want the array can use `toFamilyProfileList(...)` from the mapper.
 *
 * Throws:
 *   - `ZodError` if the response fails schema validation (boundary
 *     contract bug; deserves its own telemetry path).
 *   - `ApiError` for any other non-2xx response or network failure.
 */
export async function getFamilyProfiles(): Promise<FamilyProfileListDto> {
  if (USE_MOCK_API) {
    return resolveFromMocks();
  }

  const raw = await apiFetch<unknown>("/profiles", {
    tags: [FAMILY_PROFILES_LIST_TAG],
  });
  return FamilyProfileListDtoSchema.parse(raw);
}

/* ── Mock-mode resolution ──────────────────────────────────────────────── */

function resolveFromMocks(): FamilyProfileListDto {
  const wrapped = { data: SEEDED_FAMILY_PROFILES_DTO };
  return FamilyProfileListDtoSchema.parse(wrapped);
}
