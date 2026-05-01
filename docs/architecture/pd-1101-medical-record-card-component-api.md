# PD-1101 — Medical Record Card Component API

## Scope

PD-1094 introduces a reusable medical record card for upload, archive, and profile record views.

The component is designed to show a useful record summary while supporting click-through navigation and quick actions.

## Files

- `src/components/medical-records/MedicalRecordCard.types.ts`
  - Owns the reusable data model and component prop types.
- `src/components/medical-records/MedicalRecordCard.tsx`
  - Renders the visual card/row UI.
- `src/components/medical-records/index.ts`
  - Exports the component and public types.

## Data Model

The primary record type is `MedicalRecordCardRecord`.

Required fields:

- `id`
- `title`
- `category`
- `owner`
- `status`

Optional fields:

- `source`
- `recordDate`
- `uploadedAt`
- `pagesCount`
- `thumbnail`
- `href`
- `actions`
- `description`

The model reuses:

- `UploadCategory` for category consistency.
- `UploadLifecycleStatus` for status consistency.

## Component Props

`MedicalRecordCardProps` supports:

- `record`
- `view`
- `density`
- `className`
- `titleAction`
- `openLabel`
- `onOpen`

`view` can be:

- `card`
- `row`

`density` can be:

- `comfortable`
- `compact`

## Layout

The card displays:

- document thumbnail or icon fallback
- record title
- optional description
- category tag
- processing status badge
- profile owner
- provider/facility/source placeholder
- record/upload date placeholder
- pages count placeholder
- quick actions area when actions are provided

The component uses premium rounded borders, subtle elevation, status/category badges, and compact metadata rows.

## Click-Through Behavior

Click-through can be handled with either:

- `record.href`
- `onOpen(record)`

When there are no quick actions, the full card can act as the link/button.

When quick actions exist, the card avoids nested interactive controls and renders a visible `Open record` control in the actions area.

## Quick Actions

Each action supports:

- `id`
- `label`
- `ariaLabel`
- `icon`
- `disabled`
- `loading`
- `onSelect(record)`

Action clicks stop propagation and prevent default navigation so they do not trigger card open behavior.

## Accessibility

Accessibility support includes:

- explicit `aria-label` for open behavior
- action-specific accessible labels
- loading state labels
- status `aria-label` with status description
- screen-reader category prefix
- non-interactive article label
- decorative icon fallback for thumbnails
- named actions area

## Responsive Behavior

Metadata uses a responsive grid.

Actions wrap on small screens and become full-width where space is constrained. On wider screens, actions shrink to content width and align to the end.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks
- Cursor lints for the medical-records module
- live dev-server request to `/uploads` returned HTTP 200

Manual QA still recommended:

- card and row variants
- `href` click-through
- `onOpen` click-through
- cards with quick actions
- cards without quick actions
- missing source/date/pages/thumbnail fallbacks
- mobile/narrow layouts
- screen reader check for labels and action buttons
