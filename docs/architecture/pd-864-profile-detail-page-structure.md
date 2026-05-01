# PD-864 — Profile Detail Route + Scalable Page Structure — Design Decisions

> **Parent story:** [PD-863 — DAY 9 TASK BLOCK A Build Profile Detail Route and Shell](https://glonextech.atlassian.net/browse/PD-863) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Story:** [PD-864 — Task 9.1 Create Profile Detail Route](https://glonextech.atlassian.net/browse/PD-864)
> **Subtasks ratified by this doc:** [PD-865 — Design Scalable Page Structure for Profile Detail](https://glonextech.atlassian.net/browse/PD-865) (this pass) · [PD-866 — Integrate Profile Data Fetching Logic](https://glonextech.atlassian.net/browse/PD-866) (next) · [PD-867 — Document Profile Detail Route Implementation](https://glonextech.atlassian.net/browse/PD-867) (close-out docs) · [PD-868 — Test Dynamic Routing and Page Scalability](https://glonextech.atlassian.net/browse/PD-868) (QA plan).
> **Companion task blocks (siblings under PD-851):** [PD-879 — Block B Profile Information Sections](https://glonextech.atlassian.net/browse/PD-879) (consumes the section-registry pattern ratified here) · [PD-893 — Block C Navigation Tabs / Section Switching](https://glonextech.atlassian.net/browse/PD-893) (consumes the registry to render tab nav).
> **Upstream consumer:** [PD-846 — Confirmation / Success State](https://glonextech.atlassian.net/browse/PD-846) routes the user here from the wizard's primary CTA via `/family-vault/${synthetic-uuid}` — the "wired-to-existing-routes" contract from PD-846 ADR-6 makes this surface visit-able today via real navigation rather than placeholder toasts.
> **PD-864 acceptance criteria** (verbatim):
> - *route works dynamically*
> - *page structure is scalable*

---

## Status & companion documents

This document is the **design / architecture record** for the profile detail route's structural shell. It captures the decisions made under PD-865 so PD-866 (data integration), PD-867 (close-out docs), and PD-868 (QA) — plus PD-879 (Block B sections) and PD-893 (Block C tabs) — can all execute against a stable, named contract.

Companion documents:

- [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **operational counterpart** to this design doc. File inventory of everything that landed under PD-865 + PD-866, the end-to-end request lifecycle, extension recipes (add a section, flip mocks ↔ real backend, edit a fixture, change avatar palette, tune cache TTL, populate the nav slot for Block C), and the local-dev runbook. Read this doc first if you are about to edit a file under `src/app/(protected)/family-vault/[profileId]/` or `src/components/profile-detail/`.
- [`docs/qa/pd-868-profile-detail-cross-device-test.md`](../qa/pd-868-profile-detail-cross-device-test.md) — the **cross-device / cross-browser QA test plan** for this surface. 28 requirements (R1–R28) and 15 scenarios (S1–S15) cover the dynamic-routing AC sweep, the page-structure-scalability AC sweep (including the registry-add probe), all four state branches (loading / success / not-found / error), the a11y heading-and-landmark contract, the wizard → Success → primary-CTA round-trip, and the sticky-rail dormant-contract probe for Block C forward-compatibility.
- [`docs/architecture/pd-841-profile-review-screen-design.md`](./pd-841-profile-review-screen-design.md) — sets the precedent for ADR-style design records under this convention; the audit-not-greenfield framing there is mirrored here as **greenfield-with-future-extension** (we're building forward, not auditing).
- [`docs/architecture/pd-846-success-state-design.md`](./pd-846-success-state-design.md) — the upstream consumer; ADR-6 part B's *wired-to-existing-routes* contract is the reason `/family-vault/[profileId]` must render a real surface (not a placeholder) before the Success state's primary CTA is exercised in any QA pass.
- [`docs/usability/pd-849-success-state-copy.md`](../usability/pd-849-success-state-copy.md) — the microcopy and surface-shape spec immediately upstream; sets the convention that **microcopy / surface-shape work precedes implementation work** in this codebase. PD-855 (microcopy + guidance for Profile Detail Page) is the analogue under PD-851 and will reference this structural spec for slot names and section IDs.

There is **no** PD-864 microcopy doc separate from this one. The strings in §6 (status / loading / error / not-found copy) are ratified inline because they're load-bearing for the structural ADRs (ADR-4 in particular). When PD-855 lands its surface-wide copy spec, this doc's §6 will become a *referenced subset* and any conflicts will be reconciled there.

---

## Guiding principles

PD-864 / PD-865 are **greenfield-with-future-extension**, not audit. The placeholder we are replacing (`<PageShell badge="Placeholder" plannedSections={…}>`) was never intended to ship — it was a routing stub. PD-865 builds the real foundation. Three principles drive every ADR below:

1. **Slot composition over hard-coded structure.** The shell renders **named slots**; sections register themselves into a slot via a typed registry. Adding a fifth section in PART 2 (PD-904) is **additive** — register it; no shell edits. Reordering sections is a registry-level concern; no shell edits. Removing a section is a registry-level concern; no shell edits. This is the *page structure is scalable* AC made concrete.
2. **Server Component shell, Client Component islands.** The shell is a Next.js App Router server component that awaits `params`, resolves the profile, and renders. Sections that need interactivity (Block C tab switching, future inline editors) become Client Component islands inside the registry. This minimises the JS bundle that ships for the read-only first paint and matches the existing pattern (`/family-vault/page.tsx` is `"use client"` because of `useState`; this surface starts server-only and graduates per-section).
3. **Framework-honest state handling.** Loading / not-found / error states use Next.js App Router's native `loading.tsx` / `not-found.tsx` / `error.tsx` per route segment. We don't introduce custom error boundaries or a custom `<DataState>` wrapper. This means the four states the user can land in (loading → skeleton, success → data, profile-not-found → 404, fetch-error → soft retry) are each owned by a single, conventional file the framework knows how to render.

These three principles are the *why* behind the ADRs below.

---

## ADR-1 — Server Component shell + Client Component sections

**Decision.** The route's `page.tsx` is a **server component** that awaits `params`, calls the profile resolver server-side, and returns a `<ProfileDetailShell>` populated with named slot content. Sections that require interactivity (state, effects, event handlers) are **client component islands** registered into the shell.

**Why.**

- The first-paint use case is read-only: the user lands on `/family-vault/[profileId]`, sees the profile identity card and the four section stubs. Zero interactivity required for this paint.
- Resolving the profile server-side means the resolver call happens at request time (not after the JS bundle loads + hydrates). Faster Time-to-First-Byte for the data-bearing render. Matches the existing pattern in the placeholder we're replacing (also `async` / server-side).
- Block B sections that need state (e.g. an "Edit" affordance for the Personal Information section, future scroll-anchored highlighting in Health Timeline) become *small* client islands. The shell stays server-rendered. Bundle size scales with what the user actually uses interactively, not with the existence of the surface.
- Block C tab navigation (PD-893) is intrinsically interactive (manages active-tab state, syncs to URL hash or query string). It will be a client island registered into the shell's `nav` slot. The shell does NOT need to become a client component to host it.

**Alternatives rejected.**

- **Option A — Whole-page client component (the `/family-vault/page.tsx` precedent).** Familiar but ships JS for first paint that doesn't need it; defeats Server Component benefits (streaming, RSC payload). Rejected.
- **Option B — `use client` only on `<ProfileDetailShell>` itself.** Forces every consumer (page.tsx) into client land too. Rejected.
- **Option C — `next/dynamic` lazy imports for sections.** Helps bundle splitting but adds loading flicker for static read-only content. Defer to PD-879 if specific sections become heavy.

**Implementation contract.**

- `src/app/(protected)/family-vault/[profileId]/page.tsx`: server component, default export `async function`. Awaits `params`. No `"use client"` directive.
- `src/components/profile-detail/ProfileDetailShell.tsx`: server component (no directive). Pure layout — no state, no effects, no event handlers.
- `src/components/profile-detail/ProfileHero.tsx`: server component. Renders the identity card.
- `src/components/profile-detail/SectionStub.tsx`: server component. Renders the v1 *"Implementation pending — owned by PD-879"* card.
- Future Block B sections that need state: each becomes its own `"use client"` file under `src/components/profile-detail/sections/<section-id>/`. The shell does not change.

---

## ADR-2 — Named-slot composition

**Decision.** `<ProfileDetailShell>` exposes **five named slots** as its prop API:

| Slot | Type | Purpose | Renders |
|---|---|---|---|
| `breadcrumbs` | `BreadcrumbItem[]` | Anchored navigation back to the family vault | `<nav>` with breadcrumb chain (mirrors `PageShell`'s breadcrumb shape) |
| `hero` | `ReactNode` | Profile identity surface — avatar + name + relationship + status pill cluster | The identity card (in v1: `<ProfileHero>` populated from the resolver result) |
| `nav` | `ReactNode \| null` | Section / tab navigation chrome | `null` in v1 (Block C, PD-893, fills this); `<TabNav>` in PART 2 |
| `sections` | `ReactNode` | The content stack — one rendered Block B section per registry entry, in registry order | A `<div role="region">` per section, with the registry's `Component` rendered inside |
| `footer` | `ReactNode \| null` | Trust message + back-to-vault affordance | `<TrustMessage>` (v1); deferrable to PART 2 if needed |

The shell **never knows** what sections exist. The page passes the rendered `sections` slot — assembled from the registry — into the shell. The shell's job is layout (flex / grid, responsive break points, sticky positioning, accessibility landmarks), not authorship.

**Why this is *the* scalability decision.**

- The four PD-865 v1 sections (Personal Information, Medical Records, Health Timeline, Shared Access) live in the registry, not in the shell. Adding a fifth (e.g. *Care Plans* in PART 2) is one new registry entry — no shell file edits, no layout regressions.
- Reordering sections (e.g. moving Shared Access before Health Timeline based on PD-868 QA findings or a future research insight) is a **priority field edit** in the registry — no shell edits.
- Block C's tab nav (PD-893) is a *separate slot* from `sections`. It can be added without changing the section-rendering loop. Removing or swapping the tab nav (e.g. for a sidebar nav on tablet+) is one slot swap; sections are not affected.
- The `nav` slot accepts `null` — Block C is opt-in, not required. A future variant of this surface (e.g. a simplified embedded view) can omit nav without breaking layout.

**Alternatives rejected.**

- **Option A — Hard-coded section list inside `<ProfileDetailShell>`.** Fastest to write today; impossible to extend without editing the shell. Rejected (fails AC: *page structure is scalable*).
- **Option B — `<ProfileDetailShell>` accepts `children` only (single slot).** Forces the page to also be the layout author. The shell becomes a thin `<div>`. Defeats the purpose of having a shell. Rejected.
- **Option C — `<ProfileDetailShell>` reads the registry directly (no `sections` prop).** Couples shell to a global registry singleton. Hard to test in isolation; fights React composition. Rejected.
- **Option D — Promote slots to dedicated subcomponents (`<ProfileDetailShell.Hero>`, `<ProfileDetailShell.Sections>`, etc.).** More ceremonial; little advantage at v1 scale (5 slots). Defer until a second consumer of the shell exists.

**Implementation contract.**

```ts
export interface ProfileDetailShellProps {
  breadcrumbs: BreadcrumbItem[];
  hero: ReactNode;
  nav?: ReactNode;
  sections: ReactNode;
  footer?: ReactNode;
}
```

The shell renders, in DOM order: `<main>` landmark wrapping breadcrumbs → hero → (nav if present) → sections → (footer if present). Responsive layout per ADR-5; a11y landmark structure per ADR-6.

---

## ADR-3 — Section-registry pattern

**Decision.** Each information section is a **plain object** in a typed registry array:

```ts
export interface ProfileSection {
  /** Stable URL-safe id; appears in the future tab-nav hash / query param. */
  id: string;
  /** Human-readable label (sentence case; will be re-ratified by PD-855). */
  label: string;
  /** Lucide icon for the future Block C tab nav. */
  icon: LucideIcon;
  /** Render order in the `sections` slot (and in the future `nav` slot). Lower = earlier. */
  priority: number;
  /** Optional one-line description (rendered as section subtitle in v1; may be retired in PART 2). */
  description?: string;
  /** The component that renders the section body, given the resolved profile. */
  Component: ComponentType<ProfileSectionProps>;
}

export interface ProfileSectionProps {
  profile: DetailProfile;
}
```

The registry is a **module-level constant array** in `src/components/profile-detail/section-registry.ts`. Block B (PD-879) authors fill in the v1 four `Component`s. Block C (PD-893) reads the registry to render tab nav. PART 2 (PD-904) adds new entries for new sections.

**Why.**

- One source of truth for "what sections exist." Block C's tab nav and the shell's section stack derive from the same array — they cannot disagree at runtime. (This is the analogue of PD-841 ADR-5's "two-surface release-readiness echo" rule, applied to a different domain.)
- The `priority` field decouples *render order* from *registry order*. Editors can append new sections at the bottom of the file (good for code review readability) without changing what users see.
- The `Component` field is a real React component, not a string template. Each section can be as complex as it needs (forms, charts, lists, future widgets). The registry stays simple; complexity lives in the component, not in a giant config object.
- The `id` field is URL-safe so PART 2's tab-state-in-URL pattern (`/family-vault/[profileId]?section=health-timeline`) is forward-compatible without renaming work.

**Alternatives rejected.**

- **Option A — Sections as React children of `<ProfileDetailShell>`.** Loses the *shared registry* benefit; tab nav has to inspect children at render time, which is fragile. Rejected.
- **Option B — Sections registered via a `useEffect` subscription pattern.** Pulls sections into client land; defeats ADR-1 (server-rendered first paint). Rejected.
- **Option C — Sections in MDX files / dynamic imports of unknown shape.** Powerful but premature; v1 has 4 known sections. Defer.
- **Option D — Type-discriminated union of section variants.** Introduces ceremony for negligible safety win at v1 scale. Defer until a section variant proves itself necessary.

**Implementation contract.**

The registry is exported as `PROFILE_SECTIONS: ProfileSection[]`. The page calls `getOrderedProfileSections()` (a derived selector) which returns the registry sorted by `priority` ascending, with stable order for equal priorities (sort is stable in modern engines; documented behaviour).

The v1 registry seed is enumerated in §5 below.

---

## ADR-4 — Loading / error / not-found state strategy

**Decision.** Use Next.js App Router's **native** per-segment state files:

- `src/app/(protected)/family-vault/[profileId]/loading.tsx` — renders the **skeleton** matching the shell's shape (avatar circle + name lines + 4× section card stubs).
- `src/app/(protected)/family-vault/[profileId]/not-found.tsx` — renders a **soft 404** with a *Back to Family Vault* link CTA. Triggered by calling `notFound()` from `next/navigation` in `page.tsx` when the resolver returns `null`.
- `src/app/(protected)/family-vault/[profileId]/error.tsx` — **deferred** to PD-866. The current resolver is synchronous and never throws; an error boundary is premature. PD-866 will introduce one alongside the real fetch.

**Why.**

- Framework-native means: zero custom error-boundary code; SSR-aware; works with Server Components without ceremony; respects the same conventions every Next.js developer knows. No new mental model.
- Per-segment means: navigating from `/family-vault/<id-A>` to `/family-vault/<id-B>` (which the wizard's primary CTA does) shows *this segment's* loading skeleton, not the parent's. Predictable UX.
- Deferring `error.tsx` to PD-866 keeps PD-865 focused on *structure*, not *failure modes*. The synchronous mock resolver in PD-865 cannot meaningfully throw; an error boundary would be untestable until PD-866 lands.

**State copy (ratified inline pending PD-855).**

| State | Text |
|---|---|
| Loading skeleton aria-label | `Loading profile` |
| Not-found page heading (`<h1>`) | `Profile not found` |
| Not-found page sub-line | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` |
| Not-found page CTA label | `Back to Family Vault` |

These strings will be revisited in PD-855; if PD-855's microcopy spec disagrees, PD-855 wins and this table is retired.

**Alternatives rejected.**

- **Option A — Single `<DataState>` wrapper around the shell that switches on a discriminated union.** Couples shell to state shape; harder to share loading skeleton with other routes. Rejected.
- **Option B — Suspense boundaries with custom fallback inside the page.** Possible but reinvents `loading.tsx`. Rejected.
- **Option C — Throw a 404 *response* (not call `notFound()`).** Bypasses Next.js 404 page rendering; loses the framework's error-page styling. Rejected.

---

## ADR-5 — Responsive layout strategy

**Decision.** Single-column on mobile (< 768px), two-column on tablet+ (≥ 768px). On the two-column layout, the **navigation slot** (Block C tabs) renders as a **left rail** that is sticky at the top of the scroll container; the **sections slot** scrolls in the right column. On mobile, the nav slot renders **above** the sections slot as a horizontally scrollable strip (when populated by Block C).

| Breakpoint | Layout | Nav slot position | Sections slot |
|---|---|---|---|
| Mobile (< 768px) | Single column | Top, horizontally scrollable strip | Below nav, full width, vertical stack |
| Tablet (768-1024px) | Two columns: 220px nav rail + flex-1 sections | Left rail, sticky top | Right column, scrollable |
| Desktop (≥ 1024px) | Two columns: 260px nav rail + flex-1 sections | Left rail, sticky top | Right column, scrollable; max content width 4xl |

**Why.**

- Single-column mobile matches every other surface in the app (the family-vault grid, the wizard, the dashboard).
- Sticky left-rail tablet+ is the canonical pattern for tab navigation against long scrollable content (Slack, Linear, GitHub Issues, Atlassian, …). It scales well to 5+ sections without the nav becoming visually noisy.
- Horizontal-strip nav on mobile is the canonical mobile-tab pattern (iOS Settings, Material Design tabs, Twitter/X timeline tabs). It scales to 5+ sections via overflow-scroll without taking vertical space.
- CSS grid (not flexbox) is used at the shell level so the sticky positioning works correctly. Flexbox + sticky has known issues on certain Safari versions; grid + sticky is rock-solid.

**Implementation contract.**

The shell's outer wrapper:

```tsx
<main className="mx-auto w-full max-w-6xl px-md py-lg">
  {/* breadcrumbs */}
  <nav>{breadcrumbs…}</nav>

  {/* hero — full width on all breakpoints */}
  <section>{hero}</section>

  {/* nav + sections — grid on md+ */}
  <div className="mt-xl grid gap-lg md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
    {nav && (
      <aside className="md:sticky md:top-[var(--profile-nav-top)] md:self-start">
        {nav}
      </aside>
    )}
    <div className="flex flex-col gap-lg">
      {sections}
    </div>
  </div>

  {footer && <footer>{footer}</footer>}
</main>
```

`--profile-nav-top` is a CSS variable defined at the shell level (default `var(--protected-topnav-height, 4rem)` plus `var(--space-md)`). PART 2 / Block C may tune it.

When `nav` is null (v1 — Block C hasn't shipped), the grid degrades to a single column on all breakpoints (the `aside` block is unmounted). The visual effect is a centred sections stack. This is intentional and expected for v1.

**Alternatives rejected.**

- **Option A — Single-column on all breakpoints, nav inline above sections.** Wastes desktop width; sticky nav becomes harder. Rejected.
- **Option B — Right rail instead of left rail (Slack-thread-pane style).** Conflicts with reading-order conventions for LTR locales. Rejected.
- **Option C — Nav as floating overlay (FAB-style picker).** Hides the section list; reduces discoverability. Rejected.
- **Option D — Three-column layout (nav + sections + meta).** Premature; no third pane content exists. Defer to PART 2 if needed.

---

## ADR-6 — Accessibility scaffolding

**Decision.** The shell ratifies the following a11y contract — every implementation under PD-879 / PD-893 must comply.

**Landmark structure.**

```
<main>
  <nav aria-label="Breadcrumb">…</nav>
  <section aria-labelledby="profile-hero-heading">
    <h1 id="profile-hero-heading">…</h1>
    …
  </section>
  <nav aria-label="Profile sections">    ← Block C populates this slot
    …
  </nav>
  {sections.map(s => (
    <section
      key={s.id}
      id={`section-${s.id}`}
      aria-labelledby={`section-${s.id}-heading`}
    >
      <h2 id={`section-${s.id}-heading`}>{s.label}</h2>
      …
    </section>
  ))}
  <footer>…</footer>
</main>
```

- The `<main>` landmark is the shell's outer wrapper. There is exactly one `<main>` per page; the surrounding ProtectedShell does not wrap content in `<main>`.
- The page-level heading is `<h1>` and lives inside the hero (the profile name). There is exactly one `<h1>`.
- Each registered section's heading is `<h2>`. Section bodies may use `<h3>` and below internally.
- Block C tab nav (when populated) is a `<nav aria-label="Profile sections">` containing a list of `<button>` elements with `role="tab"` (per WAI-ARIA Authoring Practices' tab pattern). Section regions referenced by tabs use `role="tabpanel"` and `aria-labelledby` pointing at the active tab's button. Implementation owned by PD-893; this doc defines the contract.

**Heading levels under PD-844's contract.**

- The Drawer's `<h2>` *Create Profile* is **not on this surface** (the wizard isn't open; this is its destination). Heading hierarchy here is independent of the wizard's.
- The page's `<h1>` is the profile's display name (e.g. `Sophia Williams`). Each section's `<h2>` is the section label from the registry. No skipped levels.

**Keyboard navigation.**

- Tab cycles through: breadcrumb links → (Block C's tab buttons, when present) → focusable elements inside each section in DOM order → footer link.
- Arrow keys inside Block C's tab nav follow WAI-ARIA tab pattern (Left/Right or Up/Down depending on orientation; Home/End jump to first/last). Implementation owned by PD-893.
- The page is fully keyboard-navigable with no mouse. Implementation must not rely on hover-only affordances for any actionable element.

**Screen-reader heading-jump.**

- NVDA `H` key, VoiceOver rotor → Headings, TalkBack reading-by-headings: should list `Profile name` (h1) followed by 4 section labels (h2) on the v1 surface. PD-868 verifies this.

**Reduced motion.**

- Any animation introduced under PD-879 / PD-893 / PART 2 must check `useReducedMotion()` (the family-vault and wizard convention). PD-865's shell introduces zero animations.

**Touch targets.**

- All interactive elements ≥ 44×44px (existing `<Button size="md">` provides 40px min height; combined with default padding meets the spec). PD-865 introduces no new interactive elements; this contract applies to PD-879 / PD-893's authors.

**Why.**

- Establishing the a11y contract *before* sections and tabs are authored prevents the most common kind of regression — sections that ship as `<div>` headings or `<a>` tabs.
- The landmark structure makes screen-reader navigation predictable and matches `/family-vault/page.tsx`'s structure (which is what the user just came from).
- Forward-declaring the WAI-ARIA tab pattern means PD-893 doesn't have to make ad-hoc choices when implementing the nav.

---

## Section registry — v1 seed

The four sections seeded under PD-865, in render order. **Component bodies are stubs in v1** (per ADR-3); Block B (PD-879) replaces each `Component` with the real implementation. The registry shape, IDs, labels, icons, and priorities are ratified here and are **not** Block B's to change.

| # | `id` | `label` | `icon` | `priority` | `description` | v1 Component | Block B owner |
|---|---|---|---|---|---|---|---|
| 1 | `personal-information` | `Personal information` | `User` | `10` | `Identity, contact details, and demographic information.` | `SectionStub` | PD-879 (subtask TBD) |
| 2 | `medical-records` | `Medical records` | `FileText` | `20` | `Uploaded clinical documents, sorted by date and category.` | `SectionStub` | PD-879 (subtask TBD) |
| 3 | `health-timeline` | `Health timeline` | `Activity` | `30` | `Chronological view of medical events, appointments, and milestones.` | `SectionStub` | PD-879 (subtask TBD) |
| 4 | `shared-access` | `Shared access` | `Users` | `40` | `Caregivers, providers, and family members with access to this profile.` | `SectionStub` | PD-879 (subtask TBD) |

**Why these four.** They are the four `plannedSections` from the placeholder we are replacing — i.e. the four already-ratified content areas the product team named when scaffolding the route. PD-865 elevates them from placeholder strings into typed registry entries. PD-879 (Block B) then replaces each stub with a real implementation; PD-855 may refine the labels (sentence case, tone) when its surface-wide microcopy spec lands.

**Why these priorities.** Spaced by 10 so PART 2 (PD-904) can insert new sections at any point (`priority: 5` to put a new section first; `priority: 25` to put one between Medical Records and Health Timeline) without renumbering.

**Why these IDs.** URL-safe, lowercase, hyphen-separated. Forward-compatible with PART 2's tab-state-in-URL pattern.

**Why these icons.** All from `lucide-react` (the codebase's existing icon library). Each is a generic semantic icon (no specialty / branded glyphs). PD-855 may swap them when authoring the microcopy spec; this is intentionally permissive.

---

## Mock-resolver shape (v1 only — replaced by PD-866)

PD-865 ships a synchronous mock resolver at `src/lib/profile-detail/mock-profile.ts` so the route renders something meaningful today. **PD-866 replaces this resolver** with the real data fetch — the shell does not change, only the resolver call site.

**v1 contract (PD-865):**

```ts
export interface DetailProfile {
  id: string;
  firstName: string;
  lastName?: string;
  nickname?: string;
  relationship: string;          // human-readable, e.g. "Daughter", "Spouse", "Self"
  profileType: ProfileType;      // reuses the FamilyProfileCard type
  avatarInitials: string;
  avatarGradient: string;
  releaseReadinessState: ReleaseReadinessState | null;
  isNewlyCreated?: boolean;      // true when synthesized for an unknown UUID
}

export function getMockProfileById(profileId: string): DetailProfile | null;
```

**Behavioural contract:**

- Returns a stable seeded profile for the seven canonical IDs that appear in `FAMILY_PROFILES` (the family-vault grid's mock list): `self`, `sophia`, `james`, `margaret`, `baby-liam`, `uncle-robert`, `son-ethan`.
- Returns a **synthesized** profile for any other ID — the wizard's `crypto.randomUUID()` IDs land here. The synthesized profile has `isNewlyCreated: true` and a placeholder name (`Newly created profile`) plus a deterministic gradient seeded by the ID. **Never returns null** in v1 — the *not-found* state is reachable only via PD-866's real backend lookup.
- Returns `null` only for an explicit reserved ID `"not-found-test"` so QA (PD-868) can exercise the not-found state without backend integration. This sentinel is documented in §6 below and in the QA plan.

**Why this shape.**

- The shell's hero needs `firstName` / `lastName` / `relationship` / `avatarInitials` / `avatarGradient`. The richer `FamilyProfile` type from `FamilyProfileCard.tsx` has more fields than the detail page needs in v1; copying the minimum is cleaner than coupling to a UI-component-shaped type.
- The `isNewlyCreated` flag lets the hero render a soft state for wizard-just-created profiles ("This profile was created moments ago — start filling in details below") rather than blank fields. This makes the wizard → success → primary CTA → here flow coherent today, before backend lands.
- The reserved `"not-found-test"` ID gives QA a deterministic path to exercise `not-found.tsx` without forcing PD-866 to land first.

PD-866's contract: replace `getMockProfileById` with an async fetch (probably `getProfileById(profileId): Promise<DetailProfile | null>`), thread the await through `page.tsx`, retire the synthesized-fallback behaviour. The shell, registry, and section stubs do not need to change.

---

## File / module layout

```
src/
├── app/(protected)/family-vault/[profileId]/
│   ├── page.tsx                  ← REPLACE (was placeholder; now real shell)
│   ├── loading.tsx               ← NEW (per-segment loading skeleton)
│   └── not-found.tsx             ← NEW (per-segment 404 page)
├── components/profile-detail/    ← NEW DIRECTORY
│   ├── ProfileDetailShell.tsx    ← named-slot shell (ADR-2)
│   ├── ProfileHero.tsx           ← identity card (hero slot)
│   ├── SectionStub.tsx           ← v1 stub Component (registry seed)
│   ├── section-registry.ts       ← typed registry + selector (ADR-3)
│   └── index.ts                  ← barrel
├── lib/profile-detail/           ← NEW DIRECTORY
│   └── mock-profile.ts           ← v1 mock resolver (replaced by PD-866)
└── docs/architecture/
    └── pd-864-profile-detail-page-structure.md   ← THIS DOC
```

**Why the new `profile-detail/` directory** (vs. extending `family-vault/`).

- Conceptual separation: `family-vault/` components are the *list-side* (grid, summary, header, quick actions, wizard). `profile-detail/` components are the *individual-profile-side*. They share the underlying `FamilyProfile` data shape but answer different UX questions.
- Future co-location: Block B's section components will all live under `profile-detail/sections/<section-id>/` — keeping that tree adjacent to its shell is cleaner than nesting it under `family-vault/`.
- Mirrors the `wizard / drawer` separation already in `family-vault/CreateProfileWizard.tsx` (one giant file, but conceptually one feature). The detail page deserves its own root.

---

## Open / deferred decisions

Decisions explicitly **out of scope** for PD-865 and routed to a future ticket.

| # | Decision | Status | Owning ticket |
|---|---|---|---|
| 1 | Real backend data fetch (replaces mock resolver) | Deferred | **PD-866** |
| 2 | Implementation of the four section bodies (replaces `SectionStub`) | Deferred | **PD-879** (Block B) |
| 3 | Tab navigation chrome + active-tab state + URL sync | Deferred | **PD-893** (Block C) |
| 4 | `error.tsx` for the segment (real error boundary) | Deferred | **PD-866** (lands with the async fetch) |
| 5 | Profile-level edit affordance (Edit button on hero, inline editors per section) | Deferred | **PD-904** (PART 2) |
| 6 | Release Key UX surface integration (read-only state echo on this page) | Deferred | **PD-904** (PART 2) |
| 7 | Share-with-caregiver UI inside `Shared access` section | Deferred | **PD-904** (PART 2) or later |
| 8 | Surface-wide microcopy ratification (sentence-case rule, terminal punctuation, tone) | Deferred | **PD-855** |
| 9 | Cross-device QA (16+ test scenarios across profile-shape × device matrix) | Deferred | **PD-868** |
| 10 | Promotion of `<ProfileDetailShell>` to `@/components/ui` | Deferred | When a second consumer appears |
| 11 | Telemetry on section-render / section-tab clicks | Deferred | When telemetry infrastructure lands |
| 12 | Print stylesheet for the detail page | Deferred | Future polish ticket |
| 13 | Real-time updates (WebSocket / polling for profile data) | Deferred | When backend supports it |
| 14 | Profile-data caching strategy (RSC fetch dedupe, ISR, on-demand revalidation) | Deferred | **PD-866** |
| 15 | Empty-state copy variants (e.g. fresh wizard-created profile vs. fully populated) | Deferred | **PD-855** |

The **explicit deferral** of items 2 and 3 is the structural justification for the v1 surface looking sparse. The shell + registry + four stubs is the *foundation*; Blocks B and C are what fill it in. PD-865 ships a route that *works dynamically* (AC 1) and a *page structure that is scalable* (AC 2) — adding future content is additive, not mutative.

---

## §6 — Inline state copy

Strings rendered by the structural states themselves (not by registered sections). PD-855 will own the surface-wide microcopy spec; this section is the **provisional** copy used until then.

| String key | Rendered text | Where |
|---|---|---|
| `loading.aria-label` | `Loading profile` | `<div role="status" aria-label="…">` on `loading.tsx` |
| `notFound.h1` | `Profile not found` | `<h1>` on `not-found.tsx` |
| `notFound.subline` | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` | `<p>` on `not-found.tsx` (curly apostrophe in `couldn't`) |
| `notFound.cta` | `Back to Family Vault` | `<a>` / `<Link>` on `not-found.tsx` (Title Case carve-out: `Family Vault` is a proper noun) |
| `breadcrumb.familyVault` | `Family Vault` | First breadcrumb item, links to `/family-vault` |
| `breadcrumb.profile` | `Profile` | Second breadcrumb item (final, no link). Will be replaced by the profile's display name in PART 2. |
| `hero.newlyCreated.note` | `This profile was just created. Add details to bring it to life.` | Soft note rendered on the hero when `profile.isNewlyCreated === true`. Not announced as live; it's static after the first paint. |
| `sectionStub.note` | `Section not yet implemented — owned by PD-879.` | Rendered inside `SectionStub` as a `<p>` (NOT as a CTA, NOT as a `Coming soon` toast — same declarative-only stance the wizard's PD-806 / PD-829 / PD-835 / PD-841 / PD-846 ADRs ratified). |

**Banned strings on the detail page** (extends the wizard's banned list):

- `Coming soon` / `coming soon` — declarative-only stance; if a section isn't implemented, label it as such (`SectionStub.note`).
- `TODO`, `TBD`, `FIXME` — authoring-debt leak.
- `Profile #<id>` as a heading — the page-level `<h1>` is the profile's display name, never a numeric ID.
- `Loading…` (with terminal ellipsis) inside the loading skeleton — the skeleton itself is the loading affordance; a textual `Loading…` is redundant. The `aria-label="Loading profile"` is the screen-reader announcement.

---

## §7 — Reserved test IDs

For QA convenience under PD-868 (and forward-compatibility with PD-866's eventual real fetch):

| Reserved ID | Resolver behaviour | Purpose |
|---|---|---|
| `not-found-test` | Returns `null` (only ID that does so in v1) | Lets QA exercise `not-found.tsx` without backend dependency |
| `self`, `sophia`, `james`, `margaret`, `baby-liam`, `uncle-robert`, `son-ethan` | Returns the seeded profile from `FAMILY_PROFILES` | Lets QA exercise the seven canonical profile shapes |
| Any other string (including `crypto.randomUUID()` outputs) | Returns a synthesized `isNewlyCreated: true` profile | Lets QA exercise the wizard → Success → primary CTA happy path |

PD-866 will retire the synthesized fallback (real backend will return `null` for unknown IDs). The `not-found-test` reserved ID may be retained as a QA fixture or retired — PD-866's call.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-865 | Spec authored. Six ADRs ratifying the structural decisions (server-component shell + client-component sections; named-slot composition; section-registry pattern; native `loading.tsx` / `not-found.tsx` for state; sticky-rail responsive layout; explicit a11y scaffolding). Section-registry seed enumerated for the v1 four sections. Mock-resolver shape ratified with seven canonical IDs from `FAMILY_PROFILES` plus a synthesized fallback for wizard-created UUIDs plus a reserved `not-found-test` sentinel. Deferred decisions table catalogues 15 items routed to PD-866 / PD-879 / PD-893 / PD-855 / PD-868 / PD-904. |
