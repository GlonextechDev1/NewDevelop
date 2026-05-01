/**
 * Independent transfer — copy module (PD-940 / PD-945)
 *
 * Placeholder screen for a future "transfer to independent profile" flow.
 * All strings, aria labels, and gating text live here — no live backend in v1.
 */
import { resolveStatusCardState } from "@/components/profile-detail/release-key-status-card-copy";
import type { DetailProfile } from "@/lib/profile-detail/types";

export const INDEPENDENT_TRANSFER_COPY = {
  kicker: "Health vault",
  pageTitle: "Prepare for independent ownership",
  /** Profile overview / release card — navigates to this placeholder route. */
  entryLinkLabel: "Prepare for independent ownership",
  /** H1 is pageTitle; use description as supporting line under PageShell. */
  description: {
    placeholder:
      "Review what a future transition could look like. The full handover experience is not available yet \u2014 this page is a calm place to read and plan.",
    notApplicable:
      "This screen is for profiles where a guardian-led handover may apply. Your profile is already self-managed.",
  },
  eyebrow: "Future transition",
  /** Hero card title (display; PageShell h1 uses pageTitle). */
  heroTitle: "Independent ownership, on your timeline",
  body: {
    childManaged:
      "While you are managing this profile, you can use this space to think through how independence might work later. Nothing here starts a transfer or notifies anyone.",
    futureReleaseEligible:
      "A Release Key is part of the picture; an independent handover is a separate step. When the full setup is available, you will be able to start it from here. For now, this is read-only planning.",
    adultTransferPossible:
      "The profile is set up so the person it belongs to can take over when the time is right. When we ship the full workflow, you will start the formal setup from this screen. Today, only planning copy appears below.",
    privatelyManaged:
      "You are the only one with access today. If you later plan a handover or a Release Key path, a fuller setup will live here. Right now, nothing in this app starts that process.",
  },
  primaryCta: "Start transfer setup",
  /** Shown with disabled primary (placeholder). */
  primaryCtaHelper:
    "This action will be available when the handover experience is ready. It does not do anything today.",
  secondaryNote:
    "Questions about Release Keys and timing still belong in the Release readiness card on the profile overview \u2014 or talk to your care team for clinical decisions.",
  comingSoon: "Coming in a later release",
  /** Short line under the hero in placeholder mode (aria-friendly). */
  stubAnnouncement:
    "Transfer setup is not available yet. This page is a preview of where that workflow will begin.",
  notApplicable: {
    title: "Not needed for this profile",
    body: "You are already operating as the independent person on this profile. A guardian-to-independent transfer is not part of the story here.",
    backCta: "Back to profile overview",
  },
  aria: {
    page: "Prepare for independent ownership. Placeholder; transfer setup is not available yet.",
    notApplicablePage:
      "Independent transfer is not applicable; this profile is already self-managed.",
    primaryCtaDisabled: "Start transfer setup; unavailable until the feature is released",
    liveRegion: "Status: transfer setup is not available in this app version",
  },
} as const;

export type IndependentTransferPageVariant = "placeholder" | "notApplicable";

/**
 * v1: only `independentAlready` is treated as "this screen is not for you".
 * `null` → privatelyManaged and still shows the placeholder.
 */
export function getIndependentTransferVariant(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): IndependentTransferPageVariant {
  if (profile.releaseReadinessState === "independentAlready") {
    return "notApplicable";
  }
  return "placeholder";
}

/** `true` when the Release Key Status Card may show the entry link to this route. */
export function shouldShowIndependentTransferEntry(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): boolean {
  return getIndependentTransferVariant(profile) === "placeholder";
}

/**
 * Resolves the body paragraph for the placeholder hero from the same state
 * the Release Key status card would show (including `null` → privatelyManaged).
 * Call only when `getIndependentTransferVariant(profile) === "placeholder"`.
 */
export function getIndependentTransferPlaceholderBody(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): string {
  if (profile.releaseReadinessState === "independentAlready") {
    throw new Error(
      "getIndependentTransferPlaceholderBody: not defined for self-managed (independentAlready) profiles",
    );
  }

  const cardState = resolveStatusCardState(profile);
  switch (cardState) {
    case "childManaged":
      return INDEPENDENT_TRANSFER_COPY.body.childManaged;
    case "futureReleaseEligible":
      return INDEPENDENT_TRANSFER_COPY.body.futureReleaseEligible;
    case "adultTransferPossible":
      return INDEPENDENT_TRANSFER_COPY.body.adultTransferPossible;
    case "privatelyManaged":
    case "independentAlready":
      return INDEPENDENT_TRANSFER_COPY.body.privatelyManaged;
    default: {
      const _e: never = cardState;
      return _e;
    }
  }
}
