# PD-913 — Quick Action Strip Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-910 — Task 10.1 — Build Quick Action Strip](https://glonextech.atlassian.net/browse/PD-910) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-913 — Test Quick Action Strip Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-913)
> **Sibling subtasks already shipped under PD-910:** [PD-911 — Integrate Action Handlers for Quick Actions](https://glonextech.atlassian.net/browse/PD-911) (absorbed scope: `QuickActionStrip.tsx` client component + `quick-action-strip-copy.ts` microcopy module + `quick-action-strip-handlers.ts` URL builder + `QUICK_ACTION_STRIP_ACTION_IDS` telemetry enum + `page.tsx` / `loading.tsx` composition + barrel re-exports) · [PD-914 — Ensure Visual Clarity and Accessibility of Action Strip](https://glonextech.atlassian.net/browse/PD-914) (visual-clarity + a11y + microcopy spec; 8 ARIA ADRs; 12 tone gates; 20-item acceptance gate; 6 appendices) · [PD-912 — Document Quick Action Strip Implementation and Usage](https://glonextech.atlassian.net/browse/PD-912) (operational implementation reference; 6 load-bearing ADRs; 4 extension recipes; 20 verified-contract invariants).
>
> **Artefact under test:**
>
> - The strip surface in `src/components/profile-detail/QuickActionStrip.tsx` — a **client component** (`"use client"`; see PD-914 §3.1 ADR-1 + PD-912 §5 ADR-1 for the browser-API rationale) that renders `<Card><CardContent><div role="group" aria-label="Quick actions for {firstName}">…</div>{showStub && <div role="status">…</div>}</CardContent></Card>` containing five interactive tiles (4 `<a>` via `next/link`, 1 `<button>` stub), a local `useState<boolean>` for stub visibility, a `useRef<Timeout>` for the auto-hide timer, and a mount-cleanup `useEffect` that clears any active timer on unmount. Composed into the page via `page.tsx` rendering `<QuickActionStrip profile={profile} />` inside the `sections` slot fragment, between `<ProfileSummaryCards>` and the registry-driven `sections.map(…)`.
> - The microcopy constant in `src/components/profile-detail/quick-action-strip-copy.ts` — `QUICK_ACTION_STRIP_COPY` verbatim from PD-914 Appendix B: one group-aria-template (`Quick actions for {firstName}`) + five action entries (`uploadDocument`, `addHealthEvent`, `requestProviderRecords`, `shareRecords`, `manageProfile`), each with `label` + `description` + `ariaTemplate`; `manageProfile` additionally carries `stubMessage`. `interpolate` is imported from `profile-hero-copy.ts` (shared helper, DRY per PD-912 §4.2).
> - The URL builder in `src/components/profile-detail/quick-action-strip-handlers.ts` — `buildQuickActionStripHrefs(profile)` returns a frozen shape with four keys (`upload`, `timeline`, `requests`, `shareRecords`); each value is a `?profileId=<id>&profileName=<firstName>`-suffixed route path; `shareRecords` additionally carries `&mode=records` (forward-declared contract with `/shares`; PD-912 §4.3).
> - The telemetry enum in `src/lib/profile-detail/hero-telemetry.ts` — five new ids in `QUICK_ACTION_STRIP_ACTION_IDS` (`strip-upload-document`, `strip-add-health-event`, `strip-request-provider-records`, `strip-share-records`, `strip-manage-profile-stub`) + `QuickActionStripActionId` type alias + widened `ProfileDetailActionId` union. Emission rule: **tap-driven, telemetry-before-navigation** (PD-914 §3.6 ADR-6).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — six new re-exports: `QuickActionStrip` (default), `QUICK_ACTION_STRIP_COPY` (value) + `QuickActionStripCopy` (type), `buildQuickActionStripHrefs` (value) + `QuickActionStripHrefs` (type).
> - The page composition in `src/app/(protected)/family-vault/[profileId]/page.tsx` — one import line extended (`QuickActionStrip` added to `@/components/profile-detail` destructure) and one new line (`<QuickActionStrip profile={profile} />` inside the `sections` fragment).
> - The loading-skeleton parity in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — a new `<Card>` containing a 5-tile placeholder cluster, placed between the hero skeleton and the section-stack skeleton. Each tile skeleton renders an icon-box placeholder + label-row placeholder + description-row placeholder on `min-h-[5.5rem] min-w-[9.5rem]`. Breakpoint grid mirrors the live strip (horizontal scroll on mobile, 5-col grid at `lg:`).
>
> **Deliberately NOT touched** (per PD-914 §1.3 hero-strip coexistence + PD-912 §1.4 deliberately-unchanged list, re-verified under this plan):
>
> - `src/components/profile-detail/ProfileHero.tsx` — hero identity card unchanged.
> - `src/components/profile-detail/ProfileHeroQuickActions.tsx` — hero quick-actions cluster unchanged; the strip **coexists** with it (PD-914 §1.3). Both surfaces share three destinations (`/uploads`, `/timeline`, `/requests`) but emit **distinct** telemetry ids (hero emits `upload-record` / `add-health-event` / `request-records`; strip emits `strip-upload-document` / `strip-add-health-event` / `strip-request-provider-records`).
> - `src/components/profile-detail/ProfileDetailShell.tsx` — shell unchanged; the `sections` slot is opaque-to-children (PD-864 ADR-2).
> - `src/components/profile-detail/ProfileSectionNav.tsx` — tab navigation unchanged.
> - `src/components/profile-detail/ProfileSummaryCards.tsx` — summary cards unchanged.
> - `src/components/profile-detail/section-registry.ts` — registry unchanged at N = 6 (the strip is a page-level sibling to the section stack, not a registry entry).
> - `src/lib/profile-detail/types.ts` / `dto/profile.ts` / `mappers/profile.ts` / `_mocks/profile-fixtures.ts` — no domain changes; the strip reads only pre-existing `DetailProfile` fields (`id`, `firstName`, `profileType`).
>
> **Design & specs:** [`docs/usability/pd-914-quick-action-strip-accessibility.md`](../usability/pd-914-quick-action-strip-accessibility.md) — §1 surface placement (sections-slot sibling, between summary cards and section stack) · §2 tile inventory (5 tiles, fixed order, 4 navigate + 1 stub) · §3 eight ARIA ADRs (`role="group"` not `toolbar` / `menu`; `aria-label="Quick actions for {firstName}"`; per-tile `aria-label` via `ariaTemplate`; `aria-hidden="true"` on every icon; `role="status"` polite on stub message; Tab-order + mixed Enter/Space activation; focus-visible ring; telemetry-before-navigation) · §4 twelve tone gates (sentence-case labels, imperative-verb descriptions, no `your`, no `!`, curly apostrophes, em-dashes, no `Coming soon`, no `TBD`, no emoji, no ASCII `--` / `'`, no "your"-register leaks, no tab-pattern drift) · §5 responsive contract (horizontal scroll mobile; 2 / 3 / 5 columns at `sm` / `md` / `lg`; ≥ 44 × 44 px touch target at every viewport) · §6 telemetry contract (Shape B 6th application; `strip-` prefix for hero-vs-strip disambiguation; emission fires before navigation starts) · §7 twenty-item acceptance gate · §8 known limitations (3 retrospective framings). Appendix B (verbatim `QUICK_ACTION_STRIP_COPY` constant) is the microcopy parity truth; Appendix C is the destination map; Appendix D is the telemetry-enum amendment; Appendix E is the fixture × viewport render matrix; Appendix F is the keyboard × screen-reader matrix.
>
> **Operational reference:** [`docs/architecture/pd-912-quick-action-strip-implementation.md`](../architecture/pd-912-quick-action-strip-implementation.md) §1 (file inventory — 4 new + 4 amended files + 8 deliberately-unchanged), §2 (request lifecycle — client hydration → initial render → click-to-emit for link tile → click-to-emit for stub tile → Suspense fallback), §3 (component composition — React tree, two local sub-components, module-level constants), §4 (data flow — closed `{profile}` prop surface, static copy lookup, `useMemo`'d hrefs and telemetry context), §5 (six load-bearing ADRs), §6 (local-dev runbook — how to observe strip / telemetry / stub / SSR), §7 (four extension recipes), §8 (20 verified-contract invariants V1–V20; V1–V10 are user-observable and this plan exercises them).
>
> **Companion plans to mirror:** [`docs/qa/pd-897-tab-navigation-cross-device-test.md`](./pd-897-tab-navigation-cross-device-test.md) (PD-913's closest structural sibling — same client-component contract, same telemetry-before-nav rule applied to a different surface, same device / browser / AT matrix baseline, same severity bands, same environment setup; PD-897 verified the *registry-driven* six-item nav with scrollspy + deep-link + history-API; PD-913 **simplifies** — no scrollspy, no deep-link, no history-API, but adds a stub-timer behaviour and a hero-strip coexistence sweep that PD-897 did not carry) · [`docs/qa/pd-873-profile-hero-cross-device-test.md`](./pd-873-profile-hero-cross-device-test.md) (the hero precedent plan; PD-913 inherits its per-profile URL-query probe pattern, its 6-second stub-timer scenario template, its `role="status"` politeness AT check, its disabled-action exemption — inverted: the strip has no disabled state) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-913 inherits its tile-sized-surface probe pattern, its touch-target ≥ 44 px rule, and its hero-vs-card coexistence-paradigm establishment — extended here to hero-vs-strip).
>
> **The load-bearing differences from PD-897:**
>
> 1. **PD-913 verifies two emission shapes.** PD-897's telemetry contract was click-only-on-navigation-target (no scroll emissions, no deep-link emissions). PD-913 adds a second emission shape: the stub tile's click emits a `strip-manage-profile-stub` event *and* surfaces an inline `role="status"` message (S6). Both behaviours must fire on the same tap; dropping either is Severity High.
> 2. **PD-913 verifies a runtime timer** (the 6-second stub auto-hide). PD-897 had no timers. PD-913 S6 asserts the message appears on tap, S7 asserts it auto-hides at 6 s ± 500 ms tolerance, S7 also asserts re-tap resets the window. A leak (timer keeps firing after unmount → setState-on-unmounted warning in the console) is Severity High.
> 3. **PD-913 verifies hero-strip coexistence** — the single novel cross-surface contract introduced by PD-910. Shape: both surfaces render on the same page; both ship tiles that navigate to the same destinations (`/uploads`, `/timeline`, `/requests`); taps from each surface must emit *distinct* telemetry ids (`upload-record` vs `strip-upload-document`). S9 is dedicated to this.
> 4. **PD-913 verifies a mixed activation-key contract** (PD-914 §3.4 ADR-4). Tiles 1–4 are `<a>` and activate on `Enter` only. Tile 5 is `<button>` and activates on `Enter` **and** `Space`. The divergence is HTML-default and deliberate (PD-912 §5 ADR-4). S10 exercises both.
> 5. **PD-913 does NOT verify** an `IntersectionObserver`, a deep-link URL hash contract, `history.pushState` / `replaceState`, scrollspy-band tuning, `prefers-reduced-motion` (the strip has no geometric animation — only a 150 ms colour transition which is WCAG 2.3.3 exempt per PD-914 §9 limitation #6). These are PD-897 concerns that do not exist on this surface; **any** motion / reduced-motion / history findings that appear here are by definition unrelated to this artefact and should be reported on the parent PD-851 page QA (PD-868) or the tab navigation plan (PD-897).
> 6. **PD-913 hardens the banned-string sweep** with three additions specific to the strip (per PD-914 §4):
>    - No **disabled-state vocabulary** (`(disabled)`, `Not available`, `Unavailable`, `Locked`) — the strip has no disabled tiles at v1. Future regressions that silently disable a tile via `aria-disabled` or a visual dim must fail the sweep.
>    - No **"tap to"** / **"click to"** imperative verbs at the start of descriptions — the descriptions are sentence-case imperative phrases without second-person "you"-framing (`Add a file to this profile`, not `Click to add a file`).
>    - No **`Coming soon`** / **`Not yet available`** body copy in any tile. The stub message on `Manage profile` (`Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard.`) is the ratified form; any drift to `Coming soon` / `TBD` / `N/A` is Severity High.
> 7. **PD-913 verifies per-fixture uniformity via an 8-fixture sweep** (PD-914 Appendix E). The strip's rendered HTML is identical across all fixtures save four per-tile `?profileId`/`?profileName` query-string values and four per-tile `aria-label` interpolations (one per tile that carries `{firstName}`). S2 is dedicated.

---

## 1. Purpose

Validate that the Quick Action Strip is **tile-count-stable, registry-orthogonal, landmark-correct, per-profile-faithful, microcopy-parity-preserved, telemetry-before-navigation-clean, stub-timer-accurate, hero-coexistence-distinct, keyboard-navigable, focus-visible, responsive-layout-correct, skeleton-parity-preserved, and client-hydration-safe** across the device / browser / assistive-tech matrix — with particular attention to:

- **Tile-count-and-order sweep** (PD-914 §2 — *tile inventory gate*; PD-912 §8 V1). The rendered `role="group"` must contain exactly five focusable tile children, in the fixed order (`Upload document` → `Add health event` → `Request provider records` → `Share records` → `Manage profile`), regardless of fixture or viewport. Any drift — a missing tile, an extra tile, an out-of-order tile, a label variant — is Severity High under S1.

- **Landmark a11y sweep** (PD-914 §3 ADR-1 + ADR-2 + ADR-3 — *group + per-tile aria gate*; PD-912 §8 V2 + V3). Exactly **one** `role="group"` inside the strip's card with `aria-label="Quick actions for {firstName}"`. Each of the five tiles carries its own `aria-label` via `ariaTemplate` interpolation (the group label is not a substitute). Every `<svg>` icon has `aria-hidden="true"`. The `role="group"` is deliberately chosen over WAI-ARIA `toolbar` / `menu` / `menubar` (PD-914 §3.1 ADR-1 — toolbar would force roving-tabindex + arrow-key navigation which is not appropriate for 5 independent nav links + 1 button).

- **Per-profile interpolation sweep** (PD-914 Appendix B — *interpolation parity gate*; PD-912 §8 V3 + V15). Every `{firstName}` placeholder must resolve to the current profile's `firstName` — no `{firstName}` literal remains in the rendered DOM; no profile renders with a different profile's name (state-bleed probe — navigate from `/family-vault/sophia` to `/family-vault/james` and confirm the group aria-label updates from `Quick actions for Sophia` to `Quick actions for James`).

- **URL-query sweep** (PD-914 Appendix C — *destination parity gate*; PD-912 §8 V13 + V14). The four navigating tiles emit URLs of shape `/<path>?profileId=<id>&profileName=<firstName>`; `shareRecords` additionally carries `&mode=records`. Query-string encoding must survive unusual fixture inputs (long names, hyphens, Unicode — none of the seven canonical fixtures trigger these, so the synthesised fixture under shape H in §3.3 is the edge probe).

- **Telemetry-before-navigation sweep** (PD-914 §3.6 ADR-6 — *emission ordering gate*; PD-912 §8 V8). When a navigating tile is tapped, the `[hero-action]` breadcrumb must appear in the DevTools Console **before** the destination page begins rendering. The ordering is observable via (a) Console preserved across navigation (DevTools → Settings → Preserve log on navigation = ON), (b) the timestamp on the breadcrumb vs the Network panel's navigation start. A lost emission (navigation fires but no breadcrumb in the preserved log) is Severity High; a late emission (breadcrumb appears *after* destination first-paint) is Severity Medium (operationally equivalent for analytics, but violates the documented contract).

- **Hero-strip coexistence sweep** (PD-914 §1.3 + §6.2 — *dual-surface distinct-ids gate*; PD-912 §8 V16). On the same profile detail page, both the hero's `ProfileHeroQuickActions` cluster and the strip render. Taps from the hero must emit hero-prefixed ids (`upload-record`, `add-health-event`, `request-records`, `share-profile`, `edit-profile-stub`); taps from the strip must emit `strip-`-prefixed ids. No id crossover: the string `strip-upload-record` should never appear in a breadcrumb; the string `upload-record` should never be emitted from a strip tap.

- **Stub-timer sweep** (PD-914 §3.5 ADR-5 + §4.4 — *declarative stub gate*; PD-912 §8 V5 + V6). Tapping the `Manage profile` tile (a) emits `strip-manage-profile-stub` telemetry, (b) reveals a `role="status"` message below the tile row containing the PD-914 Appendix B stub-message verbatim, (c) auto-hides the message after 6000 ms ± 500 ms tolerance, (d) re-tapping within the 6-second window cancels the pending timer and re-schedules a new 6-second window. Navigating away mid-visibility does not leak the timer (no `setState on unmounted component` warning in the console). Any leak, any auto-hide violation, any missing emission is Severity High.

- **Mixed activation-key sweep** (PD-914 §3.4 ADR-4 + Appendix F — *keyboard interaction gate*; PD-912 §8 V11). Tab / Shift-Tab traverse the five tiles in DOM order (no roving-tabindex). On a focused `<a>` tile (1–4), `Enter` activates (navigates); `Space` does **not** (native `<a>` behaviour). On the focused `<button>` tile (5), both `Enter` and `Space` activate (native `<button>` behaviour). Focus-visible ring appears on every tile that receives keyboard focus. Any deviation from HTML-default behaviour (e.g. `Space` on a link navigating, or `Space` on the stub button doing nothing) indicates a rogue `preventDefault` or a swallowed key event — Severity High.

- **Responsive-layout sweep** (PD-914 §5 — *responsive gate*; PD-912 §8 V9). At mobile (< 640 px), the five tiles render in a single horizontally-scrollable row (`overflow-x-auto`); each tile has `min-w-[9.5rem]` and `min-h-[5.5rem]`; scrollbar chrome is hidden; the fifth tile is reachable via native touch scroll, mouse wheel, or keyboard Tab (browser auto-scrolls focus into view). At `sm` (≥ 640 px), the grid flips to 2 columns (three rows: 2 + 2 + 1 orphan). At `md` (≥ 768 px), the grid flips to 3 columns (two rows: 3 + 2). At `lg` (≥ 1024 px), the grid flips to 5 columns (one row). No breakpoint should render fewer than 44 × 44 px touch targets; no breakpoint should clip a tile's label or description text.

- **Focus-visible sweep** (PD-914 §3.7 ADR-7 — *focus-ring gate*; PD-912 §8 V7). Each tile's focus ring is `ring-2 ring-ring ring-offset-2 ring-offset-background`. The ring is visible only when focus arrives via keyboard (`:focus-visible`) — not on pointer tap (browser-default). The ring's contrast ratio against the tile background and the card background both satisfy ≥ 3 : 1 (WCAG 2.4.7 + 1.4.11; PD-914 §5.2).

- **Contrast-ratio sweep** (PD-914 §5.2 — *colour contrast gate*; PD-912 §8 V10). Label text (`text-foreground`) against tile background meets WCAG AA ≥ 4.5 : 1. Description text (`text-foreground-secondary`) against tile background meets ≥ 4.5 : 1 (the description is the lowest-contrast rendered text, so it is the canary). Icon colour (`text-foreground-secondary`) against icon-box background meets ≥ 3 : 1 (non-text AA). Dark-mode tokens must also pass — theme toggle (if exposed) or manual dark-mode override.

- **Loading-skeleton parity sweep** (PD-912 §8 V18). During a cold navigation to `/family-vault/<id>`, the Suspense fallback (`loading.tsx`) must render exactly 5 tile-skeletons in a Card placed between the hero skeleton and the 6-section-stack skeleton. Tile-skeleton count ≠ 5 is Severity Medium (misleading first paint); section-stack-skeleton count ≠ 6 is Severity High but belongs on PD-897 / PD-903 (registry-parity invariant), not PD-913.

- **Client-component rendering AC sweep** (PD-912 §5 ADR-1 — *CSR-only gate*; inverted from the server-side Regime-C panel sweeps in PD-903). The strip must render in the client bundle — open DevTools → Network, filter to JS chunks, reload, and confirm a chunk containing the module reference for `QuickActionStrip` does ship. The SSR HTML payload will **not** contain the `<a>` / `<button>` / tile DOM directly because Next.js 14's streaming SSR serialises client components as Flight-payload seams (`$L<id>`) that resolve on the client during hydration. This is expected per PD-912 §2.2. Verify only via DevTools → Elements (after hydration) that the tile tree exists, and via the presence of `aria-label="Quick actions for {firstName}"` exactly once in the post-hydration DOM.

- **Tone-gate harden sweep** (PD-914 §4 — *tone gates gate*). The sweep inherits PD-891 / PD-897 / PD-877 bans (`your` / `Your`, lowercase `placeholder`, `Coming soon`, `TBD`, `N/A`, imperative `Go to` / `Jump to` / `Click to view`, `!`, emoji, ASCII `--`, ASCII `'`) and adds **three hardened items** specific to the strip (per PD-914 §4.1–§4.3):
  - **Disabled-state vocabulary** (`(disabled)`, `Not available`, `Unavailable`, `Locked`) — banned. The strip has no disabled tiles at v1.
  - **"Tap to" / "Click to"** at the start of descriptions — banned. Descriptions are imperative verb-first phrases (`Add a file to this profile`), not second-person instructions.
  - **"Records" vs "Record"** — the share and request destinations refer to plural `records` verbatim; a drift to singular `record` in any tile would misalign with the destination page's vocabulary.

- **Microcopy parity sweep across the rendered DOM** (PD-914 Appendix B — *parity gate*; PD-912 §8 V15). The strings in `QUICK_ACTION_STRIP_COPY.actions.<key>` must render verbatim:
  - `uploadDocument.label` = `Upload document`
  - `uploadDocument.description` = `Add a file to this profile`
  - `addHealthEvent.label` = `Add health event`
  - `addHealthEvent.description` = `Log an appointment or milestone`
  - `requestProviderRecords.label` = `Request provider records`
  - `requestProviderRecords.description` = `Ask a clinic to send records`
  - `shareRecords.label` = `Share records`
  - `shareRecords.description` = `Send records to a trusted contact`
  - `manageProfile.label` = `Manage profile`
  - `manageProfile.description` = `Review settings and permissions`
  - `manageProfile.stubMessage` = `Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard.` (contains U+2014 EM DASH, not ASCII `--`).

### The UX contract being validated

Each bullet below is a discrete assertion PD-911 + PD-914's close-outs claimed would hold at ship. Each is tagged with a letter (C1, C2, …) for cross-reference in §4 scenarios and §5 findings. The 20 contract items map 1:1 to PD-914 §7's 20-item acceptance gate and PD-912 §8 V1–V10 user-observable invariants.

1. **C1** The strip renders inside the shell's `sections` slot on `/family-vault/[profileId]`, between `<ProfileSummaryCards>` and the registry-driven section stack. Its outer container is a single `<Card>`.
2. **C2** The strip contains exactly one `<div role="group" aria-label="Quick actions for <firstName>">` carrying five focusable tile children, in the fixed order: Upload document → Add health event → Request provider records → Share records → Manage profile.
3. **C3** Tiles 1–4 are `<a>` elements produced by Next.js `<Link>` (with `prefetch={false}` per PD-912 §1.1); tile 5 is a `<button type="button">`. Each tile carries its own `aria-label` interpolated from its `ariaTemplate` with `{firstName}` resolved.
4. **C4** Each tile contains an icon (from `lucide-react`: `Upload`, `CalendarPlus`, `FileSearch`, `Share2`, `Settings` respectively) with `aria-hidden="true"`, a label, and a description. Labels and descriptions render the PD-914 Appendix B verbatim strings.
5. **C5** Tile 1 links to `/uploads?profileId=<id>&profileName=<firstName>`; tile 2 to `/timeline?profileId=<id>&profileName=<firstName>`; tile 3 to `/requests?profileId=<id>&profileName=<firstName>`; tile 4 to `/shares?profileId=<id>&profileName=<firstName>&mode=records` (note the **trailing `&mode=records`**).
6. **C6** Tapping tile 1 emits `{ action: 'strip-upload-document', profileId, profileType, at }` to the `[hero-action]` sink **before** navigation starts; tile 2 emits `strip-add-health-event`; tile 3 emits `strip-request-provider-records`; tile 4 emits `strip-share-records`.
7. **C7** Tapping tile 5 (a) emits `strip-manage-profile-stub` telemetry, (b) reveals an inline `<div role="status">` below the tile row containing the verbatim stub message, (c) auto-hides the message after 6000 ms ± 500 ms tolerance, (d) re-tapping within the 6-second window cancels the pending auto-hide and re-schedules a new 6-second window.
8. **C8** Navigating away from the page while the stub message is visible (or while the timer is armed) does not leak the timer; the `useEffect` cleanup fires on unmount; no `setState on unmounted component` React warning appears.
9. **C9** Hero-strip coexistence: on the same page, the hero's `ProfileHeroQuickActions` renders above the strip. Hero taps emit hero-prefixed ids (`upload-record`, …); strip taps emit `strip-`-prefixed ids. No id crossover.
10. **C10** Tab / Shift-Tab traverses the five tiles in DOM order 1 → 2 → 3 → 4 → 5. No roving-tabindex. Every tile is a Tab stop.
11. **C11** Activation keys: on tiles 1–4 (`<a>`), `Enter` navigates; `Space` does **not** activate. On tile 5 (`<button>`), both `Enter` and `Space` fire the stub logic.
12. **C12** Focus-visible ring appears on any tile that receives keyboard focus; ring is `ring-2 ring-ring ring-offset-2 ring-offset-background`. Ring does **not** appear on pointer tap (`:focus-visible`-only, not `:focus`).
13. **C13** Mobile (< 640 px): tiles render in a single horizontal-scrollable row; touch scroll + mouse wheel + Tab-focus-auto-scroll all reach the fifth tile; each tile ≥ 44 × 44 px touch target.
14. **C14** `sm` (≥ 640 px): 2-column grid (2 + 2 + 1 orphan). `md` (≥ 768 px): 3-column grid (3 + 2). `lg` (≥ 1024 px): 5-column grid (single row).
15. **C15** Contrast: label text ≥ 4.5 : 1 against tile background; description text ≥ 4.5 : 1 against tile background; icon colour ≥ 3 : 1 against icon-box background. Dark-mode tokens (if theme is toggled) must also pass.
16. **C16** Fixture neutrality: on all 8 fixtures (A–H in §3.3), the strip renders the same 5 tiles with the same labels / descriptions / icons. The only per-fixture variations are (i) the group aria-label's `{firstName}` resolution, (ii) the four per-tile aria-labels' `{firstName}` resolution, (iii) the four href query-string values (`profileId` + `profileName`), (iv) the telemetry event payload's `profileId` + `profileType` values.
17. **C17** Loading skeleton: during the Suspense window, `loading.tsx` renders exactly 5 tile-skeletons inside a Card, between the hero skeleton and the section-stack skeleton. Skeleton grid mirrors the live strip's breakpoint layout.
18. **C18** Client-component rendering: a JS chunk containing the `QuickActionStrip` module reference ships to the client on initial page load. SSR HTML does not contain the tile DOM directly (Next.js 14 streaming SSR serialises client components as Flight seams); post-hydration DOM does contain the tile tree.
19. **C19** Microcopy verbatim parity: the eleven strings enumerated in §1's "Microcopy parity sweep" bullet render verbatim in the respective DOM locations. The stub message contains U+2014 EM DASH and U+2019 RIGHT SINGLE QUOTATION MARK (curly apostrophe in `you can`); no ASCII `--` or ASCII `'` substitutes.
20. **C20** Tone-gate sweep: no banned strings (`your` / `Your`, `Coming soon`, `TBD`, `N/A`, `(disabled)`, `Not available`, `Unavailable`, `Locked`, `Tap to`, `Click to`, `current` as body copy, `!`, emoji, ASCII `--`, ASCII `'`) appear anywhere in the strip's rendered text content.

### PD-910 parent AC mapping

| PD-910 acceptance criterion | PD-913 contract item(s) | Covered by scenarios |
|-----------------------------|-------------------------|----------------------|
| *quick action strip renders on every profile-detail route* | C1, C2 | S1, S2 |
| *tiles match the five canonical actions* | C2, C3, C4 | S1, S4 |
| *actions navigate to the correct per-profile destination* | C5, C6 | S5 |
| *unbuilt surface has a graceful placeholder* | C7, C8 | S6, S7, S8 |
| *strip does not duplicate hero analytics* | C9 | S9 |
| *strip is accessible via assistive tech* | C2, C3, C10, C11, C12 | S10, S11, S12 |
| *visually clear and responsive* | C13, C14, C15 | S13, S14 |
| *skeleton mirrors live layout* | C17 | S14 |

---

## 2. Device / Browser matrix

**Target coverage (P0 = must test; P1 = should test; P2 = nice-to-have):**

| Class | Device / OS | Browser | Priority |
|---|---|---|---|
| Desktop | Windows 10/11 | Chrome (latest) | **P0** |
| Desktop | Windows 10/11 | Edge (latest) | **P0** |
| Desktop | Windows 10/11 | Firefox (latest) | P1 |
| Desktop | macOS 14+ | Safari (latest) | **P0** |
| Desktop | macOS 14+ | Chrome (latest) | P1 |
| Mobile | iOS 17+ iPhone | Safari | **P0** |
| Mobile | iOS 17+ iPhone | Chrome (uses WebKit) | P1 |
| Mobile | Android 13+ | Chrome | **P0** |
| Mobile | Android 13+ | Samsung Internet | P2 |
| Tablet | iPad (iOS 17+) | Safari — **portrait + landscape** | **P0** |
| Tablet | Android tablet | Chrome | P2 |

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1 / P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

> **Why iPad portrait vs landscape is the riskiest breakpoint for this ticket** — the strip's responsive grid flips at three breakpoints: `sm` (640 px), `md` (768 px), `lg` (1024 px). The iPad is the only device in the matrix that crosses `md` (768 px portrait) and `lg` (1024 px landscape) within a single rotation. At 768 px portrait the grid is `md:grid-cols-3` (3 + 2 with one orphan row); at 1024 px landscape the grid is `lg:grid-cols-5` (single row). Verify in both orientations that (a) no tile's label or description text clips, (b) no tile wraps to two lines at 768 px, (c) the orphan row at 768 px is visually balanced (not a lone tile floating awkwardly — it's fine per the spec, but note if it looks broken), (d) rotating mid-interaction (e.g. while the stub message is visible) does not lose the stub-message state.
>
> **Why iPhone narrow-portrait (320 px) is the second-riskiest viewport** — at 320 px, the horizontal scroll row has the tightest budget for five tiles. Each tile has `min-w-[9.5rem]` (152 px); five tiles × 152 px + 4 × `gap-sm` (~12 px each) = ~810 px of horizontal content. The first tile is fully visible on mount; tiles 2–5 require horizontal scroll. Verify with the DevTools device mode at 320 × 568 px viewport and confirm: (a) exactly the first tile + ~40% of the second tile are visible on mount, (b) native touch scroll reveals the remaining tiles, (c) the scrollbar chrome is hidden (CSS `scrollbar-width: none` or `::-webkit-scrollbar { display: none }`), (d) Tab / Shift-Tab keyboard focus auto-scrolls off-screen tiles into view, (e) tapping any tile emits the correct telemetry event and navigates to the correct URL.
>
> **Why Android TalkBack is P0 alongside iOS VoiceOver** — the `role="group"` + per-tile `aria-label` pattern (PD-914 §3.1 ADR-1) is the most AT-sensitive contract this surface carries. TalkBack historically announces `group` containers differently from VoiceOver (TalkBack may say "Quick actions for Sophia, 5 items"; VoiceOver may say "Quick actions for Sophia, group, 5 items"). Both must be verified separately. Dropping into the group and reading each tile's `aria-label` verbatim is the expected behaviour.
>
> **Why Firefox is P1 not P0** — the `ring-offset-*` Tailwind utilities render slightly differently on Firefox (the offset is a box-shadow not a true outline), and the `overflow-x-auto` scrollbar-hiding relies on `scrollbar-width: none` which Firefox honours but Chrome / Safari require the WebKit `::-webkit-scrollbar` pseudo-element. Firefox's load is one tester per OS to confirm (a) the focus ring is visually distinguishable from the tile's hover state, (b) the horizontal scroll works without showing a scrollbar, (c) the mixed Enter/Space activation behaviour matches Chrome / Safari.

### Assistive-tech matrix (the screen-reader test-of-record — see S12)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The `role="group"` container + per-tile `aria-label` pattern is the most AT-sensitive contract.** PD-914 §3.1 ADR-1 ratifies the choice of `group` over `toolbar` / `menu`. Screen-reader rotor should list the group as a single entry:
  - NVDA (NVDA+F7 → No dedicated "Groups" rotor; navigate by landmark first, then step into): lands on the group when Tabbing through; announces "Quick actions for Sophia, grouping" or similar.
  - VoiceOver macOS (VO+U → Form Controls): the five tiles appear individually; the group is announced once on entry as "Quick actions for Sophia, group, with five items" (approximately).
  - VoiceOver iOS (rotor → Form Controls or by swiping): each tile is read in order; the group announcement fires on entry.
  - TalkBack Android (Explore by touch): each tile is announced individually with its `aria-label`; the group label may or may not announce separately depending on TalkBack version.
  - JAWS (INS+F6 → No groups list, but "Say all" reads through): expects the per-tile `aria-label` first, with optional group context.
  - If any AT errors or skips the group entirely, Severity High.
  - If any AT reads the group's `aria-label` in place of the tile's `aria-label` (i.e. reads "Quick actions for Sophia" on each of the five tiles), that's a rendering regression — the per-tile `aria-label` should always win. Severity High.

- **Mixed activation-key contract is the most surprising keyboard behaviour.** Users who rely on `Space` to activate links may hit tile 1–4 and be confused that nothing happens. This is HTML-default behaviour and is not a bug; PD-914 §3.4 ADR-4 + PD-912 §5 ADR-4 ratify the stance. Document any user confusion under §5 for UX follow-up, but do not flag as a regression unless `Space` actually does something unexpected on a link tile (e.g. scrolls the page without navigating).

- **Stub-timer empirical verification on slow devices**. The `STUB_MESSAGE_DURATION_MS = 6000` is a JS `setTimeout` — accuracy is subject to the browser's timer throttling. On backgrounded tabs, Chrome / Firefox throttle timers to 1 Hz minimum; if the tab is backgrounded while the stub is visible, the 6-second window may stretch to 6–12 seconds. Verify on foregrounded tabs only. On slow devices (Android 13 entry-level, older iPads) the rAF / setTimeout jitter may push the auto-hide to 6.2–6.5 seconds — acceptable per the ± 500 ms tolerance in C7.

- **Hero-strip telemetry disambiguation probe**. DevTools → Console → filter by `[hero-action]`. Baseline 0 events. Tap the hero's "Upload record" button — expect one event with `action: 'upload-record'`. Tap the strip's "Upload document" tile — expect one event with `action: 'strip-upload-document'`. Confirm: zero events contain `action: 'strip-upload-record'` (id crossover), zero events contain `action: 'upload-document'` (id crossover). Any crossover is Severity High.

- **Per-profile URL-query integrity probe**. Tap the Share records tile on `/family-vault/sophia`. Expected URL = `/shares?profileId=sophia&profileName=Sophia&mode=records`. The `profileName` is URL-encoded — `Sophia` stays `Sophia`, but a future fixture with a space (e.g. `Uncle Robert`) would encode to `Uncle%20Robert`. PD-913 does not have a fixture with spaces, but shape H (synthesised) can be manually crafted via a URL like `/family-vault/test%20space` to cover this edge.

- **Modifier-keyed clicks cross-browser matrix**: Cmd+click on macOS (== Ctrl+click on Windows / Linux) should open in new tab without firing telemetry (Next.js `<Link>` respects modifier-keyed clicks natively — no `preventDefault` in this component's handler). Shift+click opens in a new window on Chrome / Firefox. Middle-click (mouse wheel click) opens in a new background tab. Verify: telemetry events fire **only** on primary-button no-modifier clicks; modifier-keyed clicks should still emit telemetry (the `onClick` handler runs regardless of modifier), but the navigation should be the browser's native new-tab / new-window rather than a soft-nav. The expected event ordering on modifier-click: (a) `emit(strip-upload-document)` fires, (b) Next.js `<Link>` handler runs but does not `preventDefault` (modifier detection), (c) browser opens new tab. This is the documented behaviour; log the actual outcome for each browser × modifier combination.

- **Client-bundle chunk inspection**: DevTools → Network → filter JS → reload. Expect a chunk containing `QuickActionStrip` (either named directly or lumped into an `app/(protected)/family-vault/[profileId]/page` chunk). The SSR HTML response body (right-click → View page source) will **not** contain the `<a>` / `<button>` tile DOM directly — it contains the React Flight payload with a `$L<id>` seam for the client component. This is expected per PD-912 §2.2. If the HTML response contains the tile DOM directly, that suggests `"use client"` was silently removed — Severity Medium finding.

- **Banned-string rendered-DOM sweep**: DevTools → Console → run the probe in §3.4. The sweep catches disabled vocabulary, `Coming soon`, `Tap to` / `Click to`, `current` as body copy, `your` / `Your`, ASCII `--`, ASCII `'`, `!`, emoji. Any match in the rendered strip subtree is Severity High.

- **Dark-mode contrast re-verification**: if the app supports a theme toggle, run the contrast probe (S13) against dark-mode tokens. The `text-foreground-secondary` description text against the dark tile background is the tightest contrast contract — pre-ship, this was hand-verified at 4.6 : 1 in dark mode (marginal above the 4.5 : 1 AA floor). Any future theme-token tweak could push below.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging. Run `npm run build && npm run start` to generate the production bundle before starting the session.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-913 is mock-mode-only.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the 8 fixture routes in §3.3.
- For fixture-neutrality (S2), visit each of the 7 canonical fixtures + 1 synthesised ID and visually confirm the strip renders identically (five tiles, same labels, same descriptions, same icons). Only the per-profile interpolations (group aria-label, four tile aria-labels, four href query strings, telemetry payload) should differ.
- For stub-timer verification (S6, S7), keep the DevTools Console open with `[hero-action]` filter active and `Preserve log` disabled (the strip stays on the same page — preservation is only needed for S5 navigation tests).
- For navigation-ordering verification (S5), enable DevTools → Settings → Preserve log on navigation. The `[hero-action]` breadcrumb emitted on tile tap should appear in the preserved log *before* the destination page's first network request.
- For hero-strip coexistence (S9), the hero's `ProfileHeroQuickActions` cluster and the strip both render on the same page. The hero is the taller cluster directly under the avatar; the strip is the shorter 5-tile row below the summary cards.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-914 accessibility spec + the PD-912 implementation reference + the PD-897 sibling QA plan + the PD-873 hero-precedent plan.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the group aria-label verification (S3), the banned-strings sweep (S15), the network chunk inspection (S16), the telemetry probe (S5 + S6 + S9), and the fixture-neutrality sweep (S2).
- React DevTools browser extension installed — required for inspecting `<QuickActionStrip>` state (the `showStub` boolean in `useState`, the `stubTimerRef`), confirming the component's render tree, and inspecting effect dependency arrays.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the mixed activation-key matrix (S10) and the landmark cross-AT verification (S12).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.
- A stopwatch or millisecond-accurate timer (phone is fine) — required for the stub-timer empirical verification (S6 asserts 6000 ms ± 500 ms).

### The id-shape matrix (profile-input variations) — tuned for PD-913

The strip is fixture-neutral (PD-914 Appendix E — per-fixture uniformity ratified). The id-shape matrix is **flat** — every shape exercises the same five-tile render, with per-fixture differences in (i) the group aria-label's `{firstName}` resolution, (ii) the four per-tile aria-labels' `{firstName}` resolution, (iii) the four href query strings, (iv) the telemetry event payload.

| Shape | URL | Canonical fixture | firstName | profileType | Purpose |
|---|---|---|---|---|---|
| A | `/family-vault/self` | `self` (You) | *You* | `self` | Self-profile — telemetry `profileType: 'self'`; aria-labels render with `{firstName} = "You"` (placeholder; PD-914 §4.2 tone gate). |
| B | `/family-vault/sophia` | Sophia Williams | Sophia | `daughter` | Typical short-name rendering. |
| C | `/family-vault/james` | James Williams | James | `spouse` | Spouse relationship telemetry. |
| D | `/family-vault/margaret` | Margaret Williams | Margaret | `parent` | Longest first-name (8 chars) — verifies no label clip / overflow in aria-labels. |
| E | `/family-vault/uncle-robert` | Uncle Robert | Robert | `other` | Hyphenated id + extended-family telemetry. |
| F | `/family-vault/son-ethan` | Ethan Williams | Ethan | `son` | Son-relationship telemetry. |
| G | `/family-vault/baby-liam` | Liam Williams | Liam | `son` | Young-child — same profileType as son-ethan; confirms telemetry identity semantics. |
| H | `/family-vault/random-xyz-99` | Synthesised | *(varies)* | `other` | Any id not in the canonical seven. `isNewlyCreated` branch from PD-865. Telemetry `profileId` should match the URL segment verbatim; the strip renders identically. |

All eight shapes should render an **identical** 5-tile strip. The only variations per shape are:

- **Group aria-label:** `Quick actions for {firstName}` — e.g. `Quick actions for Sophia` on B, `Quick actions for Margaret` on D.
- **Per-tile aria-labels:** each of the five `ariaTemplate` strings interpolates `{firstName}` — e.g. `Upload a document to Sophia's profile` (U+2019 apostrophe) on B.
- **Four href query strings:** `?profileId=<URL-segment>&profileName=<firstName>` — e.g. `?profileId=sophia&profileName=Sophia` on B.
- **Telemetry payload:** `{ profileId: <URL-segment>, profileType: <fixture-specific> }` — e.g. `{ profileId: 'sophia', profileType: 'daughter' }` on B.

Verify on shapes A, B, D (longest name), and H (synthesised + URL-encoding edge). Shapes C, E, F, G are nice-to-have.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** after hydration on `/family-vault/sophia`, the strip subtree should show, in DOM order: `<div>` card wrapper → `<div>` card-content wrapper → `<div role="group" aria-label="Quick actions for Sophia">` → five tile children. Tiles 1–4 are `<a href="#…">` elements; tile 5 is `<button type="button">`. Each tile contains a `<span>` icon-box wrapping an `<svg aria-hidden="true">`, then a `<span>` column wrapping a label `<span>` and a description `<span>`. **No `<button>` in tiles 1–4, no `<a>` in tile 5, no `role="tab"` / `role="menuitem"` / `role="toolbar"`, no `tabindex="-1"` anywhere in the subtree.**

- **Chrome DevTools → Accessibility pane:** for the strip on shape **B** (`sophia`), the accessibility tree should show: `group: Quick actions for Sophia` containing five children. Tiles 1–4 show as `link: <aria-label>`; tile 5 shows as `button: <aria-label>`. Icons show as `graphics-symbol` hidden from AT (via `aria-hidden`).

- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-913 does **not** add any new landmarks (the `role="group"` is not a landmark role). PD-897's post-count was 12; PD-913's post-count remains 12. Any count divergence is worth logging.

- **Chrome DevTools → Console — JS probe for strip state:**

  ```javascript
  // Run on /family-vault/sophia post-hydration.
  // Run on other fixtures too; everything but firstName-interpolated strings and href query strings should be identical (fixture-neutrality).

  const group = document.querySelector('[role="group"][aria-label^="Quick actions for "]');
  console.assert(group, 'missing role="group" container with aria-label');
  console.assert(
    group.getAttribute('aria-label') === 'Quick actions for Sophia',
    `group aria-label mismatch — got "${group.getAttribute('aria-label')}"`,
  );

  // Five focusable tile children
  const tiles = Array.from(group.children);
  console.assert(tiles.length === 5, `expected 5 tiles; got ${tiles.length}`);

  const EXPECTED = [
    { tag: 'A', label: 'Upload document',           description: 'Add a file to this profile',               aria: "Upload a document to Sophia\u2019s profile",                   href: /^\/uploads\?profileId=sophia&profileName=Sophia$/ },
    { tag: 'A', label: 'Add health event',          description: 'Log an appointment or milestone',          aria: "Add a health event to Sophia\u2019s timeline",                  href: /^\/timeline\?profileId=sophia&profileName=Sophia$/ },
    { tag: 'A', label: 'Request provider records',  description: 'Ask a clinic to send records',             aria: "Request records from a provider for Sophia",                      href: /^\/requests\?profileId=sophia&profileName=Sophia$/ },
    { tag: 'A', label: 'Share records',             description: 'Send records to a trusted contact',        aria: "Share Sophia\u2019s records with a caregiver or provider",        href: /^\/shares\?profileId=sophia&profileName=Sophia&mode=records$/ },
    { tag: 'BUTTON', label: 'Manage profile',       description: 'Review settings and permissions',          aria: "Manage settings and access for Sophia\u2019s profile",            href: null },
  ];

  tiles.forEach((tile, i) => {
    const expected = EXPECTED[i];
    console.assert(
      tile.tagName === expected.tag,
      `tile ${i} tag mismatch — expected <${expected.tag}>, got <${tile.tagName}>`,
    );
    console.assert(
      tile.getAttribute('aria-label') === expected.aria,
      `tile ${i} aria-label mismatch — expected "${expected.aria}", got "${tile.getAttribute('aria-label')}"`,
    );
    if (expected.href) {
      console.assert(
        expected.href.test(tile.getAttribute('href') ?? ''),
        `tile ${i} href mismatch — got "${tile.getAttribute('href')}"`,
      );
    } else {
      console.assert(
        tile.getAttribute('type') === 'button',
        `tile ${i} expected type="button"; got "${tile.getAttribute('type')}"`,
      );
    }
    // Each tile contains icon + label + description
    const icon = tile.querySelector('svg');
    console.assert(icon, `tile ${i} missing <svg> icon`);
    console.assert(
      icon.getAttribute('aria-hidden') === 'true',
      `tile ${i} icon missing aria-hidden="true"`,
    );
    const text = tile.textContent.trim();
    console.assert(
      text.includes(expected.label),
      `tile ${i} label missing — expected "${expected.label}" to appear in "${text}"`,
    );
    console.assert(
      text.includes(expected.description),
      `tile ${i} description missing — expected "${expected.description}" to appear in "${text}"`,
    );
  });

  // No forbidden roles
  const forbiddenRoles = ['tab', 'tablist', 'tabpanel', 'menu', 'menuitem', 'menubar', 'toolbar'];
  forbiddenRoles.forEach((role) => {
    const found = group.querySelectorAll(`[role="${role}"]`);
    console.assert(found.length === 0, `forbidden role="${role}" found in strip (count=${found.length})`);
  });

  // Banned strings in rendered strip text content
  const stripCard = group.closest('[class*="Card"]') || group.parentElement.parentElement;
  const text = stripCard.textContent;
  const bannedPatterns = [
    /\byour\b/i,                           // addressing the user
    /\bcoming soon\b/i,                    // placeholder phrasing
    /\btbd\b/i,
    /\bn\/a\b/i,
    /\b\(disabled\)\b/i,                   // disabled-state vocab
    /\bnot available\b/i,
    /\bunavailable\b/i,
    /\blocked\b/i,
    /\btap to\b/i,                         // imperative
    /\bclick to\b/i,                       // imperative
    /\bcurrent(ly viewing|ly active)?\b/i, // visible current-state text
    /--/,                                  // ASCII double-dash (U+2014 em-dash is allowed)
    /\'/,                                  // ASCII apostrophe (U+2019 is allowed)
    /!/,                                   // exclamation
  ];
  bannedPatterns.forEach((pattern) => {
    console.assert(!pattern.test(text), `banned string matched in strip text: ${pattern}`);
  });

  // Single emission contract: after tap, exactly one [hero-action] fires per tile.
  console.info('[QA] strip probe passed; interact to verify telemetry.');
  ```

- **Telemetry breadcrumb inspection** (same probe as PD-897 §3; install once, reuse across scenarios):
  ```javascript
  const _origInfo = console.info.bind(console);
  window.__telemetryEvents = [];
  console.info = (...args) => {
    if (args[0] === '[hero-action]') window.__telemetryEvents.push(args[1]);
    return _origInfo(...args);
  };
  console.info('[QA] telemetry probe installed; interact and then inspect window.__telemetryEvents');
  ```
  After each scenario step, inspect `window.__telemetryEvents` to count and classify emitted events. Clear between steps with `window.__telemetryEvents.length = 0`.

### Stub-timer probe

For stub-timer verification (S6, S7), the auto-hide fires at 6000 ms ± 500 ms. Use the Performance panel to measure precisely:

```javascript
// After the stub message becomes visible, record the timestamp.
window.__stubAppearAt = performance.now();

// Poll for auto-hide.
const stubObserver = new MutationObserver(() => {
  const stub = document.querySelector('[role="status"]');
  if (!stub) {
    const hideAt = performance.now();
    console.log(`[QA] stub hid at ${(hideAt - window.__stubAppearAt).toFixed(0)} ms`);
    stubObserver.disconnect();
  }
});
stubObserver.observe(document.body, { childList: true, subtree: true });
```

Acceptable: 5500–6500 ms. Outside that window on a foregrounded tab is a regression.

---

## 4. Scenarios

### S1 — Tile-count + structural correctness (P0)

**Pre-state:** shape B (`sophia`); desktop Chrome; viewport 1280 × 800. Page loaded, hydration complete, no interaction yet.

**Steps:**
1. Open DevTools → Console; paste the JS probe from §3.4.
2. Confirm all `console.assert` calls pass (no failed-assertion output).
3. In the Elements panel, expand the `<div role="group" aria-label="Quick actions for Sophia">` subtree. Manually compare each of the five tiles to the expected tag / label / description / href / aria-label.

**Must hold:** C1, C2, C3, C4, C19, C20.

**Severity if regressed:** Tile-count divergence, label drift, missing `role="group"`, rogue `role="tab"` — Severity High.

### S2 — Fixture neutrality (P0)

**Pre-state:** shapes A, B, D, H loaded in separate tabs.

**Steps:**
1. In each tab, paste the JS probe from §3.4 adjusted for that shape's firstName and profileId.
2. Compare the rendered strip across tabs. Expected diffs: group aria-label firstName, four tile aria-label firstName, four href query strings. Expected identical: tile tags, labels, descriptions, icons, tile count, group `role="group"`.
3. On shape H (`random-xyz-99`), confirm the href query strings are `?profileId=random-xyz-99&profileName=<synthesised-firstName>`. (PD-865 synthesises fixtures; the firstName may be auto-generated.)

**Must hold:** C16.

**Severity if regressed:** Any per-fixture visual or structural diff beyond the documented four variations — Severity High.

### S3 — Group landmark correctness (P0)

**Pre-state:** shape B; desktop Chrome; DevTools → Accessibility pane open.

**Steps:**
1. In the Accessibility pane, select the strip's outer card and expand the accessibility tree.
2. Confirm: exactly one `group` node with name `Quick actions for Sophia`. Inside the group: four `link` nodes (tiles 1–4) and one `button` node (tile 5). Each with its own accessible name per EXPECTED[i].aria.
3. Confirm no other `group` / `region` / `navigation` landmark is introduced by the strip (§3 pre-setup note: post-PD-913 landmark count remains 12, same as post-PD-897).

**Must hold:** C2, C3.

**Severity if regressed:** Missing `role="group"`, wrong accessible name, missing per-tile name — Severity High. Unexpected new landmark — Severity Medium (a11y tree bloat).

### S4 — Microcopy parity (P0)

**Pre-state:** shape B; desktop Chrome.

**Steps:**
1. Inspect each tile's text content. Confirm label + description exactly match PD-914 Appendix B verbatim.
2. For tile 5 (`Manage profile`), tap it. Confirm the stub message text contains `Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard.` verbatim. Note the em-dash (U+2014) and curly apostrophe (U+2019 in `you can`) must be present; ASCII `--` and ASCII `'` must not.
3. Copy-paste the rendered strings into a Unicode inspector (or use DevTools `.charCodeAt()` on suspected characters) to verify U+2014 / U+2019.

**Must hold:** C19.

**Severity if regressed:** Any verbatim drift (label / description / stub message) — Severity High. ASCII `--` or ASCII `'` substitution — Severity High.

### S5 — Navigating tile tap → telemetry-before-navigation (P0)

**Pre-state:** shape B; desktop Chrome; DevTools Console open with Preserve log = ON; telemetry probe installed per §3.4.

**Steps (per tile 1–4):**
1. Clear `window.__telemetryEvents` (`window.__telemetryEvents.length = 0`).
2. Tap the tile (primary click, no modifier).
3. Expected sequence in the preserved log:
   - (a) One `[hero-action]` entry with shape `{ action: '<expected-id>', profileId: 'sophia', profileType: 'daughter', at: <ISO8601> }`.
   - (b) Immediately after, the destination page's first network request.
4. Confirm the URL matches the expected pattern (see EXPECTED[i].href in the JS probe).
5. Navigate back to `/family-vault/sophia` and repeat for the next tile.

**Per-tile expected event:**
- Tile 1 (Upload document) → `action: 'strip-upload-document'`
- Tile 2 (Add health event) → `action: 'strip-add-health-event'`
- Tile 3 (Request provider records) → `action: 'strip-request-provider-records'`
- Tile 4 (Share records) → `action: 'strip-share-records'`

**Must hold:** C5, C6.

**Severity if regressed:** Missing telemetry emission (0 events on tap) — Severity High. Wrong event id (e.g. `upload-document` instead of `strip-upload-document`) — Severity High. Navigation-first-then-telemetry ordering (emission appears *after* destination first-paint in the preserved log) — Severity Medium. Wrong URL — Severity High.

### S6 — Stub tile tap → telemetry + role="status" appearance (P0)

**Pre-state:** shape B; desktop Chrome; telemetry probe + stub-timer probe installed per §3.

**Steps:**
1. Clear `window.__telemetryEvents`.
2. Tap the Manage profile tile.
3. Expected immediate effects:
   - (a) One `[hero-action]` entry with `action: 'strip-manage-profile-stub'`, `profileId: 'sophia'`, `profileType: 'daughter'`, `at: <ISO8601>`.
   - (b) A `<div role="status">` appears below the tile row containing the stub message verbatim (confirmed under S4).
4. Record `performance.now()` at the moment the stub appears → store as `window.__stubAppearAt`.
5. Wait (do not interact). The stub should auto-hide.
6. The MutationObserver from §3 stub-timer probe logs the disappearance time. Subtract `window.__stubAppearAt` — expected 5500–6500 ms.

**Must hold:** C7 (a), C7 (b), C7 (c).

**Severity if regressed:** Missing telemetry emission — Severity High. Missing stub message — Severity High. Wrong `role` attribute (`role="alert"` instead of `role="status"`) — Severity High (would interrupt AT focus). Auto-hide outside 5500–6500 ms window — Severity Medium.

### S7 — Stub re-tap resets timer (P0)

**Pre-state:** shape B; stub message visible (from S6); 2 seconds into the visibility window.

**Steps:**
1. Tap the Manage profile tile again.
2. Expected: the stub message remains visible; a second `[hero-action]` event fires with `action: 'strip-manage-profile-stub'`; the auto-hide timer resets (new 6-second window starts at the re-tap).
3. Record `performance.now()` at re-tap → `window.__stubReTapAt`.
4. Wait for auto-hide; expected `hideAt - stubReTapAt` to be 5500–6500 ms.
5. Inspect `window.__telemetryEvents` — expected 2 events total for this scenario (one from S6, one from S7).

**Must hold:** C7 (d).

**Severity if regressed:** Message disappears before re-tap's new 6 s window — Severity High (indicates double-timer race). Telemetry emits only once (second tap swallowed) — Severity High.

### S8 — Stub cleanup on route-away (P0)

**Pre-state:** shape B; stub message visible (from S6); 3 seconds into the visibility window.

**Steps:**
1. Tap tile 1 (Upload document) — navigates to `/uploads?…`.
2. Inspect the DevTools Console for the next ~5 seconds (until the original stub's 6-second window would have expired).
3. Expected: zero React warnings of the form `Can't perform a React state update on an unmounted component`.
4. Return to `/family-vault/sophia`. Inspect the strip subtree — no `role="status"` element present (new profile load = new component instance = fresh state).

**Must hold:** C8.

**Severity if regressed:** Any `setState on unmounted component` warning — Severity High (memory leak + dev-warning cascade).

### S9 — Hero-strip coexistence (P0)

**Pre-state:** shape B; desktop Chrome; telemetry probe installed.

**Steps:**
1. Clear `window.__telemetryEvents`.
2. Tap the **hero's** "Upload record" button (inside `ProfileHeroQuickActions`, above the summary cards). Confirm one event with `action: 'upload-record'` (hero prefix).
3. Tap the **strip's** "Upload document" tile (in the strip, below the summary cards). Confirm one event with `action: 'strip-upload-document'` (strip prefix).
4. Inspect `window.__telemetryEvents` — expected 2 distinct events. Confirm: zero events have `action: 'strip-upload-record'`; zero events have `action: 'upload-document'` (id crossover guard).
5. Repeat for the three other shared destinations (Timeline, Requests, Share):
   - Hero's "Add health event" vs strip's "Add health event": `add-health-event` vs `strip-add-health-event`.
   - Hero's "Request records" vs strip's "Request provider records": `request-records` vs `strip-request-provider-records`.
   - Hero's "Share profile" vs strip's "Share records": `share-profile` vs `strip-share-records` (note the **distinct destinations** here — hero shares profile access, strip shares record content; PD-914 §6.3 ADR).

**Must hold:** C9.

**Severity if regressed:** Any id crossover (strip emitting a hero-shape id, or vice versa) — Severity High. Missing emission from either surface — Severity High.

### S10 — Keyboard navigation + mixed activation (P0)

**Pre-state:** shape B; desktop Chrome; focus on the page body (click somewhere neutral).

**Steps:**
1. Press Tab repeatedly. Record the focus order from entry to the strip through to exit. Expected within the strip: tile 1 → tile 2 → tile 3 → tile 4 → tile 5 → first element after strip.
2. Shift-Tab through the strip in reverse; confirm the reverse order is tile 5 → tile 4 → tile 3 → tile 2 → tile 1.
3. Focus on tile 1. Press `Enter` — navigates to `/uploads?…`. Navigate back.
4. Focus on tile 1. Press `Space` — **no navigation** (HTML default: Space on `<a>` is a no-op or scrolls the page by a screenful). Confirm no telemetry emission either.
5. Focus on tile 5 (Manage profile). Press `Enter` — stub appears + telemetry emits. Close (wait for auto-hide).
6. Focus on tile 5. Press `Space` — stub appears + telemetry emits (same behaviour as Enter). HTML default: Space on `<button>` triggers the click handler.
7. Repeat step 4 for tiles 2–4 (confirm Space is a no-op on each link tile).

**Must hold:** C10, C11.

**Severity if regressed:** Tab order skips a tile or jumps — Severity High. `Enter` on any tile does not activate — Severity High. `Space` on a link tile navigates or emits telemetry — Severity High (indicates rogue handler or `preventDefault`). `Space` on the button tile does not activate — Severity High.

### S11 — Focus-visible ring (P0)

**Pre-state:** shape B; desktop Chrome.

**Steps:**
1. Tab-focus each tile in turn. Confirm a visible focus ring appears on each — 2 px wide, ring-offset 2 px, colour matches the `ring-ring` token (high-contrast against both tile and card backgrounds).
2. Pointer-tap a tile (primary click). Observe: the focus ring **may not** appear (`:focus-visible` excludes pointer-arrived focus on most browsers). Safari may show the ring anyway — note the behaviour; not a regression.
3. Navigate to the page via keyboard-only from `/family-vault` (Tab through the grid, Enter to open a profile). After arrival, first Tab should land on the page's first focusable element; track the ring as it propagates through the strip.

**Must hold:** C12.

**Severity if regressed:** Focus ring missing on any tile — Severity High (keyboard users lose track of position). Ring appears on pointer tap (every tap) — Severity Medium (visual noise; degrades hover experience).

### S12 — Screen-reader AT sweep (P0)

**Pre-state:** shape B; screen reader active on the test device.

**Per-AT steps:**

**NVDA (Windows):**
1. Navigate to the page. Use Browse mode arrows to step through.
2. On entering the strip's group: expected announcement "Quick actions for Sophia, grouping" or similar.
3. Step into each tile (Tab or arrow). Expected per-tile announcement matches the `aria-label` from EXPECTED[i].aria — e.g. tile 1: "Upload a document to Sophia's profile, link"; tile 5: "Manage settings and access for Sophia's profile, button".
4. On tile 5, press Enter. Expected: the stub message announces politely ("Profile management is on the way — …"). The announcement must not interrupt NVDA's current focus (role="status" is polite, not assertive).

**VoiceOver (macOS):**
1. Navigate to the strip with VO+arrow or rotor.
2. On entering the group: expected "Quick actions for Sophia, group, 5 items" or similar.
3. Step through each tile. Expected per-tile `aria-label` announcement.
4. On tile 5, activate (VO+Space). Expected: stub announces politely.

**VoiceOver iOS:**
1. Swipe right from the summary cards until reaching the strip.
2. Expected: group announcement on entry; per-tile announcement on each swipe.
3. Double-tap tile 5. Expected: stub announces politely.

**TalkBack Android:**
1. Swipe right from the summary cards until reaching the strip.
2. Expected: per-tile announcement on each swipe (TalkBack may or may not announce the group separately).
3. Double-tap tile 5. Expected: stub announces politely.

**JAWS (Windows, P1):** similar to NVDA; if available.

**Must hold:** C2, C3, C7 (b) politeness.

**Severity if regressed:** Any tile missing an AT announcement — Severity High. Tile announces the group aria-label instead of its own — Severity High. Stub message announces assertively (interrupting focus) — Severity High. Group missing entirely from AT navigation — Severity Medium (still accessible via Tab, but discoverability drops).

### S13 — Contrast + colour-token sweep (P0)

**Pre-state:** shape B; desktop Chrome; DevTools Elements panel + color-picker.

**Steps:**
1. Select a tile label text node. In the Styles pane, use the computed-color picker to identify the foreground / background pair. Expected ratio ≥ 4.5 : 1 (WCAG AA text).
2. Repeat for a tile description text node. Expected ratio ≥ 4.5 : 1.
3. Select a tile icon. Expected ratio ≥ 3 : 1 against icon-box background (non-text AA).
4. Select the focus ring on a Tab-focused tile. Expected ratio ≥ 3 : 1 against both tile background and card background.
5. If a theme toggle exists, switch to dark mode and repeat 1–4.

**Must hold:** C15.

**Severity if regressed:** Any ratio below the documented floor — Severity High.

### S14 — Responsive layout + loading skeleton (P0)

**Pre-state:** shape B; desktop Chrome with DevTools → Device toolbar (or physical devices).

**Steps (responsive):**
1. Resize viewport to 320 × 568 px. Expected: horizontal scroll row, first tile + ~40% of second tile visible on mount, native touch / mouse-wheel scroll reveals tiles 2–5.
2. Resize to 640 × 800 (`sm`). Expected: 2-column grid, 3 rows (2 + 2 + 1 orphan).
3. Resize to 768 × 900 (`md`). Expected: 3-column grid, 2 rows (3 + 2).
4. Resize to 1024 × 900 (`lg`). Expected: 5-column grid, 1 row.
5. At each breakpoint, confirm no tile's label or description clips; each tile ≥ 44 × 44 px touch target.

**Steps (skeleton):**
6. Navigate to `/family-vault` (exit the detail page).
7. In DevTools → Network, enable throttling to "Slow 4G" (to lengthen the Suspense window).
8. Navigate to `/family-vault/sophia`. Observe the loading skeleton briefly.
9. Screenshot within the Suspense window; expected to see: hero skeleton, then a 5-tile strip skeleton in a Card, then a 6-section skeleton stack.

**Must hold:** C13, C14, C17.

**Severity if regressed:** Tile wraps to two lines at any breakpoint — Severity Medium (visual mess). Horizontal scroll broken at 320 px — Severity High (tiles 2–5 unreachable). Skeleton tile count ≠ 5 — Severity Medium.

### S15 — Tone-gate banned-string sweep (P0)

**Pre-state:** shape B; desktop Chrome; JS probe from §3.4 run.

**Steps:**
1. In the probe, the `bannedPatterns.forEach` section scans the strip's text content for: `your`, `Coming soon`, `TBD`, `N/A`, `(disabled)`, `Not available`, `Unavailable`, `Locked`, `Tap to`, `Click to`, `current`, ASCII `--`, ASCII `'`, `!`.
2. Expected: zero `console.assert` failures.
3. Manually grep the stub message text for the same patterns (the probe's `stripCard.textContent` may not include the stub message until it's visible; tap Manage profile first, then re-run the sweep within the 6-second visibility window).

**Must hold:** C20.

**Severity if regressed:** Any banned-string match — Severity High.

### S16 — Client-component rendering AC (P0)

**Pre-state:** shape B; desktop Chrome; DevTools → Network tab.

**Steps:**
1. Reload `/family-vault/sophia`. Filter Network to JS.
2. Confirm a JS chunk containing `QuickActionStrip` (either as a named chunk or inside the page chunk for `app/(protected)/family-vault/[profileId]`).
3. Right-click the page → View page source. Search the HTML for the string `Upload document` — expected **not found** (the label is in the client bundle, not SSR HTML).
4. Search the HTML for the string `QuickActionStrip` — expected found as a Flight-payload module reference (`$L<id>` seam format).
5. After hydration (page fully rendered), Ctrl+F the Elements panel for `Upload document` — expected found in the DOM.

**Must hold:** C18.

**Severity if regressed:** `Upload document` appears in SSR HTML — Severity Medium (suggests `"use client"` was silently removed or server-rendering path exists; operational shift). No `QuickActionStrip` chunk in network — Severity High (component not shipped).

---

## 5. Findings template

Copy one row per finding into the session spreadsheet:

| # | Scenario | Device | Browser | AT | Fixture | Viewport | Severity | Contract items affected | Description | Screenshot / recording | Proposed fix |
|---|---|---|---|---|---|---|---|---|---|---|---|

**Severity bands:**

- **High** — blocks ship. Examples: missing tile, wrong telemetry id, rogue `role="tab"`, stub-message leak, banned-string in rendered DOM, focus-ring missing, AT-silent tile.
- **Medium** — ships with follow-up ticket if the workaround is acceptable. Examples: skeleton-tile count mismatch, focus-ring appears on pointer tap (Safari quirk), contrast marginally below 4.5 : 1 in dark mode.
- **Low** — backlog. Examples: AT rotor quirk that collapses the group into a single entry, Firefox scrollbar chrome leak in narrow-portrait.

---

## 6. Known limitations and moderator notes

- **Empirical stub-timer jitter on slow devices.** The 6000 ms window may stretch to 6.2–6.5 seconds on Android 13 entry-level or older iPads due to rAF / setTimeout throttling. Within the ± 500 ms tolerance documented in C7; do not flag as a regression unless the window exceeds 6500 ms consistently across three runs.
- **Backgrounded-tab timer suspension.** Chrome / Firefox / Safari all throttle `setTimeout` in backgrounded tabs to 1 Hz minimum. If a tester backgrounds the page with the stub visible, the auto-hide may fire 6–12 seconds after the tap. This is browser-default behaviour; do not flag.
- **Modifier-keyed click telemetry.** The `onClick` handler in `QuickActionStrip.tsx` runs on every primary click, including modifier-keyed ones. Therefore Cmd-click / Ctrl-click / middle-click on a navigating tile **does** emit a `[hero-action]` event. This is the documented contract (PD-914 §6.3 — emissions represent user intent, and opening in a new tab is still intent). If this is unexpected for analytics, that's a spec discussion, not a PD-913 regression.
- **`Space` on `<a>` browser defaults.** Most desktop browsers scroll the page by a screenful when `Space` is pressed with a link focused. This is browser-default and documented (PD-914 §3.4 ADR-4). Testers who Tab-focus tile 1 and press Space may observe the page scroll — that is correct.
- **Firefox `ring-offset` rendering.** Firefox renders the Tailwind `ring-offset-*` utility as a box-shadow (not a true `outline-offset`), which can look slightly different from Chrome / Safari on close inspection. Both are WCAG-compliant; log Firefox-specific colour observations under §5 Low unless the ring is visually missing.
- **No dark-mode toggle on the current build.** If dark-mode tokens have not been wired at the app level, S13 step 5 is N/A — defer the dark-mode contrast verification to the first PR that exposes theme switching.
- **Shape H (synthesised fixture) firstName.** The synthesised fixture generator in PD-865 may produce a placeholder like `Test Profile` — the `{firstName}` interpolation will render whatever the synthesiser returns. Verify that it's at least a non-empty string; an empty string here would collapse the aria-label to `Quick actions for ` (trailing space), which is a synthesiser regression rather than a strip regression.
- **`mode=records` forward-declared contract.** The `/shares` page does not yet branch on `?mode=records`. S5 tile 4 confirms the URL includes the query param; the destination page's behaviour is owned by a future ticket. Do not flag the destination's non-branching as a PD-913 issue.

---

## Appendices

### Appendix A — Environment matrix (quick reference)

| P0 cell | Desktop viewport | Mobile viewport | Expected grid |
|---|---|---|---|
| macOS Safari | 1440 × 900 | n/a | 5-col (`lg`) |
| macOS Chrome P1 | 1440 × 900 | n/a | 5-col |
| Windows Chrome | 1920 × 1080 | n/a | 5-col |
| Windows Edge | 1920 × 1080 | n/a | 5-col |
| iPhone Safari | n/a | 390 × 844 (iPhone 14) | horizontal scroll |
| iPad Safari portrait | n/a | 768 × 1024 | 3-col (`md`) |
| iPad Safari landscape | 1024 × 768 | n/a | 5-col (`lg`) |
| Android Chrome | n/a | 393 × 873 (Pixel 7) | horizontal scroll |

### Appendix B — Telemetry emission quick-reference

| Surface | Tap target | Emitted `action` | Destination |
|---|---|---|---|
| Hero | Upload record | `upload-record` | `/uploads?profileId=<id>&profileName=<firstName>` |
| Hero | Add health event | `add-health-event` | `/timeline?profileId=<id>&profileName=<firstName>` |
| Hero | Request records | `request-records` | `/requests?profileId=<id>&profileName=<firstName>` |
| Hero | Share profile | `share-profile` (or `share-profile-blocked` on disabled state) | `/shares?profileId=<id>&profileName=<firstName>` |
| Hero | Edit profile | `edit-profile-stub` | (inline stub) |
| **Strip** | Upload document | `strip-upload-document` | `/uploads?profileId=<id>&profileName=<firstName>` |
| **Strip** | Add health event | `strip-add-health-event` | `/timeline?profileId=<id>&profileName=<firstName>` |
| **Strip** | Request provider records | `strip-request-provider-records` | `/requests?profileId=<id>&profileName=<firstName>` |
| **Strip** | Share records | `strip-share-records` | `/shares?profileId=<id>&profileName=<firstName>&mode=records` |
| **Strip** | Manage profile | `strip-manage-profile-stub` | (inline stub) |

### Appendix C — Regression-guard mapping to PD-912 §8 invariants

| Scenario | PD-912 invariants exercised |
|---|---|
| S1 | V1 (tile order), V11 (`"use client"`), V12 (enum length 5) |
| S2 | V3 (aria-label interpolation), V13 (href keys), V15 (`{firstName}` placeholder) |
| S3 | V2 (`role="group"` + aria-label), V4 (icon aria-hidden) |
| S4 | V5 (role="status" on stub), V15 (verbatim strings), V20 (interpolate import) |
| S5 | V8 (telemetry before navigation), V13 (href keys), V14 (mode=records) |
| S6 | V5 (role="status"), V6 (6 s auto-hide), V8 |
| S7 | V6 (re-tap resets) |
| S8 | V19 (useEffect cleanup) |
| S9 | V16 (hero-strip coexistence) |
| S10 | V1 (tile order + sequential Tab) |
| S11 | V7 (focus-visible ring) |
| S12 | V2, V3, V4, V5 (AT-observable contract) |
| S13 | V10 (contrast) |
| S14 | V9 (touch target), V17 (registry still N=6), V18 (5-tile skeleton) |
| S15 | V15 (no banned strings) |
| S16 | V11 (`"use client"`) |

### Appendix D — Quick keyboard / screen-reader matrix (from PD-914 Appendix F)

| Input | Tile 1–4 (`<a>`) | Tile 5 (`<button>`) |
|---|---|---|
| Tab | Focuses next tile | Focuses next tile |
| Shift-Tab | Focuses previous tile | Focuses previous tile |
| Enter | Navigates to href | Fires stub logic |
| Space | No-op (may scroll page) | Fires stub logic |
| Cmd/Ctrl-click | Opens in new tab (telemetry emits) | n/a |
| Middle-click | Opens in new background tab (telemetry emits) | n/a |
| Shift-click | Opens in new window (telemetry emits) | n/a |

---

## Changelog

| Date | Change | Owner |
|---|---|---|
| 2026-04-21 | PD-913 v1 authored (cross-device / cross-browser QA plan for the Quick Action Strip) | PD-913 |
