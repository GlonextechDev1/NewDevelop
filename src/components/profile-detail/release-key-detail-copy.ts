/**
 * Release Key Detail Drawer — Microcopy & Explanatory Content (PD-935 / PD-939)
 *
 * The single source of truth for the Release Key Detail Drawer's
 * strings, the 5-pillar narrative inventory, and the 5-variant
 * state-aware lens.
 *
 * Spec: docs/usability/pd-939-release-key-detail-copy.md
 *       (Appendix A.1 — verbatim copy register).
 *
 * Consumed by:
 *   - `ReleaseKeyDetailDrawer.tsx` — the drawer body component.
 *   - `ReleaseKeyDetailDrawerTrigger.tsx` — the card-side trigger button +
 *     drawer open / close gate (PD-939 §6.1 single state-agnostic trigger).
 *   - `pd-937-release-key-detail-cross-device-test.md` (forthcoming) —
 *     microcopy-parity assertion (Appendix A.1 + Appendix B.1 byte-for-byte).
 *
 * The 5 pillars are profile-agnostic AND state-agnostic — the same
 * paragraphs render regardless of which profile the user is viewing.
 * State-conditional content lives ONLY in `lens.variants` (PD-939 §4.4).
 *
 * The pillar order mirrors PD-934's "Must Explain" bullets 1:1 and is
 * load-bearing — reordering requires synchronised edits to PD-937 +
 * PD-938 + the `RELEASE_KEY_DETAIL_ACTION_IDS` enum (the 5
 * `release-detail-pillar-read-*` ids derive from these slugs).
 *
 * `transferPending` lens variant is forward-declared in PD-939 Appendix
 * B.2 but NOT included here — `VisibleStatusCardStateId` excludes it by
 * type and the resolver cannot return it (PD-932 §2.4 / PD-931 ADR-3).
 *
 * Plain TS module (no `"use client"`) so server components can import
 * the constant for SSR rendering of the static portions if needed
 * later. v1 consumers are all client components, but the module is
 * RSC-safe for forward-compat.
 */
import type { VisibleStatusCardStateId } from "./release-key-status-card-copy";

export const RELEASE_KEY_DETAIL_COPY = {
  trigger: {
    label: "Learn about Release Keys",
    ariaLabel: "Open the Release Key explainer",
  },
  header: {
    title: "What is a Release Key?",
    description:
      "A calm read on what release means \u2014 and what stays the same.",
  },
  intro:
    "A Release Key is the calm, intentional way you hand a profile to the person it belongs to \u2014 on your timing, with no surprises.",
  pillars: [
    {
      id: "whatReleaseMeans",
      headline: "What release means",
      body: "Releasing a profile is the moment you hand its keys to the person it belongs to. Until you choose to use the Release Key, nothing happens \u2014 it sits ready, like a sealed envelope you can open whenever the time feels right.",
      bullets: [
        "Release is a deliberate action, not a date or a deadline.",
        "Setting a Release Key reserves the option; using it transfers the profile.",
        "You decide when the moment is right \u2014 there are no automatic triggers.",
      ],
    },
    {
      id: "whatChangesWhenReleased",
      headline: "What changes when released",
      body: "The profile becomes theirs. They sign in with their own login and become the one in charge of every record, every share, and every decision from that moment on. You step out of the manager role; they step in. Your relationship with the profile changes \u2014 from steward to invited reader, sharer, or contact, depending on what they choose.",
      bullets: [
        "Ownership moves to the person the profile belongs to.",
        "They gain a login of their own and full control of the data.",
        "You remain a trusted contact unless they decide otherwise.",
      ],
    },
    {
      id: "privacy",
      headline: "Privacy implications",
      body: "Privacy moves with the profile. Records you uploaded stay attached to the profile, but who can read them is now their decision. They can keep what is there, share it with new people, or restrict what was once open \u2014 without asking you. You are no longer the gatekeeper, so what was private to you stays private from them only if they choose to keep it that way.",
      bullets: [
        "All existing records and history transfer with the profile.",
        "The new owner controls all sharing decisions going forward.",
        "Your past edits remain attributed in the record history.",
      ],
    },
    {
      id: "continuity",
      headline: "Continuity protection",
      body: "Nothing is wiped, reshuffled, or lost. Health records, timeline events, contacts, notes, photos \u2014 everything you and others added stays exactly where it was, attached to the same profile, in the same order, with the same context. The only thing that changes is who holds the key. The data does not move; only the responsibility does.",
      bullets: [
        "All data stays attached to the profile through release.",
        "History and audit trails are preserved end-to-end.",
        "No re-uploads, re-shares, or re-permissions required.",
      ],
    },
    {
      id: "independence",
      headline: "Future independent login and control",
      body: "Once released, the person whose profile this is signs in as themselves. They can update health information, share records with their own providers, invite their own contacts, set their own privacy preferences, and \u2014 if life circumstances change later \u2014 set a Release Key of their own to plan another handover. The profile becomes a living account in their hands, not a snapshot frozen at the moment of release.",
      bullets: [
        "They get their own login credentials at release.",
        "They can manage every aspect of the profile independently.",
        "If they ever need to plan another handover, the same Release Key concept is available to them.",
      ],
    },
  ],
  lens: {
    title: "What this means for this profile",
    variants: {
      childManaged:
        "You\u2019re managing this profile today, so a Release Key is something you can choose to set whenever you want \u2014 there\u2019s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.",
      futureReleaseEligible:
        "A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is \u2014 managed by you. When the moment feels right, you decide how the handover happens.",
      adultTransferPossible:
        "A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real \u2014 you decide when, and the profile moves to the person it belongs to with everything intact.",
      independentAlready:
        "This profile already belongs to you, so a Release Key isn\u2019t needed today. If your situation changes \u2014 for example, if you want a trusted contact to be ready to take over later \u2014 you can set one whenever you want.",
      privatelyManaged:
        "You\u2019re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it\u2019s time \u2014 for now, the profile stays right where it is, with you.",
    } satisfies Record<VisibleStatusCardStateId, string>,
  },
  trust:
    "Nothing here locks you in. You can plan, pause, change your mind, or walk away \u2014 and until the Release Key is used, the profile stays exactly as it is, with you.",
} as const;

/**
 * Public copy type for downstream consumers (tests, QA fixtures,
 * future per-pillar telemetry payloads).
 */
export type ReleaseKeyDetailCopy = typeof RELEASE_KEY_DETAIL_COPY;

/**
 * Pillar id union — derived from the constant so renaming a pillar id
 * in `RELEASE_KEY_DETAIL_COPY.pillars[].id` flows automatically into
 * the type system (and out into the forward-declared
 * `release-detail-pillar-read-*` telemetry ids that share these slugs).
 */
export type ReleaseKeyDetailPillarId =
  (typeof RELEASE_KEY_DETAIL_COPY)["pillars"][number]["id"];
