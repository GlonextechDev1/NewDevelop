# PD-912 — Quick Action Strip Implementation Reference

> **Parent story:** [PD-910 — Task 10.1 — Build Quick Action Strip](https://glonextech.atlassian.net/browse/PD-910).
> **This subtask:** [PD-912 — Document Quick Action Strip Implementation and Usage](https://glonextech.atlassian.net/browse/PD-912) — operational close-out reference for what landed under PD-911 (build + microcopy + telemetry + handlers, absorbed) and PD-914 (visual clarity + accessibility spec).
>
> **Companion documents:**
>
> - [`docs/usability/pd-914-quick-action-strip-accessibility.md`](../usability/pd-914-quick-action-strip-accessibility.md) — the **visual-clarity + accessibility + microcopy spec**. Authoritative source for *what* every string says, *which* ARIA role each element uses, *when* the declarative-stub pattern fires, *why* `role="group"` was chosen over `toolbar` / `menu`, *what* every tile's aria-label announces, and *why* the hero and strip coexist with distinct telemetry enums. This doc is PD-914's **operational counterpart**: file inventory, request lifecycle, extension recipes, testing seam reference, local-dev runbook.
> - [`docs/qa/pd-913-quick-action-strip-cross-device-test.md`](../qa/pd-913-quick-action-strip-cross-device-test.md) — the **verified contract** (not yet filed; owned by PD-913). Consumes PD-914 §7 (20-item acceptance gate), Appendix E (render matrix), Appendix F (keyboard / SR matrix) as direct inputs. This doc's §7 extension recipes cite future PD-913 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The strip is composed into the shell's `sections` slot (PD-864 ADR-2) as a sibling to `ProfileSummaryCards`; PD-867 owns the route segment, the shell, the registry, the four state files, and the data path. PD-912 picks up where PD-867 left off — the moment `page.tsx` renders `<QuickActionStrip profile={profile} />` inside the `sections` fragment.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. The `sections` slot's opacity contract (the shell does not inspect its children) is what permits the strip to live alongside the registry-driven sections without shell edits.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **hero implementation reference**. The closest precedent structurally: client component with 5-action cluster, declarative-stub pattern, telemetry seam, per-profile URL builder. PD-912 mirrors its shape and borrows several recipe patterns. Where the strip and hero diverge (no disabled-state rule, different telemetry prefix, no primary variant tile), the divergences are called out inline.
> - [`docs/architecture/pd-898-tab-navigation-implementation.md`](./pd-898-tab-navigation-implementation.md) — the **tab navigation implementation reference**. Source for the Shape B telemetry precedent chain cited in §5 ADR-5.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-914 → PD-912 (this doc) → the file you are about to edit**. PD-867 explains *what the route looks like and where the strip slots in*; PD-914 explains *what every tile's string says and which ARIA role fires when*; PD-912 (this doc) tells you *which file does what* and *how to extend or retire each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Component build (`QuickActionStrip.tsx`) | Shipped | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §1 — File inventory · §2 — Request lifecycle · §3 — Component composition · §4 — Data flow |
| Microcopy module (`quick-action-strip-copy.ts`) | Shipped | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) (post-audit patch applied under PD-914 §4.5) | §1 — File inventory · §4.2 — Copy lookup |
| Handler seam (`quick-action-strip-handlers.ts`) | Shipped | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §1 — File inventory · §4.3 — URL build · §7 — Extension recipes |
| Telemetry extension (`hero-telemetry.ts` amendment) | Shipped | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §1 — File inventory · §2.4 — Click-to-emit · §5 — ADR-5 |
| Page + loading composition | Shipped | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §1 — File inventory · §2.1 — Page composition · §2.5 — Loading |
| Visual clarity & accessibility spec | Shipped | [PD-914](https://glonextech.atlassian.net/browse/PD-914) | §5 — ADRs · §6 — Runbook · §8 — Verified contract |
| Implementation reference (this doc) | Shipped | [PD-912](https://glonextech.atlassian.net/browse/PD-912) | — |
| Cross-device QA plan | Not started | [PD-913](https://glonextech.atlassian.net/browse/PD-913) | §6 — Runbook · §7 — Extension recipes (cite future scenarios as regression guards) |
| Real Manage-profile destination (replaces declarative stub) | Deferred — no ticket yet | — | §7 — Recipe B · §9 — Known limitations |
| `/shares` page branch on `?mode=records` | Deferred — no ticket yet | — | §9 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands | — | §7 — Recipe C · §9 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build next. New design decisions belong in a new usability spec; microcopy belongs in PD-914 Appendix B; QA scenarios belong in PD-913.

---

## §1 — File inventory (PD-910 diff)

Every file that exists in service of the Quick Action Strip as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and the **spec section** that ratifies it.

### 1.1 Strip UI layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `QuickActionStrip.tsx` | New (PD-911) | PD-911 (build) · PD-914 (contract ratification) | Client component (`"use client"`). Renders five tiles inside `<Card><CardContent><div role="group" aria-label="Quick actions for {firstName}">…` with horizontal-scroll on mobile + 5-col grid on desktop, plus the optional `<div role="status">` stub message for `Manage profile`. Owns two local sub-components (`TileLink`, `TileStubButton`) and the 6-second stub timer logic. | PD-914 §1 (placement) · §2 (tile inventory) · §3 (8 ADRs) · §4 (tone gates) · §5 (responsive) · §6 (telemetry) · §7 (acceptance gate) |
| `quick-action-strip-copy.ts` | New (PD-911; patched under PD-914 §4.5) | PD-914 (spec) · PD-911 (file) | Single source of truth for every string the strip renders: the group aria-label template, the five action labels, the five descriptions, the five aria-templates, the manage-profile stub message. No helpers — `interpolate` is imported from `profile-hero-copy.ts` (re-used verbatim per PD-870 §6.5 DRY seam). | PD-914 Appendix B (verbatim copy table) |
| `quick-action-strip-handlers.ts` | New (PD-911) | PD-911 (file) · PD-914 Appendix C (ratification) | Pure URL builder. `buildQuickActionStripHrefs(profile)` returns a `QuickActionStripHrefs` object with the four navigating destinations (`upload`, `timeline`, `requests`, `shareRecords`), each appended with `?profileId=…&profileName=…` via `URLSearchParams`; the share destination additionally carries `&mode=records`. No React, no fetch, no UI imports — safe from anywhere. | PD-914 Appendix C (destination map) |
| `index.ts` | Amended (PD-911) | PD-865 (shape) · extended by PD-911 | Barrel. PD-911 added 6 new re-exports: `QuickActionStrip` (default), `QUICK_ACTION_STRIP_COPY` + `QuickActionStripCopy` type, `buildQuickActionStripHrefs` + `QuickActionStripHrefs` type. All prior exports (hero, summary, sections, registry helpers, `SectionStub` for rollback) retained. | — |

### 1.2 Strip telemetry layer — `src/lib/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `hero-telemetry.ts` | Amended (PD-911) | PD-872 (seam) · extended by PD-911 | Telemetry seam. PD-911 added the **sixth closed enum** `QUICK_ACTION_STRIP_ACTION_IDS` (5 ids: `strip-upload-document`, `strip-add-health-event`, `strip-request-provider-records`, `strip-share-records`, `strip-manage-profile-stub`) and the sibling `QuickActionStripActionId` type, and widened the `ProfileDetailActionId` union to include the new member. The existing `trackHeroAction(action, context)` helper accepts the widened union unchanged — call sites at every surface stay the shape they were. v1 sink remains `console.info('[hero-action]', { action, profileId, profileType, at })`; pluggable for future analytics provider. | PD-914 §6 (telemetry contract) · Appendix D (amendment) |

### 1.3 Page composition layer — `src/app/(protected)/family-vault/[profileId]/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `page.tsx` | Amended (PD-911) | PD-865 (shape) · extended by PD-911 | Server component entry point. PD-911 added `QuickActionStrip` to the `@/components/profile-detail` barrel import and inserted `<QuickActionStrip profile={profile} />` inside the `sections` slot fragment, between `<ProfileSummaryCards profile={profile} />` and the registry-driven `sections.map(…)`. One line added; no other changes. | PD-914 §1.1 (slot activation) · §1.2 (visual hierarchy) |
| `loading.tsx` | Amended (PD-911) | PD-865 (shape) · extended by PD-911 | Suspense fallback skeleton. PD-911 added a Card containing a 5-tile skeleton cluster between the hero skeleton and the section-stack skeleton. Each tile skeleton mirrors the live strip's shape: icon box (`h-8 w-8 rounded-md`), label row (`h-3 w-24`), description row (`h-3 w-20`), on a `min-h-[5.5rem] min-w-[9.5rem]` card-within-card. Horizontal-scroll on mobile + 5-col grid on desktop matches the live strip's breakpoint behaviour. Section-stack skeleton count unchanged at 6. | PD-914 §5 (responsive) |

### 1.4 Inherited / shared dependencies

These files are not owned by PD-910's subtree but the strip depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the strip uses |
|---|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | PD-870 | `interpolate(template, vars)` helper — imported by `QuickActionStrip.tsx` for the same `{firstName}` token substitution the hero uses. Deliberate re-use (one helper, one test seam). |
| `src/components/ui/Card.tsx` + `CardContent` | shared | The single card wrapper around the five tiles. |
| `src/config/routes.ts` | shared | `ROUTES.uploads`, `.timeline`, `.requests`, `.shares` — destinations for `buildQuickActionStripHrefs`. No new route config needed. |
| `src/lib/profile-detail/types.ts` | PD-865 / PD-871 | `DetailProfile` — the single prop type the strip accepts. Reads only `id`, `firstName`, `profileType` (via telemetry context). |
| `src/lib/utils.ts` (`cn`) | shared | Tailwind class composer used by the tile base-class and the responsive grid composition. |
| `next/link` | external | `<Link>` for the four navigating tiles (`prefetch={false}` applied). |
| `lucide-react` (`Upload`, `CalendarPlus`, `FileSearch`, `Share2`, `Settings`, `LucideIcon`) | external | The five tile icons. Note that three of these (`Upload`, `CalendarPlus`, `FileSearch`, `Share2`) are already imported by `ProfileHeroQuickActions.tsx`; the fifth (`Settings`) is strip-specific. |
| `react` (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`) | external | Five hooks — state for the stub-message visibility, ref for the stub timer id, cleanup effect, memoised hrefs and telemetry context, memoised emit callback. |

**Files deliberately unchanged:**

- `src/components/profile-detail/ProfileHero.tsx` + `ProfileHeroQuickActions.tsx` — the hero cluster is untouched. PD-914 §1.3 ratifies the hero-strip coexistence contract.
- `src/components/profile-detail/ProfileDetailShell.tsx` — slot API unchanged.
- `src/components/profile-detail/ProfileSummaryCards.tsx` — unchanged.
- `src/components/profile-detail/ProfileSectionNav.tsx` — unchanged.
- `src/components/profile-detail/section-registry.ts` — the strip is a page-level sibling to the section stack, not a registry entry. Registry length remains N=6.
- `src/lib/profile-detail/types.ts` — no new `DetailProfile` field needed; the strip reads only fields that already existed.
- `src/lib/api/_mocks/profile-fixtures.ts` — the strip does not branch on fixture data (same 5 tiles for every profile).
- `src/lib/dto/profile.ts` + `src/lib/mappers/profile.ts` — no DTO or mapper changes.

---

## §2 — Request lifecycle

### 2.1 Route resolution + page composition (PD-864 § 4 / PD-867 § 2)

The App Router's route handler at `src/app/(protected)/family-vault/[profileId]/page.tsx` resolves the profile id, fetches the `DetailProfile` via the typed API layer, and renders `<ProfileDetailShell>` with three slots (`hero`, `nav`, `sections`). The `sections` slot is composed as a React fragment whose children render in-order:

```
sections={
  <>
    <ProfileSummaryCards profile={profile} />
    <QuickActionStrip profile={profile} />               ← PD-911
    {sections.map(({ id, label, description, Component }) => (
      <section id={`section-${id}`} aria-labelledby={`section-${id}-heading`}>
        …
      </section>
    ))}
  </>
}
```

From the shell's point of view the strip is an opaque child; no shell edits, no slot contract change.

### 2.2 Client hydration

`QuickActionStrip.tsx` is marked `"use client"`. On initial SSR, Next.js renders a module reference (`$L<id>`) in the React Flight payload; the client bundle includes the component plus its dependency closure:

- `TileLink` (local sub-component) + `TileStubButton` (local sub-component)
- `interpolate` from `profile-hero-copy.ts`
- `buildQuickActionStripHrefs` from `quick-action-strip-handlers.ts`
- `trackHeroAction` + `QuickActionStripActionId` from `hero-telemetry.ts`
- `QUICK_ACTION_STRIP_COPY` from `quick-action-strip-copy.ts`
- `Card` + `CardContent` from `@/components/ui/Card`
- `cn` from `@/lib/utils`
- `Link` from `next/link`
- 5 lucide icons

On hydrate, React instantiates the component with the serialised `profile` prop; `useMemo` computes the four hrefs and the telemetry context object; `useRef` initialises the stub timer slot to `null`.

### 2.3 Initial render output

```
<Card>
  <CardContent>
    <div role="group" aria-label="Quick actions for Sophia" class="…responsive grid…">
      <a href="/uploads?profileId=sophia&profileName=Sophia"
         aria-label="Upload a document to Sophia's profile"
         onClick={…emit('strip-upload-document')…}
         class="…tile-base…">
        <span class="…icon-box…"><Upload aria-hidden /></span>
        <span>
          <span class="…label…">Upload document</span>
          <span class="…description…">Add a file to this profile</span>
        </span>
      </a>
      <a href="/timeline?…" aria-label="Add a health event to Sophia's timeline" …>…</a>
      <a href="/requests?…" aria-label="Request records from a provider for Sophia" …>…</a>
      <a href="/shares?…&mode=records" aria-label="Share Sophia's records with a caregiver or provider" …>…</a>
      <button type="button" aria-label="Manage settings and access for Sophia's profile" onClick={…stub…} class="…tile-base…">
        <span class="…icon-box…"><Settings aria-hidden /></span>
        <span>
          <span class="…label…">Manage profile</span>
          <span class="…description…">Review settings and permissions</span>
        </span>
      </button>
    </div>
    {/* The role="status" stub message renders only when showStub === true */}
  </CardContent>
</Card>
```

No conditional branches on profile data at v1 — all five tiles always render. Profile data influences only: the aria-labels (interpolated `{firstName}`), the group aria-label, the four URL query strings, and the telemetry `profileId` + `profileType` context fields.

### 2.4 Click-to-emit lifecycle (navigating tile)

Given a user taps the Upload document tile:

1. The `onClick` handler wrapping the `<Link>` fires synchronously.
2. `emit("strip-upload-document")` calls `trackHeroAction("strip-upload-document", { profileId: "sophia", profileType: "self" })`.
3. `trackHeroAction` calls `console.info("[hero-action]", { action, profileId, profileType, at: new Date().toISOString() })`.
4. Control returns to React → browser handles the `<Link>` navigation (Next.js soft-nav via App Router for the `/uploads` segment).
5. The destination page renders; the telemetry breadcrumb is already captured in the console / analytics sink before the destination begins rendering.

The `telemetry-fires-before-navigation` guarantee is ADR-6 in PD-914 §3.6.

### 2.5 Click-to-emit lifecycle (stub tile)

Given a user taps the Manage profile tile:

1. The `onClick` handler (`handleManageProfile`) fires.
2. `emit("strip-manage-profile-stub")` emits the telemetry breadcrumb (same shape as above).
3. If `stubTimerRef.current` is non-null (a previous stub is still visible), `clearTimeout(stubTimerRef.current)` cancels it.
4. `setShowStub(true)` schedules a re-render.
5. `stubTimerRef.current = setTimeout(() => setShowStub(false), 6000)` schedules the auto-hide.
6. React commits the re-render; the `role="status"` message appears below the tile row. Screen readers announce it politely.
7. After 6000 ms the timer fires, `showStub` flips to `false`, the message unmounts.
8. Component unmount (e.g. route navigation) triggers the `useEffect` cleanup, which `clearTimeout`s any still-active timer to avoid setState-on-unmounted warnings.

Re-tapping within the 6-second window jumps back to step 3 (cancel) → 4 (no-op, already `true`) → 5 (reset).

### 2.6 Suspense fallback (`loading.tsx`)

During a profile-id change or a cold navigate to the route, `loading.tsx` renders in place of the page. Its skeleton includes a strip placeholder (5 tile-skeletons inside a Card) between the hero skeleton and the 6 section-skeletons. The skeleton does not attempt to render any text (no `aria-label`, no `role="group"`) — only shape placeholders. The page then streams in and the live `<QuickActionStrip>` replaces the skeleton.

---

## §3 — Component composition

### 3.1 React tree

```
<QuickActionStrip profile>
  └─ <Card>
       └─ <CardContent>
            ├─ <div role="group" aria-label="Quick actions for {firstName}">
            │    ├─ <TileLink> × 1   (Upload document)     → <a href onClick><span.icon><Upload/></span><span><label/description/></span></a>
            │    ├─ <TileLink> × 1   (Add health event)    → <a …>
            │    ├─ <TileLink> × 1   (Request provider…)   → <a …>
            │    ├─ <TileLink> × 1   (Share records)       → <a …>
            │    └─ <TileStubButton> (Manage profile)      → <button onClick><span.icon><Settings/></span><span><label/description/></span></button>
            └─ {showStub && <div role="status">{stubMessage}</div>}
```

### 3.2 Two local sub-components, one layout element

- **`TileLink`** — renders `<a>` via Next.js `<Link prefetch={false}>`. Props: `{ icon, label, description, href, ariaLabel, onTap }`. Wraps the onTap click so telemetry fires *before* navigation.
- **`TileStubButton`** — renders `<button type="button">`. Props: `{ icon, label, description, ariaLabel, onTap }`. Only the fifth tile uses this.

Both sub-components share the identical visual class (`TILE_BASE_CLASS`) and identical children layout (icon box + label/description column). The only divergence is the outer element (`<a>` vs `<button>`) — which drives the HTML-default activation-key behaviour (Enter only for `<a>` vs Enter+Space for `<button>`). That divergence is deliberate and ADR-4-ratified in PD-914.

### 3.3 Module-level constants

Four constants defined at module scope (not inside the component) to keep the render path hot-path-minimal:

- `STUB_MESSAGE_DURATION_MS = 6000` — single source for the timer window. Match with PD-870's hero `STUB_MESSAGE_DURATION_MS` for cross-surface consistency.
- `TILE_BASE_CLASS` — the composed Tailwind class string for tile visuals (sizing, border, focus ring, transitions, hover states, breakpoint-scoped sizing).
- `TILE_ICON_CLASS` — the icon-box styling.
- `TILE_LABEL_CLASS` + `TILE_DESCRIPTION_CLASS` — typography constants.

Centralising them here means changing the tile visual language is a one-edit operation that touches both sub-components atomically.

---

## §4 — Data flow

### 4.1 Prop shape

The component accepts exactly one prop:

```typescript
interface QuickActionStripProps {
  profile: DetailProfile;
}
```

`DetailProfile` is the UI-shaped, camelCase view-model defined in `src/lib/profile-detail/types.ts`. The strip reads three fields:

| Field | Used by | Purpose |
|---|---|---|
| `profile.id` | telemetry context + four hrefs | Stable profile identifier |
| `profile.firstName` | group aria-label + five tile aria-labels + four hrefs (as `profileName` query param) | Human-readable name for personalisation |
| `profile.profileType` | telemetry context | Relationship dimension for analytics segmentation |

### 4.2 Copy lookup (static, module-level)

`QUICK_ACTION_STRIP_COPY` is imported at module scope from `./quick-action-strip-copy`. The component destructures `const copy = QUICK_ACTION_STRIP_COPY.actions` inside the render function — lexical alias only, no per-render work.

Every string rendered by the component is reached via `copy.<actionKey>.<field>` (e.g. `copy.uploadDocument.label`). The component does not format, concatenate, or mutate any string — it either renders the string verbatim (label, description) or passes it to `interpolate(template, vars)` with `vars = { firstName: profile.firstName }` (aria-labels + group-aria-label).

### 4.3 URL build

```
const hrefs = useMemo(() => buildQuickActionStripHrefs(profile), [profile]);
```

`buildQuickActionStripHrefs(profile)` returns a frozen shape:

```typescript
{
  upload:       `/uploads?profileId=<id>&profileName=<firstName>`,
  timeline:     `/timeline?profileId=<id>&profileName=<firstName>`,
  requests:     `/requests?profileId=<id>&profileName=<firstName>`,
  shareRecords: `/shares?profileId=<id>&profileName=<firstName>&mode=records`,
}
```

The helper uses `URLSearchParams` to encode unusual characters (`&`, `?`, spaces, Unicode) so they round-trip cleanly through the destination page's `useSearchParams()` reads.

**Why `mode=records` on `shareRecords`?** The strip's Share tile and the hero's Share tile both route to `/shares`, but with different intent (record-sharing vs profile-access). The `mode=records` query param is the contract the shares page will branch on (future ticket). Until that branch lands, the extra param is harmless (the existing page ignores it).

### 4.4 Telemetry context + emit

```
const telemetryContext = useMemo(
  () => ({ profileId: profile.id, profileType: profile.profileType }),
  [profile.id, profile.profileType],
);

const emit = useCallback(
  (action: QuickActionStripActionId) => {
    trackHeroAction(action, telemetryContext);
  },
  [telemetryContext],
);
```

`emit` is a stable reference across renders as long as `profile.id` and `profile.profileType` don't change. The five tile `onTap` callbacks close over `emit` by reference; they're recreated on each render (cheap arrow functions) but that's fine — React doesn't memoise them and the `onClick` handlers on primitives don't re-subscribe.

The `trackHeroAction` sink is v1-pluggable: when an analytics provider lands, only the body of that function changes. Every call site (hero, summary, personal-info, health-basics, section-nav, **strip**) stays untouched.

---

## §5 — Load-bearing ADRs

Six architectural decisions that define the strip's v1 shape. Each one is named so future PRs can reference the constraint they're about to weaken.

### ADR-1 — Client component

**Decision.** `QuickActionStrip.tsx` is a client component (`"use client"` directive).

**Why.** Three browser-only concerns:

1. Stub-message state (`useState` / `useRef` for the timer id).
2. `useEffect` cleanup for the stub timer on unmount.
3. `onClick` event handlers fire telemetry synchronously.

A pure server component cannot own any of those. The trade-off is that the component's dependency closure (copy module + handlers module + telemetry module + lucide icons) joins the client bundle. Inspected bundle impact is ~4 KB gzip — acceptable for a page-level dispatcher.

**Mirrors.** `ProfileHeroQuickActions.tsx` (PD-871 ADR-1) + `ProfileSectionNav.tsx` (PD-898 ADR-1).

### ADR-2 — Closed prop surface

**Decision.** The component's public API is exactly `{ profile: DetailProfile }`. No action filters, no visibility overrides, no custom handlers, no optional tile injections, no theme props.

**Why.** Four reasons:

1. **Uniform reusability.** Acceptance criterion: "action strip is visually clear and reusable". Reusability means "drop-in with a profile"; it does not mean "configurable per-embedding".
2. **Zero API surface to version.** The five tiles, five telemetry ids, and four destinations are design-owned constants. Exposing per-embedding overrides would force PD-913 to test an exponential matrix of configurations.
3. **Single integration path for telemetry.** Every embedding of the strip emits identical event-id shapes. Analytics can join by `profileId` without needing to reconcile "which embedding emitted this".
4. **Future-proofing without breakage.** Adding a new tile (§7 Recipe A) is a 1-line addition to the enum + copy module + component — no prop-shape change needed.

**Mirrors.** `ProfileSectionNav` (PD-898 ADR-2 — same stance).

### ADR-3 — 4 navigating + 1 declarative stub

**Decision.** Four tiles (Upload document / Add health event / Request provider records / Share records) navigate to existing routes; the fifth (Manage profile) renders a 6-second inline `role="status"` stub message.

**Why not route Manage profile to `/settings?profileId=…`?** `/settings` is a user-level settings page, not profile-scoped. Routing there would surface the wrong surface and break the acceptance-criterion scope.

**Why not a toast?** PD-864 §6 bans toasts for unbuilt workflows (they accumulate in the bottom-right dock alongside confirmation toasts and create noise).

**Why not a modal?** The detail page already supports five hero-cluster overlays; another modal would over-stack.

**Why not "Coming soon" text inline?** PD-864 §6 + PD-870 Appendix A ban the phrase outright.

**Why inline stub message?** Mirrors the hero's `Edit profile` stub (PD-870 §6) — precedent pattern; 6-second auto-hide; re-tap resets; `role="status"` polite announcement; unmounts cleanly when the real Manage-profile surface lands. Retirement is one-touch: change the `<TileStubButton>` to a `<TileLink>` and delete the `showStub` state + effect.

### ADR-4 — Tab order follows DOM; mixed Enter/Space activation

**Decision.** The five tiles appear in Tab order 1→2→3→4→5 (no roving-tabindex). Tiles 1–4 (`<Link>`) activate on Enter only; tile 5 (`<button>`) activates on Enter and Space.

**Why no roving-tabindex?** WAI-ARIA `toolbar` semantics would require arrow-key navigation + single-tab-stop management. For five independent link/button tiles that each carry an aria-label, sequential Tab is the expected pattern (WAI-ARIA APG — Group, not Toolbar). See PD-914 §3.1 ADR-1.

**Why mixed activation?** HTML defaults. `<a>` activates on Enter only per HTML spec; `<button>` activates on Enter and Space. Overriding either to match the other would surprise users who rely on the default. PD-914 Appendix F ratifies the expected behaviour per combination.

### ADR-5 — Distinct telemetry enum (Shape B precedent, applied 6th)

**Decision.** A new closed enum `QUICK_ACTION_STRIP_ACTION_IDS` is added to `hero-telemetry.ts`, sibling to the five existing surface enums. Every id is prefixed `strip-`.

**Precedent chain.** PD-872 (hero) → PD-876 (summary) → PD-883 (personal info) → PD-887 (health basics) → PD-896 (section nav) → **PD-911 (strip; this doc ratifies)**. Each new surface follows the same pattern: its own enum, widen the union, call `trackHeroAction` unchanged.

**Why the `strip-` prefix?** Analytics disambiguation when the strip and hero share a destination. Without the prefix, `add-health-event` from the strip and `add-health-event` from the hero would collide. PD-914 §6.2 expands the rationale.

**Why `strip-manage-profile-stub` and not `strip-manage-profile`?** The `-stub` suffix is the convention (PD-870 §6 inherited). The id becomes obsolete the moment the real Manage-profile destination lands; analytics dashboards can drop it without a schema migration.

### ADR-6 — Horizontal-scroll mobile layout (not wrap)

**Decision.** On viewports < 640 px, the five tiles render in a single horizontally-scrollable row (`overflow-x-auto`) with `min-w-[9.5rem]` per tile and hidden scrollbar chrome. On viewports ≥ 640 px, they render in a 2-col → 3-col → 5-col grid (tailwind `sm` / `md` / `lg`).

**Why not 2-col wrap on mobile?** Five tiles don't balance on 2-col (2×2+1 orphan). 3-col wrap would truncate descriptions unacceptably.

**Why not a disclosure / overflow menu?** Hides workflows behind a chevron — degrades the acceptance criterion "visually clear".

**Why hide the scrollbar?** Visual quiet. Users can still scroll via touch + mouse wheel + keyboard Tab (browser default: Tab-focus on an off-screen focusable auto-scrolls it into view).

**Alternative considered but rejected.** Scroll-snap (`scroll-snap-type: x mandatory` + `snap-center` per tile) — nicer UX on mobile but creates awkward desktop behaviour on narrow windows (< 640 px). v1 prioritises desktop-or-mobile consistency over mobile-only polish. A v2 may reconsider.

---

## §6 — Local-dev runbook

### 6.1 Observing the strip

```
npm run dev
```

Visit `http://localhost:3000/family-vault/sophia` (or any other fixture id). The strip renders between the summary cards and the first `<section>` heading.

### 6.2 Observing telemetry

Open DevTools → Console. Every tap emits a single log entry:

```
[hero-action] {action: "strip-upload-document", profileId: "sophia", profileType: "self", at: "2026-04-21T18:45:25.234Z"}
```

Five action ids are emittable from the strip:

- `strip-upload-document`
- `strip-add-health-event`
- `strip-request-provider-records`
- `strip-share-records`
- `strip-manage-profile-stub`

The hero cluster emits its own action ids (`upload-record`, `add-health-event`, etc.) on the same `[hero-action]` sink — use the `strip-` prefix to filter in the console.

### 6.3 Observing the stub

Tap Manage profile. An inline card below the tile row reveals the stub message; it auto-hides after 6000 ms. Re-tapping resets the timer. Inspecting the element in DevTools shows `role="status"` — screen readers will announce politely on appearance.

### 6.4 Observing SSR output

```
Invoke-WebRequest http://localhost:3000/family-vault/sophia -UseBasicParsing
```

The HTML will contain one `QuickActionStrip` module reference (`$L<id>`) in the React Flight payload. The label/description/aria-label strings are inside the client bundle, not the SSR HTML — this is Next.js dev-mode behaviour for client components. PD-913 Scenario 12 will probe SSR output with this technique.

### 6.5 Verifying microcopy parity

PD-914 Appendix B carries the verbatim copy. If you edit `quick-action-strip-copy.ts`, mirror the edit in PD-914 Appendix B in the same PR. PD-913's microcopy-parity scenario will flag drift.

---

## §7 — Extension recipes

Three worked examples for the most likely future edits. Each recipe lists the files to touch, the order to touch them in, and the regression guard.

### Recipe A — Add a sixth tile

**Scenario.** Product wants to add a sixth action, e.g. "Print summary".

**Files to touch (in order):**

1. `src/lib/profile-detail/hero-telemetry.ts` — extend `QUICK_ACTION_STRIP_ACTION_IDS` with the new id (e.g. `"strip-print-summary"`). The widened `ProfileDetailActionId` union picks up the new member automatically.
2. `src/components/profile-detail/quick-action-strip-copy.ts` — add a sixth entry to `QUICK_ACTION_STRIP_COPY.actions` with `{ label, description, ariaTemplate, ...? }`. Tone gates per PD-914 §4.1–§4.2. Keep descriptions 3–6 words, imperative verb-first.
3. `src/components/profile-detail/quick-action-strip-handlers.ts` — if the new tile navigates, add the `printSummary: string` field to the `QuickActionStripHrefs` interface and populate it in `buildQuickActionStripHrefs`. If the new tile is a declarative stub, skip this step.
4. `src/components/profile-detail/QuickActionStrip.tsx` — add a new `<TileLink>` or `<TileStubButton>` (choose based on step 3). Import a new icon from `lucide-react` if needed.
5. `src/app/(protected)/family-vault/[profileId]/loading.tsx` — bump the skeleton tile count from 5 to 6.
6. `docs/usability/pd-914-quick-action-strip-accessibility.md` — extend §2 tile inventory table, §4.3 per-string verdict, Appendix B verbatim copy, Appendix F keyboard matrix. Bump the §7 acceptance gate tile-count assertion.
7. `docs/qa/pd-913-quick-action-strip-cross-device-test.md` — add a 6-tile-render scenario; extend the microcopy-parity scenario.

**Regression guard.** Future PD-913 Scenarios 1 (tile count) + 4 (microcopy parity) + 6 (telemetry emit) must pass on all fixture × viewport cells.

### Recipe B — Wire the Manage profile destination (retire the stub)

**Scenario.** A future PR lands `/family-vault/[id]/manage` (or similar). The Manage profile tile should become a `<TileLink>` pointing there.

**Files to touch (in order):**

1. `src/lib/profile-detail/hero-telemetry.ts` — replace `"strip-manage-profile-stub"` with `"strip-manage-profile"` in `QUICK_ACTION_STRIP_ACTION_IDS`. (Or add the new id and deprecate the old one over a transition window — decide with analytics owner.)
2. `src/components/profile-detail/quick-action-strip-handlers.ts` — add `manageProfile: string` to `QuickActionStripHrefs` and populate it in `buildQuickActionStripHrefs` (e.g. `manageProfile: \`/family-vault/${profile.id}/manage\``). If using dynamic routes, there is no need for `?profileId=…` query — the path already carries it.
3. `src/components/profile-detail/quick-action-strip-copy.ts` — delete `manageProfile.stubMessage` (no longer needed). Update the description if appropriate.
4. `src/components/profile-detail/QuickActionStrip.tsx` — swap the `<TileStubButton>` for a `<TileLink>`. Delete the `showStub` state, the `stubTimerRef`, the `handleManageProfile` stub-timer dance, the `useEffect` cleanup, and the `STUB_MESSAGE_DURATION_MS` constant. Delete the `{showStub && …}` conditional branch.
5. `docs/usability/pd-914-quick-action-strip-accessibility.md` — update §2 (tile #5 becomes navigate), §3 ADR-5 (retirement note), §4.4 (stub-message deconstruction → deleted), Appendix B (delete `stubMessage`), Appendix F (Enter+Space → Enter only on tile #5).
6. `docs/qa/pd-913-quick-action-strip-cross-device-test.md` — delete the stub-timer and stub-announcement scenarios; add a navigate scenario for tile #5.

**Regression guard.** Future PD-913 Scenario 8 (share-records & manage-profile destination probe) must assert the new destination URL.

### Recipe C — Swap the telemetry sink for an analytics provider

**Scenario.** The project adopts Segment / Posthog / a custom analytics endpoint.

**Files to touch:**

1. `src/lib/profile-detail/hero-telemetry.ts` — replace the body of `trackHeroAction` with the provider dispatch. Keep the function signature (`action`, `context`) unchanged. Preserve the `console.info` for dev-mode debugging (behind `process.env.NODE_ENV === "development"` if noisy).

**Files NOT to touch.** Every surface's call site (`ProfileHeroQuickActions.tsx`, `ProfileSummaryCards.tsx`, `ProfileSectionNav.tsx`, `QuickActionStrip.tsx`, `PersonalInformationSection.tsx`, `HealthBasicsSection.tsx`) already passes the canonical union action id and the `{ profileId, profileType }` context. No call-site changes.

**Regression guard.** All six surfaces' existing QA scenarios must still pass; verify the new sink receives one event per tap.

### Recipe D — Embed the strip on a second page

**Scenario.** The strip is re-used on the family-vault grid (`/family-vault`) when a profile card is opened in a side drawer, or on a provider portal page, or inside a share-dialog footer.

**Files to touch (embedding side):**

1. Import `QuickActionStrip` from `@/components/profile-detail`.
2. Pass `profile={drawerProfile}` (or whatever `DetailProfile` is in scope).
3. That's it.

**Files NOT to touch.** Nothing inside `src/components/profile-detail/`. The strip has no registry dependency, no page-layout assumption, no shell assumption. Its closed prop surface is the embedding contract.

**Analytics consideration.** Every embedding emits `strip-*` action ids to the same `trackHeroAction` sink. The `profileId` will distinguish which profile was acted on; embedders do not need to disambiguate surface (but may in a future version add a `source: "grid-drawer" | "detail-page" | …` context field — that would require a widened `HeroActionContext` type, not a strip-local change).

**Regression guard.** Future PD-913 Appendix E cell "Strip embedded in grid drawer" (currently not in the P0 matrix) — add if product ratifies the dual-embedding.

---

## §8 — Verified contract summary

Invariants that must hold true after any PR touching the strip. These map 1:1 to PD-914 §7 acceptance-gate items where applicable; additional items below the line are implementation-layer invariants not user-observable but required for the code to behave correctly.

### User-observable invariants (PD-914 §7 ratified)

| # | Invariant | Location enforced |
|---|---|---|
| V1 | Five tiles render in fixed order: Upload document → Add health event → Request provider records → Share records → Manage profile | `QuickActionStrip.tsx` JSX order + PD-914 §2 table |
| V2 | `role="group"` container with `aria-label="Quick actions for {firstName}"` | `QuickActionStrip.tsx` outer `<div>` |
| V3 | Every tile has its own `aria-label` (interpolated `{firstName}`) | `TileLink` + `TileStubButton` props |
| V4 | Every icon has `aria-hidden="true"` | `<Icon aria-hidden="true" />` calls |
| V5 | Stub message uses `role="status"` (not `role="alert"`) | `QuickActionStrip.tsx` `{showStub && …}` branch |
| V6 | Stub auto-hides after 6000 ms; re-tap resets | `handleManageProfile` + `useRef<timeout>` |
| V7 | Focus-visible ring on every tile (`focus-visible:ring-2 ring-ring`) | `TILE_BASE_CLASS` constant |
| V8 | Telemetry emits **before** navigation (onClick → trackHeroAction → browser nav) | `emit(…)` call inside `onTap={…}` |
| V9 | Tile min-target ≥ 44 × 44 CSS pixels on every viewport | `min-h-[5.5rem] min-w-[9.5rem]` |
| V10 | Label + description contrast ratio ≥ 4.5 : 1 against tile background | `text-foreground` + `text-foreground-secondary` tokens |

### Implementation-layer invariants

| # | Invariant | Location enforced |
|---|---|---|
| V11 | `"use client"` directive present in `QuickActionStrip.tsx` | Component file header |
| V12 | `QUICK_ACTION_STRIP_ACTION_IDS` length is exactly 5 | `hero-telemetry.ts` |
| V13 | `buildQuickActionStripHrefs` returns exactly 4 keys (`upload`, `timeline`, `requests`, `shareRecords`) | `quick-action-strip-handlers.ts` |
| V14 | `shareRecords` URL contains `&mode=records` (forward-declared contract with `/shares`) | `buildQuickActionStripHrefs` body |
| V15 | Every `ariaTemplate` in the copy module contains exactly one `{firstName}` placeholder | `quick-action-strip-copy.ts` + PD-914 Appendix B |
| V16 | `ProfileHeroQuickActions.tsx` remains untouched by any strip PR (hero-strip coexistence) | grep-level |
| V17 | `section-registry.ts` remains N=6 (the strip is not a registry entry) | `PROFILE_SECTIONS.length` |
| V18 | `loading.tsx` strip skeleton renders 5 tiles | skeleton file `Array.from({ length: 5 })` |
| V19 | `stubTimerRef` is cleaned up on component unmount (no setState-on-unmounted warnings) | `useEffect(() => () => clearTimeout…, [])` |
| V20 | `interpolate` is imported from `profile-hero-copy.ts` (shared helper; DRY) | Component import statement |

PD-913's scenario matrix will exercise V1–V10 directly. V11–V20 are pre-commit guards that a reviewer should verify by inspection; a future linting rule or test could automate several (V12, V13, V17, V18 are one-line asserts).

---

## §9 — Known limitations

These limitations are documented here for the extension author; they are **not** audit gates and should not block a PR.

1. **Manage profile is a stub at v1.** See §5 ADR-3 for the retirement path (Recipe B).
2. **`mode=records` on Share is a forward-declared contract.** The `/shares` page does not yet branch on it. The strip emits the correct URL; the shares page's branching is owned by a future ticket.
3. **Hero cluster and strip share 3 destinations.** Deliberate (complementary discoverability); PD-913 documents the expected dual-path usage pattern.
4. **No keyboard shortcut to jump focus to the strip.** A screen-reader user must navigate sequentially from the top of the page. A hypothetical `Alt+3` shortcut (matching the 3rd vertical zone) is a v2 concern.
5. **Telemetry v1 sink is `console.info`.** Pluggable — see Recipe C. No analytics provider is wired.
6. **No reduced-motion override.** The only animation is a 150 ms colour transition on hover / focus (exempt from `prefers-reduced-motion: reduce` per WCAG 2.3.3 guidance). If future additions introduce geometric animation, add a `media (prefers-reduced-motion: reduce)` query in the same PR.
7. **No per-embedding surface dimension in telemetry.** When the strip is re-used on a second page (Recipe D), all emitted events carry the same action ids. If embedder-distinguishing is needed, widen `HeroActionContext` with an optional `source?: string` field.
8. **Horizontal scrollbar chrome is hidden.** Some users (desktop + narrow window) may find this discoverability-hostile. PD-913 will verify native touch scroll + mouse-wheel scroll + Tab-focus scroll all work on narrow viewports.

For user-observable known limitations (retroactive spec framing, etc.), see PD-914 §8.

---

## Appendix — Telemetry emission example (end-to-end)

Given a user on `/family-vault/sophia` taps the Upload document tile, here is the full event trace.

### Console output (v1 sink)

```
[hero-action] {
  action: "strip-upload-document",
  profileId: "sophia",
  profileType: "self",
  at: "2026-04-21T18:45:25.234Z"
}
```

### Code path

```typescript
// QuickActionStrip.tsx — onTap handler
onTap={() => emit("strip-upload-document")}

// Local memo
const emit = useCallback(
  (action: QuickActionStripActionId) => {
    trackHeroAction(action, telemetryContext);     // telemetry context memoised from profile.id + profile.profileType
  },
  [telemetryContext],
);

// src/lib/profile-detail/hero-telemetry.ts
export function trackHeroAction(action, context): void {
  if (typeof console === "undefined") return;
  console.info("[hero-action]", {
    action,
    profileId: context.profileId,
    profileType: context.profileType,
    at: new Date().toISOString(),
  });
}
```

### Observable order

1. `console.info` completes (synchronous).
2. `<Link>` default click handler begins (Next.js soft-nav to `/uploads?profileId=sophia&profileName=Sophia`).
3. Destination page begins rendering.

The telemetry breadcrumb is captured regardless of whether the destination rendering succeeds. If the destination throws a 500 error, the telemetry is still in the console (observable as a regression guard for V8).

---

## Changelog

| Date | Change | Owner |
|---|---|---|
| 2026-04-21 | PD-912 v1 authored (operational reference for PD-911 build + PD-914 spec) | PD-912 |
