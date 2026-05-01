# PD-1122 — Upload Success State Implementation

## Scope

PD-1119 adds a connected success state after a guided upload is submitted.

The goal is to confirm completion and give users useful next actions instead of closing the drawer immediately.

## Files

- `src/components/uploads/steps/UploadSuccessStep.tsx`
  - Renders the success confirmation and follow-up actions.
  - Summarizes submitted file count, total size, and destination.
- `src/components/uploads/UploadRecordDrawer.tsx`
  - Keeps the drawer open after successful submission.
  - Stores submitted files in `successFiles`.
  - Swaps the guided stepper UI for `UploadSuccessStep`.
  - Resets the flow when users choose `Upload Another`.
- `src/components/uploads/steps/index.ts`
  - Exports the success step.

## Flow Placement

The success state appears after the Review step when the user selects `Start secure upload`.

Submission still calls `onComplete(files, details)` first, so the Uploads page queue is updated before the success state is shown.

The drawer no longer closes immediately after a successful submit. Instead, it remains open and displays the success state.

## Success Summary

The success screen displays:

- success confirmation
- submitted file count
- total upload size
- destination profile or general intake

The destination summary uses the selected profile when one is available and falls back to `General intake`.

## Actions

The success state provides:

- `View Record`
- `Upload Another`
- `Go to Timeline`
- `Open Profile`

Profile-aware routes are used when a profile is selected:

- `View Record` routes to the profile Medical Records section.
- `Go to Timeline` routes to the profile Health Timeline section.
- `Open Profile` routes to the profile overview.

When no profile is selected, actions fall back to broader destinations:

- `View Record` routes to Uploads.
- `Go to Timeline` routes to the app timeline.
- `Open Profile` routes to Family Vault.

## Upload Another

`Upload Another` resets drawer-local upload state:

- files
- rejection errors
- file step error
- metadata errors
- category
- provider
- facility
- service date
- notes
- urgency flag
- success state

It then returns the guided flow to the Profile step in the same drawer session.

## Accessibility

`UploadSuccessStep` uses a labelled `section` with a heading and summary description.

The submitted state has polite status semantics so assistive technology can announce completion without interrupting the user.

The file count, total size, and destination summary use a semantic description list.

Action links/buttons have explicit accessible labels that include profile context when available.

Decorative icons are marked with `aria-hidden`.

## Responsive Behavior

The success content is centered and constrained to a readable width.

Action buttons are full width on small screens and become a two-column grid on larger screens.

The summary list uses a single-column layout on small screens and a three-column layout on wider screens.

## Verification

The implementation was verified with:

- Prettier on edited files.
- `npm run typecheck`.
- Focused lint checks for edited upload files.
