# PD-1002 — Upload flow stepper (implementation and design)

## Product link

- **Parent:** PD-1002 — Task 11.5, Build Upload Flow Stepper (five steps: profile → files → categorize → metadata → review).
- **UI shell:** `UploadRecordDrawer` + `UploadsWorkspace` — see [`pd-1001-upload-record-drawer-implementation.md`](./pd-1001-upload-record-drawer-implementation.md) for drawer contract, queue integration, and deep links.
- **Cross-browser QA:** [`../qa/pd-1009-upload-flow-stepper-cross-browser-test.md`](../qa/pd-1009-upload-flow-stepper-cross-browser-test.md)

## Step model

| Index | Step id | User-facing label (`UPLOADS_COPY.uploadRecord`) | Content module |
|-------|---------|-----------------------------------------------|----------------|
| 0 | `profile` | Profile | `UploadProfileStep` |
| 1 | `files` | Files | `UploadFilesStep` |
| 2 | `categorize` | Category | `UploadCategorizeStep` |
| 3 | `metadata` | Details | `UploadMetadataStep` |
| 4 | `review` | Review | `UploadReviewStep` |

Icons and `StepDefinition[]` for `StepProgress` are defined in `UploadRecordDrawer.tsx` (lucide: `UserCircle`, `CloudUpload`, `Tag`, `FileText`, `ListChecks`).

## Hook: `useUploadFlowStepper`

**File:** `src/components/uploads/useUploadFlowStepper.ts`

- **`UPLOAD_FLOW_STEP_COUNT`** = 5, **`UPLOAD_FLOW_LAST_STEP_INDEX`** = 4.
- **`UploadFlowStepIndex`:** `0 | 1 | 2 | 3 | 4`.
- Resets to **`initialStep`** (default `0`) when **`open`** becomes true with a new **`sessionId`**. The parent (`UploadsWorkspace`) bumps `sessionId` each time the drawer opens so every intake session gets a clean step index and form state.
- Exposes: **`step`**, **`setStep`**, **`goToStep`**, **`lastStepIndex`**.

`initialStep` is reserved for a future “skip profile” optimization when the URL already implies a profile; the drawer always passes the default today.

## Orchestration in `UploadRecordDrawer`

- Renders `StepProgress` in **compact** mode (horizontal scroll on narrow viewports) with **`onStepClick`** only for **completed** steps (step index before the current step) to go back.
- **Continue** advances a step, running **file** validation on step 1 and **metadata** validation on step 3 before leaving those steps.
- **Back** decrements the step.
- **Start secure upload** (final step) re-validates files and metadata, then calls **`onComplete(files, details)`** and closes.

Step bodies are **imported** from `src/components/uploads/steps/`; the drawer does not own field-level layout beyond props for ids, errors, and handlers.

## Subtasks and related tickets (traceability)

| Ticket | Focus |
|--------|--------|
| PD-1006 | Five-step `StepProgress`, hook, copy keys |
| PD-1007 | Extract step components to `steps/` |
| PD-1004 | `validateUploadRecordMetadata`, file vs step error messaging |
| PD-1005 | Per-step `help` in `UPLOADS_COPY` + `UploadStepHelpCallout` |
| PD-1003 | Region + focus on step change, `StepProgress` touch targets |
| PD-1001 (drawer) | overall drawer, queue, `startUpload` |

## Design rationale

1. **Five steps instead of a single “details” blob** — Separating **categorize** and **metadata** matches how users think (what *kind* of record vs *who/when* context) and allows shorter screens per step on mobile.
2. **Session reset via `sessionId`** — Avoids stale step index when reopening the drawer; pairs with a `useEffect` in the drawer that clears files, fields, and validation state on open.
3. **Parent-owned state for queue** — The stepper only collects data; `UploadsWorkspace` applies `onComplete` to the demo queue and document-details panel. Replacing the queue with a real API does not require renaming step ids.
4. **Shared `StepProgress`** — Same component as other products (e.g. family profile wizard); upload uses **compact** + upload-specific `listLabel` for the `<ol>`.

## Integration points for future work

- **Skip profile (step 0):** set `initialStep` to `1` when a URL contract guarantees profile context, and still increment `sessionId` on open.
- **Pre-selected category** from `?type=...` in `uploads` URL: map in `useEffect` in the drawer (see extension notes in `pd-1001`).
- **Analytics:** optional callback props on `UploadRecordDrawer` for `onStepView` / `onComplete` without pulling tracking into `useUploadFlowStepper`.
- **Backend upload:** keep `onComplete` as the single exit; add API calls in `handleUploadRecordComplete` in `UploadsWorkspace`.

## File map (quick reference)

| Piece | Path |
|-------|------|
| Step index hook | `src/components/uploads/useUploadFlowStepper.ts` |
| Orchestration + footer | `src/components/uploads/UploadRecordDrawer.tsx` |
| Step UIs | `src/components/uploads/steps/*.tsx` |
| User strings + validation | `src/components/uploads/uploads-copy.ts` |
| Stepper UI (shared) | `src/components/ui/StepProgress.tsx` |

## Validation (development)

Same as the drawer doc:

- `npx tsc --noEmit`
- `npx eslint "src/components/uploads/**/*.tsx" "src/config/routes.ts" --max-warnings 0`
- `npm run build`
