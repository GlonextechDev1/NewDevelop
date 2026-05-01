/**
 * Shared Access Section — Microcopy Constant (PD-902)
 *
 * Single source of truth for every string the Shared access shell
 * panel renders: the intro paragraph, the four-facet preview list,
 * and the Placeholder badge.
 *
 * Sibling boundary mirrors PD-890's `profile-notes-copy.ts` pattern.
 *
 * Spec: docs/usability/pd-902-tab-shell-panels-copy.md (§2.3 + Appendix A.3)
 *
 * Tone gates inherited from PD-855 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4 + PD-902 §4.1 / §4.2:
 *   - No exclamation marks, no emojis, sentence case only for source
 *     strings, uppercase reserved for `Placeholder` CSS chrome.
 *   - No terminal punctuation on facet items.
 *   - Present-active descriptive voice; no "your" / "Your".
 *   - No imperative verbs in body copy.
 *   - No lowercase "placeholder" as a body word.
 *   - Section-scoped additions (PD-902 §4.2):
 *       • No `loved ones` / `dear ones` / sentimental possessives —
 *         role-nouns (`family members`, `caregivers`, `providers`) only.
 *       • No `permission` as a synonym for `access` in body copy.
 *       • No `admin` / bare `owner` as a body word — `profile owner`
 *         is the only permitted occurrence (owner is role-scoped).
 *       • No `your family`.
 *
 * No interpolation sites at v1.
 *
 * If you change a string here, update PD-902 Appendix A.3 in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const SHARED_ACCESS_COPY = {
  intro:
    "Shared access lives here \u2014 the people granted view or edit rights to this profile.",
  facets: [
    "Family members with view or edit rights",
    "Caregivers added by the profile owner",
    "Providers granted read-only access",
    "Invites pending acceptance or revocation",
  ],
  badge: "Placeholder",
} as const;

export type SharedAccessCopy = typeof SHARED_ACCESS_COPY;
