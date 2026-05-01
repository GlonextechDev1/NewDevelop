# PD-855 — Profile Detail Section Stack: Microcopy & Guidance

> **Parent story:** [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851).
> **This subtask:** [PD-855 — Write Microcopy and Guidance for Profile Detail Page](https://glonextech.atlassian.net/browse/PD-855). This document covers the **section stack microcopy** — the four section labels, four descriptions, and the `SectionStub` placeholder. Sibling scoped docs under PD-855 cover not-found ([§B](./pd-855-not-found-copy.md)), error ([§C](./pd-855-error-copy.md)), loading ([§D](./pd-855-loading-copy.md)), and the consolidated guide (§F).
>
> **Upstream context:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** that landed the section stack (ADR-3 — section-registry pattern; §5 — v1 seed of four sections; §6 — provisional `STUB_NOTE` ratified inline pending this spec).
> - [`docs/architecture/pd-884-personal-info-section-implementation.md`](../architecture/pd-884-personal-info-section-implementation.md) — the **first section to graduate** from `SectionStub` to a real implementation. Establishes ADR-6 (page owns the `<h2>`; section component owns the body) — this doc ratifies that rule as microcopy canon (§2).
> - [`src/components/profile-detail/section-registry.ts`](../../src/components/profile-detail/section-registry.ts) — the **canonical registry**. Each entry's `label` and `description` are the single source of truth for section heading + section subtitle rendered by `page.tsx`.
> - [`src/components/profile-detail/SectionStub.tsx`](../../src/components/profile-detail/SectionStub.tsx) — the **placeholder component**. Owns the stub card visual + `STUB_NOTE` text. This document retires the prior `— owned by PD-879.` clause (§3.9 patch).
> - [`src/app/(protected)/family-vault/[profileId]/page.tsx`](../../src/app/(protected)/family-vault/%5BprofileId%5D/page.tsx) — the **page** that iterates `PROFILE_SECTIONS`, renders each section's `<h2>` (label) and `<p>` (description), then mounts the section's `Component` inside.
> - Prior PD-855 siblings: **[§B](./pd-855-not-found-copy.md)**, **[§C](./pd-855-error-copy.md)**, **[§D](./pd-855-loading-copy.md)** — shared tone gates, sentence-case rule, banned-strings inheritance, and the Appendix-C cross-state chrome index this document extends.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 — the tone gates inherited verbatim.

---

## Status

| Scope | Status | Owning ticket | Coverage |
|---|---|---|---|
| Section registry microcopy spec (this doc) | Shipped | PD-855 §E | §1–§7 below |
| Section registry implementation | Shipped pre-spec, ratified here | PD-865 (registry landed) + PD-884 (first graduation) | Appendix A — verbatim copy table |
| Section stack cross-device QA | Will consume this doc | [PD-856](https://glonextech.atlassian.net/browse/PD-856) | §7 — Acceptance gate · Appendix A — verbatim copy table |
| `STUB_NOTE` source-file patch (retire `— owned by PD-879` clause) | **Shipped in this turn** | PD-855 §E | §3.9 |
| Not-found / error / loading microcopy specs | Shipped | PD-855 §B / §C / §D | Structural siblings |
| Consolidated page-chrome guide | Scoped next | PD-855 §F | Appendix C extension seeded here |

**Retirement notice.** PD-864 §6's `stub.note` row (`Section not yet implemented — owned by PD-879.`) is **retired** and superseded by §3.9 of this document. The new canonical text is `Section not yet implemented.` — the ticket reference is removed from user-facing DOM (see §3.9 for full rationale). PD-864 §6's implicit ratification of the four section labels and descriptions (the registry entries themselves) is also retired; authority for those strings moves to this document.

---

## §1 — What the spec covers

This document ratifies **nine user-facing strings** rendered by the profile-detail section stack:

| # | Key | Element | Owner |
|---|---|---|---|
| 1 | `personal-information.label` | `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 2 | `personal-information.description` | `<p>` next to the `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 3 | `medical-records.label` | `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 4 | `medical-records.description` | `<p>` next to the `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 5 | `health-timeline.label` | `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 6 | `health-timeline.description` | `<p>` next to the `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 7 | `shared-access.label` | `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 8 | `shared-access.description` | `<p>` next to the `<h2>` | Rendered by `page.tsx` from `PROFILE_SECTIONS` |
| 9 | `STUB_NOTE` | `<p>` inside a dashed `<Card>` | Rendered by `SectionStub` |

It also documents:

- The **ownership split** between `page.tsx` (headings + descriptions) and the section body component (stub or real — `PersonalInformationSection` today, the PD-879 authors' replacements later). §2.
- The **tone gates** that apply to every registry label and description (§4).
- The rule that the **string text must not change when a section graduates from stub to real** (§2.3).
- The **acceptance gate** PD-856 consumes (§7).

### 1.1 What the spec does *not* cover

| Surface | Owner |
|---|---|
| Section **body** copy (the content inside each section's `<Card>`) | Per-section microcopy docs — e.g. PD-883 for Personal Information; future siblings for Medical Records, Health Timeline, Shared Access |
| Tap-stub inline messages (the ephemeral "— not wired yet" hints used by `ProfileHeroQuickActions`, `ProfileSummaryCards`, `PersonalInformationSection`) | [PD-870](./pd-870-profile-hero-copy.md), [PD-876](./pd-876-profile-context-summary-copy.md), [PD-883](./pd-883-personal-info-section-copy.md) — per-surface specs |
| Section **icons** (the `lucide-react` icons in the registry, rendered by future Block C PD-893 tab nav) | PD-893; icons are not user-facing text |
| Section **priority** numbers and render ordering | PD-864 §5 — registry pattern |

### 1.2 What "section stack" means here

The four `<section>` elements rendered by `page.tsx` between the hero block and the page's closing `</main>` boundary. In registry order (ascending `priority`):

```
<main>
  … topnav / breadcrumb / hero …

  <section id="section-personal-information">
    <h2>Personal information</h2>
    <p>Identity, contact details, and demographic information.</p>
    ↳ <PersonalInformationSection profile={…} />         (real — PD-884)
  </section>

  <section id="section-medical-records">
    <h2>Medical records</h2>
    <p>Uploaded clinical documents, sorted by date and category.</p>
    ↳ <SectionStub />                                    (stub — PD-879 graduation pending)
  </section>

  <section id="section-health-timeline">
    <h2>Health timeline</h2>
    <p>Chronological view of medical events, appointments, and milestones.</p>
    ↳ <SectionStub />                                    (stub)
  </section>

  <section id="section-shared-access">
    <h2>Shared access</h2>
    <p>Caregivers, providers, and family members with access to this profile.</p>
    ↳ <SectionStub />                                    (stub)
  </section>
</main>
```

The DOM id pattern `section-<registry-id>` is a §6 accessibility decision (scroll anchor for the future PD-893 tab nav; not covered further here).

---

## §2 — Ownership model

**The registry is the single source of truth for label and description text.** Nothing else in the codebase re-declares these strings.

### 2.1 `page.tsx` owns the `<h2>` and `<p>`

When iterating `getOrderedProfileSections()`, `page.tsx` renders:

```jsx
<section id={`section-${id}`}>
  <h2>{label}</h2>
  {description && <p>{description}</p>}
  <Component profile={profile} />
</section>
```

Section body components — stub **or** real (`PersonalInformationSection`, and eventually the PD-879 graduations) — **must not** re-render their own heading. PD-884 ADR-6 ratified this rule; §E hereby codifies the microcopy corollary: **no section body copy ever duplicates the registry's label text**.

### 2.2 `SectionStub` owns nothing but the stub card

`SectionStub` receives `ProfileSectionProps` for future-proofing but currently ignores them. Its only user-facing string is `STUB_NOTE`. The section's **heading** (`<h2>`) and **description** (`<p>`) are owned by `page.tsx`, NOT by `SectionStub`. `SectionStub` therefore renders a single dashed-border `<Card>` containing only the `STUB_NOTE` paragraph.

### 2.3 Stub-to-real graduation does not change the heading or description

When a section graduates from `SectionStub` to a real implementation (as `personal-information` did in PD-884), **only the registry's `Component` pointer changes**. Both the `label` and the `description` stay verbatim. This is a deliberate anti-churn rule:

- Users with bookmarks / screenshots / search-indexed URLs encounter the same headings across the stub → real transition.
- Cross-device QA doesn't need re-certification when a stub ships; the copy surface is unchanged.
- Screen-reader users rebuild a stable mental heading-outline regardless of implementation state.

If a future ticket genuinely needs to rename a section, it must:

1. File a microcopy amendment against this document (PD-855 §E).
2. Go through the tone-gate review in §4.
3. Update Appendix A's verbatim row.
4. Update PD-856's cross-device QA plan.
5. Update PD-893's navigation-tab labels in lockstep (the tab nav reads the same registry).

A component-level rename without a doc amendment is a drift bug; §7 G4 is the gate.

### 2.4 The registry is the tab-nav source too (future)

PD-864 §5.1 and the registry file's doc-comment both note: **Block C (PD-893) — the navigation tab strip — will read the same `PROFILE_SECTIONS` list**. That means `label` text doubles as:

- `<h2>` heading text (today)
- Navigation-tab label text (future PD-893)

The sentence-case convention (§4) and the ≤ 3-word guideline (§3) are both calibrated for **dual-render fitness**. A label that wraps across two lines in a tab strip is the v1 failure mode to avoid.

---

## §3 — Per-string spec

### §3.1 `personal-information.label`

| Property | Value |
|---|---|
| **Verbatim text** | `Personal information` |
| **Element** | `<h2>` rendered by `page.tsx` from `PROFILE_SECTIONS[0].label` |
| **Section id** | `personal-information` |
| **Character count** | 20 |
| **Word count** | 2 |
| **Casing** | Sentence case (`P` capitalised, `i` lowercase) |
| **Status** | Ratified from the current registry string |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Personal Information` (Title Case) | Violates sentence-case convention; looks like a nav-menu caption from a different product era |
| `Basic information` | "Basic" downplays the importance of this section; it's the first section and carries identity + demographic data |
| `Profile details` | Redundant — the whole page is a "profile"; calling one section "Profile details" reads as recursive |
| `About` | Too generic; strips context about what data the section holds |
| `Identity` | Narrower than the actual contents (which include contact details and demographics) |

### §3.2 `personal-information.description`

| Property | Value |
|---|---|
| **Verbatim text** | `Identity, contact details, and demographic information.` |
| **Element** | `<p>` rendered by `page.tsx` from `PROFILE_SECTIONS[0].description` |
| **Character count** | 56 (well under the §4 ≤ 80 guideline) |
| **Tone** | Noun-list (three comma-separated items); present tense implicit; terminal period |
| **Status** | Ratified from the current registry string |

**Why a noun-list form:**

Descriptions across the four sections share a structural convention: **they describe what the section *is*, not what it *contains right now***. A stub section has no contents; a fully-populated section has many. The description's job is to label the *category* so users can scan the page and predict what each section holds — a stable promise, independent of whether the user's profile happens to have data in it today.

This rule is carried through §3.4, §3.6, §3.8 and formalised in §4.2.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Your identity, contacts, and demographics.` | `Your` injects a possessive that doesn't hold when viewing another caregiver's family member |
| `Basic info about this person.` | "basic info" — same objection as §3.1; "this person" is clumsy register |
| `Name, date of birth, and contact details.` | Over-narrow — leaks the current PD-884 field list rather than describing the concept; would need updating when fields are added |

### §3.3 `medical-records.label`

| Property | Value |
|---|---|
| **Verbatim text** | `Medical records` |
| **Element** | `<h2>` rendered by `page.tsx` from `PROFILE_SECTIONS[1].label` |
| **Section id** | `medical-records` |
| **Character count** | 15 |
| **Word count** | 2 |
| **Casing** | Sentence case |
| **Status** | Ratified from the current registry string |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Medical` | Too broad — could cover timeline, records, conditions; conflates with `health-timeline` |
| `Documents` | Strips the medical context; would conflict with any future generic documents section |
| `Clinical documents` | Correct but colder register; "Medical records" is more widely understood by non-clinicians |
| `Medical Records` (Title Case) | Violates sentence-case convention |

### §3.4 `medical-records.description`

| Property | Value |
|---|---|
| **Verbatim text** | `Uploaded clinical documents, sorted by date and category.` |
| **Element** | `<p>` rendered by `page.tsx` from `PROFILE_SECTIONS[1].description` |
| **Character count** | 57 |
| **Tone** | Noun-phrase + sort-hint; describes the **concept** of the section (category-level promise); stub users see the description while the section body says "not yet implemented" — the description's forward-looking nature is intentional |
| **Status** | Ratified from the current registry string |

**Why "Uploaded" not "Uploaded and stored" / "Your uploaded":**

The single-verb noun phrase keeps the description short; `Uploaded` anchors the user-side action (the caregiver uploaded these). No possessive ("Your") because profiles are often co-owned.

### §3.5 `health-timeline.label`

| Property | Value |
|---|---|
| **Verbatim text** | `Health timeline` |
| **Element** | `<h2>` rendered by `page.tsx` from `PROFILE_SECTIONS[2].label` |
| **Section id** | `health-timeline` |
| **Character count** | 15 |
| **Word count** | 2 |
| **Casing** | Sentence case |
| **Status** | Ratified from the current registry string |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Timeline` | Too generic without the medical anchor; could be mistaken for a social-media-style timeline |
| `Medical timeline` | Creates confusing sibling-word overlap with §3.3 `Medical records` |
| `History` | Too broad; strips the chronological-view structural hint |
| `Events` | Too broad; loses the time-ordering commitment |

### §3.6 `health-timeline.description`

| Property | Value |
|---|---|
| **Verbatim text** | `Chronological view of medical events, appointments, and milestones.` |
| **Element** | `<p>` rendered by `page.tsx` from `PROFILE_SECTIONS[2].description` |
| **Character count** | 68 |
| **Tone** | Structural hint (`Chronological view`) + noun-list of what appears on the timeline |
| **Status** | Ratified from the current registry string |

**Why "Chronological view of":**

Users reading the description before expanding a stub section need to anticipate the UX (a time-ordered list) — not just the data type. The leading structural hint does that.

### §3.7 `shared-access.label`

| Property | Value |
|---|---|
| **Verbatim text** | `Shared access` |
| **Element** | `<h2>` rendered by `page.tsx` from `PROFILE_SECTIONS[3].label` |
| **Section id** | `shared-access` |
| **Character count** | 13 |
| **Word count** | 2 |
| **Casing** | Sentence case |
| **Status** | Ratified from the current registry string |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Access` | Strips the "shared" dimension which is the whole point of this section |
| `Sharing` | Verbal-noun form is less clear than "Shared access" — what's being shared? |
| `People` | Misleading — not the actual primary axis (the section is about *access*, not *contacts*) |
| `Family & caregivers` | Pre-emptively narrows to a subset of access holders; the description covers the full range |
| `Permissions` | Too technical / admin-console register |

### §3.8 `shared-access.description`

| Property | Value |
|---|---|
| **Verbatim text** | `Caregivers, providers, and family members with access to this profile.` |
| **Element** | `<p>` rendered by `page.tsx` from `PROFILE_SECTIONS[3].description` |
| **Character count** | 70 |
| **Tone** | Three-item noun-list + scope tail (`with access to this profile`) |
| **Status** | Ratified from the current registry string |

**Why the three-category list:**

The domain covers three distinct user-types who might have access: professional **caregivers** (hired help), medical **providers** (doctors, therapists, clinicians), and **family members**. Listing them individually sets the expectation that this section is *not* limited to one category and is the correct shared-access taxonomy for v1.

### §3.9 `STUB_NOTE`

| Property | Value |
|---|---|
| **Verbatim text** | `Section not yet implemented.` |
| **Element** | `<p class="text-xs leading-relaxed text-foreground-secondary">` inside a dashed-border `<Card>` |
| **Rendered by** | `SectionStub` |
| **Character count** | 28 |
| **Word count** | 4 |
| **Tone** | Declarative, terminal period, neutral register |
| **Status** | **Patched in this turn.** Previous value (`Section not yet implemented — owned by PD-879.`) retired. |

**Why the `— owned by PD-879.` clause is retired:**

The previous text embedded a Jira ticket ID directly in user-visible DOM. End users (family caregivers, not Jira users) encountered `PD-879` and could neither look it up nor action it; the token read as either gibberish or leaked internal process. Four concrete reasons:

1. **Users don't know what `PD-879` is.** The token provides zero information density for the person reading it.
2. **Jira IDs are brittle.** If PD-879 is split, renamed, moved to a different board, or closed without completing the section, the DOM text becomes provably false. User-facing copy must not have a future-dependency on ticketing-system state.
3. **It's process-leak.** User-visible text should describe product behaviour, not the team's project-management state. The dev-facing information ("PD-879 owns the Block B replacement") belongs in source comments — and remains in the `SectionStub.tsx` file header comment, correctly scoped.
4. **The em-dash clause added visual noise.** `Section not yet implemented.` at 28 chars reads cleanly on mobile widths; the prior 47-char form wrapped on sub-400px screens.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Coming soon.` | Banned on the profile-detail page (§4 + PD-864 §6); future-promise register is off-brand |
| `This section is under construction.` | "Under construction" is dated web-1.0 tone; "This section" is verbose where "Section" suffices |
| `Not yet available.` | Strips the "implemented" nuance — user could misread as a gating issue (access) rather than a build-state issue |
| `We're still working on this section.` | First-person product voice ("We're"); inconsistent with the declarative register used elsewhere in the chrome |
| `Nothing here yet — check back soon.` | Banned `check back soon` (future-promise); em-dash + two-clause form is bulkier than the declarative "Section not yet implemented." |
| Keep `— owned by PD-879.` for internal build visibility | Belongs in code comments, not user DOM (where it now lives — preserved in `SectionStub.tsx` header). |

**Downstream impact tracker:**

| Consumer | Impact |
|---|---|
| `SectionStub.tsx` source | **Patched** — const literal updated in this turn. `STUB_NOTE = "Section not yet implemented."` |
| PD-864 §6 `stub.note` row | **Retired** by this doc; authority moves here |
| PD-856 cross-device QA plan | Will consume the new verbatim text via Appendix A |
| Future PD-879 work | Not blocked by this change; when a section graduates, its registry `Component` pointer flips away from `SectionStub`, so the string stops rendering for that section |

---

## §4 — Tone gates

Inherited from §B §4 with section-specific additions.

### §4.1 Inherited from §B (applies here verbatim)

- No exclamation marks
- No emojis
- No `Coming soon` (banned product-wide on the profile-detail page; called out explicitly because `STUB_NOTE` is the most likely candidate drift)
- No `TODO`, `TBD`, `FIXME` in DOM
- No `Please` + imperative
- No `Sorry` / `Oops` openers
- Curly apostrophes `U+2019` if contractions appear (none in v1's ratified strings)

### §4.2 Section-registry-specific additions

| Rule | Why it would drift the tone |
|---|---|
| **Sentence case for labels** (except proper nouns, of which v1 has none in labels) | Title Case reads as nav-menu caption style; sentence case matches the product's protected-layout rest-of-page voice |
| **≤ 3 words per label** (v1 target) | Labels double as future PD-893 tab strip captions; > 3 words wraps to two lines in tabs. Current v1 labels are all 2-word — no exceptions needed |
| **Noun-phrase labels** (no verbs, no adjectives-only) | Labels name the *thing*; interactive verbs belong on buttons |
| **Descriptions are category-level promises** (describe what the section *is*, not what's *in it today*) | Stub sections have zero data; a description saying "You have 3 medical records" would lie. The description is stable across stub → real graduation |
| **Descriptions ≤ 80 chars** | Mobile widths wrap > 80 chars across two lines; design/density target keeps the four section heads visually compact |
| **Descriptions end with a terminal period** | Sentence-complete form; `<p>` descriptions read as full sentences, not fragments |
| **No first-person product voice in labels or descriptions** (`Your records`, `Our records`, `We've uploaded`) | Labels and descriptions are navigation/structural, not conversational; first-person is reserved for buttons and empty states |
| **No possessive `your` in descriptions** (`your identity`, `your documents`) | Profiles are often co-owned — `your` is misleading when a caregiver is viewing a family member's profile |
| **No ticket IDs or internal tokens in user-visible text** (codified by §3.9) | Process leak; see §3.9 rationale |
| **No `Coming soon`, `Check back soon`, `On the way`, `Building this now`** in stub copy | Future-promise register; drifts from the declarative-stub stance |

### §4.3 Required on this screen

- **Sentence-case labels** (with zero proper-noun exceptions in v1's four labels)
- **Single source of truth** — every label and every description lives in exactly one place: `PROFILE_SECTIONS` in `section-registry.ts`. `STUB_NOTE` lives in exactly one place: `SectionStub.tsx`. No string literal is re-declared elsewhere.
- **Stable across graduation** (§2.3 rule)

---

## §5 — Interaction contract

### §5.1 Labels and descriptions are non-interactive

- `<h2>` is not clickable, not focusable (default `<h2>` behaviour)
- `<p>` description is not clickable, not focusable
- There is no hover-state affordance, no info-icon, no tooltip

A label / description is a **signpost**, not a button. The section's interactivity lives **inside** its body component (`PersonalInformationSection`'s quick-actions slot, etc.).

### §5.2 `SectionStub` is static at v1

`SectionStub` renders a static card with `STUB_NOTE` text. There is:

- No tap-stub message on `SectionStub` itself (the per-section tap-stub messages live on `ProfileHeroQuickActions`, `ProfileSummaryCards`, `PersonalInformationSection` — per their own microcopy specs)
- No retry, no "Request this feature" CTA, no expand/collapse
- No telemetry on render or interaction (consistent with §B/§C/§D chrome-state policy)

If a future ticket makes `SectionStub` interactive (e.g. a "Notify me when ready" sign-up), that interactivity needs its own microcopy spec and cannot be squeezed into this one.

### §5.3 Zero telemetry on section render

Rendering a section fires zero analytics events. Scrolling to a section fires zero events at v1. PD-893 (tab nav) will add navigation telemetry at a future date; that ticket owns its own action IDs and payload shape — not this spec.

---

## §6 — Accessibility

### §6.1 Heading hierarchy

The four section `<h2>`s are the page's primary heading outline (following the hero `<h1>`). No `<h3>` or below at v1.

Screen-reader navigation paths:

- Heading navigation (`H` in NVDA, VO+command+H on VoiceOver): `<h1>` Sophia Williams → `<h2>` Personal information → `<h2>` Medical records → `<h2>` Health timeline → `<h2>` Shared access
- Landmark navigation: the page's single `<main>` landmark contains all four sections
- Section navigation (`S` in some AT): each `<section id="section-*">` is a reachable region

### §6.2 `<section>` naming

Each `<section>` inherits its accessible name from the `<h2>` inside it (implicit association per the ARIA spec; no `aria-label` or `aria-labelledby` needed). Screen readers announce sections as `region` with the heading as the name.

This means the `<h2>` text *is* the section's accessible name. The label's clarity in isolation matters — a screen-reader user hearing only "Medical records region" must be able to distinguish it from "Health timeline region". §3's word-choice rationale protects this.

### §6.3 Description semantic role

Descriptions are plain `<p>` elements adjacent to the `<h2>`, not `aria-describedby`-linked. Reasoning:

- Screen readers reading linearly encounter the `<p>` directly after the `<h2>`; no additional ARIA wiring needed.
- `aria-describedby` would cause the description to be re-announced when the `<h2>` is heading-navigated to, adding noise without adding information.
- The `<p>` is keyboard-bypassable via heading navigation (users who don't want the description can skip it with `H`).

### §6.4 `SectionStub` accessibility

- No heading inside `SectionStub` (the outer `<h2>` is owned by `page.tsx`; §2.2)
- No `role="status"` or live region (the stub is persistent static content, not a transient update)
- Dashed border is visual-only; the card's structural `<article>`/`<div>` ancestry is announced normally

### §6.5 Forced-colors

- `border-dashed` on `SectionStub` must remain visible in Windows High Contrast / forced-colors mode (dashed is a forced-colors-palette-compatible border style)
- `text-foreground-secondary` for the `STUB_NOTE` paragraph uses a theme token that meets AA contrast against the `bg-card/60` background (same contrast verification as PD-873)

---

## §7 — Acceptance gate

PD-856 (cross-device QA) will verify the following. These are the minimum must-pass checks.

| # | Scope | Must hold | How to verify |
|---|---|---|---|
| G1 | **Verbatim labels** | All four labels render exactly as Appendix A rows 1/3/5/7. | Diff rendered DOM text against Appendix A; no character deltas. |
| G2 | **Verbatim descriptions** | All four descriptions render exactly as Appendix A rows 2/4/6/8. | Same method as G1. |
| G3 | **Verbatim `STUB_NOTE`** | `SectionStub` renders `Section not yet implemented.` (new ratified text). The retired `— owned by PD-879.` clause must not appear anywhere in rendered DOM. | Grep DOM for both strings; new string count ≥ 1 (for each stubbed section), retired clause count = 0. |
| G4 | **No label/description drift from registry** | The rendered `<h2>` text for each section id matches the exact `label` field in `PROFILE_SECTIONS`; same for `description` ↔ `<p>`. | Fetch registry at test time; diff against rendered DOM. |
| G5 | **Section count** | Exactly four `<section>` elements inside the profile-detail `<main>`. | `document.querySelectorAll('main section').length === 4`. |
| G6 | **Heading outline** | Page renders exactly four `<h2>` elements, each matching a registry label in registry order. | `document.querySelectorAll('h2').length === 4` and ordered text comparison. |
| G7 | **Section id naming** | Each `<section>` carries `id="section-<registry-id>"` (e.g. `section-personal-information`). | DOM attribute inspection. |
| G8 | **Sentence-case labels** | No label contains a secondary capital letter (other than a proper noun, of which v1 has none). | Regex `/^[A-Z][a-z]+( [a-z]+)*$/` over each label string. |
| G9 | **Description terminal period** | Each rendered description ends with `.`. | String check per row. |
| G10 | **Description ≤ 80 chars** | Every description string is ≤ 80 chars. | String-length check. |
| G11 | **No banned strings** | None of §4.1 / §4.2 banned tokens appear in DOM (no `Coming soon`, no `Your ` possessive, no ticket IDs like `PD-###`, no `Please`, no `Sorry`, no exclamation marks). | Grep DOM for each banned token. |
| G12 | **`STUB_NOTE` text not duplicated across real sections** | `Section not yet implemented.` appears only inside `SectionStub` cards (stubbed sections), never inside a real section's body. | DOM inspection — confirm absence from `section-personal-information` in particular. |
| G13 | **`SectionStub` dashed border present** | Each stubbed section's `SectionStub` card has `border-dashed` class. | Class-list inspection on the 3 stubbed sections' outer `<Card>`. |
| G14 | **Hero `<h1>` above all `<h2>`s** | Exactly one `<h1>` on the page; appears before the first `<h2>` in DOM order. | Heading outline traversal. |
| G15 | **Implicit region naming** | Each `<section>`'s accessible name matches the `<h2>` text inside it. | AT walk-through or axe automation. |
| G16 | **No description double-announce** | Descriptions are plain `<p>`, not `aria-describedby`-linked; AT reads the description once as heading-sibling content. | Manual NVDA / VoiceOver walk-through. |
| G17 | **Registry-length parity with loading skeleton** (cross-link to §D L7/L20) | `SECTION_REGISTRY.length === 4` and `loading.tsx`'s `Array.from({ length: 4 })` matches. Drift is a maintenance bug. | Code-level comparison (AST) or integration test. |
| G18 | **Stub graduation preserves copy** | When `personal-information` transitioned from `SectionStub` to `PersonalInformationSection` (PD-884), the `<h2>` and `<p>` strings did not change. | Git-log diff of `section-registry.ts`; label and description unchanged across the PD-884 commit (§2.3 rule). |
| G19 | **No ticket IDs in DOM** | DOM text contains zero tokens matching `/PD-\d+/`. | Regex grep of rendered HTML. |
| G20 | **Forced-colors visibility** | `SectionStub` dashed border remains visible under Windows High Contrast / forced-colors emulation. | DevTools Rendering → forced-colors emulation. |

PD-856 may add scenarios (device matrix, AT walk-through, registry-synthesis stress tests); the gates above are the minimum contract.

---

## Appendix A — Verbatim copy table

Canonical source for `PROFILE_SECTIONS` in `section-registry.ts` and for `STUB_NOTE` in `SectionStub.tsx`. Drift is the PD-856 G1–G3 regression target.

| # | Source | Key | Verbatim text | Encoding notes |
|---|---|---|---|---|
| 1 | `section-registry.ts` | `PROFILE_SECTIONS[0].label` | `Personal information` | Plain ASCII; sentence case |
| 2 | `section-registry.ts` | `PROFILE_SECTIONS[0].description` | `Identity, contact details, and demographic information.` | Plain ASCII; terminal period; 56 chars |
| 3 | `section-registry.ts` | `PROFILE_SECTIONS[1].label` | `Medical records` | Plain ASCII; sentence case |
| 4 | `section-registry.ts` | `PROFILE_SECTIONS[1].description` | `Uploaded clinical documents, sorted by date and category.` | Plain ASCII; terminal period; 57 chars |
| 5 | `section-registry.ts` | `PROFILE_SECTIONS[2].label` | `Health timeline` | Plain ASCII; sentence case |
| 6 | `section-registry.ts` | `PROFILE_SECTIONS[2].description` | `Chronological view of medical events, appointments, and milestones.` | Plain ASCII; terminal period; 68 chars |
| 7 | `section-registry.ts` | `PROFILE_SECTIONS[3].label` | `Shared access` | Plain ASCII; sentence case |
| 8 | `section-registry.ts` | `PROFILE_SECTIONS[3].description` | `Caregivers, providers, and family members with access to this profile.` | Plain ASCII; terminal period; 70 chars |
| 9 | `SectionStub.tsx` | `STUB_NOTE` | `Section not yet implemented.` | Plain ASCII; terminal period; 28 chars. **Retired predecessor:** `Section not yet implemented — owned by PD-879.` (no longer in DOM; see §3.9). |

---

## Appendix B — Retirement note (PD-864 §6 supersession)

The following PD-864 §6 rows and implicit ratifications are **retired** by this document:

| PD-864 row | PD-855 §E successor | Status | Text change? |
|---|---|---|---|
| `stub.note` | §3.9 (Appendix A row 9) | Retired | **Yes** — from `Section not yet implemented — owned by PD-879.` to `Section not yet implemented.` |
| `sections.personal-information.label` (implicit) | §3.1 (Appendix A row 1) | Retired | No |
| `sections.personal-information.description` (implicit) | §3.2 (Appendix A row 2) | Retired | No |
| `sections.medical-records.label` (implicit) | §3.3 (Appendix A row 3) | Retired | No |
| `sections.medical-records.description` (implicit) | §3.4 (Appendix A row 4) | Retired | No |
| `sections.health-timeline.label` (implicit) | §3.5 (Appendix A row 5) | Retired | No |
| `sections.health-timeline.description` (implicit) | §3.6 (Appendix A row 6) | Retired | No |
| `sections.shared-access.label` (implicit) | §3.7 (Appendix A row 7) | Retired | No |
| `sections.shared-access.description` (implicit) | §3.8 (Appendix A row 8) | Retired | No |

After §F consolidation, this doc and the five PD-855 siblings will be the single entry points into page-chrome microcopy. PD-864 §6's copy table transitions to a purely-structural ADR (no copy text).

---

## Appendix C — Cross-state chrome microcopy index (extended)

Extends [§D Appendix C](./pd-855-loading-copy.md#appendix-c--cross-state-chrome-microcopy-index-seeds-f) with the §E column. §F ratifies the full table.

| Dimension | §B Not-found | §C Error | §D Loading | §E Section stack (this doc) |
|---|---|---|---|---|
| Component kind | Server | Client (`"use client"`) | Server | Mixed (page = server; `SectionStub` = server; `PersonalInformationSection` = client) |
| User-visible text? | Yes | Yes | No | Yes (9 strings) |
| AT-only text? | No | No | Yes (`aria-label`) | No |
| Root element | `<main>` | `<main>` | `<div>` | `<section>` × 4 (inside `page.tsx`'s `<main>`) |
| Max-width | `max-w-2xl` (narrow incident) | `max-w-2xl` (narrow incident) | `max-w-6xl` (shape mirror) | Inherits shell's `max-w-6xl` |
| Breadcrumb | Yes (2 crumbs) | Yes (2 crumbs) | Skeleton only | n/a (section stack is below the breadcrumb; owned by shell) |
| Heading | `<h1>` `Profile not found` | `<h1>` `We couldn't load this profile` | — | `<h2>` × 4 (no `<h1>` — that's the hero's) |
| Terminal breadcrumb echo rule | Verbatim | Compressed (`Profile <state>`) | n/a | n/a |
| CTAs | 1 primary (vault) | 2 (retry primary + vault outline) | 0 | 0 (headings are not CTAs) |
| Live-region role | None | None | `role="status"` (exclusive) | None |
| Dev observability | None | `console.error("[profile-detail] segment error")` | None | None |
| User-facing telemetry | Zero | Zero | Zero | Zero (§5.3 — PD-893 will add nav telemetry later, not ratified here) |
| `Loading…` ban applies | Yes | Yes | Yes (no `sr-only` carve-out) | Yes |
| `Coming soon` ban applies | Yes | Yes | Yes | Yes (called out in §4.1 because stub copy is highest drift risk) |
| Ticket-ID-in-DOM ban | Implicit | Implicit | Implicit | **Explicit — codified in §3.9** (retiring `— owned by PD-879.`) |
| Curly apostrophe strings | Yes (`couldn't` in subline) | Yes (`couldn't` in heading) | None | None (v1 has no contractions in section copy) |
| Sentence case | Yes (`Family Vault` carve-out) | Yes (`Family Vault` carve-out) | Yes (`Loading profile`) | **Yes — all 4 labels; no carve-outs in v1** |
| Reduced-motion behaviour | Static | Static | Skeletons static when reduced-motion on | Static (no motion on any section stack element) |
| Description-below-heading pattern | No (subline inside card) | No (subline inside card) | n/a | **Yes — canonical pattern established** |
| Stub-to-real graduation rule | n/a | n/a | n/a | **Yes — `<h2>` + `<p>` text stable across graduation (§2.3)** |
| Source-file patch in spec | No (ratification only) | No (ratification only) | No (ratification only) | **Yes — `STUB_NOTE` patched in this turn (§3.9)** |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-855 §E | Initial publication. Ratified eight section-registry strings verbatim (four labels, four descriptions) from the shipped `PROFILE_SECTIONS` registry, each with rejected-alternatives rationale (§3.1–§3.8). Codified ownership split (§2): `page.tsx` owns `<h2>` and `<p>` rendered from registry; section body components (stub or real) own only the body. Established ADR-level rules: labels are sentence case (no Title Case), labels ≤ 3 words (PD-893 tab-nav dual-render fitness), descriptions ≤ 80 chars (mobile width), descriptions end with terminal period, descriptions describe the *category-level concept* not the *current contents* (stable across stub → real graduation; §2.3 anti-churn rule), no possessive `your` in descriptions (profiles are often co-owned), no first-person product voice in labels or descriptions, no ticket IDs in user-visible DOM. **Patched `SectionStub.tsx`** in the same turn: `STUB_NOTE` changed from `Section not yet implemented — owned by PD-879.` to `Section not yet implemented.` (§3.9); four-point rationale for dropping the Jira ticket reference (users don't know what PD-879 is; ticket IDs are brittle; process leak; visual noise on narrow viewports). `SectionStub.tsx` file-header doc-comment preserves the PD-879 dev-facing note where it belongs (in source comments, not DOM). Tone gates (§4) inherit §B bans plus section-specific additions (sentence case labels, ≤3-word labels, noun-phrase labels, category-level-promise descriptions, ≤80-char descriptions, terminal period, no first-person, no possessive `your`, **no ticket IDs in DOM**, expanded banned-futures list: `Coming soon` / `Check back soon` / `On the way` / `Building this now`). Interaction contract (§5 — non-interactive labels / descriptions / `SectionStub`; zero telemetry at v1 with PD-893 deferral note for future nav telemetry). Accessibility (§6 — `<h2>`-derived implicit section naming means label clarity carries region naming; descriptions as adjacent `<p>` not `aria-describedby`; `SectionStub` has no heading or live-region role; forced-colors dashed-border preservation). 20-point acceptance gate (§7 — verbatim checks, sentence-case enforcement, description-length and terminal-period rules, `STUB_NOTE` retirement verification, `PD-\d+` regex ban in DOM, registry-length parity with §D's loading-skeleton count, graduation-preserves-copy audit via git log, implicit region-naming AT walk-through). Appendix A is the 9-row verbatim copy table (8 registry + 1 stub) PD-856 consumes as the drift-catcher. Appendix B retires PD-864 §6's `stub.note` and the eight implicit registry rows. **Appendix C extends §D's cross-state chrome microcopy index** with the §E column (24 dimensions across §B/§C/§D/§E) — this is the reference table §F will ratify as the consolidated guide. Source-file impact: `SectionStub.tsx` patched (1 const literal change + 1 file-header doc-comment reference update; no linter errors). `section-registry.ts` unchanged (ratification only). |
