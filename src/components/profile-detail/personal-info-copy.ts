/**
 * Personal Information Section — Microcopy Constant (PD-883 / PD-882)
 *
 * Single source of truth for every string the Personal Information
 * section surface renders: per-field labels, micro-lines for the empty
 * branches, ARIA templates, the em-dash placeholder for the
 * Optional identifiers row, the gender display map, the stub message,
 * and the defensive-empty fallback strings.
 *
 * Lives in a sibling module rather than inline in
 * `PersonalInformationSection.tsx` so PD-881 (cross-device QA) and
 * PD-884 (implementation docs) can import the strings without dragging
 * the section component into their import graph — the same boundary
 * `profile-hero-copy.ts` (PD-871) and `profile-summary-copy.ts`
 * (PD-3267) already established.
 *
 * Spec: docs/usability/pd-883-personal-info-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4:
 *   - No exclamation marks (anywhere — including ARIA labels and stubs).
 *   - No emojis.
 *   - Sentence case for labels, micro-lines, and stub messages.
 *   - Present-active register.
 *
 * If you change a string here, update the spec doc's Appendix A in the
 * same change so the QA microcopy-parity scenario keeps passing.
 *
 * Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only
 * need one import for both hero and section copy concerns. The helper is
 * intentionally shared — a future locale-aware version only touches one
 * function.
 */
export { interpolate } from "./profile-hero-copy";

export const PERSONAL_INFO_COPY = {
  fields: {
    name: {
      label: "Name",
      ariaTemplate: "Name: {value}",
    },
    dob: {
      label: "Date of birth",
      ariaTemplateLive: "Date of birth: {value}",
      microLineEmpty: "Not yet recorded",
      ariaTemplateEmpty: "Date of birth not yet recorded for {firstName}",
    },
    gender: {
      label: "Gender",
      ariaTemplateLive: "Gender: {value}",
      microLineEmpty: "Not recorded",
      ariaTemplateEmpty: "Gender not recorded for {firstName}",
    },
    relationship: {
      label: "Relationship",
      ariaTemplate: "Relationship: {value}",
    },
    optionalIdentifiers: {
      label: "Optional identifiers",
      placeholderValue: "—",
      microLine: "Not yet tracked",
      ariaTemplate:
        "Optional identifiers for {firstName} — not yet tracked",
      stubMessage:
        "Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.",
    },
  },
  gender: {
    female: "Female",
    male: "Male",
    "non-binary": "Non-binary",
    "prefer-not-to-say": "Prefer not to say",
  },
  defensiveEmpty: {
    value: "—",
    microLine: "Not yet recorded",
  },
} as const;

export type PersonalInfoCopy = typeof PERSONAL_INFO_COPY;
