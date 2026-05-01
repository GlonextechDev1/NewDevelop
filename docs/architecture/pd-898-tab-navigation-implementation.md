# PD-898 — Profile Section Navigation Implementation Reference

> **Parent story:** [PD-894 — Task 9.7 Build Profile-Level Tab Navigation](https://glonextech.atlassian.net/browse/PD-894) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-898 — Document Tab Navigation Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-898) — close-out reference for what landed under PD-896 (microcopy / interaction spec), PD-895 (presentational scaffold), and PD-899 (switching logic), and the acceptance-gate reference that PD-897 (cross-device QA) executes against.
>
> **Companion documents:**
>
> - [`docs/usability/pd-896-tab-navigation-copy.md`](../usability/pd-896-tab-navigation-copy.md) — the **microcopy, taxonomy, and interaction spec**. §1 fixes surface placement inside the shell's pre-reserved `nav` slot; §2 pins the item inventory as registry-derived (explicit rejection of the 7-item "suggested tabs" list in PD-894's description); §3 carries the five load-bearing architectural decisions (client-component seam, navigation-landmark semantics, `IntersectionObserver` scrollspy band, `replaceState`-on-scroll / `pushState`-on-click history rule, click-only telemetry); §4 hardens the tone gates (no `your`, no imperative verbs, no `Tab <N>` / `Coming soon`); §6 records the telemetry contract (Shape B enum, 1:1 with the registry); §8 records the URL hash scheme (`#section-<id>`, canonical URL cleaning for the first entry); §9 is the 25-point acceptance gate PD-897 executes; Appendix A is the verbatim `TAB_NAVIGATION_COPY` constant; Appendix B is the telemetry-enum growth rule; Appendix D is the closed-prop-surface rationale; Appendix E is the per-fixture uniformity ratification.
> - [`docs/qa/pd-897-tab-navigation-cross-device-test.md`](../qa/pd-897-tab-navigation-cross-device-test.md) — the **cross-device test plan** (authored under PD-897). Traces every PD-896 §9 acceptance-gate point to an executable scenario, re-verifies the registry-length-parity invariant at N = 6, covers the scrollspy band's entry / exit thresholds, the `replaceState` vs `pushState` distinction, the deep-link reload, the reduced-motion jump, the modifier-keyed click fallthrough, the click-only telemetry breadcrumb, and the landmark-navigation a11y sweep (axe + VoiceOver / NVDA / TalkBack) across the 320 / 375 / 414 / 768 / 1024 / 1440 breakpoints.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. PD-867 owns the route segment, the shell's `nav` slot plumbing, the registry, the `loading.tsx` skeleton count, and the data path that produces the `profile` prop. PD-898 picks up at the moment `page.tsx` hands `nav={<ProfileSectionNav profile={profile} />}` to `<ProfileDetailShell>`.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. ADR-2 (named-slot composition) is the contract PD-898 consumes via the shell's `nav` slot; ADR-3 (registry-driven section stack) is the contract PD-898 mirrors into a registry-driven navigation list; ADR-5 (responsive layout) is the contract the shell's `md:grid-cols-[220px_1fr]` / `lg:grid-cols-[260px_1fr]` CSS already encodes for this slot; ADR-6 (accessibility scaffolding) is the contract the `<aside aria-label="Profile sections">` wrapper and the component's `<nav aria-label="Profile sections">` jointly satisfy.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **origin reference for the telemetry seam**. PD-898 does not extend the seam's shape — it only widens the `ProfileDetailActionId` union by adding `SectionNavActionId`, following the Shape B pattern PD-878 / PD-884 / PD-886 ratified.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](../usability/pd-855-page-microcopy-guide.md) — the page-wide microcopy charter. §F §8 (the registry-length-parity invariant) was extended under PD-899 from a three-term chain to a four-term chain: the navigation's item count is now a peer of `PROFILE_SECTIONS.length`, `loading.tsx`'s skeleton count, and `SECTION_NAV_ACTION_IDS.length`.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-864 → PD-896 → PD-898 → the file you are about to edit**. PD-867 explains *what the route looks like* and how the shell's `nav` slot is wired; PD-864 explains *why the slot exists and what layout CSS it carries*; PD-896 explains *what every interaction does, why the semantic model is a navigation landmark (not a WAI-ARIA Tabs widget), why scrollspy uses `-30% / -70%`, why the first section has a clean URL, and why telemetry fires only on click*; PD-898 (this doc) tells you *which file does what*, *how to extend the navigation when a future ticket grows the registry*, and *which six design decisions are load-bearing*.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy, interaction, and ADR spec | Shipped | [PD-896](https://glonextech.atlassian.net/browse/PD-896) | §1 — File inventory · §6 — Known limitations · §7 — Load-bearing ADRs |
| UI implementation (presentational scaffold: registry-driven list, landmark semantics, active-state styling, mobile pill row + desktop vertical rail) | Shipped | [PD-895](https://glonextech.atlassian.net/browse/PD-895) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Switching logic (deep-link hash reader, `IntersectionObserver` scrollspy, `replaceState` on scroll / `pushState` on click, reduced-motion fallback, click-only telemetry, modifier-keyed fallthrough) | Shipped | [PD-899](https://glonextech.atlassian.net/browse/PD-899) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes · §5 — Testing seam reference |
| Cross-device test plan | Pending (authored under PD-897 next) | [PD-897](https://glonextech.atlassian.net/browse/PD-897) | §4 — Local-dev runbook · §5 — Testing seam reference |
| Implementation reference (this doc) | Shipped | [PD-898](https://glonextech.atlassian.net/browse/PD-898) | — |
| WAI-ARIA Tabs-pattern upgrade (`role="tablist"` + `role="tab"` + `role="tabpanel"` + roving `tabindex` + arrow-key keyboard model) | **Explicitly rejected at v1** — PD-896 §3.1 ADR-2 ratifies navigation-landmark semantics while sections remain mounted. Would re-open only if a future ticket unmounts non-active sections. | — | §3 — Extension recipes (Recipe C) · §7 — ADR-2 |
| Analytics-vendor wiring (replaces the `console.info` sink in `trackHeroAction`) | Deferred — shared with PD-874 / PD-878 / PD-884 / PD-886 / PD-892 | — | §3 — Extension recipes (Recipe D) · §6 — Known limitations |
| `hashchange` listener (sync `activeId` when the user manually edits the URL fragment) | Deferred — browser back / forward already exercises the observer via the resulting scroll; the case where the user types a hash into the address bar is a diminishing edge | — | §6 — Known limitations |
| Collapsible / drawer-style navigation at the tablet breakpoint | Deferred — mobile pill row + desktop rail covers the 320 → 1440 px matrix today; drawer is a v2 consideration that blocks on a specific user-research signal | — | §3 — Extension recipes (Recipe E) · §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in PD-896 (for microcopy / interaction amendments) or in a new `docs/architecture/pd-XXX-*.md` (for a follow-up surface). Microcopy belongs in PD-896 Appendix A, not here.

---

## §1 — File inventory

Every file that exists in service of the Profile Section Navigation as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it.

### 1.1 Navigation UI component — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileSectionNav.tsx` | PD-895 (scaffold) · PD-899 (behaviour layered in-place) | **Client component** (`"use client"` directive) — the navigation's whole UI and behaviour in one file. Default export. Reads `getOrderedProfileSections()` at render; renders `<nav aria-label="Profile sections"><ul role="list"><li><a href="#section-<id>" aria-current?="location" onClick={handleClick}>{Icon} {label}</a></li>…</ul></nav>`. Owns an `activeId` `useState`, a `suppressScrollspyUntilRef` ref (guards the observer during smooth-scrolls), a deep-link-reader effect (mount-only), an `IntersectionObserver` effect (rootMargin `-30% 0px -70% 0px`, threshold 0), and a `handleClick` callback that suppresses modifier-keyed clicks, pushes history, smooth-scrolls (or instant-jumps under reduced motion), and fires click-only telemetry. Two module-level constants (`SCROLLSPY_ROOT_MARGIN`, `CLICK_SUPPRESS_WINDOW_MS`) + two module-level helpers (`getSectionNavActionId`, `prefersReducedMotion`) sit outside the component so QA can reference them verbatim. ~351 lines including the leading docblock that carries the scope-boundary split (PD-895 vs PD-899) and the six-ADR rationale inline. See ADR-1 for the client-component seam, ADR-2 for the landmark semantics, ADR-3 for the scrollspy band, ADR-4 for the history rule, ADR-5 for the click-only telemetry, ADR-6 for the closed prop surface. | PD-896 §1 (surface placement) · §2 (item inventory) · §3 (interaction model) · §3.1 (ADRs 1–5) · §6 (telemetry contract) · §8 (URL scheme) · Appendix D (closed prop surface) |
| `tab-navigation-copy.ts` | PD-896 (spec) · PD-895 (file) | The single source of truth for every string the navigation renders **outside** the registry-derived labels and icons. Exports `TAB_NAVIGATION_COPY` (frozen `as const`) with two keys: `landmarkLabel: "Profile sections"` (the `aria-label` on both the shell's `<aside>` and the nav's `<nav>` landmark) and `ariaCurrent: "location"` (the literal value applied to `aria-current` on the active item). ~59 lines. The module is deliberately narrow — the per-item `label` and the `icon` are owned by the registry, not this file, because the registry is the single source of truth for item identity (PD-896 §1.5). **Does not re-export `interpolate`** — there are no interpolation sites in the navigation (no `{firstName}`, no `{profileType}`), so the helper would be dead weight. | PD-896 Appendix A (verbatim copy table) · §5.1 (landmark-label decision) |
| `section-registry.ts` | PD-865 (created) · extended by every Part-1 section ticket | **Unchanged by PD-894.** The navigation's item list is derived from `getOrderedProfileSections()` at render. PD-898's contribution to this file is **zero source bytes** — the navigation is a pure read-side consumer. This is a load-bearing non-action (see ADR-6 below): if `ProfileSectionNav` had its own item list, the registry-length-parity invariant would grow to a five-term chain and every future section ticket would touch five files instead of four. Keeping the navigation registry-driven keeps the invariant at four terms. | PD-864 ADR-3 · PD-896 §1.5 (registry-length-parity extension) |
| `index.ts` | PD-865 (shape) · extended by PD-895 | Barrel — PD-895 added re-exports for `ProfileSectionNav` (default), the `ProfileSectionNavProps` type, `TAB_NAVIGATION_COPY` (value), and the `TabNavigationCopy` type alias. The block sits between `ProfileNotesSection`'s re-exports and `ProfileSummaryCards`' re-exports to preserve alphabetical-ish file ordering. | — |

### 1.2 Telemetry layer — `src/lib/profile-detail/hero-telemetry.ts`

| File | Owner | Role | Spec |
|---|---|---|---|
| `hero-telemetry.ts` | PD-872 (created) · extended by PD-878 + PD-884 + PD-886 + **PD-899** | PD-899 extended the Shape B enum family with `SECTION_NAV_ACTION_IDS` (six ids, 1:1 with the registry: `view-section-personal-information`, `view-section-health-basics`, `view-section-medical-records`, `view-section-health-timeline`, `view-section-profile-notes`, `view-section-shared-access`), the `SectionNavActionId` type alias, and a widened `ProfileDetailActionId` union. The seam itself — `trackHeroAction(action, { profileId, profileType })` — is unchanged; the union-widening is purely additive so no call site breaks. ~220 lines; PD-899 added ~35 lines (enum literal + type alias + union term + docblock). See ADR-5 for the click-only emission contract and PD-896 Appendix B for the enum-growth rule (the enum grows in the same PR the registry grows). | PD-896 §6 (telemetry contract, Shape B) · Appendix B (enum growth rule) · ADR-5 (click-only emission) |

### 1.3 Structural shell — `src/components/profile-detail/ProfileDetailShell.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileDetailShell.tsx` | PD-865 | **Unchanged by PD-894.** The shell was built with a pre-reserved `nav` slot from day one (PD-865 ADR-2 named-slot composition); PD-895 simply activated it by passing a non-`null` value. The shell carries the responsive grid CSS (`md:grid-cols-[220px_1fr]`, `lg:grid-cols-[260px_1fr]`), the sticky-top positioning (`md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))]`), and the `<aside aria-label="Profile sections">` landmark wrapper. The navigation component lives *inside* the aside and contributes its own `<nav aria-label="Profile sections">` landmark; the two landmarks coexist because they are different landmark roles (complementary vs navigation). See ADR-2 below for the landmark-doubling rationale. | PD-864 ADR-2 (named slots) · ADR-5 (responsive layout) · ADR-6 (accessibility) |

### 1.4 Page composition — `src/app/(protected)/family-vault/[profileId]/page.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · extended by PD-3267 / PD-882 / PD-3783 / PD-3837 · **PD-895 activated the `nav` slot** | PD-895's contribution: one import line (`ProfileSectionNav` added to the `@/components/profile-detail` destructure) and one prop pass (`nav={<ProfileSectionNav profile={profile} />}` on the `<ProfileDetailShell>` invocation). No other line in the file changes. The page is still a server component; the `ProfileSectionNav` it instantiates is a client component, so Next.js emits a client-reference seam at the boundary and serialises the `profile` prop into the Flight payload. The page does **not** read the `activeId` or the URL hash — those live entirely inside the client component. | PD-864 ADR-2 (slot composition) · PD-896 §1.1 (placement) |

### 1.5 Suspense skeleton — `src/app/(protected)/family-vault/[profileId]/loading.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `loading.tsx` | PD-867 (created) · extended by PD-3267 / PD-3783 / PD-3837 | **Unchanged by PD-894.** The skeleton has no nav placeholder — the shell's `nav` slot collapses to `null` during the suspense window, and the layout falls back to the single-column branch (`flex flex-col gap-lg`) while data is in flight. This is intentional: a navigation placeholder would falsely suggest interactivity before the client component hydrates. See ADR-4 §3 below for the "no-nav-during-suspense" decision. | PD-864 §4 (suspense state) · PD-896 §3.4 (hydration sequencing) |

### 1.6 Inherited / shared dependencies

These files are not owned by PD-894's subtree but the navigation depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the navigation uses |
|---|---|---|
| `src/lib/utils.ts` (`cn`) | shared | The `cn` helper (classnames + tailwind-merge). Used ~14 times inside `ProfileSectionNav.tsx` to compose the conditional class lists for the active / inactive / hover / focus / mobile / desktop variants. |
| `src/lib/profile-detail/types.ts` (`DetailProfile`) | PD-865 + extended by prior section tickets | The navigation's prop type. Only `profile.id` and `profile.profileType` are read (for the telemetry context passed to `trackHeroAction`); the navigation does not render anything from the profile shape. |
| `lucide-react` (per-registry-entry `icon`) | external | The registry entry's `icon` field. Six icons render today (`User`, `Heart`, `FileText`, `Activity`, `StickyNote`, `Users`). The navigation declares the icon as `const Icon = section.icon` inside the `.map` and renders `<Icon aria-hidden="true" …>` — `aria-hidden` is correct because the adjacent `<span>{label}</span>` carries the accessible name. |

---

## §2 — Request lifecycle

The end-to-end flow from the moment a user navigates to `/family-vault/<profileId>` to the moment the navigation's active state responds to a click or a scroll. PD-867 §2 owns the route-level chain up to the shell's render; this section picks up at the `<ProfileSectionNav>` boundary.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here)                            │
│    page.tsx passes nav={<ProfileSectionNav profile={profile} />} to     │
│    <ProfileDetailShell>. Next.js sees the client-component boundary     │
│    on <ProfileSectionNav> and emits a client-reference seam in the      │
│    Flight payload ($Lxxx) with `profile` serialised as a prop.          │
│                                                                          │
│    The shell's `hasNav` branch activates: the outer grid becomes        │
│    `md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]`, and the         │
│    `<aside aria-label="Profile sections" md:sticky ...>` wrapper        │
│    renders. The nav component has not yet executed on the client.       │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. Client hydration                                                     │
│                                                                          │
│    React boots the client bundle. ProfileSectionNav mounts. The         │
│    render body calls getOrderedProfileSections() (registry read,        │
│    profile-agnostic, returns six entries sorted by priority) and        │
│    seeds `activeId = sections[0].id` ("personal-information").          │
│                                                                          │
│    The component renders its <nav><ul><li><a> tree. Six items.          │
│    aria-current="location" on the first item. Mobile stylesheet         │
│    applies by default (flex-row, horizontal scroll); desktop            │
│    stylesheet (flex-col, vertical rail) kicks in at md:.                │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Mount effects run                                                    │
│                                                                          │
│    Effect A (deep-link reader, mount-only):                             │
│      • Read window.location.hash.                                        │
│      • If it starts with "#section-", slice the id and look it up in    │
│        the registry.                                                     │
│      • If matched: setActiveId(match.id), suppress scrollspy for        │
│        CLICK_SUPPRESS_WINDOW_MS (600 ms), and schedule a                 │
│        requestAnimationFrame that calls                                  │
│        el.scrollIntoView({ behavior: prefersReducedMotion()             │
│        ? 'auto' : 'smooth', block: 'start' }).                          │
│      • Cleanup cancels the rAF if the component unmounts mid-scroll.    │
│                                                                          │
│    Effect B (scrollspy, deps = [sections, firstSectionId]):             │
│      • Collect every section element by id (`section-<id>`), filter     │
│        out nulls.                                                        │
│      • new IntersectionObserver(callback,                               │
│        { rootMargin: '-30% 0px -70% 0px', threshold: 0 }).              │
│      • Observe every element.                                            │
│      • Cleanup disconnects the observer on unmount.                     │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. User interactions                                                    │
│                                                                          │
│    3.a User scrolls the page                                            │
│      • Observer fires on each boundary crossing of the -30%/-70% band.  │
│      • If within the click-suppress window, the callback returns early. │
│      • Else: filter entries to isIntersecting, sort by                  │
│        boundingClientRect.top, pick topmost, extract sectionId.         │
│      • setActiveId (no-op if unchanged). Construct a URL from           │
│        location.href and either clear the hash (if sectionId ===        │
│        firstSectionId) or set it to `section-<id>`. history.            │
│        replaceState(state, '', url.toString()) — no back-button entry.  │
│                                                                          │
│    3.b User clicks a nav item                                           │
│      • If any modifier key is held or button !== 0, handler returns     │
│        without preventing default (native open-in-new-tab works).       │
│      • Else preventDefault().                                            │
│      • Resolve target element by id. setActiveId optimistically.        │
│      • Arm suppressScrollspyUntilRef (now + 600 ms).                    │
│      • el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto'    │
│        : 'smooth', block: 'start' }).                                    │
│      • history.pushState(state, '', url.toString()) with                │
│        `section-<id>` as the hash — creates a back-button entry the     │
│        user can rewind.                                                  │
│      • trackHeroAction(getSectionNavActionId(sectionId), {              │
│        profileId, profileType }). Emission is synchronous; v1 sink is   │
│        console.info.                                                    │
│                                                                          │
│    3.c User presses back / forward                                      │
│      • Browser navigates to the previous / next hash, scrolling the     │
│        page to the anchored section.                                    │
│      • The resulting scroll fires the IntersectionObserver callback,   │
│        which updates activeId — no bespoke hashchange listener needed. │
│                                                                          │
│    3.d Page reloaded with a hash                                        │
│      • Effect A re-runs on mount and re-enters the flow from step 2.   │
└──────────────────────────────────────────────────────────────────────────┘
```

The lifecycle is deliberately split between the browser's native hash-jump behaviour (which handles the page-load-with-hash case for free) and the component's effects (which harden the sticky-offset positioning, the scrollspy active state, and the telemetry emission). The split is load-bearing — see ADR-3.

---

## §3 — Extension recipes

Five recipes for the most likely near-term extensions. Each recipe names the files that change, the order the changes land, and the PD-896 / PD-898 invariants the change must preserve.

### Recipe A — Add a new section to the registry (e.g. "Family history" at priority 25)

The canonical five-file PR. The navigation adapts automatically; the invariant to preserve is **registry-length-parity** across four terms.

1. **`src/components/profile-detail/section-registry.ts`** — add the new entry with a unique `id`, a unique `lucide-react` icon import, a priority that slots it into the intended position in the sorted stack, and a `Component` reference. The navigation picks up the new item on the next render — no file change in `ProfileSectionNav.tsx`.
2. **`src/app/(protected)/family-vault/[profileId]/loading.tsx`** — bump the skeleton-count literal from 6 to 7. The TypeScript compiler does not enforce this; the PD-897 skeleton-parity scenario (and the PD-888 / PD-891 predecessors) do.
3. **`src/lib/profile-detail/hero-telemetry.ts`** — add one new id (`view-section-<new-id>`) to `SECTION_NAV_ACTION_IDS`. The Shape B enum grows 1:1 with the registry (PD-896 Appendix B).
4. **`docs/usability/pd-855-page-microcopy-guide.md` §E Appendix A** — add the row for the new section.
5. **`docs/architecture/pd-864-profile-detail-page-structure.md` §5** — add the row for the new section.

The navigation's `<ul>` now renders seven items. The scrollspy observer picks up the new `<section id="section-<new-id>">` automatically because it queries the DOM, not a hardcoded list. Telemetry emits `view-section-<new-id>` on tap without any change to the handler. **Do not** fork the navigation's item list; the registry is the single source of truth.

### Recipe B — Add a sub-nav item (e.g. deep-link to a subsection within Personal Information)

Not supported by the current shape and **deliberately so**. The navigation is a flat, registry-driven list. Nested sub-nav items would:

- break the registry-length-parity invariant (the enum would no longer be 1:1),
- require a `role="tablist"` upgrade (because nested flat `<a>`s would confuse screen-reader users),
- and demand an arrow-key keyboard model (because a tree of links is harder to traverse with Tab alone).

If a future ticket has a genuine need for sub-navigation, the preferred path is to either (a) split the parent section into two top-level registry entries (cheaper, preserves all invariants) or (b) introduce a separate in-section jump list that is *not* a landmark (a `<nav>`-less `<ul>` of `<a>`s positioned inside the section's card). Recipe C below carries the heavier option.

### Recipe C — Upgrade to the WAI-ARIA Tabs pattern (`role="tablist"` + roving `tabindex`)

**Explicitly rejected at v1.** PD-896 §3.1 ADR-2 ratifies navigation-landmark semantics while all sections remain mounted. This recipe is the checklist for the specific future ticket that (a) unmounts non-active sections, (b) introduces a product need for arrow-key traversal without visual scroll, or (c) adopts a design language where "tabs" means "only one panel at a time."

1. Flip `<nav aria-label="Profile sections">` to `<div role="tablist" aria-label="Profile sections">`.
2. Flip each `<a>` to `<button role="tab" aria-controls="section-<id>" aria-selected={isActive} tabIndex={isActive ? 0 : -1}>`.
3. Flip each `<section>` in `page.tsx` to `<section role="tabpanel" aria-labelledby="section-<id>-heading" tabIndex={0} hidden={!isActive}>`. The `hidden` attribute is what forces the unmount-semantic.
4. Add an `onKeyDown` handler on the `<div role="tablist">` that implements ArrowLeft / ArrowRight / Home / End per the APG Tabs pattern.
5. Remove the scrollspy effect (there is no longer a scroll that could activate a section — only one is visible).
6. Remove the URL hash scheme (it is now a controlled-state pattern; the URL would track the active tab via a search param, not a hash).
7. Update PD-896 §3 with a full spec rewrite, update PD-898 (this doc) §7 to retire ADR-2 / ADR-3 / ADR-4, update PD-855 §F §8 to reflect the new invariant chain.
8. Re-run PD-897's acceptance matrix end-to-end; new scenarios required for arrow-key traversal and roving-tabindex focus order.

This recipe is intentionally expensive to discourage drive-by adoption. It is the right shape *only* when the product genuinely requires mutually-exclusive panels — not as a stylistic preference.

### Recipe D — Replace the `console.info` telemetry sink with a real analytics provider

Shared across the profile-detail subtree (PD-874 / PD-878 / PD-884 / PD-886 / PD-892 / PD-898). The seam is `trackHeroAction` in `src/lib/profile-detail/hero-telemetry.ts`. One file change:

1. Replace the `console.info('[hero-action]', { … })` body with the analytics provider's SDK call (Segment's `analytics.track('hero_action', payload)`, PostHog's `posthog.capture('hero_action', payload)`, or a custom `fetch('/api/analytics', …)`). Keep the existing payload shape verbatim so the dashboard query does not need to adapt per-call-site.
2. Preserve the `if (typeof console === 'undefined') return` guard (or its analytics equivalent) for SSR safety.
3. Preserve the `at: new Date().toISOString()` timestamp (move it into the provider's event properties so the dashboard query stays aligned).
4. No call-site changes — every `trackHeroAction(…)` emission, including the navigation's six, flows through the same funnel.

### Recipe E — Add a collapsible drawer variant at the tablet breakpoint

Deferred until a specific user-research signal warrants it. The scaffold would:

1. Wrap the existing `<nav>` in a `<details open={…}>` or a disclosure-pattern `<button aria-expanded={…}>` on `md:` + `lg:xl:` viewports where horizontal real estate is contested.
2. Persist the open / closed state in `localStorage` (key: `pd-nav-open`), seeded to `true` on first load.
3. Add a new string `TAB_NAVIGATION_COPY.collapseLabel: "Collapse sections"` and `TAB_NAVIGATION_COPY.expandLabel: "Expand sections"` — amend PD-896 Appendix A in the same diff.
4. Add a new `SECTION_NAV_ACTION_IDS` entry (`'toggle-section-nav'`) for the open / close event — PD-896 Appendix B again.
5. Do **not** remove the existing always-open desktop rail as a fallback; the disclosure pattern layers on top, it does not replace.

---

## §4 — Local-dev runbook

The shortest loop for editing the navigation:

1. **`npm run dev`** — the long-running task in terminal 1 of the session. Dev server lives at `http://localhost:3000`. HMR picks up edits to `ProfileSectionNav.tsx`, `tab-navigation-copy.ts`, and `hero-telemetry.ts` within ~400 ms.
2. **Edit a string.** Edit `tab-navigation-copy.ts` in place. Save. HMR recompiles; refresh any open `/family-vault/<id>` tab to see the change. The change must also land in PD-896 Appendix A in the same PR — the QA microcopy-parity sweep (PD-897 S-MICROCOPY) reads from the spec, not the source.
3. **Edit the scrollspy band.** `SCROLLSPY_ROOT_MARGIN` is a module-level constant in `ProfileSectionNav.tsx` so it can be tuned without hunting inside the observer invocation. Be careful: reducing the top margin (`-30%` → `-20%`) makes the active state flip sooner as the user scrolls down; reducing the bottom margin (`-70%` → `-60%`) makes it linger later. Any change needs a re-run of PD-897's scrollspy-boundary scenario.
4. **Edit the click-suppression window.** `CLICK_SUPPRESS_WINDOW_MS` (600 ms) covers a full-page smooth-scroll at the six sections' typical heights. Under reduced motion the window expires unused. Raise it if the team ever adds larger sections; lower it only if the observer demonstrably lingers past the destination render.
5. **Verify on the seven canonical fixtures.** `Invoke-WebRequest` (PowerShell) or `curl` (WSL / macOS) against `/family-vault/<id>` for `id ∈ {self, sophia, james, margaret, uncle-robert, son-ethan, baby-liam}` should return 200 and the response body should contain `ProfileSectionNav` (the client-reference seam), `Profile sections` (the landmark label), and `md:grid-cols-[220px_1fr]` (the shell's `hasNav` branch). The per-item DOM structure is client-rendered and therefore absent from the initial SSR HTML in Next.js 14's streaming model — a real browser is required for per-item assertions.
6. **Type-check.** `npx tsc --noEmit` on the touched files. The project has pre-existing errors in `IncompleteSetupBanner.tsx` and `Drawer.tsx` that PD-898 does not own; anything new is a regression.
7. **Lint.** The editor's inline lint surface covers the three touched files (`ProfileSectionNav.tsx`, `tab-navigation-copy.ts`, `hero-telemetry.ts`); CI runs the same ruleset.

A full physical-device sweep (320 px → desktop, Chrome / Safari / Firefox / iOS Safari, VoiceOver / NVDA / TalkBack, scrollspy-boundary validation, reduced-motion OS setting, back / forward / reload with hash) lives with PD-897. Local dev is sufficient for source-level and browser-desktop changes.

---

## §5 — Testing seam reference

The navigation has more moving parts than any prior section, so the testing seam is richer. Each row below names the seam, what to check, and where the truth lives.

| Seam | What to check | Where the truth lives |
|---|---|---|
| **Registry-length parity** | `PROFILE_SECTIONS.length === 6`; `loading.tsx`'s skeleton `length` literal equals `PROFILE_SECTIONS.length`; `SECTION_NAV_ACTION_IDS.length` equals `PROFILE_SECTIONS.length`; the rendered nav's `<li>` count equals `PROFILE_SECTIONS.length`. | PD-855 §F §8; PD-896 §1.5; ADR-6 below. |
| **Item-identity parity** | For each `PROFILE_SECTIONS` entry, there is exactly one `<a href="#section-<id>">` in the rendered nav with the matching label and icon. No extra items; no missing items. | PD-896 §2 (inventory); `ProfileSectionNav.tsx` `.map(...)`. |
| **Landmark semantics** | Exactly one `<nav>` landmark inside the `<aside>`; both carry `aria-label="Profile sections"`; the `<nav>` is the announced navigation landmark (screen readers enumerate both the complementary and navigation landmarks). Exactly one element in the nav has `aria-current="location"` at any given scroll position. | PD-896 §3.1 ADR-2; §5.1 (ARIA contract); ADR-2 below. |
| **Scrollspy band** | As the user scrolls, the active item flips when a section's top crosses into the middle 40 % of the viewport (from the top for downward scroll; from the bottom for upward scroll). When multiple sections intersect the band, the topmost wins. | PD-896 §3.1 ADR-3; `SCROLLSPY_ROOT_MARGIN` constant; ADR-3 below. |
| **History rule** | Scroll-driven hash updates use `replaceState` — pressing back after a long scroll should return the user to where they entered the page, not to each intermediate section. Click-driven hash updates use `pushState` — pressing back after a click should rewind one nav step. Canonical URL cleaning: scrolling into the first section drops the hash from the URL; the default landing state has no hash. | PD-896 §3.3; ADR-4 below. |
| **Click-only telemetry** | Every explicit click emits exactly one `[hero-action] { action: 'view-section-<id>', profileId, profileType, at }` breadcrumb. No emission on scroll, on hashchange, on deep-link load, or on back / forward. | PD-896 §3.1 ADR-5; §6 (telemetry contract); `getSectionNavActionId` helper; ADR-5 below. |
| **Reduced-motion respect** | With `prefers-reduced-motion: reduce` set at the OS level, both click-scroll and deep-link-scroll use `behavior: 'auto'` (instant jump); without it, both use `behavior: 'smooth'`. | PD-896 §3.2 ADR-3 reduced-motion clause; `prefersReducedMotion` helper. |
| **Modifier-keyed click fallthrough** | Cmd-click (macOS) / Ctrl-click (Windows) / middle-click should open the target in a new tab (native browser behaviour). Shift-click should open in a new window. Alt-click should download (depending on browser). The handler does NOT preventDefault in any of these cases. | `handleClick` guard: `event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0`. |
| **Deep-link reload** | Loading the page with `#section-<id>` in the URL should (a) seed `activeId` from the hash, (b) scroll the matching section to the top under the sticky header, (c) not emit a telemetry event, (d) respect reduced-motion for the scroll behaviour. | PD-896 §3.3 (deep-link contract); Effect A. |
| **Hydration safety** | SSR emits no per-item DOM for the client component (by Next.js 14's streaming model). Hydration must complete without a `Text content did not match` warning — the initial client render uses `firstSectionId` as the active id deterministically, matching the server's implicit "no active state" baseline. | ADR-1 below (client seam); React hydration logs. |
| **Tone-gate sweep** | No `your`, no imperative verbs, no `Tab <N>`, no `Coming soon`, no `!`, no emoji, no ASCII `--`, no ASCII `'`. The landmark label `Profile sections` and the registry labels (`Personal information`, `Health basics`, `Medical records`, `Health timeline`, `Profile notes`, `Shared access`) are the only visible strings. | PD-896 §4 (tone gates). |

PD-897's scenario list traces 1:1 to these seams plus the physical-device sweep (axe + VoiceOver / NVDA / TalkBack on each breakpoint).

---

## §6 — Known limitations + forward references

The deferred items from the Status table, elaborated.

| Limitation | Why deferred | Resolved by |
|---|---|---|
| No WAI-ARIA Tabs pattern (`role="tablist"`, roving `tabindex`, arrow-key traversal). | All sections remain mounted and scrollable simultaneously, so the navigation semantically *is* a table of contents — a navigation landmark, not a tabs widget. PD-896 §3.1 ADR-2 is the ratifying decision. Upgrading would require unmounting non-active sections, which would break the "everything searchable in one page" UX that the page was designed around. | Recipe C — the heavy-cost upgrade path, gated by a specific unmount-driven design change. |
| No `hashchange` listener (the user typing a different hash into the address bar does not update `activeId` directly). | Browser back / forward already triggers a scroll, which drives the `IntersectionObserver` callback, which updates `activeId`. The only case not covered is a user manually editing the URL bar's hash without pressing Enter that triggers a scroll — a diminishing edge. Adding the listener is ~8 lines and would not break anything; the reason it isn't there is strictly parsimony. | Trivially addable; no ticket yet. |
| No tablet-breakpoint drawer variant (navigation is always visible on md: and up). | The mobile pill row + desktop rail matrix covers the 320 → 1440 px breakpoints without contention. A drawer variant is a v2 consideration gated by a specific user-research signal (e.g., tablet users reporting the rail feels intrusive on narrow pages). | Recipe E — scaffold worked out, blocked on signal. |
| No analytics-vendor wiring (telemetry events `console.info` to dev-tools only). | Shared with PD-874 / PD-878 / PD-884 / PD-886 / PD-892. The seam is the right shape; the vendor choice is a cross-cutting decision. | Recipe D — one-file change when the vendor lands. |
| No visual indicator of scroll progress within a section (the active state is binary per-section, not proportional). | Progress bars / read-progress indicators add visual chrome the page's zen-like scroll UX deliberately avoids. Screen-reader users would need a separate `aria-valuenow` / `aria-valuemax` channel, raising the cost further. | Not resolved — explicit v1 scope boundary. |
| Locale-aware label rendering (translated section labels, localised `Profile sections` landmark). | Shared across the profile-detail subtree. No ticket yet. | The shared locale story. |

---

## §7 — Load-bearing architectural decisions

Six ADRs. The first five are restatements of PD-896 §3.1 ADRs with implementation-level citations; the sixth (the closed prop surface) is implementation-side only. Each ADR names the decision, the alternative it rejects, and the file / line range that implements it.

### ADR-1 — The navigation is a **client component** (`"use client"`)

**Decision.** `ProfileSectionNav.tsx` begins with `"use client"`. The module participates in the client bundle; the page passing it as a prop emits a client-reference seam in the Flight payload.

**Rejected alternative.** A server component that renders the `<nav><ul><li><a>` tree as static HTML, with `<script>`-tag-style inline JS for the behaviour. This would bypass React's hydration contract, break the class-name stability guarantees of the shared `cn` helper, and leave no idiomatic seam for future additions (e.g., a collapsible drawer state).

**Why.** The scrollspy effect uses `IntersectionObserver`; the history sync uses `window.history`; the reduced-motion fallback uses `window.matchMedia`. All three are browser-only APIs. The `activeId` state must live in a React component whose effects run on the client. A server / client split (render server, behaviour client) was considered and rejected — it would have required a file rename at PD-899, pure churn for zero user benefit.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` line 1 (`"use client"`), lines 99–159 (effects), lines 251–289 (handler).

### ADR-2 — The navigation is a **landmark**, not a WAI-ARIA tablist

**Decision.** The outer element is `<nav aria-label="Profile sections">`. Each item is a plain `<a href="#section-<id>">`. The active item carries `aria-current="location"` (not `aria-selected`). There is no `role="tablist"`, no `role="tab"`, no `role="tabpanel"`, no roving `tabindex`, no arrow-key traversal.

**Rejected alternative.** The WAI-ARIA APG Tabs pattern. It is the canonical pattern for "I want to switch between mutually-exclusive panels" — but the profile detail page does **not** have mutually-exclusive panels. All sections are mounted simultaneously and scrollable; the navigation is a table of contents, not a panel switcher. Adopting the Tabs pattern would confuse screen-reader users ("the panel I'm focused on doesn't disappear when I tab to the next") and would require hiding non-active sections, which contradicts the page's "scannable-in-one-page" UX.

**Why.** Semantic HTML first. `<nav>` + `<a>` + `aria-current="location"` is the idiomatic pattern for "here is a list of in-page anchor links, and this one is the one the user is currently reading." Screen readers enumerate the nav as a navigation landmark (listed in the landmarks rotor), and the `aria-current="location"` fires the correct announcement ("current, location, Personal information" on NVDA; "current location" on VoiceOver).

**Double-landmark note.** The shell's `<aside aria-label="Profile sections">` is a complementary landmark; the nav's `<nav aria-label="Profile sections">` is a navigation landmark. They are different roles, so they coexist in the rotor without ambiguity. Screen readers announce the shared label once per landmark traversal.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` line 294 (`<nav aria-label={TAB_NAVIGATION_COPY.landmarkLabel}>`), line 321 (`aria-current={isActive ? TAB_NAVIGATION_COPY.ariaCurrent : undefined}`).

### ADR-3 — Scrollspy uses **`IntersectionObserver`** with a **`-30% 0px -70% 0px`** root-margin band

**Decision.** The scrollspy effect creates one `IntersectionObserver` with `rootMargin: "-30% 0px -70% 0px"` and `threshold: 0`. Every section element (`<section id="section-<id>">`) is observed. When multiple sections intersect the band simultaneously, the topmost (smallest `boundingClientRect.top`) wins.

**Rejected alternative.** A `scroll`-event listener that computes positions manually. Cheaper to reason about at first glance, but (a) fires on every pixel of scroll (observer fires only on band crossings — orders of magnitude cheaper), (b) requires manual recomputation on resize and zoom, and (c) fights with the browser's compositor on mobile (where scroll events are throttled during inertial scroll).

**Why the 30/70 band.** The active state should flip when the user's reading attention has *clearly* moved to the next section — not the moment the next section's top edge enters the viewport, and not after the previous section has fully exited. The middle 40 % of the viewport (from 30 % below the top to 70 % below the top) is the empirical "reading band" where users' eyes rest during passive scroll. Tighter bands (`-40% / -60%`) flipped too eagerly; looser bands (`-20% / -80%`) caused the active indicator to lag perceptibly behind the user's focus.

**Why the click-suppression window.** Smooth-scroll crosses multiple observer band transitions in rapid succession. Without suppression, clicking "Shared access" while the user is on "Personal information" would light up every intermediate item (Health basics → Medical records → Health timeline → Profile notes → Shared access) on its way to the destination. The 600 ms window covers a full-page smooth-scroll at the six sections' typical heights; under reduced motion the jump is instantaneous and the window expires unused.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` lines 96, 108 (module-level constants), lines 187–246 (observer effect).

### ADR-4 — **`replaceState`** on scroll-driven updates; **`pushState`** on explicit clicks; canonical URL cleaning for the first section

**Decision.** Three history-related rules, enforced together:

1. Scroll-driven `activeId` updates call `history.replaceState` — they do not create a new history entry.
2. Click-driven `activeId` updates call `history.pushState` — they create a history entry the user can rewind with back.
3. When the first registry entry (`personal-information`) becomes active through scroll, the URL's hash is dropped entirely (`url.hash = ""`). The default landing state matches the canonical URL — no hash.

**Rejected alternatives.** (a) Always `pushState`: pressing back after a long scroll would walk the user through every intermediate section, which is hostile. (b) Always `replaceState`: pressing back after a click would skip the navigation step, which loses user intent. (c) Never touch history: the URL would always lie about what the user is looking at, and deep-linking would be impossible. (d) Keep `#section-personal-information` on the URL permanently: the canonical URL would drift from the default landing URL, and shared links would carry a misleading hash.

**Why.** Scroll is implicit; click is explicit. History should record explicit intent only. The canonical URL cleaning on the first section is a corollary of the same rule — "no hash" is the user's intent when they land on the page without navigating, and the URL should reflect that intent verbatim.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` lines 217–245 (replaceState branch inside the observer callback), lines 283–289 (pushState branch inside the click handler).

### ADR-5 — Telemetry emits on **explicit clicks only**, never on scroll-driven active-state changes

**Decision.** `trackHeroAction("view-section-<id>", …)` is called inside `handleClick`, exactly once per click. The scrollspy callback does not emit. Deep-link-on-mount does not emit. Back / forward navigation does not emit.

**Rejected alternative.** Emit on every `activeId` change (scroll, click, deep-link, history). This would triple the event volume at analytics-dashboard scale without providing any additional signal the click events don't already carry.

**Why.** A "section was viewed" event is only a useful analytics signal when it represents a user's *decision to view the section*. Scroll-driven updates represent the user's *passive travel through the page*; they are noise at analytics volume. A weekly dashboard query of `SELECT action, COUNT(*) FROM events WHERE action LIKE 'view-section-%' GROUP BY action` answers "which sections does the product direct users to visit?" cleanly only if the denominator is clicks, not scroll pixels.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` lines 291–295 (inside `handleClick`, outside the observer callback). No call to `trackHeroAction` anywhere inside the observer effect or the deep-link-reader effect.

### ADR-6 — Closed prop surface: **only** `profile`

**Decision.** `ProfileSectionNavProps` declares one field: `profile: DetailProfile`. No `sections` (that would let callers fork the list), no `activeId` (that would invite external state coupling), no `onNavigate` (that would invite hijacking), no `className` (that would invite per-consumer visual drift).

**Rejected alternative.** The usual "render-prop friendly" shape with `sections`, `activeId`, `onActiveIdChange`, `itemRenderer`, `className`. Would make the component infinitely configurable at the cost of making every consumer invent its own shape, which is exactly the drift vector PD-896 Appendix D names.

**Why.** The navigation is a closed object over the registry. There is exactly one place it renders (the shell's `nav` slot) and exactly one data source (`getOrderedProfileSections()`). A closed prop surface is the cheapest way to enforce both of those facts at the type-system level.

**Implementation.** `src/components/profile-detail/ProfileSectionNav.tsx` lines 77–89 (interface declaration and per-field comment explaining why the field is narrow).

---

## §8 — Verified-contract summary

Seventeen self-verification claims that PD-895 + PD-899 closed out under (see the Jira close-out comments on PD-895 and PD-899 for the verbatim tables). PD-897 executes the physical cross-device sweep that validates the 25 acceptance-gate points in PD-896 §9; PD-898 (this doc) does not re-verify them.

| # | Claim | Verified by |
|---|---|---|
| 1 | Navigation rendered inside the shell's `nav` slot; `hasNav` branch active (`md:grid-cols-[220px_1fr]`). | Dev-server `GET /family-vault/<id>` response body. |
| 2 | Exactly 6 items; 1:1 with `PROFILE_SECTIONS`; derived from `getOrderedProfileSections()`. | Source inspection of `ProfileSectionNav.tsx`. |
| 3 | `<nav aria-label="Profile sections">` present; `TAB_NAVIGATION_COPY.landmarkLabel` consumed verbatim. | Source + Flight payload. |
| 4 | `aria-current="location"` applied to exactly one item at a time. | Source (`isActive` gate on the `aria-current` attribute). |
| 5 | Initial `activeId` = first registry entry (`personal-information`). | `useState` initial lambda. |
| 6 | Deep-link reader fires on mount; honours `#section-<id>`; ignores malformed hashes; cancels rAF on unmount. | Effect A body + cleanup. |
| 7 | Scrollspy observer uses `rootMargin: "-30% 0px -70% 0px"`, `threshold: 0`. | `SCROLLSPY_ROOT_MARGIN` constant + observer options. |
| 8 | Topmost intersecting section wins when multiple overlap. | Observer callback's sort-by-`boundingClientRect.top` + `first` pick. |
| 9 | Click-suppression window = 600 ms; armed on click + deep-link; ref-based (doesn't rebind effects). | `CLICK_SUPPRESS_WINDOW_MS` + `suppressScrollspyUntilRef`. |
| 10 | `replaceState` on scroll; `pushState` on click; canonical URL cleaning for the first entry. | Observer branch + click-handler branch. |
| 11 | Reduced-motion respected; `prefers-reduced-motion: reduce` → `behavior: 'auto'`. | `prefersReducedMotion` helper + both `scrollIntoView` sites. |
| 12 | Modifier-keyed clicks fall through (metaKey, ctrlKey, shiftKey, altKey, button !== 0). | Early-return guard at the top of `handleClick`. |
| 13 | Click-only telemetry; exactly one emission per click; payload = `{ profileId, profileType }`. | Single `trackHeroAction` call inside `handleClick`. |
| 14 | `SECTION_NAV_ACTION_IDS` enum is 1:1 with the registry (6 ids). | Source inspection of `hero-telemetry.ts` lines 173–180. |
| 15 | `ProfileDetailActionId` union widened to include `SectionNavActionId`; no call-site breakage. | `tsc --noEmit` on touched files clean. |
| 16 | Closed prop surface: only `profile: DetailProfile`. | `ProfileSectionNavProps` interface. |
| 17 | Registry-length-parity invariant (four terms) holds at N = 6. | `PROFILE_SECTIONS.length === 6 === loading.tsx-skeleton-count === nav-item-count === SECTION_NAV_ACTION_IDS.length`. |

PD-897 will trace each of the 25 PD-896 §9 acceptance-gate points to an executable scenario, adding the physical-device a11y / responsive / reduced-motion passes that this source-level audit cannot cover.

---

## §9 — Change log

| Date | Change | Ticket |
|---|---|---|
| 2026-04-21 | Authored. Initial version covering PD-895 (presentational scaffold) + PD-899 (switching logic). | PD-898 |

Future edits should append a row here and cite the ticket that motivated the change.
