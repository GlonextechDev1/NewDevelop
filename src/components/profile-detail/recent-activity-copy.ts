/**
 * Recent Activity Panel — Microcopy Constant (PD-915 / PD-918)
 *
 * Single source of truth for every string the page-level Recent
 * Activity panel renders: the panel landmark heading and description,
 * the group ARIA template, and — for each of the four activity
 * streams — the stream label, the empty-state value, the guidance
 * micro-line, and the CTA label + ARIA template.
 *
 * Sibling to `quick-action-strip-copy.ts` (PD-911) and
 * `profile-summary-copy.ts` (PD-876). The panel coexists on the
 * profile detail page below the Quick Action Strip — workflow-
 * adjacent but semantically distinct: the strip initiates, the panel
 * reflects. See PD-915 planning comment for the full split rationale.
 *
 * V1 shape (PD-915 acceptance criterion "profile page feels active
 * and timeline-aware"):
 *   - Four streams — recent uploads, recent requests, recent provider
 *     responses, recent shares — rendered as a single card with four
 *     rows.
 *   - Each row carries an empty-state value in v1 (no live count feed
 *     is wired yet; see PD-3783-class follow-ups). The CTA routes to
 *     the full list so the user is never dead-ended.
 *   - No inline stub-timer pattern here: every stream CTA navigates to
 *     a real destination (unlike `Manage profile` in the strip).
 *
 * Spec: PD-915 acceptance criterion + PD-917 forthcoming usability
 *       doc (Appendix B will copy verbatim from here); PD-919 QA
 *       microcopy-parity scenario asserts byte-for-byte equality with
 *       this module.
 *
 * Tone gates (inherited from PD-870 §1.2 / PD-833 §5 / PD-911 tone
 * audit):
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for labels and CTAs.
 *   - Present-active register; CTA verbs are imperative
 *     ("View all uploads", not "Uploads list").
 *   - Em-dash (U+2014) for clause-joins; curly apostrophes
 *     (U+2019) in possessives (`{firstName}'s`).
 *   - Descriptions are single short phrases — visual scan speed
 *     takes priority over grammatical completeness (matches PD-911
 *     description tone).
 *   - Never use second-person "your" in the clinical register —
 *     the third-person `{firstName}'s` possessive is canonical.
 *
 * If you change a string here, update PD-917's Appendix B in the same
 * change so the QA microcopy-parity scenario (PD-919) keeps passing.
 */

export const RECENT_ACTIVITY_COPY = {
  landmark: {
    heading: "Recent activity",
    description:
      "The latest uploads, requests, provider responses, and shares for {firstName}.",
    groupAriaTemplate: "Recent activity for {firstName}",
  },
  streams: {
    uploads: {
      label: "Uploads",
      emptyValue: "No recent uploads",
      description: "Files added to this profile appear here.",
      cta: "View all uploads",
      ctaAriaTemplate: "View all uploads for {firstName}",
    },
    requests: {
      label: "Requests",
      emptyValue: "No recent requests",
      description: "Record requests you've sent appear here.",
      cta: "View all requests",
      ctaAriaTemplate: "View all record requests for {firstName}",
    },
    providerResponses: {
      label: "Provider responses",
      emptyValue: "No recent provider responses",
      description: "Clinics' replies to record requests land here.",
      cta: "View provider responses",
      ctaAriaTemplate: "View provider responses for {firstName}",
    },
    shares: {
      label: "Shares",
      emptyValue: "No recent shares",
      description:
        "Records shared with trusted contacts show here.",
      cta: "View all shares",
      ctaAriaTemplate: "View all shares for {firstName}",
    },
  },
} as const;

export type RecentActivityCopy = typeof RECENT_ACTIVITY_COPY;
