/**
 * Medical Records Section — Microcopy Constant (PD-902)
 *
 * Single source of truth for every string the Medical records shell
 * panel renders: the intro paragraph, the four-facet preview list,
 * and the Placeholder badge.
 *
 * Lives in a sibling module rather than inline in
 * `MedicalRecordsSection.tsx` so PD-903 (cross-device QA) and PD-901
 * (implementation docs) can import the strings without dragging the
 * section component into their import graph — the same boundary
 * `profile-notes-copy.ts` (PD-890) established for the sibling
 * Regime-C panel.
 *
 * Spec: docs/usability/pd-902-tab-shell-panels-copy.md (§2.1 + Appendix A.1)
 *
 * Tone gates inherited from PD-855 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4 + PD-902 §4.1 / §4.2:
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for the intro sentence, facet items, and badge.
 *   - Uppercase reserved for the `Placeholder` badge's typographic
 *     chrome only — source string is `Placeholder` (capital P, rest
 *     lowercase); uppercase rendering is CSS.
 *   - No terminal punctuation on facet list items.
 *   - Present-active register; descriptive, never addressing the user.
 *   - No "your" anywhere — descriptive voice only.
 *   - No imperative verbs (`Add`, `Upload`, `Import`, `Download`,
 *     `Edit`, `Manage`, `Remove`, `Click`, `Tap`).
 *   - No lowercase "placeholder" as a body word.
 *   - Section-scoped additions (PD-902 §4.2):
 *       • No `patient` in body copy.
 *       • No `your records`.
 *       • No `upload` / `import` / `download` as body words.
 *
 * No interpolation sites at v1 (no `{firstName}`, no `{profileType}`).
 *
 * If you change a string here, update PD-902 Appendix A.1 in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const MEDICAL_RECORDS_COPY = {
  intro:
    "Medical records live here \u2014 clinical documents, lab results, and correspondence organised by date and category.",
  facets: [
    "Clinical documents, lab results, and correspondence",
    "Sorted by date and filterable by category",
    "Attachments linked to the source appointment",
    "Visible to anyone granted shared access",
  ],
  badge: "Placeholder",
} as const;

export type MedicalRecordsCopy = typeof MEDICAL_RECORDS_COPY;
