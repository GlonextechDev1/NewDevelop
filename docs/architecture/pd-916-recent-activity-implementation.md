# PD-916 — Recent Activity Panel Implementation Reference

> **Parent story:** [PD-915 — Task 10.2 — Build "Recent Activity" Panel](https://glonextech.atlassian.net/browse/PD-915).
> **This subtask:** [PD-916 — Document Recent Activity Panel Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-916) — operational close-out reference for what landed under PD-918 (build + microcopy + handlers + telemetry enum + page composition + loading skeleton, absorbed) and PD-917 (visual clarity + accessibility spec + three audit patches).
>
> **Companion documents:**
>
> - [`docs/usability/pd-917-recent-activity-accessibility.md`](../usability/pd-917-recent-activity-accessibility.md) — the **visual-clarity + accessibility + microcopy spec**. Authoritative source for *what* every string says, *which* ARIA role each element uses, *why* the panel is a server component at v1, *why* the telemetry enum is forward-declared with no runtime emitters, *what* every CTA's aria-label announces, and *why* the strip and panel coexist with distinct telemetry prefixes and disjoint query shapes. This doc is PD-917's **operational counterpart**: file inventory, request lifecycle, extension recipes, testing seam reference, local-dev runbook.
> - [`docs/qa/pd-919-recent-activity-cross-device-test.md`](../qa/pd-919-recent-activity-cross-device-test.md) — the **verified contract** (not yet filed; owned by PD-919). Consumes PD-917 §7 (acceptance gate), Appendix E (per-fixture render matrix), Appendix F (keyboard / SR matrix) as direct inputs. This doc's §7 extension recipes cite future PD-919 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-912-quick-action-strip-implementation.md`](./pd-912-quick-action-strip-implementation.md) — the **immediate structural precedent**. The Quick Action Strip is the page-level surface sitting directly above this panel; PD-912 authored the client-component variant of the dispatcher/digest pattern the panel's server-component counterpart adapts. Several ADRs and recipes in this doc reference PD-912 as the divergence anchor.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The panel is composed into the shell's `sections` slot (PD-864 ADR-2) as a sibling to `ProfileSummaryCards`, `QuickActionStrip`, and the registry-driven sections; PD-867 owns the route segment, the shell, the registry, the four state files, and the data path. PD-916 picks up where PD-867 left off — the moment `page.tsx` renders `<RecentActivityPanel profile={profile} />` inside the `sections` fragment.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. The `sections` slot's opacity contract (the shell does not inspect its children) is what permits the panel to live alongside the strip and the registry-driven sections without shell edits.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **hero implementation reference**. Source for the 5-action cluster pattern, per-profile URL builder, telemetry seam, and closed-enum Shape B precedent. Where the panel and hero diverge (server component vs client, no stub tile, no disabled-state, forward-declared telemetry), the divergences are called out inline in §5.
> - [`docs/architecture/pd-898-tab-navigation-implementation.md`](./pd-898-tab-navigation-implementation.md) — the **tab navigation implementation reference**. Source for the Shape B telemetry precedent chain cited in §5 ADR-4.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-917 → PD-912 → PD-916 (this doc) → the file you are about to edit**. PD-867 explains *what the route looks like and where the panel slots in*; PD-917 explains *what every stream's string says and which ARIA role fires when*; PD-912 gives *the immediate dispatcher/digest-pattern precedent you will compare against*; PD-916 (this doc) tells you *which file does what* and *how to extend or upgrade each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Component build (`RecentActivityPanel.tsx`) | Shipped | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1 — File inventory · §2 — Request lifecycle · §3 — Component composition · §4 — Data flow |
| Microcopy module (`recent-activity-copy.ts`) | Shipped | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) (post-audit patch applied under PD-917 §4.5) | §1 — File inventory · §4.2 — Copy lookup |
| Handler seam (`recent-activity-handlers.ts`) | Shipped | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1 — File inventory · §4.3 — URL build · §7 — Extension recipes |
| Telemetry extension (`hero-telemetry.ts` amendment) | Shipped — **forward-declared with no emitters at v1** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1 — File inventory · §2.4 — (non-)emit behaviour · §5 — ADR-4 · §7 — Recipe C |
| Page + loading composition | Shipped | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1 — File inventory · §2.1 — Page composition · §2.5 — Loading |
| Visual clarity & accessibility spec | Shipped | [PD-917](https://glonextech.atlassian.net/browse/PD-917) | §5 — ADRs · §6 — Runbook · §8 — Verified contract |
| Implementation reference (this doc) | In progress | [PD-916](https://glonextech.atlassian.net/browse/PD-916) | — |
| Cross-device QA plan | Not started | [PD-919](https://glonextech.atlassian.net/browse/PD-919) | §6 — Runbook · §7 — Extension recipes (cite future scenarios as regression guards) |
| Live count feeds (flips to client component) | Deferred — no ticket yet | — | §7 — Recipe A · §9 — Known limitations |
| Destination-page `filter=recent` / `filter=responses` honouring | Deferred — no ticket yet | — | §9 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands | — | §7 — Recipe C · §9 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build next. New design decisions belong in a new usability spec; microcopy belongs in PD-917 Appendix B; QA scenarios belong in PD-919.

---

## §1 — File inventory (PD-915 diff)

Every file that exists in service of the Recent Activity panel as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and the **spec section** that ratifies it.

### 1.1 Panel UI layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `RecentActivityPanel.tsx` | New | PD-918 + PD-917 patches | **Server component**. Renders the `<section aria-labelledby>` landmark with a visible `<h2>` heading + description, and a `role="group"` inner grid of 4 `StreamRow` children. No `"use client"` directive; no state; no effects. Four plain `<Link prefetch={false}>` CTAs with interpolated `aria-label`. | PD-917 §1.1 (placement), §3 (ARIA ADRs), §5 (responsive), §6.1 (server-side posture) |
| `recent-activity-copy.ts` | New | PD-918 (post-PD-917 §4.5 audit patch) | Single source of truth for every string rendered by the panel — landmark heading, description (interpolated with `{firstName}`), group ARIA template, and for each of the 4 streams: `label`, `emptyValue`, `description`, `cta`, `ctaAriaTemplate`. `as const` locks the literal types. | PD-917 Appendix B (verbatim mirror), §4.3 (per-string verdict) |
| `recent-activity-handlers.ts` | New | PD-918 | Pure `buildRecentActivityHrefs(profile)` → `{uploads, requests, providerResponses, shares}`. Uses `URLSearchParams` so unusual first names round-trip cleanly. Returns 4 hrefs; no React, no fetch, no UI imports — importable from route handlers, tests, and QA probes without dragging the component. | PD-917 Appendix C (ratifies the 4-destination map) |
| `index.ts` | Amended | PD-918 | Barrel re-exports for `RecentActivityPanel`, `RECENT_ACTIVITY_COPY`, `type RecentActivityCopy`, `buildRecentActivityHrefs`, `type RecentActivityHrefs`. Alphabetical clustering preserved. | n/a — mechanical |

### 1.2 Telemetry layer — `src/lib/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `hero-telemetry.ts` | Amended | PD-918 | Adds the **7th** closed-enum `RECENT_ACTIVITY_ACTION_IDS` (4 ids: `recent-activity-view-uploads`, `recent-activity-view-requests`, `recent-activity-view-provider-responses`, `recent-activity-view-shares`) and widens `ProfileDetailActionId`. **No runtime emitters at v1** — the panel is a server component with no `onClick` handlers. Call sites are forward-declared for the future client upgrade. | PD-917 §6.1 (Shape B precedent, 7th), Appendix D (verbatim amendment) |

### 1.3 Page composition layer — `src/app/(protected)/family-vault/[profileId]/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `page.tsx` | Amended | PD-918 | Imports `RecentActivityPanel` from the barrel; renders it inside the `sections` fragment below `<QuickActionStrip />` and above the registry-driven `.map()` that emits the 6 section components. | PD-917 §1.1 (slot activation), §1.2 (visual hierarchy) |
| `loading.tsx` | Amended | PD-918 | Adds a 4-row skeleton cluster mirroring the live panel's grid: heading skeleton + description skeleton + 4 tiles with icon / label / value / description / CTA skeletons. Sits between the Quick Action Strip skeleton and the section stack skeleton. | n/a — mechanical mirror |

### 1.4 Inherited / shared dependencies (no edits — read-only usage)

| File | Role to the panel |
|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | `interpolate(template, vars)` helper — the panel imports this function (not the copy) to substitute `{firstName}` into description, group ARIA, and 4 CTA aria-labels. |
| `src/components/ui/Card.tsx` | `<Card>` + `<CardContent>` — the glass-surfaced wrapper around the 4-row grid. |
| `src/config/routes.ts` | `ROUTES.uploads`, `ROUTES.requests`, `ROUTES.shares` — stable route constants consumed by `buildRecentActivityHrefs`. |
| `src/lib/profile-detail/types.ts` | `DetailProfile` shape — the panel's sole prop. |
| `src/lib/utils.ts` | `cn(...)` — classname merge used by the row primitives. |
| `lucide-react` | `Upload`, `Inbox`, `FileSearch`, `Share2`, `ArrowRight` icons; `type LucideIcon`. |

### 1.5 Files explicitly **not** touched

| File | Why |
|---|---|
| `src/components/profile-detail/section-registry.ts` | The panel is **not** a registry entry. The registry-length-parity invariant (PD-855 §F §8) remains at N=6. |
| `src/components/profile-detail/ProfileSectionNav.tsx` | The panel has no nav slot; it is a digest surface, not a section. |
| `src/app/uploads/page.tsx`, `src/app/requests/page.tsx`, `src/app/shares/page.tsx` | Destination pages — this ticket does not yet honour the `filter=recent` / `filter=responses` queries the panel emits. See §9 known limitations. |
| `src/components/profile-detail/QuickActionStrip.tsx` | The strip is the sibling initiate-surface directly above. Its destination shapes (`mode=records`) remain disjoint from the panel's (`filter=recent` / `filter=responses`) — see §5 ADR-6. |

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
    * **`<RecentActivityPanel profile={profile} />` (server component — flattened into the RSC payload at SSR).**
    * `{sections.map(…)}` — 6 server-component sections from the registry.

The shell does not know or care which children are client vs. server — it simply renders the fragment. The `sections` slot is opaque to the shell (PD-864 ADR-2).

### 2.2 No client hydration (for this panel)

Unlike the Quick Action Strip (which ships a client chunk for its stub timer and telemetry handlers), the Recent Activity panel emits no client code. There is no `"use client"` directive in `RecentActivityPanel.tsx`, no `useState`, no `useRef`, no `useEffect`. The `<Link>` CTAs are resolved as standard `<a>` tags at render time; browser-native navigation handles activation.

Consequence for the RSC payload (Next.js App Router dev mode):

* The Flight payload emits `StreamRow` prop objects (`432: {"icon": "$Y", "label": "Uploads", "emptyValue": "No recent uploads", …}`) and nested element descriptors for the `<section>`, `<h2>`, `<p>`, `<Card>`, `<CardContent>`, grid `<div>`, and 4 `StreamRow` trees. These are NOT wrapped in a `$L<id>` module reference (which is reserved for client components); they're inline server-component output.
* PD-919's SSR probe will assert the panel's content appears in both the `__next_f.push(...)` RSC payload *and* (in a production build) in the inlined HTML body. In dev mode, content often appears only in the Flight payload with client-component hydration placeholders — this is expected and documented in PD-919's pre-test setup.

### 2.3 Initial render output

At peak stability (after Flight payload resolves + any surrounding client components hydrate), the panel's DOM is:

```html
<section aria-labelledby="recent-activity-heading" class="flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <h2 id="recent-activity-heading" class="text-base font-bold text-foreground sm:text-lg">
      Recent activity
    </h2>
    <p class="text-sm text-foreground-secondary">
      The latest uploads, requests, provider responses, and shares for {firstName}.
    </p>
  </div>
  <div class="glass rounded-card shadow-sm">
    <div class="p-md">
      <div role="group"
           aria-label="Recent activity for {firstName}"
           class="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-4">
        <!-- 4 x StreamRow, in order: Uploads, Requests, Provider responses, Shares -->
        <div class="flex h-full flex-col gap-tight rounded-lg border border-border/60 bg-card/60 px-md py-sm">
          <div class="flex items-center gap-sm">
            <span aria-hidden="true" class="flex h-8 w-8 items-center justify-center rounded-md bg-teal-pale/40 text-foreground">
              <svg data-lucide="upload" …>…</svg>
            </span>
            <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Uploads</span>
          </div>
          <div class="text-sm font-semibold text-muted-foreground">No recent uploads</div>
          <div class="text-xs text-foreground-secondary">Files added to this profile appear here.</div>
          <a href="/uploads?profileId=…&profileName=…&filter=recent"
             aria-label="View all uploads for {firstName}"
             class="mt-auto inline-flex min-h-[44px] items-center text-sm font-semibold text-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md">
            <span>View all uploads</span>
            <svg data-lucide="arrow-right" aria-hidden="true" class="ml-xs" size="14">…</svg>
          </a>
        </div>
        <!-- …3 more rows in identical shape, with different icon / strings / href… -->
      </div>
    </div>
  </div>
</section>
```

### 2.4 Click-to-(non-)emit lifecycle

At v1, the panel emits **no** telemetry. A user tapping any CTA triggers:

1. Browser-native navigation to the `<Link>`'s `href`.
2. No `console.info("[hero-action]", …)` breadcrumb (no `onClick` handler exists).
3. Next.js resolves the destination route as normal.

**Deliberate non-stance.** PD-917 §6.4 explicitly lists: no scroll-depth emission, no hover ingress, no dwell time, no tap emission at v1. The `RECENT_ACTIVITY_ACTION_IDS` enum exists as a closed tuple in `hero-telemetry.ts` (4 ids) so:

* PD-919 has a stable schema to assert against ("tap must NOT emit `[hero-action]`").
* The future client upgrade lands the four `trackHeroAction(...)` call sites in one pass with no enum churn (see §7 Recipe C).

### 2.5 Suspense fallback (`loading.tsx`)

When `getProfileById()` is awaiting, Next.js renders the segment-level `loading.tsx`. The panel's skeleton block is:

```html
<div class="mb-lg flex flex-col gap-sm">
  <div class="flex flex-col gap-[2px]">
    <Skeleton class="h-5 w-40" />      <!-- heading -->
    <Skeleton class="h-3 w-72" />      <!-- description -->
  </div>
  <Card>
    <CardContent>
      <div class="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-4">
        <!-- 4 x row skeleton: icon-chip + label + value + description + CTA -->
      </div>
    </CardContent>
  </Card>
</div>
```

The responsive breakpoints (`grid-cols-1 / sm:grid-cols-2 / lg:grid-cols-4`) mirror the live panel's grid exactly, so the layout does not reflow when the suspense boundary resolves.

---

## §3 — Component composition

### 3.1 React tree

```
<RecentActivityPanel profile={profile}>          (server component; default export)
└─ <section aria-labelledby="recent-activity-heading">
   ├─ <div> (heading cluster)
   │  ├─ <h2 id="recent-activity-heading">       Recent activity
   │  └─ <p>                                      {interpolated description}
   └─ <Card>
      └─ <CardContent>
         └─ <div role="group" aria-label={groupLabel}> (4-row grid)
            ├─ <StreamRow icon={Upload}          …/>   Uploads
            ├─ <StreamRow icon={Inbox}           …/>   Requests
            ├─ <StreamRow icon={FileSearch}      …/>   Provider responses
            └─ <StreamRow icon={Share2}          …/>   Shares
```

### 3.2 One local sub-component

`StreamRow` is declared inside `RecentActivityPanel.tsx` (not extracted to its own file) because:

* It is not reused anywhere else on the page.
* Its prop shape is a tight subset of the panel's concerns — `icon`, `label`, `emptyValue`, `description`, `cta`, `ctaAriaLabel`, `href`. No parent besides `RecentActivityPanel` consumes it.
* Extracting it into a sibling file would split the accessibility contract (the rows' `aria-label` / `aria-hidden` conventions) across two files, which PD-917 §3 treats as one contract.

### 3.3 Module-level constants

Five `cn(...)`-composed class strings are defined at module scope so they are allocated once per module load (not per render):

* `ROW_BASE_CLASS` — shared row outer-container styling.
* `ROW_ICON_CLASS` — the 32×32 icon-chip.
* `ROW_LABEL_CLASS` — uppercase label typography.
* `ROW_VALUE_CLASS` — empty-state value typography.
* `ROW_DESCRIPTION_CLASS` — description typography.
* `ROW_CTA_CLASS` — CTA link styling with focus ring + min-target.

None of them use `useMemo`. Class strings are static, referenced as identifiers — no render-time recomputation.

---

## §4 — Data flow

### 4.1 Prop shape

```tsx
interface RecentActivityPanelProps {
  profile: DetailProfile;
}
```

The panel reads only `profile.id` and `profile.firstName`. `profile.profileType` flows through `buildRecentActivityHrefs(profile)` but is unused at v1 — reserved for future per-type disablement (see §9).

### 4.2 Copy lookup (static, module-level)

`RECENT_ACTIVITY_COPY` is imported at module scope:

```ts
import { RECENT_ACTIVITY_COPY } from "./recent-activity-copy";
```

Three interpolated strings are computed once per render:

* `landmark.description` → substituted with `{firstName}` via `interpolate(template, vars)`.
* `landmark.groupAriaTemplate` → substituted.
* 4 × `streams.*.ctaAriaTemplate` → substituted.

Non-interpolated strings (heading, per-stream `label` / `emptyValue` / `description` / `cta`) are read verbatim.

### 4.3 URL build

```ts
const hrefs = buildRecentActivityHrefs(profile);
// => { uploads: "/uploads?profileId=…&profileName=…&filter=recent",
//      requests: "/requests?profileId=…&profileName=…&filter=recent",
//      providerResponses: "/requests?profileId=…&profileName=…&filter=responses",
//      shares: "/shares?profileId=…&profileName=…&filter=recent" }
```

No `useMemo` wrapping — the panel is a server component; the function runs once per SSR pass. Encoding is delegated to `URLSearchParams` so names with `&`, `?`, spaces, or unicode round-trip cleanly through the destination page's `useSearchParams()` reads.

### 4.4 No telemetry context; no emit

The panel does **not** build a `telemetryContext` object. It does **not** import `trackHeroAction` or `RecentActivityActionId`. The 4 `<Link>` CTAs have `aria-label`, `prefetch={false}`, and `className` — no `onClick`.

When the future client upgrade lands, the file gains a `"use client"` directive at the top and each CTA grows `onClick={() => trackHeroAction("recent-activity-view-uploads", { profileId: profile.id, profileType: profile.profileType })}` (verbatim the PD-911 pattern). The enum pre-exists; no schema change.

### 4.5 No state, no effects

There are no `useState`, `useRef`, `useEffect`, `useCallback`, or `useMemo` hooks in the panel. Re-render cost is a static function of the prop shape (four interpolation calls + four URL-builder outputs + four sub-component renders). A new `profile` prop triggers a fresh render; identity equality is not checked because the parent page is itself a server component that only re-renders on route change.

---

## §5 — Load-bearing ADRs

### ADR-1 — Server component at v1

The panel carries no `"use client"` directive. It is a pure server component. Rationale:

* **No state.** Four stream rows, four navigating CTAs. There is nothing to toggle or hydrate.
* **No telemetry emission at v1.** CTAs are plain links; no `onClick` means no client handler means no hydration boundary needed.
* **Bundle hygiene.** Every page-level surface that can be server-side stays server-side so the profile detail page's client bundle (already holding `<ProfileHeroQuickActions>`, `<ProfileSummaryCards>`, `<QuickActionStrip>`) does not grow unnecessarily.
* **Upgrade path is cheap.** When live count feeds land (§7 Recipe A), the file flips to `"use client"` in one edit. No other code changes.

Divergence from PD-912 ADR-1 (Quick Action Strip is a client component): the strip's `Manage profile` tile owns interactive stub-timer state (`useState` + `useRef` + `useEffect`), and all five tiles emit telemetry — neither is true of the panel.

### ADR-2 — Closed prop surface

```tsx
interface RecentActivityPanelProps {
  profile: DetailProfile;
}
```

No registry dependency, no page-layout assumptions, no shell handles. The panel is drop-in reusable under any scaffold that can supply a `DetailProfile`-shaped object (per PD-915's "reusable" acceptance criterion). Rationale matches PD-912 ADR-2 verbatim; they differ only in the prop name.

### ADR-3 — Four navigating CTAs, no declarative stub

Every row's CTA routes to a real destination. There is no 5th "Coming soon" row, no `-stub` suffix in the telemetry enum, no inline `role="status"` message. Rationale:

* The panel is a *reflect* surface. All reflective streams already have corresponding list destinations (`/uploads`, `/requests`, `/shares`); the panel links to them with `filter=recent` / `filter=responses` soft-hint queries.
* The strip (PD-911) is an *initiate* surface whose 5th tile (`Manage profile`) has no destination yet; the declarative-stub pattern (PD-870 §6) was the correct treatment there.
* If a future stream (e.g. "Starred activity") lacks a destination, it should be added as a 5th row with a `-stub` suffix on its telemetry id, mirroring PD-911 §6.2's convention. See §7 Recipe B.

### ADR-4 — Forward-declared telemetry enum (Shape B, 7th application)

`hero-telemetry.ts` now hosts **7** closed enums, one per surface. `RECENT_ACTIVITY_ACTION_IDS` is the 7th (after `HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`, `HEALTH_BASICS_ACTION_IDS`, `SECTION_NAV_ACTION_IDS`, `QUICK_ACTION_STRIP_ACTION_IDS`). The panel owns its own narrow enum rather than re-using the strip's or summary-cards' ids because:

* The panel's action semantics diverge: *reflect* vs *initiate* (strip) vs *summarise* (summary cards).
* Analytics segmentation should key off the `recent-activity-…` prefix (cheap substring match).
* Diffing `recent-activity-view-uploads` against the strip's `strip-upload-document` measures which entry surface the user prefers for the same upstream destination (parallel to PD-912 ADR-5's hero/strip diff rationale).

**Novel variant:** v1 has zero runtime emitters (no call site invokes `trackHeroAction` with any of the 4 ids). The enum is *forward-declared*. Rationale: the panel is server-side at v1 (ADR-1) and pure `<Link>` CTAs can't attribute taps to stream-specific data until live feeds arrive. PD-919 will assert the non-emission; the future client upgrade will retrofit the call sites without enum churn.

### ADR-5 — Semantic layering: `<section>` + `<h2>` + `role="group"`

The wrapper is an HTML `<section>` with `aria-labelledby="recent-activity-heading"` pointing at a visible `<h2>`. The inner grid carries `role="group"` with a personalised `aria-label="Recent activity for {firstName}"`. Rationale:

* **`<section>` over `<aside>`:** The panel is main content, not a tangential note.
* **`<h2>` level** matches the registry sections below, giving the panel equal heading-outline weight (PD-917 §3.5).
* **`role="group"` over Listbox / Grid / Toolbar:** the rows are not selectable collection items, not a 2D spatial widget, and not a cluster of peer actions with arrow-key navigation. They are content blocks with trailing CTAs.
* **Two-layer ARIA (section name + group label)** so screen readers can announce both the page region ("region: Recent activity") and the personalised context on focus-enter ("group: Recent activity for Margaret").

### ADR-6 — Disjoint query shapes vs the strip

The strip and the panel share three route families (`/uploads`, `/requests`, `/shares`) but emit disjoint query shapes:

| Route | Strip query | Panel query |
|---|---|---|
| `/uploads` | `profileId=…&profileName=…` | `profileId=…&profileName=…&filter=recent` |
| `/requests` | `profileId=…&profileName=…` | `profileId=…&profileName=…&filter=recent` (Requests) OR `filter=responses` (Provider responses) |
| `/shares` | `profileId=…&profileName=…&mode=records` | `profileId=…&profileName=…&filter=recent` |

Absence of either query defaults the destination page to its hero-originated profile-access flow, preserving backward compatibility with pre-PD-910 / pre-PD-915 links. Tests can import both `buildQuickActionStripHrefs` and `buildRecentActivityHrefs` to assert disjointness without rebuilding URLs inline.

### ADR-7 — Shared `/requests` route between Requests and Provider responses streams

The `Requests` stream CTA and the `Provider responses` stream CTA both link to `/requests?…`, keyed only by `filter=recent` vs `filter=responses`. Rationale:

* **User mental model diverges** ("what I've asked for" vs "what clinics sent back"), so the panel renders them as two separate rows with two separate descriptions and two separate telemetry ids.
* **Data model converges** — both are rows on the same `requests` table, just differently filtered. Spinning up a separate `/responses` route for v1 would duplicate the list-page scaffolding without changing the schema.
* **Future split is cheap.** If the responses page diverges visually (different columns, different actions), the destination can split into `/requests` + `/responses`; `buildRecentActivityHrefs` changes in one line, the microcopy stays, the telemetry enum stays.

---

## §6 — Local-dev runbook

### 6.1 Observing the panel

```
npm run dev
open http://localhost:3000/family-vault/margaret
```

Scroll past the hero and the strip — the panel sits immediately below, above the 6 section stack.

### 6.2 Observing SSR output

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$html = $r.Content
# Heading + description
$html.IndexOf("recent-activity-heading")                    # should be > 0
$html.IndexOf("The latest uploads, requests, provider responses, and shares")  # should be > 0
# Group ARIA
$html.IndexOf('aria-label="Recent activity for Margaret"')   # or look for 'Recent activity for Margaret'
# Four streams
([regex]::Matches($html, "No recent uploads")).Count         # 2 (HTML + Flight mirror)
([regex]::Matches($html, "No recent requests")).Count        # 2
([regex]::Matches($html, "No recent provider responses")).Count  # 2
([regex]::Matches($html, "No recent shares")).Count          # 2
# Four CTA destinations
([regex]::Matches($html, "filter=recent")).Count             # 6 (uploads + requests + shares, each HTML + Flight)
([regex]::Matches($html, "filter=responses")).Count          # 2 (Provider responses, HTML + Flight)
# Arrow icon
([regex]::Matches($html, "lucide-arrow-right")).Count        # 8 (4 CTAs x HTML + Flight)
```

### 6.3 Observing the (non-)telemetry posture

```
# Open DevTools → Console
# Tap any of the 4 CTAs
# Expected: browser navigates; Console shows zero "[hero-action]" log lines.
```

If an `[hero-action]` line appears after a tap, the panel has been (accidentally) upgraded to a client component; check for a `"use client"` header or an `onClick` prop on any `<Link>` in `RecentActivityPanel.tsx`.

### 6.4 Verifying microcopy parity

```pwsh
# Grep the source module
Get-Content src/components/profile-detail/recent-activity-copy.ts

# Grep SSR output for verbatim strings
$strings = @(
  "Recent activity",
  "The latest uploads, requests, provider responses, and shares for",
  "No recent uploads", "Files added to this profile appear here.", "View all uploads",
  "No recent requests", "Record requests you've sent appear here.", "View all requests",
  "No recent provider responses", "Clinics' replies to record requests land here.", "View provider responses",
  "No recent shares", "Records shared with trusted contacts show here.", "View all shares"
)
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$strings | ForEach-Object { "$_ = $(([regex]::Matches($r.Content, [regex]::Escape($_))).Count)" }
```

All 14 strings should return ≥ 1 hit. Strings with `'` must use U+2019 (curly) apostrophes, not U+0027 — a straight-apostrophe diff is a PD-919 microcopy-parity bug.

### 6.5 Observing the skeleton

In a terminal, simulate a slow backend:

```ts
// src/lib/api/profile.ts (temporary, revert after testing)
export async function getProfileById(id: string) {
  await new Promise(r => setTimeout(r, 2000));
  // … existing implementation …
}
```

Navigate to the profile URL — the skeleton renders for ~2s with the 4-row cluster visible between the strip skeleton and the section-stack skeleton.

---

## §7 — Extension recipes

### Recipe A — Flip to a client component with live count feeds

**When:** Live upload / request / response / share count feeds (or hook equivalents like `useProfileUploads(id, { limit: 3, sort: 'recent' })`) become available.

**Diff:**

1. Prepend `"use client";` to `RecentActivityPanel.tsx`.
2. Import the hooks: `import { useProfileUploads, useProfileRequests, useProfileResponses, useProfileShares } from "@/lib/hooks/activity";`
3. Inside the component, call each hook once. Each returns `{ items, isLoading }`.
4. Pass `items: string[]` (or a richer structure) as a new prop to `StreamRow`. Render as a `<ul>` beneath the description; show the `emptyValue` only when `items.length === 0`.
5. Add `onClick={() => trackHeroAction("recent-activity-view-uploads", { profileId: profile.id, profileType: profile.profileType })}` to each CTA (4 call sites).
6. Update `loading.tsx` if the skeleton needs list items (currently has none).
7. PD-919's acceptance gate splits: microcopy parity remains unchanged; telemetry assertion flips from "must NOT emit" to "must emit exactly once, before navigation".

**Spec touch:** PD-917 §6.1 gains a "v2 client posture" paragraph; §9.1 / §9.2 known limitations are retired.

### Recipe B — Add a 5th stream (e.g. Starred activity)

**When:** A new reflect stream is added that does not yet have a destination (`/starred?…`). The 5th row follows the declarative-stub pattern from PD-911.

**Diff:**

1. Extend `RECENT_ACTIVITY_COPY.streams` with a `starred` key: `{ label, emptyValue, description, cta: "Manage starred items", ctaAriaTemplate, stubMessage }` (the last field is new to this file — mirror PD-911's `manageProfile.stubMessage`).
2. Extend `buildRecentActivityHrefs` to omit the `starred` key (matches PD-911's omission of `manageProfile`) — the 5th row gets no href.
3. Add `"recent-activity-view-starred-stub"` to `RECENT_ACTIVITY_ACTION_IDS`.
4. Flip the panel to `"use client"` (now needed for the stub timer).
5. Follow PD-911's `STUB_MESSAGE_DURATION_MS` + `useRef<ReturnType<typeof setTimeout>>` pattern.
6. File a PD-917-style audit patch if any new copy lands asymmetric with the other 4 streams.

**Spec touch:** PD-917 §2.2 ("Why no fifth stub row") is deleted; §2 table gains a row; §6 telemetry enum grows to 5 ids. PD-919 adds stub scenarios matching PD-913's templates.

### Recipe C — Swap the telemetry sink for an analytics provider

**When:** A real analytics pipeline (Segment, Posthog, custom backend endpoint) replaces the `console.info` v1 sink.

**Diff:** `src/lib/profile-detail/hero-telemetry.ts` only. The body of `trackHeroAction(...)` swaps from `console.info(…)` to `analytics.track(…)`. **No panel edit.** Every existing call site — hero, summary cards, strip, (future) panel — continues to work unchanged. This is the payoff for the seam-over-wiring pattern established in PD-872 and ratified by every subsequent Shape B surface.

**Spec touch:** Hero-telemetry module-level JSDoc updates; no per-surface spec changes.

### Recipe D — Honour `filter=recent` / `filter=responses` on destination pages

**When:** The `/uploads`, `/requests`, `/shares` destination pages are updated to read and act on the filter queries the panel emits.

**Diff (per destination page):**

1. Read `searchParams.filter` via `useSearchParams()` (client page) or `searchParams` prop (server page).
2. If `filter === "recent"`, sort the list by `createdAt DESC` or apply a 30-day cut-off.
3. If the page is `/requests` and `filter === "responses"`, show only requests with `status === 'responded'` (or equivalent).
4. Surface an inline `<div role="status">Filtered: recent {uploads|requests|responses|shares}</div>` banner with a "Clear filter" button that strips the query.

**Spec touch:** Each destination page's implementation doc gains a "query-param vocabulary" section; PD-919 adds end-to-end scenarios that follow each panel CTA and assert the filter is applied server-side.

---

## §8 — Verified contract summary

The following invariants hold as of PD-916 (this doc). PD-919 will mechanically verify each.

### User-observable invariants (PD-917 §7 ratified)

1. The `<section>` landmark is present with accessible name `Recent activity`.
2. A visible `<h2>` renders `Recent activity`.
3. The landmark description renders below the heading with interpolated `{firstName}`.
4. The inner grid carries `role="group"` with `aria-label="Recent activity for {firstName}"`.
5. Exactly 4 stream rows render, in the order Uploads → Requests → Provider responses → Shares.
6. Every row's icon is `aria-hidden="true"`.
7. Every row's empty-state value text matches `recent-activity-copy.ts` byte-for-byte.
8. Every CTA is a `<Link>` with `prefetch={false}`, `min-h-[44px]`, and a focus-visible ring.
9. Every CTA's `aria-label` is the interpolated `ctaAriaTemplate`.
10. Every CTA's `href` matches `buildRecentActivityHrefs(profile)` byte-for-byte.
11. Tapping a CTA does **not** emit `[hero-action]` at v1 (server-side navigation).
12. No exclamation marks, emojis, "Coming soon", "Not available", or straight apostrophes appear on the panel.

### Implementation-layer invariants

13. `RecentActivityPanel.tsx` has no `"use client"` directive at v1.
14. `RECENT_ACTIVITY_ACTION_IDS` has exactly 4 entries, all prefixed `recent-activity-…`.
15. `ProfileDetailActionId` union contains `RecentActivityActionId`.
16. `buildRecentActivityHrefs(profile)` returns exactly 4 keys: `uploads`, `requests`, `providerResponses`, `shares`.
17. `buildRecentActivityHrefs(profile).requests.includes("filter=recent") === true` and `.providerResponses.includes("filter=responses") === true`.
18. The panel reads only `profile.id` and `profile.firstName` (plus `profile.profileType` via the URL builder, unused at v1).
19. `PROFILE_SECTIONS.length === 6` (registry-length-parity invariant, PD-855 §F §8 — panel is a distinct surface).
20. The barrel (`src/components/profile-detail/index.ts`) re-exports `RecentActivityPanel`, `RECENT_ACTIVITY_COPY`, `type RecentActivityCopy`, `buildRecentActivityHrefs`, and `type RecentActivityHrefs`.

---

## §9 — Known limitations

1. **No live counts at v1.** Every row renders the empty-state value regardless of actual profile state. Recipe A describes the upgrade path.
2. **No tap telemetry at v1.** The enum is forward-declared; runtime emitters arrive with Recipe A.
3. **Destination pages don't yet honour `filter=recent` / `filter=responses`.** The panel appends the query; the pages ignore it. Recipe D describes the honouring pass.
4. **No deep-link anchor.** The `<section>` has no `id` / `scroll-mt-*`; external links like `#recent-activity` won't auto-scroll cleanly. If needed, add `id="recent-activity"` + `scroll-mt-2xl` (matching the registry section pattern) — this is a single-line change.
5. **No per-type disablement.** `DetailProfile.profileType` flows through the URL builder but is unused at v1. Guardian-managed or "view-only" profile variants may need to hide or disable specific CTAs in future.
6. **Retroactive spec ordering.** Per PD-917's Load-bearing decision, the a11y spec (PD-917) and this doc (PD-916) were authored *after* PD-918 shipped the component. If PD-919 surfaces divergences between the code and these docs, the **docs are authoritative** and the code is the bug — file a follow-up patch.

---

## Appendix — Referencing this file from PRs

When a PR touches the Recent Activity panel, link it to this doc in the PR description:

```md
- Respects PD-916 §5 ADR-1 (server component at v1) — added a client-side effect? Flip `"use client"` and update Recipe A's status.
- Respects PD-916 §5 ADR-4 (forward-declared telemetry) — added an emitter? Update §8 invariant 11.
- Respects PD-916 §5 ADR-6 (disjoint query shapes vs strip) — changed a destination query? Update §5 ADR-6 table + PD-917 Appendix C.
- Respects PD-916 §1.5 (registry is untouched) — moved the panel into the registry? Update PD-855 §F §8 + PD-864 ADR-3.
```

Every PD-919 scenario cross-references a numbered invariant from §8 above. Deleting an invariant without retiring the matching scenario (or vice versa) is a doc-code drift that this-doc's "Respects" annotations are designed to surface in code review.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-916 | 2026-04-19 | Initial implementation reference. Ratifies PD-918 file inventory (3 new + 4 amended), PD-917 audit patches, and 7 load-bearing ADRs. Cross-references PD-912 as structural precedent; documents the server-component-at-v1 posture and forward-declared telemetry enum as divergences from PD-912's client-component pattern. |
