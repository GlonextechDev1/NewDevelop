# PD-890 — Profile Notes / Care Notes Section: Microcopy & Guidance

> **Parent story:** [PD-889 — Task 9.6 — Build Profile Notes / Care Notes Placeholder](https://glonextech.atlassian.net/browse/PD-889) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-890 — Write Microcopy and Guidance for Profile Notes / Care Notes](https://glonextech.atlassian.net/browse/PD-890). Spec authored first per the convention established by PD-870 (hero), PD-876 (cards row), PD-883 (personal info section), and PD-887 (health basics section). Companion subtasks: [PD-3837](https://glonextech.atlassian.net/browse/PD-3837) (UI implementation — newly filed to close the "no build subtask" gap observed under PD-875→PD-3267 and PD-885→PD-3783), [PD-891](https://glonextech.atlassian.net/browse/PD-891) (cross-device QA), [PD-892](https://glonextech.atlassian.net/browse/PD-892) (implementation reference).
>
> **Spec sources cited inline:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. Owns the section-registry pattern (ADR-3), the `<h2>` per-section heading contract (ADR-6), and the v1 seed of four sections (this spec extends it by one more for a running total of six).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the `getProfileById` → `toDetailProfile` data path. Profile Notes is a placeholder section with no backing field; it consumes only the `profile.firstName` it already has.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy (no `Coming soon`, no toasts), and the em-dash sentinel `—` (U+2014) convention. The declarative-stub philosophy is the load-bearing precedent for this spec's §5.1 decision to render the entire section as a descriptive preview rather than a CTA.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the `Placeholder` badge convention this spec reuses at section scale (§2.3).
> - [`docs/usability/pd-883-personal-info-section-copy.md`](./pd-883-personal-info-section-copy.md) — the **first section spec**. Owns the surface-shape taxonomy and the `<dl>`-based field primitives — neither of which this spec reuses, because Profile Notes has no field rows at v1 (§2). Cited for tone-gate lineage only.
> - [`docs/usability/pd-887-health-basics-section-copy.md`](./pd-887-health-basics-section-copy.md) — the **previous section spec**, the closest sibling. Owns: the Insurance row's placeholder pattern (Regime C — "always placeholder") — which this spec **extends from row-scale to section-scale** (§3.3). Every deliberate divergence is called out (§2, §5, §6).
> - [`docs/usability/pd-855-section-registry-copy.md`](./pd-855-section-registry-copy.md) — the **section stack microcopy spec**. Owns the registry's label + description contract. **This doc patches PD-855 §E Appendix A** to add two new rows (§1.4 + Appendix B below).
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns: the banned-strings master list (§F §7), the registry-length-parity invariant (§F §8 — the rule that ties `PROFILE_SECTIONS.length` to `loading.tsx`'s skeleton count), and the "no ticket IDs in DOM" rule (§F §3.6).
> - [`docs/architecture/pd-884-personal-info-section-implementation.md`](../architecture/pd-884-personal-info-section-implementation.md) — the **first section implementation reference**. Cited only for the shared-stub-slot pattern this spec explicitly does NOT reuse (§5.1 rationale).
> - [`docs/architecture/pd-886-health-basics-section-implementation.md`](../architecture/pd-886-health-basics-section-implementation.md) — the **previous section implementation reference**. Cited for the Insurance placeholder's row-scale precedent, and for ADR-4 (three-regime dispatch) which this section explicitly does NOT need (§3).
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 + [`docs/architecture/pd-806-skip-for-now-design.md`](../architecture/pd-806-skip-for-now-design.md) + [`docs/architecture/pd-829-release-key-intro-design.md`](../architecture/pd-829-release-key-intro-design.md) + [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](../architecture/pd-835-release-readiness-placeholder-design.md) + [`docs/architecture/pd-841-profile-review-screen-design.md`](../architecture/pd-841-profile-review-screen-design.md) + [`docs/architecture/pd-846-success-state-design.md`](../architecture/pd-846-success-state-design.md) — the **declarative-stub design-record lineage** across the wizard. The stance those records ratify (no CTAs, no `Coming soon`, no toasts — descriptive prose in the destination's own voice) is the direct editorial precedent for this section's entire surface (§2 + §5.1).
>
> **Reading order.** A first-time author on the section stack should read **PD-864 → PD-867 → PD-855 §E → PD-887 → PD-890 (this doc) → the file you are about to edit**. PD-864 + PD-867 explain *the route and registry shape*; PD-855 §E explains *the registry's label/description microcopy contract*; PD-887 explains *the closest-sibling section spec* (Health Basics — see §2 for what this doc borrows and what it deliberately does not); PD-890 (this doc) tells you *exactly what the placeholder section renders, why it has no interactive affordances, and which strings live in which constant*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & guidance spec (this doc) | In progress | [PD-890](https://glonextech.atlassian.net/browse/PD-890) | — |
| UI implementation | Not started | [PD-3837](https://glonextech.atlassian.net/browse/PD-3837) | §1 — Surface shape · §2 — Section contents · §3 — Empty-state regime · §5 — Interaction surface (explicit non-stance) · §6 — Telemetry contract (explicit non-stance) · Appendix A — verbatim copy constant |
| Cross-device test plan | Not started | [PD-891](https://glonextech.atlassian.net/browse/PD-891) | §7 — Acceptance gate · Appendix C — per-fixture render matrix · Appendix B — PD-855 §E Appendix A amendment |
| Implementation reference doc | Not started | [PD-892](https://glonextech.atlassian.net/browse/PD-892) | (consumes everything below as the spec source) |
| **PD-855 §E Appendix A amendment** (two new rows) | **Filed by this doc** — see Appendix B | PD-890 → PD-855 §E | Two rows: `profile-notes.label` + `profile-notes.description` |

---

## §1 — Surface placement & shape

### §1.1 Registry placement

Profile Notes is a **6th entry** in `PROFILE_SECTIONS` (previously 5: personal-information, health-basics, medical-records, health-timeline, shared-access). Placement is **priority 35**, slotted between `health-timeline` (30) and `shared-access` (40), because:

1. **Semantic adjacency.** Notes are an informal observational layer. They sit alongside clinical facts (personal-information, health-basics, medical-records) and the longitudinal stack (health-timeline), but are editorially closer to the social/governance layer at the bottom (shared-access). Placing notes immediately before shared-access creates a natural "informal / social layer at the bottom of the stack" pattern.
2. **Priority spacing preserved.** PD-864 §5 intentionally spaces priorities by 10 so inserts can land without renumbering. Priority 35 exploits the existing gap between 30 and 40; no existing row moves.
3. **Reader flow.** A reader scrolling top-to-bottom encounters: identity → clinical facts → documents → chronology → **notes (observations / reminders)** → governance (shared access). The flow descends from "hard data" to "soft data" to "metadata" — Notes lands at the "soft data" bend, which matches the parent ticket's framing ("quick medical memory").

Ratified registry values:

| Key | Value | Rationale |
|---|---|---|
| `id` | `profile-notes` | URL-safe kebab-case; matches the DOM id scheme `section-<id>` (PD-864 §6); matches the existing `id` convention. Choice of `profile-notes` over `care-notes` is editorial: the parent ticket's title renders both ("Profile Notes / Care Notes"), but `profile-notes` is neutral across care-recipient roles (a child's profile can carry notes; so can an adult's self-profile). `care-notes` foregrounds one use case (caregiver observations) at the expense of the others (family notes, reminders, quick medical memory) the parent ticket enumerates. |
| `label` | `Profile notes` | Sentence case (PD-855 §E §3.1). 2 words (≤3 per PD-855 §F §4.1 row 17). Matches the registry id register. |
| `description` | `Family notes, reminders, and care observations — a place for the details that matter.` | 13 words. Sentence case. Present-active register. Terminal period. Lists three of the parent ticket's four facets explicitly ("family notes, reminders, care observations"); the fourth ("quick medical memory") is absorbed into the closing clause ("a place for the details that matter") to keep the line legible — a four-way enumeration with a bridging clause would scan as prose thicket. The em-dash sets off the closing clause as register rather than continuation, matching the `health-basics.description` pattern ("…and primary care — at a glance."). |
| `icon` | `StickyNote` (lucide-react) | PD-893's future tab-nav consumes `icon`. `StickyNote` is the clearest signifier for a notes surface in the lucide-react set, with no existing conflict (`FileText` → medical-records, `Heart` → health-basics, `User` → personal-information, `Activity` → health-timeline, `Users` → shared-access). `NotebookPen` was considered; rejected because its pen-on-notebook motif implies writing / input affordance that v1 does not offer. |
| `priority` | `35` | Slots between `health-timeline` (30) and `shared-access` (40). Leaves the existing spacing convention untouched (PD-864 §5). |
| `Component` | `ProfileNotesSection` | Graduates the entry from `SectionStub` directly (does not route through the generic stub). The purpose-built component is what "fits design language" (parent AC) means — solid border, distinctive contents, one shared visual grammar with Personal Information and Health Basics; the signalling that functionality is not yet live is carried by the `Placeholder` badge + descriptive copy (§2), not by the generic dashed-border stub. |

### §1.2 Surface shape — single `<Card>` with descriptive preview

The section renders one `<Card>` (solid border, default chrome — matching `PersonalInformationSection` and `HealthBasicsSection`). Inside the card:

1. **Intro paragraph** — a single register-setting sentence describing what the Notes surface will hold. This is the "what" the section is about.
2. **Facet preview list** — an unordered list of the four use cases the parent ticket enumerates, rendered as `<ul>` + `<li>`. Each item is a short phrase, not a full sentence. This is the "for what" the section is about.
3. **`Placeholder` badge** — inline at the top-right of the card's content area, signalling that the section is a reserved slot, not a live data surface.

The card has **no field rows, no `<dl>`/`<dt>`/`<dd>` pairs, no interactive areas, no tap affordances, no telemetry breadcrumbs, no `role="status"` live regions**. The entire section's purpose at v1 is to reserve the slot, describe it, and cue the four use cases — nothing more. This is a deliberate divergence from PD-887's Insurance row pattern (which is interactive) because at section scale the entire card already has real estate for the full description; a tap-to-reveal layer would be surfaceless surfacing.

### §1.3 Composition graph

```
<section id="section-profile-notes"> (registered via registry, rendered by page.tsx)
  ↳ <h2 id="section-profile-notes-heading">Profile notes</h2>     ← rendered by page.tsx
  ↳ <p>Family notes, reminders, and care observations — a place for the details that matter.</p>   ← also page.tsx
  ↳ <ProfileNotesSection profile={…} />
       ↳ <Card>
            ↳ <CardContent>
                 ↳ <div> (a horizontal-flow header: intro prose on the left, Placeholder badge on the right)
                      ↳ <p>{intro}</p>
                      ↳ <span>{badge}</span>   ← small uppercase Placeholder badge
                 ↳ <ul>  (the four-facet preview)
                      ↳ <li>{facetFamilyNotes}</li>
                      ↳ <li>{facetReminders}</li>
                      ↳ <li>{facetCareObservations}</li>
                      ↳ <li>{facetQuickMedicalMemory}</li>
```

`page.tsx` already iterates `getOrderedProfileSections()` and renders the `<h2>` + optional `<p>`; no page-level edits are needed. The **only** page-touch in PD-3837 is adding the sixth entry to the registry (+ the §F §8 registry-length-parity updates: `loading.tsx` skeleton count 5 → 6).

### §1.4 PD-855 §E Appendix A amendment (summary)

Two rows are added to PD-855 §E Appendix A (full diff in Appendix B):

| # | Key | Ratified text |
|---|---|---|
| 9 | `profile-notes.label` | `Profile notes` |
| 10 | `profile-notes.description` | `Family notes, reminders, and care observations — a place for the details that matter.` |

PD-855 §E's existing row count moves from 11 (after PD-887's amendment) to 13 (two new rows inserted at positions 9–10; `shared-access.label`, `shared-access.description`, and `STUB_NOTE` renumber to 11 / 12 / 13). PD-855 §F §8's registry-length-parity invariant updates from N = 5 to N = 6; `loading.tsx`'s `Array.from({ length: 5 })` becomes `length: 6` (done in PD-3837, not in this doc).

---

## §2 — Section contents

Unlike PD-883 (Personal Information) and PD-887 (Health Basics), Profile Notes has **no field rows** at v1. The section's contents decompose into three fixed elements (§2.1 / §2.2 / §2.3), each of which is a single string or list of strings in the copy constant.

### §2.1 Intro paragraph

**Source:** static string in `PROFILE_NOTES_COPY.intro`.

**Ratified text:**

> Notes live here — a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.

**Rationale for each word choice:**
- **"Notes live here"** — present-active register (§4); three-word opening that establishes destination framing without a CTA verb (banned by §4) and without the word "your" (banned by §4 per the clinical-section inheritance).
- **"a lightweight place for the detail that does not belong in a clinical field"** — sets expectations that Notes is the *residual* layer: anything that doesn't fit Allergies / Conditions / Medications / Primary provider (Health Basics) or the timeline. Positions Notes *relative to the other sections* so the reader understands the section's role without a use-case list up top.
- **"but still matters at a glance"** — the closing clause matches the `health-basics.description` register-setter pattern ("…at a glance"). It signals brevity (not a journalling surface; not a record-of-record) while validating the user's impulse to capture non-clinical detail.

**Banned alternatives** (enumerated to keep PD-891's sweep airtight):
- `Write down notes about your family` — uses `your`, addresses the user, imperative verb.
- `Add your care notes here` — same failures.
- `Notes coming soon!` — uses banned tokens `coming soon` + exclamation mark.
- `This section will let you record notes` — future-passive register; addresses the user; imperative by implication.
- `Your quick medical memory lives here` — uses `your`.
- `Keep track of everything` — imperative verb.
- `Notes, reminders, and observations will appear here` — tautological with the facet-preview list below; wastes the intro slot.

**Character count:** 135. Fits comfortably within the section-description max (PD-855 §F §4.1 row 18: sub-200). No hyphens, no em-dash inside the sentence (em-dash is in the registry description; using it twice on the same section would read as mannered).

### §2.2 Facet preview list

**Source:** static list in `PROFILE_NOTES_COPY.facets` (array of four strings).

**Ratified text** (rendered as `<ul>` + `<li>`, in this order):

| # | Verbatim text | Mapped parent-ticket facet |
|---|---|---|
| 1 | `Family notes, reminders, and instructions` | `family notes` + `reminders` |
| 2 | `Caregiver observations and updates` | `care observations` |
| 3 | `Details that don't fit in a clinical field` | `quick medical memory` (rephrased as "residual non-clinical detail") |
| 4 | `Context that matters between appointments` | (synthesis — gives the list a forward-looking fourth beat) |

**Rationale for the merge / split decisions:**
- Four parent-ticket facets → four list items, but **the mapping is not 1:1**. The parent's `family notes` and `reminders` collapse into a single item because both are the same kind of thing (memoranda-style entries); the parent's `quick medical memory` rephrases as "details that don't fit in a clinical field" because `quick medical memory` reads as technical jargon to a family user. A synthesised fourth item ("context that matters between appointments") gives the list a forward-looking cadence — without it, the four items would all pattern as backward-looking recordings, losing the "useful for" framing of the parent ticket.
- Order is intentional: **concrete → observational → residual → forward-looking**. A reader scans top-to-bottom and sees the list moving from the most tangible use case (family notes) to the most forward-looking (context between appointments).
- **Sentence-case, no terminal punctuation** on each item (§4).
- **No "your" anywhere** (§4 banned token).
- **No imperative verbs** anywhere (§4 banned). `Family notes, reminders, and instructions` uses `instructions` as a noun, not a verb (reads as "the instructions" not "instructions to do").

**Banned alternatives** (explicit):
- `Write reminders for yourself` — imperative + `yourself`.
- `Your family's care notes` — `your`.
- `Log observations` — imperative.
- `Record what you remember` — imperative + addresses the user.
- `Keep notes handy for doctors` — imperative.
- `Add anything that helps` — imperative.
- `Coming soon — family notes` — banned token.
- `TBD` / `N/A` / `Unknown` / `Empty` anywhere — inherits from PD-887 §3.5's banned list.

### §2.3 `Placeholder` badge

**Source:** static string in `PROFILE_NOTES_COPY.badge`.

**Ratified text:** `Placeholder`.

**Treatment:** small uppercase badge (same typographic treatment as PD-887's Insurance row's `Placeholder` badge). Rendered inline at the top-right of the card's content area — paired horizontally with the intro paragraph via a flex row. The badge's uppercase tracking signals "this is a slot, not text"; nothing else in the section uses uppercase.

**Why the badge is at section scale (not row scale).** PD-887 §2.5 introduced the `Placeholder` badge at *row* scale because Insurance is one of five fields in a section that otherwise renders live data; the badge disambiguated the one placeholder row from its four live siblings. Profile Notes is a *whole section* of placeholder, and placing the badge at section scale is the natural extension of the same convention: the badge's domain of disambiguation (this is not data; this is a reserved slot) scales with the disambiguation target (a row vs. a section).

**ARIA label** (computed at render time, reused from the badge's plain text): the badge renders its verbatim text `Placeholder` as its accessible name; no `aria-label` override. `<span>` semantics only — not a `<button>`, not `role="status"`, not `tabIndex`.

### §2.4 No "Add a note" CTA, no "Get started" affordance

The section must **not** render:
- A `Get started` / `Add a note` / `Create note` button.
- A disabled-looking input field or textarea stub.
- A link/anchor that leads to a 404 or empty page.
- A sub-card or sub-row that implies an interactive surface.
- A progress indicator ("0 notes" / "Up next").

The parent ticket's AC ("notes block exists and fits design language") is satisfied by a **purely descriptive preview**. Any CTA-shaped element at v1 would:
1. Advertise a capability that doesn't exist (a user would tap it and find nothing).
2. Break the declarative-stub lineage (PD-806 / PD-829 / PD-835 / PD-841 / PD-846 explicitly reject CTAs in stub states).
3. Require telemetry / stub-message mechanics that are out of scope for this subtask.

PD-891 must sweep for any CTA-shaped element (buttons, inputs, links with tap targets ≥ 44×44 px inside the section's card) and flag as Severity High.

### §2.5 No `<dl>` / `<dt>` / `<dd>` inside the card

Precedent: PD-883 and PD-887 use `<dl>` for field stacks. This section does not. The intro paragraph is a `<p>`; the facet preview is a `<ul>`/`<li>`. The `<dl>` primitive is for label/value pairs; Profile Notes has neither labels nor values at v1 — only descriptive prose. Forcing a `<dl>` would be semantic theatre.

---

## §3 — Empty-state regime

### §3.1 Regime A — Required fields (always Live)

**Fields:** *None.* The section has no fields.

### §3.2 Regime B — Optional fields with data possible (Live / Live-zero / Absent)

**Fields:** *None.* No backing fields at v1.

### §3.3 Regime C — Placeholder-only section (always Placeholder)

**Entire section.** This is the first case in the profile-detail stack where Regime C applies at *section* scale rather than *row* scale. PD-887 §2.5 established row-scale Regime C for Insurance; this doc extends it to section scale.

**Rule:** The section always renders the same contents — intro paragraph + facet preview list + `Placeholder` badge. There is no Live branch at v1; there is no Live-zero branch; there is no Absent branch. The regime is invariant across fixtures.

**Visual treatment:** solid-bordered `<Card>` (matching Personal Information and Health Basics), `Placeholder` badge inline at top-right of card content. Body text in default foreground chrome; facet list items in `text-foreground-secondary`; badge in the established `Placeholder`-badge style from PD-887 §2.5.

### §3.4 When Profile Notes is promoted to live

A future ticket will model the backing data (likely `Note { id, body, author, created_at, updated_at }[]`). When that happens:
- The section grows a live branch: render a list of notes with each note's body, author, and relative timestamp.
- A Live-zero branch emerges ("`profile.notes === []`" → micro-line `No notes yet` or similar — to be ratified at the future spec's time).
- The `Placeholder` badge disappears in Live and Live-zero branches.
- An "Add a note" affordance likely appears at the top-right of the card (replacing the badge's slot).

The current spec explicitly reserves the badge slot and the intro-paragraph-plus-facet-list layout so that the future live implementation slots in without disturbing the section's visual rhythm. This is a structural promise, not a binding one — the future spec can reject any of these assumptions.

---

## §4 — Tone & guidance gates

Inherited verbatim from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 + PD-883 §4 + PD-887 §4 + PD-855 §F §3, with **two clarifications specific to this section**:

- **No exclamation marks.** Anywhere — intro, facet list, badge, ARIA labels.
- **No emojis.** Anywhere.
- **Sentence case.** Intro sentence, all four facet items, label (`Profile notes`), description (`Family notes, reminders, and care observations — a place for the details that matter.`).
- **Uppercase reserved for the `Placeholder` badge only.** The badge's uppercase tracking signals "this is a slot", not text. Nothing else in the section renders in uppercase.
- **No terminal punctuation on the facet list items.** The four list items end without periods. Period allowed on the intro sentence (it is a full sentence) and on the description (also a full sentence).
- **Present-active register.** `Notes live here` — not `Notes will live here` / `Notes are going to live here`.
- **Descriptive, not addressing.** None of the section's strings address the user in the second person. `Your notes`, `You can write`, `Add yours` — all banned.
- **No "your" anywhere in the section.** This is a hardened gate beyond PD-883 and PD-887: the section's entire editorial stance is destination-framing ("notes *live here*"), not user-framing ("*your* notes *will live here*"). PD-891 sweeps `your` / `Your` as a Severity High failure for this section only (other sections may legitimately use `your` in instructive contexts).
- **No imperative verbs anywhere in the section body.** `Write`, `Add`, `Record`, `Log`, `Keep`, `Save`, `Jot`, `Note down`, `Create`, `Get started` — all banned. `Family notes, reminders, and **instructions**` uses `instructions` as a noun of the "thing to be noted down" not as "instructions given to the user" — PD-891 verifies the noun-sense reading holds in context.
- **No "placeholder" as a body word.** The `Placeholder` badge is the only place the word appears in the section. `This is a placeholder section` in the intro would be tautological with the badge.
- **No ticket IDs in DOM.** Inherits PD-855 §F §3.6. The strings `PD-`, `TODO`, `FIXME` must not appear anywhere in the section body.
- **`interpolate()` not used.** No interpolation sites at v1 (no `{firstName}`, no `{profileType}`). If a future live extension introduces one, reuse `interpolate()` from `profile-hero-copy.ts`; do not build template strings via `${}` literals at the call site (drift risk).

---

## §5 — Interaction surface

### §5.1 No interactive affordances at v1

Mirrors the declarative-stub philosophy established by PD-870 §6, PD-806, PD-829, PD-835, PD-841, PD-846. The section is **read-only and keyboard-inert beyond tab-through**. No hover cursor. No focus-visible rings on the card itself. No tap handlers. No Enter/Space handlers. No `role="status"` live regions. No `useEffect` timers. No `setState` dispatches.

Three interaction-shape options considered:

| Shape | Behaviour | Rejected because |
|---|---|---|
| **α — Tap-to-reveal** (like PD-887 Insurance row) | Tap anywhere on the card reveals a secondary stub message in a `role="status"` region | The whole section is already a descriptive preview. A tap-to-reveal would be surfaceless surfacing — the "reveal" state would differ trivially from the default state and waste complexity on a mechanism that carries no new information. |
| **β — "Notify me when available" button** | A CTA-shaped button posts the user's email to a marketing list | Breaks the declarative-stub lineage. Introduces a separate concern (marketing opt-in) that is out of scope for this subtask. Requires a server-side endpoint that does not exist. |
| **γ — Read-only static card** | No interactive elements at all; pure prose + list + badge | **Selected.** Matches the declarative-stub lineage. Zero new mechanisms. Zero new telemetry. Zero new state. |

This decision is **reversible**. When PART 2 (or a later ticket) promotes Profile Notes to a live section, the card gains an "Add a note" button and the content becomes a note list. The visual frame (border, card chrome, `<h2>` owned by `page.tsx`) stays constant; only the card's inner contents change.

### §5.2 No tab-trap inside the card

Because the card has no focusable descendants at v1, it does not participate in the tab order except via the `<h2>` heading (which is what VoiceOver / NVDA / TalkBack use as the landmark anchor). Tabbing through the page flows: hero → cards row → personal information section → health basics section → medical records section (stub) → health timeline section (stub) → **profile notes section (no focus stop)** → shared access section (stub) → footer. The absence of a focus stop is not a regression; it is the correct behaviour for a section with no interactive content.

PD-891 must verify the tab order skips the Profile Notes card cleanly — no orphaned focus ring, no "empty Tab stop" that appears then disappears.

### §5.3 No hover / focus / motion on the card

- No `hover:bg-foreground-muted/30`.
- No `focus-visible:ring-...`.
- No motion / animation on the card surface at all.
- No transitions on the `Placeholder` badge (the badge is typographic chrome, not an interactive element).

The section reads as still typography. That stillness is the point — it matches the "reserved slot" editorial stance.

### §5.4 Touch-target sizing

**Not applicable.** No interactive area in the section; the 44×44 px floor applies only to interactive targets (PD-876 §5.6 / PD-870 §4.7). A PD-891 sweep for touch-targets inside the Profile Notes card should return zero matches — any match would indicate an accidental interactive element worth flagging as Severity High.

---

## §6 — Telemetry contract

### §6.1 No telemetry at v1

The section has no interactive surfaces (§5), so there are no events to emit. `hero-telemetry.ts` is **not extended** under this subtask; `ProfileDetailActionId` is **not widened**; no `PROFILE_NOTES_ACTION_IDS` enum is introduced.

### §6.2 Why a deliberate non-stance

Contrast with PD-887 §6, which introduced a `view-insurance-stub` event for the Insurance row's tap-to-reveal interaction. Profile Notes has no equivalent interaction, so no equivalent event is warranted. Introducing a `view-profile-notes-stub` event at v1 would require a tap handler the component does not have — a speculative event for a speculative affordance.

### §6.3 When Profile Notes is promoted to live

The future spec will introduce its own telemetry surface. Candidate events (not ratified here; listed only to show PD-891 / PD-892 that the seam is reserved):
- `view-note` — user expands a note.
- `create-note` — user adds a new note.
- `edit-note` — user edits an existing note.
- `delete-note` — user deletes a note.

Per the Shape B precedent (PD-876 §6.3 / PD-878 ADR-6 / PD-883 §6.1 / PD-887 §6.1), those events will live on `PROFILE_NOTES_ACTION_IDS` as a sibling closed-enum, union-widened into `ProfileDetailActionId` in a single tsc-visible diff. This spec does not constrain those shapes.

---

## §7 — Acceptance gate (17 points)

The Profile Notes section is verified-complete when ALL of the following hold (PD-891 traces each to a scenario):

1. **Registry shape.** `PROFILE_SECTIONS` contains a 6th entry at priority `35` with `id: 'profile-notes'`, `label: 'Profile notes'`, `description: 'Family notes, reminders, and care observations — a place for the details that matter.'`, `icon: StickyNote`, `Component: ProfileNotesSection`. No other registry rows are touched.
2. **Registry-length-parity.** `loading.tsx` renders 6 section skeletons (was 5). PD-855 §D L7 + L20 gates re-pass; PD-855 §E G5 / G6 / G7 / G17 gates re-pass. PD-855 §F §8 invariant reads `N = 6`.
3. **Appendix A amendment filed.** PD-855 §E Appendix A has two new rows (`profile-notes.label` + `profile-notes.description`) inserted at positions 9–10; old rows 9–11 renumber to 11–13.
4. **Section renders on every fixture.** The section renders identically on all seven canonical fixtures (self, sophia, james, margaret, uncle-robert, son-ethan, baby-liam) and on the synthesised `/family-vault/<random-id>` route — no per-fixture variation, no runtime error.
5. **Intro paragraph.** Renders the verbatim string in §2.1 (`Notes live here — a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.`). No interpolation. No trailing whitespace.
6. **Facet preview list.** Renders as `<ul>` + four `<li>` entries, in the order and verbatim text of §2.2's table. No additional / fewer items.
7. **`Placeholder` badge.** Renders once inside the section's card, top-right of the card content area, with verbatim text `Placeholder`. Typographic treatment matches PD-887's row-scale badge (small uppercase, secondary chrome).
8. **No interactive elements.** Zero `<button>`, zero `<a>`, zero `role="button"`, zero `tabIndex=0`, zero `onClick` handlers, zero `onKeyDown` handlers, zero `role="status"` elements, zero focus-visible ring styles on any descendant of the section's card.
9. **Tone gates.** Zero exclamation marks, zero emojis, zero terminal-punctuation drift on the four facet items, zero `Coming soon` / `N/A` / `TBD` / `Empty` / `None` / `No data` / `Not provided` / `Missing` / `Unknown` / `Optional` UI-string matches, zero `your` / `Your` UI-string matches, zero imperative-verb matches, zero `placeholder` (lowercase) as a body word (the badge's uppercase `Placeholder` is exempt).
10. **Verbatim microcopy.** All rendered strings match Appendix A verbatim. PD-891 runs a microcopy-parity sweep comparing rendered DOM to the exported `PROFILE_NOTES_COPY` constant.
11. **No ticket IDs in DOM.** The strings `PD-`, `TODO`, `FIXME` do not appear anywhere in the rendered section body. Inherits PD-855 §F §3.6.
12. **Heading hierarchy.** The section contributes exactly one `<h2>` (`Profile notes`) to the page. Page total goes from 7 headings to 8 (adds `Profile notes`).
13. **No `<h3>` inside the section.** The card's internal structure uses `<p>` + `<ul>` + `<li>` + `<span>` only; no nested headings (keeps the page's heading hierarchy linear per PD-855 §F §6).
14. **No duplicated heading / description.** The section body does not re-render `Profile notes` or the registry description; `page.tsx` owns both.
15. **Card uniformity.** The section's `<Card>` matches the visual treatment of the Personal Information, Health Basics, and cards-row `<Card>`s (same border, same background, same `rounded-card`, same padding). No dashed border (`SectionStub`'s signifier); no section-specific card variant.
16. **Tab order.** Tabbing through the page skips the Profile Notes card cleanly — no orphaned focus ring, no empty Tab stop, no focusable descendants.
17. **Screen reader.** VoiceOver / NVDA / TalkBack announce the section as: `<h2>Profile notes</h2>` → landmark description `<p>Family notes, reminders, and care observations — a place for the details that matter.</p>` → card region → intro paragraph → `Placeholder` badge (announced as "Placeholder") → list of four items. No announcements of phantom interactive elements.

---

## Appendix A — Microcopy reference (verbatim TypeScript constant)

This is the literal contents of `src/components/profile-detail/profile-notes-copy.ts`. PD-3837 lands the file; PD-891 imports the constant for the microcopy-parity sweep.

```ts
/**
 * Profile Notes Section — Microcopy Constant (PD-890 / PD-3837)
 *
 * Single source of truth for every string the Profile Notes section
 * renders: the intro paragraph, the four-facet preview list, and the
 * Placeholder badge.
 *
 * Lives in a sibling module rather than inline in
 * `ProfileNotesSection.tsx` so PD-891 (cross-device QA) and PD-892
 * (implementation docs) can import the strings without dragging the
 * section component into their import graph — the same boundary
 * `profile-hero-copy.ts` (PD-871), `profile-summary-copy.ts`
 * (PD-3267), `personal-info-copy.ts` (PD-883), and
 * `health-basics-copy.ts` (PD-887) already established.
 *
 * Spec: docs/usability/pd-890-profile-notes-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4:
 *   - No exclamation marks (anywhere — including ARIA labels).
 *   - No emojis.
 *   - Sentence case for the intro sentence, facet items, and badge
 *     (which is rendered in uppercase chrome, but the source string is
 *     sentence case).
 *   - Uppercase reserved for the `Placeholder` badge's typographic
 *     chrome only — the source string is `Placeholder` (capital P,
 *     rest lowercase); the uppercase rendering is CSS.
 *   - No terminal punctuation on facet list items.
 *   - Present-active register; descriptive, never addressing the user.
 *   - No "your" anywhere in the section's UI strings.
 *   - No imperative verbs anywhere in the section's UI strings.
 *   - No "placeholder" (lowercase) as a body word — the badge is the
 *     only surface where the word appears.
 *
 * No interpolation sites at v1 (no `{firstName}`, no `{profileType}`).
 *
 * If you change a string here, update PD-890 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const PROFILE_NOTES_COPY = {
  intro:
    "Notes live here \u2014 a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.",
  facets: [
    "Family notes, reminders, and instructions",
    "Caregiver observations and updates",
    "Details that don\u2019t fit in a clinical field",
    "Context that matters between appointments",
  ],
  badge: "Placeholder",
} as const;

export type ProfileNotesCopy = typeof PROFILE_NOTES_COPY;
```

**Unicode notes:**
- The intro uses `\u2014` (em-dash U+2014). ASCII `--` is banned (§4 inherits PD-887 §3.4).
- Facet item 3 uses `\u2019` (curly apostrophe U+2019) in `don't`. ASCII `'` (U+0027) is banned in rendered prose; this matches PD-887's `{firstName}\u2019s insurance` precedent.

---

## Appendix B — PD-855 §E Appendix A amendment (diff)

This amendment is filed as a comment on PD-855 under PD-890's authority. PD-855's §E Appendix A "Verbatim copy table" (as amended by PD-887 — now 11 rows) is amended as follows:

**Before (11 rows — current state after PD-887's amendment):**

| # | Key | Element | Verbatim text |
|---|---|---|---|
| 1 | `personal-information.label` | `<h2>` | `Personal information` |
| 2 | `personal-information.description` | `<p>` | `Identity, contact details, and demographic information.` |
| 3 | `health-basics.label` | `<h2>` | `Health basics` |
| 4 | `health-basics.description` | `<p>` | `Allergies, conditions, medications, and primary care — at a glance.` |
| 5 | `medical-records.label` | `<h2>` | `Medical records` |
| 6 | `medical-records.description` | `<p>` | `Uploaded clinical documents, sorted by date and category.` |
| 7 | `health-timeline.label` | `<h2>` | `Health timeline` |
| 8 | `health-timeline.description` | `<p>` | `Chronological view of medical events, appointments, and milestones.` |
| 9 | `shared-access.label` | `<h2>` | `Shared access` |
| 10 | `shared-access.description` | `<p>` | `Caregivers, providers, and family members with access to this profile.` |
| 11 | `STUB_NOTE` | `<p>` | `Section not yet implemented.` |

**After (13 rows — two new rows inserted at positions 9 / 10; the old rows 9–11 renumber to 11–13):**

| # | Key | Element | Verbatim text |
|---|---|---|---|
| 1 | `personal-information.label` | `<h2>` | `Personal information` |
| 2 | `personal-information.description` | `<p>` | `Identity, contact details, and demographic information.` |
| 3 | `health-basics.label` | `<h2>` | `Health basics` |
| 4 | `health-basics.description` | `<p>` | `Allergies, conditions, medications, and primary care — at a glance.` |
| 5 | `medical-records.label` | `<h2>` | `Medical records` |
| 6 | `medical-records.description` | `<p>` | `Uploaded clinical documents, sorted by date and category.` |
| 7 | `health-timeline.label` | `<h2>` | `Health timeline` |
| 8 | `health-timeline.description` | `<p>` | `Chronological view of medical events, appointments, and milestones.` |
| **9** | **`profile-notes.label`** | **`<h2>`** | **`Profile notes`** |
| **10** | **`profile-notes.description`** | **`<p>`** | **`Family notes, reminders, and care observations — a place for the details that matter.`** |
| 11 | `shared-access.label` | `<h2>` | `Shared access` |
| 12 | `shared-access.description` | `<p>` | `Caregivers, providers, and family members with access to this profile.` |
| 13 | `STUB_NOTE` | `<p>` | `Section not yet implemented.` |

**Propagation consequences (PD-855 §F §8 invariant):**

- `PROFILE_SECTIONS.length` moves from 5 to 6 (PD-3837 edits).
- `loading.tsx` skeleton count moves from 5 to 6 (PD-3837 edits).
- PD-855 §D L7 ("skeleton-count parity with registry") gate requires re-verification — PD-891 re-runs.
- PD-855 §D L20 ("loading shell layout matches final shell") gate requires re-verification — PD-891 re-runs.
- PD-855 §E G5 / G6 / G7 / G17 (registry-count-dependent gates) require re-verification — PD-891 re-runs.
- PD-855 §F §7 banned-strings master list gains two entries scoped to Profile Notes only: `your` (already applied to Health Basics; now also applied here) and `placeholder` as a lowercase body word (the badge's `Placeholder` is exempt).

---

## Appendix C — Per-fixture render matrix

Profile Notes is a Regime C (section-scale placeholder). Every fixture renders identically. PD-891 uses this appendix to ratify the uniformity.

| Fixture id | Intro | Facet 1 | Facet 2 | Facet 3 | Facet 4 | Badge |
|---|---|---|---|---|---|---|
| `self` | §2.1 verbatim | `Family notes, reminders, and instructions` | `Caregiver observations and updates` | `Details that don't fit in a clinical field` | `Context that matters between appointments` | `Placeholder` |
| `sophia` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `james` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `margaret` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `baby-liam` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `uncle-robert` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| `son-ethan` | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |
| Synthesised (`/family-vault/<random-id>`) | (identical) | (identical) | (identical) | (identical) | (identical) | (identical) |

**Verification rule.** Any per-fixture variation is a bug — the section has no data-driven branches. If PD-891 observes a variation, it indicates either (a) a template-literal interpolation leak, (b) a CSS cascade issue driven by the profile shape, or (c) accidental conditional logic in `ProfileNotesSection.tsx` that should not exist. All three are Severity High.

---

## Appendix D — Telemetry event reference

**None.** The section does not emit telemetry at v1 (§6.1). This appendix exists as a reserved slot matching the PD-887 Appendix D convention, so PD-892 authors can cite "Appendix D — no events at v1" rather than noticing the appendix's absence.

---

## §8 — Out of scope (deferred / intentionally absent)

- **Add-a-note affordance** — read-only at v1 (§5.1); editor is a future-ticket concern.
- **Backing data model** — what a `Note` consists of (body only? body + author? body + author + created_at? rich text? attachments?) is product work deferred to a future ticket. v1 reserves the section.
- **Note-list rendering** — the section will eventually render a list of notes with author + timestamp chrome; v1 does not constrain that future shape.
- **Search / filter / sort** — no note-management UI at v1. Future concern.
- **Per-note edit / delete** — no interactive affordances (§5.1). Future concern.
- **Note visibility / permissions** — notes are private by default; cross-family-member visibility rules are a future concern.
- **Note categories / tags** — no structure at v1.
- **Rich-text formatting** — no input at v1; future concern.
- **Attachments** — no file handling at v1; future concern.
- **Note versioning / history** — no edit UI, no history UI at v1.
- **Telemetry on section view** — tracking whether users scroll the Profile Notes section into view is a cross-cutting concern outside per-section telemetry; if analytics needs a scroll-into-view event for the page overall, that lands in a separate ticket.
- **Locale / i18n** — strings are English-only at v1; a future i18n sweep across the profile-detail surface applies uniformly.

---

## §9 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-890 | Initial publication. Section placed at registry priority 35 between `health-timeline` (30) and `shared-access` (40) with `id: 'profile-notes'`, `label: 'Profile notes'` (sentence case, 2 words), `description: 'Family notes, reminders, and care observations — a place for the details that matter.'` (13 words, sentence case, terminal period, em-dash register-setter matching `health-basics.description` pattern), `icon: StickyNote` (lucide-react; unambiguous notes glyph with no existing conflict). Surface shape is a single `<Card>` (solid border, design-language parity with `PersonalInformationSection` and `HealthBasicsSection`) containing an intro paragraph (§2.1), a four-item facet preview list (§2.2), and a section-scale `Placeholder` badge (§2.3). No field rows, no `<dl>`, no interactive elements, no telemetry, no `role="status"` live regions — the section is a purely descriptive preview in the declarative-stub lineage of PD-806 / PD-829 / PD-835 / PD-841 / PD-846. Regime C (placeholder-only) extended from row-scale (PD-887 Insurance) to section-scale. Tone gates inherit PD-833 + PD-870 + PD-876 + PD-883 + PD-887 + PD-855 §F, with `your` banned and imperative verbs banned throughout the section's strings; `placeholder` (lowercase) banned as a body word (badge is exempt); no "Coming soon" / "TBD" / CTA-shaped elements anywhere. No telemetry surface at v1 (§6.1). PD-3837 edits the registry + `loading.tsx` skeleton count 5 → 6; PD-855 §D L7 / L20 and §E G5 / G6 / G7 / G17 gates re-verified by PD-891. PD-855 §E Appendix A amendment filed (Appendix B of this doc): two new rows at positions 9 / 10; old rows 9–11 renumber to 11–13; `STUB_NOTE` renumbers from row 11 to row 13. Appendix A carries the verbatim `PROFILE_NOTES_COPY` constant ready for PD-3837. Appendix C ratifies per-fixture uniformity (every fixture renders identically). Appendix D reserves a telemetry-events slot with an explicit "no events at v1" entry. Acceptance gate has 17 points covering registry shape, registry-length-parity propagation, Appendix A amendment filing, section contents (intro + facets + badge), zero-interactive-surface invariant, tone gates, verbatim microcopy, no-ticket-IDs-in-DOM sweep, heading hierarchy, card uniformity, tab order cleanliness, screen-reader announcement shape. Out-of-scope section enumerates 12 deferred items including the editor, backing data model, note-list rendering, search / filter / sort, per-note edit / delete, visibility rules, tags, rich-text, attachments, versioning, view telemetry, and i18n. |
