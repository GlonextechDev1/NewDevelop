# PD-954 — Family Vault responsive standards

## Route

- Product-readable reference: `/family-vault/ui-standards/responsiveness`
- Route registration: `FAMILY_VAULT_STANDARDS_SCREENS` in `src/components/family-vault/ui-standards-copy.ts`
- QA matrix: `docs/qa/pd-954-family-vault-responsiveness-pass.md`

## Decisions

1. **Protected shell breakpoint moves to `lg`** — Tablet widths keep the mobile drawer and top-nav menu/search controls. The desktop sidebar now starts at `lg`, preserving content width through the 768–1023px range.
2. **Standards nav stacks as a grid before `xl`** — The UI standards side rail is only sticky at `xl`; before that, its links use a compact responsive grid to avoid a tall single-column nav above content.
3. **Route pills are touch-safe** — `RoutePillNav` links keep `min-h-11` so profile/standards navigation remains usable on tablets and mobile fallback.
4. **Family Vault header prioritizes action clarity** — The primary Add Profile action is full-width before `sm`; filter and sort controls flex with 44px minimum touch height.
5. **Drawer shell respects mobile viewport safety** — Drawer padding now accounts for safe-area insets and uses mobile-friendly header padding while preserving the existing focus trap and close paths.

## Breakpoint targets

- Desktop: `1440px+`
- Smaller laptop: `1024px–1366px`
- Tablet: `768px–1024px`
- Mobile fallback: `360px–430px`

## Validation

Use `npx tsc --noEmit`, `npm run lint`, and the PD-954 QA matrix for manual breakpoint acceptance.
