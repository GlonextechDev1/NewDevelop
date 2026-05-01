"use client";

/**
 * Quick Action Strip (PD-910 / PD-911)
 *
 * Page-level, workflow-anchored action dispatcher for the profile
 * detail page. Sibling to `ProfileHeroQuickActions` (PD-871) but with
 * complementary semantics — see PD-910's planning comment:
 *
 *   - Hero  = identity-anchored ("actions for [name]", inside the
 *             identity card, visually subordinate to the name/avatar).
 *   - Strip = workflow-anchored (standalone dispatcher, visually
 *             prominent, optimised for task-initiation).
 *
 * The two surfaces share 3 destinations (`/uploads`, `/timeline`,
 * `/requests`) but with different analytics intent (distinguished via
 * separate telemetry enums — `HERO_ACTION_IDS` vs
 * `QUICK_ACTION_STRIP_ACTION_IDS`) and different entry pressure.
 *
 * Five actions:
 *
 *   | Tile                        | Type       | v1 destination           |
 *   |-----------------------------|------------|--------------------------|
 *   | Upload document             | navigate   | `/uploads?…`             |
 *   | Add health event            | navigate   | `/timeline?…`            |
 *   | Request provider records    | navigate   | `/requests?…`            |
 *   | Share records               | navigate   | `/shares?…&mode=records` |
 *   | Manage profile              | stub       | 6-second inline message  |
 *
 * Reusability (PD-910 acceptance criterion):
 *   - Closed prop surface `{ profile: DetailProfile }`. No registry
 *     dependency, no page-layout assumptions.
 *   - Reads only `profile.id` + `profile.firstName` (+ indirectly
 *     `profile.profileType` via `buildQuickActionStripHrefs` — unused
 *     in v1 but preserved for future per-type disablements).
 *   - Drop-in ready for embedding in family-vault grid / share-page
 *     breadcrumb bar / provider portal without shape changes.
 *
 * Responsive layout:
 *   - Mobile (<640px): horizontally-scrollable pill row. Each tile has
 *     `shrink-0` and a fixed min-width; the row has `overflow-x-auto`.
 *     First tile leads, rest scroll in; no chevron affordance (native
 *     scroll cue is sufficient per modern mobile conventions).
 *   - Tablet + (≥640px): 5-column equal-width grid inside a single
 *     card body. Tiles are ghost-variant buttons with icon above label
 *     above description.
 *
 * Each tile min-target: 44×44 CSS pixels (WCAG 2.5.5 at AA). Focus ring
 * is the same `focus-visible:ring` primitive used by the hero cluster
 * (inherited via `Button` / `buttonVariants`).
 *
 * Manage-profile stub (same pattern as hero's Edit profile, PD-870 §6):
 *   Tap shows a 6-second inline `<div role="status">` with the
 *   deferral message. No toast, no modal, no "Coming soon" (banned by
 *   PD-864 §6 + PD-870 Appendix A). Re-tapping resets the timer.
 *   Renders nothing once a future ticket wires the real management
 *   surface — no other code in this file changes.
 *
 * Telemetry (PD-911 Phase B):
 *   Every tap fires `trackHeroAction(...)` with a
 *   `QuickActionStripActionId`. The strip's 5 action ids are
 *   prefixed `strip-…` so analytics can differentiate from the hero's
 *   sibling ids (`upload-record`, `add-health-event`, …). The wrapped
 *   `onClick` fires *before* the browser starts the navigation, so the
 *   breadcrumb is captured even when the destination loads slowly.
 */

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import CollapsibleSection from "@/components/ui/CollapsibleSection";
import {
  type QuickActionStripActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import { interpolate } from "./profile-hero-copy";
import { QUICK_ACTION_STRIP_COPY } from "./quick-action-strip-copy";
import { buildQuickActionStripHrefs } from "./quick-action-strip-handlers";

const STUB_MESSAGE_DURATION_MS = 6000;

/**
 * Shared tile sizing. `min-w-[9.5rem]` keeps the mobile horizontal-
 * scroll tiles wide enough to display their 2-line label+description
 * without wrapping the label; `w-full` on ≥sm collapses the minimum
 * once the grid takes over.
 */
const TILE_BASE_CLASS = cn(
  "group flex min-h-10 min-w-[7.25rem] shrink-0 flex-col items-stretch justify-center gap-0.5",
  "rounded-md border border-border/50 bg-card/80 px-2.5 py-2 text-left",
  "transition-colors duration-150",
  "hover:border-border hover:bg-card",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "sm:min-w-0 sm:w-full",
);

const TILE_LABEL_CLASS = "text-xs font-medium leading-tight text-foreground sm:text-sm";
const TILE_DESCRIPTION_CLASS = cn(
  "text-[0.65rem] leading-snug text-foreground-secondary sm:text-xs",
  "opacity-0 transition-opacity duration-200",
  "group-hover:opacity-100 group-focus-within:opacity-100",
);

interface QuickActionStripProps {
  profile: DetailProfile;
}

interface TileLinkProps {
  label: string;
  description: string;
  href: string;
  ariaLabel: string;
  onTap: () => void;
}

function TileLink({
  label,
  description,
  href,
  ariaLabel,
  onTap,
}: TileLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      aria-label={ariaLabel}
      onClick={onTap}
      className={TILE_BASE_CLASS}
    >
      <span className={TILE_LABEL_CLASS}>{label}</span>
      <span aria-hidden="true" className={TILE_DESCRIPTION_CLASS}>
        {description}
      </span>
    </Link>
  );
}

interface TileStubButtonProps {
  label: string;
  description: string;
  ariaLabel: string;
  onTap: () => void;
}

function TileStubButton({
  label,
  description,
  ariaLabel,
  onTap,
}: TileStubButtonProps) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={ariaLabel}
      className={TILE_BASE_CLASS}
    >
      <span className={TILE_LABEL_CLASS}>{label}</span>
      <span aria-hidden="true" className={TILE_DESCRIPTION_CLASS}>
        {description}
      </span>
    </button>
  );
}

export default function QuickActionStrip({ profile }: QuickActionStripProps) {
  const [showStub, setShowStub] = useState(false);
  const stubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hrefs = useMemo(
    () => buildQuickActionStripHrefs(profile),
    [profile],
  );

  const telemetryContext = useMemo(
    () => ({ profileId: profile.id, profileType: profile.profileType }),
    [profile.id, profile.profileType],
  );

  const emit = useCallback(
    (action: QuickActionStripActionId) => {
      trackHeroAction(action, telemetryContext);
    },
    [telemetryContext],
  );

  const handleManageProfile = useCallback(() => {
    emit("strip-manage-profile-stub");
    if (stubTimerRef.current) {
      clearTimeout(stubTimerRef.current);
    }
    setShowStub(true);
    stubTimerRef.current = setTimeout(
      () => setShowStub(false),
      STUB_MESSAGE_DURATION_MS,
    );
  }, [emit]);

  useEffect(() => {
    return () => {
      if (stubTimerRef.current) {
        clearTimeout(stubTimerRef.current);
      }
    };
  }, []);

  const vars = { firstName: profile.firstName };
  const groupLabel = interpolate(
    QUICK_ACTION_STRIP_COPY.groupAriaTemplate,
    vars,
  );

  const copy = QUICK_ACTION_STRIP_COPY.actions;

  return (
    <CollapsibleSection
      title="Quick actions"
      triggerLabel="Quick actions"
      hint="Uploads, timeline, record requests, sharing, and profile settings"
      defaultOpen={false}
      showMoreLabel
      compact
      tone="card"
    >
      <div
        role="group"
        aria-label={groupLabel}
        className={cn(
          "flex gap-2 overflow-x-auto pb-0.5",
          "[-ms-overflow-style:none] [scrollbar-width:none]",
          "[&::-webkit-scrollbar]:hidden",
          "sm:grid sm:grid-cols-2 sm:overflow-visible",
          "md:grid-cols-3 lg:grid-cols-5",
        )}
      >
        <TileLink
          label={copy.uploadDocument.label}
          description={copy.uploadDocument.description}
          ariaLabel={interpolate(copy.uploadDocument.ariaTemplate, vars)}
          href={hrefs.upload}
          onTap={() => emit("strip-upload-document")}
        />
        <TileLink
          label={copy.addHealthEvent.label}
          description={copy.addHealthEvent.description}
          ariaLabel={interpolate(copy.addHealthEvent.ariaTemplate, vars)}
          href={hrefs.timeline}
          onTap={() => emit("strip-add-health-event")}
        />
        <TileLink
          label={copy.requestProviderRecords.label}
          description={copy.requestProviderRecords.description}
          ariaLabel={interpolate(
            copy.requestProviderRecords.ariaTemplate,
            vars,
          )}
          href={hrefs.requests}
          onTap={() => emit("strip-request-provider-records")}
        />
        <TileLink
          label={copy.shareRecords.label}
          description={copy.shareRecords.description}
          ariaLabel={interpolate(copy.shareRecords.ariaTemplate, vars)}
          href={hrefs.shareRecords}
          onTap={() => emit("strip-share-records")}
        />
        <TileStubButton
          label={copy.manageProfile.label}
          description={copy.manageProfile.description}
          ariaLabel={interpolate(copy.manageProfile.ariaTemplate, vars)}
          onTap={handleManageProfile}
        />
      </div>

      {showStub && (
        <div
          role="status"
          className="mt-3 rounded-lg border border-border bg-teal-pale/40 px-3 py-2 text-sm text-foreground-secondary"
        >
          {copy.manageProfile.stubMessage}
        </div>
      )}
    </CollapsibleSection>
  );
}
