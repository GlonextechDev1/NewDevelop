# PD-1031 — Upload Status State System

## Scope

PD-1027 adds a reusable upload status state system for the Uploads workspace. It standardizes lifecycle labels, visual treatment, progress behavior, and accessibility metadata across upload queue and recent upload surfaces.

## Canonical Lifecycle States

Defined in `src/components/uploads/upload-status.ts`:

- `idle`
- `uploading`
- `processing`
- `complete`
- `failed`
- `needs-review`

Each state has a config entry in `UPLOAD_LIFECYCLE_STATUS_CONFIG`.

## Config Shape

Each lifecycle state owns:

- `label` — full user-facing label
- `shortLabel` — compact badge label
- `description` — explanatory text for screen readers and helper copy
- `icon` — default Lucide icon for future status surfaces
- `badgeClassName` — reusable badge tone
- `iconClassName` — reusable icon tile tone
- `progressClassName` — progress-bar fill color
- `defaultProgress` — fallback progress value
- `isTerminal` — whether the state ends an upload lifecycle
- `isActionable` — whether the state asks for user intervention
- `ariaLive` — recommended live-region behavior

## Existing Status Mapping

The app already had several upload status strings. The shared mapper keeps compatibility:

- `done` -> `complete`
- `error` -> `failed`
- `review` -> `needs-review`
- `uploading` -> `uploading`

Helpers:

- `toUploadLifecycleStatus()`
- `getUploadLifecycleStatusConfig()`
- `getUploadProgressValue()`

## Integration Points

### Upload Queue

`src/components/uploads/overview/UploadQueueCard.tsx` now uses:

- `UploadQueueStatus`
- `getUploadLifecycleStatusConfig()`
- `getUploadProgressValue()`

The queue status badge, description, progress color, and progress value all come from the shared status system.

### Recent Uploads

`src/components/uploads/overview/RecentUploadsCard.tsx` now uses the shared status config for list and grid badge labels/tone/description.

This removes local status chip maps and keeps recent-upload status language aligned with the queue.

## Accessibility

The status system includes `ariaLive` metadata for dynamic upload queue rows.

Implemented accessibility behavior:

- Upload queue rows use lifecycle `ariaLive` values.
- Progress bars expose `role="progressbar"`.
- Progress bars include `aria-label`, `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`.
- Status badges keep visible text so status is not color-only.
- Recent upload status badges include full `aria-label` values with label and description.

## Responsive Behavior

Status badges are compact and non-wrapping. Queue badges use `shrink-0` to avoid text compression on narrow rows. Existing list/grid layouts remain unchanged.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks for status-related upload files
- Cursor lints for status-related upload files
- dev server smoke check: `/uploads` compiles and returns 200 after changes

Current seed data covers:

- `uploading`
- `done` -> `complete`
- `review` -> `needs-review`
- `error` -> `failed`

The shared model also defines `idle` and `processing` for future upload surfaces.

Manual QA still recommended:

- mobile-width visual pass
- screen reader status/progress announcement check
- cross-browser visual check for status badges and progress bars
