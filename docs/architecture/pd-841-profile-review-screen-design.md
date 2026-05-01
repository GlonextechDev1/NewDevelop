# PD-841 — Profile Review Screen: Design Decisions

> **Parent story:** [PD-841 — Task 8.7 Build Profile Review Screen](https://glonextech.atlassian.net/browse/PD-841)
>
> **Subtasks covered here:** PD-845 (microcopy) · PD-841 (implementation — landed under the parent story, no dedicated implementation sub-ticket) · PD-843 (this doc) · PD-844 (cross-device test plan — forthcoming)
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` — constant `REVIEW_STEP_COPY`, primitive `<ReviewSection>`, `hasAnyHealth` derivation, refactored `renderReviewStep` (five named sections + Release-readiness body row).
>
> **Microcopy spec:** [`docs/usability/pd-845-profile-review-screen-copy.md`](../usability/pd-845-profile-review-screen-copy.md) — the source of truth for every string, the section grouping, the empty-state contract, and the polish-findings list.
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Profile Review Screen" section.
>
> **Upstream:**
> - [`docs/architecture/pd-706-health-basics-design.md`](./pd-706-health-basics-design.md) — Step 3 ADR. Authored the original `SummaryRow`-on-Review pattern this audit polished.
> - [`docs/architecture/pd-806-skip-for-now-design.md`](./pd-806-skip-for-now-design.md) — Skip ADR. The Review step is the only post-skip surface; this design ratifies how Review *names* the skip without resorting to a CTA.
> - [`docs/architecture/pd-819-profile-control-design.md`](./pd-819-profile-control-design.md) — Control Setup ADR. Review's *Control & access* section reuses `CONTROL_STEP_COPY.options[…].reviewLabel` per PD-819 ADR-2 (single source of truth for control-model strings).
> - [`docs/architecture/pd-829-release-key-intro-design.md`](./pd-829-release-key-intro-design.md) — Release Key intro ADR. The intro renders only on Step 4 and intentionally does *not* repeat on Review (PD-829 ADR-6 + PD-829 §"Review step").
> - [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](./pd-835-release-readiness-placeholder-design.md) — Release Readiness ADR. The Review-step Badge in the profile-card header is PD-835's *one anchor surface*; this design adds a paired plain-text *Status* row in the body (ADR-5 below).
>
> This doc *extends* the declarative-only stance from PD-819 ADR-6, PD-829 ADR-4, and PD-835 ADR-4 one more hop: the Review step is a confirmation surface, not an edit-from-anywhere surface.

This document captures the **why** behind the five-section Review step, the alternatives considered, and the trade-offs accepted. The README covers the **what** (constants, render shape, how to extend). The microcopy doc covers every string and the polish-findings list. If you only need to render or extend a section, read the README. If you're changing what sections exist, what their headings say, or how the empty-state rules work, read this first.

---

## Guiding principle

Direct from PD-841: *"Before final creation, show summary of: relationship · personal details · health basics · management mode · future release mode."* The AC asks exactly one thing: *"user can review before submitting."*

Two readings of that ticket are load-bearing:

1. **The five bullets are the contract.** They are the explicit AC sections. The rendered Review screen must surface all five, in this order, in a way a user can scan in a few seconds. Anything beyond that (permissions, notes, provider, insurance) is **additive** — already present today, not removed by this pass, but explicitly subordinate to the five AC sections.
2. **The Review step already exists.** `renderReviewStep` in `CreateProfileWizard.tsx` was rendering a profile card, a flat stack of `SummaryRow`s, and a closing `TrustMessage` long before PD-841 was opened. PD-841 is an **audit + polish + formalise** pass, not a greenfield build. The job is to (a) name the section structure, (b) tighten the microcopy and labels, (c) stop the empty-state inconsistencies, and (d) lock the surface shape for downstream surfaces (post-creation profile detail, edit flow) to reuse.

Three implicit constraints inherited from prior wizard tickets:

1. **Review is a confirmation surface.** The Back button is the edit affordance. Review does not own per-row Edit buttons, inline editing, or save-as-draft semantics.
2. **Don't promise unbuilt flows.** PD-819 ADR-6, PD-829 ADR-4, and PD-835 ADR-4 are the canonical statements. Review *summarises* state; it does not *trigger* anything beyond the existing footer Create Profile CTA.
3. **One anchor surface for release-readiness in the header; one plain-text echo in the body.** PD-835 ADR-1 / §2 of PD-838 established the Badge-on-header surface. This design extends — not replaces — that contract.

Every decision below derives from those.

---

## ADR-1: PD-841 is an audit + polish + formalise pass, not a greenfield build

**Status:** Accepted (PD-841 implementation)

**Context:** When PD-841 landed in the queue, the *Review* step (Step 5 in `WIZARD_STEPS`) was already shipping. The pre-existing render covered every AC bullet — relationship in the profile-card header and a `Relationship` `SummaryRow`; personal details across six conditional `SummaryRow`s; health basics across six more; the control model row pulling `CONTROL_STEP_COPY.options[controlModel].reviewLabel`; and the PD-835 release-readiness Badge in the header status-pill cluster. Three implementation shapes were plausible:

| Shape | Verdict |
|---|---|
| Rebuild Step 5 from scratch with a new layout language (cards-per-section, accordions, tabs) | ❌ Re-opens UX contracts owned by PD-647 / PD-654 / PD-661 / PD-677 / PD-682 / PD-706 / PD-819 / PD-829 / PD-835. Touches every wizard step's mental model when only one of them — Review — has the authoring debt. |
| Add per-row "Edit" affordances and a multi-page Review (one screen per AC bullet) | ❌ Out of AC scope. *"User can review before submitting"* is satisfied by reading a single scrollable summary; per-row Edit is a future ticket. Multi-page Review re-opens the Drawer's height contract and Step Progress's "this is the last step" semantics. |
| Refactor `SummaryRow`, `TrustMessage`, `Badge`, or other shared primitives in service of Review | ❌ Cross-cutting refactor; would impact every step that uses these primitives. PD-841's blast radius is *Review only*. |
| **Audit the existing render against the AC, polish microcopy / labels / empty-states, formalise the section grouping and copy constant, leave the wizard chrome and shared primitives alone** | ✅ **Shipped** — `REVIEW_STEP_COPY` constant landed; `<ReviewSection>` primitive added (file-local, not promoted); `renderReviewStep` refactored into five named sections; six PD-845 §7 polish findings addressed in the same pass. |

**Decision:** PD-841 is treated as an audit-and-polish pass with one structural addition (`<ReviewSection>` + the `Release readiness` body row). The pre-existing wizard chrome (step header, footer CTA, Skip button, profile-card header, status-pill cluster, closing `TrustMessage`) is left untouched. The microcopy spec ([`docs/usability/pd-845-profile-review-screen-copy.md`](../usability/pd-845-profile-review-screen-copy.md)) is treated as the contract; the implementation is a faithful read of that spec.

**Consequences:**

- **+** Single-file change. All edits land in `CreateProfileWizard.tsx`. No primitive surgery, no cross-step impact, no Drawer / StepProgress changes.
- **+** Pre-existing UX contracts from upstream tickets stay intact. Reviewers landing here from PD-706 / PD-819 / PD-829 / PD-835 don't have to re-validate decisions those tickets already ratified.
- **+** The polish findings (PD-845 §7) get addressed in the same pass — no separate "post-PD-841 cleanup" ticket needed for the mojibake `Â·` middle-dot, the Title-Case label drift, the empty-state inconsistency, or the missing section grouping.
- **+** Existing screen header (`Looking good — let's review`), footer CTA (`Create Profile`), and trust message (`Once created, you'll be able to upload records, …`) all already passed tone rules — they're frozen as-is for PD-844 verification.
- **−** PD-841 looks small in diff terms relative to other parent stories in this epic. Accepted — *audit + polish* tickets are inherently lower-LOC than *greenfield* tickets. The microcopy doc, this ADR, the README update, and the PD-844 QA plan together carry the work the diff doesn't.
- **−** A reviewer expecting "build a screen" wording may file the work as under-scoped. Mitigated by this ADR explicitly framing PD-841 as *formalise an existing surface*, and by PD-845's AC-coverage map showing every AC bullet maps to an existing render path.

**Rejected alternatives** (see the verdict table) are revisitable. If a future ticket wants per-row Edit, the `<ReviewSection>` primitive accepts arbitrary children, so each section can grow an Edit affordance without re-architecting the renderer.

---

## ADR-2: Five named sections in AC order — one section per AC bullet

**Status:** Accepted (PD-845 microcopy, implemented PD-841)

**Context:** The pre-existing Review step rendered a flat 12-row stack of `SummaryRow`s with no visual or semantic grouping. The AC names five concepts (relationship · personal details · health basics · management mode · future release mode); the rendered surface gave them no structural anchor. Two grouping strategies were plausible:

1. **Implicit grouping** — keep the flat stack but reorder rows so AC-related rows sit adjacent. Relies on row-order alone to communicate the section boundaries.
2. **Explicit named sections** — wrap each group of rows in a labelled container with an `<h4>`-equivalent heading. *(Shipped.)*

A third "no grouping" option (status quo) was rejected outright — it failed the *"user can review before submitting"* AC by making the Review surface read as an undifferentiated wall of rows, hard to scan in a few seconds.

**Decision:** Five named sections, in AC order, each rendered via the new file-local `<ReviewSection>` primitive:

| Section | AC bullet | Rendered when | Rows |
|---|---|---|---|
| **Identity** | relationship | Always | `Relationship` |
| **Personal details** | personal details | Always (First name is required) | First name, Last name, Nickname *(conditional)*, Date of birth, Gender *(conditional)*, ID / Passport *(conditional)* |
| **Health basics** | health basics | Always — even when every row is suppressed (skipped-state line renders inside; see ADR-6) | Blood type, Allergies, Conditions, Medications, Primary provider, Insurance — all six conditional |
| **Control & access** | management mode | Always | Control model, Permissions, Notes *(conditional)* |
| **Release readiness** | future release mode | Iff `getReleaseReadinessState(formData) !== null` (ADR-5) | `Status` |

The section name *Identity* (not *Relationship*) is deliberate — the profile-card header above the section already names the relationship visually; using *Identity* as the heading avoids reading as duplicate while still anchoring the AC bullet via the section's first row label (`Relationship`). The section name *Control & access* matches `WIZARD_STEPS[3].label` exactly — same words the user saw on the Step 3 chip — so the wizard's vocabulary stays consistent end-to-end. *"Management mode"* (the AC's word) is carried by the row label `Control model`, not the section name.

**Section-suppression rule:** every section heading renders unconditionally **except** *Release readiness*, which is suppressed entirely when `getReleaseReadinessState(formData) === null`. This is a deliberate split — see ADR-3 / ADR-6 for the rationale per section.

**Consequences:**

- **+** Every AC bullet maps to exactly one named section in DOM order — PD-844 has a section-presence test that's literally `for-each-section-in-AC-order`.
- **+** `<h4>` headings give screen readers a heading-jump anchor through Review (Drawer's `<h2>` → step's `<h3>` → section's `<h4>`), which a flat stack of `<SummaryRow>`s does not.
- **+** Adding a new section is additive — slot a new `<ReviewSection>` block into `renderReviewStep` at the right AC priority, add its strings to `REVIEW_STEP_COPY.sections.*`, update PD-844's microcopy-parity appendix.
- **+** The `<ReviewSection>` primitive is intentionally file-local (not promoted to `@/components/ui`) — it's not a generally-reusable component yet; it's a structural helper for one renderer. Promotion is a separate decision when a second consumer appears.
- **+** Section ordering is grep-discoverable — the five `<ReviewSection>` JSX blocks appear in AC order in the source, so the rendered order is visible at a glance without tracing array indices.
- **−** A user landing on Review sees five headings instead of "no headings" — slightly more visual weight per section. Accepted as the trade-off for scannability + screen-reader navigability.
- **−** The flat-stack visual that shipped with the original PD-647 wizard is gone; reviewers familiar with that look will see a structural change. Mitigated by keeping the underlying `SummaryRow` look unchanged inside each section, so the row-level visual language is preserved.

**Rejected alternatives:**

- **Implicit grouping (reordered flat stack)** — fails the screen-reader heading-jump requirement; relies on visual grouping cues (whitespace, dividers) that don't translate to AT.
- **Accordion-collapsed sections by default** — hides the most important surface in the wizard. The whole point of Review is to scan everything in one paint.
- **Per-row "Edit" buttons jumping back to Steps 1-4** — out of scope; AC says *"user can review before submitting"*, not *"user can edit any field from review"*. Back button covers this.
- **Cards-per-section (each section in its own bordered Card)** — visually heavy on a 360px viewport. The lightweight `<h4>` + `<SummaryRow>` stack reads better in the Drawer's narrow column.
- **Tabs / multi-page Review** — re-opens the Drawer's height contract and Step Progress's "this is the last step" semantics.

---

## ADR-3: Empty-state normalisation — three rules only; `\u2014` and `Not provided` are retired

**Status:** Accepted (PD-845 microcopy, implemented PD-841)

**Context:** The pre-existing Review render used four different empty-state strings inconsistently:

| Pre-existing rule | Used on |
|---|---|
| `\u2014` (em-dash) | Relationship (line 1888 — dead code, Step 1 is required), First name (line 1895 — dead code, required field) |
| `Not provided` | Last name (line 1896), Date of birth (line 1898) |
| Row hidden entirely | Nickname, Gender, ID / Passport, all Health rows, Notes |
| `None` | Permissions when no toggles are on |

Three of the four rules are defensible in isolation; their *combination* on one surface reads as authoring debt rather than intent. A user scanning Review couldn't tell whether a missing field was *intentionally optional* (row hidden), *expected-but-not-supplied* (`Not provided`), or *somehow blank* (`\u2014`). The em-dash in particular was visually noisy and ambiguous — it could read as "this is missing" *or* "this is intentionally blank".

**Decision:** Three rules only, applied in this order, exhaustive across every Review row:

1. **Hide the row entirely** when the field is optional and empty *and* the absence is unremarkable (Nickname, Gender, ID / Passport, Notes, individual Health basics rows). The user did not provide it; they don't need to be reminded of that.
2. **Show the row with the value `Not added`** when the field is optional but *expected to be common* and its absence is meaningful enough to call out (Last name, Date of birth). Sentence case, no terminal period, em-dash *not* used. Sourced from `REVIEW_STEP_COPY.emptyStates.notAdded`.
3. **Show the row with a meaningful negative value** when *None* is itself the answer (Permissions when no toggles are on). The word `None` is a value, not an absence. Sourced from `REVIEW_STEP_COPY.emptyStates.permissionsNone`.

**Banned strings on Review** (anti-drift): `\u2014` (literal em-dash standing alone in a value slot), `Not provided`, `Empty` / `(empty)` / `null` / `--`. PD-844 owns the regression sweep that confirms zero occurrences in the rendered output.

The Relationship row's `\u2014` fallback (line 1888 of the pre-existing source) and the First name row's `\u2014` fallback (line 1895) were both dead code — Step 1's relationship and Step 2's First name are both required fields, so by the time Review paints, both values are guaranteed non-empty. The fallbacks were authored speculatively under PD-647 and never fired in practice. PD-841 retired both.

**Consequences:**

- **+** A single, scannable empty-state vocabulary on Review. A user who sees `Not added` knows it means *"this is optional and the user didn't fill it in"*; a user who sees a missing row knows the field exists but the user didn't engage with it; a user who sees `None` knows that's the literal answer.
- **+** Rule 1 (hide entirely) keeps the Review surface visually quiet for users who skipped optional fields — no "scolding" empty rows.
- **+** Rule 2 (`Not added`) keeps the Review present for fields that were *intentionally surfaced for completion* (Last name + Date of birth are both common, often-supplied fields) — so the user can see what's missing without being scolded for it.
- **+** Rule 3 (`None`) preserves the existing Permissions row's behaviour — `None` was already the right answer for that row, just not codified as a rule.
- **+** PD-844's empty-state regression sweep is a finite check: grep the rendered output for the banned strings; they must not appear.
- **−** Two new empty-state strings live in `REVIEW_STEP_COPY.emptyStates` — `notAdded` and `permissionsNone`. Accepted — both are strictly tighter than the strings they replace.
- **−** A future field added to *Personal details* will need a per-row decision (hide or `Not added`?). Accepted — the rule above gives reviewers a deterministic procedure for that decision.

**Rejected alternatives:**

- **One unified string for every empty value** (e.g. all "Not added") — over-corrects. Hiding optional rows that the user didn't engage with is the right behaviour; forcing them to render with `Not added` adds noise.
- **`—` (em-dash) as the unified empty-state** — fails the ambiguity test (could read as missing or blank).
- **`Skipped` on every empty row** — leaks the wizard's *Skip for now* vocabulary into rows that have nothing to do with skipping. *Skipped* is reserved for the Health-basics section-level skip line (ADR-6).
- **Show the row with the placeholder text from the input** (e.g. "e.g. Soph" for Nickname) — confuses the row value with the input affordance.

---

## ADR-4: Sentence case for row labels and section headings; Title Case is a typographic exception

**Status:** Accepted (PD-845 microcopy, implemented PD-841)

**Context:** The pre-existing Review row labels mixed Title Case (`First Name`, `Last Name`, `Date of Birth`, `Blood Type`) with sentence case (`Control model`, `ID / Passport`). The Title-Case labels were authored under PD-706 / PD-647 vintage when the wizard's labelling convention hadn't yet stabilised. Step-level labels and component-level labels in newer tickets (PD-710 — `Blood type`, `Ongoing conditions`, `Current medications`; PD-819 — `Control model`) had quietly converged on sentence case. Review's older Title-Case labels were the holdouts.

**Decision:** All Review row labels and section headings use **sentence case** (one initial cap). The renamings PD-841 ships:

| Old (Title Case) | New (sentence case) |
|---|---|
| `First Name` | `First name` |
| `Last Name` | `Last name` |
| `Date of Birth` | `Date of birth` |
| `Blood Type` | `Blood type` |
| `Primary Provider` | `Primary provider` |

Already-correct labels (`Nickname`, `Gender`, `ID / Passport`, `Allergies`, `Conditions`, `Medications`, `Insurance`, `Control model`, `Permissions`, `Notes`, `Status`) stay. The five new section headings (`Identity`, `Personal details`, `Health basics`, `Control & access`, `Release readiness`) follow the same rule.

**Title Case is a typographic exception**, deliberately preserved in three contexts:

1. **Wizard step labels** that carry an ampersand (`Control & access`, the existing `WIZARD_STEPS[3].label`) — the ampersand reads as a connector between two roughly-equal-weight nouns and benefits from Title Case to balance both sides visually.
2. **Badge text** where the variant carries a brand voice (e.g. `Release Key set` in `RELEASE_READINESS_COPY` — the *Release Key* is a product noun, not a generic descriptor).
3. **Step 2 form-field labels** that pre-date this normalisation (`First Name`, `Last Name`, `Date of Birth`, `ID / Passport Number`). PD-841 explicitly does **not** change Step 2 — re-opening Step 2 microcopy re-opens PD-677 / PD-682 review and is out of scope for a Review-screen audit. The label drift exists *only on the wizard's input side*; on the Review side (where this ADR governs), sentence case is the rule.

**Consequences:**

- **+** Review's row labels read as a coherent sentence-case set, not a mix of vintages.
- **+** Sentence case matches the rest of the file's newer labelling convention (`HEALTH_STEP_COPY.fields.bloodType.label = "Blood type"`, etc.) — Review now agrees with its sources.
- **+** The Title-Case-with-ampersand exception is a small, well-defined carve-out — easy to communicate ("if it has `&`, Title Case it; otherwise sentence case") without inviting drift.
- **+** PD-844 has a finite micrcocopy-parity check: every label in `REVIEW_STEP_COPY.rows.*` and `REVIEW_STEP_COPY.sections.*.heading` matches the §6 table in the microcopy doc verbatim.
- **−** The Step 2 form-field labels (`First Name`, `Last Name`, …) and the Review row labels (`First name`, `Last name`, …) now disagree by a single capital letter. Accepted as transitional drift — fixing it in this pass would require re-opening PD-677. A future Step-2-focused ticket can reconcile.
- **−** A reviewer comparing Step 2 to Review may notice the case mismatch and file it as a bug. Mitigated by this ADR explicitly noting the carve-out.

**Rejected alternatives:**

- **All Title Case** (revert PD-710's sentence-case decisions on Health labels) — moves the convention backward; would require re-opening PD-710.
- **All Title Case on Review only** (keep Step 2 as-is) — preserves the same drift in the opposite direction.
- **`UPPER CASE` short labels** (e.g. `FIRST NAME`) — reads as form-field convention from a different design language; not in this product's vocabulary.

---

## ADR-5: Release readiness gets two surfaces on Review — a header Badge (machine-readable anchor) and a body Status row (human-readable echo); both derive from the same predicate

**Status:** Accepted (PD-841 implementation, extends PD-835 ADR-1)

**Context:** PD-835 ADR-1 / PD-838 §2 ratified *one anchor surface* for the Release Readiness placeholder states — a single `<Badge>` in the profile-card header, alongside the pre-existing `Protected` pill. The PD-841 AC asks for *"summary of … future release mode"* — a phrase that reads naturally as an explicit row in the Review body, not just a header pill.

Two readings of the AC were plausible:

1. **The header Badge is the "summary."** Treat PD-835's Badge as fully satisfying the AC's *"summary of … future release mode"* phrasing; do not add a body row.
2. **The header Badge is the *machine-readable anchor*; a body row is the *human-readable echo*.** *(Shipped.)*

The first reading was rejected on three grounds: (a) the AC's phrasing parallels the four other bullets, all of which surface as body rows under section headings — a single header pill reads as a structural exception that's hard to scan as part of "the five-section summary"; (b) the header pill is short (2-3 words) and visually compact, prioritising at-a-glance recognition over plain-language explanation; (c) PD-835 ADR-1's *"one anchor surface"* rule is about the **Badge surface**, not the **Release Readiness concept** — a body row in plain text doesn't introduce a second Badge, just a second textual reference to the same derived state.

**Decision:** Two surfaces, one source of truth. Both render iff `getReleaseReadinessState(formData) !== null`. Both pull their content from `RELEASE_READINESS_COPY.states[state]`:

| Surface | Component | Content slot | Role |
|---|---|---|---|
| Header status-pill cluster | `<Badge variant={badgeVariant} dot={badgeDot}>` | `RELEASE_READINESS_COPY.states[state].badge` | Machine-readable anchor (PD-835 §2 / PD-838 §2). Compact, scannable, lives where status pills naturally cluster. |
| Body *Release readiness* section → `Status` row | `<SummaryRow label="Status" value={…}>` | `RELEASE_READINESS_COPY.states[state].summary` | Human-readable echo. Plain-language sentence-fragment in the row value; named *Status* in the row label. Sits inside `<ReviewSection heading="Release readiness" helper="What happens next if anything changes.">`. |

Both surfaces derive from the **same predicate** (`getReleaseReadinessState(formData)`) and read from the **same constant** (`RELEASE_READINESS_COPY.states[state]`). They cannot disagree at runtime — there is no scenario where the Badge says one thing and the Status row says another, because both render branches gate on the same state value and pull from adjacent fields of the same object literal.

**Section-suppression mirroring:** the body section is suppressed entirely (heading + helper + row) when the predicate returns `null`, mirroring the header Badge's suppression rule from PD-835 ADR-3. This preserves PD-835's *"`null` is a first-class result"* invariant — adult `parent + managed` profiles render zero release-readiness surfaces on Review (no header pill, no body section), and that's the honest outcome.

**Why a sub-helper on this section (and not on the others):** the other four sections summarise data the user **just entered** — the labels are self-evident. *Release readiness* is *derived*, not *entered* — the user did not see the four placeholder states named anywhere in Steps 1-4 (they only saw `Control model` options and the Release Key intro). The sub-helper (`What happens next if anything changes.`) introduces the derived concept once on Review without dropping a paragraph of explainer. The longer-form `RELEASE_READINESS_COPY.intro.helper` is intentionally **not** reused — that constant is reserved for future surfaces (per PD-838 §6.2) where the user may not have just-completed-a-wizard context.

**Consequences:**

- **+** PD-841's AC bullet *"future release mode"* is satisfied by a body section + row, parallel to the other four bullets — Review reads as five symmetric sections, not four-and-a-half.
- **+** PD-835's *"one anchor surface"* invariant for the Badge is preserved — the Badge still appears exactly once on Review (in the header cluster). The body row uses **plain text**, not a second Badge.
- **+** Single source of truth: any future copy edit to `RELEASE_READINESS_COPY.states[…].summary` propagates to Review automatically; any predicate-order change in `getReleaseReadinessState()` propagates to both surfaces simultaneously.
- **+** PD-844 gets a clean parity test: for every non-null state cell of the 24-cell matrix, both surfaces render; for every null cell, neither does.
- **+** Future surfaces (dashboard card, profile-list pill, detail-page banner) can adopt either pattern independently — render the Badge for compact anchors, render a row-style summary for prose contexts.
- **−** Two render branches gate on the same predicate; an engineer changing one must remember to consider the other. Mitigated by both branches sitting in the same `renderReviewStep` function with explicit comment cross-references.
- **−** A user who reads only the header may already grasp the state and find the body row redundant; conversely, a user who reads only the body may not register the header pill. Accepted — the redundancy is intentional reinforcement, not authoring debt.

**Rejected alternatives:**

- **Header Badge only (no body row)** — leaves *future release mode* as the structural odd-one-out among the five AC bullets; weak fit for *"summary of"* phrasing.
- **Body row only (drop the header Badge)** — re-opens PD-835's "one anchor surface" decision and removes the at-a-glance status pill from the profile card.
- **Render the badge a second time inside the body row's value slot** — visually heavy; pairs badge-with-badge in a way that reads as visual stuttering. The body row is a textual echo, not a duplicated pill.
- **Pull the long-form `RELEASE_READINESS_COPY.states[state].description` into the body row's value** — too long for a `SummaryRow` value slot. The `summary` field was added to the constant precisely for this kind of compact-but-plain-language consumer.
- **Render the section but with no `Status` row when state is `null`** (heading + sub-helper + no row) — leaves a visually empty section that confuses scanners. Section-suppression is cleaner.

---

## ADR-6: *Health basics* section heading renders even when every row is suppressed; section-suppression is reserved for *Release readiness* alone

**Status:** Accepted (PD-845 microcopy, implemented PD-841)

**Context:** Two sections on Review can plausibly be empty: *Health basics* (when the user pressed PD-806's *Skip for now* button on Step 3 without filling anything) and *Release readiness* (when the predicate returns `null`). Each section had a per-section decision: render the heading anyway with a meaningful filler? Or suppress the entire section?

The two sections were resolved differently:

| Section | When empty | Resolution |
|---|---|---|
| *Health basics* | All six health rows are empty (PD-806 *Skip for now* path) | Section heading **renders**, paired with a single explanatory line: `Skipped for now — you can add health details from the profile any time.` |
| *Release readiness* | `getReleaseReadinessState(formData) === null` | Section is **suppressed entirely** (heading + helper + row all absent). |

**Decision:** This split is the deliberate consequence of two different "empty meanings":

- **Health was *intentionally skipped* by the user.** PD-806 added an explicit *Skip for now* button precisely to make the skip-action discoverable. The Review surface should **acknowledge** the skip — both for the user (so they're not left wondering whether the wizard noticed) and for the AC's *"summary of … health basics"* phrasing (which is satisfied by an explicit "you skipped this" line, not by the absence of a heading). The section heading + skip line pair *is* the summary.
- **Release readiness was *not selected* by the user.** The user did not tick a "release readiness" box on Step 4; they made a different control-model choice (or they're a self-profile). The predicate's `null` result reflects an honest absence of state, not an intentional skip. PD-835 ADR-3 ratified *"`null` is a first-class result"* — adult `parent + managed` profiles **don't have** a release-readiness state in v1, and forcing a "Not applicable" or "No state" line would dilute the four-state vocabulary into a fifth implicit state.

**Implementation:** The `hasAnyHealth` derivation at the top of `renderReviewStep` mirrors the row-suppression predicates (`bloodType` non-empty || `allergies.length > 0` || …) so the section heading + skipped line and the row-stack are mutually exclusive — never both, never neither. The skip line is a static `<p>` (not an `aria-live` region — the section paint is one-shot on Review entry).

**Consequences:**

- **+** *Health basics* always carries its AC bullet on Review. A user who skipped Health doesn't see an empty space where the AC bullet should be — they see the named section + an explicit "you skipped this" sentence.
- **+** *Release readiness* preserves PD-835's `null`-as-first-class invariant. An adult `parent + managed` profile has zero release-readiness footprint on Review — same as before PD-841.
- **+** The split is grep-discoverable in the renderer — *Health basics* always wraps its content in `<ReviewSection heading=… >`; *Release readiness* is gated by `{releaseReadinessCopy && <ReviewSection …>}`. The condition signals the intent.
- **+** The skip line closes the loop opened by PD-806's *Skip for now* affordance without resorting to a CTA — a CTA on Review would re-open Step 3 inside Step 5, which the wizard shape doesn't support, and which would also violate ADR-1's "Review is a confirmation surface, not an edit surface" stance.
- **−** Two empty-section behaviours live side-by-side. Accepted — they're not arbitrary; they reflect different empty meanings (intentional skip vs. honest absence of state).
- **−** A future section that can also be empty (e.g. an "Avatar" section if avatar upload lands) will require a per-section decision under the same framing. Mitigated by this ADR providing the rubric.

**Rejected alternatives:**

- **Suppress the *Health basics* heading on full skip** — fails the *"summary of … health basics"* AC bullet; reads as broken UI ("a section is missing").
- **Render *Release readiness* with a "Not applicable" line on `null`** — invents a fifth implicit state; dilutes the four-state vocabulary; would require updating PD-838 §6.1 and adding a fifth row to PD-835's 24-cell matrix.
- **Render *Health basics* with `Not added` row values** — fails Rule 1 of ADR-3 (hide the row entirely when optional and unremarkable). Six `Not added` rows in a row read as scolding.
- **Render a `Skipped — add later` CTA in the Health-skipped state** — fails ADR-1 (Review is not an edit surface) and PD-806's no-additional-affordance principle.

---

## Accessibility checklist (for reviewers)

- [x] Section headings are real semantic `<h4>` elements, not bold paragraphs. Drawer's `<h2>` title → step's `<h3>` title → section's `<h4>` headings — heading-jump navigation works through Review's structure.
- [x] `<ReviewSection>` exposes the heading via `<h4>` *before* its children render, so screen readers announce the section name *before* the rows it contains. DOM order = announce order.
- [x] Row labels and values inside `<SummaryRow>` carry their existing semantics — PD-841 does not change `SummaryRow` itself; the row-level a11y contract (`text-[11px] font-bold` label + `text-xs` value, both inside a `<div>` with `flex items-start justify-between`) is preserved from the original PD-647 implementation.
- [x] *Release readiness* sub-helper is a real `<p>` element, sitting between the section's `<h4>` and the `Status` row. Reads as a section-level introduction, not a per-row helper.
- [x] *Health basics* skipped line is a real `<p>` element with the same `text-xs text-foreground-secondary` style as the section sub-helper. Not a live region — it's part of the static section paint.
- [x] Empty-state row hiding (ADR-3 Rule 1) removes the row from the DOM (via `formData.x && <SummaryRow … />` guards), not via CSS `display: none`. Hidden rows are absent from the accessibility tree — screen readers don't announce empty fields.
- [x] `Not added` text (ADR-3 Rule 2) renders as plain text inside the value slot — no special ARIA. Reads as the literal value (e.g. *"Last name: Not added"*), which is the correct behaviour.
- [x] `None` text (ADR-3 Rule 3) renders identically to any other Permissions row value. *"Permissions: None"* is the announce shape.
- [x] *Release readiness* body row does **not** need `aria-describedby` linking back to the header Badge — both surfaces carry the same state in plain text, and screen readers encounter them in DOM order (header first, then body section).
- [x] Section ordering is the announce order because it is the DOM order — Identity → Personal details → Health basics → Control & access → Release readiness. Don't visually reorder via CSS without re-ordering the DOM.
- [x] No `aria-live` on Review. The screen is static once painted — nothing auto-updates. If a user goes Back and changes a value, they re-enter Review on a fresh paint, not a live update.
- [x] Focus on entry: the existing wizard moves focus to the step container on each step change; Review inherits this via the existing `<motion.div key={WIZARD_STEPS[currentStep].id}>` pattern. No additional focus management needed.
- [x] Colour contrast: every variant + token combination already passes contrast as part of the design system. PD-841 introduces no new colour tokens.
- [x] No motion in the new section content. The existing step-fade animation on the wizard motion-div wraps Review's body; the sections inside don't add their own motion.
- [x] `<ReviewSection>` accepts arbitrary children, so future per-section enhancements (e.g. an Edit affordance) inherit the same heading + helper + row-stack a11y contract without renegotiating.
- [x] Cross-device verification plan landed under PD-844 — see [`docs/qa/pd-844-profile-review-screen-cross-device-test.md`](../qa/pd-844-profile-review-screen-cross-device-test.md) for the full scenarios (16 — covering five-section presence + DOM order, per-section row content, three-rule empty-state vocabulary, *Health basics* skipped-state line, *Release readiness* full-section suppression on `null`, two-surface release-readiness echo parity, sentence-case microcopy sweep, banned-strings sweep, heading-jump screen-reader nav across the seven heading levels, keyboard-only nav from profile-card area to Create Profile CTA, header pill-cluster + footer + trust-message regression guards, and re-render correctness on back-navigate), the eight-shape profile-input matrix (Appendix B — the test-of-record), and the assistive-tech smoke scope. Execution is a separate tester-owned step tracked on PD-844.

---

## Decisions explicitly deferred (and where they'll be picked up)

| Decision | Deferred to | Why deferred |
|---|---|---|
| **Per-row Edit affordance** (Edit / Change link on each `SummaryRow` jumping back to the originating step) | Future ticket | Out of AC scope. The Back button is the edit path for v1. A per-row Edit affordance would require revalidating in-progress `formData` on jump and re-firing any defaults — non-trivial scope creep. |
| **Save as draft / Continue later** | Future ticket | The wizard does not persist mid-flight state in v1 (no backend integration yet). Adding draft semantics requires backend + a new entry-point story for resuming. |
| **Edit-from-detail diff view** ("you changed: X → Y" on edit-from-profile flows) | Future ticket | Edit-from-detail is a separate surface, not the wizard Review. Even if added later, a diff view belongs to the edit flow, not this Review. |
| **A second visible release-readiness surface** (profile-list pill, dashboard card, detail-page banner) | Future ticket | PD-835 deferred these explicitly. The exported `getReleaseReadinessState()` + `RELEASE_READINESS_COPY` mean a follow-up ticket can wire any of them without re-opening this spec. |
| **Promoting `<ReviewSection>` to `@/components/ui`** | When a second consumer appears | Today it has one consumer (`renderReviewStep`). Promotion is a separate decision when a profile-detail page or edit flow also needs a labelled section + row stack. |
| **Reconciling Step 2 form-field labels with Review's sentence case** (`First Name` → `First name`, etc. on Step 2) | Future Step-2-focused ticket | Re-opens PD-677 / PD-682 review. PD-841's blast radius is *Review only*; the Step 2 labels are correct under their own ticket's contract. |
| **Fixing the two pre-existing `Â·` mojibakes in `HEALTH_STEP_COPY` placeholder strings** (lines 286 / 299) | Future polish ticket | Pre-existing PD-706 / PD-710 vintage; lives outside the Review screen. Sensible follow-up but out of PD-841 scope per the microcopy doc §9. |
| **Avatar upload row on Review** (when PD-682's avatar slot gains real upload) | Future ticket | Today's avatar slot is MVP-light (camera button is a no-op). When upload lands, the Review surface will need an avatar preview row — likely under *Identity* or as a profile-card header treatment. |
| **A "what happens after I tap Create Profile?" modal** | Not planned | The trust line already names the three things that happen next (upload, track, share); a modal would add friction without adding clarity. |
| **Localisation / RTL** | When the first non-en locale lands | App is en-only today; copy is plain-English-calibrated. The constant's shape (`REVIEW_STEP_COPY.sections.*`, `.rows.*`, `.emptyStates.*`) survives i18n extraction without structural change. |
| **Telemetry / analytics on Review** (drop-off rate, time-on-screen, scroll depth) | Future ticket | Useful for measuring whether Review's structure helps or hurts conversion. No telemetry infrastructure in place yet. |
| **A `created by` line on Review** (showing the current user as the creator) | Future ticket | The profile is being created *by* the current user *for* a subject; the subject is the only identity surfaced today. Adding a creator line is a separate UX decision. |
| **Fifth section on Review** (e.g. Sharing / Co-caregivers / Documents) | Future ticket | The five sections shipped here map 1:1 to the five AC bullets. Adding a sixth requires either a new AC bullet on a future story or a deliberate UX expansion; either way, slot it into ADR-2's section list and document the new heading in `REVIEW_STEP_COPY`. |

---

## Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-845 | Microcopy spec authored — `docs/usability/pd-845-profile-review-screen-copy.md`. Five-section grouping ratified; empty-state normalisation rule formalised; six polish findings catalogued; `REVIEW_STEP_COPY` constant shape proposed and frozen for the implementation pass. |
| 2026-04-17 | PD-841 | Implementation landed on parent PD-841 (no dedicated implementation sub-ticket). `REVIEW_STEP_COPY` exported from `CreateProfileWizard.tsx`; `<ReviewSection>` file-local primitive added; `renderReviewStep` refactored into five named sections; `hasAnyHealth` derivation added; mojibake `Â·` middle-dot fixed via `REVIEW_STEP_COPY.separators.*`; Title-Case label drift normalised to sentence case; `\u2014` and `Not provided` empty-state literals retired in favour of `Not added` / hide-the-row. |
| 2026-04-17 | PD-843 | This ADR authored. Six ADRs captured (audit-not-greenfield, five-section AC ordering, empty-state normalisation, sentence-case label rule, two-surface release-readiness echo, Health-skipped-section policy). Component README extended with a new "Profile Review Screen" section; Jira breadcrumb updated. Cross-device QA plan (PD-844) pending. |
| 2026-04-17 | PD-844 | Cross-device QA plan authored — `docs/qa/pd-844-profile-review-screen-cross-device-test.md`. 16 scenarios; eight-shape profile-input matrix (Appendix B) reproduced as the test-of-record with shapes **E** / **H** flagged as load-bearing *Release readiness*-suppression probes, shapes **A** / **C** / **D** flagged as *Health basics*-skipped-line probes, and shapes **D** / **G** flagged as two-surface release-readiness echo parity probes. Banned-strings regression sweep (`\u2014` standing alone, `Not provided`, `Empty`, `(empty)`, `null`, `--`, `Â·`) included as a finite mechanical check. Accessibility checklist cross-device-verification item flipped to done. |
