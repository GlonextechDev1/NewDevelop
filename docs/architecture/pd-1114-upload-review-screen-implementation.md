# PD-1114 — Upload Review Screen Implementation

## Scope

PD-1113 adds a final review screen to the guided upload flow.

The goal is to let users confirm selected files, destination profile, category, and optional metadata before anything is added to the active upload queue.

## Files

- `src/components/uploads/steps/UploadReviewStep.tsx`
  - Renders the final confirmation screen.
  - Displays destination, category, metadata, urgency, selected files, and total upload size.
  - Provides edit actions back to earlier upload steps.
- `src/components/uploads/UploadRecordDrawer.tsx`
  - Owns the upload flow state.
  - Mounts `UploadReviewStep` as the final step.
  - Routes review edit actions back to Profile, Files, Category, or Details.
  - Guards final submission with file and metadata validation.
- `src/components/uploads/uploads-copy.ts`
  - Owns review helper copy, labels, and validation messages used by the flow.

## Flow Placement

The review screen is the final step in `UploadRecordDrawer`.

The guided flow order is:

1. Profile
2. Files
3. Category
4. Details
5. Review

Users can only submit from the Review step by selecting `Start secure upload`.

## Review Data

The review screen summarizes:

- selected upload destination
- selected category
- provider and facility context
- service date
- notes
- urgency flag
- selected files
- per-file size
- total upload size

Missing optional metadata is displayed as neutral fallback text such as `Not provided`, `No notes added.`, or `Standard intake`.

## Edit-Back Behavior

Review cards include edit actions for:

- upload destination
- category
- provider and facility
- service date
- notes
- selected files

These actions call `onEditStep` and route back through `UploadRecordDrawer` to the relevant earlier step.

This keeps the review screen confirm-first while still allowing users to correct context before final upload.

## Submission Guardrails

Final submission still runs the same validation used earlier in the flow:

- at least one valid file is required
- optional service date must be a valid date when provided
- notes must stay within `UPLOAD_NOTES_MAX_CHARS`

If validation fails during final submission, the drawer returns users to the step that needs attention.

## Accessibility

The review screen uses labelled regions for the intake context and selected file list.

Edit actions use specific accessible labels, such as `Edit upload destination`, `Edit chosen category`, and `Edit selected files`.

Decorative icons are marked with `aria-hidden`.

The stepper and drawer heading focus behavior remain owned by `UploadRecordDrawer`, so users get the same step-change announcement behavior as the rest of the upload flow.

## Responsive Behavior

Summary cards collapse naturally on small screens and use a two-column layout on wider screens.

Selected file rows stack filename and size on small screens, then switch to a horizontal row layout at larger breakpoints.

The selected-file list keeps bounded vertical scrolling to prevent the review step from becoming too tall when many files are selected.

## Verification

The implementation was verified with:

- Prettier on edited files.
- `npm run typecheck`.
- Focused lint checks for edited upload files.
