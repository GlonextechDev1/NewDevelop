# PD-1009 — Upload flow stepper: cross-browser and cross-device test

## Scope

Parent: PD-1002 (five-step upload record flow inside `UploadRecordDrawer`).

**In scope**

- All **five** steps: Profile → Files → Categorize → Details (metadata) → Review → **Start secure upload**
- `StepProgress` in **compact** mode: scroll, current step, **tap targets** (including jump-back to completed steps)
- Per-step **help** callouts, **validation** (files + metadata), **a11y** (step region, focus to step heading, alerts)
- **Same entry points** as PD-1000: main CTA, method cards, `?startUpload=1`, drag-and-drop onto device card

**Related QA**

- General upload record drawer: [`pd-1000-upload-record-drawer-cross-device-test.md`](./pd-1000-upload-record-drawer-cross-device-test.md) (umbrella; this doc focuses on the **stepper**)

**Primary route:** `/uploads`

## Per-step manual checklist

| Step | What to verify |
|------|----------------|
| 0 — Profile | Copy matches URL context; links to Family Vault / profile work; help callout present |
| 1 — Files | Dropzone, Browse, `title` tooltips; reject bad type/size; add-at-least-one-file on Continue; file list `aria` grouping |
| 2 — Categorize | Category select; help callout; **Continue** with a category set |
| 3 — Metadata | Provider required; date optional; notes length; inline errors; help callout |
| 4 — Review | Summary + file list; **Start secure** returns to step 1 if all files removed via Back |
| Footer | **Back** / **Continue** / **Start secure upload** layout on narrow screens (stacked, full width) |

## Acceptance matrix (fill per environment)

| Area | Desktop | Laptop | Tablet | Mobile | Notes |
|------|---------|--------|--------|--------|-------|
| Stepper shows 5 steps; no horizontal page scroll | | | | | Only step row may scroll inside drawer |
| Jump back via completed step control | | | | | Sm: ~44px targets; focus ring visible (keyboard) |
| Step change: focus to step heading (SR spot-check) | | | | | No duplicate “step X of Y” live region spam |
| Profile → end without crash | | | | | `sessionId` reset on each open: step 0 each time |
| Validation: empty files on Continue | | | | | Error message distinct from per-file rejections |
| Validation: empty provider on Continue (step 3) | | | | | Field errors, `aria-invalid` |
| Complete flow: queue + details panel update | | | | | Parent workspace behavior |

## Viewports and browsers

Use the same lists as [PD-1000](./pd-1000-upload-record-drawer-cross-device-test.md#viewports-to-exercise) and [browsers section](./pd-1000-upload-record-drawer-cross-device-test.md#browsers-to-exercise).

**Extra for stepper**

- **Safari iOS:** horizontal scroll of step row does not trap vertical page scroll when drawer is closed
- **Firefox:** `StepProgress` connectors and `focus-visible` on step-back buttons

## Scenarios (abbreviated; see PD-1000 for full)

1. Full happy path: complete all five steps with one small PDF.
2. **Back** from Review → metadata → re-edit → forward again.
3. Click a **completed** step chip to jump back; **Continue** to return forward.
4. **Invalid file** on Files step: warnings list; then add valid file and proceed.
5. **Metadata** failure: clear provider, Continue; fix and proceed.

## Automated verification (CI / local)

| Check | Command | Result (last run) |
|-------|---------|-------------------|
| Production build | `npm run build` | Pass — 2026-04-27 (warnings only in unrelated family-vault files during `next build` lint) |
| Typecheck | `npx tsc --noEmit` | Pass — 2026-04-27 |
| ESLint (uploads) | `npx eslint "src/components/uploads/**/*.tsx" "src/config/routes.ts" --max-warnings 0` | Pass — 2026-04-27 |

## Sign-off

| Role | Name | Date |
|------|------|------|
| Tester | | |
| PM / product | | |
