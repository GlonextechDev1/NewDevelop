# PD-919 — Recent Activity Panel Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-915 — Task 10.2 — Build "Recent Activity" Panel](https://glonextech.atlassian.net/browse/PD-915) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-919 — Test Recent Activity Panel Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-919)
> **Sibling subtasks already shipped under PD-915:** [PD-918 — Write Microcopy and Guidance for Recent Activity Panel](https://glonextech.atlassian.net/browse/PD-918) (absorbed scope: `RecentActivityPanel.tsx` server component + `recent-activity-copy.ts` microcopy module + `recent-activity-handlers.ts` URL builder + `RECENT_ACTIVITY_ACTION_IDS` telemetry enum forward-declared with zero v1 emitters + `page.tsx` / `loading.tsx` composition + barrel re-exports) · [PD-917 — Ensure Visual Clarity and Accessibility of Recent Activity Panel](https://glonextech.atlassian.net/browse/PD-917) (visual-clarity + a11y + microcopy spec; 8 ARIA ADRs; per-string verdict on 23 strings; 3 audit patches filed back into PD-918; 7 appendices) · [PD-916 — Document Recent Activity Panel Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-916) (operational implementation reference; 7 load-bearing ADRs; 4 extension recipes; 20 verified-contract invariants).
>
> **Artefact under test:**
>
> - The panel surface in `src/components/profile-detail/RecentActivityPanel.tsx` — a **server component** (no `"use client"` directive; see PD-917 §3.6 ADR-6 + PD-916 §5 ADR-1 for the server-side-at-v1 rationale) that renders `<section aria-labelledby="recent-activity-heading">` containing a visible heading cluster (`<h2>` + `<p>`), and a `<Card><CardContent><div role="group" aria-label="Recent activity for {firstName}">…</div></CardContent></Card>` with four `StreamRow` children. No internal state, no `useState`, no `useRef`, no `useEffect`, no `useMemo`, no `useCallback`. Composed into the page via `page.tsx` rendering `<RecentActivityPanel profile={profile} />` inside the `sections` slot fragment, **between** `<QuickActionStrip>` (PD-911) and the registry-driven `sections.map(…)`.
> - The microcopy constant in `src/components/profile-detail/recent-activity-copy.ts` — `RECENT_ACTIVITY_COPY` verbatim from PD-917 Appendix B: one `landmark` group (heading + description + groupAriaTemplate) + four stream entries (`uploads`, `requests`, `providerResponses`, `shares`), each with `label` + `emptyValue` + `description` + `cta` + `ctaAriaTemplate`. `interpolate` is imported from `profile-hero-copy.ts` (shared helper, DRY per PD-916 §4.2).
> - The URL builder in `src/components/profile-detail/recent-activity-handlers.ts` — `buildRecentActivityHrefs(profile)` returns a frozen shape with four keys (`uploads`, `requests`, `providerResponses`, `shares`); each value is a `?profileId=<id>&profileName=<firstName>`-suffixed route path; `uploads` / `requests` / `shares` additionally carry `&filter=recent` and `providerResponses` carries `&filter=responses` (forward-declared contract with `/uploads`, `/requests`, `/shares`; PD-916 §4.3 + ADR-7).
> - The telemetry enum in `src/lib/profile-detail/hero-telemetry.ts` — four new ids in `RECENT_ACTIVITY_ACTION_IDS` (`recent-activity-view-uploads`, `recent-activity-view-requests`, `recent-activity-view-provider-responses`, `recent-activity-view-shares`) + `RecentActivityActionId` type alias + widened `ProfileDetailActionId` union. Emission rule at v1: **tap does NOT emit** (server component, no client handlers; PD-916 §5 ADR-4 — forward-declared with zero v1 emitters).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — five new re-exports: `RecentActivityPanel` (default), `RECENT_ACTIVITY_COPY` (value) + `RecentActivityCopy` (type), `buildRecentActivityHrefs` (value) + `RecentActivityHrefs` (type).
> - The page composition in `src/app/(protected)/family-vault/[profileId]/page.tsx` — one import line extended (`RecentActivityPanel` added to `@/components/profile-detail` destructure) and one new line (`<RecentActivityPanel profile={profile} />` inside the `sections` fragment, below `<QuickActionStrip>`).
> - The loading-skeleton parity in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — a new cluster (heading skeleton + description skeleton + `<Card>` with 4-row grid), placed between the Quick Action Strip skeleton and the section-stack skeleton. Each row skeleton renders an icon-chip placeholder + label placeholder + value placeholder + description placeholder + CTA placeholder. Breakpoint grid mirrors the live panel (`grid-cols-1` / `sm:grid-cols-2` / `lg:grid-cols-4`).
>
> **Deliberately NOT touched** (per PD-917 §1.3 strip-panel coexistence + PD-916 §1.5 deliberately-unchanged list, re-verified under this plan):
>
> - `src/components/profile-detail/ProfileHero.tsx` — hero identity card unchanged.
> - `src/components/profile-detail/ProfileHeroQuickActions.tsx` — hero quick-actions cluster unchanged; the panel **coexists** with it and with the strip under the page-level digest-vs-initiate contract (PD-917 §1.3 + PD-916 §5 ADR-6).
> - `src/components/profile-detail/QuickActionStrip.tsx` — the strip is the direct sibling above the panel; unchanged. Two surfaces share three route families (`/uploads`, `/requests`, `/shares`) but emit **disjoint query shapes** (strip carries `mode=records` on `/shares`; panel carries `filter=recent` / `filter=responses`).
> - `src/components/profile-detail/ProfileDetailShell.tsx` — shell unchanged; the `sections` slot is opaque-to-children (PD-864 ADR-2).
> - `src/components/profile-detail/ProfileSectionNav.tsx` — tab navigation unchanged.
> - `src/components/profile-detail/ProfileSummaryCards.tsx` — summary cards unchanged.
> - `src/components/profile-detail/section-registry.ts` — registry unchanged at N = 6 (the panel is a page-level sibling to the section stack, not a registry entry; PD-855 §F §8 registry-length-parity invariant re-ratified by PD-916 §8 #19).
> - `src/lib/profile-detail/types.ts` / `dto/profile.ts` / `mappers/profile.ts` / `_mocks/profile-fixtures.ts` — no domain changes; the panel reads only pre-existing `DetailProfile` fields (`id`, `firstName`, `profileType`).
>
> **Design & specs:** [`docs/usability/pd-917-recent-activity-accessibility.md`](../usability/pd-917-recent-activity-accessibility.md) — §1 surface placement (sections-slot sibling, between strip and section stack) · §2 stream inventory (4 streams, fixed order, all navigating, no stub row) · §3 eight ARIA ADRs (`<section aria-labelledby>` landmark; `role="group"` not `toolbar` / `menu` / `list`; per-CTA `aria-label` via `ctaAriaTemplate` override of visible CTA; `aria-hidden="true"` on every decorative icon including the trailing `ArrowRight`; DOM-order Tab with four stops; `<h2>` level matching registry sections; server-side posture with no `onClick`; focus-visible ring; no hover-lift) · §4 tone gates with per-string verdict on all 23 strings + 3 audit patches filed · §5 responsive contract (1 / 2 / 4 columns at `<sm` / `sm` / `lg`; ≥ 44 × 44 px CTA target at every viewport; no mobile horizontal scroll) · §6 telemetry contract (Shape B 7th application; `recent-activity-` prefix for strip-vs-panel disambiguation; **no emission at v1 — forward-declared**) · §7 acceptance gate · §8 six known limitations. Appendix B (verbatim `RECENT_ACTIVITY_COPY` constant) is the microcopy parity truth; Appendix C is the destination map; Appendix D is the telemetry-enum amendment; Appendix E is the fixture × viewport render matrix (8 fixtures incl. unicode + ampersand edge cases); Appendix F is the keyboard × screen-reader matrix.
>
> **Operational reference:** [`docs/architecture/pd-916-recent-activity-implementation.md`](../architecture/pd-916-recent-activity-implementation.md) §1 (file inventory — 3 new + 4 amended files + 4 deliberately-unchanged), §2 (request lifecycle — route resolution → no-client-hydration posture → initial render output → click-to-non-emit lifecycle → Suspense fallback), §3 (component composition — React tree, one local sub-component `StreamRow`, zero React hooks), §4 (data flow — closed `{profile}` prop surface, static module-level copy lookup, static URL build without `useMemo`), §5 (seven load-bearing ADRs), §6 (local-dev runbook — how to observe panel / (non-)telemetry / SSR / microcopy / skeleton), §7 (four extension recipes), §8 (20 verified-contract invariants I1–I20; I1–I12 are user-observable and this plan exercises them; I11 is the v1 non-emission assertion).
>
> **Companion plans to mirror:** [`docs/qa/pd-913-quick-action-strip-cross-device-test.md`](./pd-913-quick-action-strip-cross-device-test.md) (PD-919's closest structural sibling — same digest-vs-initiate contract applied to the sibling surface directly above; PD-913 verified the *client-component* strip with interactive stub-timer + five emitting tiles; PD-919 **inverts** — no client component, no timer, no emission, but adds a filter-query invariant sweep and a strip-vs-panel query-disjointness sweep that PD-913 did not carry) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-919 inherits its tile-sized-surface probe pattern and its touch-target ≥ 44 px rule) · [`docs/qa/pd-897-tab-navigation-cross-device-test.md`](./pd-897-tab-navigation-cross-device-test.md) (general structural baseline).
>
> **The load-bearing differences from PD-913:**
>
> 1. **PD-919 verifies a non-emission contract.** PD-913 asserted *every tap emits a telemetry breadcrumb before navigation*. PD-919 asserts the **inverse**: tapping any of the 4 CTAs at v1 produces **zero** `[hero-action]` console lines. A stray emission (e.g. if someone accidentally adds `"use client"` + `onClick`) is Severity High; the future client upgrade will flip this scenario.
> 2. **PD-919 verifies a no-timer, no-state posture.** The panel has no 6-second stub-timer, no re-tap reset, no mount-cleanup effect. PD-913 scenarios S6 / S7 / S8 have no analogue here; we replace them with a *server-component hydration-absence probe* (S14) and a *filter-query invariant* sweep (S15).
> 3. **PD-919 verifies panel-strip query-shape disjointness.** Both surfaces share three route families (`/uploads`, `/requests`, `/shares`) but the strip emits `mode=records` on `/shares` (initiate intent) while the panel emits `filter=recent` on all three + `filter=responses` on `/requests` (reflect intent). S7 asserts every CTA's `href` contains exactly the panel's query shape and **no trace** of the strip's shape; a crossover bug (e.g. panel accidentally emitting `mode=records`) is Severity High.
> 4. **PD-919 verifies a four-row stable order.** No breakpoint reorders the streams; no media-query promotes Provider responses above Requests or Shares above Uploads. S1 asserts DOM-order-matches-spec at 375px / 768px / 1440px.
> 5. **PD-919 does NOT verify** a hero-strip-style two-shape emission contract (no emission at all at v1), a scroll-spy, a deep-link hash contract, `history.pushState`, a stub-timer, `prefers-reduced-motion` (the panel has no motion — no transitions, no animations, no hover-lift per PD-917 §5.4). Any motion / reduced-motion / scroll-spy / history findings that appear here are by definition unrelated to this artefact and should be reported on the parent PD-851 page QA (PD-868), the tab navigation plan (PD-897), or the quick action strip plan (PD-913).
> 6. **PD-919 hardens the banned-string sweep** with four additions specific to the panel (per PD-917 §4.2):
>    - No **apologetic empty-state copy** (`You haven't uploaded anything yet`, `Nothing to show here`, `You don't have any shares`) — empty-state values are factual statements (`No recent uploads`), not second-person apologies.
>    - No **imperative-for-the-reader description verbs** (`Upload a file to see it here`, `Start sharing records`) — descriptions are informational predictions (`Files added to this profile appear here.`), not instructions.
>    - No **`Coming soon`** / **`Not yet available`** / **`Feature in progress`** body copy. The panel has no stub seam at v1 (PD-917 §2.2); any drift toward a deferral-message shape is Severity High.
>    - No **straight apostrophes (U+0027)** anywhere in the panel's output. The copy uses U+2019 curly apostrophes in `you've`, `Clinics'`; a straight-apostrophe diff is a PD-917 §4.1 violation.
> 7. **PD-919 verifies per-fixture uniformity via an 8-fixture sweep** (PD-917 Appendix E). The panel's rendered HTML is identical across all fixtures save: the landmark description's `{firstName}`, the group-aria `{firstName}`, four per-CTA `aria-label` `{firstName}` interpolations, and four per-CTA `?profileId` / `?profileName` query-string values. S2 is dedicated, with explicit coverage of the unicode (`Zoé`) and ampersand (`A&B`) edge fixtures.

---

## 1. Purpose

Validate that the Recent Activity Panel is **stream-count-stable, registry-orthogonal, landmark-correct, per-profile-faithful, microcopy-parity-preserved, telemetry-non-emission-clean, strip-panel-query-disjoint, keyboard-navigable, focus-visible, responsive-layout-correct, skeleton-parity-preserved, server-side-hydration-absent, and filter-query-invariant-stable** across the device / browser / assistive-tech matrix — with particular attention to:

* **Visual clarity.** Four rows at every viewport; fixed order (Uploads → Requests → Provider responses → Shares); the icon / label / empty-value / description / CTA stack renders cleanly and legibly at 1-column (mobile), 2-column (tablet), and 4-column (desktop) breakpoints; contrast ratios meet WCAG 2.1 AA for every rendered text token against `bg-card/60`.

* **Accessibility.** `<section aria-labelledby="recent-activity-heading">` exposes as `region` with accessible name "Recent activity"; `<h2 id="recent-activity-heading">` renders `heading level 2`; the group carries `role="group"` + `aria-label="Recent activity for {firstName}"`; every decorative icon is `aria-hidden="true"` (both stream icons and each CTA's trailing `ArrowRight`); every CTA has an `aria-label` from `ctaAriaTemplate` overriding the visible label with a first-name-contextualised phrase; DOM Tab order walks the four CTAs in stream order; focus-visible ring renders on every CTA; `Enter` activates each `<Link>`; `Space` is a no-op on `<a>` (native).

* **Microcopy parity.** Every string rendered on the panel matches `recent-activity-copy.ts` byte-for-byte post-interpolation. No exclamation marks; no emojis; no `Coming soon` / `Not yet available` / `Feature in progress`; no straight apostrophes (U+0027); no "your"-register leaks in clinical contexts; no imperative-for-reader description verbs; no apologetic empty-state copy.

* **Per-profile faithfulness.** The panel reads only `profile.id` and `profile.firstName` (plus `profile.profileType` via the URL builder, unused at v1). The landmark description, group `aria-label`, four CTA `aria-label`s, and four CTA `href`s are all interpolated with `firstName`. Unicode first names (e.g. `Zoé`) and ampersand-containing names (e.g. `A&B`) round-trip cleanly through `URLSearchParams` encoding.

* **Registry orthogonality.** `PROFILE_SECTIONS.length === 6`. The panel is a page-level sibling to the registry-driven section stack, not a registry entry; adding or removing it does not touch `section-registry.ts`.

* **Telemetry non-emission at v1.** Tapping any CTA produces **zero** `[hero-action]` console lines. No `onClick` handlers exist on any `<Link>` in the panel; no `"use client"` directive; no state or refs. `RECENT_ACTIVITY_ACTION_IDS` exists as a closed 4-id enum in `hero-telemetry.ts`, forward-declared for the future client upgrade (PD-916 §7 Recipe A).

* **Strip-panel query-shape disjointness.** Every panel CTA's `href` contains the panel's query shape (`filter=recent` on uploads / requests / shares; `filter=responses` on providerResponses) and **no trace** of the strip's `mode=records` shape. `buildRecentActivityHrefs(profile)` output compared against `buildQuickActionStripHrefs(profile)` shows three shared route families (`/uploads`, `/requests`, `/shares`) and disjoint query strings on each.

* **Four-stream stable order.** At 375px / 768px / 1440px the DOM order is Uploads → Requests → Provider responses → Shares with no breakpoint-driven reflow of order (grid flow reshapes the grid, not the sequence).

* **Responsive layout.** Mobile (<640px) stacks vertically (single column); tablet (640–1023px) is 2-up; desktop (≥1024px) is 4-up. No horizontal scroll at any viewport (the panel's layout never scrolls horizontally, unlike the strip above).

* **Skeleton parity.** `loading.tsx` renders a heading skeleton + description skeleton + 4-row grid skeleton mirroring the live panel's breakpoint grid. On route-segment suspense the layout does not shift when the boundary resolves.

* **Server-side hydration absence.** In DevTools → Sources, no panel-specific client chunk loads on `/family-vault/:profileId`. The Flight payload contains `StreamRow` descriptors inline (not `$L<id>` module references that denote client-component references). No React hydration warnings in the console.

* **Filter-query invariant.** Uploads / Requests / Shares CTAs carry `filter=recent`; Provider responses CTA carries `filter=responses`. The `/requests` route appears twice with different filters — both references are present and correct.

### The UX contract being validated

The twenty invariants lifted verbatim from PD-916 §8 (12 user-observable + 8 implementation-layer). Each invariant is the spec for one or more scenarios below:

**User-observable (U1–U12):**

- **U1.** `<section>` landmark is present with accessible name `Recent activity`.
- **U2.** Visible `<h2>` renders `Recent activity`.
- **U3.** Landmark description renders below the heading with interpolated `{firstName}`.
- **U4.** Inner grid carries `role="group"` with `aria-label="Recent activity for {firstName}"`.
- **U5.** Exactly 4 stream rows render, in the order Uploads → Requests → Provider responses → Shares.
- **U6.** Every row's icon is `aria-hidden="true"`.
- **U7.** Every row's empty-state value text matches `recent-activity-copy.ts` byte-for-byte.
- **U8.** Every CTA is a `<Link>` with `prefetch={false}`, `min-h-[44px]`, and a focus-visible ring.
- **U9.** Every CTA's `aria-label` is the interpolated `ctaAriaTemplate`.
- **U10.** Every CTA's `href` matches `buildRecentActivityHrefs(profile)` byte-for-byte.
- **U11.** Tapping a CTA does **not** emit `[hero-action]` at v1.
- **U12.** No exclamation marks, emojis, `Coming soon`, `Not available`, or straight apostrophes appear on the panel.

**Implementation-layer (I13–I20) — exercised for regression but not primary-test target at this plan's audience:**

- **I13.** `RecentActivityPanel.tsx` has no `"use client"` directive at v1.
- **I14.** `RECENT_ACTIVITY_ACTION_IDS` has exactly 4 entries, all prefixed `recent-activity-…`.
- **I15.** `ProfileDetailActionId` union contains `RecentActivityActionId`.
- **I16.** `buildRecentActivityHrefs(profile)` returns exactly 4 keys.
- **I17.** `.requests.includes("filter=recent") === true` AND `.providerResponses.includes("filter=responses") === true`.
- **I18.** The panel reads only `profile.id` + `profile.firstName`.
- **I19.** `PROFILE_SECTIONS.length === 6`.
- **I20.** The barrel re-exports exactly the 5 expected names.

### PD-915 parent AC mapping

PD-915's acceptance criterion is "profile page feels active and timeline-aware". The user-observable invariants above decompose it:

- *"Feels active"* → U1, U2, U3, U4, U5 (four visible streams, landmark + heading + personalised description render) + U8 (CTAs clickable with visible affordance).
- *"Timeline-aware"* → U7 (empty-state values name what's currently-missing — a timeline prompt) + U10 (CTAs route to filter-by-recent lists).

---

## 2. Device / Browser matrix

Primary test-of-record devices × browsers (the acceptance gate must pass on this matrix; failures here block PD-915 sign-off):

| Device class | Device / emulation | Viewport | Browsers |
|---|---|---|---|
| Small mobile | iPhone SE (gen 3) / Android emulator (Pixel 4a) | 375 × 667 CSS px | Safari 17+ (iOS), Chrome 124+ (Android) |
| Large mobile | iPhone 15 Pro / Pixel 8 | 393 × 852 CSS px | Safari 17+, Chrome 124+ |
| Tablet portrait | iPad (10th gen) | 820 × 1180 CSS px | Safari 17+ |
| Tablet landscape | iPad Pro 11" | 1194 × 834 CSS px | Safari 17+ |
| Laptop | MacBook Pro 14" / Windows 11 | 1440 × 900 CSS px | Chrome 124+, Safari 17+, Firefox 126+, Edge 124+ |
| Large desktop | 1920 × 1080 display | 1920 × 1080 CSS px | Chrome 124+, Firefox 126+ |

Every scenario below must run on at least one row of each device class. Failures on **exactly one** device/browser pair are still valid findings and should be recorded; they become Severity Medium unless the scenario tag escalates them.

### Assistive-tech matrix (the screen-reader test-of-record — see S10)

| Combo | Platform | Operator notes |
|---|---|---|
| NVDA 2024.1 + Chrome 124 | Windows 11 | Primary NVDA record. Use `NVDA+F7` for elements list, `H` for heading jump, `R` for region jump. |
| NVDA 2024.1 + Firefox 126 | Windows 11 | Secondary NVDA record. Gecko often exposes `role="group"` as `grouping`; both are pass. |
| JAWS 2024 + Chrome 124 | Windows 11 | Tertiary (informational). JAWS announces `grouping` for `role="group"`; match expected. |
| VoiceOver + Safari 17 | macOS Sonoma | Primary VO record. Use rotor (`Ctrl+Option+U`) for region and heading navigation. |
| VoiceOver + Safari 17 | iOS 17+ | iOS mobile record. Group rotor option surfaces only when enabled in settings; note as informational. |
| TalkBack + Chrome 124 | Android 14 | Android mobile record. |

### Known platform risks worth probing first

- **Next.js App Router dev-mode RSC rendering.** Server components composed alongside client components sometimes emit their content exclusively to the RSC (Flight) payload in dev mode rather than inlining it into the initial HTML body. The panel's content (heading id, group aria-label, four empty-state values, four CTA aria-labels, four hrefs) is always present in the Flight payload; in production build it also appears in the inlined HTML. **For dev-mode SSR probes, key scenarios off the Flight payload (`__next_f.push(...)`) as well as raw HTML.** PD-916 §2.2 documents this dev-mode behaviour.
- **iOS Safari URL query encoding.** Names with ampersands (`A&B`) or `?` characters must be percent-encoded via `URLSearchParams`; the destination page's `useSearchParams()` must decode cleanly. Test fixture `A&B` specifically exercises this.
- **Screen-reader landmark label source.** Chromium-based screen readers sometimes prefer `aria-labelledby` over `aria-label` on a `<section>`; others flatten. The panel uses `aria-labelledby` on the `<section>` and `aria-label` on the inner `role="group"` grid — both layers must announce correctly.
- **Touch-target at iPhone SE.** 375px viewport + 1-column grid means each row is ~340px wide; the CTA at the bottom of each row must still hit the 44×44 target on iOS Safari's hit region. Probe with the Chrome mobile-emulation grid overlay.

---

## 3. Pre-test setup

### Environment

- Branch with PD-918 (build), PD-917 (a11y spec patches applied), PD-916 (architecture doc) merged.
- `npm run dev` server on `localhost:3000`.
- Open in Chrome 124+ for the primary device sweep; Safari 17 / Firefox 126 for the browser-diff sweep.
- DevTools open on the Console panel and the Elements panel throughout; Sources panel for hydration probes (S14).

### Tester kit

- Chrome DevTools device emulation (ctrl+shift+M) with the six device classes from §2.
- The PowerShell / Bash SSR-probe snippets from §3's Console JS probes, pre-copied to a scratch buffer.
- NVDA installed (Windows) or VoiceOver enabled (macOS / iOS) for S10.
- Axe DevTools (or equivalent) for automated a11y spot-check on S1 / S3.
- A short checklist sheet per scenario with pass / fail + severity + notes.

### The id-shape matrix (profile-input variations) — tuned for PD-919

The 8 fixtures from PD-917 Appendix E:

| Fixture | `profile.id` | `profile.firstName` | Purpose |
|---|---|---|---|
| Margaret | `margaret` | `Margaret` | Baseline. |
| James | `james` | `James` | Short masculine name. |
| Baby Liam | `baby-liam` | `Liam` | Multi-word id; short name. |
| Sophia | `sophia` | `Sophia` | Baseline feminine. |
| Self | `self` | (user's own name) | Self-profile variant. |
| Uncle Robert | `uncle-robert` | `Robert` | Multi-word id; common name. |
| Son Ethan | `son-ethan` | `Ethan` | Multi-word id; short name. |
| Edge — unicode | (synthesized) | `Zoé` | U+00E9 round-trip through `URLSearchParams` encode + destination-page decode. |
| Edge — ampersand | (synthesized) | `A&B` | `&` literal must be percent-encoded as `%26` in `?profileName=` query; destination page's `useSearchParams()` must decode back to `A&B`. |

Run the structural + microcopy sweeps against Margaret; run the fixture-neutrality sweep (S2) across all 9.

### Accessibility inspector setup

- **Chrome DevTools → Elements → Accessibility tab.** Inspect the `<section>`, `<h2>`, the inner `<div role="group">`, and each of the 4 `<a>` CTAs. Confirm role, name, description, keyboard-interactable, focus-visible.
- **axe DevTools pane.** Run "Scan all of my page"; ignore issues in unrelated sections (hero, strip, section stack); panel-specific issues (colour contrast, missing labels, focus order) are findings.
- **NVDA Speech Viewer** (Windows) or **VoiceOver Caption Panel** (macOS). Capture announcement transcripts for S10.

### Console JS probes (copy-paste into DevTools Console)

**Structural probe (expected on any fixture, post-Flight):**

```js
// P1 — presence
document.querySelector('section[aria-labelledby="recent-activity-heading"]') // must be non-null
document.querySelector('#recent-activity-heading')?.textContent // must === "Recent activity"
document.querySelectorAll('[role="group"][aria-label^="Recent activity for "]').length // must === 1
document.querySelectorAll('section[aria-labelledby="recent-activity-heading"] a[href*="profileId="]').length // must === 4
```

**ARIA attribute probe:**

```js
// P2 — labels + descriptions per CTA
const ctas = [...document.querySelectorAll('section[aria-labelledby="recent-activity-heading"] a[href*="profileId="]')];
ctas.map(a => ({
  href: a.getAttribute('href'),
  ariaLabel: a.getAttribute('aria-label'),
  prefetch: a.getAttribute('prefetch'),          // expected null/"false"; next/link with prefetch={false} may not emit the attribute
  hasArrowRight: !!a.querySelector('svg[data-lucide="arrow-right"]'),
  minH: getComputedStyle(a).minHeight,           // expected "44px"
}));
```

**Empty-state values probe (expected exactly 1 match per string in the live DOM):**

```js
// P3 — empty state text
const panel = document.querySelector('section[aria-labelledby="recent-activity-heading"]');
['No recent uploads', 'No recent requests', 'No recent provider responses', 'No recent shares']
  .map(s => ({ s, count: (panel.innerText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
```

**Banned-strings sweep:**

```js
// P4 — must all be 0
const panelText = document.querySelector('section[aria-labelledby="recent-activity-heading"]').innerText;
['!', '🎉', 'Coming soon', 'coming soon', 'Not yet available', 'Not available', 'TBD', 'N/A',
 'Click to', 'Tap to', 'your profile', 'Your profile', // second-person leaks
 "'"  // straight apostrophe U+0027; the panel uses U+2019 curly
].map(s => ({ s, count: (panelText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
```

**Telemetry non-fire probe:**

```js
// P5 — spy on console.info to capture [hero-action] emissions
const events = [];
const originalInfo = console.info;
console.info = (...args) => { if (args[0] === '[hero-action]') events.push(args[1]); originalInfo(...args); };
// …then tap each of the 4 CTAs (test navigation back via history.back() between taps).
// After all four taps: events.filter(e => e.action?.startsWith('recent-activity-')).length MUST equal 0.
// If any are captured, the server-component posture has regressed.
```

**Destination-href invariant probe:**

```js
// P6 — query shapes
const anchors = [...document.querySelectorAll('section[aria-labelledby="recent-activity-heading"] a[href*="profileId="]')];
anchors.map(a => {
  const u = new URL(a.href, location.origin);
  return {
    pathname: u.pathname,
    filter: u.searchParams.get('filter'),
    mode: u.searchParams.get('mode'),  // MUST be null (strip-only query)
    profileName: u.searchParams.get('profileName'),
  };
});
// Expected rows (in order):
// [{pathname:"/uploads",   filter:"recent",    mode:null, profileName:"<firstName>"},
//  {pathname:"/requests",  filter:"recent",    mode:null, profileName:"<firstName>"},
//  {pathname:"/requests",  filter:"responses", mode:null, profileName:"<firstName>"},
//  {pathname:"/shares",    filter:"recent",    mode:null, profileName:"<firstName>"}]
```

**Strip-panel disjointness probe (cross-surface):**

```js
// P7 — verify panel and strip don't share query shapes on the 3 shared routes
const stripAnchors = [...document.querySelectorAll('[role="group"][aria-label^="Quick actions for "] a[href*="profileId="]')];
const panelAnchors = [...document.querySelectorAll('section[aria-labelledby="recent-activity-heading"] a[href*="profileId="]')];
const stripQueries = stripAnchors.map(a => new URL(a.href, location.origin).search);
const panelQueries = panelAnchors.map(a => new URL(a.href, location.origin).search);
// No panel query should contain "mode="; no strip query should contain "filter=".
stripQueries.filter(q => q.includes('filter=')).length // MUST === 0
panelQueries.filter(q => q.includes('mode=')).length   // MUST === 0
```

---

## 4. Scenarios

Every scenario below names its PD-916 §8 invariant dependency (Un / In). Severity bands: **High** = blocks PD-915 sign-off. **Medium** = ship with known-issue note + follow-up ticket. **Low** = cosmetic / nits.

### S1 — Structural correctness (P0, covers U1 / U2 / U3 / U4 / U5)

**Operation.** Navigate to `/family-vault/margaret`. Run Console probe P1.

**Expected.** Non-null section; heading text `"Recent activity"`; exactly 1 group with `aria-label` starting `"Recent activity for "`; exactly 4 anchor CTAs.

**Also verify.** The visible landmark description reads `The latest uploads, requests, provider responses, and shares for Margaret.` (Appendix B). Severity: High on any miss.

### S2 — Fixture neutrality (P0, covers U3 / U4 / U9 / U10)

**Operation.** For each of the 9 fixtures (7 seeded + 2 edge), navigate to `/family-vault/:id`; run probes P1 + P2 + P6.

**Expected.** 4 CTAs present per fixture; heading text constant; description and group-`aria-label` `firstName` interpolated; CTA `aria-label`s `firstName`-interpolated. `Zoé` must render as `Zoé` (U+00E9) in the description and `aria-label`s; the URL query `profileName=Zo%C3%A9` must decode cleanly. `A&B` must render as `A&B` in visible copy (React escapes into `&amp;` in DOM but `innerText` normalises back); query `profileName=A%26B` must round-trip to `A&B` via `useSearchParams()` on the destination page.

**Severity.** High on missing interpolation; Medium on encoding leak (e.g. `A&amp;B` in `innerText` would indicate a React-escape surfacing to user copy).

### S3 — Group landmark correctness (P0, covers U1 / U4)

**Operation.** Open Chrome DevTools → Elements → Accessibility tab. Focus the `<section aria-labelledby="recent-activity-heading">` element; record role + name. Focus the inner `<div role="group">` element; record role + name.

**Expected.** `<section>` exposes as `role: region`, `name: "Recent activity"` (resolved via `aria-labelledby`). `<div role="group">` exposes as `role: group`, `name: "Recent activity for {firstName}"`.

**Severity.** High on landmark mismatch (breaks SR region-jump).

### S4 — Microcopy parity (P0, covers U7 / U12)

**Operation.** Run probes P3 + P4.

**Expected.** P3 returns exactly 1 match per empty-state value for each of the 4 streams. P4 returns all zeros.

**Also verify manually.** `Clinics'` uses U+2019 curly apostrophe (look at the Unicode escape via `charCodeAt(0)` in a helper line); `you've` same. Every description ends in `.` (period) — no trailing whitespace; the `View provider responses` CTA does **not** say "View all provider responses" (no `all` — matches PD-917 §4.3 gate).

**Severity.** High on any non-zero P4 finding; High on a byte-level drift from Appendix B.

### S5 — CTA navigation — clean server-side (P0, covers U8 / U10 / U11)

**Operation.** Hover each CTA; read `href` in the status bar. Tap each CTA with the Network panel open. Observe:

1. Browser navigates to the destination.
2. The request to the destination carries the full query string exactly as built by `buildRecentActivityHrefs`.
3. **No `[hero-action]` log entry appears in the Console before, during, or after the navigation.** (Run probe P5 first to install the spy; run the taps; collect the captured events.)

**Expected.** All 4 CTAs navigate correctly; P5's `events` array is empty. Severity: High on any spurious emission (the server-component posture has regressed).

### S6 — Telemetry non-emission contract (P0, covers U11 / I13 / I14)

**Operation.** In DevTools → Sources, open `_next/static/chunks/...` and grep for `"recent-activity-"` — expected to appear only in the `hero-telemetry.js` bundle (as the enum definition), **not** in any client-side chunk that references the panel. Alternative: open the page source (`view-source:` prefix) and grep for `recent-activity-view-` — it should appear exclusively in the RSC (Flight) payload lines as part of the enum re-export; no handler code should reference it.

**Expected.** Zero calls to `trackHeroAction("recent-activity-…")` in shipped client code. The enum exists (importable) but is forward-declared with no runtime call sites — PD-916 §5 ADR-4.

**Severity.** High on any shipped client call site.

### S7 — Strip-panel query-shape disjointness (P0, covers I17, ratifies PD-916 §5 ADR-6)

**Operation.** Run probe P6 and then probe P7. Compare.

**Expected.** P6 returns the 4 expected rows (filter=recent × 3, filter=responses × 1, mode always null); P7 returns `0` on both `filter=` in strip queries and `mode=` in panel queries. The intersection of strip-hrefs and panel-hrefs by query-string is the empty set for every shared route family.

**Severity.** High on any crossover (e.g. strip emitting `filter=recent` or panel emitting `mode=records`).

### S8 — Keyboard navigation (P0, covers U8 / U9)

**Operation.** Load the page. Press Tab repeatedly from the top. Record: number of Tab presses required to reach the first panel CTA from document start; DOM order of focus across the 4 CTAs; `Shift+Tab` reverses cleanly; `Enter` on each activates navigation; `Space` on each is a no-op.

**Expected.** 4 sequential Tab stops in the order Uploads → Requests → Provider responses → Shares. Focus ring visible on each (see S9). `Enter` navigates; `Space` does not.

**Severity.** High on any skipped / re-ordered stop; Medium on unfocusable elements.

### S9 — Focus-visible ring (P0, covers U8)

**Operation.** Tab to each CTA; visually confirm the 2px `--ring` (secondary-teal) focus ring renders with 2px offset against the background. Repeat at 375px, 768px, 1440px. Re-verify in high-contrast mode (Windows Settings → Accessibility → Contrast themes → Night sky) on Edge.

**Expected.** Visible ring on all 4 CTAs in every viewport; ring remains visible under high-contrast mode (system colour mapping preserves focus indicator).

**Severity.** High on any invisible or < 2px ring.

### S10 — Screen-reader AT sweep (P0, covers U1 / U2 / U3 / U4 / U6 / U9)

**Operation.** For each of the 6 AT combinations in §2 AT matrix, navigate the page and record announcements. Use PD-917 Appendix F as the truth table:

| Step | Expected announcement (NVDA + Chromium as template) |
|---|---|
| Jump to region (`R`) | `region: Recent activity` |
| Jump to heading `H` | `heading level 2: Recent activity` |
| Arrow down / read description | `The latest uploads, requests, provider responses, and shares for Margaret.` |
| Tab into the grid | `group: Recent activity for Margaret` |
| Tab to first CTA | `link: View all uploads for Margaret` |
| Tab through CTAs | `link: View all record requests for Margaret` → `link: View provider responses for Margaret` → `link: View all shares for Margaret` |

**Variations.** JAWS announces `grouping` instead of `group` — accept. VoiceOver appends `region` / `link` suffixes — accept. Chromium and Gecko may differ on how they resolve the region name — both `aria-labelledby` target's text and `aria-label` are valid sources.

**Severity.** High on any missing role or label; Medium on AT-idiomatic wording variance that doesn't change the semantic.

### S11 — Contrast + colour-token sweep (P0, covers U8)

**Operation.** Use the Chrome DevTools Rendering pane's "Emulate CSS color-gamut" off and Chrome's colour-picker on each rendered text token against the card background. Verify:

| Token | Foreground | Background | Min ratio |
|---|---|---|---|
| Heading | `text-foreground` | `bg-card/60` over parent | ≥ 4.5:1 |
| Landmark description | `text-foreground-secondary` | `bg-card/60` | ≥ 4.5:1 |
| Stream label | `text-muted-foreground` | `bg-card/60` over the 60%-alpha row tile | ≥ 4.5:1 |
| Empty-state value | `text-muted-foreground` | same | ≥ 4.5:1 |
| Description | `text-foreground-secondary` | same | ≥ 4.5:1 |
| CTA link text | `text-secondary` | same | ≥ 4.5:1 |
| Focus ring | `ring-ring` (secondary-teal) | card | ≥ 3:1 |

**Expected.** Every ratio meets or exceeds the WCAG 2.1 AA minimum for body text (4.5:1) or non-text focus indicator (3:1).

**Severity.** High on any failing ratio.

### S12 — Responsive layout + loading skeleton (P0, covers U5 / U8)

**Operation.** At 375px, 768px, 1440px, 1920px: confirm the grid is 1-col / 2-col / 4-col / 4-col; confirm no horizontal scroll on the panel; confirm CTA min-h ≥ 44px. Simulate a slow backend (PD-916 §6.5 snippet — add `await new Promise(r => setTimeout(r, 2000))` to `getProfileById`) and navigate to the profile; record the skeleton shape; verify it renders a heading skeleton + description skeleton + 4-row skeleton grid in the correct breakpoint layout; verify that when suspense resolves the layout does not shift.

**Expected.** Grid and skeleton parity across viewports; no horizontal scroll; no layout shift on suspense resolve.

**Severity.** High on layout shift; Medium on minor misalignment at a single breakpoint.

### S13 — Banned-string sweep (P0, covers U12)

**Operation.** Run P4 on each of the 9 fixtures. Visually scan the panel at each for unintended copy drift.

**Expected.** All zeros on P4 for every fixture.

**Severity.** High on any banned-string hit.

### S14 — Server-component hydration absence (P0, covers I13)

**Operation.** Open DevTools → Sources. Look in `_next/static/chunks/app/...` for any chunk whose file header references `RecentActivityPanel`. Expected: none — the panel ships no client JavaScript at v1.

**Also verify.** View-source the `/family-vault/margaret` response; grep for `RecentActivityPanel`. It should appear only inside the Flight-payload `__next_f.push([1, "..."])` lines, and specifically **not** inside a `self.__next_f.push([1, "... ModuleId ..."])` module-reference entry shaped like `"$L<id>:webpack-internal://...RecentActivityPanel"` (those are client-component references — the strip and summary cards have them; the panel must not).

**Expected.** Panel content appears inline in RSC output but **not** as a client-module reference.

**Severity.** High if the panel produces a client-module reference (means a rogue `"use client"` crept in).

### S15 — Filter-query invariant at the destination (P1, covers U10)

**Operation.** For each of the 4 CTAs, tap and land on the destination page; read the URL; verify the query string contains `profileId=<id>&profileName=<firstName>&filter=<recent|responses>`. Open the destination page's DevTools Network / page source; confirm that `useSearchParams().get('filter')` returns the expected string.

**Expected.** All 4 destinations receive their filter hint correctly.

**Severity.** Medium at v1 (destination pages don't yet honour the filter per PD-916 §9 limitation #3; this scenario re-scopes to High when Recipe D lands).

### S16 — Fixture edge-case: unicode + ampersand (P0, covers U10)

**Operation.** Synthesize profiles with `firstName = "Zoé"` and `firstName = "A&B"` (temporary edits to `_mocks/profile-fixtures.ts` or directly via URL params if the mock layer supports it). Verify the 4 CTA `href` values and 4 CTA `aria-label` values:

- For `Zoé`: href query `profileName=Zo%C3%A9`; aria-label contains literal `Zoé` (U+00E9).
- For `A&B`: href query `profileName=A%26B`; aria-label contains literal `A&B`; visible copy reads `A&B` (no HTML-entity leak).

Navigate the destination page; confirm `useSearchParams().get('profileName')` returns `"Zoé"` / `"A&B"` (decoded).

**Expected.** Clean round-trip via `URLSearchParams` encode + `useSearchParams` decode.

**Severity.** High on encoding regression; Medium on cosmetic display variance (e.g. font fallback for `é`).

---

## 5. Findings template

Log each finding in the PD-919 Jira issue (or a linked doc) with:

```
Scenario: S<N> — <scenario title>
Fixture / device / browser: <e.g. Margaret / iPhone SE / Safari 17>
Severity: High | Medium | Low
Observed: <what happened>
Expected: <what PD-916 §8 invariant / PD-917 §7 AC requires>
Repro steps: <numbered>
Screen / SR capture: <link to asset>
Suspected cause: <if known>
Suggested owner: PD-918 (code) / PD-917 (spec) / PD-916 (doc) / destination page (out of scope)
```

Severity banding is authoritative: **High** blocks PD-915 sign-off; **Medium** ships with known-issue note; **Low** is a polish backlog entry.

---

## 6. Known limitations and moderator notes

1. **Destination pages don't yet honour `filter=recent` / `filter=responses`** (PD-916 §9 limitation #3). S15 verifies the panel *emits* the filter queries correctly; the destination pages currently ignore them. A finding on the destination page's behaviour is out of scope for this plan; file on the destination page's owning ticket.

2. **v1 non-emission is the contract, not a bug.** S5 and S6 verify **zero** `[hero-action]` emissions on CTA taps. Testers who have previously run PD-913 / PD-873 should note the inverted expectation — for this panel, an emission *is* the regression. PD-916 §5 ADR-4 explains; PD-916 §7 Recipe A describes the future client upgrade that will restore emission.

3. **The panel has no motion.** No transitions, no hover-lift, no animations (PD-917 §5.4). Testers do not need to exercise `prefers-reduced-motion` against this surface; any motion findings here indicate a CSS regression.

4. **Dev-mode SSR content location varies.** In `npm run dev` the panel's content may appear only in the Flight payload (not the inlined HTML). In `npm run build && npm run start` production mode it appears in both. Structural probes that key off `document.querySelector` run at runtime (post-hydration) and work in both modes; probes that key off raw HTML must be flexible about the content location in dev.

5. **The panel coexists with the strip and summary cards.** Findings that affect all three surfaces (e.g. global layout shift, colour-token regression, shell chrome break) are not panel-specific — escalate to PD-868 (page-level QA) or PD-3267 / PD-877 (summary cards) / PD-913 (strip) as appropriate.

6. **Screen-reader announcements may vary by AT idiom.** JAWS says `grouping`, NVDA says `group`; VoiceOver may prepend `region` or append `, link` to CTAs. Variance is acceptable; the **semantic contract** (role + name + level) must hold. S10 calls out acceptable variations inline.

7. **Registry parity re-ratified.** Testers should **not** find the panel in `PROFILE_SECTIONS`, `ProfileSectionNav`, or the tab rail. If they do, the panel has been accidentally promoted to a registry entry — Severity High; file a rollback on PD-918.

8. **Strip is live, panel is passive.** Any expectation of an interactive stub timer (PD-911's `Manage profile` pattern) or a count-badge does not apply to the panel at v1. See PD-916 §5 ADR-3.

---

## Appendices

### Appendix A — Environment matrix (quick reference)

| Axis | Primary | Secondary | Notes |
|---|---|---|---|
| Branch | `main` post-PD-918 merge | — | Must contain PD-917 audit patches. |
| Server | `npm run dev` | `npm run build && npm run start` | Prod mode inlines RSC content into HTML; dev mode may Flight-only. |
| Chrome | 124+ | Latest stable | Primary device emulation. |
| Safari | 17+ (macOS), 17+ (iOS) | — | Primary iOS record. |
| Firefox | 126+ | — | Gecko RSC-hydration cross-check. |
| Edge | 124+ | — | High-contrast-mode record. |
| NVDA | 2024.1 | — | Primary SR. |
| VoiceOver | macOS Sonoma / iOS 17 | — | Primary macOS + iOS SR. |
| JAWS | 2024 | — | Tertiary SR (informational). |
| TalkBack | Android 14 | — | Android mobile SR. |

### Appendix B — Telemetry non-emission quick-reference

```
EVENT SHAPE (what would be emitted if we upgraded to client):
  [hero-action] { action: "recent-activity-view-<stream>",
                  profileId, profileType, at }

AT V1: NONE. Every tap of a panel CTA is a pure server-side navigation
with no client handler attached. The enum exists for forward-compat:

  RECENT_ACTIVITY_ACTION_IDS = [
    "recent-activity-view-uploads",
    "recent-activity-view-requests",
    "recent-activity-view-provider-responses",
    "recent-activity-view-shares",
  ]

Verifier: Console probe P5 after 4 taps → events.length === 0.
Failure mode: any non-zero count indicates the panel is now a client
component; check RecentActivityPanel.tsx for a stray "use client"
directive or an onClick prop.
```

### Appendix C — Regression-guard mapping to PD-916 §8 invariants

| Invariant | Scenarios that exercise it |
|---|---|
| U1 — section landmark | S1, S3, S10 |
| U2 — h2 text | S1, S10 |
| U3 — description interpolated | S1, S2, S10 |
| U4 — group role + aria-label | S1, S3, S10 |
| U5 — 4 rows in order | S1, S8, S12 |
| U6 — icons aria-hidden | S3, S10 |
| U7 — empty-state values verbatim | S4, S13 |
| U8 — CTAs are `<Link prefetch={false}>` with min-h 44px + focus ring | S5, S9, S12 |
| U9 — CTA aria-label interpolated | S2, S10 |
| U10 — href matches URL builder | S2, S5, S7, S15, S16 |
| U11 — no tap telemetry | S5, S6 |
| U12 — no banned strings | S4, S13 |
| I13 — no `"use client"` | S6, S14 |
| I14 — enum 4 entries | S6 (source-code grep) |
| I15 — union contains variant | S6 (type-system check) |
| I16 — builder returns 4 keys | S2 P6 (runtime) |
| I17 — filter=recent / filter=responses presence | S7 P6, S15 |
| I18 — reads only id + firstName | PD-916 §4.1 (spec assertion; not runtime-testable without code review) |
| I19 — PROFILE_SECTIONS.length === 6 | S6 (source-code grep) |
| I20 — barrel re-exports | S6 (source-code grep); tsc build |

### Appendix D — Quick keyboard / screen-reader matrix (from PD-917 Appendix F)

| AT combo | Region announcement | Heading announcement | Group on focus-enter | First CTA |
|---|---|---|---|---|
| NVDA + Chromium | `region: Recent activity` | `heading level 2: Recent activity` | `group: Recent activity for <name>` | `link: View all uploads for <name>` |
| NVDA + Firefox | `region: Recent activity` | `heading level 2: Recent activity` | `group: Recent activity for <name>` | `link: View all uploads for <name>` |
| JAWS + Chromium | `region: Recent activity` | `heading level 2: Recent activity` | `grouping: Recent activity for <name>` | `link: View all uploads for <name>` |
| VoiceOver + Safari (macOS) | `Recent activity, region` | `Recent activity, heading level 2` | `Recent activity for <name>, group` | `View all uploads for <name>, link` |
| VoiceOver + Safari (iOS) | `Recent activity, region` | `Recent activity, heading level 2` | (group rotor option if enabled) | `View all uploads for <name>, link` |
| TalkBack + Chrome (Android) | (via landmarks rotor) | `heading 2: Recent activity` | `group: Recent activity for <name>` | `link: View all uploads for <name>` |

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-919 | 2026-04-19 | Initial cross-device / cross-browser QA plan. Consumes PD-917 §7 acceptance gate, PD-917 Appendices B / C / D / E / F, and PD-916 §8 20-item invariant list as direct inputs. 16 executable scenarios (S1–S16); 7 console probes (P1–P7); 8 fixtures (including Zoé unicode + A&B ampersand edge cases); 6 AT combinations; 4 key load-bearing differences from PD-913 called out. |
