# PD-873 — Profile Hero Header Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-869 — Develop Profile Hero Header](https://glonextech.atlassian.net/browse/PD-869) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-873 — Test Profile Hero Header Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-873)
> **Sibling subtasks already shipped under PD-869:** [PD-870 — Write Microcopy and Guidance](https://glonextech.atlassian.net/browse/PD-870) (verbatim copy table + tone rules + acceptance gates) · [PD-871 — Implement Profile Hero Header UI Components](https://glonextech.atlassian.net/browse/PD-871) (DTO/mapper/types/fixtures + identity sub-line + Quick Actions cluster) · [PD-872 — Integrate Quick Action Button Functionality](https://glonextech.atlassian.net/browse/PD-872) (per-profile destination URLs + telemetry seam).
> **Downstream:** [PD-874 — Document Profile Hero Header Implementation](https://glonextech.atlassian.net/browse/PD-874) consumes this plan as the verified-contract reference.
>
> **Artefact under test:**
> - The hero surface inside `src/components/profile-detail/ProfileHero.tsx` — a server component that renders two stacked cards inside a `flex flex-col gap-md` wrapper: (1) the identity card (avatar + display name `<h1>` + relationship sub-line + age/DOB sub-line + pill cluster + optional newly-created note), (2) the Quick Actions card (sibling client component).
> - The Quick Actions cluster in `src/components/profile-detail/ProfileHeroQuickActions.tsx` — a `"use client"` component rendering a 5-button grid (`Upload record`, `Add health event`, `Request records`, `Share profile`, `Edit profile`) with breakpoint-scoped column spans, declarative-stub for `Edit profile`, and a focusable-but-inert disabled variant for the guardian-managed Share rule.
> - The display-formatter helpers in `src/components/profile-detail/format.ts` — `formatAge(age)` and `formatBornDate(dob)`, with all defensive guards from PD-870 §3.3 (negative / non-integer / null age → null; future-dated / unparseable / empty DOB → null; under-1-year-old age=0 → `Less than 1 year`; year-only DOB → `Born YYYY` fallback).
> - The microcopy constant in `src/components/profile-detail/profile-hero-copy.ts` — `PROFILE_HERO_COPY` verbatim from PD-870 Appendix B + the `interpolate(template, vars)` helper for `{firstName}` ARIA template substitution.
> - The per-profile navigation builder in `src/components/profile-detail/profile-hero-handlers.ts` — `buildHeroActionHrefs(profile)` that appends `?profileId={id}&profileName={firstName}` (URLSearchParams-encoded) to each navigating destination.
> - The telemetry seam in `src/lib/profile-detail/hero-telemetry.ts` — `trackHeroAction(action, context)` and the closed-enum `HERO_ACTION_IDS` (six events).
> - The DTO/mapper/types extensions for `age` + `dob` (PD-871 Layer 1) in `src/lib/dto/profile.ts`, `src/lib/mappers/profile.ts`, and `src/lib/profile-detail/types.ts`.
> - The seven canonical seeded fixtures in `src/lib/api/_mocks/profile-fixtures.ts` (refreshed by PD-871 to seed `age` + `dob` across the four §3.1 render branches) and the synthesized fallback for any other id (the wizard's destination).
>
> **Design & specs:** [`docs/usability/pd-870-profile-hero-copy.md`](../usability/pd-870-profile-hero-copy.md) — §2 surface-shape decision (Option C: identity card + Quick Actions card as siblings, both inside the hero `<section>`) · §3 age/DOB display contract · §3.1 the four render-state branches · §3.3 edge cases (under-1-year, future date, negative age) · §4 the five Quick Action specs · §4.4 disabled-share rule · §4.6 priority hierarchy (1 primary + 1 secondary + 3 tertiaries) · §4.7 responsive layout (mobile vstack / tablet 2+3 / desktop 5-inline) · §5 tone & language rules (extends PD-833) · §6 declarative-stub pattern for `Edit profile` · §7 the acceptance gates downstream tickets must satisfy. Appendix A (extended banned strings) and Appendix B (verbatim `PROFILE_HERO_COPY` constant) are the parity-truth references.
>
> **Operational reference:** [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — file inventory, request lifecycle, four-state branch table for the parent route. PD-873 inherits the local-dev runbook from §4.2 (state probes); the hero-specific recipes in this doc extend it with the Quick Actions interaction matrix.
>
> **Companion plans to mirror:** [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (PD-873's parent route's QA plan — same shape, same template, same severity bands) · [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md), [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](./pd-834-release-key-intro-cross-device-test.md), [`docs/qa/pd-837-release-readiness-cross-device-test.md`](./pd-837-release-readiness-cross-device-test.md), [`docs/qa/pd-844-profile-review-screen-cross-device-test.md`](./pd-844-profile-review-screen-cross-device-test.md), [`docs/qa/pd-847-success-state-cross-device-test.md`](./pd-847-success-state-cross-device-test.md). PD-873 follows the same shape, adapted for an **interactive sub-surface inside a destination route** (not a wizard step, not a full route). The plan's load-bearing differences from PD-868: (1) PD-868 is route-structural — it tests the route, the shell, the four state files, the registry; PD-873 is component-functional — it tests the identity card's age/DOB sub-line and the Quick Actions cluster's interaction model. (2) PD-868's primary AC sweep validates dynamic routing + page-structure scalability; PD-873's primary AC sweep validates personalisation parity (age/DOB rendering across the four §3.1 branches) and Quick Actions interaction parity (navigation, telemetry, declarative-stub, disabled-state). (3) PD-868 walks four state branches (loading / success / not-found / error); PD-873 walks one state (success — the hero only renders on success) but five **interaction modes** per profile (tap each of the five buttons).

---

## 1. Purpose

Validate that the Profile Hero Header is **personalisation-honest, interaction-correct, telemetry-instrumented, accessible, and visually consistent** across the device / browser / assistive-tech matrix — with particular attention to:

- **Personalisation-parity AC sweep** (PD-870 §3.1, §7.1 — *PD-871 parity gate*). The age/DOB sub-line must render correctly across the four documented branches: **both present** (sophia / james / baby-liam / son-ethan — `42 years · Born March 14, 1984` shape); **age only** (margaret — `78 years` alone, no separator, no `Born …`); **DOB only** (uncle-robert — `Born November 7, 1958` alone); **neither** (self — sub-line not rendered at all). The under-1-year-old edge (baby-liam, `age: 0`) must render `Less than 1 year` (not `0 years`, not absent). A future-dated DOB or negative age must render nothing for that atom (PD-870 §3.3 defensive). A wrong sub-line render is Severity High; a stack trace from the formatter is Severity Blocker.
- **Quick Actions interaction-parity AC sweep** (PD-870 §4, §7.2 — *PD-872 acceptance gate*). Five buttons render in fixed order across every breakpoint: `Upload record` (primary) → `Add health event` (secondary) → `Request records` (ghost tertiary) → `Share profile` (ghost tertiary, conditionally disabled) → `Edit profile` (ghost tertiary, declarative-stub). Each navigating button (the first four) opens its destination URL **with `?profileId={id}&profileName={firstName}` appended** (`URLSearchParams`-encoded so unusual first names round-trip cleanly). `Edit profile` does NOT navigate — it shows a 6-second inline `<div role="status">` with the deferral message and clears it on timeout (re-tap resets the timer). A wrong destination URL, a missing query string, a navigation triggered by `Edit profile`, or a stub message that doesn't auto-dismiss is Severity High.
- **Disabled-share-rule AC sweep** (PD-870 §4.4 / §7.2). For `profileType === "child"` (sophia, baby-liam, son-ethan), the Share button renders as the focusable-but-inert variant: `<button type="button" aria-disabled="true" title="...">` with `cursor-not-allowed` + `opacity-60`, the verbatim disabled tooltip text from PD-870 Appendix B, and an `onClick` that calls `e.preventDefault()` plus `emit('share-profile-blocked')`. Keyboard focus must reach it (the `aria-disabled` pattern over native `disabled` is deliberate — see PD-871 implementation note). For `profileType === "care-managed" && releaseReadinessState === "childManaged"`, the same disabled treatment applies (this combination is **not exercised by any seeded fixture today** — see §6 Known coverage gaps). For all other profileType / readiness combinations the Share button is the enabled `ActionLink` variant. A child profile rendering an enabled Share button is Severity Blocker (regresses the guardian-managed-data safety contract).
- **Telemetry-emission AC sweep** (PD-872 / PD-870 §7.2). Every tap on every button — including the disabled-Share branch — must emit a structured `[hero-action]` console breadcrumb via `trackHeroAction(...)`. The breadcrumb shape is `{ action, profileId, profileType, at }` where `action` is one of the closed-enum `HERO_ACTION_IDS` (`upload-record`, `add-health-event`, `request-records`, `share-profile`, `share-profile-blocked`, `edit-profile-stub`), `profileId` matches the URL segment, `profileType` matches the seeded fixture's mapped type (kebab-case domain enum, not the snake_case wire enum), and `at` is an ISO-8601 timestamp. Navigating actions must emit *before* the browser starts navigation (so the breadcrumb is captured even when the destination loads slowly). A missing breadcrumb is Severity High; a malformed breadcrumb (e.g. wire-enum `care_managed` instead of domain-enum `care-managed`) is Severity Medium.
- **Declarative-stub-pattern AC sweep** (PD-870 §6). Tapping `Edit profile` must (a) fire `emit('edit-profile-stub')` first, (b) cancel any outstanding stub timer, (c) reveal the `<div role="status">` with the verbatim `In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.` text, (d) start a fresh 6000 ms timer that hides the message on expiry. Re-tap during the visible window must reset the timer cleanly (no stuck state). The stub message is **not** a toast (no slide-in animation, no top-of-viewport position) and **not** a modal (no focus-trap, no scrim) — it is an inline status card *inside the Quick Actions Card*, below the action grid. Stub message persists past 6.5 s, or modal/toast surfaces appear, are Severity Medium.
- **Responsive-layout AC sweep** (PD-870 §4.7). Three breakpoints, three layouts: mobile (`< 640px`) → `grid-cols-1` (full-width vstack with primary on top); tablet (`640–1024px`) → `grid-cols-6` (primary `col-span-3` + secondary `col-span-3` on row 1, three tertiaries `col-span-2` each on row 2 — the 50/50 + 33/33/33 layout); desktop (`≥ 1024px`) → `grid-cols-5` (all five inline, each `col-span-1`). Order is fixed across all three breakpoints. Reordering would break user muscle memory. The identity card's avatar/text stack uses its own internal `flex-col sm:flex-row` (independent of the Quick Actions grid). A reflowed action order, a wrapped fifth action onto a third row at any breakpoint, or horizontal scroll on a 320px viewport is Severity High.
- **a11y landmark + heading-hierarchy regression guard** (PD-870 §5; PD-864 ADR-6). The hero surface contributes exactly one `<h1>` (the display name, inside the identity card). The Quick Actions cluster wraps its grid in a `<div role="group" aria-label="Quick actions for {firstName}">` so the screen reader announces the cluster's purpose. Each `ActionLink` carries an `aria-label` interpolated from `PROFILE_HERO_COPY.actions.<X>.ariaTemplate` with `{firstName}` substituted. The disabled Share variant carries an `aria-label` that **appends the disabled tooltip** (so screen readers announce both the action and the explanation in one read), the `aria-disabled="true"` flag (so it's announced as unavailable), and remains in the focus order (so the explanation is reachable by keyboard users). The Edit-profile stub message is a `<div role="status">` so it gets announced as a polite live region when revealed. NVDA `H` should still find exactly one `<h1>` (the display name); NVDA `D` should find zero new landmarks introduced by the Quick Actions card (the `role="group"` is not a landmark — it's a sub-grouping, deliberate); VoiceOver rotor → Form Controls should list 5 buttons on a profile with enabled Share, or list 5 buttons (one of which announces as disabled) on a profile with disabled Share.
- **Hero composition into the parent shell** (PD-864 ADR-2; PD-870 §2.1 Option C). The hero `<section aria-labelledby="profile-hero-heading">` (set by `<ProfileDetailShell>`) wraps the entire hero output: the identity card AND the Quick Actions card sit inside the same landmark region. The shell's hero `<section>` is contributed once per page (not per card). PD-873 verifies via the Accessibility tree: `region: <display name>` should be one landmark, with the identity card and Quick Actions card as DOM children inside it. A second landmark named `region: Quick actions for <firstName>` would mean the Quick Actions card has been wrapped in its own `<section aria-labelledby>` instead of the `<div role="group">` — Severity High (regresses the single-hero-region landmark contract).
- **Banned-strings sweep** (PD-870 Appendix A — extends PD-864 §6). Across the rendered hero surface: zero occurrences of `Coming soon`, `coming soon`, `Coming Soon`; zero occurrences of `Not yet available`, `Feature not available`, `Implementation pending`; zero occurrences of `Manage` as the **first word** of any action label (e.g. `Manage records`, `Manage sharing` — banned in action labels per PD-870 §5; the disabled tooltip *uses* `Manage sharing from the guardian's profile.` as a sentence — that's allowed because it's the *body* of an explanation, not a label); zero exclamation marks (`!`) in any system-rendered text (including ARIA labels and the stub message); zero emojis anywhere in the rendered DOM. The em-dash (`—`, U+2014) is allowed (the disabled `aria-label` joins label + tooltip with ` — `). The interpunct (` · `, U+00B7) is allowed (separates age and DOB atoms in the sub-line).
- **First-name URL round-trip** (PD-872 — `URLSearchParams` encoding contract). For a profile with a first name containing special characters (test by creating a synthesized fallback whose URL segment encodes a name like `María` or `Anne-Marie` or even `O'Brien`), the destination URL produced by `buildHeroActionHrefs(profile)` must round-trip correctly: the destination page can read `searchParams.profileName` and recover the original string. The `URLSearchParams` encoding handles `&`, `?`, `=`, spaces, unicode automatically; PD-873 verifies this isn't broken by manual string concatenation.
- **Reduced-motion baseline** (PD-870 §4.7 implicit). The Quick Actions buttons inherit the existing `<Button>` primitive's hover-translateY animation (`hover:-translate-y-px` on `primary`/`danger` variants). Under `prefers-reduced-motion: reduce`, the button must paint identically to the no-preference baseline — no Y-translate on hover, no shadow lift. The Edit-profile stub message has no entrance animation (it's a synchronous render), so reduced-motion has no effect on it. A new transition appearing under reduced-motion is Severity Medium.
- **Synthesized-profile parity** (PD-871 — the wizard's destination). Visiting `/family-vault/<random-uuid>` must render the hero with: the identity card showing `Newly created profile`, `Pending details`, no age/DOB sub-line (synthesizer sets both to null), `Protected` + `Just created` pills, the newly-created note paragraph; AND the Quick Actions card showing all five buttons with the synthesized profile's `id` substituted into the destination URLs and telemetry payloads. Because the synthesizer's `profileType` is `dependent`, the Share button must render *enabled* (not disabled — `dependent` is not in the disabled cohort). The first-name `Newly created profile` (with space) must round-trip cleanly through the URL params.

This test is explicitly **about device and browser parity** of the **hero surface as it stands today** (post-PD-871 + PD-872). It is **not** a redesign round — any new affordance the tester wants (a sixth button, a tooltip primitive replacing native `title`, a real Edit Profile drawer, an inline edit-name affordance, an Avatar upload button) goes into a separate **"Design feedback"** tab per §7 and maps to an existing PD-869 deferred-decisions row or to PD-904 (PART 2 edit affordances).

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| H1 | The hero surface is composed of two stacked cards inside `flex flex-col gap-md`: (1) identity `<Card>` (avatar + name `<h1>` + relationship + age/DOB sub-line + pills + optional note); (2) Quick Actions `<Card>` (`<div role="group" aria-label="Quick actions for {firstName}">` + 5-button grid + optional stub message). Both are children of the shell's `<section aria-labelledby="profile-hero-heading">` landmark | `ProfileHero.tsx`; PD-870 §2.1 Option C |
| H2 | The age atom of the sub-line renders via `formatAge(age)`. Behaviour: `undefined` / `null` → not rendered; non-integer → not rendered; `< 0` → not rendered (defensive); `=== 0` → `Less than 1 year`; `>= 1` → `{age} years` | `format.ts` `formatAge`; PD-870 §3.3 |
| H3 | The DOB atom renders via `formatBornDate(dob)`. Behaviour: `undefined` / `null` / empty → not rendered; unparseable → not rendered; future date (`Date.parse(dob) > Date.now()`) → not rendered (defensive); year-only string (`length === 4` AND parses to Jan 1 UTC) → `Born {YYYY}`; otherwise → `Born {Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })}` | `format.ts` `formatBornDate`; PD-870 §3.3, B.4 |
| H4 | The composed sub-line is `[formatAge(profile.age), formatBornDate(profile.dob)].filter(Boolean).join(' · ')`. The full sub-line `<p>` only renders when at least one atom is non-null. The separator (` · `, U+00B7) only appears between two non-null atoms — never as a leading or trailing token | `ProfileHero.tsx` `ageDobAtoms` / `ageDobLine` |
| H5 | The five Quick Action buttons render in a fixed order across all three breakpoints: `Upload record` → `Add health event` → `Request records` → `Share profile` → `Edit profile`. The order is encoded in JSX source; reordering it requires editing `ProfileHeroQuickActions.tsx` | `ProfileHeroQuickActions.tsx` JSX render |
| H6 | Mobile layout (viewport `< 640px`): `grid-cols-1`. All five buttons stack vertically, each full-width, primary on top | Tailwind `grid-cols-1` (default) |
| H7 | Tablet layout (viewport `≥ 640px and < 1024px`): `grid-cols-6`. Row 1: `Upload record` (`col-span-3`) + `Add health event` (`col-span-3`). Row 2: `Request records` + `Share profile` + `Edit profile` (each `col-span-2`) | `sm:grid-cols-6`; per-button `sm:col-span-3` / `sm:col-span-2` |
| H8 | Desktop layout (viewport `≥ 1024px`): `grid-cols-5`. All five inline, each `col-span-1`. No row wrap | `lg:grid-cols-5`; per-button `lg:col-span-1` |
| H9 | Each enabled action button (`ActionLink`) wraps a `<Link href={destinationUrl}>` inside `<Button asChild variant={primary|secondary|ghost}>`. The `Link` carries `prefetch={false}` (the destination is interaction-conditional, not view-conditional) and an `aria-label` interpolated from `PROFILE_HERO_COPY.actions.<X>.ariaTemplate` | `ProfileHeroQuickActions.tsx` `ActionLink` |
| H10 | Destination URLs are built by `buildHeroActionHrefs(profile)`: `upload` → `/uploads?profileId={id}&profileName={firstName}`; `timeline` → `/timeline?profileId={id}&profileName={firstName}`; `requests` → `/requests?profileId={id}&profileName={firstName}`; `shares` → `/shares?profileId={id}&profileName={firstName}`. Encoding via `URLSearchParams` so `&`, `?`, `=`, spaces, unicode round-trip | `profile-hero-handlers.ts` `buildHeroActionHrefs` |
| H11 | Disabled Share rule: `profile.profileType === "child"` → disabled, OR (`profile.profileType === "care-managed"` AND `profile.releaseReadinessState === "childManaged"`) → disabled. All other combinations → enabled. The predicate is exported as `isShareDisabled(profile)` for reuse | `ProfileHeroQuickActions.tsx` `isShareDisabled` |
| H12 | The disabled Share button renders as `<button type="button" aria-disabled="true" title="{disabledTooltip}" aria-label="{ariaLabel} — {disabledTooltip}" onClick={e => { e.preventDefault(); emit('share-profile-blocked'); }}>` with `cursor-not-allowed opacity-60` styling. Native HTML `disabled` is intentionally NOT used (it would remove the button from the focus order, hiding the explanation from keyboard / screen-reader users) | `ProfileHeroQuickActions.tsx` `ActionDisabledButton` |
| H13 | The Edit-profile button is `<Button type="button" variant="ghost" onClick={handleEditProfile}>`. `handleEditProfile`: emits `edit-profile-stub`, clears any outstanding `setTimeout` (`stubTimerRef.current`), sets `showStub` true, schedules a fresh 6000 ms `setTimeout` that sets `showStub` false. On unmount the timer is cleared in a `useEffect` cleanup | `ProfileHeroQuickActions.tsx` `handleEditProfile` + cleanup `useEffect` |
| H14 | When `showStub` is `true`, `<div role="status" className="mt-md rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">{PROFILE_HERO_COPY.actions.editProfile.stubMessage}</div>` renders inside `<CardContent>` below the action grid. `role="status"` makes screen readers announce the message politely (no interruption) | `ProfileHeroQuickActions.tsx` stub render |
| H15 | The stub message text matches `PROFILE_HERO_COPY.actions.editProfile.stubMessage` exactly: `In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.` (no curly apostrophes — straight `'` is allowed as the constant uses regular `'`; sentence case; two terminal periods; no exclamation mark; no `Coming soon` substring) | `profile-hero-copy.ts` `actions.editProfile.stubMessage` |
| H16 | Every action handler emits a `[hero-action]` console breadcrumb via `trackHeroAction(action, { profileId, profileType })`. The breadcrumb shape is `console.info('[hero-action]', { action, profileId, profileType, at })` where `at` is `new Date().toISOString()` and `profileType` is the **domain** (kebab-case) enum (`self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`), not the wire (snake_case) enum | `hero-telemetry.ts` `trackHeroAction` |
| H17 | The closed enum `HERO_ACTION_IDS` defines exactly 6 events: `upload-record`, `add-health-event`, `request-records`, `share-profile`, `share-profile-blocked`, `edit-profile-stub`. `share-profile-blocked` is the disabled-tap event; `share-profile` is the enabled-tap event; both are mutually exclusive per profile (a profile is either disabled or enabled, never both) | `hero-telemetry.ts` `HERO_ACTION_IDS` |
| H18 | Navigation actions emit telemetry on `Link onClick` *before* the browser starts navigating. The Edit-profile handler emits before the timer logic runs. The disabled-Share handler emits inside the `onClick` wrapper, after `e.preventDefault()` blocks navigation — this ordering ensures the breadcrumb fires regardless of subsequent failure | `ProfileHeroQuickActions.tsx` per-button `onTap` props |
| H19 | The action labels rendered to the user match `PROFILE_HERO_COPY.actions.<X>.label` exactly: `Upload record`, `Add health event`, `Request records`, `Share profile`, `Edit profile`. No `Manage` prefix on any label (banned per PD-870 §5). All labels are 2–3 words, sentence case, no terminal punctuation | `profile-hero-copy.ts` `actions.<X>.label` |
| H20 | The action ARIA labels rendered for screen readers match `interpolate(PROFILE_HERO_COPY.actions.<X>.ariaTemplate, { firstName })`. Examples for `Sophia`: `Upload a health record for Sophia`, `Add a health event to Sophia's timeline`, `Request records from a provider for Sophia`, `Share Sophia's profile securely with a caregiver or provider`, `Edit Sophia's profile details`. The disabled Share variant **appends** the disabled tooltip with ` — ` separator: `Share Sophia's profile securely with a caregiver or provider — Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.` | `profile-hero-copy.ts` `ariaTemplate`s + `interpolate()` + `ActionDisabledButton.aria-label` template |
| H21 | The Quick Actions card's outer wrapper is `<div role="group" aria-label="Quick actions for {firstName}">`. This is **not** a landmark (`role="group"` is a structural sub-grouping, not a navigation landmark) — it does not appear in landmark navigation. It does provide a screen-reader announcement when entering the cluster | `ProfileHeroQuickActions.tsx` outer `<div>` |
| H22 | Heading hierarchy on the hero: exactly one `<h1>` per page (the display name from the identity card). The Quick Actions card contributes zero headings. Section regions in the page contribute their own `<h2>`s (4 in v1; verified by PD-868 — out of PD-873 scope) | `ProfileHero.tsx` `<h1>`; `ProfileHeroQuickActions.tsx` (zero headings) |
| H23 | Keyboard reachability on the hero: Tab order from the start of the page is breadcrumb link → 5 Quick Actions buttons in DOM order (`Upload record`, `Add health event`, `Request records`, `Share profile`, `Edit profile`). On a profile with disabled Share, all 5 are still in the focus order (the disabled variant uses `aria-disabled`, not native `disabled`). Reverse Tab walks the same 5 in reverse | `ProfileHeroQuickActions.tsx` button render order |
| H24 | Touch targets: every button uses `<Button size="md">` (or the equivalent `buttonVariants({ size: "md" })` for the disabled variant). The `md` size provides `h-10` (40px) + `px-lg py-sm` padding → effective tap target ≥ 44px height. Width on mobile (full-width via `grid-cols-1`) is the viewport width minus card padding. WCAG 2.5.5 Target Size (Minimum) compliance | `ui/Button.tsx` `size: md` |
| H25 | Disabled Share's `aria-label` rule: must include the first name (so the listener knows whose Share is unavailable). Verbatim template: `Share {firstName}'s profile securely with a caregiver or provider — Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.` (note: `Manage sharing` here is a sentence body, not an action label — allowed) | `ProfileHeroQuickActions.tsx` `ActionDisabledButton.aria-label` |
| H26 | The destination URL's `profileName` parameter must round-trip exactly. For a profile with `firstName: "María"`, navigating to Upload record produces `/uploads?profileId={id}&profileName=Mar%C3%ADa` (URL-encoded), and the destination's `useSearchParams().get('profileName')` recovers `María`. For `Anne-Marie`, the hyphen is preserved unchanged. For `O'Brien`, the apostrophe is encoded as `%27` and decoded back to `'` | `profile-hero-handlers.ts` `buildHeroActionHrefs` (`URLSearchParams` automatic encoding) |
| H27 | The synthesized-profile path: visiting `/family-vault/<random-uuid>` renders the hero with `profile.firstName === "Newly created profile"`, `profile.relationship === "Pending details"`, `profile.age === undefined`, `profile.dob === undefined`, `profile.profileType === "dependent"`, `profile.releaseReadinessState === null`, `profile.isNewlyCreated === true`. The age/DOB sub-line does NOT render (both atoms are `undefined`). The Share button renders enabled (dependent is not in the disabled cohort). All five buttons emit telemetry with `profileId` matching the URL UUID and `profileType: "dependent"`. Destination URLs include `profileName=Newly+created+profile` (space encoded by `URLSearchParams` as `+`, decoded as a regular space) | `synthesizeProfileDto`; `buildHeroActionHrefs` round-trip |
| H28 | Reduced-motion respect: under `prefers-reduced-motion: reduce`, the `<Button variant="primary">`'s `hover:-translate-y-px hover:shadow-primary-cta` motion is suppressed by the existing Tailwind reduce-motion variant or by the underlying primitive's `useReducedMotion()` (the v1 hero introduces no new motion of its own). Hovering an enabled action under reduced-motion must NOT translate the button on the Y-axis | `ui/Button.tsx` `primary` variant |

### PD-869 parent AC mapping

| PD-869 AC bullet | How this test validates it |
|---|---|
| *"The profile hero header looks functional and important."* | S1 (identity card render) + S2 (age/DOB sub-line across all 4 §3.1 branches) + S3 (Quick Actions cluster render at every breakpoint) + S4 (action priority + variant assignment) — together verify the hero feels like a destination, not a placeholder. |
| *"Each Quick Action button triggers the appropriate workflow or modal."* | S5 (per-action navigation with `?profileId=…&profileName=…`) + S6 (telemetry breadcrumbs per tap) + S7 (disabled-Share rule + blocked-tap telemetry) + S8 (Edit-profile declarative-stub) + S15 (synthesized-profile end-to-end) — together exercise the integrated interaction matrix. |
| *"The hero is accessible across input modalities."* | S9 (heading hierarchy + keyboard reachability) + S10 (landmark + role="group" structure) + S11 (screen-reader announcement matrix per assistive tech) + S12 (touch-target audit) — together exercise the four AT/input-modality combos defined in §2's AT matrix. |
| *"The hero is responsive across the device matrix."* | S13 (responsive-layout breakpoint sweep) + S14 (banned-strings sweep) + visual confirmation across §2's device matrix — together verify cross-device parity of the rendered surface. |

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

> **Why iPad portrait + landscape is P0 and split** (different rationale from PD-868): the Quick Actions grid switches layout at exactly the `sm` (640px) and `lg` (1024px) breakpoints. iPad portrait at 768px sits in the `sm` band (renders the 6-column tablet layout: 2+3 buttons across two rows). iPad landscape at 1024px sits at the boundary of the `lg` band (renders the 5-column desktop layout: all five inline). PD-873 verifies both layouts on the same physical device by rotating — this is the only viewport where rotation alone changes the action layout.
>
> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-868): five buttons in a vertical stack on a 360px viewport must each be at least 44px tall (touch target floor). The stack must NOT introduce horizontal scroll (each button is `w-full` inside a card with horizontal padding; verify `getComputedStyle(button).boxSizing === 'border-box'`). The disabled Share button's tooltip (`Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.`) on long-press must NOT obscure the rest of the cluster — iOS Safari's native `title` long-press behaviour is variable and may need a follow-up tooltip primitive (PD-872 already noted this as a v2 concern).
>
> **Why Edge is P0 alongside Chrome on Windows** (consistency with PD-868): Edge ships with the same Chromium engine but its Reduce Motion default and forced-colors-active behaviour differ from Chrome's. The hero's `<Button variant="primary">` Y-translate hover animation (the only motion on the surface) must be suppressed identically on both browsers under reduced motion.
>
> **Why Firefox is P1 not P0** (asymmetric with PD-868): Firefox's `URLSearchParams` encoding for spaces uses `+` rather than `%20` — a quirk that's irrelevant in Chrome / Edge / Safari URL bars but relevant when copy-pasting a destination URL produced by `buildHeroActionHrefs`. PD-873 includes a Firefox-specific check in S5 to confirm the encoding still round-trips correctly.

### Assistive-tech matrix (the screen-reader test-of-record — see S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The 5-button cluster's tablet layout (6-column grid with 50/50 + 33/33/33) is the load-bearing responsive test for this ticket** (different from PD-868, whose responsive risk was the dormant sticky-rail). Resize Chrome DevTools to exactly 768px (the `sm` breakpoint) and confirm the cluster rearranges from vstack to the 2+3 layout. Rotate iPad from portrait (768×1024) to landscape (1024×768) and confirm the cluster jumps to the 5-inline layout. Any case where the fifth button wraps to its own row is Severity High — that means the column spans don't add up to 6 (tablet) or 5 (desktop) anymore, which would happen if a developer added a sixth button without adjusting the spans.

- **The disabled-Share button's keyboard-reachable tooltip** is the most fragile a11y guarantee on this surface. Press Tab through the cluster on `/family-vault/sophia` (child profile, Share is disabled). Tab should pass *into* the Share button (focus ring visible), and the screen reader should announce both the action label AND the disabled tooltip (because the `aria-label` concatenates them with ` — `). If Tab skips the disabled Share button entirely, the implementation has reverted to native HTML `disabled` — Severity High (regresses the deliberate `aria-disabled` pattern from PD-871 and the disabled-state explanation contract).

- **Telemetry timing for navigating actions**: tap `Upload record` on `/family-vault/sophia` while DevTools console is open. The `[hero-action]` breadcrumb (`{ action: 'upload-record', profileId: 'sophia', profileType: 'child', at: '...' }`) must appear *before* the URL bar updates to `/uploads?profileId=sophia&profileName=Sophia`. If the breadcrumb appears *after* navigation completes (or doesn't appear at all because navigation cleared the console before flush), the `Link onClick` ordering is wrong — Severity High (telemetry contract requires emit-before-navigate).

- **Edit-profile stub timer cleanup**: tap `Edit profile` on `/family-vault/sophia`, watch the stub message appear. Within the 6-second visible window, navigate away (tap the breadcrumb's `Family Vault` link). Return to `/family-vault/sophia`. The stub message must NOT be visible. If it persists across navigation, the `useEffect` cleanup didn't fire (the timer leaked), or the component remounted with stale state — Severity Medium.

- **Re-tapping Edit-profile during the visible window** must reset the timer cleanly. Tap once, wait 3 s, tap again. The message must remain visible for a fresh 6 s from the second tap (not vanish at the original 6-s mark from the first tap). If the message vanishes early, the timer-clear logic is broken — Severity Medium.

- **The synthesized-profile destination's first-name encoding** (`Newly created profile` contains a space). Visit `/family-vault/aaaa-test-uuid`, tap `Upload record`. The destination URL must contain `profileName=Newly+created+profile` (or `Newly%20created%20profile` — both are valid percent-encoding for a space; `URLSearchParams` produces `+`). Both Chrome and Firefox decode both forms correctly. Verify on the destination page (e.g. `/uploads?profileId=...&profileName=...`) by reading the URL bar.

- **Microcopy parity sweep across the rendered DOM** (PD-870 Appendix B is the truth). Open `/family-vault/sophia` and run a DevTools console probe (provided in §3.5). Every action label, ARIA label, and stub message must match the constant exactly. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-873 catches it on the test pass.

- **Avatar gradient parity is NOT in PD-873 scope** — PD-868 already verified it (R14 / S7). PD-873 focuses on the new surface elements introduced by PD-869 (age/DOB sub-line + Quick Actions). The avatar still renders at the top of the identity card unchanged from PD-865 / PD-867.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings` → 5 on success (1× h1 + 4× h2 from the section stack — PD-868 contract) — PD-873 verifies the hero contributes exactly 1 h1, no h2, no h3. Filter by `Buttons` → 5 if Share is enabled; still 5 if Share is disabled (the disabled variant remains in the buttons list with an `aria-disabled` annotation). Filter by `Form Controls` → 5 buttons.

- **VoiceOver iOS rotor → Form Controls**: should list the 5 Quick Action buttons in DOM order on every shape. On a child profile (Sophia), Share announces as `Share Sophia's profile securely with a caregiver or provider — Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile., dimmed`. On an enabled profile (James), Share announces as `Share James's profile securely with a caregiver or provider, button` (no dimmed annotation, no tooltip text). The presence/absence of `dimmed` is the screen-reader signal that PD-873's disabled-state contract is intact.

- **TalkBack DOM-order traversal across the Quick Actions cluster**: swiping right from the identity card's last element (the pill cluster or newly-created note) should land on the `<div role="group">` first (announced as `Quick actions for Sophia, group`), then on each of the 5 buttons in DOM order. If TalkBack jumps directly to a button without announcing the group, the `aria-label` on the wrapper is missing or being ignored — Severity Medium.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-873 is mock-mode-only; the real-backend QA pass lands when the backend lands.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the per-shape URLs in §3.4. Because S15 tests the wizard → Success → primary CTA → hero round-trip, also walk the wizard once per session to refresh the synthesized-profile path.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-870 microcopy spec + the PD-867 implementation reference.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the telemetry breadcrumb verification (S6), the banned-strings sweep (S14), the heading/landmark verification (S9, S10), and the responsive-layout breakpoint sweep (S13).
- React DevTools browser extension installed — required for inspecting `<ProfileHeroQuickActions>` props and confirming the `isShareDisabled` predicate evaluates correctly per shape.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the URL round-trip parity check (S5 Firefox-quirk leg).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — refreshed for PD-873

Eight named ID shapes that together exercise every documented age/DOB render branch (PD-870 §3.1), every disabled-Share predicate branch (PD-870 §4.4), every readiness-state pill summary, and every telemetry event in `HERO_ACTION_IDS`. Each shape is a URL to navigate to; the tester confirms the rendered surface matches the expected description, then runs the relevant scenarios with that shape.

| # | Shape name | URL | Age/DOB branch | Quick Actions notes |
|---|---|---|---|---|
| **A** | Self minimal — neither age nor DOB | `/family-vault/self` | Neither (sub-line absent) | All 5 actions enabled; profileType `self` (not in disabled cohort); telemetry `profileType: "self"`. |
| **B** | Daughter — both present | `/family-vault/sophia` | Both (`8 years · Born March 12, 2018`) | Share **disabled** (profileType `child`); telemetry `profileType: "child"`; `share-profile-blocked` on tap. |
| **C** | Spouse — both present, adult | `/family-vault/james` | Both (`45 years · Born May 22, 1981`) | All 5 actions enabled; profileType `spouse`; telemetry `profileType: "spouse"`. |
| **D** | Mother — age only | `/family-vault/margaret` | Age only (`78 years` alone) | Share **enabled** (profileType `care-managed` BUT readiness `adultTransferPossible` — not the disabled combo); telemetry `profileType: "care-managed"`. |
| **E** | Newly-created baby — both present, under 1 | `/family-vault/baby-liam` | Both with under-1 (`Less than 1 year · Born September 12, 2025`) | Share **disabled** (profileType `child`); telemetry `profileType: "child"`; **plus** tests the `age === 0` formatter branch + `is_newly_created: true` pill + note. |
| **F** | Uncle — DOB only | `/family-vault/uncle-robert` | DOB only (`Born November 7, 1958` alone) | All 5 actions enabled; profileType `dependent`; telemetry `profileType: "dependent"`. |
| **G** | Synthesized — wizard-style UUID | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | Neither (sub-line absent) | All 5 actions enabled; profileType `dependent`; first-name `Newly created profile` (with space) round-trips through URL params. |
| **H** | Child Ethan — both present, child | `/family-vault/son-ethan` | Both (`12 years · Born August 22, 2014`) | Share **disabled** (profileType `child`); used for cross-checking the disabled rule isn't sophia-specific. |

Shapes **A**, **B**, **D**, **E**, **G** are P0 (must walk on every P0 device — they cover all 4 §3.1 age/DOB branches AND both Share rule outcomes AND the under-1-year edge AND the synthesized path). Shapes **C**, **F**, **H** are P1 (walk on at least one device per OS — they cover redundant-but-confirming cases for adult-spouse / DOB-only / second-child).

**Why these eight shapes:**
- Shapes **A** through **F** plus **H** are the seven canonical seeded fixtures (refreshed by PD-871 to seed `age` + `dob` across the §3.1 branches per the comment block in `profile-fixtures.ts`).
- Shape **G** covers the synthesized fallback — the wizard's destination, the most common production path for first-time arrivals.
- Coverage is balanced: 4 shapes exercise each age/DOB render branch (A=neither, B=both, D=age-only, F=DOB-only); 3 shapes exercise the disabled-Share rule (B, E, H — all children); 1 shape exercises the enabled-Share-on-care-managed path (D); 1 shape exercises the under-1-year edge (E); 1 shape exercises the synthesized path with a space-containing first name (G).

**Coverage gap to call out:** the `care-managed + childManaged` combination (the *second* clause of the disabled-Share rule in PD-870 §4.4) is **not exercised** by any seeded fixture today. Margaret is `care-managed` but her readiness is `adultTransferPossible`. To exercise this branch, a tester would need to (a) edit `margaret`'s fixture to set `release_readiness_state: "child_managed"`, visit, then revert; or (b) wait for a future fixture refresh that adds a dedicated `care-managed + childManaged` seed. PD-873 logs this as a known coverage gap (severity P3 — informational); not a finding.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the hero surface should show, in DOM order: `<section aria-labelledby="profile-hero-heading">` (from the shell) → `<div className="flex flex-col gap-md">` (the hero's outer wrapper) → identity `<Card>` containing `<CardContent>` → avatar `<div aria-hidden="true">` + display name `<h1 id="profile-hero-heading">` + relationship `<p>` + (optional) age/DOB sub-line `<p>` + pill `<div>` + (optional) newly-created note `<p>`; followed by Quick Actions `<Card>` → `<CardContent>` → `<div role="group" aria-label="Quick actions for {firstName}">` containing 5 `<Button>` (or 4 `<Button>` + 1 `<button>` for the disabled Share variant); plus optional `<div role="status">` (the Edit-profile stub message).
- **Chrome DevTools → Accessibility pane:** for the active hero on shape **B**, the Accessibility tree should show: `region: Sophia Williams` (the hero `<section>`) — and inside it, `heading: Sophia Williams (level 1)`, then the avatar (no a11y entry — `aria-hidden`), then a `paragraph`, then the age/DOB `paragraph`, then the pill cluster, then the `group: Quick actions for Sophia` containing 5 `button` entries. The disabled Share button entry should show `disabled: true` (sourced from `aria-disabled`).
- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-873 contributes ZERO new landmarks beyond what PD-868 already requires. The `<div role="group">` is **not** a landmark (it's a sub-grouping). If a 7th landmark appears (`navigation` / `region` named `Quick actions for Sophia`), the wrapper has been mis-coded as `<section aria-labelledby>` instead of `<div role="group">` — Severity High.
- **Chrome DevTools → Console — JS probe for hero-surface state:**
  ```javascript
  // Run on /family-vault/sophia. Adapt for other shapes.
  const hero = document.querySelector('section[aria-labelledby="profile-hero-heading"]');
  console.assert(hero, 'hero section landmark missing');

  // Identity card — exactly 1 h1 inside the hero
  console.assert(hero.querySelectorAll('h1').length === 1, 'hero <h1> count regression');

  // Quick Actions cluster — role="group" with the right aria-label
  const cluster = hero.querySelector('[role="group"]');
  console.assert(cluster?.getAttribute('aria-label') === 'Quick actions for Sophia',
    `cluster aria-label regression — got "${cluster?.getAttribute('aria-label')}"`);

  // Five buttons in the cluster (count includes the disabled Share variant)
  const buttons = cluster.querySelectorAll('button, a[role="button"], [role="button"], [class*="rounded-pill"]');
  console.assert(cluster.querySelectorAll('button, a').length === 5, 'cluster button-or-link count regression');

  // Disabled Share on a child fixture — aria-disabled, not native disabled
  const share = Array.from(cluster.querySelectorAll('button')).find(b => b.textContent.includes('Share profile'));
  if (share) {
    console.assert(share.getAttribute('aria-disabled') === 'true', 'Share aria-disabled missing on child fixture');
    console.assert(!share.hasAttribute('disabled'), 'Share native HTML disabled set — keyboard focus would break');
  }

  // Microcopy parity — the 5 labels and the stub message
  const expected = ['Upload record', 'Add health event', 'Request records', 'Share profile', 'Edit profile'];
  expected.forEach(label => console.assert(cluster.textContent.includes(label), `BANNED: missing label "${label}"`));
  console.assert(!cluster.textContent.includes('Coming soon'), 'BANNED: Coming soon');
  console.assert(!cluster.textContent.includes('!'), 'BANNED: exclamation in cluster');
  ```
- **NVDA elements list (`NVDA + F7`):** filter by `Headings` → 5 on success (PD-868's contract; PD-873 contributes 1 of these — the hero h1). Filter by `Buttons` → 5 on every shape (the disabled Share variant remains in the buttons list, with NVDA appending `unavailable` after the label).
- **VoiceOver rotor (Ctrl+Option+U → Form Controls):** macOS / iOS — should list 5 buttons on every shape in DOM order. The disabled Share variant announces with a `dimmed` annotation.
- **VoiceOver rotor → Headings:** unchanged — 5 on success (PD-868's contract).
- **Firefox DevTools → Inspector → Check for Issues:** run on success with shape **B**. Should report zero contrast issues for the Quick Actions card (the `Button` `primary` / `secondary` / `ghost` variants carry colour pairs pre-validated by PD-715's badge-contrast pass; the disabled Share variant's `opacity-60` should still meet WCAG 1.4.3 contrast at the lighter rendering — verify).
- **React DevTools (Components tab):** select `<ProfileHeroQuickActions>`. Verify the `profile` prop matches the URL segment's seeded fixture. Inspect the `useState` for `showStub` — initially `false`. Inspect the `useMemo` for `hrefs` — should be the 4-key object from `buildHeroActionHrefs(profile)`. Inspect the `useMemo` for `telemetryContext` — `{ profileId, profileType }` matching the profile.

---

## 4. Test scenarios

All scenarios begin at `/family-vault` (the family-vault grid page) unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Identity card render across all shapes (H1, H22) — **personalisation parity test (part 1)**

For each P0 device, walk shapes **A**, **B**, **D**, **E**, **G**:

1. Navigate from `/family-vault` to the shape's URL (via direct URL bar entry — the family-vault grid's profile cards do not yet wire to the detail route in v1; see PD-867 §6).
2. Wait for the success surface to paint.
3. Inspect the rendered identity card via DevTools Elements panel.

**Must hold:**
- The hero's outer wrapper has class `flex flex-col gap-md` and contains exactly two `<Card>` elements (identity + Quick Actions).
- The identity card contains, in DOM order: avatar `<div aria-hidden="true">` → display name `<h1 id="profile-hero-heading">` → relationship `<p>` → optional age/DOB `<p>` → pill cluster `<div className="flex flex-wrap …">` → optional newly-created note `<p>`.
- The display name matches the shape: `You` (A), `Sophia Williams` (B), `Margaret Davis` (D), `Liam Williams` (E), `Newly created profile` (G).
- Exactly one `<h1>` inside the hero `<section>` (verify: `document.querySelector('section[aria-labelledby="profile-hero-heading"]').querySelectorAll('h1').length === 1`).
- The pill cluster shape matches the seed (PD-868 R5; cross-reference §3.4).

**Severity High findings:**
- Wrong display name (e.g. `Sophia Williams` rendering on `/self`) — fixture-id mismatch (regresses PD-868 too).
- Two `<h1>` elements inside the hero section — Quick Actions card has been mis-coded with its own h1.
- The hero outer wrapper is `<>` (a fragment) instead of a `<div className="flex flex-col gap-md">` — the gap between the two cards collapses; visual regression.

### S2 — Age/DOB sub-line across all 4 §3.1 branches (H2, H3, H4) — **personalisation parity test (part 2, the AC test of record)**

For each P0 device, walk shapes **A**, **B**, **D**, **E**, **F** (the four branches plus the under-1-year edge):

1. Navigate to the shape's URL.
2. Inspect the `<p>` element directly below the relationship `<p>`.

**Must hold:**

| Shape | `profile.age` | `profile.dob` | Expected sub-line |
|---|---|---|---|
| **A** `self` | `undefined` | `undefined` | (sub-line `<p>` does NOT render — both formatters return null, both filtered out) |
| **B** `sophia` | `8` | `2018-03-12` | `8 years · Born March 12, 2018` |
| **D** `margaret` | `78` | `undefined` | `78 years` (no separator, no `Born …`) |
| **E** `baby-liam` | `0` | `2025-09-12` | `Less than 1 year · Born September 12, 2025` |
| **F** `uncle-robert` | `undefined` | `1958-11-07` | `Born November 7, 1958` (no age portion, no separator) |

- The separator (` · `, U+00B7) appears **only** between two non-null atoms. Never as a leading or trailing token. (Check shape **D**'s sub-line — it must NOT be ` · 78 years` or `78 years · `.)
- The DOB month spelling matches `Intl.DateTimeFormat('en-US', { month: 'long' })` exactly: `January`, `February`, …, `December`. No 3-letter abbreviations, no localised variants (locale is hardcoded to `en-US` per H3).
- The DOB day has **no leading zero** (e.g. `March 12, 2018`, not `March 12, 2018` — `Intl.DateTimeFormat` with `day: 'numeric'` does not pad).
- Date math uses `timeZone: 'UTC'` so `2018-03-12` always renders as `March 12, 2018` regardless of the tester's local timezone (verify by setting the OS timezone to UTC-12 and reloading — the date must NOT shift to `March 11`).

**Severity High findings:**
- Shape **A** renders an empty `<p>` (instead of not rendering at all) — the filter-then-conditional logic in `ProfileHero.tsx` is broken.
- Shape **D** renders ` · 78 years` or `78 years · ` — the separator is being concatenated unconditionally instead of via `array.join(' · ')`.
- Shape **E** renders `0 years` — the under-1-year guard in `formatAge` is missing.
- Shape **B** renders `Born 03/12/2018` — the `Intl.DateTimeFormat` config is wrong (or it's been replaced with manual concatenation).
- Shape **B**'s DOB renders `March 11, 2018` in a non-UTC timezone — the `timeZone: 'UTC'` formatter option is missing.
- Any shape renders a stack trace or blank page — the formatter is throwing on the input (defensive guards in PD-870 §3.3 are not in place).

### S3 — Quick Actions cluster render across all breakpoints (H5, H6, H7, H8) — **responsive-layout AC test of record**

For each P0 device, on shape **B** (`/family-vault/sophia`):

1. Open DevTools → Device Toolbar (Ctrl+Shift+M).
2. Set viewport to 360px width (mobile floor). Verify layout.
3. Set viewport to 768px width (tablet at `sm` breakpoint). Verify layout.
4. Set viewport to 1280px width (desktop). Verify layout.
5. Resize between breakpoints in a sweep — confirm no flicker, no scrollbar appearance, no fifth-button row wrap.

**Must hold:**

| Viewport | Layout | Row 1 | Row 2 |
|---|---|---|---|
| `< 640px` (mobile) | `grid-cols-1` | All five buttons stacked vertically, full-width, primary on top | (n/a) |
| `≥ 640px and < 1024px` (tablet) | `grid-cols-6` | `Upload record` (`col-span-3`) + `Add health event` (`col-span-3`) | `Request records` + `Share profile` + `Edit profile` (each `col-span-2`) |
| `≥ 1024px` (desktop) | `grid-cols-5` | All five inline, each `col-span-1` | (n/a) |

- Order is fixed across all three: `Upload record` → `Add health event` → `Request records` → `Share profile` → `Edit profile`. Verify by inspecting `cluster.children[0..4].textContent`.
- No horizontal scroll on the page at 320px viewport (test the floor-of-floors).
- The fifth button (`Edit profile`) does NOT wrap to a third row at any viewport between 640px and 1023px (i.e. the tablet 6-column grid must hold; if it doesn't, the column spans don't add up).
- The tablet layout's row 2 is **3 buttons across**, not `Request records` alone with `Share profile` + `Edit profile` on row 3 (a common regression if `col-span-2` becomes `col-span-3` accidentally).

**Severity High findings:**
- The fifth button wraps to its own row at 768px — column spans don't add up to 6.
- The button order changes between breakpoints — JSX render order is being conditionally reshuffled (it should NOT be).
- Horizontal scroll appears at 320px — a button has `min-width` larger than `100vw / column count`, or padding overflows the card.
- The mobile layout uses `flex-row` instead of `grid-cols-1` — Tailwind class regression.

### S4 — Action priority + variant assignment (H5, H9) — **visual-hierarchy parity test**

For each P0 device, on shape **B**:

1. Inspect each button's computed background color and styling.

**Must hold:**

| Button | Variant | Background | Text colour |
|---|---|---|---|
| `Upload record` | `primary` | `bg-secondary` (the brand accent on `Button.tsx`'s `primary` cva entry) | `text-white` |
| `Add health event` | `secondary` | `bg-teal-pale` | `text-secondary` |
| `Request records` | `ghost` | transparent | `text-foreground-secondary` |
| `Share profile` (enabled) | `ghost` | transparent | `text-foreground-secondary` |
| `Share profile` (disabled) | `ghost` styling + `opacity-60` + `cursor-not-allowed` | transparent | `text-foreground-secondary` (faded by opacity) |
| `Edit profile` | `ghost` | transparent | `text-foreground-secondary` |

- The visual hierarchy reads left-to-right (or top-to-bottom on mobile) as primary → secondary → tertiary → tertiary → tertiary. The eye lands on `Upload record` first.
- The disabled Share button is visually distinguishable from the enabled tertiaries by the `opacity-60` and `cursor-not-allowed` cursor (hover the button on desktop — the cursor must show the not-allowed icon).

**Severity High findings:**
- `Upload record` renders with `bg-teal-pale` instead of `bg-secondary` — variant assignment swapped.
- All five buttons render with the same variant — the `ActionLink` props aren't being threaded.
- The disabled Share is visually identical to the enabled Share — the `opacity-60` class is missing.

### S5 — Per-action navigation with `?profileId=…&profileName=…` (H10, H26) — **per-profile context AC test of record**

For each P0 device, on shape **B**:

1. Open DevTools → Network tab. Clear the log.
2. Tap `Upload record`. Observe the URL bar.
3. Use the browser's Back button. Repeat for `Add health event`, `Request records`, `Share profile` (enabled — switch to shape **C** `/family-vault/james` for this leg), and confirm `Edit profile` does NOT navigate (separate test: S8).

**Must hold:**

| Action | Destination URL (on `/family-vault/sophia`) |
|---|---|
| `Upload record` | `/uploads?profileId=sophia&profileName=Sophia` |
| `Add health event` | `/timeline?profileId=sophia&profileName=Sophia` |
| `Request records` | `/requests?profileId=sophia&profileName=Sophia` |
| `Share profile` (on `/family-vault/james`) | `/shares?profileId=james&profileName=James` |
| `Edit profile` | (no navigation; URL bar unchanged; see S8) |

- The query string parameters are URL-encoded by `URLSearchParams`. For `Sophia` (no special chars), the destination shows `profileName=Sophia`. For `Newly created profile` (shape **G** — the synthesized profile), the destination shows `profileName=Newly+created+profile` (Firefox / WebKit / Chromium all encode space as `+` via `URLSearchParams.toString()`).
- The destination page renders normally (does not 404, does not throw).
- Use the Back button — the hero re-renders with all 5 buttons intact, no stuck state.

**Firefox-specific check:** repeat S5 on Firefox once. The `URLSearchParams` encoding differs only in space handling (`+` vs `%20`). Confirm `profileName=Sophia` is identical across browsers (no special chars), and `profileName=Newly+created+profile` is identical across browsers (the `+` encoding is consistent because `URLSearchParams.toString()` is the standard encoder).

**Severity Blocker findings:**
- Tapping `Upload record` navigates to `/uploads` (no query string) — `buildHeroActionHrefs` is not being called or its return is being discarded.
- Tapping `Upload record` navigates to a different page entirely (e.g. `/timeline`) — the action wiring is wrong.

**Severity High findings:**
- The query string is missing `profileId` or `profileName` — `URLSearchParams` is being mis-constructed.
- The destination URL contains `profileName=undefined` — `profile.firstName` is unset.

### S6 — Telemetry breadcrumbs per tap (H16, H17, H18) — **telemetry contract AC test of record**

For each P0 device, on shape **B**:

1. Open DevTools → Console. Clear the log.
2. Tap each of the 5 buttons in order, returning to the hero between each tap (use Back button for navigations; for `Edit profile`, just observe the stub).

**Must hold:** 5 distinct breadcrumbs appear in the console, in order, each shaped exactly:

```
[hero-action] { action: 'upload-record',          profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'add-health-event',       profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'request-records',        profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'share-profile-blocked',  profileId: 'sophia', profileType: 'child', at: '<ISO>' }
[hero-action] { action: 'edit-profile-stub',      profileId: 'sophia', profileType: 'child', at: '<ISO>' }
```

- Each `at` is a valid ISO-8601 timestamp (e.g. `2026-04-19T18:01:42.123Z`); test with `new Date(at).toISOString() === at`.
- `profileType` is the **domain** kebab-case enum (`child`), not the wire snake_case enum (`child` happens to look identical here; for shape **D** Margaret, the breadcrumb must show `profileType: 'care-managed'`, NOT `care_managed` — verify on shape **D**).
- Tapping `Upload record` (or any navigating action) emits the breadcrumb **before** the URL bar updates. Watch the Console + URL bar simultaneously: the breadcrumb line appears first, then the URL changes. (If the navigation's destination clears the console on load, you may need to set DevTools → ⋮ → Settings → Preferences → "Preserve log" before re-running.)

**Severity High findings:**
- A breadcrumb is missing entirely — the action handler is not wired to `emit(...)`.
- A breadcrumb has `profileType: 'care_managed'` (wire-enum) on shape **D** — the mapper is bypassed.
- The breadcrumb fires *after* navigation completes — `Link onClick` is firing post-navigation; React Router timing regression.
- Multiple breadcrumbs fire on a single tap — handler is mounted twice (component instability).

**Severity Medium findings:**
- The `at` timestamp is missing or malformed — `new Date().toISOString()` was replaced with something else.

### S7 — Disabled-Share rule + blocked-tap telemetry (H11, H12, H25) — **safety contract AC test of record**

For each P0 device:

1. On shape **B** (`/family-vault/sophia`, child): inspect the Share button. Confirm it renders as a `<button type="button" aria-disabled="true" title="..." aria-label="..." onClick="..."(prevented)>` with `cursor-not-allowed opacity-60` styling.
2. Hover the disabled Share — the cursor changes to "not-allowed".
3. Tap the disabled Share — observe the URL bar (does NOT change) and the DevTools console (`share-profile-blocked` breadcrumb fires).
4. Repeat for shape **E** (`baby-liam`, child) and shape **H** (`son-ethan`, child) — confirm Share is disabled on both.
5. Repeat for shape **C** (`james`, spouse) and shape **D** (`margaret`, care-managed + adultTransferPossible) and shape **F** (`uncle-robert`, dependent) — confirm Share is **enabled** on all three (renders as a regular `<a>` link inside the Button, no `aria-disabled`, no opacity).

**Must hold:**
- Disabled Share on shape **B** (child): `<button>` element (not `<a>`); `aria-disabled="true"`; `title="Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile."`; the `aria-label` joins the action template + the tooltip with ` — `.
- Disabled Share on shape **B** does NOT have native HTML `disabled` attribute (verify: `btn.hasAttribute('disabled') === false`).
- Tapping disabled Share on shape **B** does NOT change the URL.
- Tapping disabled Share on shape **B** fires the `share-profile-blocked` breadcrumb.
- Enabled Share on shape **C** (spouse): renders as `<a href="/shares?profileId=james&profileName=James">` inside the Button; tapping navigates and fires `share-profile`.
- Tab order on shape **B** still includes the disabled Share — verify by Tab-walking from the breadcrumb link (focus ring should land on Share between Request records and Edit profile).

**Severity Blocker findings:**
- Tapping Share on shape **B** navigates to `/shares` — the disabled rule is not applied; child profile sharing is exposed (regresses the guardian-managed-data safety contract).
- The disabled Share button is removed from the focus order — the implementation has reverted to native HTML `disabled`.

**Severity High findings:**
- Tapping disabled Share on shape **B** fires no breadcrumb — telemetry instrumentation is missing.
- Tapping disabled Share on shape **B** fires `share-profile` (instead of `share-profile-blocked`) — the wrong event name is being emitted.
- Share on shape **D** (care-managed + adultTransferPossible) renders disabled — the predicate is over-applying.
- The `aria-label` on disabled Share does NOT include the disabled tooltip — screen-reader users can't reach the explanation.

### S8 — Edit-profile declarative-stub (H13, H14, H15) — **declarative-stub-pattern AC test of record**

For each P0 device, on shape **B**:

1. Tap `Edit profile`. Start a stopwatch.
2. Observe the inline status message appear below the action grid.
3. Wait without interacting. The message must auto-hide at the 6-second mark.
4. Re-tap `Edit profile` immediately after disappearance — the message reappears for another 6 seconds.
5. Re-tap `Edit profile` mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap (NOT vanish at the original 6-s mark).
6. Tap `Edit profile`, then immediately navigate away (tap the breadcrumb's `Family Vault`). Return to `/family-vault/sophia`. The message must NOT be visible (timer was cleaned up on unmount).

**Must hold:**
- The status message renders as `<div role="status" className="mt-md rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">...</div>` inside the Quick Actions `<CardContent>`, below the action grid.
- The text matches `PROFILE_HERO_COPY.actions.editProfile.stubMessage` exactly: `In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.` (verify via `document.querySelector('[role="status"]').textContent === '...'`).
- Auto-hide fires at ~6000 ms ± 100ms (allow for browser timer drift).
- Re-tap mid-window resets the timer cleanly — no double-render, no second status div, no stale state.
- No URL change at any point during the test.
- No toast or modal appears (verify the rest of the page DOM is unchanged).
- Tapping `Edit profile` fires `edit-profile-stub` telemetry breadcrumb (verified by S6).
- DevTools console shows the breadcrumb on every tap — even mid-window re-taps (verify by tapping 3 times rapidly; 3 breadcrumbs should fire).

**Severity High findings:**
- The status message persists past 7 seconds — the timer was never started, or its cleanup was wired wrong.
- Re-tap mid-window does NOT extend the timer — the `clearTimeout(stubTimerRef.current)` call is missing.
- The status message text does not match the constant — microcopy drift; cross-reference Appendix A.
- Tapping `Edit profile` navigates to `/edit` or any URL — the handler is mis-wired as a Link.
- A toast or modal appears — the implementation has been replaced with a different pattern (banned per PD-870 §6).

### S9 — Heading hierarchy + keyboard nav across the hero (H22, H23) — **a11y test of record (part 1)**

For each P0 desktop device + each P0 mobile device, on shape **B**:

1. Run the screen-reader heading-jump:
   - **NVDA Windows:** press `H` repeatedly; should walk `Sophia Williams` (h1) → 4 section h2s. Total 5 headings.
   - **VoiceOver macOS / iOS:** rotor → Headings. Same 5.
   - **TalkBack Android:** reading-by-headings (3-finger swipe up). Same 5.
2. Press Tab repeatedly from the start of the page.

**Must hold:**
- Exactly 5 headings — PD-873 contributes the 1 h1; PD-868 contributes the 4 h2s. No new headings from the Quick Actions card.
- Tab order from the start of the page: breadcrumb's `Family Vault` link → Upload record → Add health event → Request records → Share profile (focusable even when disabled) → Edit profile → (then any focusable elements in section bodies; in v1, none). Total 6 focusable elements before the section stack.
- The disabled Share is visited by Tab (it's `aria-disabled`, not native `disabled`).
- Reverse Tab walks the same 6 in reverse.
- Every focusable element shows a visible focus ring (the existing `<a>` underline-on-focus and `<Button>` `focus-visible:outline-primary` styling).

**Severity High findings:**
- Tab skips the disabled Share button — the implementation has reverted to native HTML `disabled`.
- Tab order is wrong (e.g. Edit profile before Upload record) — JSX render order is wrong, OR a `tabIndex` is being set somewhere.
- More than 5 headings — Quick Actions card has been mis-coded with its own h1 / h2.
- A focus ring is missing on a button — the `Button` primitive's `focus-visible:outline-primary` was overridden.

### S10 — Landmark + role="group" structure (H1, H21) — **a11y test of record (part 2)**

For each P0 device, on shape **B**:

1. Open DevTools → Accessibility pane → Landmarks tab (or VoiceOver rotor → Landmarks; or NVDA `D` for landmark navigation).

**Must hold:**
- Landmark count UNCHANGED from PD-868's contract (6 landmarks: `main`, `nav: Breadcrumb`, `region: Sophia Williams` (the hero `<section>`), and 4 `region: <section label>`).
- The `<div role="group" aria-label="Quick actions for Sophia">` is **NOT** in the landmarks list — `role="group"` is a sub-grouping, not a landmark.
- VoiceOver rotor → Form Controls lists 5 buttons in DOM order, all 5 inside the `region: Sophia Williams` (verified via the rotor's "in" annotation if your VO version surfaces it; otherwise verify via the Accessibility tree path).

**Severity High findings:**
- A 7th landmark appears (`region: Quick actions for Sophia` or `navigation: Quick actions for Sophia`) — the wrapper has been mis-coded as `<section aria-labelledby>` or `<nav aria-label>` instead of `<div role="group">`.
- The hero `region` only contains the identity card — the Quick Actions card has been moved out of the hero `<section>` (the shell's `hero` slot must wrap the entire `<ProfileHero>` output, including the Quick Actions sibling).

### S11 — Screen-reader announcement matrix per assistive tech (H20, H21, H25) — **a11y test of record (part 3)**

Per assistive tech listed in §2's AT matrix. Walk shapes **B** (disabled Share) and **C** (enabled Share), and confirm announcements.

**For NVDA on Windows (latest):**
- Tab into Quick Actions cluster: NVDA announces `Quick actions for Sophia, group`. (Some NVDA configurations may not announce `role="group"` containers; if missing, that's a configuration variance, not a bug.)
- Tab to `Upload record`: NVDA announces `Upload a health record for Sophia, link` (since it's a `<Link>` with the `Button asChild` styling; NVDA may say `link` or `button` depending on whether the underlying element is `<a>` or styled).
- Tab to `Share profile` on shape **B**: NVDA announces `Share Sophia's profile securely with a caregiver or provider — Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile., button, unavailable` (NVDA says `unavailable` for `aria-disabled="true"`).
- Tab to `Share profile` on shape **C**: NVDA announces `Share James's profile securely with a caregiver or provider, link` (no `unavailable`).
- Tap `Edit profile` on shape **B**: NVDA announces `Edit Sophia's profile details, button` then (after the message renders) announces the stub message via the `role="status"` polite live region: `In-place editing is on the way…`.

**For VoiceOver on macOS (latest):**
- Same pattern. VO uses `dimmed` for `aria-disabled="true"` instead of `unavailable`.
- Rotor → Form Controls → arrow down: should walk all 5 buttons in DOM order.

**For VoiceOver on iOS (latest):**
- Swipe right from the identity card's last element: lands on `Quick actions for Sophia, group` first, then on each button.
- Double-tap `Edit profile`: stub message announces via `role="status"`.

**For TalkBack on Android (latest):**
- Same pattern. TalkBack uses `disabled` for `aria-disabled="true"`.

**Must hold:**
- Each assistive tech announces the action's ARIA template with `{firstName}` substituted (NOT the literal `{firstName}`).
- Each assistive tech announces the disabled state on shape **B** (some annotation: `unavailable` / `dimmed` / `disabled`).
- The stub message is announced after the Edit-profile tap (within ~500ms of the visible render).
- No assistive tech reads the avatar's initials (the avatar div has `aria-hidden="true"`).

**Severity High findings:**
- An assistive tech reads the literal `{firstName}` template — the `interpolate(...)` helper is broken or being bypassed.
- An assistive tech does NOT announce the disabled state on shape **B** — `aria-disabled` is missing.
- The stub message is not announced — `role="status"` is missing or being overridden.

### S12 — Touch-target audit (H24) — **WCAG 2.5.5 conformance test**

For each P0 mobile device, on shape **B**, with viewport at 360px:

1. Use a software ruler tool (or visual estimation against a known 44px reference) to measure each button's tap target.

**Must hold:**
- Each of the 5 buttons (Upload record, Add health event, Request records, Share profile, Edit profile) has a tap target of at least 44×44px.
- No two buttons overlap (each is in its own `<div>` cell of the grid).
- The cluster has at least 8px (`gap-sm`) of vertical separation between adjacent buttons on mobile (so a thumb mis-tap on the boundary doesn't accidentally hit the wrong button).

**Severity High findings:**
- A button is < 44px tall — `Button size="md"` is being overridden somewhere.

### S13 — Viewport-rotation responsive layout (H6, H7, H8) — **iPad-specific responsive test**

For iPad Pro Safari only:

1. Hold device in portrait (768px width). Observe the Quick Actions layout — should be the tablet 6-column grid (2+3 buttons across two rows).
2. Rotate to landscape (1024px width). Observe the layout — should jump to the desktop 5-inline grid.
3. Rotate back to portrait. Observe the return to tablet 2+3.

**Must hold:**
- The transition between layouts happens at exactly 1024px (the `lg` breakpoint).
- No flicker, no double-render artifacts during rotation.
- The button order is identical across both orientations (Upload → Add → Request → Share → Edit).

**Severity Medium findings:**
- The rotation causes a flash of unstyled content — Tailwind compilation is missing the `lg:` variant.
- The layout doesn't change on rotation — viewport listening is broken (CSS media queries should handle this purely; if it fails, the issue is at the page-shell level, out of PD-873 scope).

### S14 — Banned-strings sweep across the hero surface (extends PD-868 S6) — **acknowledgment-not-celebration enforcement**

For each P0 device, on shape **B** (most-loaded hero with all elements visible):

```javascript
const hero = document.querySelector('section[aria-labelledby="profile-hero-heading"]');
const text = hero.innerText;
const html = hero.outerHTML;

// PD-870 Appendix A (extends PD-864 §6) — banned strings on the hero surface
const banned = [
  'Coming soon', 'coming soon', 'Coming Soon',
  'TODO', 'tbd', 'TBD', 'FIXME',
  'Not yet available', 'Feature not available', 'Implementation pending',
  'Loading…',
];
banned.forEach(s => console.assert(!text.includes(s), `BANNED: "${s}"`));

// PD-870 §5: "Manage" banned as the FIRST WORD of any action LABEL
// (allowed in sentence bodies — e.g. the disabled Share tooltip's "Manage sharing from the guardian's profile.")
const cluster = hero.querySelector('[role="group"]');
const buttonLabels = Array.from(cluster.querySelectorAll('button, a'))
  .map(el => el.textContent.trim());
buttonLabels.forEach(label => {
  console.assert(!label.startsWith('Manage'),
    `BANNED: action label starts with "Manage" — got "${label}"`);
});

// No exclamation marks anywhere in the hero (system-rendered text, ARIA labels, stub message)
console.assert(!hero.outerHTML.includes('!'), 'BANNED: exclamation in hero outerHTML');

// No emojis anywhere
const emojiRegex = /\p{Extended_Pictographic}/u;
console.assert(!emojiRegex.test(hero.innerText), 'BANNED: emoji in hero innerText');

// The five action labels match PROFILE_HERO_COPY.actions.<X>.label exactly
const expectedLabels = ['Upload record', 'Add health event', 'Request records', 'Share profile', 'Edit profile'];
expectedLabels.forEach(label => {
  console.assert(text.includes(label), `MISSING expected label: "${label}"`);
});

// The disabled Share tooltip text matches Appendix B exactly
const share = Array.from(cluster.querySelectorAll('button')).find(b => b.textContent.includes('Share profile'));
if (share?.getAttribute('aria-disabled') === 'true') {
  const tooltip = share.getAttribute('title');
  console.assert(
    tooltip === 'Share is unavailable for guardian-managed profiles. Manage sharing from the guardian\u2019s profile.' ||
    tooltip === "Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.",
    `disabled Share tooltip mismatch — got "${tooltip}"`,
  );
}
```

**Must hold:**
- Every banned form: zero matches across the hero surface.
- Every expected action label: present.
- Disabled Share tooltip: matches the verbatim Appendix B string (allow either curly or straight apostrophe — the constant in the code uses straight `'`; some text-processing pipelines may convert).

**Severity High findings:**
- Any banned string appears in `innerText` — regresses PD-870 §5 / Appendix A.
- An action label starts with `Manage` — regresses PD-870 §5 specific banned phrasing.
- Any emoji appears — regresses the codebase emoji-free convention.

### S15 — End-to-end synthesized profile (H27) — **wizard's-destination AC test**

For each P0 device:

1. Walk the wizard end-to-end (refer to PD-847 §3 for the recipe). Reach the Success state.
2. Tap the primary CTA (`Go to <firstName>'s profile`).
3. Observe the destination hero.

**Must hold:**
- URL bar shows `/family-vault/<uuid>` where `<uuid>` matches `crypto.randomUUID()` shape.
- Hero identity card: `Newly created profile` (h1), `Pending details` (relationship), no age/DOB sub-line, `Protected` + `Just created` pills, the newly-created note.
- Hero Quick Actions card: all 5 buttons render. Share renders **enabled** (synthesized profileType is `dependent`, not in the disabled cohort).
- Tapping `Upload record` navigates to `/uploads?profileId=<uuid>&profileName=Newly+created+profile` (URL-encoded space).
- DevTools console breadcrumb on the tap: `{ action: 'upload-record', profileId: '<uuid>', profileType: 'dependent', at: '...' }`.
- Tapping `Edit profile` shows the stub message normally — even though the profile is brand-new (the stub is profile-agnostic).

**Severity Blocker findings:**
- The hero does not render — synthesized fallback is broken (regresses PD-868 too).
- The destination URL is missing the `profileName` parameter — synthesized profiles aren't being threaded through `buildHeroActionHrefs`.

**Severity High findings:**
- Share renders disabled on the synthesized profile — the disabled rule is over-applying to `dependent` types.
- The breadcrumb shows `profileType: 'self'` (or any wrong type) — the mapper is bypassing the synthesizer's `dependent` default.

---

## 5. Findings spreadsheet template

One row per finding. Columns:

| Column | Notes |
|---|---|
| `id` | `PD-873-<NN>` — sequential, zero-padded. |
| `device` | `Win11-Chrome` / `iPhone-15-Safari` / `Pixel-7-Chrome` / `MacBook-M2-Safari` / `iPad-Pro-Safari-portrait` / `iPad-Pro-Safari-landscape` / etc. |
| `assistive_tech` | `NVDA` / `VoiceOver-macOS` / `VoiceOver-iOS` / `TalkBack` / `JAWS` / `none`. |
| `shape` | `A` / `B` / `C` / `D` / `E` / `F` / `G` / `H` (matches §3.4). |
| `scenario` | `S1` / `S2` / … / `S15` (matches §4). |
| `expected` | What the must-hold required. |
| `actual` | What the tester observed. |
| `severity` | `Blocker` / `High` / `Medium` / `Low` / `Design feedback` / `Coverage gap`. |
| `requirement` | The H-number (H1…H28) the failure violates, when applicable. |
| `screenshot` | Path to attached screenshot or screen recording. |
| `console_log` | If telemetry-related: paste the actual `[hero-action]` breadcrumb the tester saw. |
| `notes` | Repro steps, NVDA speech-viewer log, VO transcript, etc. |

Submit one spreadsheet per device-session at end of test; the moderator merges into a master sheet for triage.

---

## 6. Severity classification

| Severity | Definition | Examples |
|---|---|---|
| **Blocker** | Ship-blocking. The surface fails its parent-AC contract (`feels functional and important` / `each Quick Action triggers the appropriate workflow`) or breaks the safety contract (Share enabled on a child profile). Cannot ship until fixed. | Tapping Share on `/family-vault/sophia` (child) navigates to `/shares` — guardian-managed-data exposure. Tapping `Upload record` navigates to a different page entirely. The hero does not render on the synthesized profile (wizard's destination broken). The age/DOB formatter throws and crashes the page. |
| **High** | Significant a11y / interaction / structural regression. Ships, but with a follow-up ticket landing within the next sprint. | Disabled Share is removed from focus order (native `disabled` regression). Telemetry breadcrumb missing on a navigating action. The fifth action wraps to its own row at 768px. Action label `Manage records` slips in. Heading hierarchy goes 6+ on the hero (Quick Actions adds an h1/h2). Disabled Share tooltip doesn't reach screen-reader users. |
| **Medium** | Visual / usability regression that does not break the AC contract. Ships with a follow-up ticket; not a release blocker. | Edit-profile stub message persists past 6.5 s. Re-tap mid-window doesn't reset the timer. The breadcrumb's `at` timestamp is malformed but the rest of the payload is correct. The disabled Share's `cursor-not-allowed` doesn't render on mobile (mobile cursors don't show anyway). The tablet rotation flickers briefly. A new transition appears under reduced-motion. |
| **Low** | Polish issue. Captured for a future polish ticket. | The disabled Share button's `opacity-60` renders slightly differently on Edge vs Chrome (within tolerance). The stub message's `bg-teal-pale/40` background is subtly off in dark mode. Native `title` tooltip styling differs across browsers (a v2 tooltip-primitive ticket would address this). |
| **Design feedback** | A request for a new feature or a redesign of an existing element. Routed to §7's *Out-of-scope* lane; not a finding for PD-873 to fix. | "We should show the profile's last-updated timestamp in the hero." (→ PD-855 microcopy spec). "The Edit profile button should open a real drawer." (→ PD-904). "There should be a sixth button for Notes." (→ PD-879+ scope). "The disabled Share's tooltip should be a proper Tooltip primitive, not native `title`." (→ separate primitive ticket). |
| **Coverage gap** | A documented limitation of the test pass that the moderator has acknowledged. Not a finding. | The `care-managed + childManaged` Share-disabled combination is not exercised by any seeded fixture today (margaret is care-managed but adultTransferPossible). Locale-aware date formatting (DOB shown as `12 March 2018` in en-GB) is not tested — locale is hardcoded en-US in v1. |

---

## 7. Out-of-scope (Design feedback) lane

PD-873 validates the **hero surface as it stands today** (post-PD-871 + PD-872). The following are explicitly **out-of-scope** and route to existing tickets:

| Tester's request | Routes to | Rationale |
|---|---|---|
| Real `Edit profile` drawer (in-place editing) | [PD-904](https://glonextech.atlassian.net/browse/PD-904) (PART 2) | v1 uses a declarative-stub by design (PD-870 §6); PART 2 ships the real editor and removes the stub. |
| `Share profile` real flow (caregiver picker, role assignment, expiry) | [PD-879](https://glonextech.atlassian.net/browse/PD-879)+ shares-feature ownership | v1 navigates to `/shares?profileId=…` which is a placeholder page; the real flow ships when the shares feature lands. |
| Tooltip primitive replacing native `title` on disabled Share | New primitive ticket (not yet filed) | Native `title` is an interim affordance; PD-872 noted this as a v2 concern. |
| Sixth Quick Action button (e.g. `Notes`, `Documents`, `Contacts`) | Future PD-869+ scope or PART 2 | The 5-button cluster is a deliberate hierarchy; adding a sixth would cascade through PD-870 spec, PD-871 implementation, this QA plan. |
| Hero shows last-updated timestamp | [PD-855](https://glonextech.atlassian.net/browse/PD-855) microcopy spec | Out of v1 hero scope. |
| Locale-aware date formatting (`Born 12 March 2018` for en-GB) | Locale-aware formatting ticket (PD-867 known-limitations) | v1 hardcodes en-US per PD-833 / PD-849 microcopy stance. |
| Per-action analytics dashboard | When telemetry provider lands (PD-867 §6) | `trackHeroAction` is the seam; PD-873 verifies events fire, the dashboard ships with the provider. |
| Disabled Share alternative ("Request access" CTA on guardian-managed profiles) | Conditional on share-blocked telemetry rate (PD-870 §4.4 rationale) | If `share-profile-blocked` rate is high in real usage, a non-share alternative becomes a justified follow-up — the metric to make that decision is now collectable. |
| Animated reveal of the stub message | Future polish ticket (if rationale emerges) | The stub message renders synchronously by design; an animation would defeat the calm-deferral tone. |
| Breadcrumb on the hero shows display name instead of generic `Profile` | [PD-855](https://glonextech.atlassian.net/browse/PD-855) → PART 2 polish | Inherited from PD-868. |

Findings tagged `Design feedback` go to the moderator for routing; PD-873 does not own their resolution.

---

## Appendix A — Microcopy reference

The strings PD-873 enforces on the rendered hero surface. Every entry is sourced from the file noted in the **Source** column; if the source disagrees with this table, the source wins (and this table is updated). Verbatim values are the truth from PD-870 Appendix B.

### A.1 Identity card strings

| Slot | Text | Source |
|---|---|---|
| Display name `<h1>` (canonical seeded) | `<firstName> <lastName?>` (e.g. `Sophia Williams`, `You`) | `ProfileHero.tsx` `formatDisplayName(profile)` |
| Display name `<h1>` (synthesized) | `Newly created profile` | `synthesizeProfileDto` |
| Relationship `<p>` | `<relationship>` (e.g. `Daughter`, `Pending details`) | seeded fixture / synthesizer |
| Age atom (≥1) | `{age} years` (e.g. `42 years`, `78 years`) | `format.ts` `formatAge` + `PROFILE_HERO_COPY.ageDob.yearsUnit` |
| Age atom (=0) | `Less than 1 year` | `format.ts` `formatAge` + `PROFILE_HERO_COPY.ageDob.underOneYear` |
| DOB atom (full date) | `Born {Month D, YYYY}` (e.g. `Born March 12, 2018`) | `format.ts` `formatBornDate` + `PROFILE_HERO_COPY.ageDob.bornPrefix` |
| DOB atom (year-only) | `Born {YYYY}` (e.g. `Born 1984`) | `format.ts` `formatBornDate` year-only fallback |
| Age/DOB separator | ` · ` (U+00B7, surrounded by spaces) | `PROFILE_HERO_COPY.ageDob.separator` |
| Pill (always) | `Protected` | `ProfileHero.tsx` (inherited from PD-868) |
| Pill (when readiness state set) | `<RELEASE_READINESS_COPY.states[<state>].summary>` | inherited |
| Pill (when newly created) | `Just created` | inherited |
| Newly-created note | `This profile was just created. Add details to bring it to life.` | inherited |

### A.2 Quick Actions cluster strings (verbatim from PD-870 Appendix B)

| Slot | Text | Source |
|---|---|---|
| Cluster wrapper aria-label | `Quick actions for {firstName}` | `ProfileHeroQuickActions.tsx` `aria-label` template |
| Action 1 label | `Upload record` | `PROFILE_HERO_COPY.actions.uploadRecord.label` |
| Action 1 ARIA template | `Upload a health record for {firstName}` | `PROFILE_HERO_COPY.actions.uploadRecord.ariaTemplate` |
| Action 2 label | `Add health event` | `PROFILE_HERO_COPY.actions.addHealthEvent.label` |
| Action 2 ARIA template | `Add a health event to {firstName}'s timeline` | `PROFILE_HERO_COPY.actions.addHealthEvent.ariaTemplate` |
| Action 3 label | `Request records` | `PROFILE_HERO_COPY.actions.requestRecords.label` |
| Action 3 ARIA template | `Request records from a provider for {firstName}` | `PROFILE_HERO_COPY.actions.requestRecords.ariaTemplate` |
| Action 4 label | `Share profile` | `PROFILE_HERO_COPY.actions.shareProfile.label` |
| Action 4 ARIA template (enabled) | `Share {firstName}'s profile securely with a caregiver or provider` | `PROFILE_HERO_COPY.actions.shareProfile.ariaTemplate` |
| Action 4 disabled tooltip | `Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.` | `PROFILE_HERO_COPY.actions.shareProfile.disabledTooltip` |
| Action 4 ARIA label (disabled) | `<ariaTemplate-substituted> — <disabledTooltip>` | `ProfileHeroQuickActions.tsx` `ActionDisabledButton.aria-label` template |
| Action 5 label | `Edit profile` | `PROFILE_HERO_COPY.actions.editProfile.label` |
| Action 5 ARIA template | `Edit {firstName}'s profile details` | `PROFILE_HERO_COPY.actions.editProfile.ariaTemplate` |
| Action 5 stub message | `In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.` | `PROFILE_HERO_COPY.actions.editProfile.stubMessage` |

### A.3 Banned strings on the hero surface (PD-870 Appendix A — extends PD-864 §6)

| Banned form | Rationale |
|---|---|
| `Coming soon` / `coming soon` / `Coming Soon` | Declarative-only stance; the Edit-profile stub uses an explicit deferral message instead. |
| `TODO`, `TBD`, `FIXME` | Authoring-debt leak. |
| `Not yet available`, `Feature not available`, `Implementation pending` | Same family as `Coming soon`. |
| `Manage` as the FIRST WORD of any action label | PD-870 §5: action labels must be 2–3 words active-voice; `Manage records` etc. are too vague + too verbose. (`Manage sharing from the guardian's profile.` in the disabled Share tooltip is allowed — it's a sentence body, not a label.) |
| `Loading…` (textual, with terminal ellipsis) | Inherited from PD-864 §6. |
| Any exclamation mark (`!`) in hero-rendered text | ADR-4 acknowledgment-not-celebration; PD-870 §5 explicit. |
| Any emoji in hero-rendered text | The codebase's emoji-free convention. |
| `Done`, `OK`, `Continue`, `Close` as a Quick Action label | The named-CTA rule from PD-868 carries through. |
| `Share`, `Share now` (as standalone label) | Must be `Share profile` to disambiguate from system-share / OS-share verbs. |
| `Edit` (as standalone label) | Must be `Edit profile` to disambiguate from per-field inline edits (which PD-904 may add). |

---

## Appendix B — Profile × hero-state matrix

The truth table that PD-873 walks. Eight rows (the seven canonical seeds plus the synthesized fallback) × six hero-state columns; each cell tells the tester what to expect.

| Id | URL | Age | DOB | Sub-line render | Share rule | Newly created |
|---|---|---|---|---|---|---|
| `self` (A) | `/family-vault/self` | `null` | `null` | (absent) | enabled | no |
| `sophia` (B) | `/family-vault/sophia` | `8` | `2018-03-12` | `8 years · Born March 12, 2018` | **disabled** (child) | no |
| `james` (C) | `/family-vault/james` | `45` | `1981-05-22` | `45 years · Born May 22, 1981` | enabled | no |
| `margaret` (D) | `/family-vault/margaret` | `78` | `null` | `78 years` | enabled (care-managed + adultTransferPossible) | no |
| `baby-liam` (E) | `/family-vault/baby-liam` | `0` | `2025-09-12` | `Less than 1 year · Born September 12, 2025` | **disabled** (child) | **yes** |
| `uncle-robert` (F) | `/family-vault/uncle-robert` | `null` | `1958-11-07` | `Born November 7, 1958` | enabled | no |
| `son-ethan` (H) | `/family-vault/son-ethan` | `12` | `2014-08-22` | `12 years · Born August 22, 2014` | **disabled** (child) | no |
| `<random-uuid>` (G) | `/family-vault/aaaa-bbbb-…` | `null` | `null` | (absent) | enabled (dependent) | **yes** |

Render-state branch coverage:
- **Both present** branch (PD-870 §3.1 row 1): B, C, E, H — 4 fixtures.
- **Age only** branch (PD-870 §3.1 row 2): D — 1 fixture.
- **DOB only** branch (PD-870 §3.1 row 3): F — 1 fixture.
- **Neither** branch (PD-870 §3.1 row 4): A, G — 2 fixtures.
- **Under-1-year edge** (PD-870 §3.3): E.
- **Synthesized path** (PD-871 wizard destination): G.

Share-rule branch coverage:
- **Disabled (child)** clause: B, E, H — 3 fixtures.
- **Disabled (care-managed + childManaged)** clause: 0 fixtures (see §6 Known coverage gaps).
- **Enabled** outcomes: A (self), C (spouse), D (care-managed + adultTransferPossible), F (dependent), G (synthesized dependent) — 5 fixtures.

---

## Appendix C — Telemetry event reference

The six events emitted by the hero. Verbatim from `src/lib/profile-detail/hero-telemetry.ts` `HERO_ACTION_IDS`.

| Event id | Trigger | Payload shape | Navigation |
|---|---|---|---|
| `upload-record` | Tap on `Upload record` (Action 1) | `{ action: 'upload-record', profileId, profileType, at }` | navigates to `/uploads?profileId=…&profileName=…` |
| `add-health-event` | Tap on `Add health event` (Action 2) | `{ action: 'add-health-event', profileId, profileType, at }` | navigates to `/timeline?profileId=…&profileName=…` |
| `request-records` | Tap on `Request records` (Action 3) | `{ action: 'request-records', profileId, profileType, at }` | navigates to `/requests?profileId=…&profileName=…` |
| `share-profile` | Tap on `Share profile` when **enabled** (Action 4 — non-disabled branch) | `{ action: 'share-profile', profileId, profileType, at }` | navigates to `/shares?profileId=…&profileName=…` |
| `share-profile-blocked` | Tap on `Share profile` when **disabled** (Action 4 — disabled branch) | `{ action: 'share-profile-blocked', profileId, profileType, at }` | does NOT navigate (`e.preventDefault()`) |
| `edit-profile-stub` | Tap on `Edit profile` (Action 5) | `{ action: 'edit-profile-stub', profileId, profileType, at }` | does NOT navigate; reveals the 6-second stub message |

The `at` field is `new Date().toISOString()` captured inside `trackHeroAction()`, not at the call site — so every event is timestamped consistently regardless of which handler emitted it.

The `profileType` field is the **domain** kebab-case enum (one of: `self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`), NOT the wire snake_case enum. The mapper bridge in `src/lib/mappers/profile.ts` is the only place where the enum changes; if a breadcrumb shows `care_managed` (with underscore), the mapper has been bypassed — Severity High.

---

## Status

| Subtask | Status | Owning ticket |
|---|---|---|
| Cross-device QA test plan (this doc) | Shipped | [PD-873](https://glonextech.atlassian.net/browse/PD-873) |
| Test pass execution against device matrix | Pending QA assignment | PD-873 |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-873 | Initial publication. 28 requirements (H1–H28) ratifying the hero's identity, age/DOB display, Quick Actions interaction, telemetry, declarative-stub, disabled-Share rule, responsive-layout, a11y landmark/heading/keyboard, and synthesized-profile-parity behaviours. 15 scenarios (S1–S15) covering: identity card render, age/DOB sub-line across the 4 §3.1 branches, Quick Actions cluster across breakpoints, action priority + variant assignment, per-profile destination URLs, telemetry breadcrumbs per tap, disabled-Share rule + blocked-tap telemetry, Edit-profile declarative-stub, heading + keyboard nav, landmark + role="group" structure, screen-reader announcement matrix per AT, touch-target audit, viewport-rotation responsive, banned-strings sweep, end-to-end synthesized profile. Eight named id shapes (A–H) cover all 4 §3.1 age/DOB render branches, both Share-rule outcomes (child + non-child), the under-1-year edge, and the synthesized path. Device matrix mirrors PD-868 (with iPad portrait + landscape called out as the only viewport where rotation alone changes the action layout). Assistive-tech matrix names NVDA / VoiceOver-macOS / VoiceOver-iOS / TalkBack as P0. Banned-strings list extends PD-870 Appendix A with the `Manage` first-word rule and the `Share` / `Edit` standalone-label disambiguation rules. Appendices A–C carry the microcopy reference (verbatim from PD-870 Appendix B), the profile × hero-state matrix, and the telemetry event reference. **Coverage gap acknowledged:** the `care-managed + childManaged` Share-disabled combination is unreachable from any seeded id today (margaret is care-managed but adultTransferPossible); PD-873 documents this as a P3 informational gap and recommends either adding a fixture (one-line edit to `profile-fixtures.ts`) or ratifying the gap as deferred to a future fixture refresh. |
