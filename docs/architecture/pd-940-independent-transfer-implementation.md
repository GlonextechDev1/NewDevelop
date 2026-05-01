# Independent transfer placeholder (PD-940)

## Route

- **URL:** `/family-vault/:profileId/independent-transfer`
- **Config helper:** `ROUTES.familyVaultProfileIndependentTransfer(profileId)` in `src/config/routes.ts`
- **Source:** `src/app/(protected)/family-vault/[profileId]/independent-transfer/page.tsx`
- **Layout:** Inherits the profile workspace shell from `src/app/(protected)/family-vault/[profileId]/layout.tsx` (tabs + right rail) with `PageShell` on the page for the PD-163 kicker + title + breadcrumbs stack.

## Copy and gating

- **Module:** `src/components/profile-detail/independent-transfer-copy.ts` (PD-945)
- **Gating rules:**
  - **Placeholder (default):** All release-readiness states except `independentAlready`, including `null` → card state `privatelyManaged`. Renders the hero card with a **disabled** “Start transfer setup” action and static explanatory copy (no backend).
  - **Not applicable:** `releaseReadinessState === "independentAlready"`. Renders a short “not needed for this profile” state with a link back to the profile overview. Direct navigation to the URL is supported for deep links and QA.
- **Entry CTA (profile overview):** `Prepare for independent ownership` on the Release Key Status Card, shown only when `shouldShowIndependentTransferEntry(profile)` is true (same as placeholder gating). Implemented in `IndependentTransferEntryLink.tsx`.

## Design decisions (ADR-style)

1. **Dedicated route** — A single, bookmarkable place anchors the future workflow, matches Stitch-style “destination” screens, and keeps registry `[section]` routes free of one-off marketing flows.
2. **Placeholder CTA** — The primary control is disabled with explicit copy so users are never misled into thinking a transfer has started. A polite `role="status"` / `aria-live` region on the card carries stub messaging for assistive technology.
3. **Telemetry** — A narrow enum `INDEPENDENT_TRANSFER_ACTION_IDS` in `src/lib/profile-detail/hero-telemetry.ts` records navigation from the release card (`independent-transfer-entry-navigate`) without overloading the forward-declared `release-status-view-*` ids.

## Related

- Accessibility expectations for the screen are exercised in the PD-944 manual matrix (`docs/qa/pd-944-independent-transfer-cross-device-test.md`).
