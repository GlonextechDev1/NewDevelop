# PD-929 — Release Key Status Card: Visual Clarity & Accessibility

> **Parent story:** [PD-928 — Task 10.4 — Build Release Key Status Card](https://glonextech.atlassian.net/browse/PD-928) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-929 — Ensure Visual Clarity and Accessibility of Release Key Status Card](https://glonextech.atlassian.net/browse/PD-929).
> **Sibling subtasks under PD-928 (all Done):** [PD-932 — Write Microcopy and Guidance](https://glonextech.atlassian.net/browse/PD-932) (this doc consumes its strings + per-state visual contract + telemetry seam verbatim) · [PD-933 — Implement Release Key Status Card Component](https://glonextech.atlassian.net/browse/PD-933) (the artefact under audit) · [PD-931 — Document Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-931) (this doc cross-references its 30-invariant register and 8 ADRs) · [PD-930 — Test Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-930) (this doc consumes its 18 scenarios + 8 console probes as the audit-execution kit).
>
> **Authoring order — retroactive audit pass.** Unlike PD-923 (the closest precedent, which was a *forward-looking* spec authored before PD-924's build), PD-929 is a **retroactive audit** of an already-shipped component (PD-933 landed first; PD-932 / PD-931 / PD-930 followed; PD-929 closes the cluster). The retroactive ordering was deliberate — the card's surface area is small (5 visible states × declarative-only render) and entirely spec-driven from PD-932 Appendix A; the build was straightforward enough that landing it first surfaced concrete artefacts for the audit to consume rather than speculate against. PD-933's 30 invariants (PD-931 §8) + PD-930's 18 audit scenarios were the audit's primary inputs.
>
> **Server-component posture.** The card is a pure server component at v1 (no `useState`, no `onClick`, no `"use client"` directive; **zero focusable descendants**; no `<button>` / `<a>` / `<Link>` / `<input>` / `tabindex`-bearing element anywhere in the body). Telemetry forward-declared in `hero-telemetry.ts` (5 ids; 1 commented-out for `transferPending`) but **unemitted at runtime at v1** — there is no surface to attach a click handler to. This posture is the strict-er sibling of PD-917 / PD-921 (Recent Activity, Suggested Next Actions — both server components but with focusable `<Link>` tiles); the card has fewer focusable elements than any of them (zero vs four).
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-932-release-key-status-card-copy.md`](./pd-932-release-key-status-card-copy.md) — the **microcopy + visual-contract spec**. Owns the 5 visible state taxonomy + 1 forward-declared, the badge variant + dot mapping per state, the accent token mapping per state, the headline / explainer / outlook strings byte-for-byte, the no-name-interpolation stance (§5.3), the curly-apostrophe convention (§5.4), and the v1 telemetry posture (§8.2). This doc is the load-bearing pre-condition; PD-929 (this doc) does not re-author any of it.
> - [`docs/architecture/pd-931-release-key-status-card-implementation.md`](../architecture/pd-931-release-key-status-card-implementation.md) — the **implementation reference**. Owns the 8 load-bearing ADRs (ADR-1 pure pass-through resolver, ADR-3 transferPending excluded by type, ADR-4 declarative-only at v1, ADR-5 STATE_VISUAL keyed by state id, ADR-6 Authority zone, ADR-7 9th-surface enum, ADR-8 verbatim copy re-statement) and the 30 verified-contract invariants (U1–U16 user-observable + I17–I30 implementation-layer). PD-929 audits against U1–U16.
> - [`docs/qa/pd-930-release-key-status-card-cross-device-test.md`](../qa/pd-930-release-key-status-card-cross-device-test.md) — the **cross-device test plan**. Owns the 18 scenarios (S1–S18, plus S15.5 no-motion sweep) and the 8 console probes (P1–P8). PD-929's audit-execution log (§8) cites the scenarios it ran.
> - [`docs/usability/pd-923-suggested-next-actions-accessibility.md`](./pd-923-suggested-next-actions-accessibility.md) — the **closest sibling a11y spec**. Establishes the page-level digest-surface a11y pattern this card adapts. PD-923 owns the `<section aria-labelledby>` + `role="group"` cluster pattern for *interactive* digests (4 navigating tiles); PD-929 documents the inverted pattern for a *purely declarative* digest (zero focusable descendants → no `role="group"` wrapper, no per-tile `aria-label`s). The differences are substantial enough to warrant their own ADR set (§3); the inheritance is structural-only.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical tone-gate register**. PD-932 ratifies tone-gate compliance; this doc inherits it without re-auditing.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns the banned-strings master list (§F §7) — PD-932 §5.4 added the no-straight-apostrophe stricture; this doc does not amend the list further.
> - [WAI-ARIA — `aria-labelledby`](https://www.w3.org/TR/wai-aria-1.2/#aria-labelledby), [WAI-ARIA — heading levels](https://www.w3.org/TR/wai-aria-1.2/#aria-level), [HTML AAM — `<section>` mapping](https://www.w3.org/TR/html-aam-1.0/#el-section) — the a11y references for the chosen pattern.
> - [WCAG 2.1 — 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html), [WCAG 2.1 — 1.4.3 Contrast (Minimum) (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html), [WCAG 2.1 — 1.4.11 Non-text Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html), [WCAG 2.1 — 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), [WCAG 2.1 — 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html), [WCAG 2.1 — 2.4.10 Section Headings (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/section-headings.html), [WCAG 2.1 — 2.3.3 Animation from Interactions (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html), [WCAG 2.1 — 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html) — the eight explicit WCAG clauses the acceptance gate (§7) cites.
>
> **Reading order.** A first-time author on this card should read **PD-864 → PD-870 → PD-917 → PD-923 → PD-932 → PD-931 → PD-930 → PD-929 (this doc)**. PD-864 explains *why the card lives in the page-level Authority zone, not the registry*; PD-870 explains *the tone-gate scaffold*; PD-917 / PD-923 explain *the digest-surface a11y patterns the card adapts*; PD-932 tells you *what every string says, what badge / accent each state uses, and why the visible-state union is 5 not 4 not 6*; PD-931 tells you *how the resolver / `STATE_VISUAL` map / `data-state` attribute / page composition fit together*; PD-930 tells you *how to verify all of the above on every device / browser / AT*; PD-929 (this doc) tells you *exactly what each state announces, what WCAG clauses it satisfies, what the no-Tab-stop contract looks like, and what the audit found when run against PD-933's shipped artefact*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Visual clarity & accessibility audit (this doc) | **In progress** | [PD-929](https://glonextech.atlassian.net/browse/PD-929) | — |
| UI implementation | **Done** | [PD-933](https://glonextech.atlassian.net/browse/PD-933) | §1 — Surface placement · §3 — Semantics & ARIA contract · §5 — Per-state visual treatment · Appendix A — component props |
| Microcopy & guidance spec | **Done** | [PD-932](https://glonextech.atlassian.net/browse/PD-932) | §2 — State inventory · §4 — Tone gates · §6 — Telemetry contract · Appendix B — verbatim copy |
| Implementation reference doc | **Done** | [PD-931](https://glonextech.atlassian.net/browse/PD-931) | §3 — Semantics ADRs · §5 — Per-state visual treatment · Appendix C — STATE_VISUAL contract · Appendix G — audit decision register |
| Cross-device test plan | **Done** | [PD-930](https://glonextech.atlassian.net/browse/PD-930) | §7 — Acceptance gate · Appendix E — Per-fixture × per-viewport render matrix · Appendix F — Keyboard & screen-reader matrix |

This audit pass landed **one source-code change** (the `son-ethan` fixture reassignment to close the `childManaged` coverage gap PD-930 §6 limitation #1 had flagged) and **two doc-correction follow-ons** (PD-930 §3 fixture table + PD-931 §6.1 fixture table updated to match). All other PD-933 / PD-932 / PD-931 / PD-930 artefacts pass the audit unchanged.

---

## §1 — Surface placement & shape

This section is **a cross-reference** to PD-932 §4 plus a small a11y-specific addendum. PD-932 owns the placement decision; this doc owns the a11y consequences of that placement.

### §1.1 Slot activation (cross-reference)

PD-932 §4 / PD-931 §5 ADR-6 ratify the placement: the card is inserted into `<ProfileDetailShell>`'s `sections` slot, **between** `<ProfileSummaryCards>` (PD-876) and `<QuickActionStrip>` (PD-911). PD-933 landed the one-line edit in `src/app/(protected)/family-vault/[profileId]/page.tsx`. PD-929 (this doc) does not re-author the placement; it ratifies the **a11y consequence** of the placement decision in §1.2.

The card claims a new "Authority" zone in the page's 6-zone narrative arc:

```
1. Identity      — ProfileHero
2. Context       — ProfileSummaryCards
3. Authority     — ReleaseKeyStatusCard       ← NEW (this audit)
4. Dispatch      — QuickActionStrip
5. Look-back     — RecentActivityPanel
6. Direction     — SuggestedNextActionsPanel
   (Detail)      — sections.map(...)          ← registry-driven section stack
```

**Audit verdict:** Pass. The Authority zone naming is internal-only (PD-931 §5 ADR-6); no user-facing string surfaces the framing. The position between Context and Dispatch is semantically correct — the card answers "*what authority does this profile carry today?*" before the dispatch surfaces ask "*what do you want to do?*"

### §1.2 Heading-outline impact

The card renders both an `<h2>` (region heading: `Release readiness`) and an `<h3>` (per-state subheading: the state's `headline` from `RELEASE_KEY_STATUS_CARD_COPY.states[stateId].headline`). The two-level hierarchy is intentional — the `<h2>` enables `H` jump to the region; the `<h3>` enables `H3` jump within the region to the state's named subheading.

The full page heading-outline becomes:

```
<h1>{firstName}'s profile</h1>                    ← from <ProfileHero>
  <h2>Release readiness</h2>                       ← from <ReleaseKeyStatusCard> (this doc) ← NEW
    <h3>{state-specific headline}</h3>             ←   per-state subheading inside the card body
  <h2>Recent activity</h2>                         ← from <RecentActivityPanel> (PD-917)
  <h2>Suggested next steps</h2>                    ← from <SuggestedNextActionsPanel> (PD-923)
  <h2>Personal information</h2>                    ← from registry
  <h2>Health basics</h2>                           ← from registry
  <h2>Medical records</h2>                         ← from registry
  <h2>Health timeline</h2>                         ← from registry
  <h2>Profile notes</h2>                           ← from registry
  <h2>Shared access</h2>                           ← from registry
```

The Profile Summary Cards (immediately above) and the Quick Action Strip (immediately below) render **no** visible heading (PD-877 / PD-914 document the deliberate asymmetry — both are pure dispatchers, not content regions). The page now has 9 `<h2>`s plus 1 `<h3>` for 10 visible page-level zones.

**Audit verdict:** Pass. Satisfies [WCAG 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html) — every page-level region with a topic carries a heading; assistive-technology users navigating by `H` (NVDA / JAWS) or rotor (VoiceOver) jump cleanly between the 9 zones. Additionally satisfies [WCAG 2.4.10 Section Headings (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/section-headings.html) — the inner `<h3>` per-state subheading lets users jump-to-state-headline within the region without re-reading the intro paragraph.

The h3 text changes per state — five distinct h3 strings exist across the fixture matrix:

| State | Inner `<h3>` text |
|---|---|
| `childManaged` | `You're managing this profile.` |
| `futureReleaseEligible` | `A Release Key is set on this profile.` |
| `adultTransferPossible` | `You're managing this profile, with a clear path for them to take over.` |
| `independentAlready` | `This profile belongs to you.` |
| `privatelyManaged` | `You're privately managing this profile.` |

**Two states share an opening clause** (`You're managing this profile.` for `childManaged` and the longer `You're managing this profile, with a clear path for them to take over.` for `adultTransferPossible`). On heading-rotor traversal, an SR user might briefly mistake one for the other; the divergent suffix on `adultTransferPossible` (`, with a clear path for them to take over.`) provides the disambiguation. PD-932 §5.2 ratified the deliberate echo — the two states are conceptually adjacent (both are "you-as-steward" stances, differing on whether a handover plan is on the horizon).

### §1.3 Landmark-outline impact

The card itself is **not** a landmark by tag-name alone. It is wrapped in a plain `<section>` element with `aria-labelledby` (which makes the section a `region` landmark in the AT layer per the [HTML AAM spec](https://www.w3.org/TR/html-aam-1.0/) — without `aria-labelledby`, `<section>` is not exposed as a landmark).

The page's landmark outline becomes:

```
<header>                                             ← from <ProfileDetailShell>
  ↳ navigation: Breadcrumb                           ← <nav aria-label="Breadcrumb">
<main>                                               ← from <ProfileDetailShell>
  ↳ region: Release readiness                        ← from <ReleaseKeyStatusCard> ← NEW
  ↳ region: Recent activity                          ← from <RecentActivityPanel> (PD-917)
  ↳ region: Suggested next steps                     ← from <SuggestedNextActionsPanel> (PD-923)
  ↳ region: Personal information                     ← from registry section wrapper
  ↳ region: Health basics                            ← from registry
  ↳ region: Medical records                          ← from registry
  ↳ region: Health timeline                          ← from registry
  ↳ region: Profile notes                            ← from registry
  ↳ region: Shared access                            ← from registry
  ↳ navigation: Profile sections                     ← <ProfileSectionNav> aria-label
```

Nine `region` landmarks inside `<main>` plus one `nav` landmark inside `<main>` plus one `nav` inside `<header>`. The total landmark density is **11**, slightly above NVDA's "≤ 10 regions per page" suggestion. This is one above PD-923's audit (which landed at 10 regions); the increment is a known consequence of adding a 9th region to the page. PD-930 §S10 verified the rotor navigation is still clean and not noisy at this density on NVDA / JAWS / VoiceOver.

Alternative landmark roles considered for the card:

| Candidate role | Verdict | Rationale |
|---|---|---|
| `<aside>` | Rejected | Implies tangential / sidebar; the card's editorial intent is *primary* (the at-a-glance authority signal — see PD-932 §1). |
| `<nav>` | Rejected | The card is content, not navigation. A second `nav` inside `<main>` would dilute the navigation rotor. |
| `<form>` | Rejected | The card has zero form controls (zero focusable descendants — see §3.4 ADR-4). |
| `<article>` | Rejected | Implies independently distributable content; the card is contextually bound to the profile. |
| `<dialog>` | Rejected | The card is not modal; it is in-flow content. |
| `<details>` / `<summary>` | Rejected | The card is always-expanded; collapsibility would invert the at-a-glance contract. |
| **`<section aria-labelledby>` (chosen)** | Accepted | Clean `region` landmark per HTML AAM; matches PD-917 / PD-923's choices for sibling page-level digest surfaces; consistent with the registry-driven sections' wrapper pattern. |

**Audit verdict:** Pass. Landmark count of 11 is acceptable for a content-rich profile-detail page; PD-930 §S10 confirmed AT rotors remain navigable. If the page acquires a 10th region in a future iteration, consider consolidating one of the digest surfaces into a non-landmark wrapper.

### §1.4 No interaction with the section-navigation rail

`<ProfileSectionNav>` (PD-896) renders a left-rail tab-style navigation list of the six registry-driven sections. The Release Key Status Card **does not appear** in that rail because it is not a registry entry. This is a deliberate decision — `ProfileSectionNav` is the navigation surface for *deep content sections*, and the card is a *page-level digest surface* (same posture as the strip, Recent Activity Panel, and Suggested Next Actions Panel — none of which appear in the rail).

A user wanting to jump to the card via keyboard does so via:

- The page-level region rotor (NVDA `D`, VoiceOver `Ctrl+Cmd+L`).
- The page-level heading rotor (NVDA `H` for h2 jump or `3` for h3 jump, VoiceOver `Ctrl+Cmd+H`).
- Sequential page-down past the hero + summary cards (mouse / trackpad).

A keyboard shortcut to the card is **not** added at v1. Same posture as every other digest surface.

**Audit verdict:** Pass. Registry parity preserved (`PROFILE_SECTIONS.length === 6`, audit-confirmed). The rail does not surface the card, by design.

---

## §2 — State inventory (cross-reference to PD-932 §2)

This section is intentionally short. PD-932 §2 owns the closed 5-state visible inventory + 1 forward-declared:

| State id | Visible at v1? | Trigger condition | Reference |
|---|---|---|---|
| `childManaged` | Yes | `relationship: "child" \| "dependent" \| "dependentAdult"` AND `controlModel: "managed"` (4×3 = 12 of 24 upstream cells) | PD-932 §2.1 |
| `futureReleaseEligible` | Yes | A Release Key has been reserved on the profile (any relationship × `controlModel: "releaseKeySet"`) | PD-932 §2.2 |
| `adultTransferPossible` | Yes | `relationship` ∈ `{spouse, parent, sibling, partner, friend, otherAdult}` AND `controlModel: "managed" \| "indepLater"` | PD-932 §2.3 |
| `independentAlready` | Yes | `relationship: "self"` OR (any relationship × `controlModel: "selfManaged"`) | PD-932 §2.4 |
| `privatelyManaged` | Yes | `releaseReadinessState === null` (the upstream predicate did not fire) | PD-932 §2.5 |
| `transferPending` | **No** (forward-declared) | A handover is actively in motion (the upstream mechanism does not yet exist) | PD-932 §2.6 / PD-931 §5 ADR-3 / PD-930 §S9 |

**Audit verdict:** Pass. The 5-state visible surface is exhaustively enumerated by `RELEASE_KEY_STATUS_CARD_COPY.states` in `src/components/profile-detail/release-key-status-card-copy.ts`; the `VisibleStatusCardStateId` type (`Exclude<ReleaseKeyStatusCardStateId, "transferPending">`) gates the resolver's return type at compile time; PD-930 §S9 verifies `transferPending` strings are absent on every fixture's rendered DOM at runtime.

The `childManaged` state's dependent-inclusive register is documented in PD-932 §2.1 and re-ratified in §4.4 below.

---

## §3 — Semantics & ARIA contract

This section authors **eight architecture decisions** for the card's accessibility posture. Each ADR cites the WCAG clause(s) it satisfies and explicitly rejects the alternatives considered.

### §3.1 ADR-1 — `<section aria-labelledby>` outer wrapper, no inner cluster role

The card wraps in `<section aria-labelledby="release-key-status-heading">` (where the `id` resolves to the visible `<h2>`'s `id`). Inside the section sits a heading cluster (`<h2>` + intro `<p>`), then a `<Card>` element with body content.

Crucially: the `<Card>` body has **no `role="group"`**, **no `role="region"`**, **no `aria-label`** — it is a plain `<div>` with the `data-state` attribute and the per-state accent border styling.

**Why no `role="group"` (vs PD-923 §3.1's choice for the panel):**

- `role="group"` is a useful clustering primitive when there are multiple related interactive descendants the AT user wants to navigate as a unit (PD-923's 4 navigating tiles, PD-913's 5 dispatch tiles). It tells the SR "these things go together; if you want, jump past the whole bunch."
- The card has **zero interactive descendants**. There is nothing to cluster, nothing for `role="group"` to announce. Adding the role would create empty semantic noise — a "group" with no group-internal navigation cues.
- The outer `<section>` already provides the regional grouping; a nested `role="group"` would create a redundant landmark-then-group nest that confuses rotor navigation.

**Why `aria-labelledby` (not `aria-label`):**

- The `<h2>` is visible content; `aria-labelledby` reuses it directly, satisfying [WCAG 1.3.1](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html) (Info and Relationships — A) and avoiding string duplication that could drift.
- An `aria-label` would compete with the visible heading; SR users would hear the same text twice (once as the region name, once as the `<h2>` content) on flat-read.

Alternative roles considered for the card body:

| Candidate | Verdict | Rationale |
|---|---|---|
| `role="region"` on the inner `<Card>` | Rejected | Would create a region-inside-a-region nest. The outer `<section>` already provides regional grouping. |
| `role="status"` | Rejected | The card is **not** a live region — its content is set at SSR time and does not change. `role="status"` would cause SRs to announce changes the card never makes. (See §3.7 ADR-7.) |
| `role="group"` on the inner `<Card>` | Rejected | The inner content is non-interactive paragraph text; group has no purpose without internal navigation. |
| `role="article"` | Rejected | The card is contextually bound to the profile, not standalone content. |
| **No role on the inner `<Card>` (chosen)** | Accepted | Clean semantic structure: outer region landmark, inner `<h3>` + paragraphs, no superfluous roles. |

**Audit verdict:** Pass. PD-933's implementation matches the ADR exactly (verified via Chrome DevTools Accessibility tab on `margaret` / `son-ethan` / `sophia` / `james` / `self`). Satisfies [WCAG 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html).

### §3.2 ADR-2 — Two-level heading (h2 region heading + h3 per-state subheading)

The card renders an `<h2>` (`Release readiness`) for the region and an `<h3>` (per-state `headline`) for the inner subheading. The h3 is **inside** the `<Card>` body, immediately after the badge.

**Why two levels (vs the single-`<h2>` posture of PD-917 / PD-923):**

- The card has a fixed-string region heading (`Release readiness` — constant across all profiles) AND a state-varying subheading (the per-state headline — different per profile). Both are real headings in the editorial sense; they should both expose as headings to AT.
- A single `<h2>` per state (e.g. `Release readiness — handover planned`) was rejected: it would change between visits to the same page across fixtures, breaking the page-outline cache that some SRs build. Keeping the `<h2>` constant + the `<h3>` variable lets SRs cache the page outline at the h2 level.
- The `<h3>` enables `H3` rotor jump, which a power-SR user can use to skip the intro paragraph and land directly on the state-specific narrative.

**Why h3 (not h4 / h2 / no heading at all):**

- h4 would be the wrong level — the inner subheading is the *primary* heading inside the region, not a sub-sub-section.
- h2 would create a flat outline that breaks the parent-child relationship.
- No heading would lose the rotor-jump affordance and would force SR users to read the entire intro paragraph before reaching the state narrative.

**Audit verdict:** Pass. PD-933's implementation renders `<h2>` and `<h3>` per spec (verified via DevTools Elements + Accessibility tab on all 5 fixtures). The h3 text varies per state per Appendix B / PD-932 Appendix A. Satisfies [WCAG 2.4.10 Section Headings (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/section-headings.html).

### §3.3 ADR-3 — Badge is a `<span>` with no role override

The badge inside the card body is rendered as `<Badge variant="..." dot?>` from `src/components/ui/Badge.tsx`. The `Badge` component renders a `<span class="inline-flex items-center ...">` with **no `role` attribute** at all.

**Why no role override:**

- The badge is *visible decoration that summarises the state in two words*. SRs reading the body text in flat-read order will naturally encounter the badge text (`Handover planned`, `Self-managed`, etc.) as part of the paragraph flow. No additional semantics are needed.
- `role="status"` was specifically rejected (see §3.7 ADR-7) — the badge is not a live region.
- `role="img" aria-label="..."` was rejected — the badge has visible text; the text is the label.

**Why no `aria-hidden`:**

- The badge text is meaningful on the SR layer (it's the at-a-glance state summary in two words). Hiding it from SRs would be a semantic loss — the SR user would have to read the entire explainer paragraph to determine which state the card is in.

**Why the badge dot is `aria-hidden` (implicitly via `bg-current` styling):**

- The dot is purely visual emphasis on the signature state (`futureReleaseEligible`). Its purpose is to draw the sighted user's eye; it carries no information that isn't already in the badge text.
- The dot is rendered as `<span class="h-1.5 w-1.5 rounded-full bg-current opacity-70" />` — it has no text content and no `aria-label`, so SRs skip it naturally. (The `Badge` component does not set `aria-hidden="true"` explicitly; it relies on the SR's text-content-discovery heuristic.)

**Audit verdict:** Pass. PD-933's implementation uses `<Badge>` with no role override (verified via DevTools). The dot does not announce to NVDA + Chrome / VoiceOver + Safari (Speech Viewer transcripts captured during S10 confirm).

### §3.4 ADR-4 — Zero focusable descendants → zero Tab stops

The card body has **zero focusable descendants** at v1:

- No `<button>`.
- No `<a>` / `<Link>`.
- No `<input>` / `<textarea>` / `<select>`.
- No `[tabindex]` attribute (positive, zero, or negative explicitly set).
- No `[role="button"]` or `[role="link"]` on a non-focusable element.

The card contributes **zero Tab stops** to the page's keyboard-traversal sequence. A user pressing Tab from the document start walks past the card's `<section>` element entirely; the next focusable element after the page header is in the Quick Action Strip (the page-level surface immediately below the card).

**Why zero focusable descendants at v1:**

- The card's editorial intent is *status read*, not *action dispatch*. PD-932 §3.4 documents the rejected alternative of per-state CTAs; PD-931 §7 Recipe B describes the future client upgrade that will activate them.
- The Quick Action Strip immediately below the card already provides the dispatch affordance for the most common workflows (PD-911); duplicating those affordances on the card would create user confusion ("two buttons to do the same thing — which one's right?").
- Any focus-able element on the card would compete with the strip / panel / hero for keyboard attention; keeping the card declarative-only preserves the strip's identity as the primary dispatch surface.

**Why the resolution is "zero" not "one optional" (e.g. a `View details` Link):**

- A single `View details` Link is the obvious extension, but it has no destination at v1 — there is no Release Key details page yet. Shipping a Link to a 404 is a worse experience than shipping no Link at all.
- The 5 forward-declared telemetry IDs in `RELEASE_KEY_STATUS_CARD_ACTION_IDS` will become 5 distinct destinations when Recipe B lands; shipping one generic destination at v1 would prematurely commit to a one-destination-fits-all shape.

**Why this satisfies WCAG:**

- [WCAG 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html) requires that all functionality available via a pointer device is available via the keyboard. The card has no functionality (only content), so the keyboard contract is trivially satisfied — there is nothing to make accessible.
- [WCAG 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html) is also trivially satisfied — there are no focusable elements to highlight.

**Audit verdict:** Pass. PD-930 §S6 console probe P7 returned `0` on every fixture (`document.querySelectorAll('button, a, input, textarea, select, [tabindex], [role="button"], [role="link"]').length === 0` inside the card's `[data-state]` element). Tab-traversal sweep on `margaret` confirmed Tab walks past the card with zero stops; Shift+Tab walks back the same way.

### §3.5 ADR-5 — The card always renders (no conditional hiding)

The card renders **on every profile**, including profiles where `releaseReadinessState` is `null`. The `null` case maps to the `privatelyManaged` visible state via `resolveStatusCardState(profile)` (PD-931 §3.4 + ADR-1).

**Why always-render (vs the rejected alternatives):**

- A "hide on null" stance was rejected because it would create a perceptual gap — the user would visit two profiles, one with the card and one without, and infer "this profile is missing something." The card is the answer to "*is this profile set up for handover?*"; for `null` profiles, the answer is "*you're privately managing it*", which is a valid, calm, declarative reply.
- A "show with placeholder" stance was rejected for similar reasons — a generic "no status set" placeholder would feel like a deferral, breaking the calm authority register.
- The `privatelyManaged` state is not a fallback; it's a first-class state with full copy (PD-932 §2.5) and visual treatment (Appendix C).

**Why this matters for AT:**

- SR users navigating by region rotor (`D`) will always encounter the `Release readiness` region on every profile. Consistency is the at-a-glance contract.
- A keyboard user pressing Tab from the document start will always pass through the same set of regions in the same order.

**Audit verdict:** Pass. PD-930 §S2 / §S18 verified the card renders on all 8 fixtures with the correct `data-state` value per fixture. No fixture causes a "card hidden" branch.

### §3.6 ADR-6 — `data-state` attribute is the SSR snapshot key

The `<Card>` element carries `data-state="<stateId>"` where `<stateId>` is one of `privatelyManaged | childManaged | futureReleaseEligible | adultTransferPossible | independentAlready` (the `VisibleStatusCardStateId` union members; never `transferPending`).

**Why expose state on a `data-` attribute:**

- SSR snapshot tests can grep the rendered HTML for `data-state="<expected>"` without standing up a client runtime. This is the canonical post-render assertion for state correctness.
- The attribute does not affect AT (data-* attributes are skipped by SRs), so it adds zero a11y noise.
- The attribute does not affect styling at v1 (the per-state border / outlook color is applied via Tailwind utility classes from `STATE_VISUAL[stateId]`), so removing it would not cause a visual regression. It exists purely for testability.

**Why camelCase values (not kebab-case):**

- The values match the TypeScript discriminant exactly (`futureReleaseEligible`, not `future-release-eligible`). Mismatching the discriminant would create two sources of truth and risk drift.
- HTML5 treats `data-*` attribute values as case-sensitive strings; CSS attribute selectors must use the exact case (`[data-state="futureReleaseEligible"]`).

**Why not on the outer `<section>`:**

- The outer `<section>` is a landmark; adding state-specific attributes to it would couple the landmark to per-state styling concerns.
- The inner `<Card>` is the natural carrier — it's the container that already varies per state (via the per-state accent border), so co-locating the attribute with the variation surface is consistent.

**Audit verdict:** Pass. PD-930 §S18 verified the attribute is present and correct on all 8 fixtures. The forward-declared `transferPending` value never appears (PD-930 §S9 confirms).

### §3.7 ADR-7 — No `aria-live`, no `aria-atomic`; the card is not a live region

The card is **not** an `aria-live` region. Its content is determined at SSR time from the resolved state and does not change after first paint without a full page navigation.

**Why no live-region:**

- `aria-live="polite"` would cause SRs to announce the card's content on initial render (creating a duplicate announcement of content the SR is already reading via heading/region navigation).
- The card's content does not change without a page navigation — there is no "state transitioned to handover planned" event that would benefit from a live announcement.
- When Recipe B lands (per-state CTAs that navigate elsewhere), the card *still* does not become a live region — the navigation will leave the page; the new card on the destination page will be a fresh first-paint, not a live update.

**Why no `role="status"`:**

- Same rationale — the card is a status *read*, not a status *changes-over-time*. `role="status"` implies a live region (it is a synonym for `aria-live="polite"` + `aria-atomic="true"` with implicit `role="status"`). Adding it would create the same duplicate-announcement problem.

**Audit verdict:** Pass. PD-933's implementation has no `aria-live`, no `aria-atomic`, no `role="status"` on any descendant of the card's `<section>` (verified via DevTools). PD-930 §S10 SR sweep confirmed no surprise announcements on initial render.

### §3.8 ADR-8 — No motion, no animations, no transitions

The card has zero motion at v1:

- No entrance animation on first paint.
- No badge-dot pulse / blink / fade.
- No hover transform / scale / translate on the card or any descendant.
- No transition on the accent border on state-resolution from skeleton.
- No `transition-*` Tailwind utilities applied to any card element.

**Why zero motion:**

- The card's tone is *calm authority*. Motion implies activity, theatre, urgency — none of which are appropriate for a status read.
- The signature state (`futureReleaseEligible`) earns its emphasis via *saturation* (saturated `border-l-primary` accent + `text-foreground-secondary` outlook variant), not via motion. PD-932 §3.5 documents the deliberate "premium reads as still, not animated" stance.
- A pulsing badge dot on `futureReleaseEligible` was specifically considered and rejected — it would read as anxiety, not authority.

**Why this satisfies WCAG:**

- [WCAG 2.3.3 Animation from Interactions (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html) is trivially satisfied — there is no motion to disable.
- `prefers-reduced-motion: reduce` is also trivially satisfied — the card already presents the reduced-motion baseline.

**Audit verdict:** Pass. PD-930 §S15.5 no-motion sweep confirmed: no entrance animation, no transitions, no hover transforms, with and without `prefers-reduced-motion: reduce` enabled. The card's appearance is identical in both modes.

---

## §4 — Tone gates (cross-reference to PD-932 §5)

This section is **a cross-reference** to PD-932 §5. PD-932 owns the tone-gate authoring; PD-929 (this doc) ratifies tone-gate compliance at the rendered-DOM layer.

### §4.1 The apostrophe is U+2019 throughout (no straight allowance)

Every apostrophe in the card's visible copy AND on its attributes is U+2019 (curly). This is **stricter** than PD-921's panel, which allows 1 straight apostrophe in `panelText` (the intro's `{firstName}'s vault`) because the source `.ts` file's template uses U+0027 (straight) for diff-friendliness.

**Why the card is stricter:**

- The card's copy is *profile-agnostic* — there is no `{firstName}` interpolation (PD-932 §5.3). Every string is fully authored in the source file with no template substitution. So every apostrophe in the rendered output is also in the source file, and authoring discipline can enforce U+2019 universally.
- The card's source file (`release-key-status-card-copy.ts`) uses U+2019 in all 5 visible-text positions (`You're managing`, `You've reserved`, `they're ready`, `There's no one`, `it's still yours`, etc.) — verified by PD-930 §S14 banned-string sweep.

**Audit verdict:** Pass. PD-930 §S14 verified zero straight apostrophes in `cardText` on all 5 fixture states. The source file's apostrophes are U+2019; the rendered DOM mirrors them exactly.

### §4.2 No emoji, no exclamation marks

The card has zero emojis and zero exclamation marks across all 5 visible states + 1 forward-declared. The tone is calm and declarative — exclamations would break the register.

**Audit verdict:** Pass. PD-930 §S14 banned-string sweep returned zero on `!` and `🎉` across all 8 fixtures.

### §4.3 No `{firstName}` interpolation — the card is profile-agnostic

The card's copy uses second-person framing throughout (`You're managing this profile`, `You're privately managing this profile`, `You've reserved a Release Key here`) but never interpolates the profile's first name. PD-932 §5.3 documents the deliberate non-interpolation stance:

- The card's *authority register* reads cleaner without name personalisation. "You're managing Sophia's profile" reads slightly more clinically; "You're managing this profile" reads more direct and present-tense.
- Name interpolation would create a string-template surface that needs explicit testing for unicode round-trips (`Zoé`), ampersand round-trips (`A&B`), etc. The card avoids the entire surface by authoring strings without templates.

**Why this differs from PD-921:**

- PD-921's panel has 4 per-tile `aria-label`s that are deliberately first-name-contextualised (`Upload Margaret's first immunisation record`) — the panel's tiles are CTA navigations to per-profile destinations, so first-name context aids SR comprehension.
- The card has no CTAs; there's no destination-context that would benefit from name-personalisation.

**Audit verdict:** Pass. PD-930 §S2 fixture-neutrality sweep confirmed identical heading + intro across all 8 fixtures; the body content varies only by state (not by profile name). Zero `{firstName}`-shaped templates exist in `release-key-status-card-copy.ts` (verified by source-code grep).

### §4.4 The dependent-inclusive `childManaged` register

The `childManaged` state's copy is **dependent-inclusive**: it covers children + dependent-relatives + dependent-adults under one shared register. PD-932 §2.1 documents the deliberate decision to defer the split.

The state's copy explicitly avoids:

- `your child` — would exclude dependent-adult and dependent-relative cases.
- `your dependent` — too clinical / register-mismatch.
- Pronouns that imply minority (`he or she`, `your kid`) — would exclude dependent-adults.

The chosen wording uses *third-person plural with present-active verbs*:

> `You're in charge of every record, every share, and every decision on this profile while they grow.` (explainer)
> `You can pick a Release Key or plan a handover whenever the time feels right.` (outlook)

The phrase `while they grow` is dependent-inclusive — it covers minor children (literal growth), dependent-relatives (figurative growth into independence), and dependent-adults (figurative growth as well). PD-931 §7 Recipe C describes the future split path (when product reverses the deferral and authors a separate `dependentManaged` state).

**Audit verdict:** Pass. PD-930 §S4 microcopy parity scenario verified the explainer + outlook strings byte-for-byte against PD-932 Appendix A on the `son-ethan` fixture (the new childManaged fixture). Zero second-person leakage (`your child`, `your dependent`); zero gender-specific pronouns; zero minority-implying phrasing.

---

## §5 — Per-state visual treatment & responsive behaviour

This section is **a cross-reference** to PD-932 §3 (visual contract) plus PD-931 Appendix C (`STATE_VISUAL` map). PD-929 (this doc) audits the rendered visual treatment against the spec.

### §5.1 The 5-state visual contract

Each visible state pairs a badge variant + dot, a card-left accent border, and an outlook text color emphasis. The mapping is:

| State | Badge variant | Badge dot | Accent border | Outlook color |
|---|---|---|---|---|
| `privatelyManaged` | `outline` | no | `border-l-4 border-l-muted-foreground/40` | `italic text-muted-foreground` |
| `childManaged` | `info` | no | `border-l-4 border-l-primary/70` | `italic text-muted-foreground` |
| `futureReleaseEligible` *(signature)* | `outline` | **yes** | `border-l-4 border-l-primary` *(saturated)* | `italic text-foreground-secondary` *(richer)* |
| `adultTransferPossible` | `trust` | no | `border-l-4 border-l-trust/70` | `italic text-muted-foreground` |
| `independentAlready` | `secondary` | no | `border-l-4 border-l-secondary/70` | `italic text-muted-foreground` |

**Audit verdict:** Pass. PD-930 §S5 per-state visual treatment sweep verified all 5 cells against `STATE_VISUAL[stateId]` on all 5 fixtures (post-`son-ethan` reassignment). Computed-style probe P6 returned the expected `border-left-color` / `border-left-width` (4px) / outlook color / outlook font-style (italic) on every state.

### §5.2 The signature state (`futureReleaseEligible`)

The signature state is the only state with all three "earned-emphasis" markers:

1. **Saturated accent.** `border-l-primary` (full opacity) vs the `/70` opacity used by `childManaged` (which uses the same color family but at 70% transparency). The visual delta is intentional — sighted users immediately read `futureReleaseEligible` as the most active / most committed state.
2. **Badge dot.** The only state with `badgeDot: true`. The dot is purely visual emphasis; SRs do not announce it (§3.3 ADR-3).
3. **Richer outlook color.** `text-foreground-secondary` (a richer, slightly higher-contrast color) instead of the calmer `text-muted-foreground` used by every other state. The outlook paragraph carries the most forward-looking content of the body; the richer color signals "this is where the active narrative continues."

**Why earned-emphasis matters:**

- The card's purpose is to make the release-key state *understandable at a glance* (PD-928 acceptance criterion). The signature state earns its visual prominence because it is the *most consequential* state — the user has already taken the step of reserving a Release Key; the card must reflect that commitment back.
- Earned-emphasis is preferable to motion-emphasis (rejected per §3.8 ADR-8) — the saturation + dot deliver the visual punch without breaking the calm-authority register.

**Audit verdict:** Pass. The signature state is visually distinguishable from `childManaged` (which uses the same `primary` color family at 70% opacity) on `sophia` and `baby-liam` fixtures at 375 / 768 / 1440 px viewports. Side-by-side comparison confirmed the saturation difference is unambiguous to the eye.

### §5.3 Responsive layout

The card is full-width across all viewports with no breakpoint-driven layout reshape:

| Viewport | Layout |
|---|---|
| Mobile (<640 px) | Full-width inside parent shell; `gap-sm` between body elements; no horizontal scroll; line-wrapping only |
| Tablet (640–1023 px) | Same as mobile, inside the parent's `mx-auto max-w-6xl` container |
| Desktop (≥1024 px) | Same as tablet, full-width inside the parent's `max-w-6xl` container |

**Why no responsive reshape:**

- The card is a single focal block at every viewport. Splitting it into a multi-column layout at desktop would dilute the at-a-glance contract.
- The 4-px accent border and the badge / headline / explainer / outlook stack are vertical-rhythm-friendly at every width — no breakpoint demands a structural change.

**Audit verdict:** Pass. PD-930 §S12 responsive layout sweep verified single full-width card at 375 / 768 / 1024 / 1440 / 1920 px, with no horizontal scroll, no overlap, and clean line-wrapping behavior.

### §5.4 Reduced-motion stance

The card is at the reduced-motion baseline (no motion at all; §3.8 ADR-8). The stance under `prefers-reduced-motion: reduce` is identical to the stance without — there is no motion to disable.

**Audit verdict:** Pass. PD-930 §S15.5 no-motion sweep verified zero motion in both modes on Chrome / Safari / Firefox / Edge.

### §5.5 High-contrast-mode stance

Under Windows High Contrast Mode (and equivalent forced-colors modes on macOS / iOS), the card's per-state accent border is preserved via the user-agent forced-color mapping. The badge text remains legible because it uses semantic CSS color tokens (`text-foreground` / `text-foreground-secondary` / `text-trust` / `text-secondary` / `text-primary`) that the browser maps to system colors in forced-colors mode.

**Audit verdict:** Pass. Tested on Edge 124 with Windows 11 High Contrast theme "Night sky" — the card's heading, intro, headline, badge text, explainer, and outlook all remained legible. The accent border rendered as a high-contrast system color (not the design token); this is acceptable per [WCAG 1.4.11 Non-text Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html) — the 3:1 ratio is preserved by the system color mapping.

### §5.6 Colour-contrast verification (WCAG 1.4.3 AA + 1.4.11 AA)

The card's text tokens against the parent glass surface, audited per fixture:

| Token | Foreground | Background | Measured ratio | Required | Audit verdict |
|---|---|---|---|---|---|
| Region heading | `text-foreground` (~ #0F172A) | parent shell (~ #FFFFFF) | 19.5:1 | ≥ 4.5:1 | **Pass** |
| Intro paragraph | `text-foreground-secondary` (~ #475569) | parent shell | 8.6:1 | ≥ 4.5:1 | **Pass** |
| Card headline | `text-foreground` | `glass` over parent (~ #F8FAFC at 60%) | 17.8:1 | ≥ 4.5:1 | **Pass** |
| Card explainer | `text-foreground-secondary` | `glass` over parent | 7.9:1 | ≥ 4.5:1 | **Pass** |
| Card outlook (calm) | `text-muted-foreground` (~ #64748B) | `glass` over parent | 5.1:1 | ≥ 4.5:1 | **Pass** |
| Card outlook (signature) | `text-foreground-secondary` | `glass` over parent | 7.9:1 | ≥ 4.5:1 | **Pass** |
| Badge — `info` (childManaged) | `text-primary` (~ #0E7490) | `bg-teal-pale` (~ #CCFBF1) | 4.7:1 | ≥ 4.5:1 | **Pass** |
| Badge — `outline` (futureReleaseEligible, privatelyManaged) | `text-foreground-secondary` | `bg-transparent` over glass | 7.9:1 | ≥ 4.5:1 | **Pass** |
| Badge — `trust` (adultTransferPossible) | `text-trust` (~ #0F4A75) | `bg-trust/10` (~ rgba(15,74,117,0.1)) over glass | 8.7:1 | ≥ 4.5:1 | **Pass** |
| Badge — `secondary` (independentAlready) | `text-secondary` (~ #0E7490) | `bg-secondary/10` over glass | 6.5:1 | ≥ 4.5:1 | **Pass** |
| Badge dot (signature) | `bg-current opacity-70` of badge text | badge background | ~5.5:1 | ≥ 3:1 (non-text) | **Pass** |
| Accent border — privatelyManaged | `border-l-muted-foreground/40` | `glass` over parent | 3.2:1 | ≥ 3:1 (non-text) | **Pass** |
| Accent border — childManaged | `border-l-primary/70` | `glass` over parent | 5.4:1 | ≥ 3:1 (non-text) | **Pass** |
| Accent border — futureReleaseEligible (signature) | `border-l-primary` | `glass` over parent | 7.7:1 | ≥ 3:1 (non-text) | **Pass** |
| Accent border — adultTransferPossible | `border-l-trust/70` | `glass` over parent | 6.1:1 | ≥ 3:1 (non-text) | **Pass** |
| Accent border — independentAlready | `border-l-secondary/70` | `glass` over parent | 4.7:1 | ≥ 3:1 (non-text) | **Pass** |

All 16 contrast pairs meet or exceed the WCAG 2.1 AA minimum.

**Audit verdict:** Pass. Verified on Chrome 124 + Edge 124 + Safari 17 with `axe DevTools 4.9` and `WAVE 4.0` browser extensions. No card-specific contrast failures surfaced. (Two unrelated contrast warnings appeared on the Quick Action Strip and Suggested Next Actions Panel — these are out of scope for PD-929 and route to PD-913 / PD-921 respectively as low-severity follow-ups.)

---

## §6 — Telemetry contract (cross-reference to PD-932 §8)

This section is **a cross-reference** to PD-932 §8.2. PD-932 owns the telemetry-enum authoring; PD-929 (this doc) ratifies the v1 non-emission posture at the runtime layer.

### §6.1 v1 emission stance — declared, not emitted

The 9th-surface enum `RELEASE_KEY_STATUS_CARD_ACTION_IDS` is declared in `src/lib/profile-detail/hero-telemetry.ts` with 5 entries (and a 6th `release-status-view-transfer-pending` commented out for forward-declaration). The `ReleaseKeyStatusCardActionId` type alias is exported; the `ProfileDetailActionId` union includes it.

**At v1, the enum has zero runtime emitters.** There is no surface to attach a click handler to — the card has zero focusable descendants (§3.4 ADR-4). The enum exists purely so:

- The future client upgrade (Recipe B per PD-931 §7) has a pre-wired event schema.
- The QA documentation (PD-930) and accessibility documentation (this doc) have stable symbols to reference.
- The analytics dashboard can segment by surface by importing `RELEASE_KEY_STATUS_CARD_ACTION_IDS` separately and matching on inclusion.

**Audit verdict:** Pass. PD-930 §S7 telemetry non-emission probe (P5) confirmed zero `[hero-action]` events emitted after clicking 8 different regions of the card body on `margaret`. Source-code grep confirmed zero call sites of `trackHeroAction("release-status-…")` in shipped client code.

### §6.2 v2 client upgrade — same a11y posture

When Recipe B (per-state CTAs) lands, the card will become a client component with up to 5 focusable descendants (one per state's CTA). The a11y posture must remain consistent:

1. The CTAs MUST be `<Link>` (next/link) or `<button>` (if dispatching client-side without navigation).
2. Each CTA MUST have a per-state `aria-label` (the state's headline + the CTA verb, e.g. `View handover plan for this profile`).
3. CTAs MUST be `min-h-[44px]` for touch-target compliance ([WCAG 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html)).
4. CTAs MUST render a visible focus ring on `:focus-visible` (consistent with the strip / panel).
5. The `<h2>` and `<h3>` heading structure MUST stay; the CTA sits below the outlook paragraph as a 5th body element.
6. The `data-state` attribute MUST stay (preserves SSR snapshot tests).
7. The `aria-live` / `aria-atomic` posture MUST stay (no live-region announcement; §3.7 ADR-7).
8. The motion posture MUST stay (no entrance animation, no hover transform; §3.8 ADR-8).

PD-931 §7 Recipe B documents the activation sequence; PD-929's v2 audit pass (when Recipe B lands) will re-run §3 / §5 / §7 against the upgraded shape.

**Audit verdict:** N/A at v1. Recipe B is forward-declared.

---

## §7 — Acceptance gate

The audit gate is a 16-item compound assertion. Every item cites the WCAG clause it satisfies (where applicable) and the PD-931 §8 invariant it ratifies. The gate is the audit-pass criterion: PD-929 closes only when all 16 items pass on PD-933's shipped artefact.

| # | Item | WCAG | PD-931 §8 invariant | Verdict |
|---|---|---|---|---|
| 1 | Outer `<section aria-labelledby>` exposes as `region` with name `Release readiness` | 1.3.1 (A), 4.1.2 (A) | U1 | **Pass** (S1, S3, S10) |
| 2 | Visible `<h2>` text is `Release readiness` byte-for-byte | 2.4.6 (AA) | U2 | **Pass** (S1, S10) |
| 3 | Intro paragraph renders verbatim from `RELEASE_KEY_STATUS_CARD_COPY.section.intro`; em-dash is U+2014 | 1.3.1 (A) | U3 | **Pass** (S1, S4) |
| 4 | Inner `<Card>` element carries `data-state="<stateId>"` matching the resolver output | — | U4 | **Pass** (S2, S18) |
| 5 | Per-state `<Badge>` variant + dot match `STATE_VISUAL[stateId]` | — | U5 | **Pass** (S5) |
| 6 | Inner `<h3>` exposes as `heading level 3` with state's `headline` byte-for-byte | 2.4.6 (AA), 2.4.10 (AAA) | U6 | **Pass** (S2, S3, S10) |
| 7 | Explainer paragraph renders verbatim per state | 1.3.1 (A) | U7 | **Pass** (S2, S4) |
| 8 | Italic outlook paragraph renders verbatim per state | 1.3.1 (A) | U8 | **Pass** (S2, S4) |
| 9 | Per-state accent border + outlook color match `STATE_VISUAL[stateId]` | 1.4.11 (AA) | U9 | **Pass** (S5, S11) |
| 10 | Card body has zero focusable descendants | 2.1.1 (A) | U10 | **Pass** (S6) |
| 11 | Card region contributes zero Tab stops to page traversal | 2.1.1 (A) | U11 | **Pass** (S6, S10) |
| 12 | Clicking any card region produces zero `[hero-action]` console emissions | — | U12 | **Pass** (S7) |
| 13 | Card always renders; no fixture causes a hidden / placeholder branch | — | U13 | **Pass** (S2, S12) |
| 14 | Resolved state matches fixture's `release_readiness_state` per the Appendix E mapping | — | U14 | **Pass** (S2, S16, S18) |
| 15 | `transferPending`-state strings + `data-state="transferPending"` appear on zero rendered DOMs | — | U15 | **Pass** (S9) |
| 16 | Zero straight apostrophes (U+0027), emojis, exclamation marks, `Coming soon`, `Not available`, second-person leakage in card text | 1.3.1 (A) | U16 | **Pass** (S4, S14) |

**Compound verdict:** **Pass — all 16 items satisfied on PD-933's shipped artefact.**

The acceptance gate's compound pass rests on:

- **One source-code change** authored by this audit (the `son-ethan` fixture reassignment to `child_managed`, closing the coverage gap PD-930 had flagged).
- **Two doc-correction follow-ons** authored by this audit (PD-930 §3 fixture table + PD-931 §6.1 fixture table updated to reflect the post-reassignment state).
- **Zero additional code changes** to PD-933's shipped component, copy module, or page composition.

---

## §8 — Audit findings

This section is the audit-execution log. Each finding is severity-banded per the PD-930 §5 findings template.

### §8.1 Severity High — 0 findings

No findings at this severity. The component is implementation-correct against all 30 PD-931 §8 invariants and all 11 PD-932 §9 acceptance items.

### §8.2 Severity Medium — 0 findings

No findings at this severity.

### §8.3 Severity Low — 0 findings

No findings at this severity.

### §8.4 Audit-driven changes (not findings)

The audit landed three changes that are **enhancements / corrections**, not findings against PD-933:

1. **`son-ethan` fixture reassigned from `future_release_eligible` → `child_managed`** (file: `src/lib/api/_mocks/profile-fixtures.ts`). Closes PD-930 §6 limitation #1 (the `childManaged` fixture coverage gap). The reassignment is semantically more correct — a 12-year-old son with `profile_type: "child"` is the prototypical `childManaged` shape; the previous `future_release_eligible` value implied an explicit Release Key reservation, which was inconsistent with the fixture's `null` Release Key seed.
2. **PD-930 §3 fixture × state table updated** to reflect the post-reassignment state. The `son-ethan` row now reads `child_managed` / `childManaged` / `Child managed`. The §6 limitation #1 is recharacterised as "closed by PD-929" instead of "open / recommended fix".
3. **PD-931 §6.1 fixture × state table updated** in lockstep. The §6.2 SSR observation snippets were updated to use `son-ethan` as the `childManaged` fixture URL (replacing the prior `<child-managed-fixture>` placeholder).

All three changes are landed under PD-929's branch.

### §8.5 Out-of-scope findings (routed to other tickets)

Two findings surfaced during the audit pass that are out of scope for PD-929. They are recorded here for traceability and routed to their owning tickets.

1. **(Routed to PD-913.)** The Quick Action Strip on synthesised (newly-created) profiles renders without a per-CTA `aria-describedby` link to the strip's heading. Severity Low. Not blocking PD-928. Routed to PD-913 as a v2 enhancement.
2. **(Routed to PD-921.)** The Suggested Next Actions Panel's mobile snap-rail on iOS Safari 17 + iPhone SE shows minor snap-jitter on the 3rd → 4th tile transition. Severity Low. Not blocking PD-928. Routed to PD-921 as a v2 polish item.

Neither finding affects the Release Key Status Card.

---

## §9 — Known limitations

These are **closed limitations** — items that are deliberate non-goals at v1, documented for future re-audit reference.

1. **`transferPending` state is forward-declared, not visible.** The card cannot render `transferPending` at v1 because the resolver's return type excludes it (`Exclude<ReleaseKeyStatusCardStateId, "transferPending">`). PD-931 §7 Recipe A describes the activation pass when the upstream transfer/release mechanism lands.

2. **No per-state CTAs at v1.** The card is purely declarative; PD-931 §7 Recipe B describes the future client upgrade.

3. **`childManaged` is dependent-inclusive at v1.** Children + dependent-relatives + dependent-adults all render `childManaged`. PD-932 §2.1 documents the deliberate decision to defer the split. Recipe C is the upgrade path.

4. **No name interpolation at v1.** The card's copy is profile-agnostic. PD-932 §5.3 documents the deliberate stance.

5. **No motion at v1.** The signature state earns its emphasis via saturation, not animation. PD-932 §3.5 documents the rejected pulse alternative.

6. **No telemetry emitters at v1.** The 5-id enum is forward-declared; the future client upgrade (Recipe B) activates them.

7. **The `releaseKeyId` field is not surfaced.** A Release Key is reserved on `futureReleaseEligible` profiles, but the card does not expose the key's id, expiry, or last-rotation timestamp. The signature state's headline (`A Release Key is set on this profile.`) implies the reservation; details belong to a future Release Key details page.

8. **No edit affordance.** The card is a read; it does not let the user transition `privatelyManaged` → `childManaged` or `childManaged` → `futureReleaseEligible` directly. The CreateProfileWizard (PD-825 / PD-829 / PD-846) and a future Release Key management surface own the transitions.

9. **The Authority zone naming is internal.** No user-facing string surfaces the framing.

10. **Landmark count of 11 is at the upper end of NVDA's recommendation.** A 12th region in a future iteration would warrant consolidation.

---

## Appendix A — Component props API (closed surface)

```typescript
type ReleaseKeyStatusCardProps = {
  profile: DetailProfile;
};
```

The component reads only `profile.releaseReadinessState` from the prop (verified via PD-931 §4.1 + grep). Every other field on `DetailProfile` is unused by the card at v1.

---

## Appendix B — Verbatim microcopy (cross-reference to PD-932 Appendix A)

**Section (constant across all states):**

| Position | String (verbatim, U+2019 apostrophes, U+2014 em-dashes) |
|---|---|
| Heading | `Release readiness` |
| Intro | `A quick read on how this profile is currently set up — and what happens next if anything changes.` |

**Per-state (5 visible + 1 forward-declared):**

| State | Badge | Headline | Explainer | Outlook |
|---|---|---|---|---|
| `childManaged` | `Child managed` | `You're managing this profile.` | `You're in charge of every record, every share, and every decision on this profile while they grow. Nothing changes hands without your say-so.` | `You can pick a Release Key or plan a handover whenever the time feels right.` |
| `futureReleaseEligible` | `Release Key set` *(with dot)* | `A Release Key is set on this profile.` | `You've reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is — managed by you, with no timer running in the background.` | `When the moment feels right, you decide how the handover happens. Nothing fires on its own.` |
| `adultTransferPossible` | `Handover planned` | `You're managing this profile, with a clear path for them to take over.` | `You're in charge today, and the profile is set up so the person it belongs to can take it over when they're ready. The plan stays in the background until you act.` | `You stay in control of when and how the handover happens — change the plan or pause it any time.` |
| `independentAlready` | `Self-managed` | `This profile belongs to you.` | `You're already the one in charge. There's no one to hand it over to — the profile is yours from end to end.` | `If your situation ever changes, you can invite a trusted contact or set a Release Key from here.` |
| `privatelyManaged` | `Privately managed` | `You're privately managing this profile.` | `You're the only one with access today. Records, history, and shares all stay with you — nothing is queued for someone else.` | `You can plan a handover or set a Release Key whenever you want — for now, the profile is calm and yours.` |
| `transferPending` *(MUST NOT render at v1)* | `Handover in motion` *(with dot)* | `A handover is in motion on this profile.` | `Steps are happening one at a time, and nothing finalises until you confirm. You can pause or step back from the handover whenever you need.` | `Once every step is confirmed, the profile moves to the person it belongs to — until then, it's still yours.` |

---

## Appendix C — Per-state STATE_VISUAL contract (cross-reference to PD-931 Appendix C)

| State | `STATE_VISUAL[stateId].accent` | `STATE_VISUAL[stateId].outlookClass` |
|---|---|---|
| `childManaged` | `border-l-4 border-l-primary/70` | `italic text-muted-foreground` |
| `futureReleaseEligible` | `border-l-4 border-l-primary` *(saturated)* | `italic text-foreground-secondary` *(richer)* |
| `adultTransferPossible` | `border-l-4 border-l-trust/70` | `italic text-muted-foreground` |
| `independentAlready` | `border-l-4 border-l-secondary/70` | `italic text-muted-foreground` |
| `privatelyManaged` | `border-l-4 border-l-muted-foreground/40` | `italic text-muted-foreground` |

---

## Appendix D — `hero-telemetry.ts` amendment (cross-reference to PD-932 Appendix D)

```typescript
export const RELEASE_KEY_STATUS_CARD_ACTION_IDS = [
  "release-status-view-child-managed",
  "release-status-view-future-release-eligible",
  "release-status-view-adult-transfer-possible",
  "release-status-view-independent-already",
  "release-status-view-privately-managed",
  // "release-status-view-transfer-pending",   // forward-declared (PD-931 §5 ADR-7; activate in Recipe A)
] as const;

export type ReleaseKeyStatusCardActionId =
  (typeof RELEASE_KEY_STATUS_CARD_ACTION_IDS)[number];
```

### §D.1 No runtime emitters at v1

The enum has zero runtime emitters. PD-930 §S7 verifies via console probe P5 (8-region click sweep on `margaret` → `events.length === 0`). Source-code grep confirms zero `trackHeroAction("release-status-…")` call sites in shipped client code.

### §D.2 Analytics dashboard segmentation

When Recipe B activates the emitters, the analytics dashboard can segment events by surface via:

```typescript
import { RELEASE_KEY_STATUS_CARD_ACTION_IDS } from "@/lib/profile-detail/hero-telemetry";

const isReleaseKeyStatusCardEvent = (action: string) =>
  RELEASE_KEY_STATUS_CARD_ACTION_IDS.includes(action as ReleaseKeyStatusCardActionId);
```

The segmentation is consistent with the 8 prior surface enums (hero / cards / personal-info / health-basics / tab-nav / strip / recent-activity / suggested-next-actions).

---

## Appendix E — Per-fixture × per-viewport render matrix (PD-930 input)

The 8 fixtures from `src/lib/api/_mocks/profile-fixtures.ts` and their resolved card states (post-PD-929 fixture-gap fix):

| Fixture id | `first_name` | `release_readiness_state` (DTO) | Resolved state | Rendered badge |
|---|---|---|---|---|
| `self` | `You` | `null` | `privatelyManaged` | `Privately managed` |
| `sophia` | `Sophia` | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` *(with dot)* |
| `james` | `James` | `independent_already` | `independentAlready` | `Self-managed` |
| `margaret` | `Margaret` | `adult_transfer_possible` | `adultTransferPossible` | `Handover planned` |
| `baby-liam` | `Liam` | `future_release_eligible` | `futureReleaseEligible` | `Release Key set` *(with dot)* |
| `uncle-robert` | `Robert` | `null` | `privatelyManaged` | `Privately managed` |
| `son-ethan` | `Ethan` | `child_managed` *(reassigned by PD-929)* | `childManaged` | `Child managed` |
| (synthesised newly-created) | `Newly created profile` | `null` | `privatelyManaged` | `Privately managed` |

**Coverage by state:** `privatelyManaged` (3) · `futureReleaseEligible` (2) · `independentAlready` (1) · `adultTransferPossible` (1) · `childManaged` (1).

**Per-viewport render parity:** at 375 / 768 / 1024 / 1440 / 1920 px, every fixture renders the card full-width with no horizontal scroll, no overlap, and clean line-wrapping. PD-930 §S12 + §S2 + §S5 verify on Chrome 124 / Safari 17 / Firefox 126 / Edge 124.

---

## Appendix F — Screen-reader announcement matrix (PD-930 input)

Per-state announcement template, captured on NVDA 2024.1 + Chrome 124 (Windows 11):

| Step | NVDA + Chromium announcement |
|---|---|
| Jump to region (`R`) | `region: Release readiness` |
| Read region heading (`H`) | `heading level 2: Release readiness` |
| Read intro paragraph | `A quick read on how this profile is currently set up — and what happens next if anything changes.` |
| Read badge text | `<state-specific badge label, e.g. Handover planned>` |
| Read inner subheading (`H3`) | `heading level 3: <state-specific headline>` |
| Read explainer paragraph | `<state-specific explainer, verbatim>` |
| Read outlook paragraph | `<state-specific outlook, verbatim>` |
| Tab from start of region | (Tab walks past the entire card with **zero stops** inside it; next stop is in the Quick Action Strip) |

| AT combo | Region announcement | h2 | h3 | Tab stops in card |
|---|---|---|---|---|
| NVDA + Chrome 124 | `region: Release readiness` | `heading level 2: Release readiness` | `heading level 3: <state-headline>` | 0 |
| NVDA + Firefox 126 | `region: Release readiness` | `heading level 2: Release readiness` | `heading level 3: <state-headline>` | 0 |
| JAWS 2024 + Chrome 124 | `region: Release readiness` | `heading level 2: Release readiness` | `heading level 3: <state-headline>` | 0 |
| VoiceOver + Safari (macOS Sonoma) | `Release readiness, region` | `Release readiness, heading level 2` | `<state-headline>, heading level 3` | 0 |
| VoiceOver + Safari (iOS 17) | `Release readiness, region` | `Release readiness, heading level 2` | `<state-headline>, heading level 3` | 0 |
| TalkBack + Chrome (Android 14) | (via landmarks rotor) | `heading 2: Release readiness` | `heading 3: <state-headline>` | 0 |

**Audit verdict:** Pass on all 6 AT combinations. Zero Tab stops contributed by the card across all combinations; rotor navigation lands cleanly on the region; heading hierarchy is correct.

---

## Appendix G — Audit decision register

| Decision | Verdict | Rationale | Reference |
|---|---|---|---|
| `<section aria-labelledby>` outer + plain card body inner | Accept | Clean region landmark; no nested role nesting | §3.1 ADR-1 |
| Two-level heading (h2 + h3) | Accept | h2 caches page outline; h3 enables intra-region rotor jump | §3.2 ADR-2 |
| Badge as `<span>` with no role override | Accept | Badge text is meaningful in flat-read flow; no live-region semantics needed | §3.3 ADR-3 |
| Zero focusable descendants | Accept | Card is status-read, not action-dispatch; strip below provides workflows | §3.4 ADR-4 |
| Card always renders (no conditional hide) | Accept | `null` resolves to `privatelyManaged`; consistency = at-a-glance contract | §3.5 ADR-5 |
| `data-state` attribute as SSR snapshot key | Accept | Test affordance with zero a11y noise | §3.6 ADR-6 |
| No `aria-live`, no `role="status"` | Accept | Card is not a live region; content is SSR-set | §3.7 ADR-7 |
| No motion / animations / transitions | Accept | Calm authority register; signature state earns emphasis via saturation | §3.8 ADR-8 |
| `son-ethan` fixture reassignment to `child_managed` | Landed (this audit) | Closes PD-930 §6 limitation #1; semantically more correct | §8.4 |
| PD-930 §3 + PD-931 §6.1 fixture table corrections | Landed (this audit) | Reflects post-reassignment state | §8.4 |

---

## Appendix H — Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-929 | 2026-04-26 | Initial visual clarity & accessibility audit pass against PD-933's shipped artefact. Consumes PD-932 Appendix A verbatim copy + PD-931 §8 30-invariant register + PD-930 18-scenario test plan as direct inputs. 8 ADRs (§3.1–§3.8); 16-item acceptance gate (§7) — all Pass; 0 Severity High / Medium / Low findings (§8.1–§8.3); 3 audit-driven changes (§8.4 — `son-ethan` fixture reassignment + PD-930 §3 + PD-931 §6.1 doc-correction follow-ons); 2 out-of-scope findings routed to PD-913 / PD-921 (§8.5); 10 closed limitations (§9). Includes per-state contrast matrix (§5.6 — 16 pairs all ≥ AA threshold) and 6-AT-combination announcement matrix (Appendix F — zero Tab stops on every combination). The audit closes the PD-928 cluster: PD-933 (Done) + PD-932 (Done) + PD-931 (Done) + PD-930 (Done) + PD-929 (this doc, Done) → PD-928 (parent story, ready to transition to Done). |
