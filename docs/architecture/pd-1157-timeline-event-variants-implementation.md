# PD-1157 — Timeline Event Variants Implementation

## Scope

PD-1154 expands the Timeline event model so each event type feels distinct and
understandable while still using the reusable `TimelineEventCard`.

The implementation is metadata-driven rather than separate per-type card
components. This keeps the Timeline maintainable and allows future persisted
events to render consistently from their `kind`.

## Files

- `src/components/timeline/timeline-data.ts`
  - Defines `TimelineEventKind`.
  - Defines `TIMELINE_CATEGORY_META`.
  - Provides representative seed events for the Timeline screen.
- `src/components/timeline/TimelineEventCard.tsx`
  - Renders the reusable event card.
  - Derives category label, icon, description, and tone from
    `TIMELINE_CATEGORY_META`.

## Supported Variants

`TimelineEventKind` currently supports:

- `consultation`
- `lab-result`
- `prescription`
- `procedure`
- `hospital-stay`
- `vaccine`
- `insurance-event`
- `uploaded-document`

These map to the required PD-1154 event types:

- consultation
- lab result
- prescription
- procedure
- hospital stay
- vaccine
- insurance event
- uploaded standalone document

## Category Metadata

`TIMELINE_CATEGORY_META` maps each event kind to:

- user-facing label
- assistive description
- Lucide icon
- tone class

Current labels:

- `consultation` → `Consult`
- `lab-result` → `Lab`
- `prescription` → `Med`
- `procedure` → `Procedure`
- `hospital-stay` → `Hospital Stay`
- `vaccine` → `Vaccine`
- `insurance-event` → `Insurance`
- `uploaded-document` → `Upload`

The event card uses this map as the default source of category identity.

Events may still override `tag`, `icon`, or `toneClassName` when a future API
needs a custom variant.

## Representative Seed Events

The current seed data includes examples for:

- cardiology consultation
- comprehensive metabolic panel
- prescription renewal
- dermatology procedure
- overnight hospital observation
- influenza vaccine
- insurance claim approval
- standalone document upload

These examples exercise the full variant system in the current `/timeline`
screen.

## Visual Design

All variants render through `TimelineEventCard`, preserving:

- glassmorphic card shell
- category icon tile
- category badge
- provider/facility metadata
- profile-owner metadata
- linked-document count
- quick actions

Distinctness comes from the metadata-driven icon, label, tone, and example copy.
This avoids fragmenting the card layout while keeping variants visually
scannable.

## Accessibility

Accessibility decisions:

- Each variant has a readable `description` for assistive labelling.
- Category badge labels include the variant description and visible label.
- Category icons remain decorative inside the card and use `aria-hidden`.
- Cards preserve `aria-labelledby` and `aria-describedby` relationships from the
  reusable event card.
- Quick actions retain per-event accessible labels.

## Responsive Behavior

The variants rely on the reusable event-card responsive behavior:

- mobile header stacks naturally
- source/profile metadata wraps
- summary and footer actions stack until larger screens
- action group wraps without horizontal overflow
- timeline rail remains desktop-oriented in `TimelineEventFeed`

## Verification

Verification performed:

- IDE diagnostics for Timeline files showed no linter errors.
- `npx prettier --write` ran on changed Timeline files.
- `npx tsc --noEmit -p tsconfig.json` passed.
- Local `/timeline` smoke checks returned HTTP 200.
- Active dev server output showed recent `/timeline` responses returning HTTP
  200 with no visible runtime errors.
- Required variants were confirmed in `TimelineEventKind` and
  `TIMELINE_CATEGORY_META`.
