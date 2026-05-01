# PD-855 — Profile Detail Loading State: Microcopy & Guidance

> **Parent story:** [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851).
> **This subtask:** [PD-855 — Write Microcopy and Guidance for Profile Detail Page](https://glonextech.atlassian.net/browse/PD-855). This document covers the **route-level loading UI** — one surface inside the page-chrome scope PD-855 owns. Sibling scoped docs under PD-855 cover not-found ([§B](./pd-855-not-found-copy.md)), error ([§C](./pd-855-error-copy.md)), section stub + registry (§E), and the consolidated guide (§F).
>
> **Upstream context:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** that reserved the loading-state slot (ADR-4 — framework-native `loading.tsx`; §6 — provisional `Loading profile` label ratified inline pending this spec).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the async server-component resolution path whose suspension triggers this screen.
> - [`src/app/(protected)/family-vault/[profileId]/loading.tsx`](../../src/app/(protected)/family-vault/%5BprofileId%5D/loading.tsx) — the **shipped component**. Renders a full skeleton mirror of `ProfileDetailShell` (breadcrumb, hero, 4-section stack) with a single `aria-label="Loading profile"` announcement.
> - [`docs/usability/pd-855-not-found-copy.md`](./pd-855-not-found-copy.md) · [`pd-855-error-copy.md`](./pd-855-error-copy.md) — the **structural siblings**. This document inherits their page-chrome tone gates verbatim and documents three deliberate divergences (shape mirrors happy path not card-in-shell, width matches happy path not narrower, `role="status"` is exclusive to this screen).
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 — the **tone gates** inherited verbatim.

---

## Status

| Scope | Status | Owning ticket | Coverage |
|---|---|---|---|
| Loading microcopy spec (this doc) | Shipped | PD-855 §D | §1–§7 below |
| Loading implementation | Shipped pre-spec (PD-865), ratified here | PD-865 (component landed); string matches PD-864 §6 verbatim | Appendix A — verbatim copy table |
| Loading cross-device QA | Will consume this doc | [PD-856](https://glonextech.atlassian.net/browse/PD-856) | §7 — Acceptance gate · Appendix A — verbatim copy table |
| Not-found microcopy spec | Shipped | PD-855 §B | Structural sibling (different shape) |
| Error microcopy spec | Shipped | PD-855 §C | Structural sibling (different shape) |
| Section stub + registry microcopy | Scoped next | PD-855 §E | — |
| Consolidated page-chrome guide | Scoped last | PD-855 §F | Appendix C — cross-state chrome index seeded here |

**Retirement notice.** PD-864 §6's provisional row `loading.label` (`Loading profile`) is **retired** and superseded by §3 of this document. The string itself is unchanged (ratified verbatim) but authority moves from PD-864 to PD-855.

---

## §1 — What the screen is

The **profile-detail route-level loading UI**. Rendered by Next.js App Router between the moment a user initiates navigation to `/family-vault/<profileId>` and the moment the sibling `page.tsx` server component resolves and streams its HTML.

### 1.1 Trigger path

```
User action                                (e.g. clicks a FamilyProfileCard in Family Vault)
       │
       ▼
Client-side navigation to /family-vault/<profileId>
       │
       ▼
Next.js App Router finds page.tsx (async)  (framework behaviour)
       │
       ▼ while page.tsx's await resolves (getProfileById → fetch/mock)
Framework renders loading.tsx at the segment boundary
       │
       ▼ when page.tsx resolves
loading.tsx unmounts; ProfileDetailShell mounts in its place
```

Trigger sources:

| Source | Example | Typical duration (v1) |
|---|---|---|
| Family-vault card tap | User taps a `FamilyProfileCard` in `/family-vault` | < 100 ms with mock API (often undetectable); < 500 ms with warm backend |
| Direct URL load | User hits `/family-vault/<id>` as a fresh request | Full SSR render; loading UI may or may not paint depending on stream ordering |
| Breadcrumb back-navigation | User taps `Family Vault` → profile card again | Same as card tap |
| Router push from elsewhere | Future: a "Recently viewed" widget on the dashboard | Same as card tap |

### 1.2 Distinction from §B and §C

| Property | Not-found (§B) | Error (§C) | Loading (this doc) |
|---|---|---|---|
| Trigger | `page.tsx` calls `notFound()` | `page.tsx` throws | `page.tsx` is *suspending* (awaiting data) |
| File | `not-found.tsx` | `error.tsx` | `loading.tsx` |
| Component kind | Server | Client (`"use client"`) | Server (no client hooks needed) |
| Lifetime | Until user navigates away | Until user taps Retry or vault | Until data resolves (typically < 500 ms) |
| Visible text | Heading + subline + CTA | Heading + subline + two CTAs | **None** (skeleton only) |
| AT-only text | None | None | `aria-label="Loading profile"` |
| Shape vs happy path | Narrow incident card | Narrow incident card | **Full-width shape mirror** |
| Live-region role | None | None | **`role="status"`** (only on the page) |

Loading is the *only* chrome state whose UX goal is to **not be noticed** when things go right. §B/§C are "something happened" screens; §D is a "standby" screen.

### 1.3 What the screen is *not*

- Not a progress indicator — we don't have bytes-downloaded signals; there is no `<progress>` bar, no percent.
- Not a per-section suspense fallback — section-level suspense is out of scope at v1 (all sections are static server render when `page.tsx` resolves).
- Not a Cancel-able operation — Next.js back-button interrupts navigation natively; the screen has no Cancel button.
- Not an entry-point into empty states — if the lookup resolves to `null`, §B takes over; if it throws, §C takes over; this screen is strictly the "still waiting" surface.

---

## §2 — Surface shape

The loading UI is a **full skeleton mirror** of `ProfileDetailShell`. This is the single load-bearing divergence from §B/§C (which are narrow-card incident screens).

```
<div role="status" aria-label="Loading profile" class="mx-auto w-full max-w-6xl">

  ┌─ Breadcrumb skeleton ──────────────────────────────┐
  │ ▭▭▭▭▭▭▭▭▭▭  ▭  ▭▭▭▭▭                              │   ← matches <nav aria-label="Breadcrumb">
  └────────────────────────────────────────────────────┘

  ┌─ Hero skeleton ────────────────────────────────────┐
  │ ●●●  ▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭                          │   ← matches <ProfileHero>
  │      ▭▭▭▭▭▭▭▭▭▭                                   │
  │      ▭▭▭▭  ▭▭▭▭▭▭                                 │
  └────────────────────────────────────────────────────┘

  ┌─ Section skeleton (×4, dashed border) ─────────────┐
  │ ▭▭▭▭▭▭▭▭▭▭▭                                       │   ← matches each <section>
  │ ▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭                                  │
  │ ▭▭▭▭▭▭▭▭▭▭▭▭▭▭                                    │
  └────────────────────────────────────────────────────┘
  (×4)

</div>
```

### 2.1 Why skeleton, not spinner

| Property | Reasoning |
|---|---|
| **Layout non-shift (CLS = 0)** | A centred spinner in a blank box would re-flow the entire page when the real shell mounts. Skeletons reserve the same vertical space so the happy-path content replaces the skeleton in-place without shifting nav, header, or scrollbar state. |
| **Perceived performance** | Users watching a skeleton morph into content perceive the transition as faster than a spinner → blank → content sequence. Web vitals literature (INP, CLS) backs this up; it's also the behaviour of every modern product-grade app the user already uses. |
| **Shape advertising** | The skeleton silently tells the user what's coming — a profile, a hero block, four content sections. Expectation-setting is free microcopy. |
| **No animated text** | A spinner-with-text ("Loading…", "Loading..", "Loading…") is both ableist (motion can trigger vestibular symptoms) and tonally cheap. The skeleton's subtle pulse animation is the only visible motion. |

### 2.2 Why full-width (`max-w-6xl`), not narrow (`max-w-2xl`)

§B and §C use `max-w-2xl` deliberately — they're "incident" screens and the narrower frame signals that. **Loading is not an incident**. Matching the happy path's `max-w-6xl` means:

- When `page.tsx` resolves, the content slot fills the same horizontal footprint — zero horizontal shift.
- Breakpoint behaviour (sm/md/lg/xl responsive breakpoints) applies identically across loading → loaded.
- Scrollbar presence stays stable on wide viewports (no flash of vertical scrollbar appearing when content loads).

### 2.3 Why `<div>` at the root, not `<main>`

§B and §C own the page `<main>` landmark. Loading does **not**, because:

- The happy-path `<main>` is owned by `ProfileDetailShell`. If loading also used `<main>`, screen readers would encounter two sequential landmarks of the same role during the loading → loaded transition, which some AT announces as navigation churn.
- The `(protected)` layout provides the container chrome (topnav, background); the loading screen is content-area scaffolding, not landmark scaffolding.
- `role="status"` is carried on the `<div>` — which is the right element for a live region that is not itself a landmark.

When the shell mounts, the real `<main>` (owned by `ProfileDetailShell`) takes over — and now screen readers see the landmark appear for the first time, which is the correct announcement.

### 2.4 Why four section skeletons (not three, not five)

Hardcoded to four to match the v1 `SECTION_REGISTRY` entries (`personal-information`, `contacts`, `medical`, `documents`). If the registry changes, this skeleton must be updated to match — documented as a known maintenance seam in §6 of [`pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md). §E will formalise the link between the registry length and this skeleton's `Array.from({ length: 4 })`.

### 2.5 Why dashed borders on the section skeletons

The dashed-border treatment is a tone carry-over from `SectionStub` (which uses dashed borders to signal "under construction"). Loading skeletons borrow this visual vocabulary to say "placeholder content". The hero skeleton is **not** dashed because the hero always renders real content (dashed would misleadingly signal "hero is also a stub").

### 2.6 Motion: pulse animation + `prefers-reduced-motion`

The `<Skeleton>` primitive applies a subtle pulse animation by default (Tailwind's `animate-pulse`). Users with `prefers-reduced-motion: reduce` in their OS settings must see a **static grey rectangle** rather than a pulsing one. §7's acceptance gate L12 verifies this; the `Skeleton` primitive inherits the reduced-motion carve-out from its component-level CSS.

---

## §3 — Per-string spec

**One** user-perceivable string ships on this screen. It is non-visible; only assistive technology consumes it.

### §3.1 `aria-label` on the status container

| Property | Value |
|---|---|
| **Verbatim text** | `Loading profile` |
| **Element** | `<div role="status" aria-label="Loading profile">` (the outer container) |
| **Consumed by** | Screen readers only; never rendered visibly |
| **Tone** | Two-word present-progressive; no ellipsis, no period, no exclamation |
| **Status** | Ratified from PD-864 §6 `loading.label` |

**Why this exact form:**

- **Present-progressive verb** (`Loading`) — describes a state currently in progress. Past-tense ("Loaded profile") would lie; future-tense ("Will load profile") would be confusing; imperative ("Load profile") would read as a user command.
- **Specific noun** (`profile`) — names *what* is loading. The protected layout is also "loading" in a sense (it mounts with the route), but this `role="status"` is scoped to the profile content; saying simply "Loading" would be ambiguous when the user's AT also announces layout chrome.
- **No ellipsis in the `aria-label`** — the ellipsis convention is visual (i.e. `Loading…` for sighted users). Inside an `aria-label` the trailing ellipsis is read aloud by some screen readers as "dot dot dot" or ignored by others; dropping it gives consistent AT behaviour.
- **No article** — `Loading profile` (not `Loading the profile` / `Loading a profile`). Terse announcement.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Loading…` | Missing the noun — ambiguous when the surrounding layout is also mounting |
| `Loading…profile` | Ellipsis read aloud; awkward screen-reader output |
| `Loading the profile` | Extra article word with no semantic gain |
| `Please wait` | Infantilising (`Please` register banned); no subject |
| `Fetching profile` / `Retrieving profile` | Technical register (`fetch`/`retrieve` leak the data-layer verbs) |
| `Opening profile` | Implies a manual action (opening a drawer, opening a file) rather than a background load |
| `Profile loading` | Noun-first order reads like a log message |

### §3.2 What is **not** rendered as user-facing text

| Surface | Why not |
|---|---|
| Heading (`<h1>`) | Skeleton deliberately carries no heading — reserved for the real `ProfileHero` to own. A skeleton `<h1>` would create a heading the user hears announced, then *changes* when real content mounts, causing AT to re-announce. |
| Subline / explanatory copy | Same reasoning — nothing semantically stable to announce; the skeleton shape itself communicates "content is loading". |
| CTA / button | Nothing to act on at this stage; Cancel is handled by the browser back button. |
| Visible "Loading..." text | Banned visually (§4); would violate the skeleton-mirror principle (§2.1) by adding unpredictable text height. |
| `sr-only` child text duplicating the `aria-label` | Would cause double-announce — AT would speak the `aria-label` on the live region *and* the `sr-only` text as normal content. One source of truth wins. |
| Progress percentage | Out of scope at v1 (§1.3 — no byte-level progress data). |
| Time estimate ("This usually takes a few seconds…") | Over-promises; on fast networks it makes the load feel slower than it is. Out of scope. |

---

## §4 — Tone gates

Inherited from §B §4 with loading-specific carve-outs and additions.

### §4.1 Inherited from §B (applies here verbatim)

- No exclamation marks
- No emojis
- No `Coming soon`
- No `Sorry`, `Oops`, `Oh no`, `Uh oh`
- No `Please` + imperative
- No `TODO` / `TBD` / `FIXME`

### §4.2 Loading-specific additions

| Rule | Why it would drift the tone |
|---|---|
| **No visible `Loading…` text (with or without ellipsis)** | Unpredictable text height violates the layout-non-shift contract (§2.1); adds motion / text churn; fails reduced-motion aesthetics |
| **No cute "loading phrase"** | `Polishing the vault…` / `Fetching your family…` / `Just a moment…` / `Hold on tight…` are anxiety-inducing at best, twee at worst; banned |
| **No progress percentage / bytes indicator** | Out of scope at v1 (no data source for it); faking it is a lie |
| **No countdown** | `Almost there… 3 · 2 · 1` implies we know timing; we don't |
| **No time-estimate text** | `This usually takes a few seconds` over-promises / makes fast loads feel slow |
| **No animated text ticker** | `Loading.` → `Loading..` → `Loading...` is motion-triggering; skeleton pulse is sufficient motion |
| **No error copy leaking into loading** | "Still loading…", "This is taking longer than expected" — v1 doesn't disambiguate slow-load from failed-load; that'd be its own feature (§5.3) |

### §4.3 The `Loading…` carve-out clarification

`Loading…` (with terminal ellipsis U+2026) is **banned in visible text on every chrome state of the profile-detail page**. It is:

- Banned in §B (not-found) — banned in the shipped DOM (not applicable; no loading text there)
- Banned in §C (error) — banned in the shipped DOM (same)
- Banned in §D (this doc) — **not present in the shipped DOM**; the `aria-label` uses `Loading profile` without ellipsis (§3.1)

Some earlier PD-855 inventory notes tentatively carved out `sr-only` as a permitted home for `Loading…`. **That carve-out is retracted.** The shipped implementation uses `aria-label` (not `sr-only`) and drops the ellipsis, which is cleaner. §F will codify the rule as **"`Loading…` is banned across all profile-detail chrome; `aria-label='Loading profile'` is the only permitted loading announcement and it is ellipsis-free."**

### §4.4 Required on this screen

- **Present-progressive** verb in the `aria-label` (`Loading`, not `Loaded`, not `Load`)
- **Subject-named** (`profile`, not zero-noun)
- **Single source of truth** — the string lives in the `aria-label` attribute on the `role="status"` div. No separate constant at v1 (it's the only user-affecting string in the file); if `loading.tsx` grows any additional strings in the future, they move to a `LOADING_COPY` `as const` object.

---

## §5 — Interaction contract

### §5.1 No interactive elements

The screen contains zero interactive elements:

- No buttons
- No links
- No form inputs
- No focusable elements at all (skeletons are `<div>`s with no `tabindex`)

Tab order on this screen goes directly from the protected-layout topnav to the browser chrome. This is deliberate: nothing on the screen is keyboard-actionable, so nothing should receive focus.

### §5.2 No Cancel affordance

The user's Cancel path is the browser's back button (or the protected-layout topnav's other links). Next.js App Router handles mid-navigation aborts natively — if the user back-navigates while loading, the framework aborts the pending server-component resolution and unmounts this screen without any explicit teardown.

### §5.3 No slow-load handling at v1

If the server takes unusually long, this screen stays rendered. There is:

- No "This is taking longer than expected" nudge
- No auto-redirect to error after N seconds
- No auto-retry

Deferred to a future observability ticket (candidate PD-903 or a dedicated story). Rationale for not building it now:

- v1 p99 loading time with mock API is < 500 ms; slow-load is a backend-era problem.
- Adding a slow-load banner requires owning its own copy (and thus its own microcopy spec); out of scope for PD-855.
- Auto-timeout-to-error has its own UX pitfalls (user watching a retry cascade); designing it properly needs real data.

### §5.4 Zero telemetry

The loading screen fires zero analytics events. Reasoning (same shape as §B, §C):

- Loading is not a user action; it's framework state.
- The signal we'd want — "how long does `getProfileById` typically take?" — is better captured at the resolver level (server-side timing), not at the screen render.
- Keeping the loading screen analytics-quiet prevents action-ID noise during happy-path telemetry audits.

### §5.5 Transition behaviour

When `page.tsx` resolves and streams:

- `loading.tsx` unmounts cleanly (no explicit transition animation at v1; React reconciles atomically)
- `ProfileDetailShell` mounts with the real `<main>` landmark
- Screen readers announce the route-change as normal; the transient `role="status"` region is no longer present to re-announce
- No layout shift (if §2's shape-mirror contract holds)

---

## §6 — Accessibility

### §6.1 Live-region role (exclusive to this screen)

The outer container carries `role="status"`. This is the **only** live-region role on any profile-detail page state. §B and §C explicitly do not use `role="status"` or `role="alert"` (their `<h1>` + route-change announcement is sufficient for static error screens). §D owns the only live region.

Implicit ARIA attributes from `role="status"` per the WAI-ARIA 1.2 spec:

| Attribute | Default value | Implication |
|---|---|---|
| `aria-live` | `polite` | AT queues the announcement; does not interrupt the user |
| `aria-atomic` | `true` | AT reads the entire region when it changes (but this region is static, so the announcement fires on mount only) |

**Explicit `aria-live="polite"` is not required** because `role="status"` implies it. Adding both is allowed but noisy; the shipped file correctly uses only the role.

### §6.2 Why `aria-label`, not `sr-only` text

Two valid patterns exist for naming a live region:

1. **`aria-label` on the region** (the shipped approach)
2. **`sr-only` child text inside the region**

They are **mutually exclusive** — using both causes the announcement to double-fire in some AT/browser combinations.

The shipped approach is preferred here because:

- The live region has no visible text of its own (the skeletons are `aria-hidden` decoration); `aria-label` is the natural carrier of the region's accessible name.
- `aria-label` doesn't occupy DOM space — a zero-height `<span class="sr-only">Loading profile</span>` inside the first skeleton would need its own layout-non-shift accommodation.
- `sr-only` patterns are more fragile — a stray CSS reset can inadvertently unhide the text, causing visible flashes.

### §6.3 Skeleton descendants

The `<Skeleton>` primitives inside the container are **decorative**. They carry no `role` or `aria-label`, do not receive focus, and are effectively `aria-hidden` by virtue of having no accessible name or role. AT treats them as "presentational div".

This is correct — enumerating every skeleton rectangle as an announced element would spam the AT. The single `aria-label="Loading profile"` on the region is the only announcement.

### §6.4 Heading hierarchy

**No headings.** The skeleton does not render any `<h1>`/`<h2>`/`<h3>`. Adding one would:

- Create a transient entry in the page's heading outline that disappears when the shell mounts (causing some AT to re-navigate headings list)
- Require explaining the semantic value of `<h1>Loading profile</h1>` to screen-reader users (there is none — `role="status"` already communicates the state)

### §6.5 Focus management

No focus changes. The screen does not `.focus()` anything on mount. When the shell mounts, focus management on the newly-rendered content is handled by the protected-layout's route-change behaviour (focus sinks to the top of the new `<main>`).

### §6.6 Reduced motion

Users with `prefers-reduced-motion: reduce`:

- See **static** skeleton rectangles (no pulse animation)
- Still receive the `Loading profile` AT announcement
- Still benefit from the layout-non-shift behaviour

The `<Skeleton>` primitive honours the reduced-motion media query at its component level.

### §6.7 High contrast and forced-colors modes

Skeletons must remain visible in Windows High Contrast / forced-colors mode. The shipped `<Skeleton>` primitive uses `bg-muted` which resolves to a forced-colors-palette-compatible token. PD-856 gate L11 verifies this.

---

## §7 — Acceptance gate

PD-856 (cross-device QA) will verify the following. These are the minimum must-pass checks.

| # | Scope | Must hold | How to verify |
|---|---|---|---|
| L1 | **Trigger — route navigation** | Visiting `/family-vault/<validId>` from `/family-vault` triggers loading UI before the shell mounts. | Network throttle to Slow 3G; click a profile card; confirm skeleton renders before real content. |
| L2 | **Verbatim announcement** | `role="status"` element carries `aria-label="Loading profile"` exactly. No alternate forms (`Loading…`, `Loading the profile`, etc.). | Inspect outer div attributes; string must match Appendix A exactly. |
| L3 | **Single live region** | Exactly one element with `role="status"` on the page; no `role="alert"` anywhere. | `document.querySelectorAll('[role="status"]').length === 1`; `[role="alert"]` count === 0. |
| L4 | **No visible text** | Rendered DOM contains zero user-visible loading text (no `Loading…`, no cute phrases, no countdowns, no percentages). | Grep rendered DOM text content for banned strings; all counts must be 0. |
| L5 | **Shape parity with shell** | Skeleton uses `max-w-6xl` (matches `ProfileDetailShell`). Loaded shell mounts at identical max-width. | DOM inspection; visual diff skeleton vs. loaded shell on a wide viewport. |
| L6 | **Layout non-shift (CLS)** | Transition from skeleton to loaded shell causes no layout shift — breadcrumb, hero, and section boundaries land in the same pixel coordinates. | Chrome DevTools Performance → CLS measurement during the transition must be 0. |
| L7 | **Four section skeletons** | Skeleton renders exactly 4 dashed-border section placeholders, matching the v1 `SECTION_REGISTRY` length. | DOM: count of `Card` with `border-dashed` === 4. |
| L8 | **Hero skeleton not dashed** | Hero skeleton uses the default Card border (not `border-dashed`). | DOM inspection of the first Card. |
| L9 | **Screen reader announcement on mount** | When the screen mounts, AT reads "Loading profile" once via the `role="status"` live region. | Manual NVDA / VoiceOver / JAWS walk-through. |
| L10 | **No double-announcement** | AT does not re-read "Loading profile" when the shell unmounts or on any re-render. | Manual AT walk-through with verbose output logged. |
| L11 | **Forced-colors / high contrast** | Skeletons remain visible under Windows High Contrast and Firefox forced-colors. | Simulate via DevTools emulation → Rendering → Forced colors. |
| L12 | **Reduced motion** | With `prefers-reduced-motion: reduce`, skeletons render as static (no pulse). | DevTools emulation → CSS media features → prefers-reduced-motion reduce. |
| L13 | **No focusable elements** | Tab from top of page lands directly in protected-layout topnav, then jumps to browser chrome — nothing in loading UI is focusable. | Keyboard-only walk-through. |
| L14 | **No banned strings** | No visible `Loading…`, `Please wait`, `Almost there`, `Fetching`, `Retrieving`, `Polishing the vault`, etc. | DOM-text grep per §4. |
| L15 | **Ellipsis ban** | No `…` (U+2026) or `...` (three dots) character sequences anywhere in rendered text or attributes. | Grep rendered HTML including attribute values. |
| L16 | **`aria-label` ellipsis-free** | `aria-label` on the live region does not contain an ellipsis. | Attribute inspection. |
| L17 | **Transition duration (happy path)** | With `NEXT_PUBLIC_USE_MOCK_API=true`, the loading screen unmounts within 500 ms on local dev. (Ceiling, not floor — faster is fine; this flags a regression if mock resolution slows.) | DevTools Performance → measure time from navigation start to shell mount. |
| L18 | **No telemetry fires** | No `[hero-action]` console breadcrumbs emit on mount or unmount. | DevTools Console; zero new breadcrumb lines during loading → loaded. |
| L19 | **No landmark duplication** | The skeleton root is a `<div>`, not a `<main>`. When the shell mounts, exactly one `<main>` exists; during the transient loading state, zero `<main>` elements are inside the `(protected)` content area. | Pre/during/post DOM inspection. |
| L20 | **Section skeleton match** | If `SECTION_REGISTRY` changes from 4 to N entries, the skeleton's `Array.from({ length: 4 })` must be updated to `length: N`. Drift is a maintenance bug. | Compare `SECTION_REGISTRY.length` against the skeleton's `Array.from` length constant; must be equal. |

PD-856 may add scenarios (device matrix, AT-combo matrix, slow-network simulation); the gates above are the minimum contract.

---

## Appendix A — Verbatim copy table

The canonical source. `loading.tsx` must match this exactly. Drift is the PD-856 L2 regression target.

| Key | Value | Rendered as | Encoding notes |
|---|---|---|---|
| `aria-label` on `role="status"` | `Loading profile` | HTML attribute on the outer `<div>` | Plain ASCII; no trailing ellipsis, no period, no article, no emoji |
| (no visible text) | — | — | Screen must render zero user-visible loading strings (§3.2) |
| (no `sr-only` text) | — | — | Explicitly excluded; `aria-label` is the single announcement source |

---

## Appendix B — Retirement note (PD-864 §6 supersession)

The following PD-864 §6 row is **retired** by this document:

| PD-864 §6 row | PD-855 §D successor | Status |
|---|---|---|
| `loading.label` | §3.1 | Retired; text unchanged |

PD-864 §6 did not provisionally ratify any other strings for the loading state (no heading, no subline, no CTA, no sr-only text were ever proposed). No further retirements from this document.

---

## Appendix C — Cross-state chrome microcopy index (seeds §F)

Cumulative reference across §B, §C, §D for reviewers and for §F's consolidation pass. Not authoritative on its own — defers to each scoped spec for full rationale.

| Dimension | §B Not-found | §C Error | §D Loading |
|---|---|---|---|
| Component kind | Server | Client (`"use client"`) | Server |
| Visible text? | Yes (heading + subline + CTA) | Yes (heading + subline + 2 CTAs) | **No** |
| AT-only text? | No (all text is visible) | No | **Yes** (`aria-label`) |
| Root element | `<main>` | `<main>` | **`<div>`** |
| Max-width | `max-w-2xl` (narrow incident) | `max-w-2xl` (narrow incident) | **`max-w-6xl`** (shape mirror) |
| Breadcrumb | Yes (2 crumbs) | Yes (2 crumbs) | Skeleton only (no text) |
| Heading text | `Profile not found` | `We couldn't load this profile` | — (no heading) |
| Terminal breadcrumb | `Profile not found` (verbatim-echo of heading) | `Profile error` (compressed-echo of heading) | — |
| Breadcrumb-echo rule | Verbatim (≤3 words) | Compressed (`Profile <state>`) | n/a (no breadcrumb text) |
| CTAs | 1 primary (vault) | 2 (retry primary + vault outline) | 0 |
| Live-region role | None | None | **`role="status"`** (only on the page) |
| Dev observability | None | `console.error("[profile-detail] segment error")` | None |
| User-facing telemetry | Zero | Zero | Zero |
| `Loading…` ban applies | Yes | Yes | Yes (and no carve-outs for `sr-only`) |
| Curly apostrophe strings | Yes (`couldn't` in subline) | Yes (`couldn't` in heading) | None |
| Reduced-motion behaviour | Static (no animation) | Static (no animation) | Skeletons static when reduced-motion on; animated otherwise |
| Typical duration | Persistent until navigation | Persistent until retry / navigation | Transient (< 500 ms target) |

This table is the seed for §F's consolidated rules. §E (section stubs) will add a fourth column; §F ratifies the whole.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-855 §D | Initial publication. Ratified PD-864 §6's `loading.label` (`Loading profile`) verbatim with rationale (§3.1 — present-progressive + subject-named + ellipsis-free + article-free + 7 rejected alternatives). Documented skeleton-based surface shape (§2 — full shape mirror of `ProfileDetailShell` at `max-w-6xl`, NOT narrow incident frame) with explicit divergence justification vs §B/§C, including layout-non-shift (CLS=0) contract, 4-section hardcode tied to `SECTION_REGISTRY`, dashed-border tone carry-over from `SectionStub`, and hero-not-dashed rule. Section §3.2 enumerates what is NOT rendered (no heading, no subline, no CTA, no visible `Loading…`, no `sr-only` duplicate text — with AT double-announce explanation, no progress %, no time estimate). Tone gates (§4) inherited verbatim from §B plus loading-specific additions (no visible `Loading…`, no cute phrases, no progress %, no countdown, no animated text ticker, no slow-load copy) and explicit retraction of the earlier `sr-only` carve-out for `Loading…` — the shipped `aria-label` pattern is now the ratified single source of announcement. Interaction contract (§5 — zero interactive elements, zero Tab-reachable elements, no Cancel affordance rationale, no slow-load handling at v1 with deferral, zero telemetry with rationale, transition behaviour on `page.tsx` resolve). Accessibility (§6 — `role="status"` is the exclusive live region on the profile-detail page with implicit `aria-live="polite"`/`aria-atomic="true"`, `aria-label` vs `sr-only` choice rationale with double-announce warning, decorative skeleton descendants, no heading hierarchy rationale, no focus management, reduced-motion handling, forced-colors compatibility). 20-point acceptance gate (§7 — L1–L20) covering trigger, verbatim announcement, single live region, no visible text, shape parity, CLS=0 contract, section skeleton count tied to registry length, AT announcement count, forced-colors and reduced-motion behaviour, keyboard non-focusability, ellipsis ban, 500 ms transition-duration ceiling, zero telemetry, no landmark duplication. Appendix A is the verbatim copy table (1 row + 2 explicit exclusions) PD-856 consumes as the drift-catcher. Appendix B retires PD-864 §6's `loading.label`. **Appendix C is the cumulative cross-state chrome microcopy index** seeded here across §B/§C/§D for §F's consolidation pass. Source-file impact: none — shipped `loading.tsx` matches the spec as-ratified. |
