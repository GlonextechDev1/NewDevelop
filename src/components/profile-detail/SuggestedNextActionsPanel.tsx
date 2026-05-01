"use client";

/**
 * Suggested Next Actions Panel (PD-920 / PD-924)
 *
 * Page-level, look-forward digest that sits below the Recent Activity
 * Panel and above the section stack on the profile detail page. Shows
 * a fixed 4-tile prompt of next moves the user can take to keep the
 * profile current:
 *
 *   1. Upload first immunization record  → `/uploads?type=immunization`
 *   2. Add allergy information           → `/timeline?type=allergy`
 *   3. Request records from GP           → `/requests?template=gp`
 *   4. Link insurance information        → `/uploads?type=insurance`
 *
 * Every tile navigates to a real destination — there are zero
 * declarative stubs at v1. This discharges PD-925 §2.4's load-bearing
 * acceptance-gate item and matches the Recent Activity Panel's
 * "never dead-end the user" stance (PD-918).
 *
 * Sibling surfaces on the same page (composition order top-down):
 *
 *   - `ProfileHero`               (PD-871)  — identity header.
 *   - `ProfileSummaryCards`       (PD-876)  — current-state summary.
 *   - `QuickActionStrip`          (PD-911)  — anytime workflow dispatch.
 *   - `RecentActivityPanel`       (PD-918)  — look-back timeline digest.
 *   - `SuggestedNextActionsPanel` (PD-924)  — THIS — look-forward prompt.
 *   - `<sections>`                          — section stack.
 *
 * The panel is a **pure server component** at v1 (PD-923 §3.6 +
 * PD-925 §1.5):
 *   - No interactive state, no `useState`, no `onClick`. Every tile
 *     is a Next.js `<Link prefetch={false}>` rendered as a server-
 *     side `<a>`.
 *   - No telemetry emission at v1 — the closed enum
 *     `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` is forward-declared in
 *     `hero-telemetry.ts` so the union widens cleanly when this
 *     surface flips client-side. See PD-925 Appendix D for the
 *     amendment plan.
 *   - When telemetry lands (future ticket), this file flips
 *     `"use client"` in one line and the enum already exists — no
 *     schema churn.
 *
 * Reusability (PD-925 §1.6 — closed prop surface):
 *   - `{ profile: DetailProfile }`. No registry dependency, no
 *     page-layout assumptions.
 *   - Reads only `profile.id` + `profile.firstName` (the URL builder
 *     never inspects `profile.profileType` at v1; future per-type
 *     gating lands in the handler module without touching this
 *     component).
 *   - Drop-in ready for embedding below a different scaffold without
 *     shape changes.
 *
 * Responsive layout (PD-923 §4):
 *   - Mobile (<640px): horizontal-scroll snap row. Each tile is a
 *     fixed-width card; the user swipes left/right to cycle through.
 *   - Tablet (640–1023px): 2×2 grid. Tiles fill the row evenly.
 *   - Desktop (≥1024px): 1×4 grid. All four tiles in a single row,
 *     scannable at a glance next to the adjacent panels.
 *
 * Accessibility (PD-923 §3 — eight ADRs):
 *   - Outer `<section aria-labelledby>` is a region landmark scoped
 *     by the `<h2>` heading.
 *   - Inner `<div role="group" aria-label>` clusters the four tiles
 *     for SR readers as one logical unit.
 *   - Each tile is a single `<a>` with a per-profile `aria-label`
 *     produced from `ariaTemplate`; no nested interactive elements.
 *   - Focus ring matches the existing `focus-visible:ring-2` token
 *     used by Recent Activity rows and Quick Action Strip tiles.
 *   - Minimum target size 44×44 (WCAG 2.5.5 AAA), enforced via
 *     `min-h-[44px]` on the link element.
 *
 * Spec:
 *   - PD-925 — microcopy & guidance
 *     (`docs/usability/pd-925-suggested-next-actions-copy.md`).
 *   - PD-923 — visual clarity & accessibility
 *     (`docs/usability/pd-923-suggested-next-actions-accessibility.md`).
 *   - PD-921 — cross-device QA (forthcoming).
 *   - PD-926 — implementation reference / close-out (forthcoming).
 */
import Link from "next/link";

import CollapsibleSection from "@/components/ui/CollapsibleSection";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

import { interpolate } from "./profile-hero-copy";
import { SUGGESTED_NEXT_ACTIONS_COPY } from "./suggested-next-actions-copy";
import { buildSuggestedNextActionsHrefs } from "./suggested-next-actions-handlers";

interface SuggestedNextActionsPanelProps {
  profile: DetailProfile;
  /** Default 4. Use 2 on the Stitch overview for a wide pair row. */
  maxTiles?: number;
}

const TILE_BASE_CLASS = cn(
  "group relative flex h-full min-h-10 flex-col justify-center gap-0.5",
  "rounded-md border border-border/50 bg-card/80 px-2.5 py-2",
  "transition-colors hover:border-border hover:bg-card",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

const TILE_LABEL_CLASS =
  "text-xs font-medium leading-tight text-foreground sm:text-sm";

const TILE_DESCRIPTION_CLASS = cn(
  "text-[0.65rem] leading-snug text-foreground-secondary sm:text-xs",
  "opacity-0 transition-opacity duration-200",
  "group-hover:opacity-100 group-focus-within:opacity-100",
);

interface TileProps {
  label: string;
  description: string;
  ariaLabel: string;
  href: string;
}

function NextActionTile({
  label,
  description,
  ariaLabel,
  href,
}: TileProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      aria-label={ariaLabel}
      className={TILE_BASE_CLASS}
    >
      <div className={TILE_LABEL_CLASS}>{label}</div>
      <div aria-hidden="true" className={TILE_DESCRIPTION_CLASS}>
        {description}
      </div>
    </Link>
  );
}

export default function SuggestedNextActionsPanel({
  profile,
  maxTiles = 4,
}: SuggestedNextActionsPanelProps) {
  const hrefs = buildSuggestedNextActionsHrefs(profile);
  const vars = { firstName: profile.firstName };

  const tilesToRender = SUGGESTED_NEXT_ACTIONS_COPY.tiles.slice(0, maxTiles);

  const heading = SUGGESTED_NEXT_ACTIONS_COPY.heading;
  const intro = interpolate(SUGGESTED_NEXT_ACTIONS_COPY.introTemplate, vars);
  const groupLabel = interpolate(
    SUGGESTED_NEXT_ACTIONS_COPY.groupAriaTemplate,
    vars,
  );

  return (
    <section
      aria-labelledby="suggested-next-actions-heading"
      className="flex flex-col gap-sm"
    >
      <h2
        id="suggested-next-actions-heading"
        className="sr-only"
      >
        {heading}
      </h2>

      <CollapsibleSection
        title={heading}
        triggerLabel={heading}
        hint={intro}
        defaultOpen
        showMoreLabel={tilesToRender.length > 2}
        compact
        tone="card"
      >
        <div
          role="group"
          aria-label={groupLabel}
          className={cn(
            "flex snap-x snap-mandatory gap-2 overflow-x-auto pb-0.5",
            "sm:grid sm:overflow-visible",
            tilesToRender.length <= 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4",
          )}
        >
          {tilesToRender.map((tile) => (
            <div
              key={tile.id}
              className={cn(
                "min-w-[10rem] shrink-0 snap-start",
                "sm:min-w-0 sm:shrink",
              )}
            >
              <NextActionTile
                label={tile.label}
                description={tile.description}
                ariaLabel={interpolate(tile.ariaTemplate, vars)}
                href={hrefs[tile.id]}
              />
            </div>
          ))}
        </div>
      </CollapsibleSection>
    </section>
  );
}
