# PD-984 — Uploads page header implementation

## Route

- Product route: `/uploads`
- Parent story: PD-977 — Task 11.2, Build Uploads Page Header
- QA matrix: `docs/qa/pd-983-uploads-header-cross-device-test.md`

## Implementation

The uploads page now renders a dedicated client header component:

- `src/components/uploads/UploadsPageHeader.tsx`
- `src/components/uploads/UploadsWorkspace.tsx`
- `src/components/uploads/uploads-copy.ts`
- `src/app/(protected)/uploads/page.tsx`
- `src/app/(protected)/uploads/loading.tsx`

`UploadsPageHeader` owns the page-level header experience: title, subtitle, primary upload action, disabled bulk-upload placeholder, search/filter controls, and compact metrics. The workspace passes existing upload state and handlers into the header, so header controls update the same recent-upload list/grid already used by the workspace body.

## Design Decisions

1. **Header is part of the client workspace** — The `Upload Record` CTA needs direct access to the hidden file input. Keeping the header inside `UploadsWorkspace` avoids global events or indirect DOM coupling.
2. **Search and filters moved to the header** — PD-977 calls for a header-ready filter/search placeholder. The controls are functional now and drive the recent uploads preview, reducing duplicated controls in the body.
3. **Bulk Upload is visible but inactive** — The disabled action reserves future layout space without implying bulk uploads are currently available.
4. **Stitch-style hierarchy stays prominent** — The header uses a teal/trust gradient, large upload icon, rounded glass control panel, compact status badges, and strong contrast for a premium command-center feel.
5. **Accessibility is explicit** — The header is labeled by its `h1`, controls use ARIA labels, the disabled placeholder includes status text, and counters use polite live updates.

## Extension Points

- Wire `Bulk Upload` to a future batch intake flow by replacing the disabled button with a handler and preserving the current placement.
- Add richer filter controls to `UploadsPageHeader` without changing `RecentUploadsPanel`; the body already receives filtered results.
- Promote the queue/archive counters into live data once backend upload state is available.

## Validation

- `npx eslint "src/components/uploads/UploadsWorkspace.tsx" "src/components/uploads/UploadsPageHeader.tsx" "src/components/uploads/uploads-copy.ts" "src/app/(protected)/uploads/page.tsx" "src/app/(protected)/uploads/loading.tsx" --fix`
- `npx tsc --noEmit`
- IDE lints: clean for edited uploads files
