"use client";

/**
 * Profile Context Summary Cards (PD-876 / PD-3267)
 *
 * The five-card "what's in this profile right now?" summary strip that
 * lives between the Profile Hero (PD-869 subtree) and the section stack
 * (PD-864 ADR-3). Visually composed as one row at desktop, 2-up at
 * tablet, 1-up at mobile.
 *
 * Spec: docs/usability/pd-876-profile-context-summary-copy.md
 *       (§2 surface shape, §3 per-card spec, §4 tone, §5 placeholder
 *        pattern, §6 telemetry, §7.1 acceptance gate)
 *
 * Composition (PD-876 §2.1 — Option B surface shape):
 *   <ProfileSummaryCards>
 *     <section aria-labelledby="profile-summary-heading">
 *       <h2 sr-only>Profile summary</h2>
 *       <div grid> {5 cards} </div>
 *       <div role="status">{shared stub-message slot}</div>
 *     </section>
 *   </ProfileSummaryCards>
 *
 * Why a single client component (rather than a server parent + a thin
 * client island for the stub timer):
 *   - Two of the five cards (Active medications, Linked providers) own
 *     interactive stub-message state. Splitting the row into "server
 *     parent renders 3 navigating cards / client child renders 2 stub
 *     cards" would force a layout-grid hand-off across the server /
 *     client boundary, breaking the equal-column visual contract.
 *   - Mirrors `ProfileHeroQuickActions.tsx`'s decision (PD-871) — the
 *     hero's identity card is a server component, the five-action
 *     cluster is a single client component.
 *
 * Card states (PD-876 §3.1):
 *   - Live              : has real data → `<Link>`, default chrome.
 *   - Live, zero        : real data, count 0 → `<Link>`, default chrome,
 *                          softer micro-line + zero-state ARIA.
 *   - Placeholder       : no v1 data source → `<button>`, muted chrome,
 *                          em-dash value, inline 6-s stub message on tap.
 *   - Placeholder (nav) : no v1 count, but the destination route exists
 *                          (Pending requests only) → `<Link>`, muted
 *                          chrome, em-dash value, no stub message.
 *
 * Placeholder pattern (PD-876 §5):
 *   - Em-dash `—` (U+2014) is the only acceptable placeholder value.
 *   - Stub messages share **one slot** at the cluster level so the page
 *     geometry stays stable (re-tap resets timer; tapping a different
 *     stub card replaces the message).
 *
 * Telemetry (PD-876 §6 — Shape B):
 *   - Every tap fires `trackHeroAction(...)` with one of the 5 ids in
 *     `SUMMARY_CARD_ACTION_IDS`. Same `{action, profileId, profileType,
 *      at}` payload shape as the hero events. Synchronous: fires before
 *     navigation so the breadcrumb is captured even when the destination
 *     loads slowly.
 */

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Card, CardContent } from "@/components/ui/Card";
import {
  type SummaryCardActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import {
  formatLastUpdatedDate,
  formatRelativeTime,
} from "./format-relative-time";
import {
  interpolate,
  PROFILE_SUMMARY_COPY,
} from "./profile-summary-copy";
import { buildSummaryHrefs } from "./profile-summary-handlers";

const STUB_MESSAGE_DURATION_MS = 6000;

/**
 * Mock document counts per canonical seed id (PD-876 §1.3 + §3.2).
 *
 * Replaces a real `useProfileDocumentCount(profileId)` query for v1.
 * Synthesized profiles (any id not in this map) fall through to `0` —
 * consistent with the spec's "Live, zero" treatment for new profiles.
 *
 * When the real count source lands, this constant is the single line
 * that disappears: the rest of the file already branches on `count === 0`
 * for the zero-state copy.
 */
const MOCK_DOCUMENT_COUNTS: Record<string, number> = {
  self: 0,
  sophia: 12,
  james: 47,
  margaret: 23,
  "baby-liam": 0,
  "uncle-robert": 8,
  "son-ethan": 19,
};

interface ProfileSummaryCardsProps {
  profile: DetailProfile;
}

/* ── Card primitives (kept inline — surface-local UI only) ─────────────── */

interface BaseCardChromeProps {
  title: string;
  value: string;
  microLine: string;
  ariaLabel: string;
  /**
   * Visual variant. `live` = default chrome (foreground value, default
   * card background). `placeholder` = muted chrome (muted-foreground
   * value, softer card background) — same treatment for both stub-only
   * and navigating-placeholder cards per PD-876 §5.1.
   */
  variant: "live" | "placeholder";
}

/**
 * Renders the inner stack (icon row + value + micro-line) shared by all
 * three card-shape components below. Kept as a standalone component so
 * the three wrappers (link / button / nav-link) only differ in their
 * outermost element — every other visual decision is centralised here.
 */
function CardChrome({
  title,
  value,
  microLine,
  variant,
}: Omit<BaseCardChromeProps, "ariaLabel">) {
  const valueClass =
    variant === "live"
      ? "text-lg font-semibold tabular-nums text-foreground sm:text-xl"
      : "text-lg font-semibold tabular-nums text-muted-foreground sm:text-xl";

  return (
    <div className="flex h-full flex-col gap-1">
      <div className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground sm:text-xs">
        <span className="leading-tight">{title}</span>
      </div>
      <div className={valueClass}>{value}</div>
      <div
        aria-hidden="true"
        className={cn(
          "text-sm text-foreground-secondary",
          "opacity-0 transition-opacity duration-200",
          "group-hover:opacity-100 group-focus-within:opacity-100",
        )}
      >
        {microLine}
      </div>
    </div>
  );
}

interface NavigatingCardProps extends BaseCardChromeProps {
  href: string;
  onTap: () => void;
}

/**
 * Whole-card `<Link>`. Used by:
 *   - Documents (live or live-zero)
 *   - Recent activity (live or live-zero)
 *   - Pending requests (placeholder-nav: muted chrome but still a link)
 */
function NavigatingCard({
  title,
  value,
  microLine,
  ariaLabel,
  variant,
  href,
  onTap,
}: NavigatingCardProps) {
  const cardBg =
    variant === "live"
      ? ""
      : "bg-foreground-muted/30 border-border/60";

  return (
    <Link
      href={href}
      prefetch={false}
      aria-label={ariaLabel}
      onClick={onTap}
      className="group block min-h-[44px] rounded-card focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
    >
      <Card
        className={cn(
          "h-full transition-shadow group-hover:shadow-md",
          cardBg,
        )}
      >
        <CardContent className="p-3 sm:p-3.5">
          <CardChrome
            title={title}
            value={value}
            microLine={microLine}
            variant={variant}
          />
        </CardContent>
      </Card>
    </Link>
  );
}

interface StubCardProps extends BaseCardChromeProps {
  onTap: () => void;
}

/**
 * Whole-card `<button>`. Used by Active medications and Linked providers
 * — the two cards whose count is unknown AND whose destination route
 * doesn't exist yet. Tap fires the stub message via `onTap`.
 */
function StubCard({
  title,
  value,
  microLine,
  ariaLabel,
  variant,
  onTap,
}: StubCardProps) {
  const cardBg = "bg-foreground-muted/30 border-border/60";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onTap}
      className="group block min-h-[44px] w-full rounded-card text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
    >
      <Card
        className={cn(
          "h-full transition-shadow group-hover:shadow-md",
          cardBg,
        )}
      >
        <CardContent className="p-3 sm:p-3.5">
          <CardChrome
            title={title}
            value={value}
            microLine={microLine}
            variant={variant}
          />
        </CardContent>
      </Card>
    </button>
  );
}

/* ── Per-card data resolution (pure, in-component helpers) ─────────────── */

interface DocumentsResolution {
  count: number;
  isZero: boolean;
}

function resolveDocuments(profile: DetailProfile): DocumentsResolution {
  const count = MOCK_DOCUMENT_COUNTS[profile.id] ?? 0;
  return { count, isZero: count === 0 };
}

interface RecentActivityResolution {
  /** `true` when the profile has no real activity yet (`Just created`). */
  isZero: boolean;
  value: string;
  microLine: string;
  ariaLabel: string;
}

function resolveRecentActivity(
  profile: DetailProfile,
): RecentActivityResolution {
  const copy = PROFILE_SUMMARY_COPY.cards.recentActivity;
  const vars = { firstName: profile.firstName };

  if (profile.isNewlyCreated) {
    return {
      isZero: true,
      value: copy.valueZero,
      microLine: copy.microLineZero,
      ariaLabel: interpolate(copy.ariaTemplateZero, vars),
    };
  }

  const value = formatRelativeTime(profile.updatedAt, false);
  const date = formatLastUpdatedDate(profile.updatedAt);

  return {
    isZero: false,
    value,
    microLine: interpolate(copy.microLineLive, { date }),
    ariaLabel: interpolate(copy.ariaTemplateLive, { ...vars, date }),
  };
}

/* ── The cluster ───────────────────────────────────────────────────────── */

export default function ProfileSummaryCards({
  profile,
}: ProfileSummaryCardsProps) {
  const [activeStub, setActiveStub] = useState<SummaryCardActionId | null>(
    null,
  );
  const stubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hrefs = useMemo(() => buildSummaryHrefs(profile), [profile]);

  const telemetryContext = useMemo(
    () => ({ profileId: profile.id, profileType: profile.profileType }),
    [profile.id, profile.profileType],
  );

  const emit = useCallback(
    (action: SummaryCardActionId) => {
      trackHeroAction(action, telemetryContext);
    },
    [telemetryContext],
  );

  const handleStubTap = useCallback(
    (action: Extract<
      SummaryCardActionId,
      "view-medications-stub" | "view-providers-stub"
    >) => {
      emit(action);
      if (stubTimerRef.current) {
        clearTimeout(stubTimerRef.current);
      }
      setActiveStub(action);
      stubTimerRef.current = setTimeout(
        () => setActiveStub(null),
        STUB_MESSAGE_DURATION_MS,
      );
    },
    [emit],
  );

  useEffect(() => {
    return () => {
      if (stubTimerRef.current) {
        clearTimeout(stubTimerRef.current);
      }
    };
  }, []);

  const vars = { firstName: profile.firstName };
  const documents = resolveDocuments(profile);
  const recentActivity = resolveRecentActivity(profile);

  /* ── Card 1: Documents ───────────────────────────────────────────── */

  const documentsCopy = PROFILE_SUMMARY_COPY.cards.documents;
  const documentsCard = (
    <NavigatingCard
      title={documentsCopy.title}
      value={String(documents.count)}
      microLine={
        documents.isZero
          ? documentsCopy.microLineZero
          : interpolate(documentsCopy.microLineLive, vars)
      }
      ariaLabel={
        documents.isZero
          ? interpolate(documentsCopy.ariaTemplateZero, vars)
          : interpolate(documentsCopy.ariaTemplateLive, {
              ...vars,
              count: String(documents.count),
            })
      }
      variant="live"
      href={hrefs.documents}
      onTap={() => emit("view-documents")}
    />
  );

  /* ── Card 2: Recent activity ─────────────────────────────────────── */

  const recentActivityCopy = PROFILE_SUMMARY_COPY.cards.recentActivity;
  const recentActivityCard = (
    <NavigatingCard
      title={recentActivityCopy.title}
      value={recentActivity.value}
      microLine={recentActivity.microLine}
      ariaLabel={recentActivity.ariaLabel}
      variant="live"
      href={hrefs.activity}
      onTap={() => emit("view-activity")}
    />
  );

  /* ── Card 3: Active medications (placeholder, stub) ──────────────── */

  const medsCopy = PROFILE_SUMMARY_COPY.cards.activeMedications;
  const medicationsCard = (
    <StubCard
      title={medsCopy.title}
      value={medsCopy.placeholderValue}
      microLine={medsCopy.microLine}
      ariaLabel={interpolate(medsCopy.ariaTemplate, vars)}
      variant="placeholder"
      onTap={() => handleStubTap("view-medications-stub")}
    />
  );

  /* ── Card 4: Linked providers (placeholder, stub) ────────────────── */

  const providersCopy = PROFILE_SUMMARY_COPY.cards.linkedProviders;
  const providersCard = (
    <StubCard
      title={providersCopy.title}
      value={providersCopy.placeholderValue}
      microLine={providersCopy.microLine}
      ariaLabel={interpolate(providersCopy.ariaTemplate, vars)}
      variant="placeholder"
      onTap={() => handleStubTap("view-providers-stub")}
    />
  );

  /* ── Card 5: Pending requests (placeholder, navigating) ──────────── */

  const requestsCopy = PROFILE_SUMMARY_COPY.cards.pendingRequests;
  const requestsCard = (
    <NavigatingCard
      title={requestsCopy.title}
      value={requestsCopy.placeholderValue}
      microLine={requestsCopy.microLine}
      ariaLabel={interpolate(requestsCopy.ariaTemplate, vars)}
      variant="placeholder"
      href={hrefs.requests}
      onTap={() => emit("view-requests")}
    />
  );

  /* ── Stub message slot (one shared at the cluster level) ─────────── */

  const stubMessage =
    activeStub === "view-medications-stub"
      ? interpolate(medsCopy.stubMessage, vars)
      : activeStub === "view-providers-stub"
        ? interpolate(providersCopy.stubMessage, vars)
        : null;

  return (
    <section
      aria-labelledby="profile-summary-heading"
      className="flex flex-col gap-sm"
    >
      <h2 id="profile-summary-heading" className="sr-only">
        {PROFILE_SUMMARY_COPY.landmark.heading}
      </h2>

      <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-5">
        {documentsCard}
        {recentActivityCard}
        {medicationsCard}
        {providersCard}
        {requestsCard}
      </div>

      {stubMessage && (
        <div
          role="status"
          className="rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary"
        >
          {stubMessage}
        </div>
      )}
    </section>
  );
}
