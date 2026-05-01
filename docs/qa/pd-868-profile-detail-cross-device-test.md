# PD-868 — Profile Detail Route Dynamic Routing & Page Scalability Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-863 — DAY 9 TASK BLOCK A Build Profile Detail Route and Shell](https://glonextech.atlassian.net/browse/PD-863) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Story:** [PD-864 — Task 9.1 Create Profile Detail Route](https://glonextech.atlassian.net/browse/PD-864)
> **Subtask:** [PD-868 — Test Dynamic Routing and Page Scalability](https://glonextech.atlassian.net/browse/PD-868)
> **Sibling subtasks already shipped under PD-864:** [PD-865 — Design Scalable Page Structure for Profile Detail](https://glonextech.atlassian.net/browse/PD-865) (page structure: shell + registry + state files + mock resolver) · [PD-866 — Integrate Profile Data Fetching Logic](https://glonextech.atlassian.net/browse/PD-866) (DTO + mapper + API + query hook + `error.tsx`) · [PD-867 — Document Profile Detail Route Implementation](https://glonextech.atlassian.net/browse/PD-867) (operational reference doc).
>
> **Artefact under test:**
> - The `/family-vault/[profileId]` route segment in `src/app/(protected)/family-vault/[profileId]/` and its four state files (`page.tsx`, `loading.tsx`, `not-found.tsx`, `error.tsx`).
> - The structural shell in `src/components/profile-detail/ProfileDetailShell.tsx` (named-slot composition: `breadcrumbs`, `hero`, `nav?`, `sections`, `footer?`).
> - The identity surface `ProfileHero` and the v1 placeholder body `SectionStub` in `src/components/profile-detail/`.
> - The section registry in `src/components/profile-detail/section-registry.ts` (the four v1 entries: `personal-information`, `medical-records`, `health-timeline`, `shared-access` — priorities 10/20/30/40).
> - The data path (mock mode): `getProfileById` → `ProfileDtoSchema.parse` → `toDetailProfile` mapper → `gradientForSeed` avatar derivation. PD-868 verifies the mock-mode behaviour end-to-end; the `USE_MOCK_API=false` real-backend path is **not** in scope (no backend exists yet).
> - The seven canonical seeded IDs from `src/lib/api/_mocks/profile-fixtures.ts` (`self`, `sophia`, `james`, `margaret`, `baby-liam`, `uncle-robert`, `son-ethan`), the synthesized fallback for any other id (including wizard `crypto.randomUUID()` outputs), and the reserved `not-found-test` sentinel.
>
> **Design & ADRs:** [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — ADR-1 (server-component shell + client-component sections) · ADR-2 (named-slot composition) · ADR-3 (section-registry pattern) · ADR-4 (framework-native `loading.tsx` / `not-found.tsx` / `error.tsx`) · ADR-5 (responsive layout: single-column when `nav` is null; sticky-rail when populated) · ADR-6 (a11y scaffolding: one `<main>`, one `<h1>`, four `<h2>`, named `<nav>` landmarks). PD-864 §6 is the inline state-copy contract; PD-864 §7 is the reserved-IDs table.
>
> **Operational reference:** [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the file inventory, request lifecycle, four-state branch table, and local-dev runbook PD-868 testers run against. §4.2 (state probes) is the canonical "how do I see each state" recipe; this plan extends it with the per-device matrix.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md), [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](./pd-834-release-key-intro-cross-device-test.md), [`docs/qa/pd-837-release-readiness-cross-device-test.md`](./pd-837-release-readiness-cross-device-test.md), [`docs/qa/pd-844-profile-review-screen-cross-device-test.md`](./pd-844-profile-review-screen-cross-device-test.md), [`docs/qa/pd-847-success-state-cross-device-test.md`](./pd-847-success-state-cross-device-test.md) — this doc follows the same shape, adapted for a **read-only structural destination surface** (not a wizard step). The plan's load-bearing differences from those siblings: (1) four state branches share one route, (2) the surface is a navigation destination from the wizard's Success-state primary CTA, (3) PD-868's primary-AC sweep validates *page-structure scalability* via the section registry rather than form-field correctness.

---

## 1. Purpose

Validate that the Profile Detail route is **dynamically routable, structurally scalable, state-honest, accessible, and visually consistent** across the device / browser / assistive-tech matrix — with particular attention to:

- **Dynamic-routing AC sweep** (PD-864 acceptance criterion 1: *route works dynamically*). The `[profileId]` segment must resolve correctly for: the seven canonical seeded ids; wizard-generated `crypto.randomUUID()` ids; arbitrary ad-hoc strings; the reserved `not-found-test` sentinel; ids with URL-special characters (encoded path segments); empty string / single character / very long string ids; ids that look like reserved Next.js paths (e.g. `static`, `api`); ids that round-trip as `decodeURIComponent` correctly. A wrong route resolution, a 500 instead of 404 for `not-found-test`, or a synthesized profile rendering for the canonical ids is Severity Blocker.
- **Page-structure-scalability AC sweep** (PD-864 acceptance criterion 2: *page structure is scalable*). The four registry entries must render in `priority` order (10 → 20 → 30 → 40 → DOM order: `personal-information` → `medical-records` → `health-timeline` → `shared-access`). The shell's named-slot contract must hold: `<main>` wraps everything; breadcrumb `<nav>` first; hero `<section>` with `<h1>` second; sections wrapper third; no `<aside>` rendered when `nav` is null; no `<footer>` rendered when `footer` is undefined. Adding a fifth section through the registry (a *registry probe* — see S11) must render additively without any shell or page edit.
- **Four state branches share one segment** (PD-864 ADR-4). The route surfaces four distinct rendered states from the same `[profileId]` URL pattern: **loading** (`loading.tsx` — skeleton); **success** (`page.tsx` → shell + hero + four section stubs); **not-found** (`not-found.tsx` — soft 404 with single primary CTA back to `/family-vault`); **error** (`error.tsx` — calm retry CTA + secondary back-to-vault link, with `console.error` instrumentation). Each must render the right surface for the right trigger, and the loading skeleton must consistently appear during transitions (S5 — fast LAN won't show it; throttled `Slow 3G` reveals it deterministically).
- **a11y landmark + heading-hierarchy regression guard** (PD-864 ADR-6). Exactly one `<main>` per page. Exactly one `<h1>` per page (the profile display name on success; the `Profile not found` / `We couldn't load this profile` text on the corresponding state pages). Exactly four `<h2>` per page on success (one per registry entry, matching the registry labels). Two named `<nav>` landmarks on success: `aria-label="Breadcrumb"` and (when Block C lands — not v1) `aria-label="Profile sections"`. Section regions wired with `id="section-<slug>"` + `aria-labelledby="section-<slug>-heading"`. PD-868 verifies via NVDA `H` + `D`, VoiceOver rotor → Headings + Landmarks, TalkBack reading-by-headings.
- **Hero conditional rendering** (`<ProfileHero>`). The pill cluster must render: `Protected` (always, `Badge variant="trust" dot`); plus `releaseCopy.summary` (`Badge variant="info" dot`) only when `profile.releaseReadinessState !== null`; plus `Just created` (`Badge variant="outline" dot`) only when `profile.isNewlyCreated === true`. The `NEWLY_CREATED_NOTE` paragraph (`This profile was just created. Add details to bring it to life.`) renders only when `isNewlyCreated`. The avatar background uses `profile.avatarGradient` (CSS `linear-gradient` derived deterministically from the seed) with the `aria-hidden="true"` flag so screen readers don't announce the initials. The display name renders `firstName lastName` when `lastName` is present, else `firstName` alone (`self` shape). Nickname renders inline as `{firstName} … · "{nickname}"` (curly double quotes, interpunct separator) — none of the canonical seeds set a nickname, so this branch is exercised only via a registry/fixture probe (S6 shape G).
- **Synthesized-fallback parity** (the wizard → Success → primary CTA destination). Visiting `/family-vault/<any-non-canonical-string>` must render the synthesized profile: display name `Newly created profile`, relationship `Pending details`, initials `—` (em-dash U+2014), profile type `dependent`, release-readiness pill absent, `Just created` pill present, `NEWLY_CREATED_NOTE` paragraph present. The avatar gradient is deterministic per id (visiting the same id twice on the same browser yields visually identical gradients).
- **Banned-strings sweep** (PD-864 §6). Across success, loading, not-found, and error surfaces: zero occurrences of `Coming soon` / `coming soon`, `TODO`, `TBD`, `FIXME`, `Loading…` (textual), `Profile #<numeric-id>` as heading. The `SectionStub` body must read exactly `Section not yet implemented — owned by PD-879.` (em-dash U+2014, terminal period, no exclamation). The hero's `Just created` pill is allowed; the `NEWLY_CREATED_NOTE` is allowed; both are by-design soft-state copy from PD-864 §6.
- **Avatar-gradient determinism cross-device + cross-session** (PD-865 ADR-3 footnote, PD-866 Recipe D). The same `profileId` seed must produce the same gradient on Chrome desktop, Safari macOS, iOS Safari, Android Chrome, and after a server restart. The hash function (`hashSeed`) is documented as deterministic; PD-868 visually confirms by side-by-side comparison of a canonical profile's hero across two devices.
- **Wizard → Success → primary CTA round-trip** (PD-846 ADR-6 part B / PD-867 §2). Walking the wizard end-to-end, tapping the Success-state primary CTA, and landing on `/family-vault/<crypto.randomUUID()>` must render the synthesized hero — the URL bar must show the UUID, the hero must show `Newly created profile`, and the four section stubs must render. This is the *production entry point*; if it breaks PD-868 raises Severity Blocker on PD-864.
- **Responsive layout — single-column degraded mode** (PD-864 ADR-5). With `nav` null (v1), the shell must collapse to single-column on every breakpoint (mobile, tablet, desktop). No empty 220px / 260px rail must appear at md+. The breadcrumb wraps cleanly at narrow viewports (`flex-wrap`). The hero card stacks the avatar above the name+relationship+pills on `< sm`, and side-by-side on `≥ sm`. The four section cards stack vertically with consistent gap on every viewport.
- **Responsive layout — sticky-rail dormant contract** (forward-compat for PD-893 / Block C). The shell's grid switches from `flex flex-col` to `grid md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]` when `nav != null`. PD-868 cannot fully exercise the sticky-rail today (Block C not landed); the **dormant-contract probe** (S12) confirms the layout *would* render correctly by feeding a temporary inline `<nav>{stub list}</nav>` into the shell and visually confirming the sticky-rail behaviour. After the probe, the change is reverted; no production code is left mutated.
- **Cache-tag / revalidation contract** (PD-866 + PD-867 §3 Recipe E). The mock-mode resolver does not exercise Next.js cache tags (mocks bypass `apiFetch`). PD-868 marks this as an engineer-side baseline only; the QA pass for cache-tag invalidation will land alongside the first mutation handler (PD-879). PD-868 does verify that **navigating between two seeded ids in the same session** does not re-render stale content (the page picks up the new resolver result; React's reconciliation re-evaluates the registry render).
- **Reduced-motion baseline** (PD-864 ADR-6). The v1 surface introduces zero animations. Under `prefers-reduced-motion: reduce` the page must paint identically to the no-preference baseline — no transitions to suppress, no oscillation during state transitions. PD-868 confirms by toggling the OS-level preference and re-running S1 + S5.

This test is explicitly **about device and browser parity** of the **structural surface as it stands today** (post-PD-865 + PD-866). It is **not** a redesign round — any new affordance the tester wants (an Edit hero CTA, share-with-caregiver button on `Shared access`, real section bodies, tab navigation, breadcrumb showing the display name) goes into a separate **"Design feedback"** tab per §7 and maps to an existing deferred-decisions row in `pd-864 §Open / deferred decisions`. PD-864's deferred decisions 2 (PD-879 — Block B section bodies), 3 (PD-893 — Block C tab nav), 5/6/7 (PD-904 — PART 2 edit affordances), 8/15 (PD-855 — surface-wide microcopy), 11 (telemetry), 12 (print stylesheet), 13 (real-time updates) are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| R1 | The route segment `src/app/(protected)/family-vault/[profileId]/page.tsx` is an `async` server component. It awaits `params`, calls `getProfileById(profileId)`, and either calls `notFound()` (when the resolver returns `null`) or runs `toDetailProfile(dto)` and renders `<ProfileDetailShell>`. Any thrown error (`ApiError` from transport, `ZodError` from contract drift, generic `Error` from anything else) bubbles to the segment's `error.tsx` boundary | `page.tsx`; PD-864 ADR-1, ADR-4 |
| R2 | The shell renders, in DOM order inside `<main className="mx-auto w-full max-w-6xl">`: (1) breadcrumb `<nav aria-label="Breadcrumb">`; (2) hero `<section aria-labelledby="profile-hero-heading">`; (3) the section stack — `flex flex-col gap-lg` when `nav` is null, or `grid md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]` when `nav` is non-null; (4) optional `<footer className="mt-2xl">` only when the `footer` prop is present. v1 renders no `<aside>` and no `<footer>` | `ProfileDetailShell.tsx`; PD-864 ADR-2, ADR-5, ADR-6 |
| R3 | Breadcrumb on success: two items — `Family Vault` (linked to `/family-vault`) followed by `Profile` (`<span aria-current="page">`). Separator is `&rsaquo;` (›, U+203A). Wrapping behaviour: `flex flex-wrap` so a narrow viewport wraps the second crumb to a new line gracefully | `page.tsx` breadcrumb prop; `ProfileDetailShell.tsx` breadcrumb render block |
| R4 | The hero card renders (in `<ProfileHero>`): avatar div with `aria-hidden="true"` and inline `style={{ background: profile.avatarGradient }}` — text is the profile's `avatarInitials`, white, bold; then a `<h1 id="profile-hero-heading">` with the display name (`firstName lastName` if `lastName` present, else `firstName` alone); then a `<p>` with the relationship label, plus `· "{nickname}"` inline (curly double quotes via `&ldquo;` / `&rdquo;`) when `nickname` is set; then a pill cluster | `ProfileHero.tsx`; PD-864 ADR-2, ADR-6 |
| R5 | Hero pill cluster: always `<Badge variant="trust" dot>Protected</Badge>`; conditionally `<Badge variant="info" dot>{releaseCopy.summary}</Badge>` only when `profile.releaseReadinessState !== null` (sourced from `RELEASE_READINESS_COPY.states[<state>].summary`); conditionally `<Badge variant="outline" dot>Just created</Badge>` only when `profile.isNewlyCreated === true`. Wrapping: `flex flex-wrap` so the cluster never overflows on narrow viewports | `ProfileHero.tsx`; PD-864 §6; `release-readiness-copy.ts` |
| R6 | Newly-created note (`<p className="mt-tight text-xs text-foreground-secondary">`) renders **only** when `isNewlyCreated === true`. Text matches `NEWLY_CREATED_NOTE` exactly: `This profile was just created. Add details to bring it to life.` (no curly apostrophe; both periods straight; no exclamation mark) | `ProfileHero.tsx` |
| R7 | The four registry entries render in `priority` order (10 → 20 → 30 → 40 → `personal-information` → `medical-records` → `health-timeline` → `shared-access`). Each is wrapped in `<section id="section-<slug>" aria-labelledby="section-<slug>-heading" className="scroll-mt-2xl">`; each opens with an `<h2 id="section-<slug>-heading">{label}</h2>`; if `description` is present, a `<p className="mb-sm text-sm text-foreground-secondary">{description}</p>` follows; then `<Component profile={profile} />` (in v1, always `SectionStub`) | `page.tsx` `sections.map(...)`; `section-registry.ts` |
| R8 | Each `<SectionStub>` renders a `<Card>` with `border border-dashed border-border bg-card/60` and a single `<p className="text-xs leading-relaxed text-foreground-secondary">Section not yet implemented — owned by PD-879.</p>` — no other content, no buttons, no icons, no links | `SectionStub.tsx`; PD-864 §6 (banned strings); ADR-3 |
| R9 | `loading.tsx` renders `<div role="status" aria-label="Loading profile" className="mx-auto w-full max-w-6xl">` containing: a breadcrumb skeleton row (3 skeletons), a hero card skeleton (avatar circle skeleton + 3 line skeletons + 2 pill skeletons), and 4× section card skeletons (each `border border-dashed border-border bg-card/60` matching the v1 stub shape). No textual `Loading…` string; the `aria-label` is the announce | `loading.tsx`; PD-864 ADR-4, §6 (banned strings) |
| R10 | `not-found.tsx` renders `<main className="mx-auto w-full max-w-2xl">` containing: breadcrumb (`Family Vault` → linked, `Profile not found` → `aria-current="page"`); a `<Card>` with `<h1>Profile not found</h1>` (text-xl on mobile, text-2xl on `sm`); sub-line `<p>` with the curly-apostrophe text `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.`; primary CTA `<Button asChild variant="primary" size="md"><Link href={ROUTES.familyVault}>Back to Family Vault</Link></Button>` | `not-found.tsx`; PD-864 ADR-4, §6 |
| R11 | `error.tsx` renders `"use client"` `<main className="mx-auto w-full max-w-2xl">` containing: breadcrumb (`Family Vault` → linked, `Profile error` → `aria-current="page"`); a `<Card>` with `<h1>We couldn't load this profile</h1>` (curly apostrophe in `couldn't`); sub-line `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.`; two CTAs in a `flex flex-wrap items-center gap-sm` row — primary `<Button onClick={reset} variant="primary" size="md">Try again</Button>` and outline `<Button asChild variant="outline" size="md"><Link href={ROUTES.familyVault}>Back to Family Vault</Link></Button>`. A `useEffect` logs `[profile-detail] segment error` plus the `error` object via `console.error` | `error.tsx`; PD-866 design notes |
| R12 | `getProfileById(profileId)` (mock mode) routes to one of three branches: (a) `profileId === "not-found-test"` → returns `null` → `notFound()` → `not-found.tsx`; (b) `profileId in SEEDED_PROFILES_DTO` (one of the seven canonical ids) → returns the seeded `ProfileDto` → success render; (c) any other string → `synthesizeProfileDto(profileId)` returns a deterministic `is_newly_created: true` DTO → success render. Every branch passes through `ProfileDtoSchema.parse(...)` so a fixture drift fails the same way real drift would | `src/lib/api/profile.ts`; PD-867 §2.1, Recipe C |
| R13 | The synthesized profile shape (branch c above): display name `Newly created profile`, relationship `Pending details`, profile type `dependent`, initials `—` (em-dash U+2014), `release_readiness_state: null`, `is_newly_created: true`, `avatar_color_seed: <profileId>`. Pinned timestamp `2026-04-19T00:00:00.000Z` for `created_at` / `updated_at` | `synthesizeProfileDto`; PD-867 §1.4 |
| R14 | Avatar gradient determinism: the same `profileId` produces the same gradient on every device, every browser, every session. The hash function (`hashSeed` in `avatar-gradients.ts`) is pure; the palette (`AVATAR_GRADIENTS`, 7 entries, append-only) is unchanged across sessions. Visiting `/family-vault/sophia` on iPhone Safari and on Chrome desktop must show the **identical** background gradient on the avatar div | `avatar-gradients.ts`; PD-867 Recipe D |
| R15 | Wizard → Success → primary CTA round-trip: the wizard's `<SuccessState>` primary CTA navigates to `/family-vault/${snapshot.profileId}` (where `profileId` was generated by `crypto.randomUUID()` at submit-time). The destination is reachable today via the synthesized fallback (R12 branch c). The URL bar must show the literal UUID; the hero must show `Newly created profile`; the four section stubs must render | PD-846 ADR-6 part B; PD-867 §1.1 |
| R16 | Heading hierarchy on success: exactly one `<h1>` (the hero's display name) and exactly four `<h2>` (one per registry entry). Section bodies (currently `SectionStub`) introduce no headings in v1; PD-879 will add `<h3>` and below within section bodies. NVDA `H` / VoiceOver rotor → Headings / TalkBack reading-by-headings: should list 5 headings on success (1× h1 + 4× h2) | PD-864 ADR-6 |
| R17 | Heading hierarchy on not-found / error: exactly one `<h1>` (the state's heading text); zero `<h2>` (state surfaces are single-message). NVDA `H` / VoiceOver rotor → Headings should list 1 heading total | `not-found.tsx`, `error.tsx` |
| R18 | Landmark structure: exactly one `<main>` per rendered surface (success / not-found / error). On success: one `<nav aria-label="Breadcrumb">`, one `<section aria-labelledby="profile-hero-heading">`, four `<section id="section-<slug>" aria-labelledby="section-<slug>-heading">`. On not-found / error: one `<nav aria-label="Breadcrumb">`. Zero `<aside>` and zero `<footer>` on every state in v1 (the shell's optional slots are unused) | PD-864 ADR-6; `ProfileDetailShell.tsx` |
| R19 | Keyboard reachability on success: Tab cycles in DOM order — first breadcrumb link (`Family Vault`) → no focusable elements inside the hero (no buttons, no links in v1) → no focusable elements inside the section stubs (no buttons, no links — the stub is a static `<p>`). Tab can be exhaustive in two presses today. Reverse Tab walks the same in reverse | PD-864 ADR-6 |
| R20 | Keyboard reachability on not-found: Tab cycles — breadcrumb link (`Family Vault`) → primary CTA (`Back to Family Vault` link). On error: breadcrumb link → primary CTA (`Try again` button) → outline CTA (`Back to Family Vault` link). All targets ≥ 44×44px (the `<Button size="md">` provides the floor) | `not-found.tsx`, `error.tsx`; PD-864 ADR-6 |
| R21 | Banned-strings sweep across all four surfaces: zero occurrences of `Coming soon`, `coming soon`, `TODO`, `TBD`, `FIXME`, `Loading…` (with terminal ellipsis as a textual string — the `Loading profile` aria-label is allowed), `Profile #<digit>` as heading, exclamation marks (`!`) anywhere in system-rendered text. The em-dash (`—`, U+2014) is allowed in `Section not yet implemented — owned by PD-879.` and as the synthesized-profile initials. The interpunct (` · `, U+00B7) appears only when a profile has a `nickname` set (R4) — none of the seven canonical seeds do | PD-864 §6 |
| R22 | Single-column degraded layout (v1, `nav` is null): on every breakpoint (mobile <768px, tablet 768–1024px, desktop ≥1024px), the section stack renders single-column with `gap-lg` between cards. No 220px / 260px empty rail appears at md+. The hero card uses its own internal `flex-col sm:flex-row` for avatar/text stacking, independent of the shell's outer grid | `ProfileDetailShell.tsx` `hasNav ? grid : flex-col` switch |
| R23 | Sticky-rail dormant contract (forward-compat for Block C / PD-893): when the shell is fed a non-null `nav` prop (probe S12), the outer wrapper becomes `grid md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]`, the `<aside aria-label="Profile sections">` renders in the left rail with `md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))] md:self-start`, and the section stack moves to the right column. Probe is reverted after verification; no production code stays mutated | `ProfileDetailShell.tsx` aside block; PD-864 ADR-5 |
| R24 | Reduced-motion baseline: the v1 surface introduces zero animations / transitions on its own elements (the underlying `<Card>` / `<Badge>` / `<Skeleton>` primitives carry their own existing motion under `useReducedMotion()`). Under `prefers-reduced-motion: reduce`, the page must paint identically to the no-preference baseline. No oscillation when navigating between two seeded ids in the same session | PD-864 ADR-6 |
| R25 | Cache-tag invalidation (mock-mode out of scope; engineer-side baseline only): mocks bypass `apiFetch`, so the `profile:<id>` cache tag is not exercised in PD-868. The QA pass for `revalidateTag` lands with the first mutation handler (PD-879). PD-868 does verify that navigating between two seeded ids in the same browser session re-renders the right hero each time (no cross-render leakage) | PD-867 §3 Recipe E; PD-866 design notes |
| R26 | The `console.error` instrumentation in `error.tsx` fires exactly once per error mount: `[profile-detail] segment error <Error object>`. The error object retains its kind (`ApiError` / `ZodError` / generic `Error`) and any structured payload (`status`, `endpoint`, `body` for `ApiError`; `issues[]` for `ZodError`). Tab `Try again` re-mounts the segment; if the underlying cause persists (e.g. a still-corrupted fixture), the error re-renders and the `console.error` fires a second time | `error.tsx` `useEffect` |
| R27 | Page-structure scalability — registry-add probe (S11): adding a fifth temporary entry to `PROFILE_SECTIONS` (e.g. `id: "qa-probe", priority: 25`) renders a new section between Medical Records and Health Timeline on the rendered page. `<ProfileDetailShell>`, `page.tsx`, and `<ProfileHero>` are NOT touched. Visiting any seeded id shows the new section in DOM order; the heading-jump nav lists 6 headings (1× h1 + 5× h2). After the probe, the registry edit is reverted; no production code stays mutated. **This is the AC-2 test of record** | PD-864 ADR-3, §section-registry-v1-seed |
| R28 | Reserved-id resolution edge cases (S2 — dynamic-routing AC test of record): `/family-vault/<empty>` (i.e. `/family-vault/`) routes to the family-vault grid (no `[profileId]` segment match — different page). `/family-vault/x` (single character) → success render via synthesized fallback. `/family-vault/<256-char string>` → success render via synthesized fallback. `/family-vault/static` → success render via synthesized fallback (Next.js does not reserve `static` as a path). `/family-vault/Sophia` (case-sensitive vs. canonical `sophia`) → success render via synthesized fallback (canonical ids are case-sensitive lowercase) | PD-864 ADR-3 footnote on URL-safe ids; `synthesizeProfileDto` |

### PD-864 parent AC mapping

| PD-864 AC bullet | How this test validates it |
|---|---|
| *"route works dynamically"* | S1 (canonical-id sweep) + S2 (edge-case + reserved-id sweep) + S15 (wizard → Success → primary CTA round-trip) — together exercise every documented input shape (`canonical`, `synthesized`, `reserved`, `edge`) across every P0 device. |
| *"page structure is scalable"* | S3 (registry render order + slot composition) + S4 (hero conditional rendering) + S11 (registry-add probe — the AC-2 test of record) + S12 (sticky-rail dormant contract) — together exercise the named-slot shell (ADR-2), the section registry pattern (ADR-3), and the responsive layout strategy (ADR-5) without any shell or page edit. |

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

> **Why iPad portrait stays P0** (different rationale from PD-844 / PD-847): the shell's responsive grid switch (`md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]`) takes effect at the `md` breakpoint (768px). iPad portrait sits exactly there. With `nav` null in v1 the grid degrades to `flex flex-col`, but the **dormant-contract probe** (S12) exercises the populated case — iPad portrait is the only viewport where the `md:` breakpoint is meaningful but the `lg:` breakpoint isn't. Run S12 on iPad portrait first.
>
> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-844): the breadcrumb (`Family Vault › Profile`) at 360px viewport may wrap to two lines if the chevron sits awkwardly. The hero card's pill cluster (3 pills max — `Protected`, `Release Key ready`, `Just created` for shape `baby-liam`) must `flex-wrap` cleanly without horizontal scroll. The four section stubs render full-width and stack — no horizontal compression, no overlap.
>
> **Why Edge is P0 alongside Chrome on Windows** (consistency with the rest of the suite): Edge ships with the same Chromium engine but slightly different default font rendering and `prefers-reduced-motion` defaults; the curly apostrophe in `couldn't` (`error.tsx`'s `<h1>`) and `couldn't` (`not-found.tsx`'s `<p>`) renders identically on both, but the test confirms the assumption rather than assumes it.

### Assistive-tech matrix (the screen-reader test-of-record — see S8 + S9)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **Heading-hierarchy on success is the load-bearing a11y test for this ticket** (different from PD-844, which has 1×h2 + 5×h4; different from PD-847, which has 2 headings on Success). The detail page on success has **5 headings** total: 1× `<h1>` (the hero display name) + 4× `<h2>` (one per registry entry). NVDA `H` should walk between them in this order: heading 1 (display name) → heading 2 (Personal information) → heading 2 (Medical records) → heading 2 (Health timeline) → heading 2 (Shared access). If only 1 heading appears, the registry render block is missing the `<h2>`. If 5 `<h1>` levels appear, the registry render is using `<h1>` instead of `<h2>` — a Severity Blocker (breaks heading-jump nav across the whole page).

- **Landmark structure regression** (R18). DevTools → Accessibility → Landmarks pane should list, on success: `main`, `navigation: Breadcrumb`, `region: <profile display name>` (the hero `<section aria-labelledby>`), 4× `region: <section label>` (each section). On not-found / error: `main`, `navigation: Breadcrumb`. Any extra landmark (e.g. an inadvertent second `<main>` from the protected layout, an `<aside>` rendering when `nav` is null) is Severity High.

- **The synthesized-profile fallback is the wizard's destination.** Visiting `/family-vault/<random-uuid>` is the most common production path — the wizard's Success-state primary CTA generates a fresh `crypto.randomUUID()` and routes there. PD-868 walks shape **F** (synthesized) on every P0 device + walks the wizard end-to-end at least once to confirm the round-trip stays coherent. A regression in `synthesizeProfileDto` (e.g. a fixture-shape change that breaks `ProfileDtoSchema.parse`) would surface as `error.tsx` on every wizard-finished journey; this would be Severity Blocker.

- **Avatar-gradient cross-device parity** (R14). The same seed must hash to the same palette index on every browser. Take a side-by-side screenshot of `/family-vault/sophia`'s hero on Chrome desktop and iPhone Safari; the avatar gradient must be visually identical (allow for small colour-profile differences from sRGB-vs-P3, but the dominant colour and gradient direction must match). A divergence indicates the hash function lost determinism (e.g. someone introduced a `Date.now()` or `Math.random()` into the path).

- **Dynamic-routing edge cases** (R28). The `[profileId]` segment uses Next.js's URL-decoded value; PD-868 walks: `/family-vault/x` (single char), `/family-vault/<long string>`, `/family-vault/Sophia` (case-mismatch with canonical `sophia`), `/family-vault/static`, `/family-vault/api`, `/family-vault/_next`, `/family-vault/profile%20with%20space` (encoded space), `/family-vault/profile.with.dots`, `/family-vault/profile-with-emoji-` (truncate the emoji per URL spec or render whatever the browser passes through). All must render the success surface via the synthesized fallback. None must throw. None must be intercepted by the protected layout's auth check or by Next.js's reserved-path matcher.

- **Loading skeleton appears only with throttled network** (R9 / S5). On localhost / fast LAN, the server component resolves so quickly that `loading.tsx` may not paint at all — the user sees the success surface render immediately. To verify the skeleton renders correctly, throttle the browser to `Slow 3G` (DevTools → Network → Throttling) and visit a seeded id. The skeleton must paint and remain visible for the full resolver duration; on transition to success, the layout must NOT shift (the skeleton matches the shell shape — that's why `loading.tsx` mirrors the hero card + 4 section cards).

- **`error.tsx` retry behaviour requires a deliberate corruption** (S10). Corrupt a fixture (e.g. set `profile_type: "wizard"` for `sophia` — an unknown enum), visit `/family-vault/sophia`, see `error.tsx` render, tap `Try again`. The reset re-mounts the segment; with the corruption still present, the error re-renders. Revert the fixture, tap `Try again` again — the success surface renders. **Always revert immediately** after the test; an unreverted corruption breaks every QA pass that follows.

- **Wizard → Success → primary CTA round-trip on iOS Safari** has historical Drawer-close-then-route-change race conditions (mirrors PD-847 §2). Verify on iPhone Safari: complete the wizard, tap Success's primary CTA → Drawer closes → URL changes to `/family-vault/<uuid>` → synthesized hero renders. The Drawer must NOT remain visible after navigation. The URL must NOT change without the Drawer closing.

- **Touch-target audit on not-found and error** (R20). The `<Button size="md">` provides 40px min-height + default padding → ≥44px tap target. Verify on iPhone portrait that all CTAs (`Back to Family Vault` link on not-found; `Try again` button + `Back to Family Vault` link on error) are individually tappable without ambient mis-taps. The `flex flex-wrap items-center gap-sm` parent on error.tsx's CTA row should NOT compress the two buttons side-by-side at 360px — they should wrap to two rows if needed.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings`. On success: 5 headings (1× h1 + 4× h2). On not-found / error: 1 heading (h1). Filter by `Landmarks`. On success: 6 landmarks (main, breadcrumb nav, hero region, 4× section regions). On not-found / error: 2 landmarks (main, breadcrumb nav).

- **TalkBack DOM-order traversal across the section stack:** swiping right from the hero region should land sequentially on the 4 section regions in registry order (`Personal information` → `Medical records` → `Health timeline` → `Shared access`), each announcing its `<h2>` label first. If TalkBack jumps in registry-source order rather than priority-sorted order, the page is rendering `PROFILE_SECTIONS` directly instead of `getOrderedProfileSections()`. Severity High.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-868 is mock-mode-only; the real-backend QA pass lands when the backend lands. Verify by grepping the rendered HTML of `/family-vault/self` for `Sophia` (it should NOT match — different id; mocks are scoped to the requested id).
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the per-shape URLs in §3.4. Because R15 tests the wizard → Success → CTA round-trip, also walk the wizard once per session.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-864 design doc + the PD-867 implementation reference.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the banned-strings sweep (S6), heading-hierarchy verification (S8), landmark verification (S9), `console.error` instrumentation check (S10), and the registry-add probe (S11).
- React DevTools browser extension installed — required for inspecting `<ProfileDetailShell>` props and confirming the registry-add probe takes effect.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the avatar-gradient cross-device parity check (S7).
- Network-throttling capability (DevTools `Slow 3G`) — required for S5 (loading skeleton verification).

### The id-shape matrix (profile-input variations)

Eight named ID shapes that together exercise every documented resolver branch (R12), every conditional render branch in `<ProfileHero>` (R5, R6), every readiness-state pill summary, and every state file (loading / success / not-found / error). Each shape is a URL to navigate to; the tester confirms the rendered surface matches the expected description, then runs the relevant scenarios with that shape.

| # | Shape name | URL | Resolver branch | Expected surface |
|---|---|---|---|---|
| **A** | Self minimal — no last name | `/family-vault/self` | Seeded canonical | Success. Hero: avatar `ME` over deterministic gradient; `<h1>You</h1>`; relationship `Primary account`; pills `Protected` only (no readiness pill, not newly created). 4× section stubs. |
| **B** | Daughter with `futureReleaseEligible` | `/family-vault/sophia` | Seeded canonical | Success. Hero: avatar `SW`; `<h1>Sophia Williams</h1>`; relationship `Daughter`; pills `Protected` + `Release Key ready` (info+dot). 4× section stubs. |
| **C** | Spouse with `independentAlready` | `/family-vault/james` | Seeded canonical | Success. Hero: avatar `JW`; `<h1>James Williams</h1>`; relationship `Spouse`; pills `Protected` + `Self-managed` (info+dot — note: hero uses `info` variant universally for the readiness pill, NOT the wizard's per-state variant). 4× section stubs. |
| **D** | Mother with `adultTransferPossible` | `/family-vault/margaret` | Seeded canonical | Success. Hero: avatar `MD`; `<h1>Margaret Davis</h1>`; relationship `Mother`; pills `Protected` + `Handover planned`. 4× section stubs. |
| **E** | Newly-created seeded baby | `/family-vault/baby-liam` | Seeded canonical | Success. Hero: avatar `LW`; `<h1>Liam Williams</h1>`; relationship `Son`; pills `Protected` + `Release Key ready` + `Just created`; **plus** the `NEWLY_CREATED_NOTE` paragraph below the pills. 4× section stubs. |
| **F** | Synthesized — wizard-style UUID | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | Synthesized fallback | Success. Hero: avatar `—` (em-dash) over deterministic gradient seeded by `aaaa-bbbb-cccc-dddd`; `<h1>Newly created profile</h1>`; relationship `Pending details`; pills `Protected` + `Just created`; **plus** the `NEWLY_CREATED_NOTE` paragraph. 4× section stubs. |
| **G** | Reserved not-found sentinel | `/family-vault/not-found-test` | Reserved → returns `null` → `notFound()` | `not-found.tsx` renders. Breadcrumb (`Family Vault` → linked, `Profile not found`). `<h1>Profile not found</h1>`. Sub-line `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.`. Primary CTA `Back to Family Vault` → links to `/family-vault`. |
| **H** | Deliberately corrupted fixture | `/family-vault/sophia` after editing the fixture to set `profile_type: "wizard"` (an unknown enum) | Throws `ZodError` → `error.tsx` | `error.tsx` renders. Breadcrumb (`Family Vault` → linked, `Profile error`). `<h1>We couldn't load this profile</h1>`. Sub-line `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.`. Two CTAs: `Try again` (button — calls `reset()`) and `Back to Family Vault` (link). DevTools console: `[profile-detail] segment error <ZodError with issues[]>`. **Revert the fixture before continuing.** |

Shapes **A**, **B**, **F**, **G**, **H** are P0 (must walk on every P0 device). Shapes **C**, **D**, **E** are P1 (walk on at least one device per OS). Shape **H** is moderator-supervised — coordinate the corrupt-then-revert window so two testers don't trip over the same fixture file.

**Why these eight shapes:**
- Shapes **A** through **E** cover the seeded canonical branch (R12 branch b) — A exercises the no-readiness-pill + no-last-name path (the `self` shape from `SEEDED_PROFILES_DTO`); B/C/D exercise the three reachable readiness states (`futureReleaseEligible`, `independentAlready`, `adultTransferPossible`); E exercises the `is_newly_created: true` seeded path (the only seeded shape with `Just created` + the note + a readiness pill).
- Shape **F** covers the synthesized fallback (R12 branch c) — the wizard's destination.
- Shape **G** covers the reserved sentinel (R12 branch a) — the only mock-mode path that returns `null`.
- Shape **H** covers the error branch via deliberate fixture corruption.

**Coverage gap to call out:** the `childManaged` readiness state (`releaseCopy.summary` = `Managed while they grow`) is unreachable from any of the seven canonical seeds today. To exercise it, a tester would need to (a) edit a fixture to set `release_readiness_state: "child_managed"` and visit it, then revert; or (b) wait for a future fixture refresh that adds a `child_managed` seed. PD-868 logs this as a known coverage gap (severity P3 — informational); not a finding.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the success surface should show, in DOM order: `<main>` (max-w-6xl wrapper) → `<nav aria-label="Breadcrumb">` → `<section aria-labelledby="profile-hero-heading">` (containing `<Card>` → `<CardContent>` → avatar `<div>` + display name `<h1 id="profile-hero-heading">` + relationship `<p>` + pill `<div>` + optional `<p>` for newly-created note) → outer wrapper `<div>` (`flex flex-col gap-lg` because nav is null) → 4× `<section id="section-<slug>" aria-labelledby="section-<slug>-heading">` (each containing `<h2 id="section-<slug>-heading">` + optional description `<p>` + `<Card>` with `SectionStub` body). Search for the literal text `Section not yet implemented` — exactly 4 matches expected on success.
- **Chrome DevTools → Accessibility pane:** for the active success surface, the Accessibility tree should show: heading `<display name>` (level=1) → heading `Personal information` (level=2) → heading `Medical records` (level=2) → heading `Health timeline` (level=2) → heading `Shared access` (level=2). If a section heading shows as `generic` or `paragraph`, the `<h2>` is fake.
- **Chrome DevTools → Accessibility pane → Landmarks tab:** on success, exactly 6 landmarks should appear: `main`, `navigation: Breadcrumb`, `region: <display name>` (from the hero `<section aria-labelledby>`), and 4× `region: <section label>`. If a 7th landmark appears, the protected layout may be wrapping the page in an extra `<main>` — Severity High.
- **Chrome DevTools → Console — JS probe for resolver state:**
  ```javascript
  // Confirm exactly one <h1>, exactly four <h2> on success
  console.assert(document.querySelectorAll('h1').length === 1, '<h1> count regression');
  console.assert(document.querySelectorAll('h2').length === 4, '<h2> count regression');
  // Confirm exactly one <main> per page
  console.assert(document.querySelectorAll('main').length === 1, '<main> count regression');
  // Confirm no leaked celebration / banned strings
  console.assert(!document.body.innerText.includes('Coming soon'), 'BANNED: Coming soon');
  console.assert(!document.body.innerText.includes('TODO'), 'BANNED: TODO');
  console.assert(!document.body.innerText.includes('Loading…'), 'BANNED: Loading… textual');
  ```
- **NVDA elements list (`NVDA + F7`):** filter by `Headings` → 5 on success (1× h1, 4× h2); 1 on not-found / error. Filter by `Landmarks` → 6 on success; 2 on not-found / error. Filter by `Buttons / Links` → 1 on success (the breadcrumb's `Family Vault` link); 2 on not-found (breadcrumb link + primary CTA); 3 on error (breadcrumb link + primary CTA + outline CTA).
- **VoiceOver rotor (Ctrl+Option+U → Headings):** same — 5 on success.
- **VoiceOver rotor → Landmarks:** same — 6 on success.
- **VoiceOver rotor → Form Controls** (iOS): on error, should list 1 button (`Try again`) and 1 link (`Back to Family Vault`). On success, 0 controls in v1 (no buttons, no links inside the page body — only the breadcrumb link).
- **Firefox DevTools → Inspector → Check for Issues:** run on success with shape **B**. Should report zero contrast issues. The `Protected` and readiness pills carry `Badge` variants whose colour pairs are pre-validated by PD-715's badge-contrast pass.
- **React DevTools (Components tab):** select `<ProfileDetailShell>`. Verify the `breadcrumbs` prop is a 2-item array (`[{ label: "Family Vault", href: "/family-vault" }, { label: "Profile" }]`); the `hero` prop is a `<ProfileHero>` element with `profile.id` matching the URL segment; the `nav` prop is `undefined`; the `sections` prop is an array of 4 `<section>` elements; the `footer` prop is `undefined`. For shape **F**, verify `profile.id` matches the random URL string and `profile.isNewlyCreated === true`.

---

## 4. Test scenarios

All scenarios begin at `/family-vault` (the family-vault grid page) unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Canonical seeded id sweep (R12, R7, R8) — **the dynamic-routing AC test of record (part 1)**

For each P0 device, walk shape **A** (`/family-vault/self`):

1. Navigate from `/family-vault` to `/family-vault/self` (via direct URL bar entry — the family-vault grid's profile cards do not yet wire to the detail route in v1; see PD-867 §6).
2. Wait for the success surface to paint.
3. Inspect the rendered output via DevTools Elements panel.

**Must hold:**
- The URL bar shows `/family-vault/self`.
- The page title (or document.title) reflects the surface (no specific AC; informational).
- The surface contains exactly one `<main>`, one `<h1>` (text: `You`), four `<h2>` (texts: `Personal information`, `Medical records`, `Health timeline`, `Shared access`).
- The hero pill cluster contains exactly one pill: `Protected`. No readiness pill. No `Just created` pill. No newly-created note paragraph.
- All four `<SectionStub>` cards render the literal text `Section not yet implemented — owned by PD-879.` — verify `document.body.innerText.match(/Section not yet implemented/g).length === 4`.

Repeat for shapes **B** through **E** (each canonical id) on every P0 device. The expected pill cluster per shape is documented in §3.4.

**Severity High findings:**
- Wrong display name (e.g. `Sophia` rendering on `/self`) — fixture-id mismatch.
- Missing `<h2>` for any registry entry — registry render block broken.
- Wrong section order (e.g. `Health timeline` rendering before `Medical records`) — `getOrderedProfileSections()` not being called or `priority` field ignored.
- Readiness pill rendering on shape **A** (which has `release_readiness_state: null`) — predicate inverted somehow.
- `Just created` pill OR newly-created note rendering on shape **A** — `isNewlyCreated` predicate inverted.
- The four registry entries rendering with the wrong labels — registry edit drift; refer to PD-864 §section-registry-v1-seed and PD-867 §1.2.

### S2 — Dynamic-routing edge-case sweep (R28) — **the dynamic-routing AC test of record (part 2)**

For each P0 device, navigate sequentially to:

1. `/family-vault/x` — single character.
2. `/family-vault/static` — looks like a Next.js conventional path but is not reserved.
3. `/family-vault/api` — looks like an API route but the segment is below `(protected)` and is not reserved.
4. `/family-vault/_next` — the leading underscore could be problematic; verify it isn't.
5. `/family-vault/Sophia` — case-sensitive variant of the canonical `sophia`.
6. `/family-vault/profile.with.dots` — dots in the segment.
7. `/family-vault/profile-with-emoji-` (paste any emoji in the URL bar; the browser will URL-encode it) — Unicode segment.
8. `/family-vault/${'a'.repeat(256)}` — long string (256 chars).
9. `/family-vault/aaaa-bbbb-cccc-dddd-eeee-ffff-1111-2222-3333` (a UUID-looking string) — wizard-style id.

**Must hold:**
- Every URL renders the success surface via the synthesized fallback. The hero shows `Newly created profile`, the four section stubs render, the `Just created` pill + the newly-created note paragraph render.
- `/family-vault/Sophia` (capital S) renders the synthesized profile (NOT `Sophia Williams` — canonical ids are case-sensitive lowercase).
- `/family-vault/static` does NOT serve a static asset; renders the synthesized profile.
- The 256-char id renders without breaking layout (the `<h1>` displays `Newly created profile`, not the long id; the URL bar shows the long id but the hero does not echo it).
- The deterministic gradient for each id is stable across page reloads (visit `/family-vault/x` twice — same gradient both times).

**Severity High findings:**
- Any URL throws (server 500) instead of rendering the synthesized surface — the synthesizer is not handling the input shape.
- The 256-char id breaks layout (horizontal scroll, hero card overflows) — defensive truncation missing.
- Capital-S `/family-vault/Sophia` renders the canonical Sophia Williams — id resolution is case-insensitive, breaking the stable-id contract.
- The Unicode-emoji URL throws — `decodeURIComponent` failure or pathname matching regression.

### S3 — Section render order + slot composition (R2, R7, R22) — **the page-structure-scalability AC test of record (part 1)**

For each P0 device, on shape **B** (`/family-vault/sophia`):

1. Open DevTools Elements panel.
2. Inspect the shell's outer wrapper.

**Must hold:**
- Outer `<main>` has `className="mx-auto w-full max-w-6xl"`.
- DOM order inside `<main>`: `<nav aria-label="Breadcrumb">` first, `<section aria-labelledby="profile-hero-heading">` second, the section-stack wrapper third (no `<aside>`, no `<footer>`).
- The section-stack wrapper uses `flex flex-col gap-lg` (NOT `grid`) because `nav` is null. Confirm with `getComputedStyle(<wrapper>).display === 'flex'`.
- The four sections appear in DOM order: `<section id="section-personal-information">`, `<section id="section-medical-records">`, `<section id="section-health-timeline">`, `<section id="section-shared-access">`.
- Each section has `aria-labelledby="section-<slug>-heading"` pointing at its own `<h2 id="section-<slug>-heading">`.
- Each section's `<h2>` text matches the registry label exactly: `Personal information`, `Medical records`, `Health timeline`, `Shared access` (sentence case, no terminal punctuation).
- Each section's optional `<p>` description text matches the registry: `Identity, contact details, and demographic information.`, `Uploaded clinical documents, sorted by date and category.`, `Chronological view of medical events, appointments, and milestones.`, `Caregivers, providers, and family members with access to this profile.` (each terminal period, sentence case).

**Severity High findings:**
- `<aside>` rendering when `nav` is null — `hasNav` predicate broken.
- Sections rendering in registry-source order rather than priority order — `getOrderedProfileSections()` not called.
- Wrong section labels — registry drift.
- Section regions missing the `aria-labelledby` wireup — a11y landmark traversal breaks.

### S4 — Hero conditional rendering (R4, R5, R6) — **personalisation parity test**

For each shape (A through F, except G/H which are non-success states), with the hero on screen, verify:

| Shape | Display name `<h1>` | Relationship `<p>` | Pill cluster | Newly-created note |
|---|---|---|---|---|
| **A** `self` | `You` | `Primary account` | `Protected` | absent |
| **B** `sophia` | `Sophia Williams` | `Daughter` | `Protected`, `Release Key ready` | absent |
| **C** `james` | `James Williams` | `Spouse` | `Protected`, `Self-managed` | absent |
| **D** `margaret` | `Margaret Davis` | `Mother` | `Protected`, `Handover planned` | absent |
| **E** `baby-liam` | `Liam Williams` | `Son` | `Protected`, `Release Key ready`, `Just created` | **present** — `This profile was just created. Add details to bring it to life.` |
| **F** synthesized | `Newly created profile` | `Pending details` | `Protected`, `Just created` | **present** — same text |

**Must hold:**
- Display name uses `firstName` only when `lastName` is absent (shape **A** — `You`, no `last_name`); else `firstName lastName`.
- The pills wrap cleanly via `flex flex-wrap` on a 360px viewport. Confirm by resizing DevTools to 360px width — no horizontal scroll on the hero card.
- The avatar div has `aria-hidden="true"` (verify with DevTools → Elements). The initials text inside is white, bold, and the background is an inline `linear-gradient(...)` — confirm via `getComputedStyle(<avatar>).background`.
- The `Just created` pill ALWAYS coincides with the newly-created note paragraph rendering (they share the same `isNewlyCreated` predicate).
- The newly-created note text matches `NEWLY_CREATED_NOTE` exactly — no curly apostrophe, two terminal periods, no exclamation mark. Confirm via `document.body.innerText.includes('This profile was just created. Add details to bring it to life.')`.

**Severity High findings:**
- A canonical seed renders the wrong relationship label (e.g. `Sophia` showing `Spouse`) — fixture drift.
- A pill renders with a different variant than expected (e.g. `Just created` rendering with `info` variant instead of `outline`) — composition regression.
- The `Just created` pill renders without the newly-created note (or vice versa) — predicate split.
- An exclamation mark appears in the newly-created note — ADR-4 acknowledgment-not-celebration regression.
- The avatar div lacks `aria-hidden="true"` — screen readers will announce the initials twice (once as the avatar, once as part of the heading).

### S5 — Loading skeleton appearance (R9) — **state-honest test (part 1)**

For each P0 device:

1. Open DevTools → Network → Throttling → set to `Slow 3G`.
2. Hard-reload `/family-vault/sophia` (Ctrl+Shift+R / Cmd+Shift+R).
3. Observe the page during the network throttle window.

**Must hold:**
- The loading skeleton (`loading.tsx`) paints first, before the success surface.
- The skeleton shows: a breadcrumb skeleton row (3 `<Skeleton>` blocks); a hero card skeleton (an avatar circle + 3 line skeletons + 2 pill skeletons); 4 section card skeletons (each `border border-dashed border-border bg-card/60`).
- The skeleton wrapper has `role="status"` and `aria-label="Loading profile"`. Confirm with `document.querySelector('[role="status"]').getAttribute('aria-label') === 'Loading profile'`.
- The skeleton remains visible for the full resolver duration (under `Slow 3G`, ≥ 1s).
- On transition to the success surface, the layout does NOT shift. The hero card stays in the same position; the four section stubs occupy the same rows as the four skeleton cards. Verify by comparing screenshots before-and-after.
- No textual `Loading…` (with terminal ellipsis) appears anywhere in the skeleton's rendered output.

**Severity High findings:**
- The skeleton flashes briefly then layout shifts — the skeleton shape doesn't match the shell shape; needs a `loading.tsx` update.
- The `aria-label` is missing — screen readers announce nothing during loading.
- `Loading…` textual string appears — banned per PD-864 §6.

### S6 — Banned-strings sweep (R21) — **acknowledgment-not-celebration enforcement**

For each P0 device, walk shapes **A**, **B**, **F**, **G**, **H**. For each, on the relevant rendered surface, run in DevTools console:

```javascript
const text = document.body.innerText;
const html = document.body.outerHTML;

// PD-864 §6 — declarative-only stance
const banned = [
  'Coming soon', 'coming soon',
  'TODO', 'tbd', 'TBD', 'FIXME',
  'Loading…',                          // textual loading string (the aria-label is allowed)
  'Implementation pending',
  'Feature not available',
  'Not yet available',
];
banned.forEach(s => console.assert(!text.includes(s), `BANNED: ${s}`));

// Heading text must not be a numeric profile id
const h1 = document.querySelector('h1')?.textContent ?? '';
console.assert(!/^Profile #\d/.test(h1), 'BANNED: numeric Profile #N heading');

// Exclamation marks banned in system-rendered text (allow none)
console.assert(!text.includes('!'), 'BANNED: exclamation mark');

// Em-dash (U+2014) ALLOWED — appears in the SectionStub body and as the synthesized initials
// Interpunct ( · , U+00B7) ALLOWED — appears next to nicknames (none of the seven canonical seeds set one)

// Curly apostrophe (U+2019) MUST appear in not-found.tsx and error.tsx headings/sub-lines
// (Run this only on shape G or H)
if (h1.includes('couldn')) {
  console.assert(h1.charCodeAt(h1.indexOf('couldn') + 6) === 0x2019, 'curly apostrophe required in couldn\u2019t');
}
```

**Must hold:**
- Every banned form: zero matches across all 5 walked shapes.
- The em-dash `—` (U+2014) is **allowed** — it appears in the `SectionStub` body (`Section not yet implemented — owned by PD-879.`) and as the synthesized profile's initials (`—`).
- The curly apostrophe `'` (U+2019) is **required** in `not-found.tsx`'s sub-line (`couldn't`) and `error.tsx`'s `<h1>` (`couldn't`).
- The interpunct ` · ` (U+00B7) appears only when a profile has a `nickname` — none of the seven seeded profiles set a nickname today, so this string should not appear on any canonical-id surface. The dot character itself appears elsewhere in CSS class names (allowed; the check is on `innerText`, not class names).

**Severity High findings:**
- Any of the banned strings appearing in `innerText` — regresses PD-864 §6 (declarative-only stance).
- Any exclamation mark in system-rendered text — regresses the wizard's emoji-free / no-celebration convention extended to the detail page.
- A `Profile #<id>` style heading — regresses PD-864 §6 (the `<h1>` must be the display name, never a numeric id).

### S7 — Avatar-gradient cross-device determinism (R14)

Two-device test. Recommended pairing: Chrome desktop + iPhone Safari (or any cross-OS pair).

1. On device 1, navigate to `/family-vault/sophia`. Take a screenshot of the hero card.
2. On device 2, navigate to the same URL. Take a screenshot.
3. Place the screenshots side-by-side.

**Must hold:**
- The avatar gradient (background of the avatar div) is visually identical between the two devices — same dominant colour, same gradient direction, same end colour. Allow for minor colour-profile differences (sRGB vs P3 wide-gamut) but the gradient slot must match.
- Repeat for shape **B** (`sophia`) and shape **F** (an arbitrary id like `aaaa-bbbb-cccc-dddd`). Both must match across devices.
- Repeat after a server restart (kill `npm run dev` / production server; restart). The gradient must be the same as before the restart for the same id.

**Severity High findings:**
- The gradient differs between devices for the same id — `hashSeed` is no longer deterministic (e.g. someone introduced `Date.now()` or a non-deterministic char enumeration).
- The gradient differs between sessions for the same id on the same device — `hashSeed` has session-bound state.

### S8 — Heading-hierarchy + keyboard nav on success (R16, R19) — **a11y test of record (part 1)**

For each P0 desktop device + each P0 mobile device:

1. Navigate to `/family-vault/sophia` (shape **B**).
2. Run the screen-reader heading-jump:
   - **NVDA Windows:** press `H` repeatedly; the announcer should walk `Sophia Williams` (h1) → `Personal information` (h2) → `Medical records` (h2) → `Health timeline` (h2) → `Shared access` (h2). Press `H` once more — should wrap or stop (NVDA default behaviour).
   - **VoiceOver macOS:** Ctrl+Option+U → Headings rotor → arrow down. Same 5 entries.
   - **VoiceOver iOS:** rotor → Headings → swipe down. Same 5 entries.
   - **TalkBack Android:** reading-by-headings (3-finger swipe up). Same 5 entries.
3. Press Tab repeatedly from the start of the page.

**Must hold:**
- Exactly 5 headings list across all four screen readers.
- Tab cycles in DOM order: breadcrumb's `Family Vault` link first, then nothing focusable inside the hero (no buttons, no links in v1), then nothing focusable inside the four section stubs (each is a static `<p>`). Tab can be exhausted in 1 press today (just the breadcrumb link). Reverse Tab walks the same target.
- Every focusable element shows a visible focus ring (the existing `<a>` underline-on-focus and `<Button>` ring styling).
- No focus is trapped on any element.

**Severity High findings:**
- Fewer than 5 headings — a section's `<h2>` is rendering as a `<div>` or `<p>`.
- More than 5 headings — section bodies are introducing extra headings; this would surface only after PD-879 lands; if it surfaces today it's a registry/stub regression.
- The hero `<h1>` is rendering as `<h2>` (i.e. the `<h1>` is missing) — heading hierarchy broken.
- Tab cycles through more than 1 focusable element on the v1 success surface — something is being inadvertently rendered as focusable (e.g. a stub with a `tabIndex` set).

### S9 — Landmark structure on success (R18) — **a11y test of record (part 2)**

For each P0 device, on shape **B**:

1. Open DevTools → Accessibility pane → Landmarks tab (or VoiceOver rotor → Landmarks; or NVDA `D` key for landmark navigation).

**Must hold:**
- Exactly 6 landmarks list:
  1. `main` — the shell's outer `<main>`.
  2. `navigation: Breadcrumb` — the breadcrumb `<nav aria-label="Breadcrumb">`.
  3. `region: Sophia Williams` (or whatever the active shape's display name is) — the hero `<section aria-labelledby="profile-hero-heading">`.
  4. `region: Personal information` — first section.
  5. `region: Medical records` — second section.
  6. `region: Health timeline` — third section.
  7. `region: Shared access` — fourth section.
- (That's 1 + 1 + 1 + 4 = 7 landmarks total when counting all four section regions individually. Some screen readers collapse adjacent same-type landmarks; the underlying DOM should have 7 named regions.)

**Severity High findings:**
- Two `<main>` landmarks — the protected layout is wrapping the page in an extra `<main>`.
- An `<aside>` landmark appearing — `nav` was passed accidentally; verify `<ProfileDetailShell>`'s `nav` prop is `undefined`.
- A `<footer>` landmark appearing — `footer` was passed accidentally.
- A section region missing its `aria-labelledby` — the `<h2>`'s id doesn't match the parent `<section>`'s `aria-labelledby` (off-by-one slug).

### S10 — Error boundary + retry (R11, R26) — **state-honest test (part 2)**

**Moderator-supervised.** Coordinate so two testers don't trip over the same fixture file.

1. Open `src/lib/api/_mocks/profile-fixtures.ts`. Edit the `sophia` entry to set `profile_type: "wizard"` (an unknown enum). Save.
2. Restart the Next.js dev server if needed (env vars are inlined; fixture changes hot-reload).
3. Navigate to `/family-vault/sophia` on the device under test.
4. Observe the rendered surface.

**Must hold:**
- `error.tsx` renders. Breadcrumb (`Family Vault` linked, `Profile error` `aria-current`).
- `<h1>We couldn't load this profile</h1>` (curly apostrophe in `couldn't`).
- Sub-line `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.`.
- Two CTAs in a `flex flex-wrap items-center gap-sm` row: `Try again` (primary button — calls `reset()`); `Back to Family Vault` (outline link to `/family-vault`).
- DevTools console contains exactly one log: `[profile-detail] segment error <ZodError ...>`. Inspect the error — should be an instance of `ZodError` with `issues[]` carrying a `path: ['profile_type']` entry and an `invalid_enum_value` code.
- Tap `Try again` — the segment re-mounts; the resolver throws again (corruption is still present); `error.tsx` re-renders; a second `console.error` log fires with the same kind of error.
- Tap `Back to Family Vault` — navigates to `/family-vault`; the family-vault grid renders normally.

5. **Revert the fixture immediately.** Edit `sophia` back to `profile_type: "child"`. Save. Reload `/family-vault/sophia` — the success surface renders (shape **B**).
6. Run the same retry test once more after revert: tap `Try again` from the still-mounted error page (if still on screen from a separate browser tab) — the success surface renders.

**Severity High findings:**
- `error.tsx` does not render; the page crashes or shows a blank surface — error boundary is broken.
- Wrong heading text or wrong CTAs.
- `console.error` does not fire — the `useEffect` is broken or the log is suppressed.
- `Try again` does not re-mount the segment — `reset()` is not being passed correctly.
- `Try again` after revert renders the error again — the cache is not being invalidated; stale error state persists.

### S11 — Registry-add probe (R27) — **the page-structure-scalability AC test of record (part 2)**

**Moderator-supervised.** Coordinate so two testers don't edit the registry simultaneously.

1. Open `src/components/profile-detail/section-registry.ts`. Append a fifth temporary entry to `PROFILE_SECTIONS`:
   ```ts
   {
     id: "qa-probe",
     label: "QA registry probe",
     icon: User,                       // re-use any imported icon
     priority: 25,                     // sorts between Medical records (20) and Health timeline (30)
     description: "PD-868 registry-add probe — must render between Medical records and Health timeline.",
     Component: SectionStub,
   },
   ```
2. Save. Hot reload.
3. Navigate to `/family-vault/sophia` (shape **B**).

**Must hold:**
- The page renders a fifth section between Medical records and Health timeline. DOM order: `personal-information` → `medical-records` → `qa-probe` → `health-timeline` → `shared-access`.
- The new section's `<section id="section-qa-probe" aria-labelledby="section-qa-probe-heading">` is in the DOM.
- The new section's `<h2>` reads `QA registry probe`.
- The new section's `<p>` description reads `PD-868 registry-add probe — must render between Medical records and Health timeline.`.
- The new section's body renders the `SectionStub` text `Section not yet implemented — owned by PD-879.`.
- The screen-reader heading-jump now lists 6 headings on success (1× h1 + 5× h2).
- **No edits were made to** `ProfileDetailShell.tsx`, `page.tsx`, `ProfileHero.tsx`, or any file outside `section-registry.ts`. Verify with `git status` — only `section-registry.ts` should appear modified.

4. **Revert the registry edit immediately.** Remove the `qa-probe` entry. Save. Hot reload. Verify `/family-vault/sophia` renders the canonical 4 sections again.

**Severity High findings:**
- The fifth section does not render — the registry is being read at module-init time (rather than per-request) and the hot reload didn't take.
- The fifth section renders in the wrong position (e.g. last) — `priority` is being ignored.
- Adding the entry required edits to `ProfileDetailShell.tsx` or `page.tsx` — the abstraction failed; the registry is not the single source of truth (this would be Severity Blocker — regresses PD-864 ADR-3 and AC-2 directly).
- The 6-heading list does not appear in the screen-reader rotor — the new `<h2>` is not being recognised.

**This is the AC-2 test of record.** A pass on S11 is the principal evidence that the surface is *page-structure scalable*.

### S12 — Sticky-rail dormant-contract probe (R23)

**Moderator-supervised.** Coordinate so two testers don't edit `page.tsx` simultaneously.

1. Open `src/app/(protected)/family-vault/[profileId]/page.tsx`. Add a temporary `nav` prop to `<ProfileDetailShell>`:
   ```tsx
   nav={
     <nav aria-label="Profile sections">
       <ul className="flex flex-col gap-sm">
         {sections.map(s => (
           <li key={s.id}>
             <a href={`#section-${s.id}`} className="text-sm text-foreground-secondary hover:text-secondary">
               {s.label}
             </a>
           </li>
         ))}
       </ul>
     </nav>
   }
   ```
   (You can derive `sections` from the assembled array in the existing `sections.map(...)` block, or re-call `getOrderedProfileSections()`.)
2. Save. Hot reload.
3. Navigate to `/family-vault/sophia` on the device under test.

**Must hold:**
- On viewports `< 768px`: the `<aside>` renders above the section stack (via the grid degrading to a single column on mobile per the shell's grid auto-flow). A single-column layout is preserved; no horizontal scroll.
- On viewports `≥ 768px and < 1024px` (iPad portrait, narrow desktop): the layout becomes `grid-cols-[220px_1fr]`. The `<aside>` renders in the left rail; the section stack moves to the right column. The aside is `position: sticky` with `top: calc(var(--protected-topnav-height, 4rem) + var(--space-md))`. Scroll the page — the aside should remain visually pinned at the top of the viewport while the right-column scrolls.
- On viewports `≥ 1024px` (desktop): the layout becomes `grid-cols-[260px_1fr]`. Same sticky behaviour, slightly wider rail.
- The `<aside>` carries `aria-label="Profile sections"`. NVDA `D` (landmark navigation) lists this as a `navigation` landmark in addition to the breadcrumb and the section regions.
- Tabbing through the page now reaches the four anchor links inside the aside before the (zero) interactive elements inside the section bodies.

4. **Revert the `page.tsx` edit immediately.** Remove the `nav` prop. Save. Hot reload. Verify `/family-vault/sophia` renders single-column again (R22).

**Severity High findings:**
- The aside does not stick at md+ — `md:sticky` is not being applied; possible Tailwind compilation issue or a parent container is `overflow: hidden` (which breaks `position: sticky`).
- The grid does not switch — `hasNav` predicate broken; verify `nav != null` evaluates to `true` for the inline `<nav>`.
- The aside renders below the sections at md+ — wrong grid placement.
- Reverting the edit leaves stale layout — hot reload didn't take.

### S13 — Wizard → Success → primary CTA round-trip (R15)

For each P0 device:

1. Navigate to `/family-vault`.
2. Tap *Add profile* to open the Create Profile wizard.
3. Walk shape **B** (Self complete with all fields populated; refer to PD-847 §3 for the recipe).
4. Reach the Success state.
5. Tap the primary CTA (`Go to <firstName>'s profile`).
6. Wait for navigation.

**Must hold:**
- The Drawer closes (no longer visible).
- The URL bar shows `/family-vault/<uuid>` where `<uuid>` matches `crypto.randomUUID()` shape (8-4-4-4-12 hex pattern).
- The synthesized hero renders: `<h1>Newly created profile</h1>`, relationship `Pending details`, avatar initials `—`, pills `Protected` + `Just created`, newly-created note paragraph below.
- The four `SectionStub` cards render.
- React DevTools → `<ProfileDetailShell>` → `hero` prop → `profile.id` matches the UUID in the URL bar.
- Refresh the page — the synthesized hero re-renders with the same gradient (R14 determinism).

**Severity High findings:**
- The URL changes but the hero renders the canonical seed for some other id — id resolution drifted.
- The Drawer remains visible after navigation completes — focus-trap leak (cross-reference PD-847 §S6).
- The synthesized hero does not render — the page is throwing or 404ing instead.

### S14 — Reduced-motion baseline (R24)

For each P0 device:

1. Toggle the OS-level `prefers-reduced-motion: reduce` setting on (Windows: Settings → Accessibility → Visual effects → Animation effects off; macOS: System Settings → Accessibility → Display → Reduce motion; iOS: Settings → Accessibility → Motion → Reduce Motion; Android: Settings → Accessibility → Remove animations).
2. Navigate to `/family-vault/sophia` (shape **B**).
3. Observe the page paint and any subsequent in-page interaction.

**Must hold:**
- The page paints identically to the no-reduced-motion baseline. No transitions to suppress (the v1 surface introduces zero animations).
- Navigating between two seeded ids in the same session (e.g. `/family-vault/sophia` → `/family-vault/james`) does not oscillate.
- The skeleton (S5) under `Slow 3G` paints without animation under reduced-motion (the underlying `<Skeleton>` primitive carries its own `useReducedMotion()` check; verify it suppresses any pulsing animation).

**Severity High findings:**
- A new transition appears under reduced-motion — the v1 surface is supposed to introduce zero motion; any animation here is a regression.
- The skeleton pulses under reduced-motion — the `<Skeleton>` primitive's reduced-motion handling is broken; cross-reference its own implementation (out-of-scope for PD-868 if confirmed pre-existing).

### S15 — Cross-session navigation between two ids (R25)

For each P0 device:

1. Navigate to `/family-vault/sophia` — confirm the success surface renders (shape **B**).
2. Click the breadcrumb's `Family Vault` link to return to `/family-vault`.
3. Navigate to `/family-vault/james` — confirm the success surface renders (shape **C**).

**Must hold:**
- Each visit renders the right hero — no cross-render leakage. The `<h1>` shows `James Williams` on visit 2, not `Sophia Williams` (which was on screen during visit 1).
- The pill cluster updates — `Release Key ready` (visit 1) is replaced by `Self-managed` (visit 2).
- The avatar gradient updates — visit 2's gradient corresponds to the `james` seed, not `sophia`'s.

**Severity High findings:**
- A stale hero from visit 1 remains on visit 2 — React's reconciliation is broken or some module-level state is caching the resolved profile.

---

## 5. Findings spreadsheet template

One row per finding. Columns:

| Column | Notes |
|---|---|
| `id` | `PD-868-<NN>` — sequential, zero-padded. |
| `device` | `Win11-Chrome` / `iPhone-15-Safari` / `Pixel-7-Chrome` / `MacBook-M2-Safari` / `iPad-Pro-Safari-portrait` / etc. |
| `assistive_tech` | `NVDA` / `VoiceOver-macOS` / `VoiceOver-iOS` / `TalkBack` / `JAWS` / `none`. |
| `shape` | `A` / `B` / `C` / `D` / `E` / `F` / `G` / `H` (matches §3.4). |
| `scenario` | `S1` / `S2` / … / `S15` (matches §4). |
| `expected` | What the must-hold required. |
| `actual` | What the tester observed. |
| `severity` | `Blocker` / `High` / `Medium` / `Low` / `Design feedback` / `Coverage gap`. |
| `requirement` | The R-number (R1…R28) the failure violates, when applicable. |
| `screenshot` | Path to attached screenshot or screen recording. |
| `notes` | Repro steps, console output, NVDA speech viewer log, etc. |

Submit one spreadsheet per device-session at end of test; the moderator merges into a master sheet for triage.

---

## 6. Severity classification

| Severity | Definition | Examples |
|---|---|---|
| **Blocker** | Ship-blocking. The surface fails its parent-AC contract (`route works dynamically` / `page structure is scalable`) or breaks the wizard → Success → primary CTA round-trip. Cannot ship until fixed. | `/family-vault/sophia` renders the synthesized fallback (canonical id resolution broken). The wizard's primary CTA navigates to a 404 or 500. The registry-add probe (S11) requires shell edits to take effect (regresses ADR-3). The `<main>` landmark is missing or duplicated. |
| **High** | Significant a11y or structural regression. The surface ships, but with a follow-up ticket landing within the next sprint. | Heading-jump nav lists fewer than 5 headings on success. `<aside>` renders when `nav` is null. Sections render in registry-source order rather than priority order. A banned string appears in system-rendered text. The avatar gradient differs between devices (determinism regression). |
| **Medium** | Visual or usability regression that does not break the AC contract. Ships with a follow-up ticket; not a release blocker. | Layout shift between the loading skeleton and the success surface (the skeleton doesn't perfectly match). The newly-created note paragraph wraps awkwardly on a 320px viewport. The breadcrumb chevron appears on a separate line at 360px (purely cosmetic). |
| **Low** | Polish issue. Captured for a future polish ticket. | Slightly different colour rendering of the avatar gradient between sRGB and P3 wide-gamut displays (within tolerance). The breadcrumb `aria-current="page"` styling is barely distinguishable from the linked breadcrumb at high-contrast. |
| **Design feedback** | A request for a new feature or a redesign of an existing element. Routed to §7's *Out-of-scope* lane; not a finding for PD-868 to fix. | "We should show the profile's last-updated timestamp on the hero." (→ PD-855 microcopy spec). "The four section stubs should have a hover state." (→ PD-879). "There should be an Edit button on the hero." (→ PD-904). |
| **Coverage gap** | A documented limitation of the test pass that the moderator has acknowledged. Not a finding. | The `childManaged` readiness state's pill summary (`Managed while they grow`) is not exercised by any seeded id. Cache-tag invalidation is not tested in mock mode. |

---

## 7. Out-of-scope (Design feedback) lane

PD-868 validates the **structural surface as it stands today** (post-PD-865 + PD-866). The following are explicitly **out-of-scope** and route to existing tickets:

| Tester's request | Routes to | Rationale |
|---|---|---|
| Real section bodies (Personal Information / Medical Records / Health Timeline / Shared Access) | [PD-879](https://glonextech.atlassian.net/browse/PD-879) (Block B) | The four `Component` fields in the registry are `SectionStub` in v1; PD-879 replaces each. |
| Tab navigation between sections | [PD-893](https://glonextech.atlassian.net/browse/PD-893) (Block C) | The shell's `nav` slot is null in v1 by design; PD-893 fills it. PD-868 does verify the dormant-contract layout via S12. |
| Edit button on the hero / inline editors per section | [PD-904](https://glonextech.atlassian.net/browse/PD-904) (PART 2) | v1 is read-only by design (PD-864 deferred decision 5). |
| Breadcrumb shows display name instead of generic `Profile` | [PD-855](https://glonextech.atlassian.net/browse/PD-855) → PART 2 polish | Provisional `Profile` ratified in PD-864 §6; PART 2 swaps to display name. |
| Surface-wide microcopy refinement (sentence-case rule, terminal punctuation, tone) | [PD-855](https://glonextech.atlassian.net/browse/PD-855) | PD-868 enforces the inline-ratified copy from PD-864 §6; PD-855's surface-wide spec lands later and conflicts there win. |
| Real-time updates to profile data (WebSocket / polling) | When backend supports it (PD-867 §6) | Today's resolver is request-time only. |
| Telemetry (section-render rates, error frequencies) | When telemetry infra lands (PD-867 §6) | `error.tsx` already calls `console.error` with the structured error so a future hook can be added in one place. |
| Print stylesheet | Future polish ticket | Out of scope for PART 1 (PD-864 deferred decision 12). |
| Cache-tag invalidation tested with real backend | [PD-879](https://glonextech.atlassian.net/browse/PD-879) (first mutation owner) | Mocks bypass `apiFetch`; cache-tag QA pass lands with the first POST/PATCH handler. |

Findings tagged `Design feedback` go to the moderator for routing; PD-868 does not own their resolution.

---

## Appendix A — Microcopy reference

The strings PD-868 enforces on the rendered surface. Every entry is sourced from the file noted in the **Source** column; if the source disagrees with this table, the source wins (and this table is updated).

### A.1 Success-state strings (`page.tsx` + `ProfileHero.tsx` + `SectionStub.tsx` + `section-registry.ts`)

| Slot | Text | Source |
|---|---|---|
| Breadcrumb 1 | `Family Vault` | `page.tsx` |
| Breadcrumb 2 (current page) | `Profile` | `page.tsx` |
| Hero `<h1>` (canonical seeded) | `<firstName> <lastName?>` (e.g. `Sophia Williams`, `You`) | `ProfileHero.tsx` `formatDisplayName(profile)` |
| Hero `<h1>` (synthesized) | `Newly created profile` | `synthesizeProfileDto` |
| Hero relationship `<p>` | `<relationship>` (e.g. `Daughter`, `Pending details`) | seeded fixture / synthesizer |
| Hero nickname inline (when present) | ` · "<nickname>"` (curly double quotes, interpunct separator) | `ProfileHero.tsx` |
| Hero pill (always) | `Protected` (`Badge variant="trust" dot`) | `ProfileHero.tsx` |
| Hero pill (when readiness state set) | `<RELEASE_READINESS_COPY.states[<state>].summary>` (`Badge variant="info" dot`) | `release-readiness-copy.ts` |
| Hero pill (when newly created) | `Just created` (`Badge variant="outline" dot`) | `ProfileHero.tsx` |
| Hero newly-created note | `This profile was just created. Add details to bring it to life.` | `ProfileHero.tsx` |
| Section 1 `<h2>` | `Personal information` | `section-registry.ts` |
| Section 1 description `<p>` | `Identity, contact details, and demographic information.` | `section-registry.ts` |
| Section 2 `<h2>` | `Medical records` | `section-registry.ts` |
| Section 2 description `<p>` | `Uploaded clinical documents, sorted by date and category.` | `section-registry.ts` |
| Section 3 `<h2>` | `Health timeline` | `section-registry.ts` |
| Section 3 description `<p>` | `Chronological view of medical events, appointments, and milestones.` | `section-registry.ts` |
| Section 4 `<h2>` | `Shared access` | `section-registry.ts` |
| Section 4 description `<p>` | `Caregivers, providers, and family members with access to this profile.` | `section-registry.ts` |
| `SectionStub` body | `Section not yet implemented — owned by PD-879.` | `SectionStub.tsx` |

### A.2 Loading-state strings (`loading.tsx`)

| Slot | Text | Source |
|---|---|---|
| Wrapper aria-label | `Loading profile` | `loading.tsx` |
| Visible text | (none — skeleton is the affordance) | `loading.tsx` |

### A.3 Not-found-state strings (`not-found.tsx`)

| Slot | Text | Source |
|---|---|---|
| Breadcrumb 1 | `Family Vault` | `not-found.tsx` |
| Breadcrumb 2 (current page) | `Profile not found` | `not-found.tsx` |
| `<h1>` | `Profile not found` | `not-found.tsx` |
| Sub-line `<p>` | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` (curly apostrophe in `couldn't`) | `not-found.tsx` |
| Primary CTA label | `Back to Family Vault` (Title Case carve-out: `Family Vault` is a proper noun) | `not-found.tsx` |
| Primary CTA destination | `/family-vault` | `not-found.tsx` |

### A.4 Error-state strings (`error.tsx`)

| Slot | Text | Source |
|---|---|---|
| Breadcrumb 1 | `Family Vault` | `error.tsx` |
| Breadcrumb 2 (current page) | `Profile error` | `error.tsx` |
| `<h1>` | `We couldn't load this profile` (curly apostrophe in `couldn't`) | `error.tsx` |
| Sub-line `<p>` | `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.` | `error.tsx` |
| Primary CTA label | `Try again` | `error.tsx` |
| Primary CTA action | `reset()` (re-mount segment) | `error.tsx` |
| Outline CTA label | `Back to Family Vault` | `error.tsx` |
| Outline CTA destination | `/family-vault` | `error.tsx` |
| Console log | `[profile-detail] segment error <error>` (level: `error`) | `error.tsx` `useEffect` |

### A.5 Banned strings (PD-864 §6 — extends the wizard's banned list)

| Banned form | Rationale |
|---|---|
| `Coming soon` / `coming soon` | Declarative-only stance; if a section isn't implemented, label it as such (`SectionStub` body). |
| `TODO`, `TBD`, `FIXME` | Authoring-debt leak. |
| `Profile #<numeric-id>` as `<h1>` | The page-level heading is the display name, never a numeric id. |
| `Loading…` (textual, with terminal ellipsis) | The skeleton is the loading affordance; a textual `Loading…` is redundant. The `aria-label="Loading profile"` is the screen-reader announcement. |
| `Implementation pending`, `Feature not available`, `Not yet available` | Same family as `Coming soon`. |
| Any exclamation mark (`!`) in system-rendered text | ADR-4 (acknowledgment-not-celebration) extends from the wizard to this surface. |
| Any emoji in system-rendered text | The codebase's emoji-free convention. |
| `Done`, `OK`, `Continue`, `Close` as a CTA label | The ADR-4 named-CTA rule; the detail page's CTAs are `Try again`, `Back to Family Vault`. |

---

## Appendix B — Id × surface matrix

The truth table that PD-868 walks. Eight rows × five state columns; each cell tells the tester what to expect.

| Id | URL | Resolver branch | Rendered file | Hero pills | Newly-created note | Section count |
|---|---|---|---|---|---|---|
| `self` (A) | `/family-vault/self` | seeded | `page.tsx` (success) | `Protected` | absent | 4 |
| `sophia` (B) | `/family-vault/sophia` | seeded | `page.tsx` (success) | `Protected`, `Release Key ready` | absent | 4 |
| `james` (C) | `/family-vault/james` | seeded | `page.tsx` (success) | `Protected`, `Self-managed` | absent | 4 |
| `margaret` (D) | `/family-vault/margaret` | seeded | `page.tsx` (success) | `Protected`, `Handover planned` | absent | 4 |
| `baby-liam` (E) | `/family-vault/baby-liam` | seeded | `page.tsx` (success) | `Protected`, `Release Key ready`, `Just created` | **present** | 4 |
| `<random-uuid>` (F) | `/family-vault/aaaa-bbbb-…` | synthesized | `page.tsx` (success) | `Protected`, `Just created` | **present** | 4 |
| `not-found-test` (G) | `/family-vault/not-found-test` | reserved → `null` | `not-found.tsx` | n/a | n/a | n/a |
| (corrupted fixture) (H) | `/family-vault/sophia` after corruption | throws `ZodError` | `error.tsx` | n/a | n/a | n/a |

---

## Appendix C — Registry seed reference

The four v1 registry entries enforced by S3 + S8 + S9. Values match `src/components/profile-detail/section-registry.ts` exactly.

| # | `id` | `label` | `priority` | `description` |
|---|---|---|---|---|
| 1 | `personal-information` | `Personal information` | `10` | `Identity, contact details, and demographic information.` |
| 2 | `medical-records` | `Medical records` | `20` | `Uploaded clinical documents, sorted by date and category.` |
| 3 | `health-timeline` | `Health timeline` | `30` | `Chronological view of medical events, appointments, and milestones.` |
| 4 | `shared-access` | `Shared access` | `40` | `Caregivers, providers, and family members with access to this profile.` |

The temporary fifth entry used in S11 (registry-add probe):

| # | `id` | `label` | `priority` | `description` |
|---|---|---|---|---|
| 2.5 | `qa-probe` | `QA registry probe` | `25` | `PD-868 registry-add probe — must render between Medical records and Health timeline.` |

---

## Status

| Subtask | Status | Owning ticket |
|---|---|---|
| Cross-device QA test plan (this doc) | Shipped | [PD-868](https://glonextech.atlassian.net/browse/PD-868) |
| Test pass execution against device matrix | Pending QA assignment | PD-868 |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-868 | Initial publication. 28 requirements (R1–R28) ratifying the route's structural, state-branch, a11y, and resolver behaviours. 15 scenarios (S1–S15) covering: canonical-id sweep, edge-case routing, slot composition, hero conditional rendering, loading skeleton, banned-strings sweep, avatar-gradient determinism, heading-hierarchy + keyboard nav, landmark structure, error boundary + retry, registry-add probe (the AC-2 test of record), sticky-rail dormant-contract probe, wizard → Success → primary CTA round-trip, reduced-motion baseline, cross-session navigation. Eight named id shapes (A–H) cover every documented resolver branch. Device matrix mirrors the PD-844/PD-847 conventions; assistive-tech matrix names NVDA / VoiceOver-macOS / VoiceOver-iOS / TalkBack as P0. Banned-strings list extends PD-864 §6. Appendices A–C carry the microcopy reference, the id × surface matrix, and the registry seed reference. Coverage gap acknowledged: the `childManaged` readiness state is unreachable from any seeded id today; PD-868 does not enforce it. |
