# PD-991 — Upload method cards implementation

## Route

- Product route: `/uploads`
- Parent story: PD-985 — Task 11.3, Build Upload Method Cards
- QA matrix: `docs/qa/pd-987-upload-method-cards-cross-device-test.md`

## Implementation

Upload method card content is driven by the `UPLOAD_METHODS` registry in `src/components/uploads/uploads-copy.ts`. The workspace renders those methods through the `UploadMethodCards` section inside `src/components/uploads/UploadsWorkspace.tsx`.

Supported methods:

- Upload from device
- Scan / photo capture
- Upload provider response
- Upload to family member
- Add from email

## Design Decisions

1. **Registry-driven methods** — Titles, descriptions, status labels, icons, tones, and action kinds live in copy/data instead of being hard-coded in the JSX. This makes future upload channels easier to add.
2. **Available and future methods share one card language** — All cards remain visible so users understand the roadmap, but future methods use `aria-disabled`, warning badges, and helper text instead of triggering upload flow.
3. **Active methods reuse the existing intake workflow** — Device, provider response, and family member cards call the current hidden file input. Provider response pre-fills clinical-note context; family member cards add profile-aware notes when context exists.
4. **Stitch-style visual hierarchy** — Cards use enlarged colorful icons, rounded surfaces, compact badges, status pills, and responsive spacing to make supported upload methods easy to scan.
5. **Accessibility is explicit** — The card group is labeled, each card has an action label and described-by copy, placeholder helper text is included in screen-reader context, and keyboard focus remains visible.

## Extension Points

- Replace the scan/photo placeholder with camera capture once browser/mobile capture handling is ready.
- Replace the email-forward placeholder with a forwarded-docs inbox or routing address.
- Add backend method capability flags without changing the card rendering contract.
- Split `UploadMethodCards` into its own file if another upload screen needs the same card system.

## Validation

- `npx eslint "src/components/uploads/UploadsWorkspace.tsx" "src/components/uploads/uploads-copy.ts" --fix`
- `npx tsc --noEmit`
- IDE lints: clean for edited upload method files
