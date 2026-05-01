# PD-1139 — Timeline Header Implementation

## Scope

PD-1137 adds a reusable header foundation for the `/timeline` screen.

The header supports the current page layout while preparing the screen for future filtering behavior: profile scope, date range, category selection, record export, and adding a new health event.

## Files

- `src/app/(protected)/timeline/page.tsx`
  - Composes the route-level Timeline layout.
  - Passes timeline page data into `TimelineHeader`.
- `src/components/timeline/TimelineHeader.tsx`
  - Renders the page title, profile chips, filter placeholders, `Add Health Event` CTA, and export action.
  - Derives visible filter labels from `profiles`, `timeframe`, and `filters`.
- `src/components/timeline/TimelineProfileChips.tsx`
  - Renders the active/inactive profile scope chips used by the header.
- `src/components/timeline/timeline-data.ts`
  - Provides the seed profile, timeframe, and category data consumed by the header.

## Header Controls

The header includes:

- `Timeline` page title.
- Profile scope chips.
- Profile filter summary.
- Date range placeholder.
- Category filter summary.
- `Add Health Event` CTA.
- `Export Record` action.

`Add Health Event` uses `uploadsHref({ startUpload: true })`, so it routes users to `/uploads` with the upload intake flow opened.

## Filtering Model

The header is intentionally display-first for PD-1137. It derives current values but does not yet own persistent filter state.

Current derived values:

- Active profile: first `profiles` item with `active: true`.
- Date range: `timeframe.join(" - ")`, with `Select date range` fallback.
- Category: active filter labels joined by comma, with `All categories` fallback.

This keeps the component ready for future controlled filter callbacks without coupling the route to a specific filter store or query-param contract too early.

## Visual Design

The implementation follows the Nexus glassmorphic direction:

- Header shell uses `glass-sm`.
- Filter controls use `glass`.
- Profile chips use `glass` / `glass-sm`.
- CTA keeps the shared primary gradient button style.
- Labels use the design-system label-caps treatment: `text-[10px]`, bold, uppercase, `0.1em` tracking.
- Title uses `font-display` with the Timeline display hierarchy.

The structure keeps the visual balance from the reference timeline layout while adding the additional filter affordances required by the ticket.

## Accessibility

Accessibility decisions:

- Header is labelled with `aria-labelledby="timeline-page-title"`.
- Filter controls are grouped with `role="group"`.
- The filter group has a screen-reader-only heading and description.
- Profile and category controls use `aria-haspopup="listbox"` and `aria-expanded="false"`.
- Date range control uses `aria-haspopup="dialog"` and `aria-expanded="false"`.
- Decorative icons use `aria-hidden="true"`.
- Export action has an explicit `aria-label`.

These attributes communicate that the controls are prepared for future popup behavior without exposing non-existent menus today.

## Responsive Behavior

Responsive behavior:

- Header title/profile/action areas stack on small screens.
- `Add Health Event` and `Export Record` become full-width on small screens.
- Filter controls use a single-column layout on mobile.
- Filter controls switch to a three-column layout at `md`.
- The wider Timeline page keeps the feed and refine panel split at `xl`.

## Verification

Verification performed for the header work:

- `npx prettier --write` on changed Timeline files.
- `npx tsc --noEmit -p tsconfig.json`.
- IDE diagnostics for Timeline files showed no linter errors.
- Local `/timeline` smoke test returned HTTP 200.
- Active dev server output showed repeated successful `/timeline` responses and no recent runtime errors in the visible log.
