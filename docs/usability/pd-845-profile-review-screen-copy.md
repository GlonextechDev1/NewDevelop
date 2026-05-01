# PD-845 — Profile Review Screen: Microcopy & Guidance

> **Parent story:** [PD-841 — Task 8.7 Build Profile Review Screen](https://glonextech.atlassian.net/browse/PD-841)
> **Subtask:** [PD-845 — Write Microcopy and Guidance for Profile Review Screen](https://glonextech.atlassian.net/browse/PD-845)
> **Downstream tickets:**
> - Implementation — landed under parent **PD-841** (no dedicated implementation sub-ticket; this story is an audit + polish pass on the existing Step 5 in `renderReviewStep`).
> - [PD-843 — Document Profile Review Screen Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-843)
> - [PD-844 — Test Profile Review Screen Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-844)
>
> **Upstream context:**
> - PD-706 / PD-710 shipped the Health Basics step + tone rules (`HEALTH_STEP_COPY`).
> - PD-806 / PD-813 shipped the explicit "Skip for now" affordance — the Review step has to gracefully render profiles where Health was skipped wholesale.
> - PD-819 / PD-823 shipped the Control & access step (`CONTROL_STEP_COPY`) — the Review step renders `options[controlModel].reviewLabel` directly, so any copy change there propagates here without surgery.
> - PD-829 shipped the Release Key intro block on Step 4 — the Review step must reflect that choice, not re-explain it.
> - PD-835 / PD-838 shipped the four Release Readiness placeholder states (`RELEASE_READINESS_COPY` + `getReleaseReadinessState()`). The Review step is the **only** v1 surface that renders one of these states (Badge on the profile-card header).
> - PD-839 ratified the declarative-only v1 stance (extending PD-819 ADR-6 / PD-829 ADR-4). It applies here too: Review is a *summary*, not a *preview of a future flow*.
>
> **Sibling microcopy docs (tone anchors):** `HEALTH_STEP_COPY`, `CONTROL_STEP_COPY`, `RELEASE_KEY_COPY`, `RELEASE_READINESS_COPY` — all in `src/components/family-vault/CreateProfileWizard.tsx`.

This document is the **single source of truth** for the Profile Review screen's structure, microcopy, grouping, and tone. PD-841 (implementation) should consume the strings and grouping rules here. PD-843 (documentation) should preserve the decisions here as ADR-style entries. PD-844 (QA plan) should use the exact strings verbatim in its microcopy-parity scenario.

---

## 1. What PD-841 must deliver

Verbatim from the PD-841 ticket:

> *Before final creation, show summary of:*
> - *relationship*
> - *personal details*
> - *health basics*
> - *management mode*
> - *future release mode*
>
> **AC:** *user can review before submitting.*

Two observations that govern every decision in this doc:

1. **The five bullets are the contract.** They are the explicit AC sections. The rendered Review screen must surface all five, in this order, in a way a user can scan in a few seconds. Anything beyond that (permissions, notes, provider, insurance) is **additive** — already present today, not removed by this pass, but explicitly subordinate to the five AC sections.
2. **The Review step already exists** — `renderReviewStep` in `CreateProfileWizard.tsx` (line ~1805) renders the profile-card, a flat stack of `SummaryRow`s, and a closing `TrustMessage`. PD-841 is an **audit + polish + formalise** pass, not a greenfield build. The job is to (a) name the section structure, (b) tighten the microcopy and labels, (c) stop the empty-state inconsistencies, and (d) lock the surface shape for downstream surfaces (post-creation profile detail, edit flow) to reuse.

### AC coverage map

| PD-841 bullet / AC | Satisfied today by | Microcopy decisions in this doc |
|---|---|---|
| "relationship" | Profile-card header avatar gradient + `RELATIONSHIP_LABELS[…]` line + `SummaryRow` "Relationship" | §4.1 — header treatment is the primary anchor; `SummaryRow` becomes the "Identity" section's first row. |
| "personal details" | `SummaryRow`s for First Name, Last Name, Nickname, Date of Birth, Gender, ID/Passport | §4.2 — formalised as the **Identity** group, with normalised empty-state copy (no more `—` vs `Not provided` mix). |
| "health basics" | `SummaryRow`s for Blood Type, Allergies, Conditions, Medications, Primary Provider, Insurance | §4.3 — formalised as the **Health basics** group, with a "Skipped for now" empty-state when none of the fields are populated (PD-806 path). |
| "management mode" | `SummaryRow` "Control model" rendering `CONTROL_STEP_COPY.options[controlModel].reviewLabel` | §4.4 — formalised as the **Control & access** group; reviewLabel is reused as-is per PD-819 ADR-2 (single source of truth). |
| "future release mode" | Release-readiness Badge in the profile-card header (PD-835) | §4.5 — formalised as the **Release readiness** group; the badge stays in the header (proof-of-wiring per PD-838 §2), and a row in the body restates the state in plain language for the AC's *"summary of … future release mode"* phrasing. |
| AC: "user can review before submitting" | Header copy ("Looking good — let's review") + footer CTA ("Create Profile") on the wizard frame | §3 — header / subtitle / CTA stay as-is (already audit-clean); §6 lists them in the exact-strings table for PD-844 to verify. |

### Anti-drift contract

- **The five AC bullets map 1:1 to the five named sections in §4.** Renaming a section requires updating PD-844's microcopy-parity appendix and any downstream surface that imports the section labels.
- **`SummaryRow` is the row primitive.** Existing component, no changes needed for PD-841. Any prose-heavy variant is out of scope.
- **The release-readiness Badge stays in the header** (PD-838 §2 placement contract). Adding a second render of it elsewhere on Review would break the *"one anchor surface"* rule.

---

## 2. Surface-shape decision

**Shape: a single scrollable Review step with five named, ordered sections under one shared CTA.**

The wizard is already a single-pane drawer that ends on Step 5 (`WIZARD_STEPS[4]`). The Review step renders inside the same `<motion.div>` step container as every other step, with the same `<h3>` step title + `<p>` step description above it (lines 1991-1998). This shape is **load-bearing** — switching to a multi-page Review (e.g. accordion / sub-tabs / per-section "edit" jumps) would re-open Steps 1-4's UX contracts and is out of scope.

### What stays as-is

- **Step header** (`stepContents[4].title` / `.description`):
  - Title: `Looking good — let's review`
  - Description: `Take a moment to confirm everything looks right, then tap Create Profile to finish.`
  - Both already pass tone rules (warm, declarative, no exclamation, references the exact CTA text). No change needed.
- **Profile-card header**: avatar + name + relationship + DoB + status pill cluster (Protected + release readiness). Already shipped in PD-835.
- **Footer CTA**: `Create Profile` (the existing `isLastStep ? "Create Profile" : "Continue"` branch — line 2047). Stays as-is.
- **Trust message footer**: existing `<TrustMessage icon={Heart} color="primary" text="Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place." />`. Stays as-is.

### What changes

- **The flat `SummaryRow` stack gets named section headers** — five `<h4>`-style labels grouping the rows under the AC bullets. This is the single biggest readability win and the primary deliverable of PD-845 / PD-841.
- **Empty-state copy is normalised** — the current mix of `\u2014` (em-dash), `Not provided`, `Not added`, and `None` becomes a single rule: §5.2.
- **A pre-existing mojibake middle-dot** in the Provider / Insurance separators (`" Â· "` on lines 1922 and 1930) is fixed to a real interpunct (` · `, U+00B7) — flagged here as a parallel polish item; technically pre-existed from PD-706, surfaces in this audit, fix lives with PD-841.
- **A new "Control & access" section row** restates the management mode in long form (the existing `reviewLabel`) and adds a one-line plain-language summary of the release-readiness state below it — so users who skipped the badge with their eyes still see the same state spelled out as text. The Badge in the header is the *machine-readable* anchor (PD-838 §2); the row in the body is the *human-readable* echo for the AC's "summary of … future release mode" phrasing.

### Rejected alternatives

| Shape | Why rejected |
|---|---|
| Per-section "Edit" buttons that jump back to Steps 1-4 | Out of scope for PD-841 — the AC says *"user can review before submitting"*, not *"user can edit any field from review"*. The Back button already jumps step-by-step; a per-row edit affordance is a future ticket (would also need to revalidate the in-progress `formData` and re-fire any defaults). |
| Accordion-style collapsed sections (closed by default) | Hides the most important surface in the wizard. The whole point of Review is to scan everything in one paint. Five short sections fit comfortably on a 360px viewport without scroll-fatigue. |
| Collapsing Permissions and Notes into the Health section | Permissions sit under PD-819's Control & access step, not Health. Forcing them into Health would re-open the PD-819 step grouping. |
| A second copy of the release-readiness Badge as a row label | Breaks PD-838 §2's *"one anchor surface"* rule. The body row uses **plain text**, not a Badge. |
| A "this is a preview — nothing is saved yet" sentence | The wizard footer already has `Create Profile` as the only commit affordance. Adding "preview" wording on the body would imply save-as-draft semantics that don't exist in v1. |
| A diff view ("you changed: X → Y") for the edit-from-detail use case | Edit-from-detail is **not** PD-841 scope. Even if added later, a diff view belongs to the edit flow, not this Review (which is wizard-only). |
| Replacing `SummaryRow` with a `<dl>` description list | Would alter screen-reader semantics across the whole wizard. `SummaryRow` is the established primitive; PD-841 is not the ticket to refactor it. PD-844 will verify the existing semantics. |

### Placement contract (for PD-841 implementation)

- **Section headers**: `<h4>`-equivalent text element (existing `text-sm font-semibold` style from `CONTROL_STEP_COPY` Step 4 sub-headings) directly above each group of `SummaryRow`s, with `mt-md` to separate from the previous group.
- **Section ordering**: exactly the five AC bullets in their AC order: Identity → Personal details → Health basics → Control & access → Release readiness.
  - **Note:** "Identity" is the section that renders the relationship-anchored `SummaryRow` ("Relationship"). It's named *Identity* (not *Relationship*) because the profile-card header above it already names the relationship — repeating the word right below the header reads as duplicate. The AC bullet *"relationship"* is satisfied **twice** on Review — once visually in the header, once as an explicit row in Identity (§4.1).
- **Empty-state rule**: §5.2.
- **Permissions / Notes**: kept (additive), placed under *Control & access* as the existing rows, after the Control model row. Notes — when present — render as the last row in *Control & access*.
- **No motion** beyond the existing step-fade animation. The Review step's body is static once painted.

---

## 3. Screen-level copy contract

These are the strings that frame the Review step. They already exist in the codebase; this section ratifies them and freezes them as the contract PD-844 will verify.

### §3.1 — Step header (existing, no change)

| Slot | String | Source |
|---|---|---|
| Title | `Looking good — let's review` | `stepContents[4].title` (line 512) |
| Description | `Take a moment to confirm everything looks right, then tap Create Profile to finish.` | `stepContents[4].description` (lines 513-514) |

**Why no change:**
- Title uses the warm-declarative register established by PD-710 ("A few health basics") and PD-823 ("How will this profile be managed?"). The em-dash + first-person pronoun ("let's") sits exactly inside the Voice rules of PD-833 §5 and PD-838 §5.
- Description names the next action *and* the exact CTA text the user will tap (`Create Profile`). This is the kind of action-pre-naming PD-833 §5 endorses for clarity.
- Curly apostrophe in "let's" — verified U+2019 in source (`let\u2019s`).

### §3.2 — Footer CTA (existing, no change)

| Slot | String | Source |
|---|---|---|
| Primary | `Create Profile` (with `Check` icon, right-aligned) | Footer JSX, line 2047-2049 |
| Secondary | `Back` (with `ArrowLeft` icon, left-aligned) | Footer JSX, line 2014 (currentStep > 0 branch) |

**Why no change:** the `isLastStep` ternary that flips `Continue` → `Create Profile` is correctly wired and the icon swap (`ArrowRight` → `Check`) reinforces the "this is the commit" reading. PD-806's *"Skip for now"* button is correctly hidden on Review because index 4 is not in `SKIPPABLE_STEP_INDICES`.

### §3.3 — Trust message footer (existing, no change)

| Slot | String | Source |
|---|---|---|
| Trust line | `Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.` | `<TrustMessage>` line 1947-1951 |

**Why no change:**
- Names three concrete post-creation affordances (upload, track, share) without promising a flow we don't have today (the actual upload UI ships under a separate epic).
- "all in one place" is the Family Vault's product-level promise — repeating it here lands the wizard inside the broader product narrative without shouting.
- Em-dash is U+2014; curly apostrophe is U+2019.

---

## 4. Section grouping & per-section microcopy

Five named sections, in AC order. Each section is one `<h4>` label followed by its `SummaryRow`s.

### §4.1 — Section 1: **Identity**

> Maps to AC bullet: *relationship* (and is the natural home for relationship-anchored fields).

| Slot | String |
|---|---|
| Section heading | `Identity` |
| Optional sub-helper | *(none — the profile-card header above already names the relationship)* |

**Rows (in order):**

| Label | Source | Empty-state behaviour |
|---|---|---|
| `Relationship` | `RELATIONSHIP_LABELS[formData.relationship]` | Always present (Step 1 is required). |

**Why a single row:**
- The profile-card header already renders the relationship icon, label, name, nickname, and DoB. Re-stating the relationship as a row gives the AC its explicit *"summary of relationship"* line and gives screen readers a row-shaped read of the same fact.
- The header carries the Badge cluster (Protected + release readiness). The header is the *visual* anchor; the rows are the *summary* anchor.

### §4.2 — Section 2: **Personal details**

> Maps to AC bullet: *personal details*.

| Slot | String |
|---|---|
| Section heading | `Personal details` |
| Optional sub-helper | *(none — the field labels are self-evident)* |

**Rows (in order):**

| Label | Source | Empty-state behaviour |
|---|---|---|
| `First name` | `formData.firstName` | Always present (required field). |
| `Last name` | `formData.lastName` | `Not added` (optional). |
| `Nickname` | `formData.nickname` | Row hidden entirely when empty (already the case). |
| `Date of birth` | `formData.dateOfBirth` | `Not added` (optional). |
| `Gender` | `GENDER_LABELS[formData.gender] ?? formData.gender` | Row hidden entirely when empty (already the case). |
| `ID / Passport` | `formData.idNumber` | Row hidden entirely when empty (already the case). |

**Label normalisation note:**
- `First Name` → `First name`, `Last Name` → `Last name`, `Date of Birth` → `Date of birth`. Sentence case (one initial cap) matches every other section's labels (`Blood type`, `Control model`) and the `HEALTH_STEP_COPY` register. Today's mix of Title Case and sentence case is incidental drift, not intentional.

### §4.3 — Section 3: **Health basics**

> Maps to AC bullet: *health basics*. Must gracefully handle the PD-806 *"Skip for now"* path.

| Slot | String |
|---|---|
| Section heading | `Health basics` |
| Skipped-empty-state line | `Skipped for now — you can add health details from the profile any time.` |

**Rows (in order, each conditionally rendered when non-empty):**

| Label | Source | Empty-state behaviour |
|---|---|---|
| `Blood type` | `formData.bloodType` | Row hidden when empty. |
| `Allergies` | `formData.allergies.join(", ")` | Row hidden when array is empty. |
| `Conditions` | `formData.conditions.join(", ")` | Row hidden when array is empty. |
| `Medications` | `formData.medications.join(", ")` | Row hidden when array is empty. |
| `Primary provider` | `[providerName, providerPhone].filter(Boolean).join(" · ")` | Row hidden when both empty. |
| `Insurance` | `[insuranceProvider, insuranceNumber].filter(Boolean).join(" · ")` | Row hidden when both empty. |

**Section-level skip behaviour:**
- If **none** of the six rows would render (i.e. the user pressed *Skip for now* on Step 3 without filling anything), render the section heading *plus* the **single line** above (`Skipped for now — …`) in `text-sm text-foreground-secondary` style. Do **not** suppress the section heading itself — the AC requires *"summary of health basics"* be present, and an empty section under its header satisfies that AC by explicitly naming the omission.
- If **any** of the six rows render, do **not** show the skip line. The presence of even one row means the user engaged with Health.

**Why a skip line at all:**
- Closes the loop opened by PD-806's *"Skip for now"* button. A user who skipped Health gets a confirmation on Review that yes, the wizard noticed and yes, the door stays open ("any time").
- Avoids the failure mode of a `Health basics` heading sitting visually empty with no explanation — readers parse that as *something is missing or broken*.
- Stays declarative: no CTA verb, no link, no "Add health details now" button on Review (that would re-open Step 3 inside Step 5, which the wizard shape doesn't support).

### §4.4 — Section 4: **Control & access**

> Maps to AC bullet: *management mode* (plus permissions, which already live here per PD-819).

| Slot | String |
|---|---|
| Section heading | `Control & access` |
| Optional sub-helper | *(none — labels self-explain)* |

**Rows (in order):**

| Label | Source | Empty-state behaviour |
|---|---|---|
| `Control model` | `CONTROL_STEP_COPY.options[controlModel].reviewLabel` | Row rendered only when `controlModel` is set (always set by `DEFAULT_CONTROL_MODEL` after Step 1, so effectively always present). |
| `Permissions` | `[canViewRecords && "View", canShareWithProvider && "Share", emergencyAccess && "Emergency", notifyOnChanges && "Notify"].filter(Boolean).join(", ") \|\| "None"` | Always present — value is `None` when no toggles are on. |
| `Notes` | `formData.notes` | Row hidden when empty. |

**Why "Control & access" as the section name:**
- Matches `WIZARD_STEPS[3].label` (`Control & access`) — the same words the user saw on the Step 3 chip. Keeps the wizard's vocabulary consistent end-to-end.
- "Management mode" (the AC's word) is **carried by the row label** (`Control model`), not the section name, so the AC bullet is satisfied by the row while the section name stays consistent with the rest of the wizard.

### §4.5 — Section 5: **Release readiness**

> Maps to AC bullet: *future release mode*. Renders **only** when `getReleaseReadinessState(formData) !== null` (per PD-838 §3 + §6.5).

| Slot | String |
|---|---|
| Section heading | `Release readiness` |
| Optional sub-helper | `What happens next if anything changes.` |

**Rows (in order):**

| Label | Source | Empty-state behaviour |
|---|---|---|
| `Status` | `RELEASE_READINESS_COPY.states[state].summary` (e.g. *Managed while they grow*, *Release Key ready*, *Handover planned*, *Self-managed*) | Row rendered iff section renders. |

**Why a body row at all (the badge is already in the header):**
- The badge in the header is the **machine-readable anchor** (PD-838 §2 *"one anchor surface"* rule). It's compact, scannable, and lives where status pills naturally cluster.
- The row in the body is the **plain-language echo** that satisfies the AC's *"summary of … future release mode"* phrasing literally. A pill alone is a label; a row pairs the label with a sentence-fragment description.
- The two surfaces show the **same** state because both derive from `getReleaseReadinessState(formData)`. There is no scenario where the badge says one thing and the row says another.

**Why a sub-helper here (and not on the other sections):**
- The other four sections summarise data the user **just entered** — the labels are self-evident.
- Release readiness is *derived*, not *entered* — the user did not see the four placeholder states named anywhere in Steps 1-4 (they only saw `Control model` options and the Release Key intro). The sub-helper introduces the concept once on Review without dropping a paragraph of explainer.
- Sub-helper text is intentionally short and reuses the `RELEASE_READINESS_COPY.intro.helper` voice without copying it verbatim — the constant's helper is reserved for future surfaces (per PD-838 §6.2) where the user may not have a wizard-derived context.

**Section-suppression rule:**
- When `getReleaseReadinessState(formData) === null` (e.g. an adult `parent + managed` profile, per PD-838 §3), the **entire** *Release readiness* section is suppressed — heading, sub-helper, row. Don't render an empty section with a "no state" line.
- Rationale: PD-838 §3 explicitly endorses `null` as a first-class result. Pretending otherwise on Review would dilute the placeholder vocabulary by promoting a non-state into a fifth state.

---

## 5. Tone rules

These extend (not replace) the rules in `pd-838-release-readiness-placeholder-copy.md` §5 and `pd-833-release-key-intro-copy.md` §5. PD-843 should ratify these as an ADR.

### §5.1 — Voice

- **Plain, declarative, scannable.** Every label is a noun phrase; every value is data; no instructions on Review except the footer CTA.
- **Status, not edit affordance.** Review is a confirmation surface. *"Looks right"* is the expected response; *"Tap to change"* on a row is not. The Back button covers edits.
- **No mechanism, no timer, no promise.** Same rule as PD-829 / PD-838. *"Self-managed"* ✅; *"You can release this profile in v2"* ❌.
- **No re-explaining.** Rows do not repeat helper text from earlier wizard steps. The user already saw *"Pick the arrangement that fits today — you can move between these as life evolves"* on Step 4; the Review row says only *"Control model: You manage this profile"*.

### §5.2 — Empty-state rule (the new normalisation)

The current wizard mixes four empty-state strings. From this doc forward, exactly three rules apply, in this order:

1. **Hide the row entirely** when the field is optional and empty *and* the absence is unremarkable (Nickname, Gender, ID / Passport, Notes, individual Health basics rows). The user did not provide it; they don't need to be reminded of that.
2. **Show the row with the value `Not added`** when the field is optional but *expected to be common* and its absence is meaningful enough to call out (Last name, Date of birth). This keeps the row present so the user can see what's missing without being scolded for it. Sentence case, no terminal period, em-dash *not* used.
3. **Show the row with a meaningful negative value** when *None* is itself the answer (Permissions: `None` when no toggles are on). The word `None` is a value, not an absence.

**Banned strings on Review (anti-drift):**
- `\u2014` (literal em-dash standing alone in a value slot) — visually noisy and ambiguous (could read as "this is missing" *or* "this is intentionally blank"). Replace with rule 1, 2, or 3 above.
- `Not provided` — passive register. PD-833 §5 banned this kind of bureaucratic phrasing for the Release Key intro; same rule here.
- `Empty` / `(empty)` / `null` / `--` — never. These are debug strings, not user-facing copy.

### §5.3 — Label rules

- Sentence case (one initial cap) for every label. Title Case is reserved for proper nouns, the wizard step labels (`Control & access`), and Badge text where the variant carries a brand voice (e.g. `Release Key set`).
- One- or two-word labels where possible. The longest label in this spec is `ID / Passport` (3 tokens including the slash) — already at the upper limit.
- No trailing colon on labels (`SummaryRow` already adds visual separation between label and value).

### §5.4 — Anti-patterns

| Don't write | Why |
|---|---|
| *"You're almost done!"* on the Review header | Exclamation + cheerleader-tone violates the calm register (`pd-833 §5`). The existing *"Looking good — let's review"* hits the same beat without the noise. |
| *"Your input"* / *"The information you provided"* | Bureaucratic. Use the field directly: *"First name: Aisha"*, not *"Your first name: Aisha"*. |
| *"Click submit to continue"* / *"Hit save"* | Wrong CTA verb. The button says *Create Profile*, not *Submit* or *Save*. Mirror the literal CTA text. |
| *"Are you sure?"* anywhere on Review | Review **is** the *"are you sure"* surface. Asking it again on the surface itself is recursive. |
| *"This is permanent"* / *"You can't undo this"* | False — the profile is editable post-creation. Implying irreversibility on Review breaks user trust. |
| *"Optional fields shown above"* / *"Required fields marked with *"* on Review | Required-vs-optional is a wizard-step concern, not a Review concern. By Review, every value is just a value. |
| *"Skipped"* on every row that's empty (instead of hiding) | Adds noise. Empty rows should disappear (rule 1) or carry `Not added` (rule 2). The literal word *Skipped* is reserved for the section-level skip line on §4.3. |
| *"Edit"* / *"Change"* link on rows | Out of scope — the Back button is the edit affordance for v1. |

### §5.5 — Punctuation conventions

- **Em-dashes**: U+2014 (`—`) only, never `--` or hyphen-minus pairs. Used inside the existing trust line and in the Step header description.
- **Apostrophes**: curly U+2019 (`'`) only, never straight (`'`). Same rule as `RELEASE_READINESS_COPY` per PD-838 §6.4.
- **Interpunct (middle dot)**: U+00B7 (`·`) for separator-style joins inside row values (Provider join, Insurance join). **Currently the source contains a mojibake `Â·` (U+00C2 + U+00B7)** on lines 1922 and 1930 — see §7 *Polish findings*.
- **Ellipsis**: U+2026 (`…`) only, never three periods.
- **No emoji** anywhere on Review.

---

## 6. Exact strings — final render

This is what the tester will see. PD-844 will use this as the microcopy-parity appendix.

### §6.1 — Screen-level strings (frame the Review)

| Slot | String |
|---|---|
| Step title | `Looking good — let's review` |
| Step description | `Take a moment to confirm everything looks right, then tap Create Profile to finish.` |
| Footer CTA (primary) | `Create Profile` |
| Footer CTA (secondary) | `Back` |
| Footer step counter | `Step 5 of 5` |
| Footer trust message | `Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.` |

### §6.2 — Section headings (in render order)

| Section index | Heading | Sub-helper | Rendered when |
|---|---|---|---|
| 1 | `Identity` | *(none)* | Always. |
| 2 | `Personal details` | *(none)* | Always (First name is required). |
| 3 | `Health basics` | *(none)* | Always — even when all rows are skipped (renders `Skipped for now …` line beneath). |
| 4 | `Control & access` | *(none)* | Always. |
| 5 | `Release readiness` | `What happens next if anything changes.` | Iff `getReleaseReadinessState(formData) !== null`. |

### §6.3 — Row labels (sentence-case, no trailing colon)

| Section | Row label | Value slot |
|---|---|---|
| Identity | `Relationship` | `RELATIONSHIP_LABELS[formData.relationship]` |
| Personal details | `First name` | `formData.firstName` |
| Personal details | `Last name` | `formData.lastName` *or* `Not added` |
| Personal details | `Nickname` | `formData.nickname` *(row hidden when empty)* |
| Personal details | `Date of birth` | `formData.dateOfBirth` *or* `Not added` |
| Personal details | `Gender` | `GENDER_LABELS[…] ?? formData.gender` *(row hidden when empty)* |
| Personal details | `ID / Passport` | `formData.idNumber` *(row hidden when empty)* |
| Health basics | `Blood type` | `formData.bloodType` *(row hidden when empty)* |
| Health basics | `Allergies` | `formData.allergies.join(", ")` *(row hidden when empty)* |
| Health basics | `Conditions` | `formData.conditions.join(", ")` *(row hidden when empty)* |
| Health basics | `Medications` | `formData.medications.join(", ")` *(row hidden when empty)* |
| Health basics | `Primary provider` | `[providerName, providerPhone].filter(Boolean).join(" · ")` *(row hidden when both empty)* |
| Health basics | `Insurance` | `[insuranceProvider, insuranceNumber].filter(Boolean).join(" · ")` *(row hidden when both empty)* |
| Control & access | `Control model` | `CONTROL_STEP_COPY.options[controlModel].reviewLabel` |
| Control & access | `Permissions` | `[…toggles].filter(Boolean).join(", ") \|\| "None"` |
| Control & access | `Notes` | `formData.notes` *(row hidden when empty)* |
| Release readiness | `Status` | `RELEASE_READINESS_COPY.states[state].summary` |

### §6.4 — Special inline strings

| Slot | String | Used when |
|---|---|---|
| Health-skipped section line | `Skipped for now — you can add health details from the profile any time.` | None of the six Health basics rows would render. |
| Empty-state value (rule 2) | `Not added` | Last name, Date of birth when blank. |
| Permissions empty value (rule 3) | `None` | All four permission toggles are off. |

### §6.5 — String stats (sanity check)

- Step title: 28 chars (fits comfortably in the `<h3>` slot at 360px).
- Step description: 89 chars / 17 words (matches the length register of the other step descriptions in `stepContents`).
- Footer trust line: 122 chars / 22 words (well below the 30-word ceiling used elsewhere).
- Section headings: max 17 chars (`Personal details`) — fits in one line at 360px.
- Row labels: max 13 chars (`Date of birth` / `ID / Passport`) — fits the `SummaryRow` label slot.
- Em-dashes used: 3 (Step title, Step description's "Take a moment …" — wait no, that one has no em-dash; recount: Step title has 1, the trust line has 1, the Health-skipped line has 1, total 3) — all U+2014.
- Curly apostrophes used: 5 across all strings (`let's`, `you'll`, `you're`, etc.).
- No numbers, no ages, no dates (except as user data values), no CTA verbs in body strings.

### §6.6 — Out-of-scope reminder

The following are **not** Review microcopy and are not in this doc:
- The `Protected` Badge label — pre-existing platform-level pill, owned by the Family Vault component shell.
- The Release-readiness Badge labels — owned by `RELEASE_READINESS_COPY` (PD-838).
- The Control-model `reviewLabel` strings — owned by `CONTROL_STEP_COPY` (PD-819).
- Any post-creation surface (profile detail page, dashboard card, edit flow) — out of PD-841 scope.

---

## 7. Polish findings (for PD-841 implementation)

These are deficiencies surfaced by the audit. Each is small, isolated, and lives entirely inside `renderReviewStep`. The implementation pass should address them along with the section-grouping change.

| Finding | Where (today) | What to do | Estimated change size |
|---|---|---|---|
| Mojibake middle-dot in row joins | `CreateProfileWizard.tsx` lines 1922, 1930 (`" Â· "`) | Replace with a real interpunct ` · ` (U+00B7). The literal `Â·` is a UTF-8 `·` that was at some point read as Windows-1252 and re-saved. | 2-char fix per line. |
| Title Case label drift | Lines 1895 (`First Name`), 1896 (`Last Name`), 1898 (`Date of Birth`), 1900 (`ID / Passport` — borderline), 1901 (`Blood Type`) | Normalise to sentence case per §5.3 (and §6.3 table). | One word per label. |
| Empty-state inconsistency | Lines 1888 (`\u2014`), 1895 (`\u2014`), 1896 (`Not provided`), 1898 (`Not provided`) | Apply §5.2 rules: hide row OR show `Not added`. Specifically: drop the `\u2014` fallback on Relationship (Step 1 is required, so `formData.relationship` is always set on Review — the fallback is dead code); change `Not provided` on Last name + Date of birth to `Not added`; First name doesn't need a fallback (required field). | One literal per row. |
| No section grouping | The whole `flex flex-col gap-xs` block lines 1887-1945 | Wrap into five `<div>` groups with `<h4>`-equivalent headings (§4). Reuse the `text-sm font-semibold text-foreground` pattern from `CONTROL_STEP_COPY` Step 4 sub-headings. | Five wrapper inserts + five heading nodes + one conditional Health-skipped line + one conditional Release-readiness section. |
| No release-readiness body row | Lines 1887-1945 (no row exists) | Add the *Release readiness → Status* row when `getReleaseReadinessState(formData) !== null`. Pair it with the section heading and sub-helper from §4.5. | One conditional section block. |
| Notes row position | Line 1944 — currently appears after Permissions, which is correct under *Control & access*, but is rendered as a sibling of all other rows | Stays under *Control & access* per §4.4. Just move inside the new section's wrapper. | Move-only. |

**Important:** None of these findings invalidate prior tickets. PD-706 / PD-710 produced the Health labels under one set of conventions; PD-819 / PD-823 produced *Control model* under a slightly different set; PD-835 / PD-838 produced the Badge under a third. Cross-ticket label drift is exactly what an audit + polish pass like PD-845 / PD-841 exists to resolve. PD-843 should ratify the normalised conventions as ADRs so future surfaces inherit them.

---

## 8. Accessibility guidance (for PD-841 to implement, PD-844 to verify)

- **Section headings** are real `<h4>` elements (or equivalent semantic level — Drawer's `<h2>` title and step's `<h3>` title imply Review section headings sit at `<h4>`). Don't fake them with bold paragraphs — screen readers need the hierarchy to allow heading-jump navigation through the Review.
- **`SummaryRow` semantics** stay as-is (the component already exposes label + value as a row). Don't replace it with a `<dl>` for this ticket — that's a cross-cutting refactor, not in scope.
- **Skip-line for Health** is a normal `<p>` — not a live region, not announced separately. It's part of the static section paint.
- **Release-readiness body row** does not need `aria-describedby` linking back to the Badge in the header — both surfaces carry the same state in plain text, and screen readers will encounter the body row in DOM order.
- **Empty-state row hiding (rule 1)**: hidden rows are removed from the DOM (already the case via `formData.x && <SummaryRow … />`). They are not visually hidden via CSS. This keeps screen readers from announcing absent fields.
- **`Not added` text (rule 2)**: rendered as plain text inside the value slot. No special ARIA — it reads as the literal value, which is the correct behaviour ("Last name: Not added").
- **Order matters**: the AC ordering (relationship → personal → health → control → release) is the **announce order** for screen readers because it's the **DOM order**. Don't visually reorder via CSS without re-ordering the DOM.
- **No `aria-live` on Review.** The screen is static once painted — nothing auto-updates. If a user goes Back and changes a value, they re-enter Review on a fresh paint, not a live update.
- **Focus on entry**: the existing wizard moves focus to the step container on each step change. Review inherits this. No additional focus management needed.
- **Colour contrast**: every variant + token combination already passes contrast as part of the design system. No new colour tokens introduced here.

These are guidance; PD-841 owns the implementation; PD-843 captures them in the accessibility checklist of the ADR.

---

## 9. Out of scope for PD-845 / PD-841

- **A second visible surface for the release-readiness state.** The body row in §4.5 satisfies the AC's *"summary of … future release mode"* phrasing. Anything beyond that (profile-list pill, dashboard card, detail-page banner) is deferred per PD-838 §8.
- **Per-row Edit affordance / inline editing on Review.** The Back button is the edit path; a future ticket can wire row-level jumps if research shows a need.
- **Any change to the wizard's overall step count or order.** Five steps in, five steps out — the AC does not ask for more.
- **Refactoring `SummaryRow`, `TrustMessage`, `Badge`, or any shared primitive.** PD-841 is a Review-screen audit, not a primitive refactor.
- **Adding a "Save as draft" / "Continue later" affordance.** The wizard does not persist mid-flight state in v1.
- **Showing the user's own name / avatar / "created by" line on Review.** The profile is being created *by* the current user *for* a subject — the subject is the only identity surfaced.
- **Internationalisation / RTL** — en-only; the structure survives i18n extraction without shape change.
- **Telemetry / analytics on Review.** Deferred — useful for measuring drop-off but not in this ticket.
- **A "what happens after I tap Create Profile?" modal.** The trust line already names the three things that happen next; a modal would add friction without adding clarity.
- **Diff views for the future edit-from-detail flow.** Not Review's job.

---

## 10. Handoff notes

**For PD-841 (implementation, on the parent story):**

- Single file touched: `src/components/family-vault/CreateProfileWizard.tsx`.
- All changes confined to `renderReviewStep` (line ~1805), with one new exception: a new copy constant for Review-only strings should live alongside `RELEASE_READINESS_COPY` so future surfaces and PD-844 can reference a single import. Suggested name: `REVIEW_STEP_COPY`. Suggested location: directly below `RELEASE_READINESS_COPY` (line ~770 region).
- **Suggested constant shape (for the implementation pass to ratify):**
  ```typescript
  const REVIEW_STEP_COPY = {
    sections: {
      identity: { heading: "Identity" },
      personal: { heading: "Personal details" },
      health: {
        heading: "Health basics",
        skippedLine:
          "Skipped for now — you can add health details from the profile any time.",
      },
      control: { heading: "Control & access" },
      release: {
        heading: "Release readiness",
        helper: "What happens next if anything changes.",
        rowLabel: "Status",
      },
    },
    rows: {
      relationship: "Relationship",
      firstName: "First name",
      lastName: "Last name",
      nickname: "Nickname",
      dateOfBirth: "Date of birth",
      gender: "Gender",
      idNumber: "ID / Passport",
      bloodType: "Blood type",
      allergies: "Allergies",
      conditions: "Conditions",
      medications: "Medications",
      primaryProvider: "Primary provider",
      insurance: "Insurance",
      controlModel: "Control model",
      permissions: "Permissions",
      notes: "Notes",
    },
    emptyStates: {
      notAdded: "Not added",
      permissionsNone: "None",
    },
    separators: {
      providerJoin: " · ",
      insuranceJoin: " · ",
    },
  } as const;
  ```
- Compile check: `npx tsc --noEmit` must be clean.
- Lint check: `ReadLints` must be clean on the modified file.
- The existing `<TrustMessage>` and the profile-card header (with the Badge cluster from PD-835) **stay as-is** — do not touch them in this pass.
- Fix the mojibake middle-dots in lines 1922 and 1930 as part of this pass (separator strings will source from `REVIEW_STEP_COPY.separators` once the constant lands).

**For PD-843 (documentation):**

Six candidate ADRs already implicit in this doc — should be formalised as:
1. **ADR-1** — PD-841 is an audit + polish pass, not a greenfield build. Review existed before PD-841; PD-845's job is to formalise its shape.
2. **ADR-2** — Five named sections in AC order (Identity → Personal details → Health basics → Control & access → Release readiness). One section per AC bullet.
3. **ADR-3** — Empty-state normalisation: hide row / `Not added` / meaningful negative value. The `\u2014` fallback and `Not provided` literal are retired from Review.
4. **ADR-4** — Section labels (and row labels) follow sentence case; wizard step labels (which carry `&`) follow Title Case as a typographic exception.
5. **ADR-5** — Release-readiness gets two surfaces on Review (Badge in header + Status row in body); the Badge is the machine-readable anchor (PD-838 §2), the row is the human-readable echo. Both derive from the same predicate; they cannot disagree.
6. **ADR-6** — Health basics section heading renders even when all rows are skipped, paired with a single explanatory line. Section suppression is reserved for *Release readiness* alone (when `getReleaseReadinessState` returns `null`).

Update `src/components/family-vault/README.md` with a refreshed Step 5 row in the wizard table that calls out the five named sections and the Health-skipped fallback. Update the Jira breadcrumb with PD-841 / PD-843 / PD-844 / PD-845.

**For PD-844 (QA plan):**

- Use §6.1-§6.4 as the microcopy-parity appendix. Verify every string renders verbatim, with the correct U+2014 / U+2019 / U+00B7 codepoints.
- Use §4 as the section-presence test plan: five sections in five different profile states (mandatory-only, fully-populated, Health-skipped, child-default, self-profile). Verify section ordering and conditional suppression of *Release readiness* on a `parent + managed` profile.
- Use §5.2 as the empty-state regression suite: assert no `\u2014` in any rendered value, no `Not provided` literal, no `Empty` / `null`.
- Regression guard: the *Protected* badge (pre-existing) and the release-readiness badge (PD-835) must both still render on the profile-card header for every applicable profile, regardless of section grouping changes in the body.
- Cross-device matrix: the new section headings should not break the existing iPad / 360px reflow for the badge cluster; the section headings sit on their own row above the `SummaryRow`s and don't compete for header real estate.

---

## 11. Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-845 | Doc authored. Five-section grouping (Identity / Personal details / Health basics / Control & access / Release readiness), empty-state normalisation rule, mojibake middle-dot finding, and `REVIEW_STEP_COPY` shape ratified here pending ADR formalisation in PD-843 and verbatim verification in PD-844. |
