# PD-1153 — Timeline Event Card Implementation

## Scope

PD-1147 creates a reusable medical Timeline event card for the `/timeline`
screen.

The card supports event identity, date, category icon, profile owner,
provider/facility, short summary, linked document count, and quick actions while
preserving the glassmorphic Timeline visual direction.

## Files

- `src/components/timeline/TimelineEventCard.tsx`
  - Renders the reusable event card.
  - Owns card layout, category badge, provider/owner metadata, summary,
    linked-document count, and quick actions.
- `src/components/timeline/timeline-data.ts`
  - Defines the event data contract.
  - Defines category metadata through `TIMELINE_CATEGORY_META`.
  - Provides seed events for the current Timeline preview.
- `src/components/timeline/TimelineEventFeed.tsx`
  - Renders the event-card list and timeline rail.
  - Passes each event into `TimelineEventCard`.

## Data Contract

`TimelineEvent` includes:

- `id`
- `kind`
- `title`
- `source`
- `dateLabel`
- optional `tag` override
- optional `icon` override
- optional `summary`
- optional legacy `action`
- optional `quickActions`
- optional `chip`
- optional `toneClassName` override
- optional `profileOwner`
- optional `linkedDocumentsCount`

The card keeps override fields for future API exceptions, but defaults to a
central category metadata map for consistency.

## Category Metadata

`TIMELINE_CATEGORY_META` maps every `TimelineEventKind` to:

- display label
- Lucide icon
- icon tone class

Supported kinds:

- `consultation`
- `diagnosis`
- `lab-result`
- `prescription`
- `procedure`
- `admission`
- `referral`
- `milestone`

The card derives `tagLabel`, `Icon`, and `toneClassName` from this map unless an
event provides an explicit override.

## Card Structure

The card renders:

- category icon tile
- event title
- provider/facility/source line
- optional profile owner
- date
- category badge
- optional summary
- optional medication/status chip
- linked document count
- quick action links

The card keeps the Timeline rail separate in `TimelineEventFeed`, so the card can
be reused in other list layouts later.

## Linked Documents and Quick Actions

`linkedDocumentsCount` renders as a pill with singular/plural text.

The screen-reader label distinguishes between:

- `No linked documents`
- `{n} documents linked to this event`

`quickActions` renders multiple action links. Each action has:

- `id`
- `label`
- `href`

The previous single `action` field is still supported as a fallback for older or
incremental data.

## Visual Design

The event card follows the Nexus glassmorphic Timeline style:

- root card uses `glass`
- icon tile uses `glass-sm`
- category badge uses `glass-sm`
- medication/status chip uses `glass-sm`
- linked-document pill uses `glass-sm`
- left accent rail uses a teal-to-cyan gradient

The component remains icon-led and medically intuitive while keeping text concise.

## Accessibility

Accessibility decisions:

- Card uses `role="listitem"` because the parent feed provides `role="list"`.
- Card title uses a stable ID.
- Summary uses a stable ID when present.
- Card uses `aria-labelledby` and `aria-describedby` instead of one broad label.
- Date renders with semantic `<time>`.
- Source/profile metadata is grouped with an accessible label.
- Footer document/actions area is grouped and labelled for screen readers.
- Quick actions include per-event `aria-label` text.
- Decorative icons use `aria-hidden`.

## Responsive Behavior

Responsive behavior:

- Header content stacks on small screens.
- Date and badge remain grouped and move to the right on larger screens.
- Summary and footer actions stack until `lg`.
- Quick actions wrap instead of overflowing.
- Timeline rail and nodes remain owned by `TimelineEventFeed`.

## Verification

Verification performed:

- IDE diagnostics for Timeline files showed no linter errors.
- `npx prettier --write` ran on changed Timeline files.
- `npx tsc --noEmit -p tsconfig.json` passed.
- Local `/timeline` smoke checks returned HTTP 200.
- Active dev server output showed recent `/timeline` responses returning HTTP
  200 with no visible runtime errors.
