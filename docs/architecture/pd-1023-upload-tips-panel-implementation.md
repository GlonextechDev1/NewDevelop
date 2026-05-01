# PD-1023 — Upload Tips Panel Implementation

## Scope

PD-1021 adds a "Best Results" tips panel to gently guide users toward higher-quality uploads before they submit records to the vault.

The implemented surface appears in the guided upload drawer's file-selection step, where the advice is closest to the user's file choice.

## Files

- `src/components/uploads/uploads-copy.ts`
  - Owns `UPLOADS_COPY.bestResults`.
  - Stores the panel eyebrow, title, description, tips, and reassurance footer.
- `src/components/uploads/UploadBestResultsPanel.tsx`
  - Reusable panel component.
  - Renders all text from `UPLOADS_COPY.bestResults`.
- `src/components/uploads/steps/UploadFilesStep.tsx`
  - Places `UploadBestResultsPanel` before accepted file guidance and the file dropzone.

## Content Decisions

Tips are concise, practical, and non-blocking:

- Use clear scans or photos.
- Keep one document type together.
- Include every page.
- Avoid cropped text.

The footer reassures users that imperfect records can still be uploaded. This preserves a gentle tone while encouraging better quality.

## Component Design

`UploadBestResultsPanel` follows the existing Nexus upload UI pattern:

- rounded glass-style panel
- decorative `ScanLine` header icon
- responsive two-column tips grid on larger screens
- compact one-column reading flow on mobile
- `CheckCircle2` icons as visual support for each tip

The component intentionally receives no props today. It can become prop-driven later if another upload surface needs alternate tips.

## Accessibility

The panel uses:

- `aria-labelledby` connected to the visible title
- `aria-describedby` connected to the visible description
- a screen-reader-only label for the tips list
- decorative icons marked with `aria-hidden`
- semantic `section`, heading, `ul`, and `li` markup

The panel is informational and non-interactive, so it does not add keyboard stops.

## Responsive Behavior

The panel is designed to fit inside the upload drawer:

- Mobile: single-column tips for easy vertical scanning.
- Larger screens: two-column tips to reduce height inside the drawer.
- Padding increases slightly at `sm` and above.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier check for changed upload files
- Cursor lints for changed upload files
- dev server smoke check: `/uploads` compiles and returns 200

Manual visual QA is still recommended for drawer spacing on narrow devices.
