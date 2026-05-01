# PD-921 — Suggested Next Actions Panel Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-920 — Task 10.3 — Build "Suggested Next Actions" Panel](https://glonextech.atlassian.net/browse/PD-920) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-921 — Test Suggested Next Actions Panel Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-921)
> **Sibling subtasks already shipped under PD-920:** [PD-925 — Write Microcopy and Guidance for Suggested Next Actions Panel](https://glonextech.atlassian.net/browse/PD-925) (Appendix A is the verbatim copy constant, Appendix B the destination map, Appendix D the `hero-telemetry.ts` 8th-surface amendment) · [PD-923 — Ensure Visual Clarity and Accessibility of Suggested Next Actions Panel](https://glonextech.atlassian.net/browse/PD-923) (8 ARIA ADRs; 30-item WCAG-cited acceptance gate; per-fixture render / keyboard / SR matrices) · [PD-924 — Implement Suggested Next Actions Panel Functionality](https://glonextech.atlassian.net/browse/PD-924) (3 new files + 4 amended; absorbed [PD-922 — Integrate Action Handlers for Suggested Next Actions](https://glonextech.atlassian.net/browse/PD-922) per the cluster pattern; landed alongside the loading-skeleton parity follow-on) · [PD-926 — Document Suggested Next Actions Panel Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-926) (operational implementation reference; 8 load-bearing ADRs incl. ADR-7 three-way disjointness + ADR-8 PD-922 absorption rationale; 24 verified-contract invariants; 4 extension recipes; 10 known limitations).
>
> **Artefact under test:**
>
> - The panel surface in `src/components/profile-detail/SuggestedNextActionsPanel.tsx` — a **server component** (no `"use client"` directive; see PD-923 §3.6 + PD-926 §5 ADR-1 for the server-side-at-v1 rationale) that renders `<section aria-labelledby="suggested-next-actions-heading">` containing a visible heading cluster (`<h2>` + intro `<p>`), and a `<Card><CardContent><div role="group" aria-label="Suggested next steps for {firstName}">…</div></CardContent></Card>` with four `NextActionTile` children wrapped in snap-track positioning `<div>`s. No internal state, no `useState`, no `useRef`, no `useEffect`, no `useMemo`, no `useCallback`. Composed into the page via `page.tsx` rendering `<SuggestedNextActionsPanel profile={profile} />` inside the `sections` slot fragment, **between** `<RecentActivityPanel>` (PD-918) and the registry-driven `sections.map(…)`.
> - The microcopy constant in `src/components/profile-detail/suggested-next-actions-copy.ts` — `SUGGESTED_NEXT_ACTIONS_COPY` verbatim from PD-925 Appendix A: `heading` (`"Suggested next steps"`) + `introTemplate` (interpolated with `{firstName}`) + `groupAriaTemplate` (interpolated) + four-tile tuple, each entry with `id`, `label`, `description`, `ariaTemplate`. `interpolate` is imported from `profile-hero-copy.ts` (shared helper, DRY per PD-926 §4.2).
> - The URL builder in `src/components/profile-detail/suggested-next-actions-handlers.ts` — `buildSuggestedNextActionsHrefs(profile)` returns a frozen shape with four keys (`upload-immunization`, `add-allergy`, `request-gp`, `link-insurance`); each value is a `?profileId=<id>&profileName=<firstName>`-suffixed route path; `upload-immunization` carries `&type=immunization`, `add-allergy` carries `&type=allergy`, `request-gp` carries `&template=gp`, `link-insurance` carries `&type=insurance`. **Two of the four tiles share the `/uploads` route family** but key on disjoint `?type=` query values (PD-926 §4.3 + ADR-7).
> - The telemetry enum in `src/lib/profile-detail/hero-telemetry.ts` — four new ids in `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (`next-action-upload-immunization`, `next-action-add-allergy`, `next-action-request-gp`, `next-action-link-insurance`) + `SuggestedNextActionsActionId` type alias + widened `ProfileDetailActionId` union (the **eighth** surface enum after hero / cards / personal-info / health-basics / tab-nav / strip / recent-activity). Emission rule at v1: **tap does NOT emit** (server component, no client handlers; PD-926 §5 ADR-4 — forward-declared with zero v1 emitters).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — six new re-exports: `SuggestedNextActionsPanel` (default), `SUGGESTED_NEXT_ACTIONS_COPY` (value) + `SuggestedNextActionsCopy` (type) + `SuggestedNextActionTileId` (type), `buildSuggestedNextActionsHrefs` (value) + `SuggestedNextActionsHrefs` (type).
> - The page composition in `src/app/(protected)/family-vault/[profileId]/page.tsx` — one import line extended (`SuggestedNextActionsPanel` added to `@/components/profile-detail` destructure) and one new line (`<SuggestedNextActionsPanel profile={profile} />` inside the `sections` fragment, below `<RecentActivityPanel>` and above the `sections.map(…)`).
> - The loading-skeleton parity in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — a new cluster (heading skeleton + intro skeleton + `<Card>` with 4-tile grid mirroring the panel's responsive breakpoints), placed between the Recent Activity Panel skeleton and the section-stack skeleton. Each tile skeleton renders an icon-chip placeholder + chevron placeholder + label placeholder + description placeholder. Breakpoint grid mirrors the live panel exactly (`flex` mobile horizontal-scroll → `sm:grid-cols-2` → `lg:grid-cols-4`).
>
> **Deliberately NOT touched** (per PD-925 §1.5 strip / panel / recent-activity coexistence + PD-926 §1.5 deliberately-unchanged list, re-verified under this plan):
>
> - `src/components/profile-detail/ProfileHero.tsx` + `ProfileHeroQuickActions.tsx` — hero identity card and 5-action cluster unchanged. The hero's `add-health-event` action and the panel's `next-action-add-allergy` share the `/timeline` route family but emit disjoint queries (hero: `?profileId=…` only; panel: `?type=allergy`).
> - `src/components/profile-detail/QuickActionStrip.tsx` — the strip is two siblings above the panel; unchanged. Two surfaces share three route families (`/uploads`, `/requests`) but emit **disjoint query shapes** (strip carries `mode=records` on `/shares`; panel carries `type=immunization` / `type=allergy` / `template=gp` / `type=insurance`).
> - `src/components/profile-detail/RecentActivityPanel.tsx` — the immediate sibling above the panel; unchanged. Two surfaces share three route families (`/uploads`, `/requests`, `/shares`) but emit **disjoint query shapes** (recent-activity carries `filter=recent` / `filter=responses`; panel carries `type=*` / `template=gp`).
> - `src/components/profile-detail/ProfileDetailShell.tsx` — shell unchanged; the `sections` slot is opaque-to-children (PD-864 ADR-2).
> - `src/components/profile-detail/ProfileSectionNav.tsx` — tab navigation unchanged.
> - `src/components/profile-detail/ProfileSummaryCards.tsx` — summary cards unchanged.
> - `src/components/profile-detail/section-registry.ts` — registry unchanged at N = 6 (the panel is a page-level sibling to the section stack, not a registry entry; PD-855 §F §8 registry-length-parity invariant re-ratified by PD-926 §8 #19).
> - `src/lib/profile-detail/types.ts` / `dto/profile.ts` / `mappers/profile.ts` / `_mocks/profile-fixtures.ts` — no domain changes; the panel reads only pre-existing `DetailProfile` fields (`id`, `firstName`).
> - `src/app/uploads/page.tsx` / `src/app/timeline/page.tsx` / `src/app/requests/page.tsx` — destination pages do not yet honour the `?type=` / `?template=` query keys the panel emits (PD-926 §9 limitation #2). S15 verifies the panel emits the queries correctly; the destination pages currently ignore them.
>
> **Design & specs:** [`docs/usability/pd-923-suggested-next-actions-accessibility.md`](../usability/pd-923-suggested-next-actions-accessibility.md) — §1 surface placement (sections-slot sibling, between recent-activity and section stack) · §2 tile inventory (4 tiles, fixed order, all navigating, no stub tile) · §3 eight ARIA ADRs (`<section aria-labelledby>` landmark; `role="group"` not `toolbar` / `menu` / `list`; per-tile `aria-label` via `ariaTemplate` override of visible label; `aria-hidden="true"` on every decorative icon including the trailing `ArrowRight`; DOM-order Tab with four stops; `<h2>` level matching registry sections; server-side posture with no `onClick`; focus-visible ring; no hover-lift) · §4 responsive contract (mobile horizontal-scroll snap → tablet 2-col → desktop 4-col; ≥ 44 × 44 px tile target at every viewport; mobile rail uses `snap-x snap-mandatory` with `min-w-[16rem]` per tile) · §5 telemetry contract (Shape B 8th application; `next-action-` prefix for strip-vs-panel-vs-recent-activity disambiguation; **no emission at v1 — forward-declared**) · §6 tone gates with per-string verdict on every string · §7 30-item WCAG-cited acceptance gate. [`docs/usability/pd-925-suggested-next-actions-copy.md`](../usability/pd-925-suggested-next-actions-copy.md) Appendix A is the microcopy parity truth (verbatim mirror of `suggested-next-actions-copy.ts`); Appendix B is the destination map (verbatim mirror of `suggested-next-actions-handlers.ts`); Appendix C is the banned-string allowlist additions; Appendix D is the telemetry-enum amendment.
>
> **Operational reference:** [`docs/architecture/pd-926-suggested-next-actions-implementation.md`](../architecture/pd-926-suggested-next-actions-implementation.md) §1 (file inventory — 3 new + 4 amended files + 7 inherited deps + 8 deliberately-unchanged), §2 (request lifecycle — route resolution → no-client-hydration posture → initial render output → click-to-non-emit lifecycle → Suspense fallback), §3 (component composition — React tree, one local sub-component `NextActionTile`, mobile snap-track wrapper rationale, zero React hooks), §4 (data flow — closed `{profile}` prop surface, static module-level copy lookup, static URL build without `useMemo`), §5 (eight load-bearing ADRs incl. ADR-7 three-way disjointness, ADR-8 PD-922 absorption), §6 (local-dev runbook — how to observe panel / (non-)telemetry / SSR / microcopy / skeleton), §7 (four extension recipes), §8 (24 verified-contract invariants U1–U13 user-observable + I14–I24 implementation-layer; U1–U13 are user-observable and this plan exercises them; U11 is the v1 non-emission assertion).
>
> **Companion plans to mirror:** [`docs/qa/pd-919-recent-activity-cross-device-test.md`](./pd-919-recent-activity-cross-device-test.md) (PD-921's closest structural sibling — same digest panel posture applied to the immediate sibling above; PD-919 verified a 4-row stack on mobile that becomes a 4-col grid on desktop; PD-921 **diverges** — verifies a 4-tile snap-track on mobile that becomes a 2×2 grid at tablet and a 4-col grid at desktop, plus a three-way query-disjointness sweep that PD-919's two-way sweep did not carry) · [`docs/qa/pd-913-quick-action-strip-cross-device-test.md`](./pd-913-quick-action-strip-cross-device-test.md) (PD-921 inherits its mobile horizontal-scroll snap-rail probe pattern and its strip-style 2/3/5-col responsive grid template, adapted to 2/2/4-col here; PD-913 verified a *client-component* strip with interactive stub-timer + five emitting tiles — PD-921 inverts to no-client-component / no-stub-tile / no-emission) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-921 inherits its tile-sized-surface probe pattern and its touch-target ≥ 44 px rule).
>
> **The load-bearing differences from PD-919:**
>
> 1. **PD-921 verifies a mobile snap-rail.** PD-919's panel stacks 4 rows in a 1-col grid at `<640px` (no overflow, no scroll). PD-921's panel uses `flex snap-x snap-mandatory gap-sm overflow-x-auto` at `<640px` with each tile rendered in a snap-track wrapper `<div class="min-w-[16rem] shrink-0 snap-start">` — i.e. the mobile experience is a swipeable 4-tile rail (matching the Quick Action Strip's posture, PD-913 §S5). Three new probes: (a) **horizontal scrollability** (the rail must be horizontally scrollable on mobile); (b) **snap behaviour** (each swipe should snap to the next tile boundary); (c) **scroll-bar styling** is invisible / minimal (no double scroll-bar visual). New scenario S12.5 — *snap-rail invariants*.
> 2. **PD-921 verifies three-way query-shape disjointness.** PD-919 verified panel vs strip (two-way). PD-921 verifies panel vs strip vs recent-activity (three-way). The three sibling surfaces share three route families (`/uploads`, `/requests`, `/shares`) and must emit disjoint query shapes:
>    | Surface | `/uploads` query | `/requests` query | `/shares` query | `/timeline` query |
>    |---|---|---|---|---|
>    | Quick Action Strip (PD-911) | `?profileId=…&profileName=…` | `?profileId=…&profileName=…` | `?profileId=…&profileName=…&mode=records` | (not emitted) |
>    | Recent Activity (PD-918) | `?profileId=…&profileName=…&filter=recent` | `?profileId=…&profileName=…&filter=recent` and `?profileId=…&profileName=…&filter=responses` | `?profileId=…&profileName=…&filter=recent` | (not emitted) |
>    | Suggested Next Actions (PD-924) | `?profileId=…&profileName=…&type=immunization` and `?profileId=…&profileName=…&type=insurance` | `?profileId=…&profileName=…&template=gp` | (not emitted) | `?profileId=…&profileName=…&type=allergy` |
>    A crossover bug — strip emitting `type=immunization`, recent-activity emitting `mode=records`, panel emitting `filter=recent` — is Severity High. New scenario S7.
> 3. **PD-921 verifies a non-emission contract.** Same as PD-919 — tap does NOT emit at v1. PD-919 §S5 / §S6 carry over verbatim; the difference is the prefix string under test (`recent-activity-…` vs `next-action-…`).
> 4. **PD-921 verifies a no-timer, no-state posture.** Same as PD-919. The panel has no 6-second stub-timer (PD-913), no re-tap reset (PD-913), no mount-cleanup effect. We replace PD-913's S6 / S7 / S8 with the *server-component hydration-absence probe* (S15) and the *snap-rail invariants* (S12.5).
> 5. **PD-921 verifies a four-tile stable order.** Same as PD-919's four-row stable order — no breakpoint reorders the tiles; the order is `upload-immunization` → `add-allergy` → `request-gp` → `link-insurance` at 375px / 768px / 1440px. S1 asserts DOM-order-matches-spec at every breakpoint.
> 6. **PD-921 verifies an icon-mapping regression guard.** The panel ships four lucide icons (`Syringe`, `HeartPulse`, `FileText`, `ShieldCheck`) and one chevron (`ArrowRight`) hard-mapped to tile ids in `TILE_ICONS` (a `satisfies Record<SuggestedNextActionTileId, ...>` constant — compile-time exhaustiveness). A drift between the runtime icon and the expected per-tile icon is a render-side regression that the type system catches at compile time but a DOM probe must catch at runtime (in case a developer ships an alternative tile by editing the copy module without updating the icon map). New scenario S16.
> 7. **PD-921 verifies the deliberate American/British spelling fork.** The label of tile #1 reads `"Upload first immunization record"` (American spelling — `immunization`, matching the source-of-truth wording in the parent ticket's description) while the description (`"Start the immunisation history"`) and the `ariaTemplate` (`"Upload {firstName}'s first immunisation record"`) use British spelling (`immunisation`, matching the codebase's existing register established by PD-870 hero / PD-887 health basics). The fork is editorial intent, not a bug — PD-925 §5.2 documents it. The banned-string sweep (S14) MUST allow both spellings; flagging either as a banned string is a false-positive. New scenario S18 — *spelling-fork integrity sweep*.
> 8. **PD-921 verifies the strip's `type=` and `template=` query-key choice over `filter=`.** The panel deliberately uses `type=immunization` / `type=allergy` / `type=insurance` / `template=gp` rather than `filter=immunization` etc. because the panel's queries are *initiate-with-a-template* (forward-looking), whereas recent-activity's `filter=recent` / `filter=responses` queries are *reflect-on-existing* (look-back). The lexical fork is an ADR (PD-926 §5 ADR-7) — PD-921 ratifies it at runtime. A panel emitting `?filter=immunization` is a Severity High lexical-coherence regression.
> 9. **PD-921 hardens the banned-string sweep** with five additions specific to the panel (per PD-925 §5):
>    - No **plural CTA labels** (`Upload first immunization records`, `Add allergies`, `Request records from GPs`, `Link insurance information items`) — every label is singular and concrete.
>    - No **second-person register** in description copy (`Capture your known allergies`, `Add your carrier and policy details`) — descriptions are imperative-clinical, not addressive (matches the PD-870 hero register).
>    - No **future-tense register** (`Will start the immunisation history`, `Will request records`) — descriptions use present-active or imperative-clinical (matches PD-833 §5).
>    - No **`Coming soon`** / **`Not yet available`** / **`Feature in progress`** body copy. The panel has no stub seam at v1 (PD-925 §2.4); any drift toward a deferral-message shape is Severity High.
>    - No **straight apostrophes (U+0027)** anywhere in the panel's output. The copy uses U+2019 curly apostrophes in `{firstName}'s` (4 occurrences across `introTemplate`, `groupAriaTemplate`, and 4 `ariaTemplate`s — but the source `.ts` file currently uses straight quotes inside the template strings; the build pipeline does NOT auto-curl them; **this is the one PD-921 finding the spec author expects to surface as Severity Low — see S14 footnote and PD-921 §6 limitation #5**). At v1 the gate is: do not introduce *new* straight apostrophes; the existing 4 in templates are documented. **Wait — an audit-friendly correction:** verify by reading `suggested-next-actions-copy.ts` directly and treat the runtime DOM output as the truth for the banned-string sweep. The audit string `"'"` (U+0027) is allowed in the templates *only* in the four `{firstName}'s` positions; any other occurrence is a regression.
> 10. **PD-921 verifies per-fixture uniformity via a 9-fixture sweep** (PD-923 Appendix E — same fixture set as PD-917). The panel's rendered HTML is identical across all fixtures save: the intro paragraph's `{firstName}`, the group-aria `{firstName}`, four per-tile `aria-label` `{firstName}` interpolations, and four per-tile `?profileId` / `?profileName` query-string values. S2 is dedicated, with explicit coverage of the unicode (`Zoé`) and ampersand (`A&B`) edge fixtures.

---

## 1. Purpose

Validate that the Suggested Next Actions Panel is **tile-count-stable, registry-orthogonal, landmark-correct, per-profile-faithful, microcopy-parity-preserved (incl. spelling-fork), telemetry-non-emission-clean, three-way-query-disjoint (vs strip + recent-activity), keyboard-navigable, focus-visible, responsive-layout-correct (incl. mobile snap-rail), skeleton-parity-preserved, server-side-hydration-absent, icon-mapping-stable, and lexical-coherence-stable** across the device / browser / assistive-tech matrix — with particular attention to:

* **Visual clarity.** Four tiles at every viewport; fixed order (Upload first immunization record → Add allergy information → Request records from GP → Link insurance information); the icon / chevron / label / description stack renders cleanly and legibly at the **mobile horizontal-scroll-snap rail** (each tile `min-w-[16rem]`, `snap-start`), the **2-col tablet grid**, and the **4-col desktop grid**; contrast ratios meet WCAG 2.1 AA for every rendered text token against `bg-card/60` over the parent glass surface.

* **Accessibility.** `<section aria-labelledby="suggested-next-actions-heading">` exposes as `region` with accessible name `"Suggested next steps"`; `<h2 id="suggested-next-actions-heading">` renders `heading level 2`; the inner cluster carries `role="group"` + `aria-label="Suggested next steps for {firstName}"`; every decorative icon is `aria-hidden="true"` (both the per-tile lucide icon and each tile's trailing `ArrowRight` chevron); every tile has an `aria-label` from `ariaTemplate` overriding the visible label with a first-name-contextualised phrase; DOM Tab order walks the four tiles in declared order; focus-visible ring renders on every tile; `Enter` activates each `<Link>`; `Space` is a no-op on `<a>` (native).

* **Microcopy parity.** Every string rendered on the panel matches `suggested-next-actions-copy.ts` byte-for-byte post-interpolation. No exclamation marks; no emojis; no `Coming soon` / `Not yet available` / `Feature in progress`; no plural label drift; no second-person description register; no future-tense description register; the deliberate American / British spelling fork on tile #1 (`immunization` in label, `immunisation` in description + ariaTemplate) is preserved exactly.

* **Per-profile faithfulness.** The panel reads only `profile.id` and `profile.firstName` (the URL builder takes `profile` but inspects only those two fields at v1). The intro paragraph, group `aria-label`, four tile `aria-label`s, and four tile `href`s are all interpolated with `firstName`. Unicode first names (e.g. `Zoé`) and ampersand-containing names (e.g. `A&B`) round-trip cleanly through `URLSearchParams` encoding.

* **Registry orthogonality.** `PROFILE_SECTIONS.length === 6`. The panel is a page-level sibling to the registry-driven section stack, not a registry entry; adding or removing it does not touch `section-registry.ts`.

* **Telemetry non-emission at v1.** Tapping any tile produces **zero** `[hero-action]` console lines. No `onClick` handlers exist on any `<Link>` in the panel; no `"use client"` directive; no state or refs. `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` exists as a closed 4-id enum in `hero-telemetry.ts`, forward-declared for the future client upgrade (PD-926 §7 Recipe A).

* **Three-way query-shape disjointness.** Every panel tile's `href` contains the panel's query shape (`type=immunization` / `type=allergy` / `type=insurance` for the `/uploads`+`/timeline` family; `template=gp` for `/requests`) and **no trace** of the strip's `mode=records` shape **or** recent-activity's `filter=recent` / `filter=responses` shape. `buildSuggestedNextActionsHrefs(profile)` output compared against `buildQuickActionStripHrefs(profile)` and `buildRecentActivityHrefs(profile)` shows two shared route families with disjoint query strings on each.

* **Four-tile stable order.** At 375px / 768px / 1440px the DOM order is `upload-immunization` → `add-allergy` → `request-gp` → `link-insurance` with no breakpoint-driven reflow of order (grid flow reshapes the grid, not the sequence).

* **Responsive layout.** Mobile (<640px) is a `flex snap-x snap-mandatory gap-sm overflow-x-auto` rail with each tile `min-w-[16rem] shrink-0 snap-start` (horizontally swipeable); tablet (640–1023px) is `sm:grid sm:grid-cols-2 sm:overflow-visible` (no horizontal scroll, 2×2 grid); desktop (≥1024px) is `lg:grid-cols-4` (no horizontal scroll, single-row 4-col grid). The 4-tile grid never reflows order; the breakpoints only reshape the layout.

* **Skeleton parity.** `loading.tsx` renders a heading skeleton + intro skeleton + 4-tile grid skeleton mirroring the live panel's responsive breakpoints (incl. the mobile snap-rail's wrapper structure). On route-segment suspense the layout does not shift when the boundary resolves.

* **Server-side hydration absence.** In DevTools → Sources, no panel-specific client chunk loads on `/family-vault/:profileId`. The Flight payload contains `NextActionTile` descriptors inline (not `$L<id>` module references that denote client-component references). No React hydration warnings in the console.

* **Icon-mapping integrity.** Each rendered tile carries the expected lucide icon SVG: `Syringe` for `upload-immunization`, `HeartPulse` for `add-allergy`, `FileText` for `request-gp`, `ShieldCheck` for `link-insurance`. Every tile additionally renders the `ArrowRight` chevron. A tile rendering the wrong icon (e.g. `HeartPulse` on `upload-immunization`) is a high-severity finding — the type system normally catches this via `TILE_ICONS` `satisfies` check, but a runtime probe is the moderator's last line of defence.

* **Lexical coherence.** The panel emits `?type=…` / `?template=…` query keys (initiate-with-template semantic). It does NOT emit `?filter=…` (which would be a recent-activity-shaped query — look-back semantic) or `?mode=…` (which would be a strip-shaped query — anytime-dispatch semantic). The lexical fork is the verbal expression of the three-way disjointness contract (S7).

### The UX contract being validated

The 24 invariants lifted verbatim from PD-926 §8 (13 user-observable + 11 implementation-layer). Each invariant is the spec for one or more scenarios below:

**User-observable (U1–U13):**

- **U1.** `<section>` landmark is present with accessible name `Suggested next steps`.
- **U2.** Visible `<h2>` renders `Suggested next steps`.
- **U3.** Intro paragraph renders below the heading with interpolated `{firstName}`.
- **U4.** Inner cluster carries `role="group"` with `aria-label="Suggested next steps for {firstName}"`.
- **U5.** Exactly 4 tiles render, in the order `upload-immunization` → `add-allergy` → `request-gp` → `link-insurance`.
- **U6.** Every tile's lucide icon is `aria-hidden="true"`; every trailing chevron is also `aria-hidden="true"`.
- **U7.** Every tile's visible label and description text matches `suggested-next-actions-copy.ts` byte-for-byte.
- **U8.** Every tile is a `<Link>` with `prefetch={false}`, `min-h-[44px]`, and a focus-visible ring.
- **U9.** Every tile's `aria-label` is the interpolated `ariaTemplate`.
- **U10.** Every tile's `href` matches `buildSuggestedNextActionsHrefs(profile)` byte-for-byte.
- **U11.** Tapping a tile does **not** emit `[hero-action]` at v1.
- **U12.** No exclamation marks, emojis, `Coming soon`, `Not available`, plural labels, second-person descriptions, future-tense descriptions, or stray straight apostrophes outside the four documented `{firstName}'s` positions appear on the panel.
- **U13.** Mobile rail (<640px) is horizontally scrollable with snap behaviour; tablet/desktop grids do not horizontally scroll.

**Implementation-layer (I14–I24) — exercised for regression but not primary-test target at this plan's audience:**

- **I14.** `SuggestedNextActionsPanel.tsx` has no `"use client"` directive at v1.
- **I15.** `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` has exactly 4 entries, all prefixed `next-action-…`.
- **I16.** `ProfileDetailActionId` union contains `SuggestedNextActionsActionId`.
- **I17.** `buildSuggestedNextActionsHrefs(profile)` returns exactly 4 keys (`upload-immunization`, `add-allergy`, `request-gp`, `link-insurance`).
- **I18.** `.["upload-immunization"].includes("type=immunization") === true` AND `.["add-allergy"].includes("type=allergy") === true` AND `.["request-gp"].includes("template=gp") === true` AND `.["link-insurance"].includes("type=insurance") === true`.
- **I19.** The panel reads only `profile.id` + `profile.firstName`.
- **I20.** `PROFILE_SECTIONS.length === 6`.
- **I21.** The barrel re-exports exactly the 6 expected names.
- **I22.** `TILE_ICONS` is a `satisfies Record<SuggestedNextActionTileId, …>` constant (compile-time exhaustiveness on tile id keys).
- **I23.** `loading.tsx` renders 4 tile skeletons matching the live panel's responsive grid (incl. mobile snap-track wrappers).
- **I24.** `interpolate(template, vars)` is imported from `profile-hero-copy.ts` (DRY parity with all 7 prior surfaces).

### PD-920 parent AC mapping

PD-920's acceptance criterion is "profile detail becomes action-guided, not passive — users see a curated forward-looking next-step prompt". The user-observable invariants above decompose it:

- *"Action-guided"* → U1, U2, U3, U4, U5 (four visible tiles, landmark + heading + personalised intro render) + U8 (tiles clickable with visible affordance) + U10 (tiles route to real workflows, not stubs).
- *"Curated forward-looking"* → U7 (label + description text is forward-temporal: `Upload first…`, `Start the …`, `Capture …`, `Ask …`, `Add carrier …`) + U9 (per-tile `aria-label` carries the same forward-temporal cue).
- *"Not passive"* → U11 (the panel will emit telemetry when it flips client-side; the seam is forward-declared today) + U13 (mobile rail invites swipe interaction, not a static stack).

---

## 2. Device / Browser matrix

Primary test-of-record devices × browsers (the acceptance gate must pass on this matrix; failures here block PD-920 sign-off):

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
| VoiceOver + Safari 17 | iOS 17+ | iOS mobile record. Group rotor option surfaces only when enabled in settings; note as informational. The mobile snap-rail (S12.5) is exercised here — VO swipe gestures must traverse all 4 tiles. |
| TalkBack + Chrome 124 | Android 14 | Android mobile record. Same — TalkBack swipe must traverse all 4 tiles in the rail. |

### Known platform risks worth probing first

- **Next.js App Router dev-mode RSC rendering.** Server components composed alongside client components sometimes emit their content exclusively to the RSC (Flight) payload in dev mode rather than inlining it into the initial HTML body. The panel's content (heading id, group aria-label, four labels, four descriptions, four aria-labels, four hrefs) is always present in the Flight payload; in production build it also appears in the inlined HTML. **For dev-mode SSR probes, key scenarios off the Flight payload (`__next_f.push(...)`) as well as raw HTML.** PD-926 §2.2 documents this dev-mode behaviour.
- **iOS Safari URL query encoding.** Names with ampersands (`A&B`) or `?` characters must be percent-encoded via `URLSearchParams`; the destination page's `useSearchParams()` must decode cleanly. Test fixture `A&B` specifically exercises this. The panel emits **two** `/uploads` hrefs (`type=immunization` and `type=insurance`) and **one** `/timeline` href (`type=allergy`) and **one** `/requests` href (`template=gp`); each must round-trip independently.
- **Mobile snap-rail iOS Safari quirk.** iOS Safari has historically had bugs with `scroll-snap-type: x mandatory` on flex containers when child elements use `flex: 0 0 auto` (the equivalent of Tailwind's `shrink-0`). The panel uses `min-w-[16rem] shrink-0 snap-start` on the wrapper `<div>` (not the `<Link>` itself, see PD-926 §3.2 ADR for why). Verify the snap-on-swipe behaviour at iOS Safari 17 specifically — if snap fails, the rail still scrolls (graceful degradation) but the swipe-to-next-tile UX is reduced.
- **Screen-reader landmark label source.** Chromium-based screen readers sometimes prefer `aria-labelledby` over `aria-label` on a `<section>`; others flatten. The panel uses `aria-labelledby` on the `<section>` and `aria-label` on the inner `role="group"` cluster — both layers must announce correctly.
- **Touch-target at iPhone SE.** 375px viewport; each rail tile is 256px wide (`min-w-[16rem] = 16 × 16px = 256px`); the tile's tappable area is the full Link's bounding box (≥ 44px tall via `min-h-[44px]`). Probe with the Chrome mobile-emulation grid overlay; verify the Link's outer `<a>` element receives the tap and not the inner `<span>` icon-chip.
- **`/uploads` route shared by two panel tiles.** Both `upload-immunization` and `link-insurance` route to `/uploads` with disjoint `?type=` queries. The destination page uses `useSearchParams()` to read `type`; an `undefined` value (no query) opens the unfiltered upload picker (back-compat). S15 verifies the panel's two `/uploads` hrefs carry their distinct `type=` values and the destination page can distinguish them.

---

## 3. Pre-test setup

### Environment

- Branch with PD-924 (build), PD-923 (a11y spec), PD-925 (microcopy spec), and PD-926 (architecture doc) merged.
- `npm run dev` server on `localhost:3000`.
- Open in Chrome 124+ for the primary device sweep; Safari 17 / Firefox 126 for the browser-diff sweep.
- DevTools open on the Console panel and the Elements panel throughout; Sources panel for hydration probes (S15).

### Tester kit

- Chrome DevTools device emulation (Ctrl+Shift+M) with the six device classes from §2.
- The PowerShell / Bash SSR-probe snippets from PD-926 §6, pre-copied to a scratch buffer.
- NVDA installed (Windows) or VoiceOver enabled (macOS / iOS) for S10.
- Axe DevTools (or equivalent) for automated a11y spot-check on S1 / S3.
- A short checklist sheet per scenario with pass / fail + severity + notes.

### The id-shape matrix (profile-input variations) — tuned for PD-921

The 9 fixtures from PD-923 Appendix E (mirrors PD-917 Appendix E):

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

- **Chrome DevTools → Elements → Accessibility tab.** Inspect the `<section>`, `<h2>`, the inner `<div role="group">`, and each of the 4 `<a>` tiles. Confirm role, name, description, keyboard-interactable, focus-visible.
- **axe DevTools pane.** Run "Scan all of my page"; ignore issues in unrelated sections (hero, strip, recent-activity, section stack); panel-specific issues (colour contrast, missing labels, focus order) are findings.
- **NVDA Speech Viewer** (Windows) or **VoiceOver Caption Panel** (macOS). Capture announcement transcripts for S10.

### Console JS probes (copy-paste into DevTools Console)

**P1 — Structural probe (expected on any fixture, post-Flight):**

```js
// P1 — presence
document.querySelector('section[aria-labelledby="suggested-next-actions-heading"]') // must be non-null
document.querySelector('#suggested-next-actions-heading')?.textContent // must === "Suggested next steps"
document.querySelectorAll('[role="group"][aria-label^="Suggested next steps for "]').length // must === 1
document.querySelectorAll('section[aria-labelledby="suggested-next-actions-heading"] a[href*="profileId="]').length // must === 4
```

**P2 — ARIA attribute probe:**

```js
// P2 — labels + descriptions per tile
const tiles = [...document.querySelectorAll('section[aria-labelledby="suggested-next-actions-heading"] a[href*="profileId="]')];
tiles.map(a => ({
  href: a.getAttribute('href'),
  ariaLabel: a.getAttribute('aria-label'),
  prefetch: a.getAttribute('prefetch'),          // expected null/"false"; next/link with prefetch={false} may not emit the attribute
  hasArrowRight: !!a.querySelector('svg[data-lucide="arrow-right"]'),
  iconName: a.querySelector('span[aria-hidden="true"] svg')?.getAttribute('data-lucide'),
  minH: getComputedStyle(a).minHeight,           // expected "44px"
}));
```

**P3 — Visible label + description text (expected exactly 1 match per string in the live DOM):**

```js
// P3 — visible copy verbatim from suggested-next-actions-copy.ts
const panel = document.querySelector('section[aria-labelledby="suggested-next-actions-heading"]');
[
  // labels (American spelling for tile #1's label per PD-925 §5.2)
  'Upload first immunization record',
  'Add allergy information',
  'Request records from GP',
  'Link insurance information',
  // descriptions (British spelling for tile #1's description — deliberate fork)
  'Start the immunisation history',
  'Capture known allergies',
  'Ask the registered GP for records',
  'Add carrier and policy details',
].map(s => ({ s, count: (panel.innerText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// every count MUST === 1
```

**P4 — Banned-strings sweep:**

```js
// P4 — must all be 0 (with footnote on straight apostrophe — see S14)
const panelText = document.querySelector('section[aria-labelledby="suggested-next-actions-heading"]').innerText;
['!', '🎉',
 'Coming soon', 'coming soon', 'Not yet available', 'Not available', 'TBD', 'N/A',
 'Click to', 'Tap to',
 'your profile', 'Your profile', 'your timeline', 'your records', // second-person leaks
 'Will start', 'Will request', 'Will capture', 'Will add',          // future-tense leaks
 'records.',  // plural-trailing-period leak in label position
 'allergies.', 'GPs.',  // plural-form leaks in label position
].map(s => ({ s, count: (panelText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
```

> **S14 footnote.** Straight-apostrophe count in `panelText` should equal exactly 5: 1 in the intro (`{firstName}'s vault`), 1 in the group-aria-label (not part of `panelText`; it's the `aria-label` attribute, not visible text), and 4 in the per-tile `aria-label` attributes (also not visible text). The straight-apostrophe count over the **visible-text-only** layer is exactly 1 (the intro paragraph). Check `panelText.match(/'/g).length` — expected `1`. The `aria-label` straight-apostrophes are documented in PD-925 §5 — they are not curl'd in the source; the deliberate decision is to keep `.ts` files ASCII-clean. **A straight-apostrophe count > 1 in `panelText` is the regression trigger.**

**P5 — Telemetry non-fire probe:**

```js
// P5 — spy on console.info to capture [hero-action] emissions
const events = [];
const originalInfo = console.info;
console.info = (...args) => { if (args[0] === '[hero-action]') events.push(args[1]); originalInfo(...args); };
// …then tap each of the 4 tiles (test navigation back via history.back() between taps).
// After all four taps: events.filter(e => e.action?.startsWith('next-action-')).length MUST equal 0.
// If any are captured, the server-component posture has regressed.
```

**P6 — Destination-href invariant probe:**

```js
// P6 — query shapes
const anchors = [...document.querySelectorAll('section[aria-labelledby="suggested-next-actions-heading"] a[href*="profileId="]')];
anchors.map(a => {
  const u = new URL(a.href, location.origin);
  return {
    pathname: u.pathname,
    type: u.searchParams.get('type'),          // expected "immunization" / "allergy" / null / "insurance" (in tile order)
    template: u.searchParams.get('template'),  // expected null / null / "gp" / null
    filter: u.searchParams.get('filter'),      // MUST be null (recent-activity-only query)
    mode: u.searchParams.get('mode'),          // MUST be null (strip-only query)
    profileName: u.searchParams.get('profileName'),
  };
});
// Expected rows (in order):
// [{pathname:"/uploads",  type:"immunization", template:null, filter:null, mode:null, profileName:"<firstName>"},
//  {pathname:"/timeline", type:"allergy",      template:null, filter:null, mode:null, profileName:"<firstName>"},
//  {pathname:"/requests", type:null,           template:"gp", filter:null, mode:null, profileName:"<firstName>"},
//  {pathname:"/uploads",  type:"insurance",    template:null, filter:null, mode:null, profileName:"<firstName>"}]
```

**P7 — Three-way disjointness probe (cross-surface):**

```js
// P7 — verify panel and strip and recent-activity don't share query shapes on the shared routes
const stripAnchors = [...document.querySelectorAll('[role="group"][aria-label^="Quick actions for "] a[href*="profileId="]')];
const recentAnchors = [...document.querySelectorAll('section[aria-labelledby="recent-activity-heading"] a[href*="profileId="]')];
const panelAnchors = [...document.querySelectorAll('section[aria-labelledby="suggested-next-actions-heading"] a[href*="profileId="]')];

const stripQs = stripAnchors.map(a => new URL(a.href, location.origin).search);
const recentQs = recentAnchors.map(a => new URL(a.href, location.origin).search);
const panelQs = panelAnchors.map(a => new URL(a.href, location.origin).search);

// Strip:  carries mode=, never type= or filter= or template=
stripQs.filter(q => q.includes('type=') || q.includes('filter=') || q.includes('template=')).length // MUST === 0

// Recent: carries filter=, never type= or mode= or template=
recentQs.filter(q => q.includes('type=') || q.includes('mode=') || q.includes('template=')).length // MUST === 0

// Panel:  carries type= or template=, never filter= or mode=
panelQs.filter(q => q.includes('filter=') || q.includes('mode=')).length // MUST === 0
```

**P8 — Mobile snap-rail probe (only meaningful at <640px):**

```js
// P8 — verify the rail is horizontally scrollable on mobile
// Run inside Chrome DevTools with device emulation set to iPhone SE (375x667)
const rail = document.querySelector('section[aria-labelledby="suggested-next-actions-heading"] [role="group"]');
const railStyle = getComputedStyle(rail);

({
  display: railStyle.display,                       // expected "flex" at <640px
  overflowX: railStyle.overflowX,                   // expected "auto"
  scrollSnapType: railStyle.scrollSnapType,         // expected "x mandatory"
  scrollWidth: rail.scrollWidth,                    // total scrollable width — expected > clientWidth on <640px
  clientWidth: rail.clientWidth,                    // visible width — expected ≈ 375px - card padding
  isHorizontallyScrollable: rail.scrollWidth > rail.clientWidth,  // expected true at <640px, false at ≥640px
  firstTileMinW: getComputedStyle(rail.firstElementChild).minWidth, // expected "256px" (Tailwind `min-w-[16rem]`)
  firstTileSnapAlign: getComputedStyle(rail.firstElementChild).scrollSnapAlign, // expected "start"
})
```

> Resize to 768px (tablet) and re-run: `display` should flip to `grid`, `overflowX` to `visible`, `scrollSnapType` to `none`, and `isHorizontallyScrollable` to `false`. At 1440px (desktop), same as tablet but `gridTemplateColumns` should expose 4 columns (`repeat(4, ...)` or equivalent).

---

## 4. Scenarios

Every scenario below names its PD-926 §8 invariant dependency (Un / In). Severity bands: **High** = blocks PD-920 sign-off. **Medium** = ship with known-issue note + follow-up ticket. **Low** = cosmetic / nits.

### S1 — Structural correctness (P0, covers U1 / U2 / U3 / U4 / U5)

**Operation.** Navigate to `/family-vault/margaret`. Run Console probe P1.

**Expected.** Non-null section; heading text `"Suggested next steps"`; exactly 1 group with `aria-label` starting `"Suggested next steps for "`; exactly 4 anchor tiles.

**Also verify.** The visible intro paragraph reads `A short list of next moves to keep Margaret's vault current.` (PD-925 Appendix A). The intro is the **only** body text outside the tiles' label / description content; no extra prose paragraphs render.

**Severity.** High on any miss.

### S2 — Fixture neutrality (P0, covers U3 / U4 / U9 / U10)

**Operation.** For each of the 9 fixtures (7 seeded + 2 edge), navigate to `/family-vault/:id`; run probes P1 + P2 + P6.

**Expected.** 4 tiles present per fixture; heading text constant; intro paragraph and group-`aria-label` `firstName`-interpolated; tile `aria-label`s `firstName`-interpolated. `Zoé` must render as `Zoé` (U+00E9) in the intro and `aria-label`s; the URL query `profileName=Zo%C3%A9` must decode cleanly. `A&B` must render as `A&B` in visible copy (React escapes into `&amp;` in DOM but `innerText` normalises back); query `profileName=A%26B` must round-trip to `A&B` via `useSearchParams()` on the destination page.

**Severity.** High on missing interpolation; Medium on encoding leak (e.g. `A&amp;B` in `innerText` would indicate a React-escape surfacing to user copy).

### S3 — Group landmark correctness (P0, covers U1 / U4)

**Operation.** Open Chrome DevTools → Elements → Accessibility tab. Focus the `<section aria-labelledby="suggested-next-actions-heading">` element; record role + name. Focus the inner `<div role="group">` element; record role + name.

**Expected.** `<section>` exposes as `role: region`, `name: "Suggested next steps"` (resolved via `aria-labelledby`). `<div role="group">` exposes as `role: group`, `name: "Suggested next steps for {firstName}"`.

**Severity.** High on landmark mismatch (breaks SR region-jump).

### S4 — Microcopy parity (P0, covers U7 / U12)

**Operation.** Run probes P3 + P4.

**Expected.** P3 returns exactly 1 match per label-and-description string for each of the 4 tiles (8 strings total). P4 returns all zeros except the documented straight-apostrophe count (exactly 1 in visible text — the intro's `{firstName}'s`).

**Also verify manually.** The label `Upload first immunization record` uses American spelling (`immunization` → `z`); the description `Start the immunisation history` and the aria-label template `Upload {firstName}'s first immunisation record` use British spelling (`immunisation` → `s`). The fork is editorial intent (PD-925 §5.2), not a bug. S18 ratifies this in detail.

Every description ends without a trailing period (`Capture known allergies` not `Capture known allergies.`). Every label ends without a trailing period. The `Request records from GP` label does **not** say `Request records from your GP` (no `your` — would be a second-person leak per PD-925 §5.1).

**Severity.** High on any non-zero P4 finding (after the documented straight-apostrophe allowance); High on a byte-level drift from PD-925 Appendix A.

### S5 — Tile navigation — clean server-side (P0, covers U8 / U10 / U11)

**Operation.** Hover each tile; read `href` in the status bar. Tap each tile with the Network panel open. Observe:

1. Browser navigates to the destination.
2. The request to the destination carries the full query string exactly as built by `buildSuggestedNextActionsHrefs`.
3. **No `[hero-action]` log entry appears in the Console before, during, or after the navigation.** (Run probe P5 first to install the spy; run the taps; collect the captured events.)

**Expected.** All 4 tiles navigate correctly; P5's `events` array is empty. Severity: High on any spurious emission (the server-component posture has regressed).

### S6 — Telemetry non-emission contract (P0, covers U11 / I14 / I15)

**Operation.** In DevTools → Sources, open `_next/static/chunks/...` and grep for `"next-action-"` — expected to appear only in the `hero-telemetry.js` bundle (as the enum definition), **not** in any client-side chunk that references the panel. Alternative: open the page source (`view-source:` prefix) and grep for `next-action-` — it should appear exclusively in the RSC (Flight) payload lines as part of the enum re-export; no handler code should reference it.

**Expected.** Zero calls to `trackHeroAction("next-action-…")` in shipped client code. The enum exists (importable) but is forward-declared with no runtime call sites — PD-926 §5 ADR-4.

**Severity.** High on any shipped client call site.

### S7 — Three-way query-shape disjointness (P0, covers I18, ratifies PD-926 §5 ADR-7)

**Operation.** Run probe P6, then probe P7. Compare.

**Expected.** P6 returns the 4 expected rows (`type:immunization`, `type:allergy`, `template:gp`, `type:insurance`; `filter` and `mode` always null). P7 returns `0` on all three lines:

- Strip queries with `type=` / `filter=` / `template=`: **0**.
- Recent-activity queries with `type=` / `mode=` / `template=`: **0**.
- Panel queries with `filter=` / `mode=`: **0**.

The intersection of strip-hrefs, recent-activity-hrefs, and panel-hrefs by query-string is the empty set for every shared route family.

**Severity.** High on any crossover (e.g. strip emitting `type=immunization`, recent-activity emitting `mode=records`, panel emitting `filter=recent`).

### S8 — Keyboard navigation (P0, covers U8 / U9)

**Operation.** Load the page. Press Tab repeatedly from the top. Record: number of Tab presses required to reach the first panel tile from document start; DOM order of focus across the 4 tiles; `Shift+Tab` reverses cleanly; `Enter` on each activates navigation; `Space` on each is a no-op.

**Expected.** 4 sequential Tab stops in the order Upload first immunization record → Add allergy information → Request records from GP → Link insurance information. Focus ring visible on each (see S9). `Enter` navigates; `Space` does not.

**On the mobile snap-rail (375px viewport — emulated):** Tabbing into the rail should auto-scroll the rail to keep the focused tile in view (browser default behaviour). Verify the rail scrolls correctly when Tab focus advances past the visible viewport — in Chrome's mobile emulation, the third and fourth tiles will be off-screen at first and the rail must scroll to bring them into view as the user Tabs.

**Severity.** High on any skipped / re-ordered stop; High on rail-not-scrolling-on-Tab; Medium on unfocusable elements.

### S9 — Focus-visible ring (P0, covers U8)

**Operation.** Tab to each tile; visually confirm the 2px `--ring` (secondary-teal) focus ring renders with 2px offset against the background. Repeat at 375px, 768px, 1440px. Re-verify in high-contrast mode (Windows Settings → Accessibility → Contrast themes → Night sky) on Edge.

**Expected.** Visible ring on all 4 tiles in every viewport; ring remains visible under high-contrast mode (system colour mapping preserves focus indicator).

**Severity.** High on any invisible or < 2px ring.

### S10 — Screen-reader AT sweep (P0, covers U1 / U2 / U3 / U4 / U6 / U9)

**Operation.** For each of the 6 AT combinations in §2 AT matrix, navigate the page and record announcements. Use PD-923 Appendix F as the truth table:

| Step | Expected announcement (NVDA + Chromium as template) |
|---|---|
| Jump to region (`R`) | `region: Suggested next steps` |
| Jump to heading `H` | `heading level 2: Suggested next steps` |
| Arrow down / read intro | `A short list of next moves to keep Margaret's vault current.` |
| Tab into the cluster | `group: Suggested next steps for Margaret` |
| Tab to first tile | `link: Upload Margaret's first immunisation record` |
| Tab through tiles | `link: Add allergy information to Margaret's timeline` → `link: Request records from Margaret's GP` → `link: Link insurance information for Margaret` |

**Variations.** JAWS announces `grouping` instead of `group` — accept. VoiceOver appends `region` / `link` suffixes — accept. Chromium and Gecko may differ on how they resolve the region name — both `aria-labelledby` target's text and `aria-label` are valid sources.

**Note on the spelling fork.** The visible label `Upload first immunization record` uses American spelling; the screen-reader announcement (which reads the `aria-label` not the visible text) is `Upload Margaret's first immunisation record` (British). This is editorial intent — the SR-listener gets the British register matching the codebase tone; the sighted viewer gets the American label that matches the Jira ticket source-of-truth wording. Capture both transcripts and verify the divergence is exactly as specified.

**Severity.** High on any missing role or label; Medium on AT-idiomatic wording variance that doesn't change the semantic.

### S11 — Contrast + colour-token sweep (P0, covers U8)

**Operation.** Use the Chrome DevTools Rendering pane's "Emulate CSS color-gamut" off and Chrome's colour-picker on each rendered text token against the card background. Verify:

| Token | Foreground | Background | Min ratio |
|---|---|---|---|
| Heading | `text-foreground` | `bg-card/60` over parent | ≥ 4.5:1 |
| Intro paragraph | `text-foreground-secondary` | `bg-card/60` | ≥ 4.5:1 |
| Tile label | `text-foreground` | `bg-card/60` over the 60%-alpha tile background | ≥ 4.5:1 |
| Tile description | `text-foreground-secondary` | same | ≥ 4.5:1 |
| Tile chevron (`text-secondary`) | `text-secondary` (teal) | `bg-card/60` | ≥ 3:1 (non-text icon) |
| Tile icon-chip background | `bg-teal-pale/40` | `bg-card/60` | n/a — decorative |
| Focus ring | `ring-ring` (secondary-teal) | card | ≥ 3:1 |

**Expected.** Every ratio meets or exceeds the WCAG 2.1 AA minimum for body text (4.5:1) or non-text focus indicator (3:1).

**Severity.** High on any failing ratio.

### S12 — Responsive layout — desktop / tablet (P0, covers U5 / U8 / U13)

**Operation.** At 768px, 1024px, 1440px, 1920px: confirm the cluster is `sm:grid sm:grid-cols-2` (768–1023px), `lg:grid-cols-4` (≥1024px); confirm `overflow-x: visible` (no horizontal scroll); confirm tile `min-h ≥ 44px`; confirm `gap-sm` between tiles; confirm tile aspect-ratio is consistent across the row.

**Expected.** Grid layout at every viewport ≥ 640px; no horizontal scroll; ≥44px tap targets.

**Severity.** High on layout shift; Medium on minor misalignment at a single breakpoint.

### S12.5 — Mobile snap-rail invariants (P0, covers U13, ratifies PD-923 §4.1)

**Operation.** Set Chrome DevTools to iPhone SE emulation (375 × 667). Navigate to `/family-vault/margaret`. Run probe P8.

**Expected.** P8 returns:

- `display: "flex"`
- `overflowX: "auto"`
- `scrollSnapType: "x mandatory"`
- `scrollWidth > clientWidth` (rail content is wider than the visible viewport — i.e. the user can scroll horizontally to reveal the rest of the tiles)
- `clientWidth` is approximately `375 - <card padding>` (typically 343–351 px depending on card padding tokens)
- `firstTileMinW: "256px"` (Tailwind `min-w-[16rem]`)
- `firstTileSnapAlign: "start"`

**Then perform the swipe gesture sweep manually:**

1. Swipe left from the right edge of the rail (or scroll right with the trackpad). Verify the rail scrolls horizontally.
2. Mid-swipe, release. Verify the rail snaps to the nearest tile boundary (the leftmost edge of the next tile aligns with the rail's left edge — `scroll-snap-align: start` behaviour).
3. Swipe back. Verify the rail snaps back to tile boundaries on the way back.
4. Swipe past the last tile. Verify the rail does not scroll past the last tile (no "rubber-band" past content end on Android; iOS allows a brief overscroll, which is acceptable).
5. Use Tab focus into the first tile, then Tab again to advance to the second tile. Verify the rail scrolls automatically to keep the focused tile in view (this is browser-default behaviour for `scroll-margin: auto`-equivalent overflow containers; we don't add custom logic).

**iOS Safari 17 + iPhone 15 Pro physical-device verification.** This is the canonical test-of-record device for snap behaviour. iOS's CSS Scroll Snap implementation has had quirks historically; PD-923 §4.3 explicitly calls iOS out as the strict-conformance target. Capture a screen recording of the swipe-and-snap behaviour and attach to the PD-921 finding ticket if any deviation appears.

**Expected behavior at iOS Safari 17.** Horizontal scrolling works; snap behaviour engages on touch-release; the rail does not scroll vertically; the page does not scroll vertically while the user is swiping the rail (i.e. the touch gesture is captured by the rail, not by the body).

**Severity.** High on any snap-failure on the primary iOS Safari record; High on the rail blocking page-vertical-scroll; Medium on missing snap on a secondary device combo (e.g. Android Chrome where snap is best-effort).

### S13 — Responsive layout + loading skeleton (P0, covers U5 / U8 / I23)

**Operation.** Simulate a slow backend (PD-926 §6.5 snippet — add `await new Promise(r => setTimeout(r, 2000))` to `getProfileById`) and navigate to the profile; record the skeleton shape; verify it renders a heading skeleton + intro skeleton + 4-tile skeleton grid in the correct breakpoint layout (mobile snap-rail with 4 tile-shaped skeletons; tablet 2×2 grid; desktop 4-col grid); verify that when suspense resolves the layout does not shift.

**Expected.** Grid and skeleton parity across viewports (incl. mobile snap-rail wrapper structure on the skeleton side); no horizontal scroll on tablet/desktop; no layout shift on suspense resolve.

**Specifically check:** the skeleton `loading.tsx` block uses the same responsive class string as the live panel (`flex gap-sm overflow-hidden pb-xs sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4`) — drift between skeleton and live grids is the canary for layout shift.

**Severity.** High on layout shift; Medium on minor misalignment at a single breakpoint.

### S14 — Banned-string sweep (P0, covers U12)

**Operation.** Run P4 on each of the 9 fixtures. Visually scan the panel at each for unintended copy drift.

**Expected.** All zeros on P4 except the documented straight-apostrophe count (exactly 1 in `panelText` — the intro's `{firstName}'s vault`). Every other banned-string check returns 0.

**Verify the documented allowances:**

- `immunization` (American, in tile #1's label): allowed exactly once.
- `immunisation` (British, in tile #1's description and `aria-label`): allowed once in visible text + once in `aria-label` attribute.
- `GP` (capital, in tile #3's label `Request records from GP` and description `Ask the registered GP for records` and `aria-label` `Request records from {firstName}'s GP`): allowed three times.
- `'` straight apostrophe in `panelText`: allowed exactly once (intro's `{firstName}'s`).
- `'` in `aria-label` attributes (not surfaced in `panelText` but on the SR layer): allowed in 4 places.

**Severity.** High on any banned-string hit beyond the documented allowances.

### S15 — Server-component hydration absence (P0, covers I14)

**Operation.** Open DevTools → Sources. Look in `_next/static/chunks/app/...` for any chunk whose file header references `SuggestedNextActionsPanel`. Expected: none — the panel ships no client JavaScript at v1.

**Also verify.** View-source the `/family-vault/margaret` response; grep for `SuggestedNextActionsPanel`. It should appear only inside the Flight-payload `__next_f.push([1, "..."])` lines, and specifically **not** inside a `self.__next_f.push([1, "... ModuleId ..."])` module-reference entry shaped like `"$L<id>:webpack-internal://...SuggestedNextActionsPanel"` (those are client-component references — the strip and summary cards have them; the panel must not, like Recent Activity).

**Expected.** Panel content appears inline in RSC output but **not** as a client-module reference.

**Severity.** High if the panel produces a client-module reference (means a rogue `"use client"` crept in).

### S16 — Tile icon-mapping integrity (P0, covers U6, ratifies PD-926 §5 ADR-2)

**Operation.** With the panel rendered, run the following Console probe to verify each tile's lucide icon matches `TILE_ICONS`:

```js
// S16 — icon mapping
const tiles = [...document.querySelectorAll('section[aria-labelledby="suggested-next-actions-heading"] a[href*="profileId="]')];
tiles.map(a => ({
  href: a.getAttribute('href'),
  // The lucide icon is rendered as an svg inside the first aria-hidden span (the icon-chip).
  // The chevron is the second aria-hidden span (always ArrowRight).
  iconLucide: a.querySelectorAll('span[aria-hidden="true"]')[0]?.querySelector('svg')?.getAttribute('data-lucide'),
  chevronLucide: a.querySelectorAll('span[aria-hidden="true"]')[1]?.querySelector('svg')?.getAttribute('data-lucide'),
}));
```

**Expected.**

| Tile order | Expected `iconLucide` | Expected `chevronLucide` |
|---|---|---|
| 1 | `syringe` | `arrow-right` |
| 2 | `heart-pulse` | `arrow-right` |
| 3 | `file-text` | `arrow-right` |
| 4 | `shield-check` | `arrow-right` |

**Severity.** High on any wrong icon (the type system normally catches this via `TILE_ICONS satisfies Record<…>` but a rogue copy-module edit could mismatch tile id and icon). Medium on a missing `data-lucide` attribute (lucide-react sometimes omits this on minor versions; in that case fall back to inspecting the SVG path / viewBox).

### S17 — Fixture edge-case: unicode + ampersand (P0, covers U10)

**Operation.** Synthesize profiles with `firstName = "Zoé"` and `firstName = "A&B"` (temporary edits to `_mocks/profile-fixtures.ts` or directly via URL params if the mock layer supports it). Verify the 4 tile `href` values and 4 tile `aria-label` values:

- For `Zoé`: href query `profileName=Zo%C3%A9`; aria-label contains literal `Zoé` (U+00E9).
- For `A&B`: href query `profileName=A%26B`; aria-label contains literal `A&B`; visible copy reads `A&B` (no HTML-entity leak).

Navigate the destination page (one of `/uploads`, `/timeline`, `/requests`); confirm `useSearchParams().get('profileName')` returns `"Zoé"` / `"A&B"` (decoded) and `useSearchParams().get('type')` (or `template` for the `request-gp` tile) returns the expected query value.

**Expected.** Clean round-trip via `URLSearchParams` encode + `useSearchParams` decode for all 4 hrefs.

**Severity.** High on encoding regression; Medium on cosmetic display variance (e.g. font fallback for `é`).

### S18 — Spelling-fork integrity sweep (P0, covers U7 / U12, ratifies PD-925 §5.2)

**Operation.** Open the panel on `/family-vault/margaret`. With the rendered DOM, run:

```js
// S18 — spelling fork
const panel = document.querySelector('section[aria-labelledby="suggested-next-actions-heading"]');
const tiles = [...panel.querySelectorAll('a[href*="profileId="]')];
const labelTexts = tiles.map(a => a.querySelectorAll('div')[1]?.textContent);   // tile label is the first <div> below the icon row
const descTexts = tiles.map(a => a.querySelectorAll('div')[2]?.textContent);    // tile description is the second
const ariaLabels = tiles.map(a => a.getAttribute('aria-label'));

({
  // Tile #1 spelling fork:
  tile1Label: labelTexts[0],                         // expected "Upload first immunization record" (American)
  tile1LabelHasZ: labelTexts[0]?.includes('immunization'),     // expected true
  tile1LabelHasS: labelTexts[0]?.includes('immunisation'),     // expected false
  tile1Desc: descTexts[0],                           // expected "Start the immunisation history" (British)
  tile1DescHasZ: descTexts[0]?.includes('immunization'),       // expected false
  tile1DescHasS: descTexts[0]?.includes('immunisation'),       // expected true
  tile1Aria: ariaLabels[0],                          // expected "Upload Margaret's first immunisation record" (British)
  tile1AriaHasS: ariaLabels[0]?.includes('immunisation'),      // expected true
  tile1AriaHasZ: ariaLabels[0]?.includes('immunization'),      // expected false
})
```

**Expected.**

- Tile #1 visible label: contains `immunization` (American), does NOT contain `immunisation`.
- Tile #1 visible description: contains `immunisation` (British), does NOT contain `immunization`.
- Tile #1 `aria-label`: contains `immunisation` (British), does NOT contain `immunization`.

**Verify the editorial intent.** PD-925 §5.2 documents the fork: the label matches the parent ticket's source-of-truth wording (which used American spelling); the description and aria-label match the codebase's existing British register (PD-870 hero, PD-887 health basics, PD-833 release-key intro). Both spellings are correct — neither is a typo. A finding that auto-flags one as banned ("the codebase uses British, this is wrong") is a **false positive**; close the ticket as "working as designed" and cite this section.

**Severity.** High on a fork failure (e.g. label drifts to `immunisation` or description drifts to `immunization`) — that would erase the editorial intent. Medium on a third spelling appearing elsewhere on the panel (e.g. someone adds `Vaccination` to a description — that would be a banned-string regression, route to S14).

---

## 5. Findings template

Log each finding in the PD-921 Jira issue (or a linked doc) with:

```
Scenario: S<N> — <scenario title>
Fixture / device / browser: <e.g. Margaret / iPhone SE / Safari 17>
Severity: High | Medium | Low
Observed: <what happened>
Expected: <what PD-926 §8 invariant / PD-923 §7 AC requires>
Repro steps: <numbered>
Screen / SR capture: <link to asset>
Suspected cause: <if known>
Suggested owner: PD-924 (code) / PD-925 (microcopy spec) / PD-923 (a11y spec) / PD-926 (architecture doc) / destination page (out of scope)
```

Severity banding is authoritative: **High** blocks PD-920 sign-off; **Medium** ships with known-issue note; **Low** is a polish backlog entry.

---

## 6. Known limitations and moderator notes

1. **Destination pages don't yet honour `?type=…` / `?template=gp`** (PD-926 §9 limitation #2). S15 verifies the panel *emits* the query keys correctly; the destination pages currently ignore them. A finding on the destination page's behaviour is out of scope for this plan; file on the destination page's owning ticket.

2. **v1 non-emission is the contract, not a bug.** S5 and S6 verify **zero** `[hero-action]` emissions on tile taps. Testers who have previously run PD-913 / PD-873 should note the inverted expectation — for this panel, an emission *is* the regression. PD-926 §5 ADR-4 explains; PD-926 §7 Recipe A describes the future client upgrade that will restore emission.

3. **The panel has no motion (apart from the tile-chevron 2px translate on hover).** No mount transition, no animations, no pulse, no skeleton-shimmer effect (the loading skeleton uses static `Skeleton` placeholders). Testers do not need to exercise `prefers-reduced-motion` against this surface beyond verifying that the chevron's hover translate respects the user's reduced-motion preference (the `transition-transform` token is overridden globally in the codebase's `prefers-reduced-motion: reduce` CSS); a reduced-motion finding *here* indicates a global CSS regression, not a panel regression.

4. **Dev-mode SSR content location varies.** In `npm run dev` the panel's content may appear only in the Flight payload (not the inlined HTML). In `npm run build && npm run start` production mode it appears in both. Structural probes that key off `document.querySelector` run at runtime (post-hydration) and work in both modes; probes that key off raw HTML must be flexible about the content location in dev.

5. **The straight-apostrophe situation.** The source `.ts` file (`suggested-next-actions-copy.ts`) uses straight ASCII apostrophes (U+0027) inside its template literals (`{firstName}'s vault`, `{firstName}'s timeline`, etc.) — there is no build-time auto-curl. This is a deliberate decision (PD-925 §5.4) — `.ts` files stay ASCII-clean for diff-friendliness and grep-tooling. The straight apostrophes appear in: (a) the intro paragraph (visible in `panelText` — exactly 1 occurrence), and (b) four `aria-label` attributes (NOT visible in `panelText` — they're on the SR layer). The S14 banned-string sweep allows exactly 1 straight apostrophe in `panelText`. A future doc may revisit this and curl the apostrophes (e.g. with a build-time codemod) — when that happens, S14's allowance shifts to 0. Until then, **the moderator should NOT flag the intro's `Margaret's` as a banned-string finding.**

6. **The panel coexists with the strip, the summary cards, and recent-activity.** Findings that affect all four surfaces (e.g. global layout shift, colour-token regression, shell chrome break) are not panel-specific — escalate to PD-868 (page-level QA) or PD-877 (summary cards) / PD-913 (strip) / PD-919 (recent-activity) as appropriate.

7. **Screen-reader announcements may vary by AT idiom.** JAWS says `grouping`, NVDA says `group`; VoiceOver may prepend `region` or append `, link` to tiles. Variance is acceptable; the **semantic contract** (role + name + level) must hold. S10 calls out acceptable variations inline.

8. **Registry parity re-ratified.** Testers should **not** find the panel in `PROFILE_SECTIONS`, `ProfileSectionNav`, or the tab rail. If they do, the panel has been accidentally promoted to a registry entry — Severity High; file a rollback on PD-924.

9. **Recent Activity is the look-back digest, the Suggested Next Actions panel is the look-forward prompt.** The two panels work as bookends around the section stack's entry point. Any expectation of merging them (or hoisting next-actions into the strip, or demoting recent-activity to a section-stack entry) is out of scope; PD-925 §1.3 documents the rejected alternatives.

10. **The mobile snap-rail is best-effort on Android.** iOS Safari 17 is the strict-conformance target (PD-923 §4.3). Android Chrome supports CSS Scroll Snap on flex containers but can vary by Android version and OEM browser fork; minor snap-jitter on Android is Medium severity, not High.

11. **Two of four tiles share the `/uploads` route.** `upload-immunization` and `link-insurance` both route to `/uploads`; the destination page must distinguish them via `?type=`. S7 ratifies the disjointness; a destination-page bug that ignores `?type=` and renders the same UI for both tiles is out of scope for this plan (PD-926 §9 limitation #2).

12. **The deliberate American/British spelling fork on tile #1 is not a typo.** Reviewers / QA often surface it as a finding — cite PD-925 §5.2 and S18 to close as "working as designed". The visible label uses American spelling because the parent ticket's description used American spelling; the description and aria-label use British spelling because the codebase's existing register is British. Both spellings are correct; neither is a typo.

---

## Appendices

### Appendix A — Environment matrix (quick reference)

| Axis | Primary | Secondary | Notes |
|---|---|---|---|
| Branch | `main` post-PD-924 merge | — | Must contain PD-923 + PD-925 + PD-926 docs. |
| Server | `npm run dev` | `npm run build && npm run start` | Prod mode inlines RSC content into HTML; dev mode may Flight-only. |
| Chrome | 124+ | Latest stable | Primary device emulation. |
| Safari | 17+ (macOS), 17+ (iOS) | — | Primary iOS record. iOS Safari 17 is the strict-conformance target for the snap-rail (S12.5). |
| Firefox | 126+ | — | Gecko RSC-hydration cross-check. |
| Edge | 124+ | — | High-contrast-mode record. |
| NVDA | 2024.1 | — | Primary SR. |
| VoiceOver | macOS Sonoma / iOS 17 | — | Primary macOS + iOS SR. |
| JAWS | 2024 | — | Tertiary SR (informational). |
| TalkBack | Android 14 | — | Android mobile SR. Snap behaviour is best-effort here. |

### Appendix B — Telemetry non-emission quick-reference

```
EVENT SHAPE (what would be emitted if we upgraded to client):
  [hero-action] { action: "next-action-<tile-id>",
                  profileId, profileType, at }

AT V1: NONE. Every tap of a panel tile is a pure server-side navigation
with no client handler attached. The enum exists for forward-compat:

  SUGGESTED_NEXT_ACTIONS_ACTION_IDS = [
    "next-action-upload-immunization",
    "next-action-add-allergy",
    "next-action-request-gp",
    "next-action-link-insurance",
  ]

Verifier: Console probe P5 after 4 taps → events.length === 0.
Failure mode: any non-zero count indicates the panel is now a client
component; check SuggestedNextActionsPanel.tsx for a stray "use client"
directive or an onClick prop.
```

### Appendix C — Regression-guard mapping to PD-926 §8 invariants

| Invariant | Scenarios that exercise it |
|---|---|
| U1 — section landmark | S1, S3, S10 |
| U2 — h2 text | S1, S10 |
| U3 — intro interpolated | S1, S2, S10 |
| U4 — group role + aria-label | S1, S3, S10 |
| U5 — 4 tiles in order | S1, S8, S12, S12.5 |
| U6 — icons + chevrons aria-hidden | S3, S10, S16 |
| U7 — labels + descriptions verbatim | S4, S14, S18 |
| U8 — tiles are `<Link prefetch={false}>` with min-h 44px + focus ring | S5, S9, S12, S12.5 |
| U9 — tile aria-label interpolated | S2, S10, S18 |
| U10 — href matches URL builder | S2, S5, S7, S15, S17 |
| U11 — no tap telemetry | S5, S6 |
| U12 — no banned strings | S4, S14 |
| U13 — mobile rail horizontally scrollable + grids non-scroll | S12, S12.5 |
| I14 — no `"use client"` | S6, S15 |
| I15 — enum 4 entries | S6 (source-code grep) |
| I16 — union contains variant | S6 (type-system check) |
| I17 — builder returns 4 keys | S2 P6 (runtime) |
| I18 — type / template / no filter / no mode | S7 P6, S7 P7 |
| I19 — reads only id + firstName | PD-926 §4.1 (spec assertion; not runtime-testable without code review) |
| I20 — PROFILE_SECTIONS.length === 6 | S6 (source-code grep) |
| I21 — barrel re-exports | S6 (source-code grep); tsc build |
| I22 — TILE_ICONS satisfies record | S16 (runtime) + tsc build |
| I23 — loading skeleton 4-tile parity | S13 |
| I24 — interpolate import shared | tsc build (compile-time) |

### Appendix D — Quick keyboard / screen-reader matrix (from PD-923 Appendix F)

| AT combo | Region announcement | Heading announcement | Group on focus-enter | First tile |
|---|---|---|---|---|
| NVDA + Chromium | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `group: Suggested next steps for <name>` | `link: Upload <name>'s first immunisation record` |
| NVDA + Firefox | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `group: Suggested next steps for <name>` | `link: Upload <name>'s first immunisation record` |
| JAWS + Chromium | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `grouping: Suggested next steps for <name>` | `link: Upload <name>'s first immunisation record` |
| VoiceOver + Safari (macOS) | `Suggested next steps, region` | `Suggested next steps, heading level 2` | `Suggested next steps for <name>, group` | `Upload <name>'s first immunisation record, link` |
| VoiceOver + Safari (iOS) | `Suggested next steps, region` | `Suggested next steps, heading level 2` | (group rotor option if enabled) | `Upload <name>'s first immunisation record, link` |
| TalkBack + Chrome (Android) | (via landmarks rotor) | `heading 2: Suggested next steps` | `group: Suggested next steps for <name>` | `link: Upload <name>'s first immunisation record` |

### Appendix E — Verbatim copy expected-text quick-reference (from PD-925 Appendix A)

| Position | String (verbatim, post-interpolation with Margaret) |
|---|---|
| Heading | `Suggested next steps` |
| Intro | `A short list of next moves to keep Margaret's vault current.` |
| Group aria-label | `Suggested next steps for Margaret` |
| Tile #1 label | `Upload first immunization record` |
| Tile #1 description | `Start the immunisation history` |
| Tile #1 aria-label | `Upload Margaret's first immunisation record` |
| Tile #2 label | `Add allergy information` |
| Tile #2 description | `Capture known allergies` |
| Tile #2 aria-label | `Add allergy information to Margaret's timeline` |
| Tile #3 label | `Request records from GP` |
| Tile #3 description | `Ask the registered GP for records` |
| Tile #3 aria-label | `Request records from Margaret's GP` |
| Tile #4 label | `Link insurance information` |
| Tile #4 description | `Add carrier and policy details` |
| Tile #4 aria-label | `Link insurance information for Margaret` |

### Appendix F — Verbatim destination-href quick-reference (from PD-925 Appendix B + `suggested-next-actions-handlers.ts`)

For `profile.id = "margaret"` and `profile.firstName = "Margaret"`:

| Tile id | Route | Full href |
|---|---|---|
| `upload-immunization` | `/uploads` | `/uploads?profileId=margaret&profileName=Margaret&type=immunization` |
| `add-allergy` | `/timeline` | `/timeline?profileId=margaret&profileName=Margaret&type=allergy` |
| `request-gp` | `/requests` | `/requests?profileId=margaret&profileName=Margaret&template=gp` |
| `link-insurance` | `/uploads` | `/uploads?profileId=margaret&profileName=Margaret&type=insurance` |

For `profile.firstName = "Zoé"` (unicode round-trip):

| Tile id | Full href (URL-encoded) |
|---|---|
| `upload-immunization` | `/uploads?profileId=…&profileName=Zo%C3%A9&type=immunization` |
| `add-allergy` | `/timeline?profileId=…&profileName=Zo%C3%A9&type=allergy` |
| `request-gp` | `/requests?profileId=…&profileName=Zo%C3%A9&template=gp` |
| `link-insurance` | `/uploads?profileId=…&profileName=Zo%C3%A9&type=insurance` |

For `profile.firstName = "A&B"` (ampersand round-trip):

| Tile id | Full href (URL-encoded) |
|---|---|
| `upload-immunization` | `/uploads?profileId=…&profileName=A%26B&type=immunization` |
| `add-allergy` | `/timeline?profileId=…&profileName=A%26B&type=allergy` |
| `request-gp` | `/requests?profileId=…&profileName=A%26B&template=gp` |
| `link-insurance` | `/uploads?profileId=…&profileName=A%26B&type=insurance` |

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-921 | 2026-04-26 | Initial cross-device / cross-browser QA plan. Consumes PD-923 §7 acceptance gate, PD-923 Appendices E / F, PD-925 Appendices A / B / C / D, and PD-926 §8 24-item invariant list as direct inputs. 18 executable scenarios (S1–S18, plus S12.5 mobile snap-rail invariants); 8 console probes (P1–P8 — adds the snap-rail probe and the three-way disjointness probe over PD-919's 7); 9 fixtures (incl. unicode `Zoé` + ampersand `A&B` edge cases); 6 AT combinations; 12 load-bearing differences from PD-919 called out. Adds three panel-specific scenarios that PD-919 did not carry: S12.5 (mobile snap-rail invariants), S16 (icon-mapping integrity), and S18 (deliberate American/British spelling-fork integrity sweep). Three-way query disjointness (S7) extends PD-919's two-way sweep across panel + strip + recent-activity. |
