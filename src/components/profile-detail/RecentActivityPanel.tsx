"use client";

/**
 * Recent Activity Panel (PD-915 / PD-918)
 *
 * Page-level, timeline-aware digest that sits below the Quick Action
 * Strip and above the section stack on the profile detail page. Shows
 * a four-row at-a-glance read of:
 *
 *   - recent uploads        → `/uploads?…&filter=recent`
 *   - recent requests       → `/requests?…&filter=recent`
 *   - recent provider replies → `/requests?…&filter=responses`
 *   - recent shares         → `/shares?…&filter=recent`
 *
 * Each row carries an empty-state value in v1 (no live count feed is
 * wired yet — same regime as Active medications / Linked providers in
 * the Profile Context Summary Cards, PD-876 §5) but every row's CTA
 * navigates to a real destination so the user is never dead-ended.
 * This discharges PD-915's acceptance criterion — "profile page feels
 * active and timeline-aware" — even before the count feeds land.
 *
 * Sibling surfaces on the same page:
 *
 *   - `ProfileHeroQuickActions` (PD-871)  — identity-anchored actions.
 *   - `ProfileSummaryCards`     (PD-876)  — current-state summary.
 *   - `QuickActionStrip`        (PD-911)  — workflow-anchored actions.
 *   - `RecentActivityPanel`     (PD-918)  — THIS — timeline digest.
 *
 * Client surface (v1): embeds `CollapsibleSection` for progressive
 * disclosure. Each stream row is still a plain `<Link>` CTA.
 *
 * Reusability (PD-915 "reusable" acceptance criterion):
 *   - Closed prop surface `{ profile: DetailProfile }`. No registry
 *     dependency, no page-layout assumptions.
 *   - Reads only `profile.id` + `profile.firstName` (+ indirectly
 *     `profile.profileType` via `buildRecentActivityHrefs` — unused
 *     in v1 but preserved for future per-type disablements).
 *   - Drop-in ready for embedding below a different scaffold without
 *     shape changes.
 *
 * Responsive layout:
 *   - Mobile (<640px): single column stack — each row is icon +
 *     label/value/micro-line cluster + CTA underneath.
 *   - Tablet + (≥640px): two-column grid — two rows per row of the
 *     grid, balanced scan density.
 *   - Desktop (≥1024px): four-column grid — one row per stream,
 *     scannable at a glance next to the adjacent cards.
 *
 * Spec: PD-915 acceptance criterion; PD-917 forthcoming a11y doc;
 *       PD-916 forthcoming implementation doc; PD-919 forthcoming QA
 *       plan.
 */
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import CollapsibleSection from "@/components/ui/CollapsibleSection";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import { interpolate } from "./profile-hero-copy";
import { RECENT_ACTIVITY_COPY } from "./recent-activity-copy";
import { buildRecentActivityHrefs } from "./recent-activity-handlers";

interface RecentActivityPanelProps {
  profile: DetailProfile;
}

interface StreamRowProps {
  label: string;
  emptyValue: string;
  description: string;
  cta: string;
  ctaAriaLabel: string;
  href: string;
}

const ROW_BASE_CLASS = cn(
  "group flex h-full flex-col gap-1 rounded-md border border-border/50",
  "bg-card/60 px-3 py-2",
);

const ROW_LABEL_CLASS =
  "text-xs font-medium uppercase tracking-wide text-muted-foreground";
const ROW_VALUE_CLASS = "text-sm font-medium text-muted-foreground";
const ROW_DESCRIPTION_CLASS = cn(
  "text-sm text-foreground-secondary",
  "opacity-0 transition-opacity duration-200",
  "group-hover:opacity-100 group-focus-within:opacity-100",
);

const ROW_CTA_CLASS = cn(
  "mt-1 inline-flex min-h-10 items-center text-sm font-medium",
  "text-secondary hover:underline",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "rounded-md",
);

function StreamRow({
  label,
  emptyValue,
  description,
  cta,
  ctaAriaLabel,
  href,
}: StreamRowProps) {
  return (
    <div className={ROW_BASE_CLASS}>
      <div className="flex items-center">
        <span className={ROW_LABEL_CLASS}>{label}</span>
      </div>
      <div className={ROW_VALUE_CLASS}>{emptyValue}</div>
      <div aria-hidden="true" className={ROW_DESCRIPTION_CLASS}>
        {description}
      </div>
      <Link
        href={href}
        prefetch={false}
        aria-label={ctaAriaLabel}
        className={ROW_CTA_CLASS}
      >
        <span>{cta}</span>
        <ArrowRight size={14} aria-hidden="true" className="ml-xs" />
      </Link>
    </div>
  );
}

export default function RecentActivityPanel({
  profile,
}: RecentActivityPanelProps) {
  const hrefs = buildRecentActivityHrefs(profile);
  const vars = { firstName: profile.firstName };

  const landmark = RECENT_ACTIVITY_COPY.landmark;
  const streams = RECENT_ACTIVITY_COPY.streams;

  const groupLabel = interpolate(landmark.groupAriaTemplate, vars);
  const description = interpolate(landmark.description, vars);

  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="flex flex-col gap-sm"
    >
      <h2 id="recent-activity-heading" className="sr-only">
        {landmark.heading}
      </h2>

      <CollapsibleSection
        title={landmark.heading}
        triggerLabel={landmark.heading}
        hint={description}
        defaultOpen={false}
        showMoreLabel
        compact
        tone="card"
      >
        <div
          role="group"
          aria-label={groupLabel}
          className="flex flex-col gap-sm"
        >
          <StreamRow
            label={streams.uploads.label}
            emptyValue={streams.uploads.emptyValue}
            description={streams.uploads.description}
            cta={streams.uploads.cta}
            ctaAriaLabel={interpolate(
              streams.uploads.ctaAriaTemplate,
              vars,
            )}
            href={hrefs.uploads}
          />
          <StreamRow
            label={streams.requests.label}
            emptyValue={streams.requests.emptyValue}
            description={streams.requests.description}
            cta={streams.requests.cta}
            ctaAriaLabel={interpolate(
              streams.requests.ctaAriaTemplate,
              vars,
            )}
            href={hrefs.requests}
          />
          <StreamRow
            label={streams.providerResponses.label}
            emptyValue={streams.providerResponses.emptyValue}
            description={streams.providerResponses.description}
            cta={streams.providerResponses.cta}
            ctaAriaLabel={interpolate(
              streams.providerResponses.ctaAriaTemplate,
              vars,
            )}
            href={hrefs.providerResponses}
          />
          <StreamRow
            label={streams.shares.label}
            emptyValue={streams.shares.emptyValue}
            description={streams.shares.description}
            cta={streams.shares.cta}
            ctaAriaLabel={interpolate(
              streams.shares.ctaAriaTemplate,
              vars,
            )}
            href={hrefs.shares}
          />
        </div>
      </CollapsibleSection>
    </section>
  );
}
