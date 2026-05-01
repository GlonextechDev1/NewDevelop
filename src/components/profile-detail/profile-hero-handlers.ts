/**
 * Profile Hero — Per-profile Navigation Builder (PD-872)
 *
 * The five Quick Action buttons in `ProfileHeroQuickActions.tsx` navigate
 * to global routes (`/uploads`, `/timeline`, `/requests`, `/shares`).
 * Without per-profile context, those destinations would have no way to
 * pre-filter their data to the profile the user just left, and the
 * "back to profile" affordance on those pages would degrade to a generic
 * Family Vault breadcrumb.
 *
 * This module is the thin contract that bridges the gap: every hero
 * action carries `?profileId=…&profileName=…` to its destination so the
 * destination page can:
 *
 *   1. Pre-filter its list / form to the originating profile.
 *   2. Render a "from {firstName}'s profile" sub-header (or a back
 *      affordance that returns to `/family-vault/{profileId}` rather
 *      than the grid).
 *
 * `profileName` is included alongside `profileId` so the destination
 * page can render the profile's name without a second `getProfileById`
 * round-trip — a deliberate denormalisation for v1's mock-API world,
 * cheaply removable when the destinations adopt the same TanStack Query
 * cache as the grid (PD-866's data-layer pattern).
 *
 * Spec: docs/usability/pd-870-profile-hero-copy.md §4 (action specs),
 *       PD-872 acceptance gate.
 *
 * No React, no fetch, no UI imports — safe from anywhere (server
 * components, route handlers, tests).
 */
import { ROUTES, uploadsHref } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

export interface HeroActionHrefs {
  /** "Upload record" -> `/uploads?profileId=…&profileName=…&startUpload=1` */
  upload: string;
  /** "Add health event" -> `/timeline?profileId=…&profileName=…` */
  timeline: string;
  /** "Request records" -> `/requests?profileId=…&profileName=…` */
  requests: string;
  /** "Share profile" -> `/shares?profileId=…&profileName=…` (only when not disabled) */
  shares: string;
}

/**
 * Build the per-profile destination URL for every hero action.
 *
 * Encoding is delegated to `URLSearchParams` so unusual first names
 * (e.g. names with `&`, `?`, spaces, or unicode characters) round-trip
 * cleanly through the destination page's `useSearchParams()` reads.
 *
 * Pure function: same `profile` always returns the same hrefs. Memo-
 * isation in the consumer is unnecessary — the whole call is sub-µs.
 */
export function buildHeroActionHrefs(profile: DetailProfile): HeroActionHrefs {
  const params = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
  });
  const qs = params.toString();
  return {
    upload: uploadsHref({
      profileId: profile.id,
      profileName: profile.firstName,
      startUpload: true,
    }),
    timeline: `${ROUTES.timeline}?${qs}`,
    requests: `${ROUTES.requests}?${qs}`,
    shares: `${ROUTES.shares}?${qs}`,
  };
}
