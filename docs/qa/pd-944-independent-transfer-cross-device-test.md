# PD-944 — Independent transfer placeholder — cross-device and browser test pass

**Route:** `/family-vault/:profileId/independent-transfer`  
**Build:** complete this matrix after a production build or `next dev` with representative accounts.

## Preconditions

- One profile with `releaseReadinessState !== "independentAlready"` (entry link visible on Release readiness card; placeholder page).
- One self-managed profile with `independentAlready` (no entry link; if the URL is opened manually, not-applicable state + back to overview).

## Viewports

| Check | Mobile (e.g. 390×844) | Tablet (e.g. 768×1024) | Desktop (≥1280) |
|-------|------------------------|------------------------|-----------------|
| PageShell kicker, `h1`, and breadcrumbs readable; no overflow clipping | | | |
| Hero card: left border accent, body text comfortable line length | | | |
| Primary button full width on small viewports, min ~44px height | | | |
| Release card entry link: tap/click target ≥ 44px height | | | |

## Input and a11y

| Check | Pass |
|-------|------|
| Keyboard: Tab through profile overview into Release card entry link and drawer trigger in logical order | |
| `Enter` / activation on entry link navigates to independent-transfer | |
| Focus visible on focusable controls (including disabled primary) | |
| `prefers-reduced-motion: reduce` (OS setting): no jarring motion; entry animation is suppressed or minimal | |
| Screen reader: one `h1` on destination page; hero uses `h2` | |

## Browsers (spot-check)

| Browser | Version (approx.) | Load page, no console errors | Placeholder + not-applicable |
|---------|-------------------|------------------------------|------------------------------|
| Chrome | | | |
| Edge | | | |
| Safari (if available) | | | |

## Notes

- No Playwright e2e was added for this ticket; this document is the acceptance record for PD-944.
