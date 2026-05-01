/**
 * Health Timeline Section — Microcopy Constant (PD-902)
 *
 * Single source of truth for every string the Health timeline shell
 * panel renders: the intro paragraph, the four-facet preview list,
 * and the Placeholder badge.
 *
 * Sibling boundary mirrors PD-890's `profile-notes-copy.ts` pattern:
 * QA and doc subtasks import strings without pulling the section
 * component into their module graph.
 *
 * Spec: docs/usability/pd-902-tab-shell-panels-copy.md (§2.2 + Appendix A.2)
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
 *       • No `history` as a synonym for `timeline`.
 *       • No clinical-register words (`diagnosis`, `prognosis`,
 *         `aetiology`, `pathology`) in facet items.
 *       • No `your timeline`.
 *
 * No interpolation sites at v1.
 *
 * If you change a string here, update PD-902 Appendix A.2 in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const HEALTH_TIMELINE_COPY = {
  intro:
    "A timeline lives here \u2014 appointments, milestones, and clinical events in the order they happened.",
  facets: [
    "Appointments, admissions, and milestones",
    "Medication changes and immunisations",
    "Entries anchored to the date they occurred",
    "Context a provider would want at a glance",
  ],
  badge: "Placeholder",
} as const;

export type HealthTimelineCopy = typeof HEALTH_TIMELINE_COPY;
