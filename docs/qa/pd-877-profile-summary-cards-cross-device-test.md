# PD-877 — Profile Context Summary Cards Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-875 — Build Profile Context Summary Cards](https://glonextech.atlassian.net/browse/PD-875) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-877 — Test Profile Context Summary Cards Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-877)
> **Sibling subtasks already shipped under PD-875:** [PD-876 — Write Microcopy and Guidance for Profile Context Summary Cards](https://glonextech.atlassian.net/browse/PD-876) (verbatim copy table + per-card spec + tone rules + acceptance gates) · [PD-3267 — Implement Profile Context Summary Cards UI](https://glonextech.atlassian.net/browse/PD-3267) (component + microcopy module + URL builder + relative-time formatter + telemetry extension + page composition).
> **Downstream:** [PD-878 — Document Profile Context Summary Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-878) consumes this plan as the verified-contract reference.
>
> **Artefact under test:**
> - The summary-cards surface in `src/components/profile-detail/ProfileSummaryCards.tsx` — a `"use client"` component that renders one `<section aria-labelledby="profile-summary-heading">` containing a visually-hidden `<h2>` and a 5-column responsive grid of summary cards (`Documents`, `Recent activity`, `Active medications`, `Linked providers`, `Pending requests`), plus a single shared `<div role="status">` slot for inline stub messages. Composed into `<main>` between the Profile Hero (PD-869 subtree) and the section stack (PD-864 ADR-3) by `src/app/(protected)/family-vault/[profileId]/page.tsx`.
> - The microcopy constant in `src/components/profile-detail/profile-summary-copy.ts` — `PROFILE_SUMMARY_COPY` verbatim from PD-876 Appendix B + a re-export of the `interpolate(template, vars)` helper from `profile-hero-copy.ts` for `{firstName}` / `{count}` / `{date}` / `{n}` substitution.
> - The relative-time formatters in `src/components/profile-detail/format-relative-time.ts` — `formatRelativeTime(updatedAt, isNewlyCreated, now?)` and `formatLastUpdatedDate(updatedAt)`, with all defensive guards from PD-876 §3.3 (unparseable / future-dated `updatedAt` → `Today`; `isNewlyCreated === true` → `Just created` short-circuit).
> - The per-profile navigation builder in `src/components/profile-detail/profile-summary-handlers.ts` — `buildSummaryHrefs(profile)` that appends `?profileId={id}&profileName={firstName}` (URLSearchParams-encoded) to each navigating destination (`documents` → `/uploads`, `activity` → `/timeline`, `requests` → `/requests`).
> - The telemetry-seam extension in `src/lib/profile-detail/hero-telemetry.ts` — `SUMMARY_CARD_ACTION_IDS` (the closed-enum sibling to `HERO_ACTION_IDS`, five events) and the widened `trackHeroAction(action, context)` signature accepting the `ProfileDetailActionId` union (`HeroActionId | SummaryCardActionId`).
> - The `updatedAt: string` field on `DetailProfile` (`src/lib/profile-detail/types.ts`) and its propagation in `src/lib/mappers/profile.ts` (`updatedAt: dto.updated_at`).
> - The mock document-count map (`MOCK_DOCUMENT_COUNTS`) inside `ProfileSummaryCards.tsx` covering the seven canonical seeds (`self: 0`, `sophia: 12`, `james: 47`, `margaret: 23`, `baby-liam: 0`, `uncle-robert: 8`, `son-ethan: 19`) plus a `?? 0` default for synthesized ids.
>
> **Design & specs:** [`docs/usability/pd-876-profile-context-summary-copy.md`](../usability/pd-876-profile-context-summary-copy.md) — §1 governing observations + already-shipped inventory + gap inventory · §2 surface-shape decision (Option B: separate row inside `<main>`, between hero and section stack) · §2.2 per-breakpoint layout (1-col mobile / 2-col tablet / 5-col desktop) · §3 the per-card spec for all 5 cards · §3.1 the three card states (Live / Live, zero / Placeholder) · §3.3 relative-time boundaries · §3.6 the navigating-placeholder exception (Pending requests) · §4 tone & language rules (extends PD-833) · §5 placeholder pattern (em-dash + shared stub-message slot) · §6 telemetry contract (Shape B chosen) · §7.1 the implementation-owner parity gate. Appendix A (extended banned strings) and Appendix B (verbatim `PROFILE_SUMMARY_COPY` constant) are the parity-truth references.
>
> **Operational reference:** [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — file inventory, request lifecycle, four-state branch table for the parent route. PD-877 inherits the local-dev runbook from §4.2 (state probes); the summary-cards-specific recipes in this doc extend it with the per-card-state interaction matrix and the relative-time boundary sweep.
>
> **Companion plans to mirror:** [`docs/qa/pd-873-profile-hero-cross-device-test.md`](./pd-873-profile-hero-cross-device-test.md) (PD-877's sibling — same shape, same template, same severity bands; the only QA plan in the project that exercises a sub-surface inside the same destination route via the same telemetry seam) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (the parent-route QA plan; PD-877 inherits its environments matrix and severity definitions). PD-877 follows PD-873's shape, adapted for a **summary surface that mixes navigating Live cards with declarative-stub Placeholder cards within a single component**. The plan's load-bearing differences from PD-873: (1) PD-873 tests an interactive cluster (5 buttons, all interactive on every shape); PD-877 tests a summary cluster where 3 of 5 cards are visually muted "deferred" treatments (Active medications, Linked providers, Pending requests) and 2 of 5 are bright Live navigating cards (Documents, Recent activity). (2) PD-873's primary AC is interaction parity (each tap goes to the right destination with the right query string); PD-877's primary AC adds **state parity** (each card renders its correct branch — Live with real data, Live-zero with the soft "Nothing recorded yet" / "Just created" copy, Placeholder with the em-dash + "Not yet tracked"). (3) PD-873's stub mechanic was a single button with its own message; PD-877's stub mechanic is **two buttons sharing one message slot** at the cluster level — a re-tap-different-card replaces the visible message rather than stacking a second one (PD-876 §5.3 contract). (4) PD-873 had no time-of-day output; PD-877's Recent activity card renders a relative-time string with six discrete boundaries (Today / 1–6 days / 1 week / 2–3 weeks / 1–11 months / over a year), each of which needs a separate verification path.

---

## 1. Purpose

Validate that the Profile Context Summary Cards surface is **state-honest, interaction-correct, telemetry-instrumented, accessible, and visually consistent** across the device / browser / assistive-tech matrix — with particular attention to:

- **Card-state-parity AC sweep** (PD-876 §3.1, §7.1 — *PD-3267 parity gate*). Each of the five cards must render its correct branch given the input fixture: **Documents** as Live (`{count}` value, `On file for {firstName}` micro-line) or Live-zero (`0` value, `Nothing recorded yet` micro-line); **Recent activity** as Live (relative-time value, `Last updated {date}` micro-line) or Live-zero (`Just created` value, `Add details to bring it to life` micro-line, when `profile.isNewlyCreated === true`); **Active medications** + **Linked providers** + **Pending requests** as Placeholder (em-dash `—` value, `Not yet tracked` micro-line). A wrong card-state branch (e.g. Documents rendering `12` for the synthesized profile, or Recent activity rendering `2 days ago` for a `baby-liam` whose `is_newly_created` is `true`) is Severity High. The em-dash is the literal U+2014 character; ASCII double-hyphen `--`, `?`, `N/A`, empty-string are all banned (PD-876 Appendix A) and any of those rendering as a placeholder value is Severity High.

- **Per-card interaction AC sweep** (PD-876 §3, §7.1). Five cards, four interaction modes: (1) **Documents** taps to `/uploads?profileId={id}&profileName={firstName}` regardless of count (live or live-zero — both navigate); (2) **Recent activity** taps to `/timeline?profileId={id}&profileName={firstName}`; (3) **Active medications** taps to render the inline 6-second stub message `Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.`; (4) **Linked providers** taps to render the inline 6-second stub `Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.`; (5) **Pending requests** is the navigating-placeholder exception — wears the muted chrome and em-dash value but still navigates to `/requests?profileId={id}&profileName={firstName}` (PD-876 §3.6 + §5.4). A Pending requests tap that fires a stub message instead of navigating is Severity High; a stub-card tap that navigates anywhere is Severity High.

- **Shared stub-message slot AC sweep** (PD-876 §5.3 — single-slot rule). Tapping Active medications then immediately tapping Linked providers (mid-window) must REPLACE the visible message (not stack a second `<div role="status">`). The page geometry must stay stable: at most one stub message is in flight; its container height is bounded by the longer of the two stub strings. Re-tapping the same stub card during the visible window must reset the timer cleanly (no stuck state, no double-render). Tapping a navigating card (Documents / Recent activity / Pending requests) while a stub message is visible must NOT clear the message — the user is leaving the page anyway, so the stub disappears with the unmount, but the message itself doesn't pre-clear (the cleanup runs on unmount per the `useEffect` return). Two stub messages visible simultaneously (a regression of the single-slot contract) is Severity High.

- **Relative-time boundaries AC sweep** (PD-876 §3.3). The Recent activity card's value must render correctly across six boundaries when `isNewlyCreated === false`: `< 1 day` → `Today`; `1–6 days` → `{n} days ago`; `7–13 days` → `1 week ago`; `14–27 days` → `{n} weeks ago` (rounded down via `Math.floor(days / 7)`); `28 days–11 months` → `{n} months ago` (`Math.floor(days / 30)`); `≥ 12 months` → `Over a year ago`. The defensive guards must hold: future-dated `updatedAt` (`now < parsedTime`) → `Today`; unparseable `updatedAt` → `Today`. The `Just created` short-circuit takes precedence over all six boundaries when `isNewlyCreated === true`. A wrong boundary (e.g. day 7 rendering `7 days ago` instead of `1 week ago`) is Severity Medium; a stack trace from the formatter is Severity Blocker.

- **Telemetry-emission AC sweep** (PD-3267 — Shape B implementation; PD-876 §6.2). Every tap on every card — including the 2 stub-card taps and the navigating-placeholder Pending requests tap — must emit a structured `[hero-action]` console breadcrumb via `trackHeroAction(...)`. The breadcrumb shape is `{ action, profileId, profileType, at }` where `action` is one of the closed-enum `SUMMARY_CARD_ACTION_IDS` (`view-documents`, `view-activity`, `view-medications-stub`, `view-providers-stub`, `view-requests`), `profileId` matches the URL segment, `profileType` matches the seeded fixture's mapped type (kebab-case domain enum, not the snake_case wire enum), and `at` is an ISO-8601 timestamp. Navigating actions (Documents, Recent activity, Pending requests) must emit *before* the browser starts navigation (so the breadcrumb is captured even when the destination loads slowly). The Pending requests tap emits `view-requests` (NOT `view-requests-stub`) — its placeholder visual is for the *count*, not the *destination*. A missing breadcrumb is Severity High; a `view-requests-stub` event from the Pending requests card is Severity Medium.

- **Placeholder pattern AC sweep** (PD-876 §5). The three placeholder cards (Active medications, Linked providers, Pending requests) must share an identical visual treatment: muted card chrome (`bg-foreground-muted/30 border-border/60`), em-dash value rendered in `text-2xl font-bold text-muted-foreground`, micro-line `Not yet tracked`. Variation by card (e.g. Active medications rendering `?` while Linked providers renders `—`) is Severity Medium — the user must be able to read all three as the same conceptual state ("not tracked yet") without learning three visual codes.

- **Pending requests navigating-placeholder exception** (PD-876 §3.6, §5.4). Pending requests is the only card where the **value treatment** (em-dash, muted chrome) and the **behaviour treatment** (real navigation) diverge. A regression in either direction is High: rendering Pending requests as a Live card with a number instead of `—` would be a fake count (Severity High); rendering Pending requests as a stub-card with no navigation would deny the user a real workflow (Severity High); rendering Pending requests with a stub message AND a navigation would be a flash-and-leave (Severity Medium). The verification: tap the card, observe (a) URL bar changes to `/requests?profileId=…&profileName=…`, (b) the `view-requests` breadcrumb fires, (c) NO `<div role="status">` appears.

- **Responsive-layout AC sweep** (PD-876 §2.2). Three breakpoints, three layouts: mobile (`< 640px`) → `grid-cols-1` (vertical stack, full-width cards, fixed order Documents → Recent activity → Active medications → Linked providers → Pending requests); tablet (`640–1024px`) → `grid-cols-2` (Documents + Recent activity on row 1; Active medications + Linked providers on row 2; Pending requests + empty cell on row 3); desktop (`≥ 1024px`) → `grid-cols-5` (all five inline). Order is fixed across all three breakpoints (PD-876 §2.2 — reordering by breakpoint would force the user to relearn the strip every time their viewport changes). The cluster sits **between** the hero card and the section stack, with `gap-lg` separating it from each — verified by the parent shell's `flex flex-col gap-lg` wrapper around the `sections` prop's children. A reflowed card order, a wrapped card on a third row at desktop, or horizontal scroll on a 320px viewport is Severity High.

- **a11y landmark + heading-hierarchy regression guard** (PD-876 §2.1; PD-864 ADR-6). The summary-cards surface contributes exactly one `<h2>` (the visually-hidden `Profile summary` landmark heading) — pushing the page's heading count from PD-868's contract of 5 (1× h1 + 4× section h2s) to **6** total. The `<section aria-labelledby="profile-summary-heading">` registers ONE new landmark in the Accessibility tree (`region: Profile summary`). The Pending requests card, being a `<Link>`, contributes a link in the focus order; the two stub cards contribute `<button>` elements. NVDA `D` (landmark navigation) should find the new `region: Profile summary` between the hero region and the section regions. NVDA `H` should find the new `<h2>` even though it's visually hidden (the `sr-only` Tailwind class clips the visual but keeps it screen-reader-readable). VoiceOver rotor → Form Controls should list the 5 cards as 3 links + 2 buttons (or 5 entries with mixed types depending on rotor settings). A 7th landmark, a missing `<h2>`, or an `<h1>` inside any card (regresses single-h1 contract) is Severity High.

- **Cluster composition into the shell's `sections` column** (PD-876 §2.1 — implementation routed via the `sections` prop's first child rather than a new shell slot, since `ProfileDetailShell.tsx` owns `<main>`). The cards appear inside the shell's `<div className="flex min-w-0 flex-col gap-lg">` (the same column that holds the registry-driven section stack), as the FIRST child. Visual: the cards sit below the hero `<section>`, separated by `gap-lg`, then `gap-lg` again to the first section. PD-877 verifies via the Accessibility tree: `region: Profile summary` should be inside `main` (sibling to `region: <display name>` from the hero), and the section regions (`region: Documents`, `region: Health timeline`, etc.) should follow `region: Profile summary` in DOM order. A cards-inside-hero or cards-after-sections ordering would mean the composition was wrong — Severity High.

- **Banned-strings sweep** (PD-876 Appendix A — extends PD-870 Appendix A which extends PD-864 §6). Across the rendered cards surface: zero occurrences of `Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Coming up`; zero occurrences of `Loading…` as a card value; zero occurrences of `0 documents`, `12 docs`, `12 files` as card values (use bare `0` / `12`); zero `Today!` or `Just now!` (no exclamations); zero `--`, `?`, `N/A`, `null`, `undefined`, empty-string as placeholder values (the em-dash `—` U+2014 is the only acceptable sentinel); zero title-case variants (`Recent Activity`, `Active Medications`, `Linked Providers`, `Pending Requests`); zero `Manage` as the first word of any card title or micro-line; zero `Click to view`, `Tap to view`, `Click here for more`. The em-dash (`—`, U+2014) is allowed AS a value (it's the placeholder sentinel) and AS a separator inside an ARIA label (`Active medications for Sophia — not yet tracked`). The interpunct (` · `, U+00B7) is NOT used in this surface — that's a hero-only convention.

- **First-name URL round-trip** (PD-3267 — `URLSearchParams` encoding contract). For a profile with a first name containing special characters, the destination URLs produced by `buildSummaryHrefs(profile)` for the three navigating cards must round-trip correctly. The synthesized profile (`Newly created profile` — contains a space) is the canonical exercise: `/uploads?profileId=<uuid>&profileName=Newly+created+profile` (URL-encoded space as `+`), and the destination's `useSearchParams().get('profileName')` recovers `Newly created profile`. Same encoding pattern as PD-872 / PD-873; PD-877 verifies the cards-side builder hasn't been hand-wired to manual string concatenation.

- **Reduced-motion baseline** (PD-876 §2.2 implicit). The cards inherit the existing `<Card>` primitive's `transition-shadow` (on `group-hover:shadow-md`). Under `prefers-reduced-motion: reduce`, the shadow lift on hover must paint identically to the no-preference baseline (no transition curve — the shadow either appears or doesn't). The stub message has no entrance animation (it's a synchronous render), so reduced-motion has no effect on it. The cards do NOT introduce any new motion of their own. A new transition appearing under reduced-motion is Severity Medium.

- **Synthesized-profile parity** (PD-3267 — the wizard's destination). Visiting `/family-vault/<random-uuid>` must render the cards row with: Documents = Live-zero (`0` value, `Nothing recorded yet` micro-line — synthesized id is not in `MOCK_DOCUMENT_COUNTS`, falls through to `0`); Recent activity = Live-zero (`Just created` value, `Add details to bring it to life` micro-line — synthesizer sets `is_newly_created: true`); Active medications + Linked providers + Pending requests = Placeholder (em-dash, `Not yet tracked`). All five cards' destination URLs / stub messages substitute the synthesizer's `firstName` (`Newly created profile` — with space) correctly. The first-name `Newly created profile` (with space) must round-trip cleanly through the URL params — same `+` encoding as PD-873 S15.

- **Timezone-stable date rendering** (PD-876 §3.3 + B.6). The Recent activity card's micro-line uses `formatLastUpdatedDate(updatedAt)` which is hardcoded to `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })`. The seeded fixtures' `updated_at = '2026-04-10T08:00:00.000Z'` must always render as `Last updated April 10, 2026` regardless of the tester's local timezone (verify by setting OS timezone to UTC-12 or UTC+14 and reloading — the date must NOT shift to April 9 or April 11). A timezone-shifted date is Severity Medium (consistent with PD-873 S2's `timeZone: 'UTC'` requirement on the hero's DOB).

- **Telemetry timing under navigation** (PD-3267 — `Link onClick` ordering, mirrors PD-873 H18). The three navigating cards (Documents, Recent activity, Pending requests) must emit their breadcrumb *before* the browser starts navigating. The two stub cards emit before the timer starts (so a tap that's chased by an immediate navigation away — e.g. tap stub then tap a section link — still captures the stub-tap event). A breadcrumb that fires post-navigation, or doesn't fire at all due to navigation clearing the console, is Severity High.

This test is explicitly **about device and browser parity** of the **summary-cards surface as it stands today** (post-PD-876 + PD-3267). It is **not** a redesign round — any new affordance the tester wants (a sixth card, a real medication count, a different placeholder character, a per-card action menu, a card-level filter) goes into a separate **"Design feedback"** tab per §7 and maps to an existing PD-875 deferred-decisions row or to PD-879+ (PART 2 data wiring).

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | The summary-cards surface is composed of one `<section aria-labelledby="profile-summary-heading">` containing a visually-hidden `<h2 id="profile-summary-heading">Profile summary</h2>` and a `<div className="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-5">` of 5 summary cards. The optional shared `<div role="status">` (the stub message slot) renders as a sibling of the grid, AFTER it in DOM order, INSIDE the same `<section>` | `ProfileSummaryCards.tsx` JSX render |
| C2 | The cluster is composed into the page via the `sections` prop of `ProfileDetailShell`, as the first child of a fragment that also contains the registry-driven sections. The cards therefore live inside the shell's `<div className="flex min-w-0 flex-col gap-lg">` column, immediately below the hero `<section>` and immediately above the first section's `<section>` | `page.tsx` `sections` prop fragment |
| C3 | The Documents card's value branches on `MOCK_DOCUMENT_COUNTS[profile.id] ?? 0`. When `count === 0`, micro-line is `Nothing recorded yet` and ARIA is `Add the first document for {firstName}`. When `count > 0`, micro-line is `On file for {firstName}` and ARIA is `View {count} documents on file for {firstName}` | `ProfileSummaryCards.tsx` `resolveDocuments` + per-card render |
| C4 | The Recent activity card's value branches on `profile.isNewlyCreated`. When `true`, value is `Just created`, micro-line is `Add details to bring it to life`, ARIA is `Add details for {firstName}`. When `false`, value is `formatRelativeTime(profile.updatedAt, false)`, micro-line is `Last updated {formatLastUpdatedDate(profile.updatedAt)}`, ARIA is `View recent activity for {firstName}, last updated {date}` | `ProfileSummaryCards.tsx` `resolveRecentActivity` + per-card render |
| C5 | The Active medications card always renders Placeholder: value `—` (U+2014), micro-line `Not yet tracked`, ARIA `Active medications for {firstName} — not yet tracked`. Tap fires `view-medications-stub` then reveals the shared stub message: `Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.` | `ProfileSummaryCards.tsx` Card 3 render + `handleStubTap('view-medications-stub')` |
| C6 | The Linked providers card always renders Placeholder: value `—`, micro-line `Not yet tracked`, ARIA `Linked providers for {firstName} — not yet tracked`. Tap fires `view-providers-stub` then reveals the shared stub message: `Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.` | `ProfileSummaryCards.tsx` Card 4 render + `handleStubTap('view-providers-stub')` |
| C7 | The Pending requests card renders Placeholder visual (em-dash + muted chrome) AND navigates: value `—`, micro-line `Not yet tracked`, ARIA `Pending requests for {firstName} — not yet tracked`. Tap fires `view-requests` (NOT `view-requests-stub`) and navigates to `/requests?profileId={id}&profileName={firstName}` | `ProfileSummaryCards.tsx` Card 5 render via `NavigatingCard` with `variant="placeholder"` |
| C8 | The relative-time formatter (`formatRelativeTime(updatedAt, isNewlyCreated, now)`) returns `Just created` when `isNewlyCreated === true` (short-circuit). Otherwise: `< 1 day` → `Today`; `1–6 days` → `{n} days ago` via `Math.floor(diffMs / MS_PER_DAY)`; `7–13 days` → `1 week ago`; `14–27 days` → `{n} weeks ago` via `Math.floor(days / 7)`; `28 days–11 months` → `{n} months ago` via `Math.floor(days / 30)`; `≥ 12 months` → `Over a year ago` | `format-relative-time.ts` `formatRelativeTime` |
| C9 | The relative-time formatter is defensive: unparseable `updatedAt` → `Today`; future-dated `updatedAt` (clock drift, `parsedTime > now`) → `Today` (`diffMs < MS_PER_DAY` is true for negative diffMs too) | `format-relative-time.ts` defensive branches |
| C10 | The absolute-date formatter (`formatLastUpdatedDate(updatedAt)`) uses `Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })`. Returns the empty string on parse failure. The seeded `2026-04-10T08:00:00.000Z` always renders as `April 10, 2026` regardless of the tester's local timezone | `format-relative-time.ts` `formatLastUpdatedDate` |
| C11 | The Documents card's value renders as `String(count)` — bare integer, no commas (PD-876 §4.2: `12` not `12 docs`, `0` not `0 documents`) | `ProfileSummaryCards.tsx` `String(documents.count)` |
| C12 | The placeholder value is the literal em-dash character (U+2014, `—`). NOT `&mdash;` (HTML entity), NOT `--` (ASCII double-hyphen), NOT `…`, NOT `?`, NOT `N/A`, NOT empty | `PROFILE_SUMMARY_COPY.cards.{activeMedications,linkedProviders,pendingRequests}.placeholderValue` |
| C13 | The 5 cards render in a fixed DOM order across all three breakpoints: Documents → Recent activity → Active medications → Linked providers → Pending requests. The order is encoded in JSX source; reordering it requires editing `ProfileSummaryCards.tsx` | `ProfileSummaryCards.tsx` JSX render order |
| C14 | Mobile layout (viewport `< 640px`): `grid-cols-1`. All five cards stack vertically, each full-width | Tailwind `grid-cols-1` (default) |
| C15 | Tablet layout (viewport `≥ 640px and < 1024px`): `grid-cols-2`. Row 1: Documents + Recent activity. Row 2: Active medications + Linked providers. Row 3: Pending requests (+ implicit empty cell) | `sm:grid-cols-2` |
| C16 | Desktop layout (viewport `≥ 1024px`): `grid-cols-5`. All five cards inline, each occupying one column | `lg:grid-cols-5` |
| C17 | Each navigating card (Documents, Recent activity, Pending requests) wraps a `<Link>` in a `<Card>`. The `<Link>` carries `prefetch={false}` (mirrors `ProfileHeroQuickActions.tsx`'s pattern) and an `aria-label` interpolated from the card's `ariaTemplate*` | `ProfileSummaryCards.tsx` `NavigatingCard` |
| C18 | Each stub card (Active medications, Linked providers) renders as a `<button type="button">` inside a `<Card>`. Tapping fires `handleStubTap(<event>)` which: (a) emits the telemetry breadcrumb via `emit(action)`, (b) clears any outstanding stub timer (`clearTimeout(stubTimerRef.current)`), (c) sets `activeStub` to the new id, (d) starts a fresh 6000 ms `setTimeout` that sets `activeStub` back to `null` | `ProfileSummaryCards.tsx` `StubCard` + `handleStubTap` |
| C19 | The shared stub-message slot renders as `<div role="status" className="rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">{stubMessage}</div>` ONLY when `activeStub` is non-null. The rendered text branches on the active id: `view-medications-stub` → `interpolate(medsCopy.stubMessage, { firstName })`; `view-providers-stub` → `interpolate(providersCopy.stubMessage, { firstName })`. The slot is rendered AFTER the grid, INSIDE the same `<section>` | `ProfileSummaryCards.tsx` stub render |
| C20 | The single-slot rule: only ONE `<div role="status">` exists at any moment. Tapping a different stub card mid-window calls `clearTimeout` on the existing timer, sets `activeStub` to the new id (replacing the message text), and starts a fresh 6000 ms timer. The DOM never contains two `<div role="status">` elements simultaneously from this surface | `ProfileSummaryCards.tsx` `handleStubTap` (single `activeStub` state) |
| C21 | Re-tapping the SAME stub card mid-window clears the existing timer and starts a fresh 6000 ms timer. The message text doesn't change (already showing the same stub); only the timer extends | `ProfileSummaryCards.tsx` `handleStubTap` (`clearTimeout` always runs first) |
| C22 | On unmount (e.g. navigating away from the profile), the `useEffect` cleanup runs `clearTimeout(stubTimerRef.current)` so no orphan timer fires after the component is gone | `ProfileSummaryCards.tsx` `useEffect` cleanup |
| C23 | Destination URLs are built by `buildSummaryHrefs(profile)`: `documents` → `/uploads?profileId={id}&profileName={firstName}`; `activity` → `/timeline?profileId={id}&profileName={firstName}`; `requests` → `/requests?profileId={id}&profileName={firstName}`. Encoding via `URLSearchParams` so `&`, `?`, `=`, spaces, unicode round-trip cleanly | `profile-summary-handlers.ts` `buildSummaryHrefs` |
| C24 | Every action handler emits a `[hero-action]` console breadcrumb via `trackHeroAction(action, { profileId, profileType })`. Same payload shape, same `at` ISO timestamp, same domain-enum `profileType` (kebab-case) as the hero events from PD-873 H16 | `hero-telemetry.ts` `trackHeroAction` (widened to accept `ProfileDetailActionId`) |
| C25 | The closed enum `SUMMARY_CARD_ACTION_IDS` defines exactly 5 events: `view-documents`, `view-activity`, `view-medications-stub`, `view-providers-stub`, `view-requests`. The `*-stub` suffix marks events whose tap does NOT navigate (Active medications, Linked providers); the bare ids mark events whose tap DOES navigate (Documents, Recent activity, Pending requests). The `view-requests` event is bare (no `-stub` suffix) even though the card wears the placeholder visual treatment — because the card navigates | `hero-telemetry.ts` `SUMMARY_CARD_ACTION_IDS` |
| C26 | Navigating actions emit telemetry on `Link onClick` *before* the browser starts navigating. Stub-card actions emit before the timer logic runs. Same emit-before-side-effect ordering as PD-873 H18 | `ProfileSummaryCards.tsx` per-card `onTap` handlers |
| C27 | The card titles rendered to the user match `PROFILE_SUMMARY_COPY.cards.<X>.title` exactly: `Documents`, `Recent activity`, `Active medications`, `Linked providers`, `Pending requests`. All sentence case (per PD-876 §4.1), no terminal punctuation, 1–2 words each (`Documents` is 1; the other 4 are 2) | `profile-summary-copy.ts` `cards.<X>.title` |
| C28 | The card ARIA labels rendered for screen readers match `interpolate(PROFILE_SUMMARY_COPY.cards.<X>.ariaTemplate*, { firstName, count, date })`. Examples for `Sophia`: `View 12 documents on file for Sophia`, `View recent activity for Sophia, last updated April 10, 2026`, `Active medications for Sophia — not yet tracked`, `Linked providers for Sophia — not yet tracked`, `Pending requests for Sophia — not yet tracked` | `profile-summary-copy.ts` `ariaTemplate*` + `interpolate()` |
| C29 | The summary section's outer wrapper is `<section aria-labelledby="profile-summary-heading">`. Inside it, exactly one `<h2 id="profile-summary-heading" className="sr-only">Profile summary</h2>`. The `sr-only` Tailwind class clips the visual rendering (width: 1px, height: 1px, overflow: hidden) but keeps the heading screen-reader-readable | `ProfileSummaryCards.tsx` `<section>` + `<h2>` |
| C30 | Heading hierarchy on the page: 1× `<h1>` (display name from the hero) + 1× `<h2>` (visually-hidden Profile summary) + 4× `<h2>` (one per registry section). Total = 6 headings on success. The order in DOM: h1 first, then the visually-hidden h2 (PD-877's contribution), then 4× section h2s. NVDA `H` finds 6 headings; rotor → Headings shows 6 | `ProfileSummaryCards.tsx` `<h2>` + inherited from PD-868 / PD-873 |
| C31 | Keyboard reachability on the cards: Tab order from the end of the hero's Edit-profile button is Documents card → Recent activity card → Active medications card → Linked providers card → Pending requests card → (then the first section's content if focusable). Five new focusable elements added to the page's tab order. Three are `<a>` (Documents, Recent activity, Pending requests); two are `<button>` (Active medications, Linked providers) | `ProfileSummaryCards.tsx` JSX render order; `Link` and `button` elements |
| C32 | Touch targets: each card is a single tappable element (`<Link>` wrapping the whole card, or `<button>` wrapping the whole card). The minimum tap target is `min-h-[44px]` set on the wrapper element. The card's natural height (driven by icon + value + micro-line stack) exceeds 44px on every breakpoint; the explicit floor catches the regression case if a card's content is ever shrunk | `ProfileSummaryCards.tsx` `NavigatingCard` / `StubCard` `min-h-[44px]` |
| C33 | The destination URL's `profileName` parameter must round-trip exactly. For a profile with `firstName: "Newly created profile"` (the synthesized fallback's first name with a space), navigating to Documents produces `/uploads?profileId=<uuid>&profileName=Newly+created+profile` (URL-encoded space as `+`). The destination's `useSearchParams().get('profileName')` recovers `Newly created profile` (the `+` decodes back to a space) | `profile-summary-handlers.ts` `buildSummaryHrefs` (`URLSearchParams` automatic encoding) |
| C34 | The synthesized-profile path: visiting `/family-vault/<random-uuid>` renders the cards row with: Documents card = Live-zero (count 0 from `MOCK_DOCUMENT_COUNTS[?] ?? 0`); Recent activity card = Live-zero (`Just created` value because synthesizer sets `is_newly_created: true`); 3 placeholder cards unchanged. All five cards' destination URLs / stub messages use the synthesized profile's first name (`Newly created profile`) | `synthesizeProfileDto`; `buildSummaryHrefs` round-trip; `resolveDocuments` / `resolveRecentActivity` branches |
| C35 | Reduced-motion respect: under `prefers-reduced-motion: reduce`, the `<Card>`'s `transition-shadow` on `group-hover:shadow-md` should suppress the easing curve (the existing primitive's reduce-motion handling, NOT a new branch in the cards component). The cards introduce no new motion of their own. Hovering a card under reduced-motion must NOT animate the shadow lift | `ui/Card.tsx` (existing primitive) |

### PD-875 parent AC mapping

| PD-875 AC bullet | How this test validates it |
|---|---|
| *"Profile summary section visually complete."* | S1 (cluster render across all shapes) + S2 (per-card-state branches across the 8 fixture shapes) + S3 (per-breakpoint layout sweep) + S4 (placeholder uniformity) + S5 (Documents live and live-zero) + S6 (Recent activity live and live-zero, all 6 boundaries) — together verify the surface reads as "finished" without faking data the project doesn't have. |
| *"Cards may include: total documents, recent activity, active medications placeholder, linked providers placeholder, pending requests placeholder."* | S2 (5 cards present per fixture shape) + S5 / S6 (live cards' content) + S7 (placeholder cards' content + stub mechanics) + S8 (Pending requests navigating-placeholder exception) — together verify all five cards are present and behave per PD-876 §3. |
| *"Cards are accessible across input modalities."* (implicit from PD-851 ADR-6 inheritance) | S9 (heading hierarchy + keyboard reachability) + S10 (landmark + visually-hidden h2) + S11 (screen-reader announcement matrix per AT) + S12 (touch-target audit) — together exercise the four AT/input-modality combos. |

---

## 2. Device / Browser matrix

**Target coverage (P0 = must test; P1 = should test; P2 = nice-to-have):**

| Class | Device / OS | Browser | Priority |
|---|---|---|---|
| Desktop | Windows 10/11 | Chrome (latest) | **P0** |
| Desktop | Windows 10/11 | Edge (latest) | **P0** |
| Desktop | Windows 10/11 | Firefox (latest) | P1 |
| Desktop | macOS 14+ | Safari (latest) | **P0** |
| Desktop | macOS 14+ | Chrome (latest) | P1 |
| Mobile | iOS 17+ iPhone | Safari | **P0** |
| Mobile | iOS 17+ iPhone | Chrome (uses WebKit) | P1 |
| Mobile | Android 13+ | Chrome | **P0** |
| Mobile | Android 13+ | Samsung Internet | P2 |
| Tablet | iPad (iOS 17+) | Safari — **portrait + landscape** | **P0** |
| Tablet | Android tablet | Chrome | P2 |

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1/P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

> **Why iPad portrait + landscape is P0 and split** (same rationale as PD-873, different breakpoint relevance): the cards grid switches layout at exactly the `sm` (640px) and `lg` (1024px) breakpoints. iPad portrait at 768px sits in the `sm` band (renders the 2-column tablet layout: Documents + Recent activity on row 1, Active medications + Linked providers on row 2, Pending requests + empty cell on row 3). iPad landscape at 1024px sits at the boundary of the `lg` band (renders the 5-column desktop layout: all five cards inline). PD-877 verifies both layouts on the same physical device by rotating — a unique opportunity to catch layout-regression bugs that only surface at the `lg` boundary.
>
> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-873): five cards in a vertical stack on a 360px viewport must each be at least 44px tall (touch target floor — explicit `min-h-[44px]` per C32). The natural height of each card (icon row + 2xl value + micro-line, ~80–96px) easily clears the floor; the regression case is a CSS reset that collapses the card padding. PD-877 verifies via DevTools computed-style audit (`getBoundingClientRect().height >= 44` per card). The full vertical stack of 5 cards plus the page chrome plus the hero must NOT introduce horizontal scroll (verify by sweeping the document at 320px width).
>
> **Why Edge is P0 alongside Chrome on Windows** (consistency with PD-873): Edge ships with the same Chromium engine but its em-dash rendering at the muted-foreground colour stop can differ subtly from Chrome's at sub-pixel precision. The placeholder cards' `—` (U+2014) at `text-2xl font-bold text-muted-foreground` should look identical across both browsers; a font-fallback regression that renders the em-dash as a thin hyphen-width glyph is a Severity Medium finding (not blocking, but a polish ticket).
>
> **Why Firefox is P1 not P0** (asymmetric with PD-873): Firefox's `URLSearchParams` encoding for spaces uses `+` rather than `%20` — a quirk that's irrelevant in Chrome / Edge / Safari URL bars but relevant when copy-pasting a destination URL produced by `buildSummaryHrefs`. PD-877 includes a Firefox-specific check in S8 to confirm the Pending-requests destination still round-trips correctly (parity with PD-873 S5).

### Assistive-tech matrix (the screen-reader test-of-record — see S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The 5-card cluster's tablet layout (2-column, 3 rows) is the load-bearing responsive test for this ticket** (different from PD-873, whose responsive risk was the 6-column tablet layout with 50/50 + 33/33/33 splits). Resize Chrome DevTools to exactly 768px (the `sm` breakpoint) and confirm the cluster rearranges from vstack to the 2+2+1 layout. Rotate iPad from portrait (768×1024) to landscape (1024×768) and confirm the cluster jumps to the 5-inline layout. Any case where the fifth card wraps beneath a fourth row at desktop is Severity High — that means `lg:grid-cols-5` isn't applying.

- **The shared stub-message slot's single-slot rule** is the most fragile interaction guarantee on this surface. Tap Active medications, then *immediately* (mid-window, e.g. 2 seconds in) tap Linked providers. The visible message must REPLACE — not stack. If you observe two `<div role="status">` elements simultaneously in the DOM, the implementation has been wired with per-card slot state instead of the cluster-level `activeStub` single-state — Severity High (regresses the page-geometry-stable contract from PD-876 §5.3).

- **Telemetry timing for navigating-placeholder Pending requests**: tap Pending requests on `/family-vault/sophia` while DevTools console is open. The `[hero-action]` breadcrumb (`{ action: 'view-requests', profileId: 'sophia', profileType: 'child', at: '...' }`) must appear *before* the URL bar updates to `/requests?profileId=sophia&profileName=Sophia`. The action id must be `view-requests` — NOT `view-requests-stub` (the stub suffix is reserved for the two cards whose taps don't navigate; PD-876 §3.6 explicitly carves out Pending requests as the navigating-placeholder exception). If the breadcrumb appears with `view-requests-stub`, the developer copy-pasted the stub-card pattern without reading the spec carefully — Severity Medium.

- **Stub-message timer cleanup on navigation away**: tap Active medications on `/family-vault/sophia`, watch the stub message appear. Within the 6-second visible window, navigate away (tap a section heading or the breadcrumb's `Family Vault` link). Return to `/family-vault/sophia`. The stub message must NOT be visible. If it persists across navigation, the `useEffect` cleanup didn't fire (the timer leaked), or the component remounted with stale state — Severity Medium.

- **Re-tapping the SAME stub card during the visible window** must reset the timer cleanly. Tap Active medications, wait 3 s, tap it again. The message must remain visible for a fresh 6 s from the second tap (not vanish at the original 6-s mark from the first tap). If the message vanishes early, the timer-clear logic is broken — Severity Medium.

- **The relative-time formatter's six boundaries** are the most numerous correctness checks on this surface. PD-877 walks each boundary by manipulating the seeded `updated_at` (or by setting the OS clock to a known offset), but a faster verification path exists: paste a one-line probe into the DevTools console that calls `formatRelativeTime` directly with crafted `updatedAt` values — see §3.5. Any boundary off by one day (e.g. day 7 rendering `7 days ago` instead of `1 week ago`, day 14 rendering `13 days ago` instead of `2 weeks ago`) is Severity Medium.

- **The Documents card's live-zero copy** is easy to miss in implementation. On `/family-vault/self` (count is 0 from the mock map), the card must render value `0`, micro-line `Nothing recorded yet`, ARIA `Add the first document for You`. On `/family-vault/sophia` (count is 12), the card must render value `12`, micro-line `On file for Sophia`, ARIA `View 12 documents on file for Sophia`. A regression where both cases use the live micro-line (i.e. `On file for You` shown alongside `0`) reads as a half-built feature — Severity Medium.

- **Em-dash rendering across the font stack**: open DevTools and inspect the text node of a placeholder card's value. The character should be U+2014 (em-dash). On a font that doesn't ship a glyph for U+2014, the browser may render a fallback hyphen `-` or the `.notdef` square. PD-877 verifies the rendered character via the Chrome DevTools "Computed" tab → `font-family` — confirm the resolved family includes a known em-dash-supporting font (typically the system default sans). On Android Chrome, Roboto handles em-dash correctly; on iOS Safari, San Francisco does. If the em-dash renders as a square or thin hyphen, log as Severity Low (polish issue — won't block ship but should be addressed in a font-stack ticket).

- **Microcopy parity sweep across the rendered DOM** (PD-876 Appendix B is the truth). Open `/family-vault/sophia` and run a DevTools console probe (provided in §3.5). Every card title, micro-line, and ARIA label must match the constant exactly. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-877 catches it on the test pass.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings` → 6 on success (1× h1 from the hero + 1× visually-hidden h2 from the cards + 4× section h2s — PD-877 contributes 1 of these — the visually-hidden cards h2). Filter by `Buttons` → 2 (Active medications + Linked providers — the stub cards). Filter by `Links` → 3+ (Documents + Recent activity + Pending requests + the breadcrumb's Family Vault link).

- **VoiceOver iOS rotor → Form Controls**: should list the 2 stub cards (Active medications, Linked providers). Rotor → Links: should list the 3 navigating cards (Documents, Recent activity, Pending requests) plus any other links on the page. The mixed-element-type structure (3 links + 2 buttons in the same visual row) is a deliberate choice from PD-3267 — the screen-reader user gets affordance-honest cues per card.

- **TalkBack DOM-order traversal across the cluster**: swiping right from the hero's Edit-profile button should land on the Documents card first, then Recent activity, then Active medications, then Linked providers, then Pending requests, in that exact order. If TalkBack jumps cards or skips any, the JSX render order is wrong, OR a card is rendering with `tabIndex={-1}` somewhere — Severity High.

- **The visually-hidden h2** (`<h2 id="profile-summary-heading" className="sr-only">Profile summary</h2>`) is easy to mistest. Open the page and visually inspect — the heading should NOT be visible. Then run NVDA / VoiceOver heading navigation — the heading SHOULD be announced. The `sr-only` class (Tailwind utility) sets `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0;` — verify the computed style in DevTools. A heading that's visually visible (CSS regression) is Severity Medium; a heading that's not screen-reader-readable (`display: none` or `visibility: hidden` instead of `sr-only`) is Severity High.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-877 is mock-mode-only; the real-backend QA pass lands when the backend lands.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the per-shape URLs in §3.4. Because S15 tests the wizard → Success → primary CTA → cards round-trip, also walk the wizard once per session to refresh the synthesized-profile path.
- For the relative-time boundary sweep (S6), the seeded `updated_at` is fixed at `2026-04-10T08:00:00.000Z`. Today's effective date for the test pass is recorded in the spreadsheet's session header (so a tester running the pass on `2026-04-19` sees `9 days ago` for seeded fixtures, on `2026-04-25` sees `2 weeks ago`, etc.). Boundary scenarios that need a specific gap are exercised via the `now` parameter probe in §3.5 rather than by editing fixtures.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-876 microcopy spec + the PD-867 implementation reference + PD-873 (the sibling QA plan, for cross-reference on telemetry / accessibility patterns).
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the telemetry breadcrumb verification (S6), the banned-strings sweep (S14), the heading/landmark verification (S9, S10), the responsive-layout breakpoint sweep (S3), and the relative-time formatter probe (S6 boundary verification).
- React DevTools browser extension installed — required for inspecting `<ProfileSummaryCards>` state (`activeStub`, `stubTimerRef.current`) and confirming the per-card resolution functions branch correctly per fixture.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the URL round-trip parity check (S8 Firefox-quirk leg).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — refreshed for PD-877

Eight named ID shapes that together exercise every documented card-state branch (PD-876 §3.1), every stub-message string, every navigation destination, every telemetry event in `SUMMARY_CARD_ACTION_IDS`, and every relative-time-formatter input (modulo `now`). Each shape is a URL to navigate to; the tester confirms the rendered surface matches the expected description, then runs the relevant scenarios with that shape.

| # | Shape name | URL | Documents state | Recent activity state | Notes |
|---|---|---|---|---|---|
| **A** | Self minimal — empty Documents | `/family-vault/self` | **Live-zero** (count 0; `Nothing recorded yet`) | Live (`9 days ago` on `2026-04-19`; `Last updated April 10, 2026`) | Telemetry `profileType: "self"`. Critical for verifying Documents live-zero copy + ARIA. |
| **B** | Daughter — populated, child | `/family-vault/sophia` | **Live** (count 12; `On file for Sophia`) | Live (`9 days ago` on `2026-04-19`; `Last updated April 10, 2026`) | Telemetry `profileType: "child"`. The "happy path" fixture for live cards across the QA pass. |
| **C** | Spouse — heaviest population | `/family-vault/james` | **Live** (count 47; `On file for James`) | Live (same date as Sophia) | Telemetry `profileType: "spouse"`. Verifies count rendering at 2 digits. |
| **D** | Mother — care-managed | `/family-vault/margaret` | **Live** (count 23; `On file for Margaret`) | Live (same date) | Telemetry `profileType: "care-managed"` (kebab-case domain enum, NOT `care_managed` wire enum — same parity check as PD-873 S6). |
| **E** | Newly-created baby | `/family-vault/baby-liam` | **Live-zero** (count 0; `Nothing recorded yet`) | **Live-zero** (`Just created`; `Add details to bring it to life` — because `is_newly_created: true`) | Telemetry `profileType: "child"`. **Critical:** the only fixture that exercises the Recent activity Live-zero branch. |
| **F** | Uncle — modest population | `/family-vault/uncle-robert` | **Live** (count 8; `On file for Robert`) | Live (same date) | Telemetry `profileType: "dependent"`. Verifies single-digit count rendering. |
| **G** | Synthesized — wizard-style UUID | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | **Live-zero** (count 0 via `?? 0` fallback; `Nothing recorded yet`) | **Live-zero** (`Just created`; synthesizer sets `is_newly_created: true`) | Telemetry `profileType: "dependent"`. First-name `Newly created profile` (with space) round-trips through URL params. |
| **H** | Child Ethan | `/family-vault/son-ethan` | **Live** (count 19; `On file for Ethan`) | Live (same date) | Telemetry `profileType: "child"`. Cross-checks count branch for a third child fixture. |

Shapes **A**, **B**, **D**, **E**, **G** are P0 (must walk on every P0 device — they cover the Documents Live + Live-zero branches, the Recent activity Live + Live-zero branches, AND the synthesized path). Shapes **C**, **F**, **H** are P1 (walk on at least one device per OS — they cover redundant-but-confirming cases for high-count / single-digit / second-child-fixture).

**Why these eight shapes:**
- Shapes **A** through **F** plus **H** are the seven canonical seeded fixtures.
- Shape **G** covers the synthesized fallback — the wizard's destination, the most common production path for first-time arrivals.
- Coverage is balanced: Documents live-zero in 3 shapes (A, E, G); Documents live in 5 shapes (B, C, D, F, H). Recent activity live-zero in 2 shapes (E, G — both newly-created); Recent activity live in 6 shapes (A, B, C, D, F, H). Three of the eight are children (B, E, H — verifies kebab-case `child` propagation through telemetry); one is `care-managed` (D — verifies the domain-enum bridge); one is synthesized (G — verifies the URL-encoded space round-trip).

**Coverage gap to call out:** the relative-time formatter's boundary cases (1 week ago, N weeks ago, N months ago, Over a year ago) are NOT exercised by the seeded fixtures' fixed `updated_at` of `2026-04-10` (which today renders as a few-days-ago string regardless of which fixture the tester loads). To exercise these branches, the tester runs the formatter probe in §3.5 (six one-liners that pass crafted `updatedAt` values directly to `formatRelativeTime`). PD-877 does NOT propose editing fixtures to chase these branches — the probe is the cheaper verification path.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the summary-cards surface should show, in DOM order: `<section aria-labelledby="profile-summary-heading">` → `<h2 id="profile-summary-heading" class="sr-only">Profile summary</h2>` → `<div class="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-5">` containing 5 child elements (3 `<a>` for Documents / Recent activity / Pending requests, 2 `<button>` for Active medications / Linked providers, each wrapping a `<Card>` with `<CardContent>` containing icon row + value + micro-line); plus an optional `<div role="status" class="rounded-lg border border-border bg-teal-pale/40 …">` (the shared stub message slot, only when `activeStub` is non-null). The whole `<section>` lives inside the parent shell's `<div class="flex min-w-0 flex-col gap-lg">` column, as a sibling of the 4 registry-driven section elements (`<section id="section-documents" …>` etc.).
- **Chrome DevTools → Accessibility pane:** for the active cards row on shape **B**, the Accessibility tree should show: `region: Profile summary` (the cards `<section>`) — and inside it, `heading: Profile summary (level 2)`, then 5 entries for the cards (3× `link` for Documents / Recent activity / Pending requests, 2× `button` for Active medications / Linked providers). The Documents link's accessible-name should read `View 12 documents on file for Sophia`; the Recent activity link's `View recent activity for Sophia, last updated April 10, 2026`; the Active medications button's `Active medications for Sophia — not yet tracked`; etc. (See Appendix A for the verbatim ARIA labels per fixture.)
- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-877 contributes ONE new landmark beyond what PD-868 + PD-873 require. Total landmarks on success: 7 (`main`, `nav: Breadcrumb`, `region: Sophia Williams` (the hero), `region: Profile summary` (the cards — NEW from PD-877), and 4 `region: <section label>`). If a 6-landmark count appears (no `region: Profile summary`), the cards `<section>` is being rendered without the `aria-labelledby` attribute, OR the visually-hidden `<h2>` is missing the `id` attribute the section references — Severity High.
- **Chrome DevTools → Console — JS probe for cards-surface state:**
  ```javascript
  // Run on /family-vault/sophia. Adapt for other shapes.
  const cards = document.querySelector('section[aria-labelledby="profile-summary-heading"]');
  console.assert(cards, 'cards section landmark missing');

  // Visually-hidden h2 — exists, sr-only-clipped
  const h2 = cards.querySelector('h2#profile-summary-heading');
  console.assert(h2, 'cards <h2> missing');
  console.assert(h2.textContent === 'Profile summary', `h2 text mismatch — got "${h2.textContent}"`);
  const h2Style = getComputedStyle(h2);
  console.assert(
    h2Style.position === 'absolute' && h2Style.width === '1px' && h2Style.height === '1px',
    'h2 not properly sr-only-clipped'
  );

  // Five cards in the grid — order-correct
  const grid = cards.querySelector('div.grid');
  console.assert(grid?.children?.length === 5, `cards grid count regression — got ${grid?.children?.length}`);
  const titles = Array.from(grid.children).map(el => {
    const titleEl = el.querySelector('.uppercase');
    return titleEl?.textContent.trim();
  });
  console.assert(
    JSON.stringify(titles) === JSON.stringify([
      'Documents', 'Recent activity', 'Active medications', 'Linked providers', 'Pending requests'
    ]),
    `cards order regression — got ${JSON.stringify(titles)}`
  );

  // Documents card on Sophia: live, count 12
  const documentsCard = grid.children[0];
  console.assert(documentsCard.tagName === 'A', 'Documents card not <a> — should be navigating');
  console.assert(documentsCard.textContent.includes('12'), 'Documents value 12 missing');
  console.assert(documentsCard.textContent.includes('On file for Sophia'), 'Documents micro-line live missing');
  console.assert(
    documentsCard.getAttribute('aria-label') === 'View 12 documents on file for Sophia',
    `Documents ARIA mismatch — got "${documentsCard.getAttribute('aria-label')}"`
  );

  // Recent activity card on Sophia: live, relative-time + Last updated date
  const activityCard = grid.children[1];
  console.assert(activityCard.tagName === 'A', 'Recent activity card not <a>');
  console.assert(activityCard.textContent.includes('Last updated April'), 'Recent activity micro-line missing date');

  // Active medications + Linked providers: <button>, em-dash, Not yet tracked
  const medicationsCard = grid.children[2];
  console.assert(medicationsCard.tagName === 'BUTTON', 'Active medications not <button>');
  console.assert(medicationsCard.textContent.includes('\u2014'), 'em-dash U+2014 missing on Active medications');
  console.assert(medicationsCard.textContent.includes('Not yet tracked'), 'Active medications micro-line missing');

  const providersCard = grid.children[3];
  console.assert(providersCard.tagName === 'BUTTON', 'Linked providers not <button>');
  console.assert(providersCard.textContent.includes('\u2014'), 'em-dash U+2014 missing on Linked providers');

  // Pending requests: <a> (navigating), em-dash, Not yet tracked
  const requestsCard = grid.children[4];
  console.assert(requestsCard.tagName === 'A', 'Pending requests not <a> — should navigate (PD-876 §3.6 exception)');
  console.assert(requestsCard.textContent.includes('\u2014'), 'em-dash U+2014 missing on Pending requests');

  // Banned strings sweep
  const text = cards.innerText;
  ['Coming soon', 'Loading\u2026', '?', 'N/A', '0 documents', '12 docs'].forEach(s => {
    console.assert(!text.includes(s), `BANNED: "${s}"`);
  });
  console.assert(!text.includes('!'), 'BANNED: exclamation in cards');
  ```
- **Relative-time formatter probe** (run in DevTools console on any profile detail page; the module is loaded as part of the page bundle):
  ```javascript
  // No formal export — call the function via the React component's seam.
  // For ad-hoc verification, inline-replicate the formatter logic from format-relative-time.ts:
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const probe = (gapDays) => {
    const now = Date.now();
    const updatedAt = new Date(now - gapDays * MS_PER_DAY).toISOString();
    // The function under test (paste from format-relative-time.ts on first test session):
    // formatRelativeTime(updatedAt, false, now)
    // Or for the boundary check, just compute the band mentally and verify the rendered card:
    return { gapDays, updatedAt };
  };
  // Boundary cases to verify on a profile whose updated_at is editable in fixtures:
  // gapDays = 0  -> "Today"
  // gapDays = 1  -> "1 days ago"  (note: pluralisation is intentionally simplistic per PD-876)
  // gapDays = 6  -> "6 days ago"
  // gapDays = 7  -> "1 week ago"
  // gapDays = 13 -> "1 week ago"
  // gapDays = 14 -> "2 weeks ago"
  // gapDays = 27 -> "3 weeks ago"
  // gapDays = 28 -> "0 months ago"  (boundary at 28 days = 0 months floor — see C8 / Severity Low note)
  // gapDays = 30 -> "1 months ago"
  // gapDays = 365 -> "12 months ago"  -> falls into "Over a year ago" once months >= 12
  // gapDays = 366 -> "Over a year ago"
  // Future (negative gap) -> "Today"
  ```

  > **Note on gapDays = 28 boundary:** the formatter's `< 28` band ends and the `< 12 months` band begins at exactly 28 days. `Math.floor(28 / 30) === 0`, so the value at gap 28 is `0 months ago`. Per PD-876 §3.3, this is intentional ("28 days–11 months → `{n} months ago`") — the band starts at 28 days and uses bare integer division. PD-877 logs `0 months ago` at the 28-day boundary as **Coverage gap** (informational), not a finding. If the project later wants a smoother boundary (e.g. carry `1 month ago` at gap 28–29), update PD-876 §3.3 first.

- **NVDA elements list (`NVDA + F7`):** filter by `Headings` → 6 on success (PD-873's contract was 5; PD-877 contributes 1 visually-hidden h2 — total 6). Filter by `Buttons` → 2 from the cards (Active medications + Linked providers) — the rest of the page's buttons are from the hero (5: 4 enabled actions + 1 disabled or stub). Filter by `Links` → 3 from the cards (Documents + Recent activity + Pending requests) + breadcrumb's Family Vault link.
- **VoiceOver rotor (Ctrl+Option+U → Form Controls):** macOS / iOS — should list 2 cards as `button` (Active medications, Linked providers) plus the hero's 5 buttons. Rotor → Links: should list 3 cards as `link` (Documents, Recent activity, Pending requests) plus other page links.
- **VoiceOver rotor → Headings:** 6 on success — the visually-hidden `Profile summary` h2 announces between the hero's display-name h1 and the first section's h2.
- **Firefox DevTools → Inspector → Check for Issues:** run on success with shape **B**. Should report zero contrast issues for the cards. The `text-foreground-secondary` micro-line on the default card background should pass WCAG 1.4.3 AA at the 12px text size. The `text-muted-foreground` value text on the muted-chrome card background (placeholder cards) is the contrast risk — verify the computed colour stop pair clears AA at the 24px text size. (At larger text sizes WCAG 1.4.3 AA threshold is 3:1 instead of 4.5:1; the muted-on-muted pair should clear 3:1.)
- **React DevTools (Components tab):** select `<ProfileSummaryCards>`. Verify the `profile` prop matches the URL segment's seeded fixture. Inspect the `useState` for `activeStub` — initially `null`. Inspect the `useRef` for `stubTimerRef` — initially `{ current: null }`. Inspect the `useMemo` for `hrefs` — should be the 3-key object from `buildSummaryHrefs(profile)`. Inspect the `useMemo` for `telemetryContext` — `{ profileId, profileType }` matching the profile.

---

## 4. Test scenarios

All scenarios begin at `/family-vault` (the family-vault grid page) unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Cluster render across all shapes (C1, C2, C13) — **structural parity test**

For each P0 device, walk shapes **A**, **B**, **D**, **E**, **G**:

1. Navigate from `/family-vault` to the shape's URL (via direct URL bar entry).
2. Wait for the success surface to paint.
3. Inspect the rendered cards section via DevTools Elements panel.

**Must hold:**
- The cards section sits inside `<main>`, between the hero `<section>` and the first section `<section>` of the section stack (verify by inspecting the parent shell's column DOM).
- The cards section is structured as `<section aria-labelledby="profile-summary-heading">` containing exactly one `<h2 id="profile-summary-heading">Profile summary</h2>` (visually hidden via `sr-only`) and exactly one `<div className="grid …">` containing exactly 5 children.
- The 5 children render in the fixed DOM order: Documents → Recent activity → Active medications → Linked providers → Pending requests.
- Each child renders an icon row + value + micro-line stack inside a `<Card>` with `<CardContent>`.
- The optional `<div role="status">` is NOT in the DOM at initial render (no `activeStub` yet).
- For each shape, the rendered card content matches the matrix in §3.4 (e.g. shape **A** Documents = `0` + `Nothing recorded yet`; shape **B** Documents = `12` + `On file for Sophia`).

**Severity High findings:**
- Wrong card order (e.g. Pending requests in position 3) — JSX render order is wrong.
- Two `<h2>` elements inside the cards section — duplicate landmark heading.
- The cards section is missing entirely on the synthesized profile (shape **G**) — composition didn't propagate to the fallback path.
- The cards section is rendered INSIDE the hero `<section>` instead of as a sibling — composition mistake (would regress the landmark contract).

### S2 — Per-card-state branches across all 8 fixture shapes (C3, C4, C5, C6, C7) — **state parity test of record**

For each P0 device, walk all 8 shapes (A–H, including the P1 ones for at least one device per OS):

1. Navigate to the shape's URL.
2. For each of the 5 cards, inspect the rendered value, micro-line, and ARIA label.
3. Compare against Appendix A.

**Must hold:**

| Card | Shape A `self` | Shape B `sophia` | Shape D `margaret` | Shape E `baby-liam` | Shape G synthesized |
|---|---|---|---|---|---|
| Documents value | `0` | `12` | `23` | `0` | `0` |
| Documents micro-line | `Nothing recorded yet` | `On file for Sophia` | `On file for Margaret` | `Nothing recorded yet` | `Nothing recorded yet` |
| Documents ARIA | `Add the first document for You` | `View 12 documents on file for Sophia` | `View 23 documents on file for Margaret` | `Add the first document for Liam` | `Add the first document for Newly created profile` |
| Recent activity value | (relative-time, e.g. `9 days ago`) | (same) | (same) | `Just created` | `Just created` |
| Recent activity micro-line | `Last updated April 10, 2026` | (same) | (same) | `Add details to bring it to life` | `Add details to bring it to life` |
| Recent activity ARIA | `View recent activity for You, last updated April 10, 2026` | `View recent activity for Sophia, last updated April 10, 2026` | `View recent activity for Margaret, last updated April 10, 2026` | `Add details for Liam` | `Add details for Newly created profile` |
| Active medications value | `—` | `—` | `—` | `—` | `—` |
| Active medications ARIA | `Active medications for You — not yet tracked` | `Active medications for Sophia — not yet tracked` | `Active medications for Margaret — not yet tracked` | `Active medications for Liam — not yet tracked` | `Active medications for Newly created profile — not yet tracked` |
| Linked providers value | `—` (and ARIA template equivalent) | `—` | `—` | `—` | `—` |
| Pending requests value | `—` (and ARIA template equivalent) | `—` | `—` | `—` | `—` |

- Documents value is a bare integer (no commas, no `docs` / `files` suffix).
- The 3 placeholder cards' values are the literal U+2014 em-dash character (verify via `documentsCard.value.charCodeAt(0) === 0x2014` if the tester is unsure — inspect the DOM text node).
- ARIA labels include the profile's first name (interpolated from the prop, NOT the literal `{firstName}`).
- The Recent activity micro-line on shape **A** says `Last updated April 10, 2026` (date is hardcoded in fixtures via `2026-04-10T08:00:00.000Z`) regardless of the tester's local date — verify by setting OS clock to a different timezone and reloading.

**Severity High findings:**
- Documents on shape **A** renders `12` (or any number other than `0`) — the mock map fallback (`?? 0`) is broken, OR the value of `MOCK_DOCUMENT_COUNTS.self` is wrong.
- Documents on shape **B** renders `0` — the mock map lookup is failing (typo in the seed key, or the map is empty).
- Documents micro-line on shape **A** says `On file for You` (live copy) — the live-zero branch isn't being taken (count === 0 not detected).
- Recent activity on shape **E** says (e.g.) `9 days ago` instead of `Just created` — the `isNewlyCreated` short-circuit is missing.
- Recent activity micro-line on shape **E** says `Last updated September 10, 2025` — the live branch is being taken when it shouldn't.
- Any placeholder card renders `--` (ASCII), `?`, `N/A`, `null`, or empty — wrong placeholder character (regresses C12 / PD-876 Appendix A).
- ARIA label contains the literal `{firstName}` (not interpolated) — `interpolate(...)` was bypassed.

**Severity Medium findings:**
- ARIA label for shape **G** Documents says `Add the first document for ` (with trailing space, missing first name) — the synthesizer's `first_name` is empty or undefined.

### S3 — Per-breakpoint layout sweep (C14, C15, C16) — **responsive-layout AC test of record**

For each P0 device, on shape **B** (`/family-vault/sophia`):

1. Open DevTools → Device Toolbar (Ctrl+Shift+M).
2. Set viewport to 360px width (mobile floor). Verify layout.
3. Set viewport to 768px width (tablet at `sm` breakpoint). Verify layout.
4. Set viewport to 1280px width (desktop). Verify layout.
5. Resize between breakpoints in a sweep — confirm no flicker, no scrollbar appearance, no reflow into more rows than expected.

**Must hold:**

| Viewport | Layout | Row 1 | Row 2 | Row 3 |
|---|---|---|---|---|
| `< 640px` (mobile) | `grid-cols-1` | All five cards stacked vertically, full-width, fixed order | (n/a) | (n/a) |
| `≥ 640px and < 1024px` (tablet) | `grid-cols-2` | Documents + Recent activity | Active medications + Linked providers | Pending requests + (implicit empty cell) |
| `≥ 1024px` (desktop) | `grid-cols-5` | All five inline, each occupying one column | (n/a) | (n/a) |

- Order is fixed across all three: Documents → Recent activity → Active medications → Linked providers → Pending requests. Verify by inspecting `grid.children[0..4]` text content.
- No horizontal scroll on the page at 320px viewport (test the floor-of-floors).
- At desktop 1280px, the 5 cards are visually equally weighted (no card is wider than its peers).
- The cards row is separated from the hero above by `gap-lg` and from the first section below by `gap-lg` (verify by inspecting the parent shell's column gap).

**Severity High findings:**
- The fifth card wraps to its own row at desktop ≥ 1024px — `lg:grid-cols-5` isn't applying.
- The card order changes between breakpoints — JSX render order is being conditionally reshuffled (it should NOT be).
- Horizontal scroll appears at 320px — a card has `min-width` larger than `100vw / column count`, or padding overflows.
- The mobile layout uses `flex-row` instead of `grid-cols-1` — Tailwind class regression.
- The cards row collapses into the hero `<section>` (no gap between hero and cards) — composition placed cards inside hero.

### S4 — Placeholder uniformity across the 3 placeholder cards (C5, C6, C7, C12) — **placeholder pattern AC test**

For each P0 device, on shape **B**:

1. Inspect the visual treatment of Active medications, Linked providers, and Pending requests cards.
2. Compare side-by-side: card chrome (border, background), value typography (size, weight, colour), micro-line text + colour.

**Must hold:**
- All 3 placeholder cards share identical visual treatment: muted card chrome (`bg-foreground-muted/30 border-border/60` per the C5/C6/C7 implementation), em-dash value rendered in `text-2xl font-bold text-muted-foreground`, micro-line `Not yet tracked` in `text-xs text-foreground-secondary`.
- The 2 stub-only cards (Active medications, Linked providers) and the navigating-placeholder card (Pending requests) look identical at first glance — the only behavioural difference is that Pending requests is wrapped in `<a>` while the other two are wrapped in `<button>`.
- The 2 Live cards (Documents, Recent activity) on shape **B** are visually distinguishable from the 3 placeholder cards: brighter background (default card chrome, not muted), value rendered in `text-foreground` (not `text-muted-foreground`).

**Severity Medium findings:**
- Active medications uses one colour stop and Linked providers uses a different one — visual variation across "the same conceptual state" violates C12 / PD-876 §5.1 constraint 4.
- A placeholder card's value is rendered in the live-card colour (`text-foreground` instead of `text-muted-foreground`) — visual signal that this card has data when it doesn't.
- The 3 placeholder cards' micro-line text varies (e.g. `Tracking coming soon` on Active medications instead of `Not yet tracked`) — wrong micro-line; cross-reference Appendix A.

### S5 — Documents card live + live-zero (C3, C11) — **Documents AC test**

For each P0 device:

1. On shape **B** (`sophia`), inspect the Documents card. Tap it. Observe the URL bar.
2. On shape **A** (`self`), inspect the Documents card. Tap it. Observe the URL bar.
3. On shape **G** (synthesized UUID), inspect the Documents card. Tap it. Observe the URL bar.

**Must hold:**

| Shape | Value | Micro-line | ARIA | Destination URL |
|---|---|---|---|---|
| **B** `sophia` | `12` | `On file for Sophia` | `View 12 documents on file for Sophia` | `/uploads?profileId=sophia&profileName=Sophia` |
| **A** `self` | `0` | `Nothing recorded yet` | `Add the first document for You` | `/uploads?profileId=self&profileName=You` |
| **G** synthesized | `0` | `Nothing recorded yet` | `Add the first document for Newly created profile` | `/uploads?profileId=<uuid>&profileName=Newly+created+profile` |

- The card is wrapped in `<a>` (verify `card.tagName === 'A'`).
- The destination URL contains both `profileId` and `profileName` query parameters (URLSearchParams encoded).
- The destination page does not 404, does not throw.
- Use the Back button — the cards row re-renders, all 5 cards intact.

**Severity High findings:**
- Tapping Documents navigates to `/uploads` (no query string) — `buildSummaryHrefs` is not being called.
- Tapping Documents navigates to a different page entirely (e.g. `/timeline`) — wrong `hrefs` key wired.
- The destination URL contains `profileName=undefined` — `profile.firstName` unset.
- Live-zero branch on shape **A** still shows `On file for You` micro-line (live copy) — the count === 0 branch isn't being taken.

### S6 — Recent activity card live + live-zero + relative-time boundaries (C4, C8, C9, C10) — **Recent activity AC test**

For each P0 device:

1. On shape **B**, inspect the Recent activity card. Verify value (relative-time string) and micro-line (`Last updated April 10, 2026`).
2. On shape **E** (`baby-liam`, `is_newly_created: true`), verify value `Just created` and micro-line `Add details to bring it to life`.
3. Tap the card on shape **B**. Observe the URL bar.
4. Run the relative-time formatter probe in §3.5 to verify the 6 boundaries. (For boundaries that aren't reachable via seeded fixtures' fixed `2026-04-10` `updated_at`, the probe is the verification path.)

**Must hold:**
- On shape **B** today (test session date in spreadsheet), the value is the relative-time string for `(today - 2026-04-10)` days. E.g. on `2026-04-19` (9 days later), value is `9 days ago`. Verify via mental arithmetic + Appendix C boundary table.
- The micro-line on shape **B** is `Last updated April 10, 2026` regardless of the tester's local timezone (UTC-anchored formatter).
- The ARIA label on shape **B** is `View recent activity for Sophia, last updated April 10, 2026`.
- On shape **E**, value is `Just created`, micro-line is `Add details to bring it to life`, ARIA is `Add details for Liam`.
- Tapping the card on shape **B** navigates to `/timeline?profileId=sophia&profileName=Sophia`.
- Tapping the card on shape **E** navigates to `/timeline?profileId=baby-liam&profileName=Liam` (the live-zero branch still navigates).
- Boundary verification (use probe in §3.5; verify each band's expected output):

| Gap (days) | Expected value |
|---|---|
| 0 | `Today` |
| 1 | `1 days ago` (the formatter does NOT singularise "1 day ago" — see Coverage gap note in §3.5) |
| 6 | `6 days ago` |
| 7 | `1 week ago` |
| 13 | `1 week ago` |
| 14 | `2 weeks ago` |
| 27 | `3 weeks ago` |
| 28 | `0 months ago` (informational — see Coverage gap note) |
| 30 | `1 months ago` |
| 365 | `12 months ago` → `Over a year ago` (since 12 ≥ 12, falls into the over-a-year branch per C8) |
| 366 | `Over a year ago` |
| -1 (future) | `Today` (defensive — C9) |

**Severity Medium findings:**
- A boundary is off by one day — `Math.floor` rounding at the wrong band.
- Future-dated `updatedAt` renders a negative-number string (e.g. `-1 days ago`) — the defensive guard is missing.
- The `Last updated` date on shape **B** shifts by ±1 day in a non-UTC timezone — the formatter's `timeZone: 'UTC'` is missing.
- The micro-line on shape **B** says `Updated April 10, 2026` (missing `Last`) — copy drift; cross-reference Appendix A.

**Severity High findings:**
- Shape **E** renders a real relative-time string (e.g. `Just now` or `0 days ago`) — the `isNewlyCreated` short-circuit is missing.
- The formatter throws a stack trace on any input — defensive guards are missing.

**Coverage gap (informational):**
- The pluralisation of "1 day ago" / "1 week ago" / "1 month ago" is not normalised — gap 1 renders `1 days ago`, gap 30 renders `1 months ago`. Per PD-876 §3.3 the format strings are deliberately simple; if a future ticket adds `Intl.PluralRules` here it should update the spec first.

### S7 — Stub-message mechanics (C5, C6, C18, C19, C20, C21, C22) — **shared single-slot AC test of record**

For each P0 device, on shape **B**:

1. Tap Active medications. Start a stopwatch.
2. Observe the inline status message appear below the cards row (inside the same `<section>`).
3. Wait without interacting. The message must auto-hide at the 6-second mark.
4. Re-tap Active medications immediately after disappearance — the message reappears for another 6 seconds.
5. Re-tap Active medications mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap.
6. Tap Active medications, then 2 seconds in tap Linked providers. The message text must REPLACE (now showing the providers stub message), and the timer must restart from the providers tap.
7. Tap Linked providers, then 2 seconds in tap Active medications. The message text must REPLACE (now showing the medications stub message), timer restarted.
8. Tap Active medications, then immediately navigate away (tap a section heading or breadcrumb's `Family Vault`). Return to `/family-vault/sophia`. The message must NOT be visible.

**Must hold:**
- The status message renders as `<div role="status" className="rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">{stubMessage}</div>` inside the cards `<section>`, AFTER the grid in DOM order.
- The Active medications stub text matches `PROFILE_SUMMARY_COPY.cards.activeMedications.stubMessage` exactly with `{firstName}` interpolated: `Medication tracking is on the way. We'll surface active prescriptions for Sophia here once available.`.
- The Linked providers stub text matches: `Provider linking is on the way. You'll see Sophia's connected doctors and clinics here once available.`.
- Auto-hide fires at ~6000 ms ± 100 ms (allow for browser timer drift).
- Re-tap (same card) mid-window resets the timer cleanly — no double-render, no second status div.
- Tap-different-card (mid-window) REPLACES the message — only ONE `<div role="status">` is in the DOM at any time (verify via `document.querySelectorAll('[role="status"]').length === 1`).
- No URL change at any point during the test.
- DevTools console shows the breadcrumb on every tap — even mid-window re-taps (verify by tapping 3 times rapidly; 3 breadcrumbs should fire).

**Severity High findings:**
- Two `<div role="status">` elements visible simultaneously — single-slot rule violated; per-card state instead of cluster-level state.
- The message persists past 7 seconds — timer cleanup wired wrong.
- Tap-different-card mid-window doesn't replace; the second tap is silently ignored — `clearTimeout` + `setActiveStub` ordering broken.
- Stub message text doesn't match the constant — microcopy drift; cross-reference Appendix A.
- A toast or modal appears instead of the inline status — implementation has been replaced with a different pattern (banned per PD-876 §5).

**Severity Medium findings:**
- Re-tap (same card) mid-window doesn't extend the timer — `clearTimeout(stubTimerRef.current)` is missing.
- The stub message persists across navigation away + back — `useEffect` cleanup didn't fire on unmount.

### S8 — Pending requests navigating-placeholder exception (C7, C25) — **navigating-placeholder AC test of record**

For each P0 device:

1. On shape **B** (`/family-vault/sophia`): inspect Pending requests card. Confirm visual placeholder treatment (em-dash, muted chrome, `Not yet tracked`).
2. Tap the Pending requests card. Observe (a) URL bar updates to `/requests?profileId=sophia&profileName=Sophia`, (b) DevTools console shows breadcrumb `view-requests` (NOT `view-requests-stub`), (c) NO `<div role="status">` appears in the DOM.
3. Use Back button to return. Repeat for shape **E** (`baby-liam` — Pending requests still navigates with the appropriate URL).
4. Verify on Firefox (P1): the encoded `profileName` parameter still round-trips correctly.

**Must hold:**
- Pending requests is wrapped in `<a>` (NOT `<button>`) — verify `card.tagName === 'A'`.
- The destination URL: `/requests?profileId=sophia&profileName=Sophia` (or per the active shape).
- The breadcrumb fires `view-requests` — exactly that string, no `-stub` suffix.
- No stub message appears.
- The breadcrumb fires BEFORE the URL bar updates (preserve-log enabled in DevTools to verify).
- On shape **G** (synthesized): destination is `/requests?profileId=<uuid>&profileName=Newly+created+profile` — space encoded as `+`.

**Severity High findings:**
- Pending requests does NOT navigate — wrapped in `<button>` instead of `<a>`; user is denied a real workflow.
- Pending requests fires `view-requests-stub` — wrong event id; analytics can't tell apart stub-card and navigating-placeholder taps.
- Tapping Pending requests reveals a `<div role="status">` — the implementation has been wired with a stub message AND navigation (visual flash before unmount).
- The breadcrumb fires AFTER navigation completes — `Link onClick` ordering broken.

### S9 — Heading hierarchy + keyboard nav across the cards (C29, C30, C31) — **a11y test of record (part 1)**

For each P0 desktop device + each P0 mobile device, on shape **B**:

1. Run the screen-reader heading-jump:
   - **NVDA Windows:** press `H` repeatedly; should walk display name (h1) → Profile summary (h2, visually-hidden) → 4 section h2s. Total 6 headings.
   - **VoiceOver macOS / iOS:** rotor → Headings. Same 6.
   - **TalkBack Android:** reading-by-headings (3-finger swipe up). Same 6.
2. Press Tab repeatedly from the start of the page (begin at the breadcrumb's `Family Vault` link).

**Must hold:**
- Exactly 6 headings — PD-868 contributed 5 (1 h1 + 4 section h2s); PD-877 contributes 1 (the visually-hidden Profile summary h2).
- Tab order from the start of the page: breadcrumb's Family Vault → 5 hero buttons (per PD-873 H23: Upload record → Add health event → Request records → Share profile → Edit profile) → Documents card → Recent activity card → Active medications card → Linked providers card → Pending requests card → (then any section bodies' focusables; in v1, none). Total 11 focusable elements before the section stack (1 breadcrumb + 5 hero + 5 cards).
- Each card receives a visible focus ring on Tab focus (the `focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2` styling on the wrapper `<a>` / `<button>`).
- Reverse Tab walks the same 11 in reverse.

**Severity High findings:**
- More than 6 headings — a card has been mis-coded with its own h2 / h3.
- Less than 6 headings — the visually-hidden h2 isn't being rendered (e.g. `display: none` instead of `sr-only`).
- Tab skips a card — wrapper element isn't focusable, OR `tabIndex={-1}` is being set somewhere.
- Tab order is wrong (e.g. cards tabbed before hero buttons) — JSX render or composition order is wrong.
- A focus ring is missing on a card — the `focus-visible:ring-*` classes were overridden.

### S10 — Landmark + visually-hidden h2 structure (C29) — **a11y test of record (part 2)**

For each P0 device, on shape **B**:

1. Open DevTools → Accessibility pane → Landmarks tab (or VoiceOver rotor → Landmarks; or NVDA `D` for landmark navigation).

**Must hold:**
- Landmark count is **7** (PD-868 contributed 6: `main`, `nav: Breadcrumb`, `region: Sophia Williams` (hero), and 4 section regions). PD-877 adds one: `region: Profile summary`.
- Landmark order in DOM: `main` → `nav: Breadcrumb` → `region: Sophia Williams` → `region: Profile summary` (NEW) → 4× section regions.
- The visually-hidden `<h2 id="profile-summary-heading">Profile summary</h2>` is screen-reader-readable (NVDA `H` finds it; rotor → Headings lists it). The element's computed style includes `position: absolute`, `width: 1px`, `height: 1px`, `overflow: hidden` — verify in DevTools Computed pane.
- The heading is NOT visually visible (verify by visual inspection — there should be no `Profile summary` text label visible on the page).

**Severity High findings:**
- Landmark count is 6 (no `region: Profile summary`) — the cards `<section>` is missing `aria-labelledby`, OR the `<h2>` is missing the `id`.
- The `Profile summary` heading is visually visible — `sr-only` class isn't applied or is overridden.
- The `Profile summary` heading is not screen-reader-readable — `display: none` or `visibility: hidden` instead of `sr-only`.
- An 8th landmark appears (a second `region` from somewhere unexpected) — composition mistake.

### S11 — Screen-reader announcement matrix per assistive tech (C5, C6, C7, C28) — **a11y test of record (part 3)**

Per assistive tech listed in §2's AT matrix. Walk shape **B** and confirm announcements.

**For NVDA on Windows (latest):**
- Tab into Documents card: NVDA announces `View 12 documents on file for Sophia, link`.
- Tab to Recent activity: NVDA announces `View recent activity for Sophia, last updated April 10, 2026, link`.
- Tab to Active medications: NVDA announces `Active medications for Sophia — not yet tracked, button`.
- Tab to Linked providers: NVDA announces `Linked providers for Sophia — not yet tracked, button`.
- Tab to Pending requests: NVDA announces `Pending requests for Sophia — not yet tracked, link`.
- Tap Active medications: after the visible render, NVDA announces the stub message via `role="status"` polite live region: `Medication tracking is on the way. We'll surface active prescriptions for Sophia here once available.`.

**For VoiceOver on macOS (latest):**
- Same pattern. Rotor → Form Controls → arrow down: walks the 2 stub buttons. Rotor → Links → arrow down: walks the 3 navigating links (Documents, Recent activity, Pending requests).

**For VoiceOver on iOS (latest):**
- Swipe right from the hero's Edit-profile button: lands on Documents card first (`View 12 documents on file for Sophia`), then Recent activity (`View recent activity for Sophia, last updated April 10, 2026`), then Active medications (`Active medications for Sophia — not yet tracked, button`), then Linked providers (`Linked providers for Sophia — not yet tracked, button`), then Pending requests (`Pending requests for Sophia — not yet tracked, link`).
- Double-tap Active medications: stub message announces via `role="status"`.

**For TalkBack on Android (latest):**
- Same pattern. Note: TalkBack may announce the placeholder cards' em-dash as `em dash` or skip it entirely depending on punctuation-pronunciation settings — both are acceptable. The card's ARIA label is the primary signal, NOT the em-dash itself.

**Must hold:**
- Each AT announces the card's ARIA template with `{firstName}` substituted (NOT the literal `{firstName}`).
- Each AT announces the stub message after the stub-card tap (within ~500ms of the visible render).
- The cards are announced with the correct semantic role: `link` for Documents / Recent activity / Pending requests; `button` for Active medications / Linked providers.
- The `Profile summary` h2 is announced when the user navigates by headings into the cards section.

**Severity High findings:**
- An AT reads the literal `{firstName}` template — `interpolate(...)` broken or bypassed.
- An AT announces a stub card as `link` — wrong wrapper element (should be `<button>`).
- An AT announces Pending requests as `button` — wrong wrapper element (should be `<a>` per PD-876 §3.6).
- The stub message is not announced — `role="status"` missing or overridden.

### S12 — Touch-target audit (C32) — **WCAG 2.5.5 conformance test**

For each P0 mobile device, on shape **B**, with viewport at 360px:

1. Use a software ruler tool (or visual estimation against a known 44px reference) to measure each card's tap target.

**Must hold:**
- Each of the 5 cards (Documents, Recent activity, Active medications, Linked providers, Pending requests) has a tap target of at least 44×44px.
- The cards' explicit `min-h-[44px]` floor is in place (verify via DevTools computed style on the wrapper element).
- No two cards overlap (each is in its own grid cell).
- The cluster has at least 8px (`gap-sm`) of vertical separation between adjacent cards on mobile.

**Severity High findings:**
- A card is < 44px tall — the `min-h-[44px]` class has been removed, OR the parent layout collapses the card height somehow.

### S13 — Viewport-rotation responsive layout (C14, C15, C16) — **iPad-specific responsive test**

For iPad Pro Safari only:

1. Hold device in portrait (768px width). Observe the cards layout — should be the tablet 2-column grid (Documents+Recent activity / Active medications+Linked providers / Pending requests + empty cell).
2. Rotate to landscape (1024px width). Observe the layout — should jump to the desktop 5-inline grid.
3. Rotate back to portrait. Observe the return to tablet 2+2+1.

**Must hold:**
- The transition between layouts happens at exactly 1024px (the `lg` breakpoint).
- No flicker, no double-render artifacts during rotation.
- The card order is identical across both orientations (Documents → Recent activity → Active medications → Linked providers → Pending requests).
- The cards row maintains `gap-sm` between cards in both layouts.

**Severity Medium findings:**
- The rotation causes a flash of unstyled content — Tailwind compilation is missing the `lg:` variant.
- The layout doesn't change on rotation — viewport listening is broken (CSS media queries should handle this purely; if it fails, the issue is at the page-shell level, out of PD-877 scope).

### S14 — Banned-strings sweep across the cards surface (extends PD-873 S14, PD-868 S6) — **acknowledgment-not-celebration enforcement**

For each P0 device, on shape **B** (most-loaded cards row with all elements visible), and again on shape **A** (verifies live-zero copy doesn't smuggle banned strings):

```javascript
const cards = document.querySelector('section[aria-labelledby="profile-summary-heading"]');
const text = cards.innerText;
const html = cards.outerHTML;

// PD-876 Appendix A (extends PD-870 Appendix A which extends PD-864 §6) — banned strings on the cards surface
const banned = [
  'Coming soon', 'coming soon', 'Coming Soon',
  'Coming in v2', 'Coming in version 2', 'Future release', 'Soon', 'Coming up',
  'TODO', 'tbd', 'TBD', 'FIXME',
  'Not yet available', 'Feature not available', 'Implementation pending',
  'Loading\u2026', 'Loading...',
];
banned.forEach(s => console.assert(!text.includes(s), `BANNED: "${s}"`));

// PD-876 §4.2 — banned VALUE forms on cards
['0 documents', '12 docs', '12 files', '0 docs'].forEach(s => {
  console.assert(!text.includes(s), `BANNED value form: "${s}"`);
});

// PD-876 §4.2 — banned PLACEHOLDER VALUES (the em-dash U+2014 is the only acceptable sentinel)
const placeholderBanned = ['--', '?', 'N/A', 'null', 'undefined'];
const placeholderCards = Array.from(cards.querySelector('div.grid').children).slice(2);
placeholderCards.forEach((card, i) => {
  const value = card.querySelector('.text-2xl')?.textContent.trim();
  placeholderBanned.forEach(b => {
    console.assert(value !== b, `placeholder card ${i + 3} renders banned value "${b}"`);
  });
  console.assert(value === '\u2014', `placeholder card ${i + 3} value is not em-dash — got "${value}" (charCode ${value?.charCodeAt(0)?.toString(16)})`);
});

// PD-876 §4.1 — no exclamation marks anywhere on the cards surface
console.assert(!text.includes('!'), 'BANNED: exclamation in cards innerText');

// PD-876 §4.1 — sentence case for titles (no title-case variants)
const titleCaseBanned = ['Recent Activity', 'Active Medications', 'Linked Providers', 'Pending Requests'];
titleCaseBanned.forEach(s => console.assert(!text.includes(s), `BANNED title-case: "${s}"`));

// No emojis
const emojiRegex = /\p{Extended_Pictographic}/u;
console.assert(!emojiRegex.test(text), 'BANNED: emoji in cards innerText');

// PD-876 §4.2 — no gesture-instructional copy
['Click to view', 'Tap to view', 'Click here for more', 'Click here'].forEach(s => {
  console.assert(!text.includes(s), `BANNED gesture-instructional: "${s}"`);
});

// PD-870 §5 (inherited) — "Manage" banned as the first word of any card title or micro-line
const titles = Array.from(cards.querySelectorAll('div.grid > * .uppercase')).map(el => el.textContent.trim());
const microLines = Array.from(cards.querySelectorAll('div.grid > * .text-foreground-secondary')).map(el => el.textContent.trim());
[...titles, ...microLines].forEach(s => {
  console.assert(!s.startsWith('Manage'), `BANNED: starts with "Manage" — got "${s}"`);
});

// The 5 card titles match PROFILE_SUMMARY_COPY exactly
const expectedTitles = ['Documents', 'Recent activity', 'Active medications', 'Linked providers', 'Pending requests'];
expectedTitles.forEach(t => console.assert(text.includes(t), `MISSING title: "${t}"`));

// The 5 ARIA labels include the first name (no literal {firstName})
const cards5 = Array.from(cards.querySelector('div.grid').children);
cards5.forEach((c, i) => {
  const aria = c.getAttribute('aria-label');
  console.assert(aria && !aria.includes('{firstName}'), `card ${i + 1} ARIA leak {firstName} — got "${aria}"`);
  console.assert(aria.includes('Sophia'), `card ${i + 1} ARIA missing first name — got "${aria}"`);
});
```

**Must hold:**
- Every banned form: zero matches across the cards surface.
- Every expected title: present.
- Every placeholder card's value: literal U+2014 em-dash (NOT `--`, `?`, `N/A`, etc.).
- Every ARIA label: includes the profile's first name; NO literal `{firstName}` tokens leak through.

**Severity High findings:**
- Any banned string appears in `innerText` — regresses PD-876 Appendix A.
- A title is in title case (e.g. `Recent Activity`) — regresses sentence-case rule.
- A placeholder card's value is anything other than `—` (U+2014) — regresses C12 / PD-876 §4.2.
- An ARIA label leaks `{firstName}` — `interpolate(...)` was bypassed.

### S15 — End-to-end synthesized profile (C33, C34) — **wizard's-destination AC test**

For each P0 device:

1. Walk the wizard end-to-end (refer to PD-847 §3 for the recipe). Reach the Success state.
2. Tap the primary CTA (`Go to <firstName>'s profile`).
3. Observe the destination cards row.

**Must hold:**
- URL bar shows `/family-vault/<uuid>` where `<uuid>` matches `crypto.randomUUID()` shape.
- Cards row renders with: Documents = Live-zero (`0` value, `Nothing recorded yet` micro-line, `Add the first document for Newly created profile` ARIA); Recent activity = Live-zero (`Just created` value, `Add details to bring it to life` micro-line, `Add details for Newly created profile` ARIA); 3 placeholder cards unchanged.
- Tapping Documents navigates to `/uploads?profileId=<uuid>&profileName=Newly+created+profile` (URL-encoded space as `+`).
- DevTools console breadcrumb on the Documents tap: `{ action: 'view-documents', profileId: '<uuid>', profileType: 'dependent', at: '...' }`.
- Tapping Active medications shows the stub message normally — even though the profile is brand-new (the stub is profile-agnostic). The stub text reads: `Medication tracking is on the way. We'll surface active prescriptions for Newly created profile here once available.` (yes — the synthesizer's first name is the verbose phrase; this is fine and expected).

**Severity Blocker findings:**
- The cards row does not render — synthesized fallback is broken.
- The destination URL is missing the `profileName` parameter — synthesized profiles aren't being threaded through `buildSummaryHrefs`.

**Severity High findings:**
- Documents on synthesized renders a non-zero count — `MOCK_DOCUMENT_COUNTS[?] ?? 0` fallback is wrong.
- Recent activity on synthesized renders a relative-time string instead of `Just created` — the `isNewlyCreated` short-circuit is missing.
- The breadcrumb shows `profileType: 'self'` (or any wrong type) — the mapper is bypassing the synthesizer's `dependent` default.

### S16 — Telemetry breadcrumbs per card-tap (C24, C25, C26) — **telemetry contract AC test of record**

For each P0 device, on shape **B**:

1. Open DevTools → Console. Enable "Preserve log". Clear the log.
2. Tap each of the 5 cards in order, returning to the cards row between each tap (use Back button for navigations; for stub cards, just observe the message).

**Must hold:** 5 distinct breadcrumbs appear in the console, in order, each shaped exactly:

```
[hero-action] { action: 'view-documents',         profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'view-activity',          profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'view-medications-stub',  profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'view-providers-stub',    profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'view-requests',          profileId: 'sophia', profileType: 'child', at: '<ISO>' }
```

- Each `at` is a valid ISO-8601 timestamp (e.g. `2026-04-19T18:01:42.123Z`); test with `new Date(at).toISOString() === at`.
- `profileType` is the **domain** kebab-case enum (`child`), not the wire snake_case enum. For shape **D** Margaret, the breadcrumb must show `profileType: 'care-managed'`, NOT `care_managed` — verify on shape **D**.
- Tapping Documents (or any navigating card) emits the breadcrumb **before** the URL bar updates.
- Pending requests fires `view-requests` — NOT `view-requests-stub`. Verified separately in S8 but cross-checked here.

**Severity High findings:**
- A breadcrumb is missing — handler is not wired to `emit(...)`.
- A breadcrumb has `profileType: 'care_managed'` (wire-enum) on shape **D** — mapper bypassed.
- The breadcrumb fires *after* navigation completes — `Link onClick` ordering wrong.
- Multiple breadcrumbs fire on a single tap — handler is mounted twice.
- Pending requests fires `view-requests-stub` — wrong event id.

**Severity Medium findings:**
- The `at` timestamp is missing or malformed.

---

## 5. Findings spreadsheet template

One row per finding. Columns:

| Column | Notes |
|---|---|
| `id` | `PD-877-<NN>` — sequential, zero-padded. |
| `device` | `Win11-Chrome` / `iPhone-15-Safari` / `Pixel-7-Chrome` / `MacBook-M2-Safari` / `iPad-Pro-Safari-portrait` / `iPad-Pro-Safari-landscape` / etc. |
| `assistive_tech` | `NVDA` / `VoiceOver-macOS` / `VoiceOver-iOS` / `TalkBack` / `JAWS` / `none`. |
| `shape` | `A` / `B` / `C` / `D` / `E` / `F` / `G` / `H` (matches §3.4). |
| `card` | `Documents` / `Recent activity` / `Active medications` / `Linked providers` / `Pending requests` / `cluster` (the whole row) / `n/a`. |
| `scenario` | `S1` / `S2` / … / `S16` (matches §4). |
| `expected` | What the must-hold required. |
| `actual` | What the tester observed. |
| `severity` | `Blocker` / `High` / `Medium` / `Low` / `Design feedback` / `Coverage gap`. |
| `requirement` | The C-number (C1…C35) the failure violates, when applicable. |
| `screenshot` | Path to attached screenshot or screen recording. |
| `console_log` | If telemetry-related: paste the actual `[hero-action]` breadcrumb the tester saw. |
| `notes` | Repro steps, NVDA speech-viewer log, VO transcript, etc. |

Submit one spreadsheet per device-session at end of test; the moderator merges into a master sheet for triage.

---

## 6. Severity classification

| Severity | Definition | Examples |
|---|---|---|
| **Blocker** | Ship-blocking. The surface fails its parent-AC contract (`profile summary section visually complete`) or the synthesized-fallback path is broken. Cannot ship until fixed. | The cards row does not render at all on a profile (single-fixture or synthesized). The relative-time formatter throws and crashes the page. Tapping Documents navigates to a destination that 404s for every fixture (would block the wizard's Success-CTA flow). |
| **High** | Significant a11y / interaction / structural / state regression. Ships, but with a follow-up ticket landing within the next sprint. | Pending requests does not navigate (wrapped in `<button>` instead of `<a>`). Documents on shape **A** renders `12` (mock-map fallback broken). A placeholder card renders `--` instead of `—`. Two `<div role="status">` simultaneously visible (single-slot violated). The cards row renders inside the hero `<section>` (composition mistake). The Profile summary h2 is missing or visually visible. The cards' tab order is wrong. The breadcrumb fires `view-requests-stub` on Pending requests. ARIA label leaks `{firstName}` literal. |
| **Medium** | Visual / usability / minor-correctness regression that does not break the AC contract. Ships with a follow-up ticket; not a release blocker. | A relative-time boundary is off by one day. The `Last updated` date shifts by ±1 day in a non-UTC timezone. The Active medications stub message persists past 6.5 s. Re-tapping the same stub card mid-window doesn't reset the timer. Placeholder cards' visual treatments differ from each other (e.g. one uses a different border colour). The em-dash renders as a thin hyphen on a font-stack outlier. The breadcrumb's `at` timestamp is malformed but the rest of the payload is correct. |
| **Low** | Polish issue. Captured for a future polish ticket. | The em-dash kerning is slightly off on Edge vs Chrome (within tolerance). The stub message's `bg-teal-pale/40` background is subtly off in dark mode. Card hover-shadow lift is slightly more pronounced on Safari. |
| **Design feedback** | A request for a new feature or a redesign of an existing element. Routed to §7's *Out-of-scope* lane; not a finding for PD-877 to fix. | "We should show the actual medication count once data is wired." (→ PD-879+ data wiring). "The placeholder cards should be a different colour entirely (e.g. dashed border)." (→ design-system refresh ticket). "There should be a sixth card for Notes." (→ future PD-875+ scope). "The relative-time formatter should singularise '1 day ago' / '1 week ago' / '1 month ago'." (→ pluralisation enhancement ticket; would update PD-876 §3.3 first). |
| **Coverage gap** | A documented limitation of the test pass that the moderator has acknowledged. Not a finding. | The relative-time boundaries beyond `(today - 2026-04-10)` days aren't reachable by any seeded fixture's fixed `updated_at`; the formatter probe in §3.5 is the verification path. The pluralisation of "1 day ago" / "1 week ago" / "1 months ago" is unreduced — gap-1 renders `1 days ago`, gap-30 renders `1 months ago` (the format strings are deliberately simple per PD-876 §3.3). The 28-day boundary renders `0 months ago` (intentional per the `Math.floor(days / 30)` rule). The medications/providers data sources don't exist — placeholder cards are tested as stubs only; the live versions can't be exercised until the data lands. |

---

## 7. Out-of-scope (Design feedback) lane

PD-877 validates the **summary-cards surface as it stands today** (post-PD-876 + PD-3267). The following are explicitly **out-of-scope** and route to existing tickets:

| Tester's request | Routes to | Rationale |
|---|---|---|
| Real medication count (Active medications card becomes Live) | [PD-879](https://glonextech.atlassian.net/browse/PD-879)+ medications-feature ownership | v1 uses the placeholder pattern by design (PD-876 §5); the live version ships when the medications data source lands. The placeholder cards' state-flip recipe is documented in PD-876 §5.5. |
| Real linked providers (Linked providers card becomes Live) | Future provider-linking ticket | Same as above. |
| Real pending requests count (Pending requests card becomes Live with a number) | Per-profile request count ticket (when requests page exposes it) | v1 navigates to a destination that doesn't yet expose a per-profile pending count; the count plumbing is a separate ticket. |
| Per-card action menu (e.g. "Add document" inline on the Documents card) | Future PD-875+ scope or PART 2 | The cards are summary, not navigation+action; adding inline actions would reshape the surface. |
| Hover preview of the destination (e.g. Documents card hover shows top 3 documents) | Future polish ticket (if rationale emerges) | Out of v1 cards scope; the cards are glanceable summaries, not previews. |
| Sixth card (e.g. Notes, Recent uploads, Open tasks) | Future PD-875+ scope or PART 2 | The 5-card cluster is a deliberate hierarchy (PD-876 §1.1 + §3.7); adding a sixth would cascade through PD-876 spec, PD-3267 implementation, this QA plan, and PD-878 docs. |
| Locale-aware date formatting (`Last updated 10 April 2026` for en-GB) | Locale-aware formatting ticket (PD-867 known-limitations) | v1 hardcodes en-US per PD-833 / PD-849 microcopy stance and `format.ts` `formatBornDate`'s parity. |
| Pluralisation of "1 day ago" / "1 week ago" / "1 months ago" | Pluralisation enhancement ticket (would update PD-876 §3.3 first) | The format strings are deliberately simple at v1; `Intl.PluralRules` integration is a v2 concern. |
| Smoother 28-day → "1 month ago" boundary | PD-876 amendment ticket | Current behaviour (`0 months ago` at gap 28 due to `Math.floor(28/30) === 0`) is a documented design choice; changing it requires updating the spec. |
| Per-card analytics dashboard | When telemetry provider lands (PD-867 §6) | `trackHeroAction` is the seam; PD-877 verifies events fire, the dashboard ships with the provider. |
| Animated reveal of the stub message | Future polish ticket (if rationale emerges) | The stub message renders synchronously by design; an animation would defeat the calm-deferral tone (consistent with PD-873's hero stub). |
| Different placeholder character (e.g. dashed border instead of em-dash value) | Design-system / placeholder-pattern refresh ticket | The em-dash is the agreed-upon sentinel per PD-876 §4.2 + §5; changing it would cascade through every placeholder surface in the project. |
| Stub-message close button | Future enhancement (low priority) | The 6-second auto-dismiss is the contract per PD-876 §5.2; a manual-close button would invite over-engineered state (`activeStub` + `dismissedStub` interactions). |
| Breadcrumb on the cards section ("Profile / Summary") | [PD-855](https://glonextech.atlassian.net/browse/PD-855) → PART 2 polish | Inherited from PD-868 / PD-873. |

Findings tagged `Design feedback` go to the moderator for routing; PD-877 does not own their resolution.

---

## Appendix A — Microcopy reference

The strings PD-877 enforces on the rendered cards surface. Every entry is sourced from the file noted in the **Source** column; if the source disagrees with this table, the source wins (and this table is updated). Verbatim values are the truth from PD-876 Appendix B.

### A.1 Landmark strings

| Slot | Text | Source |
|---|---|---|
| Cluster `<section>` aria-labelledby | `profile-summary-heading` | `ProfileSummaryCards.tsx` `<section>` |
| Visually-hidden `<h2>` text | `Profile summary` | `PROFILE_SUMMARY_COPY.landmark.heading` |

### A.2 Card 1 — Documents

| Slot | Text | Source |
|---|---|---|
| Title | `Documents` | `PROFILE_SUMMARY_COPY.cards.documents.title` |
| Value (live) | `{count}` (bare integer, e.g. `12`, `47`, `0`) | `ProfileSummaryCards.tsx` `String(documents.count)` |
| Micro-line (live, count > 0) | `On file for {firstName}` (e.g. `On file for Sophia`) | `PROFILE_SUMMARY_COPY.cards.documents.microLineLive` |
| Micro-line (live, zero) | `Nothing recorded yet` | `PROFILE_SUMMARY_COPY.cards.documents.microLineZero` |
| ARIA template (live) | `View {count} documents on file for {firstName}` | `PROFILE_SUMMARY_COPY.cards.documents.ariaTemplateLive` |
| ARIA template (zero) | `Add the first document for {firstName}` | `PROFILE_SUMMARY_COPY.cards.documents.ariaTemplateZero` |

### A.3 Card 2 — Recent activity

| Slot | Text | Source |
|---|---|---|
| Title | `Recent activity` | `PROFILE_SUMMARY_COPY.cards.recentActivity.title` |
| Value (live) | (relative-time string, see Appendix C boundary table) | `format-relative-time.ts` `formatRelativeTime` |
| Value (zero / newly created) | `Just created` | `PROFILE_SUMMARY_COPY.cards.recentActivity.valueZero` |
| Micro-line (live) | `Last updated {date}` (e.g. `Last updated April 10, 2026`) | `PROFILE_SUMMARY_COPY.cards.recentActivity.microLineLive` |
| Micro-line (zero) | `Add details to bring it to life` | `PROFILE_SUMMARY_COPY.cards.recentActivity.microLineZero` |
| ARIA template (live) | `View recent activity for {firstName}, last updated {date}` | `PROFILE_SUMMARY_COPY.cards.recentActivity.ariaTemplateLive` |
| ARIA template (zero) | `Add details for {firstName}` | `PROFILE_SUMMARY_COPY.cards.recentActivity.ariaTemplateZero` |

### A.4 Card 3 — Active medications

| Slot | Text | Source |
|---|---|---|
| Title | `Active medications` | `PROFILE_SUMMARY_COPY.cards.activeMedications.title` |
| Value | `—` (U+2014 em-dash) | `PROFILE_SUMMARY_COPY.cards.activeMedications.placeholderValue` |
| Micro-line | `Not yet tracked` | `PROFILE_SUMMARY_COPY.cards.activeMedications.microLine` |
| ARIA template | `Active medications for {firstName} — not yet tracked` | `PROFILE_SUMMARY_COPY.cards.activeMedications.ariaTemplate` |
| Stub message | `Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.` | `PROFILE_SUMMARY_COPY.cards.activeMedications.stubMessage` |

### A.5 Card 4 — Linked providers

| Slot | Text | Source |
|---|---|---|
| Title | `Linked providers` | `PROFILE_SUMMARY_COPY.cards.linkedProviders.title` |
| Value | `—` | `PROFILE_SUMMARY_COPY.cards.linkedProviders.placeholderValue` |
| Micro-line | `Not yet tracked` | `PROFILE_SUMMARY_COPY.cards.linkedProviders.microLine` |
| ARIA template | `Linked providers for {firstName} — not yet tracked` | `PROFILE_SUMMARY_COPY.cards.linkedProviders.ariaTemplate` |
| Stub message | `Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.` | `PROFILE_SUMMARY_COPY.cards.linkedProviders.stubMessage` |

### A.6 Card 5 — Pending requests

| Slot | Text | Source |
|---|---|---|
| Title | `Pending requests` | `PROFILE_SUMMARY_COPY.cards.pendingRequests.title` |
| Value | `—` | `PROFILE_SUMMARY_COPY.cards.pendingRequests.placeholderValue` |
| Micro-line | `Not yet tracked` | `PROFILE_SUMMARY_COPY.cards.pendingRequests.microLine` |
| ARIA template | `Pending requests for {firstName} — not yet tracked` | `PROFILE_SUMMARY_COPY.cards.pendingRequests.ariaTemplate` |
| Stub message | (none — Pending requests navigates; PD-876 §3.6) | n/a |

### A.7 Relative-time format strings

| Slot | Text | Source |
|---|---|---|
| Today | `Today` | `PROFILE_SUMMARY_COPY.recentActivity.today` |
| Days ago | `{n} days ago` (e.g. `9 days ago`, `1 days ago`) | `PROFILE_SUMMARY_COPY.recentActivity.daysAgo` |
| One week ago | `1 week ago` | `PROFILE_SUMMARY_COPY.recentActivity.oneWeekAgo` |
| Weeks ago | `{n} weeks ago` (e.g. `2 weeks ago`, `3 weeks ago`) | `PROFILE_SUMMARY_COPY.recentActivity.weeksAgo` |
| Months ago | `{n} months ago` (e.g. `0 months ago`, `1 months ago`, `5 months ago`) | `PROFILE_SUMMARY_COPY.recentActivity.monthsAgo` |
| Over a year ago | `Over a year ago` | `PROFILE_SUMMARY_COPY.recentActivity.overAYearAgo` |

### A.8 Banned strings on the cards surface (PD-876 Appendix A — extends PD-870 Appendix A which extends PD-864 §6)

| Banned form | Rationale |
|---|---|
| `Coming soon` / `coming soon` / `Coming Soon` / `Coming in v2` / `Coming up` / `Soon` / `Future release` | Declarative-only stance; placeholder cards use `Not yet tracked` instead. |
| `TODO`, `TBD`, `FIXME` | Authoring-debt leak. |
| `Loading…` / `Loading...` as a card value | v1 cards are server-rendered; no loading state. |
| `0 documents`, `12 docs`, `12 files` as card values | PD-876 §4.2 — values are bare strings. |
| `Today!`, `Just now!` as Recent activity values | No exclamations. |
| `--` (ASCII), `?`, `N/A`, `null`, `undefined`, empty-string as placeholder values | The em-dash `—` (U+2014) is the only acceptable sentinel per PD-876 §4.2. |
| Title-case variants: `Recent Activity`, `Active Medications`, `Linked Providers`, `Pending Requests` | Sentence case per PD-876 §4.1. (Single-word `Documents` is title-case-equivalent — keep it.) |
| `Manage` as the FIRST WORD of any card title or micro-line | Inherited from PD-870 §5; banned in cards copy too. |
| `Click to view`, `Tap to view`, `Click here for more`, `Click here` | Gesture-instructional copy banned per PD-876 §4.2. |
| Any exclamation mark (`!`) in cards-rendered text | ADR-4 acknowledgment-not-celebration; PD-876 §4.1 explicit. |
| Any emoji in cards-rendered text | The codebase's emoji-free convention. |
| `Done`, `OK`, `Continue`, `Close` as a card title or micro-line | The named-CTA rule from PD-868 carries through. |

---

## Appendix B — Profile × cards-state matrix

The truth table that PD-877 walks. Eight rows (the seven canonical seeds plus the synthesized fallback) × five card-state columns; each cell tells the tester what to expect.

| Id | URL | Documents | Recent activity | Med / Prov / Req (placeholder) | Notes |
|---|---|---|---|---|---|
| `self` (A) | `/family-vault/self` | Live-zero (`0`, `Nothing recorded yet`) | Live (relative-time, `Last updated April 10, 2026`) | em-dash + `Not yet tracked` ×3 | Verifies Documents live-zero. Recent activity NOT zero (self isn't newly created). |
| `sophia` (B) | `/family-vault/sophia` | Live (`12`, `On file for Sophia`) | Live (same date) | em-dash ×3 | The "happy path" fixture. |
| `james` (C) | `/family-vault/james` | Live (`47`, `On file for James`) | Live | em-dash ×3 | Verifies 2-digit count. |
| `margaret` (D) | `/family-vault/margaret` | Live (`23`, `On file for Margaret`) | Live | em-dash ×3 | Verifies kebab-case `care-managed` propagation through telemetry. |
| `baby-liam` (E) | `/family-vault/baby-liam` | Live-zero (`0`) | Live-zero (`Just created`, `Add details to bring it to life`) | em-dash ×3 | **The only fixture exercising Recent activity Live-zero branch.** |
| `uncle-robert` (F) | `/family-vault/uncle-robert` | Live (`8`, `On file for Robert`) | Live | em-dash ×3 | Single-digit count. |
| `son-ethan` (H) | `/family-vault/son-ethan` | Live (`19`, `On file for Ethan`) | Live | em-dash ×3 | Cross-checks count branch. |
| `<random-uuid>` (G) | `/family-vault/aaaa-bbbb-…` | Live-zero (`0`, `?? 0` fallback) | Live-zero (`Just created` — synthesizer sets `is_newly_created: true`) | em-dash ×3 | Synthesized path; first-name `Newly created profile` round-trips through URL params. |

Card-state branch coverage:
- **Documents Live** branch: B, C, D, F, H — 5 fixtures.
- **Documents Live-zero** branch: A, E, G — 3 fixtures.
- **Recent activity Live** branch: A, B, C, D, F, H — 6 fixtures.
- **Recent activity Live-zero** branch: E, G — 2 fixtures.
- **Placeholder** branch (×3 cards on every fixture): every shape — 8 fixtures × 3 cards = 24 verifications.
- **Pending requests navigating-placeholder exception**: every shape — 8 fixtures (the value treatment is identical to the other 2 placeholders, but the behaviour treatment is unique).

---

## Appendix C — Telemetry event reference + relative-time boundary table

The five events emitted by the cards. Verbatim from `src/lib/profile-detail/hero-telemetry.ts` `SUMMARY_CARD_ACTION_IDS`.

### C.1 Telemetry event reference

| Event id | Trigger | Payload shape | Navigation |
|---|---|---|---|
| `view-documents` | Tap on Documents (Live or Live-zero) | `{ action: 'view-documents', profileId, profileType, at }` | navigates to `/uploads?profileId=…&profileName=…` |
| `view-activity` | Tap on Recent activity (Live or Live-zero) | `{ action: 'view-activity', profileId, profileType, at }` | navigates to `/timeline?profileId=…&profileName=…` |
| `view-medications-stub` | Tap on Active medications | `{ action: 'view-medications-stub', profileId, profileType, at }` | does NOT navigate; reveals shared 6-second stub message |
| `view-providers-stub` | Tap on Linked providers | `{ action: 'view-providers-stub', profileId, profileType, at }` | does NOT navigate; reveals shared 6-second stub message |
| `view-requests` | Tap on Pending requests (PD-876 §3.6 navigating-placeholder exception) | `{ action: 'view-requests', profileId, profileType, at }` | navigates to `/requests?profileId=…&profileName=…` |

The `at` field is `new Date().toISOString()` captured inside `trackHeroAction()`, not at the call site — so every event is timestamped consistently regardless of which handler emitted it.

The `profileType` field is the **domain** kebab-case enum (one of: `self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`), NOT the wire snake_case enum. The mapper bridge in `src/lib/mappers/profile.ts` is the only place where the enum changes; if a breadcrumb shows `care_managed` (with underscore), the mapper has been bypassed — Severity High.

The Pending requests event id is `view-requests` — the bare form, NOT `view-requests-stub`. This is the explicit PD-876 §3.6 carve-out: the card wears the placeholder visual treatment for the *count*, but the *destination* exists, so the event id reflects the navigating outcome.

### C.2 Relative-time boundary table

The exhaustive boundaries that `formatRelativeTime(updatedAt, isNewlyCreated, now)` must produce. Use the §3.5 probe to verify each band; `now` is parameterised so the tester can simulate any boundary without editing fixtures.

| Branch | Condition | Output | Notes |
|---|---|---|---|
| Newly-created short-circuit | `isNewlyCreated === true` (regardless of `updatedAt`) | `Just created` | Takes precedence over all 6 boundaries below. |
| Today | `diffMs < MS_PER_DAY` (which includes negative diffMs from clock drift) | `Today` | Defensive: future-dated `updatedAt` (clock drift) renders `Today`, not a negative-day string. |
| Days ago (1–6) | `1 <= days < 7` | `{n} days ago` (e.g. `1 days ago`, `6 days ago`) | Pluralisation NOT normalised — `1 days ago` is the literal output (Coverage gap). |
| One week ago | `7 <= days < 14` | `1 week ago` | Same string for days 7–13. |
| Weeks ago (2–3) | `14 <= days < 28` | `{n} weeks ago` via `Math.floor(days / 7)` (e.g. `2 weeks ago` for days 14–20, `3 weeks ago` for days 21–27) | |
| Months ago (0–11) | `days >= 28` AND `Math.floor(days / 30) < 12` | `{n} months ago` via `Math.floor(days / 30)` | At gap 28, output is `0 months ago` (intentional per `Math.floor(28/30)`; Coverage gap noted). |
| Over a year ago | `Math.floor(days / 30) >= 12` | `Over a year ago` | Threshold at exactly 360 days (12 × 30). |
| Defensive (unparseable) | `Number.isNaN(parsed.getTime())` | `Today` | Fail-soft; no error state surfaced. |

---

## Status

| Subtask | Status | Owning ticket |
|---|---|---|
| Cross-device QA test plan (this doc) | Shipped | [PD-877](https://glonextech.atlassian.net/browse/PD-877) |
| Test pass execution against device matrix | Pending QA assignment | PD-877 |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-877 | Initial publication. 35 requirements (C1–C35) ratifying the cards' structural composition, per-card-state branches, placeholder pattern, single-slot stub mechanics, navigating-placeholder exception (Pending requests), relative-time boundaries, telemetry seam (Shape B), responsive layout, a11y landmark/heading/keyboard, and synthesized-profile parity. 16 scenarios (S1–S16) covering: cluster render, per-card-state branches across 8 fixture shapes, per-breakpoint layout sweep, placeholder uniformity, Documents Live + Live-zero, Recent activity Live + Live-zero + relative-time boundaries, stub-message single-slot mechanics, Pending requests navigating-placeholder, heading + keyboard nav, landmark + visually-hidden h2, screen-reader announcement matrix per AT, touch-target audit, viewport-rotation responsive, banned-strings sweep, end-to-end synthesized profile, telemetry breadcrumbs per card-tap. Eight named id shapes (A–H) cover both Documents branches, both Recent activity branches, the navigating-placeholder exception, and the synthesized path. Device matrix mirrors PD-873 (with iPad portrait + landscape called out as the only viewport where rotation alone changes the cards layout). Assistive-tech matrix names NVDA / VoiceOver-macOS / VoiceOver-iOS / TalkBack as P0. Banned-strings list extends PD-876 Appendix A with the placeholder-value-character rules, the gesture-instructional rules, and the title-case-variant rules. Appendices A–C carry the microcopy reference (verbatim from PD-876 Appendix B), the profile × cards-state matrix, and the telemetry event reference + relative-time boundary table. **Coverage gaps acknowledged:** (1) the relative-time boundaries beyond the seeded `2026-04-10` `updated_at` aren't reachable by fixtures — the §3.5 probe is the verification path. (2) Pluralisation of `1 day ago` / `1 week ago` / `1 months ago` is unreduced per PD-876 §3.3's deliberately-simple format strings. (3) The 28-day boundary renders `0 months ago` due to `Math.floor(days / 30)` — intentional; if the project later wants a smoother boundary the spec is updated first. (4) The medications/providers data sources don't exist; placeholder cards are tested as stubs only — the live versions ship under PD-879+. |
