# PD-952 — Family Vault refactor cross-device test

## Scope

Parent: PD-947 — Refactor Family Vault Components.

Screens and components under test:

- `/family-vault/ui-standards`
- `/family-vault/ui-standards/validation`
- `/family-vault/ui-standards/spacing`
- `/family-vault/ui-standards/tabs`
- `/family-vault/ui-standards/modals-drawers`
- `/family-vault/ui-standards/testing`
- `/family-vault/ui-standards/documentation`
- `CreateProfileWizard` text fields via `FamilyVaultTextField`
- `FamilyMemberGrid`, `FamilyVaultSummary`, and `FamilyVaultQuickActions` section rhythm
- `ProfileScreenTabNav` via `RoutePillNav`
- `Drawer` width contract (`sm`, `md`, `lg`)

## Device matrix

| Check | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| Standards side navigation stacks or scrolls without clipping | | | |
| Validation field states remain readable and tap targets are usable | | | |
| Spacing screen grids preserve `gap-md` rhythm | | | |
| Route pills scroll horizontally and keep visible active state | | | |
| Drawer previews fit viewport height and body scrolls internally | | | |

## Keyboard and accessibility

| Check | Pass |
|-------|------|
| Route-pill nav uses links with `aria-current=\"page\"` for the active route | |
| Validation errors use `role=\"alert\"`; inputs use `aria-invalid` and `aria-describedby` | |
| Drawer focus moves into the dialog, traps Tab, closes on Escape, and returns to the opener | |
| Close button, backdrop click, and explicit Cancel/Done actions all close the drawer | |
| Reduced-motion users are not dependent on animation to understand state changes | |

## Browser spot-check

| Browser | Result | Notes |
|---------|--------|-------|
| Chrome | | |
| Edge | | |
| Safari (if available) | | |

## Automated checks

- `npx tsc --noEmit`
- `npm run lint`

## Notes

No new end-to-end framework is introduced for PD-952. This document is the manual acceptance matrix for the Family Vault refactor route family and the shared primitives it exercises.
