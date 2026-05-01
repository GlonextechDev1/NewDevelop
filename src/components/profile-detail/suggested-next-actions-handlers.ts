/**
 * Suggested Next Actions Panel — Per-profile Navigation Builder
 * (PD-920 / PD-924; absorbs PD-922 — Integrate Action Handlers).
 *
 * Sibling to `quick-action-strip-handlers.ts` (PD-911),
 * `recent-activity-handlers.ts` (PD-918), and
 * `profile-summary-handlers.ts` (PD-876). Builds the four per-profile
 * destination hrefs used by the Suggested Next Actions Panel's tile
 * CTAs. Each tile in `SUGGESTED_NEXT_ACTIONS_COPY.tiles` maps 1:1 to
 * a key on `SuggestedNextActionsHrefs`.
 *
 * Destination map (PD-925 Appendix B — authoritative):
 *
 *   | Tile id              | Route                                                       | Extra query        |
 *   |----------------------|-------------------------------------------------------------|--------------------|
 *   | upload-immunization  | `/uploads?profileId=…&profileName=…&type=immunization`      | `type=immunization`|
 *   | add-allergy          | `/timeline?profileId=…&profileName=…&type=allergy`          | `type=allergy`     |
 *   | request-gp           | `/requests?profileId=…&profileName=…&template=gp`           | `template=gp`      |
 *   | link-insurance       | `/uploads?profileId=…&profileName=…&type=insurance`         | `type=insurance`   |
 *
 * Design notes:
 *   - Both `upload-immunization` and `link-insurance` share the
 *     `/uploads` route but key on a distinct `type=` query (PD-925
 *     §6 — destination map). The destination page keys its UI off
 *     `type`; absence defaults to the unfiltered upload flow,
 *     preserving backward compatibility with any existing link
 *     shapes.
 *   - The `type=` and `template=` query keys are soft hints to the
 *     destination page — v1 just preserves the query breadcrumb so
 *     analytics can see which tile the user arrived from. The
 *     destination is free to interpret them as pre-filled form
 *     fields, filtered lists, or no-ops; v1 contract is "navigate
 *     successfully and render a usable landing".
 *   - `add-allergy` routes to `/timeline?type=allergy` rather than a
 *     dedicated allergy-add view because v1 has no such view; the
 *     timeline-event composer is the canonical entry point per
 *     PD-925 §6.2. When a dedicated allergy-add view ships, the
 *     destination changes here in one line — no panel-side churn.
 *
 * Rationale for a dedicated handler module (vs inlining URL builds
 * in the component):
 *   - PD-923 (a11y + visual clarity) and PD-921 (cross-device QA)
 *     can import these helpers to assert destination invariants
 *     without dragging the component into their import graph.
 *   - Tests and analytics audits can exercise the pure function
 *     directly, decoupled from render concerns.
 *   - Matches the precedent shape from PD-911
 *     (`buildQuickActionStripHrefs`), PD-918
 *     (`buildRecentActivityHrefs`), and PD-872
 *     (`buildHeroActionHrefs`).
 *
 * No React, no fetch, no UI imports — safe from anywhere (server
 * components, route handlers, tests).
 */
import { ROUTES, uploadsHref } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

import type { SuggestedNextActionTileId } from "./suggested-next-actions-copy";

export type SuggestedNextActionsHrefs = Record<
  SuggestedNextActionTileId,
  string
>;

/**
 * Build the per-profile destination URL for every Suggested Next
 * Actions tile CTA. Pure function: same `profile` always returns the
 * same hrefs.
 *
 * Encoding is delegated to `URLSearchParams` so unusual first names
 * (names with `&`, `?`, spaces, or unicode characters) round-trip
 * cleanly through the destination page's `useSearchParams()` reads.
 */
export function buildSuggestedNextActionsHrefs(
  profile: DetailProfile,
): SuggestedNextActionsHrefs {
  const baseParams = {
    profileId: profile.id,
    profileName: profile.firstName,
  };

  const allergy = new URLSearchParams({
    ...baseParams,
    type: "allergy",
  }).toString();

  const gp = new URLSearchParams({
    ...baseParams,
    template: "gp",
  }).toString();

  return {
    "upload-immunization": uploadsHref({
      profileId: profile.id,
      profileName: profile.firstName,
      type: "immunization",
      startUpload: true,
    }),
    "add-allergy": `${ROUTES.timeline}?${allergy}`,
    "request-gp": `${ROUTES.requests}?${gp}`,
    "link-insurance": uploadsHref({
      profileId: profile.id,
      profileName: profile.firstName,
      type: "insurance",
      startUpload: true,
    }),
  };
}
