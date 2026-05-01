# PD-931 — Release Key Status Card Implementation Reference

> **Parent story:** [PD-928 — Task 10.4 — Build Release Key Status Card](https://glonextech.atlassian.net/browse/PD-928) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-931 — Document Release Key Status Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-931) — operational close-out reference for what landed under PD-933 (component build + telemetry amendment + page composition + barrel re-export, absorbed the `loading.tsx` skeleton parity fix as a follow-on per the cluster pattern) and PD-932 (microcopy & guidance spec).
>
> **Companion documents:**
>
> - [`docs/usability/pd-932-release-key-status-card-copy.md`](../usability/pd-932-release-key-status-card-copy.md) — the **microcopy & guidance spec**. Authoritative source for *what* every state's badge / headline / explainer / outlook string says, *how* the upstream `ReleaseReadinessState | null` maps to the five visible card states + one forward-declared `transferPending` state, *why* the card is purely declarative at v1 (zero focusable descendants, zero CTAs, zero motion), and *which* per-state visual contract (badge variant, accent token, icon hint, tone register) the implementation must honour. Appendix A is the verbatim copy table mirrored by `release-key-status-card-copy.ts`; Appendix D is the verbatim mirror of the `hero-telemetry.ts` 9th-surface enum amendment.
> - [`docs/usability/pd-929-release-key-status-card-accessibility.md`](../usability/pd-929-release-key-status-card-accessibility.md) — the **visual clarity & accessibility audit** (forthcoming; owned by PD-929). Will ratify the heading-outline contract (`<h2>` section heading → `<h3>` per-state headline → explainer paragraph → italic outlook), color-contrast verification on the 5 per-state accent borders, the declarative-only invariant (no focusable descendants in the card body), and the "premium reads as still, not animated" stance — no entrance animation, no badge dot pulse, no hover transform.
> - [`docs/qa/pd-930-release-key-status-card-cross-device-test.md`](../qa/pd-930-release-key-status-card-cross-device-test.md) — the **verified contract** (forthcoming; owned by PD-930). Will consume PD-932 §3 (per-state visual contract), §7 (accessibility guidance), §9 (acceptance gates), and this doc's §8 (verified contract summary) as direct inputs. Each PD-930 scenario cross-references a numbered invariant from this doc's §8.
> - [`docs/architecture/pd-926-suggested-next-actions-implementation.md`](./pd-926-suggested-next-actions-implementation.md) — the **immediate structural precedent**. The Suggested Next Actions Panel is the most recent page-level surface (the 8th, this card is the 9th); PD-926 authored the pure-server-component, forward-declared-telemetry, "every-string-from-a-copy-constant" pattern that PD-933 mirrors and adapts. Several ADRs and recipes in this doc reference PD-926 as the parity anchor. The key divergence: the panel has 4 navigating tiles; this card has 0 focusable descendants — even more declarative.
> - [`docs/architecture/pd-916-recent-activity-implementation.md`](./pd-916-recent-activity-implementation.md) — the **earlier structural precedent**. The Recent Activity Panel established the forward-declared-telemetry posture before the Suggested Next Actions Panel adopted it; both the panel and this card forward-declare their telemetry enums with no v1 emitters. The key divergence: the recent-activity panel has 4 stream rows each with a single `<Link>` CTA; this card has 0 CTAs at v1.
> - [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](./pd-835-release-readiness-placeholder-design.md) — the **upstream predicate's** architecture reference. Authored the `getReleaseReadinessState(relationship, controlModel)` predicate inside `CreateProfileWizard.tsx` and the `RELEASE_READINESS_COPY` table that PD-932 §1.4 / Appendix A re-uses. ADR-1 (the derivation primitive) and ADR-4 (the declarative-only stance for the upstream placeholder) directly justify this card's pass-through state resolver (§5 ADR-1 below).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The card is composed into the shell's `sections` slot (PD-864 ADR-2) as a sibling to `ProfileSummaryCards`, `QuickActionStrip`, `RecentActivityPanel`, `SuggestedNextActionsPanel`, and the registry-driven sections; PD-867 owns the route segment, the shell, the registry, the four state files, and the data path. PD-931 picks up where PD-867 left off — the moment `page.tsx` renders `<ReleaseKeyStatusCard profile={profile} />` inside the `sections` fragment in the new "Authority" zone (§5 ADR-6 below).
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. The `sections` slot's opacity contract (the shell does not inspect its children) is what permits the card to live alongside the strip, the panels, and the registry-driven sections without shell edits.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-835 → PD-932 → PD-926 → PD-931 (this doc) → the file you are about to edit**. PD-867 explains *what the route looks like and where the card slots in*; PD-835 explains *how the upstream predicate derives `releaseReadinessState`* (the only data input the card consumes); PD-932 explains *what every state's strings say and what the per-state visual contract is*; PD-926 is the structural precedent (Suggested Next Actions Panel) you will compare against constantly; PD-931 (this doc) tells you *which file does what* and *how to extend or upgrade each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-932](https://glonextech.atlassian.net/browse/PD-932) | §1 — File inventory (consumes Appendix A verbatim) · §4.2 — Copy lookup |
| Component build (`ReleaseKeyStatusCard.tsx`) | Shipped | [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory · §2 — Request lifecycle · §3 — Component composition · §4 — Data flow |
| Microcopy module (`release-key-status-card-copy.ts`) | Shipped | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory · §4.2 — Copy lookup · §4.3 — State resolution |
| State resolver (`resolveStatusCardState`) | Shipped — **pure pass-through, no re-derivation** | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory · §4.3 — State resolution · §5 — ADR-1 |
| Telemetry extension (`hero-telemetry.ts` 9th-surface amendment) | Shipped — **forward-declared with zero emitters at v1** | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory · §2.4 — (non-)emit behaviour · §5 — ADR-7 · §7 — Recipe B |
| Page composition (`page.tsx` insertion in the "Authority" zone) | Shipped | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory · §2.1 — Page composition · §5 — ADR-6 |
| Barrel re-exports (`profile-detail/index.ts`) | Shipped | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — File inventory |
| Loading skeleton parity (`loading.tsx` single-card block) | Shipped — **landed alongside PD-931 as a parity fix** | Absorbed into [PD-933](https://glonextech.atlassian.net/browse/PD-933) follow-on | §1 — File inventory · §2.5 — Loading |
| Implementation reference (this doc) | In progress | [PD-931](https://glonextech.atlassian.net/browse/PD-931) | — |
| Cross-device QA plan | Not started | [PD-930](https://glonextech.atlassian.net/browse/PD-930) | §6 — Runbook · §7 — Extension recipes (cite future scenarios as regression guards) |
| Visual clarity & accessibility audit | Not started | [PD-929](https://glonextech.atlassian.net/browse/PD-929) | §5 ADRs · §8 — Verified contract · §9 — Known limitations |
| `transferPending` activation (visible union widens, render guard relaxes) | Deferred — pending upstream transfer/release mechanism ticket | — | §5 — ADR-3 · §7 — Recipe A · §9 — Known limitations |
| Per-state CTAs (flips to client component, retrofits the 5 forward-declared telemetry ids) | Deferred — pending authority-workflow surfaces | — | §5 — ADR-4 · §7 — Recipe B · §9 — Known limitations |
| Split `childManaged` into `childManaged` + `dependentManaged` (upstream predicate change) | Deferred — pending product call on dependent-vs-child distinction | — | §5 — ADR-5 · §7 — Recipe C · §9 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands | — | §7 — Recipe B (coupled) · §9 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build next. New design decisions belong in a new usability spec; microcopy belongs in PD-932 §3 + Appendix A; QA scenarios belong in PD-930.

---

## §1 — File inventory (PD-928 cluster diff)

Every file that exists in service of the Release Key Status Card as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and the **spec section** that ratifies it.

### 1.1 Card UI layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `ReleaseKeyStatusCard.tsx` | New | PD-933 | **Server component**. Renders the `<section aria-labelledby>` landmark with a visible `<h2>` heading + intro paragraph, and a `<Card>` body containing the per-state Badge + `<h3>` headline + explainer paragraph + italic outlook line. No `"use client"` directive; no state; no effects; no `<button>` / `<a>` / `<Link>` inside the card body. Per-state visual treatment (accent left-border + outlook emphasis) drives off the `STATE_VISUAL` map keyed by `VisibleStatusCardStateId`. The `data-state` attribute on the card surfaces the resolved state id for QA snapshots and future analytics. | PD-932 §3 (visual contract), §3.4 (declarative-only), §3.5 (premium-feel signature state), §4 (placement), §6.4 (no re-derivation); PD-835 ADR-4 (declarative-only stance) |
| `release-key-status-card-copy.ts` | New | PD-933 | Single source of truth for every string rendered by the card — `section.heading`, `section.intro`, and for each of the 6 states (5 visible + 1 forward-declared): `badge`, `badgeVariant`, optional `badgeDot`, `headline`, `explainer`, `outlook`, `iconHint`, `tone`, `accentToken`, optional `mode: "forward-declared"`. `as const` locks the literal types and produces the `ReleaseKeyStatusCardStateId` (6-member) and `VisibleStatusCardStateId` (5-member, excludes `transferPending` by type) unions. Also exports the pure pass-through `resolveStatusCardState(profile)` resolver. | PD-932 Appendix A (verbatim copy mirror), §3 (per-state visual contract), §6.4 (resolver contract) |
| `index.ts` | Amended | PD-933 | Barrel re-exports for `ReleaseKeyStatusCard` (default), `RELEASE_KEY_STATUS_CARD_COPY`, `resolveStatusCardState`, `type ReleaseKeyStatusCardCopy`, `type ReleaseKeyStatusCardStateId`, and `type VisibleStatusCardStateId`. Alphabetical clustering preserved (placed between the `recent-activity-handlers` block and the `SuggestedNextActionsPanel` block). | n/a — mechanical |

### 1.2 Telemetry layer — `src/lib/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `hero-telemetry.ts` | Amended | PD-933 | Adds the **9th** closed-enum `RELEASE_KEY_STATUS_CARD_ACTION_IDS` (5 ids: `release-status-view-child-managed`, `release-status-view-future-release-eligible`, `release-status-view-adult-transfer-possible`, `release-status-view-independent-already`, `release-status-view-privately-managed`) and the sibling `ReleaseKeyStatusCardActionId` type, and widens `ProfileDetailActionId` to include the new member. The `release-status-view-transfer-pending` id is forward-declared as a commented-out tuple member — uncomment when the upstream `transferPending` mechanism lands (Recipe A). **No runtime emitters at v1** — the card has zero focusable descendants and zero `onClick` handlers. Call sites are forward-declared for the future client upgrade (Recipe B). The widened union is consumed unchanged by `trackHeroAction(action, context)`; every prior call site at every prior surface stays the shape it was. | PD-932 §8.2 (forward-declared posture), Appendix D (verbatim amendment); PD-932 §9 gate 3 (no `[hero-action]` lines on render or interaction at v1) |

### 1.3 Page composition layer — `src/app/(protected)/family-vault/[profileId]/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `page.tsx` | Amended | PD-933 | Imports `ReleaseKeyStatusCard` from the barrel; renders it inside the `sections` fragment **between** `<ProfileSummaryCards />` and `<QuickActionStrip />` — claiming the new "Authority" zone in the 6-zone narrative arc (Identity → Context → **Authority** → Dispatch → Look-back → Direction → Detail). Composition order top-down: Hero → SummaryCards → **ReleaseKeyStatusCard** → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections. One import line + one element line added; no other changes. | PD-932 §4 (placement); §5 ADR-6 below |
| `loading.tsx` | Amended | PD-933 follow-on | Adds a single-card skeleton block mirroring the live card's anatomy: heading skeleton + intro skeleton + Card with badge-pill skeleton + headline skeleton + 3-line explainer skeleton + outlook skeleton. Sits between the (forthcoming) Profile Summary Cards skeleton position and the existing Quick Action Strip skeleton, mirroring the live page composition. Uses a neutral `border-l-4 border-l-muted-foreground/20` accent so the skeleton's geometric footprint matches the live card's accent border without committing to a state-specific accent (the resolved state isn't known until the page resolves). | n/a — mechanical mirror of the live card's anatomy |

### 1.4 Inherited / shared dependencies (no edits — read-only usage)

| File | Role to the card |
|---|---|
| `src/components/family-vault/release-readiness-copy.ts` | Exports the `ReleaseReadinessState` type (4-member union: `childManaged \| futureReleaseEligible \| adultTransferPossible \| independentAlready`) that the card-internal `ReleaseKeyStatusCardStateId` extends with `privatelyManaged` and `transferPending`. The card does **not** import the live `RELEASE_READINESS_COPY` constant — copy is re-stated in `release-key-status-card-copy.ts` for self-contained single-import convenience. PD-930's microcopy-parity scenario will assert byte-for-byte equivalence between the section-heading / intro pair shared by both surfaces. |
| `src/components/family-vault/CreateProfileWizard.tsx` | Hosts the upstream `getReleaseReadinessState(relationship, controlModel)` predicate that produces the `releaseReadinessState` field on `DetailProfile`. The card never re-runs this predicate — it consumes the pre-resolved value off the prop. PD-835 §3 (24-cell exhaustiveness table) is the source of truth for predicate behaviour. |
| `src/components/ui/Card.tsx` | `<Card>` + `<CardContent>` — the glass-surfaced wrapper around the per-state body. The card's `forwardRef` className composition lets the per-state accent border (e.g. `border-l-4 border-l-primary`) compose with the default `glass rounded-card shadow-sm`. |
| `src/components/ui/Badge.tsx` | `<Badge>` with the `cva` variants `info \| outline \| trust \| secondary` (4 of the 8 available variants used by this card; the other 4 — `success`, `warning`, `error`, `staging` — remain available for future states). The `dot?: boolean` prop drives the live-signal indicator on `futureReleaseEligible` (and on the forward-declared `transferPending`). |
| `src/lib/profile-detail/types.ts` | `DetailProfile` shape — the card's sole prop. Reads only `profile.releaseReadinessState` at v1; the resolver does not inspect any other field. |
| `src/lib/utils.ts` | `cn(...)` — classname merge used by the card's per-state accent composition. |

### 1.5 Files explicitly **not** touched

| File | Why |
|---|---|
| `src/components/profile-detail/section-registry.ts` | The card is **not** a registry entry. The registry-length-parity invariant (PD-855 §F §8) remains at N=6. |
| `src/components/profile-detail/ProfileSectionNav.tsx` | The card has no nav slot; it is a page-level status surface, not a section. |
| `src/components/profile-detail/ProfileHero.tsx` + `ProfileHeroQuickActions.tsx` | Hero cluster untouched. The hero's identity emphasis is intentionally complementary to the card's authority emphasis — see §5 ADR-6. |
| `src/components/profile-detail/QuickActionStrip.tsx`, `RecentActivityPanel.tsx`, `SuggestedNextActionsPanel.tsx` | Sibling page-level surfaces. Their composition order in `page.tsx` shifted by one slot when the card was inserted in the new "Authority" zone, but their internals are untouched. |
| `src/components/family-vault/release-readiness-copy.ts` | `RELEASE_READINESS_COPY` is consumed structurally (the type is re-exported through the card's copy module) but the constant itself is intentionally re-stated in `release-key-status-card-copy.ts` for self-contained single-import — see §5 ADR-8. |
| `src/components/family-vault/CreateProfileWizard.tsx` | The upstream predicate is the source of truth (§5 ADR-1); the card never re-derives. |
| `src/lib/profile-detail/types.ts` | No new `DetailProfile` field needed; the card reads only `releaseReadinessState`, which already existed. |
| `src/lib/api/_mocks/profile-fixtures.ts` | The card does not branch on fixture-specific data — only on `releaseReadinessState`, which the existing fixtures already populate via the upstream predicate. PD-930 will exercise all four predicate-positive states (childManaged, futureReleaseEligible, adultTransferPossible, independentAlready) and the predicate-null case (privatelyManaged) on the existing fixture set without new fixture authoring. |
| `src/lib/dto/profile.ts` + `src/lib/mappers/profile.ts` | No DTO or mapper changes. `releaseReadinessState` is already mapped from the DTO. |

---

## §2 — Request lifecycle

### 2.1 Route resolution + page composition (PD-864 §4 / PD-867 §2)

1. A browser navigates to `/family-vault/:profileId`.
2. Next.js App Router resolves the dynamic segment; `page.tsx` (server component) runs.
3. The page awaits `params`, fetches `ProfileDto` via `getProfileById(profileId)`, calls `notFound()` if null, otherwise maps DTO → `DetailProfile`.
4. `<ProfileDetailShell>` is rendered with `hero`, `nav`, and `sections` slots.
5. The `sections` slot is a React fragment that renders, in order:
    * `<ProfileSummaryCards profile={profile} />` (client component — hydrates).
    * **`<ReleaseKeyStatusCard profile={profile} />` (server component — flattened into the RSC payload at SSR).**
    * `<QuickActionStrip profile={profile} />` (client component — hydrates).
    * `<RecentActivityPanel profile={profile} />` (server component — flattened into the RSC payload at SSR).
    * `<SuggestedNextActionsPanel profile={profile} />` (server component — flattened into the RSC payload at SSR).
    * `{sections.map(…)}` — 6 server-component sections from the registry.

The shell does not know or care which children are client vs. server — it simply renders the fragment. The `sections` slot is opaque to the shell (PD-864 ADR-2). The card sits below the at-a-glance current-state summary (Profile Summary Cards) and above the workflow-dispatch surface (Quick Action Strip) — the third vertical zone "Authority" in the page's 6-zone narrative arc per PD-932 §4.

### 2.2 No client hydration (for this card)

Like the Recent Activity Panel (PD-916 §2.2) and the Suggested Next Actions Panel (PD-926 §2.2), and unlike the Quick Action Strip (PD-912 §2.2), the Release Key Status Card emits no client code. There is no `"use client"` directive in `ReleaseKeyStatusCard.tsx`, no `useState`, no `useRef`, no `useEffect`, no `onClick`, no `onFocus`, no `onMouseEnter`. There is no `<Link>` inside the card body — even the `next/link` import is absent.

Consequence for the RSC payload (Next.js App Router dev mode):

* The Flight payload emits the resolved `<section>`, `<h2>`, intro `<p>`, `<Card>`, `<CardContent>`, `<Badge>`, `<h3>` headline, explainer `<p>`, and outlook `<p>` element descriptors as inline server-component output. Strings are pre-interpolated; no client-side substitution occurs.
* The `data-state` attribute on the card surfaces the resolved state id for SSR snapshot tests and PD-930 SSR probes (the card's HTML can be searched for `data-state="futureReleaseEligible"` etc. without any client-runtime cooperation).
* PD-930's SSR probe will assert the card's content appears in both the `__next_f.push(...)` RSC payload *and* (in a production build) in the inlined HTML body. In dev mode, content often appears only in the Flight payload with client-component hydration placeholders for sibling surfaces — this is expected and documented in PD-930's pre-test setup.

### 2.3 Initial render output (per visible state)

At peak stability, the card's DOM for the `futureReleaseEligible` state (the signature state per PD-932 §3.5) is:

```html
<section aria-labelledby="release-key-status-heading" class="flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <h2 id="release-key-status-heading" class="text-base font-bold text-foreground sm:text-lg">
      Release readiness
    </h2>
    <p class="text-sm text-foreground-secondary">
      A quick read on how this profile is currently set up — and what happens next if anything changes.
    </p>
  </div>
  <div data-state="futureReleaseEligible"
       class="glass rounded-card shadow-sm border-l-4 border-l-primary">
    <div class="p-md flex flex-col gap-sm">
      <div>
        <span class="inline-flex items-center gap-xs rounded-pill border px-sm py-xs text-[10px] font-bold uppercase tracking-wider border-border bg-transparent text-foreground-secondary">
          <span class="h-1.5 w-1.5 rounded-full bg-current opacity-70"></span>
          Release Key set
        </span>
      </div>
      <h3 class="text-base font-semibold text-foreground sm:text-lg">
        A Release Key is set on this profile.
      </h3>
      <p class="text-sm leading-relaxed text-foreground-secondary">
        You've reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is — managed by you, with no timer running in the background.
      </p>
      <p class="text-xs leading-relaxed italic text-foreground-secondary">
        When the moment feels right, you decide how the handover happens. Nothing fires on its own.
      </p>
    </div>
  </div>
</section>
```

Per-state divergences (only the lines that change):

| State | `data-state` | Card border (left accent) | Badge (variant + optional dot) | Outlook line color |
|---|---|---|---|---|
| `childManaged` | `childManaged` | `border-l-primary/70` | `info` (no dot) | `text-muted-foreground` |
| `futureReleaseEligible` | `futureReleaseEligible` | `border-l-primary` | `outline` + dot | `text-foreground-secondary` *(signature state)* |
| `adultTransferPossible` | `adultTransferPossible` | `border-l-trust/70` | `trust` (no dot) | `text-muted-foreground` |
| `independentAlready` | `independentAlready` | `border-l-secondary/70` | `secondary` (no dot) | `text-muted-foreground` |
| `privatelyManaged` | `privatelyManaged` | `border-l-muted-foreground/40` | `outline` (no dot) | `text-muted-foreground` |

The `transferPending` row is absent — its `data-state` value cannot appear in any rendered DOM at v1 because the visible-state union excludes it by type (§5 ADR-3).

### 2.4 Click-to-(non-)emit lifecycle

At v1, the card emits **no** telemetry. There is no user interaction that produces a side effect on the card itself. A user clicking anywhere inside the card body:

1. Clicks the `<section>`, the `<h2>`, the `<p>` intro, the `<Card>`, the `<Badge>`, the `<h3>` headline, the explainer `<p>`, or the outlook `<p>` — none of which carry an `onClick` handler.
2. No `console.info("[hero-action]", …)` breadcrumb is emitted (no `onClick` handler exists).
3. No focus moves into the card (zero focusable descendants — the card body contains no `<button>`, `<a>`, `<Link>`, `<input>`, or `tabindex`-bearing element).

**Deliberate non-stance.** PD-932 §3.4 and §8.2 explicitly list: no impression emission, no scroll-depth, no hover ingress, no dwell time, no tap emission at v1. The `RELEASE_KEY_STATUS_CARD_ACTION_IDS` enum exists as a closed tuple in `hero-telemetry.ts` (5 ids) so:

* PD-930 has a stable schema to assert against ("clicking anywhere in the card body must NOT emit `[hero-action]`").
* The future client upgrade (Recipe B) lands the five `trackHeroAction(...)` call sites in one pass with no enum churn.
* Analytics dashboards can pre-register the dimension before any data flows, avoiding a schema scramble when emission goes live.

The `release-status-view-transfer-pending` id is commented out in the enum tuple — PD-930's regression scenario will assert it does NOT appear in the union at v1 (an accidental uncomment would widen the union and silently allow `transferPending` to render via Recipe A's pathway without its other invariants in place). When Recipe A lands, the comment is removed and the union widens by one; PD-930's scenario flips polarity.

### 2.5 Suspense fallback (`loading.tsx`)

When `getProfileById()` is awaiting, Next.js renders the segment-level `loading.tsx`. The card's skeleton block sits between the (forthcoming) Profile Summary Cards skeleton and the Quick Action Strip skeleton, matching the live page composition:

```html
<div class="mb-lg flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <Skeleton class="h-5 w-44" />      <!-- "Release readiness" heading -->
    <Skeleton class="h-3 w-72" />      <!-- intro -->
  </div>
  <Card class="border-l-4 border-l-muted-foreground/20">
    <CardContent class="flex flex-col gap-sm">
      <Skeleton class="h-4 w-24 rounded-pill" />      <!-- badge pill -->
      <Skeleton class="h-5 w-2/3" />                  <!-- h3 headline -->
      <div class="flex flex-col gap-tight">
        <Skeleton class="h-3 w-full" />               <!-- explainer line 1 -->
        <Skeleton class="h-3 w-full" />               <!-- explainer line 2 -->
        <Skeleton class="h-3 w-1/2" />                <!-- explainer line 3 -->
      </div>
      <Skeleton class="h-3 w-2/3" />                  <!-- outlook -->
    </CardContent>
  </Card>
</div>
```

The neutral `border-l-muted-foreground/20` accent matches the live card's 4-px geometric footprint without committing to a state-specific accent — the resolved state isn't known until the page resolves, and a state-specific accent would cause a flash on suspense resolution. The skeleton's badge-pill width (`w-24`) approximates the longest visible badge label (`Privately managed`, 17 chars) so the badge slot doesn't reflow on resolution; the headline width (`w-2/3`) matches the longest visible headline (`You're managing this profile, with a clear path for them to take over.` — wraps to 2 lines on most viewports).

---

## §3 — Component composition

### 3.1 React tree

```
<ReleaseKeyStatusCard profile={profile}>            (server component; default export)
└─ <section aria-labelledby="release-key-status-heading">
   ├─ <div> (heading cluster)
   │  ├─ <h2 id="release-key-status-heading">       Release readiness
   │  └─ <p>                                         A quick read on how this profile is…
   └─ <Card data-state={stateId} className={visual.accent}>
      └─ <CardContent>
         ├─ <div>                                    (badge wrapper)
         │  └─ <Badge variant={badgeVariant} dot={badgeDot}>
         │     └─ {state.badge}
         ├─ <h3>                                     {state.headline}
         ├─ <p>                                      {state.explainer}
         └─ <p className={cn("italic", visual.outlookClass)}>
            └─ {state.outlook}
```

### 3.2 No local sub-components

Unlike the Suggested Next Actions Panel (which extracts a `NextActionTile`) and the Recent Activity Panel (which extracts a `StreamRow`), the Release Key Status Card has no extracted sub-component. The card body renders a flat sequence of `<div>` / `<h3>` / `<p>` elements, all in service of a single state. Extraction would either:

* Split the per-state visual contract across two files (the badge-variant lookup, the accent-border binding, the outlook-class binding all need to co-locate to read cleanly).
* Introduce a prop-drilling layer that adds nothing (every sub-element reads from the same `state` object).

The component is intentionally "flat" — it mirrors the spec's per-state table structure (PD-932 Appendix A) one-to-one in JSX, which makes microcopy-parity verification by inspection trivial.

### 3.3 Module-level constants

One `cn(...)`-composed map is defined at module scope:

* `STATE_VISUAL: Record<VisibleStatusCardStateId, { accent: string; outlookClass: string }>` — the per-state visual lookup. Five entries (one per visible state); accessed once per render via `STATE_VISUAL[stateId]`. Keyed by state id (not `accentToken` from the copy constant) — see §5 ADR-5 for the rationale.

Plus one type alias:

* `type BadgeVariant = ComponentProps<typeof Badge>["variant"]` — narrows the copy constant's `badgeVariant` literal to the Badge component's expected union for the JSX prop pass.

None of them use `useMemo`. The map is referenced as a static identifier — no render-time recomputation.

### 3.4 Per-state property reads

The component reads from the resolved `state` object:

| Field | Read shape | Notes |
|---|---|---|
| `state.badge` | direct | renders inside the `<Badge>` element |
| `state.badgeVariant` | cast to `BadgeVariant` | narrows `"info" \| "outline" \| "trust" \| "secondary"` to the cva union |
| `state.badgeDot` | `"badgeDot" in state && state.badgeDot === true` | optional field — only `futureReleaseEligible` has it among the visible states; the `in` check is type-safe across the discriminated union |
| `state.headline` | direct | renders inside the `<h3>` element |
| `state.explainer` | direct | renders inside the explainer `<p>` element |
| `state.outlook` | direct | renders inside the outlook `<p>` element |
| `state.iconHint` | **not read at v1** | the leading-icon slot was deliberately deferred per PD-932 §3.4 — a future visual-pass may add a per-state icon |
| `state.tone` | **not read at v1** | tone register is documentary metadata for the copywriter; the implementation drives off `STATE_VISUAL` instead |
| `state.accentToken` | **not read at v1** | accent-token is documentary metadata; the implementation drives off `STATE_VISUAL` keyed by state id (§5 ADR-5) |
| `state.mode` | **forward-declared on `transferPending` only** | not present on visible states; the type-level exclusion of `transferPending` from `VisibleStatusCardStateId` prevents this branch from being reached |

The `iconHint` / `tone` / `accentToken` / `mode` fields are deliberately documentary — they let the copy module describe intent without binding the implementation, and let the implementation evolve its rendering choices without touching the copy. This is the layered-spec pattern from PD-932 §3.

---

## §4 — Data flow

### 4.1 Prop shape

```tsx
interface ReleaseKeyStatusCardProps {
  profile: DetailProfile;
}
```

The card reads only `profile.releaseReadinessState` at v1. `profile.id`, `profile.firstName`, `profile.profileType`, `profile.relationship`, `profile.controlModel`, and every other `DetailProfile` field is **not** consumed. The card is name-blind and id-blind by design — the strings are profile-agnostic ("You're managing this profile" not "You're managing Margaret's profile"); the copy doesn't need a `firstName` interpolation pass.

### 4.2 Copy lookup (static, module-level)

`RELEASE_KEY_STATUS_CARD_COPY` is imported at module scope:

```ts
import {
  RELEASE_KEY_STATUS_CARD_COPY,
  resolveStatusCardState,
  type VisibleStatusCardStateId,
} from "./release-key-status-card-copy";
```

Two top-level fields are read verbatim (`section.heading`, `section.intro`); the `states` field is indexed by the resolved state id:

* `section.heading` — read verbatim (`"Release readiness"`).
* `section.intro` — read verbatim (no interpolation; em-dash is U+2014, not `--`).
* `states[stateId].badge`, `.headline`, `.explainer`, `.outlook` — read verbatim per resolved state.
* `states[stateId].badgeVariant`, `.badgeDot` — passed to `<Badge>` as props.

The state lookup is a single-index access; no `.find(...)` traversal because the lookup key is the type-narrowed `VisibleStatusCardStateId`. Adding a new visible state without adding a corresponding `STATE_VISUAL` entry is a TypeScript error.

### 4.3 State resolution (the resolver contract)

The resolver is a pure pass-through:

```ts
export function resolveStatusCardState(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): VisibleStatusCardStateId {
  if (profile.releaseReadinessState === null) return "privatelyManaged";
  return profile.releaseReadinessState;
}
```

Three contractual properties:

1. **No re-derivation.** The resolver does not inspect `profile.relationship`, `profile.controlModel`, or any other field. The upstream `getReleaseReadinessState(relationship, controlModel)` predicate inside `CreateProfileWizard.tsx` is the **only** site that derives the state; the resolver routes the pre-resolved value to a render-able state id. This is the single-source-of-truth invariant from PD-835 ADR-1, ratified by PD-932 §6.4.
2. **Total over the input domain.** Every `DetailProfile.releaseReadinessState` value (the 4-member union or `null`) maps to exactly one `VisibleStatusCardStateId` value. No throws, no `undefined` returns, no fallback strings. The card always renders.
3. **Type-gated against `transferPending`.** The return type `VisibleStatusCardStateId` excludes `transferPending` by construction (`Exclude<ReleaseKeyStatusCardStateId, "transferPending">`). The resolver cannot return `transferPending` even by mistake — a future PR that wants to surface the forward-declared state must widen the return type, which is a deliberate API change.

The resolver is exported from the barrel for testability — PD-930 will import it directly to assert the 5-cell mapping table on synthetic `releaseReadinessState` inputs without standing up a full `DetailProfile`.

### 4.4 No telemetry context; no emit

The card does **not** build a `telemetryContext` object. It does **not** import `trackHeroAction` or `ReleaseKeyStatusCardActionId`. The card body has zero `onClick` handlers, zero focusable descendants, zero hover handlers.

When the future client upgrade lands (Recipe B), the file gains a `"use client"` directive at the top and grows per-state CTA buttons (or per-state `<Link>` deep-links) that emit `trackHeroAction("release-status-view-…", { profileId: profile.id, profileType: profile.profileType, state: stateId })`. The 5 enum entries pre-exist; adding the 6th (`transferPending`) is gated on Recipe A.

### 4.5 No state, no effects

There are no `useState`, `useRef`, `useEffect`, `useCallback`, or `useMemo` hooks in the card. Re-render cost is a static function of the prop shape (one resolver call + one map lookup + four direct property reads + one `in`-check). A new `profile` prop triggers a fresh render; identity equality is not checked because the parent page is itself a server component that only re-renders on route change.

---

## §5 — Load-bearing ADRs

Eight architectural decisions that define the card's v1 shape. Each one is named so future PRs can reference the constraint they're about to weaken.

### ADR-1 — Pure pass-through state resolver (no re-derivation)

**Decision.** `resolveStatusCardState(profile)` reads `profile.releaseReadinessState` and routes it to a `VisibleStatusCardStateId`. It does **not** re-run `getReleaseReadinessState(relationship, controlModel)` on the card side.

**Why.**

* **Single source of truth.** PD-835 ADR-1 established the upstream predicate as the canonical derivation. PD-932 §6.4 re-affirms: "the card never re-derives." Any drift between two derivation sites would surface as conflicting state visibility at different page surfaces (e.g. the wizard's release-readiness placeholder and this card disagreeing).
* **24-cell exhaustiveness ownership.** PD-835 §3 documents the 24-cell `relationship × controlModel` table that the upstream predicate covers. Maintaining a parallel table on the card side would require dual-edits on every future predicate change (e.g. when `transferPending` lands, when `dependentManaged` splits from `childManaged`).
* **Test surface.** The resolver's inputs are a 5-cell domain (`null` plus the 4-member `ReleaseReadinessState` union). PD-930 can assert the mapping with 5 unit-style assertions; re-derivation would have the resolver consume a 24-cell domain and require fixture-based scenarios.
* **Forward compatibility.** When Recipe A activates `transferPending`, the upstream predicate widens its output union; the resolver simply forwards the new value (after the `VisibleStatusCardStateId` union widens). No card-side logic changes.

**Mirrors.** PD-835 ADR-1 (the upstream derivation primitive); PD-916 §4.4 (Recent Activity Panel — pure consumer, no re-derivation of recency state).

**Diverges from.** None — every page-level surface that consumes a derived state field has followed this pattern since PD-872 (hero).

### ADR-2 — Closed prop surface

```tsx
interface ReleaseKeyStatusCardProps {
  profile: DetailProfile;
}
```

No registry dependency, no page-layout assumptions, no shell handles, no state-visibility overrides, no custom badge variants, no theme props. The card is drop-in reusable under any scaffold that can supply a `DetailProfile`-shaped object.

**Why.** Same four reasons as PD-926 ADR-2: uniform reusability, zero API surface to version, single integration path for telemetry, future-proofing without breakage. A new visible state (Recipe A or C) is a one-line addition to the copy + `STATE_VISUAL` map + telemetry enum — no prop-shape change needed.

### ADR-3 — Forward-declared `transferPending` excluded from visible union by type

**Decision.** The card-internal state union has 6 members (`childManaged \| futureReleaseEligible \| adultTransferPossible \| independentAlready \| privatelyManaged \| transferPending`). The resolver's return type is the narrower `VisibleStatusCardStateId = Exclude<ReleaseKeyStatusCardStateId, "transferPending">` (5 members). The card cannot render `transferPending` at v1 because it cannot receive it.

**Why.**

* **Render-gate at the type level, not the runtime level.** A runtime `if (state === "transferPending") return null` guard would let the state into the render path, which means the copy module's `transferPending` entry must be kept render-safe (no broken interpolations, no missing fields). Type-level exclusion catches the gate at the API boundary — the rendered state is provably never `transferPending`.
* **Forward-declared copy stays accurate.** PD-932 Appendix A includes `transferPending` with full copy + visual contract. The `mode: "forward-declared"` marker on the copy entry is documentary; the type-level exclusion is the enforcement mechanism. Both layers agree on the gate without needing a runtime check.
* **Activation is a deliberate API change.** Recipe A removes `Exclude<…, "transferPending">` from the resolver's return type. This is a one-line edit, but it's a typed change — every consumer of `VisibleStatusCardStateId` (including `STATE_VISUAL` and the per-state JSX) must add the new member, which is exactly the safety net we want.
* **Telemetry parity.** The 5 forward-declared visible-state telemetry ids exist in `RELEASE_KEY_STATUS_CARD_ACTION_IDS` at v1; the 6th (`release-status-view-transfer-pending`) is commented out. Recipe A uncomments it in the same edit pass — no schema scramble.

### ADR-4 — Declarative-only at v1 (zero focusable descendants, zero CTAs, zero motion)

**Decision.** The card body contains no `<button>`, `<a>`, `<Link>`, `<input>`, or any other focusable element. There is no `onClick`, `onFocus`, `onMouseEnter`, or `onChange`. No CSS animation, no transition on the badge dot, no entrance fade.

**Why.**

* **Premium reads as still, not animated.** PD-932 §3.5 and §7 establish the "premium-feel" register: stillness, restraint, paragraph-shaped narrative. A pulsing dot on `futureReleaseEligible` would read as anxiety; a fade-in on first paint would read as theatre. The signature state earns its premium accent via *saturation*, not motion.
* **Tab order on the page is unchanged.** PD-933's a11y review (PD-929) will confirm that inserting the card between Profile Summary Cards and Quick Action Strip does not add any tab stops. The card is "transparent to keyboard users" — a screen-reader user encounters it as a region with a heading + paragraph content, then continues to the strip.
* **No client boundary.** Zero handlers means no `"use client"` directive, which means no client bundle growth (the card's JSX is ~80 lines of pure server-component output).
* **Future-proofs the upgrade.** When per-state CTAs land (Recipe B), the file flips to `"use client"` and the existing forward-declared telemetry enum activates without schema churn. The v1 declarative posture is the explicit launch state, not a degenerate fallback.

**Mirrors.** PD-835 ADR-4 (the wizard's release-readiness placeholder — same declarative-only stance for the same conceptual model).

**Diverges from.** PD-916 ADR-1 / PD-926 ADR-1 (the recent-activity and suggested-next-actions panels are server components with `<Link>` CTAs in their tile bodies — the panels are *navigation* surfaces; this card is a *status* surface).

### ADR-5 — `STATE_VISUAL` map keyed by state id, not by `accentToken`

**Decision.** The per-state visual lookup is `Record<VisibleStatusCardStateId, { accent: string; outlookClass: string }>`. It is **not** keyed by `accentToken` (the copy module's documentary field) even though every accent token currently maps to a unique visible state.

**Why.**

* **Layer separation.** The copy module owns *intent* (`accentToken: "outline"` means "use the outline accent register"); the implementation owns *rendering* (`accent: "border-l-4 border-l-primary"`). Either layer can evolve without touching the other.
* **Per-state divergence is allowed.** Two states could share an `accentToken` ("outline" in the copy intent space) but render with different saturations (`futureReleaseEligible` saturated, `privatelyManaged` muted). At v1, that's exactly the case: both `futureReleaseEligible` and `privatelyManaged` declare `accentToken: "outline"` in PD-932 Appendix A, but they render with `border-l-primary` and `border-l-muted-foreground/40` respectively. A single accent-token-keyed map could not express that.
* **The copy module's `accentToken` is documentary, not prescriptive.** PD-932 §3.3 states: "the `accentToken` field is documentary metadata for the copywriter; the implementation drives off the state id." This ADR ratifies that contract.
* **Adding a new state is type-safe.** A new visible state requires adding an entry to `STATE_VISUAL` (the lookup is `Record<VisibleStatusCardStateId, …>`), which is a TypeScript error if forgotten.

**Diverges from.** PD-926 §3.4 (`TILE_ICONS` is keyed by tile id, the same pattern; the panel's per-tile icon mapping was authored under the same principle without an explicit ADR). This ADR makes the principle explicit because the card has *two* documentary fields (`accentToken` and `tone`) that could plausibly key the visual lookup, and the choice to ignore both in favour of the state id needs a reference point.

### ADR-6 — Page placement: the new "Authority" zone (between SummaryCards and QuickActionStrip)

**Decision.** `<ReleaseKeyStatusCard>` is composed into `page.tsx`'s `sections` slot **between** `<ProfileSummaryCards>` and `<QuickActionStrip>`. Composition order top-down: Hero → SummaryCards → **ReleaseKeyStatusCard** → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections.

**Why.**

* **Six-zone narrative arc.** The page reads as Identity (Hero) → Context (SummaryCards) → **Authority** (this card) → Dispatch (Strip) → Look-back (RecentActivity) → Direction (SuggestedNextActions) → Detail (sections). Every zone answers a different user question:
  * Identity: "Who is this profile?"
  * Context: "What's the current shape of their care?"
  * **Authority: "Who controls this profile, and what's possible later?"**
  * Dispatch: "What can I do right now?"
  * Look-back: "What's happened lately?"
  * Direction: "What should I do next?"
  * Detail: "What's the full record?"
* **Authority precedes Dispatch.** The user's mental model needs to know "who's in control" before being shown action affordances. A user looking at a child's profile sees the Authority card first ("You're managing this profile"), then the strip's actions read as their actions to take. Reversing the order would frame Dispatch first ("Add health event…") and let Authority arrive as an afterthought.
* **Below SummaryCards.** The summary cards establish *current shape* (records counts, recent activity counts, sharing counts). Authority then qualifies that shape ("…and you control it"). Above the cards, the card would compete with the hero for the at-a-glance pole; below them, it grounds the cards' counts in a control story.
* **Above QuickActionStrip.** The strip's actions (manage profile, add health event, share, request records, upload) are all authority-bearing — the user must have the right to perform each one. The Authority card reads as the implicit precondition that makes the strip's actions legitimate.

**Acceptance-gate impact.** PD-932 §4 lists the placement as a load-bearing item. PD-930's responsive-layout scenarios will exercise the composition order on mobile / tablet / desktop and assert the card sits between SummaryCards and QuickActionStrip on every viewport.

### ADR-7 — Forward-declared telemetry enum (Shape B, 9th application)

`hero-telemetry.ts` now hosts **9** closed enums, one per surface. `RELEASE_KEY_STATUS_CARD_ACTION_IDS` is the 9th (after `HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`, `HEALTH_BASICS_ACTION_IDS`, `SECTION_NAV_ACTION_IDS`, `QUICK_ACTION_STRIP_ACTION_IDS`, `RECENT_ACTIVITY_ACTION_IDS`, `SUGGESTED_NEXT_ACTIONS_ACTION_IDS`).

**Precedent chain.** PD-872 (hero) → PD-876 (summary) → PD-883 (personal info) → PD-887 (health basics) → PD-896 (section nav) → PD-911 (strip) → PD-918 (recent activity, forward-declared) → PD-924 (suggested next actions, forward-declared) → **PD-933 (this card, forward-declared)**. The card owns its own narrow enum rather than re-using sibling ids because:

* The card's action semantics diverge: *status-read* (this card) vs *initiate* (strip) vs *reflect* (recent activity) vs *prompt* (suggested next actions) vs *summarise* (summary cards).
* Analytics segmentation should key off the `release-status-…` prefix (cheap substring match).
* Each visible state's CTA destination (when Recipe B lands) will be distinct: `release-status-view-child-managed` will route to a dependent's release-key intro flow; `release-status-view-future-release-eligible` will route to the active Release Key's review surface; `release-status-view-adult-transfer-possible` will route to the planned-handover review surface; etc. Five distinct destinations need five distinct ids.

**Variant — forward-declared with no emitters at v1.** The enum is a closed tuple in `hero-telemetry.ts` but no call site invokes `trackHeroAction` with any of the 5 ids. The card has zero focusable descendants at v1 (ADR-4) and pure declarative status text can't attribute interactions until the per-state CTAs arrive (Recipe B). PD-930 will assert the non-emission ("interacting with the card body in any way → console must NOT contain `[hero-action]`"); the future client upgrade will retrofit the call sites without enum churn.

**`transferPending` is doubly forward-declared.** The `release-status-view-transfer-pending` id is commented out in the tuple (not a forward-declared *active* member). Recipe A uncomments it in lockstep with the `VisibleStatusCardStateId` union widening. This is a deliberate two-step gate — both the visible-state union and the telemetry enum must widen together for the state to ship.

**Mirrors.** PD-916 ADR-4 / PD-926 ADR-4 (forward-declared posture for both prior server-component panels).

### ADR-8 — Re-state copy verbatim instead of re-importing `RELEASE_READINESS_COPY`

**Decision.** `release-key-status-card-copy.ts` re-states the four `ReleaseReadinessState` headlines / explainers / outlooks verbatim instead of importing `RELEASE_READINESS_COPY` from `release-readiness-copy.ts`. The `ReleaseReadinessState` type is imported (for the type-level extension); the constant is not.

**Why.**

* **Self-contained single-import.** The card is a single import surface — `import { ReleaseKeyStatusCard } from "@/components/profile-detail"`. A consumer doesn't reach into family-vault to load a sibling copy module. PD-932 §1.5 explicitly requires this self-containment.
* **Per-surface copy tone divergence is allowed.** The wizard's release-readiness placeholder (PD-835) and this card share the *same conceptual model* (4 derived states + null) but may diverge in *tone register* over time — the placeholder is a wizard-step "preview" surface; the card is a profile-detail "status read" surface. The card carries dependent-inclusive copy on `childManaged` ("while they grow"); the wizard's placeholder may stay child-strict. Isolating the constants lets each surface evolve.
* **PD-930 microcopy-parity scenario covers drift.** PD-930 will assert byte-for-byte equivalence between the section-heading / intro pair shared by both surfaces (those *are* identical and meant to stay identical per PD-932 §1.4 Appendix A reference). Per-state copy is *not* asserted equivalent — the divergence is permitted.
* **Type-level link preserved.** The card-internal `ReleaseKeyStatusCardStateId` extends `ReleaseReadinessState` via TypeScript union; adding a new value to `ReleaseReadinessState` (e.g. when Recipe C splits `childManaged`) requires adding the corresponding card-internal entry — a TypeScript error if forgotten. The type system is the structural lockstep; the constant duplication is the tone-flexibility seam.

**Trade-off.** A single source-of-truth purist could move `RELEASE_READINESS_COPY` into a shared module that both surfaces import. The cost: any per-surface tone change requires a third surface (the shared constant) to be edited, and any divergence is forced into the rendering layer (the card or the wizard would have to override the imported strings on a per-key basis). The current shape is ~60 lines of duplicated string literals — measurable but small, and the `ReleaseReadinessState` type-level link prevents the duplication from drifting into structural mismatch.

---

## §6 — Local-dev runbook

### 6.1 Observing the card

```
npm run dev
open http://localhost:3000/family-vault/margaret
```

Scroll past the hero — the card sits immediately below the Profile Summary Cards and immediately above the Quick Action Strip. Resolved state for each fixture in `src/lib/api/_mocks/profile-fixtures.ts`:

| Fixture (slug) | `first_name` | `relationship` (display) | `release_readiness_state` (DTO) | Resolved state | Rendered badge |
|---|---|---|---|---|---|
| `self` | `You` | Primary account | `null` | `privatelyManaged` | `Privately managed` |
| `sophia` | `Sophia` | Daughter | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` *(with badge dot)* |
| `james` | `James` | Spouse | `independent_already` | `independentAlready` | `Self-managed` |
| `margaret` | `Margaret` | Mother | `adult_transfer_possible` | `adultTransferPossible` | `Handover planned` |
| `baby-liam` | `Liam` | Son | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` *(with badge dot)* |
| `uncle-robert` | `Robert` | Uncle | `null` | `privatelyManaged` | `Privately managed` |
| `son-ethan` | `Ethan` | Son | `child_managed` | `childManaged` | `Child managed` |
| (newly created) | `Newly created profile` | Pending details | `null` | `privatelyManaged` | `Privately managed` |

**Coverage status (after PD-929 fixture-gap fix).** The fixture set covers all 5 visible states: `privatelyManaged` (3 fixtures: `self`, `uncle-robert`, newly-created), `futureReleaseEligible` (2: `sophia`, `baby-liam`), `independentAlready` (1: `james`), `adultTransferPossible` (1: `margaret`), `childManaged` (1: `son-ethan`). The `son-ethan` reassignment from `future_release_eligible` → `child_managed` was landed by PD-929; the relationship + `profile_type: "child"` align naturally with the `childManaged` semantic. PD-930 §6 limitation #1 records the fix as closed.

Visit each fixture URL to inspect the per-state visual treatment.

### 6.2 Observing SSR output

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$html = $r.Content
$html.IndexOf("release-key-status-heading")                          # > 0
$html.IndexOf("Release readiness")                                   # > 0
$html.IndexOf('A quick read on how this profile')                    # > 0
$html.IndexOf('data-state="adultTransferPossible"')                  # > 0 (specific to margaret)
$html.IndexOf("with a clear path for them to take over.")            # > 0 (headline; curly U+2019 in source)
$html.IndexOf("Handover planned")                                    # > 0 (badge label, uppercase via cva)
([regex]::Matches($html, "border-l-trust/70")).Count                 # >= 2 (HTML + Flight mirror)
```

For `futureReleaseEligible` (the signature state) — exercise on `sophia`, `baby-liam`, or `son-ethan`:

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/sophia" -UseBasicParsing
$html = $r.Content
$html.IndexOf('data-state="futureReleaseEligible"')                  # > 0
$html.IndexOf("Release Key set")                                     # > 0 (badge label)
$html.IndexOf("A Release Key is set on this profile.")               # > 0 (headline)
([regex]::Matches($html, "h-1\.5 w-1\.5 rounded-full")).Count        # >= 2 (badge dot)
([regex]::Matches($html, "border-l-primary(?!/)")).Count              # >= 2 (saturated accent — no opacity suffix)
$html.IndexOf("text-foreground-secondary")                            # > 0 in the outlook line — italic
```

For `childManaged` — exercise on `son-ethan` (PD-929 fixture-gap fix landed):

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/son-ethan" -UseBasicParsing
$html = $r.Content
$html.IndexOf('data-state="childManaged"')                           # > 0
$html.IndexOf("Child managed")                                       # > 0 (badge label)
$html.IndexOf("every record, every share, and every decision")       # > 0 (explainer)
([regex]::Matches($html, "border-l-primary/70")).Count               # >= 2 (HTML + Flight mirror)
```

### 6.3 Observing the (non-)telemetry posture

```
# Open DevTools → Console
# Click anywhere on the card body — heading, paragraph, badge, headline.
# Expected: zero "[hero-action]" log lines. The card has no focusable descendants
# and no onClick handlers; clicks are absorbed by the document body.
```

If a `[hero-action]` line appears after a click anywhere on the card, the card has been (accidentally) upgraded to a client component; check for a `"use client"` header or an `onClick` prop in `ReleaseKeyStatusCard.tsx`.

If a `[hero-action]` line appears with an `action: "release-status-view-…"` value, the card has been intentionally upgraded — update §1 status table, §2.4 lifecycle, §5 ADR-4 / ADR-7, and PD-932 §3.4 in the same PR (Recipe B).

### 6.4 Verifying microcopy parity

```pwsh
$strings = @(
  "Release readiness",
  "A quick read on how this profile is currently set up",
  # childManaged
  "You" + [char]0x2019 + "re managing this profile.",
  "every record, every share, and every decision",
  "pick a Release Key or plan a handover",
  # futureReleaseEligible
  "A Release Key is set on this profile.",
  "You" + [char]0x2019 + "ve reserved a Release Key here.",
  "When the moment feels right, you decide how the handover happens.",
  # adultTransferPossible
  "with a clear path for them to take over.",
  "the profile is set up so the person it belongs to",
  "change the plan or pause it any time.",
  # independentAlready
  "This profile belongs to you.",
  "the profile is yours from end to end.",
  "invite a trusted contact or set a Release Key from here.",
  # privatelyManaged
  "You" + [char]0x2019 + "re privately managing this profile.",
  "Records, history, and shares all stay with you",
  "the profile is calm and yours."
)
foreach ($fixture in @("margaret", "sophia", "james", "self", "uncle-robert", "baby-liam", "son-ethan")) {
  $r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/$fixture" -UseBasicParsing
  Write-Host "--- $fixture ---"
  $strings | ForEach-Object { "  $_  =  $(([regex]::Matches($r.Content, [regex]::Escape($_))).Count)" } | Where-Object { $_ -notlike "*=  0" }
}
```

The exact string set per fixture should match the resolved state. Apostrophes must be U+2019 (curly), not U+0027 (straight) — a straight-apostrophe diff is a PD-930 microcopy-parity bug.

**Note on `transferPending`.** The `transferPending` strings (`"A handover is in motion on this profile."`, `"Steps are happening one at a time"`, etc.) MUST NOT appear in any rendered HTML at v1. PD-930 will assert their absence on every fixture.

### 6.5 Observing the skeleton

In a terminal, simulate a slow backend:

```ts
// src/lib/api/profile.ts (temporary, revert after testing)
export async function getProfileById(id: string) {
  await new Promise(r => setTimeout(r, 2000));
  // … existing implementation …
}
```

Navigate to any profile URL — the skeleton renders for ~2s with the single-card block visible between the (forthcoming) Profile Summary Cards skeleton and the Quick Action Strip skeleton. The neutral `border-l-muted-foreground/20` left accent shows; on resolution, it transitions to the per-state accent without a 4-px geometric reflow.

---

## §7 — Extension recipes

Four worked examples for the most likely future edits. Each recipe lists the files to touch, the order to touch them in, and the regression guard.

### Recipe A — Activate `transferPending` (when the upstream transfer/release mechanism lands)

**When:** A new `controlModel` or transfer-state field is added to `DetailProfile` that the upstream `getReleaseReadinessState` predicate returns as `"transferPending"`. The upstream change is the gate; this recipe is the card-side activation pass.

**Files to touch (in order):**

1. **`src/components/family-vault/release-readiness-copy.ts`** — extend `ReleaseReadinessState` with `"transferPending"` (the type widens by one). Update `RELEASE_READINESS_COPY` if the wizard's placeholder also surfaces the new state.
2. **`src/components/family-vault/CreateProfileWizard.tsx`** — extend `getReleaseReadinessState(...)` to return `"transferPending"` under the relevant `relationship × controlModel × <new-field>` conditions. Update PD-835 §3 24-cell table (or expand to 30-cell if the new field bumps dimensionality).
3. **`src/components/profile-detail/release-key-status-card-copy.ts`** — remove the `Exclude<…, "transferPending">` from `VisibleStatusCardStateId`. The visible union widens by one. The existing `transferPending` entry in `RELEASE_KEY_STATUS_CARD_COPY.states` (already authored under PD-932 Appendix A) activates without a copy change. Optionally remove the `mode: "forward-declared"` marker.
4. **`src/components/profile-detail/ReleaseKeyStatusCard.tsx`** — add a sixth entry to `STATE_VISUAL`:
    ```ts
    transferPending: {
      accent: "border-l-4 border-l-primary",        // saturated like futureReleaseEligible — both are "live signal" states
      outlookClass: "italic text-foreground-secondary",
    },
    ```
5. **`src/lib/profile-detail/hero-telemetry.ts`** — uncomment the `release-status-view-transfer-pending` line in `RELEASE_KEY_STATUS_CARD_ACTION_IDS`. The widened `ReleaseKeyStatusCardActionId` type and `ProfileDetailActionId` union pick up the new member automatically.
6. **`docs/usability/pd-932-release-key-status-card-copy.md`** §2.4 — replace "forward-declared" with "active". Bump the visible-state count from 5 to 6 across §3, §4, §9.
7. **`docs/architecture/pd-931-release-key-status-card-implementation.md` (this doc)** — update §1 status (the deferred row activates), §2.3 per-state divergences table (add the row), §5 ADR-3 (note the activation), §8 invariants (bump the visible-state count). Update the changelog.
8. **`docs/qa/pd-930-release-key-status-card-cross-device-test.md`** — add a `transferPending`-fixture scenario; flip the polarity of the "transferPending strings absent on every fixture" scenario to "transferPending strings present on the transferPending fixture".

**Regression guard.** PD-930's microcopy-parity scenario must pass on the new fixture. PD-930's "transferPending excluded" scenario flips polarity. The 6-cell mapping table replaces the 5-cell table in §4.3.

### Recipe B — Add per-state CTAs (flip to client component)

**When:** Authority-workflow surfaces (release-key review screen, planned-handover review screen, child-profile management screen, etc.) ship and product wants the card to deep-link into them.

**Files to touch (in order):**

1. **`src/components/profile-detail/release-key-status-card-copy.ts`** — extend each state's entry with a `cta?: { label: string; ariaTemplate: string }` field. Author CTAs per PD-932's tone register (see §5.1–§5.2 for verb-first imperative, ≤ 5 words). Tone gates per PD-932 §7.4.
2. **`src/components/profile-detail/release-key-status-card-handlers.ts`** (new file) — author `buildReleaseKeyStatusCardHrefs(profile): Record<VisibleStatusCardStateId, string \| null>` returning per-state destinations (or `null` for states with no destination yet — declarative-stub case, see PD-911 §6.2 for the suffix convention).
3. **`src/components/profile-detail/ReleaseKeyStatusCard.tsx`** — prepend `"use client";`. Add a `<button>` or `<Link>` element below the outlook line, conditionally rendered per state (states with `cta` get the element; states without stay declarative). Add `onClick={() => trackHeroAction("release-status-view-…", { profileId, profileType, state: stateId })}` to each new interactive element (5 call sites; the enum already exists). Verify the focus ring matches `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background` (the prevailing token).
4. **`src/components/profile-detail/index.ts`** — re-export `buildReleaseKeyStatusCardHrefs` and `type ReleaseKeyStatusCardHrefs`.
5. **`src/app/(protected)/family-vault/[profileId]/loading.tsx`** — add a CTA-skeleton bar (e.g. `h-9 w-32 rounded-md`) below the outlook skeleton. The card's first-paint footprint grows by ~2 rem; mirror it.
6. **`docs/usability/pd-932-release-key-status-card-copy.md`** §3.4 — replace "v1 declarative-only posture" with "v2 per-state CTAs"; reference this Recipe B as the upgrade path.
7. **`docs/architecture/pd-931-release-key-status-card-implementation.md` (this doc)** — update §1 status, §2.4 lifecycle (the (non-)emit posture flips to emit), §5 ADR-4 (retire the declarative-only ADR or document it as a v1-only gate), §5 ADR-7 (the enum's emitters are no longer forward-declared). Update §8 invariants. Changelog entry.
8. **`docs/qa/pd-930-release-key-status-card-cross-device-test.md`** — split the "no focusable descendants" scenario (retired) and add a "5 CTAs render and emit telemetry" scenario per fixture.
9. **`docs/usability/pd-929-release-key-status-card-accessibility.md`** — extend the keyboard-navigation matrix with the per-state CTAs; add the focus-ring assertion; assert the CTA's accessible name matches the interpolated `ariaTemplate`.

**Spec touch:** PD-932 §3.4 + this doc §5 ADR-4 retire; new "v2" section added across both. The forward-declared posture in PD-932 §8.2 also retires.

**Regression guard.** PD-930's microcopy-parity scenario must still pass per fixture (only CTAs added, copy verbatim). PD-930's "no `[hero-action]` on click" scenario flips polarity. PD-929's "zero focusable descendants" assertion retires.

### Recipe C — Split `childManaged` into `childManaged` + `dependentManaged` (upstream predicate change)

**When:** Product makes the call that "managing a child" and "managing a dependent adult" deserve distinct copy / accents (PD-932 §2.2 retains this as a deferred decision).

**Files to touch (in order):**

1. **`src/components/family-vault/release-readiness-copy.ts`** — split `ReleaseReadinessState` from 4 to 5 members: `childManaged \| dependentManaged \| futureReleaseEligible \| adultTransferPossible \| independentAlready`. Update `RELEASE_READINESS_COPY` with the new entry (consult PD-835 §3 for the relationship-set that maps to `dependentManaged` — likely siblings, in-laws, or guardian-relationships marked `dependent`).
2. **`src/components/family-vault/CreateProfileWizard.tsx`** — update `getReleaseReadinessState(relationship, controlModel)` to return `"dependentManaged"` for the new relationship-set. The 24-cell table in PD-835 §3 expands to (still) 24 cells with one previously-`childManaged` row reassigned to `dependentManaged`.
3. **`src/components/profile-detail/release-key-status-card-copy.ts`** — `ReleaseKeyStatusCardStateId` and `VisibleStatusCardStateId` widen automatically (since `ReleaseReadinessState` is the source). Add a new entry to `RELEASE_KEY_STATUS_CARD_COPY.states.dependentManaged` with copy authored per PD-932 §5.1–§5.2 (likely: badge `Dependent managed`, headline `You're managing this profile`, explainer with adult-respectful framing — "for them" not "while they grow", outlook with parity to `childManaged`'s outlook).
4. **`src/components/profile-detail/ReleaseKeyStatusCard.tsx`** — add a sixth entry to `STATE_VISUAL`. Likely `accent: "border-l-4 border-l-primary/70"` (parity with `childManaged`) and `outlookClass: "italic text-muted-foreground"` (calm register).
5. **`src/lib/profile-detail/hero-telemetry.ts`** — extend `RELEASE_KEY_STATUS_CARD_ACTION_IDS` with `"release-status-view-dependent-managed"`. Add a JSDoc note documenting the precedent.
6. **`docs/usability/pd-932-release-key-status-card-copy.md`** §2.2 — retire the "child + dependent share `childManaged`" decision; add the new state to §3 visual contract, §5 microcopy, Appendix A.
7. **`docs/architecture/pd-931-release-key-status-card-implementation.md` (this doc)** — update §1 file inventory, §2.3 per-state divergences (5 → 6 rows), §4.3 mapping (5 → 6 cells), §5 ADR-3 (the visible union widens by one), §8 invariants. Changelog entry.
8. **`docs/qa/pd-930-release-key-status-card-cross-device-test.md`** — add a `dependentManaged`-fixture scenario; extend the microcopy-parity scenario to cover the new strings.

**Regression guard.** PD-930's microcopy-parity scenario must pass on the new fixture (which means a new fixture must be authored in `src/lib/api/_mocks/profile-fixtures.ts` — the existing fixtures don't cover `dependentManaged` yet). Existing `childManaged` fixtures must continue to render `childManaged` (the relationship-set assignment is product's call, but the cards must agree with the wizard).

### Recipe D — Coupled with Recipe B: swap the telemetry sink for an analytics provider

**When:** A real analytics pipeline (Segment, Posthog, custom backend endpoint) replaces the `console.info` v1 sink, in the same release as Recipe B (per-state CTAs).

**Diff.** `src/lib/profile-detail/hero-telemetry.ts` only. The body of `trackHeroAction(...)` swaps from `console.info(…)` to `analytics.track(…)`. **No card edit beyond Recipe B's**. Every existing call site — hero, summary cards, strip, personal info, health basics, section nav, recent activity (when its CTAs land), suggested next actions (when its CTAs land), this card (after Recipe B) — works unchanged. This is the payoff for the seam-over-wiring pattern established in PD-872 and ratified by every subsequent Shape B surface.

**Spec touch.** Hero-telemetry module-level JSDoc updates; no per-surface spec changes.

---

## §8 — Verified contract summary

The following invariants hold as of PD-931 (this doc). PD-930 will mechanically verify each.

### User-observable invariants (PD-932 §9 ratified)

1. The `<section>` landmark is present with accessible name `Release readiness`.
2. A visible `<h2>` renders `Release readiness`.
3. The card intro renders below the heading verbatim from `RELEASE_KEY_STATUS_CARD_COPY.section.intro` (em-dash is U+2014, not `--`).
4. Exactly one `<Card>` body renders, with the `data-state` attribute matching the resolved state id.
5. A `<Badge>` renders in the card body with the variant + dot per `RELEASE_KEY_STATUS_CARD_COPY.states[stateId].badgeVariant` and `.badgeDot`.
6. An `<h3>` renders the state's `headline` byte-for-byte.
7. A `<p>` renders the state's `explainer` byte-for-byte.
8. An italic `<p>` renders the state's `outlook` byte-for-byte.
9. The card's left border matches `STATE_VISUAL[stateId].accent`; the outlook's color matches `STATE_VISUAL[stateId].outlookClass`.
10. No `<button>`, `<a>`, `<Link>`, `<input>`, or other focusable element appears inside the card body.
11. Tabbing through the page does not stop on any element inside the card body (zero tab stops).
12. Clicking anywhere inside the card body does **not** emit `[hero-action]` at v1.
13. The card always renders — no fixture causes the card to be hidden, even when `releaseReadinessState` is `null` (resolved to `privatelyManaged`).
14. The card's resolved state id matches the fixture's expected state per the §6.1 fixture × state mapping table.
15. The strings authored under the `transferPending` state (e.g. `"A handover is in motion on this profile."`) appear on **zero** rendered DOM trees at v1.
16. No exclamation marks, emojis, "Coming soon", "Not available", or straight apostrophes (U+0027) appear on the card. All apostrophes are curly (U+2019).

### Implementation-layer invariants

17. `ReleaseKeyStatusCard.tsx` has no `"use client"` directive at v1.
18. `RELEASE_KEY_STATUS_CARD_ACTION_IDS` has exactly 5 entries at v1, all prefixed `release-status-view-…`. The `release-status-view-transfer-pending` line is present in the file as a comment, not as an active tuple member.
19. `ProfileDetailActionId` union contains `ReleaseKeyStatusCardActionId`.
20. `resolveStatusCardState(profile)` is a pure function — no side effects, no thrown errors, no `undefined` returns.
21. `resolveStatusCardState`'s return type is `VisibleStatusCardStateId = Exclude<ReleaseKeyStatusCardStateId, "transferPending">` — the resolver cannot return `"transferPending"` even by mistake.
22. The 5-cell mapping table is exhaustive: `null → privatelyManaged`, `"childManaged" → "childManaged"`, `"futureReleaseEligible" → "futureReleaseEligible"`, `"adultTransferPossible" → "adultTransferPossible"`, `"independentAlready" → "independentAlready"`.
23. The card reads only `profile.releaseReadinessState` at v1 (`profile.relationship`, `profile.controlModel`, and every other field are unused).
24. `STATE_VISUAL` has exactly 5 entries, one per `VisibleStatusCardStateId` member. Adding a new visible state without a corresponding `STATE_VISUAL` entry is a TypeScript error.
25. `PROFILE_SECTIONS.length === 6` (registry-length-parity invariant, PD-855 §F §8 — the card is a distinct page-level surface, not a registry entry).
26. The barrel (`src/components/profile-detail/index.ts`) re-exports `ReleaseKeyStatusCard`, `RELEASE_KEY_STATUS_CARD_COPY`, `resolveStatusCardState`, `type ReleaseKeyStatusCardCopy`, `type ReleaseKeyStatusCardStateId`, and `type VisibleStatusCardStateId`.
27. `loading.tsx` renders a single-card skeleton block between the (forthcoming) Profile Summary Cards skeleton and the Quick Action Strip skeleton, with a neutral `border-l-muted-foreground/20` left accent.
28. The page composition order in `page.tsx` is: SummaryCards → ReleaseKeyStatusCard → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections (the "Authority" zone sits between Context and Dispatch).
29. `RELEASE_KEY_STATUS_CARD_COPY` re-states the four `ReleaseReadinessState` headlines / explainers / outlooks verbatim from PD-932 Appendix A (no import of `RELEASE_READINESS_COPY` from the family-vault module).
30. The `ReleaseReadinessState` type is imported (for the type-level extension); the `RELEASE_READINESS_COPY` constant is not.

PD-930's scenario matrix will exercise items 1–16 directly. Items 17–30 are pre-commit guards that a reviewer should verify by inspection; a future linting rule or test could automate several (18, 19, 21, 22, 24, 25, 26, 30 are one-line asserts).

---

## §9 — Known limitations

These limitations are documented here for the extension author; they are **not** audit gates and should not block a PR.

1. **No `transferPending` rendering at v1.** The state is forward-declared in copy + telemetry; the visible union excludes it by type. Recipe A activates it.
2. **No per-state CTAs at v1.** The card is purely declarative. Recipe B adds CTAs and flips the file to `"use client"`.
3. **`childManaged` is dependent-inclusive at v1.** Children + dependent-relatives + dependent-adults all render `childManaged` via the upstream predicate's current 24-cell table. PD-932 §2.2 documents the deliberate decision to defer the split. Recipe C is the upgrade path.
4. **No deep-link anchor.** The `<section>` has no `id` / `scroll-mt-*`; external links like `#release-key-status` won't auto-scroll cleanly. If needed, add `id="release-key-status"` + `scroll-mt-2xl` (matching the registry section pattern) — this is a single-line change.
5. **No per-state icon at v1.** PD-932 Appendix A authors `iconHint` values (`Sprout`, `KeyRound`, `UserCheck`, `User`, `Lock`, `Hourglass`) as documentary metadata, but the v1 component doesn't render a leading icon. A future visual pass may add a `<lucide:Icon>` leading element next to the badge or above the headline; the icon names are pre-authored to keep the upgrade a one-edit pass per state.
6. **No tone-register dial.** The five visible states share one anatomical shape (badge + headline + explainer + outlook). A v2 may want a "compact" variant (badge + 1-line summary) for density-constrained surfaces (e.g. a profile-list summary card). The current shape is the canonical "page-level" treatment.
7. **No microcopy interpolation at v1.** All strings are profile-agnostic ("You're managing this profile" not "You're managing Margaret's profile"). PD-932 §5.3 documents the deliberate non-interpolation stance — the card's authority register reads cleaner without name personalisation. If product reverses this, the interpolation seam is small (`profile.firstName` is already on the prop; `interpolate(template, vars)` is shared).
8. **No reduced-motion override needed at v1.** The card has zero animation. If Recipe B's CTAs introduce hover transforms, add a `media (prefers-reduced-motion: reduce)` query in the same PR.
9. **No analytics emission at v1.** The 5 forward-declared telemetry ids exist; no call sites invoke them. Recipe B (coupled with Recipe D) is the activation pass.
10. **Mobile-specific layout ratification deferred to PD-930.** The card uses the same `<Card>` + `<CardContent>` primitives as every other page-level surface, with `flex flex-col gap-sm` body layout. No mobile-specific snap rail or swipe affordance is needed (single-card surface). PD-930 will exercise the card across mobile / tablet / desktop and ratify the layout's stability.

For user-observable known limitations (retroactive spec framing, state-mapping edge cases, etc.), see PD-932 §9.

---

## Appendix — Referencing this file from PRs

When a PR touches the Release Key Status Card, link it to this doc in the PR description:

```md
- Respects PD-931 §5 ADR-1 (pure pass-through resolver) — added a re-derivation? Update §4.3 + §5 ADR-1 + PD-835 ADR-1.
- Respects PD-931 §5 ADR-3 (transferPending excluded by type) — widened the visible union? Reference Recipe A; update §1 status; bump §8 invariant 22.
- Respects PD-931 §5 ADR-4 (declarative-only at v1) — added a focusable descendant? Reference Recipe B; flip §2.4 lifecycle; retire §8 invariants 10, 11, 12.
- Respects PD-931 §5 ADR-5 (STATE_VISUAL keyed by state id) — re-keyed by accentToken or tone? Document the divergence in §5 ADR-5.
- Respects PD-931 §5 ADR-6 (Authority zone placement) — moved the card? Update PD-932 §4 + this doc §2.1.
- Respects PD-931 §5 ADR-7 (forward-declared 9th-surface enum) — added an emitter? Reference Recipe B; update §2.4 + §8 invariant 12.
- Respects PD-931 §5 ADR-8 (verbatim copy re-statement) — collapsed into a shared constant? Update §1.4 + PD-932 §1.5.
- Respects PD-931 §1.5 (registry is untouched) — moved the card into the registry? Update PD-855 §F §8 + PD-864 ADR-3.
```

Every PD-930 scenario cross-references a numbered invariant from §8 above. Deleting an invariant without retiring the matching scenario (or vice versa) is a doc-code drift that this-doc's "Respects" annotations are designed to surface in code review.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-931 | 2026-04-26 | Initial implementation reference. Ratifies PD-933 file inventory (2 new + 3 amended), PD-932 microcopy spec consumption (Appendix A → `release-key-status-card-copy.ts` verbatim mirror), and 8 load-bearing ADRs. Cross-references PD-926 (Suggested Next Actions Panel — 8th surface) as the immediate structural precedent and PD-916 (Recent Activity Panel — first forward-declared-telemetry surface) as the earlier precedent. Documents the new "Authority" zone in the page's 6-zone narrative arc (ADR-6) and the type-gated render exclusion of the forward-declared `transferPending` state (ADR-3). Documents the `loading.tsx` single-card skeleton parity fix that landed alongside this doc to prevent suspense-resolution layout reflow on the new "Authority" zone. |
