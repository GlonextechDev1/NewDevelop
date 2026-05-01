/**
 * Profile — TanStack Query hooks for client components.
 *
 * Server components (e.g. `app/(protected)/family-vault/[profileId]/page.tsx`)
 * call `getProfileById` + `toDetailProfile` directly — they do not use
 * these hooks. Client components (Block B inline editors landing in
 * PD-879, Block C tab nav in PD-893, etc.) use `useProfile` so the
 * cache, dedupe, and invalidation behaviour is shared.
 *
 * Cache-key conventions:
 *   - Keys live on the exported `profileQueryKeys` object so call sites
 *     stay typed and invalidations cannot drift from queries.
 *   - First key segment is always the resource name (`"profile"`).
 *   - Subsequent segments narrow scope (`"detail"`, `"list"`, etc.).
 */
"use client";

import { useQuery } from "@tanstack/react-query";

import { getProfileById } from "@/lib/api/profile";
import { toDetailProfile } from "@/lib/mappers/profile";

/**
 * Single source of truth for profile cache keys. Use these everywhere
 * (queries, prefetches, invalidations) so a key rename is a single-file
 * change.
 */
export const profileQueryKeys = {
  all: ["profile"] as const,
  detail: (id: string) => ["profile", "detail", id] as const,
};

/**
 * Read a profile by id, mapped to the UI-shaped `DetailProfile`. Returns
 * `null` `data` when the resolver yields no profile (sentinel id today,
 * 404 after PD-866).
 *
 * `select` applies the mapper inside the cached result, so identical
 * `dto` payloads share the same mapped reference (handy for memoised
 * children).
 */
export function useProfile(profileId: string) {
  return useQuery({
    queryKey: profileQueryKeys.detail(profileId),
    queryFn: () => getProfileById(profileId),
    select: (dto) => (dto ? toDetailProfile(dto) : null),
  });
}
