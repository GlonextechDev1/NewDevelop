# PD-947 — Family Vault UI standards

## Route family

Protected standards routes:

- `/family-vault/ui-standards`
- `/family-vault/ui-standards/validation` — PD-949
- `/family-vault/ui-standards/spacing` — PD-948
- `/family-vault/ui-standards/tabs` — PD-950
- `/family-vault/ui-standards/modals-drawers` — PD-951
- `/family-vault/ui-standards/testing` — PD-952
- `/family-vault/ui-standards/documentation` — PD-953

Route helpers live in `src/config/routes.ts`:

- `ROUTES.familyVaultUiStandards`
- `ROUTES.familyVaultUiStandardsScreen(screenId)`

## Shared primitives

- `FamilyVaultStandardsShell` — PageShell-based standards layout with route navigation, large icon treatment, and PD-947 visual language.
- `FamilyVaultTextField` / `FamilyVaultTextarea` — field chrome for label, helper, success, error, `aria-invalid`, `aria-describedby`, and `role="alert"`.
- `FamilyVaultSectionHeader` — shared section heading/subtitle/actions layout.
- `familyVaultGridClass` / `familyVaultMetricGridClass` — reusable grid rhythm constants.
- `RoutePillNav` — shared route-backed pill navigation. `ProfileScreenTabNav` now consumes it.
- `Drawer` width contract — `sm`, `md`, `lg`; Create Profile uses `lg`, Release Key detail uses `md`.

## Decisions

1. **Dedicated screens, shared implementation** — Each subtask gets a route because PD-947 requires dedicated screens, but the screens intentionally use production primitives so they improve the app rather than becoming static demos.
2. **Validation before layout** — The create-profile wizard is the highest-impact form path. Field semantics and validation copy were standardized first, then reused by the validation standards screen.
3. **Route pills instead of ARIA tabs** — Profile workspace navigation changes route segments. The shared primitive therefore renders links with `aria-current="page"` rather than a `tablist`.
4. **Drawer widths are explicit** — The previous `width` prop existed but did not affect layout. It now maps to actual max widths so modal-like Family Vault surfaces can choose an intentional density.
5. **Manual QA remains the acceptance record** — No new e2e framework was added for this refactor. PD-952 documents the cross-device, keyboard, browser, and reduced-motion checks.

## QA

Manual matrix: `docs/qa/pd-952-family-vault-refactor-cross-device-test.md`.
