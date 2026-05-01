"use client";

/**
 * Profile Hero — Quick Actions Cluster (PD-871 + PD-872)
 *
 * The five-action cluster that anchors the bottom half of the hero. Lives
 * in its own client-component module so the identity card (`ProfileHero`)
 * can stay a server component (ADR-1 in PD-864): only the action handlers
 * cross the client boundary.
 *
 * Spec:
 *   - docs/usability/pd-870-profile-hero-copy.md §4 (action specs),
 *     §4.6 (priority hierarchy), §4.7 (responsive layout),
 *     §6 (declarative-stub pattern for `Edit profile`).
 *   - PD-872 acceptance gate (per-profile destination URLs +
 *     telemetry on every tap, including the disabled case).
 *
 * Action priority (1 primary + 1 secondary + 3 tertiaries — same 1+1+3
 * pattern as PD-849's success-state CTAs, extended to five):
 *   - Upload record    -> primary  (Link -> /uploads?profileId=…)
 *   - Add health event -> secondary (Link -> /timeline?profileId=…)
 *   - Request records  -> tertiary (Link -> /requests?profileId=…)
 *   - Share profile    -> tertiary (Link -> /shares?profileId=… OR disabled w/ tooltip)
 *   - Edit profile     -> tertiary (declarative-stub, no v1 route)
 *
 * Per-profile context (PD-872 Phase A):
 *   Every navigating action carries `?profileId={id}&profileName={firstName}`
 *   built by `buildHeroActionHrefs()`. Destination pages can pre-filter
 *   their data to the originating profile and render a "back to profile"
 *   affordance without a second `getProfileById` round-trip.
 *
 * Telemetry (PD-872 Phase B):
 *   Every tap fires `trackHeroAction(...)` — including the disabled-Share
 *   case (`share-profile-blocked`), so we can measure friction with the
 *   guardian-managed restriction. The wrapped onClick fires *before* the
 *   browser starts the navigation, so the breadcrumb is captured even
 *   when the destination loads slowly.
 *
 * Disabled-share rule (§4.4 / §7.2):
 *   profile.profileType === "child"                                       -> disabled
 *   profile.profileType === "care-managed" && readiness === childManaged  -> disabled
 *   otherwise                                                             -> enabled
 *
 * Edit-profile declarative-stub (§6):
 *   Tap shows a 6-second inline `<div role="status">` with the deferral
 *   message. No toast (toasts are reserved for action confirmations);
 *   no modal (would over-stack the page); no `Coming soon` (banned per
 *   PD-864 §6 + PD-870 Appendix A). Re-tapping resets the timer. The
 *   message renders nothing once a future ticket wires the real edit
 *   drawer — no other code in this file changes.
 *
 * Responsive layout (Tailwind `grid` with breakpoint-scoped col-spans):
 *   - mobile (1 col): vertical stack, primary on top.
 *   - tablet (6-col): primary col-span-3 + secondary col-span-3 (row 1),
 *     tertiaries col-span-2 each (row 2 — 3 of them total 6).
 *   - desktop (5-col): all five inline, each col-span-1.
 *
 * Order is fixed across breakpoints; reordering would break user muscle
 * memory across devices.
 */

import {
  CalendarPlus,
  FileSearch,
  type LucideIcon,
  Pencil,
  Share2,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import {
  type HeroActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import { interpolate, PROFILE_HERO_COPY } from "./profile-hero-copy";
import { buildHeroActionHrefs } from "./profile-hero-handlers";

const STUB_MESSAGE_DURATION_MS = 6000;

const COL_CLASS_PRIMARY = "sm:col-span-3 lg:col-span-1";
const COL_CLASS_SECONDARY = "sm:col-span-3 lg:col-span-1";
const COL_CLASS_TERTIARY = "sm:col-span-2 lg:col-span-1";

interface ProfileHeroQuickActionsProps {
  profile: DetailProfile;
}

/**
 * Centralised disabled-share rule. Kept as a free function so the same
 * predicate can be reused by PD-873's QA scenario assertions and (later)
 * by analytics — the predicate becomes the analytics dimension, not a
 * dozen scattered conditionals.
 */
function isShareDisabled(profile: DetailProfile): boolean {
  if (profile.profileType === "child") return true;
  if (
    profile.profileType === "care-managed" &&
    profile.releaseReadinessState === "childManaged"
  ) {
    return true;
  }
  return false;
}

interface ActionLinkProps {
  icon: LucideIcon;
  label: string;
  href: string;
  ariaLabel: string;
  variant: "primary" | "secondary" | "ghost";
  colClass: string;
  onTap: () => void;
}

function ActionLink({
  icon: Icon,
  label,
  href,
  ariaLabel,
  variant,
  colClass,
  onTap,
}: ActionLinkProps) {
  return (
    <Button
      asChild
      variant={variant}
      size="md"
      className={cn("w-full justify-center gap-xs", colClass)}
    >
      <Link
        href={href}
        prefetch={false}
        aria-label={ariaLabel}
        onClick={onTap}
      >
        <Icon size={16} aria-hidden="true" />
        <span>{label}</span>
      </Link>
    </Button>
  );
}

interface ActionStubButtonProps {
  icon: LucideIcon;
  label: string;
  ariaLabel: string;
  onTap: () => void;
  colClass: string;
}

function ActionStubButton({
  icon: Icon,
  label,
  ariaLabel,
  onTap,
  colClass,
}: ActionStubButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="md"
      className={cn("w-full justify-center gap-xs", colClass)}
      onClick={onTap}
      aria-label={ariaLabel}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}

interface ActionDisabledButtonProps {
  icon: LucideIcon;
  label: string;
  ariaLabel: string;
  tooltip: string;
  colClass: string;
  onTap: () => void;
}

/**
 * Renders a focusable but inert button so the tooltip can be reached by
 * keyboard / screen-reader users. We can't use `<Button disabled>` here
 * because the underlying HTML `disabled` attribute removes the button
 * from the focus order entirely, which would hide the disabled-state
 * explanation from anyone not using a pointer. PD-872 may upgrade
 * `title` to a proper tooltip primitive; for v1 native title is enough.
 *
 * The `onTap` still fires (via wrapper `onClick`) so the
 * `share-profile-blocked` telemetry event captures every attempt — but
 * `e.preventDefault()` blocks any default navigation.
 */
function ActionDisabledButton({
  icon: Icon,
  label,
  ariaLabel,
  tooltip,
  colClass,
  onTap,
}: ActionDisabledButtonProps) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={tooltip}
      aria-label={`${ariaLabel} — ${tooltip}`}
      onClick={(e) => {
        e.preventDefault();
        onTap();
      }}
      className={cn(
        buttonVariants({ variant: "ghost", size: "md" }),
        "w-full cursor-not-allowed justify-center gap-xs opacity-60",
        colClass,
      )}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export default function ProfileHeroQuickActions({
  profile,
}: ProfileHeroQuickActionsProps) {
  const [showStub, setShowStub] = useState(false);
  const stubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hrefs = useMemo(() => buildHeroActionHrefs(profile), [profile]);

  const telemetryContext = useMemo(
    () => ({ profileId: profile.id, profileType: profile.profileType }),
    [profile.id, profile.profileType],
  );

  const emit = useCallback(
    (action: HeroActionId) => {
      trackHeroAction(action, telemetryContext);
    },
    [telemetryContext],
  );

  const handleEditProfile = useCallback(() => {
    emit("edit-profile-stub");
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
  const shareDisabled = isShareDisabled(profile);

  return (
    <Card>
      <CardContent>
        <div
          aria-label={`Quick actions for ${profile.firstName}`}
          role="group"
          className="grid grid-cols-1 gap-sm sm:grid-cols-6 lg:grid-cols-5"
        >
          <ActionLink
            icon={Upload}
            label={PROFILE_HERO_COPY.actions.uploadRecord.label}
            ariaLabel={interpolate(
              PROFILE_HERO_COPY.actions.uploadRecord.ariaTemplate,
              vars,
            )}
            href={hrefs.upload}
            variant="primary"
            colClass={COL_CLASS_PRIMARY}
            onTap={() => emit("upload-record")}
          />
          <ActionLink
            icon={CalendarPlus}
            label={PROFILE_HERO_COPY.actions.addHealthEvent.label}
            ariaLabel={interpolate(
              PROFILE_HERO_COPY.actions.addHealthEvent.ariaTemplate,
              vars,
            )}
            href={hrefs.timeline}
            variant="secondary"
            colClass={COL_CLASS_SECONDARY}
            onTap={() => emit("add-health-event")}
          />
          <ActionLink
            icon={FileSearch}
            label={PROFILE_HERO_COPY.actions.requestRecords.label}
            ariaLabel={interpolate(
              PROFILE_HERO_COPY.actions.requestRecords.ariaTemplate,
              vars,
            )}
            href={hrefs.requests}
            variant="ghost"
            colClass={COL_CLASS_TERTIARY}
            onTap={() => emit("request-records")}
          />
          {shareDisabled ? (
            <ActionDisabledButton
              icon={Share2}
              label={PROFILE_HERO_COPY.actions.shareProfile.label}
              ariaLabel={interpolate(
                PROFILE_HERO_COPY.actions.shareProfile.ariaTemplate,
                vars,
              )}
              tooltip={PROFILE_HERO_COPY.actions.shareProfile.disabledTooltip}
              colClass={COL_CLASS_TERTIARY}
              onTap={() => emit("share-profile-blocked")}
            />
          ) : (
            <ActionLink
              icon={Share2}
              label={PROFILE_HERO_COPY.actions.shareProfile.label}
              ariaLabel={interpolate(
                PROFILE_HERO_COPY.actions.shareProfile.ariaTemplate,
                vars,
              )}
              href={hrefs.shares}
              variant="ghost"
              colClass={COL_CLASS_TERTIARY}
              onTap={() => emit("share-profile")}
            />
          )}
          <ActionStubButton
            icon={Pencil}
            label={PROFILE_HERO_COPY.actions.editProfile.label}
            ariaLabel={interpolate(
              PROFILE_HERO_COPY.actions.editProfile.ariaTemplate,
              vars,
            )}
            onTap={handleEditProfile}
            colClass={COL_CLASS_TERTIARY}
          />
        </div>

        {showStub && (
          <div
            role="status"
            className="mt-md rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary"
          >
            {PROFILE_HERO_COPY.actions.editProfile.stubMessage}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export { isShareDisabled };
