/**
 * Suggested Next Actions Panel — Microcopy Constant (PD-920 / PD-924)
 *
 * Single source of truth for every string the page-level Suggested
 * Next Actions Panel renders: the section heading, the intro line,
 * the four action labels, the per-action descriptions, the ARIA
 * templates, and the group label.
 *
 * Sibling to `quick-action-strip-copy.ts` (PD-911) and
 * `recent-activity-copy.ts` (PD-918). The three surfaces coexist on
 * the profile detail page with complementary semantics — Quick Action
 * Strip is anytime workflow dispatch (PD-914), Recent Activity Panel
 * is look-back (PD-917), this panel is look-forward / next-step prompt
 * (PD-925 §1.2 — fifth vertical zone "Direction").
 *
 * Spec: PD-925 — Suggested Next Actions Panel: Microcopy & Guidance
 *       (`docs/usability/pd-925-suggested-next-actions-copy.md`).
 *       Appendix A is the authoritative reflection of this module.
 *
 * Tone gates inherited from PD-870 §1.2 / PD-833 §5 / PD-914 §4.1.
 * Panel-specific gates (heading must include "next" or "next step";
 * intro must reference a forward-temporal cue; American/British
 * spelling fork on tile #1 is deliberate) are documented in
 * PD-925 §5.2.
 *
 * If you change a string here, update PD-925 §5.3 + Appendix A in
 * the same change so the QA microcopy-parity scenario (PD-921)
 * keeps passing.
 *
 * Tile inventory (closed at v1, fixed order across breakpoints):
 *
 *   1. Upload first immunization record  → /uploads?type=immunization
 *   2. Add allergy information           → /timeline?type=allergy
 *   3. Request records from GP           → /requests?template=gp
 *   4. Link insurance information        → /uploads?type=insurance
 *
 * The `tiles` array is an ordered tuple — index 0 is the first-
 * rendered tile, index 3 is the last. PD-924's render iterates the
 * array in declaration order; reordering is a one-line edit here.
 *
 * V1 posture (per PD-923 §3.6 / PD-925 §1.5):
 *   - Pure server component; no `useState`, no `onClick`, no
 *     `"use client"` directive.
 *   - Each tile is a Next.js `<Link prefetch={false}>` rendered as
 *     a server-side `<a>`.
 *   - Telemetry forward-declared in `hero-telemetry.ts` under
 *     `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` but unemitted at runtime.
 *   - Every tile navigates to a real destination — zero declarative
 *     stubs (PD-925 §2.4 — load-bearing acceptance-gate item).
 */

export const SUGGESTED_NEXT_ACTIONS_COPY = {
  heading: "Suggested next steps",
  introTemplate:
    "A short list of next moves to keep {firstName}'s vault current.",
  groupAriaTemplate: "Suggested next steps for {firstName}",
  tiles: [
    {
      id: "upload-immunization",
      label: "Upload first immunization record",
      description: "Start the immunisation history",
      ariaTemplate: "Upload {firstName}'s first immunisation record",
    },
    {
      id: "add-allergy",
      label: "Add allergy information",
      description: "Capture known allergies",
      ariaTemplate: "Add allergy information to {firstName}'s timeline",
    },
    {
      id: "request-gp",
      label: "Request records from GP",
      description: "Ask the registered GP for records",
      ariaTemplate: "Request records from {firstName}'s GP",
    },
    {
      id: "link-insurance",
      label: "Link insurance information",
      description: "Add carrier and policy details",
      ariaTemplate: "Link insurance information for {firstName}",
    },
  ],
} as const;

export type SuggestedNextActionsCopy = typeof SUGGESTED_NEXT_ACTIONS_COPY;

/**
 * Tile id union — derived from the literal `id` strings in
 * `SUGGESTED_NEXT_ACTIONS_COPY.tiles`. Used by the handler module to
 * type the destination map keys; ensures the URL builder and the
 * copy module stay in lockstep at compile time.
 */
export type SuggestedNextActionTileId =
  (typeof SUGGESTED_NEXT_ACTIONS_COPY.tiles)[number]["id"];
