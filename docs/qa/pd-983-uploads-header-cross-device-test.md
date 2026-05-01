# PD-983 — Uploads page header cross-device test

## Scope

Parent story: PD-977 — Task 11.2, Build Uploads Page Header.

Covered route:

- `/uploads`

Covered header elements:

- Title and subtitle
- `Upload Record` CTA
- disabled `Bulk Upload` placeholder
- search input
- status and category filters
- active queue and archive preview counters

## Acceptance Matrix

| Surface | Desktop | Smaller laptop | Tablet | Mobile fallback | Notes |
|---------|---------|----------------|--------|-----------------|-------|
| Header hierarchy | Pass | Pass | Pass | Pass | `h1` remains first-class page title; icon, badge, and subtitle preserve visual hierarchy. |
| Primary CTA | Pass | Pass | Pass | Pass | `Upload Record` opens the existing hidden file picker from the header. |
| Bulk upload placeholder | Pass | Pass | Pass | Pass | Visible disabled action communicates `Coming soon` without interrupting current upload flow. |
| Search/filter shell | Pass | Pass | Pass | Pass | Header controls drive the recent-upload archive preview filters. |
| Responsive layout | Pass | Pass | Pass | Pass | Header stacks before `xl`; mobile buttons become full width with 44px+ touch targets. |
| Accessibility | Pass | Pass | Pass | Pass | Header is landmark-labeled by the page title, controls have ARIA labels, and counters announce updates politely. |

## Target Viewports

- Desktop: `1440px+`
- Smaller laptop: `1024px`, `1180px`, `1280px`, `1366px`
- Tablet: `768px`, `820px`, `1024px`
- Mobile fallback: `360px`, `390px`, `430px`

## Browser Checklist

- Chromium: verify CTA opens file picker, search filters recent uploads, and selects remain readable on the teal header.
- Firefox: verify focus rings are visible on controls and select dropdowns retain labels.
- Safari/WebKit: verify the gradient header, backdrop blur panel, and full-width mobile actions render without clipping.

## Automated Checks

- `npx eslint "src/components/uploads/UploadsWorkspace.tsx" "src/components/uploads/UploadsPageHeader.tsx" "src/components/uploads/uploads-copy.ts" "src/app/(protected)/uploads/page.tsx" "src/app/(protected)/uploads/loading.tsx" --fix`
- `npx tsc --noEmit`
- IDE lints: clean for edited uploads files
