# PD-926 — Suggested Next Actions Panel Implementation Reference

> **Parent story:** [PD-920 — Task 10.3 — Build "Suggested Next Actions" Panel](https://glonextech.atlassian.net/browse/PD-920) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-926 — Document Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-926) — operational close-out reference for what landed under PD-924 (build + page composition + loading skeleton, absorbed PD-922 URL builder per the cluster pattern), PD-925 (microcopy & guidance spec), and PD-923 (visual clarity & accessibility spec).
>
> **Companion documents:**
>
> - [`docs/usability/pd-925-suggested-next-actions-copy.md`](../usability/pd-925-suggested-next-actions-copy.md) — the **microcopy & guidance spec**. Authoritative source for *what* every string says, *which* tile id maps to which destination, *why* the panel forward-declares its telemetry enum with no runtime emitters at v1, *what* every tile's `aria-label` announces after `interpolate({firstName})`, and *why* every tile must navigate (no declarative stubs at v1). Appendix A is the verbatim mirror of `suggested-next-actions-copy.ts`; Appendix B is the verbatim mirror of `suggested-next-actions-handlers.ts`; Appendix D is the verbatim mirror of the `hero-telemetry.ts` amendment (8th surface enum + widened union).
> - [`docs/usability/pd-923-suggested-next-actions-accessibility.md`](../usability/pd-923-suggested-next-actions-accessibility.md) — the **visual clarity & accessibility spec**. Authoritative source for the 8-ADR ARIA contract (region landmark + `role="group"` + per-tile `<a>` with no nested interactives), responsive behaviour (mobile horizontal-scroll snap → tablet 2×2 → desktop 1×4), focus-visible ring, high-contrast posture, the 30-item WCAG-cited acceptance gate, and the per-fixture render / keyboard / SR matrices that PD-921 will exercise.
> - [`docs/qa/pd-921-suggested-next-actions-cross-device-test.md`](../qa/pd-921-suggested-next-actions-cross-device-test.md) — the **verified contract** (not yet filed; owned by PD-921). Consumes PD-923 §7 (acceptance gate), Appendix E (per-fixture render matrix), Appendix F (keyboard / SR matrix) as direct inputs. This doc's §7 extension recipes cite future PD-921 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-916-recent-activity-implementation.md`](./pd-916-recent-activity-implementation.md) — the **immediate structural precedent**. The Recent Activity Panel is the page-level surface sitting directly above this panel; PD-916 authored the pure-server-component, forward-declared-telemetry, "every CTA navigates" pattern that PD-924 mirrors and adapts. Several ADRs and recipes in this doc reference PD-916 as the parity anchor.
> - [`docs/architecture/pd-912-quick-action-strip-implementation.md`](./pd-912-quick-action-strip-implementation.md) — the **first dispatcher precedent**. The Quick Action Strip is the client-component variant of the dispatcher pattern; this panel is the server-component look-forward variant. Where the panel and strip diverge (server vs client, no stub tile, no disabled-state, forward-declared telemetry, distinct `next-action-…` prefix), the divergences are called out inline in §5.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The panel is composed into the shell's `sections` slot (PD-864 ADR-2) as a sibling to `ProfileSummaryCards`, `QuickActionStrip`, `RecentActivityPanel`, and the registry-driven sections; PD-867 owns the route segment, the shell, the registry, the four state files, and the data path. PD-926 picks up where PD-867 left off — the moment `page.tsx` renders `<SuggestedNextActionsPanel profile={profile} />` inside the `sections` fragment.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. The `sections` slot's opacity contract (the shell does not inspect its children) is what permits the panel to live alongside the strip, the recent-activity panel, and the registry-driven sections without shell edits.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-925 → PD-923 → PD-916 → PD-926 (this doc) → the file you are about to edit**. PD-867 explains *what the route looks like and where the panel slots in*; PD-925 explains *what every tile's string says and where it links*; PD-923 explains *which ARIA role each element uses, what every focus / SR interaction announces, and why the panel is server-side at v1*; PD-916 is the structural twin (Recent Activity Panel) you will compare against constantly; PD-926 (this doc) tells you *which file does what* and *how to extend or upgrade each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-925](https://glonextech.atlassian.net/browse/PD-925) | §1 — File inventory (consumes Appendix A verbatim) · §4.2 — Copy lookup |
| Visual clarity & accessibility spec | Shipped | [PD-923](https://glonextech.atlassian.net/browse/PD-923) | §5 — ADRs · §6 — Runbook · §8 — Verified contract |
| Component build (`SuggestedNextActionsPanel.tsx`) | Shipped | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — File inventory · §2 — Request lifecycle · §3 — Component composition · §4 — Data flow |
| Microcopy module (`suggested-next-actions-copy.ts`) | Shipped | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — File inventory · §4.2 — Copy lookup |
| Handler seam (`suggested-next-actions-handlers.ts`) | Shipped — **absorbed PD-922 per the cluster pattern** | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) (originally scoped to [PD-922](https://glonextech.atlassian.net/browse/PD-922)) | §1 — File inventory · §4.3 — URL build · §5 — ADR-8 · §7 — Extension recipes |
| Telemetry extension (`hero-telemetry.ts` amendment) | Shipped — **forward-declared with no emitters at v1** | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — File inventory · §2.4 — (non-)emit behaviour · §5 — ADR-4 · §7 — Recipe C |
| Page composition (`page.tsx` insertion) | Shipped | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — File inventory · §2.1 — Page composition |
| Loading skeleton parity (`loading.tsx` 4-tile block) | Shipped — **landed alongside PD-926 as a parity fix** | Absorbed into [PD-924](https://glonextech.atlassian.net/browse/PD-924) follow-on | §1 — File inventory · §2.5 — Loading |
| Implementation reference (this doc) | In progress | [PD-926](https://glonextech.atlassian.net/browse/PD-926) | — |
| Cross-device QA plan | Not started | [PD-921](https://glonextech.atlassian.net/browse/PD-921) | §6 — Runbook · §7 — Extension recipes (cite future scenarios as regression guards) |
| Personalised tile relevance (flips to client component, ranks tiles by profile state) | Deferred — no ticket yet | — | §7 — Recipe A · §9 — Known limitations |
| Destination-page `?type=immunization` / `?type=allergy` / `?template=gp` / `?type=insurance` honouring | Deferred — no ticket yet | — | §9 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands | — | §7 — Recipe C · §9 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build next. New design decisions belong in a new usability spec; microcopy belongs in PD-925 §5 + Appendix A; QA scenarios belong in PD-921.

---

## §1 — File inventory (PD-920 diff)

Every file that exists in service of the Suggested Next Actions Panel as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and the **spec section** that ratifies it.

### 1.1 Panel UI layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `SuggestedNextActionsPanel.tsx` | New | PD-924 | **Server component**. Renders the `<section aria-labelledby>` landmark with a visible `<h2>` heading + intro paragraph, and a `role="group"` inner cluster containing 4 `<NextActionTile>` children. No `"use client"` directive; no state; no effects. Each tile is a single Next.js `<Link prefetch={false}>` rendered as a server-side `<a>` with an interpolated `aria-label` and no nested interactive elements. | PD-923 §1 (placement), §3 (8 ARIA ADRs), §4 (responsive), §6.1 (server-side posture); PD-925 §1.5 (v1 posture), §3 (anatomy) |
| `suggested-next-actions-copy.ts` | New | PD-924 | Single source of truth for every string rendered by the panel — section heading, intro template (interpolated with `{firstName}`), group ARIA template, and for each of the 4 tiles: `id`, `label`, `description`, `ariaTemplate`. The `tiles` field is an ordered tuple — index 0 is first-rendered, index 3 is last; reordering is a one-line edit. `as const` locks the literal types and produces the `SuggestedNextActionTileId` union. | PD-925 Appendix A (verbatim mirror), §5.3 (per-string verdict) |
| `suggested-next-actions-handlers.ts` | New | PD-924 (absorbs PD-922 per cluster pattern) | Pure `buildSuggestedNextActionsHrefs(profile)` → `Record<SuggestedNextActionTileId, string>`. Uses `URLSearchParams` so unusual first names round-trip cleanly. Returns 4 hrefs keyed on the tile id (typed via `SuggestedNextActionTileId` from the copy module — keeps copy + handler in lockstep at compile time). No React, no fetch, no UI imports — importable from route handlers, tests, and QA probes without dragging the component. | PD-925 Appendix B (verbatim mirror), §6 (destination map) |
| `index.ts` | Amended | PD-924 | Barrel re-exports for `SuggestedNextActionsPanel`, `SUGGESTED_NEXT_ACTIONS_COPY`, `type SuggestedNextActionsCopy`, `type SuggestedNextActionTileId`, `buildSuggestedNextActionsHrefs`, `type SuggestedNextActionsHrefs`. Alphabetical clustering preserved (placed after the recent-activity block). | n/a — mechanical |

### 1.2 Telemetry layer — `src/lib/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `hero-telemetry.ts` | Amended | PD-924 | Adds the **8th** closed-enum `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (4 ids: `next-action-upload-immunization`, `next-action-add-allergy`, `next-action-request-gp`, `next-action-link-insurance`) and the sibling `SuggestedNextActionsActionId` type, and widens `ProfileDetailActionId` to include the new member. **No runtime emitters at v1** — the panel is a server component with no `onClick` handlers. Call sites are forward-declared for the future client upgrade (Recipe A). The widened union is consumed unchanged by `trackHeroAction(action, context)`; every prior call site at every prior surface stays the shape it was. | PD-925 §1.5 (v1 posture), Appendix D (verbatim amendment); PD-923 §6 (telemetry contract) |

### 1.3 Page composition layer — `src/app/(protected)/family-vault/[profileId]/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `page.tsx` | Amended | PD-924 | Imports `SuggestedNextActionsPanel` from the barrel; renders it inside the `sections` fragment **between** `<RecentActivityPanel />` and the registry-driven `.map()` that emits the 6 section components. Composition order top-down: Hero → SummaryCards → QuickActionStrip → RecentActivityPanel → **SuggestedNextActionsPanel** → 6 sections. One import line + one element line added; no other changes. | PD-925 §1.2 (placement), §1.3 (composition); PD-923 §1.1 (slot activation) |
| `loading.tsx` | Amended | PD-924 follow-on | Adds a 4-tile skeleton cluster mirroring the live panel's grid: heading skeleton + intro skeleton + 4 tiles with icon-chip / chevron / label / description skeletons. Sits between the Recent Activity Panel skeleton and the section stack skeleton, mirroring the live page composition. The responsive breakpoints (`flex` mobile horizontal-scroll → `sm:grid-cols-2` → `lg:grid-cols-4`) match the live panel exactly so the layout does not reflow when the suspense boundary resolves. | n/a — mechanical mirror of the live panel's grid |

### 1.4 Inherited / shared dependencies (no edits — read-only usage)

| File | Role to the panel |
|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | `interpolate(template, vars)` helper — the panel imports this function (not the copy) to substitute `{firstName}` into intro, group ARIA, and 4 per-tile aria-labels. Shared with hero, summary cards, strip, and recent activity panel. |
| `src/components/ui/Card.tsx` | `<Card>` + `<CardContent>` — the glass-surfaced wrapper around the 4-tile cluster. |
| `src/config/routes.ts` | `ROUTES.uploads`, `ROUTES.timeline`, `ROUTES.requests` — stable route constants consumed by `buildSuggestedNextActionsHrefs`. No new route entries needed; both `upload-immunization` and `link-insurance` share the `/uploads` family with distinct `?type=` query keys. |
| `src/lib/profile-detail/types.ts` | `DetailProfile` shape — the panel's sole prop. |
| `src/lib/utils.ts` | `cn(...)` — classname merge used by the tile primitive and the responsive grid. |
| `lucide-react` | `Syringe`, `HeartPulse`, `FileText`, `ShieldCheck`, `ArrowRight` icons (5 — one per tile + one chevron). |
| `next/link` | `<Link prefetch={false}>` for each of the 4 tiles. |

### 1.5 Files explicitly **not** touched

| File | Why |
|---|---|
| `src/components/profile-detail/section-registry.ts` | The panel is **not** a registry entry. The registry-length-parity invariant (PD-855 §F §8) remains at N=6. |
| `src/components/profile-detail/ProfileSectionNav.tsx` | The panel has no nav slot; it is a page-level prompt surface, not a section. |
| `src/components/profile-detail/ProfileHero.tsx` + `ProfileHeroQuickActions.tsx` | Hero cluster untouched. Hero's `add-health-event` and the panel's `next-action-add-allergy` share the `/timeline` route family but emit disjoint queries (hero: `?profileId=…`; panel: `?type=allergy`) — see §5 ADR-7. |
| `src/components/profile-detail/QuickActionStrip.tsx` + `RecentActivityPanel.tsx` | Sibling page-level surfaces. Their destination shapes remain disjoint from the panel's (`mode=records`, `filter=recent`, `filter=responses` vs `type=immunization`, `type=allergy`, `template=gp`, `type=insurance`) — see §5 ADR-7. |
| `src/app/uploads/page.tsx`, `src/app/timeline/page.tsx`, `src/app/requests/page.tsx` | Destination pages — this ticket does not yet honour the `type=` / `template=` queries the panel emits. See §9 known limitations. |
| `src/lib/profile-detail/types.ts` | No new `DetailProfile` field needed; the panel reads only fields that already existed (`id`, `firstName`). |
| `src/lib/api/_mocks/profile-fixtures.ts` | The panel does not branch on fixture data — same 4 tiles for every profile at v1. Personalised relevance (Recipe A) will introduce data-shape needs at that point. |
| `src/lib/dto/profile.ts` + `src/lib/mappers/profile.ts` | No DTO or mapper changes. |

---

## §2 — Request lifecycle

### 2.1 Route resolution + page composition (PD-864 §4 / PD-867 §2)

1. A browser navigates to `/family-vault/:profileId`.
2. Next.js App Router resolves the dynamic segment; `page.tsx` (server component) runs.
3. The page awaits `params`, fetches `ProfileDto` via `getProfileById(profileId)`, calls `notFound()` if null, otherwise maps DTO → `DetailProfile`.
4. `<ProfileDetailShell>` is rendered with `hero`, `nav`, and `sections` slots.
5. The `sections` slot is a React fragment that renders, in order:
    * `<ProfileSummaryCards profile={profile} />` (client component — hydrates).
    * `<QuickActionStrip profile={profile} />` (client component — hydrates).
    * `<RecentActivityPanel profile={profile} />` (server component — flattened into the RSC payload at SSR).
    * **`<SuggestedNextActionsPanel profile={profile} />` (server component — flattened into the RSC payload at SSR).**
    * `{sections.map(…)}` — 6 server-component sections from the registry.

The shell does not know or care which children are client vs. server — it simply renders the fragment. The `sections` slot is opaque to the shell (PD-864 ADR-2). The panel sits below the look-back digest (Recent Activity) and above the deep-detail section stack — the fifth vertical zone "Direction" per PD-925 §1.2.

### 2.2 No client hydration (for this panel)

Like the Recent Activity Panel (PD-916 §2.2) and unlike the Quick Action Strip (PD-912 §2.2), the Suggested Next Actions Panel emits no client code. There is no `"use client"` directive in `SuggestedNextActionsPanel.tsx`, no `useState`, no `useRef`, no `useEffect`. The 4 `<Link>` CTAs are resolved as standard `<a>` tags at render time; browser-native navigation handles activation.

Consequence for the RSC payload (Next.js App Router dev mode):

* The Flight payload emits `NextActionTile` prop objects (`{"id": "upload-immunization", "label": "Upload first immunization record", …}`) and nested element descriptors for the `<section>`, `<h2>`, `<p>`, `<Card>`, `<CardContent>`, grid `<div>`, and 4 `NextActionTile` trees. These are NOT wrapped in a `$L<id>` module reference (which is reserved for client components); they're inline server-component output.
* PD-921's SSR probe will assert the panel's content appears in both the `__next_f.push(...)` RSC payload *and* (in a production build) in the inlined HTML body. In dev mode, content often appears only in the Flight payload with client-component hydration placeholders — this is expected and documented in PD-921's pre-test setup.

### 2.3 Initial render output

At peak stability (after Flight payload resolves + any surrounding client components hydrate), the panel's DOM is:

```html
<section aria-labelledby="suggested-next-actions-heading" class="flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <h2 id="suggested-next-actions-heading" class="text-base font-bold text-foreground sm:text-lg">
      Suggested next steps
    </h2>
    <p class="text-sm text-foreground-secondary">
      A short list of next moves to keep {firstName}'s vault current.
    </p>
  </div>
  <div class="glass rounded-card shadow-sm">
    <div class="p-md">
      <div role="group"
           aria-label="Suggested next steps for {firstName}"
           class="flex snap-x snap-mandatory gap-sm overflow-x-auto pb-xs sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        <!-- 4 x NextActionTile, in order: upload-immunization, add-allergy, request-gp, link-insurance -->
        <div class="min-w-[16rem] shrink-0 snap-start sm:min-w-0 sm:shrink">
          <a href="/uploads?profileId=…&profileName=…&type=immunization"
             aria-label="Upload {firstName}'s first immunisation record"
             class="group relative flex h-full min-h-[44px] flex-col gap-tight rounded-lg border border-border/60 bg-card/60 px-md py-sm transition-colors hover:border-border hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <div class="flex items-center gap-sm">
              <span aria-hidden="true" class="flex h-8 w-8 items-center justify-center rounded-md bg-teal-pale/40 text-foreground">
                <svg data-lucide="syringe" …>…</svg>
              </span>
              <span aria-hidden="true" class="ml-auto inline-flex items-center text-secondary transition-transform group-hover:translate-x-[2px]">
                <svg data-lucide="arrow-right" size="14">…</svg>
              </span>
            </div>
            <div class="text-sm font-semibold text-foreground sm:text-base">Upload first immunization record</div>
            <div class="text-xs text-foreground-secondary">Start the immunisation history</div>
          </a>
        </div>
        <!-- …3 more tiles in identical shape, with different icon / strings / href… -->
      </div>
    </div>
  </div>
</section>
```

### 2.4 Click-to-(non-)emit lifecycle

At v1, the panel emits **no** telemetry. A user tapping any tile triggers:

1. Browser-native navigation to the `<Link>`'s `href`.
2. No `console.info("[hero-action]", …)` breadcrumb (no `onClick` handler exists).
3. Next.js resolves the destination route as normal.

**Deliberate non-stance.** PD-925 §1.5 and PD-923 §6 explicitly list: no impression emission, no scroll-depth, no hover ingress, no dwell time, no tap emission at v1. The `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` enum exists as a closed tuple in `hero-telemetry.ts` (4 ids) so:

* PD-921 has a stable schema to assert against ("tap must NOT emit `[hero-action]`").
* The future client upgrade (Recipe A) lands the four `trackHeroAction(...)` call sites in one pass with no enum churn.
* Analytics dashboards can pre-register the dimension before any data flows, avoiding a schema scramble when emission goes live.

### 2.5 Suspense fallback (`loading.tsx`)

When `getProfileById()` is awaiting, Next.js renders the segment-level `loading.tsx`. The panel's skeleton block is:

```html
<div class="mb-lg flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <Skeleton class="h-5 w-44" />      <!-- heading -->
    <Skeleton class="h-3 w-72" />      <!-- intro -->
  </div>
  <Card>
    <CardContent>
      <div class="flex gap-sm overflow-hidden pb-xs sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        <!-- 4 x tile skeleton: icon-chip + chevron + label + description -->
      </div>
    </CardContent>
  </Card>
</div>
```

The responsive breakpoints (`flex` horizontal-scroll mobile → `sm:grid-cols-2` → `lg:grid-cols-4`) mirror the live panel's grid exactly, so the layout does not reflow when the suspense boundary resolves. Tile-skeleton dimensions (`min-w-[16rem]`, icon-chip `h-8 w-8`, label `h-4 w-44`, description `h-3 w-32`) reproduce the live tile's first-paint footprint within ±2 px.

---

## §3 — Component composition

### 3.1 React tree

```
<SuggestedNextActionsPanel profile={profile}>          (server component; default export)
└─ <section aria-labelledby="suggested-next-actions-heading">
   ├─ <div> (heading cluster)
   │  ├─ <h2 id="suggested-next-actions-heading">       Suggested next steps
   │  └─ <p>                                             {interpolated intro}
   └─ <Card>
      └─ <CardContent>
         └─ <div role="group" aria-label={groupLabel}>   (4-tile cluster — flex on mobile, grid on sm+)
            ├─ <div class="min-w-[16rem] snap-start …">   (mobile snap wrapper #1)
            │  └─ <NextActionTile id="upload-immunization" icon={Syringe}     …/>
            ├─ <div class="…">                            (mobile snap wrapper #2)
            │  └─ <NextActionTile id="add-allergy"         icon={HeartPulse}   …/>
            ├─ <div class="…">                            (mobile snap wrapper #3)
            │  └─ <NextActionTile id="request-gp"          icon={FileText}     …/>
            └─ <div class="…">                            (mobile snap wrapper #4)
               └─ <NextActionTile id="link-insurance"      icon={ShieldCheck}  …/>
```

### 3.2 One local sub-component

`NextActionTile` is declared inside `SuggestedNextActionsPanel.tsx` (not extracted to its own file) for the same reasons PD-916 §3.2 documents `StreamRow`:

* It is not reused anywhere else on the page.
* Its prop shape is a tight subset of the panel's concerns — `id`, `label`, `description`, `ariaLabel`, `href`. No parent besides `SuggestedNextActionsPanel` consumes it.
* Extracting it into a sibling file would split the accessibility contract (the per-tile `aria-label` / `aria-hidden` conventions, the focus-ring tokens, the `min-h-[44px]` target gate) across two files, which PD-923 §3 treats as one contract.

### 3.3 The mobile snap wrapper

The `.map()` over `SUGGESTED_NEXT_ACTIONS_COPY.tiles` wraps each `<NextActionTile>` in a sized `<div>`:

```html
<div class="min-w-[16rem] shrink-0 snap-start sm:min-w-0 sm:shrink">
  <NextActionTile … />
</div>
```

The wrapper exists exclusively to give each tile a fixed minimum width on mobile (16rem ≈ 256 px — wide enough that `Upload first immunization record` doesn't break across more than two lines) and to register the tile as a snap-target inside the parent's `snap-x snap-mandatory` track. On `sm:` and above, `min-w-0` + `shrink` releases the constraint so the grid can size tiles evenly. The wrapper is intentionally **not** the `<a>` itself — making the wrapper interactive would either force a second focusable element per tile (focus-management bug) or push `aria-label` / `min-h-[44px]` enforcement onto a non-anchor element (semantics bug).

### 3.4 Module-level constants

Five `cn(...)`-composed class strings are defined at module scope so they are allocated once per module load (not per render):

* `TILE_BASE_CLASS` — shared tile outer-anchor styling (sizing, border, glass surface, transitions, hover, focus ring, min-target).
* `TILE_ICON_CLASS` — the 32×32 leading icon-chip.
* `TILE_LABEL_CLASS` — primary-label typography.
* `TILE_DESCRIPTION_CLASS` — supporting-line typography.
* `TILE_CHEVRON_CLASS` — trailing arrow with `group-hover:translate-x-[2px]` micro-affordance.

Plus one icon mapping:

* `TILE_ICONS` — `{ "upload-immunization": Syringe, "add-allergy": HeartPulse, "request-gp": FileText, "link-insurance": ShieldCheck }` — typed `as const satisfies Record<SuggestedNextActionTileId, …>` so adding a new tile id without a corresponding icon entry is a TypeScript error.

None of them use `useMemo`. Class strings are static, referenced as identifiers — no render-time recomputation.

---

## §4 — Data flow

### 4.1 Prop shape

```tsx
interface SuggestedNextActionsPanelProps {
  profile: DetailProfile;
}
```

The panel reads only `profile.id` and `profile.firstName`. `profile.profileType` is **not** consumed at v1 — the URL builder doesn't inspect it and the panel doesn't gate visibility on it. Future per-type tile filtering (e.g. hide `link-insurance` for `care-managed` profiles where insurance is owned upstream) lands in the handler module without touching this component.

### 4.2 Copy lookup (static, module-level)

`SUGGESTED_NEXT_ACTIONS_COPY` is imported at module scope:

```ts
import {
  SUGGESTED_NEXT_ACTIONS_COPY,
  type SuggestedNextActionTileId,
} from "./suggested-next-actions-copy";
```

Three top-level fields are read verbatim (`heading`) or interpolated (`introTemplate`, `groupAriaTemplate`); the `tiles` field is iterated:

* `heading` — read verbatim (`"Suggested next steps"`).
* `introTemplate` → substituted with `{firstName}` via `interpolate(template, vars)` once per render.
* `groupAriaTemplate` → substituted once per render.
* `tiles[*].label`, `tiles[*].description` — read verbatim.
* `tiles[*].ariaTemplate` → substituted once per tile (4 substitutions per render).

The `tiles` array is iterated in declaration order; the JSX `key` is the tile `id`. Index-as-key is deliberately not used so a future reorder of the copy module's `tiles` array doesn't cause React to reuse the wrong DOM nodes during reconciliation.

### 4.3 URL build

```ts
const hrefs = buildSuggestedNextActionsHrefs(profile);
// => {
//   "upload-immunization": "/uploads?profileId=…&profileName=…&type=immunization",
//   "add-allergy":         "/timeline?profileId=…&profileName=…&type=allergy",
//   "request-gp":          "/requests?profileId=…&profileName=…&template=gp",
//   "link-insurance":      "/uploads?profileId=…&profileName=…&type=insurance",
// }
```

No `useMemo` wrapping — the panel is a server component; the function runs once per SSR pass. Encoding is delegated to `URLSearchParams` so names with `&`, `?`, spaces, or unicode round-trip cleanly through the destination page's `useSearchParams()` reads.

The return type is `Record<SuggestedNextActionTileId, string>`, derived from the literal `id` strings in the copy module's `tiles` tuple. This means:

* Adding a tile id to the copy module without adding a destination to the handler is a TypeScript error.
* Adding a destination to the handler without a corresponding copy entry is a TypeScript error.
* Reordering the copy module's `tiles` does not change the handler's return type.

The compile-time lockstep between copy and handler is the structural payoff for absorbing PD-922 (handler integration) into PD-924 (the build) — a separate-PR shape would have created a window where the two modules diverged.

### 4.4 No telemetry context; no emit

The panel does **not** build a `telemetryContext` object. It does **not** import `trackHeroAction` or `SuggestedNextActionsActionId`. The 4 tile anchors have `aria-label`, `prefetch={false}`, and `className` — no `onClick`.

When the future client upgrade lands (Recipe A), the file gains a `"use client"` directive at the top and each tile grows `onClick={() => trackHeroAction("next-action-upload-immunization", { profileId: profile.id, profileType: profile.profileType })}` (verbatim the PD-911 pattern). The enum pre-exists; no schema change.

### 4.5 No state, no effects

There are no `useState`, `useRef`, `useEffect`, `useCallback`, or `useMemo` hooks in the panel. Re-render cost is a static function of the prop shape (three top-level interpolation calls + four per-tile interpolation calls + one URL-builder output + four sub-component renders). A new `profile` prop triggers a fresh render; identity equality is not checked because the parent page is itself a server component that only re-renders on route change.

---

## §5 — Load-bearing ADRs

Eight architectural decisions that define the panel's v1 shape. Each one is named so future PRs can reference the constraint they're about to weaken.

### ADR-1 — Server component at v1

**Decision.** `SuggestedNextActionsPanel.tsx` carries no `"use client"` directive. It is a pure server component.

**Why.**

* **No state.** Four tiles, four navigating CTAs. There is nothing to toggle, time, or hydrate.
* **No telemetry emission at v1.** Tiles are plain links; no `onClick` means no client handler means no hydration boundary needed.
* **No personalised relevance at v1.** Every profile sees the same 4 tiles in the same order — there is no client-side ranking based on profile state to compute.
* **Bundle hygiene.** Every page-level surface that can be server-side stays server-side so the profile detail page's client bundle (already holding `<ProfileHeroQuickActions>`, `<ProfileSummaryCards>`, `<QuickActionStrip>`) does not grow unnecessarily.
* **Upgrade path is cheap.** When personalised relevance lands (Recipe A), the file flips to `"use client"` in one edit. No other code changes; the enum already exists.

**Mirrors.** PD-916 ADR-1 (Recent Activity Panel — same posture).

**Diverges from.** PD-912 ADR-1 (Quick Action Strip is a client component; the strip's `Manage profile` tile owns interactive stub-timer state and all five tiles emit telemetry — neither is true of this panel).

### ADR-2 — Closed prop surface

```tsx
interface SuggestedNextActionsPanelProps {
  profile: DetailProfile;
}
```

No registry dependency, no page-layout assumptions, no shell handles, no tile-visibility overrides, no custom handlers, no theme props. The panel is drop-in reusable under any scaffold that can supply a `DetailProfile`-shaped object.

**Why.** Same four reasons as PD-912 ADR-2: uniform reusability, zero API surface to version, single integration path for telemetry, future-proofing without breakage. A new tile (Recipe B) is a one-line addition to the copy + handler + icon-map — no prop-shape change needed.

### ADR-3 — Four navigating tiles, no declarative stub at v1

Every tile's CTA routes to a real destination. There is no 5th "Coming soon" tile, no `-stub` suffix in the telemetry enum, no inline `role="status"` message. Rationale:

* The panel is a *prompt* surface (PD-925 §1.2 — fifth vertical zone "Direction"). All four prompted next moves already have corresponding destinations: `/uploads?type=immunization`, `/timeline?type=allergy`, `/requests?template=gp`, `/uploads?type=insurance`. The destinations are the canonical entry points for each workflow at v1; no tile is gated on an unbuilt downstream surface.
* The strip (PD-911) is an *initiate* surface whose 5th tile (`Manage profile`) had no destination yet at v1; the declarative-stub pattern (PD-870 §6) was the correct treatment there. The Recent Activity panel (PD-918) is a *reflect* surface whose 4 streams all have list destinations; the same pattern applied. This panel lands in the same era as both, so the same rule applies.
* If a future prompted move (e.g. "Set up emergency contact") lacks a destination, it should be added as a 5th tile with a `-stub` suffix on its telemetry id, mirroring PD-911 §6.2's convention. See §7 Recipe B.

**Acceptance-gate impact.** PD-925 §8 lists "all 4 tiles navigate (zero declarative stubs)" as a load-bearing item. Violating this ADR fails PD-921's regression scenarios.

### ADR-4 — Forward-declared telemetry enum (Shape B, 8th application)

`hero-telemetry.ts` now hosts **8** closed enums, one per surface. `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` is the 8th (after `HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`, `HEALTH_BASICS_ACTION_IDS`, `SECTION_NAV_ACTION_IDS`, `QUICK_ACTION_STRIP_ACTION_IDS`, `RECENT_ACTIVITY_ACTION_IDS`).

**Precedent chain.** PD-872 (hero) → PD-876 (summary) → PD-883 (personal info) → PD-887 (health basics) → PD-896 (section nav) → PD-911 (strip) → PD-918 (recent activity, forward-declared) → **PD-924 (this panel, forward-declared)**. The panel owns its own narrow enum rather than re-using sibling ids because:

* The panel's action semantics diverge: *prompt* (look-forward) vs *initiate* (strip) vs *reflect* (recent activity) vs *summarise* (summary cards).
* Analytics segmentation should key off the `next-action-…` prefix (cheap substring match).
* Diffing `next-action-add-allergy` against the strip's `strip-add-health-event` and the hero's `add-health-event` measures which entry surface the user prefers for the same upstream destination family. Three surfaces that share the `/timeline` route family with disjoint queries — analytics needs to tell them apart.

**Variant — forward-declared with no emitters at v1.** The enum is a closed tuple in `hero-telemetry.ts` but no call site invokes `trackHeroAction` with any of the 4 ids. The panel is server-side at v1 (ADR-1) and pure `<Link>` CTAs can't attribute taps to tile-specific data until live ranking arrives. PD-921 will assert the non-emission ("tap a tile → console must NOT contain `[hero-action]`"); the future client upgrade (Recipe A) will retrofit the call sites without enum churn.

**Mirrors.** PD-916 ADR-4 (Recent Activity Panel — same forward-declared posture).

### ADR-5 — Semantic layering: `<section>` + `<h2>` + `role="group"`

The wrapper is an HTML `<section>` with `aria-labelledby="suggested-next-actions-heading"` pointing at a visible `<h2>`. The inner cluster carries `role="group"` with a personalised `aria-label="Suggested next steps for {firstName}"`. Each tile is a single `<a>` with no nested interactives. Rationale:

* **`<section>` over `<aside>`:** The panel is main content, not a tangential note. It carries equal heading-outline weight to the registry sections below.
* **`<h2>` level** matches the registry sections, the strip, and the recent-activity panel — giving every page-level surface uniform outline weight (PD-923 §3.1 ADR-1).
* **`role="group"` over Listbox / Grid / Toolbar:** the tiles are not selectable collection items, not a 2D spatial widget, and not a cluster of peer actions with arrow-key navigation. They are content blocks with leading icons + trailing chevrons, each of which is itself a single navigation target.
* **Two-layer ARIA (section name + group label)** so screen readers can announce both the page region ("region: Suggested next steps") and the personalised context on focus-enter ("group: Suggested next steps for Margaret").
* **Single-element tiles (no nested `<button>` inside `<a>`):** keeps the focusable-element count to exactly 4 inside the panel and prevents the "double activation" Safari bug pattern.

### ADR-6 — Mobile horizontal-scroll snap, tablet 2×2, desktop 1×4

On viewports < 640 px, the four tiles render in a single horizontally-scrollable row (`flex snap-x snap-mandatory gap-sm overflow-x-auto`) with `min-w-[16rem]` per tile. On viewports ≥ 640 px and < 1024 px, they render in a 2×2 grid. On viewports ≥ 1024 px, they render in a 1×4 grid.

**Why not 2×2 wrap on mobile?** Two tiles per mobile row would either compress the labels unacceptably (many phones are < 360 px logical wide) or force a vertical-stack fallback that would push the rest of the page below the fold for too long. The horizontal-scroll snap pattern keeps the panel's vertical footprint to one tile-height across all phones.

**Why not a disclosure / overflow menu?** Hides workflows behind a chevron — degrades the acceptance criterion "the next move is at most one tap away" (PD-925 §1.2).

**Why scroll-snap on mobile (vs the strip's no-snap)?** The strip's mobile design (PD-912 ADR-6) deliberately omits scroll-snap because five tiles with mixed widths would create awkward snap-points. This panel has exactly four tiles with uniform widths — scroll-snap is straightforward and improves discoverability ("the next tile lands in the same visual position every time").

**Diverges from.** PD-916 ADR-5 (Recent Activity panel — single-column stack on mobile, no horizontal scroll). The recent-activity rows carry more text per row (label + value + description + CTA) and would not scan well in a 16-rem-wide horizontal track; this panel's tiles carry less text and benefit from the swipe affordance.

### ADR-7 — Disjoint query shapes vs strip + recent activity (no destination collisions)

The panel and the strip share two route families (`/uploads`, `/requests`); the panel and the hero share two route families (`/uploads`, `/timeline`). All three surfaces emit disjoint query shapes:

| Route | Hero query | Strip query | Recent activity query | Suggested next actions query |
|---|---|---|---|---|
| `/uploads` | `profileId=…&profileName=…` | `profileId=…&profileName=…` | `profileId=…&profileName=…&filter=recent` | `profileId=…&profileName=…&type=immunization` OR `&type=insurance` |
| `/timeline` | `profileId=…&profileName=…` | `profileId=…&profileName=…` | (not linked) | `profileId=…&profileName=…&type=allergy` |
| `/requests` | `profileId=…&profileName=…` | `profileId=…&profileName=…` | `profileId=…&profileName=…&filter=recent` OR `&filter=responses` | `profileId=…&profileName=…&template=gp` |

Absence of any query defaults the destination page to its hero-originated profile-access flow, preserving backward compatibility. Tests can import all four URL builders (`buildHeroActionHrefs`, `buildQuickActionStripHrefs`, `buildRecentActivityHrefs`, `buildSuggestedNextActionsHrefs`) to assert disjointness without rebuilding URLs inline.

**Why `type=` for upload tiles and `template=` for the GP request tile?** The query key signals the destination's contract:

* `type=` is a **filter / classification** key on the upload flow — the destination page is expected to pre-select a type chip or filter the list to that type.
* `template=` is a **form-fill** key on the request flow — the destination page is expected to pre-load a request template (recipient: GP, kind: medical history) into the composer.

Conflating them under a single key (e.g. `kind=immunization` vs `kind=gp`) would obscure the contract. Splitting them keeps the destination's expected behaviour readable from the URL alone.

### ADR-8 — Absorb PD-922 (URL builder) into PD-924 (the build)

**Decision.** The URL builder `buildSuggestedNextActionsHrefs` was authored alongside `SuggestedNextActionsPanel.tsx` in PD-924, not as a separate PR under PD-922.

**Why.**

* **Compile-time lockstep.** The handler's return type is `Record<SuggestedNextActionTileId, string>`, derived from the copy module's `tiles` tuple. A separate PR would have created a window where the copy module shipped one tile id and the handler shipped a different key — a type error at the panel-level import that every cluster has avoided.
* **Cluster pattern parity.** Every prior cluster (PD-870 hero, PD-876 summary, PD-911 strip, PD-918 recent activity) shipped the URL builder alongside the component build, not in a separate PR. PD-922's literal Jira ticket framing ("Integrate Action Handlers") could be read as a separate-PR shape, but the builder is a 30-line pure function that is mechanically consumed by the component — the PD-911 / PD-918 precedent is one-PR.
* **Reviewer cost.** Splitting the builder into PD-922 would have created a degenerate PR (3 imports, 30 lines, 4 routes) that a reviewer can't usefully evaluate in isolation. The decision is structurally inseparable from the component's render path.

**Trade-off.** PD-922's ticket close needs a note: "implemented as `buildSuggestedNextActionsHrefs` per cluster pattern; no separate PR." Without the note, the Jira board surfaces a phantom open ticket. The PD-921 cross-device QA scenario already imports the builder and asserts the four destinations — that scenario discharges PD-922's verification obligation.

---

## §6 — Local-dev runbook

### 6.1 Observing the panel

```
npm run dev
open http://localhost:3000/family-vault/margaret
```

Scroll past the hero, the strip, and the recent-activity panel — the suggested-next-actions panel sits immediately below, above the 6 section stack. Tile order top-to-bottom on mobile (or left-to-right on tablet+): Upload first immunization record → Add allergy information → Request records from GP → Link insurance information.

### 6.2 Observing SSR output

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$html = $r.Content
# Heading + intro
$html.IndexOf("suggested-next-actions-heading")                            # should be > 0
$html.IndexOf("A short list of next moves to keep")                        # should be > 0
# Group ARIA
$html.IndexOf('Suggested next steps for Margaret')                         # > 0
# Four tile labels
([regex]::Matches($html, "Upload first immunization record")).Count        # 2 (HTML + Flight mirror)
([regex]::Matches($html, "Add allergy information")).Count                 # 2
([regex]::Matches($html, "Request records from GP")).Count                 # 2
([regex]::Matches($html, "Link insurance information")).Count              # 2
# Four destination queries
([regex]::Matches($html, "type=immunization")).Count                       # 2
([regex]::Matches($html, "type=allergy")).Count                            # 2
([regex]::Matches($html, "template=gp")).Count                             # 2
([regex]::Matches($html, "type=insurance")).Count                          # 2
# Icon set (4 leading icons + 4 chevrons)
([regex]::Matches($html, "lucide-syringe")).Count                          # 2
([regex]::Matches($html, "lucide-heart-pulse")).Count                      # 2
([regex]::Matches($html, "lucide-file-text")).Count                        # 2
([regex]::Matches($html, "lucide-shield-check")).Count                     # 2
([regex]::Matches($html, "lucide-arrow-right")).Count                      # 8 (4 tiles × HTML + Flight)
```

### 6.3 Observing the (non-)telemetry posture

```
# Open DevTools → Console
# Tap any of the 4 tiles
# Expected: browser navigates; Console shows zero "[hero-action]" log lines.
```

If an `[hero-action]` line appears after a tap, the panel has been (accidentally) upgraded to a client component; check for a `"use client"` header or an `onClick` prop on any tile in `SuggestedNextActionsPanel.tsx`.

If a `[hero-action]` line appears with an `action: "next-action-…"` value, the panel has been intentionally upgraded — update §1 status table, §2.4 lifecycle, and PD-925 §1.5 in the same PR (Recipe A).

### 6.4 Verifying microcopy parity

```pwsh
Get-Content src/components/profile-detail/suggested-next-actions-copy.ts

$strings = @(
  "Suggested next steps",
  "A short list of next moves to keep",
  "Upload first immunization record", "Start the immunisation history",
  "Add allergy information", "Capture known allergies",
  "Request records from GP", "Ask the registered GP for records",
  "Link insurance information", "Add carrier and policy details"
)
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$strings | ForEach-Object { "$_ = $(([regex]::Matches($r.Content, [regex]::Escape($_))).Count)" }
```

All 10 strings should return ≥ 1 hit. Strings with `'` must use U+2019 (curly) apostrophes in interpolated output (`Margaret's`), not U+0027 — a straight-apostrophe diff is a PD-921 microcopy-parity bug.

**Note on the spelling fork.** Tile #1's label uses the American spelling `immunization` (matches the destination query `type=immunization` and the upload-page schema). Tile #1's description uses the British spelling `immunisation history` (matches the project's house dialect for narrative copy). This is deliberate per PD-925 §5.2 — labels follow data-shape, descriptions follow narrative house style. PD-921's microcopy-parity scenario asserts both spellings appear exactly where expected; flipping one without the other is a regression.

### 6.5 Observing the skeleton

In a terminal, simulate a slow backend:

```ts
// src/lib/api/profile.ts (temporary, revert after testing)
export async function getProfileById(id: string) {
  await new Promise(r => setTimeout(r, 2000));
  // … existing implementation …
}
```

Navigate to the profile URL — the skeleton renders for ~2s with the 4-tile cluster visible between the recent-activity skeleton and the section-stack skeleton. The mobile horizontal-scroll posture is preserved in the skeleton (swipe to verify); the layout does not reflow when the suspense resolves.

---

## §7 — Extension recipes

Four worked examples for the most likely future edits. Each recipe lists the files to touch, the order to touch them in, and the regression guard.

### Recipe A — Flip to a client component with personalised tile relevance

**When:** Profile-state signals (immunisation count, allergy presence, primary-provider on file, insurance link state) become available and product wants the tiles to be ranked / hidden / replaced based on which next-step is most pressing for the specific profile.

**Files to touch (in order):**

1. **`src/lib/profile-detail/types.ts`** — extend `DetailProfile` with the relevance signals (e.g. `immunizationCount?: number`, `hasAllergyOnFile?: boolean`, `hasPrimaryProvider?: boolean`, `hasInsuranceLink?: boolean`). Update the DTO and mapper in the same PR.
2. **`src/components/profile-detail/suggested-next-actions-handlers.ts`** — add a sibling pure function `rankSuggestedNextActionTiles(profile): SuggestedNextActionTileId[]` that returns the visible tile ids in priority order. The function is testable in isolation; the panel consumes its output.
3. **`src/components/profile-detail/SuggestedNextActionsPanel.tsx`** — prepend `"use client";`. Replace the unconditional `SUGGESTED_NEXT_ACTIONS_COPY.tiles.map(…)` with `rankSuggestedNextActionTiles(profile).map(id => SUGGESTED_NEXT_ACTIONS_COPY.tiles.find(t => t.id === id))`. Add `onClick={() => trackHeroAction("next-action-…", { profileId, profileType })}` to each tile (4 call sites; the enum already exists).
4. **`src/app/(protected)/family-vault/[profileId]/loading.tsx`** — leave at 4 tiles; the skeleton represents the "all tiles visible" pessimistic case. If product mandates a "tile count varies per profile" shape, gate the skeleton on a fixture-aware count.
5. **`docs/usability/pd-925-suggested-next-actions-copy.md`** §1.5 — replace "v1 server-component posture" with "v2 client-component posture"; reference this Recipe A as the upgrade path.
6. **`docs/usability/pd-923-suggested-next-actions-accessibility.md`** §3.6 — replace "no JS dependency" with "client component (hydrates after RSC payload)". §6 telemetry assertion flips from "must NOT emit" to "must emit exactly once, before navigation".
7. **`docs/qa/pd-921-suggested-next-actions-cross-device-test.md`** — split the microcopy-parity scenario (still asserts strings) and add a tile-ranking scenario per fixture. The telemetry assertion flips polarity.

**Spec touch:** PD-925 §1.5 + PD-923 §3.6 + this doc §5 ADR-1 retire; new "v2" section added across all three.

**Regression guard.** PD-921's microcopy-parity scenario must still pass per fixture (only ranking changes, not copy). The new tile-ranking scenario must assert the expected order per fixture.

### Recipe B — Add a 5th tile (e.g. "Set up emergency contact")

**When:** A new prompted next-step is identified.

**Files to touch (in order):**

1. **`src/components/profile-detail/suggested-next-actions-copy.ts`** — append a fifth entry to `SUGGESTED_NEXT_ACTIONS_COPY.tiles` with `{ id, label, description, ariaTemplate }`. Tone gates per PD-925 §5.1–§5.2. Keep label ≤ 5 words, imperative verb-first; keep description 3–6 words, present-active register.
2. **`src/components/profile-detail/suggested-next-actions-handlers.ts`** — add the new tile id's destination to `buildSuggestedNextActionsHrefs`'s return. If the tile has no destination yet (declarative-stub case), append `"-stub"` to the id and skip this step.
3. **`src/lib/profile-detail/hero-telemetry.ts`** — extend `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` with the new id. The widened `ProfileDetailActionId` union picks up the new member automatically.
4. **`src/components/profile-detail/SuggestedNextActionsPanel.tsx`** — extend the `TILE_ICONS` map with the new id → icon binding. Import a new icon from `lucide-react` if needed. If the new tile is a stub, follow PD-911's `STUB_MESSAGE_DURATION_MS` + `useRef<ReturnType<typeof setTimeout>>` pattern (and flip the file to `"use client"` — see Recipe A's hydration impact).
5. **`src/app/(protected)/family-vault/[profileId]/loading.tsx`** — bump the skeleton tile count from 4 to 5.
6. **`docs/usability/pd-925-suggested-next-actions-copy.md`** §2 (tile inventory), §5.3 (per-string verdict), Appendix A (verbatim copy). Bump the §8 acceptance gate tile-count assertion.
7. **`docs/usability/pd-923-suggested-next-actions-accessibility.md`** §2 (tile inventory), Appendix E (per-fixture render matrix), Appendix F (keyboard / SR matrix). Bump the §7 acceptance gate tile-count assertion.
8. **`docs/qa/pd-921-suggested-next-actions-cross-device-test.md`** — add a 5-tile-render scenario; extend the microcopy-parity scenario.

**Regression guard.** Future PD-921 Scenarios 1 (tile count) + 4 (microcopy parity) + 6 (telemetry emit, if non-stub) must pass on all fixture × viewport cells. The mobile horizontal-scroll snap should still feel quiet — if 5 tiles cause the snap to feel "stuck mid-scroll" on long-tile labels, consider 2×2+1 wrap on mobile (would override §5 ADR-6 — call out the override in the PR).

### Recipe C — Swap the telemetry sink for an analytics provider

**When:** A real analytics pipeline (Segment, Posthog, custom backend endpoint) replaces the `console.info` v1 sink.

**Diff.** `src/lib/profile-detail/hero-telemetry.ts` only. The body of `trackHeroAction(...)` swaps from `console.info(…)` to `analytics.track(…)`. **No panel edit.** Every existing call site — hero, summary cards, strip, personal info, health basics, section nav, (future) recent activity, (future) this panel — continues to work unchanged. This is the payoff for the seam-over-wiring pattern established in PD-872 and ratified by every subsequent Shape B surface.

**Spec touch.** Hero-telemetry module-level JSDoc updates; no per-surface spec changes.

**Coupled with Recipe A.** If the panel's client upgrade lands in the same release as the analytics-provider swap, both recipes apply in one PR — this is the cheapest integration moment because the call sites in `SuggestedNextActionsPanel.tsx` are being created and the analytics pipeline catches them on day one.

### Recipe D — Honour `?type=` / `?template=` on destination pages

**When:** The `/uploads`, `/timeline`, `/requests` destination pages are updated to read and act on the typed-context queries the panel emits.

**Diff (per destination page):**

1. Read `searchParams.type` (or `searchParams.template`) via `useSearchParams()` (client page) or the `searchParams` prop (server page).
2. **`/uploads?type=immunization`** — pre-select the "Immunisation record" type chip; pre-fill the upload form's category field; surface an inline `<div role="status">Adding an immunisation record</div>` banner with a "Change type" link.
3. **`/uploads?type=insurance`** — pre-select the "Insurance card" type chip; same banner shape.
4. **`/timeline?type=allergy`** — open the timeline-event composer pre-set to the "Allergy" event kind; pre-fill the form's kind field.
5. **`/requests?template=gp`** — pre-load the "Records from GP" request template (recipient: registered GP, kind: full medical history). Pre-fill any fields the template carries.

**Spec touch.** Each destination page's implementation doc gains a "query-param vocabulary" section enumerating the keys it honours. PD-921's QA plan adds end-to-end scenarios that follow each panel tile and assert the destination acted on the query.

**Backward compatibility.** Absence of any query keeps the destination page in its existing "unfiltered / blank composer" mode — pre-PD-924 deep links keep working unchanged. The query is a soft hint, not a hard mode-switch.

---

## §8 — Verified contract summary

The following invariants hold as of PD-926 (this doc). PD-921 will mechanically verify each.

### User-observable invariants (PD-923 §7 ratified)

1. The `<section>` landmark is present with accessible name `Suggested next steps`.
2. A visible `<h2>` renders `Suggested next steps`.
3. The panel intro renders below the heading with interpolated `{firstName}`.
4. The inner cluster carries `role="group"` with `aria-label="Suggested next steps for {firstName}"`.
5. Exactly 4 tiles render, in the order Upload first immunization record → Add allergy information → Request records from GP → Link insurance information.
6. Every tile's leading icon and trailing chevron are `aria-hidden="true"`.
7. Every tile's primary label and supporting description match `suggested-next-actions-copy.ts` byte-for-byte.
8. Every tile is a single `<a>` (no nested `<button>`, no nested interactive) with `prefetch={false}`, `min-h-[44px]`, and a focus-visible ring.
9. Every tile's `aria-label` is the interpolated `ariaTemplate` (e.g. `Upload Margaret's first immunisation record`).
10. Every tile's `href` matches `buildSuggestedNextActionsHrefs(profile)` byte-for-byte at the corresponding key.
11. Tapping a tile does **not** emit `[hero-action]` at v1 (server-side navigation).
12. No exclamation marks, emojis, "Coming soon", "Not available", or straight apostrophes appear on the panel.
13. Mobile (< 640 px) horizontal-scroll-snap track engages; tablet (640–1023 px) renders 2×2; desktop (≥ 1024 px) renders 1×4.

### Implementation-layer invariants

14. `SuggestedNextActionsPanel.tsx` has no `"use client"` directive at v1.
15. `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` has exactly 4 entries, all prefixed `next-action-…`.
16. `ProfileDetailActionId` union contains `SuggestedNextActionsActionId`.
17. `buildSuggestedNextActionsHrefs(profile)` returns exactly 4 keys: `upload-immunization`, `add-allergy`, `request-gp`, `link-insurance`.
18. The handler's return type is `Record<SuggestedNextActionTileId, string>` — adding a tile id without a destination (or vice versa) is a TypeScript error.
19. `buildSuggestedNextActionsHrefs(profile)["upload-immunization"].includes("type=immunization") === true` (and equivalent for the other three tiles).
20. The panel reads only `profile.id` and `profile.firstName` at v1 (`profile.profileType` is unused).
21. `PROFILE_SECTIONS.length === 6` (registry-length-parity invariant, PD-855 §F §8 — panel is a distinct page-level surface, not a registry entry).
22. The barrel (`src/components/profile-detail/index.ts`) re-exports `SuggestedNextActionsPanel`, `SUGGESTED_NEXT_ACTIONS_COPY`, `type SuggestedNextActionsCopy`, `type SuggestedNextActionTileId`, `buildSuggestedNextActionsHrefs`, and `type SuggestedNextActionsHrefs`.
23. `loading.tsx` renders a 4-tile skeleton cluster between the recent-activity skeleton and the section-stack skeleton, with breakpoints matching the live panel exactly.
24. `TILE_ICONS` is `as const satisfies Record<SuggestedNextActionTileId, …>` — adding a tile id without an icon is a TypeScript error.

PD-921's scenario matrix will exercise items 1–13 directly. Items 14–24 are pre-commit guards that a reviewer should verify by inspection; a future linting rule or test could automate several (15, 17, 18, 21, 22, 24 are one-line asserts).

---

## §9 — Known limitations

These limitations are documented here for the extension author; they are **not** audit gates and should not block a PR.

1. **No personalised relevance at v1.** Every profile sees the same 4 tiles in the same order regardless of actual profile state (immunisation count, allergy presence, etc.). Recipe A describes the upgrade path.
2. **No tap telemetry at v1.** The enum is forward-declared; runtime emitters arrive with Recipe A.
3. **Destination pages don't yet honour `?type=` / `?template=`.** The panel appends the query; the destination pages ignore it. Recipe D describes the honouring pass.
4. **No deep-link anchor.** The `<section>` has no `id` / `scroll-mt-*`; external links like `#suggested-next-actions` won't auto-scroll cleanly. If needed, add `id="suggested-next-actions"` + `scroll-mt-2xl` (matching the registry section pattern) — this is a single-line change.
5. **No per-type tile filtering.** `DetailProfile.profileType` is not consumed at v1. Guardian-managed or "view-only" profile variants may need to hide or replace specific tiles in future (e.g. care-managed profiles where insurance is owned upstream may not need the `link-insurance` tile).
6. **Mobile horizontal-scroll has no scroll-progress affordance.** Users on phones see only 1.5–2 tiles at once and rely on swipe to discover the rest. A v2 may add a faint dot-pager or partial-fade-edge cue (PD-923 §9 known limitation #3).
7. **No keyboard shortcut to jump focus to the panel.** A screen-reader user must navigate sequentially from the top of the page. A hypothetical `Alt+5` shortcut (matching the 5th vertical zone) is a v2 concern.
8. **Telemetry v1 sink is `console.info`.** Pluggable — see Recipe C. No analytics provider is wired.
9. **No reduced-motion override needed at v1.** The only animation is a `translate-x-[2px]` on `group-hover` (exempt from `prefers-reduced-motion: reduce` per WCAG 2.3.3 guidance — purely decorative micro-affordance, no motion-sensitivity risk). If future additions introduce geometric animation, add a `media (prefers-reduced-motion: reduce)` query in the same PR.
10. **PD-922 absorption requires a Jira-side note.** Closing PD-922 needs a comment ("implemented as `buildSuggestedNextActionsHrefs` per cluster pattern; no separate PR — PD-921 cross-device QA verifies the four destinations") so the board doesn't surface a phantom open ticket. See ADR-8.

For user-observable known limitations (retroactive spec framing, etc.), see PD-923 §8.

---

## Appendix — Referencing this file from PRs

When a PR touches the Suggested Next Actions panel, link it to this doc in the PR description:

```md
- Respects PD-926 §5 ADR-1 (server component at v1) — added a client-side effect? Flip `"use client"` and update Recipe A's status.
- Respects PD-926 §5 ADR-3 (every tile navigates) — added a stub tile? Update §8 invariant 11; add `-stub` suffix to the new id; reference Recipe B.
- Respects PD-926 §5 ADR-4 (forward-declared telemetry) — added an emitter? Update §8 invariant 11.
- Respects PD-926 §5 ADR-7 (disjoint queries vs strip + recent activity) — changed a destination query? Update §5 ADR-7 table + PD-925 §6 destination map.
- Respects PD-926 §5 ADR-8 (handler absorbed into PD-924) — splitting future builders? Document the divergence in this doc's §5.
- Respects PD-926 §1.5 (registry is untouched) — moved the panel into the registry? Update PD-855 §F §8 + PD-864 ADR-3.
```

Every PD-921 scenario cross-references a numbered invariant from §8 above. Deleting an invariant without retiring the matching scenario (or vice versa) is a doc-code drift that this-doc's "Respects" annotations are designed to surface in code review.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-926 | 2026-04-26 | Initial implementation reference. Ratifies PD-924 file inventory (3 new + 3 amended), PD-925 microcopy spec consumption, PD-923 a11y spec consumption, and 8 load-bearing ADRs. Cross-references PD-916 as direct structural precedent (server-component, forward-declared-telemetry, every-tile-navigates) and PD-912 as dispatcher-pattern precedent (client-component variant). Documents the PD-922 absorption decision (ADR-8) and the 4-tile skeleton parity fix that landed alongside this doc to prevent suspense-resolution layout reflow. |
