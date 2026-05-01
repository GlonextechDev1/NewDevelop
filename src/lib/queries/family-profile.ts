/**
 * Family Profile — TanStack Query hook for client components.
 *
 * Mirror of `src/lib/queries/profile.ts` but for the list endpoint.
 * Server components can call `getFamilyProfiles` + `toFamilyProfileList`
 * directly; client components (the family-vault page, future dashboard
 * summary widget, etc.) use this hook so cache, dedupe, and
 * invalidation are shared.
 *
 * Cache-key conventions (same as profile detail):
 *   - First segment is the resource name (`"family-profiles"` to keep
 *     it distinct from the detail key namespace `"profile"`).
 *   - `select` runs the mapper inside the cached entry so identical
 *     wire payloads share a mapped reference (helps memoised children).
 */
"use client";

import { useQuery } from "@tanstack/react-query";

import { getFamilyProfiles } from "@/lib/api/family-profile";
import { toFamilyProfileList } from "@/lib/mappers/family-profile";

/**
 * Single source of truth for family-profile cache keys. Use these
 * everywhere (queries, prefetches, invalidations) so a key rename is
 * a one-file change.
 */
export const familyProfileQueryKeys = {
  all: ["family-profiles"] as const,
  list: () => ["family-profiles", "list"] as const,
};

/**
 * Read the family-vault profile list, mapped to UI-shaped
 * `FamilyProfile`s.
 */
export function useFamilyProfiles() {
  return useQuery({
    queryKey: familyProfileQueryKeys.list(),
    queryFn: () => getFamilyProfiles(),
    select: (list) => toFamilyProfileList(list),
  });
}
