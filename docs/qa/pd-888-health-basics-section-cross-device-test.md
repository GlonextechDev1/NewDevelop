# PD-888 — Health Basics Section Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-885 — Build Health Basics Section](https://glonextech.atlassian.net/browse/PD-885) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-888 — Test Health Basics Section Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-888)
> **Sibling subtasks already shipped under PD-885:** [PD-887 — Write Microcopy and Guidance for Health Basics Section](https://glonextech.atlassian.net/browse/PD-887) (verbatim copy constant + per-field spec + three-regime taxonomy + tone gates + 25-point acceptance gate) · [PD-3783 — Build Health Basics Section UI](https://glonextech.atlassian.net/browse/PD-3783) (component + copy module + DTO / domain / mapper extensions + fixture seeding + telemetry extension + section-registry wiring + registry-length-parity propagation).
> **Downstream:** [PD-886 — Document Health Basics Section Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-886) consumes this plan as the verified-contract reference.
>
> **Artefact under test:**
> - The health-basics surface in `src/components/profile-detail/HealthBasicsSection.tsx` — a `"use client"` component that renders one `<Card>` containing one `<CardContent>` with one `<dl>` of five field rows (Allergies, Conditions, Medications, Primary provider, Insurance) plus an optional shared `<div role="status">` slot for the Insurance tap-stub message. Composed into the page via the section registry's `health-basics` entry (priority 15) and rendered by `src/app/(protected)/family-vault/[profileId]/page.tsx` inside the registry-mapping fragment, beneath the page-level `<h2>Health basics</h2>` and description, between Personal information (priority 10) and Medical records (priority 20).
> - The microcopy constant in `src/components/profile-detail/health-basics-copy.ts` — `HEALTH_BASICS_COPY` verbatim from PD-887 Appendix A + a re-export of the `interpolate(template, vars)` helper from `profile-hero-copy.ts` for `{firstName}` / `{value}` substitution.
> - The domain-layer extensions: new `PrimaryProviderDtoSchema` + four new nullable fields on `ProfileDtoSchema` (`allergies`, `conditions`, `medications`, `primary_provider`) in `src/lib/dto/profile.ts`; new `PrimaryProvider` interface + four new optional properties on `DetailProfile` (`allergies?: string[]`, `conditions?: string[]`, `medications?: string[]`, `primaryProvider?: PrimaryProvider`) in `src/lib/profile-detail/types.ts`; new `toPrimaryProvider` helper + four extended mapper lines (null → undefined collapsing, preserving `[]` for Live-zero) in `src/lib/mappers/profile.ts`.
> - The telemetry-seam extension in `src/lib/profile-detail/hero-telemetry.ts` — `HEALTH_BASICS_ACTION_IDS = ['view-insurance-stub']` (the closed-enum sibling to `HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, and `PERSONAL_INFO_ACTION_IDS`, single event for v1) and the `ProfileDetailActionId` union (`HeroActionId | SummaryCardActionId | PersonalInfoActionId | HealthBasicsActionId`) widened with no signature change to `trackHeroAction`.
> - The fixture seeding in `src/lib/api/_mocks/profile-fixtures.ts` — every canonical fixture carries the four new fields per PD-887 Appendix C (see Appendix B below for the full matrix), plus the synthesizer's four-null fallback.
> - The section-registry wiring in `src/components/profile-detail/section-registry.ts` — new 5th entry (`id: 'health-basics'`, `label: 'Health basics'`, `description: 'Allergies, conditions, medications, primary provider, and insurance.'`, `icon: Heart` from lucide-react, `priority: 15`, `Component: HealthBasicsSection`) inserted between `personal-information` (priority 10) and `medical-records` (priority 20).
> - The registry-length-parity propagation in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — section-skeleton count bumped from 4 to 5 (PD-855 §F §8 invariant).
>
> **Design & specs:** [`docs/usability/pd-887-health-basics-section-copy.md`](../usability/pd-887-health-basics-section-copy.md) — §1 surface-shape decision (inherits Option A from PD-883: single `<Card>` + vertical `<dl>` field stack) · §2 per-field spec for all 5 fields (Allergies §2.1, Conditions §2.2, Medications §2.3, Primary provider §2.4, Insurance §2.5) + §2.7 schema extensions · §3 empty-state pattern (three optionality regimes: Regime A Required-always-Live `n/a at v1`, Regime B Optional three-branch `Live / Live-zero / Absent`, Regime C Placeholder-only `Insurance`) · §4 tone & guidance gates (extends PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 + PD-883 §4 with Health-Basics-scoped additions) · §5 interaction surface (read-only clinical fields at v1; editor deferred to PD-904; Insurance tap-stub only) · §6 telemetry contract (Shape B — per-section closed-enum, single `view-insurance-stub` event) · §7 25-point acceptance gate. Appendix A (verbatim `HEALTH_BASICS_COPY` constant), Appendix B (regime-propagation consequences + PD-855 §E Appendix A amendment), Appendix C (per-fixture × per-field matrix) are the parity-truth references.
>
> **Operational reference:** [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) §6 inline state copy + [`docs/usability/pd-855-page-microcopy-guide.md`](../usability/pd-855-page-microcopy-guide.md) §F invariants. PD-888 inherits §D L7 / L20 and §E G5 / G6 / G7 / G17 gates from PD-855 as **registry-length-parity re-verification** owed by any subtask that mutates `PROFILE_SECTIONS.length`.
>
> **Companion plans to mirror:** [`docs/qa/pd-881-personal-info-section-cross-device-test.md`](./pd-881-personal-info-section-cross-device-test.md) (PD-888's closest sibling — same shape, same template, same severity bands; the second QA plan in the project that exercises a registry-driven section's UI via the same telemetry seam) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-881's primary precedent; PD-888 inherits its tap-stub mechanics matrix and telemetry-payload-shape contract) · [`docs/qa/pd-873-profile-hero-cross-device-test.md`](./pd-873-profile-hero-cross-device-test.md) (the Profile Hero plan; PD-888 inherits its microcopy parity sweep template and the `profileType` kebab-case parity assertion) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (the parent-route QA plan; PD-888 inherits its environments matrix, its section-landmark inventory, and its severity definitions). PD-888 follows PD-881's shape, adapted for **the first three-branch-regime field stack** rather than a mix of Required / Optional-two-branch / Placeholder regimes. The plan's load-bearing differences from PD-881: (1) PD-881's Optional fields (DOB, Gender) each have **two** branches (Live, Empty); PD-888's four Regime-B fields each have **three** branches (Live, Live-zero, Absent) with two distinct empty-state wordings (`None recorded` for Live-zero vs. `Not yet recorded` for Absent) — the Live-zero vs. Absent distinction is **the** load-bearing content-correctness contract unique to this plan. (2) PD-881 had three content row-types (Read-only, Placeholder); PD-888 has three content row-types but different ones (ListField for Allergies / Conditions / Medications, ProviderField for Primary provider, InsuranceField for the Placeholder-only Regime-C row). (3) PD-881 rendered scalar values in `<dd>`; PD-888 renders `<ul>`/`<li>` inside `<dd>` for the three list fields — a new semantic pattern to verify. (4) PD-881's Placeholder row had no badge; PD-888's Insurance row wears an inline `Placeholder` badge adjacent to the `<dt>` label — the **only** uppercase token in the section and the only badge in any profile-detail section. (5) PD-881's tap-stub message was a single-line copy; PD-888's is a two-sentence copy with a curly apostrophe in the contraction (`{firstName}'s insurance isn't on file yet`). (6) PD-881 had no provider-shape contract; PD-888 has a **nested-optional-facet contract** for the Primary provider row (`name` required, `phone?` + `email?` optional, any combination allowed) — four distinct render shapes to verify. (7) PD-888 has the **Live-zero array branch** as a first-class regime (empty array preserved through the mapper, not collapsed to undefined) — no analog in any prior PD-851 surface. (8) PD-888 is the **second consumer** of the PD-855 §F §8 registry-length-parity invariant (PD-3267 was the first); the `loading.tsx` skeleton count bump (4 → 5) is part of the subtask's deliverable and must be re-verified as a regression guard. (9) PD-888 introduces the **coverage-gap fix** `son-ethan.medications = []` seeded per PD-887 §2.7 — the only fixture in the matrix that exercises the Medications Live-zero branch; regressing this seed back to Absent would silently reduce QA coverage without failing the build.

---

## 1. Purpose

Validate that the Health Basics section is **regime-honest, schema-parity-clean, telemetry-instrumented, accessible, and visually consistent** across the device / browser / assistive-tech matrix — with particular attention to:

- **Three-regime-branch AC sweep** (PD-887 §3 — *regime parity gate*). Each Regime-B field (Allergies, Conditions, Medications, Primary provider) must render its correct branch given the input fixture:
  - **Live** — the domain field is a non-empty array (lists) or a populated `PrimaryProvider` object (provider): renders the value(s), **no** micro-line, with the `ariaTemplateLive` ARIA label.
  - **Live-zero** — the domain field is `[]` (lists only; not applicable to provider): renders the em-dash value AND the `None recorded` micro-line, with the `ariaTemplateLiveZero` ARIA label.
  - **Absent** — the domain field is `undefined`: renders the em-dash value AND the `Not yet recorded` micro-line, with the `ariaTemplateAbsent` ARIA label.

  The Insurance field is Regime C (Placeholder-only) — always renders the em-dash value + `Not yet on file` micro-line + `Placeholder` badge + tap-stub message, regardless of fixture. A wrong regime branch (e.g. Allergies rendering `None recorded` for `sophia` whose `allergies` is `["Peanuts (anaphylaxis)"]`, or Medications rendering `Not yet recorded` for `son-ethan` whose `medications` is `[]`) is Severity High. The em-dash is the literal U+2014 character; ASCII double-hyphen `--`, `?`, `N/A`, empty-string are all banned (PD-887 §4 inherits PD-876 Appendix A + PD-870 Appendix A + PD-883 §4) and any of those rendering as a placeholder value is Severity High.

- **Live-zero vs. Absent micro-line-wording parity** (PD-887 §3 — *micro-line semantics gate*). The Live-zero branch renders `None recorded` (we queried and there are none); the Absent branch renders `Not yet recorded` (the backend has not supplied the field). The two wordings are NOT interchangeable — they carry distinct clinical semantics (the difference between "the provider confirmed no allergies" and "nobody has entered allergies yet"). A Live-zero branch rendering `Not yet recorded` (or vice versa) is Severity High. The `ariaTemplateLiveZero` wording (`No {field} recorded for {firstName}`) and the `ariaTemplateAbsent` wording (`{field} not yet recorded for {firstName}`) must also stay distinct — assistive-tech users depend on the distinction as much as sighted users.

- **Schema-pass-through AC sweep** (PD-3783 — Phase A / PD-887 §2.7). The mapper (`toDetailProfile`) must (a) collapse `null` → `undefined` at the field level (`dto.allergies === null` → `profile.allergies === undefined`), (b) **preserve** `[]` verbatim (`dto.allergies === []` → `profile.allergies === []`), (c) recurse into `primary_provider` and collapse `null` facets (`dto.primary_provider.phone === null` → `profile.primaryProvider.phone === undefined`), and (d) recurse into the object-level collapse (`dto.primary_provider === null` → `profile.primaryProvider === undefined`). A regression that collapses `[]` to `undefined` silently merges the Live-zero branch into the Absent branch — the clinical-semantics distinction is lost. Verify via React DevTools inspection of the `profile` prop on each fixture (see §3.5 probe).

- **List rendering AC sweep** (PD-887 §2.1–§2.3 — *list-field AC test*). The Allergies, Conditions, and Medications rows each render their values as a `<ul>` of `<li>` items inside the `<dd>` element, preserving input order. Each `<li>` renders the string verbatim (no parsing of free-text qualifiers like `"Peanuts (anaphylaxis)"` or `"Metformin 500 mg, twice daily"` — the whole string is one list item). The `<ul>` has `list-none` styling (no bullets) because the semantic list structure is for assistive-tech, not visual bullets. A single-item list still renders as `<ul><li>single</li></ul>` (consistent structure across 1-item and N-item lists). A regression that renders the items as a comma-separated string inside a single `<span>` is Severity High — assistive-tech loses the list semantics.

- **Primary provider facet-optionality AC sweep** (PD-887 §2.4 — *provider nested-optionality AC test*). The Primary provider row has four render shapes:
  - **Name-only** (`sophia` → Helen Carter with all facets; `james` → Ahmed Khan name-only): name in `<span class="text-sm font-medium text-foreground">`, NO facet rows.
  - **Name + phone** (`uncle-robert`): name followed by `Phone 555-0177` as a single `<span class="text-xs text-foreground-secondary">`.
  - **Name + email** (none in the fixture matrix — verify via React DevTools mutation): name followed by `Email helen.carter@example.com`.
  - **Name + phone + email** (`sophia`): name followed by two facet spans.

  Absent facets must render NOTHING (no empty `Phone —` row, no `Phone (not provided)` micro-line — the facet label only appears when the facet value is present). A regression that renders an em-dash or a placeholder micro-line for an absent facet is Severity High (clutter; contradicts the no-faked-data tone gate from PD-887 §4.3). The facet label and value are separated by a single space (not a colon, not an em-dash, not a line break) — matching the `Phone {phone}` and `Email {email}` templates from the copy constant's interpolation-free usage.

- **Insurance Regime-C AC sweep** (PD-887 §2.5 — *placeholder-with-badge AC test*). The Insurance row is the only interactive row in the section (the Regime-B clinical fields are read-only at v1), the only badge-wearing row, and the only row that sources both a stub message and an ARIA label with an em-dash separator. Its render contract:
  - Label `Insurance` with an inline `Placeholder` badge adjacent to the `<dt>` (the badge is `uppercase text-[10px] font-semibold tracking-wider` via Tailwind classes; the underlying string is sentence-case `Placeholder` — the CSS `text-transform: uppercase` handles the visual uppercase).
  - Value `—` (em-dash, U+2014) in `text-muted-foreground`.
  - Micro-line `Not yet on file` in `text-foreground-secondary`.
  - ARIA label `Insurance for {firstName} — not yet on file, placeholder` (single em-dash + single comma, interpolated per fixture).
  - On tap, fires `trackHeroAction('view-insurance-stub', { profileId, profileType })` then reveals a `<div role="status">` containing `interpolate(HEALTH_BASICS_COPY.fields.insurance.stubMessage, { firstName })`.
  - Touch target ≥44×44 CSS pixels on the wrapping `<button>` (WCAG 2.5.5 AAA, same floor as PD-881 / PD-877 / PD-873).

- **Single-stub-message slot AC sweep** (PD-887 §5.2 — single-slot rule, same mechanics as PD-881 §5). Tapping Insurance must reveal exactly ONE `<div role="status">` directly below the `<dl>`, INSIDE the same `<CardContent>`. Re-tapping Insurance mid-window must reset the timer (clear-then-restart) without removing-and-re-adding the message DOM node (the message text is unchanged; only the timer extends). The 6-second auto-dismissal must fire reliably — the `<div role="status">` must disappear from the DOM after exactly 6000 ms ± reasonable timer skew (~50 ms). On unmount (navigating away), the `useEffect` cleanup must clear the timer so no orphan callback fires after the component is gone. A second `<div role="status">` appearing while the first is visible is Severity High; a stuck message that doesn't auto-dismiss after 6 s is Severity High; a message that persists across navigation (stale state on remount) is Severity Medium.

- **Telemetry-emission AC sweep** (PD-887 §6 — Shape B implementation). The Insurance tap must emit exactly one `[hero-action]` console breadcrumb via `trackHeroAction(...)`. The breadcrumb shape is `{ action: 'view-insurance-stub', profileId, profileType, at }` where `profileId` matches the URL segment, `profileType` matches the seeded fixture's mapped type (kebab-case domain enum, not the snake_case wire enum — same parity check as PD-881 S6 / PD-877 S2), and `at` is an ISO-8601 timestamp. The emit must happen **synchronously, before** the `setActiveStub` state update (PD-887 §6.6). No other rows emit any telemetry — taps on the four Regime-B rows (Allergies, Conditions, Medications, Primary provider) must produce zero `[hero-action]` events (they're read-only at v1 per PD-887 §5.1). A missing breadcrumb on Insurance tap is Severity High; an extra event from any other row is Severity High; a `view-insurance` event without the `-stub` suffix is Severity Medium (the suffix is reserved for events whose tap doesn't navigate — Insurance is in that category, same convention as `view-identifiers-stub` / `view-medications-stub`, so the suffix must be present).

- **Regime C placeholder-only invariants** (PD-887 §2.5 — **Insurance must never render fake data**). The Insurance row's value is hardcoded to the em-dash — it does not read any domain field (there is no `profile.insurance` in `DetailProfile`). Even if a future mapper regression injected `insurance: "Blue Cross Gold Plan"` into the domain object, the Insurance row must still render the em-dash + `Placeholder` badge + tap-stub — it is a placeholder slot by contract, not a live-data field. The v1 schema intentionally does NOT include an `insurance` field (PD-887 §8 — out-of-scope clarification); PD-888 verifies this by React DevTools inspection of the `profile` prop (Insurance-related keys must NOT exist on any fixture's domain object).

- **Tone gates AC sweep** (PD-887 §4 — extends PD-833 §5, PD-870 §5.1, PD-876 §4.1, PD-883 §4 with Health-Basics-scoped additions). Every string rendered to the user must match the tone gates: no exclamation marks anywhere (including ARIA labels and stub messages); no emojis; sentence case for labels, facet labels, micro-lines, and stub messages (uppercase is **reserved** for the `Placeholder` badge token only, and even that is sentence-case at the source — the visual uppercase is a CSS treatment); no terminal punctuation on labels / facet labels / micro-lines; present-active register (`Not yet recorded`, not `Will not be recorded`); **no "your" in clinical-facing prose** (Health-Basics-scoped addition per PD-887 §4 — the prose is descriptive third-person, never addressing the user, because "your allergies" on another family member's profile would be semantically wrong); **no imperative verbs** (`Add allergy`, `Manage insurance`, `Edit medications` — all banned at v1 since the editor doesn't exist yet per PD-887 §5.1); **no `Unknown` as a UI micro-line** (it's either `None recorded` or `Not yet recorded` — `Unknown` conflates the two regimes); no banned strings (`Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Loading…`, `--`, `?`, `N/A`, `null`, `undefined`, `Click here`, `Tap here`, `Manage`, `Edit`, `Add`). The em-dash (`—`, U+2014) is allowed AS the placeholder value AND AS a separator inside the Insurance ARIA label (`Insurance for Sophia — not yet on file, placeholder`). The curly apostrophe (`\u2019`) is REQUIRED in the Insurance stub message's contraction (`{firstName}'s insurance isn't on file yet`) — the ASCII straight apostrophe `'` is banned for typographic consistency with PD-883 (which established the same rule for `{firstName}'s identifiers aren't tracked yet`).

- **Microcopy parity sweep** (PD-887 Appendix A is the truth). Every label, facet label, placeholder value, micro-line, badge, ARIA label, and stub message rendered to the user must match `HEALTH_BASICS_COPY` *exactly*. PD-888 verifies via the DevTools console probe in §3.5 — the probe walks the section's DOM, extracts every visible string + every `aria-label`, and asserts equality against the imported constant. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-888 catches it on the test pass.

- **a11y landmark + heading-hierarchy regression guard** (PD-864 ADR-6; PD-881 + PD-877 inheritance). The health-basics section contributes ZERO new landmarks beyond what the page-level registry mapper already supplies (the page-owned `<section id="section-health-basics" aria-labelledby="section-health-basics-heading">` contributes one `region` landmark; the section component's `<Card>` / `<dl>` contribute none). The section component renders ZERO new headings of its own (the `<h2>Health basics</h2>` is owned by the page's registry mapper in `page.tsx`, not by the section component). The page's heading count contract bumps from PD-877's 6 to **7** after the PD-3783 landing (1× h1 + 1× sr-only h2 from summary cards + 5× section h2s — including the new Health basics one). PD-888 verifies (a) the section component doesn't accidentally introduce an 8th heading inside the `<Card>`, (b) the `<h2>Health basics</h2>` exists and is the third heading in DOM order (after the hero h1 and the sr-only Profile summary h2, before Personal information, Medical records, Health timeline, Shared access), and (c) the page's landmark count bumps from PD-881's 7 to **8** (`main`, `nav: Breadcrumb`, `region: <hero display name>`, `region: Profile summary`, and **5× `region: <section label>`** from the 5-section stack — up from PD-881's 4). A missing `region: Health basics` landmark (the page's wrapping `<section>` lost its `aria-labelledby`) is Severity High; a new heading inside the section's `<Card>` is Severity High; the heading count regressing to 6 (the Health basics h2 is missing) is Severity High.

- **Registry-length-parity invariant re-verification** (PD-855 §F §8 — **this subtask is the second propagation of the invariant; the first was PD-3267**). The invariant ties `PROFILE_SECTIONS.length` to `loading.tsx`'s section-skeleton count — they MUST be equal. PD-3783 bumped both from 4 → 5. PD-888 re-verifies the invariant holds post-landing: (a) `getOrderedProfileSections()` returns 5 sections in order `personal-information` → `health-basics` → `medical-records` → `health-timeline` → `shared-access` (priorities 10 / 15 / 20 / 30 / 40); (b) `loading.tsx`'s `Array.from({ length: 5 })` renders 5 section-skeleton cards during the suspense window (verified by throttling the network to `Slow 3G` in DevTools and counting the dashed-border placeholder cards while the page is loading); (c) PD-855 §D gates L7 (section-stack skeleton count matches registry length) and L20 (no layout shift between skeleton and post-paint) still pass; (d) PD-855 §E gates G5 (registry-length parity), G6 (loading-skeleton parity), G7 (section-registry label/description parity with Appendix A — now includes the Health basics row), and G17 (inline state copy source-of-truth — no inline strings introduced by the section bump) still pass. A skeleton count of 4 during the loading window is Severity High (the invariant was half-propagated).

- **Vertical-stack layout AC sweep** (PD-887 §1.3 — inherits Option A from PD-883). The section renders the same vertical `<dl>` field-stack on every breakpoint — no responsive grid, no per-breakpoint reflow. The five rows are stacked top-to-bottom in fixed DOM order: Allergies → Conditions → Medications → Primary provider → Insurance. Each row is full-width within the `<Card>`. Adjacent rows are separated by a 1px bottom border (the `border-b border-border/40` on every row except the last, which uses `last:border-b-0`). The `<dl>` itself has no margin (`m-0`), no padding; its layout comes from the `<CardContent>` parent. A row reordering, a row missing a separator border, or a row spanning multiple columns at any breakpoint is Severity High.

- **Touch-target AC sweep** (PD-887 §5.2). The Insurance row's `<button>` element must be at least 44×44 CSS pixels (WCAG 2.5.5 AAA target size — same floor as PD-881's Optional identifiers / PD-877's stub cards / PD-873's Quick Action buttons). The natural row height (label + badge + em-dash value + micro-line stack at the spec'd typography sizes) easily clears 44 px; the explicit `min-h-[44px]` on the button element catches the regression case if a row's content is ever shrunk. PD-888 verifies via DevTools computed-style audit: `getBoundingClientRect().height` and `.width` on the Insurance `<button>` must both be `>= 44`. The other four rows are read-only and need no touch-target floor (they're not tappable). A button that's < 44 px in either dimension is Severity High.

- **Banned-strings sweep** (PD-887 §4 — extends PD-883 §4 + PD-876 Appendix A + PD-870 Appendix A + PD-864 §6). Across the rendered section: zero occurrences of `Coming soon`, `Coming in v2`, `Future release`, `Soon`, `Coming up`, `Will be added later`, `Pending`, `TBD`; zero occurrences of `Loading…` / `Loading...` as a field value; zero `--`, `?`, `N/A`, `null`, `undefined`, `(empty)`, `0` (as a placeholder sentinel), empty-string as placeholder values (the em-dash `—` U+2014 is the only acceptable sentinel); zero title-case variants (`Primary Provider`, `Health Basics` as a label — the section heading is `Health basics` sentence-case); zero terminal punctuation on labels or facet labels (no `Primary provider.` or `Phone:`); zero exclamation marks anywhere; zero `your` / `Your` in any visible string (Health-Basics-scoped tone-gate addition); zero imperative verbs (`Add`, `Edit`, `Manage`, `Update`, `Remove`, `Delete`) as the first word of any visible string (the editor doesn't exist yet — PD-904 territory); zero `Click here`, `Tap here`, `Click to view`, `Tap to view`. The em-dash is allowed AS the placeholder value for all five rows' em-dash-value branches AND AS a separator inside the Insurance ARIA label. The curly apostrophe `\u2019` is allowed in the Insurance stub message's contraction; the ASCII straight apostrophe `'` is banned.

- **First-name interpolation parity** (PD-3783 + PD-887 Appendix A). Every ARIA label that interpolates `{firstName}` must substitute the profile's `firstName` field, NOT the literal `{firstName}` string. The interpolation path is `interpolate(template, vars)` re-exported from `profile-hero-copy.ts` via `health-basics-copy.ts`. PD-888 verifies the interpolation worked by sampling the ARIA labels across branches: Absent Allergies on `self` (`Allergies not yet recorded for You`), Live-zero Allergies on `margaret` (`No allergies recorded for Margaret`), Live-zero Medications on `son-ethan` (`No medications recorded for Ethan`), Absent Primary provider on `son-ethan` (`Primary provider not yet recorded for Ethan`), Insurance on every shape (`Insurance for {firstName} — not yet on file, placeholder`). A literal `{firstName}` in any rendered ARIA label is Severity High — the interpolation was bypassed.

- **Live-value interpolation parity** (PD-3783 — the live-ARIA template). The `ariaTemplateLive` for the three list fields uses `{value}` as the placeholder. The section component populates `{value}` with `(profile.<field> ?? []).join(", ")` (comma-space-separated join of the list items). So on `uncle-robert`'s Allergies row, the ARIA label is `Allergies: Shellfish, Latex` (not `Allergies: ShellfishLatex`, not `Allergies: ["Shellfish","Latex"]`, not `Allergies: Shellfish,Latex` without the space). On the Primary provider Live branch, the `{value}` is `profile.primaryProvider?.name` (not the full `name + phone + email` concatenation) — the facets render as distinct `<span>` children of the `<dd>`, not as part of the ARIA label. Verify the sophie `Primary provider: Dr. Helen Carter` ARIA label does NOT include the phone or email (they'd be redundant — the facet spans have their own screen-reader-traversable text).

- **Synthesized-profile parity** (PD-3783 — the wizard's destination). Visiting `/family-vault/<random-uuid>` must render the section with: all four Regime-B rows in the Absent branch (em-dash + `Not yet recorded` + `*not yet recorded for Newly created profile` ARIA) and the Insurance row in the Placeholder branch. The first-name interpolation uses the synthesizer's `Newly created profile` (with spaces) — ARIA labels must be `Allergies not yet recorded for Newly created profile`, `Insurance for Newly created profile — not yet on file, placeholder`, etc. The Insurance tap must still fire telemetry with `profileId: <uuid>` and `profileType: 'dependent'` (the synthesizer's mapped type). A blank section, a missing tap-stub message, or a telemetry breadcrumb without the synthesized id is Severity High.

- **Reduced-motion baseline** (PD-887 §5.2 implicit). The section inherits the existing `<Card>` primitive's `transition-shadow` and the Insurance `<button>`'s `focus-visible:ring` + `hover:bg-foreground-muted/30` + `transition-colors` on the value span. Under `prefers-reduced-motion: reduce`, the Insurance `<button>`'s focus-ring and hover transitions should resolve without an easing curve. The stub message has no entrance animation (it's a synchronous render), so reduced-motion has no effect on it. The section introduces no new motion of its own beyond the button hover/focus affordances. A new transition appearing under reduced-motion is Severity Medium.

- **Typographic consistency sweep** (PD-887 §4 — *glyph parity*). The em-dash `—` (U+2014) appears in: (a) the em-dash value across the 4 Regime-B rows' em-dash branches and the Insurance row's hardcoded em-dash value (9 distinct appearance points per rendered fixture across the 7 canonical + 1 synthesized), (b) the Insurance ARIA label's separator (`Insurance for {firstName} — not yet on file, placeholder`). The curly apostrophe `\u2019` appears in: the Insurance stub message (`{firstName}'s insurance isn't on file yet`). The opening / closing double-quote smart glyphs (U+201C / U+201D) are NOT used by this section (unlike PD-881's nickname rendering). PD-888 verifies glyph correctness via the DevTools console probe in §3.5 (character-code assertion on each probe-reachable text node).

This test is explicitly **about device and browser parity** of the **health-basics surface as it stands today** (post-PD-887 + PD-3783). It is **not** a redesign round — any new affordance the tester wants (an Edit button, an inline editor, an `Add allergy` CTA, a real insurance model, dose / frequency parsing of medication strings, a link from an allergy row to the corresponding medical record, a pronoun field, locale-aware medication units) goes into a separate **"Design feedback"** tab per §7 and maps to an existing PD-885 deferred-decisions row or to PD-904+ (in-place editor) / PD-879+ (PART 2 data wiring) / future insurance ticket.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | The health-basics section renders one `<Card>` containing one `<CardContent>` containing one `<dl className="m-0 flex flex-col">` of exactly 5 children (the field rows) plus an optional `<div role="status">` sibling of the `<dl>` (rendered after the `<dl>`, inside the same `<CardContent>`) | `HealthBasicsSection.tsx` JSX render |
| C2 | The section is composed into the page via the `health-basics` registry entry at priority 15. The page's mapping (`page.tsx`) wraps each registry entry in `<section id="section-{id}" aria-labelledby="section-{id}-heading">` containing the page-owned `<h2>{label}</h2>` and `<p>{description}</p>` and the rendered `<Component profile={profile} />`. The health-basics `<section>` sits SECOND in the section stack (priority 15), immediately below Personal information (priority 10) and above Medical records (priority 20) | `section-registry.ts` `health-basics` entry; `page.tsx` `sections` mapping |
| C3 | The Allergies row renders `<dt>Allergies</dt><dd>...</dd>` where the `<dd>` content branches on `profile.allergies`: `undefined` → `<span>—</span><span>Not yet recorded</span>`; `[]` → `<span>—</span><span>None recorded</span>`; non-empty array → `<ul class="list-none ...">` of `<li>` items, one per array entry, each rendered verbatim. The ARIA label on the wrapping `<div>` is `Allergies: {values-joined}` (Live) / `No allergies recorded for {firstName}` (Live-zero) / `Allergies not yet recorded for {firstName}` (Absent) | `HealthBasicsSection.tsx` `ListFieldRow` + Allergies row render |
| C4 | The Conditions row renders identically to the Allergies row but sourcing from `profile.conditions` and using the Conditions copy strings (same `None recorded` Live-zero micro-line, same `Not yet recorded` Absent micro-line, different ARIA templates and label) | `HealthBasicsSection.tsx` `ListFieldRow` + Conditions row render |
| C5 | The Medications row renders identically to the Allergies and Conditions rows but sourcing from `profile.medications` and using the Medications copy strings. Each `<li>` renders the medication string verbatim (dose + frequency strings like `Metformin 500 mg, twice daily` are not parsed) | `HealthBasicsSection.tsx` `ListFieldRow` + Medications row render |
| C6 | The Primary provider row branches on `profile.primaryProvider`. When undefined, value is `—`, micro-line is `Not yet recorded`, ARIA is `Primary provider not yet recorded for {firstName}`. When present, the `<dd>` renders the `name` as the primary value span, followed by optional facet spans (one per present facet): `Phone {phone}` if `primaryProvider.phone` is defined, `Email {email}` if `primaryProvider.email` is defined. ARIA is `Primary provider: {name}` | `HealthBasicsSection.tsx` `ProviderFieldRow` + Primary provider row render |
| C7 | The Insurance row always renders Placeholder (Regime C): label `Insurance` with adjacent `<span class="...uppercase tracking-wider...">Placeholder</span>` badge, value `—` (U+2014), micro-line `Not yet on file`, ARIA `Insurance for {firstName} — not yet on file, placeholder`. Tap fires `view-insurance-stub` then reveals the stub message: `Insurance details (plan, member ID, group number) will live here once we model them. {firstName}'s insurance isn't on file yet.` | `HealthBasicsSection.tsx` `InsuranceFieldRow` + `handleStubTap('view-insurance-stub')` |
| C8 | The placeholder value across all em-dash branches is the literal em-dash character (U+2014, `—`). NOT `&mdash;` (HTML entity), NOT `--` (ASCII double-hyphen), NOT `…`, NOT `?`, NOT `N/A`, NOT empty | `HEALTH_BASICS_COPY.defensiveEmpty.value`; `HEALTH_BASICS_COPY.fields.insurance.placeholderValue` |
| C9 | The 5 rows render in a fixed DOM order across all breakpoints: Allergies → Conditions → Medications → Primary provider → Insurance. The order is encoded in JSX source; reordering it requires editing `HealthBasicsSection.tsx` | `HealthBasicsSection.tsx` JSX render order |
| C10 | The section uses no responsive grid — it renders a single vertical column on every breakpoint. Each row is full-width within the `<Card>`. No `sm:` / `md:` / `lg:` Tailwind variants are applied to the `<dl>` or its children that change the layout direction | `HealthBasicsSection.tsx` (no responsive grid classes) |
| C11 | Each Regime-B list row renders inside a `<div>` with the row class (`flex flex-col gap-tight border-b border-border/40 py-sm last:border-b-0 last:pb-0 first:pt-0`) and the `aria-label` attribute carrying the branch-appropriate ARIA template. The inner `<dt>` carries the label; the `<dd>` carries either the em-dash value + micro-line stack (em-dash branches) or the `<ul>` of `<li>` items (Live branch) | `HealthBasicsSection.tsx` `ListFieldRow` component |
| C12 | The Primary provider row's `<div>` wrapper has the same row class. The `<dd>` contains a `<span>` for the name as the primary value, followed by zero-to-two `<span>` facet children. Absent facets render NOTHING (no empty span, no placeholder) | `HealthBasicsSection.tsx` `ProviderFieldRow` component |
| C13 | The Insurance row renders inside a `<button type="button">` wrapping the row content. The button has `min-h-[44px]` (touch-target floor), `focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2` (focus ring), `hover:bg-foreground-muted/30` (hover affordance), `last:border-b-0 last:pb-0 first:pt-0` (border behaviour), and `text-left` (label / value alignment matches the read-only rows). The `aria-label` carries the Insurance ARIA template; the inner `<dt>` / `<dd>` retain semantic structure | `HealthBasicsSection.tsx` `InsuranceFieldRow` component |
| C14 | The three list-field Live-zero micro-lines are identical (`None recorded`); the three list-field Absent micro-lines are identical (`Not yet recorded`). The Primary provider Absent micro-line matches (`Not yet recorded`). The Insurance micro-line is distinct (`Not yet on file` — reflects the "file" metaphor specific to insurance documents, not "recorded") | `HEALTH_BASICS_COPY.fields.<X>.microLineLiveZero` / `.microLineAbsent` / `.microLine` |
| C15 | The three list-field ARIA templates are structurally identical (`{field}: {value}` / `No {field} recorded for {firstName}` / `{field} not yet recorded for {firstName}`) and differ only in the field noun (lowercase sentence-case). The Primary provider ARIA templates mirror them (`Primary provider: {value}` / `Primary provider not yet recorded for {firstName}`) minus the Live-zero variant (provider has no Live-zero branch). The Insurance ARIA template is distinct (`Insurance for {firstName} — not yet on file, placeholder`) | `HEALTH_BASICS_COPY.fields.<X>.ariaTemplate*` |
| C16 | The DTO schema extensions: `PrimaryProviderDtoSchema` (name required, phone/email nullable); four new `ProfileDtoSchema` fields `allergies`, `conditions`, `medications` as `z.array(z.string()).nullable()` and `primary_provider` as `PrimaryProviderDtoSchema.nullable()`. The fixture seeding must produce wire-parsable payloads for every canonical fixture AND the synthesizer | `src/lib/dto/profile.ts` `PrimaryProviderDtoSchema` + the four new `ProfileDtoSchema` fields |
| C17 | The domain extensions: `PrimaryProvider` interface (name required, phone/email optional); four new `DetailProfile` optional properties `allergies?: string[]`, `conditions?: string[]`, `medications?: string[]`, `primaryProvider?: PrimaryProvider`. The consumer code pattern-matches on presence (`profile.allergies === undefined`, `profile.allergies?.length === 0`, `profile.allergies?.length > 0`) | `src/lib/profile-detail/types.ts` `PrimaryProvider` + `DetailProfile` |
| C18 | The mapper `toDetailProfile` collapses null → undefined at the array level (`dto.allergies ?? undefined` preserves `[]`, collapses `null`), AND at the provider object level (`toPrimaryProvider(dto.primary_provider)` returns `undefined` when input is `null`, else returns `{ name, phone?, email? }` with facet-level null → undefined collapsing). Preserving `[]` is the load-bearing invariant — a regression that collapses `[]` to `undefined` merges Live-zero into Absent | `src/lib/mappers/profile.ts` `toPrimaryProvider` + the four mapper lines |
| C19 | The fixture seed matrix (PD-3783 Phase A, per PD-887 Appendix C): `sophia` = Live allergies + Absent conditions/meds + Live provider (all facets). `james` = Absent allergies + Live conditions (2) + Live medications (2) + Live provider (name-only). `margaret` = Live-zero allergies + Live conditions (1) + Absent meds + Absent provider. `uncle-robert` = Live allergies (2) + Live-zero conditions + Live medications (1) + Live provider (name + phone). `son-ethan` = Absent allergies + Absent conditions + Live-zero medications + Absent provider. `baby-liam`, `self`, synthesized = all four Absent | `src/lib/api/_mocks/profile-fixtures.ts` |
| C20 | Tap on the Insurance row fires `handleStubTap('view-insurance-stub')` which: (a) emits the telemetry breadcrumb via `trackHeroAction('view-insurance-stub', { profileId, profileType })`, (b) clears any outstanding stub timer (`clearTimeout(stubTimerRef.current)`), (c) sets `activeStub` to `'view-insurance-stub'`, (d) starts a fresh 6000 ms `setTimeout` that sets `activeStub` back to `null`. The emit happens BEFORE the timer logic | `HealthBasicsSection.tsx` `handleStubTap` |
| C21 | The shared stub-message slot renders as `<div role="status" className="mt-sm rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary">{stubMessage}</div>` ONLY when `activeStub === 'view-insurance-stub'`. The `mt-sm` separates the message from the `<dl>` above. The slot is rendered AFTER the `<dl>`, INSIDE the same `<CardContent>` | `HealthBasicsSection.tsx` stub render |
| C22 | The single-slot rule: only ONE `<div role="status">` exists in the section at any moment. Re-tapping Insurance mid-window calls `clearTimeout` on the existing timer, sets `activeStub` to the same id (DOM unchanged — React doesn't re-render), and starts a fresh 6000 ms timer | `HealthBasicsSection.tsx` `handleStubTap` (`clearTimeout` always runs first) |
| C23 | On unmount (e.g. navigating away from the profile), the `useEffect` cleanup runs `clearTimeout(stubTimerRef.current)` so no orphan timer fires after the component is gone. The cleanup is dependency-free (`useEffect(..., [])`) so it runs only on unmount, not on every prop change | `HealthBasicsSection.tsx` `useEffect` cleanup |
| C24 | The telemetry breadcrumb shape is `[hero-action] { action: 'view-insurance-stub', profileId: <segment>, profileType: <kebab-case-domain-enum>, at: <ISO-8601> }`. Same payload shape as PD-873 H16, PD-877 C24, PD-881 C24 | `hero-telemetry.ts` `trackHeroAction` |
| C25 | The closed enum `HEALTH_BASICS_ACTION_IDS` defines exactly 1 event: `view-insurance-stub`. The `*-stub` suffix marks events whose tap does NOT navigate (consistent with `view-medications-stub`, `view-providers-stub`, `view-identifiers-stub`, `edit-profile-stub`). The single-event scope reflects the section being read-only at v1 except for Insurance — other edit affordances land with PD-904 | `hero-telemetry.ts` `HEALTH_BASICS_ACTION_IDS` |
| C26 | The `ProfileDetailActionId` union now includes `HealthBasicsActionId`: `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId \| HealthBasicsActionId`. The `trackHeroAction` signature accepts the union (no signature change — the union widening is additive, same pattern as PD-881 C26) | `hero-telemetry.ts` `ProfileDetailActionId` + `trackHeroAction` signature |
| C27 | The field labels rendered to the user match `HEALTH_BASICS_COPY.fields.<X>.label` exactly: `Allergies`, `Conditions`, `Medications`, `Primary provider`, `Insurance`. All sentence case (per PD-887 §4), no terminal punctuation, no all-caps (the `text-xs font-semibold uppercase tracking-wider` Tailwind classes apply visual uppercase via CSS `text-transform: uppercase` — the underlying string is sentence case). The facet labels `Phone` and `Email` are also sentence case | `HEALTH_BASICS_COPY.fields.<X>.label` / `.facetPhone` / `.facetEmail` |
| C28 | The ARIA labels rendered for screen readers match `interpolate(HEALTH_BASICS_COPY.fields.<X>.ariaTemplate*, vars)`. Examples for `Sophia` (Live allergies, Live provider): `Allergies: Peanuts (anaphylaxis)`, `Primary provider: Dr. Helen Carter`. For `Margaret` (Live-zero allergies): `No allergies recorded for Margaret`. For `Ethan` (Live-zero medications): `No medications recorded for Ethan`. For `Uncle Robert` (Live allergies: `["Shellfish","Latex"]`): `Allergies: Shellfish, Latex` (joined with comma-space) | `HEALTH_BASICS_COPY.fields.*.ariaTemplate*` + `interpolate()` |
| C29 | The section component renders ZERO headings of its own. The `<h2>Health basics</h2>` and `<p>Allergies, conditions, medications, primary provider, and insurance.</p>` come from `page.tsx`'s registry mapping wrapping the `<Component>`. PD-888 verifies the section component doesn't introduce a new `<h1>` / `<h2>` / `<h3>` inside the `<Card>` | `HealthBasicsSection.tsx` (no heading elements); `page.tsx` `sections.map(...)` wrapping |
| C30 | Heading hierarchy on the page (post-PD-3783): 1× `<h1>` (display name from the hero) + 1× `<h2>` (visually-hidden Profile summary from PD-877) + 5× `<h2>` (one per registry section, including Health basics). Total = 7 headings on success (up from PD-881's 6). PD-888 verifies the Health basics `<h2>` exists and is the third in DOM order | inherited from PD-868 / PD-873 / PD-877 / PD-881, bumped by PD-3783 |
| C31 | Keyboard reachability on the section: Tab order from the end of Personal information's last focusable element (Optional identifiers button, per PD-881 C31) is — into the health-basics section's content — exactly ONE focusable element: the Insurance `<button>`. The four Regime-B rows (Allergies, Conditions, Medications, Primary provider) contribute zero focusable elements. After Insurance, focus moves on to Medical records' section-stub container (which itself has no focusable interior in v1, so focus then moves to the next interactive surface further down the page) | `HealthBasicsSection.tsx` `<button>` (single focusable) |
| C32 | The Insurance `<button>` has a visible focus ring under keyboard focus: `focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2`. Mouse focus does NOT show the ring (`focus:outline-none` plus `focus-visible:` handles the keyboard-vs-mouse distinction per modern browsers' `:focus-visible` semantics). Hover also shows a subtle background-tint affordance (`hover:bg-foreground-muted/30`) | `HealthBasicsSection.tsx` `InsuranceFieldRow` className |
| C33 | Touch target on the Insurance `<button>`: `min-h-[44px]`. The natural row height (label + badge + em-dash value + micro-line stack at the spec'd typography sizes) clears 44px easily; the explicit floor catches the regression case | `HealthBasicsSection.tsx` `InsuranceFieldRow` `min-h-[44px]` |
| C34 | The synthesized profile path: visiting `/family-vault/<random-uuid>` renders the section with all four Regime-B rows in the Absent branch (em-dash + `Not yet recorded`) and the Insurance row in the Placeholder branch. All ARIA labels include the first name `Newly created profile` (with space) interpolated correctly: `Allergies not yet recorded for Newly created profile`, `Insurance for Newly created profile — not yet on file, placeholder`, etc. | `synthesizeProfileDto`; `ListFieldRow` / `ProviderFieldRow` Absent branches; ARIA template interpolation |
| C35 | Reduced-motion respect: under `prefers-reduced-motion: reduce`, the `<button>`'s focus ring and hover transitions are suppressed (the existing primitive's reduce-motion handling, NOT a new branch in the section). The section introduces no new motion of its own. Tapping the Insurance row under reduced-motion must NOT animate any property | inherited from `<Card>` primitive + browser CSS `prefers-reduced-motion` |
| C36 | Registry-length-parity invariant: `PROFILE_SECTIONS.length` is exactly 5 post-PD-3783; `loading.tsx` renders exactly 5 dashed-border section-skeleton cards during suspense. Both values must stay in lockstep — any subtask that bumps one without bumping the other violates PD-855 §F §8 | `section-registry.ts` `PROFILE_SECTIONS` + `loading.tsx` `Array.from({ length: 5 })` |

### PD-885 parent AC mapping

| PD-885 AC bullet | How this test validates it |
|---|---|
| *"Display allergies, conditions, medications, primary provider, and insurance placeholder."* | S1 (section render) + S2 (per-field-regime branches across the 8 fixture shapes) + S3 (list-field `<ul>` semantics) + S4 (provider facet optionality) + S5 (Insurance Regime-C + badge) — together verify all five fields are present and render per PD-887 §2. |
| *"Section visually supports future live data."* | S6 (schema pass-through: DTO → domain → UI) + S7 (fixture matrix renders identically to what a real backend payload would produce) + S16 (the synthesized-profile path proves the Absent branch renders gracefully when no live data exists) — together verify the section's surface is data-shape-agnostic: any valid `DetailProfile` renders without the UI changing structurally. |
| *"Section is accessible across input modalities."* (implicit from PD-851 ADR-6 inheritance) | S10 (heading hierarchy + landmark inventory, 7 / 8 respectively post-PD-3783) + S11 (screen-reader announcement matrix per AT, including list semantics on the three list fields) + S12 (keyboard reachability + focus ring) + S13 (touch-target audit on Insurance) — together exercise the four AT/input-modality combos. |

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

> **Why iPad portrait + landscape is P0** (mirrors PD-881, extended for the new list-row content density): the section renders the same vertical stack on every breakpoint, so portrait vs. landscape doesn't change the layout. PD-888's iPad coverage is for **content reflow within the list rows** — long medication strings (e.g. `Lisinopril 10 mg, daily` on `james`, or a hypothetical `Hydroxychloroquine 400 mg twice daily for 30 days with food`) must wrap cleanly inside each `<li>` without overflowing the `<Card>`. Multi-item lists (e.g. `uncle-robert`'s 2-item Allergies) must also wrap cleanly — each `<li>` on its own visual line, bullets suppressed, adjacent items separated by `gap-tight` vertical spacing. Verify by setting the viewport to iPad portrait (768×1024) and navigating to `james` + `uncle-robert`; no list item should push the row's right edge beyond the card.
>
> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (new failure mode relative to PD-881): the Insurance row carries the inline `Placeholder` badge adjacent to the `<dt>` label. On a 320px viewport, the badge + label must stay on a single line without overflowing the row. The badge uses `text-[10px]` font sizing and `px-xs py-0` padding — tight but readable. If the badge wraps to a second line (which would indicate a flex-direction regression or a padding overhang), that's Severity Medium. Also verify: the Insurance row's button content (label + badge + em-dash + micro-line) must render vertically stacked inside a single tappable 44×44 px region with no horizontal scroll at 320px width.
>
> **Why Edge is P0 alongside Chrome on Windows** (consistency with PD-873 / PD-877 / PD-881): Edge ships with the same Chromium engine but its em-dash rendering at the `text-muted-foreground` colour stop can differ subtly from Chrome's at sub-pixel precision. The em-dash appears in nine places per rendered fixture (4 Regime-B row em-dash branches + 1 Insurance em-dash + ARIA label separator + the 3 potential list-row em-dash values when all three are in an em-dash branch). A font-fallback regression that renders any em-dash as a thin hyphen-width glyph is a Severity Medium finding.
>
> **Why Firefox is P1 not P0** (asymmetric with PD-873 / PD-877 / PD-881): there's no URL-encoding contract on this surface (Insurance tap is in-page only, no navigation). Firefox's load is one tester per OS to confirm the curly apostrophe (U+2019) in the Insurance stub message renders correctly (Firefox's font fallback for typographic apostrophes can differ from Chromium's on Windows builds without ClearType-friendly fonts).

### Assistive-tech matrix (the screen-reader test-of-record — see S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The three-branch regime dispatch is the load-bearing correctness test for this ticket** (no analog in any prior PD-851 surface — PD-881's Optional fields have two branches). Four Regime-B fields × three branches = 12 distinct render paths, plus the Insurance row's single Placeholder path = 13 total. The riskiest branches are:
  - **Live-zero** (`[]`) — only 3 fixtures in the matrix hit it (`margaret`'s allergies, `uncle-robert`'s conditions, `son-ethan`'s medications). A mapper regression that collapses `[]` to `undefined` silently turns these into Absent — the render still succeeds, but the micro-line flips from `None recorded` to `Not yet recorded`. Verify by inspecting the three specific (fixture, field) pairs against Appendix B.
  - **Provider facet partial-presence** — only `uncle-robert` has the name+phone combination; no fixture has the name+email combination. Verify name+email via the React DevTools mutation path in S4 (mutate `sophia.primaryProvider.phone = undefined` and observe only the email facet renders; then mutate `email = undefined` too and observe only the name renders).

- **The Insurance tap-stub mechanic** is the only interactive element on the surface and the most fragile interaction guarantee. Tap the row, observe the message appear directly below the `<dl>`. Wait 6 seconds — the message must auto-dismiss. Re-tap during the visible window — the timer resets (the message stays visible for a fresh 6 s, not vanish at the original 6-s mark). Navigate away within 3 seconds — return after 10 s — the message must NOT be visible (cleanup ran on unmount). Any of these mechanics breaking is at least Severity Medium. This mirrors PD-881 S5–S6 exactly; regression risk is low because the pattern is copy-pasted from `PersonalInformationSection.tsx`, but verify because any divergence would indicate the shared pattern drifted.

- **The list-row `<ul>` semantic structure** is a new pattern for the profile-detail page. Allergies, Conditions, and Medications render `<ul class="list-none ...">` inside the `<dd>`. PD-888 verifies: (a) the `<ul>` exists (the list items aren't inline-concatenated into a single `<span>`), (b) each list item is a `<li>` (not a `<div>` or `<p>`), (c) `list-style: none` is applied via CSS so no visual bullets appear (the list semantics are for AT only), (d) screen readers announce `list with N items` followed by each item. A regression that renders the items as a single comma-separated string loses the list semantics entirely — Severity High.

- **The Insurance `Placeholder` badge is the only uppercase-visual token in the section** (and the only badge anywhere in the profile-detail page as of the PD-3783 landing). Its rendering risk: (a) the CSS `text-transform: uppercase` applies visual uppercase; the underlying string is sentence-case `Placeholder` — assistive tech must announce "Placeholder" (mixed case), NOT "P-L-A-C-E-H-O-L-D-E-R" (letter-by-letter, which would happen if the string were `PLACEHOLDER` in source). (b) The badge's background (`bg-border/60`) must render visibly against the surrounding `<dt>` label text — a colour-token regression that makes the badge invisible would silently remove the Placeholder signal.

- **The empty-branch ARIA labels have two distinct wordings** (`No X recorded for {firstName}` for Live-zero vs. `X not yet recorded for {firstName}` for Absent). On `margaret` (Live-zero allergies), the Allergies row's `aria-label` must be `No allergies recorded for Margaret` — NOT `Allergies not yet recorded for Margaret` (the Absent wording). On `self` (Absent allergies), the Allergies row's `aria-label` must be `Allergies not yet recorded for You` — NOT `No allergies recorded for You` (the Live-zero wording). This is the ARIA analog of the visible-micro-line distinction in the Live-zero vs. Absent bullet above; PD-888 verifies both concurrently.

- **The first-name-interpolation on Ethan** (`son-ethan`) — the fixture's `first_name` is `Ethan`, not `Son`. The `son-ethan` id is the URL slug, not the first name. Every ARIA label that includes `{firstName}` must substitute `Ethan`, NOT `Son` or `son-ethan`. Verify on the Live-zero medications ARIA: `No medications recorded for Ethan` (NOT `No medications recorded for son-ethan`).

- **The Primary provider name's defensive rendering**. `profile.primaryProvider?.name` is required when the provider object exists (the DTO schema enforces `name: z.string().min(1)`). If a future backend regression sent `primary_provider: { name: "", phone: "555-0142", email: null }`, the DTO parse would fail (Zod's `.min(1)` throws on empty). PD-888 doesn't test the backend-regression path (the DTO boundary catches it), but does verify via React DevTools mutation: mutate `profile.primaryProvider.name = ""` and observe the component doesn't crash — the name row renders the empty-name branch gracefully. (Currently the component does not have a specific empty-name guard — it'll render `<span></span>` for the name span, showing just the facets. Severity Medium if that's the case; log and decide.)

- **The medications string is opaque at v1** (PD-887 §2.3). Strings like `Metformin 500 mg, twice daily` are rendered verbatim as single `<li>` items — not parsed into name + dose + frequency. PD-888 verifies by inspecting the rendered HTML: `<li>Metformin 500 mg, twice daily</li>` as one text node, not `<li>Metformin</li><li>500 mg</li><li>twice daily</li>`. The natural commas in the medication string are part of the list-item text, NOT list-item separators.

- **The `<ul>` list-none is the semantic-vs-visual separation**. The three list fields use `<ul class="... list-none ...">` — the `list-none` utility suppresses the visual bullet disc. AT users still hear "list, N items" from the `<ul>` semantic (the AT doesn't care about CSS `list-style`). Sighted users see a clean vertical stack with no bullet overhead. Verify by inspecting the computed CSS `list-style-type: none` on the `<ul>` and confirming VoiceOver / NVDA announce the list structure.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings` → 7 on success (PD-881's 6 + the new Health basics h2). Filter by `Buttons` → 2 from the sections (Optional identifiers from PD-881 + Insurance from PD-888) plus 2 from PD-877's stub cards plus the hero's buttons. Filter by `Form fields` → 0 (both sections are read-only; `<dl>` / `<dt>` / `<dd>` are not form controls). Filter by `Lists` → 3 new list items visible depending on fixture (one per Live-branch list-field render in the section).

- **VoiceOver iOS rotor → Lists**: should list the 0–3 `<ul>` elements in the Health basics section depending on the fixture's regime branches. On `james`, 2 lists (Conditions + Medications, both Live with 2 items each). On `uncle-robert`, 2 lists (Allergies 2 items + Medications 1 item). On `son-ethan`, 0 lists (all fields Absent + Live-zero, no Live branch renders a `<ul>` — Live-zero still renders the em-dash + micro-line, not a list). Verify the rotor list count matches the expected fixture-regime.

- **TalkBack DOM-order traversal across the section**: swiping right from the page-level `<h2>Health basics</h2>` heading lands on the first row's `aria-label` text. The four Regime-B rows traverse as single-chunk announcements via the `aria-label` on the wrapping `<div>`. The Insurance row announces as a button with the Insurance ARIA label. If TalkBack reads the `<dt>` and `<dd>` separately (announces `Allergies` then `Peanuts anaphylaxis` as two chunks, skipping the `aria-label`) — that's expected behaviour for definition lists in some TalkBack versions; the ARIA label serves as the canonical single-chunk read for AT versions that honour `aria-label` on generic containers.

- **Microcopy parity sweep across the rendered DOM** (PD-887 Appendix A is the truth). Open `/family-vault/sophia` and run the DevTools console probe (provided in §3.5). Every label, facet label, value, micro-line, badge, ARIA label, and stub message must match the constant exactly. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-888 catches it on the test pass.

- **Em-dash rendering across the font stack** (same risk as PD-881's Optional identifiers em-dash — amplified here because there are up to 9 em-dash appearance points per rendered fixture). Inspect the rendered text nodes; the character should be U+2014 (em-dash). If any one em-dash renders as the `.notdef` square or a thin hyphen, log as Severity Low (polish issue — won't block ship but should be addressed in a font-stack ticket).

- **Curly apostrophe rendering for the Insurance stub message**: the message contains `{firstName}'s insurance isn't on file yet` using U+2019. Verify by tapping Insurance on any fixture and inspecting the rendered text node's character codes — the apostrophes in `{firstName}'s` and `isn't` must both be U+2019 (`\u2019`), NOT the ASCII straight apostrophe U+0027. Font-fallback issues for U+2019 are rare but possible on stripped-down enterprise Windows builds.

- **Registry-length-parity re-verification** (PD-855 §F §8). The `loading.tsx` skeleton count must be 5 (post-PD-3783 bump). Throttle the network to `Slow 3G` in DevTools → Network panel, navigate to any fixture URL, and count the dashed-border placeholder cards in the section-stack area during the suspense window. Count of 5 = pass; count of 4 = invariant violated. Also verify `getOrderedProfileSections().length === 5` via the React DevTools inspection of the `page.tsx` component (the `sections` prop passed to `ProfileDetailShell` should have 5 entries in order).

- **Reduced-motion baseline**: the section has transitions on the Insurance button's `transition-colors` on hover and `focus-visible:ring` on keyboard focus. Under `prefers-reduced-motion: reduce`, both must resolve without an easing curve (instant swap). The stub message's appearance is synchronous (no transition) — reduced-motion has no effect. The section introduces no new entrance/exit animations of its own.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-888 is mock-mode-only; the real-backend QA pass lands when the backend lands.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the per-shape URLs in §3.4. Because S15 tests the wizard → Success → primary CTA → section round-trip, also walk the wizard once per session to refresh the synthesized-profile path.
- For the three-branch regime sweep (S2), the seeded allergies / conditions / medications / provider values are fixed per PD-887 Appendix C. Testers don't need to mutate fixtures — visiting each canonical seed exercises the corresponding regime branch.
- For the registry-length-parity re-verification (S14), throttle the network to `Slow 3G` in DevTools → Network panel to extend the suspense window; five dashed-border placeholder cards should be visible during the loading state.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-887 microcopy spec + the PD-881 QA plan (the sibling with the shared tap-stub pattern) + the PD-855 §F §8 invariant reference.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the telemetry breadcrumb verification (S6), the banned-strings sweep (S15), the heading / landmark verification (S10), the DTO / domain inspection (S7), the network throttle for loading-parity (S14), and the microcopy parity probe (S17).
- React DevTools browser extension installed — required for inspecting `<HealthBasicsSection>` state (`activeStub`, `stubTimerRef.current`), confirming the per-row resolution functions branch correctly per fixture, AND for the facet-optionality mutation verification (S4 part-c).
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the curly-apostrophe glyph parity check (S15 stub-message leg).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — tuned for PD-888

Eight named ID shapes that together exercise every documented field-regime branch (PD-887 §2 + §3), every provider-facet combination, and the synthesized-fallback path. Each shape is a URL to navigate to; the tester confirms the rendered surface matches the expected description, then runs the relevant scenarios with that shape.

| # | Shape name | URL | Allergies | Conditions | Medications | Primary provider | Notes |
|---|---|---|---|---|---|---|---|
| **A** | Self minimal — all Absent | `/family-vault/self` | **Absent** | **Absent** | **Absent** | **Absent** | Telemetry `profileType: "self"`. Critical for verifying all four Regime-B Absent branches together on a single fixture + the Absent ARIA templates with `firstName: "You"`. |
| **B** | Daughter — Live allergies + Live provider (all facets) | `/family-vault/sophia` | **Live** (`["Peanuts (anaphylaxis)"]`) | **Absent** | **Absent** | **Live** (Dr. Helen Carter, phone + email) | Telemetry `profileType: "child"`. Critical for verifying the Live single-item list rendering, the provider name+phone+email rendering with both facets, and mixed (Live, Absent) per-fixture state. |
| **C** | Spouse — Live conditions + Live medications + Live provider (name-only) | `/family-vault/james` | **Absent** | **Live** (`["Type 2 diabetes","Hypertension"]`) | **Live** (`["Metformin 500 mg, twice daily","Lisinopril 10 mg, daily"]`) | **Live** (Dr. Ahmed Khan, name-only) | Telemetry `profileType: "spouse"`. Critical for verifying multi-item list rendering (2 items each) on two fields concurrently + the provider name-only branch (no facet spans render) + medication strings with embedded commas rendered verbatim. |
| **D** | Mother — Live-zero allergies + Live conditions + Absent provider | `/family-vault/margaret` | **Live-zero** (`[]`) | **Live** (`["Osteoarthritis"]`) | **Absent** | **Absent** | Telemetry `profileType: "care-managed"` (kebab-case domain enum, NOT `care_managed` wire enum — same parity check as PD-877 S2 / PD-881 S6). Critical for the Live-zero allergies branch (one of only 3 in the matrix) + the ARIA `No allergies recorded for Margaret`. |
| **E** | Newly-created baby — all Absent | `/family-vault/baby-liam` | **Absent** | **Absent** | **Absent** | **Absent** | Telemetry `profileType: "child"`. Critical for the first-name interpolation with a shorter name (`Liam`, not `You`) on all four Absent branches concurrently + verifying the `isNewlyCreated: true` hero-note doesn't spill into the section. |
| **F** | Uncle — Live allergies (2 items) + Live-zero conditions + Live medications + Live provider (name + phone) | `/family-vault/uncle-robert` | **Live** (`["Shellfish","Latex"]`) | **Live-zero** (`[]`) | **Live** (`["Warfarin 5 mg, daily"]`) | **Live** (Dr. Priya Desai, name + phone) | Telemetry `profileType: "dependent"`. **Critical:** the only fixture that exercises the provider name+phone-only-without-email branch + the Live-zero conditions branch (one of only 3 in the matrix) + a 2-item allergies list concurrently with a 1-item medications list. |
| **G** | Synthesized — wizard-style UUID | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | **Absent** | **Absent** | **Absent** | **Absent** | Telemetry `profileType: "dependent"`. First-name `Newly created profile` (with space) interpolated into all Absent ARIA labels correctly. Verify Insurance ARIA: `Insurance for Newly created profile — not yet on file, placeholder`. |
| **H** | Child Ethan — Live-zero medications + all others Absent | `/family-vault/son-ethan` | **Absent** | **Absent** | **Live-zero** (`[]`) | **Absent** | Telemetry `profileType: "child"`. **Critical:** the **only** fixture in the matrix that exercises the Medications Live-zero branch. The `son-ethan.medications = []` seed is the PD-887 §2.7 coverage-gap fix; regressing this seed back to Absent silently reduces coverage. |

All shapes A–G are P0 (must walk on every P0 device — they cover the complete 4-field × 3-regime × 4-provider-shape matrix). Shape H is **P0-critical** because it's the only Medications-Live-zero fixture; at least one full walk per P0 device is required. Shapes C, F, H also exercise the list-rendering tests (S3).

**Why these eight shapes:**
- Shapes A through F and H are the seven canonical seeded fixtures.
- Shape G covers the synthesized fallback — the wizard's destination, the most common production path for first-time arrivals.
- Coverage of the per-field × per-regime matrix (see Appendix B for the full grid):
  - **Allergies**: Live in 2 shapes (B, F); Live-zero in 1 shape (D); Absent in 5 shapes (A, C, E, G, H).
  - **Conditions**: Live in 3 shapes (C, D, F); Live-zero in 1 shape (F); Absent in 4 shapes (A, B, E, G, H).
  - **Medications**: Live in 2 shapes (C, F); Live-zero in 1 shape (H); Absent in 5 shapes (A, B, D, E, G).
  - **Primary provider**: Live (all facets) in 1 shape (B); Live (name-only) in 1 shape (C); Live (name+phone) in 1 shape (F); Absent in 5 shapes (A, D, E, G, H). Coverage gap (no fixture has Live (name+email)) — verified via S4 React DevTools mutation path.
  - **Insurance**: Placeholder in all 8 shapes (Regime C is always-on).

**Coverage gap to call out:** no fixture has a provider with `name + email` (without phone). PD-888's S4 part-c verifies this branch via React DevTools mutation on `sophia` (set `primaryProvider.phone = undefined`, observe the row renders name + email facet only). PD-888 does NOT propose adding a new fixture for this branch (would change the canonical-fixture surface and ripple into PD-873 / PD-877 / PD-881).

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the health-basics section should show, in DOM order: `<section id="section-health-basics" aria-labelledby="section-health-basics-heading">` (page-owned wrapper) → `<h2 id="section-health-basics-heading">Health basics</h2>` → `<p>Allergies, conditions, medications, primary provider, and insurance.</p>` → `<div className="glass rounded-card shadow-sm">` (the `<Card>`) → `<div className="p-md">` (the `<CardContent>`) → `<dl className="m-0 flex flex-col">` containing 5 child elements (4 `<div>` for Allergies / Conditions / Medications / Primary provider, 1 `<button>` for Insurance, each with the inner `<dt>` / `<dd>` structure); plus an optional `<div role="status">` (the shared stub message slot, only when `activeStub === 'view-insurance-stub'`) rendered as a sibling of the `<dl>`, after it, inside the same `<CardContent>`.
- **Chrome DevTools → Accessibility pane:** for the active section on shape **B** (`sophia`), the Accessibility tree should show: `region: Health basics` (the page-owned `<section>`), and inside it `heading: Health basics (level 2)` (the page-owned `<h2>`), then inside the `<Card>` no further landmarks. The Insurance `<button>`'s accessible-name should read `Insurance for Sophia — not yet on file, placeholder`. The four Regime-B rows have `aria-label` carrying the branch-appropriate ARIA template (e.g. `Allergies: Peanuts (anaphylaxis)` for sophia's Live branch, `Primary provider: Dr. Helen Carter`).
- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-888 inherits PD-881's landmark inventory and adds one (`region: Health basics`). Total landmarks on success: **8** (`main`, `nav: Breadcrumb`, `region: Sophia Williams` from the hero, `region: Profile summary` from PD-877, and 5× `region: <section label>` from the section stack — Personal information, Health basics, Medical records, Health timeline, Shared access). The verification: count the landmarks; if the count is 9, a new landmark has crept into the section component (Severity High); if it's 7, the section's outer `<section>` lost its `aria-labelledby` (Severity High).
- **Chrome DevTools → Console — JS probe for health-basics-surface state:**
  ```javascript
  // Run on /family-vault/sophia. Adapt for other shapes.
  const section = document.querySelector('section[id="section-health-basics"]');
  console.assert(section, 'health-basics section landmark missing');

  // Page-owned h2 — exists, correct text
  const h2 = section.querySelector('h2#section-health-basics-heading');
  console.assert(h2, 'health-basics <h2> missing');
  console.assert(h2.textContent === 'Health basics', `h2 text mismatch — got "${h2.textContent}"`);

  // Page-owned description — exists, correct text
  const desc = section.querySelector('p');
  console.assert(
    desc && desc.textContent === 'Allergies, conditions, medications, primary provider, and insurance.',
    `health-basics description mismatch — got "${desc?.textContent}"`
  );

  // Card + dl + 5 rows
  const card = section.querySelector('div.glass.rounded-card');
  console.assert(card, 'health-basics Card missing');
  const dl = card.querySelector('dl');
  console.assert(dl, 'health-basics <dl> missing');
  console.assert(dl.children.length === 5, `health-basics row count regression — got ${dl.children.length}`);

  // Row order: Allergies, Conditions, Medications, Primary provider, Insurance
  const labels = Array.from(dl.children).map(row => row.querySelector('dt')?.textContent.trim());
  console.assert(
    JSON.stringify(labels) === JSON.stringify([
      'Allergies', 'Conditions', 'Medications', 'Primary provider', 'Insurance'
    ]),
    `health-basics row order regression — got ${JSON.stringify(labels)}`
  );

  // Allergies row on Sophia: Live (list with 1 item)
  const allergiesRow = dl.children[0];
  console.assert(allergiesRow.tagName === 'DIV', 'Allergies row not <div> — should be read-only');
  const allergiesList = allergiesRow.querySelector('ul');
  console.assert(allergiesList, 'Allergies <ul> missing on Live branch');
  console.assert(allergiesList.children.length === 1, `Allergies item count — got ${allergiesList.children.length}`);
  console.assert(
    allergiesList.children[0].textContent.trim() === 'Peanuts (anaphylaxis)',
    `Allergies item text mismatch — got "${allergiesList.children[0].textContent}"`
  );
  console.assert(
    allergiesRow.getAttribute('aria-label') === 'Allergies: Peanuts (anaphylaxis)',
    `Allergies ARIA mismatch — got "${allergiesRow.getAttribute('aria-label')}"`
  );

  // Conditions row on Sophia: Absent (em-dash + micro-line)
  const conditionsRow = dl.children[1];
  console.assert(
    conditionsRow.textContent.includes('—') && conditionsRow.textContent.includes('Not yet recorded'),
    'Conditions absent branch missing em-dash or micro-line'
  );
  console.assert(
    conditionsRow.getAttribute('aria-label') === 'Conditions not yet recorded for Sophia',
    `Conditions absent ARIA mismatch — got "${conditionsRow.getAttribute('aria-label')}"`
  );

  // Medications row on Sophia: Absent
  const medsRow = dl.children[2];
  console.assert(
    medsRow.getAttribute('aria-label') === 'Medications not yet recorded for Sophia',
    `Medications absent ARIA mismatch — got "${medsRow.getAttribute('aria-label')}"`
  );

  // Primary provider row on Sophia: Live (name + phone + email)
  const providerRow = dl.children[3];
  console.assert(
    providerRow.textContent.includes('Dr. Helen Carter'),
    'Primary provider name missing'
  );
  console.assert(
    providerRow.textContent.includes('Phone 555-0142'),
    'Primary provider phone facet missing'
  );
  console.assert(
    providerRow.textContent.includes('Email helen.carter@example.com'),
    'Primary provider email facet missing'
  );
  console.assert(
    providerRow.getAttribute('aria-label') === 'Primary provider: Dr. Helen Carter',
    `Provider ARIA mismatch — got "${providerRow.getAttribute('aria-label')}"`
  );

  // Insurance row on Sophia: Placeholder (em-dash + badge + tap-stub)
  const insuranceRow = dl.children[4];
  console.assert(insuranceRow.tagName === 'BUTTON', 'Insurance row not <button> — tap-stub will not fire');
  console.assert(insuranceRow.getAttribute('type') === 'button', 'Insurance <button> missing type="button"');
  const badge = insuranceRow.querySelector('span.uppercase');
  console.assert(badge, 'Insurance Placeholder badge missing');
  console.assert(badge.textContent.trim() === 'Placeholder', `Badge text mismatch — got "${badge.textContent}"`);
  console.assert(
    insuranceRow.getAttribute('aria-label') === 'Insurance for Sophia — not yet on file, placeholder',
    `Insurance ARIA mismatch — got "${insuranceRow.getAttribute('aria-label')}"`
  );

  // Touch-target floor on Insurance <button>
  const rect = insuranceRow.getBoundingClientRect();
  console.assert(rect.height >= 44, `Insurance <button> height < 44 — got ${rect.height}`);
  console.assert(rect.width >= 44, `Insurance <button> width < 44 — got ${rect.width}`);

  // No stub message at initial paint
  const stubBefore = card.querySelector('div[role="status"]');
  console.assert(!stubBefore, 'Stub message present before tap — should only appear after tap');

  // Em-dash glyph parity across em-dash-branch rows (Conditions, Medications Absent on Sophia)
  // Sophia renders em-dash in Conditions (Absent) + Medications (Absent) + Insurance (Placeholder) — 3 em-dashes expected
  const emDashCount = (card.textContent.match(/\u2014/g) || []).length;
  console.assert(emDashCount >= 3, `Em-dash count on Sophia — got ${emDashCount}, expected ≥3`);

  console.log('✓ Health basics probe passed on Sophia');
  ```
- **Chrome DevTools → Console — Live-zero probe on Margaret:**
  ```javascript
  // Run on /family-vault/margaret.
  const section = document.querySelector('section[id="section-health-basics"]');
  const dl = section.querySelector('dl');

  // Allergies row on Margaret: Live-zero ([])
  const allergiesRow = dl.children[0];
  console.assert(
    !allergiesRow.querySelector('ul'),
    'Allergies on Margaret should NOT render a <ul> — it is Live-zero'
  );
  console.assert(
    allergiesRow.textContent.includes('—') && allergiesRow.textContent.includes('None recorded'),
    'Allergies Live-zero branch missing em-dash or "None recorded" micro-line'
  );
  console.assert(
    !allergiesRow.textContent.includes('Not yet recorded'),
    'Allergies Live-zero branch incorrectly showing Absent micro-line "Not yet recorded"'
  );
  console.assert(
    allergiesRow.getAttribute('aria-label') === 'No allergies recorded for Margaret',
    `Allergies Live-zero ARIA mismatch — got "${allergiesRow.getAttribute('aria-label')}"`
  );

  // Conditions row on Margaret: Live (1 item — Osteoarthritis)
  const conditionsRow = dl.children[1];
  const conditionsList = conditionsRow.querySelector('ul');
  console.assert(conditionsList, 'Conditions <ul> missing on Live branch');
  console.assert(conditionsList.children.length === 1, `Conditions item count — got ${conditionsList.children.length}`);
  console.assert(
    conditionsList.children[0].textContent.trim() === 'Osteoarthritis',
    `Conditions item text — got "${conditionsList.children[0].textContent}"`
  );

  console.log('✓ Health basics Live-zero probe passed on Margaret');
  ```
- **Chrome DevTools → Console — Multi-item list probe on Uncle Robert:**
  ```javascript
  // Run on /family-vault/uncle-robert.
  const section = document.querySelector('section[id="section-health-basics"]');
  const dl = section.querySelector('dl');

  // Allergies row on Robert: Live (2 items — Shellfish, Latex)
  const allergiesRow = dl.children[0];
  const allergiesList = allergiesRow.querySelector('ul');
  console.assert(allergiesList.children.length === 2, `Allergies item count — got ${allergiesList.children.length}`);
  console.assert(
    allergiesList.children[0].textContent.trim() === 'Shellfish',
    `Allergies item 1 — got "${allergiesList.children[0].textContent}"`
  );
  console.assert(
    allergiesList.children[1].textContent.trim() === 'Latex',
    `Allergies item 2 — got "${allergiesList.children[1].textContent}"`
  );
  console.assert(
    allergiesRow.getAttribute('aria-label') === 'Allergies: Shellfish, Latex',
    `Allergies Live ARIA mismatch — got "${allergiesRow.getAttribute('aria-label')}"`
  );

  // Conditions row on Robert: Live-zero ([])
  const conditionsRow = dl.children[1];
  console.assert(
    conditionsRow.getAttribute('aria-label') === 'No conditions recorded for Robert',
    `Conditions Live-zero ARIA mismatch — got "${conditionsRow.getAttribute('aria-label')}"`
  );

  // Medications row on Robert: Live (1 item — Warfarin 5 mg, daily)
  const medsRow = dl.children[2];
  const medsList = medsRow.querySelector('ul');
  console.assert(medsList.children.length === 1, `Meds item count — got ${medsList.children.length}`);
  console.assert(
    medsList.children[0].textContent.trim() === 'Warfarin 5 mg, daily',
    `Meds item text (embedded comma should be preserved verbatim) — got "${medsList.children[0].textContent}"`
  );

  // Primary provider on Robert: Live (name + phone, no email)
  const providerRow = dl.children[3];
  console.assert(
    providerRow.textContent.includes('Dr. Priya Desai'),
    'Provider name missing on Robert'
  );
  console.assert(
    providerRow.textContent.includes('Phone 555-0177'),
    'Provider phone missing on Robert'
  );
  console.assert(
    !providerRow.textContent.includes('Email'),
    'Provider email facet should NOT render on Robert (no email on fixture)'
  );

  console.log('✓ Health basics multi-item / Live-zero probe passed on Uncle Robert');
  ```
- **Chrome DevTools → Console — Ethan Live-zero Medications probe (the coverage-gap fix):**
  ```javascript
  // Run on /family-vault/son-ethan.
  const section = document.querySelector('section[id="section-health-basics"]');
  const dl = section.querySelector('dl');

  // Medications row on Ethan: Live-zero ([]) — the ONLY Live-zero medications fixture
  const medsRow = dl.children[2];
  console.assert(
    !medsRow.querySelector('ul'),
    'Medications on Ethan should NOT render a <ul> — it is Live-zero'
  );
  console.assert(
    medsRow.textContent.includes('—') && medsRow.textContent.includes('None recorded'),
    'Medications Live-zero branch missing em-dash or "None recorded" micro-line'
  );
  console.assert(
    medsRow.getAttribute('aria-label') === 'No medications recorded for Ethan',
    `Medications Live-zero ARIA mismatch — got "${medsRow.getAttribute('aria-label')}"`
  );

  // Other fields: Absent
  const allergiesRow = dl.children[0];
  console.assert(
    allergiesRow.getAttribute('aria-label') === 'Allergies not yet recorded for Ethan',
    `Allergies Absent ARIA mismatch`
  );

  console.log('✓ Health basics Ethan Live-zero probe passed');
  ```
- **Chrome DevTools → Console — Microcopy parity probe (paste after loading any fixture):**
  ```javascript
  // Compare rendered strings against HEALTH_BASICS_COPY. Fetched via module reflection
  // is not possible in a ship build — tester imports the constant manually for comparison.
  // See PD-887 Appendix A for the verbatim strings.
  const EXPECTED = {
    labels: ['Allergies', 'Conditions', 'Medications', 'Primary provider', 'Insurance'],
    badges: ['Placeholder'],
    microLines: {
      liveZero: 'None recorded',
      absent: 'Not yet recorded',
      insurance: 'Not yet on file'
    },
    facetLabels: ['Phone', 'Email']
  };

  const section = document.querySelector('section[id="section-health-basics"]');
  const dl = section.querySelector('dl');
  const labels = Array.from(dl.querySelectorAll('dt')).map(dt => dt.textContent.trim());
  console.assert(
    JSON.stringify(labels) === JSON.stringify(EXPECTED.labels),
    `Labels mismatch — got ${JSON.stringify(labels)}`
  );

  const badge = section.querySelector('span.uppercase');
  console.assert(
    badge && badge.textContent.trim() === 'Placeholder',
    `Badge text mismatch — got "${badge?.textContent}"`
  );

  // Banned strings sweep
  const banned = ['Coming soon', 'Coming in v2', 'Future release', 'TBD', 'N/A', 'your', 'Your',
                  'Add ', 'Edit ', 'Manage ', 'Remove ', 'Click here', 'Tap here', 'Loading...', 'Unknown'];
  const sectionText = section.textContent;
  for (const b of banned) {
    console.assert(!sectionText.includes(b), `Banned string found: "${b}"`);
  }
  // Exclamation mark sweep
  console.assert(!sectionText.includes('!'), 'Exclamation mark found — banned');

  console.log('✓ Health basics microcopy parity + banned-string sweep passed');
  ```

### Expected screen-reader announcements (spot-sample reference — verified in S11)

| AT | Action | Expected announcement (paraphrased — exact wording varies by AT) |
|---|---|---|
| NVDA | `H` to Health basics heading | `Health basics, heading, level 2` |
| NVDA | Arrow-down through rows on `sophia` | `Allergies: Peanuts (anaphylaxis)` → `Conditions not yet recorded for Sophia` → `Medications not yet recorded for Sophia` → `Primary provider: Dr. Helen Carter, Phone 555-0142, Email helen.carter@example.com` → `Insurance for Sophia — not yet on file, placeholder, button` |
| NVDA | Arrow-down through rows on `margaret` | `No allergies recorded for Margaret` → `Conditions: Osteoarthritis, list with 1 items, Osteoarthritis, out of list` (AT-specific list phrasing) |
| NVDA | Press Enter on Insurance button | activates handler; `role="status"` message is announced as live-region: `Insurance details (plan, member ID, group number) will live here once we model them. Sophia's insurance isn't on file yet.` |
| VoiceOver macOS | Rotor → Lists | On `james`: 2 lists (Conditions 2 items, Medications 2 items) |
| VoiceOver iOS | Rotor → Buttons | Insurance button surfaces as `Insurance for Sophia — not yet on file, placeholder` |
| TalkBack | Swipe-right through the section on `uncle-robert` | `Allergies: Shellfish, Latex` → `No conditions recorded for Robert` → `Medications: Warfarin 5 mg, daily` → `Primary provider: Dr. Priya Desai` (facets read as secondary content) → Insurance button |

---

## 4. Scenarios

### S1 — Section rendering + composition (C1, C2, C9) — **surface AC test**

For each P0 device, on each P0 shape (A–G + H):

1. Navigate from `/family-vault` to the shape's URL (via direct URL-bar entry).
2. Wait for the section to paint.
3. Inspect the rendered health-basics section via DevTools Elements panel.

**Must hold:**
- The section sits inside the parent shell's section column, between Personal information (priority 10) and Medical records (priority 20). The wrapping `<section id="section-health-basics">` renders the page-owned `<h2>Health basics</h2>` and `<p>Allergies, conditions, medications, primary provider, and insurance.</p>`, then the `<Card>` containing the section component.
- The section component renders: `<Card>` → `<CardContent>` → `<dl className="m-0 flex flex-col">` containing exactly 5 children, in fixed DOM order: Allergies → Conditions → Medications → Primary provider → Insurance.
- The first 4 children are `<div>` elements (read-only rows); the 5th is a `<button type="button">` element (Insurance — interactive).
- Each row contains an inner `<dt>` (label) and `<dd>` (value + optional micro-line / list / facets) with the labels matching the spec.
- The optional `<div role="status">` is NOT in the DOM at initial render (no `activeStub` yet).
- The section component renders ZERO headings of its own (no `<h1>` / `<h2>` / `<h3>` inside the `<Card>`).

**Severity High findings:**
- Wrong row order (e.g. Insurance in position 1) — JSX render order is wrong.
- Two `<dl>` elements inside the section — semantic structure mistake.
- The section is missing entirely on the synthesized profile (shape **G**) — the section-registry composition didn't propagate to the fallback path.
- The section component renders an `<h2>` of its own (would push the heading count to 8) — duplicate heading regression.
- The Insurance row is rendered as a `<div>` instead of a `<button>` — the tap-stub mechanic won't fire.
- The section's registry priority regression causes Health basics to render ABOVE Personal information (priority 10 swap) or BELOW Medical records (priority 20 swap) — ordering regression.

### S2 — Per-field-regime branches across all 8 fixture shapes (C3, C4, C5, C6, C7) — **regime parity test of record**

For each P0 device, walk all 8 shapes (A–H, including the P1 ones for at least one device per OS):

1. Navigate to the shape's URL.
2. For each of the 5 rows, inspect the rendered value, micro-line (if present), `<ul>` (if present), badge (Insurance only), and ARIA label.
3. Compare against Appendix B (the per-fixture × per-field matrix).

**Must hold:** see Appendix B for the complete expected-state matrix across all (fixture, field) pairs — the matrix is the canonical regression reference for this scenario.

Summary of cross-cutting assertions:
- Live-branch list fields render a `<ul>` child in the `<dd>` — one `<li>` per array item, in fixture order.
- Live-zero-branch list fields render the em-dash value + `None recorded` micro-line. NO `<ul>` element.
- Absent-branch list fields render the em-dash value + `Not yet recorded` micro-line. NO `<ul>` element.
- Live-branch Primary provider renders the name as a primary `<span>`, followed by zero-to-two facet `<span>` children for present phone / email.
- Absent-branch Primary provider renders the em-dash value + `Not yet recorded` micro-line.
- Insurance renders Placeholder on every shape: em-dash value, `Placeholder` badge, `Not yet on file` micro-line.
- Empty-state ARIA labels (Live-zero + Absent) include the profile's first name (interpolated).
- Live-state ARIA labels for list fields include the comma-space-joined value list. Live-state ARIA label for Primary provider includes the name only (facets are not in the ARIA label — they have their own `<span>` text that AT traverses).

**Severity High findings:**
- Allergies on shape **D** (`margaret`) renders `Not yet recorded` instead of `None recorded` — Live-zero vs. Absent micro-line wired backwards.
- Medications on shape **H** (`son-ethan`) renders `Not yet recorded` instead of `None recorded` — the Live-zero coverage-gap fix regressed.
- Allergies on shape **B** (`sophia`) renders em-dash instead of `<ul><li>Peanuts (anaphylaxis)</li></ul>` — Live branch is failing OR the mapper collapsed the array.
- Any Live-branch list field renders the items inline as a comma-separated string instead of a `<ul>` — list semantics lost.
- Primary provider on shape **B** renders `Phone 555-0142` as the primary value (inside the value `<span>`) — facet / name inversion.
- Primary provider on shape **D** (`margaret`) renders `Dr. undefined` — the Absent branch didn't short-circuit.
- Insurance on any shape renders something other than em-dash as the value — the Regime-C contract leaked a live data read.
- ARIA label contains the literal `{firstName}` (not interpolated) — `interpolate(...)` was bypassed.

**Severity Medium findings:**
- ARIA label for shape **G** uses a partial first name (e.g. `Allergies not yet recorded for Newly` instead of `Allergies not yet recorded for Newly created profile`) — the synthesizer's first name with spaces is being truncated.
- Medication string with embedded comma (`Metformin 500 mg, twice daily` on `james`) is split into two `<li>` items — the comma is being treated as a list separator.

### S3 — List-field `<ul>` / `<li>` semantic structure (C3, C4, C5) — **list semantics AC test**

For each P0 device + P0 AT (VoiceOver + NVDA required), on shapes **B** (1-item allergies), **C** (2-item conditions + 2-item medications), **F** (2-item allergies + 1-item medications):

1. Navigate to the shape's URL.
2. Inspect the `<ul>` structure inside each Live-branch list-field's `<dd>`.
3. Use the AT's list-navigation command (NVDA: `L` to cycle lists; VoiceOver: rotor → Lists; TalkBack: reading-controls → Lists) to count and announce the lists.
4. Verify each list announces as `list with N items` with N matching the fixture.

**Must hold:**
- `<ul>` element exists for every Live-branch list-field render.
- `<ul>` has `list-style: none` applied via CSS (no visual bullets).
- Each list item is a `<li>` element with the fixture value verbatim as text content.
- List items are rendered in fixture order (no sort, no re-ordering).
- AT announces the list semantics (item count + per-item content).
- Live-zero and Absent branches do NOT render a `<ul>` (no list semantics for empty states).

**Severity High findings:**
- Live-branch list field renders the items as inline comma-separated text — list semantics lost, AT announces a single run-on string.
- AT announces 0 lists on a Live-branch list-field render — the `<ul>` wasn't emitted OR AT isn't detecting the semantic.
- `<li>` elements render with visible bullet discs — the `list-none` CSS didn't apply.

**Severity Medium findings:**
- Live-zero branch renders a `<ul>` with 0 `<li>` items — the Live branch dispatched incorrectly on an empty array (the Live-zero branch should render the em-dash + micro-line, NOT an empty list).

### S4 — Primary provider facet-optionality sweep (C6, C12) — **provider nested-optionality AC test**

For each P0 device, walk shapes **B** (name+phone+email), **C** (name-only), **F** (name+phone):

1. Navigate to the shape's URL.
2. Inspect the Primary provider row's `<dd>` content.
3. Count the `<span>` children (one for the name, zero-to-two for facets).
4. Verify the facet labels match the copy constant (`Phone` / `Email`) and the facet value renders directly after the label separated by a single space.

**Must hold:**

| Shape | Name | Phone facet | Email facet | `<dd>` span count |
|---|---|---|---|---|
| **B** `sophia` | `Dr. Helen Carter` | `Phone 555-0142` | `Email helen.carter@example.com` | 3 |
| **C** `james` | `Dr. Ahmed Khan` | (none) | (none) | 1 |
| **F** `uncle-robert` | `Dr. Priya Desai` | `Phone 555-0177` | (none) | 2 |
| **A/D/E/G/H** | (no provider object) | (no row rendered interior to provider) | (no row rendered interior to provider) | em-dash + micro-line (Absent branch) |

- Absent facets render NO `<span>` in the DOM (not an empty span, not a placeholder `Phone —`, not `Phone (not set)`).
- The facet label and value are separated by a single space (not a colon, not an em-dash, not a line break).
- The name `<span>` uses the primary-value class (`text-sm font-medium text-foreground`), distinct from the facet class (`text-xs text-foreground-secondary`).

**Part c — React DevTools verification of the name+email branch:**

1. On shape **B** (`sophia`), open React DevTools → Components → `<HealthBasicsSection>`.
2. Inspect the `profile.primaryProvider` prop.
3. Mutate `primaryProvider.phone` to `undefined` (remove the key).
4. Observe: the Primary provider row's `<dd>` now has 2 spans — name + Email facet (no Phone).
5. Restore the phone.

**Must hold:**
- The name+email combination renders correctly despite not being exercised by any seeded fixture.
- No exception thrown from `ProviderFieldRow` when only `email` is present (no phone).

**Severity High findings:**
- Shape **C**'s provider row renders `Phone —` or `Phone undefined` — the facet's Absent branch didn't short-circuit.
- Shape **F**'s provider row renders an Email facet spuriously — the optional-facet condition is wrong.
- The name+email mutation path throws an exception — the facet-branching is broken for the untested combination.
- The facet separator is a colon (`Phone: 555-0142`) — wrong separator, regression from the PD-887 copy contract.

### S5 — Insurance Regime-C + badge + tap-stub (C7, C13) — **Insurance AC test of record**

For each P0 device, on shape **B** (`/family-vault/sophia`):

1. Open DevTools → Console panel (so console output is visible).
2. Locate the Insurance row (position 5 in the `<dl>`).
3. Verify the label `Insurance` is present; verify the adjacent `Placeholder` badge is visible, uppercase-rendered, and bears the expected class list; verify the value is the em-dash; verify the micro-line is `Not yet on file`.
4. Tap the Insurance row.
5. Observe: a `<div role="status">` appears immediately below the `<dl>`, containing the stub message text.
6. Observe: the console shows a `[hero-action]` breadcrumb with the expected payload shape.
7. Wait 6 seconds.
8. Observe: the `<div role="status">` disappears from the DOM.
9. Tap the Insurance row again, wait 3 seconds, tap it once more.
10. Observe: the message remains visible for a fresh 6 seconds from the second tap (NOT vanish at the original 6-s mark from the first tap of the second sequence).

**Must hold:**
- The `Placeholder` badge is visually uppercase (via `text-transform: uppercase` CSS), but the underlying string in the DOM is the sentence-case `Placeholder` (verify by inspecting the text node — `textContent === 'Placeholder'`, NOT `'PLACEHOLDER'`).
- The `<div role="status">` element is a child of the `<CardContent>`, rendered as a sibling of the `<dl>`, AFTER it in DOM order.
- The stub message text matches `interpolate(HEALTH_BASICS_COPY.fields.insurance.stubMessage, { firstName: 'Sophia' })`: `Insurance details (plan, member ID, group number) will live here once we model them. Sophia's insurance isn't on file yet.`
- The console breadcrumb shape: `[hero-action] { action: 'view-insurance-stub', profileId: 'sophia', profileType: 'child', at: '...' }` (where `at` is an ISO-8601 timestamp).
- After 6 seconds, the `<div role="status">` is removed from the DOM (auto-dismissal).
- Re-tapping during the visible window resets the timer cleanly — the message extends for a fresh 6 seconds, not vanish at the original 6-s mark.
- The `<button>`'s `aria-label` (`Insurance for Sophia — not yet on file, placeholder`) is read by screen readers when the tap fires — the message is also announced via the `role="status"` live region.
- The curly apostrophes in `Sophia's` and `isn't` both render as U+2019 (verify via DOM text-node character-code inspection: `sectionCardContent.textContent.charCodeAt(positionOfApostrophe) === 8217`).

**Severity High findings:**
- Tap doesn't render any message — the stub mechanic isn't wired.
- Tap renders a different stub message (e.g. PD-881's identifiers message) — wrong message wired (handler swap regression).
- Tap renders the message but no console breadcrumb appears — the telemetry call is missing.
- Tap renders a message that doesn't auto-dismiss after 6 seconds — the timer isn't being set.
- Tap renders the message but it dismisses after 1–2 seconds — the timer duration constant is wrong.
- Two `<div role="status">` elements appear simultaneously after re-tapping — the single-slot rule (C22) is violated.
- The badge renders the string `PLACEHOLDER` (all caps in source) instead of `Placeholder` — AT would announce letter-by-letter.
- The ASCII straight apostrophe `'` (U+0027) appears in the stub message's `Sophia's` or `isn't` — curly apostrophe was regressed.

**Severity Medium findings:**
- Re-tap during the visible window doesn't reset the timer — the message vanishes at the original 6-s mark from the first tap.
- The console breadcrumb's `profileType` is `care_managed` (wire enum) instead of `care-managed` (domain enum) on shape **D** — the mapper bridge is broken (cross-reference PD-881 S6 — same check).
- The badge background is invisible (same colour as the `<dt>` background) — the `bg-border/60` colour token didn't apply.

### S6 — Telemetry emission & read-only rows do not emit (C20, C24, C25) — **telemetry AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Console panel, filter by `[hero-action]`.
2. Tap Insurance once. Verify one breadcrumb appears.
3. Tap Allergies, Conditions, Medications, Primary provider each in turn.
4. Verify no additional breadcrumbs appear.

**Must hold:**
- Insurance tap produces exactly one `[hero-action]` breadcrumb with `action: 'view-insurance-stub'`.
- Taps on the four Regime-B rows produce zero breadcrumbs.
- The breadcrumb's `profileId` equals the URL segment exactly.
- The breadcrumb's `profileType` equals the kebab-case domain enum (sophia: `'child'`; margaret: `'care-managed'`).
- The breadcrumb's `at` is a valid ISO-8601 timestamp (parseable by `new Date(at)` returning a valid Date).

**Severity High findings:**
- Tapping Allergies produces a `view-insurance-stub` event — the tap-handler is wired to the wrong row.
- Tapping Insurance produces a `view-medications-stub` or `view-identifiers-stub` event — wrong action id wired (cross-section handler-confusion regression).
- `profileId` is `undefined` or the full URL path — handler context-building is wrong.
- `profileType` is the snake_case wire enum (`care_managed`) instead of the kebab-case domain enum (`care-managed`).

### S7 — Schema pass-through: DTO → domain → UI (C16, C17, C18, C19) — **schema-parity AC test**

For each P0 device, on shapes **B**, **D**, **F**, **H** (the four non-trivial regime combinations):

1. Open React DevTools → Components → `<HealthBasicsSection>`.
2. Inspect the `profile` prop.
3. Verify the domain fields match the Appendix B expectations for the shape:
   - `profile.allergies` is `undefined` (Absent) / `[]` (Live-zero) / `string[]` (Live).
   - Same for `profile.conditions`, `profile.medications`.
   - `profile.primaryProvider` is `undefined` (Absent) / `PrimaryProvider` (Live).
   - Within a Live PrimaryProvider, `phone` and `email` are either `undefined` (facet absent) or `string` (facet present) — NEVER `null`.
4. On shape **B**, verify `profile.primaryProvider = { name: 'Dr. Helen Carter', phone: '555-0142', email: 'helen.carter@example.com' }` — no `null` fields anywhere.

**Must hold:**
- `[]` is preserved from DTO → domain (Live-zero branch).
- `null` is collapsed to `undefined` at every level (field-level + provider object-level + facet-level).
- `profile` does NOT contain an `insurance` key (Insurance is Regime-C, schema-free at v1).

**Severity High findings:**
- `profile.allergies === null` (domain should have undefined, not null).
- `profile.allergies === undefined` on shape **D** (margaret should have `[]` — mapper collapsed Live-zero to Absent).
- `profile.primaryProvider === null` (domain should be undefined).
- `profile.primaryProvider.phone === null` on shape **B** (should be the string).
- `profile.insurance` exists (schema leak at v1).

**Severity Medium findings:**
- `profile.allergies === ""` or `profile.allergies === 0` (wrong type regression).
- `profile.primaryProvider.phone` is an object or array instead of a string (wrong type regression).

### S8 — Stub cleanup on unmount (C23) — **timer leak guard**

For each P0 device, on shape **B**:

1. Tap the Insurance row, observe the message appear.
2. Within 3 seconds, navigate away (tap the breadcrumb's `Family Vault` link OR the browser back button).
3. Wait 10 seconds (well past the original 6-s timer).
4. Navigate back to `/family-vault/sophia` (forward button OR re-click the profile in the grid).
5. Observe: the section renders fresh, with NO stub message visible.

**Must hold:**
- The stub message does NOT appear on the re-rendered section after navigation.
- The `useEffect` cleanup ran on unmount (verified indirectly — no orphan timer fires).
- A second tap on the Insurance row after re-navigation behaves identically to the first tap on the previous mount (clean state).

**Severity Medium findings:**
- The stub message persists across navigation — the cleanup didn't fire OR the component remounted with stale state.

### S9 — Read-only rows have no interactive behaviour (C11, C12, C31) — **interaction-mode AC test**

For each P0 device, on shape **B**:

1. Tap each of the four Regime-B rows (Allergies, Conditions, Medications, Primary provider) one at a time.
2. Observe: no message appears, no telemetry fires, no navigation occurs, no visual change.
3. Tab through the page from the end of Personal information's Optional identifiers button. Observe the focus path.
4. Verify: the Regime-B rows do NOT receive focus (Tab skips over them to the Insurance `<button>`).

**Must hold:**
- Tapping any of the four Regime-B rows produces zero user-facing change.
- The console produces zero `[hero-action]` events for the Regime-B rows.
- The Tab order skips the four Regime-B rows. The only focusable element in the section is the Insurance `<button>`.

**Severity High findings:**
- Tapping the Allergies row produces a console event or a navigation — the row was wired with an event handler it shouldn't have.
- Tab focus lands on a Regime-B row (somehow gained `tabIndex={0}`) — the section's read-only contract is violated.

### S10 — Heading hierarchy + landmark inventory regression guard (C29, C30) — **a11y structure AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Accessibility pane → Landmarks tab.
2. Count the landmarks. Expected: 8 (PD-881's 7 + the new `region: Health basics`).
3. Open NVDA Elements List (`NVDA + F7`), filter by `Headings`. Count the headings. Expected: 7 (PD-881's 6 + the new Health basics h2).
4. Inspect the section's `<Card>` interior for any `<h1>` / `<h2>` / `<h3>` elements.

**Must hold:**
- Total landmarks: 8 (`main`, `nav: Breadcrumb`, `region: <hero display name>`, `region: Profile summary`, 5× `region: <section label>` including `region: Health basics`).
- Total headings: 7 (1× `<h1>` + 1× sr-only `<h2>` from PD-877 + 5× `<h2>` from the section stack — including `Health basics`).
- The section component (`<HealthBasicsSection>`) renders ZERO headings of its own — verified by inspecting the `<Card>` interior.
- The `region: Health basics` landmark exists (contributes to the 8-landmark inventory) and contains the page-owned `<h2>` plus the `<Card>`.
- The Health basics `<h2>` is the 4th heading in DOM order (after h1 display-name, sr-only Profile summary h2, Personal information h2) — NOT the 3rd or 5th.

**Severity High findings:**
- Total landmarks count is 9 — a new landmark has crept in.
- Total headings count is 8 — a new heading has been introduced (likely a `<h3>` inside the `<Card>`).
- The `region: Health basics` landmark is missing — the page's wrapping `<section>` lost its `aria-labelledby`.
- Total headings count is 6 — the Health basics `<h2>` is missing (either the registry entry didn't land, or `page.tsx` isn't iterating correctly).

### S11 — Screen-reader announcement matrix per AT (C28, C15) — **a11y announcement test of record**

For each P0 AT (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack), on shapes **B** (Live allergies, Live provider), **D** (Live-zero allergies), **F** (multi-item Live allergies + Live-zero conditions):

1. Use the AT's heading-navigation key to navigate to the `Health basics` heading.
2. Use the AT's element-by-element navigation to traverse the section row by row.
3. Record the announced text for each row.

**Must hold:**

Shape **B** (`sophia`) announcements:
- Section heading: `Health basics, heading, level 2`.
- Section description: `Allergies, conditions, medications, primary provider, and insurance.`
- Allergies: `Allergies: Peanuts (anaphylaxis)` (single chunk via `aria-label` OR `Allergies, list with 1 items, Peanuts (anaphylaxis), out of list` via `<ul>` walk — both acceptable).
- Conditions: `Conditions not yet recorded for Sophia`.
- Medications: `Medications not yet recorded for Sophia`.
- Primary provider: `Primary provider: Dr. Helen Carter` (AT also reads the facet spans as secondary content; acceptable to hear `Phone 555-0142` and `Email helen.carter@example.com` as separate chunks).
- Insurance: `Insurance for Sophia — not yet on file, placeholder, button`.

Shape **D** (`margaret`) announcements:
- Allergies: `No allergies recorded for Margaret` (Live-zero ARIA).
- Conditions: `Conditions: Osteoarthritis` (Live, 1 item).

Shape **F** (`uncle-robert`) announcements:
- Allergies: `Allergies: Shellfish, Latex` (Live ARIA with 2-item joined value) OR list walk announcement.
- Conditions: `No conditions recorded for Robert` (Live-zero ARIA).
- Medications: `Medications: Warfarin 5 mg, daily` (Live, 1 item, embedded comma preserved).

**Severity High findings:**
- Allergies on shape **D** announces `Allergies not yet recorded for Margaret` — Live-zero vs. Absent ARIA confused.
- Medications on shape **H** announces `Medications not yet recorded for Ethan` — Live-zero vs. Absent ARIA confused (the coverage-gap fix regressed at the ARIA layer).
- Insurance announces `Insurance` without the suffix `— not yet on file, placeholder` — ARIA template missing.
- Insurance announces without `button` role — the `<button>` element's button semantic is being overridden.

### S12 — Vertical-stack layout sweep (C9, C10, C11, C12, C13) — **layout AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Device Toolbar (Ctrl+Shift+M).
2. Set viewport to 360px width (mobile floor). Verify layout.
3. Set viewport to 768px width (tablet). Verify layout.
4. Set viewport to 1280px width (desktop). Verify layout.
5. Resize between breakpoints — confirm no flicker, no horizontal scroll, no row reflow into multiple columns.
6. On shape **C** (2-item medications with embedded commas), verify the longer medication strings wrap cleanly inside each `<li>` at 360px width.

**Must hold:**

| Viewport | Layout |
|---|---|
| `< 640px` (mobile) | 5 rows stacked vertically inside the `<Card>`, each full-width within the `<CardContent>`. Multi-item lists render each `<li>` on its own line, wrapping to multiple lines when content exceeds the row width. The Insurance badge stays on the same line as the label. |
| `≥ 640px and < 1024px` (tablet) | Same vertical stack — no responsive grid is applied to the `<dl>`. |
| `≥ 1024px` (desktop) | Same vertical stack — the `<Card>` may have a max-width inherited from the parent shell, but the rows inside still stack vertically. |

- The 5 rows render in the fixed DOM order (Allergies → Conditions → Medications → Primary provider → Insurance) regardless of viewport.
- Adjacent rows are separated by a 1-px bottom border (`border-b border-border/40`); the last row (Insurance) has NO bottom border (`last:border-b-0`).
- No horizontal scroll on the page at 320px viewport.
- Lists items (when Live) render bullet-less vertically; the `<ul>` has no left padding eating into the `<dd>` content area.

**Severity High findings:**
- The rows render in a horizontal grid at any breakpoint (e.g. 5 columns at desktop) — the layout regression breaks the field-stack reading order.
- Horizontal scroll appears at 320px — a row's content overflows the `<Card>`.
- The Insurance row has a bottom border (the `last:border-b-0` Tailwind class isn't applying).
- The `Placeholder` badge wraps to a new line at 320px — flex layout regression.

**Severity Medium findings:**
- List items appear with visible bullet discs — `list-none` utility didn't apply (mobile WebKit fallback).

### S13 — Touch target audit on Insurance button (C33) — **touch-target AC test**

For each P0 device, on shape **B**:

1. Open DevTools → Elements → select the Insurance `<button>`.
2. In the Computed styles tab, check `min-height` and the `getBoundingClientRect()` values via the Console:
   ```javascript
   const btn = document.querySelector('section[id="section-health-basics"] button');
   const rect = btn.getBoundingClientRect();
   console.log('height:', rect.height, 'width:', rect.width);
   ```

**Must hold:**
- `rect.height >= 44` and `rect.width >= 44` on every breakpoint (320px, 360px, 768px, 1280px viewport widths).

**Severity High findings:**
- Either dimension < 44 px — WCAG 2.5.5 AAA target-size floor violated.

### S14 — Registry-length-parity invariant re-verification (C36) — **PD-855 §F §8 regression guard**

For each P0 desktop browser, on shape **B**:

1. Open DevTools → Network panel.
2. Set throttling to `Slow 3G`.
3. Navigate to `/family-vault/sophia` (fresh load, not HMR).
4. While the page is in its suspense window (before the section stack paints), count the dashed-border placeholder cards in the section-stack area.
5. Open React DevTools → Components → find the page's `ProfileDetailShell` or `page.tsx` fragment.
6. Inspect the `sections` prop length (or call `getOrderedProfileSections().length` via console if a module probe is practical).

**Must hold:**
- Dashed-border placeholder card count during suspense = **5** (up from PD-881's 4).
- `PROFILE_SECTIONS.length === 5` in the running app.
- The 5 placeholder cards paint in the same vertical-stack layout they would post-paint (no layout shift from skeleton to real content).

**Severity High findings:**
- Skeleton count is 4 during loading — PD-855 §F §8 invariant violated (half-propagated registry change).
- Skeleton count is 5 but the section stack paints with fewer than 5 real sections — the registry's 5th entry isn't being iterated.

### S15 — Synthesized profile parity (C34) — **synthesized-fallback AC test**

For each P0 device:

1. Walk the wizard (Family Vault → Add family member → complete flow → Success → tap primary CTA `View profile`).
2. Observe the profile-detail page for the newly-synthesized profile.
3. Verify the health-basics section renders with all four Regime-B rows in the Absent branch (em-dash + `Not yet recorded`) and the Insurance row in the Placeholder branch.
4. Inspect the ARIA labels — each must include the first name `Newly created profile` (with space) correctly interpolated.
5. Tap Insurance. Verify the stub message reads `Insurance details (plan, member ID, group number) will live here once we model them. Newly created profile's insurance isn't on file yet.` (literal `Newly created profile's` with curly apostrophe).
6. Verify the console breadcrumb's `profileId` matches the synthesized UUID and `profileType === 'dependent'`.

**Must hold:**
- All four Regime-B rows render Absent.
- The Insurance row renders Placeholder (just like every other fixture).
- The first-name interpolation handles the space in `Newly created profile` correctly.

**Severity High findings:**
- A Regime-B row renders Live (with fake values from somewhere).
- The ARIA label truncates the first name at the first space (`Allergies not yet recorded for Newly`).

### S16 — Tone-gate & banned-string sweep (PD-887 §4 gates) — **microcopy safety net**

For each P0 device, on shapes **B** + **H** + **G** (covering Live, Live-zero, synthesized):

1. Run the microcopy parity probe from §3.5 (the `EXPECTED` + banned-strings block).
2. Verify no assertion fails.

**Must hold:**
- Zero banned strings found (`Coming soon`, `TBD`, `N/A`, `your`, `Your`, imperative verbs as first word, `Click here`, `Loading...`, `Unknown`).
- Zero exclamation marks found.
- All labels, badges, micro-lines match the expected set.

**Severity High findings:**
- Any banned string found — PD-887 §4 tone gate violated.

### S17 — Microcopy parity sweep (PD-887 Appendix A is the truth) — **microcopy AC test of record**

For each P0 device, on shapes **B**, **D**, **F**, **H**, **G**:

1. Run the full microcopy probe from §3.5 including the fixture-specific branches.
2. Verify every rendered string matches the expected constant-sourced string.

**Must hold:**
- Every label, facet label, value, micro-line, badge, ARIA label, and stub message matches `HEALTH_BASICS_COPY` verbatim.

**Severity High findings:**
- Any string drift from the constant — the copy module was edited without updating the constant's exported values (or vice versa).

---

## 5. Findings spreadsheet columns

Per PD-881 inheritance. One row per finding. Columns:

| Column | Description |
|---|---|
| `id` | QA finding id. Prefix `PD-888-F` + monotonic counter (e.g. `PD-888-F001`). |
| `severity` | `High` / `Medium` / `Low` per §5 severity bands. |
| `device` | Device class + OS (e.g. `iPhone 14 Pro / iOS 17.4`). |
| `browser` | Browser + version (e.g. `Safari 17.4`). |
| `screen_reader` | If applicable (`NVDA 2024.1` / `VoiceOver iOS 17.4` / `TalkBack` / `n/a`). |
| `shape` | Shape letter from §3.4 (e.g. `B`) + URL for deeplinking. |
| `scenario` | Scenario id from §4 (e.g. `S2` / `S5 part 4`). |
| `ac` | UX contract ids from §1 (e.g. `C3, C14`). |
| `title` | 6–10 word summary (e.g. `Margaret allergies show "Not yet recorded" instead of "None recorded"`). |
| `steps` | Numbered reproduction steps from a fresh page load. |
| `expected` | Link to the UX contract / Appendix B row / scenario must-hold. |
| `actual` | What the tester observed. |
| `evidence` | Screenshot / screen recording / console log. |
| `notes` | Anything else (e.g. flaky timing, happens on first tap only, etc.). |

### Severity bands (inherits PD-881)

- **High** — ship-blocking. Field renders wrong regime branch, wrong data source, wrong copy (cross-reference Appendix A), a11y structure regression (missing landmark, wrong heading count, list semantics lost), telemetry event missing or mis-routed, touch-target < 44×44, registry-length-parity invariant violated, tap-stub mechanic broken (no message / no cleanup).
- **Medium** — degrades UX but doesn't block. Timezone-shifted date, stub-message timer off by a second, provider facet separator wrong (colon instead of space), font-fallback em-dash glyph renders as thin hyphen, reduced-motion regression.
- **Low** — polish. Em-dash renders as `.notdef` square on a stripped-down enterprise Windows build, curly-apostrophe glyph mismatch on an ancient OS variant, VoiceOver list-phrasing differs across AT versions.

---

## 6. Acceptance gate

PD-888 passes when, across every P0 device × shape cell:
- **S1** (section rendering + composition) — green.
- **S2** (per-field-regime branches across all 8 shapes, including the coverage-gap Ethan Live-zero-medications check) — green for every cell in Appendix B.
- **S3** (list `<ul>` / `<li>` semantic structure) — green on shapes B + C + F.
- **S4** (provider facet optionality, including the React DevTools name+email mutation verification) — green.
- **S5** (Insurance Regime-C + badge + tap-stub) — green.
- **S6** (telemetry emission + read-only rows silent) — green.
- **S7** (schema pass-through DTO → domain → UI) — green on shapes B, D, F, H.
- **S8** (stub cleanup on unmount) — green.
- **S9** (read-only row non-interactivity) — green.
- **S10** (heading hierarchy + landmark inventory) — total headings = 7, total landmarks = 8.
- **S11** (screen-reader announcement matrix) — green on at least one AT per platform class.
- **S12** (vertical-stack layout sweep across viewports) — green.
- **S13** (touch-target audit on Insurance) — green (≥44×44 px).
- **S14** (registry-length-parity re-verification) — skeleton count = 5 during loading, `PROFILE_SECTIONS.length === 5`.
- **S15** (synthesized profile parity) — green on at least one P0 device.
- **S16** (tone-gate & banned-string sweep) — green on at least shapes B + H + G.
- **S17** (microcopy parity sweep against PD-887 Appendix A) — green on at least shapes B, D, F, H, G.

Severity-High findings are ship-blocking and must be triaged + fixed or waived before PD-888 transitions to Done. Severity-Medium findings can ship with a follow-up ticket per the moderator's call. Severity-Low findings log directly to the Design-feedback tab without blocking the transition.

---

## Appendix A — Microcopy parity table

Every string below is sourced verbatim from `HEALTH_BASICS_COPY` in `src/components/profile-detail/health-basics-copy.ts`, which is in turn sourced verbatim from PD-887 Appendix A. Any divergence between the rendered DOM and this table is a Severity-High finding under S17.

| Field | Location | Expected string |
|---|---|---|
| All list fields | Label | `Allergies` / `Conditions` / `Medications` (sentence case) |
| All list fields | Live-zero micro-line | `None recorded` |
| All list fields | Absent micro-line | `Not yet recorded` |
| Allergies | ARIA Live template | `Allergies: {value}` |
| Allergies | ARIA Live-zero template | `No allergies recorded for {firstName}` |
| Allergies | ARIA Absent template | `Allergies not yet recorded for {firstName}` |
| Conditions | ARIA Live template | `Conditions: {value}` |
| Conditions | ARIA Live-zero template | `No conditions recorded for {firstName}` |
| Conditions | ARIA Absent template | `Conditions not yet recorded for {firstName}` |
| Medications | ARIA Live template | `Medications: {value}` |
| Medications | ARIA Live-zero template | `No medications recorded for {firstName}` |
| Medications | ARIA Absent template | `Medications not yet recorded for {firstName}` |
| Primary provider | Label | `Primary provider` |
| Primary provider | Phone facet label | `Phone` |
| Primary provider | Email facet label | `Email` |
| Primary provider | Absent micro-line | `Not yet recorded` |
| Primary provider | ARIA Live template | `Primary provider: {value}` |
| Primary provider | ARIA Absent template | `Primary provider not yet recorded for {firstName}` |
| Insurance | Label | `Insurance` |
| Insurance | Placeholder value | `—` (U+2014) |
| Insurance | Micro-line | `Not yet on file` |
| Insurance | Badge | `Placeholder` (sentence case; CSS uppercases visually) |
| Insurance | ARIA template | `Insurance for {firstName} — not yet on file, placeholder` |
| Insurance | Stub message | `Insurance details (plan, member ID, group number) will live here once we model them. {firstName}’s insurance isn’t on file yet.` (curly apostrophes U+2019) |
| Defensive empty | Placeholder value | `—` (U+2014) |
| Defensive empty | Micro-line | `Not yet recorded` |

---

## Appendix B — Per-fixture × per-field regime matrix (canonical S2 reference)

Each cell records the expected **regime branch**, the **visible value**, the **micro-line**, and the **ARIA label** for that (fixture, field) pair. This appendix is the canonical regression reference for S2 — a cell that renders differently from the table is a Severity-High finding.

### B.1 Allergies

| Shape | Fixture | Regime | Visible value | Micro-line | ARIA label |
|---|---|---|---|---|---|
| A | `self` | Absent | `—` | `Not yet recorded` | `Allergies not yet recorded for You` |
| B | `sophia` | Live | `<ul><li>Peanuts (anaphylaxis)</li></ul>` | (none) | `Allergies: Peanuts (anaphylaxis)` |
| C | `james` | Absent | `—` | `Not yet recorded` | `Allergies not yet recorded for James` |
| D | `margaret` | **Live-zero** | `—` | **`None recorded`** | `No allergies recorded for Margaret` |
| E | `baby-liam` | Absent | `—` | `Not yet recorded` | `Allergies not yet recorded for Liam` |
| F | `uncle-robert` | Live | `<ul><li>Shellfish</li><li>Latex</li></ul>` | (none) | `Allergies: Shellfish, Latex` |
| G | synthesized | Absent | `—` | `Not yet recorded` | `Allergies not yet recorded for Newly created profile` |
| H | `son-ethan` | Absent | `—` | `Not yet recorded` | `Allergies not yet recorded for Ethan` |

### B.2 Conditions

| Shape | Fixture | Regime | Visible value | Micro-line | ARIA label |
|---|---|---|---|---|---|
| A | `self` | Absent | `—` | `Not yet recorded` | `Conditions not yet recorded for You` |
| B | `sophia` | Absent | `—` | `Not yet recorded` | `Conditions not yet recorded for Sophia` |
| C | `james` | Live | `<ul><li>Type 2 diabetes</li><li>Hypertension</li></ul>` | (none) | `Conditions: Type 2 diabetes, Hypertension` |
| D | `margaret` | Live | `<ul><li>Osteoarthritis</li></ul>` | (none) | `Conditions: Osteoarthritis` |
| E | `baby-liam` | Absent | `—` | `Not yet recorded` | `Conditions not yet recorded for Liam` |
| F | `uncle-robert` | **Live-zero** | `—` | **`None recorded`** | `No conditions recorded for Robert` |
| G | synthesized | Absent | `—` | `Not yet recorded` | `Conditions not yet recorded for Newly created profile` |
| H | `son-ethan` | Absent | `—` | `Not yet recorded` | `Conditions not yet recorded for Ethan` |

### B.3 Medications

| Shape | Fixture | Regime | Visible value | Micro-line | ARIA label |
|---|---|---|---|---|---|
| A | `self` | Absent | `—` | `Not yet recorded` | `Medications not yet recorded for You` |
| B | `sophia` | Absent | `—` | `Not yet recorded` | `Medications not yet recorded for Sophia` |
| C | `james` | Live | `<ul><li>Metformin 500 mg, twice daily</li><li>Lisinopril 10 mg, daily</li></ul>` | (none) | `Medications: Metformin 500 mg, twice daily, Lisinopril 10 mg, daily` |
| D | `margaret` | Absent | `—` | `Not yet recorded` | `Medications not yet recorded for Margaret` |
| E | `baby-liam` | Absent | `—` | `Not yet recorded` | `Medications not yet recorded for Liam` |
| F | `uncle-robert` | Live | `<ul><li>Warfarin 5 mg, daily</li></ul>` | (none) | `Medications: Warfarin 5 mg, daily` |
| G | synthesized | Absent | `—` | `Not yet recorded` | `Medications not yet recorded for Newly created profile` |
| H | `son-ethan` | **Live-zero** — **the coverage-gap fix** | `—` | **`None recorded`** | `No medications recorded for Ethan` |

### B.4 Primary provider

| Shape | Fixture | Regime | Visible value | Facets | ARIA label |
|---|---|---|---|---|---|
| A | `self` | Absent | `—` + micro-line `Not yet recorded` | (none) | `Primary provider not yet recorded for You` |
| B | `sophia` | Live | `Dr. Helen Carter` | `Phone 555-0142`, `Email helen.carter@example.com` | `Primary provider: Dr. Helen Carter` |
| C | `james` | Live (name-only) | `Dr. Ahmed Khan` | (none) | `Primary provider: Dr. Ahmed Khan` |
| D | `margaret` | Absent | `—` + micro-line `Not yet recorded` | (none) | `Primary provider not yet recorded for Margaret` |
| E | `baby-liam` | Absent | `—` + micro-line `Not yet recorded` | (none) | `Primary provider not yet recorded for Liam` |
| F | `uncle-robert` | Live (name + phone) | `Dr. Priya Desai` | `Phone 555-0177` | `Primary provider: Dr. Priya Desai` |
| G | synthesized | Absent | `—` + micro-line `Not yet recorded` | (none) | `Primary provider not yet recorded for Newly created profile` |
| H | `son-ethan` | Absent | `—` + micro-line `Not yet recorded` | (none) | `Primary provider not yet recorded for Ethan` |

### B.5 Insurance

| Shape | Fixture | Regime | Visible value | Badge | Micro-line | ARIA label |
|---|---|---|---|---|---|---|
| (every shape) | (every fixture) | Placeholder (Regime C) | `—` | `Placeholder` | `Not yet on file` | `Insurance for {firstName} — not yet on file, placeholder` |

### B.6 Stub message (Insurance tap — per-fixture interpolation)

| Shape | Stub message (post-tap) |
|---|---|
| A | `Insurance details (plan, member ID, group number) will live here once we model them. You’s insurance isn’t on file yet.` *(`You’s` reads awkwardly in English; this is a known acceptable-at-v1 artefact of the template's uniform interpolation — PD-887 §4 discusses the trade-off vs. adding a per-fixture grammar branch)* |
| B | `Insurance details (plan, member ID, group number) will live here once we model them. Sophia’s insurance isn’t on file yet.` |
| C | `Insurance details (plan, member ID, group number) will live here once we model them. James’s insurance isn’t on file yet.` |
| D | `Insurance details (plan, member ID, group number) will live here once we model them. Margaret’s insurance isn’t on file yet.` |
| E | `Insurance details (plan, member ID, group number) will live here once we model them. Liam’s insurance isn’t on file yet.` |
| F | `Insurance details (plan, member ID, group number) will live here once we model them. Robert’s insurance isn’t on file yet.` |
| G | `Insurance details (plan, member ID, group number) will live here once we model them. Newly created profile’s insurance isn’t on file yet.` |
| H | `Insurance details (plan, member ID, group number) will live here once we model them. Ethan’s insurance isn’t on file yet.` |

All apostrophes in the table above are U+2019 (curly right single quotation mark) — the ASCII straight apostrophe `'` (U+0027) is banned in rendered stub-message copy.

---

## Appendix C — Change log

- **2026-04-21** — Initial PD-888 QA plan authored post-PD-3783 build (PD-3783 close-out comment).
