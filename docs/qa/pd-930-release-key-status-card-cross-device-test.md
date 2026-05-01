# PD-930 — Release Key Status Card Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-928 — Task 10.4 — Build Release Key Status Card](https://glonextech.atlassian.net/browse/PD-928) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-930 — Test Release Key Status Card Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-930)
> **Sibling subtasks already shipped under PD-928:** [PD-932 — Write Microcopy and Guidance for Release Key Status Card](https://glonextech.atlassian.net/browse/PD-932) (Appendix A is the verbatim copy table mirrored by `release-key-status-card-copy.ts`; §3 is the per-state visual contract; §7 the accessibility guidance; §9 the 11-item acceptance gate) · [PD-933 — Implement Release Key Status Card Component](https://glonextech.atlassian.net/browse/PD-933) (2 new + 4 amended files, including the `loading.tsx` skeleton parity fix landed alongside PD-931 as a follow-on; the card is a pure server component with zero focusable descendants) · [PD-931 — Document Release Key Status Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-931) (operational implementation reference; 8 load-bearing ADRs; 30 verified-contract invariants U1–U16 user-observable + I17–I30 implementation-layer; 4 extension recipes; 10 known limitations).
>
> **Sibling subtask still open:** [PD-929 — Ensure Visual Clarity and Accessibility of Release Key Status Card](https://glonextech.atlassian.net/browse/PD-929) — the post-implementation visual / a11y audit. PD-929 will consume PD-930's findings (this plan) plus PD-931 §8 invariants 1–16 as direct inputs.
>
> **Artefact under test:**
>
> - The card surface in `src/components/profile-detail/ReleaseKeyStatusCard.tsx` — a **server component** (no `"use client"` directive; see PD-931 §5 ADR-4 + PD-932 §3.4 for the declarative-only-at-v1 rationale) that renders `<section aria-labelledby="release-key-status-heading">` containing a visible heading cluster (`<h2>` + intro `<p>`), and a `<Card data-state="<stateId>"><CardContent>` body with a `<Badge>`, `<h3>` headline, explainer `<p>`, and italic outlook `<p>` — and **zero focusable descendants** (no `<button>`, no `<a>`, no `<Link>`, no `<input>`, no `tabindex`-bearing element). No internal state, no `useState`, no `useRef`, no `useEffect`, no `useMemo`, no `useCallback`. Composed into the page via `page.tsx` rendering `<ReleaseKeyStatusCard profile={profile} />` inside the `sections` slot fragment, **between** `<ProfileSummaryCards>` (PD-876) and `<QuickActionStrip>` (PD-911) — the new "Authority" zone in the page's 6-zone narrative arc (PD-931 §5 ADR-6).
> - The microcopy + resolver module in `src/components/profile-detail/release-key-status-card-copy.ts` — `RELEASE_KEY_STATUS_CARD_COPY` verbatim from PD-932 Appendix A: `section.heading` (`"Release readiness"`) + `section.intro` (no interpolation; em-dash is U+2014) + a `states` map with 6 entries (5 visible + 1 forward-declared). Each entry carries `badge`, `badgeVariant`, optional `badgeDot`, `headline`, `explainer`, `outlook`, `iconHint` (documentary), `tone` (documentary), `accentToken` (documentary). The forward-declared `transferPending` entry additionally carries `mode: "forward-declared"`. The module also exports the pure pass-through `resolveStatusCardState(profile)` resolver and the type-gated `VisibleStatusCardStateId` union (excludes `transferPending` by `Exclude<…>`).
> - The telemetry enum in `src/lib/profile-detail/hero-telemetry.ts` — five new ids in `RELEASE_KEY_STATUS_CARD_ACTION_IDS` (`release-status-view-child-managed`, `release-status-view-future-release-eligible`, `release-status-view-adult-transfer-possible`, `release-status-view-independent-already`, `release-status-view-privately-managed`) + `ReleaseKeyStatusCardActionId` type alias + widened `ProfileDetailActionId` union (the **ninth** surface enum after hero / cards / personal-info / health-basics / tab-nav / strip / recent-activity / suggested-next-actions). The sixth id `release-status-view-transfer-pending` is forward-declared as a **commented-out** tuple member (not active at v1). Emission rule at v1: **interaction does NOT emit at all** (no focusable descendants, no `onClick` handlers anywhere; PD-931 §5 ADR-7 — forward-declared with zero v1 emitters).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — six new re-exports: `ReleaseKeyStatusCard` (default), `RELEASE_KEY_STATUS_CARD_COPY` (value), `resolveStatusCardState` (value), `type ReleaseKeyStatusCardCopy`, `type ReleaseKeyStatusCardStateId`, `type VisibleStatusCardStateId`.
> - The page composition in `src/app/(protected)/family-vault/[profileId]/page.tsx` — one import line extended (`ReleaseKeyStatusCard` added to `@/components/profile-detail` destructure) and one new line (`<ReleaseKeyStatusCard profile={profile} />` inside the `sections` fragment, **between** `<ProfileSummaryCards>` and `<QuickActionStrip>`).
> - The loading-skeleton parity in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — a new single-card cluster (heading skeleton + intro skeleton + `<Card>` with neutral `border-l-4 border-l-muted-foreground/20` left accent + badge-pill skeleton + headline skeleton + 3-line explainer skeleton + outlook skeleton), placed between the hero skeleton and the Quick Action Strip skeleton, mirroring the live page composition. The neutral accent matches the live card's 4-px geometric footprint without committing to a state-specific accent (the resolved state isn't known until the page resolves; a state-specific accent would flash on suspense resolution).
>
> **Deliberately NOT touched** (per PD-931 §1.5 deliberately-unchanged list):
>
> - `src/components/profile-detail/ProfileHero.tsx` + `ProfileHeroQuickActions.tsx` — hero identity card and 5-action cluster unchanged. The hero's identity emphasis is intentionally complementary to the card's authority emphasis.
> - `src/components/profile-detail/ProfileSummaryCards.tsx`, `QuickActionStrip.tsx`, `RecentActivityPanel.tsx`, `SuggestedNextActionsPanel.tsx` — sibling page-level surfaces. Their composition order in `page.tsx` shifted by one slot when the card was inserted in the new "Authority" zone, but their internals are untouched.
> - `src/components/family-vault/release-readiness-copy.ts` — `RELEASE_READINESS_COPY` is consumed structurally (the `ReleaseReadinessState` type is re-exported through the card's copy module) but the constant itself is intentionally re-stated in `release-key-status-card-copy.ts` for self-contained single-import (PD-931 §5 ADR-8).
> - `src/components/family-vault/CreateProfileWizard.tsx` — the upstream `getReleaseReadinessState(relationship, controlModel)` predicate is the source of truth (PD-931 §5 ADR-1); the card never re-derives.
> - `src/components/profile-detail/section-registry.ts` — registry unchanged at N = 6 (the card is a page-level sibling to the section stack, not a registry entry; PD-855 §F §8 registry-length-parity invariant re-ratified by PD-931 §8 #25).
> - `src/lib/profile-detail/types.ts` / `dto/profile.ts` / `mappers/profile.ts` — no domain changes; `releaseReadinessState` is already mapped from the DTO via `READINESS_MAP`.
> - `src/lib/api/_mocks/profile-fixtures.ts` — fixtures are not edited at this plan's scope; the **`childManaged` fixture gap** documented in §6 limitation #1 is flagged for PD-929's audit pass.
>
> **Design & specs:** [`docs/usability/pd-932-release-key-status-card-copy.md`](../usability/pd-932-release-key-status-card-copy.md) — §1 conceptual model (the upstream predicate's `ReleaseReadinessState | null` becomes the card's 5-state visible surface + 1 forward-declared) · §2 state taxonomy (5 visible: childManaged, futureReleaseEligible, adultTransferPossible, independentAlready, privatelyManaged; 1 forward-declared: transferPending) · §3 per-state visual contract (badge variant + dot, accent token, icon hint, tone register, headline / explainer / outlook structure) · §3.5 the **signature state** (`futureReleaseEligible`: saturated accent, badge dot, `text-foreground-secondary` outlook variant) · §4 page placement (the new "Authority" zone, between Context and Dispatch) · §5 microcopy register (verb-first, dependent-inclusive on `childManaged`, no name interpolation, em-dashes are U+2014, apostrophes are U+2019) · §6.4 resolver contract (no re-derivation; pure pass-through; `null → privatelyManaged`) · §7 accessibility guidance (heading-outline contract, declarative-only invariant, the no-motion stance) · §8.2 v1 telemetry posture (5 forward-declared ids; zero emitters) · §9 acceptance gate (11 items).
>
> **Operational reference:** [`docs/architecture/pd-931-release-key-status-card-implementation.md`](../architecture/pd-931-release-key-status-card-implementation.md) §1 (file inventory — 2 new + 4 amended files + 6 inherited deps + 8 deliberately-unchanged), §2 (request lifecycle — route resolution → no-client-hydration posture → per-state initial render output → click-to-non-emit lifecycle → Suspense fallback), §3 (component composition — React tree, no extracted sub-component, single STATE_VISUAL module-level constant, per-field property-read table), §4 (data flow — closed `{profile}` prop surface, static module-level copy lookup, the resolver contract's three properties: no re-derivation / total over input domain / type-gated against transferPending), §5 (eight load-bearing ADRs incl. ADR-1 pure pass-through, ADR-3 transferPending excluded by type, ADR-4 declarative-only at v1, ADR-5 STATE_VISUAL keyed by state id, ADR-6 Authority zone, ADR-7 9th-surface enum, ADR-8 verbatim copy re-statement), §6 (local-dev runbook — fixture × state mapping, SSR probes, non-telemetry-posture verification, microcopy-parity probe set), §7 (four extension recipes — A activate transferPending, B add per-state CTAs, C split childManaged, D telemetry sink swap), §8 (30 verified-contract invariants U1–U16 user-observable + I17–I30 implementation-layer; U1–U16 are user-observable and this plan exercises them; U10/U11/U12 are the v1 declarative-only assertions; U15 is the `transferPending` exclusion assertion).
>
> **Companion plans to mirror:** [`docs/qa/pd-921-suggested-next-actions-cross-device-test.md`](./pd-921-suggested-next-actions-cross-device-test.md) (PD-930's closest structural sibling — 18 scenarios, 8 console probes, three-way query disjointness, mobile snap-rail invariants; PD-930 **diverges** — verifies a single full-width card with **zero focusable descendants** instead of 4 navigating tiles, eliminating the snap-rail / keyboard-Tab-into-tile / Enter-to-activate / focus-ring scenarios entirely, and adds three card-specific scenarios PD-921 did not carry: per-state visual treatment sweep, transferPending strings absent on every fixture, and the resolver mapping unit assertion) · [`docs/qa/pd-919-recent-activity-cross-device-test.md`](./pd-919-recent-activity-cross-device-test.md) (PD-930 inherits its banned-string sweep + non-emission contract pattern, adapted for a no-CTA card body) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-930 inherits its per-fixture neutrality probe pattern; the card is **fixture-state-aware** unlike the summary cards which are profile-shape-aware).
>
> **The load-bearing differences from PD-921:**
>
> 1. **PD-930 verifies a card with zero focusable descendants.** PD-921's panel has 4 `<Link>` tiles; every scenario that involves keyboard focus / Enter activation / focus-visible ring / tap-to-emit is structurally absent here. The card has no interactive elements at v1 (PD-931 §5 ADR-4). The Tab-stop count contributed by the card is **zero**. New scenario S6 — *zero focusable descendants invariant* — directly asserts this. Replaces PD-921 S5 (tile navigation), S8 (keyboard navigation), S9 (focus-visible ring), and S12.5 (mobile snap-rail) — those four scenarios are retired here.
> 2. **PD-930 verifies a 5-state surface, not a 4-tile surface.** The card renders a different visible state per fixture; the per-state DOM divergence (badge text, badge variant + dot, accent border saturation, headline / explainer / outlook strings, outlook color emphasis) is the primary axis of test. New scenario S2 — *per-state correctness across fixtures* — exercises all 5 visible states using the existing fixture set (with the documented `childManaged` gap, see §6 limitation #1). New scenario S5 — *per-state visual treatment sweep* — verifies the badge variant + dot, accent border, and outlook color match `STATE_VISUAL[stateId]` per state.
> 3. **PD-930 verifies a forward-declared state's render exclusion.** The 6th state (`transferPending`) is forward-declared in copy + telemetry but the visible-state union excludes it by type (`Exclude<ReleaseKeyStatusCardStateId, "transferPending">`). The card cannot render `transferPending` at v1 because it cannot receive it. New scenario S9 — *transferPending strings absent on every fixture* — asserts this at the rendered-DOM layer. Failing this scenario indicates either (a) a runtime bypass of the type gate (Recipe A activated without retiring this scenario) or (b) a copy leak (someone hard-coded a `transferPending` string somewhere).
> 4. **PD-930 verifies a `data-state` attribute parity invariant.** The card's wrapping `<Card>` element carries a `data-state="<stateId>"` attribute that surfaces the resolved state id for SSR snapshot tests and post-hydration runtime probes. New scenario S18 — *`data-state` attribute parity* — asserts the attribute matches the fixture's expected state per the §3 fixture × state mapping table.
> 5. **PD-930 verifies a resolver mapping unit assertion.** Unlike PD-921's `buildSuggestedNextActionsHrefs(profile)` runtime URL probe, PD-930 has a runtime resolver probe `resolveStatusCardState(profile)` that maps a 5-cell input domain (`null` + 4 `ReleaseReadinessState` members) to a 5-cell output domain (5 `VisibleStatusCardStateId` members). The mapping is total, pure, and type-gated — and exercisable in isolation without standing up a full `DetailProfile`. New scenario S16 — *resolver mapping table* — exercises all 5 cells.
> 6. **PD-930 verifies a single full-width responsive layout.** The card is full-width across mobile / tablet / desktop with only `gap-sm` body spacing and the parent shell's container max-width changing. There is no horizontal scroll, no snap-rail, no breakpoint-driven grid reflow. New scenario S12 — *responsive layout* — verifies the card fills its container at every viewport with no overflow and no content reflow.
> 7. **PD-930 verifies a per-state contrast sweep.** Each visible state pairs a different badge variant + accent border with the parent card glass surface. New scenario S11 — *contrast + colour-token sweep* — runs the WCAG 2.1 AA ratio check (text ≥ 4.5:1; non-text ≥ 3:1) per state, on the 5 contrast pairs that diverge across states (badge text-on-tinted-bg, accent-border-against-card-surface) plus the 4 pairs that stay constant (heading, intro, headline, explainer, outlook).
> 8. **PD-930 verifies the 6-zone composition order on every viewport.** The card sits between `<ProfileSummaryCards>` and `<QuickActionStrip>` (PD-931 §5 ADR-6). On mobile the page stacks vertically; on tablet and desktop the surrounding surfaces (summary cards 2×3 grid, strip 2/3/5-col grid, etc.) reshape but the card stays full-width and the inter-surface order is preserved. New scenario S8 — *composition order across viewports* — verifies the SummaryCards → ReleaseKeyStatusCard → QuickActionStrip → RecentActivity → SuggestedNextActions → Sections sequence at 375 / 768 / 1440 px.
> 9. **PD-930 verifies the no-motion contract.** The card has no entrance animation, no badge-dot pulse, no hover transform, no transition on the accent border. PD-921's only motion (the chevron `translate-x-[2px]` on hover) is structurally absent here. New scenario S15.5 — *no-motion sweep* — verifies the card respects the no-motion stance even under `prefers-reduced-motion: reduce`.
> 10. **PD-930 verifies the apostrophe / em-dash unicode register.** Every apostrophe in the card's visible copy + on its own attributes is U+2019 (curly), and every em-dash is U+2014. The card's copy is profile-agnostic (no `{firstName}` interpolation; PD-932 §5.3); there is no `aria-label` straight-apostrophe seam (PD-921's documented exception) — the card has no `aria-label` on any descendant. New scenario S14 — *banned-string sweep* — asserts straight-apostrophe count is **0** in `cardText` (vs PD-921's allowance of 1).
> 11. **PD-930 verifies a fixture × state mapping table directly.** The fixture set covers all 5 visible states after PD-929's audit pass landed the `son-ethan` reassignment from `release_readiness_state: "future_release_eligible"` → `"child_managed"`. The reassignment was semantically more correct (a 12-year-old son with `profile_type: "child"` is the prototypical `childManaged` shape) and reduced `futureReleaseEligible` coverage from 3 → 2 fixtures while gaining `childManaged` coverage from 0 → 1. The mapping is documented per fixture in §3 (test-of-record fixture set) so testers can deterministically navigate to the URL that surfaces each state. §6 limitation #1 records the fixture-gap fix as closed.
> 12. **PD-930 hardens the banned-string sweep** with five additions specific to the card (per PD-932 §5):
>     - No **second-person register** in the explainer / outlook (`Your records stay with you`, `Your handover is in motion`) — copy uses present-active or you-as-actor framing in cooperative tone (`You're managing this profile`, `Records, history, and shares all stay with you`).
>     - No **"Coming soon"** / **"Not yet available"** / **"Feature in progress"** body copy. The card is purely declarative; any drift toward a deferral-message shape is Severity High.
>     - No **straight apostrophes (U+0027)** anywhere in the card's output — visible text or attribute. The card uses U+2019 in 5 visible-text positions (`You're managing`, `You've reserved`, `they're ready`, `There's no one`, `it's still yours`, etc. — see Appendix E for the verbatim list). A straight-apostrophe count > 0 is the regression trigger.
>     - No **straight quote-pairs** (`"…"`) — em-dashes (U+2014) are the only punctuation token used for parenthetical asides in the explainer / outlook.
>     - No **`transferPending`-state strings** appearing on any fixture's rendered DOM (`A handover is in motion`, `Steps are happening one at a time`, `Once every step is confirmed`, etc.). PD-932 §2.4 reserves these strings for the future-active state; their appearance at v1 is a render-gate failure (S9).

---

## 1. Purpose

Validate that the Release Key Status Card is **state-correct, registry-orthogonal, landmark-correct, per-fixture-faithful, microcopy-parity-preserved, telemetry-non-emission-clean, declarative-only-clean (zero focusable descendants), responsive-layout-stable, skeleton-parity-preserved, server-side-hydration-absent, transferPending-render-gated, data-state-attribute-correct, and resolver-mapping-pure** across the device / browser / assistive-tech matrix — with particular attention to:

* **Visual clarity.** One full-width card per profile at every viewport; per-state badge variant + dot + accent border + outlook color emphasis matches `STATE_VISUAL[stateId]`; the headline / explainer / outlook stack reads cleanly and legibly at mobile (375px), tablet (820px), and desktop (1440px); contrast ratios meet WCAG 2.1 AA for every rendered text token against the parent glass surface, on every visible state.

* **Accessibility.** `<section aria-labelledby="release-key-status-heading">` exposes as `region` with accessible name `"Release readiness"`; `<h2 id="release-key-status-heading">` renders `heading level 2`; the `<h3>` per-state headline renders `heading level 3` inside the region; the `<Badge>` is an inline non-interactive `<span>` with no role override; the body's `<p>` elements expose as `paragraph`; **zero `<button>` / `<a>` / `<Link>` / `<input>` / `tabindex`-bearing elements** appear inside the card body; the card contributes **zero Tab stops** to the page's keyboard-traversal sequence.

* **Microcopy parity.** Every string rendered in the card matches `release-key-status-card-copy.ts` byte-for-byte. No exclamation marks; no emojis; no `Coming soon` / `Not yet available` / `Feature in progress`; no second-person leakage in explainer / outlook; no straight apostrophes (U+0027); no straight quote-pairs (`"…"`); em-dashes are U+2014; apostrophes are U+2019; the dependent-inclusive `childManaged` register (`while they grow`, no `your child` / `your dependent` qualifier) is preserved exactly.

* **Per-fixture state correctness.** The card's resolved state matches the fixture's `release_readiness_state` per the §3 mapping table:
  - `self`, `uncle-robert`, (newly-created) → `null` → `privatelyManaged`
  - `sophia`, `baby-liam` → `future_release_eligible` → `futureReleaseEligible`
  - `james` → `independent_already` → `independentAlready`
  - `margaret` → `adult_transfer_possible` → `adultTransferPossible`
  - `son-ethan` → `child_managed` → `childManaged` *(reassigned in PD-929; see §6 limitation #1 for context)*

* **Registry orthogonality.** `PROFILE_SECTIONS.length === 6`. The card is a page-level sibling to the registry-driven section stack, not a registry entry; adding or removing it does not touch `section-registry.ts`.

* **Telemetry non-emission at v1.** Clicking anywhere inside the card body (the `<section>`, the `<h2>`, the intro `<p>`, the `<Card>`, the `<Badge>`, the `<h3>` headline, the explainer `<p>`, the outlook `<p>`) produces **zero** `[hero-action]` console lines. No `onClick` handlers exist anywhere on the card; no `"use client"` directive; no state or refs. `RELEASE_KEY_STATUS_CARD_ACTION_IDS` exists as a closed 5-id enum in `hero-telemetry.ts` (with a 6th `release-status-view-transfer-pending` commented out), forward-declared for the future client upgrade (PD-931 §7 Recipe B).

* **Forward-declared state render exclusion.** The strings authored under the `transferPending` state (`A handover is in motion on this profile.`, `Steps are happening one at a time, and nothing finalises until you confirm.`, `Once every step is confirmed, the profile moves to the person it belongs to — until then, it's still yours.`) appear on **zero** fixtures' rendered DOMs at v1.

* **Responsive layout.** Mobile (<640px): card is full-width, `gap-sm` between body elements, no horizontal scroll. Tablet (640–1023px): same shape, no horizontal scroll, parent container's `mx-auto max-w-6xl` may centre the card. Desktop (≥1024px): same shape, full-width inside the parent container's `max-w-6xl` width.

* **Skeleton parity.** `loading.tsx` renders a single-card skeleton block (heading skeleton + intro skeleton + Card with neutral `border-l-muted-foreground/20` left accent + badge-pill skeleton + headline skeleton + 3-line explainer skeleton + outlook skeleton) between the hero skeleton and the Quick Action Strip skeleton. On suspense resolution the layout does not shift — the 4-px geometric footprint of the neutral accent matches the live card's per-state accent.

* **Server-side hydration absence.** In DevTools → Sources, no card-specific client chunk loads on `/family-vault/:profileId`. The Flight payload contains the resolved card content inline (not `$L<id>` module references that denote client-component references). No React hydration warnings in the console.

* **`data-state` attribute parity.** The `<Card>` element carries `data-state="<stateId>"` with the resolved visible state id. SSR snapshots can grep for `data-state="futureReleaseEligible"` etc. to verify the resolved state without standing up a client runtime.

* **Composition order across viewports.** `<ProfileSummaryCards>` → **`<ReleaseKeyStatusCard>`** → `<QuickActionStrip>` → `<RecentActivityPanel>` → `<SuggestedNextActionsPanel>` → `{sections.map(…)}` at 375 / 768 / 1440 px, with the card claiming the new "Authority" zone (PD-931 §5 ADR-6).

### The UX contract being validated

The 30 invariants lifted verbatim from PD-931 §8 (16 user-observable + 14 implementation-layer). Each invariant is the spec for one or more scenarios below:

**User-observable (U1–U16):**

- **U1.** `<section>` landmark is present with accessible name `Release readiness`.
- **U2.** Visible `<h2>` renders `Release readiness`.
- **U3.** Card intro renders below the heading verbatim from `RELEASE_KEY_STATUS_CARD_COPY.section.intro` (em-dash is U+2014, not `--`).
- **U4.** Exactly one `<Card>` body renders, with the `data-state` attribute matching the resolved state id.
- **U5.** A `<Badge>` renders in the card body with the variant + dot per `RELEASE_KEY_STATUS_CARD_COPY.states[stateId].badgeVariant` and `.badgeDot`.
- **U6.** An `<h3>` renders the state's `headline` byte-for-byte.
- **U7.** A `<p>` renders the state's `explainer` byte-for-byte.
- **U8.** An italic `<p>` renders the state's `outlook` byte-for-byte.
- **U9.** The card's left border matches `STATE_VISUAL[stateId].accent`; the outlook's color matches `STATE_VISUAL[stateId].outlookClass`.
- **U10.** No `<button>`, `<a>`, `<Link>`, `<input>`, or other focusable element appears inside the card body.
- **U11.** Tabbing through the page does not stop on any element inside the card body (zero tab stops).
- **U12.** Clicking anywhere inside the card body does **not** emit `[hero-action]` at v1.
- **U13.** The card always renders — no fixture causes the card to be hidden, even when `releaseReadinessState` is `null` (resolved to `privatelyManaged`).
- **U14.** The card's resolved state id matches the fixture's expected state per the §3 fixture × state mapping table.
- **U15.** The strings authored under the `transferPending` state appear on **zero** rendered DOM trees at v1.
- **U16.** No exclamation marks, emojis, "Coming soon", "Not available", or straight apostrophes (U+0027) appear on the card. All apostrophes are curly (U+2019).

**Implementation-layer (I17–I30) — exercised for regression but not primary-test target:**

- **I17.** `ReleaseKeyStatusCard.tsx` has no `"use client"` directive at v1.
- **I18.** `RELEASE_KEY_STATUS_CARD_ACTION_IDS` has exactly 5 entries at v1, all prefixed `release-status-view-…`. The `release-status-view-transfer-pending` line is present in the file as a comment, not as an active tuple member.
- **I19.** `ProfileDetailActionId` union contains `ReleaseKeyStatusCardActionId`.
- **I20.** `resolveStatusCardState(profile)` is a pure function — no side effects, no thrown errors, no `undefined` returns.
- **I21.** `resolveStatusCardState`'s return type is `VisibleStatusCardStateId = Exclude<ReleaseKeyStatusCardStateId, "transferPending">`.
- **I22.** The 5-cell mapping table is exhaustive: `null → privatelyManaged`, `"childManaged" → "childManaged"`, `"futureReleaseEligible" → "futureReleaseEligible"`, `"adultTransferPossible" → "adultTransferPossible"`, `"independentAlready" → "independentAlready"`.
- **I23.** The card reads only `profile.releaseReadinessState` at v1.
- **I24.** `STATE_VISUAL` has exactly 5 entries, one per `VisibleStatusCardStateId` member.
- **I25.** `PROFILE_SECTIONS.length === 6`.
- **I26.** The barrel re-exports the 6 expected names.
- **I27.** `loading.tsx` renders a single-card skeleton block with neutral `border-l-muted-foreground/20` left accent.
- **I28.** Page composition order in `page.tsx` is SummaryCards → ReleaseKeyStatusCard → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections.
- **I29.** `RELEASE_KEY_STATUS_CARD_COPY` re-states the four `ReleaseReadinessState` headlines / explainers / outlooks verbatim from PD-932 Appendix A.
- **I30.** The `ReleaseReadinessState` type is imported (for the type-level extension); the `RELEASE_READINESS_COPY` constant is not.

### PD-928 parent AC mapping

PD-928's acceptance criterion is "release key state is understandable at a glance". The user-observable invariants above decompose it:

- *"Release key state"* → U4 (Card with `data-state`), U5 (badge), U13 (card always renders), U14 (resolved state matches fixture), U15 (forward-declared state excluded).
- *"Understandable"* → U6 (headline names the state in plain language), U7 (explainer expands the state's implications), U8 (outlook frames what's possible later), U16 (banned-string compliance keeps the copy clean).
- *"At a glance"* → U1, U2, U3 (region + heading + intro establish context), U9 (per-state visual treatment differentiates states without requiring the reader to read the body), U10 + U11 (no interactive distractors).

---

## 2. Device / Browser matrix

Primary test-of-record devices × browsers (the acceptance gate must pass on this matrix; failures here block PD-928 sign-off):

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
| NVDA 2024.1 + Chrome 124 | Windows 11 | Primary NVDA record. Use `NVDA+F7` for elements list, `H` for heading jump, `R` for region jump. **Note:** the card has no Tab stops; NVDA's `Tab` shortcut should walk past the card without stopping inside it. |
| NVDA 2024.1 + Firefox 126 | Windows 11 | Secondary NVDA record. Gecko-specific: verify the `<h3>` headline reads as `heading level 3` (not `heading level 2`) — the section's `<h2>` and the body's `<h3>` create a 2-level hierarchy. |
| JAWS 2024 + Chrome 124 | Windows 11 | Tertiary (informational). |
| VoiceOver + Safari 17 | macOS Sonoma | Primary VO record. Use rotor (`Ctrl+Option+U`) for region and heading navigation. **Note:** the rotor's `Form Controls` list should be empty for the card's region (zero focusable descendants). |
| VoiceOver + Safari 17 | iOS 17+ | iOS mobile record. The card's content reads as a static paragraph block on iOS — no rotor stops on the `<Badge>` (which is a `<span>`, not an interactive element). |
| TalkBack + Chrome 124 | Android 14 | Android mobile record. Same as iOS — TalkBack swipe traverses the heading, intro, badge text, headline, explainer, outlook as static text. |

### Known platform risks worth probing first

- **Next.js App Router dev-mode RSC rendering.** Server components composed alongside client components sometimes emit their content exclusively to the RSC (Flight) payload in dev mode rather than inlining it into the initial HTML body. The card's content (heading id, intro, `data-state` attribute, badge text, headline, explainer, outlook) is always present in the Flight payload; in production build it also appears in the inlined HTML. **For dev-mode SSR probes, key scenarios off the Flight payload (`__next_f.push(...)`) as well as raw HTML.** PD-931 §2.2 documents this dev-mode behaviour.
- **CSS variable resolution for the per-state accent borders.** The card uses Tailwind utilities like `border-l-primary/70`, `border-l-trust/70`, `border-l-secondary/70`, `border-l-muted-foreground/40`, and `border-l-primary` (saturated, on `futureReleaseEligible`). Each resolves to a CSS variable + alpha-channel composition. Verify the rendered border color via `getComputedStyle` returns a non-empty `border-left-color` value at every state on every browser (Safari has historically had bugs with `color-mix()` and `oklch()` values that the design tokens may pipe through).
- **Card `glass` background on the per-state accent border.** The default `<Card>` styling is `glass rounded-card shadow-sm`. The `glass` token applies a `backdrop-filter: blur(...)` + `bg-card/60` overlay. The per-state `border-l-4 border-l-<token>` composes ON TOP — verify the border color is fully saturated (not blurred / desaturated) by the glass surface. Safari's backdrop-filter implementation has been known to bleed into adjacent borders; if the accent reads as washed-out on Safari specifically, file a Severity Medium finding.
- **Badge dot rendering on `outline` variant.** The `Badge` component's `dot` prop renders an `<span class="h-1.5 w-1.5 rounded-full bg-current opacity-70">` inside the badge. On the `outline` variant (the only variant that uses the dot at v1 — `futureReleaseEligible`), the dot's `bg-current` resolves to the badge's text color (`text-foreground-secondary` on outline). Verify the dot is visible (not invisible due to `bg-current` resolving to the same color as the badge background) — `text-foreground-secondary` against `bg-transparent` should produce a visible foreground-colored dot.
- **Composition order under iOS Safari with virtual viewport.** iOS Safari's address-bar collapse can shift the apparent viewport during scroll. The card's full-width layout should remain stable (no horizontal scroll, no content reflow) as the viewport height changes. Probe by scrolling the page while the card is in view and verifying the card's bounding box width stays constant.
- **`data-state` attribute case sensitivity.** The attribute uses camelCase values (`futureReleaseEligible`, `adultTransferPossible`) which HTML5 treats as case-insensitive in matching. CSS attribute selectors should use the exact case. SSR snapshot greps should use `data-state="futureReleaseEligible"` (camelCase) — `data-state="future-release-eligible"` (kebab-case) will NOT match.

---

## 3. Pre-test setup

### Environment

- Branch with PD-933 (build), PD-932 (microcopy spec), and PD-931 (architecture doc) merged.
- `npm run dev` server on `localhost:3000`.
- Open in Chrome 124+ for the primary device sweep; Safari 17 / Firefox 126 for the browser-diff sweep.
- DevTools open on the Console panel and the Elements panel throughout; Sources panel for hydration probes (S15).

### Tester kit

- Chrome DevTools device emulation (Ctrl+Shift+M) with the six device classes from §2.
- The PowerShell / Bash SSR-probe snippets from PD-931 §6, pre-copied to a scratch buffer.
- NVDA installed (Windows) or VoiceOver enabled (macOS / iOS) for S10.
- Axe DevTools (or equivalent) for automated a11y spot-check on S1 / S3.
- A short checklist sheet per scenario with pass / fail + severity + notes.

### The fixture × state matrix (test-of-record fixture set)

The 8 fixtures from `src/lib/api/_mocks/profile-fixtures.ts` and their resolved card states:

| Fixture id | `first_name` | `relationship` (display) | `release_readiness_state` (DTO) | Resolved card state | Card-rendered badge |
|---|---|---|---|---|---|
| `self` | `You` | Primary account | `null` | `privatelyManaged` | `Privately managed` |
| `sophia` | `Sophia` | Daughter | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` (with dot) |
| `james` | `James` | Spouse | `independent_already` | `independentAlready` | `Self-managed` |
| `margaret` | `Margaret` | Mother | `adult_transfer_possible` | `adultTransferPossible` | `Handover planned` |
| `baby-liam` | `Liam` | Son | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` (with dot) |
| `uncle-robert` | `Robert` | Uncle | `null` | `privatelyManaged` | `Privately managed` |
| `son-ethan` | `Ethan` | Son | `child_managed` | `childManaged` | `Child managed` |
| (newly created) | `Newly created profile` | Pending details | `null` | `privatelyManaged` | `Privately managed` |

**Coverage by state (after PD-929 fixture-gap fix):**

| State | Fixtures | Count |
|---|---|---|
| `privatelyManaged` | `self`, `uncle-robert`, (newly created) | 3 |
| `futureReleaseEligible` | `sophia`, `baby-liam` | 2 |
| `independentAlready` | `james` | 1 |
| `adultTransferPossible` | `margaret` | 1 |
| `childManaged` | `son-ethan` | 1 |

**Coverage status.** All 5 visible states are now exercisable end-to-end. PD-929's audit pass landed the `son-ethan` reassignment from `future_release_eligible` → `child_managed` (a 12-year-old son with `profile_type: "child"` is the prototypical "child being managed by a parent" shape; the relationship + profile_type already align with the `childManaged` semantic).

Run the structural + microcopy sweeps against `margaret` (`adultTransferPossible`); run the per-state sweep (S2 / S5 / S11) across `margaret` (adultTransferPossible), `sophia` (futureReleaseEligible), `james` (independentAlready), `self` (privatelyManaged), and `son-ethan` (childManaged) — these 5 fixtures cover all 5 visible states with no overlap. The remaining 3 fixtures (`baby-liam`, `uncle-robert`, newly-created) are redundant coverage and only need spot-checks.

### Accessibility inspector setup

- **Chrome DevTools → Elements → Accessibility tab.** Inspect the `<section>`, `<h2>`, the `<Card>`, the `<Badge>`, the `<h3>`, and each `<p>`. Confirm role, name, level (for headings), and absence of `tabindex` / `role="button"` / `role="link"` on any descendant.
- **axe DevTools pane.** Run "Scan all of my page"; ignore issues in unrelated sections (hero, summary cards, strip, recent activity, suggested next actions, section stack); card-specific issues (colour contrast, missing labels, focus order) are findings.
- **NVDA Speech Viewer** (Windows) or **VoiceOver Caption Panel** (macOS). Capture announcement transcripts for S10.

### Console JS probes (copy-paste into DevTools Console)

**P1 — Structural probe (expected on any fixture, post-Flight):**

```js
document.querySelector('section[aria-labelledby="release-key-status-heading"]') // must be non-null
document.querySelector('#release-key-status-heading')?.textContent // must === "Release readiness"
document.querySelectorAll('section[aria-labelledby="release-key-status-heading"] [data-state]').length // must === 1
document.querySelector('section[aria-labelledby="release-key-status-heading"] h3')?.textContent?.length > 0 // must be true
```

**P2 — Card body probe (resolved state + badge + headline + explainer + outlook):**

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]');
({
  state: card?.getAttribute('data-state'),
  borderLeftColor: getComputedStyle(card).borderLeftColor,
  borderLeftWidth: getComputedStyle(card).borderLeftWidth,           // expected "4px"
  badgeText: card?.querySelector('span.inline-flex')?.textContent,   // badge label, uppercase via cva
  badgeHasDot: !!card?.querySelector('span.inline-flex span.rounded-full'),
  headlineText: card?.querySelector('h3')?.textContent,
  explainerText: card?.querySelectorAll('p')?.[0]?.textContent,
  outlookText: card?.querySelectorAll('p')?.[1]?.textContent,
  outlookIsItalic: getComputedStyle(card?.querySelectorAll('p')?.[1]).fontStyle === 'italic',
})
```

**P3 — Per-state visible text probe (Margaret / `adultTransferPossible` example):**

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]');
const cardText = card?.innerText;
({
  hasHeadline: cardText?.includes('You\u2019re managing this profile, with a clear path for them to take over.'),
  hasExplainerOpener: cardText?.includes('You\u2019re in charge today, and the profile is set up so the person it belongs to'),
  hasOutlookOpener: cardText?.includes('You stay in control of when and how the handover happens'),
})
// All three must be true on the `margaret` fixture; substitute per-state strings from Appendix E for other fixtures.
```

**P4 — Banned-strings sweep:**

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"]');
const cardText = card.innerText;
[
  '!', '\ud83c\udf89',  // exclamation, party-popper emoji
  'Coming soon', 'coming soon', 'Not yet available', 'Not available', 'TBD', 'N/A',
  'Click to', 'Tap to',
  // Straight apostrophe (U+0027) — must NOT appear in card visible text
  "'",
  // Straight quote pairs — must NOT appear (em-dashes are U+2014)
  '"',
  // transferPending state strings — MUST NOT appear at v1 (PD-932 §2.4 forward-declared)
  'A handover is in motion on this profile.',
  'Steps are happening one at a time, and nothing finalises until you confirm.',
  'Once every step is confirmed',
  'Handover in motion',
  // Second-person leakage
  'Your records', 'Your handover',
].map(s => ({ s, count: (cardText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// every count MUST === 0
```

**P5 — Telemetry non-fire probe:**

```js
const events = [];
const originalInfo = console.info;
console.info = (...args) => { if (args[0] === '[hero-action]') events.push(args[1]); originalInfo(...args); };
// …then click each region of the card body: the section, the h2, the intro p, the Card, the Badge, the h3, the explainer p, the outlook p.
// After 8 clicks: events.filter(e => e.action?.startsWith('release-status-')).length MUST equal 0.
// If any are captured, the declarative-only posture has regressed.
```

**P6 — Per-state visual probe (computed-style sweep across the 5 visible states):**

```js
// Run after navigating to each fixture in turn; aggregate the results into a single table for comparison.
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]');
const outlookP = card?.querySelectorAll('p')?.[1];
({
  state: card?.getAttribute('data-state'),
  borderLeftColor: getComputedStyle(card).borderLeftColor,
  borderLeftWidth: getComputedStyle(card).borderLeftWidth,
  outlookColor: getComputedStyle(outlookP).color,
  outlookFontStyle: getComputedStyle(outlookP).fontStyle,
})
// Expected per-state results:
// privatelyManaged:        borderLeftColor ≈ rgba(<muted-foreground>, 0.4),   outlookColor ≈ var(--muted-foreground)
// childManaged:            borderLeftColor ≈ rgba(<primary>, 0.7),            outlookColor ≈ var(--muted-foreground)
// futureReleaseEligible:   borderLeftColor ≈ rgba(<primary>, 1.0) — saturated, outlookColor ≈ var(--foreground-secondary) — richer
// adultTransferPossible:   borderLeftColor ≈ rgba(<trust>, 0.7),              outlookColor ≈ var(--muted-foreground)
// independentAlready:      borderLeftColor ≈ rgba(<secondary>, 0.7),          outlookColor ≈ var(--muted-foreground)
// All states:              borderLeftWidth === '4px', outlookFontStyle === 'italic'
```

**P7 — Zero-focusable-descendants probe:**

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]');
[...card.querySelectorAll('button, a, input, textarea, select, [tabindex], [role="button"], [role="link"]')].length
// MUST === 0
```

**P8 — Resolver mapping probe (using the exported function directly):**

```js
// Open the page; in the Console, dynamically import the resolver module.
const mod = await import('/src/components/profile-detail/release-key-status-card-copy.ts'); // adjust path per dev server's module-graph rules
const cases = [
  { input: { releaseReadinessState: null },                      expected: 'privatelyManaged' },
  { input: { releaseReadinessState: 'childManaged' },            expected: 'childManaged' },
  { input: { releaseReadinessState: 'futureReleaseEligible' },   expected: 'futureReleaseEligible' },
  { input: { releaseReadinessState: 'adultTransferPossible' },   expected: 'adultTransferPossible' },
  { input: { releaseReadinessState: 'independentAlready' },      expected: 'independentAlready' },
];
cases.map(c => ({ ...c, actual: mod.resolveStatusCardState(c.input), pass: mod.resolveStatusCardState(c.input) === c.expected }));
// All 5 cases MUST pass === true.
// (If dev server's module URL doesn't allow direct import, use the SSR probe pattern instead — see §6.6.)
```

---

## 4. Scenarios

Every scenario below names its PD-931 §8 invariant dependency (Un / In). Severity bands: **High** = blocks PD-928 sign-off. **Medium** = ship with known-issue note + follow-up ticket. **Low** = cosmetic / nits.

### S1 — Structural correctness (P0, covers U1 / U2 / U3 / U4)

**Operation.** Navigate to `/family-vault/margaret`. Run Console probe P1.

**Expected.** Non-null section; heading text `"Release readiness"`; exactly 1 `[data-state]` element under the section; `<h3>` text non-empty.

**Also verify.** The visible intro paragraph reads `A quick read on how this profile is currently set up — and what happens next if anything changes.` (PD-932 Appendix A; em-dash is U+2014, not `--`). The intro is the **only** body text outside the card; no extra prose paragraphs render between the heading and the Card.

**Severity.** High on any miss.

### S2 — Per-state correctness across fixtures (P0, covers U4 / U6 / U7 / U8 / U13 / U14)

**Operation.** For each of the 4 covered fixtures (`margaret`, `sophia`, `james`, `self` — plus the recommended new `childManaged` fixture), navigate to `/family-vault/:id`; run probes P1 + P2 + P3.

**Expected (per fixture):**

| Fixture | `data-state` | Badge text | Headline (verbatim) |
|---|---|---|---|
| `margaret` | `adultTransferPossible` | `Handover planned` | `You're managing this profile, with a clear path for them to take over.` |
| `sophia` | `futureReleaseEligible` | `Release Key set` *(with dot)* | `A Release Key is set on this profile.` |
| `james` | `independentAlready` | `Self-managed` | `This profile belongs to you.` |
| `self` | `privatelyManaged` | `Privately managed` | `You're privately managing this profile.` |
| (new childManaged) | `childManaged` | `Child managed` | `You're managing this profile.` |

Apostrophes in headlines are U+2019 (curly). Badge labels render uppercase via the cva variant (`text-[10px] font-bold uppercase tracking-wider`); P2 captures the rendered text post-uppercase. Match against the spec by case-insensitive comparison.

**Severity.** High on any state mismatch (means resolver is broken or the wrong fixture is being served). High on copy drift from `release-key-status-card-copy.ts`.

### S3 — Region landmark correctness (P0, covers U1)

**Operation.** Open Chrome DevTools → Elements → Accessibility tab. Focus the `<section aria-labelledby="release-key-status-heading">` element; record role + name. Focus the `<h2>` element; record role + level + name. Focus the `<h3>` element inside the card body; record role + level.

**Expected.** `<section>` exposes as `role: region`, `name: "Release readiness"` (resolved via `aria-labelledby`). `<h2>` exposes as `role: heading`, `level: 2`, name `"Release readiness"`. `<h3>` exposes as `role: heading`, `level: 3`, name matching the per-state headline. The two-level heading hierarchy (h2 region heading + h3 per-state subheading) is intentional and enables SR users to jump-to-headline-level via `H3` after entering the region.

**Severity.** High on landmark mismatch (breaks SR region-jump). High on heading-level mismatch (breaks SR heading-jump).

### S4 — Microcopy parity (P0, covers U3 / U6 / U7 / U8 / U16)

**Operation.** Run probes P3 + P4 on each of the 4 covered fixtures (plus the recommended childManaged fixture).

**Expected.** P3 returns all `true` per fixture (the per-state strings are present byte-for-byte). P4 returns all zeros across the banned-string sweep — including:

- Zero `'` straight apostrophes in `cardText`. Every apostrophe is U+2019 — verify by inspecting the rendered HTML via View Source (`view-source:` prefix) for `\u2019` or for the literal `'` curly character.
- Zero `"` straight quote-pairs.
- Zero `--` ASCII-double-dashes (em-dashes are U+2014).
- Zero `Coming soon` / `Not yet available` / `Click to` / `Tap to`.
- Zero second-person leakage (`Your records`, `Your handover`, `Your profile`).
- Zero `transferPending` strings (`A handover is in motion`, `Steps are happening one at a time`, `Once every step is confirmed`, `Handover in motion`).

**Also verify manually per state:**

- `childManaged` (when fixture available): explainer must contain the dependent-inclusive phrase `every record, every share, and every decision on this profile while they grow` (note `they grow` — present-active third-person, not `your child`). Outlook must contain `pick a Release Key or plan a handover`.
- `futureReleaseEligible`: explainer must contain `Until you choose to use it, the profile stays exactly as it is`. Outlook must contain `Nothing fires on its own.` (period at the end).
- `adultTransferPossible`: explainer must contain `the person it belongs to can take it over when they're ready`. Outlook must contain `change the plan or pause it any time`.
- `independentAlready`: explainer must contain `There's no one to hand it over to — the profile is yours from end to end.` Outlook must contain `invite a trusted contact or set a Release Key from here`.
- `privatelyManaged`: explainer must contain `Records, history, and shares all stay with you — nothing is queued for someone else.` Outlook must contain `the profile is calm and yours.` (period at the end).

Every explainer / outlook sentence ends with a period or em-dash-fragment-ending. No description / body paragraph drifts to a question shape, exclamation, or trailing comma.

**Severity.** High on any non-zero P4 finding; High on a byte-level drift from PD-932 Appendix A.

### S5 — Per-state visual treatment sweep (P0, covers U5 / U9, ratifies PD-932 §3)

**Operation.** For each of the 4 covered fixtures (plus the recommended childManaged fixture), navigate to `/family-vault/:id`; run probe P6. Aggregate results into a table.

**Expected.** Per the §3 / Appendix C STATE_VISUAL contract:

| State | Border-left color (approximate) | Border-left width | Outlook color | Outlook font-style | Badge variant + dot |
|---|---|---|---|---|---|
| `privatelyManaged` | `var(--muted-foreground)` at 40% | `4px` | `var(--muted-foreground)` | `italic` | `outline`, no dot |
| `childManaged` | `var(--primary)` at 70% | `4px` | `var(--muted-foreground)` | `italic` | `info`, no dot |
| `futureReleaseEligible` | `var(--primary)` at 100% (saturated) | `4px` | `var(--foreground-secondary)` *(richer)* | `italic` | `outline` + **dot** |
| `adultTransferPossible` | `var(--trust)` at 70% | `4px` | `var(--muted-foreground)` | `italic` | `trust`, no dot |
| `independentAlready` | `var(--secondary)` at 70% | `4px` | `var(--muted-foreground)` | `italic` | `secondary`, no dot |

The `futureReleaseEligible` state is the **signature state** (PD-932 §3.5): saturated accent + badge dot + `text-foreground-secondary` outlook variant. Verify the saturation difference is visible to the eye (compare side-by-side with `childManaged`, which uses the same `primary` color family at 70% opacity).

**Verify the badge dot specifically.** Only `futureReleaseEligible` renders a badge dot at v1. P2's `badgeHasDot` field must be `true` for `sophia` / `baby-liam` / `son-ethan` and `false` for every other fixture.

**Severity.** High on any color / saturation regression that breaks the visual hierarchy; High on a missing badge dot for `futureReleaseEligible`; High on a present badge dot on any other state.

### S6 — Zero focusable descendants invariant (P0, covers U10 / U11)

**Operation.** Navigate to `/family-vault/margaret`. Run probe P7.

**Expected.** P7 returns `0`. The card body contains no `<button>`, `<a>`, `<input>`, `<textarea>`, `<select>`, no element with `tabindex` (positive, zero, or negative explicitly set), no element with `role="button"` or `role="link"`. The `<Badge>` is a `<span>` with no role override.

**Also perform the keyboard-traversal sweep:**

1. Load the page. Press Tab from the document start. Count Tab stops until you reach the first `<button>` / `<a>` element AFTER the card (which should be in the Quick Action Strip, the next page-level surface).
2. Verify that none of the Tab stops landed inside the card's `<section>` element (use Chrome DevTools' "Inspect element" while focused to confirm the focused element's `closest('section[aria-labelledby="release-key-status-heading"]')` is `null`).
3. Repeat with Shift+Tab from the strip's first focusable element backwards. Confirm focus skips over the card's region cleanly.

**Severity.** High on any focusable descendant (means PD-931 §5 ADR-4 has regressed). High on any Tab stop landing inside the card's `<section>`.

### S7 — Telemetry non-emission contract (P0, covers U12 / I17 / I18)

**Operation.** Run probe P5 to install the spy. Then click each region of the card body in turn:

1. The `<section>` element (click in the heading cluster gap).
2. The `<h2>` heading.
3. The intro `<p>`.
4. The `<Card>` element (click in the gap between the badge and the headline).
5. The `<Badge>` (click directly on the badge label).
6. The `<h3>` headline.
7. The explainer `<p>`.
8. The outlook `<p>`.

After all 8 clicks, inspect `events`. Then in DevTools → Sources, open `_next/static/chunks/...` and grep for `"release-status-"` — expected to appear only in the `hero-telemetry.js` bundle (as the enum definition), **not** in any client-side chunk that references the card.

**Expected.** `events.filter(e => e.action?.startsWith('release-status-')).length === 0` after all 8 clicks. Zero calls to `trackHeroAction("release-status-…")` in shipped client code. The enum exists (importable) but is forward-declared with no runtime call sites — PD-931 §5 ADR-7.

**Severity.** High on any non-zero event count after 8 clicks (means the declarative-only posture has regressed). High on any shipped client call site.

### S8 — Composition order across viewports (P0, covers I28, ratifies PD-931 §5 ADR-6)

**Operation.** At 375px, 768px, 1440px viewports, navigate to `/family-vault/margaret`. Run:

```js
const containers = [
  document.querySelector('section[aria-labelledby="profile-summary-cards-heading"]'),
  document.querySelector('section[aria-labelledby="release-key-status-heading"]'),
  document.querySelector('[role="group"][aria-label^="Quick actions for "]')?.closest('section, [class*="mb-lg"], div.mb-lg') || document.querySelector('section[aria-labelledby^="quick-action-strip"]'),
  document.querySelector('section[aria-labelledby="recent-activity-heading"]'),
  document.querySelector('section[aria-labelledby="suggested-next-actions-heading"]'),
];
const tops = containers.map(el => el?.getBoundingClientRect().top);
const sorted = [...tops];
sorted.sort((a, b) => a - b);
({ tops, sortedMatchesOriginal: JSON.stringify(tops) === JSON.stringify(sorted) })
```

**Expected.** `tops` is monotonically increasing (each surface starts below the previous one); `sortedMatchesOriginal` is `true`. The card's `top` is greater than the summary cards' `top` and less than the strip's `top`. This holds at every viewport — the responsive layout never reorders the surfaces, only reshapes their internals.

**Severity.** High on any out-of-order surface (means the page composition has regressed).

### S9 — `transferPending` strings absent on every fixture (P0, covers U15)

**Operation.** For each of the 8 fixtures, navigate to `/family-vault/:id`. Run:

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"]');
const cardText = card.innerText;
const cardHTML = card.outerHTML;
[
  // Visible-text strings (PD-932 §2.4 forward-declared)
  'A handover is in motion on this profile.',
  'Steps are happening one at a time, and nothing finalises until you confirm.',
  'You can pause or step back from the handover whenever you need.',
  'Once every step is confirmed, the profile moves to the person it belongs to',
  'until then, it\u2019s still yours.',
  'Handover in motion',  // badge label
  // data-state attribute (must NOT appear on any rendered card)
  'data-state="transferPending"',
].map(s => ({ s, textCount: (cardText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, htmlCount: (cardHTML.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// Every textCount AND htmlCount MUST equal 0 across all 8 fixtures.
```

**Expected.** All zeros across all 8 fixtures.

**Severity.** High on any non-zero count. A single non-zero hit means either (a) the `VisibleStatusCardStateId` type-gate has been bypassed at runtime, or (b) a copy leak has hard-coded a `transferPending` string elsewhere on the card. Both are render-gate failures — block PD-928 sign-off.

### S10 — Screen-reader AT sweep (P0, covers U1 / U2 / U6 / U7 / U8 / U10 / U11)

**Operation.** For each of the 6 AT combinations in §2 AT matrix, navigate to `/family-vault/margaret` and record announcements. Use the per-state announcement template (Margaret = `adultTransferPossible`):

| Step | Expected announcement (NVDA + Chromium as template) |
|---|---|
| Jump to region (`R`) | `region: Release readiness` |
| Jump to heading `H` | `heading level 2: Release readiness` |
| Arrow down / read intro | `A quick read on how this profile is currently set up — and what happens next if anything changes.` |
| Arrow down past the intro | (badge label as static text) `Handover planned` |
| Jump to next heading `H3` | `heading level 3: You're managing this profile, with a clear path for them to take over.` |
| Continue reading | (explainer) `You're in charge today, and the profile is set up so the person it belongs to can take it over when they're ready. The plan stays in the background until you act.` |
| Continue reading | (outlook, italic) `You stay in control of when and how the handover happens — change the plan or pause it any time.` |
| Tab from start of region | (Tab walks past the entire card with **zero stops** inside it; the next stop is in the Quick Action Strip below) |

**Verify on `sophia` (`futureReleaseEligible`):** the badge announces `Release Key set` (dot is `aria-hidden` via `bg-current` styling — no AT cue for it). The headline is `A Release Key is set on this profile.`. The outlook is announced italic-rendered (most ATs do not announce italic explicitly, but the text is present).

**Variations.** JAWS announces `region` consistently; VoiceOver appends `region` after the name. Chromium and Gecko may differ on how they resolve the region name — both `aria-labelledby` target's text and `aria-label` are valid sources (the card uses `aria-labelledby`).

**Severity.** High on any missing role or label; High on the Tab traversal stopping inside the card; Medium on AT-idiomatic wording variance that doesn't change the semantic.

### S11 — Contrast + colour-token sweep (P0, covers U5 / U9)

**Operation.** Use the Chrome DevTools Elements colour-picker on each rendered text token against the parent surface, on each of the 4 covered visible states (plus the recommended childManaged fixture). Verify:

| Token | Foreground | Background | Min ratio | States |
|---|---|---|---|---|
| Region heading | `text-foreground` | parent shell | ≥ 4.5:1 | all states (constant) |
| Intro paragraph | `text-foreground-secondary` | parent shell | ≥ 4.5:1 | all states (constant) |
| Card headline | `text-foreground` | `glass` over parent | ≥ 4.5:1 | all states (constant) |
| Card explainer | `text-foreground-secondary` | `glass` over parent | ≥ 4.5:1 | all states (constant) |
| Card outlook (calm) | `text-muted-foreground` | `glass` over parent | ≥ 4.5:1 | privatelyManaged, childManaged, adultTransferPossible, independentAlready |
| Card outlook (signature) | `text-foreground-secondary` | `glass` over parent | ≥ 4.5:1 | futureReleaseEligible only |
| Badge text on `info` variant (childManaged) | `text-primary` | `bg-teal-pale` | ≥ 4.5:1 | childManaged |
| Badge text on `outline` variant (futureReleaseEligible, privatelyManaged) | `text-foreground-secondary` | `bg-transparent` (over glass) | ≥ 4.5:1 | futureReleaseEligible, privatelyManaged |
| Badge text on `trust` variant (adultTransferPossible) | `text-trust` | `bg-trust/10` | ≥ 4.5:1 | adultTransferPossible |
| Badge text on `secondary` variant (independentAlready) | `text-secondary` | `bg-secondary/10` | ≥ 4.5:1 | independentAlready |
| Badge dot (futureReleaseEligible) | `bg-current opacity-70` of badge text | badge background | ≥ 3:1 (non-text) | futureReleaseEligible |
| Card accent border (per state) | per-state border-left-color | `glass` over parent | ≥ 3:1 (non-text) | per state |

**Expected.** Every ratio meets or exceeds the WCAG 2.1 AA minimum for body text (4.5:1) or non-text indicator (3:1).

**Severity.** High on any failing ratio; High on the badge-on-tinted-bg pair specifically (the badge is the at-a-glance signal — illegibility breaks the acceptance gate).

### S12 — Responsive layout (P0, covers U13)

**Operation.** At 375px, 768px, 1024px, 1440px, 1920px: verify the card is full-width within its parent container; `overflow-x: visible` (no horizontal scroll); body uses `flex flex-col gap-sm`; the badge stays on its own line above the headline; the explainer / outlook stay on their own lines; line-wrapping behaviour at 375px does not push the card's height into "too tall to scan" territory (max ~5–6 wrapped lines per paragraph at 375px).

**Specifically check:**

- The card's `<section>` has no `min-height` constraint; height is content-driven.
- The card's `<Card>` element has no `overflow-x` setting that would allow horizontal scroll; verify `getComputedStyle(card).overflowX === 'visible'`.
- The body's `<p>` elements wrap cleanly without orphan single-word lines; at 375px the explainer typically wraps to 4–6 lines, the outlook to 2–3 lines.
- The accent border is preserved at every viewport (4px width, full card height).
- The badge does NOT overlap the headline at any viewport (the `flex flex-col gap-sm` body layout enforces vertical rhythm).

**Expected.** Single full-width card at every viewport; no horizontal scroll; no overlap; ≥ 44px tap target for the surrounding container (although the card itself has no tap target — see S6).

**Severity.** High on any horizontal scroll or content overlap; Medium on minor line-wrap awkwardness at a single breakpoint.

### S13 — Loading skeleton parity (P0, covers I27)

**Operation.** Simulate a slow backend (PD-931 §6.5 snippet — add `await new Promise(r => setTimeout(r, 2000))` to `getProfileById`) and navigate to the profile; record the skeleton shape; verify it renders a heading skeleton + intro skeleton + Card with neutral `border-l-muted-foreground/20` left accent + badge-pill skeleton + headline skeleton + 3-line explainer skeleton + outlook skeleton; verify that when suspense resolves the layout does not shift.

**Specifically check:**

- The skeleton block sits between the hero skeleton and the Quick Action Strip skeleton. Run `document.querySelectorAll('[role="status"][aria-label="Loading profile"] > *')` to confirm child order: breadcrumb → hero → release-key skeleton → strip skeleton → recent-activity skeleton → suggested-next-actions skeleton → section stack skeleton.
- The skeleton's left accent color is `border-l-muted-foreground/20` (compute the rendered color via DevTools — should be approximately `var(--muted-foreground)` at 20% opacity).
- The skeleton's badge-pill is `h-4 w-24 rounded-pill`; the headline skeleton is `h-5 w-2/3`; 3 explainer-line skeletons (`h-3 w-full`, `h-3 w-full`, `h-3 w-1/2`); outlook skeleton (`h-3 w-2/3`).
- On suspense resolve, the skeleton's neutral accent transitions to the per-state accent **without a 4-px geometric reflow**. Use the Performance panel's "Show layout shifts" overlay to confirm the layout shift score in the card's region is ≤ 0.001 (effectively zero).

**Expected.** Skeleton + suspense-resolve transition is layout-shift-clean.

**Severity.** High on any layout shift (CLS > 0.05 in the card's region); Medium on minor skeleton-vs-live geometric mismatch (e.g. headline skeleton width slightly off).

### S14 — Banned-string sweep (P0, covers U16)

**Operation.** Run P4 on each of the 8 fixtures. Visually scan the card at each for unintended copy drift.

**Expected.** All zeros on P4. Specifically:

- Zero straight apostrophes (U+0027) in `cardText`. Every apostrophe in the card's visible copy is U+2019 (curly).
- Zero straight quote-pairs (`"…"`).
- Zero ASCII double-dashes (`--`). Every parenthetical aside uses U+2014 em-dashes.
- Zero `Coming soon` / `Not available` / `Click to` / `Tap to`.
- Zero second-person leakage (`Your records`, `Your handover`).
- Zero `transferPending`-state strings (the dedicated S9 covers this in detail).
- Zero exclamation marks. The card's tone is calm, declarative — exclamations would break the register.
- Zero emojis.

**Severity.** High on any banned-string hit.

### S15 — Server-component hydration absence (P0, covers I17)

**Operation.** Open DevTools → Sources. Look in `_next/static/chunks/app/...` for any chunk whose file header references `ReleaseKeyStatusCard`. Expected: none — the card ships no client JavaScript at v1.

**Also verify.** View-source the `/family-vault/margaret` response; grep for `ReleaseKeyStatusCard`. It should appear only inside the Flight-payload `__next_f.push([1, "..."])` lines, and specifically **not** inside a `self.__next_f.push([1, "... ModuleId ..."])` module-reference entry shaped like `"$L<id>:webpack-internal://...ReleaseKeyStatusCard"` (those are client-component references — the strip has them; the card must not, like Recent Activity and Suggested Next Actions).

**Expected.** Card content appears inline in RSC output but **not** as a client-module reference.

**Severity.** High if the card produces a client-module reference (means a rogue `"use client"` crept in).

### S15.5 — No-motion sweep (P0, covers I17 + PD-932 §3.4)

**Operation.** With the page loaded, scroll the card in and out of view; hover the badge, the headline, the card body. Verify:

1. No entrance animation on first paint.
2. No badge-dot pulse / blink / fade animation.
3. No hover transform on the card (no `translate-y`, no `scale`, no `box-shadow` change beyond the default `glass` shadow).
4. No transition on the accent border (no fade-in on state-resolve from skeleton).

Then in OS Settings, enable `prefers-reduced-motion: reduce` (Windows: Settings → Accessibility → Visual effects → Animation effects off; macOS: Settings → Accessibility → Display → Reduce motion). Reload the page and repeat the sweep.

**Expected.** Both with and without reduced-motion, the card has zero animation. The card's appearance is identical in both modes.

**Severity.** Medium on any animation appearing without reduced-motion (would break the no-motion stance); Low on a redundant `transition-none` declaration that isn't strictly needed.

### S16 — Resolver mapping table (P0, covers U14 / I20 / I21 / I22)

**Operation.** Run probe P8 in the DevTools Console.

**Expected.** All 5 cases pass:

| Input | Expected output |
|---|---|
| `{ releaseReadinessState: null }` | `'privatelyManaged'` |
| `{ releaseReadinessState: 'childManaged' }` | `'childManaged'` |
| `{ releaseReadinessState: 'futureReleaseEligible' }` | `'futureReleaseEligible'` |
| `{ releaseReadinessState: 'adultTransferPossible' }` | `'adultTransferPossible'` |
| `{ releaseReadinessState: 'independentAlready' }` | `'independentAlready'` |

The resolver is pure (no side effects); calling it 100x with the same input returns the same output. The resolver does NOT inspect any field other than `releaseReadinessState` — verify by passing a profile with only that field set:

```js
mod.resolveStatusCardState({ releaseReadinessState: 'futureReleaseEligible' })  // === 'futureReleaseEligible'
```

The resolver's TypeScript return type is `VisibleStatusCardStateId = Exclude<ReleaseKeyStatusCardStateId, "transferPending">` — verify by inspecting the module's type declarations (compile-time check via `tsc`).

**Severity.** High on any wrong mapping; High on the resolver inspecting any field beyond `releaseReadinessState`.

### S17 — Cross-state fixture neutrality (P0, covers U1 / U2 / U3)

**Operation.** For each of the 8 fixtures, navigate and confirm the heading and intro are constant — the section heading is always `Release readiness`, the intro is always `A quick read on how this profile is currently set up — and what happens next if anything changes.` (no fixture-specific interpolation; PD-932 §5.3 documents the deliberate non-interpolation stance).

**Expected.** Every fixture renders identical heading + intro strings. The differences across fixtures are scoped entirely to the `<Card>` body (badge variant + dot, headline, explainer, outlook, accent color, outlook color).

**Severity.** High on any heading / intro drift (means an accidental interpolation seam was introduced).

### S18 — `data-state` attribute parity (P0, covers I29 + I30 + ratifies PD-931 §3.4)

**Operation.** For each of the 8 fixtures, navigate; run:

```js
document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]')?.getAttribute('data-state')
```

**Expected (per fixture):**

| Fixture | Expected `data-state` |
|---|---|
| `self` | `privatelyManaged` |
| `sophia` | `futureReleaseEligible` |
| `james` | `independentAlready` |
| `margaret` | `adultTransferPossible` |
| `baby-liam` | `futureReleaseEligible` |
| `uncle-robert` | `privatelyManaged` |
| `son-ethan` | `childManaged` |
| (newly created) | `privatelyManaged` |

**Verify the attribute does NOT appear with the value `transferPending` on any fixture** (S9 covers this from the cardText angle; this scenario covers it at the attribute layer).

The `data-state` attribute is the canonical SSR-snapshot key for state assertion. Future automated tests can grep the SSR HTML for `data-state="<expected>"` without standing up a client runtime.

**Severity.** High on any wrong value; High on `data-state="transferPending"` appearing anywhere.

---

## 5. Findings template

Log each finding in the PD-930 Jira issue (or a linked doc) with:

```
Scenario: S<N> — <scenario title>
Fixture / device / browser: <e.g. Margaret / iPhone SE / Safari 17>
Severity: High | Medium | Low
Observed: <what happened>
Expected: <what PD-931 §8 invariant / PD-932 §9 AC requires>
Repro steps: <numbered>
Screen / SR capture: <link to asset>
Suspected cause: <if known>
Suggested owner: PD-933 (component code) / PD-932 (microcopy spec) / PD-931 (architecture doc) / PD-929 (a11y review pickup) / fixtures (gap)
```

Severity banding is authoritative: **High** blocks PD-928 sign-off; **Medium** ships with known-issue note; **Low** is a polish backlog entry.

---

## 6. Known limitations and moderator notes

1. **`childManaged` fixture gap (resolved by PD-929).** The original fixture set covered only 4 of 5 visible states. PD-929's audit pass landed the fix: `son-ethan` was reassigned from `release_readiness_state: "future_release_eligible"` → `"child_managed"`. The reassignment is semantically more correct (a 12-year-old son with `profile_type: "child"` is the prototypical `childManaged` shape) and reduces `futureReleaseEligible` coverage from 3 → 2 fixtures (still adequate). **Status:** closed — all 5 visible states are now exercisable end-to-end on the existing fixture set. The historical context is preserved here so future re-audits can trace the fixture authoring decision.

2. **`transferPending` is forward-declared, not active.** S9 verifies the strings authored under this state appear on **zero** rendered DOMs. PD-931 §7 Recipe A describes the activation pass when the upstream transfer/release mechanism lands. Until then: any rendering of `transferPending` strings is Severity High; the visible-state union excludes it by type (`Exclude<ReleaseKeyStatusCardStateId, "transferPending">`).

3. **v1 declarative-only is the contract, not a bug.** S6 verifies **zero** focusable descendants and **zero** Tab stops contributed by the card. S7 verifies **zero** `[hero-action]` emissions on click. Testers who have previously run PD-913 / PD-921 should note the inverted expectation — for this card, *any* interaction or emission is the regression. PD-931 §5 ADR-4 explains; PD-931 §7 Recipe B describes the future client upgrade with per-state CTAs.

4. **The card has no motion.** No mount transition, no animations, no badge-dot pulse, no hover transform, no transition on accent-border resolution. S15.5 verifies. A reduced-motion test does not change the card's visual appearance — the card is already at the reduced-motion baseline.

5. **The card has no `aria-label` on any descendant.** Unlike PD-921 / PD-919 / PD-913 which all have per-tile `aria-label` strings interpolated with `{firstName}`, the card's body uses pure semantic HTML (`<h3>` headline, `<p>` body) and lets the screen reader read the visible text directly. There is no interpolation layer; the copy is profile-agnostic (PD-932 §5.3).

6. **The card has no straight-apostrophe seam.** Unlike PD-921's documented allowance for 1 straight apostrophe in `panelText` (the intro's `{firstName}'s vault`), PD-930 enforces **zero** straight apostrophes across the entire card output. Every apostrophe is U+2019 in the source `release-key-status-card-copy.ts` and in the rendered DOM. A straight-apostrophe finding here is Severity High, not Severity Low.

7. **Dev-mode SSR content location varies.** In `npm run dev` the card's content may appear only in the Flight payload (not the inlined HTML). In `npm run build && npm run start` production mode it appears in both. Structural probes that key off `document.querySelector` run at runtime (post-hydration) and work in both modes; probes that key off raw HTML must be flexible about the content location in dev.

8. **The card coexists with the strip, the summary cards, recent-activity, and suggested-next-actions.** Findings that affect all five surfaces (e.g. global layout shift, colour-token regression, shell chrome break) are not card-specific — escalate to PD-868 (page-level QA) or PD-877 (summary cards) / PD-913 (strip) / PD-919 (recent activity) / PD-921 (suggested next actions) as appropriate.

9. **Screen-reader announcements may vary by AT idiom.** JAWS says `region` consistently; NVDA matches; VoiceOver may prepend `region` or append `, region` to the name. Variance is acceptable; the **semantic contract** (role + name + level) must hold. S10 calls out acceptable variations inline.

10. **Registry parity re-ratified.** Testers should **not** find the card in `PROFILE_SECTIONS`, `ProfileSectionNav`, or the tab rail. If they do, the card has been accidentally promoted to a registry entry — Severity High; file a rollback on PD-933.

11. **The card always renders.** Unlike conditional surfaces (e.g. an empty-state placeholder that hides when there's no data), the card has no "hidden" state at v1. Even when `releaseReadinessState` is `null`, the resolver maps to `privatelyManaged` and the card renders with that state's copy. A finding "card is hidden on fixture X" is Severity High — the resolver is total and the card is required to render.

12. **The "Authority" zone naming is internal.** Testers are not expected to surface the 6-zone narrative arc terminology (Identity / Context / Authority / Dispatch / Look-back / Direction / Detail) in user-facing copy — it's documentation-side framing only (PD-931 §5 ADR-6). The card's section heading `Release readiness` is the user-facing label.

---

## Appendices

### Appendix A — Environment matrix (quick reference)

| Axis | Primary | Secondary | Notes |
|---|---|---|---|
| Branch | `main` post-PD-933 + PD-931 merge | — | Must contain PD-932 + PD-931 docs and the loading.tsx skeleton parity follow-on. |
| Server | `npm run dev` | `npm run build && npm run start` | Prod mode inlines RSC content into HTML; dev mode may Flight-only. |
| Chrome | 124+ | Latest stable | Primary device emulation. |
| Safari | 17+ (macOS), 17+ (iOS) | — | iOS Safari is the strict-conformance target for the no-motion sweep (S15.5) and the glass + accent-border interaction (§2 known platform risks). |
| Firefox | 126+ | — | Gecko RSC-hydration cross-check. |
| Edge | 124+ | — | High-contrast-mode record. |
| NVDA | 2024.1 | — | Primary SR. |
| VoiceOver | macOS Sonoma / iOS 17 | — | Primary macOS + iOS SR. |
| JAWS | 2024 | — | Tertiary SR (informational). |
| TalkBack | Android 14 | — | Android mobile SR. |

### Appendix B — Telemetry non-emission quick-reference

```
EVENT SHAPE (what would be emitted if we upgraded to client):
  [hero-action] { action: "release-status-view-<state-id>",
                  profileId, profileType, state, at }

AT V1: NONE. The card has zero focusable descendants and zero onClick
handlers. Every click on the card body is absorbed by the document
body with no client handler attached. The enum exists for forward-compat:

  RELEASE_KEY_STATUS_CARD_ACTION_IDS = [
    "release-status-view-child-managed",
    "release-status-view-future-release-eligible",
    "release-status-view-adult-transfer-possible",
    "release-status-view-independent-already",
    "release-status-view-privately-managed",
    // "release-status-view-transfer-pending",   // forward-declared (PD-931 §5 ADR-7)
  ]

Verifier: Console probe P5 after 8 clicks on every region of the card body
         → events.length === 0.
Failure mode: any non-zero count indicates the card is now a client
component; check ReleaseKeyStatusCard.tsx for a stray "use client"
directive or an onClick prop.
```

### Appendix C — Per-state STATE_VISUAL contract (verbatim from `ReleaseKeyStatusCard.tsx`)

| State | `STATE_VISUAL[stateId].accent` | `STATE_VISUAL[stateId].outlookClass` |
|---|---|---|
| `childManaged` | `border-l-4 border-l-primary/70` | `italic text-muted-foreground` |
| `futureReleaseEligible` | `border-l-4 border-l-primary` *(saturated)* | `italic text-foreground-secondary` *(richer)* |
| `adultTransferPossible` | `border-l-4 border-l-trust/70` | `italic text-muted-foreground` |
| `independentAlready` | `border-l-4 border-l-secondary/70` | `italic text-muted-foreground` |
| `privatelyManaged` | `border-l-4 border-l-muted-foreground/40` | `italic text-muted-foreground` |

Accent token per state (documentary metadata in `RELEASE_KEY_STATUS_CARD_COPY` — does NOT drive rendering, see PD-931 §5 ADR-5):

| State | Documentary `accentToken` | Documentary `tone` | Documentary `iconHint` |
|---|---|---|---|
| `childManaged` | `info` | `transition` | `Sprout` |
| `futureReleaseEligible` | `outline` | `key-active` | `KeyRound` |
| `adultTransferPossible` | `trust` | `transition` | `UserCheck` |
| `independentAlready` | `secondary` | `self` | `User` |
| `privatelyManaged` | `muted-foreground` | `private` | `Lock` |
| `transferPending` *(forward-declared)* | `outline` | `pending` | `Hourglass` |

### Appendix D — Regression-guard mapping to PD-931 §8 invariants

| Invariant | Scenarios that exercise it |
|---|---|
| U1 — section landmark | S1, S3, S10, S17 |
| U2 — h2 text | S1, S10, S17 |
| U3 — intro verbatim, em-dash U+2014 | S1, S4, S10, S17 |
| U4 — Card with data-state | S1, S2, S18 |
| U5 — Badge variant + dot per state | S2, S5, S11 |
| U6 — h3 headline byte-for-byte | S2, S4, S10 |
| U7 — explainer paragraph byte-for-byte | S2, S4, S10 |
| U8 — outlook italic paragraph byte-for-byte | S2, S4, S10 |
| U9 — accent border + outlook color per state | S5, S11 |
| U10 — zero focusable descendants | S6 |
| U11 — zero Tab stops in card region | S6, S10 |
| U12 — zero `[hero-action]` on click | S7 |
| U13 — card always renders, full-width responsive | S2, S12 |
| U14 — resolved state matches fixture | S2, S16, S18 |
| U15 — transferPending strings absent on every fixture | S9 |
| U16 — banned-string compliance + curly apostrophes | S4, S14 |
| I17 — no `"use client"` | S7, S15, S15.5 |
| I18 — enum has 5 entries + commented `transferPending` | S7 (source-code grep) |
| I19 — union contains variant | S7 (type-system check) |
| I20 — resolver is pure | S16 |
| I21 — resolver return type excludes transferPending | S16 (compile-time check) |
| I22 — 5-cell mapping exhaustive | S16 |
| I23 — reads only releaseReadinessState | S7 (source-code grep) |
| I24 — STATE_VISUAL has 5 entries | S5 (compile-time check + runtime) |
| I25 — PROFILE_SECTIONS.length === 6 | S7 (source-code grep) |
| I26 — barrel re-exports 6 names | S7 (source-code grep); tsc build |
| I27 — loading skeleton single-card parity | S13 |
| I28 — page composition order | S8 |
| I29 — copy module re-states ReleaseReadinessState copy verbatim | S2, S4 |
| I30 — type imported, constant not imported | S15 (source-code inspection) |

### Appendix E — Verbatim copy expected-text quick-reference (from PD-932 Appendix A / `release-key-status-card-copy.ts`)

**Section (constant across all states):**

| Position | String (verbatim) |
|---|---|
| Heading | `Release readiness` |
| Intro | `A quick read on how this profile is currently set up — and what happens next if anything changes.` |

**Per-state (5 visible + 1 forward-declared):**

| State | Badge | Headline | Explainer | Outlook |
|---|---|---|---|---|
| `childManaged` | `Child managed` | `You're managing this profile.` | `You're in charge of every record, every share, and every decision on this profile while they grow. Nothing changes hands without your say-so.` | `You can pick a Release Key or plan a handover whenever the time feels right.` |
| `futureReleaseEligible` | `Release Key set` *(with dot)* | `A Release Key is set on this profile.` | `You've reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is — managed by you, with no timer running in the background.` | `When the moment feels right, you decide how the handover happens. Nothing fires on its own.` |
| `adultTransferPossible` | `Handover planned` | `You're managing this profile, with a clear path for them to take over.` | `You're in charge today, and the profile is set up so the person it belongs to can take it over when they're ready. The plan stays in the background until you act.` | `You stay in control of when and how the handover happens — change the plan or pause it any time.` |
| `independentAlready` | `Self-managed` | `This profile belongs to you.` | `You're already the one in charge. There's no one to hand it over to — the profile is yours from end to end.` | `If your situation ever changes, you can invite a trusted contact or set a Release Key from here.` |
| `privatelyManaged` | `Privately managed` | `You're privately managing this profile.` | `You're the only one with access today. Records, history, and shares all stay with you — nothing is queued for someone else.` | `You can plan a handover or set a Release Key whenever you want — for now, the profile is calm and yours.` |
| `transferPending` *(forward-declared, MUST NOT render at v1)* | `Handover in motion` *(with dot)* | `A handover is in motion on this profile.` | `Steps are happening one at a time, and nothing finalises until you confirm. You can pause or step back from the handover whenever you need.` | `Once every step is confirmed, the profile moves to the person it belongs to — until then, it's still yours.` |

Apostrophes are U+2019; em-dashes are U+2014. Every paragraph ends with a period (no em-dash-fragment endings, no question marks, no exclamations).

### Appendix F — Resolver mapping table (verbatim from `release-key-status-card-copy.ts`)

```
resolveStatusCardState({ releaseReadinessState: null })                      → 'privatelyManaged'
resolveStatusCardState({ releaseReadinessState: 'childManaged' })            → 'childManaged'
resolveStatusCardState({ releaseReadinessState: 'futureReleaseEligible' })   → 'futureReleaseEligible'
resolveStatusCardState({ releaseReadinessState: 'adultTransferPossible' })   → 'adultTransferPossible'
resolveStatusCardState({ releaseReadinessState: 'independentAlready' })      → 'independentAlready'
```

The resolver:

- Is a pure function (no side effects).
- Is total (every input maps to a defined output).
- Has return type `VisibleStatusCardStateId = Exclude<ReleaseKeyStatusCardStateId, "transferPending">` — cannot return `'transferPending'` even by mistake.
- Inspects only `profile.releaseReadinessState`; ignores every other field.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-930 | 2026-04-26 | Initial cross-device / cross-browser QA plan. Consumes PD-932 §3 / §7 / §9 acceptance gate, PD-932 Appendix A verbatim copy, and PD-931 §8 30-item invariant list as direct inputs. 18 executable scenarios (S1–S18, plus S15.5 no-motion sweep); 8 console probes (P1–P8 — adds the per-state visual probe, the zero-focusable-descendants probe, and the resolver mapping probe over PD-921's 8); 8 fixtures from `_mocks/profile-fixtures.ts` covering 4 of 5 visible states (the `childManaged` gap is documented in §6 limitation #1 with a recommended fix); 6 AT combinations; 11 load-bearing differences from PD-921 called out. Adds three card-specific scenarios that PD-921 did not carry: S5 (per-state visual treatment sweep), S9 (transferPending strings absent on every fixture), S16 (resolver mapping table); retires four PD-921 scenarios that don't apply to a declarative-only card (tile navigation, keyboard navigation, focus-visible ring, mobile snap-rail). Documents the inverted enforcement of straight apostrophes (PD-921 allows 1; PD-930 allows 0) and the no-name-interpolation stance (PD-921 has 4 `{firstName}` interpolations; PD-930 has 0). |
