"use client";

/**
 * Release Key Detail Drawer — Trigger (PD-934 / PD-935 / PD-939 §6.1)
 *
 * Thin client wrapper that owns the open / close gate for the Release
 * Key Detail Drawer and renders the single state-agnostic trigger
 * affordance ("Learn about Release Keys") inside the Release Key
 * Status Card body. The trigger is a partial activation of PD-931
 * Recipe B — at v1 the card has exactly **one** focusable descendant
 * (this trigger) where it previously had zero (PD-929 ADR-4
 * deliberately relaxed by exactly one stop here).
 *
 * Why a separate trigger component (vs inlining inside the card):
 *   - Keeps `ReleaseKeyStatusCard.tsx` a server component for the
 *     copy + state-resolver portion (no `useState` leakage), only
 *     hydrating the trigger + drawer subtree.
 *   - Localises the open / close state right next to the trigger
 *     it controls — there is no other consumer that needs to read
 *     `isOpen` (PD-939 §9.1 ADR seam).
 *
 * Telemetry (PD-939 §C.1):
 *   - `release-detail-open` fires once per click on the trigger.
 *     Payload includes `fromState` so analytics can answer *"which
 *     release-readiness state drives the most explainer opens?"*
 *   - `release-detail-close` fires once per close path (×, Escape,
 *     backdrop click). The `Drawer.tsx`'s `onClose` callback
 *     unifies all three paths into a single call.
 *
 * Spec:
 *   - PD-939 §6.1 — single state-agnostic trigger, partial Recipe B.
 *   - PD-939 §6.4 — invariants (touch target, focus ring, single Tab
 *     stop, exactly-once emit semantics).
 *   - PD-939 Appendix A.1 — verbatim trigger label + aria.
 */
import { ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";

import type { ProfileType } from "@/components/family-vault/FamilyProfileCard";
import { trackHeroAction } from "@/lib/profile-detail/hero-telemetry";

import { RELEASE_KEY_DETAIL_COPY } from "./release-key-detail-copy";
import type { VisibleStatusCardStateId } from "./release-key-status-card-copy";
import ReleaseKeyDetailDrawer from "./ReleaseKeyDetailDrawer";

interface ReleaseKeyDetailDrawerTriggerProps {
  /** Stable id of the profile this card belongs to. Used in telemetry. */
  profileId: string;
  /**
   * Profile type denormalisation for telemetry segmentation. Mirrors
   * the `HeroActionContext.profileType` field passed by every other
   * call site in the page-detail family.
   */
  profileType: ProfileType;
  /**
   * The card's resolved state — already computed by
   * `resolveStatusCardState()` upstream. Re-deriving here would
   * duplicate work and risk divergence between the card's badge /
   * accent and the drawer's lens variant.
   */
  lensState: VisibleStatusCardStateId;
}

const { trigger } = RELEASE_KEY_DETAIL_COPY;

export default function ReleaseKeyDetailDrawerTrigger({
  profileId,
  profileType,
  lensState,
}: ReleaseKeyDetailDrawerTriggerProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => {
    setOpen(true);
    trackHeroAction("release-detail-open", {
      profileId,
      profileType,
      fromState: lensState,
    });
  }, [profileId, profileType, lensState]);

  const handleClose = useCallback(() => {
    setOpen(false);
    trackHeroAction("release-detail-close", {
      profileId,
      profileType,
      fromState: lensState,
    });
  }, [profileId, profileType, lensState]);

  return (
    <>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleOpen}
          aria-label={trigger.ariaLabel}
          className="inline-flex min-h-[44px] items-center gap-xs rounded-md px-xs py-xs text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {trigger.label}
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </div>

      <ReleaseKeyDetailDrawer
        open={open}
        onClose={handleClose}
        lensState={lensState}
      />
    </>
  );
}
