/**
 * Release Key Status Card (PD-928 / PD-929)
 *
 * Page-level "signature" status surface that sits between the Profile
 * Context Summary Cards and the Quick Action Strip on the profile
 * detail page. Tells the user, at a glance, who controls this profile
 * today and what's possible later.
 *
 * Five visible state variants, all derived from the upstream
 * `profile.releaseReadinessState` field (a `ReleaseReadinessState | null`)
 * via the pure pass-through `resolveStatusCardState()`:
 *
 *   1. `childManaged`           — *"Child managed"* — child profiles
 *                                  on `managed` / `sharedLater`. Copy is
 *                                  dependent-inclusive (PD-932 §2.2).
 *   2. `futureReleaseEligible`  — *"Release Key set"* — the **signature
 *                                  state** (PD-932 §3.5). Earns its
 *                                  premium accent via badge dot + a
 *                                  saturated left border, no animation.
 *   3. `adultTransferPossible`  — *"Handover planned"* — adult profiles
 *                                  on `independentLater`.
 *   4. `independentAlready`     — *"Self-managed"* — `relationship === "self"`.
 *   5. `privatelyManaged`       — *"Privately managed"* — adult profiles
 *                                  on `managed` / `sharedLater` whose
 *                                  upstream predicate returns `null`.
 *                                  Card-internal state (PD-932 §2.3).
 *
 * Forward-declared sixth state `transferPending` is render-gated — the
 * `VisibleStatusCardStateId` union excludes it by type, so this
 * component cannot render it. When the future release / transfer
 * mechanism ticket lands, the visible union widens and the existing
 * copy + badge variant (already in `RELEASE_KEY_STATUS_CARD_COPY`)
 * activates without a re-spec pass.
 *
 * Sibling surfaces on the same page (composition order top-down):
 *
 *   - `ProfileHero`               (PD-871) — identity header.
 *   - `ProfileSummaryCards`       (PD-876) — current-state summary.
 *   - `ReleaseKeyStatusCard`      (PD-929) — THIS — release-key authority read.
 *   - `QuickActionStrip`          (PD-911) — anytime workflow dispatch.
 *   - `RecentActivityPanel`       (PD-918) — look-back timeline digest.
 *   - `SuggestedNextActionsPanel` (PD-924) — look-forward prompt.
 *   - `<sections>`                          — section stack.
 *
 * The card is a **server component shell** with client triggers at v1
 * (PD-932 §3.4 / §4 + PD-939 §6.1 + PD-940):
 *
 *   - **Primary** focusable — the `Learn about Release Keys` trigger
 *     (PD-935 / PD-939). Optional **second** focusable — the PD-940
 *     “Prepare for independent ownership” link when a transfer story
 *     may apply (hidden for self-managed profiles). Tab order: badge
 *     row, optional transfer link, collapsible, then the strip below.
 *   - No motion. No entrance animation, no hover transform, no
 *     transition on the badge dot. Premium reads as *still*, not
 *     *animated*.
 *   - Telemetry: the drawer trigger emits `release-detail-open` /
 *     `release-detail-close` (`RELEASE_KEY_DETAIL_ACTION_IDS`). The
 *     independent-transfer entry link (PD-940) emits
 *     `independent-transfer-entry-navigate` (`INDEPENDENT_TRANSFER_ACTION_IDS`).
 *     State-scoped per-card events (`release-status-view-*`) remain
 *     forward-declared in `hero-telemetry.ts` with no emitters.
 *
 * Spec:
 *   - PD-932 — microcopy & guidance
 *     (`docs/usability/pd-932-release-key-status-card-copy.md`).
 *   - PD-930 — implementation reference / close-out (forthcoming).
 *   - PD-931 — cross-device QA (forthcoming).
 *   - PD-933 — accessibility & usability review (forthcoming).
 *   - PD-939 — Release Key Detail Drawer microcopy + trigger contract
 *     (`docs/usability/pd-939-release-key-detail-copy.md`).
 *   - PD-935 — drawer + trigger implementation (this PR).
 */
import type { ComponentProps } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import {
  shouldShowIndependentTransferEntry,
} from "./independent-transfer-copy";
import IndependentTransferEntryLink from "./IndependentTransferEntryLink";
import {
  RELEASE_KEY_STATUS_CARD_COPY,
  resolveStatusCardState,
  type VisibleStatusCardStateId,
} from "./release-key-status-card-copy";
import ReleaseKeyDetailDrawerTrigger from "./ReleaseKeyDetailDrawerTrigger";

interface ReleaseKeyStatusCardProps {
  profile: DetailProfile;
}

/**
 * Per-state visual treatment. Indexed by visible state id (not by
 * `accentToken` from the copy constant) so the implementation owns
 * the rendered class string while the copy constant owns the
 * documentary metadata. Either layer can evolve independently:
 *
 *   - Copy constant changes a `tone` / `accentToken` → no render
 *     change unless the implementation's map lookup updates.
 *   - Implementation rebalances Tailwind classes → no copy change.
 *
 * `futureReleaseEligible` is the premium-glow state per PD-932 §3.5
 * — it gets a more saturated left border and the only `outlookClass`
 * variant that uses `text-foreground-secondary` instead of
 * `text-muted-foreground`. The other four states share a calm
 * outlook treatment.
 */
const STATE_VISUAL: Record<
  VisibleStatusCardStateId,
  {
    accent: string;
    outlookClass: string;
  }
> = {
  childManaged: {
    accent: "border-l-4 border-l-primary/70",
    outlookClass: "italic text-muted-foreground",
  },
  futureReleaseEligible: {
    accent: "border-l-4 border-l-primary",
    outlookClass: "italic text-foreground-secondary",
  },
  adultTransferPossible: {
    accent: "border-l-4 border-l-trust/70",
    outlookClass: "italic text-muted-foreground",
  },
  independentAlready: {
    accent: "border-l-4 border-l-secondary/70",
    outlookClass: "italic text-muted-foreground",
  },
  privatelyManaged: {
    accent: "border-l-4 border-l-muted-foreground/40",
    outlookClass: "italic text-muted-foreground",
  },
};

type BadgeVariant = ComponentProps<typeof Badge>["variant"];

export default function ReleaseKeyStatusCard({
  profile,
}: ReleaseKeyStatusCardProps) {
  const stateId = resolveStatusCardState(profile);
  const state = RELEASE_KEY_STATUS_CARD_COPY.states[stateId];
  const visual = STATE_VISUAL[stateId];

  const { section } = RELEASE_KEY_STATUS_CARD_COPY;
  const badgeDot = "badgeDot" in state && state.badgeDot === true;
  const badgeVariant = state.badgeVariant as BadgeVariant;

  return (
    <section
      aria-labelledby="release-key-status-heading"
      className="flex flex-col gap-sm"
    >
      <h2
        id="release-key-status-heading"
        className="text-sm font-semibold text-foreground sm:text-base"
      >
        {section.heading}
      </h2>

      <Card
        data-state={stateId}
        className={cn(visual.accent)}
      >
        <CardContent className="flex flex-col gap-sm p-lg">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <Badge variant={badgeVariant} dot={badgeDot}>
              {state.badge}
            </Badge>
            <ReleaseKeyDetailDrawerTrigger
              profileId={profile.id}
              profileType={profile.profileType}
              lensState={stateId}
            />
          </div>
          <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
            {state.headline}
          </h3>
          {shouldShowIndependentTransferEntry(profile) && (
            <IndependentTransferEntryLink
              profileId={profile.id}
              profileType={profile.profileType}
              statusCardState={stateId}
            />
          )}
          <CollapsibleSection
            title="Why this matters"
            triggerLabel="Why this matters"
            tone="subtle"
            className="mt-tight"
          >
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {state.explainer}
            </p>
            <p className={cn("mt-sm text-xs leading-relaxed", visual.outlookClass)}>
              {state.outlook}
            </p>
          </CollapsibleSection>
        </CardContent>
      </Card>
    </section>
  );
}
