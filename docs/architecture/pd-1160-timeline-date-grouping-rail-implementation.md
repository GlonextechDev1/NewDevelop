# PD-1160 — Timeline Date Grouping and Rail Implementation

## Scope

PD-1159 adds chronological structure to the `/timeline` screen through month
grouping, a vertical timeline rail, and expandable group sections.

The implementation keeps the visual timeline in `TimelineEventFeed` while
leaving each medical record card reusable through `TimelineEventCard`.

## Files

- `src/components/timeline/TimelineEventFeed.tsx`
  - Groups timeline events by month and year.
  - Sorts events and groups newest-first.
  - Renders the era divider, grouped sections, rail, rail nodes, empty state, and
    nested event list.
- `src/components/timeline/TimelineEventCard.tsx`
  - Renders each timeline event inside the grouped feed.
  - Owns card content, metadata, linked documents, and quick actions.
- `src/components/timeline/timeline-data.ts`
  - Provides the current seed events used by the Timeline preview.
  - Supplies `dateLabel` values used by the grouping helper.

## Grouping Model

`TimelineEventFeed` derives groups from `TimelineEvent.dateLabel`.

Grouping behavior:

- parse each event date through `getEventDate`
- create a `YYYY-MM` group key for dated events
- fallback to an `undated` group when parsing fails
- render user-facing group labels such as `October 2024`
- keep a compact year marker for the visual rail
- sort events newest-first before grouping
- sort month groups newest-first before rendering

This keeps chronology deterministic even when future API data arrives unordered.

## Rail Structure

The rail is intentionally owned by the feed, not the event card.

The rendered structure is:

- era divider above the feed
- month/year disclosure group
- group-level rail node beside the month heading
- vertical gradient rail segment inside each group
- per-event node aligned with each `TimelineEventCard`
- compact year marker below each group

The rail and nodes are decorative visual aids. They communicate chronology
visually but do not add interactive behavior.

## Expandable Sections

Each date group renders as native `<details open>`.

Design decisions:

- native disclosure semantics avoid client-side state for this future-facing
  shell
- `<summary>` contains the month heading, event count, and expanded affordance
- the chevron rotates through the `group-open` state
- groups default to open so the current Timeline remains immediately scannable

The visible pill currently says `Expanded` as an affordance for the expandable
group pattern.

## Visual Design

The grouping and rail follow the existing glassmorphic Timeline design:

- era and count badges use `glass-sm`
- vertical rail uses a soft accent-to-primary gradient
- rail nodes use translucent card backgrounds and accent rings
- event cards retain the reusable `glass` card shell
- spacing uses the app's semantic spacing tokens such as `space-y-xl`,
  `space-y-lg`, `gap-md`, and `mb-md`

The rail is shown from the `sm` breakpoint upward. On smaller screens, event
cards stack cleanly without forcing a narrow rail column.

## Accessibility

Accessibility decisions:

- the feed has a screen-reader heading and `role="list"`
- each date group has `role="listitem"`
- each group uses `aria-labelledby` tied to its month heading
- each group has an `sr-only` description with the group label and event count
- each group's events are wrapped in a nested `role="list"`
- each `TimelineEventCard` remains the actual event `role="listitem"`
- rail lines, rail nodes, icons, and year markers are decorative and use
  `aria-hidden`
- the empty state uses `role="status"` and `aria-live="polite"`

The implementation avoids announcing decorative chronology twice while still
providing meaningful group boundaries to assistive technologies.

## Responsive Behavior

Responsive behavior:

- mobile layout hides the rail column so cards have full width
- grouped headers wrap month label, event count, and expanded affordance
- rail and nodes appear at `sm` and above through the two-column grid
- event cards preserve their internal responsive stacking
- quick actions and metadata continue to wrap instead of overflowing

## Verification

Verification performed:

- IDE diagnostics for `TimelineEventFeed.tsx` showed no linter errors.
- `npx prettier --write src/components/timeline/TimelineEventFeed.tsx` passed.
- `npx tsc --noEmit -p tsconfig.json` passed.
- Local `/timeline` smoke checks returned HTTP 200.
- `PD-1161`, `PD-1162`, `PD-1163`, and `PD-1164` were completed before this
  documentation note.
