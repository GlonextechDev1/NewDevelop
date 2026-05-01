/**
 * Profile Summary — Per-profile Navigation Builder (PD-3267)
 *
 * The three navigating cards in `ProfileSummaryCards.tsx` (Documents,
 * Recent activity, Pending requests) point to global routes. Without
 * per-profile context those destinations would have no way to pre-filter
 * to the originating profile, and the "back to profile" affordance on
 * those pages would degrade to a generic Family Vault breadcrumb.
 *
 * This module is the thin contract that bridges the gap: every
 * navigating summary card carries `?profileId=…&profileName=…` to its
 * destination. Mirrors `profile-hero-handlers.ts`'s `buildHeroActionHrefs`
 * pattern (PD-872) — same `URLSearchParams` encoding strategy, same
 * denormalisation of `profileName` onto the URL.
 *
 * A dedicated builder (rather than re-using `buildHeroActionHrefs` and
 * picking the relevant fields) keeps the consumer-side imports explicit:
 * the cards consume "summary" hrefs, not "hero" hrefs, so the names
 * match the surface they belong to.
 *
 * Spec: docs/usability/pd-876-profile-context-summary-copy.md §3 (per-card
 *       on-tap destinations) and PD-872's URL-encoding pattern.
 *
 * No React, no fetch, no UI imports — safe from anywhere.
 */
import { ROUTES } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

export interface SummaryCardHrefs {
  /** "Documents" card -> `/uploads?profileId=…&profileName=…` */
  documents: string;
  /** "Recent activity" card -> `/timeline?profileId=…&profileName=…` */
  activity: string;
  /** "Pending requests" card -> `/requests?profileId=…&profileName=…` */
  requests: string;
}

/**
 * Build the per-profile destination URL for every navigating summary
 * card. Encoding is delegated to `URLSearchParams` so unusual first
 * names round-trip cleanly.
 *
 * Pure function: same `profile` always returns the same hrefs. The
 * Active medications and Linked providers cards do not navigate at v1
 * (they render inline stub messages), so their destinations are
 * deliberately absent from this contract.
 */
export function buildSummaryHrefs(profile: DetailProfile): SummaryCardHrefs {
  const params = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
  });
  const qs = params.toString();
  return {
    documents: `${ROUTES.uploads}?${qs}`,
    activity: `${ROUTES.timeline}?${qs}`,
    requests: `${ROUTES.requests}?${qs}`,
  };
}
