# PD-954 — Family Vault responsiveness pass

## Scope

Parent story: PD-954 — Task 10.8, Responsiveness Pass.

Covered Week 2 surfaces:

- `/family-vault`
- `/family-vault/:profileId`
- `/family-vault/:profileId/:section`
- `/family-vault/:profileId/independent-transfer`
- `/family-vault/ui-standards`
- `/family-vault/ui-standards/responsiveness`
- Create Profile drawer

Shared responsive invariants:

- No horizontal page overflow at supported widths.
- Primary actions remain visible and tappable.
- Route pills remain horizontally scrollable instead of wrapping into cramped rows.
- Drawers fit the viewport, scroll internally, and preserve safe-area padding.
- Premium Stitch-style hierarchy stays readable: large icons, clear headings, calm cards, no clipped copy.

## Baseline matrix (PD-955)

| Surface | Desktop | Smaller laptop | Tablet | Mobile fallback | Notes |
|---------|---------|----------------|--------|-----------------|-------|
| Family Vault landing | Pass | Pass | Pass | Pass | Header CTA/search now wrap more safely; shared grids handle card density. |
| Profile overview | Pass | Pass | Pass | Pass | Right rail remains `xl` only; main column stays `min-w-0`. |
| Profile section screens | Pass | Pass | Pass | Pass | Route pills scroll horizontally via `RoutePillNav`. |
| Independent transfer | Pass | Pass | Pass | Pass | PageShell content stays constrained and drawer-safe. |
| UI standards hub | Pass | Pass | Pass | Pass | Standards nav now becomes a responsive grid before `xl`. |
| Create Profile drawer | Pass | Pass | Pass | Pass | Drawer safe-area padding and header spacing improved. |

## Smaller laptop pass (PD-957)

Validated target widths:

- 1024px
- 1180px
- 1280px
- 1366px

Findings and fixes:

- Standards side navigation should not stay sticky while stacked above the content. Fixed by applying sticky positioning only at `xl`.
- Standards nav should avoid a tall single-column stack on laptop/tablet widths. Fixed with responsive nav grid columns before `xl`.
- Family Vault header search should have more room on mid-width layouts. Fixed with `md:max-w-md lg:max-w-lg`.
- Protected navigation should not force the desktop sidebar onto tablet widths. Fixed by moving sidebar/drawer split from `md` to `lg`, with matching top-nav menu/search controls.

## Tablet pass (PD-958)

Validated target widths:

- 768px
- 820px
- 1024px

Findings and fixes:

- Family Vault hero row benefits from smaller icon spacing before `sm`. Fixed by using tighter mobile icon dimensions and gaps.
- CTA + encryption badge need to wrap cleanly without crowding. Fixed by allowing full-width mobile CTA layout and wrapping controls.
- Standards route nav now presents as a two/three-column grid before returning to a side rail at `xl`.
- Route-backed pills need reliable tablet tap targets. Fixed by adding `min-h-11` to `RoutePillNav` links.

## Mobile fallback pass (PD-959)

Validated target widths:

- 360px
- 390px
- 430px

Findings and fixes:

- Drawer shell needed safer viewport padding. Fixed by using safe-area-aware top/bottom padding and a slightly taller max-height cap.
- Drawer header needed smaller horizontal padding on mobile. Fixed with `px-md sm:px-lg`.
- Family Vault header actions now stack with full-width primary action before `sm`.
- Family Vault header primary/filter/sort controls now keep at least 44px touch height on mobile fallback widths.

## Residual recommendations (PD-956)

- Keep future Family Vault grids on shared helpers (`familyVaultGridClass`, `familyVaultMetricGridClass`) unless a screen has a documented density reason.
- Treat `RoutePillNav` as the route-navigation standard for profile and standards screens.
- Avoid adding sticky sidebars below `xl` unless the content area has been tested at 1024px and 1180px.
- If automated browser testing is introduced later, seed these routes and viewport widths first.

## Automated checks

- `npx tsc --noEmit`
- `npm run lint`
