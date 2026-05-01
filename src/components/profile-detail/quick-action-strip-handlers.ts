/**
 * Quick Action Strip — Per-profile Navigation Builder (PD-910 / PD-911)
 *
 * Sibling to `profile-hero-handlers.ts` (PD-872). Four of the five
 * strip actions navigate to global routes; this module builds the
 * per-profile-contextualised hrefs for those four. The fifth action
 * (`Manage profile`) is a declarative stub at v1 — same pattern as the
 * hero's `Edit profile` (PD-870 §6) — so it has no href here.
 *
 * Destination map:
 *
 *   | Action                      | Route                                    | Extra query |
 *   |-----------------------------|------------------------------------------|-------------|
 *   | Upload document             | `/uploads?profileId=…&profileName=…&startUpload=1` | `startUpload=1` |
 *   | Add health event            | `/timeline?profileId=…&profileName=…`    | —           |
 *   | Request provider records    | `/requests?profileId=…&profileName=…`    | —           |
 *   | Share records               | `/shares?profileId=…&profileName=…&mode=records` | `mode=records` |
 *   | Manage profile              | (declarative stub)                       | —           |
 *
 * The `mode=records` query on the Share destination distinguishes the
 * strip's share-intent (send record content) from the hero's share-
 * intent (grant profile access). The shares page will key its UI off
 * that query param; absence defaults to the hero's profile-access flow,
 * preserving backward compatibility with the existing hero-action
 * destinations.
 *
 * Rationale for a dedicated handler module (vs inlining URL builds in
 * the component):
 *   - The shares page (PD-3xxx future) and PD-913 QA can import these
 *     helpers to assert destination invariants without dragging the
 *     component's client-boundary into their bundle.
 *   - Tests and analytics audits can exercise the pure function
 *     directly, decoupled from render concerns.
 *   - Matches the precedent shape from PD-872's `buildHeroActionHrefs`.
 *
 * No React, no fetch, no UI imports — safe from anywhere (server
 * components, route handlers, tests).
 */
import { ROUTES, uploadsHref } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

export interface QuickActionStripHrefs {
  /** "Upload document" -> `/uploads?profileId=…&profileName=…` */
  upload: string;
  /** "Add health event" -> `/timeline?profileId=…&profileName=…` */
  timeline: string;
  /** "Request provider records" -> `/requests?profileId=…&profileName=…` */
  requests: string;
  /** "Share records" -> `/shares?profileId=…&profileName=…&mode=records` */
  shareRecords: string;
}

/**
 * Build the per-profile destination URL for every navigating strip
 * action. Pure function: same `profile` always returns the same hrefs.
 *
 * Encoding is delegated to `URLSearchParams` so unusual first names
 * (names with `&`, `?`, spaces, or unicode characters) round-trip
 * cleanly through the destination page's `useSearchParams()` reads.
 *
 * The `Manage profile` action is intentionally absent from the return
 * shape — it has no destination at v1 and is handled by an inline
 * stub-message seam in the component (mirrors hero's
 * `Edit profile` / `edit-profile-stub` pattern from PD-870 §6).
 */
export function buildQuickActionStripHrefs(
  profile: DetailProfile,
): QuickActionStripHrefs {
  const base = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
  });
  const baseQs = base.toString();

  const shareParams = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
    mode: "records",
  });

  return {
    upload: uploadsHref({
      profileId: profile.id,
      profileName: profile.firstName,
      startUpload: true,
    }),
    timeline: `${ROUTES.timeline}?${baseQs}`,
    requests: `${ROUTES.requests}?${baseQs}`,
    shareRecords: `${ROUTES.shares}?${shareParams.toString()}`,
  };
}
