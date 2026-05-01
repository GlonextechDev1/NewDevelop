/**
 * Release Key Status Card — Microcopy & Per-State Visual Contract
 *
 * The single source of truth for the Release Key Status Card's strings,
 * per-state badge / accent / icon-hint contract, and the forward-declared
 * `transferPending` state.
 *
 * Spec: docs/usability/pd-932-release-key-status-card-copy.md.
 *
 * Consumed by:
 *   - `ReleaseKeyStatusCard.tsx` (PD-929) — the page-level component.
 *   - `pd-931-release-key-status-card-cross-device-test.md` (forthcoming) —
 *     microcopy-parity assertion.
 *
 * Do NOT re-derive state from `relationship + controlModel` here — the
 * upstream predicate `getReleaseReadinessState()` in
 * `CreateProfileWizard.tsx` is the source of truth (PD-838 §3 24-cell
 * table). The card's `resolveStatusCardState()` (below) is a pure pass-
 * through of `profile.releaseReadinessState`, mapping the upstream
 * `null` to the card-internal `privatelyManaged` state.
 *
 * `transferPending` is forward-declared per PD-932 §2.4. Its
 * `mode: "forward-declared"` marker is the render guard's gate; the
 * card MUST NOT render this state at v1. The visible-state union
 * (`VisibleStatusCardStateId`) excludes it by type.
 */
import type { ReleaseReadinessState } from "@/components/family-vault/release-readiness-copy";
import type { DetailProfile } from "@/lib/profile-detail/types";

/**
 * Card-internal state ids. Five visible at v1 + one forward-declared.
 * The four `ReleaseReadinessState` ids are 1:1 with the upstream union;
 * `privatelyManaged` is new at this surface (the `null` fallback);
 * `transferPending` is forward-declared (PD-932 §2.4).
 */
export type ReleaseKeyStatusCardStateId =
  | ReleaseReadinessState
  | "privatelyManaged"
  | "transferPending";

/**
 * Visible-only union — the return type of `resolveStatusCardState`.
 * Excludes `transferPending` until the upstream mechanism lands.
 */
export type VisibleStatusCardStateId = Exclude<
  ReleaseKeyStatusCardStateId,
  "transferPending"
>;

export const RELEASE_KEY_STATUS_CARD_COPY = {
  // Section heading + subtitle reuse PD-838's reserved intro copy
  // (`RELEASE_READINESS_COPY.intro`). Re-stated here so the card is
  // self-contained for the single-import convenience PD-929 wants.
  // Verbatim parity with the upstream constant is enforced by the
  // PD-931 microcopy-parity scenario.
  section: {
    heading: "Release readiness",
    intro:
      "A quick read on how this profile is currently set up \u2014 and what happens next if anything changes.",
  },
  states: {
    childManaged: {
      badge: "Child managed",
      badgeVariant: "info",
      headline: "You\u2019re managing this profile.",
      explainer:
        "You\u2019re in charge of every record, every share, and every decision on this profile while they grow. Nothing changes hands without your say-so.",
      outlook:
        "You can pick a Release Key or plan a handover whenever the time feels right.",
      iconHint: "Sprout",
      tone: "transition",
      accentToken: "info",
    },
    futureReleaseEligible: {
      badge: "Release Key set",
      badgeVariant: "outline",
      badgeDot: true,
      headline: "A Release Key is set on this profile.",
      explainer:
        "You\u2019ve reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is \u2014 managed by you, with no timer running in the background.",
      outlook:
        "When the moment feels right, you decide how the handover happens. Nothing fires on its own.",
      iconHint: "KeyRound",
      tone: "key-active",
      accentToken: "outline",
    },
    adultTransferPossible: {
      badge: "Handover planned",
      badgeVariant: "trust",
      headline:
        "You\u2019re managing this profile, with a clear path for them to take over.",
      explainer:
        "You\u2019re in charge today, and the profile is set up so the person it belongs to can take it over when they\u2019re ready. The plan stays in the background until you act.",
      outlook:
        "You stay in control of when and how the handover happens \u2014 change the plan or pause it any time.",
      iconHint: "UserCheck",
      tone: "transition",
      accentToken: "trust",
    },
    independentAlready: {
      badge: "Self-managed",
      badgeVariant: "secondary",
      headline: "This profile belongs to you.",
      explainer:
        "You\u2019re already the one in charge. There\u2019s no one to hand it over to \u2014 the profile is yours from end to end.",
      outlook:
        "If your situation ever changes, you can invite a trusted contact or set a Release Key from here.",
      iconHint: "User",
      tone: "self",
      accentToken: "secondary",
    },
    privatelyManaged: {
      badge: "Privately managed",
      badgeVariant: "outline",
      headline: "You\u2019re privately managing this profile.",
      explainer:
        "You\u2019re the only one with access today. Records, history, and shares all stay with you \u2014 nothing is queued for someone else.",
      outlook:
        "You can plan a handover or set a Release Key whenever you want \u2014 for now, the profile is calm and yours.",
      iconHint: "Lock",
      tone: "private",
      accentToken: "muted-foreground",
    },
    transferPending: {
      badge: "Handover in motion",
      badgeVariant: "outline",
      badgeDot: true,
      headline: "A handover is in motion on this profile.",
      explainer:
        "Steps are happening one at a time, and nothing finalises until you confirm. You can pause or step back from the handover whenever you need.",
      outlook:
        "Once every step is confirmed, the profile moves to the person it belongs to \u2014 until then, it\u2019s still yours.",
      iconHint: "Hourglass",
      tone: "pending",
      accentToken: "outline",
      // Forward-declared per PD-932 §2.4 — do NOT render this state at v1.
      // The `VisibleStatusCardStateId` type excludes it; the resolver
      // below cannot return it. When the upstream mechanism lands, the
      // visible union widens and this guard relaxes.
      mode: "forward-declared",
    },
  },
} as const;

/**
 * Public copy type for downstream consumers (tests, QA fixtures).
 */
export type ReleaseKeyStatusCardCopy = typeof RELEASE_KEY_STATUS_CARD_COPY;

/**
 * Pure pass-through state resolver. Maps `DetailProfile.releaseReadinessState`
 * (`null | ReleaseReadinessState`) → card-internal visible state id.
 *
 * Per PD-932 §6.4: the card never re-derives. The upstream predicate
 * (`getReleaseReadinessState()` in `CreateProfileWizard.tsx`) owns the
 * derivation; this function only routes the existing value to a render-able
 * card state.
 *
 * Cannot return `"transferPending"` — that state is forward-declared and
 * gated out of the visible union by type.
 */
export function resolveStatusCardState(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): VisibleStatusCardStateId {
  if (profile.releaseReadinessState === null) return "privatelyManaged";
  return profile.releaseReadinessState;
}
