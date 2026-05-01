# PD-881 — Personal Information Section Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-880 — Build Personal Information Section](https://glonextech.atlassian.net/browse/PD-880) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-881 — Test Personal Information Section Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-881)
> **Sibling subtasks already shipped under PD-880:** [PD-883 — Write Microcopy and Guidance for Personal Information Section](https://glonextech.atlassian.net/browse/PD-883) (verbatim copy table + per-field spec + tone rules + acceptance gates) · [PD-882 — Implement Personal Information Section UI Components](https://glonextech.atlassian.net/browse/PD-882) (component + microcopy module + DOB formatter + gender DTO/domain/mapper extension + telemetry extension + section-registry wiring).
> **Downstream:** [PD-884 — Document Personal Information Section Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-884) consumes this plan as the verified-contract reference.
>
> **Artefact under test:**
> - The personal-information surface in `src/components/profile-detail/PersonalInformationSection.tsx` — a `"use client"` component that renders one `<Card>` containing one `<CardContent>` with one `<dl>` of five field rows (Name, Date of birth, Gender, Relationship, Optional identifiers) plus an optional shared `<div role="status">` slot for the Optional identifiers tap-stub message. Composed into the page via the section registry's `personal-information` entry (priority 10) and rendered by `src/app/(protected)/family-vault/[profileId]/page.tsx` inside the registry-mapping fragment, beneath the page-level `<h2>Personal information</h2>` and description.
> - The microcopy constant in `src/components/profile-detail/personal-info-copy.ts` — `PERSONAL_INFO_COPY` verbatim from PD-883 Appendix A + a re-export of the `interpolate(template, vars)` helper from `profile-hero-copy.ts` for `{firstName}` / `{value}` substitution.
> - The DOB formatter in `src/components/profile-detail/format.ts` — `formatDobAbsolute(dob)` (sibling to `formatBornDate`, same defensive guards: parse failure → `null`, future-dated → `null`, year-only fallback → `"1984"`, full ISO → `"March 14, 1984"`, no `Born ` prefix).
> - The gender enum bridge in `src/lib/dto/profile.ts` (`GenderDtoSchema = z.enum(['female', 'male', 'non_binary', 'prefer_not_to_say']).nullable()`), `src/lib/profile-detail/types.ts` (`Gender = 'female' | 'male' | 'non-binary' | 'prefer-not-to-say'`, plus `gender?: Gender` on `DetailProfile`), and `src/lib/mappers/profile.ts` (`GENDER_MAP` snake_case → kebab-case + the one-line `dto.gender ? GENDER_MAP[dto.gender] : undefined` bridge).
> - The telemetry-seam extension in `src/lib/profile-detail/hero-telemetry.ts` — `PERSONAL_INFO_ACTION_IDS = ['view-identifiers-stub']` (the closed-enum sibling to `HERO_ACTION_IDS` and `SUMMARY_CARD_ACTION_IDS`, single event for v1) and the `ProfileDetailActionId` union (`HeroActionId | SummaryCardActionId | PersonalInfoActionId`) widened with no signature change to `trackHeroAction`.
> - The fixture seeding in `src/lib/api/_mocks/profile-fixtures.ts` — every canonical fixture carries a `gender` field per the Appendix B coverage matrix (sophia=female, james=male, margaret=female, son-ethan=non_binary, uncle-robert=prefer_not_to_say, baby-liam/self=null), plus the synthesizer's `gender: null` fallback. The DOB seeding strategy from PD-871 (sophia/james/baby-liam/son-ethan = both-present; margaret = age-only / DOB null; uncle-robert = DOB-only; self = neither) drives the DOB row's branch coverage.
> - The section-registry wiring in `src/components/profile-detail/section-registry.ts` — the `personal-information` entry's `Component` field swapped from `SectionStub` to `PersonalInformationSection`. The page composition (`page.tsx`) wraps each registry entry in a `<section id="section-personal-information" aria-labelledby="section-personal-information-heading">` with the page-owned `<h2>` carrying the label and the `<p>` carrying the description.
>
> **Design & specs:** [`docs/usability/pd-883-personal-info-section-copy.md`](../usability/pd-883-personal-info-section-copy.md) — §1 surface-shape decision (Option A: single `<Card>` + vertical `<dl>` field stack) · §2 per-field spec for all 5 fields (Name §2.1, Date of birth §2.2, Gender §2.3, Relationship §2.4, Optional identifiers §2.5) · §3 empty-state pattern (three optionality regimes: Required-always-Live, Optional-Live-or-Empty, Placeholder-only) · §4 tone & guidance gates (extends PD-833 §5 + PD-870 §5.1 + PD-876 §4.1) · §5 interaction surface (read-only at v1; editor deferred to PD-904; Optional identifiers tap-stub) · §6 telemetry contract (Shape B — per-section closed-enum) · §7 acceptance gate. Appendix A (verbatim `PERSONAL_INFO_COPY` constant), Appendix B (per-field × per-state matrix), Appendix C (telemetry event reference) are the parity-truth references.
>
> **Operational reference:** [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — file inventory, request lifecycle, four-state branch table for the parent route. PD-881 inherits the local-dev runbook from §4.2 (state probes); the personal-info-specific recipes in this doc extend it with the per-field-state matrix and the gender-enum bridge sweep.
>
> **Companion plans to mirror:** [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-881's closest sibling — same shape, same template, same severity bands; the only QA plan in the project that exercises a registry-driven section's UI via the same telemetry seam) · [`docs/qa/pd-873-profile-hero-cross-device-test.md`](./pd-873-profile-hero-cross-device-test.md) (the Profile Hero plan; PD-881 inherits its tap-stub mechanics matrix, telemetry-payload-shape contract, and microcopy parity sweep template) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (the parent-route QA plan; PD-881 inherits its environments matrix and severity definitions). PD-881 follows PD-877's shape, adapted for **a single read-only section with one interactive sub-element** rather than a 5-card cluster. The plan's load-bearing differences from PD-877: (1) PD-877 tests a 5-card cluster with mixed navigating/stub/navigating-placeholder modes; PD-881 tests a 5-row read-only field stack with a single tap-stub on the last row. (2) PD-877's primary AC mixes state-parity + interaction-correctness + responsive-layout; PD-881's primary AC is **field-state-parity across the optionality regimes** (which row renders the live value vs. which row renders the empty micro-line vs. which row renders the placeholder treatment, given the input fixture). (3) PD-877's stub mechanic was 2 buttons sharing 1 message slot; PD-881's stub mechanic is **1 button + 1 message slot at the section level** — single-tap → emit + show, re-tap → reset timer, navigate-away → cleanup on unmount. (4) PD-877 had 5 telemetry event ids; PD-881 has exactly 1 (`view-identifiers-stub`). (5) PD-877 introduced a visually-hidden `<h2>` of its own; PD-881 inherits the page-owned `<h2>Personal information</h2>` from `page.tsx`'s registry mapper — the section component renders no headings of its own. (6) PD-881 has no responsive-grid layout to test (vertical stack on every breakpoint), but does have **per-row content-density variations** (e.g. on shape **A** = `self`, both DOB and Gender render the empty-branch micro-line; on shape **B** = `sophia`, both render the live value) that change the section's vertical height. (7) PD-881 introduces the **gender enum bridge** as a brand-new contract — snake_case (`prefer_not_to_say`) → kebab-case (`prefer-not-to-say`) → display string (`Prefer not to say`) — that has no analog in any prior PD-851 surface; verifying the bridge round-trips correctly across all four enum variants is unique to this plan.

---

## 1. Purpose

Validate that the Personal Information section is **field-state-honest, gender-enum-correct, telemetry-instrumented, accessible, and visually consistent** across the device / browser / assistive-tech matrix — with particular attention to:

- **Field-state-parity AC sweep** (PD-883 §3, §7 — *PD-882 parity gate*). Each of the five rows must render its correct branch given the input fixture: **Name** as Live (always — Required-always-Live regime; defensive-empty only if the page-level resolver bypassed the `notFound()` short-circuit and somehow surfaced a profile with empty `firstName`); **Date of birth** as Live (`formatDobAbsolute(profile.dob)` value when `profile.dob` parses) or Empty (`—` value, micro-line `Not yet recorded`, ARIA `Date of birth not yet recorded for {firstName}`); **Gender** as Live (`PERSONAL_INFO_COPY.gender[profile.gender]` display string, ARIA `Gender: {value}`) or Empty (`—` value, micro-line `Not recorded`, ARIA `Gender not recorded for {firstName}`); **Relationship** as Live (always — Required-always-Live regime; the wizard guarantees `relationship` is non-empty for every saved profile); **Optional identifiers** as Placeholder (always — Placeholder-only regime; em-dash value, micro-line `Not yet tracked`, ARIA `Optional identifiers for {firstName} — not yet tracked`). A wrong field-state branch (e.g. DOB rendering `March 14, 1984` for `margaret` whose `dob` is `null`, or Gender rendering an empty branch for `sophia` whose `gender` is `female`) is Severity High. The em-dash is the literal U+2014 character; ASCII double-hyphen `--`, `?`, `N/A`, empty-string are all banned (PD-883 §4 inherits PD-876 Appendix A + PD-870 Appendix A) and any of those rendering as a placeholder value is Severity High.

- **Gender enum bridge AC sweep** (PD-882 + PD-883 §2.3). The four wire enum variants (`female`, `male`, `non_binary`, `prefer_not_to_say`) must each map cleanly through the three layers: DTO (snake_case from `ProfileDtoSchema`) → domain (`Gender` kebab-case via `GENDER_MAP` in `src/lib/mappers/profile.ts`) → display (verbatim `PERSONAL_INFO_COPY.gender[<kebab-case-key>]`). The fixture matrix exercises all four variants once each: `sophia` and `margaret` for `female`, `james` for `male`, `son-ethan` for `non_binary` → `non-binary`, `uncle-robert` for `prefer_not_to_say` → `prefer-not-to-say`. A snake_case rendered to the user (e.g. `non_binary` or `Non_binary`) is Severity High — the bridge silently leaked. A kebab-case rendered to the user (e.g. `non-binary` instead of `Non-binary`) is also Severity High — the display map lookup failed. A wrong display string (e.g. `Female` for the `male` variant) is Severity High — the map keys are mis-wired.

- **DOB formatter AC sweep** (PD-882 + PD-883 §2.2). The `formatDobAbsolute(dob)` function must mirror `formatBornDate` exactly except for the `Born ` prefix: returns `null` for `null` / `undefined` / empty-string / `not-a-date` / future-dated input; returns `"1984"` for the year-only fallback (input `"1984"`, length-4 string parsed by `new Date("1984")` to `1984-01-01T00:00:00.000Z` UTC); returns `"March 14, 1984"` for the full ISO input `"1984-03-14"`. The fixture matrix exercises full-ISO on `sophia` (`2018-03-12` → `March 12, 2018`), `james` (`1981-05-22` → `May 22, 1981`), `baby-liam` (`2025-09-12` → `September 12, 2025`), `son-ethan` (`2014-08-22` → `August 22, 2014`), `uncle-robert` (`1958-11-07` → `November 7, 1958`), and the `null` branch on `margaret` and `self`. A locale-aware shift (e.g. `12 March 2018` rendered for `sophia` on a UK-locale browser) is Severity Medium — the formatter is hardcoded `en-US` for v1 parity; locale-aware rendering is a backlog concern. A timezone-shifted date (e.g. `March 11, 2018` rendered for `sophia` on a UTC-12 OS) is Severity Medium — the formatter pins `timeZone: 'UTC'`.

- **Per-row interaction AC sweep** (PD-883 §5). Five rows, two interaction modes: rows 1–4 (Name, DOB, Gender, Relationship) are **purely read-only** — no `tabIndex`, no focusable interior, no event handlers. Row 5 (Optional identifiers) is the **single interactive surface** — a `<button type="button">` wrapping the row content, fires `handleStubTap('view-identifiers-stub')` on click which (a) emits the telemetry breadcrumb via `trackHeroAction`, (b) clears any outstanding stub timer, (c) sets `activeStub` to `'view-identifiers-stub'`, (d) starts a fresh 6000 ms `setTimeout` that resets `activeStub` to `null`. A focusable interior on rows 1–4 is Severity High — the section is read-only at v1 (in-place editor lands with PD-904); a tap on rows 1–4 doing anything (toast, navigation, console event) is Severity High.

- **Single-stub-message slot AC sweep** (PD-883 §5.2 — single-slot rule, scaled down from PD-876 §5.3 to a single-row case). Tapping Optional identifiers must reveal exactly ONE `<div role="status">` directly below the `<dl>`, INSIDE the same `<CardContent>`. Re-tapping the same row mid-window must reset the timer (clear-then-restart) without removing-and-re-adding the message DOM node (the message text is unchanged; only the timer extends). The 6-second auto-dismissal must fire reliably — the `<div role="status">` must disappear from the DOM after exactly 6000 ms ± reasonable timer skew (~50 ms). On unmount (navigating away), the `useEffect` cleanup must clear the timer so no orphan callback fires after the component is gone — the verification is "navigate away within 3 seconds, return after 10 seconds, the message must NOT be visible". A second `<div role="status">` appearing while the first is visible (re-tap stacking) is Severity High; a stuck message that doesn't auto-dismiss after 6 s is Severity High; a message that persists across navigation (stale state on remount) is Severity Medium.

- **Telemetry-emission AC sweep** (PD-882 — Shape B implementation; PD-883 §6.2). The Optional identifiers tap must emit exactly one `[hero-action]` console breadcrumb via `trackHeroAction(...)`. The breadcrumb shape is `{ action: 'view-identifiers-stub', profileId, profileType, at }` where `profileId` matches the URL segment, `profileType` matches the seeded fixture's mapped type (kebab-case domain enum, not the snake_case wire enum — same parity check as PD-873 S6 / PD-877 S2), and `at` is an ISO-8601 timestamp. The emit must happen *synchronously, before* the `setActiveStub` state update (so the breadcrumb captures even if a parallel render-blocking action prevents the message from appearing). No other rows emit any telemetry — taps on rows 1–4 (Name, DOB, Gender, Relationship) must produce zero `[hero-action]` events (they're not interactive). A missing breadcrumb on Optional identifiers tap is Severity High; an extra event from any other row is Severity High; a `view-identifiers` event without the `-stub` suffix is Severity Medium (the suffix is reserved for events whose tap doesn't navigate — Optional identifiers is in that category, so the suffix must be present).

- **Empty-state regimes AC sweep** (PD-883 §3). Three regimes, mapped per-field:
  - **Required-always-Live**: Name and Relationship. Never render the empty branch in production; the defensive-empty fallback (`—` + `Not yet recorded`) only fires if `profile.firstName` or `profile.relationship` is somehow empty (which would imply a wizard or backend bug — the page's `notFound()` short-circuit catches the missing-profile case, but doesn't catch the partial-profile case).
  - **Optional-Live-or-Empty**: DOB and Gender. Both branches must render correctly per fixture. The empty branch's micro-line text differs by field (DOB: `Not yet recorded`; Gender: `Not recorded`) — verify both. The empty-branch ARIA labels include the first name (`Date of birth not yet recorded for Sophia`, `Gender not recorded for Sophia`).
  - **Placeholder-only**: Optional identifiers. Always renders the placeholder treatment — em-dash + `Not yet tracked` micro-line. The `Live` and `Empty` branches are not implemented (the data model doesn't exist yet).

  A regime-violation finding (e.g. DOB rendering placeholder treatment instead of live, or Optional identifiers rendering an empty branch) is Severity High — the wrong regime is being applied to the field.

- **Defensive-empty fallback AC sweep** (PD-882 + PD-883 §2 — Required-always-Live regime). The pure helper functions `resolveName(profile)` and `resolveRelationship(profile)` must short-circuit to the defensive-empty fallback (`—` value, micro-line `Not yet recorded`, `isEmpty: true`) when their input field is empty / nullish. PD-881 verifies this defensively — no fixture in the matrix exercises it (the page's `notFound()` ensures the resolver always sees a parsed profile with a non-empty `firstName` and `relationship`), so the verification is via DevTools React state manipulation: pause execution at the `<PersonalInformationSection>` render, mutate the `profile` prop's `firstName` to empty-string, resume, observe that the Name row renders `—` + `Not yet recorded`. An exception thrown from the resolver, or a literal `undefined` rendered as the value, is Severity High.

- **Tone gates AC sweep** (PD-883 §4 — extends PD-833 §5, PD-870 §5.1, PD-876 §4.1). Every string rendered to the user must match the tone gates: no exclamation marks anywhere (including ARIA labels and stub messages); no emojis; sentence case for labels (`Date of birth`, not `Date Of Birth` or `DATE OF BIRTH`), micro-lines, and stub messages; present-active register (`Not yet tracked`, not `Will not be tracked`); no banned strings (`Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Loading…`, `--`, `?`, `N/A`, `null`, `undefined`, `Click here`, `Tap here`). The em-dash (`—`, U+2014) is allowed AS the placeholder value AND AS a separator inside ARIA labels (`Optional identifiers for Sophia — not yet tracked`). The double-quote glyph used for the nickname in the Name row is the smart-quote pair (`\u201C` left double-quotation mark, `\u201D` right double-quotation mark) — the ASCII straight quote `"` is banned for typographic consistency with PD-870 §5.1.

- **Microcopy parity sweep** (PD-883 Appendix A is the truth). Every label, value, micro-line, ARIA label, and stub message rendered to the user must match `PERSONAL_INFO_COPY` *exactly*. PD-881 verifies via the DevTools console probe in §3.5 — the probe walks the section's DOM, extracts every visible string + every `aria-label`, and asserts equality against the imported constant. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-881 catches it on the test pass.

- **a11y landmark + heading-hierarchy regression guard** (PD-864 ADR-6; PD-877 inheritance). The personal-information section contributes ZERO new landmarks (the `<Card>` is not a landmark; the `<dl>` is not a landmark) and ZERO new headings of its own (the `<h2>Personal information</h2>` is owned by the page's registry mapper in `page.tsx`, not by the section component). The page's heading count contract from PD-877 (6 total: 1× h1 + 1× sr-only h2 from cards + 4× section h2s) is unchanged — PD-881 verifies the section component doesn't accidentally introduce a 7th heading or a duplicate landmark. The section's outer `<section id="section-personal-information" aria-labelledby="section-personal-information-heading">` contributes one `region` landmark to the Accessibility tree (already counted in PD-868's section-region inventory; PD-881 verifies the inventory is unchanged). NVDA `H` should still find 6 headings; NVDA `D` (landmark navigation) should still find the same 7 landmarks PD-877 contracted. A new heading inside the section's `<Card>`, an `<h1>` regression (single-h1 contract from PD-868), or a missing `region` for the section is Severity High.

- **Vertical-stack layout AC sweep** (PD-883 §1). The section renders the same vertical `<dl>` field-stack on every breakpoint — no responsive grid, no per-breakpoint reflow. The five rows are stacked top-to-bottom in fixed DOM order: Name → Date of birth → Gender → Relationship → Optional identifiers. Each row is full-width within the `<Card>`. Adjacent rows are separated by a 1px bottom border (the `border-b border-border/40` on every row except the last, which uses `last:border-b-0`). The `<dl>` itself has no margin (`m-0`), no padding; its layout comes from the `<CardContent>` parent's `p-md`. A row reordering, a row missing a separator border, or a row spanning multiple columns at any breakpoint is Severity High.

- **Touch-target AC sweep** (PD-883 §5.2). The Optional identifiers row's `<button>` element must be at least 44×44 CSS pixels (WCAG 2.5.5 AAA target size — same floor as PD-873 / PD-877). The natural row height (label + value + micro-line stack at the spec'd typography sizes) easily clears 44 px; the explicit `min-h-[44px]` on the button element catches the regression case if a row's content is ever shrunk. PD-881 verifies via DevTools computed-style audit: `getBoundingClientRect().height` and `.width` on the Optional identifiers `<button>` must both be `>= 44`. The other four rows are read-only and need no touch-target floor (they're not tappable). A button that's < 44 px in either dimension is Severity High.

- **Banned-strings sweep** (PD-883 §4 — extends PD-876 Appendix A + PD-870 Appendix A + PD-864 §6). Across the rendered section: zero occurrences of `Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Coming up`, `Will be added later`; zero occurrences of `Loading…` / `Loading...` as a field value; zero `--`, `?`, `N/A`, `null`, `undefined`, `(empty)`, empty-string as placeholder values (the em-dash `—` U+2014 is the only acceptable sentinel); zero title-case variants (`Date Of Birth`, `Optional Identifiers`); zero terminal punctuation on labels (no `Date of birth.` or `Gender:` — the colon in `Date of birth: March 14, 1984` is part of the **ARIA label template**, not the visible label); zero exclamation marks anywhere; zero `Manage` / `Edit` as the first word of any visible string (the editor doesn't exist yet — PD-904); zero `Click here`, `Tap here`, `Click to view`. The em-dash is allowed AS a value (the placeholder sentinel) and AS a separator inside an ARIA label (`Optional identifiers for Sophia — not yet tracked`). The straight ASCII quote `"` is banned in nickname rendering — the smart-quote pair (`\u201C` `\u201D`) is required for typographic consistency.

- **First-name interpolation parity** (PD-882 + PD-883 Appendix A). Every ARIA label that interpolates `{firstName}` must substitute the profile's `firstName` field, NOT the literal `{firstName}` string. The interpolation path is `interpolate(template, vars)` re-exported from `profile-hero-copy.ts`. PD-881 verifies the interpolation worked by sampling the empty-state ARIA labels (DOB on `margaret`: `Date of birth not yet recorded for Margaret`; Gender on `baby-liam`: `Gender not recorded for Liam`; Optional identifiers on `sophia`: `Optional identifiers for Sophia — not yet tracked`). A literal `{firstName}` in any rendered ARIA label is Severity High — the interpolation was bypassed.

- **Synthesized-profile parity** (PD-882 — the wizard's destination). Visiting `/family-vault/<random-uuid>` must render the section with: Name = `Newly created profile` (the synthesizer's first name); DOB = empty branch (synthesizer sets `dob: null`); Gender = empty branch (synthesizer sets `gender: null`); Relationship = `Pending details` (synthesizer's relationship); Optional identifiers = placeholder. The empty-state ARIA labels must substitute the synthesizer's first name correctly (`Date of birth not yet recorded for Newly created profile`, `Gender not recorded for Newly created profile`, `Optional identifiers for Newly created profile — not yet tracked`). The Optional identifiers tap must still fire telemetry with `profileId: <uuid>` and `profileType: 'dependent'` (the synthesizer's mapped type). A blank Name field, a missing tap-stub message, or a telemetry breadcrumb without the synthesized id is Severity High.

- **Timezone-stable date rendering** (PD-882 + PD-883 §2.2). The DOB row's value uses `formatDobAbsolute(dob)` which is hardcoded to `Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })`. The seeded fixtures' `dob` values (e.g. `sophia: '2018-03-12'`) must always render as `March 12, 2018` regardless of the tester's local timezone (verify by setting OS timezone to UTC-12 or UTC+14 and reloading — the date must NOT shift to `March 11, 2018` or `March 13, 2018`). A timezone-shifted date is Severity Medium (consistent with PD-873 S2's `timeZone: 'UTC'` requirement on the hero's DOB, PD-877 S6 on the cards' Last-updated date, and now PD-881 on the personal-info DOB).

- **Reduced-motion baseline** (PD-883 §5.2 implicit). The section inherits the existing `<Card>` primitive's `transition-shadow`. Under `prefers-reduced-motion: reduce`, the Optional identifiers `<button>`'s focus ring should appear / disappear without an easing curve. The stub message has no entrance animation (it's a synchronous render), so reduced-motion has no effect on it. The section introduces no new motion of its own. A new transition appearing under reduced-motion is Severity Medium.

This test is explicitly **about device and browser parity** of the **personal-information surface as it stands today** (post-PD-883 + PD-882). It is **not** a redesign round — any new affordance the tester wants (an Edit button, an inline editor, a contact-info row, a real identifier model, locale-aware DOB formatting, pronoun field, avatar inside the section) goes into a separate **"Design feedback"** tab per §7 and maps to an existing PD-880 deferred-decisions row or to PD-904+ (in-place editor) / PD-879+ (PART 2 data wiring).

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | The personal-information section renders one `<Card>` containing one `<CardContent>` containing one `<dl className="m-0 flex flex-col">` of exactly 5 children (the field rows) plus an optional `<div role="status">` sibling of the `<dl>` (rendered after the `<dl>`, inside the same `<CardContent>`) | `PersonalInformationSection.tsx` JSX render |
| C2 | The section is composed into the page via the `personal-information` registry entry. The page's mapping (`page.tsx`) wraps each registry entry in `<section id="section-{id}" aria-labelledby="section-{id}-heading">` containing the page-owned `<h2>{label}</h2>` and `<p>{description}</p>` and the rendered `<Component profile={profile} />`. The personal-information `<section>` sits FIRST in the section stack (priority 10), immediately below the cards row from PD-877 | `section-registry.ts` `personal-information` entry; `page.tsx` `sections` mapping |
| C3 | The Name row renders `<dt>Name</dt><dd>{value}</dd>` where `{value}` is `firstName + " " + lastName` if `lastName` is present, else just `firstName`. Nickname (when present) is interpolated as `firstName + " " + smartLeftQuote + nickname + smartRightQuote + " " + lastName` (or without trailing lastName if absent), with smart quotes U+201C / U+201D — never the ASCII straight quote `"`. The ARIA label is `Name: {value}` | `PersonalInformationSection.tsx` `resolveName` + Name row render |
| C4 | The Date of birth row branches on `formatDobAbsolute(profile.dob)`. When the formatter returns a non-null string (parsed full ISO), value is the formatted string (e.g. `March 12, 2018`), no micro-line, ARIA is `Date of birth: {value}`. When the formatter returns `null` (unparseable / future-dated / null / undefined dob), value is `—`, micro-line is `Not yet recorded`, ARIA is `Date of birth not yet recorded for {firstName}` | `PersonalInformationSection.tsx` `resolveDob` + DOB row render |
| C5 | The Gender row branches on `profile.gender`. When `profile.gender` is non-null, value is `PERSONAL_INFO_COPY.gender[profile.gender]` (e.g. `Female`, `Male`, `Non-binary`, `Prefer not to say`), no micro-line, ARIA is `Gender: {value}`. When `profile.gender` is `undefined`, value is `—`, micro-line is `Not recorded` (note: NOT `Not yet recorded` — that's the DOB micro-line), ARIA is `Gender not recorded for {firstName}` | `PersonalInformationSection.tsx` `resolveGender` + Gender row render |
| C6 | The Relationship row renders `<dt>Relationship</dt><dd>{profile.relationship}</dd>` verbatim (no transformation, no formatter). ARIA is `Relationship: {value}`. The defensive-empty fallback (`—` + `Not yet recorded`) only fires if `profile.relationship` is empty / nullish (which doesn't happen in production — the wizard guarantees a non-empty relationship for every saved profile) | `PersonalInformationSection.tsx` `resolveRelationship` + Relationship row render |
| C7 | The Optional identifiers row always renders Placeholder: value `—` (U+2014), micro-line `Not yet tracked`, ARIA `Optional identifiers for {firstName} — not yet tracked`. Tap fires `view-identifiers-stub` then reveals the stub message: `Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.` | `PersonalInformationSection.tsx` Optional identifiers row render + `handleStubTap('view-identifiers-stub')` |
| C8 | The placeholder value is the literal em-dash character (U+2014, `—`). NOT `&mdash;` (HTML entity), NOT `--` (ASCII double-hyphen), NOT `…`, NOT `?`, NOT `N/A`, NOT empty | `PERSONAL_INFO_COPY.fields.optionalIdentifiers.placeholderValue`; `PERSONAL_INFO_COPY.defensiveEmpty.value` |
| C9 | The 5 rows render in a fixed DOM order across all breakpoints: Name → Date of birth → Gender → Relationship → Optional identifiers. The order is encoded in JSX source; reordering it requires editing `PersonalInformationSection.tsx` | `PersonalInformationSection.tsx` JSX render order |
| C10 | The section uses no responsive grid — it renders a single vertical column on every breakpoint. Each row is full-width within the `<Card>`. No `sm:` / `md:` / `lg:` Tailwind variants are applied to the `<dl>` or its children that change the layout direction | `PersonalInformationSection.tsx` (no responsive grid classes) |
| C11 | Each read-only row (Name, DOB, Gender, Relationship) renders inside a `<div className="flex flex-col gap-tight border-b border-border/40 py-sm last:border-b-0 last:pb-0 first:pt-0">` with the inner `<dt>` (label) and `<dd>` (value + optional micro-line) stacked vertically. The `aria-label` attribute on the wrapping `<div>` carries the full ARIA template per row | `PersonalInformationSection.tsx` `ReadOnlyFieldRow` component |
| C12 | The Optional identifiers row renders inside a `<button type="button">` wrapping the row content. The button has `min-h-[44px]` (touch-target floor), `focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2` (focus ring), `last:border-b-0 last:pb-0 first:pt-0` (border behaviour), and `text-left` (label / value alignment matches the read-only rows). The `aria-label` carries the full ARIA template; the inner `<dt>` / `<dd>` retain semantic structure | `PersonalInformationSection.tsx` `PlaceholderFieldRow` component |
| C13 | The empty-branch micro-lines are field-specific: DOB empty = `Not yet recorded`; Gender empty = `Not recorded`; Optional identifiers placeholder = `Not yet tracked`. These three micro-line strings are distinct (the wording carries field semantics; replacing all three with a single string would lose the per-field information) | `PERSONAL_INFO_COPY.fields.dob.microLineEmpty`, `.gender.microLineEmpty`, `.optionalIdentifiers.microLine` |
| C14 | The defensive-empty fallback (`PERSONAL_INFO_COPY.defensiveEmpty`) provides `value: "—"` and `microLine: "Not yet recorded"` for the Required-always-Live regime (Name, Relationship). Used only when `firstName` or `relationship` is somehow empty — a defensive guard, not a primary render path | `PERSONAL_INFO_COPY.defensiveEmpty` |
| C15 | The gender display map (`PERSONAL_INFO_COPY.gender`) maps each kebab-case key to its display string: `female -> Female`, `male -> Male`, `non-binary -> Non-binary`, `prefer-not-to-say -> Prefer not to say`. The display strings are sentence-case (the second word in `Prefer not to say` is lowercase per PD-883 §4) | `PERSONAL_INFO_COPY.gender` |
| C16 | The DTO → domain gender bridge: `GENDER_MAP` in `src/lib/mappers/profile.ts` maps each snake_case wire variant to its kebab-case domain variant: `female -> female`, `male -> male`, `non_binary -> non-binary`, `prefer_not_to_say -> prefer-not-to-say`. Two of the four require bridging; the bridge is exhaustive (TypeScript-checked) | `src/lib/mappers/profile.ts` `GENDER_MAP` |
| C17 | The mapper's gender bridge in `toDetailProfile`: `gender: dto.gender ? GENDER_MAP[dto.gender] : undefined`. The conditional collapses `null` to `undefined` so optional property access stays idiomatic on the consumer side | `src/lib/mappers/profile.ts` `toDetailProfile` `gender` line |
| C18 | The DTO schema's `gender` field: `gender: GenderDtoSchema.nullable()` where `GenderDtoSchema = z.enum(['female', 'male', 'non_binary', 'prefer_not_to_say'])`. The schema is nullable (not optional) — wire payloads must include `gender: null` if no gender is set. The fixture seeding follows this contract | `src/lib/dto/profile.ts` `GenderDtoSchema` + `gender` field |
| C19 | The `formatDobAbsolute(dob)` formatter mirrors `formatBornDate` exactly minus the `Born ` prefix: `null` / `undefined` / empty / unparseable / future-dated → `null`; year-only input (length-4 string parsing to `YYYY-01-01`) → `String(year)`; full ISO → `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' }).format(parsed)` | `src/components/profile-detail/format.ts` `formatDobAbsolute` |
| C20 | Tap on the Optional identifiers row fires `handleStubTap('view-identifiers-stub')` which: (a) emits the telemetry breadcrumb via `trackHeroAction('view-identifiers-stub', { profileId, profileType })`, (b) clears any outstanding stub timer (`clearTimeout(stubTimerRef.current)`), (c) sets `activeStub` to `'view-identifiers-stub'`, (d) starts a fresh 6000 ms `setTimeout` that sets `activeStub` back to `null`. The emit happens BEFORE the timer logic | `PersonalInformationSection.tsx` `handleStubTap` |
| C21 | The shared stub-message slot renders as `<div role="status" className="mt-sm rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">{stubMessage}</div>` ONLY when `activeStub === 'view-identifiers-stub'`. The `mt-sm` separates the message from the `<dl>` above. The slot is rendered AFTER the `<dl>`, INSIDE the same `<CardContent>` | `PersonalInformationSection.tsx` stub render |
| C22 | The single-slot rule: only ONE `<div role="status">` exists in the section at any moment. Re-tapping the SAME row mid-window calls `clearTimeout` on the existing timer, sets `activeStub` to the same id (DOM unchanged — React doesn't re-render), and starts a fresh 6000 ms timer | `PersonalInformationSection.tsx` `handleStubTap` (`clearTimeout` always runs first) |
| C23 | On unmount (e.g. navigating away from the profile), the `useEffect` cleanup runs `clearTimeout(stubTimerRef.current)` so no orphan timer fires after the component is gone. The cleanup is dependency-free (`useEffect(..., [])`) so it runs only on unmount, not on every prop change | `PersonalInformationSection.tsx` `useEffect` cleanup |
| C24 | The telemetry breadcrumb shape is `[hero-action] { action: 'view-identifiers-stub', profileId: <segment>, profileType: <kebab-case-domain-enum>, at: <ISO-8601> }`. Same payload shape as PD-873 H16, PD-877 C24 | `hero-telemetry.ts` `trackHeroAction` |
| C25 | The closed enum `PERSONAL_INFO_ACTION_IDS` defines exactly 1 event: `view-identifiers-stub`. The `*-stub` suffix marks events whose tap does NOT navigate (consistent with `view-medications-stub` and `view-providers-stub` from PD-877). The single-event scope reflects the section being read-only at v1 — Section labels for editing land with PD-904 | `hero-telemetry.ts` `PERSONAL_INFO_ACTION_IDS` |
| C26 | The `ProfileDetailActionId` union: `HeroActionId | SummaryCardActionId | PersonalInfoActionId`. The `trackHeroAction` signature accepts the union (no signature change from PD-3267 — the union widening is additive). Same emit-before-side-effect ordering as PD-873 H18 / PD-877 C26 | `hero-telemetry.ts` `ProfileDetailActionId` + `trackHeroAction` signature |
| C27 | The field labels rendered to the user match `PERSONAL_INFO_COPY.fields.<X>.label` exactly: `Name`, `Date of birth`, `Gender`, `Relationship`, `Optional identifiers`. All sentence case (per PD-883 §4), no terminal punctuation, no all-caps (the `text-xs font-semibold uppercase tracking-wider` Tailwind classes apply visual uppercase via CSS `text-transform: uppercase` — the underlying string is sentence case) | `PERSONAL_INFO_COPY.fields.<X>.label` |
| C28 | The ARIA labels rendered for screen readers match `interpolate(PERSONAL_INFO_COPY.fields.<X>.ariaTemplate*, vars)`. Examples for `Sophia` (live-state): `Name: Sophia Williams`, `Date of birth: March 12, 2018`, `Gender: Female`, `Relationship: Daughter`, `Optional identifiers for Sophia — not yet tracked`. Empty-state examples for `Margaret` (DOB null): `Date of birth not yet recorded for Margaret`. For `Liam` (gender null): `Gender not recorded for Liam` | `PERSONAL_INFO_COPY.fields.*.ariaTemplate*` + `interpolate()` |
| C29 | The section component renders ZERO headings of its own. The `<h2>Personal information</h2>` and `<p>Identity, contact details, and demographic information.</p>` come from `page.tsx`'s registry mapping wrapping the `<Component>`. PD-881 verifies the section component doesn't introduce a new `<h1>` / `<h2>` / `<h3>` inside the `<Card>` | `PersonalInformationSection.tsx` (no heading elements); `page.tsx` `sections.map(...)` wrapping |
| C30 | Heading hierarchy on the page: 1× `<h1>` (display name from the hero) + 1× `<h2>` (visually-hidden Profile summary from PD-877) + 4× `<h2>` (one per registry section, including the Personal information one). Total = 6 headings on success. PD-881 doesn't change the count — it verifies the section component contributes ZERO new headings | inherited from PD-868 / PD-873 / PD-877 |
| C31 | Keyboard reachability on the section: Tab order from the end of PD-877's last card (Pending requests) is — into the section's content — exactly ONE focusable element: the Optional identifiers `<button>`. The four read-only rows (Name, DOB, Gender, Relationship) contribute zero focusable elements. After Optional identifiers, focus moves on to the next section's first focusable element | `PersonalInformationSection.tsx` `<button>` (single focusable) |
| C32 | The Optional identifiers `<button>` has a visible focus ring under keyboard focus: `focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2`. Mouse focus does NOT show the ring (`focus:outline-none` plus `focus-visible:` handles the keyboard-vs-mouse distinction per modern browsers' `:focus-visible` semantics) | `PersonalInformationSection.tsx` `PlaceholderFieldRow` className |
| C33 | Touch target on the Optional identifiers `<button>`: `min-h-[44px]`. The natural row height (label + em-dash value + micro-line stack at the spec'd typography sizes) clears 44px easily; the explicit floor catches the regression case | `PersonalInformationSection.tsx` `PlaceholderFieldRow` `min-h-[44px]` |
| C34 | The synthesized profile path: visiting `/family-vault/<random-uuid>` renders the section with: Name = `Newly created profile` (synthesizer's first name; no last name, no nickname); DOB = empty branch (synthesizer's `dob: null`); Gender = empty branch (synthesizer's `gender: null`); Relationship = `Pending details` (synthesizer's relationship); Optional identifiers = placeholder. All empty-state ARIA labels include the first name `Newly created profile` (with space) interpolated correctly | `synthesizeProfileDto`; `resolveDob` / `resolveGender` empty branches; ARIA template interpolation |
| C35 | Reduced-motion respect: under `prefers-reduced-motion: reduce`, the `<button>`'s focus ring transitions are suppressed (the existing primitive's reduce-motion handling, NOT a new branch in the section). The section introduces no new motion of its own. Tapping the Optional identifiers row under reduced-motion must NOT animate any property | inherited from `<Card>` primitive + browser CSS `prefers-reduced-motion` |

### PD-880 parent AC mapping

| PD-880 AC bullet | How this test validates it |
|---|---|
| *"Personal information section visually complete."* | S1 (section render across all shapes) + S2 (per-field-state branches across the 8 fixture shapes) + S3 (gender enum bridge sweep) + S4 (DOB formatter sweep) + S10 (vertical-stack layout sweep) — together verify the surface reads as "finished" without faking data the project doesn't have. |
| *"Section may include: name, date of birth, gender, relationship, and an optional identifiers placeholder."* | S2 (5 rows present per fixture shape) + S3 / S4 / S5 (per-row content) + S7 (Optional identifiers placeholder + tap-stub) — together verify all five rows are present and behave per PD-883 §2. |
| *"Section is accessible across input modalities."* (implicit from PD-851 ADR-6 inheritance) | S11 (heading hierarchy + landmark inventory unchanged) + S12 (keyboard reachability + focus ring) + S13 (screen-reader announcement matrix per AT) + S14 (touch-target audit on Optional identifiers) — together exercise the four AT/input-modality combos. |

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

> **Why iPad portrait + landscape is P0** (asymmetric with PD-877, where the tablet layout was load-bearing): the section renders the same vertical stack on every breakpoint, so portrait vs. landscape doesn't change the layout. PD-881's iPad coverage is for **content reflow within the rows** — long values (e.g. `Newly created profile` for the synthesized path's Name row, or a long full-name like `Hieronymus Bartholomew Witherspoon-Pemberton III`) must wrap cleanly inside the `<dd>` without overflowing the `<Card>`. Verify by setting the viewport to iPad portrait (768×1024) and navigating to a synthesized profile with a long generated id; the Name row's value should wrap inside the row, not push the row's right edge beyond the card.
>
> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-877): the Optional identifiers `<button>` has `min-h-[44px]` plus `text-left` and `w-full` on the wrapping `<button>` element. On a 320px viewport, the row content (label + em-dash + 4-word micro-line) must remain readable without horizontal scroll. The em-dash value at `text-sm font-medium text-muted-foreground` and the micro-line at `text-xs text-foreground-secondary` should never wrap together into a single visual line at 320px width — verify by sweeping the document at 320px and inspecting the row's computed width / height.
>
> **Why Edge is P0 alongside Chrome on Windows** (consistency with PD-873 / PD-877): Edge ships with the same Chromium engine but its em-dash rendering at the `text-muted-foreground` colour stop can differ subtly from Chrome's at sub-pixel precision. The Optional identifiers row's `—` (U+2014) at `text-sm font-medium text-muted-foreground` should look identical across both browsers; a font-fallback regression that renders the em-dash as a thin hyphen-width glyph is a Severity Medium finding.
>
> **Why Firefox is P1 not P0** (asymmetric with PD-873 / PD-877): there's no URL-encoding contract on this surface (no navigating elements). Firefox's load is one tester per OS to confirm the smart-quote pair (`\u201C` `\u201D`) renders correctly in the Name row when a nickname is present (Firefox's font fallback for typographic quotes can differ from Chromium's on Windows builds without ClearType-friendly fonts).

### Assistive-tech matrix (the screen-reader test-of-record — see S13)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The gender enum bridge is the load-bearing correctness test for this ticket** (no analog in any prior PD-851 surface). Three layers must agree: DTO snake_case (`prefer_not_to_say`), domain kebab-case (`prefer-not-to-say`), and display string (`Prefer not to say`). The fixture matrix exercises all four variants once each. The riskiest variant is `prefer_not_to_say` because both word-separators (snake → kebab) and word casing (kebab → display) change. Verify the rendered Gender row on `uncle-robert` is exactly `Prefer not to say` — NOT `Prefer Not To Say`, NOT `prefer-not-to-say`, NOT `prefer not to say` (no leading capital).

- **The Optional identifiers tap-stub mechanic** is the only interactive element on the surface and the most fragile interaction guarantee. Tap the row, observe the message appear directly below the `<dl>`. Wait 6 seconds — the message must auto-dismiss. Re-tap during the visible window — the timer resets (the message stays visible for a fresh 6 s, not vanish at the original 6-s mark). Navigate away within 3 seconds — return after 10 s — the message must NOT be visible (cleanup ran on unmount). Any of these mechanics breaking is at least Severity Medium.

- **DOB formatter parity with `formatBornDate`** is the secondary correctness test. The two formatters must agree on what counts as a renderable DOB: same parse-failure → null path, same future-dated → null path, same year-only fallback path. The only difference is the `Born ` prefix. Run the DevTools probe in §3.5 to verify both formatters return the same `null` / non-null answer for the same input across all 6 edge cases.

- **The empty-branch ARIA labels** must include the first name (interpolated). On `margaret` (DOB null), the DOB row's `aria-label` must be `Date of birth not yet recorded for Margaret` — NOT `Date of birth not yet recorded for {firstName}` (literal placeholder), NOT `Date of birth not yet recorded` (missing first name). On `baby-liam` (gender null), the Gender row's `aria-label` must be `Gender not recorded for Liam` — same parity check.

- **The micro-line wording differs between DOB and Gender** (PD-883 §3.1.b). DOB empty-state micro-line is `Not yet recorded` (the `yet` reflects "we expect this eventually"). Gender empty-state micro-line is `Not recorded` (no `yet` — gender is a one-time-set field, not a thing that accrues). A regression that uses the same string for both fields is Severity Medium — the wording carries field semantics.

- **The defensive-empty fallback for Required-always-Live fields** (Name, Relationship) is unreachable via fixtures. PD-881 verifies it via React DevTools state manipulation — pause execution, mutate the prop, resume, observe the defensive render. If the resolver throws an exception or renders `undefined` literally, that's a Severity High regression — defensive guards exist precisely to prevent the page from crashing on partial data.

- **Smart-quote rendering for the nickname** (PD-870 §5.1 inheritance). None of the seeded fixtures have a `nickname` field — PD-881 verifies the smart-quote rendering by mutating the React state. Set `profile.nickname` to `"Sophie"` on the `sophia` fixture via React DevTools; the Name row should render `Sophia "Sophie" Williams` — using U+201C and U+201D, NOT the ASCII straight quote. Verify by inspecting the text node's character codes.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings` → 6 on success (PD-877's contract; PD-881 doesn't change it). Filter by `Buttons` → 1 from the section (Optional identifiers — the only interactive element) plus 2 from PD-877's stub cards plus the hero's buttons. Filter by `Form fields` → 0 (the section is read-only; `<dl>` / `<dt>` / `<dd>` are not form controls).

- **VoiceOver iOS rotor → Form Controls**: should list the Optional identifiers button as a `button`. The four read-only rows are NOT in the form controls list (they're not form controls). Rotor → Headings: should list the page-owned `Personal information` h2 (and the other 5 from PD-877). The visually-hidden Profile summary h2 from PD-877 is also in the list — verify the count matches PD-877's contract of 6.

- **TalkBack DOM-order traversal across the section**: swiping right from the page-level `<h2>Personal information</h2>` heading lands on the Name row's `aria-label` text (since the row's `<div>` has an `aria-label`, TalkBack reads the label as a single chunk rather than walking the `<dt>` and `<dd>` separately). Swipe right again → DOB row. Swipe right → Gender row. Swipe right → Relationship row. Swipe right → Optional identifiers row (announced as a button). If TalkBack reads the `<dt>` and `<dd>` separately (e.g. announces `Name` then `Sophia Williams` as two chunks), that's expected behaviour for definition lists in some TalkBack versions — verify by sampling on at least two Android versions.

- **Microcopy parity sweep across the rendered DOM** (PD-883 Appendix A is the truth). Open `/family-vault/sophia` and run the DevTools console probe (provided in §3.5). Every label, value, micro-line, and ARIA label must match the constant exactly. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-881 catches it on the test pass.

- **Em-dash rendering across the font stack**: open DevTools and inspect the text node of the Optional identifiers row's value. The character should be U+2014 (em-dash). On a font that doesn't ship a glyph for U+2014, the browser may render a fallback hyphen `-` or the `.notdef` square. PD-881 verifies the rendered character via the Chrome DevTools "Computed" tab → `font-family` — confirm the resolved family includes a known em-dash-supporting font (typically the system default sans). On Android Chrome, Roboto handles em-dash correctly; on iOS Safari, San Francisco does. If the em-dash renders as a square or thin hyphen, log as Severity Low (polish issue — won't block ship but should be addressed in a font-stack ticket).

- **Smart-quote rendering for the nickname**: similar to em-dash above but for U+201C / U+201D. Sampling: mutate the `sophia` fixture's `nickname` to `"Sophie"` via React DevTools, verify the rendered text node uses U+201C `\u201C` for the left quote and U+201D `\u201D` for the right quote — NOT the ASCII straight quote `"`. A font that lacks smart-quote glyphs is rare on modern OSes but possible on stripped-down enterprise Windows builds; if the glyphs render as the `.notdef` square, log as Severity Low.

- **Reduced-motion baseline**: the section has no transitions of its own (the only animated property is the `<button>`'s `focus-visible:ring` which inherits browser-level focus-ring transition handling). Under `prefers-reduced-motion: reduce`, hovering the Optional identifiers `<button>` and tabbing into it must NOT show any easing curve on the focus ring or the message slot's appearance.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-881 is mock-mode-only; the real-backend QA pass lands when the backend lands.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the per-shape URLs in §3.4. Because S15 tests the wizard → Success → primary CTA → section round-trip, also walk the wizard once per session to refresh the synthesized-profile path.
- For the gender enum bridge sweep (S3), the seeded `gender` values are fixed per the Appendix B coverage matrix. Testers don't need to mutate fixtures — visiting each canonical seed exercises the corresponding enum variant.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-883 microcopy spec + the PD-867 implementation reference + PD-877 (the sibling QA plan, for cross-reference on telemetry / accessibility patterns).
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the telemetry breadcrumb verification (S6), the banned-strings sweep (S15), the heading/landmark verification (S11, S12), the gender-enum bridge inspection (S3), and the DOB formatter probe (S4).
- React DevTools browser extension installed — required for inspecting `<PersonalInformationSection>` state (`activeStub`, `stubTimerRef.current`) and confirming the per-row resolution functions branch correctly per fixture, AND for the defensive-empty fallback verification (S2 part-c).
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the smart-quote glyph parity check (S15 nickname leg).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — refreshed for PD-881

Eight named ID shapes that together exercise every documented field-state branch (PD-883 §2 + §3), every gender enum variant (PD-882 + PD-883 §2.3), every DOB formatter input class (full-ISO live, null), every empty-state micro-line, and the synthesized-fallback path. Each shape is a URL to navigate to; the tester confirms the rendered surface matches the expected description, then runs the relevant scenarios with that shape.

| # | Shape name | URL | DOB state | Gender state | Notes |
|---|---|---|---|---|---|
| **A** | Self minimal — neither | `/family-vault/self` | **Empty** (`dob: null` → `—` + `Not yet recorded`) | **Empty** (`gender: null` → `—` + `Not recorded`) | Telemetry `profileType: "self"`. Critical for verifying both empty branches together (DOB + Gender). |
| **B** | Daughter — populated, child, female | `/family-vault/sophia` | **Live** (`2018-03-12` → `March 12, 2018`) | **Live** `female` → `Female` | Telemetry `profileType: "child"`. The "happy path" fixture for live rows across the QA pass. |
| **C** | Spouse — populated, male | `/family-vault/james` | **Live** (`1981-05-22` → `May 22, 1981`) | **Live** `male` → `Male` | Telemetry `profileType: "spouse"`. Verifies male variant + a different DOB month. |
| **D** | Mother — care-managed, female, DOB null | `/family-vault/margaret` | **Empty** (`dob: null` → `—` + `Not yet recorded`) | **Live** `female` → `Female` | Telemetry `profileType: "care-managed"` (kebab-case domain enum, NOT `care_managed` wire enum — same parity check as PD-877 S2). Critical for the DOB-empty + Gender-live combination. |
| **E** | Newly-created baby — both empty | `/family-vault/baby-liam` | **Live** (`2025-09-12` → `September 12, 2025`) | **Empty** (`gender: null` → `—` + `Not recorded`) | Telemetry `profileType: "child"`. Critical for the DOB-live + Gender-empty combination + the gender-empty micro-line wording check (`Not recorded`, not `Not yet recorded`). |
| **F** | Uncle — DOB-only, prefer-not-to-say | `/family-vault/uncle-robert` | **Live** (`1958-11-07` → `November 7, 1958`) | **Live** `prefer_not_to_say` → `Prefer not to say` | Telemetry `profileType: "dependent"`. **Critical:** the only fixture that exercises the `prefer-not-to-say` enum variant and the snake-to-kebab bridge across both word separators. |
| **G** | Synthesized — wizard-style UUID | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | **Empty** (synthesizer's `dob: null` → `—`) | **Empty** (synthesizer's `gender: null` → `—`) | Telemetry `profileType: "dependent"`. First-name `Newly created profile` (with space) interpolated into all empty-state ARIA labels correctly. |
| **H** | Child Ethan — non-binary | `/family-vault/son-ethan` | **Live** (`2014-08-22` → `August 22, 2014`) | **Live** `non_binary` → `Non-binary` | Telemetry `profileType: "child"`. **Critical:** the only fixture that exercises the `non-binary` enum variant and the snake-to-kebab bridge across one word separator. |

Shapes **A**, **B**, **D**, **E**, **F**, **H** are P0 (must walk on every P0 device — they cover both DOB branches × both Gender branches AND the two non-trivial gender variants `non-binary` and `prefer-not-to-say` that exercise the bridge). Shape **G** is P0 for the synthesized-fallback branch parity. Shape **C** is P1 (walk on at least one device per OS — it's the only `male` variant fixture but otherwise duplicates the live-live combination already covered by B and H).

**Why these eight shapes:**
- Shapes **A** through **F** plus **H** are the seven canonical seeded fixtures.
- Shape **G** covers the synthesized fallback — the wizard's destination, the most common production path for first-time arrivals.
- Coverage of the per-field × per-state matrix:
  - DOB: Live in 5 shapes (B, C, E, F, H); Empty in 3 shapes (A, D, G).
  - Gender: Live `female` in 2 shapes (B, D); Live `male` in 1 shape (C); Live `non-binary` in 1 shape (H); Live `prefer-not-to-say` in 1 shape (F); Empty in 3 shapes (A, E, G).
  - Name: Live with last name in 7 shapes (B, C, D, E, F, H + G's `Newly created profile` is treated as a single first name); Live first-name-only in 1 shape (A — `You`, no last name).
  - Relationship: Live in all 8 shapes (Required-always-Live regime — the wizard guarantees non-empty).
  - Optional identifiers: Placeholder in all 8 shapes.

**Coverage gap to call out:** the `nickname` field is `null` in every seeded fixture, so the smart-quote rendering path in `resolveName` is NOT exercised by the matrix. To verify the smart-quote path, the tester mutates the `sophia` fixture's `nickname` to `"Sophie"` via React DevTools — see S15 nickname leg. PD-881 does NOT propose adding a `nickname` field to the seeded fixtures (would change the canonical-fixture surface and ripple into PD-873 / PD-877).

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the personal-information section should show, in DOM order: `<section id="section-personal-information" aria-labelledby="section-personal-information-heading">` (page-owned wrapper) → `<h2 id="section-personal-information-heading">Personal information</h2>` → `<p>Identity, contact details, and demographic information.</p>` → `<div className="glass rounded-card shadow-sm">` (the `<Card>`) → `<div className="p-md">` (the `<CardContent>`) → `<dl className="m-0 flex flex-col">` containing 5 child elements (4 `<div>` for Name / DOB / Gender / Relationship, 1 `<button>` for Optional identifiers, each with the inner `<dt>` / `<dd>` structure); plus an optional `<div role="status">` (the shared stub message slot, only when `activeStub === 'view-identifiers-stub'`) rendered as a sibling of the `<dl>`, after it, inside the same `<CardContent>`.
- **Chrome DevTools → Accessibility pane:** for the active section on shape **B**, the Accessibility tree should show: `region: Personal information` (the page-owned `<section>` — already counted in PD-868's section-region inventory), and inside it `heading: Personal information (level 2)` (the page-owned `<h2>`), then inside the `<Card>` no further landmarks (the `<dl>` is not a landmark, the rows are not landmarks). The Optional identifiers `<button>`'s accessible-name should read `Optional identifiers for Sophia — not yet tracked`. The four read-only rows have `aria-label` carrying the full ARIA template (e.g. `Name: Sophia Williams`, `Date of birth: March 12, 2018`, `Gender: Female`, `Relationship: Daughter`).
- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-881 contributes ZERO new landmarks beyond what PD-868 + PD-873 + PD-877 require. Total landmarks on success: 7 (`main`, `nav: Breadcrumb`, `region: Sophia Williams` from the hero, `region: Profile summary` from PD-877, and 4× `region: <section label>` from the section stack — including `region: Personal information` already counted). The verification: count the landmarks; if the count is 8, a new landmark has crept into the section component (Severity High); if it's 6, the section's outer `<section>` lost its `aria-labelledby` (Severity High).
- **Chrome DevTools → Console — JS probe for personal-info-surface state:**
  ```javascript
  // Run on /family-vault/sophia. Adapt for other shapes.
  const section = document.querySelector('section[id="section-personal-information"]');
  console.assert(section, 'personal-info section landmark missing');

  // Page-owned h2 — exists, visible
  const h2 = section.querySelector('h2#section-personal-information-heading');
  console.assert(h2, 'personal-info <h2> missing');
  console.assert(h2.textContent === 'Personal information', `h2 text mismatch — got "${h2.textContent}"`);

  // Card + dl + 5 rows
  const card = section.querySelector('div.glass.rounded-card');
  console.assert(card, 'personal-info Card missing');
  const dl = card.querySelector('dl');
  console.assert(dl, 'personal-info <dl> missing');
  console.assert(dl.children.length === 5, `personal-info row count regression — got ${dl.children.length}`);

  // Row order: Name, DOB, Gender, Relationship, Optional identifiers
  const labels = Array.from(dl.children).map(row => row.querySelector('dt')?.textContent.trim());
  console.assert(
    JSON.stringify(labels) === JSON.stringify([
      'Name', 'Date of birth', 'Gender', 'Relationship', 'Optional identifiers'
    ]),
    `personal-info row order regression — got ${JSON.stringify(labels)}`
  );

  // Name row on Sophia: live (firstName + lastName)
  const nameRow = dl.children[0];
  console.assert(nameRow.tagName === 'DIV', 'Name row not <div> — should be read-only');
  console.assert(nameRow.textContent.includes('Sophia Williams'), 'Name value missing');
  console.assert(
    nameRow.getAttribute('aria-label') === 'Name: Sophia Williams',
    `Name ARIA mismatch — got "${nameRow.getAttribute('aria-label')}"`
  );

  // DOB row on Sophia: live (March 12, 2018)
  const dobRow = dl.children[1];
  console.assert(dobRow.textContent.includes('March 12, 2018'), 'DOB value missing');
  console.assert(
    dobRow.getAttribute('aria-label') === 'Date of birth: March 12, 2018',
    `DOB ARIA mismatch — got "${dobRow.getAttribute('aria-label')}"`
  );

  // Gender row on Sophia: live (Female)
  const genderRow = dl.children[2];
  console.assert(genderRow.textContent.includes('Female'), 'Gender value missing');
  console.assert(
    genderRow.getAttribute('aria-label') === 'Gender: Female',
    `Gender ARIA mismatch — got "${genderRow.getAttribute('aria-label')}"`
  );

  // Relationship row on Sophia: live (Daughter)
  const relRow = dl.children[3];
  console.assert(relRow.textContent.includes('Daughter'), 'Relationship value missing');
  console.assert(
    relRow.getAttribute('aria-label') === 'Relationship: Daughter',
    `Relationship ARIA mismatch — got "${relRow.getAttribute('aria-label')}"`
  );

  // Optional identifiers row: <button>, em-dash, Not yet tracked
  const identifiersRow = dl.children[4];
  console.assert(identifiersRow.tagName === 'BUTTON', 'Optional identifiers not <button>');
  console.assert(identifiersRow.textContent.includes('\u2014'), 'em-dash U+2014 missing on Optional identifiers');
  console.assert(identifiersRow.textContent.includes('Not yet tracked'), 'Optional identifiers micro-line missing');
  console.assert(
    identifiersRow.getAttribute('aria-label') === 'Optional identifiers for Sophia — not yet tracked',
    `Optional identifiers ARIA mismatch — got "${identifiersRow.getAttribute('aria-label')}"`
  );

  // Banned strings sweep
  const text = section.innerText;
  ['Coming soon', 'Loading\u2026', '?', 'N/A', 'null', 'undefined', '{firstName}', 'female', 'male', 'non-binary', 'prefer-not-to-say', 'non_binary', 'prefer_not_to_say'].forEach(s => {
    // The kebab/snake variants would be a leak from the bridge; the lowercase female/male/etc. would mean the display map didn't fire
    if (['female', 'male', 'non-binary', 'prefer-not-to-say', 'non_binary', 'prefer_not_to_say'].includes(s)) {
      // Allowed if it's part of a longer word like "non-binary" inside ARIA — we test the visible value only
      return;
    }
    console.assert(!text.includes(s), `BANNED: "${s}"`);
  });
  console.assert(!text.includes('!'), 'BANNED: exclamation in personal-info');

  // Verify gender visible value on Sophia is "Female" (capitalised, display-mapped)
  console.assert(
    !genderRow.querySelector('dd').textContent.match(/^female$/),
    'Gender visible value rendered as lowercase "female" — display map bypassed'
  );
  console.assert(
    !genderRow.querySelector('dd').textContent.match(/^non[_-]binary$/i),
    'Gender visible value rendered as kebab/snake "non-binary" / "non_binary" — display map bypassed'
  );
  ```
- **DOB formatter probe** (run in DevTools console on any profile detail page; the module is loaded as part of the page bundle):
  ```javascript
  // No formal export — call the function via the React component's seam.
  // For ad-hoc verification, inline-replicate the formatter logic from format.ts:
  const FORMATTER = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
  const probe = (dob) => {
    if (!dob) return null;
    const parsed = new Date(dob);
    if (Number.isNaN(parsed.getTime())) return null;
    if (parsed.getTime() > Date.now()) return null;
    if (dob.length === 4 && parsed.getUTCMonth() === 0 && parsed.getUTCDate() === 1) {
      return String(parsed.getUTCFullYear());
    }
    return FORMATTER.format(parsed);
  };
  // Edge cases to verify against the rendered DOB row:
  // probe(null)            -> null  (DOB row should render —)
  // probe(undefined)       -> null
  // probe('')              -> null
  // probe('not-a-date')    -> null
  // probe('2099-01-01')    -> null  (future-dated)
  // probe('1984')          -> '1984'  (year-only fallback)
  // probe('1984-03-14')    -> 'March 14, 1984'
  // probe('2018-03-12')    -> 'March 12, 2018'  (sophia)
  // probe('1981-05-22')    -> 'May 22, 1981'    (james)
  // probe('1958-11-07')    -> 'November 7, 1958' (uncle-robert)
  ```
- **NVDA elements list (`NVDA + F7`):** filter by `Headings` → 6 on success (PD-877's contract; PD-881 doesn't change it). Filter by `Buttons` → 1 from this section (Optional identifiers). The total page button count is the sum of: 5 from the hero (4 Quick Actions + 1 Edit profile stub) + 2 from PD-877's stub cards + 1 from PD-881 + any others on the page. Filter by `Form fields` → 0 from this section.
- **VoiceOver rotor (Ctrl+Option+U → Form Controls):** macOS / iOS — should list 1 button from this section (Optional identifiers). Rotor → Headings: 6 on success, including the page-owned `Personal information` h2.
- **Firefox DevTools → Inspector → Check for Issues:** run on success with shape **B**. Should report zero contrast issues for the section. The `text-foreground` value text on the default card background should pass WCAG 1.4.3 AA at the 14px text size. The `text-muted-foreground` empty-branch value (`—` em-dash) on the default card background is the contrast risk — verify the computed colour stop pair clears AA at the 14px text size.
- **React DevTools (Components tab):** select `<PersonalInformationSection>`. Verify the `profile` prop matches the URL segment's seeded fixture. Inspect the `useState` for `activeStub` — initially `null`. Inspect the `useRef` for `stubTimerRef` — initially `{ current: null }`. After tapping Optional identifiers: `activeStub` should be `'view-identifiers-stub'` and `stubTimerRef.current` should be a `Timeout` object. After 6 seconds: `activeStub` should be back to `null` and `stubTimerRef.current` should still hold the timer reference (the `setActiveStub(null)` callback fires, but the ref isn't cleared — this is by design, since the next tap will `clearTimeout` it).

---

## 4. Test scenarios

All scenarios begin at `/family-vault` (the family-vault grid page) unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Section render across all shapes (C1, C2, C9, C29) — **structural parity test**

For each P0 device, walk shapes **A**, **B**, **D**, **E**, **F**, **G**, **H**:

1. Navigate from `/family-vault` to the shape's URL (via direct URL bar entry).
2. Wait for the section to paint.
3. Inspect the rendered personal-information section via DevTools Elements panel.

**Must hold:**
- The section sits inside the parent shell's section column, beneath the cards row from PD-877. The wrapping `<section id="section-personal-information">` renders the page-owned `<h2>Personal information</h2>` and `<p>Identity, contact details, and demographic information.</p>`, then the `<Card>` containing the section component.
- The section component renders: `<Card>` → `<CardContent>` → `<dl className="m-0 flex flex-col">` containing exactly 5 children, in fixed DOM order: Name → Date of birth → Gender → Relationship → Optional identifiers.
- The first 4 children are `<div>` elements (read-only rows); the 5th is a `<button type="button">` element (Optional identifiers — interactive).
- Each row contains an inner `<dt>` (label) and `<dd>` (value + optional micro-line) with the labels matching the spec.
- The optional `<div role="status">` is NOT in the DOM at initial render (no `activeStub` yet).
- The section component renders ZERO headings of its own (no `<h1>` / `<h2>` / `<h3>` inside the `<Card>`).

**Severity High findings:**
- Wrong row order (e.g. Gender in position 1) — JSX render order is wrong.
- Two `<dl>` elements inside the section — semantic structure mistake.
- The section is missing entirely on the synthesized profile (shape **G**) — the section-registry composition didn't propagate to the fallback path.
- The section component renders an `<h2>` of its own (would push the heading count to 7) — duplicate heading regression.
- The Optional identifiers row is rendered as a `<div>` instead of a `<button>` — the tap-stub mechanic won't fire.

### S2 — Per-field-state branches across all 8 fixture shapes (C3, C4, C5, C6, C7) — **state parity test of record**

For each P0 device, walk all 8 shapes (A–H, including the P1 ones for at least one device per OS):

1. Navigate to the shape's URL.
2. For each of the 5 rows, inspect the rendered value, micro-line (if present), and ARIA label.
3. Compare against Appendix A.

**Must hold:**

| Row | Shape A `self` | Shape B `sophia` | Shape D `margaret` | Shape E `baby-liam` | Shape G synthesized |
|---|---|---|---|---|---|
| Name value | `You` | `Sophia Williams` | `Margaret Davis` | `Liam Williams` | `Newly created profile` |
| Name ARIA | `Name: You` | `Name: Sophia Williams` | `Name: Margaret Davis` | `Name: Liam Williams` | `Name: Newly created profile` |
| DOB value | `—` | `March 12, 2018` | `—` | `September 12, 2025` | `—` |
| DOB micro-line | `Not yet recorded` | (none) | `Not yet recorded` | (none) | `Not yet recorded` |
| DOB ARIA | `Date of birth not yet recorded for You` | `Date of birth: March 12, 2018` | `Date of birth not yet recorded for Margaret` | `Date of birth: September 12, 2025` | `Date of birth not yet recorded for Newly created profile` |
| Gender value | `—` | `Female` | `Female` | `—` | `—` |
| Gender micro-line | `Not recorded` | (none) | (none) | `Not recorded` | `Not recorded` |
| Gender ARIA | `Gender not recorded for You` | `Gender: Female` | `Gender: Female` | `Gender not recorded for Liam` | `Gender not recorded for Newly created profile` |
| Relationship value | `Primary account` | `Daughter` | `Mother` | `Son` | `Pending details` |
| Relationship ARIA | `Relationship: Primary account` | `Relationship: Daughter` | `Relationship: Mother` | `Relationship: Son` | `Relationship: Pending details` |
| Optional identifiers value | `—` | `—` | `—` | `—` | `—` |
| Optional identifiers micro-line | `Not yet tracked` | `Not yet tracked` | `Not yet tracked` | `Not yet tracked` | `Not yet tracked` |
| Optional identifiers ARIA | `Optional identifiers for You — not yet tracked` | `Optional identifiers for Sophia — not yet tracked` | `Optional identifiers for Margaret — not yet tracked` | `Optional identifiers for Liam — not yet tracked` | `Optional identifiers for Newly created profile — not yet tracked` |

Plus shapes **C** (`james`: DOB `May 22, 1981`, Gender `Male`), **F** (`uncle-robert`: DOB `November 7, 1958`, Gender `Prefer not to say`), **H** (`son-ethan`: DOB `August 22, 2014`, Gender `Non-binary`).

- DOB-empty branches must render the em-dash value AND the `Not yet recorded` micro-line (both, not just one).
- Gender-empty branches must render the em-dash value AND the `Not recorded` micro-line (note: NOT `Not yet recorded` — the wording is different from DOB).
- Optional identifiers must always render Placeholder (em-dash + `Not yet tracked`) — never branch into Live or Empty.
- Empty-state ARIA labels include the profile's first name (interpolated, NOT the literal `{firstName}`).
- Live-state ARIA labels include the rendered value (interpolated, NOT the literal `{value}`).

**Severity High findings:**
- DOB on shape **A** renders `—` but no micro-line — the empty-branch micro-line wiring is broken.
- DOB on shape **B** renders `—` (instead of `March 12, 2018`) — the formatter is failing OR the empty branch is being taken when it shouldn't.
- Gender on shape **B** renders `Female` but the ARIA label says `Gender not recorded for Sophia` — the live-branch ARIA template is missing.
- Gender on shape **A** has micro-line `Not yet recorded` (DOB's wording) — wrong micro-line copy; cross-reference Appendix A.
- Any placeholder value renders `--` (ASCII), `?`, `N/A`, `null`, or empty — wrong placeholder character (regresses C8).
- ARIA label contains the literal `{firstName}` (not interpolated) — `interpolate(...)` was bypassed.
- Optional identifiers on any shape doesn't render `Not yet tracked` — wrong micro-line copy.

**Severity Medium findings:**
- ARIA label for shape **G** uses a partial first name (e.g. `Date of birth not yet recorded for Newly` instead of `Date of birth not yet recorded for Newly created profile`) — the synthesizer's first name with spaces is being truncated.

### S3 — Gender enum bridge sweep (C5, C15, C16, C17, C18) — **gender bridge AC test of record**

For each P0 device, walk shapes **B** (female), **C** (male), **F** (prefer-not-to-say), **H** (non-binary):

1. Navigate to the shape's URL.
2. Inspect the rendered Gender row's `<dd>` text node value.
3. Verify the displayed string matches the expected display variant exactly (capitalisation, hyphenation).
4. Open React DevTools → Components → `<PersonalInformationSection>` → inspect the `profile.gender` prop value.
5. Verify the prop value is the kebab-case domain variant (NOT the snake_case wire variant).

**Must hold:**

| Shape | URL | `profile.gender` (domain) | Visible value |
|---|---|---|---|
| **B** `sophia` | `/family-vault/sophia` | `'female'` | `Female` |
| **C** `james` | `/family-vault/james` | `'male'` | `Male` |
| **F** `uncle-robert` | `/family-vault/uncle-robert` | `'prefer-not-to-say'` | `Prefer not to say` |
| **H** `son-ethan` | `/family-vault/son-ethan` | `'non-binary'` | `Non-binary` |

- The `profile.gender` value in React DevTools is kebab-case (verifies the mapper bridge ran).
- The visible value matches the display map's exact string (verifies the display map lookup ran).
- The DOM text node character codes match the expected glyphs (no Unicode normalisation surprises).

**Severity High findings:**
- Visible value on shape **F** is `prefer-not-to-say` (kebab-case rendered to user) — the display map lookup didn't fire.
- Visible value on shape **F** is `prefer_not_to_say` (snake_case rendered to user) — the bridge in the mapper didn't fire.
- Visible value on shape **F** is `Prefer Not To Say` (title case) — the display map's value is title-cased instead of sentence case.
- Visible value on shape **H** is `Nonbinary` (no hyphen) — the display map's value is missing the hyphen.
- React DevTools shows `profile.gender === 'prefer_not_to_say'` (snake_case in domain) — the mapper's `GENDER_MAP` lookup is broken.
- Visible value on shape **B** is `Male` (wrong variant's display string) — the map keys are mis-wired.

**Severity Medium findings:**
- Visible value on shape **B** is `female` (lowercase, missing capital) — the display map's value is missing the leading capital.

### S4 — DOB formatter parity sweep (C4, C19) — **DOB AC test**

For each P0 device, walk shapes with full-ISO DOB (`B`, `C`, `E`, `F`, `H`) and shapes with null DOB (`A`, `D`, `G`):

1. Navigate to the shape's URL.
2. Inspect the rendered DOB row's `<dd>` text node value.
3. For full-ISO shapes: verify the displayed string matches the expected `Month Day, Year` format with no `Born ` prefix.
4. For null-DOB shapes: verify the displayed value is the em-dash + the `Not yet recorded` micro-line.
5. Open DevTools console and run the DOB formatter probe in §3.5.
6. Verify each edge case returns the expected output.

**Must hold:**

| Shape | URL | `profile.dob` | Visible DOB value |
|---|---|---|---|
| **A** `self` | `/family-vault/self` | `null` (→ `undefined` after mapper) | `—` + micro-line `Not yet recorded` |
| **B** `sophia` | `/family-vault/sophia` | `'2018-03-12'` | `March 12, 2018` |
| **C** `james` | `/family-vault/james` | `'1981-05-22'` | `May 22, 1981` |
| **D** `margaret` | `/family-vault/margaret` | `null` | `—` + micro-line `Not yet recorded` |
| **E** `baby-liam` | `/family-vault/baby-liam` | `'2025-09-12'` | `September 12, 2025` |
| **F** `uncle-robert` | `/family-vault/uncle-robert` | `'1958-11-07'` | `November 7, 1958` |
| **G** synthesized | `/family-vault/<uuid>` | `null` | `—` + micro-line `Not yet recorded` |
| **H** `son-ethan` | `/family-vault/son-ethan` | `'2014-08-22'` | `August 22, 2014` |

- The rendered DOB on full-ISO fixtures must NOT include the `Born ` prefix (this is `formatDobAbsolute`, not `formatBornDate` — the prefix is the only difference between the two formatters).
- The rendered date format is `Month Day, Year` with the month spelled out (e.g. `March`, NOT `Mar` or `03`).
- The probe's edge cases all return the expected output: `null` / `undefined` / empty / unparseable / future-dated → `null`; year-only fallback (e.g. `'1984'`) → `'1984'`; full ISO → the formatted string.
- Setting the OS timezone to UTC-12 or UTC+14 and reloading shape **B** does NOT shift the rendered date (still `March 12, 2018`).

**Severity High findings:**
- DOB row on shape **B** renders `Born March 12, 2018` (with `Born ` prefix) — the wrong formatter is being called.
- DOB row on shape **B** renders `12 March 2018` or `2018-03-12` — the formatter's `Intl.DateTimeFormat` config is wrong (locale or component selection).
- DOB row on shape **B** renders `March 11, 2018` after setting OS timezone to UTC-12 — the formatter's `timeZone: 'UTC'` pin is missing.
- DOB row on a null-DOB shape (e.g. **A**) renders `January 1, 1970` (the JavaScript epoch) — the formatter is being called with `null` and producing a stale result.

**Severity Medium findings:**
- DOB row on shape **B** renders `March 12 2018` (missing the comma) — the formatter's `day: 'numeric'` config is producing the wrong separator.

### S5 — Optional identifiers tap-stub mechanic (C7, C12, C20, C21) — **interaction AC test**

For each P0 device, on shape **B** (`/family-vault/sophia`):

1. Open DevTools → Console panel (so console output is visible).
2. Tap the Optional identifiers row.
3. Observe: a `<div role="status">` appears immediately below the `<dl>`, containing the stub message text.
4. Observe: the console shows a `[hero-action]` breadcrumb with the expected payload shape.
5. Wait 6 seconds.
6. Observe: the `<div role="status">` disappears from the DOM.
7. Tap the Optional identifiers row again, wait 3 seconds, tap it once more.
8. Observe: the message remains visible for a fresh 6 seconds from the second tap (NOT vanish at the original 6-s mark from the first tap of the second sequence).

**Must hold:**
- The `<div role="status">` element is a child of the `<CardContent>`, rendered as a sibling of the `<dl>`, AFTER it in DOM order.
- The stub message text matches `interpolate(PERSONAL_INFO_COPY.fields.optionalIdentifiers.stubMessage, { firstName: 'Sophia' })`: `Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. Sophia's identifiers aren't tracked yet.`
- The console breadcrumb shape: `[hero-action] { action: 'view-identifiers-stub', profileId: 'sophia', profileType: 'child', at: '...' }` (where `at` is an ISO-8601 timestamp).
- After 6 seconds, the `<div role="status">` is removed from the DOM (auto-dismissal).
- Re-tapping during the visible window resets the timer cleanly — the message extends for a fresh 6 seconds, not vanish at the original 6-s mark.
- The `<button>`'s `aria-label` (`Optional identifiers for Sophia — not yet tracked`) is read by screen readers when the tap fires — the message is also announced via the `role="status"` live region.

**Severity High findings:**
- Tap doesn't render any message — the stub mechanic isn't wired.
- Tap renders a different stub message (e.g. PD-877's medications message) — wrong message wired (handler swap regression).
- Tap renders the message but no console breadcrumb appears — the telemetry call is missing.
- Tap renders a message that doesn't auto-dismiss after 6 seconds — the timer isn't being set.
- Tap renders the message but it dismisses after 1–2 seconds — the timer duration constant is wrong.
- Two `<div role="status">` elements appear simultaneously after re-tapping — the single-slot rule (C22) is violated.

**Severity Medium findings:**
- Re-tap during the visible window doesn't reset the timer — the message vanishes at the original 6-s mark from the first tap.
- The console breadcrumb's `profileType` is `child` (correct) but with a different casing or the snake_case `child` (still correct because `child` doesn't have a snake → kebab divergence) — verify by comparing to PD-873 H16's payload shape.

### S6 — Stub cleanup on unmount (C23) — **timer leak guard**

For each P0 device, on shape **B**:

1. Tap the Optional identifiers row, observe the message appear.
2. Within 3 seconds, navigate away (tap the breadcrumb's `Family Vault` link OR the browser back button).
3. Wait 10 seconds (well past the original 6-s timer).
4. Navigate back to `/family-vault/sophia` (forward button OR re-click the profile in the grid).
5. Observe: the section renders fresh, with NO stub message visible.

**Must hold:**
- The stub message does NOT appear on the re-rendered section after navigation.
- The `useEffect` cleanup ran on unmount (verified indirectly — no orphan timer fires).
- A second tap on the Optional identifiers row after re-navigation behaves identically to the first tap on the previous mount (clean state).

**Severity Medium findings:**
- The stub message persists across navigation — the cleanup didn't fire OR the component remounted with stale state.

### S7 — Read-only rows have no interactive behaviour (C11, C31) — **interaction-mode AC test**

For each P0 device, on shape **B**:

1. Tap each of the four read-only rows (Name, DOB, Gender, Relationship) one at a time.
2. Observe: no message appears, no telemetry fires, no navigation occurs, no visual change.
3. Tab through the page from the breadcrumb. Observe the focus path.
4. Verify: the read-only rows do NOT receive focus (Tab skips over them to the Optional identifiers `<button>`).

**Must hold:**
- Tapping any of the four read-only rows produces zero user-facing change.
- The console produces zero `[hero-action]` events for the read-only rows.
- The Tab order skips the four read-only rows. The only focusable element in the section is the Optional identifiers `<button>`.

**Severity High findings:**
- Tapping the Name row produces a console event or a navigation — the row was wired with an event handler it shouldn't have.
- Tab focus lands on a read-only row (`<dt>` or `<dd>` somehow gained `tabIndex={0}`) — the section's read-only contract is violated.

### S8 — Defensive-empty fallback for Required-always-Live regime (C14) — **defensive-render guard**

For each P0 device, on shape **B**, using React DevTools:

1. Open React DevTools → Components → select `<PersonalInformationSection>`.
2. Inspect the `profile` prop. Mutate `profile.firstName` to `''` (empty string). Confirm the section re-renders.
3. Observe: the Name row's value renders `—` and the micro-line `Not yet recorded`.
4. Restore `profile.firstName` to `'Sophia'`. Mutate `profile.relationship` to `''`. Confirm the section re-renders.
5. Observe: the Relationship row's value renders `—` and the micro-line `Not yet recorded`.
6. Restore both fields.

**Must hold:**
- The Name row's defensive-empty branch fires when `firstName` is empty: value `—`, micro-line `Not yet recorded`, ARIA `Name: —` (note: the ARIA template is `Name: {value}` and the defensive value is `—`, so the ARIA reads `Name: —` literally — this is a defensive guard, not a primary render path).
- The Relationship row's defensive-empty branch fires when `relationship` is empty: value `—`, micro-line `Not yet recorded`, ARIA `Relationship: —`.
- Neither defensive render throws an exception.
- Restoring the fields restores the live render.

**Severity High findings:**
- The section throws an exception when `firstName` is empty — the resolver isn't defensive.
- The Name row renders the literal string `undefined` as the value when `firstName` is empty — the resolver isn't defensive.
- The Relationship row's defensive branch fires but with the wrong micro-line (e.g. `Not recorded`, the Gender wording) — wrong constant referenced.

### S9 — Vertical-stack layout sweep (C9, C10, C11) — **layout AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Device Toolbar (Ctrl+Shift+M).
2. Set viewport to 360px width (mobile floor). Verify layout.
3. Set viewport to 768px width (tablet at `sm` breakpoint). Verify layout.
4. Set viewport to 1280px width (desktop). Verify layout.
5. Resize between breakpoints in a sweep — confirm no flicker, no horizontal scroll, no row reflow into multiple columns.

**Must hold:**

| Viewport | Layout |
|---|---|
| `< 640px` (mobile) | 5 rows stacked vertically inside the `<Card>`, each full-width within the `<CardContent>`. The `<Card>` itself is full-width within the parent column (matches PD-877's mobile `grid-cols-1` cards). |
| `≥ 640px and < 1024px` (tablet) | Same vertical stack — no responsive grid is applied to the `<dl>`. |
| `≥ 1024px` (desktop) | Same vertical stack — the `<Card>` may have a max-width inherited from the parent shell, but the rows inside still stack vertically. |

- The 5 rows render in the fixed DOM order (Name → DOB → Gender → Relationship → Optional identifiers) regardless of viewport.
- Adjacent rows are separated by a 1-px bottom border (`border-b border-border/40`); the last row (Optional identifiers) has NO bottom border (`last:border-b-0`).
- No horizontal scroll on the page at 320px viewport.
- The `<Card>` has consistent padding inside (`<CardContent>` p-md) on every breakpoint.

**Severity High findings:**
- The rows render in a horizontal grid at any breakpoint (e.g. 5 columns at desktop) — the layout regression breaks the field-stack reading order.
- Horizontal scroll appears at 320px — a row's content overflows the `<Card>`.
- The Optional identifiers row has a bottom border (the `last:border-b-0` Tailwind class isn't applying).

### S10 — Heading hierarchy + landmark inventory regression guard (C29, C30) — **a11y structure AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Accessibility pane → Landmarks tab.
2. Count the landmarks. Compare to PD-877's contract of 7.
3. Open NVDA Elements List (`NVDA + F7`), filter by `Headings`. Count the headings. Compare to PD-877's contract of 6.
4. Inspect the section's `<Card>` interior for any `<h1>` / `<h2>` / `<h3>` elements.

**Must hold:**
- Total landmarks: 7 (`main`, `nav: Breadcrumb`, `region: <hero display name>`, `region: Profile summary`, 4× `region: <section label>`).
- Total headings: 6 (1× `<h1>` + 1× sr-only `<h2>` from PD-877 + 4× `<h2>` from the section stack — including `Personal information`).
- The section component (`<PersonalInformationSection>`) renders ZERO headings of its own — verified by inspecting the `<Card>` interior.
- The `region: Personal information` landmark exists (already counted in the 7-landmark inventory) and contains the page-owned `<h2>` plus the `<Card>`.

**Severity High findings:**
- Total landmarks count is 8 — a new landmark has crept in.
- Total headings count is 7 — a new heading has been introduced (likely a `<h3>` inside the `<Card>`).
- The `region: Personal information` landmark is missing — the page's wrapping `<section>` lost its `aria-labelledby` (regression in `page.tsx`'s registry mapper, NOT in the section component itself).

### S11 — Screen-reader announcement matrix per AT (C28) — **a11y announcement test of record**

For each P0 AT (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack), on shape **B**:

1. Use the AT's heading-navigation key (NVDA `H`, VoiceOver `Ctrl+Option+H`, TalkBack `swipe up then right`) to navigate to the `Personal information` heading.
2. Use the AT's element-by-element navigation (NVDA arrow keys, VoiceOver `Ctrl+Option+Right`, TalkBack `swipe right`) to traverse the section row by row.
3. Record the announced text for each row.

**Must hold:**

| Row | Expected announcement (paraphrased — exact wording varies by AT) |
|---|---|
| (Section heading) | `Personal information, heading, level 2` |
| (Section description) | `Identity, contact details, and demographic information.` |
| Name | `Name: Sophia Williams` (announced as a single chunk via the row's `aria-label`; some ATs may also walk the `<dt>` and `<dd>` separately as `Name, definition list, Sophia Williams` — both behaviours are acceptable) |
| Date of birth | `Date of birth: March 12, 2018` |
| Gender | `Gender: Female` |
| Relationship | `Relationship: Daughter` |
| Optional identifiers | `Optional identifiers for Sophia — not yet tracked, button` (announced as a button due to the wrapping `<button>` element) |

For empty branches (run on shape **A** for DOB + Gender):
- DOB row: `Date of birth not yet recorded for You`
- Gender row: `Gender not recorded for You`

**Must hold:**
- Each row's announcement matches the expected text (allowing for AT-specific phrasing — `definition list`, `definition`, `term`, etc.).
- The Optional identifiers row is announced as a `button` (interactive control), distinguishing it from the four read-only rows.
- After tapping Optional identifiers, the AT announces the stub message text (live-region announcement via `role="status"`).

**Severity High findings:**
- The announced text doesn't include the first name on empty branches (e.g. `Date of birth not yet recorded` without `for You`) — the interpolation didn't fire.
- The Optional identifiers row is announced as a `link` (would mean the `<button>` was rendered as `<a>` — wrong element).
- The four read-only rows are announced as `button` (would mean they were rendered as buttons — wrong element).

### S12 — Touch-target audit on Optional identifiers (C12, C33) — **accessibility AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Elements panel → select the Optional identifiers `<button>`.
2. Read off the computed `width` and `height` from the layout panel.

**Must hold:**
- `getBoundingClientRect().height >= 44` for the Optional identifiers `<button>`.
- `getBoundingClientRect().width >= 44` (the `w-full` class makes this trivially true on every viewport ≥ 44px wide).
- The `<button>` is fully tappable across its visible area (no transparent overlay, no `pointer-events: none` regression).

**Severity High findings:**
- `<button>` height is < 44px — `min-h-[44px]` is missing or overridden.
- A region of the visible `<button>` is not tappable (e.g. the micro-line text doesn't trigger the tap when tapped) — the `<button>` is rendered as multiple non-button children with the click handler on a child.

### S13 — Microcopy parity sweep across the rendered DOM (C27, C28) — **microcopy AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Console panel.
2. Paste and run the JS probe in §3.5 ("personal-info-surface state").
3. Verify zero `console.assert` failures.
4. Visually scan the rendered section for any string not in `PERSONAL_INFO_COPY` Appendix A.

**Must hold:**
- Every label, value, micro-line, and ARIA label rendered in the section matches `PERSONAL_INFO_COPY` exactly (verified by the probe + visual scan).
- No banned strings present.
- No literal `{firstName}` or `{value}` placeholders rendered.

**Severity High findings:**
- A label is mistyped (e.g. `Date of Birth` with two capitals instead of `Date of birth`).
- A micro-line is mistyped (e.g. `Not Recorded Yet` instead of `Not recorded`).
- A banned string is rendered (e.g. `Coming soon` somewhere in the section).

### S14 — Banned-strings sweep + smart-quote validation (PD-883 §4) — **tone gates AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Console.
2. Run the banned-strings part of the §3.5 probe.
3. Verify zero `BANNED:` console.assert failures.
4. Mutate the `sophia` fixture's `nickname` to `"Sophie"` via React DevTools.
5. Inspect the rendered Name row's text node character codes.

**Must hold:**
- Zero occurrences of: `Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Loading…`, `--`, `?`, `N/A`, `null`, `undefined`, `(empty)`, `{firstName}`, `{value}`.
- Zero exclamation marks anywhere in the section.
- After mutating the nickname: the Name row renders `Sophia "Sophie" Williams` using U+201C (left double-quotation mark) and U+201D (right double-quotation mark) — NOT the ASCII straight quote U+0022.

**Severity High findings:**
- A banned string is found by the probe.
- The nickname is rendered with ASCII straight quotes `"Sophie"` instead of smart quotes `\u201CSophie\u201D`.

### S15 — Synthesized-profile parity (C34) — **synthesized-profile AC test**

For each P0 device:

1. Navigate to `/family-vault/aaaa-bbbb-cccc-dddd` (or any random UUID).
2. Inspect the section's 5 rows.

**Must hold:**

| Row | Value | Micro-line | ARIA label |
|---|---|---|---|
| Name | `Newly created profile` | (none) | `Name: Newly created profile` |
| Date of birth | `—` | `Not yet recorded` | `Date of birth not yet recorded for Newly created profile` |
| Gender | `—` | `Not recorded` | `Gender not recorded for Newly created profile` |
| Relationship | `Pending details` | (none) | `Relationship: Pending details` |
| Optional identifiers | `—` | `Not yet tracked` | `Optional identifiers for Newly created profile — not yet tracked` |

- Tapping Optional identifiers fires `[hero-action] { action: 'view-identifiers-stub', profileId: 'aaaa-bbbb-cccc-dddd', profileType: 'dependent', at: '...' }`.
- The stub message includes the synthesizer's first name correctly: `... Newly created profile's identifiers aren't tracked yet.`

**Severity High findings:**
- Name row renders empty / `undefined` — the synthesizer's first name isn't propagating.
- Empty-state ARIA labels truncate the first name (e.g. `Date of birth not yet recorded for Newly` instead of `Newly created profile`) — string handling regression.
- The telemetry breadcrumb's `profileId` is `undefined` or empty — the synthesizer's id isn't propagating.

### S16 — Reduced-motion baseline (C35) — **a11y motion test**

For each P0 device, on shape **B**:

1. Set OS-level `prefers-reduced-motion: reduce` (Windows: Settings → Accessibility → Visual effects → Animation effects: Off; macOS: Settings → Accessibility → Display → Reduce motion: On; iOS: Settings → Accessibility → Motion → Reduce Motion: On; Android: Settings → Accessibility → Color and motion → Remove animations: On).
3. Hover the Optional identifiers `<button>` (desktop) or tap it (mobile) and observe the focus ring / message appearance.
4. Observe: no easing curve on the focus ring; the message slot appears synchronously (no fade-in).

**Must hold:**
- The Optional identifiers `<button>`'s focus ring appears / disappears without easing under reduced-motion.
- The stub message slot's appearance is synchronous (no fade-in, no slide-in) — the section introduces no new motion of its own.

**Severity Medium findings:**
- A new transition appears under reduced-motion (e.g. a fade-in on the message slot).

### S17 — Timezone-stable DOB rendering (C19) — **DOB locale-stability test**

For each P0 device, on shape **B**:

1. Open OS settings → set timezone to `UTC-12` (or `Pacific/Niue`).
2. Reload `/family-vault/sophia`.
3. Inspect the DOB row's value.
4. Restore timezone to local.
5. Set timezone to `UTC+14` (or `Pacific/Kiritimati`).
6. Reload. Inspect.

**Must hold:**
- DOB row value on shape **B** is `March 12, 2018` regardless of OS timezone (verified at UTC-12 and UTC+14).
- DOB row value on shape **C** is `May 22, 1981` regardless of OS timezone.

**Severity Medium findings:**
- DOB row value shifts to `March 11, 2018` at UTC-12 — the formatter's `timeZone: 'UTC'` pin is missing OR is being overridden.

---

## 5. Findings spreadsheet — recommended columns

Every finding logged should have:

| Column | Description |
|---|---|
| ID | `PD-881-001`, `PD-881-002`, … |
| Device | OS + browser + version (e.g. `Windows 11 + Chrome 134`). |
| Shape | The fixture id (A–H) the finding was observed on. |
| Scenario | The S# from §4 (e.g. `S3`). |
| Behaviour | One-line description (e.g. `Gender on uncle-robert renders 'prefer-not-to-say' instead of 'Prefer not to say'`). |
| Severity | One of: **Blocker** (ship-stopper), **High** (must fix before release), **Medium** (fix this sprint), **Low** (polish ticket). |
| Reproduction | Numbered steps to reproduce. |
| Screenshot / video | Path / link. |
| Console output | Paste the relevant `[hero-action]` breadcrumb or assertion failure (if any). |
| Suspected source | Best-guess file:line (for triage handoff). |

### Severity definitions

- **Blocker:** the page errors, fails to render, throws an exception, OR a banned-strings violation exists in production strings (regression of PD-883 §4 contract). Examples: a `null` value rendered as the literal text `null`; an exception thrown from `resolveGender` when `profile.gender` is `undefined`; a `Coming soon` string slipped into a micro-line.
- **High:** a primary AC fails on a P0 device. Examples: the gender enum bridge silently leaks (snake_case rendered to user); the Optional identifiers tap doesn't fire telemetry; the section renders fewer than 5 rows; a row is in the wrong order; the Optional identifiers `<button>` is rendered as a `<div>`; a tap-stub message stacks (two `<div role="status">` simultaneously); the heading or landmark count regresses.
- **Medium:** a content / wording / a11y nuance is wrong but the user can still complete the journey. Examples: the empty-branch micro-line for Gender uses DOB's wording (`Not yet recorded` instead of `Not recorded`); the DOB formatter shifts dates by ±1 day on UTC-12; the smart-quote pair renders as ASCII straight quotes when a nickname is set; the re-tap timer doesn't reset.
- **Low:** visual polish, cosmetic, or font-fallback issue. Examples: the em-dash glyph renders as a thin hyphen on a stripped-down enterprise font stack; the focus ring colour is slightly off-spec; minor padding misalignment between rows.

---

## 6. Acceptance gate

This plan passes when every cell of the matrix below is satisfied on every P0 device and AT.

| Requirement | Verified by |
|---|---|
| All 5 rows render in fixed DOM order (Name → DOB → Gender → Relationship → Optional identifiers). | S1 |
| Each per-field state branch renders correctly per the 8-fixture matrix. | S2 |
| Gender enum bridge (snake_case wire → kebab-case domain → display string) is correct for all 4 variants. | S3 |
| DOB formatter renders all live fixtures correctly (no `Born ` prefix, UTC-pinned, full month name) and all empty fixtures defensively (em-dash + micro-line). | S4 |
| Optional identifiers tap fires `view-identifiers-stub` telemetry, shows the inline stub message, auto-dismisses after 6 s, resets on re-tap, cleans up on unmount. | S5, S6 |
| Read-only rows (Name, DOB, Gender, Relationship) have zero interactive behaviour and are skipped by Tab. | S7 |
| Required-always-Live regime defensive fallback works without throwing. | S8 |
| Vertical-stack layout holds across all breakpoints; rows have correct border behaviour. | S9 |
| Heading hierarchy + landmark inventory match PD-877's contract (6 headings, 7 landmarks); section component contributes zero new headings/landmarks. | S10 |
| Each row's screen-reader announcement matches the expected text on NVDA / VoiceOver desktop / VoiceOver iOS / TalkBack. | S11 |
| Optional identifiers `<button>` clears the 44×44 px touch-target floor. | S12 |
| Microcopy parity with `PERSONAL_INFO_COPY` Appendix A is exact (probe asserts pass). | S13 |
| Banned-strings sweep produces zero hits; smart-quote pair renders as U+201C / U+201D when a nickname is set. | S14 |
| Synthesized profile renders correctly (`Newly created profile` Name; empty DOB / Gender; correctly-interpolated empty-state ARIA labels). | S15 |
| Reduced-motion respect: no new transitions introduced by the section. | S16 |
| DOB rendering is timezone-stable (UTC-pinned formatter doesn't shift dates by ±1 day). | S17 |

---

## 7. Known coverage gaps (NOT failures)

- **No editor flow.** The in-place editor for personal-information fields lands with [PD-904](https://glonextech.atlassian.net/browse/PD-904). PD-881 verifies the section is read-only and surfaces no `Edit` affordance; the editor's QA plan is its own ticket.
- **No locale-aware date formatting.** The DOB formatter is hardcoded `en-US`. A user with their browser language set to `fr-FR` or `pt-BR` still sees `March 12, 2018`. Locale-aware formatting is backlog (no active ticket).
- **No identifier model.** Optional identifiers is a placeholder-only row. The data model (medical record numbers, insurance IDs, etc.) doesn't exist yet. Modeling, persistence, and the editor for identifiers are all backlog (no active ticket).
- **No nickname seeding.** None of the canonical fixtures has a `nickname` field; PD-881 verifies the smart-quote rendering via React DevTools state mutation (S14). When the wizard adds a nickname-collection step, this gap closes naturally.
- **No pronoun field.** Per PD-883 §8, pronouns are deferred to a follow-up that requires both a wizard collection step and a UX audit on placement (header chip vs. section row). PD-881 doesn't test pronouns.
- **No avatar duplication inside the section.** The avatar lives in the hero (PD-871). Per PD-883 §8, duplicating it inside the section is deferred; PD-881 confirms the section renders no avatar.
- **No real telemetry destination.** The telemetry seam is `console.info(...)`. A real analytics provider (Segment, Posthog, etc.) lands when the project adopts one — at which point the breadcrumbs PD-881 verifies become events the dashboard can segment on.
- **No defensive coverage for malformed `gender` values.** If a wire payload sends `gender: "agender"` (a value not in the enum), the DTO schema's `parse()` throws and the page errors out. PD-881 doesn't test this — the catch-all is `notFound()` from the page-level error boundary, which is its own QA story.
- **No real-backend test pass.** PD-881 is mock-mode-only. The real-backend pass (PD-866 lands the fetch) is its own QA ticket.

---

## 8. Sign-off

This plan is owned by the QA lead for the PD-880 release window. Sign-off requires:

- [ ] All P0 cells of the device / browser matrix walked, all P0 cells of the AT matrix walked, all 17 scenarios completed.
- [ ] Findings spreadsheet attached, severities triaged, Blockers + High closed before release.
- [ ] Microcopy parity probe passes on every P0 device (zero `console.assert` failures).
- [ ] DOB formatter probe passes on every P0 device (all 10 edge cases return the expected output).
- [ ] At least one device per OS class has run the gender enum bridge sweep across all 4 variants.
- [ ] At least one device per OS class has confirmed the timezone-stable DOB rendering by toggling OS timezone.
- [ ] PD-884 (implementation reference) consumes the verified contract from this plan.

| Role | Signature | Date |
|---|---|---|
| QA lead | _______________ | _______________ |
| UX lead | _______________ | _______________ |
| Eng lead (PD-880) | _______________ | _______________ |

---

## Appendix A — Verbatim copy table (PD-883 Appendix A → as-rendered)

This is the truth-source for the microcopy parity sweep (S13). Every string the section renders to the user.

### Field labels

| Field | Label string |
|---|---|
| Name | `Name` |
| Date of birth | `Date of birth` |
| Gender | `Gender` |
| Relationship | `Relationship` |
| Optional identifiers | `Optional identifiers` |

### Empty-branch micro-lines

| Field | Micro-line |
|---|---|
| Date of birth (empty) | `Not yet recorded` |
| Gender (empty) | `Not recorded` |
| Optional identifiers (always) | `Not yet tracked` |

### Defensive-empty fallback (Required-always-Live regime — Name, Relationship)

| Field | Value | Micro-line |
|---|---|---|
| Name (defensive) | `—` | `Not yet recorded` |
| Relationship (defensive) | `—` | `Not yet recorded` |

### Gender display map

| Domain key (kebab-case) | Display string |
|---|---|
| `female` | `Female` |
| `male` | `Male` |
| `non-binary` | `Non-binary` |
| `prefer-not-to-say` | `Prefer not to say` |

### Stub message (Optional identifiers tap)

`Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.`

Where `{firstName}` is interpolated from the profile prop.

### ARIA templates

| Field / state | ARIA template | Example (Sophia) |
|---|---|---|
| Name (live) | `Name: {value}` | `Name: Sophia Williams` |
| DOB (live) | `Date of birth: {value}` | `Date of birth: March 12, 2018` |
| DOB (empty) | `Date of birth not yet recorded for {firstName}` | `Date of birth not yet recorded for Sophia` |
| Gender (live) | `Gender: {value}` | `Gender: Female` |
| Gender (empty) | `Gender not recorded for {firstName}` | `Gender not recorded for Sophia` |
| Relationship (live) | `Relationship: {value}` | `Relationship: Daughter` |
| Optional identifiers | `Optional identifiers for {firstName} — not yet tracked` | `Optional identifiers for Sophia — not yet tracked` |

### Placeholder values

| Field | Value | Source |
|---|---|---|
| Optional identifiers | `—` (U+2014) | `PERSONAL_INFO_COPY.fields.optionalIdentifiers.placeholderValue` |
| Defensive-empty (Name, Relationship) | `—` (U+2014) | `PERSONAL_INFO_COPY.defensiveEmpty.value` |

---

## Appendix B — Per-fixture × per-field matrix (rendered values)

This is the truth-source for the state-parity sweep (S2). Each cell shows the rendered value (and micro-line where applicable) for the row across the 8 fixture shapes.

| Fixture | Name | DOB | Gender | Relationship | Optional identifiers |
|---|---|---|---|---|---|
| `self` (A) | `You` | `—` + `Not yet recorded` | `—` + `Not recorded` | `Primary account` | `—` + `Not yet tracked` |
| `sophia` (B) | `Sophia Williams` | `March 12, 2018` | `Female` | `Daughter` | `—` + `Not yet tracked` |
| `james` (C) | `James Williams` | `May 22, 1981` | `Male` | `Spouse` | `—` + `Not yet tracked` |
| `margaret` (D) | `Margaret Davis` | `—` + `Not yet recorded` | `Female` | `Mother` | `—` + `Not yet tracked` |
| `baby-liam` (E) | `Liam Williams` | `September 12, 2025` | `—` + `Not recorded` | `Son` | `—` + `Not yet tracked` |
| `uncle-robert` (F) | `Robert Williams` | `November 7, 1958` | `Prefer not to say` | `Uncle` | `—` + `Not yet tracked` |
| `son-ethan` (H) | `Ethan Williams` | `August 22, 2014` | `Non-binary` | `Son` | `—` + `Not yet tracked` |
| `<uuid>` (G synthesized) | `Newly created profile` | `—` + `Not yet recorded` | `—` + `Not recorded` | `Pending details` | `—` + `Not yet tracked` |

**Coverage matrix summary:**

| Field state | Fixtures covering it |
|---|---|
| DOB live (full ISO → formatted) | B (sophia), C (james), E (baby-liam), F (uncle-robert), H (son-ethan) |
| DOB empty | A (self), D (margaret), G (synthesized) |
| Gender live `female` | B (sophia), D (margaret) |
| Gender live `male` | C (james) |
| Gender live `non-binary` | H (son-ethan) |
| Gender live `prefer-not-to-say` | F (uncle-robert) |
| Gender empty | A (self), E (baby-liam), G (synthesized) |
| Name live (firstName + lastName) | B, C, D, E, F, H |
| Name live (firstName only) | A (self), G (synthesized) |
| Name defensive-empty | (None — exercise via React DevTools mutation in S8) |
| Relationship live | All 8 |
| Relationship defensive-empty | (None — exercise via React DevTools mutation in S8) |
| Optional identifiers placeholder | All 8 |

---

## Appendix C — Telemetry event reference

This is the truth-source for the telemetry-emission sweep (S5).

### Closed enum

`PERSONAL_INFO_ACTION_IDS = ['view-identifiers-stub']`

Single event for v1 — the section is read-only at v1, with the Optional identifiers row being the only interactive element.

### Event payload shape

```javascript
{
  action: 'view-identifiers-stub',
  profileId: <URL segment, e.g. 'sophia'>,
  profileType: <kebab-case domain enum, e.g. 'child' | 'self' | 'spouse' | 'parent' | 'dependent' | 'care-managed'>,
  at: <ISO-8601 timestamp, e.g. '2026-04-19T21:11:57.863Z'>,
}
```

Console output prefix: `[hero-action]` (same as PD-873 / PD-877 — the seam is shared).

### Per-fixture expected payload

| Fixture | Expected payload (after Optional identifiers tap) |
|---|---|
| A (`self`) | `{ action: 'view-identifiers-stub', profileId: 'self', profileType: 'self', at: '...' }` |
| B (`sophia`) | `{ action: 'view-identifiers-stub', profileId: 'sophia', profileType: 'child', at: '...' }` |
| C (`james`) | `{ action: 'view-identifiers-stub', profileId: 'james', profileType: 'spouse', at: '...' }` |
| D (`margaret`) | `{ action: 'view-identifiers-stub', profileId: 'margaret', profileType: 'care-managed', at: '...' }` |
| E (`baby-liam`) | `{ action: 'view-identifiers-stub', profileId: 'baby-liam', profileType: 'child', at: '...' }` |
| F (`uncle-robert`) | `{ action: 'view-identifiers-stub', profileId: 'uncle-robert', profileType: 'dependent', at: '...' }` |
| G (`<uuid>`) | `{ action: 'view-identifiers-stub', profileId: '<uuid>', profileType: 'dependent', at: '...' }` |
| H (`son-ethan`) | `{ action: 'view-identifiers-stub', profileId: 'son-ethan', profileType: 'child', at: '...' }` |

### Key parity checks

- `profileType` is the kebab-case **domain** enum (e.g. `care-managed`, NOT `care_managed`). The mapper (`src/lib/mappers/profile.ts`) bridges snake → kebab; the telemetry seam consumes the domain value directly.
- The breadcrumb fires synchronously, BEFORE `setActiveStub` and BEFORE the `setTimeout`.
- The breadcrumb fires exactly ONCE per tap. Re-tapping fires a second breadcrumb (it's a separate event).
- No other rows produce telemetry. Taps on Name, DOB, Gender, or Relationship rows produce zero `[hero-action]` events.

---

## Appendix D — Fixture matrix quick-reference

| Shape | URL | Priority | DOB / Gender combo | Used for |
|---|---|---|---|---|
| **A** | `/family-vault/self` | P0 | DOB-empty + Gender-empty | Both empty branches together; Name first-name-only path |
| **B** | `/family-vault/sophia` | P0 | DOB-live + Gender-live (female) | Happy path; full ARIA template coverage |
| **C** | `/family-vault/james` | P1 | DOB-live + Gender-live (male) | Male variant; alternative DOB month |
| **D** | `/family-vault/margaret` | P0 | DOB-empty + Gender-live (female) | DOB-empty + Gender-live combo; care-managed enum bridge |
| **E** | `/family-vault/baby-liam` | P0 | DOB-live + Gender-empty | DOB-live + Gender-empty combo; gender empty micro-line wording check |
| **F** | `/family-vault/uncle-robert` | P0 | DOB-live + Gender-live (prefer-not-to-say) | `prefer-not-to-say` enum variant; bridge across both word separators |
| **G** | `/family-vault/<uuid>` | P0 | DOB-empty + Gender-empty | Synthesized fallback; first-name-with-space interpolation |
| **H** | `/family-vault/son-ethan` | P0 | DOB-live + Gender-live (non-binary) | `non-binary` enum variant; bridge across one word separator |
