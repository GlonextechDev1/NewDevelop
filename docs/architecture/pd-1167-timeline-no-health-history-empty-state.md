# PD-1167 — Timeline No Health History Empty State

## Scope

PD-1166 adds a supportive onboarding empty state to the `/timeline` screen for
users who do not yet have health history events.

The state explains why the Timeline is valuable and gives users two clear
starting actions: uploading a first record or adding a first health event.

## Files

- `src/components/timeline/TimelineEventFeed.tsx`
  - Owns the Timeline empty state.
  - Renders onboarding copy, CTAs, and preview category tiles when no events are
    available.
- `src/config/routes.ts`
  - Provides `uploadsHref`, the shared helper used for upload/intake entry
    routes.

## Empty State Copy

The empty state uses supportive onboarding language instead of an error-like
message.

Visible copy:

- eyebrow: `Timeline onboarding`
- heading: `No health history yet`
- body: `Your timeline will turn visits, labs, prescriptions, vaccines, and
uploaded records into one clear health story for you and your family.`

This copy keeps the message calm, explains future value, and tells the user what
kind of information will appear in the Timeline.

## CTA Behavior

The empty state includes the required actions:

- `Upload first record`
  - primary CTA
  - links to `uploadsHref({ startUpload: true })`
  - opens the existing upload-start flow
- `Add first health event`
  - secondary CTA
  - links to `uploadsHref({ startUpload: true, type: "event" })`
  - reuses the upload/intake entry point while preserving intent for future
    event-specific handling

Both CTAs use existing app routing patterns instead of introducing a new route.

## Visual Design

The empty state preserves the existing Nexus Timeline glassmorphic style:

- root container uses `glass`
- hero icon uses `glass-sm`
- CTA buttons use the shared `Button` component
- preview tiles use `glass-sm`
- spacing uses existing semantic utilities such as `gap-lg`, `mt-2xl`, and
  `py-2xl`

The preview tiles remain below the CTAs to show the types of health data the
Timeline will eventually organize: visits, labs, and medications.

## Accessibility

Accessibility decisions:

- the empty state uses `role="status"` and `aria-live="polite"`
- decorative icons use `aria-hidden`
- CTA text is visible and descriptive without relying on icon labels
- preview tiles are plain list content, not interactive controls
- the empty state remains inside the Timeline feed section labelled by the
  screen-reader-only feed heading

## Responsive Behavior

Responsive behavior:

- copy is centered and constrained to a readable width
- CTAs stack vertically on small screens and align horizontally from `sm`
- preview tiles render as one column on small screens and three columns from
  `sm`
- the glass container keeps generous padding across viewport sizes

## Verification

Verification performed:

- IDE diagnostics for `TimelineEventFeed.tsx` showed no linter errors.
- `npx prettier --write src/components/timeline/TimelineEventFeed.tsx` passed.
- `npx tsc --noEmit -p tsconfig.json` passed.
- Local `/timeline` smoke check returned HTTP 200.
