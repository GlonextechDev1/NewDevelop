# PD-1104 — Record Card Variant States

## Scope

PD-1102 adds distinct visual states to the reusable `MedicalRecordCard`.

The goal is to make record status/context recognizable across upload, archive, and profile record views without relying on color alone.

## Files

- `src/components/medical-records/record-variants.ts`
  - Defines the variant union, config shape, config map, and lookup helper.
- `src/components/medical-records/MedicalRecordCard.types.ts`
  - Adds optional `variant` to `MedicalRecordCardRecord`.
- `src/components/medical-records/MedicalRecordCard.tsx`
  - Renders variant accent, badge, visible state text, and accessible labels.
- `src/components/medical-records/index.ts`
  - Exports the variant config/helper and public variant types.

## Supported Variants

`MedicalRecordCardVariant` supports:

- `uploaded-ready`
- `processing`
- `needs-categorization`
- `ai-separated`
- `partially-reviewed`
- `provider-submitted`
- `shared-externally`
- `incoming-unsorted`

## Variant Config

Each variant defines:

- `label`
- `shortLabel`
- `description`
- `icon`
- `badgeClassName`
- `iconClassName`
- `cardClassName`
- `accentClassName`

The config is exported as `MEDICAL_RECORD_CARD_VARIANT_CONFIG`.

Consumers can use `getMedicalRecordCardVariantConfig(variant)` when they need state metadata outside the card.

## Usage

Set `record.variant` on a `MedicalRecordCardRecord`.

The card will render:

- left accent bar
- variant badge
- variant icon
- visible state text
- card border treatment
- screen-reader label describing the state

If `variant` is omitted, the card still renders normally using the lifecycle `status`.

## Accessibility

Variant information is not color-only.

The card includes:

- visible `State: <label>` copy when not compact
- variant badge `aria-label` with label and description
- non-interactive card label that includes variant state
- decorative accent bar marked `aria-hidden`

This lets sighted, keyboard, and screen-reader users understand the record state.

## Responsive Behavior

Variant, category, and status badges wrap naturally in the header area.

Metadata remains in the existing responsive grid.

Action rows continue to wrap on narrow screens, preserving tap targets.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks
- Cursor lints for the medical-records module
- live dev-server request to `/uploads` returned HTTP 200

Manual QA still recommended:

- all eight variants in card view
- all eight variants in row view
- compact density behavior
- narrow mobile badge wrapping
- screen reader announcement of variant labels/descriptions
