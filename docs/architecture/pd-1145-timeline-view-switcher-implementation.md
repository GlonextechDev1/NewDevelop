# PD-1145 — Timeline View Switcher Implementation

## Scope

PD-1142 adds a future-ready Timeline view switcher shell for the `/timeline`
screen.

The switcher does not change the active feed rendering yet. It establishes the
visual, semantic, and responsive foundation for future Timeline modes.

## Files

- `src/app/(protected)/timeline/page.tsx`
  - Composes `TimelineViewSwitcher` below the Timeline header and above the main
    feed/refine layout.
- `src/components/timeline/TimelineViewSwitcher.tsx`
  - Defines the supported view modes and renders the accessible switcher shell.

## Supported Modes

The switcher currently exposes four modes:

- `chronological`
  - Active default mode.
  - Represents the current event-by-event timeline spine.
- `year`
  - Future grouped-by-year timeline.
- `profile`
  - Future grouped-by-profile timeline.
- `category`
  - Future medical category timeline.
  - Rendered disabled so users can see the planned expansion without expecting
    active behavior today.

## Behavior

`TimelineViewSwitcher` defaults to `activeMode="chronological"`.

The component is display-first for this ticket. It prepares the API shape and
UI semantics without introducing page-level state or changing the event feed.
Future work can add controlled props such as `activeMode` and `onModeChange`
without changing the visual shell.

## Visual Design

The view switcher follows the Timeline screen's glassmorphic direction:

- Outer container uses `glass`.
- Leading section icon uses `glass-sm`.
- Option buttons use `glass-sm`.
- Active option uses a primary-tinted border/background and filled primary icon
  tile.
- Future/disabled option is visible at reduced opacity.

The component is intentionally icon-led to match the Timeline screen direction:
more visual structure, less explanatory copy.

## Accessibility

Accessibility decisions:

- The switcher is a labelled `section`.
- Options are grouped with `role="radiogroup"`.
- Each option uses `role="radio"`.
- The active option exposes `aria-checked="true"`.
- Disabled future mode uses both native `disabled` and `aria-disabled`.
- Icons are decorative and hidden with `aria-hidden`.
- Focus-visible styling uses the shared `focus-visible:outline-primary` pattern.

## Responsive Behavior

Responsive behavior:

- Text and options stack naturally on small screens.
- Options use a two-column grid at `sm`.
- Options use a four-column grid at `xl`.
- The switcher remains full-width between the header and content grid.

## Verification

Verification performed:

- IDE diagnostics for Timeline files showed no linter errors.
- `npx prettier --write` ran on changed Timeline files.
- `npx tsc --noEmit -p tsconfig.json` passed.
- Local `/timeline` smoke test returned HTTP 200.
- Active dev server output showed `/timeline` compiling and returning HTTP 200
  with no visible recent runtime errors.
