# PD-1084 — Upload Metadata Step Implementation

## Scope

PD-1082 adds an optional metadata layer to the guided upload flow.

The goal is to let users add useful context without blocking upload progress or making the flow feel heavy.

## Files

- `src/components/uploads/steps/UploadMetadataStep.tsx`
  - Renders optional provider, facility, date, notes, and urgency placeholder controls.
  - Owns metadata field accessibility structure.
- `src/components/uploads/UploadRecordDrawer.tsx`
  - Owns metadata state for the drawer session.
  - Passes metadata values into review and completion.
- `src/components/uploads/steps/UploadReviewStep.tsx`
  - Displays optional metadata values before submission.
- `src/components/uploads/uploads-copy.ts`
  - Owns labels, helper copy, urgency type, and metadata validation.
- `src/components/uploads/UploadsWorkspace.tsx`
  - Accepts the expanded completion payload.

## Metadata Model

The upload drawer tracks:

- `provider`
- `facility`
- `serviceDate`
- `notes`
- `urgencyFlag`

All fields are optional.

`urgencyFlag` currently supports:

- `none`
- `needs-review`

The urgency flag is a placeholder for future routing/review logic. It is displayed in review but does not change queue behavior yet.

## Validation

Provider and facility are optional and do not block continuation.

Validation remains for:

- date format, when a date is provided
- notes length, capped by `UPLOAD_NOTES_MAX_CHARS`

This keeps the metadata layer lightweight while preserving data quality for fields that can become invalid.

## Flow Integration

Metadata is collected on the existing Details step.

The values flow from:

1. `UploadMetadataStep`
2. `UploadRecordDrawer` state
3. `UploadReviewStep`
4. `onComplete(files, details)`

Review displays missing optional values as empty placeholders instead of errors.

## Accessibility

The metadata controls use explicit labels and descriptions.

The optional metadata group uses:

- `fieldset`
- `legend`
- hidden helper text clarifying that every field is optional

The urgency placeholder uses switch semantics:

- `role="switch"`
- `aria-checked`
- `aria-labelledby`
- `aria-describedby`

Date and notes validation messages are connected through `aria-describedby` and marked with `role="alert"` when present.

## Responsive Behavior

The form uses a single-column layout inside the drawer to avoid crowding.

The urgency switch is full-width on smaller screens and shrinks to content width on larger screens.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks
- Cursor lints for touched upload files
- live dev-server request to `/uploads` returned HTTP 200

Observed during validation:

- Dev server has a recurring non-blocking webpack cache `EPERM` warning.
- Compilation and `/uploads` serving remain successful.

Manual QA still recommended:

- empty metadata continuation
- provider/facility entry
- invalid and valid service dates
- notes length behavior
- urgency switch state in review
- mobile/narrow drawer layout
- screen reader check for fieldset and switch labels
