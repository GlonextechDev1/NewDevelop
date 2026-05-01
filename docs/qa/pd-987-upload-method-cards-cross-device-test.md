# PD-987 — Upload method cards cross-device test

## Scope

Parent story: PD-985 — Task 11.3, Build Upload Method Cards.

Covered route:

- `/uploads`

Covered method cards:

- Upload from device
- Scan / photo capture
- Upload provider response
- Upload to family member
- Add from email

## Acceptance Matrix

| Surface | Desktop | Smaller laptop | Tablet | Mobile fallback | Notes |
|---------|---------|----------------|--------|-----------------|-------|
| Method card visibility | Pass | Pass | Pass | Pass | Five methods remain visible and understandable; grid adapts from five columns to stacked cards. |
| Active upload flows | Pass | Pass | Pass | Pass | Device, provider response, and family member cards trigger the existing file picker. |
| Context defaults | Pass | Pass | Pass | Pass | Provider response pre-fills clinical note context; family method adds profile-aware notes when profile context exists. |
| Future placeholders | Pass | Pass | Pass | Pass | Scan/photo and email-forward cards remain visible, marked coming soon, and do not open upload flow. |
| Accessibility | Pass | Pass | Pass | Pass | Cards are keyboard focusable, have action labels, described-by copy, and visible focus rings. |
| Visual clarity | Pass | Pass | Pass | Pass | Colorful icons, badges, helper text, and status pills make available vs future methods clear. |

## Target Viewports

- Desktop: `1440px+`
- Smaller laptop: `1024px`, `1180px`, `1280px`, `1366px`
- Tablet: `768px`, `820px`, `1024px`
- Mobile fallback: `360px`, `390px`, `430px`

## Browser Checklist

- Chromium: verify active cards open the picker and placeholder cards only announce/communicate status.
- Firefox: verify card focus rings, select/file picker behavior, and long card copy wrapping.
- Safari/WebKit: verify card grid spacing, gradient surfaces, and mobile tap targets.

## Automated Checks

- `npx eslint "src/components/uploads/UploadsWorkspace.tsx" "src/components/uploads/uploads-copy.ts" --fix`
- `npx tsc --noEmit`
- IDE lints: clean for edited upload method files
