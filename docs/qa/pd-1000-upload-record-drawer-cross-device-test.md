# PD-1000 — Upload record modal/drawer cross-device test

## Scope

Parent story: PD-993 — Task 11.4, Build Upload Record Modal / Drawer.

**Stepper-focused QA (PD-1009):** [pd-1009-upload-flow-stepper-cross-browser-test.md](./pd-1009-upload-flow-stepper-cross-browser-test.md)

**In scope**

- `UploadRecordDrawer` (multi-step flow: Profile → Files → Category → Details → Review → Start secure upload; PD-1002)
- Open paths: main Uploads page CTAs, method cards (device / provider / family), `?startUpload=1` deep links, dashboard and family-vault quick actions, profile hero + strip, suggested next actions, create-profile success (see PD-997)
- In-drawer features covered by prior subtasks: file validation, contextual help (PD-999), accessibility and responsive work (PD-998)

**Primary route**

- `/uploads`

## Acceptance matrix (fill per environment)

| Area | Desktop | Laptop | Tablet | Mobile | Notes |
|------|---------|--------|--------|--------|-------|
| Drawer opens without layout break | | | | | Backdrop, panel max height (`dvh`), safe-area insets, no horizontal scroll of page body |
| Stepper + step content | | | | | `StepProgress` scrolls on narrow width; current step obvious |
| Files: dropzone, browse, list, remove | | | | | Touch targets ≥44px on primary/secondary; file list scroll (`max-h` + overscroll) |
| Files: validation messaging | | | | | Reject oversize / wrong type; `role=alert` readable |
| Details (metadata): fields + help callout + hints | | | | | Provider / date / notes; inline validation; field hints; no label/control overlap |
| Review + Start secure upload | | | | | Summary readable; CTA full-width on small screens |
| Keyboard | | | | | Tab order in drawer; focus trap; Escape closes; dropzone Enter/Space → file chooser; completed stepper step goes back |
| Screen readers (spot-check) | | | | | Dialog labelled; step region + heading focus on step change (PD-1003); `aria-describedby` on fields |

## Viewports to exercise

- Desktop: `1440px+`
- Laptop: `1024px`, `1280px`, `1366px`
- Tablet: `768px`, `820px`
- Mobile: `360px`, `390px`, `430px`

## Browsers to exercise

- **Chromium** (Chrome or Edge): default QA baseline.
- **Firefox**: focus rings, `details` summary, file input, drawer positioning.
- **Safari (WebKit)** / **iOS Safari**: safe-area, `dvh`, touch scrolling in overflow regions, `date` input.

## Scenario checklist (manual)

1. **Open from main CTA** — `/uploads` → Upload Record (header) → complete flow with one small PDF or image, cancel at each step, then full complete.
2. **Open from method card** — Device / Provider / Family (with `?profileName` if applicable) → drawer opens with path/context; defaults match method.
3. **Deep link** — Navigate from dashboard with `?startUpload=1` (and optional profile query) → drawer opens once; `startUpload` stripped from URL after open; refresh does not reopen automatically.
4. **Drag-and-drop** — Dropping valid files on device card and in-drawer dropzone; invalid files show errors.
5. **Reduced motion** — OS “reduce motion” on: drawer open/close without jarring motion (per PD-998).
6. **Regressions** — Browse-style links to `/uploads` (nav label, some summary cards) do **not** auto-open the drawer.

## Automated verification (CI / local)

Run from repo root:

| Check | Command | Result (last run) |
|-------|---------|-------------------|
| Production build | `npm run build` | Pass — 2026-04-27 |
| Typecheck | `npx tsc --noEmit` | Pass — 2026-04-27 |
| ESLint (uploads) | `npx eslint "src/components/uploads/**/*.tsx" "src/config/routes.ts" --max-warnings 0` | Pass — 2026-04-27 |

*Note: `next build` also runs lint against the app; pre-existing project warnings in unrelated files may still appear. Fix only when touching those files.*

## Sign-off

| Role | Name | Date |
|------|------|------|
| Tester | | |
| PM / product | | |
