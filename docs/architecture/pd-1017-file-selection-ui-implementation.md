# PD-1017 — File Selection UI Implementation

## Scope

PD-1010 covers the file selection step inside `UploadRecordDrawer`, implemented by `src/components/uploads/steps/UploadFilesStep.tsx`.

The surface supports:

- click-to-browse from the full dropzone
- keyboard activation with Enter or Space
- drag-and-drop selection with active visual feedback
- accepted file type and size guidance
- multiple-file placeholder guidance
- selected-file review and removal before upload

## Source Of Truth

Accepted formats and size limits are owned by `src/components/uploads/uploads-copy.ts`:

- `UPLOAD_ALLOWED_EXTENSIONS`
- `UPLOAD_MAX_BYTES`
- `validateUploadFiles()`

`UploadFilesStep` renders its visible guidance from those constants so the UI copy and validation do not drift.

## Interaction Design

The dropzone uses `role="button"` because the whole surface opens the native file picker. The hidden native `<input type="file">` remains the browser-owned file selection control and keeps:

- `multiple`
- `accept={UPLOAD_ALLOWED_EXTENSIONS.join(",")}`
- native OS file-picker behavior

Drag state is local to `UploadFilesStep`. While files are over the zone, the border, background, ring, and headline change to signal that releasing will add files. Dropped files still flow through the parent drawer's existing `validateUploadFiles()` path.

## Accessibility

The dropzone is keyboard reachable and uses:

- `aria-label` for the action
- `aria-describedby` for instructions, accepted file guidance, size guidance, multiple-file guidance, and keyboard help
- `aria-invalid` when the user tries to continue without accepted files
- a polite live region for selected-file count changes
- assertive alerts for no-file and rejected-file validation errors

The selected file list remains a semantic list and each remove action has a file-specific `aria-label`.

## Placeholder Logic

Multiple selection is enabled at the browser/input layer and supported by the current in-memory upload queue. The UI labels this as a placeholder because grouped/bulk archive review is not fully integrated yet.

## Verification

Automated checks run for this implementation:

- `npm run typecheck`
- `npx prettier --check "src/components/uploads/steps/UploadFilesStep.tsx" "src/components/uploads/uploads-copy.ts"`
- Cursor lints for the changed files

Runtime smoke check:

- Existing dev server compiled `/uploads`
- `/uploads` returned 200 responses after the changes

Manual browser/device testing is still recommended for native file picker behavior because OS-level file dialogs cannot be exercised from automated terminal checks.
