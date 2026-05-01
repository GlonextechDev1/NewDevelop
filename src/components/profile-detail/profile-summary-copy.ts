/**
 * Profile Summary Cards — Microcopy Constant (PD-876 / PD-3267)
 *
 * Single source of truth for every string the Profile Context Summary
 * Cards surface renders: the visually-hidden landmark heading, the five
 * card titles, the per-state micro-lines, the ARIA templates, the
 * em-dash placeholder value, the stub messages, and the relative-time
 * format strings.
 *
 * Lives in a sibling module rather than inline in `ProfileSummaryCards.tsx`
 * so PD-877 (cross-device QA) and PD-878 (docs) can import the strings
 * without dragging the cards component into their import graph — the
 * exact same boundary `profile-hero-copy.ts` (PD-870 / PD-871) draws.
 *
 * Spec: docs/usability/pd-876-profile-context-summary-copy.md (Appendix B)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1:
 *   - No exclamation marks (anywhere — including ARIA labels and stubs).
 *   - No emojis.
 *   - Sentence case for titles, micro-lines, and stub messages.
 *   - Present-active register.
 *
 * If you change a string here, update the spec doc's Appendix B in the
 * same change so the QA microcopy-parity scenario keeps passing.
 *
 * Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only
 * need one import for both hero and summary copy concerns. The helper is
 * intentionally shared — a future locale-aware version (possessive
 * suffix rules in non-English locales etc.) only touches one function.
 */
export { interpolate } from "./profile-hero-copy";

export const PROFILE_SUMMARY_COPY = {
  landmark: {
    heading: "Profile summary",
  },
  cards: {
    documents: {
      title: "Documents",
      microLineLive: "On file for {firstName}",
      microLineZero: "Nothing recorded yet",
      ariaTemplateLive: "View {count} documents on file for {firstName}",
      ariaTemplateZero: "Add the first document for {firstName}",
    },
    recentActivity: {
      title: "Recent activity",
      microLineLive: "Last updated {date}",
      microLineZero: "Add details to bring it to life",
      valueZero: "Just created",
      ariaTemplateLive:
        "View recent activity for {firstName}, last updated {date}",
      ariaTemplateZero: "Add details for {firstName}",
    },
    activeMedications: {
      title: "Active medications",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Active medications for {firstName} — not yet tracked",
      stubMessage:
        "Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.",
    },
    linkedProviders: {
      title: "Linked providers",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Linked providers for {firstName} — not yet tracked",
      stubMessage:
        "Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.",
    },
    pendingRequests: {
      title: "Pending requests",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Pending requests for {firstName} — not yet tracked",
    },
  },
  recentActivity: {
    today: "Today",
    daysAgo: "{n} days ago",
    oneWeekAgo: "1 week ago",
    weeksAgo: "{n} weeks ago",
    monthsAgo: "{n} months ago",
    overAYearAgo: "Over a year ago",
  },
} as const;

export type ProfileSummaryCopy = typeof PROFILE_SUMMARY_COPY;
