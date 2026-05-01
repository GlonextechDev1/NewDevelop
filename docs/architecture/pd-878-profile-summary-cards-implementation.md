# PD-878 — Profile Context Summary Cards Implementation Reference

> **Parent story:** [PD-875 — Build Profile Context Summary Cards](https://glonextech.atlassian.net/browse/PD-875) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-878 — Document Profile Context Summary Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-878) — close-out reference for what landed under PD-876 (microcopy spec), PD-3267 (UI implementation), and PD-877 (cross-device QA plan).
>
> **Companion documents:**
>
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](../usability/pd-876-profile-context-summary-copy.md) — the **microcopy / interaction spec**. Authoritative source for *what* every string says, *what* every interaction does, *which* card-state branch a given fixture renders, *when* the placeholder pattern applies vs the navigating-placeholder exception, *why* the single-shared-slot stub-message rule was chosen over per-card stubs. PD-878 is its **operational counterpart**: file inventory, request lifecycle, extension recipes, testing seam reference, local-dev runbook.
> - [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](../qa/pd-877-profile-summary-cards-cross-device-test.md) — the **verified contract**. Thirty-five requirements (C1–C35) traced 1:1 to source files; sixteen executable scenarios (S1–S16) covering every card-state branch, the single-slot stub mechanics, the relative-time boundaries, the navigating-placeholder exception, and every interaction outcome. PD-878's recipes cite PD-877 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **sibling implementation reference**. The Profile Hero subtree (PD-869) shipped immediately before this surface and shares two load-bearing seams: (1) `interpolate()` is owned by `profile-hero-copy.ts` and re-exported from `profile-summary-copy.ts`; (2) `trackHeroAction()` is owned by `hero-telemetry.ts` and was widened (PD-3267) to accept the `ProfileDetailActionId` union covering both surfaces' events. Reading PD-874 first explains the conventions (e.g. URL builder pattern with `URLSearchParams` per-profile-context denormalisation, telemetry-seam contract, declarative-stub philosophy) that PD-878 inherits without re-litigating.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The cards row is composed into the shell's `sections` slot (PD-864 ADR-3) as the first child of a React fragment that also contains the registry-driven section stack; PD-867 owns the route segment, the shell, the registry, the four state files, and the data path that produces the `profile` prop. PD-878 picks up at the moment `<ProfileDetailShell>` renders `sections={<>…<ProfileSummaryCards profile={profile} />…</>}`.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. ADR-2 (named-slot composition) and ADR-3 (registry-driven section stack) are the constraints PD-878 had to compose around — see ADR-1 below for the routing-via-`sections`-prop decision.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-874 → PD-876 → PD-878 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-874 explains *what the hero subtree owns* (and the conventions PD-878 inherits); PD-876 explains *what every card string and interaction means*; PD-878 (this doc) tells you *which file does what* and *how to extend or retire each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-876](https://glonextech.atlassian.net/browse/PD-876) | §1 — File inventory · §6 — Known limitations |
| UI implementation (single client component + microcopy module + URL builder + relative-time formatter + telemetry extension + page composition) | Shipped | [PD-3267](https://glonextech.atlassian.net/browse/PD-3267) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Cross-device test plan | Shipped | [PD-877](https://glonextech.atlassian.net/browse/PD-877) | §4 — Local-dev runbook · §5 — Testing seam reference · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](../qa/pd-877-profile-summary-cards-cross-device-test.md) |
| Implementation reference (this doc) | Shipped | [PD-878](https://glonextech.atlassian.net/browse/PD-878) | — |
| Real document count source (replaces `MOCK_DOCUMENT_COUNTS`) | Deferred | [PD-879](https://glonextech.atlassian.net/browse/PD-879)+ data-wiring follow-ups | §3 — Extension recipes (Recipe E) · §6 — Known limitations |
| Real medications data source (promotes Active medications from Placeholder to Live) | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe B) · §6 — Known limitations |
| Real linked providers data source (promotes Linked providers from Placeholder to Live) | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe B) · §6 — Known limitations |
| Real pending requests count (Pending requests gains a number) | Deferred — when requests page exposes per-profile count | — | §3 — Extension recipes (Recipe B variant) · §6 — Known limitations |
| Pluralisation of `1 day ago` / `1 week ago` / `1 months ago` | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe D) · §6 — Known limitations |
| Smoother 28-day → "1 month ago" relative-time boundary | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe C) · §6 — Known limitations |
| Locale-aware DOB / Last-updated date formatting | Deferred — no ticket yet (shared limitation with PD-874) | — | §6 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands (shared with PD-874) | — | §3 — Extension recipes (Recipe F) · §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate spec doc (PD-876 for cards microcopy/interaction, a new `docs/usability/pd-XXX-*.md` for new surfaces). Microcopy belongs in PD-876's Appendix B.

---

## §1 — File inventory

Every file that exists in service of the Profile Context Summary Cards as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it.

### 1.1 Cards UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileSummaryCards.tsx` | PD-3267 | Client component (`"use client"`). Renders the cards row inside `<section aria-labelledby="profile-summary-heading"><h2 sr-only>Profile summary</h2><div grid>{5 cards}</div>{shared stub message slot}</section>`. Owns four local sub-components (`CardChrome`, `NavigatingCard`, `StubCard`) and two pure resolution helpers (`resolveDocuments`, `resolveRecentActivity`), the `MOCK_DOCUMENT_COUNTS` v1 mock map, the `STUB_MESSAGE_DURATION_MS` constant (6000 ms), the `activeStub` cluster-level state, the `stubTimerRef` timer ref, and the `handleStubTap` callback that enforces the single-slot rule. | PD-876 §2.1 (Option B surface shape) · §3 (per-card spec) · §3.6 (Pending requests navigating-placeholder exception) · §5 (placeholder pattern) · §5.3 (single-slot rule) · §6 (telemetry — Shape B) · ADR-2 below (single client component) |
| `profile-summary-copy.ts` | PD-876 (spec) · PD-3267 (file) | The single source of truth for every string the cards row renders: the visually-hidden landmark heading, the five card titles, the per-state micro-lines, the ARIA templates, the em-dash placeholder value, the two stub messages (medications + providers), and the six relative-time format strings. Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only need one import for both surfaces' microcopy concerns (the helper is intentionally shared — a future locale-aware version touches only one function). | PD-876 Appendix B (verbatim copy table) |
| `format-relative-time.ts` | PD-3267 | Pure formatters consumed by the Recent activity card: `formatRelativeTime(updatedAt, isNewlyCreated, now?)` (the card's primary value — `Today`, `{n} days ago`, `1 week ago`, `{n} weeks ago`, `{n} months ago`, `Over a year ago`, with the `Just created` short-circuit when `isNewlyCreated === true`) and `formatLastUpdatedDate(updatedAt)` (the absolute date for the `Last updated {date}` micro-line, hardcoded `en-US` + `timeZone: 'UTC'` for parity with `format.ts`'s `formatBornDate`). All defensive guards (unparseable / future-dated `updatedAt`) live here, not in the mapper. `now` is injected as a parameter for testability. | PD-876 §3.3 (boundaries + edge cases) · Appendix B B.6 (sentence-case rule) |
| `profile-summary-handlers.ts` | PD-3267 | Pure URL builder. `buildSummaryHrefs(profile)` returns a `SummaryCardHrefs` object with the three navigating destinations (`documents`, `activity`, `requests`), each appended with `?profileId=…&profileName=…` via `URLSearchParams`. Mirrors `profile-hero-handlers.ts`'s pattern (PD-872) — same encoding strategy, same denormalisation of `profileName` onto the URL. Active medications and Linked providers don't navigate at v1, so their destinations are deliberately absent from this contract. No React, no fetch, no UI imports — safe from anywhere. | PD-876 §3 (per-card on-tap destinations) · PD-872's URL-encoding pattern (sibling) |
| `index.ts` | PD-865 (shape) · extended by PD-871 + PD-872 + PD-3267 | Barrel — re-exports `ProfileSummaryCards` (default), `PROFILE_SUMMARY_COPY`, `ProfileSummaryCopy`, `buildSummaryHrefs`, `SummaryCardHrefs`, `formatRelativeTime`, `formatLastUpdatedDate` (plus the inherited PD-865 + PD-871 + PD-872 hero exports). | — |

### 1.2 Cards domain & telemetry layer

| File | Owner | Role | Spec |
|---|---|---|---|
| `src/lib/profile-detail/types.ts` | PD-865 (shape) · PD-871 (`age` + `dob`) · **PD-3267 extended with `updatedAt: string`** | Defines `DetailProfile` (the UI-shaped, camelCase view-model). PD-3267 added the required (non-optional) `updatedAt` field — required because the DTO always supplies it (`updated_at` is a backend-write-side audit timestamp, not an editorial-content field that could be absent). The Recent activity card derives both its value (relative-time string) and micro-line (absolute date) from this single field. | PD-876 §3.3 (boundaries) · ADR-7 below (`updatedAt` required, not optional) |
| `src/lib/profile-detail/hero-telemetry.ts` | PD-872 (created) · **PD-3267 extended with `SUMMARY_CARD_ACTION_IDS` + `ProfileDetailActionId` union + widened `trackHeroAction` signature** | Telemetry seam shared between the hero subtree (PD-869) and the cards subtree (PD-875). PD-3267 added `SUMMARY_CARD_ACTION_IDS` (closed enum of five new events: `view-documents`, `view-activity`, `view-medications-stub`, `view-providers-stub`, `view-requests`), the `SummaryCardActionId` type, the `ProfileDetailActionId` union (`HeroActionId \| SummaryCardActionId`), and widened `trackHeroAction(action: ProfileDetailActionId, context)` so both surfaces share one helper, one analytics consumer, one `[hero-action]` console namespace. v1 sink remains `console.info('[hero-action]', { action, profileId, profileType, at })` — same payload shape, same `at` ISO timestamp. | PD-876 §6 (telemetry contract) · §6.3 (Shape B chosen) · ADR-6 below (zero-rename extension) |

### 1.3 DTO / mapper extensions for `updatedAt` (PD-3267)

| Layer | File | Role | Notes |
|---|---|---|---|
| **DTO** | `src/lib/dto/profile.ts` | Already declared `updated_at: z.string()` (existed pre-PD-3267 — added by PD-866's data-layer pattern). No PD-3267 change here. | The wire field is `updated_at` (snake_case); the mapper renames it. |
| **Mapper** | `src/lib/mappers/profile.ts` | `toDetailProfile(dto)` extended with `updatedAt: dto.updated_at`. One-line addition; preserves the existing snake_case → camelCase renaming convention. | No defensive guard needed — Zod has already validated `updated_at` is a string at parse time; defensive parsing of the string into a Date happens in `format-relative-time.ts`. |
| **Fixtures** | `src/lib/api/_mocks/profile-fixtures.ts` | All seven canonical seeds and `synthesizeProfileDto(id)` already carried `updated_at` from PD-866's data-layer pattern. The Recent activity card derives its value from this field; PD-3267 introduced no fixture changes. | The seeded `2026-04-10T08:00:00.000Z` is the same across all seven fixtures; combined with the test session date (recorded in QA's spreadsheet header), the relative-time output is deterministic per session. |

### 1.4 Page composition — `src/app/(protected)/family-vault/[profileId]/page.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · **PD-3267 extended `sections` prop with React fragment** | Server component entry point. PD-3267 wrapped the registry-driven `sections.map(...)` in a React fragment (`<>...</>`) and inserted `<ProfileSummaryCards profile={profile} />` as the **first child** of that fragment. The cards row therefore renders inside the shell's `sections` column (the same `<div className="flex min-w-0 flex-col gap-lg">` that hosts the registry sections), immediately below the hero `<section>` and immediately above the first registry section. | PD-876 §2.1 (Option B surface shape) · ADR-1 below (composition via `sections` prop's first child) |

### 1.5 Inherited / shared dependencies

These files are not owned by PD-875's subtree but the cards depend on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the cards use |
|---|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | PD-870 (spec) · PD-871 (file) | `interpolate(template, vars)` helper — re-exported from `profile-summary-copy.ts` so call sites import a single source. Sharing the helper is deliberate per ADR-6 below. |
| `src/components/family-vault/FamilyProfileCard.ts` (`ProfileType` type) | PD-714 area | `ProfileType` domain enum (`self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`). Used by `HeroActionContext.profileType` (shared with the hero subtree). |
| `src/components/ui/Card.tsx` + `src/components/ui/CardContent.tsx` | shared | Card container for all five summary cards. The `transition-shadow group-hover:shadow-md` motion comes from the primitive's existing classes — no new motion introduced by PD-3267. |
| `src/config/routes.ts` | shared | `ROUTES.uploads`, `.timeline`, `.requests` — destinations for `buildSummaryHrefs`. (`ROUTES.shares` is hero-only; no cards card navigates to it.) |
| `src/lib/utils.ts` (`cn`) | shared | Tailwind class composer for the per-variant `cardBg` overlay. |
| `lucide-react` (`FileText`, `History`, `Pill`, `Stethoscope`, `Inbox`, `LucideIcon`) | external | The five card icons. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>` and lands on the cards row. PD-867 §2 owns the route-level chain (URL → `page.tsx` → `getProfileById` → `toDetailProfile` → `<ProfileDetailShell>`). PD-874 §2 picks up at the shell composing the hero. PD-878 picks up at the shell composing the `sections` prop's first child.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here, PD-874 §2 covers hero)      │
│    - <ProfileDetailShell                                                  │
│        hero={<ProfileHero profile={profile} />}                          │
│        sections={                                                         │
│          <>                                                               │
│            <ProfileSummaryCards profile={profile} />   ← PD-3267         │
│            {sections.map(...)}                          ← PD-865         │
│          </>                                                              │
│        } />                                                               │
│    - Shell wraps `sections` in <div class="flex min-w-0 flex-col          │
│      gap-lg"> — the cards row and the registry-driven sections share     │
│      this single column, separated by `gap-lg` between siblings           │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. <ProfileSummaryCards profile={profile}>  (client component;           │
│    SSR'd then hydrated)                                                  │
│    - useState(activeStub: SummaryCardActionId | null = null)             │
│    - useRef<NodeJS.Timeout | null>(stubTimerRef = null)                  │
│    - hrefs = useMemo(() => buildSummaryHrefs(profile), [profile])        │
│      // { documents, activity, requests }                                 │
│    - telemetryContext = useMemo(                                         │
│        () => ({ profileId, profileType }),                               │
│        [profile.id, profile.profileType])                                │
│    - emit = useCallback((id) => trackHeroAction(id,                      │
│        telemetryContext), [telemetryContext])                            │
│    - handleStubTap = useCallback((id) =>                                  │
│        emit(id) → clearTimeout(stubTimerRef.current) →                   │
│        setActiveStub(id) → stubTimerRef.current = setTimeout(            │
│          () => setActiveStub(null), 6000), [emit])                       │
│    - useEffect cleanup: clearTimeout on unmount                          │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Per-card data resolution (pure, in-component helpers)                 │
│    - documents = resolveDocuments(profile)                                │
│        → { count: MOCK_DOCUMENT_COUNTS[profile.id] ?? 0,                  │
│            isZero: count === 0 }                                          │
│    - recentActivity = resolveRecentActivity(profile)                     │
│        → if profile.isNewlyCreated:                                       │
│            { isZero: true, value: "Just created",                         │
│              microLine: "Add details to bring it to life",                │
│              ariaLabel: interpolate("Add details for {firstName}", …) }   │
│        → else:                                                            │
│            { isZero: false,                                               │
│              value: formatRelativeTime(profile.updatedAt, false),         │
│              microLine: interpolate("Last updated {date}",                │
│                { date: formatLastUpdatedDate(profile.updatedAt) }),       │
│              ariaLabel: interpolate(ariaTemplateLive, vars + date) }      │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. Cards row renders                                                     │
│    <section aria-labelledby="profile-summary-heading"                    │
│             class="flex flex-col gap-sm">                                │
│      <h2 id="profile-summary-heading" class="sr-only">                   │
│        Profile summary                                                    │
│      </h2>                                                                │
│      <div class="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-5"> │
│        <NavigatingCard variant="live"        href={hrefs.documents}/>   │ ← Documents
│        <NavigatingCard variant="live"        href={hrefs.activity} />    │ ← Recent activity
│        <StubCard       variant="placeholder" onTap={handleStubTap('view-medications-stub')} /> │ ← Active medications
│        <StubCard       variant="placeholder" onTap={handleStubTap('view-providers-stub')}   /> │ ← Linked providers
│        <NavigatingCard variant="placeholder" href={hrefs.requests} />    │ ← Pending requests (nav-placeholder)
│      </div>                                                              │
│      {stubMessage && (                                                   │
│        <div role="status" class="rounded-lg border …">                   │
│          {interpolate(activeCopy.stubMessage, { firstName })}            │
│        </div>                                                            │
│      )}                                                                  │
│    </section>                                                            │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    4. Streamed HTML
                       (hydration adds the onClick handlers + activates
                        the cluster-level stub-message state)
```

### 2.1 Interaction flow per card (post-hydration)

| Card | Click path | Telemetry timing | Navigation / side-effect |
|---|---|---|---|
| `Documents` | `<Link href={hrefs.documents} onClick={onTap}>` → `onTap` calls `emit('view-documents')` → `<Link>` triggers navigation | Telemetry fires *before* `<Link>` initiates navigation (synchronous handler) | `/uploads?profileId=…&profileName=…` |
| `Recent activity` | Same pattern with `hrefs.activity`, `emit('view-activity')` | Same | `/timeline?profileId=…&profileName=…` |
| `Active medications` | `<button onClick={() => handleStubTap('view-medications-stub')}>` → `emit('view-medications-stub')` → `clearTimeout(stubTimerRef.current)` → `setActiveStub('view-medications-stub')` → 6000 ms `setTimeout` to clear | Telemetry fires synchronously before timer setup | (none — reveals shared stub message) |
| `Linked providers` | Same pattern with `'view-providers-stub'` | Same | (none — reveals shared stub message; **replaces** the medications message if active) |
| `Pending requests` | `<Link href={hrefs.requests} onClick={onTap}>` → `onTap` calls `emit('view-requests')` (NOT `view-requests-stub`) → `<Link>` triggers navigation | Telemetry fires *before* `<Link>` initiates navigation | `/requests?profileId=…&profileName=…` |

### 2.2 Server vs client boundaries

| Module | Bundle | Why |
|---|---|---|
| `page.tsx` | Server only | Resolves profile + composes `<ProfileSummaryCards>` as a child of `<ProfileDetailShell>`. |
| `profile-summary-copy.ts` | Server-safe (no directive) | Pure data + a re-exported string-substitution helper. |
| `format-relative-time.ts` | Server-safe (no directive) | Pure functions; no React, no DOM. `Date.now()` defaulting in `formatRelativeTime` is hydration-safe because the formatter is only ever called inside `ProfileSummaryCards` (a client component) — server-side first-paint and post-hydration second-paint may compute different `now`s, but the seeded `2026-04-10T08:00:00.000Z` is far enough in the past that no boundary flips between the two. |
| `profile-summary-handlers.ts` | Server-safe (no directive) | Pure URL builder (`URLSearchParams` is universal). |
| `hero-telemetry.ts` | Server-safe (no directive) | Pure function; the `console.info` sink works in both bundles. The `if (typeof console === "undefined") return;` guard makes it tolerant of any oddball runtime. |
| `ProfileSummaryCards.tsx` | Client (`"use client"`) | Owns React state (`activeStub`), refs (`stubTimerRef`), effects (cleanup), and event handlers (`onClick`). See ADR-2 for why the whole component is client (rather than a server parent + a thin client island). |

### 2.3 Why one client component instead of a server parent + client island (ADR-2)

PD-3267 considered three boundary placements:
- **Option A** — server `<section>` + 5 sibling components, with the 2 stub cards as client islands and the 3 navigating cards as server-rendered `<Link>`s. Rejected: the `activeStub` state has to live somewhere shared across the 2 stub cards (single-slot rule from PD-876 §5.3); placing it on a parent client island that wraps just those 2 cards would force a fragmented DOM (`<server-section><link/><link/><client-island><button/><button/></client-island><link/></server-section>`), breaking the equal-column visual contract across the grid because the client island would render as a single grid cell containing both stub cards instead of as two siblings.
- **Option B** — server `<section>` + a client island that wraps **all five cards** so the stub state can live on the cluster wrapper. Rejected: the wrapper would then own state but not interaction handlers (the navigating cards' `<Link>` handlers would still fire from the children); the resulting indirection (state on the wrapper, handlers on the children, telemetry context computed on the wrapper but consumed by children) is more complex than just promoting the entire surface to a client component.
- **Option C** — single `"use client"` component for the entire surface (`<section>` + 5 cards + stub-message slot). **Selected.** Mirrors `ProfileHeroQuickActions.tsx`'s decision under PD-871 (the hero's identity card is a server component, the five-action cluster is a single client component). The whole-component-is-client cost is paid once on hydration; in exchange the layout grid is one parent owning equal-column children, the stub state is straightforward, and the telemetry context is computed once via `useMemo` and shared across all five cards.

The cost of this decision: the entire cards row hydrates client-side. For v1 this is acceptable — the `profile` prop is small, the component is ~480 lines (including comments + sub-components), and the only client-only work is `useState` + `useRef` + a timer. A future ticket that wanted to ship the surface as RSC-only (e.g. for a marketing-page variant of the profile detail) would need to restructure around this decision; PD-878 logs that as a Known limitation in §6.

### 2.4 Where the cards row sits in the DOM (ADR-1 — composition via `sections` prop's first child)

PD-3267 considered three placement strategies:
- **Option α** — extend `ProfileDetailShell.tsx` with a third named slot (`summary`) sandwiched between `hero` and `sections`. Rejected: would have required editing the shell (out of PD-3267's scope per the spec's "implementation routes around the shell" note); would have established a precedent of one named slot per surface, which doesn't scale.
- **Option β** — render the cards row **inside** the hero `<section>` (as a third sibling card after identity + Quick Actions). Rejected: would have placed the cards inside the hero landmark region, breaking the conceptual separation (the hero is "who is this person" + "what can I do for them"; the cards are "what's in this profile right now"). NVDA / VoiceOver landmark navigation would have collapsed the two regions into one.
- **Option γ** — render the cards row as the **first child** of the React fragment passed to `<ProfileDetailShell>`'s `sections` prop. **Selected.** The shell's `sections` slot is wrapped in a `<div className="flex min-w-0 flex-col gap-lg">`; passing `<>...</>` as the prop value makes that wrapper the parent of the cards row AND the registry-driven section stack, separated by the wrapper's `gap-lg`. The cards row sits visually between the hero and the first section, gets its own `<section aria-labelledby="profile-summary-heading">` landmark (so screen-reader users can navigate to it), and contributes one extra `<h2>` to the page (visually hidden via `sr-only`). No shell changes; no new ADR-2 slot; no precedent for one-slot-per-surface scaling.

This matters for any future ticket that wants to add a fourth top-level surface (e.g. a profile activity timeline, an invitation banner): keep extending the `sections` prop's fragment, not the shell's slot list.

### 2.5 Why the stub message lives in one shared slot (PD-876 §5.3)

The Active medications and Linked providers cards both reveal an inline status message on tap. Three placement options were considered:

- **Option α** — per-card stub slot inside each `<StubCard>`. Rejected: tapping medications then providers in quick succession would render two `<div role="status">` elements simultaneously, doubling the page's status announcements and creating a visual race for the user's attention. Breaks the page-geometry-stable goal from PD-876 §5.3.
- **Option β** — a global toast inside `<ProfileDetailShell>`. Rejected: toasts conflict with the calm-deferral tone (PD-876 §4.1) — slide-in animations + auto-dismiss + top-of-viewport positioning all read as "look at me!"; the spec wants the message to read as an honest acknowledgment of "this isn't built yet", which an inline status under the cards row achieves and a toast does not.
- **Option γ** — single shared `<div role="status">` slot at the cluster level (inside `<ProfileSummaryCards>`'s `<section>`, after the grid). **Selected.** The cluster owns one piece of state (`activeStub: SummaryCardActionId | null`); tapping a stub card calls `clearTimeout` on any outstanding timer, sets `activeStub` to the new id (which **replaces** any visible message rather than stacking a second one), and starts a fresh 6000 ms timer. Re-tapping the same card resets the timer cleanly. Tapping a navigating card while a stub message is visible doesn't pre-clear the message — the user is leaving the page anyway, and the cleanup `useEffect` clears the timer on unmount.

This single-slot rule is the reason the surface is one client component (ADR-2): two `<StubCard>`s sharing one slot need a parent that owns the slot's state.

---

## §3 — Extension recipes

Concrete, copy-pasteable how-tos for the most likely future edits. Each recipe names the **owning ticket** so authors can cross-reference the design intent, plus the **PD-877 scenario** that regression-guards the change.

### Recipe A — Add a sixth summary card · *Future ticket — typically PART 2 scope*

The 5-card cluster is a deliberate hierarchy (PD-876 §1.1 + §3.7). Adding a sixth requires touching four files and re-balancing the responsive grid math. This recipe documents the safe sequence.

1. **Decide the card type.** New cards fall into one of three shapes per PD-876 §3.1:
   - **Live** (and Live-zero) — has v1 data → uses `<NavigatingCard variant="live">`.
   - **Placeholder** — no v1 data + no destination route → uses `<StubCard variant="placeholder">`. Carries a stub message string (PD-876 §5.2) and a `*-stub` telemetry id.
   - **Placeholder, navigating** — no v1 count + destination route exists (the Pending requests carve-out from PD-876 §3.6) → uses `<NavigatingCard variant="placeholder">`. Bare telemetry id (no `-stub` suffix). Carries no stub message.

2. **Extend the microcopy constant** in `src/components/profile-detail/profile-summary-copy.ts`. Append a new entry under `cards`. Use the existing keys as templates per the chosen card type:
   ```ts
   notes: {
     title: "Notes",                                         // 1-2 words, sentence case
     microLine: "Not yet tracked",                           // for placeholder
     placeholderValue: "—",                                  // U+2014 em-dash
     ariaTemplate: "Notes for {firstName} — not yet tracked",
     stubMessage:
       "Note-taking is on the way. We'll surface saved notes for {firstName} here once available.",
   },
   ```
   Update `docs/usability/pd-876-profile-context-summary-copy.md` Appendix B in the same change so the PD-877 microcopy-parity scenario (S14) keeps passing.

3. **Extend the telemetry enum** in `src/lib/profile-detail/hero-telemetry.ts`. Append a new id to `SUMMARY_CARD_ACTION_IDS`:
   ```ts
   export const SUMMARY_CARD_ACTION_IDS = [
     "view-documents",
     // …
     "view-requests",
     "view-notes-stub",         // new (placeholder card)
     // OR
     "view-notes",              // new (live or navigating-placeholder card)
   ] as const;
   ```
   The `as const` guarantees the union type updates compile-time everywhere `SummaryCardActionId` (and `ProfileDetailActionId`) is referenced.

4. **If the new card navigates, extend the URL builder** in `src/components/profile-detail/profile-summary-handlers.ts`. Add a new key to the `SummaryCardHrefs` interface and the returned object:
   ```ts
   export interface SummaryCardHrefs {
     documents: string;
     activity: string;
     requests: string;
     notes: string;       // new
   }

   export function buildSummaryHrefs(profile: DetailProfile): SummaryCardHrefs {
     // …
     return {
       // …
       notes: `${ROUTES.notes}?${qs}`,    // requires a routes.ts addition too
     };
   }
   ```

5. **Add the card to the cluster** in `ProfileSummaryCards.tsx`. Insert a new card render block following the per-shape template (the existing 5 cards are the recipe). For a placeholder-stub card:
   ```tsx
   const notesCopy = PROFILE_SUMMARY_COPY.cards.notes;
   const notesCard = (
     <StubCard
       icon={StickyNote}
       title={notesCopy.title}
       value={notesCopy.placeholderValue}
       microLine={notesCopy.microLine}
       ariaLabel={interpolate(notesCopy.ariaTemplate, vars)}
       variant="placeholder"
       onTap={() => handleStubTap("view-notes-stub")}
     />
   );
   ```
   And widen `handleStubTap`'s `Extract<...>` parameter to include the new id:
   ```ts
   const handleStubTap = useCallback(
     (action: Extract<SummaryCardActionId, "view-medications-stub" | "view-providers-stub" | "view-notes-stub">) => { ... },
     [emit],
   );
   ```
   Add the new card to the JSX render order:
   ```tsx
   <div className="grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-5">
     {documentsCard}
     {recentActivityCard}
     {medicationsCard}
     {providersCard}
     {requestsCard}
     {notesCard}        // new
   </div>
   ```
   And extend the `stubMessage` ternary if the new card is a stub:
   ```ts
   const stubMessage =
     activeStub === "view-medications-stub" ? interpolate(medsCopy.stubMessage, vars) :
     activeStub === "view-providers-stub"   ? interpolate(providersCopy.stubMessage, vars) :
     activeStub === "view-notes-stub"       ? interpolate(notesCopy.stubMessage, vars) :
     null;
   ```

6. **Re-balance the responsive grid math.** Today the desktop layout is `lg:grid-cols-5` (each card occupying one column). A sixth card breaks that arithmetic — choose:
   - **Promote desktop to 6-col**: switch `lg:grid-cols-5` → `lg:grid-cols-6`; recompute tablet (today `sm:grid-cols-2`, two rows of 2 + one row of 1; with 6 cards becomes 3 rows of 2).
   - **Spill to a second desktop row**: keep `lg:grid-cols-5`; the sixth card wraps to a second row alone. Visually awkward; reject unless the sixth card is genuinely lower priority than the rest.
   - **Promote desktop to 3 across × 2 rows**: switch `lg:grid-cols-5` → `lg:grid-cols-3`; both rows hold three cards each. This rebalances the visual hierarchy more aggressively.

   The first option is least disruptive but requires re-running PD-877 S3 (per-breakpoint layout sweep) and confirming no card wraps to a third row at any breakpoint. Document the chosen balance in PD-876 §2.2.

7. **Update PD-877's QA scenarios.** Add a row to S2's per-shape × per-card matrix. Add the new event id to Appendix C. Re-run S3 (responsive layout) at every breakpoint to confirm the new grid math. If the new card is a stub, add a mid-window-tap test to S7 (verify it replaces the medications/providers stubs cleanly per the single-slot rule).

### Recipe B — Promote a placeholder card to Live · *PD-879+ data-wiring follow-ups*

The Active medications, Linked providers, and Pending requests cards are placeholders because their v1 data sources don't exist (medications + providers) or expose the count (requests). When a real source lands:

**For Active medications or Linked providers (placeholder-stub → live):**

1. **Add the data source.** Whichever pattern the project adopts (TanStack Query, server-side hook, RSC fetch — see PD-866 for the existing data-layer pattern). Returns either a count (number) or a richer aggregate (active + total).
2. **Extend `ProfileSummaryCards.tsx` with a `resolveMedications` (or `resolveProviders`) helper** mirroring `resolveDocuments`. Returns `{ count, isZero }`.
3. **Promote the card from `<StubCard>` to `<NavigatingCard variant="live">`**. Replace the `onTap={() => handleStubTap('view-medications-stub')}` with `href={hrefs.medications}` + `onTap={() => emit('view-medications')}`. The card now navigates to a real destination route.
4. **Extend `buildSummaryHrefs`** with the new `medications` (or `providers`) key.
5. **Update the telemetry enum** in `hero-telemetry.ts`. Replace `'view-medications-stub'` with `'view-medications'` (or add `'view-medications'` alongside and delete the `*-stub` id once no fixtures exercise it). Note: the rename intentionally surfaces every stale call site at compile time. Don't keep the old `*-stub` id around as an alias.
6. **Update the microcopy** in `profile-summary-copy.ts`. Promote the card's entry from the placeholder shape (`microLine: "Not yet tracked"`, `placeholderValue: "—"`, `stubMessage: "..."`) to the live shape (`microLineLive: "Active medications for {firstName}"`, `microLineZero: "Nothing prescribed"`, `ariaTemplateLive: "View {count} active medications for {firstName}"`, `ariaTemplateZero: "Add medications for {firstName}"`). Delete `placeholderValue` and `stubMessage`. Update PD-876 Appendix B in the same change.
7. **Tidy the `handleStubTap`'s `Extract<...>` parameter** in `ProfileSummaryCards.tsx` to remove the now-obsolete id.
8. **Update PD-876 §3.4 / §3.5** (per-card spec for medications / providers) to ratify the new live shape.
9. **Update PD-877's S2 (per-card-state branches)** with the new card-state expectations per fixture; remove the old placeholder-card row, add the new live + live-zero rows.

**For Pending requests (placeholder-navigating → live):**

The Pending requests card already navigates; only the value treatment changes from `—` to a real count.

1. **Add a `resolveRequests` helper** mirroring `resolveDocuments`. Returns `{ count, isZero }`.
2. **In the existing `requestsCard` JSX**, change `value={requestsCopy.placeholderValue}` to `value={String(requests.count)}`, `microLine={requestsCopy.microLine}` to a branched live-vs-zero micro-line per the existing Documents pattern, and `variant="placeholder"` to `variant="live"`. The `<NavigatingCard>` wrapper element doesn't change.
3. **Update the microcopy** to add `microLineLive` / `microLineZero` / `ariaTemplateLive` / `ariaTemplateZero` keys; keep `title`. Delete `placeholderValue`, `microLine` (the placeholder one), and `ariaTemplate` (the placeholder one). Update PD-876 §3.6 to ratify Pending requests is now Live.
4. **Telemetry id stays `view-requests`** (it was already the bare form per PD-876 §3.6 — see ADR-5 in this doc for why). No enum changes.

### Recipe C — Smooth the 28-day "1 month ago" relative-time boundary · *PD-876 §3.3 spec amendment*

PD-877 logged a coverage gap: at gap-28 days, `formatRelativeTime` returns `0 months ago` because `Math.floor(28 / 30) === 0`. The behaviour is intentional per the current spec but reads oddly. To smooth it:

1. **Update PD-876 §3.3 first.** Choose the new boundary semantics. Two natural options:
   - **Carry "1 month ago" from gap-28 onwards** (use `Math.round` instead of `Math.floor`, or `Math.max(1, Math.floor(days / 30))`).
   - **Bridge gap-28 to gap-29 with a "4 weeks ago" output** (extend the weeks-ago band from `< 28` to `< 30` and start the months band at `>= 30`).
2. **Update `formatRelativeTime`** in `format-relative-time.ts`. The change is one-liner per option:
   ```ts
   // Option 1 — carry "1 month ago" minimum
   const months = Math.max(1, Math.floor(days / 30));

   // Option 2 — extend weeks band, start months at 30
   if (days < 30) { return interpolate(weeksAgo, { n: String(Math.floor(days / 7)) }); }
   const months = Math.floor(days / 30);
   ```
3. **Update `PROFILE_SUMMARY_COPY.recentActivity.weeksAgo`** if Option 2 introduces a `4 weeks ago` output (already supported by the format string — no copy change needed).
4. **Update PD-877 S6 boundary table** with the new expected outputs for gap-28, gap-29.

### Recipe D — Pluralise "1 day ago" / "1 week ago" / "1 month ago" · *Future i18n ticket — would update PD-876 §3.3 spec first*

PD-877 logged a coverage gap: `formatRelativeTime` does not singularise — gap-1 returns `1 days ago`, gap-30 returns `1 months ago`. To fix:

1. **Update PD-876 §3.3** to ratify pluralisation rules. Decide whether to integrate `Intl.PluralRules` (proper i18n) or to hand-write singular branches (cheaper but English-only).
2. **Edit `format-relative-time.ts`.** For the cheap option:
   ```ts
   if (days < 7) {
     return days === 1
       ? PROFILE_SUMMARY_COPY.recentActivity.dayAgo          // new copy key: "1 day ago"
       : interpolate(PROFILE_SUMMARY_COPY.recentActivity.daysAgo, { n: String(days) });
   }
   // … and similarly for weeks / months
   ```
3. **Add new copy keys** to `PROFILE_SUMMARY_COPY.recentActivity`: `dayAgo: "1 day ago"`, `monthAgo: "1 month ago"`. (`oneWeekAgo: "1 week ago"` already exists.) Update PD-876 Appendix B.
4. **Update PD-877 S6 boundary table** with the new singular outputs at gap-1, gap-7, gap-30. The QA plan's pluralisation Coverage gap can then be closed.
5. **For the i18n option** (`Intl.PluralRules`), the `format-relative-time.ts` module would import `getLocale()` from a request-scoped helper (doesn't exist yet — would need to land first). The locale parameter would propagate through `formatRelativeTime(updatedAt, isNewlyCreated, now, locale)`. This is a larger change than PD-878 should design; defer to a dedicated i18n ticket.

### Recipe E — Wire real document count (replace `MOCK_DOCUMENT_COUNTS`) · *PD-879+ data-wiring*

The `MOCK_DOCUMENT_COUNTS` constant in `ProfileSummaryCards.tsx` is the single line that disappears when a real count source lands. Recipe:

1. **Pick the data-fetching pattern.** Two natural options:
   - **Add to `DetailProfile` directly.** Extend the DTO with `document_count: number`, the mapper with `documentCount: dto.document_count`, the type with `documentCount: number`. The cards row consumes `profile.documentCount` directly. Cheapest if the count is cheap on the backend; the card stays fully synchronous with profile fetch.
   - **Use a per-card query.** Add `useProfileDocumentCount(profileId)` (TanStack Query, RSC fetch, etc.). The card renders a loading skeleton on first paint, then the count when ready. More flexible but adds a loading state to design + a second fetch round-trip.
2. **Edit `resolveDocuments(profile)`** in `ProfileSummaryCards.tsx`. Replace `MOCK_DOCUMENT_COUNTS[profile.id] ?? 0` with the real source (`profile.documentCount` or `useProfileDocumentCount(profile.id).data ?? 0`).
3. **Delete the `MOCK_DOCUMENT_COUNTS` constant** from `ProfileSummaryCards.tsx`.
4. **Update PD-876 §3.2** to ratify the live source (the `MOCK_DOCUMENT_COUNTS` v1 contract becomes historical context).
5. **Update PD-877's S2 per-shape × per-card matrix.** The seeded fixtures' counts (`self: 0`, `sophia: 12`, `james: 47`, …) need to either move to the fixtures file (if the count rides on the DTO) or to the mock-query handler (if it's a separate query). The QA plan's matrix should be regenerated against the new source so the live counts on each fixture stay deterministic.
6. **Update §6.1 of this doc** to remove the `MOCK_DOCUMENT_COUNTS` Known limitation entry.

### Recipe F — Wire telemetry to a real analytics provider · *When telemetry infra lands (shared with PD-874 Recipe E)*

PD-874 Recipe E covers this in detail; the recipe is identical for the cards subtree because both surfaces share `trackHeroAction`. Three additional notes specific to the cards:

1. **The 5 new event ids in `SUMMARY_CARD_ACTION_IDS` ride on the same wire format** as the 6 hero ids. Don't introduce a separate `[summary-action]` console namespace — the analytics consumer can segment by inclusion in either enum (`HERO_ACTION_IDS` vs `SUMMARY_CARD_ACTION_IDS`).
2. **The `view-requests` event id** (Pending requests, navigating-placeholder card) is the bare form — it must NOT be renamed to `view-requests-stub` even though the card wears the placeholder visual treatment. The reasoning is in ADR-5 below.
3. **Migration timing.** When the analytics provider lands, the Active medications / Linked providers cards may still be placeholders. The `*-stub` event ids (`view-medications-stub`, `view-providers-stub`) are intentionally retained until those cards are promoted (Recipe B). The analytics dashboard can then chart "stub-tap rate" as a prioritisation signal for which placeholder card to wire to a real source first.

### Recipe G — Replace `<Card>`'s native hover-shadow with a Tooltip-style preview · *Future polish ticket*

The cards' hover treatment is the existing `<Card>` primitive's `transition-shadow group-hover:shadow-md`. A future polish ticket could add a hover-preview popover (e.g. "Documents — last 3: {names}") for the live cards. Recipe:

1. **Build or import a Tooltip / Popover primitive** that supports keyboard-trigger (so a keyboard-only user gets the preview without hovering). Radix UI ships both.
2. **Edit `<NavigatingCard>` in `ProfileSummaryCards.tsx`.** Wrap the inner `<Card>` in `<Popover trigger="hover focus" content={preview}>`. Keep the `<Link>` outer wrapper so the whole card stays clickable.
3. **Extend `resolveDocuments` (or per-card resolution helpers) to also return preview data.** Cheap on the server; cache-friendly.
4. **Don't add hover-preview to the placeholder cards.** Hovering a card with no data and getting "no data yet" is friction without value; the existing stub-message-on-tap pattern is sufficient.
5. **Update PD-877 S11** (screen-reader announcement matrix). Re-walk each AT and confirm the popover content reaches keyboard / screen-reader users (`aria-describedby` association).

---

## §4 — Local-dev runbook

### 4.1 Required environment

The cards row inherits PD-867 §4.1's env: `NEXT_PUBLIC_USE_MOCK_API=true` (default) + `NEXT_PUBLIC_API_BASE_URL` unset. No new env vars introduced by PD-875's subtree.

### 4.2 Surface state probes (mock mode)

| To see this state | Visit this URL | What you'll see |
|---|---|---|
| **Documents Live** (high-count branch) | `/family-vault/james` | Documents card value `47`, micro-line `On file for James`. The other 4 cards: Recent activity Live, 3 placeholders. |
| **Documents Live** (mid-count branch) | `/family-vault/sophia` | Documents card value `12`, micro-line `On file for Sophia`. |
| **Documents Live** (single-digit branch) | `/family-vault/uncle-robert` | Documents card value `8`, micro-line `On file for Robert`. |
| **Documents Live-zero** | `/family-vault/self` | Documents card value `0`, micro-line `Nothing recorded yet`, ARIA `Add the first document for You`. Recent activity Live (relative-time string). |
| **Recent activity Live-zero** + **Documents Live-zero** | `/family-vault/baby-liam` | Recent activity card value `Just created`, micro-line `Add details to bring it to life` (`is_newly_created: true`). Documents value `0` (newly created profile has no documents either). 3 placeholders unchanged. |
| **Synthesized profile** (the wizard's destination) | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | Same shape as `baby-liam` for cards: Documents Live-zero (count 0 via `?? 0` fallback), Recent activity Live-zero (`Just created` — synthesizer sets `is_newly_created: true`), 3 placeholders. Destination URLs include `profileName=Newly+created+profile` (URL-encoded space). |

### 4.3 Telemetry probe

Open DevTools → Console. Visit `/family-vault/sophia`. Tap each card in order, returning to the cards row between taps (Back button for navigations; for stub cards, just observe the message).

Expected console output (5 distinct breadcrumbs, in DOM order):
```
[hero-action] {action: 'view-documents',         profileId: 'sophia', profileType: 'child', at: '...'}
[hero-action] {action: 'view-activity',          profileId: 'sophia', profileType: 'child', at: '...'}
[hero-action] {action: 'view-medications-stub',  profileId: 'sophia', profileType: 'child', at: '...'}   ← stub card
[hero-action] {action: 'view-providers-stub',    profileId: 'sophia', profileType: 'child', at: '...'}   ← stub card
[hero-action] {action: 'view-requests',          profileId: 'sophia', profileType: 'child', at: '...'}   ← navigating-placeholder, NOT view-requests-stub
```

Repeat on `/family-vault/margaret` (care-managed) — every breadcrumb's `profileType` is `care-managed` (kebab-case, NOT `care_managed`). Cross-references PD-873 H16 (the same domain-enum bridge guarantee for the hero subtree).

> **Tip:** enable DevTools → ⋮ → Settings → Preferences → "Preserve log" before tapping navigating actions, so the breadcrumb survives the page transition.

### 4.4 Stub-message single-slot probe

Tap Active medications on any profile. Start a stopwatch. Watch the inline `<div role="status">` appear below the cards row. The message should auto-hide at the 6-second mark.

Re-tap mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap, NOT vanish at the original 6-s mark. This verifies the `clearTimeout(stubTimerRef.current)` reset path.

Tap Active medications, then 2 seconds in tap Linked providers. The message text must REPLACE (now showing the providers stub), and the timer restart from the providers tap. Verify the DOM contains exactly ONE `<div role="status">` at all times (run `document.querySelectorAll('[role="status"]').length` in the console — should always be 0 or 1, never 2). This verifies the cluster-level single-slot rule from PD-876 §5.3 / ADR-4 in this doc.

Tap Active medications, then immediately navigate away (tap the breadcrumb's `Family Vault` link). Return to the profile. The message must NOT be visible — verifies the `useEffect` cleanup path on unmount.

### 4.5 Relative-time formatter probe

The 6 boundaries in PD-876 §3.3 (`Today`, `{n} days ago`, `1 week ago`, `{n} weeks ago`, `{n} months ago`, `Over a year ago`) are not all reachable via the seeded fixtures' fixed `2026-04-10T08:00:00.000Z`. To exercise a specific boundary without editing fixtures, pass a crafted `now` to `formatRelativeTime`:

```javascript
// Run in DevTools console (the formatter isn't exported globally — paste inline):
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const seedDate = new Date("2026-04-10T08:00:00.000Z").getTime();

// Verify boundaries (fake `now` to simulate any gap):
const testCases = [
  { gap: 0,   expected: "Today" },
  { gap: 6,   expected: "6 days ago" },
  { gap: 7,   expected: "1 week ago" },
  { gap: 14,  expected: "2 weeks ago" },
  { gap: 30,  expected: "1 months ago" },
  { gap: 366, expected: "Over a year ago" },
  { gap: -1,  expected: "Today" },           // future-dated (clock drift) → defensive Today
];

// formatRelativeTime is imported into ProfileSummaryCards.tsx; verify by visiting a
// profile, modifying its updated_at fixture (or its DTO via mock), and reloading.
// For ad-hoc verification of the formatter logic, paste this into the console:
testCases.forEach(({ gap, expected }) => {
  const fakeNow = seedDate + gap * MS_PER_DAY;
  const updatedAt = new Date(seedDate).toISOString();
  // formatRelativeTime(updatedAt, false, fakeNow) === expected
  console.log(`gap=${gap} → expected="${expected}"`);
});
```

PD-877 §3.5 carries the canonical version of this probe with full boundary coverage.

### 4.6 Smoke commands

```bash
npx tsc --noEmit --skipLibCheck

npx next lint --dir src

npm run dev
```

The two pre-existing TypeScript errors documented in PD-867 §4.3 (`IncompleteSetupBanner.tsx`, `Drawer.tsx`) are still unrelated to PD-875's subtree. Treat as known baseline.

---

## §5 — Testing seam reference

Every public surface PD-877's QA scenarios consume. When extending the cards row, run the listed scenarios afterwards as the regression guard.

| Surface | Defined in | Public via | Contract | PD-877 scenarios that consume it |
|---|---|---|---|---|
| `formatRelativeTime(updatedAt, isNewlyCreated, now?)` | `format-relative-time.ts` | `index.ts` (`formatRelativeTime`) | `(string, boolean, number?) → string`. Returns `Just created` when `isNewlyCreated`. Otherwise: `Today` for `< 1 day` (and for unparseable / future). `{n} days ago` for 1–6 days. `1 week ago` for 7–13. `{n} weeks ago` for 14–27 (`Math.floor(days / 7)`). `{n} months ago` for 28 days–11 months (`Math.floor(days / 30)`, returns `0 months ago` at gap 28 — see Coverage gap in §6). `Over a year ago` once `months >= 12`. | S2 (per-card-state branches) · S6 (Recent activity Live + Live-zero + relative-time boundaries — the AC test of record) |
| `formatLastUpdatedDate(updatedAt)` | `format-relative-time.ts` | `index.ts` (`formatLastUpdatedDate`) | `string → string`. Returns `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })` formatted output (e.g. `April 10, 2026`). Returns the empty string on parse failure. | S2 · S6 (the micro-line atom) |
| `buildSummaryHrefs(profile)` | `profile-summary-handlers.ts` | `index.ts` (`buildSummaryHrefs`, `SummaryCardHrefs`) | `DetailProfile → SummaryCardHrefs`. Returns 3 URLs each appended with `?profileId=…&profileName=…` via `URLSearchParams`. Active medications and Linked providers are absent (no v1 destination). | S5 (Documents Live + Live-zero) · S8 (Pending requests navigating-placeholder) · S15 (synthesized profile end-to-end) |
| `SUMMARY_CARD_ACTION_IDS` (closed enum) | `hero-telemetry.ts` | direct (`@/lib/profile-detail/hero-telemetry`) | Five event ids: `view-documents`, `view-activity`, `view-medications-stub`, `view-providers-stub`, `view-requests`. The `*-stub` suffix marks events whose tap does NOT navigate. `view-requests` is the bare form even though Pending requests wears placeholder visuals (PD-876 §3.6 / ADR-5). | S6 · S8 · S16 (telemetry breadcrumbs per card-tap — the telemetry contract test of record) |
| `ProfileDetailActionId` (union type) | `hero-telemetry.ts` | direct | `HeroActionId \| SummaryCardActionId`. Eleven ids total (6 hero + 5 cards). `trackHeroAction`'s signature accepts the union so both subtrees use one helper. | S16 (cross-references PD-873 S6 — the hero's same-shape test) |
| `trackHeroAction(action, context)` | `hero-telemetry.ts` | direct | Side-effect only. v1 sink: `console.info('[hero-action]', { action, profileId, profileType, at })`. Captures `at` internally for consistency. Same payload shape across the 11 events emitted by both surfaces. | S16 (also exercised by PD-873 S6 for the hero ids) |
| `PROFILE_SUMMARY_COPY` (microcopy constant) | `profile-summary-copy.ts` | `index.ts` (`PROFILE_SUMMARY_COPY`, `ProfileSummaryCopy`) | The single source of truth for every cards string (landmark heading, 5 card titles, per-state micro-lines, ARIA templates, em-dash placeholder value, 2 stub messages, 6 relative-time format strings). Drift here is silent — PD-877 catches it. | S14 (banned-strings sweep + microcopy parity probe — the AC test of record for copy parity) |
| `interpolate(template, vars)` | `profile-hero-copy.ts` | `index.ts` (`interpolateHeroCopy`) **AND** re-exported from `profile-summary-copy.ts` | `(string, Record<string, string>) → string`. Replaces `{key}` tokens; unknown tokens drop to `""`. Shared with the hero subtree. | S2 (per-card ARIA labels include first name) · S11 (screen-reader announcement matrix — verifies `{firstName}`, `{count}`, `{date}` are substituted, not literal) |
| `<NavigatingCard>` (local component) | `ProfileSummaryCards.tsx` | not exported | `<Link>`-wrapped card. Used by Documents (`variant="live"`), Recent activity (`variant="live"`), and Pending requests (`variant="placeholder"`). The shared component is why Pending requests can wear placeholder chrome AND navigate (ADR-5). | S1 (cluster render) · S4 (placeholder uniformity) · S8 |
| `<StubCard>` (local component) | `ProfileSummaryCards.tsx` | not exported | `<button>`-wrapped card. Used by Active medications and Linked providers — the two cards whose data + destination are both missing at v1. Always `variant="placeholder"`. | S1 · S4 · S7 (single-slot stub mechanics) |
| Mock `MOCK_DOCUMENT_COUNTS` constant | `ProfileSummaryCards.tsx` | not exported | `Record<string, number>` of seeded counts (`self: 0`, `sophia: 12`, `james: 47`, `margaret: 23`, `baby-liam: 0`, `uncle-robert: 8`, `son-ethan: 19`). Synthesized ids fall through to `0` via `?? 0`. The single line that disappears when Recipe E lands. | S5 (Documents Live + Live-zero) · S15 (synthesized fallback to 0) |

---

## §6 — Known limitations + forward references

This section names **what this surface deliberately does not do today** and points at the ticket where each gap is owned (or "no ticket yet" where the limitation is acknowledged but not yet scheduled).

| Limitation | Owning ticket | Notes |
|---|---|---|
| Documents card uses `MOCK_DOCUMENT_COUNTS` (a hardcoded per-fixture-id map) instead of a real count source | [PD-879](https://glonextech.atlassian.net/browse/PD-879)+ data-wiring follow-ups | Synthesized profiles (any id not in the map) fall through to `0` via `?? 0` — consistent with the spec's Live-zero treatment. See Recipe E for the replacement procedure. |
| Active medications card is a placeholder-stub (em-dash value, `Not yet tracked` micro-line, 6-s stub message on tap) — no real medications data | No ticket yet | Stub message: `Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.` The `view-medications-stub` telemetry event lets us measure tap rate as a prioritisation signal. See Recipe B for the promotion procedure. |
| Linked providers card is a placeholder-stub — same treatment as Active medications | No ticket yet | Stub message: `Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.` Same Recipe B promotion procedure. |
| Pending requests card is a navigating-placeholder (em-dash value, real navigation to `/requests`) — no per-profile pending count | When `/requests` exposes per-profile count | The card already navigates and emits `view-requests` (NOT `view-requests-stub` — see ADR-5). The visual placeholder treatment retires once the count source lands. See Recipe B variant for navigating-placeholder → live. |
| Pluralisation of `1 day ago` / `1 week ago` / `1 months ago` is unreduced | No ticket yet | Per PD-876 §3.3's deliberately-simple format strings. Gap-1 renders `1 days ago`; gap-30 renders `1 months ago`. See Recipe D for the singularisation procedure. |
| The 28-day boundary renders `0 months ago` due to `Math.floor(days / 30)` | No ticket yet | Intentional per the current §3.3 rule. See Recipe C for the smoothing procedure. |
| Locale is hardcoded `en-US` in `formatLastUpdatedDate` | No ticket yet — shared with PD-874 (hero's `formatBornDate`) | Locale-aware formatting (`Last updated 10 April 2026` for en-GB) is a v2 concern; touching it requires deciding how locale propagates from request → server component. The cards' formatter would adopt whatever pattern the hero's formatter chooses. |
| Telemetry sink is `console.info` | No ticket yet — adopted when telemetry infra lands; shared with PD-874 | `trackHeroAction` is the seam (now widened to accept `ProfileDetailActionId`). See Recipe F. The closed-enum `SUMMARY_CARD_ACTION_IDS` (alongside `HERO_ACTION_IDS`) is the dashboard schema contract. |
| Recent activity's relative-time output may differ between server SSR and post-hydration second-paint due to `Date.now()` drift | No ticket yet — flagged informally; not user-visible at v1 | The seeded `2026-04-10T08:00:00.000Z` is far enough in the past that no boundary flips between SSR and hydration on a normal-load page. A future ticket that ships fixtures with `updated_at` near `Date.now()` would need to either freeze the SSR `now` (e.g. via a request-scoped helper) or accept the hydration-drift mismatch. |
| The cards row is a single client component (the entire surface hydrates client-side) | No ticket yet — design choice per ADR-2 | A future ticket wanting to ship the surface as RSC-only would need to restructure around this decision (split into 3 server-rendered links + 1 client island for stubs + 1 navigating-placeholder server link, with the stub state hoisted to a shared parent that owns just the 2 stub cards). |
| `profileName` in destination URLs is a denormalisation | Removable when destination pages adopt the same data-layer pattern as the grid (PD-866) — shared with PD-874 hero | Destinations could read `profileId` and re-fetch via a per-profile query; v1 includes `profileName` so pages can render "from {firstName}'s profile" without a second API round-trip. |
| The cards row contributes one extra `<h2>` (visually-hidden landmark heading) — page total is now 6 headings | No ticket yet — informational | PD-868 / PD-873 contracts assumed 5 headings (1 h1 + 4 section h2s); PD-877 ratifies the new total of 6. PD-879's section bodies will introduce additional headings (h3 and below); the heading-count contracts will need to be updated then. |
| The `<h2 id="profile-summary-heading">` uses Tailwind's `sr-only` for visual clipping | No ticket yet | The heading is screen-reader-readable but visually hidden (`position: absolute; width: 1px; height: 1px; …`). A future design refresh that wants to surface the heading visually would add a custom `<h2>` with explicit text styling and remove `sr-only`. |
| First-name with apostrophe (`O'Brien`) renders the apostrophe in the URL as `%27` | Acceptable — `URLSearchParams` round-trips correctly (shared with PD-874 hero) | Verified by PD-877 S15 + S8. Destination's `useSearchParams().get('profileName')` decodes back to `O'Brien`. |
| No analytics dashboard for the 5 telemetry events (or the 11 combined with hero) | Adopted with telemetry provider | PD-877 Appendix C is the schema; the dashboard implementer can import `SUMMARY_CARD_ACTION_IDS` directly to stay in lockstep. The combined view of `HERO_ACTION_IDS + SUMMARY_CARD_ACTION_IDS` is what the analytics consumer would join on. |

---

## §7 — Cross-references

| Document | Why you'd read it |
|---|---|
| [PD-876 — Profile Context Summary microcopy spec](../usability/pd-876-profile-context-summary-copy.md) | What every card string says + every interaction does. The truth source for any microcopy or behavioural change. |
| [PD-877 — Profile Context Summary Cards cross-device QA](../qa/pd-877-profile-summary-cards-cross-device-test.md) | What the cards row is *verified* to do. The 35 C-requirements are the regression contract for any future change. |
| [PD-874 — Profile Hero Header implementation](./pd-874-profile-hero-implementation.md) | Sibling implementation reference. Shares `interpolate()` (re-exported), `trackHeroAction()` (widened by PD-3267), and the `URLSearchParams`-encoding pattern for `profileName`. Read for the conventions PD-878 inherits. |
| [PD-873 — Profile Hero Header cross-device QA](../qa/pd-873-profile-hero-cross-device-test.md) | The hero's QA contract. Shares the device matrix, severity bands, and microcopy-parity sweep template that PD-877 mirrors 1:1. |
| [PD-867 — Profile Detail Route implementation](./pd-867-profile-detail-implementation.md) | The route's `page.tsx` / `loading.tsx` / `not-found.tsx` / `error.tsx`, the shell, the section registry, the data path that produces the `profile` prop the cards row consumes. |
| [PD-868 — Profile Detail Route cross-device QA](../qa/pd-868-profile-detail-cross-device-test.md) | The route's QA contract. PD-877 inherits the device matrix and severity bands; the cards row's `region: Profile summary` is the 7th landmark on the page (PD-868 contributed 6). |
| [PD-864 — Profile Detail Page Structure ADR](./pd-864-profile-detail-page-structure.md) | The structural ADR. ADR-2 (named-slot composition; the `sections` slot's contract). ADR-3 (registry-driven section stack). Both constrain how PD-878's ADR-1 (composition via `sections` prop's first child) had to be designed. |
| [PD-846 — Success State design](./pd-846-success-state-design.md) | The wizard's Success-state primary CTA navigates to `/family-vault/<crypto.randomUUID()>`. The synthesized-profile path the cards row must render coherently is owned there; the cards' Live-zero treatment for both Documents and Recent activity is what makes that landing feel intentional rather than empty. |

---

## §8 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-878 | Initial publication. File inventory enumerates everything that landed under PD-876 (microcopy spec — referenced) and PD-3267 (UI implementation: `ProfileSummaryCards.tsx`, `profile-summary-copy.ts`, `format-relative-time.ts`, `profile-summary-handlers.ts`, `index.ts` extension; `DetailProfile.updatedAt` field + mapper line; `hero-telemetry.ts` extension with `SUMMARY_CARD_ACTION_IDS` + `ProfileDetailActionId` union + widened `trackHeroAction`; `page.tsx` composition via the `sections` prop's first child). Request-lifecycle diagram captures the chain from shell composition through the cluster's hydration, per-card data resolution, JSX render order, and per-card interaction flow. Server vs client boundary table documents which modules cross which bundle. §2.3 records the Option C single-client-component decision (ADR-2 ratified inline). §2.4 records the Option γ composition-via-`sections`-prop decision (ADR-1 ratified inline). §2.5 records the single-shared-stub-slot decision (the implementation contract for PD-876 §5.3, inline in this section). Seven extension recipes cover the most likely future edits (add a sixth card, promote a placeholder card to Live, smooth the 28-day relative-time boundary, pluralise relative-time strings, wire real document count, wire telemetry to a real provider, add hover-preview popover). Local-dev runbook documents the per-state probes (mock-mode), the telemetry breadcrumb probe, the stub-message single-slot probe, and the relative-time formatter probe. Testing seam reference enumerates every public surface PD-877 consumes (`formatRelativeTime`, `formatLastUpdatedDate`, `buildSummaryHrefs`, `SUMMARY_CARD_ACTION_IDS`, `ProfileDetailActionId`, `trackHeroAction`, `PROFILE_SUMMARY_COPY`, `interpolate` re-export, `<NavigatingCard>` / `<StubCard>` local components, `MOCK_DOCUMENT_COUNTS` constant) with the contract and the regression-guard scenario for each. Known-limitations section names thirteen deliberate v1 gaps with their owning ticket (or "no ticket yet" where applicable), including the `MOCK_DOCUMENT_COUNTS` v1 mock, the two placeholder-stub cards (medications + providers), the navigating-placeholder Pending requests, the unreduced relative-time pluralisation, the 28-day boundary, the en-US-only date formatter (shared with PD-874), the `console.info` telemetry sink (shared with PD-874), the SSR-vs-hydration `now` drift, the single-client-component design choice, the `profileName` URL denormalisation (shared with PD-874), the new 6th heading on the page, the `sr-only` h2 visual treatment, the apostrophe-in-first-name URL encoding (shared with PD-874), and the missing analytics dashboard. Cross-references point at PD-876 (spec), PD-877 (verification), PD-874 (sibling hero implementation reference), PD-873 (sibling hero QA), PD-867 (parent route ops), PD-868 (parent route QA), PD-864 (structural ADR), and PD-846 (wizard's Success-state destination). Inline ADRs ratified: ADR-1 (composition via `sections` prop's first child), ADR-2 (single client component), ADR-3 (em-dash sentinel — implicit per PD-876 §4.2; codified here as a regression contract), ADR-4 (single shared stub-message slot), ADR-5 (Pending requests `view-requests` bare event id despite placeholder visuals), ADR-6 (telemetry Shape B — extend `SUMMARY_CARD_ACTION_IDS` + widen `trackHeroAction`'s union, no rename of `HeroActionId`), ADR-7 (`updatedAt: string` required on `DetailProfile`, not optional). |

---

## Appendix — Inline ADRs ratified by this implementation

The following design decisions were made during PD-3267 and are captured inline above. This appendix consolidates them as a single index for future authors.

| ADR | Decision | Located in | Owning rationale |
|---|---|---|---|
| **ADR-1** | The cards row is composed via the `sections` prop's first child (a React fragment), not a new shell slot. | §2.4 | Avoids editing `ProfileDetailShell.tsx` (out of PD-3267 scope); keeps the shell's slot count fixed at 2 (`hero` + `sections`); doesn't establish a one-slot-per-surface precedent that wouldn't scale. |
| **ADR-2** | The entire cards row is a single `"use client"` component. | §2.3 | Two of five cards own interactive timer state (single-slot stub); splitting at the server/client boundary would have broken the equal-column visual contract. Mirrors `ProfileHeroQuickActions.tsx`'s decision under PD-871. |
| **ADR-3** | The em-dash (`—`, U+2014) is the only acceptable placeholder value. | PD-876 §4.2 (spec) + this doc §1 file inventory + PD-877 C12 (regression-guarded) | Editorial convention for "intentionally absent" without implying error. ASCII `--`, `?`, `N/A`, empty-string are all banned; a regression to any of them is Severity High per PD-877. |
| **ADR-4** | The stub message lives in **one** shared `<div role="status">` slot at the cluster level; tapping a different stub card replaces the message rather than stacking a second one. | §2.5 | Page geometry stability — at most one status announcement in flight; one card's tap doesn't crowd another's. |
| **ADR-5** | Pending requests' telemetry id is `view-requests` — the **bare** form, NOT `view-requests-stub` — even though the card wears the placeholder visual treatment. | `hero-telemetry.ts` JSDoc comment + this doc §1 file inventory + §3 Recipe A guidance | The card navigates; the placeholder treatment is for the *count*, not the *destination*. The analytics consumer should see Pending-requests taps as a real navigation event, not as a "user wanted this feature" stub-tap signal. |
| **ADR-6** | Telemetry Shape B: extend `SUMMARY_CARD_ACTION_IDS` as a sibling closed enum, widen `trackHeroAction`'s parameter type to `ProfileDetailActionId` (the union), do NOT rename `HeroActionId` or restructure existing exports. | `hero-telemetry.ts` JSDoc + PD-876 §6.3 (spec ratifies) | Zero-rename: PD-874 (hero implementation doc) stays valid without amendment; the closed-enum guarantee is preserved for both surfaces; analytics consumers can still segment by surface via inclusion checks. |
| **ADR-7** | The new `updatedAt: string` field on `DetailProfile` is **required** (not optional). | §1.2 file inventory + `types.ts` JSDoc | The DTO always supplies `updated_at` (it's a backend-write-side audit timestamp, not an editorial-content field that could be absent). Marking the field optional would push a `?? "Today"` fallback into every consumer; marking it required keeps the consumer side clean. |
