# PD-1001 — Upload record modal/drawer implementation

## Route and product context

- **Product route:** `/uploads`
- **Parent story:** PD-993 — Task 11.4, Build Upload Record Modal / Drawer
- **Cross-device QA:** `docs/qa/pd-1000-upload-record-drawer-cross-device-test.md`
- **Stepper design + file map (PD-1002 / PD-1008):** `docs/architecture/pd-1002-upload-flow-stepper.md`
- **Stepper cross-browser QA (PD-1009):** `docs/qa/pd-1009-upload-flow-stepper-cross-browser-test.md`
- **Related work:** method cards (PD-985 / `docs/architecture/pd-991-upload-method-cards-implementation.md`), `startUpload` deep links (PD-997), a11y and responsive (PD-998), contextual help (PD-999), file validation (PD-995), stepper (PD-996), per-step validation and error messaging (PD-1004), contextual help on every step (PD-1005), stepper a11y + responsive hardening (PD-1003)

## What ships

A **client-side, multi-step upload intake** implemented as a **modal-style drawer** (not a separate route): add files → document details → review → **Start secure upload**, then the parent page adds items to the **active upload queue** and syncs **category / provider / service date / notes** into the existing right-hand “document details” state on the Uploads page.

## Key files

| Area | File |
|------|------|
| Drawer UI + flow orchestration (stepper, reset, `onComplete`) | `src/components/uploads/UploadRecordDrawer.tsx` |
| Per-step content (Profile, Files, Categorize, Metadata, Review) | `src/components/uploads/steps/*` (barrel: `steps/index.ts`); shared help panel `UploadStepHelpCallout.tsx` (named `section` + `aria-labelledby`, PD-1005) |
| Mount point, state, method cards, `startUpload` consumer | `src/components/uploads/UploadsWorkspace.tsx` |
| Copy, `UPLOAD_METHODS`, category options, `validateUploadFiles`, `UPLOADS_COPY.uploadRecord` + `help` | `src/components/uploads/uploads-copy.ts` |
| Shell | `src/components/ui/Drawer.tsx` |
| Step indicator | `src/components/ui/StepProgress.tsx` |
| `uploads` URL builder + `startUpload` query | `src/config/routes.ts` — `UPLOADS_START_FLOW_PARAM`, `uploadsHref()` |

## Implementation summary

1. **`UploadRecordDrawer`**
   - Renders `Drawer` with `width="lg"`, title/description from `UPLOADS_COPY.uploadRecord`.
   - **Steps (PD-1002 / five-step flow):** profile → files (dropzone + `input type="file"`) → categorize (category + disclosure) → metadata (provider, service date, notes) → review → primary action. Step bodies live in `src/components/uploads/steps/`; the drawer wires `useUploadFlowStepper`, `StepProgress`, and footer navigation.
   - **Reset:** A `sessionId` from the parent increments whenever the flow opens so a new session clears step and fields predictably. When `sourceMethod` is set (e.g. provider response, family member), post-reset effect applies **method-based defaults** (category, provider stub, notes).
   - **Initial files:** `initialFiles` (e.g. from device-card drop) is validated with `validateUploadFiles` and merged into the file list.
   - **Completion:** Calls `onComplete(files, { category, provider, serviceDate, notes })`, then the parent’s handler adds to the queue and updates detail fields; the drawer calls `onClose()`.

2. **`UploadsWorkspace`**
   - Owns: `uploadDrawerOpen`, `uploadDrawerSession`, `uploadDrawerSource` (`UploadMethod | null`), `uploadDrawerInitialFiles`, `openUploadRecordDrawer`, `closeUploadRecordDrawer`, `handleUploadRecordComplete`.
   - **Method cards** call `openUploadRecordDrawer(method)` or, for device DnD with valid files, `openUploadRecordDrawer(deviceMethod, files)`.
   - **Query `startUpload=1`:** `useSearchParams` + one-shot effect: opens the drawer with no method, then `router.replace` strips `startUpload` only (keeps `profileId`, `profileName`, `type`, etc.).

3. **Deep links (PD-997)**
   - `uploadsHref({ startUpload: true, ... })` is used on primary “upload” CTAs (dashboard, family vault quick actions, profile hero, strip, suggested next actions, create-profile success). Browse-style links (nav, some summary cards) use plain `/uploads` without `startUpload`.

4. **Validation (PD-995 / PD-1004)**
   - `validateUploadFiles` in `uploads-copy.ts` enforces max size and allowed extensions, aligned with `UPLOAD_MAX_BYTES` and `UPLOAD_ALLOWED_EXTENSIONS`. Rejections are listed separately from the “add at least one file” message when continuing without accepted files.
   - `validateUploadRecordMetadata` enforces a non-empty provider, optional but well-formed `type="date"` when set, and a notes cap (`UPLOAD_NOTES_MAX_CHARS`); the metadata step shows field-level errors and `aria-invalid` / `role="alert"` for assistive tech.

5. **Accessibility (PD-998 / PD-1003)**
   - `Drawer` uses `aria-labelledby` / `aria-describedby`, focus trap, Escape, `useReducedMotion` for transitions.
   - `UploadRecordDrawer` wraps step content in a named `role="region"` with an `h2` (`.sr-only`, `tabIndex={-1}`) titling the current step. On step changes, focus moves to that heading so screen readers catch the move (and duplicate polite live text was removed). New upload sessions reset focus bookkeeping via `sessionId`.
   - `StepProgress` (shared); touch-friendly targets: ~44px circles on small viewports, clear `focus-visible` on completed step buttons, connector alignment adjusted for the larger hit area.
   - `UploadFilesStep` / `UploadReviewStep` list `ul` values use `aria-labelledby` to their headings; review “Intake context” is a `role="region"`. Notes character count no longer uses `aria-live` to avoid constant chatter.

6. **Contextual help (PD-999 / PD-1005)**
   - `UPLOADS_COPY.uploadRecord.help` drives per-step guidance: profile and category tips, file-step tips, metadata “why we ask” callout before field hints, review checklist tips. **Files step** also sets a short `title` (`fileQuickHint`) on the drop region and Browse button for lightweight tooltips. `UploadStepHelpCallout` renders a named `section` for screen readers.

## Design decisions

1. **Drawer over full-page** — Meets the product ask for a **structured, less intimidating** intake than a full upload page, while the main `/uploads` view remains the hub for the queue, filters, and method cards.
2. **Parent-owned queue and details** — The drawer does not own global uploads state. It only forwards files + context via `onComplete` so the workspace stays the single place for the queue and the existing details panel.
3. **Method context as `UploadMethod` + session reset** — Intake from different cards shares one component; `sourceMethod` applies defaults and short UI hints (“Path: …”) without a separate screen per method.
4. **`startUpload` as a one-time flag** — Query param mirrors intent from remote CTAs; stripping it after open avoids re-opening on refresh and keeps shareable bookmark URLs clean of transient state.
5. **Stepper reuses `StepProgress`** — Completed steps remain clickable to go back; non-interactive steps are not `disabled` buttons (a11y).
6. **Copy and validation centralized** — `uploads-copy.ts` is the one place for user-facing strings, help, and file rules, keeping `UploadRecordDrawer` mostly wiring and layout.
7. **No backend in v1** — “Start secure upload” adds to a **client-side demo queue**; replacing with real upload APIs is an extension point below.

## Usage guidelines (for other features)

- **Open the flow from a new CTA** — Use `uploadsHref({ startUpload: true, profileId, profileName, … })` from `@/config/routes` so landing behavior matches other upload entry points. Avoid inventing a second param for the same intent.
- **Profile context** — The workspace reads `profileId` / `profile` / `profileName` from the URL; pass them in the href when navigating from a profile.
- **Do not** set `startUpload` on “browse” or “view all” links where the user is expected to review lists first.

## Extension points

- **Real upload API** — Replace or augment `handleUploadRecordComplete` to POST files + metadata; keep the drawer contract `onComplete(files, details)`.
- **`type` query (suggested next actions)** — The URL may include `type=immunization` or `type=insurance`; the page could pre-select `UploadCategory` in the drawer when that mapping is product-defined.
- **Drawer-only analytics** — Hook step transitions and completion in the parent or inside `UploadRecordDrawer` with a dedicated callback prop.
- **Reusable step content** — Step UIs are in `src/components/uploads/steps/`; reuse or compose them if another screen needs the same blocks, keeping copy in `uploads-copy.ts`.

## Validation (development)

- `npx tsc --noEmit`
- `npx eslint "src/components/uploads/**/*.tsx" "src/config/routes.ts" --max-warnings 0`
- `npm run build`
