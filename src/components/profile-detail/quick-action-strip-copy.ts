/**
 * Quick Action Strip — Microcopy Constant (PD-910 / PD-911)
 *
 * Single source of truth for every string the page-level Quick Action
 * Strip renders: the five action labels, the per-action descriptions,
 * the ARIA templates, the group label, and the declarative-stub message
 * for `Manage profile`.
 *
 * Sibling to `profile-hero-copy.ts` (PD-870). The two surfaces coexist
 * on the profile detail page with complementary semantics — the hero
 * cluster is identity-anchored, this strip is workflow-anchored. See
 * PD-910 planning comment for the full semantic-split rationale.
 *
 * Spec: PD-910 acceptance criterion "action strip is visually clear and
 *       reusable" + PD-914 forthcoming usability doc (Appendix B will
 *       copy from here).
 *
 * Tone gates inherited from PD-870 §1.2 / PD-833 §5:
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for action labels.
 *   - Present-active register.
 *   - Em-dash (U+2014) for clause-joins, not hyphens.
 *   - Descriptions are single short phrases, not full sentences —
 *     visual scan speed takes priority over grammatical completeness.
 *
 * If you change a string here, update PD-914's Appendix B in the same
 * change so the QA microcopy-parity scenario (PD-913) keeps passing.
 */

export const QUICK_ACTION_STRIP_COPY = {
  groupAriaTemplate: "Quick actions for {firstName}",
  actions: {
    uploadDocument: {
      label: "Upload document",
      description: "Add a file to this profile",
      ariaTemplate: "Upload a document to {firstName}'s profile",
    },
    addHealthEvent: {
      label: "Add health event",
      description: "Log an appointment or milestone",
      ariaTemplate: "Add a health event to {firstName}'s timeline",
    },
    requestProviderRecords: {
      label: "Request provider records",
      description: "Ask a clinic to send records",
      ariaTemplate: "Request records from a provider for {firstName}",
    },
    shareRecords: {
      label: "Share records",
      description: "Send records to a trusted contact",
      ariaTemplate: "Share {firstName}'s records with a caregiver or provider",
    },
    manageProfile: {
      label: "Manage profile",
      description: "Review settings and permissions",
      ariaTemplate: "Manage settings and access for {firstName}'s profile",
      stubMessage:
        "Profile management is on the way \u2014 settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard.",
    },
  },
} as const;

export type QuickActionStripCopy = typeof QUICK_ACTION_STRIP_COPY;
