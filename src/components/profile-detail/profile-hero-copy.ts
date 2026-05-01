/**
 * Profile Hero — Microcopy Constant (PD-870 / PD-871)
 *
 * Single source of truth for every string the Profile Hero header
 * surface renders: the age/DOB sub-line atoms, the five Quick Action
 * labels, the ARIA templates, the disabled-state tooltip, and the
 * declarative-stub message for `Edit profile`.
 *
 * Lives in a sibling module rather than inline in `ProfileHero.tsx` /
 * `ProfileHeroQuickActions.tsx` so PD-873 (cross-device QA) and PD-874
 * (implementation docs) can import the strings without dragging the
 * hero component into their import graph.
 *
 * Spec: docs/usability/pd-870-profile-hero-copy.md (Appendix B)
 *
 * Tone gates inherited from PD-833 §5:
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for action labels.
 *   - Present-active register.
 *
 * If you change a string here, update the spec doc's Appendix B in the
 * same change so the QA microcopy-parity scenario keeps passing.
 */

export const PROFILE_HERO_COPY = {
  ageDob: {
    yearsUnit: "years",
    underOneYear: "Less than 1 year",
    bornPrefix: "Born",
    separator: " · ",
  },
  actions: {
    uploadRecord: {
      label: "Upload record",
      ariaTemplate: "Upload a health record for {firstName}",
    },
    addHealthEvent: {
      label: "Add health event",
      ariaTemplate: "Add a health event to {firstName}'s timeline",
    },
    requestRecords: {
      label: "Request records",
      ariaTemplate: "Request records from a provider for {firstName}",
    },
    shareProfile: {
      label: "Share profile",
      ariaTemplate:
        "Share {firstName}'s profile securely with a caregiver or provider",
      disabledTooltip:
        "Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.",
    },
    editProfile: {
      label: "Edit profile",
      ariaTemplate: "Edit {firstName}'s profile details",
      stubMessage:
        "In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.",
    },
  },
} as const;

export type ProfileHeroCopy = typeof PROFILE_HERO_COPY;

/**
 * Tiny helper for `{firstName}` style template substitution. Centralises
 * the substitution call site so a future locale-aware version (where
 * variable rendering may need transformation, e.g. possessive suffix
 * rules in non-English locales) only touches one function.
 *
 * Tokens are `{name}` form. Unknown tokens are replaced with the empty
 * string rather than left literal — leaving them literal would surface
 * authoring debt to the user; dropping them silently is the safer
 * default for ARIA labels.
 */
export function interpolate(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? "");
}
