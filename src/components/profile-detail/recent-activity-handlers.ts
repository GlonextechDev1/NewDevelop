/**
 * Recent Activity Panel — Per-profile Navigation Builder (PD-915 / PD-918)
 *
 * Sibling to `quick-action-strip-handlers.ts` (PD-911) and
 * `profile-summary-handlers.ts` (PD-876). Builds the four per-profile
 * destination hrefs used by the Recent Activity panel's stream CTAs.
 *
 * Destination map:
 *
 *   | Stream             | Route                                                          | Extra query            |
 *   |--------------------|----------------------------------------------------------------|------------------------|
 *   | Uploads            | `/uploads?profileId=…&profileName=…&filter=recent`             | `filter=recent`        |
 *   | Requests           | `/requests?profileId=…&profileName=…&filter=recent`            | `filter=recent`        |
 *   | Provider responses | `/requests?profileId=…&profileName=…&filter=responses`         | `filter=responses`     |
 *   | Shares             | `/shares?profileId=…&profileName=…&filter=recent`              | `filter=recent`        |
 *
 * Design notes:
 *   - Provider responses share the `/requests` route with the
 *     Requests stream but key on a distinct `filter=responses` query
 *     — v1 surfaces both "requests you sent" and "provider replies"
 *     under the same page shell (PD-915 planning comment §2). The
 *     destination page keys its UI off `filter`; absence defaults to
 *     the unfiltered list, preserving backward compatibility with any
 *     existing link shapes.
 *   - `filter=recent` is a soft hint, not a hard filter: the
 *     destination page is free to interpret it as "sort by most
 *     recent" rather than a date cut-off. v1 just preserves the query
 *     breadcrumb so analytics can see which panel the user arrived
 *     from.
 *
 * Rationale for a dedicated handler module (vs inlining URL builds in
 * the component):
 *   - PD-917 (a11y + visual clarity) and PD-919 (QA) can import these
 *     helpers to assert destination invariants without dragging the
 *     component into their import graph.
 *   - Tests and analytics audits can exercise the pure function
 *     directly, decoupled from render concerns.
 *   - Matches the precedent shape from PD-911
 *     (`buildQuickActionStripHrefs`) and PD-872 (`buildHeroActionHrefs`).
 *
 * No React, no fetch, no UI imports — safe from anywhere (server
 * components, route handlers, tests).
 */
import { ROUTES } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

export interface RecentActivityHrefs {
  /** Uploads → `/uploads?profileId=…&profileName=…&filter=recent` */
  uploads: string;
  /** Requests → `/requests?profileId=…&profileName=…&filter=recent` */
  requests: string;
  /** Provider responses → `/requests?profileId=…&profileName=…&filter=responses` */
  providerResponses: string;
  /** Shares → `/shares?profileId=…&profileName=…&filter=recent` */
  shares: string;
}

/**
 * Build the per-profile destination URL for every recent-activity
 * stream CTA. Pure function: same `profile` always returns the same
 * hrefs.
 *
 * Encoding is delegated to `URLSearchParams` so unusual first names
 * (names with `&`, `?`, spaces, or unicode characters) round-trip
 * cleanly through the destination page's `useSearchParams()` reads.
 */
export function buildRecentActivityHrefs(
  profile: DetailProfile,
): RecentActivityHrefs {
  const recent = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
    filter: "recent",
  }).toString();

  const responses = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
    filter: "responses",
  }).toString();

  return {
    uploads: `${ROUTES.uploads}?${recent}`,
    requests: `${ROUTES.requests}?${recent}`,
    providerResponses: `${ROUTES.requests}?${responses}`,
    shares: `${ROUTES.shares}?${recent}`,
  };
}
