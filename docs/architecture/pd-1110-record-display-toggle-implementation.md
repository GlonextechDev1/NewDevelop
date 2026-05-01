# PD-1110 — Record Display Toggle Implementation

## Scope

PD-1107 introduces a reusable display toggle for medical record collections.

The toggle lets record pages switch between card and compact list layouts while reserving a timeline-optimized preview for a future iteration.

## Files

- `src/components/medical-records/MedicalRecordDisplayToggle.tsx`
  - Owns the reusable toggle UI, display-mode types, option labels, keyboard behavior, and responsive styling.
- `src/components/medical-records/index.ts`
  - Exports the component and public display-toggle types.

## Public API

`MedicalRecordDisplayToggleProps` supports:

- `value`
- `onChange`
- `className`
- `allowTimeline`
- `label`

`value` is a `MedicalRecordDisplayMode`:

- `card`
- `row`
- `timeline`

`onChange` receives the selected `MedicalRecordDisplayMode`.

`allowTimeline` defaults to `false`. When it is false, the timeline option is visible but disabled so the future display mode is communicated without making it interactive.

`label` defaults to `Record display view` and should be customized when a page needs a more specific accessible name.

## Display Modes

`card` is the default spacious layout for rich record summaries.

`row` is the compact list layout for scanning larger record sets.

`timeline` is reserved for a future timeline-optimized preview. It should only be enabled when a page has a real timeline renderer behind the selection.

## Accessibility

The toggle uses `radiogroup` semantics because the user is selecting one display mode from a fixed set.

Each option is rendered as a button with `role="radio"` and `aria-checked`, while the group has an accessible label and screen-reader-only guidance explaining the reserved timeline behavior.

Keyboard support includes:

- ArrowRight and ArrowDown move to the next enabled mode.
- ArrowLeft and ArrowUp move to the previous enabled mode.
- Home moves to the first enabled mode.
- End moves to the last enabled mode.

Disabled options are skipped by keyboard navigation and include screen-reader-only unavailable text.

## Responsive Behavior

On small screens, the toggle spans the available width and uses a two-column grid so labels remain readable.

On larger screens, it becomes a compact inline three-column segmented control.

Consumers may pass `className` for placement-specific spacing, but should avoid overriding the focus outline, disabled state, or grid behavior unless the replacement preserves accessibility.

## Example Usage

```tsx
const [displayMode, setDisplayMode] =
  useState<MedicalRecordDisplayMode>("card");

<MedicalRecordDisplayToggle
  value={displayMode}
  onChange={setDisplayMode}
  label="Medical records display view"
/>;
```

Use the selected mode to choose the record layout:

```tsx
<MedicalRecordCard
  record={record}
  view={displayMode === "row" ? "row" : "card"}
/>
```

Do not enable `allowTimeline` until the consuming page supports rendering timeline results.

## Verification

The implementation was verified with:

- Prettier on the edited component and docs.
- `npm run typecheck`.
- Focused lint check on edited source files.
