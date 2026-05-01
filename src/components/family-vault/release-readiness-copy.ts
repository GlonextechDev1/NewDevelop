/**
 * Release Readiness — Shared Copy Table
 *
 * Single source of truth for the four release-readiness states' badge,
 * summary, description, icon hint, and badge variants. Lives outside
 * `CreateProfileWizard.tsx` (a `"use client"` module) so server
 * components — notably `ProfileHero` — can read it without crossing the
 * RSC boundary, which mangles nested-`as const` proxy access.
 *
 * Background: when a server component imports a value from a
 * `"use client"` module, Next.js may surface a client-reference proxy
 * whose nested keys (here, `.states.<key>`) resolve to `undefined`
 * server-side. Keeping pure data tables in a non-`"use client"` file
 * sidesteps that footgun and is also good hygiene.
 *
 * Re-exported from `CreateProfileWizard.tsx` for back-compat. New
 * consumers SHOULD import from this module directly.
 *
 * Spec context: PD-833 / PD-838 / PD-845 release-readiness microcopy.
 */

/**
 * Per-state copy + icon-hint contract. Keys MUST stay aligned with
 * `ReleaseReadinessState` and with downstream surfaces (review badge,
 * profile hero pill, future dashboard card).
 */
export const RELEASE_READINESS_COPY = {
  states: {
    childManaged: {
      badge: "Child managed",
      summary: "Managed while they grow",
      description:
        "You're managing this profile while they grow. You'll stay in charge until you decide the time is right to change that.",
      iconHint: "Sprout",
      badgeVariant: "info",
    },
    futureReleaseEligible: {
      badge: "Release Key set",
      summary: "Release Key ready",
      description:
        "You've set a Release Key on this profile. It stays with you until you choose to hand it over \u2014 nothing runs on a timer.",
      iconHint: "KeyRound",
      badgeVariant: "outline",
      badgeDot: true,
    },
    adultTransferPossible: {
      badge: "Handover planned",
      summary: "Handover planned",
      description:
        "You're managing this profile today, with a clear path for them to take over when they're ready.",
      iconHint: "UserCheck",
      badgeVariant: "trust",
    },
    independentAlready: {
      badge: "Self-managed",
      summary: "Self-managed",
      description:
        "This profile belongs to you. You're already the one in charge \u2014 no handover needed.",
      iconHint: "User",
      badgeVariant: "secondary",
    },
  },
  /**
   * Reserved for future surfaces that introduce the concept to a
   * first-time viewer (dashboard card, detail page). Not rendered in v1.
   */
  intro: {
    label: "Release readiness",
    helper:
      "A quick read on how this profile is currently set up \u2014 and what happens next if anything changes.",
  },
} as const;

/**
 * The four valid release-readiness states. Equivalent to
 * `keyof typeof RELEASE_READINESS_COPY.states` but exported as a named
 * type so consumers don't have to re-derive it.
 */
export type ReleaseReadinessState = keyof typeof RELEASE_READINESS_COPY.states;

/**
 * Advisory icon hint — the concrete `lucide-react` component is bound
 * inside `CreateProfileWizard.tsx`. Kept here so any future surface
 * that wants its own icon mapping has the union to work against.
 */
export type ReleaseReadinessIconHint =
  (typeof RELEASE_READINESS_COPY)["states"][ReleaseReadinessState]["iconHint"];
