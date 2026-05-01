# PD-896 — Profile Section Navigation: Microcopy & Guidance

> **Parent story:** [PD-894 — Task 9.7 — Build Profile-Level Tab Navigation](https://glonextech.atlassian.net/browse/PD-894) (under [PD-893 — DAY 9 Block C — Build Profile Navigation Tabs / Section Switching](https://glonextech.atlassian.net/browse/PD-893), under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-896 — Write Microcopy and Guidance for Tab Navigation](https://glonextech.atlassian.net/browse/PD-896). Spec authored first per the convention established by PD-870 (hero), PD-876 (cards row), PD-883 (personal info section), PD-887 (health basics section), and PD-890 (profile notes section). Companion subtasks: [PD-895](https://glonextech.atlassian.net/browse/PD-895) (component implementation), [PD-899](https://glonextech.atlassian.net/browse/PD-899) (switching logic integration — scrollspy + hash sync), [PD-897](https://glonextech.atlassian.net/browse/PD-897) (cross-device QA), [PD-898](https://glonextech.atlassian.net/browse/PD-898) (implementation reference).
>
> **Spec sources cited inline:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. Owns the named-slot composition (ADR-2, the `nav` slot this spec activates), the responsive layout rules (ADR-5, the sticky left-rail grid pattern on md/lg breakpoints), the accessibility scaffolding (ADR-6, the `<h2>` per-section heading contract and the `section-<id>` DOM id scheme), and the section-registry pattern (ADR-3, which this spec consumes as the canonical tab list).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the page-level composition where `<ProfileDetailShell>` receives the slot props. Telemetry non-stance (v2 concern) is overridden by this spec's §6 because the navigation is an interactive surface by design.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy (no `Coming soon`, no toasts), and the em-dash sentinel `—` (U+2014) convention.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the telemetry **Shape B** precedent this spec reuses at §6 (closed-enum per surface, union-widened into `ProfileDetailActionId`).
> - [`docs/usability/pd-883-personal-info-section-copy.md`](./pd-883-personal-info-section-copy.md), [`docs/usability/pd-887-health-basics-section-copy.md`](./pd-887-health-basics-section-copy.md), [`docs/usability/pd-890-profile-notes-section-copy.md`](./pd-890-profile-notes-section-copy.md) — the **three section specs** that together ratified the six-section v1 registry this navigation surfaces.
> - [`docs/usability/pd-855-section-registry-copy.md`](./pd-855-section-registry-copy.md) — the **section registry microcopy spec**. Owns the label + description contract for each registry entry. This doc's navigation labels **reuse the registry's `label` verbatim**; there is no "tab label" fork.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns: the banned-strings master list (§F §7), the registry-length-parity invariant (§F §8), and the "no ticket IDs in DOM" rule (§F §3.6). **This doc patches PD-855 §E Appendix A** to add two new rows for the section-navigation landmark-label and ARIA-current announcement strings (Appendix C).
> - [`docs/architecture/pd-886-health-basics-section-implementation.md`](../architecture/pd-886-health-basics-section-implementation.md), [`docs/architecture/pd-892-profile-notes-section-implementation.md`](../architecture/pd-892-profile-notes-section-implementation.md) — **previous section implementation references**. Cited for the server-component-by-default discipline; **this surface deviates** because scrollspy requires `IntersectionObserver` which is a browser-only API — the navigation is a client component (§3.1 ADR-1).
> - [`src/lib/profile-detail/hero-telemetry.ts`](../../src/lib/profile-detail/hero-telemetry.ts) — the **telemetry seam**. Currently exports four closed enums (`HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`, `HEALTH_BASICS_ACTION_IDS`) union-widened into `ProfileDetailActionId`. This spec adds a **fifth** enum `SECTION_NAV_ACTION_IDS` and widens the union (Appendix B).
> - [`src/components/profile-detail/ProfileDetailShell.tsx`](../../src/components/profile-detail/ProfileDetailShell.tsx) — the **structural shell**. Its `nav` slot (lines 27–32) is **already reserved for this story** with sticky desktop-rail CSS (`md:grid-cols-[220px_1fr]`, `lg:grid-cols-[260px_1fr]`, `md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))] md:self-start`) and an `<aside aria-label="Profile sections">` landmark. This spec's component **fills that slot as-is**; no shell edits.
> - [WAI-ARIA APG — "Navigation Landmark"](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html) and [WAI-ARIA — `aria-current`](https://www.w3.org/TR/wai-aria-1.2/#aria-current) — the a11y references for the chosen pattern. **Not** the WAI-ARIA Tabs pattern (§3.1 ADR-2).
>
> **Reading order.** A first-time author on the navigation surface should read **PD-864 → PD-867 → PD-855 §F §8 → PD-890 → PD-896 (this doc) → the file you are about to edit**. PD-864 explains *the shell's reserved `nav` slot and why the grid already tilts to a 260-px rail on lg*; PD-867 explains *where the slot gets filled in `page.tsx`*; PD-855 §F §8 explains *the registry-length-parity invariant the navigation must preserve*; PD-890 explains *the sixth and most-recent registry insertion the navigation must surface without a code edit*; PD-896 (this doc) tells you *exactly what the navigation renders, what it is semantically, how the URL hash is kept in sync, and which telemetry event fires on each click*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & guidance spec (this doc) | In progress | [PD-896](https://glonextech.atlassian.net/browse/PD-896) | — |
| Component implementation | Not started | [PD-895](https://glonextech.atlassian.net/browse/PD-895) | §1 — Surface placement · §2 — Item inventory · §3.1–§3.4 — Semantics & ARIA contract · §4 — Tone gates · Appendix A — verbatim `TAB_NAVIGATION_COPY` constant · Appendix D — Component props API |
| Switching logic integration | Not started | [PD-899](https://glonextech.atlassian.net/browse/PD-899) | §3.5 — Scrollspy contract · §3.6 — Click-to-navigate contract · §5 — URL & deep-linking contract · §3.7 — Reduced-motion contract · Appendix B — `hero-telemetry.ts` amendment |
| Cross-device test plan | Not started | [PD-897](https://glonextech.atlassian.net/browse/PD-897) | §7 — Acceptance gate · Appendix E — Per-fixture & per-viewport render matrix · Appendix C — PD-855 §E Appendix A amendment |
| Implementation reference doc | Not started | [PD-898](https://glonextech.atlassian.net/browse/PD-898) | (consumes everything below as the spec source) |
| **`hero-telemetry.ts` amendment** (fifth action-id enum + union widening) | **Filed by this doc** — see Appendix B | PD-896 → PD-899 | `SECTION_NAV_ACTION_IDS` (6 ids) + `ProfileDetailActionId` widened |
| **PD-855 §E Appendix A amendment** (two new rows) | **Filed by this doc** — see Appendix C | PD-896 → PD-855 §E | `section-nav.landmark-label` + `section-nav.aria-current-value` |

---

## §1 — Surface placement & shape

### §1.1 Slot activation

The `<ProfileDetailShell>` component (PD-865) has shipped with a reserved `nav` slot since v1 (`ProfileDetailShell.tsx` lines 27–32). This spec **activates** that slot — no shell edits. `page.tsx` gains one new prop pass (`nav={<ProfileSectionNav profile={profile} />}`) and the shell's pre-baked responsive grid rules apply automatically:

| Breakpoint | Layout | Source | Effect on nav |
|---|---|---|---|
| `< md` (< 768 px) | Single-column flex (`flex flex-col gap-lg`) | Shell line 91 when `hasNav === false`; **also applies when `hasNav === true`** because the grid breakpoint is `md:grid-cols-…`, not `grid-cols-…` | Nav renders above sections, full-width, non-sticky. |
| `md` (≥ 768 px) | 2-column grid `220px 1fr` | Shell line 90 | Nav renders in a 220-px left rail, sticky to the top under the protected top nav. |
| `lg` (≥ 1024 px) | 2-column grid `260px 1fr` | Shell line 90 | Rail widens to 260 px; sticky offset unchanged. |

The sticky positioning uses a CSS custom property (`--protected-topnav-height`) so the rail sits flush beneath the topnav on any protected route. The `--space-md` offset (shell line 97) provides a visible breathing gap.

**No new CSS properties, no new grid break rules, no new sticky-positioning logic.** All of that is already in the shell.

### §1.2 Composition graph

```
<ProfileDetailShell>
  breadcrumbs  = [...]
  hero         = <ProfileHero profile={...} />
  nav          = <ProfileSectionNav profile={profile} />   ← NEW (PD-895)
  sections     = <>... 6 existing sections ...</>
  footer       = (optional)

Rendered shape (md+):

<main class="mx-auto w-full max-w-6xl">
  <nav aria-label="Breadcrumb">...</nav>
  <section aria-labelledby="profile-hero-heading">[hero]</section>

  <div class="grid gap-lg md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
    <aside                                  ← shell
      aria-label="Profile sections"
      class="md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))] md:self-start"
    >
      <ProfileSectionNav>                   ← NEW client component (PD-895)
        <ul role="list" class="flex flex-col gap-xs">
          <li><a href="#section-personal-information" aria-current={...}>
                <User aria-hidden="true" /> Personal information
              </a></li>
          <li><a href="#section-health-basics" aria-current={...}>
                <Heart aria-hidden="true" /> Health basics
              </a></li>
          <li><a href="#section-medical-records" aria-current={...}>
                <FileText aria-hidden="true" /> Medical records
              </a></li>
          <li><a href="#section-health-timeline" aria-current={...}>
                <Activity aria-hidden="true" /> Health timeline
              </a></li>
          <li><a href="#section-profile-notes" aria-current={...}>
                <StickyNote aria-hidden="true" /> Profile notes
              </a></li>
          <li><a href="#section-shared-access" aria-current={...}>
                <Users aria-hidden="true" /> Shared access
              </a></li>
        </ul>
      </ProfileSectionNav>
    </aside>
    <div>[sections]</div>
  </div>
</main>
```

On `< md` breakpoints, the same `<ul>` is rendered but the surrounding `<aside>` collapses to a non-sticky full-width block above the section stack. The `<ul>` switches from `flex-col` (vertical list) to `flex-row` with `overflow-x-auto` (horizontal scrollable pill row) via a responsive class — see §1.4.

### §1.3 Component taxonomy

Three names are involved; do not conflate them:

| Name | Where | What |
|---|---|---|
| **"Tab Navigation"** | PD-894 + PD-896 ticket titles | The **feature name**. Preserved verbatim in Jira / PM vocabulary. |
| **"Profile sections"** | `aria-label` on the `<aside>` landmark + PD-896 user-facing microcopy | The **user-facing term**. The accessibility tree announces the surface as "Profile sections", not "Tab navigation". Matches what sighted users see (a list of sections, not a tabstrip). |
| **`ProfileSectionNav`** | React component export | The **code name**. Accurately reflects the semantic: navigation landmark over a section stack, not a WAI-ARIA Tabs widget (§3.1 ADR-2). |

This spec uses all three consistently — when discussing the surface as a design object it is "Tab Navigation" (matching the ticket), when discussing the surface as an accessibility artifact it is "Profile sections" (matching `aria-label`), when discussing the code artifact it is `ProfileSectionNav` (matching the export).

### §1.4 Desktop vs mobile visual treatment

Both treatments render the same `<ul>` with the same 6 `<li>` entries; only the orientation and sticky behaviour differ. This keeps the DOM identical across breakpoints — no media-queried conditional rendering, no duplicate-in-markup.

| Breakpoint | `<ul>` orientation | Item shape | Active-state affordance | Sticky |
|---|---|---|---|---|
| `< md` | Horizontal, `overflow-x-auto`, `snap-x` optional | Pill — icon + label side-by-side, `px-md py-xs` | Left/right border accent on the active pill | **No** — scrolls with the page |
| `md` / `lg` | Vertical, `flex-col gap-xs` | Row — icon + label side-by-side, `px-sm py-tight`, full rail width | Left border accent on the active row; subtle `bg-foreground-muted/30` | **Yes** — inherited from shell |

**Why one DOM, two orientations.** Every prior surface in the profile-detail stack keeps the DOM constant across breakpoints (hero, summary cards row, sections) and uses Tailwind responsive classes for the layout shift. That discipline:
- Prevents a11y tree duplication (screen readers see one list, not two).
- Preserves focus-restoration after orientation changes (a mobile user who focuses item 3, rotates to landscape, still has item 3 focused).
- Keeps scrollspy wiring trivial (one `<ul>`, one observer set, one active-state update).

**Do not** split into `<ProfileSectionNavDesktop>` + `<ProfileSectionNavMobile>`. PD-895 must deliver a single component whose visual shape is purely CSS-driven.

### §1.5 Registry parity (not length-parity)

PD-855 §F §8 establishes the **registry-length-parity invariant**: `PROFILE_SECTIONS.length === skeletonCount(loading.tsx)`. This spec inherits that rule and **extends it**:

> The navigation renders **exactly one `<li>` per `PROFILE_SECTIONS` entry**, in `getOrderedProfileSections()` order, with each item's `<a href>` targeting the matching `section-<id>` DOM id and each item's visible label sourced from the registry's `label` field **verbatim**.

Consequences:
- Adding a section (e.g., PART 2's PD-904) → registry gains a row → the navigation gains a `<li>` **with no code edit** in `ProfileSectionNav.tsx`.
- Changing a section's label in the registry → the navigation label updates to match **with no code edit** in `ProfileSectionNav.tsx`.
- Removing a section from the registry → the navigation item disappears **with no code edit** in `ProfileSectionNav.tsx`.

**The navigation must never hardcode the tab list.** Any PR that introduces a static list of section ids in `ProfileSectionNav.tsx` is a regression of this invariant and must be rejected.

### §1.6 The ticket's "suggested tabs" list is rejected

The PD-894 ticket description lists seven suggested tabs: `Overview, Records, Timeline, Requests, Prescriptions, Insurance, Sharing`. This spec **rejects that list** and surfaces the six canonical registry entries instead. Rationale:

1. **The registry is the single source of truth** (PD-864 ADR-3). Forking the tab list from the registry creates two sources that will drift the moment either side is amended. PD-864, PD-867, PD-886, PD-890 all depend on the registry being canonical.
2. **Four of the seven suggestions do not correspond to sections**:
   - `Overview` — there is no overview section; the hero + cards row already serve this role.
   - `Requests` — no section exists at v1 (contrast with the Summary Cards `view-requests` event, which navigates to `/requests`, not to an in-page anchor).
   - `Prescriptions` — no section exists at v1.
   - `Insurance` — not a section; it is a row inside `health-basics` (PD-887 §2.5).
3. **`Records`, `Timeline`, `Sharing` map approximately to existing registry entries** (`medical-records`, `health-timeline`, `shared-access`) but with different labels. Forcing the navigation to use the suggestion labels would desync it from every other surface that reads the same registry (section headings, loading skeleton, future PART 2 tickets).

The "suggested tabs" list is treated as **brainstorm-level input**, not as a binding requirement. The parent ticket's **Acceptance Criteria** — `tab navigation exists; switching logic can be expanded later` — is satisfied by the registry-driven six-item list.

---

## §2 — Item inventory

Each `<li>` renders three elements: an icon (from the registry's `icon` field), the section's label (from the registry's `label` field verbatim), and an `aria-current` state when active. No description, no badge, no count, no pill.

### §2.1 The six items (v1, canonical)

| # | `id` | `label` | `icon` | Target anchor | Telemetry id |
|---|---|---|---|---|---|
| 1 | `personal-information` | `Personal information` | `User` (lucide-react) | `#section-personal-information` | `view-section-personal-information` |
| 2 | `health-basics` | `Health basics` | `Heart` | `#section-health-basics` | `view-section-health-basics` |
| 3 | `medical-records` | `Medical records` | `FileText` | `#section-medical-records` | `view-section-medical-records` |
| 4 | `health-timeline` | `Health timeline` | `Activity` | `#section-health-timeline` | `view-section-health-timeline` |
| 5 | `profile-notes` | `Profile notes` | `StickyNote` | `#section-profile-notes` | `view-section-profile-notes` |
| 6 | `shared-access` | `Shared access` | `Users` | `#section-shared-access` | `view-section-shared-access` |

**Verification rule.** PD-895 must not author this list in code; it must derive it from `getOrderedProfileSections()` at render time. The table above is a snapshot of what `getOrderedProfileSections()` returns *today* — it is not a specification of what the component must hardcode.

### §2.2 Icon treatment

Each item's icon comes from the registry's `icon` field. The `<LucideIcon>` component is rendered with:
- `className="h-4 w-4 shrink-0"` (uniform 16-px square, prevents layout shift across labels of different lengths).
- `aria-hidden="true"` (the icon is decorative; the visible label is the accessible name — per WAI-ARIA APG Navigation).
- `strokeWidth={2}` (default).

No icon-only variant. The icon is always paired with the label in the same `<a>`.

### §2.3 Label treatment

The label is the registry's `label` field verbatim. Source of truth:

```ts
getOrderedProfileSections().map(section => section.label)
```

Returns: `["Personal information", "Health basics", "Medical records", "Health timeline", "Profile notes", "Shared access"]` — as of PD-890 landing. Sentence case (PD-855 §E §3.1). 2–3 words per label (PD-855 §F §4.1 row 17).

**No line-break management.** On the desktop rail, if a future label exceeds the 260-px rail width (unlikely at 2–3 words), CSS `whitespace-nowrap` + `overflow-hidden` + `text-ellipsis` truncates with a visible ellipsis. The full label remains the accessible name via its DOM text content.

**No label pluralisation.** Labels are not coerced by profile type or data presence. `Medical records` reads the same on an empty profile as on a populated one. This matches the registry contract — `label` is a static string, not a function.

### §2.4 No description / no count / no pill / no badge

The navigation items render label + icon only. They **must not** render:
- Counts (`Medical records (12)`) — violates label verbatim rule; invites drift vs. section body.
- Status pills (`Needs review`, `Updated`, `New`) — cross-cutting concern; not in scope.
- Badges (`Placeholder`) — the section body carries its own badge (PD-890 §2.3); duplicating it on the nav item is noise.
- Descriptions (the second line from the registry's `description` field) — intended for the section heading subtitle, not the nav rail.
- Truncation indicators (`…`) beyond native CSS ellipsis.

PD-897 must sweep for any such decoration and flag as Severity High.

### §2.5 Active-state affordance

Exactly one item is in the active state at any time. The item is the one whose target `<section>` is currently closest to a configurable scroll threshold (§3.5). Active state is signalled by:

- `aria-current="location"` on the `<a>` element. Source per ARIA 1.2: "Represents the current item within a set of items in a container **or context**" — precisely our case (a navigation rail alongside a section stack).
- Visual affordance: left-border accent (`border-l-4 border-secondary`) on desktop rail items; bottom-border or outlined-pill treatment on mobile pills. **No** background-colour change that obscures the label, **no** hover/focus confusion (the active item still shows focus ring separately).
- Icon stroke colour subtly intensifies on the active item (`text-secondary`).

No active state is sticky after click if the user then scrolls away from the target section — scrollspy continuously updates the active state. The click handler does not "lock" the active state.

### §2.6 Banned strings on nav items

Inheriting PD-855 §F §7 banned-strings master list, plus hardened extensions:

| Banned token / pattern | Severity | Scope |
|---|---|---|
| `Coming soon` / `coming soon` | High | Any nav item text |
| `TBD` / `N/A` / `Empty` / `Unknown` / `None` | High | Any nav item text |
| Trailing digits in label (`Personal info 1`, `Health (6)`) | High | Any nav item text |
| `Tab <N>`, `Section <N>` | High | Any nav item text (labels must be the registry label verbatim) |
| Emoji | High | Any nav item, landmark label, or `aria-current` value |
| Exclamation mark `!` | High | Any nav item, landmark label, or `aria-current` value |
| `your` / `Your` | Medium | Any nav item, landmark label |
| `Click here` / `Tap here` | High | Any nav item, landmark label |
| Ticket IDs (`PD-…`, `TODO`, `FIXME`) | High | Anywhere in navigation DOM |

PD-897 runs a DOM-scoped sweep for each token.

---

## §3 — Interaction model

### §3.1 Five load-bearing decisions (ADR-grade)

The navigation surface's semantic behaviour is defined by five architectural decisions. Each is an inline ADR-grade record; each is propagated into PD-898's canonical implementation reference.

**ADR-1 — The component is a client component.** `'use client'` at the top of `ProfileSectionNav.tsx`. Scrollspy requires `IntersectionObserver` (a `window`-scoped browser API); click handlers need to call `preventDefault()` and manage `history.replaceState` / `history.pushState`. None of those can run on the server. This **deviates** from the PD-886 / PD-892 server-component-by-default discipline, and the deviation is justified: the component has non-trivial browser-only behaviour. Everything outside `ProfileSectionNav.tsx` (the registry, the page, the shell, the 6 section components) stays server-rendered.

**ADR-2 — Semantic is Navigation landmark, not WAI-ARIA Tabs.** The rendered shape is `<nav> → <ul> → <li> → <a href="#…">` (via the shell's `<aside aria-label="Profile sections">` landmark). It is **not** `role="tablist" → role="tab" → role="tabpanel"`. Rationale:
- WAI-ARIA Tabs implies exactly one panel is visible at a time (tablist-panel pattern). Our sections are *always* mounted and scrollable simultaneously. Using `role="tablist"` would mis-advertise the a11y model and break screen-reader expectations (`Tab` key would be expected to move focus between tabs; `Arrow` keys would roving-tabindex; activating a tab would be expected to reveal a hidden panel — none of those behaviours match our model).
- Landmark navigation fits exactly: it is a list of links to in-page anchors. `aria-current="location"` on the active anchor is the standard way to communicate "this is where the user is" (WAI-ARIA 1.2 §6.6.2).
- `<a href="#section-id">` has a native fallback (JS-off: hash navigation works; `Ctrl+click` opens the hash URL in a new tab; URL copy from the anchor works; middle-click opens; browser history honours hash changes). A `<button>` would break all of those.

**ADR-3 — Scrollspy over IntersectionObserver, not scroll events.** The active-section computation uses `IntersectionObserver` with a root margin tuned to treat a section as "active" when its heading crosses a threshold line 30 % from the top of the viewport. Rationale:
- `IntersectionObserver` is coalesced by the browser; does not block the main thread; does not need manual throttling.
- 30 % threshold prevents the active state from flickering when a user lands between two sections (the active state commits to a section only when that section occupies more than the threshold slice).
- Observers attach to the `<section>` elements via their DOM ids (`section-${id}`) resolved at mount time.

**ADR-4 — URL hash is kept in sync via `history.replaceState` on scroll, `history.pushState` on click.** The distinction preserves back-button ergonomics:
- On scroll (scrollspy fires): `history.replaceState(null, '', '#section-<id>')`. No history entry. The URL updates silently.
- On click (user taps a nav item): `history.pushState(null, '', '#section-<id>')`. A history entry is created. Pressing Back returns the user to the scroll position they were at before the click.
- On initial page load with a hash in the URL: the browser's native hash-jump handles the initial scroll. The scrollspy observer attaches after mount and takes over.

**ADR-5 — Telemetry fires on click, never on scroll.** A `view-section-<id>` event emits when the user clicks a nav item. Scroll-driven active-state changes **do not emit**. Rationale: scrolling past six sections on a long page would emit six events per scroll; at the analytics volume scale that is noise. The click event captures the actionable signal ("user intended to navigate to this section"); the scroll-driven active state is UI chrome, not user intent.

### §3.2 ARIA contract (verbatim)

The navigation surface's accessibility tree is precisely:

```
landmark (from shell's <aside aria-label="Profile sections">)
  list
    listitem
      link "Personal information" [aria-current=location? when active]
    listitem
      link "Health basics" [aria-current=location? when active]
    listitem
      link "Medical records" [aria-current=location? when active]
    listitem
      link "Health timeline" [aria-current=location? when active]
    listitem
      link "Profile notes" [aria-current=location? when active]
    listitem
      link "Shared access" [aria-current=location? when active]
```

**Exactly one** `aria-current="location"` at any time. Inactive items do not carry `aria-current` at all (not `aria-current="false"` — attribute-absent is the correct state per ARIA 1.2 §6.6.2; `false` is a legal but redundant value).

The `<ul>` does **not** carry `role="list"` as a override — the default list role is sufficient. However, if the surrounding design system strips list styles via `list-style: none`, VoiceOver on macOS is known to suppress the list role; PD-895 adds `role="list"` explicitly as a compatibility hedge (this is common ARIA hygiene, not a semantic override).

Each `<a>` does **not** carry `role="tab"`, `role="button"`, `aria-selected`, `aria-controls`, or `aria-owns`. Those are all Tabs-pattern ornaments (ADR-2). The `<a>`'s accessible name is its visible text content (the label); `aria-label` is not used.

### §3.3 Keyboard contract

Standard browser link behaviour applies. **No roving tabindex, no custom key handlers.**

| Key | Behaviour | Implementation |
|---|---|---|
| `Tab` | Move focus to the next focusable element in DOM order (next nav item, or out of the nav into the first section) | Native browser |
| `Shift+Tab` | Reverse of `Tab` | Native browser |
| `Enter` | Activate the focused link (= click) | Native browser; the `onClick` handler fires |
| `Space` | No-op on `<a>` (Space activates `<button>`s, not `<a>`s — browser convention) | Native browser |
| `ArrowDown` / `ArrowUp` | Scroll the page one step; does not move focus within the nav | Native browser |
| `Home` / `End` | Scroll to the top / bottom of the page; does not move focus within the nav | Native browser |
| `Esc` | No-op | Native browser |

**Why no roving-tabindex / arrow-key focus roving.** That pattern is specific to the WAI-ARIA Tabs widget (ADR-2) which we are explicitly not using. A nav landmark follows the same keyboard model as any other list of links — Tab through, Enter to activate. Adding arrow-key behaviour would contradict what screen readers announce for links.

### §3.4 Touch-target sizing

Each `<a>` has a minimum hit area of **44 × 44 px** (inherited from PD-876 §5.6 / PD-870 §4.7). On the desktop rail, this is achieved via `py-sm px-md` padding + the icon + label's intrinsic height. On the mobile pill row, the same padding applied horizontally yields pill widths that vary with label length but each pill's height is ≥ 44 px.

The **whole `<a>` is the target**, not just the label. An accidental tap on the pill's padding counts as a nav activation.

**Spacing between items.** On the rail, `gap-xs` (4 px) between items; on the mobile row, `gap-sm` (8 px). Both exceed the 8-px thumb-safety heuristic except on the rail — rail items are vertically stacked so horizontal thumb-collision is non-existent; a 4-px gap is purely typographic separation.

### §3.5 Scrollspy contract

The active-item computation runs entirely client-side.

**Observer configuration:**
- `root`: `null` (the viewport).
- `rootMargin`: `"-30% 0px -70% 0px"` — a 30-%-from-top trigger line with a deliberate 70-%-from-bottom dead zone below it. This creates a narrow slice of the viewport at the 30 % mark; a section's `<h2>` or top edge crossing this slice flips the active state.
- `threshold`: `0` (intersect on any pixel within the slice).

**Active-item resolution algorithm:**
1. On every observer callback, collect the section ids currently reporting `isIntersecting === true`.
2. If zero are intersecting: keep the previous active id (no flicker).
3. If exactly one: that id is the new active id.
4. If more than one: pick the one with the lowest priority value (topmost in registry order, which is also topmost on the page) — this edge case fires briefly when two section boundaries cross the threshold within the same animation frame.

**State update:**
- On each active-id change: call `setActiveId(newId)` (triggers a React re-render of the 6 anchors; one gains `aria-current`, one loses it).
- Call `history.replaceState(null, '', '#section-<newId>')`. If `newId` is the first section (`personal-information`), call `history.replaceState(null, '', window.location.pathname + window.location.search)` instead — the hash is cleared rather than set to the first section, keeping canonical URLs clean.
- Do **not** emit telemetry on scrollspy updates (ADR-5).

**Initial mount behaviour:**
1. If the URL has a hash on mount: the browser's native hash-jump already positioned the scroll. The observer's first callback resolves the active id from the post-scroll state. No extra work needed.
2. If the URL has no hash: the default active id is the first section (topmost in registry order).
3. The observer attaches 50 ms after mount (inside a `setTimeout`) to let layout stabilise. This prevents a "nothing is active" flash while the browser resolves initial hash navigation.

### §3.6 Click-to-navigate contract

When the user clicks / taps / `Enter`s on a nav item:

1. `event.preventDefault()` — prevents the browser's default hash-jump (which would be an instant, non-smooth scroll).
2. Resolve the target `<section>` by id (`document.getElementById(\`section-${id}\`)`).
3. If target not found (defensive — this should never happen because the registry drives both ends): log a warning and fall through to native navigation (don't `preventDefault`). In practice this fallback will never trigger at v1.
4. Call `target.scrollIntoView({ behavior, block: "start" })` where `behavior` is `"smooth"` or `"auto"` per §3.7.
5. Call `history.pushState(null, '', '#section-<id>')` (creates a history entry — ADR-4).
6. Emit telemetry: `trackHeroAction('view-section-<id>', { profileId, profileType })` (§6).
7. Move focus to the target section's `<h2>` so keyboard and screen-reader users' cursor lands at the top of the scrolled content. Use `target.querySelector('h2')?.focus({ preventScroll: true })` with a `tabIndex={-1}` hedge added to the `<h2>` — but see §3.6.1.

#### §3.6.1 Focus management

The section `<h2>` currently does not carry `tabIndex={-1}`. For focus-on-nav-click to work, either:
- **Option A:** PD-895 adds `tabIndex={-1}` to the `<h2>` in `page.tsx`. Adds a reviewer-visible change to `page.tsx`, which is a server component.
- **Option B:** The nav's click handler focuses the entire `<section>` (via `id="section-<id>"`), which also needs `tabIndex={-1}`.
- **Option C:** The nav's click handler does not move focus; the URL hash + `aria-current` update are the only a11y signals. Screen readers announce the new `aria-current` on the link; keyboard users continue from the nav link (next `Tab` steps out of the nav and into the first focusable element below).

**Selected: Option C.** Rationale:
- Avoids modifying `page.tsx` (keeps PD-895 scoped to the nav and `index.ts` re-export).
- Avoids mutating the shell's already-correct DOM.
- Follows the MDN guidance for in-page anchors: anchor activation does not move focus; it scrolls the target into view. Screen reader users get the `aria-current="location"` update announcement.
- Sighted keyboard users can always `Tab` forward through the nav to reach the section content.

Option A is viable and cleaner in some respects (better focus restoration on keyboard nav); if PD-899 validates that Option C produces a jarring keyboard experience in manual testing, upgrade to Option A in a follow-up ticket and document the shift as an ADR amendment in PD-898.

### §3.7 Reduced-motion contract

`window.matchMedia('(prefers-reduced-motion: reduce)').matches` controls scroll-into-view behaviour:

| Setting | `scrollIntoView` behaviour | Observed |
|---|---|---|
| `reduce` | `"auto"` — instant jump | Users who requested reduced motion |
| `no-preference` (or unsupported) | `"smooth"` — 300–500 ms smooth scroll | Default |

The scrollspy observer itself is not motion-sensitive — active-state updates are synchronous either way.

The media-query result is read **at click time**, not cached at mount — this correctly picks up mid-session preference changes (e.g., a user toggles reduced-motion in System Preferences without a page reload).

### §3.8 Motion / animation on the nav itself

The nav has no entrance animation (no fade-in, no slide). It is present from first paint, since the page's server render includes the component (CSR-hydrated after). The active-item transition is:
- **Motion preference `reduce`**: `aria-current` flips, border accent appears, no `transition` — instant.
- **Motion preference `no-preference`**: `transition-colors duration-150` on the border and icon colour. No transform, no layout-affecting transitions.

No hover animation beyond the standard `hover:bg-foreground-muted/30` used elsewhere in the profile-detail stack.

### §3.9 `<section>` `scroll-mt-*` for sticky-header offset

The existing `<section className="scroll-mt-2xl">` (page.tsx line 64) already handles the offset between where the browser would land (flush with the top) and where we want the content to appear (below the protected top nav + some breathing room). No edits to that class. `scroll-mt-2xl` resolves to `scroll-margin-top: var(--space-2xl)` (≈ 64 px at current design-token values).

PD-895 / PD-899 must not alter this class on the `<section>` elements. If the sticky-offset value needs tuning, the fix lives in `page.tsx`, not in the nav component.

---

## §4 — Tone & guidance gates

Inherited verbatim from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 + PD-883 §4 + PD-887 §4 + PD-890 §4, with **three clarifications specific to the navigation surface**:

- **No exclamation marks.** Anywhere — item labels, `aria-label`, `aria-current` value attribute, telemetry action ids.
- **No emojis.** Anywhere.
- **Sentence case.** All six nav labels (sourced verbatim from the registry `label` field) are sentence-case.
- **No uppercase chrome.** Unlike the `Placeholder` badge (PD-887 / PD-890), this surface has no uppercase treatment anywhere. Labels render in regular weight; the active item's visual affordance is chrome colour + border, not a case change.
- **No terminal punctuation on nav labels.** Labels end without periods (a period on a nav label reads as a sentence end; nav labels are not sentences).
- **Descriptive, not addressing.** Labels are noun phrases (`Personal information`, not `Your personal information`, not `Go to personal information`).
- **No "your" on any nav string.** Hardens PD-890 §4's rule to cover the landmark label and any visually hidden helper text.
- **No imperative verbs anywhere in the navigation surface.** Labels are nouns. `Go to`, `View`, `See`, `Check`, `Open` — all banned if rendered in the DOM or in `aria-label` values.
- **`aria-label="Profile sections"` is the sole landmark label.** Do not override with a longer or more descriptive string; do not add `aria-labelledby`. The shell already sets this; the component must not re-label it.
- **No ticket IDs in DOM.** Inherits PD-855 §F §3.6. The strings `PD-`, `TODO`, `FIXME` must not appear anywhere in the rendered navigation DOM (labels, `aria-current`, `data-*` attributes, class names PD-897 inspects via the element inspector).
- **Telemetry action-id naming follows the existing convention.** `view-section-<registry-id>` — hyphen-delimited, lowercase, prefixed with `view-section-`, suffixed with the section's registry id. Matches `view-documents` / `view-insurance-stub` / `view-identifiers-stub` precedents in hero-telemetry.ts. **Never** `tab-click-…`, `nav-item-…`, `section-clicked-…`.
- **`interpolate()` not used.** No interpolation sites on the navigation surface (no `{firstName}`, no `{profileType}`). Labels are static strings sourced verbatim from the registry.

---

## §5 — URL & deep-linking contract

### §5.1 Hash scheme

Each nav item's target is `#section-<registry-id>`. Concrete list as of v1:

| Item | Hash |
|---|---|
| Personal information | `#section-personal-information` |
| Health basics | `#section-health-basics` |
| Medical records | `#section-medical-records` |
| Health timeline | `#section-health-timeline` |
| Profile notes | `#section-profile-notes` |
| Shared access | `#section-shared-access` |

Matches the DOM id scheme established in PD-864 ADR-6 (`section-<id>`). Do not change — every section's `id` attribute already follows this; the page's `aria-labelledby={section-${id}-heading}` already relies on it.

### §5.2 Canonical URL handling

The first-section case gets special treatment:
- When the active section is `personal-information` (the first, topmost, default-on-load case): the URL hash is **cleared** (`history.replaceState(null, '', window.location.pathname + window.location.search)`) rather than set to `#section-personal-information`.
- When the user explicitly clicks `Personal information`: the URL hash **is set** to `#section-personal-information` (via `history.pushState`). User-initiated navigation always records a hash.

Rationale: prevents every page landing from showing `#section-personal-information` in the URL bar, which reads as clutter for the default case. But preserves deep-linking — a shared URL with `#section-personal-information` will resolve to the correct section because the link target exists.

### §5.3 Deep-link on load

On initial page navigation:
- `/family-vault/<id>` — no hash — lands at top, active = `personal-information`, URL stays clean.
- `/family-vault/<id>#section-health-basics` — hash present — browser's native hash-jump scrolls to `#section-health-basics` on first paint (before hydration). After the observer attaches (50 ms post-mount), the active state resolves to `health-basics`. URL stays as given.
- `/family-vault/<id>#section-unknown-id` — hash present but does not match a registry id — browser's native hash-jump does nothing (no target). Observer initialises active = `personal-information`. URL is cleaned to `/family-vault/<id>` on the first scroll-driven `replaceState`.

### §5.4 Back / forward button behaviour

- Clicks create history entries (`pushState`). Back button steps through the user's explicit navigation history within the page.
- Scroll-driven `replaceState` calls do not create history entries, so the back button does not step through scroll positions.
- Browser session storage correctly persists the hash on refresh — refreshing on `#section-shared-access` re-lands on shared-access.

### §5.5 Interoperation with `ROUTES.familyVault`

The profile detail page's route constant is `ROUTES.familyVault` + `/<id>`. Nav-item hashes **do not alter** the route — they are URL-fragment-only navigation. Links to other surfaces (e.g., Summary Cards' `view-documents` → `/uploads?profileId=…`) remain full-route navigations. No cross-cutting route concerns at v1.

---

## §6 — Telemetry contract

### §6.1 Shape B — closed enumeration, union-widened

Follows the **Shape B** telemetry pattern ratified in PD-876 §6.3 and reused by PD-883 §6.3, PD-887 §6. A new closed-enum export is added to `src/lib/profile-detail/hero-telemetry.ts`:

```ts
export const SECTION_NAV_ACTION_IDS = [
  "view-section-personal-information",
  "view-section-health-basics",
  "view-section-medical-records",
  "view-section-health-timeline",
  "view-section-profile-notes",
  "view-section-shared-access",
] as const;

export type SectionNavActionId = (typeof SECTION_NAV_ACTION_IDS)[number];
```

And the union `ProfileDetailActionId` is widened to include `SectionNavActionId`.

**Six ids — exactly one per registry entry.** Adding a section (future PART 2) grows the enum by one id; PD-898 captures this as a recurring pattern.

### §6.2 Emission rules

| Event | Emitter | Trigger | Context |
|---|---|---|---|
| `view-section-<registry-id>` | `ProfileSectionNav.tsx` click handler | User clicks / activates a nav item via `Enter` | `{ profileId, profileType }` — inherited from `HeroActionContext` |

**Not emitted:**
- Scroll-driven active-state changes (ADR-5).
- Keyboard Tab-focus (focus is not activation).
- `window.location.hash` changes initiated outside the component (e.g., back button).
- Initial page load with a deep-link hash.

### §6.3 The seam call site

```tsx
import { trackHeroAction } from "@/lib/profile-detail/hero-telemetry";

function handleNavClick(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
  event.preventDefault();
  const target = document.getElementById(`section-${sectionId}`);
  if (!target) return; // defensive; never happens at v1
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  history.pushState(null, "", `#section-${sectionId}`);
  trackHeroAction(`view-section-${sectionId}` as ProfileDetailActionId, {
    profileId: profile.id,
    profileType: profile.type,
  });
}
```

### §6.4 Telemetry action-id token source

The action id is composed at runtime from the registry id, not hardcoded:

```ts
const actionId = `view-section-${section.id}` as ProfileDetailActionId;
```

The `as ProfileDetailActionId` assertion is safe because `SECTION_NAV_ACTION_IDS` is constructed from the same registry ids; TypeScript validates the enum at author time (Appendix B).

### §6.5 Non-telemetry breadcrumbs

Per PD-870 convention, `trackHeroAction` currently `console.info`s a structured breadcrumb in v1. The navigation's breadcrumb shape is:

```
[hero-action] {
  action: "view-section-health-basics",
  profileId: "sophia-rodriguez",
  profileType: "child",
  at: "2026-04-21T17:00:00.000Z"
}
```

No custom surface prefix (`[nav-action]`) — using the same `[hero-action]` tag is deliberate, per PD-872 comment ("one helper, one analytics consumer"). Analytics consumers segment by matching on the `action` value against the narrow `SECTION_NAV_ACTION_IDS` enum.

---

## §7 — Acceptance gate (25 points)

The Profile Section Navigation is verified-complete when ALL of the following hold (PD-897 traces each to a scenario):

1. **Slot activation.** `page.tsx` passes `nav={<ProfileSectionNav profile={profile} />}` to `<ProfileDetailShell>`. Shell's `hasNav` branch activates; grid switches to `md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]`.
2. **No shell edits.** `ProfileDetailShell.tsx` is not modified by PD-895 or PD-899. The existing `nav` prop and the existing sticky-rail CSS carry all needed layout.
3. **Registry parity.** The nav renders exactly one `<li>` per `PROFILE_SECTIONS` entry, in `getOrderedProfileSections()` order. Zero hardcoded ids anywhere in `ProfileSectionNav.tsx`.
4. **Six items at v1.** The rendered list contains exactly six `<li>` entries. PD-897's DOM sweep verifies `document.querySelectorAll('[aria-label="Profile sections"] li').length === 6`.
5. **Labels verbatim.** Each item's visible label matches its registry `label` verbatim. No pluralisation, no decoration, no counts, no badges, no pills.
6. **Icons present.** Each item renders the registry `icon` as a `<LucideIcon>` with `aria-hidden="true"`. Six icons rendered; all with `class="h-4 w-4 shrink-0"` or equivalent uniform sizing.
7. **`<a href="#section-<id>">` for each item.** Not `<button>`, not `<div onClick>`. Href present and non-empty.
8. **Landmark label.** `<aside aria-label="Profile sections">` present (from shell) and not re-labelled by the nav component.
9. **Single active item.** Exactly one `<a>` carries `aria-current="location"` at any instant. Asserted by PD-897 across the scroll range.
10. **Inactive items.** Inactive `<a>`s do not carry `aria-current` (attribute absent, not `aria-current="false"`).
11. **Scrollspy active-state resolution.** Scrolling the page smoothly updates the active item as each section's `<h2>` crosses the 30 %-from-top threshold. No flicker, no "two items active" glitch, no "zero items active" state after observer attaches.
12. **Click-to-navigate: smooth scroll.** Clicking a nav item smooth-scrolls the page to the target section (default motion setting).
13. **Click-to-navigate: reduced-motion.** With `prefers-reduced-motion: reduce`, clicking a nav item jumps instantly (no smooth scroll). Active state updates synchronously.
14. **URL hash on click.** Clicking a nav item calls `history.pushState` and updates `window.location.hash` to `#section-<id>`. Back button returns the user to the previous URL state.
15. **URL hash on scroll.** Scrollspy calls `history.replaceState` and updates `window.location.hash` to `#section-<id>` silently. Back button does **not** step through scroll positions.
16. **Canonical URL for first section.** When the active section is `personal-information`, the hash is cleared via `replaceState(pathname + search)` (except when the user explicitly clicked the item, in which case `pushState('#section-personal-information')` fires). PD-897 verifies both paths.
17. **Deep-link on load.** Landing on `/family-vault/<id>#section-health-basics` scrolls to `#section-health-basics` on first paint; `health-basics` becomes the active item within 100 ms of hydration.
18. **Invalid hash recovery.** Landing on `/family-vault/<id>#section-unknown` does not throw; active item defaults to `personal-information`; URL self-cleans on first scroll.
19. **Telemetry on click.** Each nav-item click emits exactly one `trackHeroAction` call with action id `view-section-<registry-id>`. Six click paths, six distinct action ids.
20. **Telemetry enumeration.** `SECTION_NAV_ACTION_IDS` contains exactly six ids, one per `PROFILE_SECTIONS` entry. `ProfileDetailActionId` union includes `SectionNavActionId`. `tsc` passes.
21. **No telemetry on scroll.** Scrolling through all six sections without clicking emits zero events. PD-897 verifies by scrolling the page and inspecting the dev-server log.
22. **Keyboard contract.** Tab / Shift+Tab / Enter behave per §3.3. No arrow-key focus roving. No `Space`-triggered activation. Focus ring visible on the focused nav item.
23. **Touch targets ≥ 44 × 44.** Each `<a>` has a rendered hit area of at least 44 × 44 px on all viewports. No overlapping targets (`gap-xs` on rail, `gap-sm` on mobile row).
24. **Tone gates.** Zero exclamation marks, zero emojis, zero `Coming soon` / `TBD` / `N/A` / `Empty` / `Unknown` / `None`, zero `your` / `Your`, zero imperative verbs (`Go`, `View`, `Open`, `See`, `Tap`, `Click`), zero `Tab <N>`, zero `Section <N>`, zero label-suffix digits `(1)` / `(6)`.
25. **No ticket IDs in DOM.** Strings `PD-`, `TODO`, `FIXME` do not appear anywhere in the rendered navigation DOM.

---

## Appendix A — Microcopy reference (verbatim TypeScript constant)

`src/components/profile-detail/tab-navigation-copy.ts`:

```ts
/**
 * Profile Section Navigation — Microcopy Constant (PD-896 / PD-895 / PD-899)
 *
 * Single source of truth for every string the navigation surface renders
 * OUTSIDE of the registry-sourced labels.
 *
 * Item labels are NOT in this file — they come verbatim from
 * `getOrderedProfileSections().map(s => s.label)`. Forking the labels
 * here would create two sources of truth and violate PD-896 §1.5.
 *
 * Landmark label `"Profile sections"` is set on `<aside>` by
 * `ProfileDetailShell.tsx` (line 96), NOT by this component. The string
 * below is a reference copy for PD-855 §E Appendix A traceability only.
 *
 * Spec: docs/usability/pd-896-tab-navigation-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4 + PD-896 §4:
 *   - No exclamation marks (anywhere — including ARIA values).
 *   - No emojis.
 *   - Sentence case (nav-item labels are sourced from the registry;
 *     the registry enforces sentence case at PD-855 §E §3.1).
 *   - No uppercase chrome anywhere on this surface.
 *   - No terminal punctuation on labels.
 *   - Present-active register; noun phrases only.
 *   - No "your" anywhere.
 *   - No imperative verbs anywhere.
 *   - No "Tab <N>" / "Section <N>" / "Click here" / "Tap here" /
 *     "Coming soon" / "TBD" / "N/A" / "Empty" / "Unknown".
 *
 * If you change a string here, update PD-896 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const TAB_NAVIGATION_COPY = {
  /**
   * ARIA landmark label for the `<aside>` wrapping this nav. Sourced
   * here for reference only — the actual attribute is set on the shell
   * (ProfileDetailShell.tsx line 96). PD-897 verifies the shell's
   * string matches this constant verbatim.
   */
  landmarkLabel: "Profile sections",

  /**
   * ARIA-current value used on the active nav item.
   *
   * Per ARIA 1.2 \u00a76.6.2, `"location"` is the correct token when
   * the current-item relationship is "the current item within a set
   * of items in a container or context", which describes the
   * nav-vs-section-stack relationship exactly. `"page"` is incorrect
   * (this is not a paginated list); `"true"` is legal but less
   * specific.
   */
  ariaCurrent: "location",
} as const;

export type TabNavigationCopy = typeof TAB_NAVIGATION_COPY;
```

**Unicode notes:** None at v1 — both strings are plain ASCII. No em-dashes, no curly apostrophes. If a future label addition introduces either, add it to the QA sweep inventory in PD-897.

---

## Appendix B — `hero-telemetry.ts` amendment (diff)

This amendment is filed by PD-896; PD-899 lands it in the same PR that wires up the click handler. The full diff against `src/lib/profile-detail/hero-telemetry.ts`:

**Add a fifth closed-enum block after the `HEALTH_BASICS_ACTION_IDS` block (current lines 142–145):**

```ts
/**
 * Closed enumeration of every event the Profile Section Navigation
 * (PD-896 / PD-895 / PD-899) can emit. Sibling to the four existing
 * surface enums per PD-896 \u00a76 **Shape B** — the navigation owns its own
 * narrow enum rather than re-using hero, summary, personal-info, or
 * health-basics ids.
 *
 * V1 emits exactly one event per registry entry because the navigation
 * is registry-driven (PD-896 \u00a71.5) and every tap is a navigation-intent
 * signal. The enum has exactly one id per `PROFILE_SECTIONS` entry; if
 * the registry grows, this enum grows by the same count in the same PR.
 *
 *   - `view-section-personal-information`  : Personal information nav
 *                                            item tapped (in-page scroll
 *                                            + hash update).
 *   - `view-section-health-basics`         : Health basics nav item tapped.
 *   - `view-section-medical-records`       : Medical records nav item tapped.
 *   - `view-section-health-timeline`       : Health timeline nav item tapped.
 *   - `view-section-profile-notes`         : Profile notes nav item tapped.
 *   - `view-section-shared-access`         : Shared access nav item tapped.
 *
 * PD-896 \u00a73.1 ADR-5: the navigation does NOT emit on scrollspy-driven
 * active-state changes; only on explicit user-initiated clicks /
 * activations. Tracking scroll position would be event-noise at analytics
 * volume.
 */
export const SECTION_NAV_ACTION_IDS = [
  "view-section-personal-information",
  "view-section-health-basics",
  "view-section-medical-records",
  "view-section-health-timeline",
  "view-section-profile-notes",
  "view-section-shared-access",
] as const;

export type SectionNavActionId = (typeof SECTION_NAV_ACTION_IDS)[number];
```

**Widen the `ProfileDetailActionId` union (current lines 155–159):**

```ts
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId;   // ← NEW
```

No other lines change. The `trackHeroAction` function signature stays identical (it already accepts any `ProfileDetailActionId`).

**Propagation consequences:**

- PD-873 (hero-telemetry QA matrix) has an implicit dependency — on PD-897 close-out, a sibling amendment should extend that matrix with 6 new rows. Filed as a known-amendment in PD-898's change log.
- Analytics dashboard schema (future, not yet authored) will include `SECTION_NAV_ACTION_IDS` as a fifth segmentable surface.

---

## Appendix C — PD-855 §E Appendix A amendment (diff)

This amendment is filed as a comment on PD-855 under PD-896's authority. PD-855 §E Appendix A "Verbatim copy table" (13 rows after PD-890's amendment) is amended to add two rows for the navigation's ARIA strings.

**Before (13 rows — current state after PD-890's amendment):** (rows 1–13 as captured in PD-890 Appendix B)

**After (15 rows — two new rows appended at positions 14 / 15, after `STUB_NOTE`):**

| # | Key | Element | Verbatim text |
|---|---|---|---|
| 1–13 | (unchanged from PD-890's amendment) | | |
| **14** | **`section-nav.landmark-label`** | **`<aside aria-label>`** | **`Profile sections`** |
| **15** | **`section-nav.aria-current-value`** | **`<a aria-current>`** | **`location`** |

Rows 14 / 15 intentionally append rather than insert; the table's existing positions 1–13 remain stable. This preserves every prior doc's row-position references (e.g., PD-890 Appendix B "row 9 / row 10" remain valid).

**Propagation consequences:**

- PD-855 §F §7 banned-strings master list gains navigation-scoped entries: `Tab <N>`, `Section <N>`, `Click here`, `Tap here`, label-suffix digits (§4 of this doc). `your` and imperative verbs are already banned from Health Basics and Profile Notes; the scope is widened to include the navigation surface.
- PD-855 §F §8 registry-length-parity invariant is unchanged (`N = 6`). Navigation-item count is tied to registry length by construction, not by a separate invariant — the invariant is restated as: "`PROFILE_SECTIONS.length === skeletonCount(loading.tsx) === navItemCount(ProfileSectionNav)`".

---

## Appendix D — Component props API

PD-895's `ProfileSectionNav` component exposes a minimal, registry-driven prop surface.

```ts
export interface ProfileSectionNavProps {
  /**
   * The resolved profile. Only `id` and `type` are consumed (for
   * telemetry context). The nav's item list is NOT derived from the
   * profile — it is derived from `getOrderedProfileSections()`, which
   * is profile-agnostic by design.
   *
   * Passed through to make future per-profile customisation (e.g.,
   * hiding sections the profile doesn't use yet) possible without a
   * prop-surface change.
   */
  profile: DetailProfile;
}

export default function ProfileSectionNav(props: ProfileSectionNavProps): JSX.Element;
```

**What the component does NOT expose:**
- `sections` prop — the nav resolves its own list from the registry. Providing a `sections` prop would invite callers to fork the list and violate §1.5.
- `activeId` prop — the active state is internal state, computed by the scrollspy observer. A controlled `activeId` variant is not needed at v1.
- `onNavigate` callback — click handling is self-contained (scroll + hash + telemetry). Callers do not need to observe or override the navigation logic.
- `className` / `style` overrides — visual treatment is fully determined by this spec. Passing styles would invite drift.

**Design principle:** The component is a closed object over the registry. Its entire behavioural contract is derivable from `PROFILE_SECTIONS` + `profile.id` + `profile.type` + the current scroll position. Adding props to the API is a regression.

---

## Appendix E — Per-fixture & per-viewport render matrix

The navigation surface is registry-driven and profile-agnostic, so **every fixture renders an identical nav list**. PD-897 uses this appendix to ratify the uniformity.

### E.1 Per-fixture nav item list

| Fixture id | Item 1 | Item 2 | Item 3 | Item 4 | Item 5 | Item 6 |
|---|---|---|---|---|---|---|
| `self` | Personal information | Health basics | Medical records | Health timeline | Profile notes | Shared access |
| `sophia` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `james` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `margaret` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `baby-liam` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `uncle-robert` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `son-ethan` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| Synthesised (`/family-vault/<random-id>`) | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |

**Verification rule.** Any per-fixture variation is a bug — the nav list is profile-agnostic by design. If PD-897 observes a variation, it indicates either (a) an accidental conditional in `ProfileSectionNav.tsx` that reads `profile.*`, (b) a registry forking (rejected by §1.5), or (c) a layout-cascade issue driven by the profile shape. All three are Severity High.

### E.2 Per-viewport layout matrix

| Viewport | Rail width | Orientation | Sticky | Item shape | Notes |
|---|---|---|---|---|---|
| 320 × 568 (iPhone SE portrait) | 100 % of container | Horizontal (pills, scroll-x) | No | Pills, icon + label horizontal | Horizontal overflow-x-auto; consider scroll-snap |
| 375 × 667 (iPhone 6/7/8) | 100 % of container | Horizontal | No | Pills | (as above) |
| 414 × 896 (iPhone XR) | 100 % of container | Horizontal | No | Pills | (as above) |
| 767 px wide (md breakpoint - 1) | 100 % of container | Horizontal | No | Pills | Still in < md regime |
| 768 × 1024 (iPad portrait) | 220 px rail | Vertical | Yes | Rows, icon + label horizontal within row | First md-regime viewport |
| 1024 × 1366 (iPad landscape / lg) | 260 px rail | Vertical | Yes | Rows | First lg-regime viewport |
| 1280 × 800 (small desktop) | 260 px rail | Vertical | Yes | Rows | Same as iPad landscape |
| 1920 × 1080 (full desktop) | 260 px rail | Vertical | Yes | Rows | Max content width `max-w-6xl` caps the layout; rail column fixed at 260 px |

**Sticky-offset verification.** On md+, the rail's `top` is `calc(var(--protected-topnav-height, 4rem) + var(--space-md))`. PD-897 verifies:
1. Scrolling the page does not scroll the rail.
2. The rail's top edge sits flush beneath the protected top nav on every md+ viewport.
3. The `--protected-topnav-height` custom property is set by the protected layout; verify via `getComputedStyle(document.documentElement).getPropertyValue('--protected-topnav-height')`.

---

## Appendix F — Telemetry event reference

Six events, exactly matching `SECTION_NAV_ACTION_IDS`:

| Action id | Trigger | Context | Navigates? |
|---|---|---|---|
| `view-section-personal-information` | Personal information nav item click | `{ profileId, profileType }` | In-page scroll + `pushState` |
| `view-section-health-basics` | Health basics nav item click | (identical) | (identical) |
| `view-section-medical-records` | Medical records nav item click | (identical) | (identical) |
| `view-section-health-timeline` | Health timeline nav item click | (identical) | (identical) |
| `view-section-profile-notes` | Profile notes nav item click | (identical) | (identical) |
| `view-section-shared-access` | Shared access nav item click | (identical) | (identical) |

**Not emitted events** (enumerated to make the non-emission contract explicit for PD-897):
- `scroll-to-section-<id>` — scroll-driven updates are UI chrome, not user intent (ADR-5).
- `hover-section-<id>` — hover is not navigation intent.
- `focus-section-<id>` — keyboard focus is not activation; `Enter` activation emits `view-section-<id>`.
- `dismiss-nav` — the nav is not dismissable.
- `toggle-nav` — the nav is always visible; no collapse/expand toggle at v1.

---

## §8 — Out of scope (deferred / intentionally absent)

- **Collapse / expand** — the rail is always visible at md+; the mobile pill row is always visible at < md. No user-togglable "compact" / "hidden" state at v1. Future concern.
- **Drag-reordering** — section order is the registry's priority. Users do not reorder tabs at v1. Future concern.
- **Section show / hide toggles** — users cannot hide sections from the nav at v1. Future concern.
- **Nested sections** — no second-level navigation inside a tab; the rail is flat. Future concern (e.g., Medical records → Documents / Images / Reports).
- **Badge / count adornments** — `Medical records (12)`, `Shared access (3 new)`, etc. Rejected at v1 (§2.4). Future concern tied to real backing data per section.
- **Active-item auto-scroll inside the rail** — on tall rails (e.g., many sections + small viewport), the active item may scroll out of rail view. Auto-scrolling the rail to keep the active item visible is a future concern.
- **Keyboard shortcuts** — no `Ctrl+1` / `Cmd+1` binding to jump to the first section, etc. Native browser shortcuts apply. Future concern.
- **URL query-parameter alternative** — hash-only at v1. Moving to `?section=…` query parameters is a future concern tied to deep-linking requirements we do not yet have.
- **Active-item focus auto-move** — clicking a nav item does not move focus to the target section's `<h2>` (§3.6.1 Option C). Revisit in a follow-up if manual testing shows a jarring keyboard flow (§3.6.1).
- **Per-profile section visibility** — all six sections render for every profile fixture. A future ticket may hide sections that do not apply to a profile type (e.g., `shared-access` on a `self` profile could be hidden). Deferred; the component's `profile` prop is pre-threaded for this future extension.
- **Telemetry on scroll** — rejected by ADR-5.
- **Analytics dashboard segmentation by surface** — the dashboard consumer will import `SECTION_NAV_ACTION_IDS` and pattern-match `view-section-*`, but authoring the dashboard is out of scope.
- **i18n** — labels are sourced from the registry, which is English-only at v1. Future i18n sweep applies uniformly across the profile-detail surface.
- **Theming / dark-mode review** — the navigation uses existing design tokens (`text-foreground`, `bg-foreground-muted/30`, `border-secondary`). Dark-mode parity is a cross-cutting audit, not a v1 concern of this surface.

---

## §9 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-896 | Initial publication. Profile Section Navigation specified as a registry-driven navigation landmark (not a WAI-ARIA Tabs widget — ADR-2) rendered into the `nav` slot of `ProfileDetailShell` (shell's slot is already reserved with sticky desktop-rail CSS — no shell edits). Six items at v1, exactly one per `PROFILE_SECTIONS` entry, sourced from `getOrderedProfileSections()` verbatim; the ticket's "suggested tabs" list (`Overview, Records, Timeline, Requests, Prescriptions, Insurance, Sharing`) is explicitly rejected (§1.6) in favour of the canonical registry order (`Personal information → Health basics → Medical records → Health timeline → Profile notes → Shared access`). Component `ProfileSectionNav` is a client component (ADR-1) because scrollspy requires `IntersectionObserver`. Interaction model: scrollspy-driven active state with 30 %-from-top threshold; URL hash synced via `replaceState` on scroll and `pushState` on click (ADR-4); reduced-motion honoured at click time via `matchMedia('(prefers-reduced-motion: reduce)')` reading fresh each click. Accessibility contract: `<aside aria-label="Profile sections">` (inherited from shell) → `<nav>` (implicit landmark from aside) → `<ul role="list">` → `<li>` → `<a href="#section-<id>" aria-current="location"? …>`. Exactly one `aria-current="location"` at any time. No `role="tablist"`, no `role="tab"`, no `role="tabpanel"`, no `aria-selected`, no `aria-controls`, no roving tabindex, no arrow-key focus roving (§3.3). Standard browser link keyboard model. Touch targets ≥ 44 × 44 px (§3.4). Telemetry Shape B: new `SECTION_NAV_ACTION_IDS` closed enum (6 ids) in `hero-telemetry.ts`; `ProfileDetailActionId` union widened (Appendix B); emissions fire only on click (ADR-5), never on scroll. Tone gates inherit PD-833 + PD-870 + PD-876 + PD-883 + PD-887 + PD-890 + PD-855 §F with hardened navigation-scope rules: no `Tab <N>`, no `Section <N>`, no `Click here` / `Tap here`, no label-suffix digits, no `your`, no imperative verbs. PD-855 §E Appendix A amendment filed (Appendix C): two rows appended at positions 14 / 15 for `section-nav.landmark-label` and `section-nav.aria-current-value`; rows 1–13 unchanged (preserves all prior row-position references). Acceptance gate has 25 points covering slot activation, shell non-edits, registry parity, item inventory, ARIA contract, scrollspy resolution, click-to-navigate (smooth + reduced-motion), URL hash contract (push on click, replace on scroll, canonical clean for first section, deep-link on load, invalid-hash recovery), telemetry (6 ids, enum + union, click-only emission, zero-on-scroll verification), keyboard contract, touch-target sizing, tone gates, and the no-ticket-IDs-in-DOM sweep. Appendix A carries the verbatim `TAB_NAVIGATION_COPY` constant (only two strings at v1: landmark label + ARIA-current value — item labels are registry-sourced, not duplicated here). Appendix D specifies the `ProfileSectionNavProps` minimal surface (one `profile` prop, no `sections`, no `activeId`, no `onNavigate`, no `className`). Appendix E ratifies per-fixture uniformity (every fixture renders an identical 6-item nav) and per-viewport layout (horizontal pill row at < md, 220-px rail at md, 260-px rail at lg+). Appendix F enumerates the 6 emitted events and the 5 deliberately non-emitted events. Out-of-scope section (§8) enumerates 13 deferred items including collapse/expand, drag-reorder, section show/hide, nested sections, badge/count adornments, keyboard shortcuts, query-param URL scheme, active-item focus auto-move, per-profile visibility, scroll-based telemetry, dashboard authoring, dark-mode audit, and i18n. |
