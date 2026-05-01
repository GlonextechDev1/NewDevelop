/**
 * Health Basics Section — Microcopy Constant (PD-887 / PD-3783)
 *
 * Single source of truth for every string the Health Basics section
 * surface renders: per-field labels, facet labels for the primary
 * provider's phone / email, the three-branch empty-state micro-lines
 * (Live / Live-zero / Absent), ARIA templates, the Insurance
 * placeholder value + `Placeholder` badge, the Insurance tap-stub
 * message, and the defensive-empty fallback strings.
 *
 * Lives in a sibling module rather than inline in
 * `HealthBasicsSection.tsx` so PD-888 (cross-device QA) and PD-886
 * (implementation docs) can import the strings without dragging the
 * section component into their import graph — the same boundary
 * `profile-hero-copy.ts` (PD-871), `profile-summary-copy.ts`
 * (PD-3267), and `personal-info-copy.ts` (PD-883) already established.
 *
 * Spec: docs/usability/pd-887-health-basics-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4:
 *   - No exclamation marks (anywhere — including ARIA labels and stubs).
 *   - No emojis.
 *   - Sentence case for labels, facet labels, micro-lines, and stub
 *     messages. Uppercase reserved for the `Placeholder` badge only.
 *   - No terminal punctuation on labels, facet labels, or micro-lines.
 *   - Present-active register; descriptive, never addressing the user.
 *   - No "your" in clinical-facing prose; no imperative verbs; no
 *     `Unknown` as a UI micro-line.
 *
 * If you change a string here, update the spec doc's Appendix A in the
 * same change so the QA microcopy-parity sweep keeps passing.
 *
 * Re-exports `interpolate` from `profile-hero-copy.ts` so consumers
 * only need one import for both hero and health-basics copy concerns.
 */
export { interpolate } from "./profile-hero-copy";

export const HEALTH_BASICS_COPY = {
  fields: {
    allergies: {
      label: "Allergies",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Allergies: {value}",
      ariaTemplateLiveZero: "No allergies recorded for {firstName}",
      ariaTemplateAbsent: "Allergies not yet recorded for {firstName}",
    },
    conditions: {
      label: "Conditions",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Conditions: {value}",
      ariaTemplateLiveZero: "No conditions recorded for {firstName}",
      ariaTemplateAbsent: "Conditions not yet recorded for {firstName}",
    },
    medications: {
      label: "Medications",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Medications: {value}",
      ariaTemplateLiveZero: "No medications recorded for {firstName}",
      ariaTemplateAbsent: "Medications not yet recorded for {firstName}",
    },
    primaryProvider: {
      label: "Primary provider",
      facetPhone: "Phone",
      facetEmail: "Email",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Primary provider: {value}",
      ariaTemplateAbsent:
        "Primary provider not yet recorded for {firstName}",
    },
    insurance: {
      label: "Insurance",
      placeholderValue: "\u2014",
      microLine: "Not yet on file",
      badge: "Placeholder",
      ariaTemplate:
        "Insurance for {firstName} \u2014 not yet on file, placeholder",
      stubMessage:
        "Insurance details (plan, member ID, group number) will live here once we model them. {firstName}\u2019s insurance isn\u2019t on file yet.",
    },
  },
  defensiveEmpty: {
    value: "\u2014",
    microLine: "Not yet recorded",
  },
} as const;

export type HealthBasicsCopy = typeof HEALTH_BASICS_COPY;
