# PD-1134 — Timeline Main Route Implementation

## Scope

PD-1131 creates the product-grade `/timeline` route foundation.

The screen is intentionally visual-first: event cards, icons, timeline rails, filter chips, and chart-style summaries carry most of the page structure while copy stays lightweight and replaceable.

## Files

- `src/app/(protected)/timeline/page.tsx`
  - Owns route-level composition only.
  - Loads timeline page data through `getTimelinePageData()`.
- `src/components/timeline/timeline-data.ts`
  - Defines the timeline data contract and seed data.
  - Provides the mock API boundary for future persisted timeline events.
- `src/components/timeline/TimelineProfileChips.tsx`
  - Renders profile scope chips.
- `src/components/timeline/TimelineEventFeed.tsx`
  - Renders the era divider, visual rail, and event list.
- `src/components/timeline/TimelineEventCard.tsx`
  - Renders individual icon-led timeline event cards.
- `src/components/timeline/TimelineRefinePanel.tsx`
  - Renders timeframe and event classification controls.
- `src/components/timeline/TimelineVisualSummary.tsx`
  - Renders event-density bars and supporting visual icons.

## Data Boundary

`timeline-data.ts` defines:

- `TimelineEventKind`
- `TimelineProfileOption`
- `TimelineEvent`
- `TimelineFilterOption`
- `TimelineInsightBar`
- `TimelineVisualSummaryIcon`
- `TimelinePageData`

`getTimelinePageData()` currently returns local seed data.

This function is the intended replacement point for future API integration, so the page and components do not need to know whether timeline records are local, mocked, or persisted.

## Event Coverage

The event model supports the parent ticket categories:

- consultations
- diagnoses
- lab results
- prescriptions
- procedures
- admissions
- referrals
- health milestones

Current seed events are illustrative and can be replaced as the content model matures.

## Visual Structure

The route follows the provided timeline design direction:

- large Timeline heading
- profile scope chips
- export action
- left timeline feed with vertical rail and event cards
- right refinement panel
- visual event-density summary

The page favors icons, metric markers, rail/dot structure, badges, and chart-style bars over heavy explanatory text.

## Accessibility

Timeline accessibility decisions include:

- labelled event feed section
- list/listitem structure for timeline events
- event-card labels containing title, date, and tag
- semantic buttons for filter rows with pressed/disabled state
- labelled refine and visual summary sections
- `meter` semantics for event-density bars
- decorative rails and icon grids hidden from assistive technology

## Responsive Behavior

The main route uses a single-column layout by default and switches to a feed/sidebar split at the `xl` breakpoint.

Event cards stack metadata on small screens and align event date/tag to the right on larger screens.

The refinement panel and visual summary remain full-width in mobile flow and become sticky sidebar panels on larger screens.

## Verification

The implementation was verified with:

- Prettier on edited timeline files.
- `npm run typecheck`.
- Focused lint checks for timeline files.
- `/timeline` HTTP 200 from the running dev server.
