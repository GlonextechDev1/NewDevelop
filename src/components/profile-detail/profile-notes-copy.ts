/**
 * Profile Notes Section — Microcopy Constant (PD-890 / PD-3837)
 *
 * Single source of truth for every string the Profile Notes section
 * renders: the intro paragraph, the four-facet preview list, and the
 * Placeholder badge.
 *
 * Lives in a sibling module rather than inline in
 * `ProfileNotesSection.tsx` so PD-891 (cross-device QA) and PD-892
 * (implementation docs) can import the strings without dragging the
 * section component into their import graph — the same boundary
 * `profile-hero-copy.ts` (PD-871), `profile-summary-copy.ts`
 * (PD-3267), `personal-info-copy.ts` (PD-883), and
 * `health-basics-copy.ts` (PD-887) already established.
 *
 * Spec: docs/usability/pd-890-profile-notes-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4:
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for the intro sentence, facet items, and badge
 *     (which is rendered in uppercase chrome, but the source string is
 *     sentence case).
 *   - Uppercase reserved for the `Placeholder` badge's typographic
 *     chrome only — the source string is `Placeholder` (capital P,
 *     rest lowercase); the uppercase rendering is CSS.
 *   - No terminal punctuation on facet list items.
 *   - Present-active register; descriptive, never addressing the user.
 *   - No "your" anywhere in the section's UI strings.
 *   - No imperative verbs anywhere in the section's UI strings.
 *   - No "placeholder" (lowercase) as a body word — the badge is the
 *     only surface where the word appears.
 *
 * No interpolation sites at v1 (no `{firstName}`, no `{profileType}`).
 *
 * If you change a string here, update PD-890 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const PROFILE_NOTES_COPY = {
  intro:
    "Notes live here \u2014 a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.",
  facets: [
    "Family notes, reminders, and instructions",
    "Caregiver observations and updates",
    "Details that don\u2019t fit in a clinical field",
    "Context that matters between appointments",
  ],
  badge: "Placeholder",
} as const;

export type ProfileNotesCopy = typeof PROFILE_NOTES_COPY;
