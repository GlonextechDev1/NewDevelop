# PD-844 — Profile Review Screen Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-841 — Task 8.7 Build Profile Review Screen](https://glonextech.atlassian.net/browse/PD-841)
> **Subtask:** [PD-844 — Test Profile Review Screen Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-844)
> **Artefact under test:**
> - The Profile Review step (Step 5 of the Create Profile wizard) as rendered by `renderReviewStep` in `src/components/family-vault/CreateProfileWizard.tsx`.
> - Driving constants: `REVIEW_STEP_COPY` (single source of truth for every Review-step string), the file-local `<ReviewSection>` heading primitive, and the `hasAnyHealth` derivation that gates the *Health basics* skipped-state line.
> - Composed-from constants: `CONTROL_STEP_COPY.options[controlModel].reviewLabel` (drives the *Control model* row value) and `RELEASE_READINESS_COPY.states[state].badge` / `.summary` (drive the two-surface release-readiness echo). PD-844 verifies the **composition shape**, not the sub-constants — those were validated under PD-822 and PD-837 respectively.
> - Upstream surfaces: Step 1's `relationship` (PD-661), Step 2's identity fields (PD-677 / PD-682), Step 3's health fields and *Skip for now* path (PD-706 / PD-806), Step 4's `controlModel` selection and Permissions toggles (PD-819 / PD-823), and the pre-existing `Protected` + release-readiness pill cluster on the profile-card header (PD-819 era + PD-835).
>
> **Design & ADRs:** [`docs/architecture/pd-841-profile-review-screen-design.md`](../architecture/pd-841-profile-review-screen-design.md) — ADR-1 (audit-not-greenfield) · ADR-2 (five named sections in AC order) · ADR-3 (empty-state normalisation) · ADR-4 (sentence case + Title-Case carve-out) · ADR-5 (two-surface release-readiness echo) · ADR-6 (Health-skipped-section policy).
>
> **Microcopy & section grouping contract:** [`docs/usability/pd-845-profile-review-screen-copy.md`](../usability/pd-845-profile-review-screen-copy.md) — the single source of truth for every string, the section grouping, the empty-state contract, the §6 exact-strings table, and the §7 polish-findings catalogue. This plan's Appendix A mirrors the strings; Appendix B mirrors the section-presence × empty-input matrix. If this plan disagrees with the microcopy doc, the microcopy doc wins.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md), [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](./pd-834-release-key-intro-cross-device-test.md), [`docs/qa/pd-837-release-readiness-cross-device-test.md`](./pd-837-release-readiness-cross-device-test.md) — this doc follows the same shape, adapted for a multi-section confirmation surface that composes upstream constants.

---

## 1. Purpose

Validate that the Profile Review step is **structurally correct, microcopy-faithful, empty-state-disciplined, and accessibly navigable** across the device / browser / assistive-tech matrix — with particular attention to:

- **Section presence + AC ordering** (the test-of-record). The five sections must render in DOM order: *Identity* → *Personal details* → *Health basics* → *Control & access* → *Release readiness*. Each maps 1:1 to a PD-841 AC bullet. A wrong order or a missing section is Severity High.
- **Two load-bearing edge tests:** the *Health basics* section heading must render even when every health field is empty (replaced by the skipped-state line — ADR-6); the *Release readiness* section must suppress entirely when `getReleaseReadinessState(formData) === null` (heading + helper + row all absent — ADR-6 + PD-835 ADR-3). These are **the two empty-section edge cases** the design doc explicitly distinguishes.
- **Two-surface release-readiness echo** (ADR-5). When the predicate returns non-null, the release-readiness state must appear on **both** surfaces (header Badge + body *Status* row); when the predicate returns `null`, **neither** surface renders. The two surfaces cannot disagree at runtime.
- **Empty-state vocabulary** (ADR-3). Three rules only — hide-the-row / `Not added` / `None`. The **banned strings** (`\u2014` standing alone in a value slot, `Not provided`, `Empty`, `(empty)`, `null`, `--`) must not appear anywhere in Review's rendered output. This is a finite regression sweep PD-844 owns.
- **Sentence-case microcopy parity** (ADR-4). Every row label and section heading must match `REVIEW_STEP_COPY.*` verbatim. The pre-existing Title-Case labels (`First Name`, `Last Name`, `Date of Birth`, `Blood Type`, `Primary Provider`) must NOT appear on Review — they were normalised in this pass. The Title Case carve-out is `Control & access` only (because of the `&`).
- **Real interpunct U+00B7** in the Provider and Insurance joined values. The mojibake `Â·` (U+00C2 + U+00B7) that existed pre-PD-841 must not appear. Sourced from `REVIEW_STEP_COPY.separators.providerJoin` / `.insuranceJoin`.
- **Notes row placement.** *Notes* must be the **last** row inside *Control & access*, not floating above the section structure as it did pre-PD-841.
- **Heading hierarchy + screen-reader nav.** Drawer's `<h2>` → step's `<h3>` → section's `<h4>` headings must be real semantic elements (not bold paragraphs). VoiceOver / TalkBack / NVDA must offer heading-jump nav through the five sections in DOM order.
- **Pre-existing pill-cluster regression guard** (PD-819 era + PD-835). The header `Protected` pill plus the conditional release-readiness pill must continue to render exactly as PD-837 ratified — PD-841 must not have regressed PD-835's contract.
- **Re-render on back-navigate.** Changing a Step 1-4 value and returning to Review must update the affected sections deterministically — no stale rows, no stale section visibility.

This test is explicitly **about device and browser parity** of the **existing UX contract** as shipped under PD-841. It is **not** a redesign round — any new affordance the tester wants (per-row Edit, Save as draft, dashboard release-readiness echo, fifth section, accordion behaviour, inline edit) goes into a separate **"Design feedback"** tab per §7 and maps to an existing ADR. PD-841 ADR-1 chose audit-not-greenfield; ADR-2 pinned the five-section order; ADR-3 pinned the three-rule empty-state vocabulary; ADR-4 pinned sentence case; ADR-5 pinned the two-surface release-readiness echo; ADR-6 pinned the section-suppression split. Those are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| R1 | Five sections render in DOM order: *Identity* → *Personal details* → *Health basics* → *Control & access* → *Release readiness* (last is conditional — see R12) | `renderReviewStep` JSX; ADR-2 |
| R2 | Each section heading is a real `<h4>` element with text exactly matching `REVIEW_STEP_COPY.sections.{identity\|personal\|health\|control\|release}.heading` | `<ReviewSection>` primitive; ADR-2 |
| R3 | The screen-level header carries the exact text: `<h3>` reads `Looking good — let's review`; the description reads `Take a moment to confirm everything looks right, then tap Create Profile to finish.` (curly apostrophe in `let's`) | `WIZARD_STEPS[4]` / `STEP_CONTENT[4]`; PD-845 §3 |
| R4 | Every row label inside Review matches `REVIEW_STEP_COPY.rows.*` verbatim — sentence case throughout. Specifically: `First name`, `Last name`, `Date of birth`, `Blood type`, `Primary provider`. Old Title-Case forms (`First Name`, `Last Name`, `Date of Birth`, `Blood Type`, `Primary Provider`) must NOT appear | `<SummaryRow>` label slots; ADR-4 |
| R5 | The *Identity* section renders exactly one row: `Relationship`. Its value is the human-readable label of the relationship picked on Step 1 (e.g. `Mother`, `Child`, `Spouse / Partner`). The fallback to `Not added` is dead code (Step 1 is required) and must NOT fire on any reachable Review path | `RELATIONSHIPS` map; ADR-3 |
| R6 | The *Personal details* section renders `First name`, `Last name`, `Date of birth` always; renders `Nickname`, `Gender`, `ID / Passport` only when their respective field is non-empty (Rule 1 — hide-the-row). `First name`'s `Not added` fallback is dead code (required field) and must NOT fire | ADR-3 Rule 1 + Rule 2 |
| R7 | When `Last name` is empty, its row renders with value `Not added` (Rule 2). When `Date of birth` is empty, same treatment | `REVIEW_STEP_COPY.emptyStates.notAdded`; ADR-3 Rule 2 |
| R8 | The *Health basics* section heading **always renders**. When `hasAnyHealth === true`, the populated rows render (Blood type, Allergies, Conditions, Medications, Primary provider, Insurance — each individually conditional). When `hasAnyHealth === false`, the rows are absent and a single `<p>` renders the skipped-state line: `Skipped for now — you can add health details from the profile any time.` | `hasAnyHealth` derivation + `REVIEW_STEP_COPY.sections.health.skippedLine`; ADR-6 |
| R9 | When the *Primary provider* row renders with both `providerName` and `providerPhone` populated, the values are joined by ` · ` (real interpunct U+00B7, sourced from `REVIEW_STEP_COPY.separators.providerJoin`). The mojibake `Â·` (U+00C2 + U+00B7) must NOT appear. Same rule applies to the *Insurance* row's join | `REVIEW_STEP_COPY.separators.*`; PD-845 §7 polish finding |
| R10 | The *Control & access* section renders three rows in this order: `Control model` (always), `Permissions` (always — value is a comma-joined list of enabled toggles, or `None` when all toggles are off), `Notes` (only when `formData.notes` is non-empty). `Notes` must be the **last** row in this section, not anywhere else | ADR-2 (section ordering); PD-845 §4 |
| R11 | The *Control model* row's value matches `CONTROL_STEP_COPY.options[formData.controlModel].reviewLabel` exactly — one of `You manage this profile`, `You manage now, with a co-caregiver to add later`, `You manage now, they take over later`, `You manage now, ready to release later`. PD-844 verifies the composition; PD-822 owns the underlying constant | `CONTROL_STEP_COPY` |
| R12 | The *Release readiness* section renders **iff** `getReleaseReadinessState(formData) !== null`. When `null`, the entire section is absent from the DOM (heading + helper `<p>` + `Status` row all suppressed). When non-null, the section renders with: heading `Release readiness`, helper paragraph `What happens next if anything changes.`, and a single `Status` row whose value matches `RELEASE_READINESS_COPY.states[state].summary` exactly | `<ReviewSection>` conditional gating; ADR-6; PD-835 ADR-3 |
| R13 | **Two-surface release-readiness echo:** the header `<Badge>` (PD-835) and the body *Status* row are both gated on `getReleaseReadinessState(formData) !== null`. They both render or neither does. They cannot disagree at runtime — both pull from adjacent fields of `RELEASE_READINESS_COPY.states[state]` | ADR-5 |
| R14 | The Permissions row's value is a comma-joined list of **only the enabled** toggles, drawn from a fixed label set: `View records`, `Share with provider`, `Emergency access`, `Notify on changes`. When all four are off, the value is `None` (Rule 3). When all four are on, the value is the four labels joined by `, ` | `REVIEW_STEP_COPY.emptyStates.permissionsNone`; ADR-3 Rule 3 |
| R15 | **Banned-strings sweep:** the Review-step rendered output contains zero occurrences of: `\u2014` standing alone as a value, `Not provided`, `Empty`, `(empty)`, `null` (as a literal value), `--`, `Â·` (mojibake middle-dot). The em-dash character itself is **allowed** (it appears in the screen header `Looking good — let's review`, in the Health-skipped line `Skipped for now — you can…`, and in the trust message `securely share with caregivers — all in one place.`); the ban is on em-dash standing alone in a value slot | ADR-3 banned-strings list; PD-845 §5.2 |
| R16 | Every section is wrapped in a `<section>` with the `<h4>` heading rendered **before** its rows. DOM order matches announce order — screen readers encounter heading, then helper (if present), then rows | `<ReviewSection>` JSX shape; ADR-2; PD-841 a11y checklist |
| R17 | The pre-existing profile-card header (avatar + name + nickname + relationship + status-pill cluster: `Protected` and the conditional release-readiness Badge) renders **unchanged** by this pass. PD-837's contract is preserved end-to-end on Review | PD-819 / PD-835 regression guard |
| R18 | The closing `TrustMessage` reads: `Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.` (curly apostrophe in `you'll`, em-dash before `all in one place`) | PD-845 §3 + the existing `TrustMessage` call |
| R19 | The wizard footer on Review shows: Cancel/Back button (left) · `Step 5 of 5` indicator (centre) · `Create Profile` primary button (right). **No Skip button** appears on Review (Step 5 is not in `SKIPPABLE_STEP_INDICES`) | PD-806 regression guard |
| R20 | Re-render on back-navigate: changing any Step 1-4 value and returning to Review updates the affected sections deterministically — no stale rows, no stale heading visibility, no stale release-readiness state, no stale `Control model` row value | Pure-derivation contract (ADR-1 + PD-835 ADR-1) |
| R21 | Heading hierarchy: Drawer `<h2>` (`Create Profile`) → step `<h3>` (`Looking good — let's review`) → five `<h4>`s (one per section). All real semantic headings; no bold-paragraph fakes. Heading-jump nav (NVDA `H` key, VoiceOver rotor → headings, TalkBack reading-by-headings) walks all seven heading levels in DOM order | ADR-2 + a11y checklist |
| R22 | No `aria-live` on Review. The screen is static once painted — nothing auto-updates. If a user goes Back and changes a value, they re-enter Review on a fresh paint, not a live update | ADR-1 confirmation-surface stance + a11y checklist |
| R23 | `<ReviewSection>` is **file-local** to `CreateProfileWizard.tsx`. It does not appear in `@/components/ui` and does not have other consumers in v1. PD-844 doesn't fail on this directly, but a tester noticing a duplicate elsewhere is a finding | ADR-1 deferred-decisions table |

### PD-841 parent AC mapping

| PD-841 AC bullet | How this test validates it |
|---|---|
| *"summary of … relationship"* | S1 (section presence) + R1 (DOM order) — *Identity* section with `Relationship` row renders first. |
| *"summary of … personal details"* | S1 + R6 — *Personal details* section renders second; First name + Last name + Date of birth always; Nickname / Gender / ID / Passport conditionally. |
| *"summary of … health basics"* | S1 + S5 + R8 — *Health basics* section renders third; either populated rows or the skipped-state line. |
| *"summary of … management mode"* | S1 + R10 + R11 — *Control & access* section renders fourth; `Control model` row reads from `CONTROL_STEP_COPY.options[…].reviewLabel`. |
| *"summary of … future release mode"* | S1 + S6 + R12 + R13 — *Release readiness* section renders fifth (when state ≠ `null`); the body *Status* row mirrors the header Badge; both render or neither does. |
| *"user can review before submitting"* | S1 (whole-screen scan) + S15 (re-render on back-navigate) + R19 (footer Create Profile button is the submit affordance) — every populated and every skipped/empty field has a deterministic, scannable representation; the user can edit anything by tapping Back. |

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

> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-837): five `<h4>` headings + their helper paragraphs + their row stacks add up to a tall scroll on a 360px-wide profile card. The two empty-section edge cases (Health-skipped paragraph and Release-readiness section suppression) interact with vertical rhythm at this viewport — the wrong amount of negative space between sections reads as broken. Run S1 + S5 + S6 there first.

> **Why iPad portrait stays P0** (same rationale as PD-837): the profile-card header pill cluster (`Protected` + conditional release-readiness pill) is preserved verbatim from PD-835. Re-run S13 to confirm PD-841 didn't regress that contract.

### Assistive-tech matrix (smoke level — see S10 + S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The five-section structure on a 360px viewport:** the longest section heading (`Release readiness`, 17 chars) and the longest row label (`Primary provider`, 16 chars) both read comfortably at the rendered `text-sm font-semibold` size. The risk is *vertical rhythm*, not horizontal clipping — the gap between sections (`gap-2xs` inside `<ReviewSection>` plus the outer `gap-xs` between the wrapping flex items) must stay consistent across all five sections. Visual drift here is Severity Medium.
- **The two empty-section edge cases interact:** a profile that skipped Health AND has `getReleaseReadinessState() === null` will render Health's skipped-state line followed by *Control & access* with no *Release readiness* below. The visual rhythm there is *small-section + section + nothing-after* — verify the trust-message footer's spacing doesn't hug the *Control & access* section too tightly. Run S5 + S6 in the same session to catch this.
- **Banned-strings sweep is a finite, mechanical check:** PD-841 introduced the `Not added` and `None` strings; it retired `\u2014` (standing alone) and `Not provided`. PD-844's job is to confirm the retirement actually held across every reachable Review path. Use DevTools → Elements panel → search for the banned strings inside the Review-step DOM. Zero matches expected. A single match is Severity High (regression to pre-PD-841 vintage).
- **`<ReviewSection>` is file-local.** A tester poking around the codebase shouldn't find a `ReviewSection` import anywhere except `CreateProfileWizard.tsx`. If they do, it's been silently promoted (or copied) — log as a finding (likely Severity Medium; see ADR-1's deferred-decisions table for the "promotion is a separate decision" rule).
- **Sentence-case label drift on Step 2 vs. Review:** Step 2's form-field labels (`First Name`, `Last Name`, `Date of Birth`, `ID / Passport Number`) are intentionally **NOT** changed by PD-841 (out of scope per ADR-1). A tester comparing Step 2 to Review will see the case mismatch. Per ADR-4's deferred-decisions, this is not a PD-844 finding — it's a known transitional state owned by a future Step-2-focused ticket. Log as Design feedback only if the inconsistency reads as actively confusing on a real-device walkthrough.
- **Pre-existing `Â·` mojibakes in Step 3 placeholders (lines 286 / 299 of `CreateProfileWizard.tsx`):** these live in `HEALTH_STEP_COPY.fields.{primaryProvider,insurance}.{name,phone,provider,number}.placeholder` and are visible on Step 3 only. Per PD-845 §9 and PD-841 ADR's deferred-decisions table, these are explicitly out of PD-841 scope. PD-844 verifies the **Review-side** join separators are real interpunct — Step-3-side placeholders are not in the test set. Do not file the placeholder mojibakes here.
- **Re-render correctness on back-navigate:** a user who picks `child + releaseReady`, reaches Review (sees five sections including *Release readiness* with `Release Key ready` Status row), navigates back to Step 1, picks `parent`, advances through Step 4 (default resets to `managed` per `DEFAULT_CONTROL_MODEL.parent`), and re-enters Review must see the *Release readiness* section disappear entirely AND the *Control model* row update to `You manage this profile`. Both must happen on the same paint, no flicker, no stale state. Run S15 explicitly.
- **Heading-jump nav across the seven heading levels** (Drawer `h2` + step `h3` + five section `h4`s): on iOS VoiceOver, the rotor's *Headings* mode should list all seven. If any section heading is missing from the rotor, it's been authored as a styled `<div>` instead of a real `<h4>`. Severity High.
- **TalkBack DOM-order traversal across the section boundaries:** swiping right from the last row of *Personal details* should land on the *Health basics* heading (or its helper, then heading — depends on TalkBack version). If TalkBack jumps directly to the first health row, the section heading is being skipped — likely a focus-trap or a `tabindex="-1"` regression on the heading.
- **Reduced-motion regression guard:** PD-841 introduces no new motion. The existing step-transition fade on the wizard's `<motion.div>` wraps Review's body. With OS-level reduced motion on, the page should paint instantly with no fade-in. Verify no oscillation when navigating Step 4 ↔ Step 5 with reduced motion.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → start at Step 1. Because R20 tests re-render on back-navigate, **do not** fast-forward through steps via direct routes — exercise the wizard's actual Back button.
- Pre-seed Step 2 (details) with at least the required First name; populate optional fields per the test scenario.
- Pre-seed Step 3 (Health) per the scenario — sometimes empty (S5), sometimes partially populated (S2 + S8), sometimes fully populated (S9).
- Pre-seed Step 4 (Control + Permissions) per the scenario — exercises both `controlModel` selection and the Permissions toggles.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-845 microcopy doc (Appendix A below is derived from PD-845 §6; Appendix B is derived from PD-845 §4 + ADR-2 + ADR-6).
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the banned-strings sweep (S7) and heading-hierarchy verification (S10).
- One profile-shape variation per row of the test-shape matrix below — the tester should walk every shape at least once across the session set.

### The test-shape matrix (profile-input variations)

Eight named profile shapes that together exercise every conditional render branch in `renderReviewStep`. Each shape is a Step 1 → Step 4 pre-fill recipe; the tester runs the relevant scenarios with that shape on Step 5.

| # | Shape name | Step 1 | Step 2 | Step 3 | Step 4 | Expected Review composition |
|---|---|---|---|---|---|---|
| **A** | Self minimal | `Myself` | First name only | Skip | Default (`managed`), all Permissions off | 4 sections (no *Release readiness* — `self` returns `independentAlready`, BUT see S6 — actually `self` always renders Release readiness because it returns non-null). **Edit:** 5 sections; *Release readiness* shows `Self-managed`. Header pill: `Self-managed` (`secondary`). Health shows skipped-state line. Personal details shows First name + `Last name: Not added` + `Date of birth: Not added` (Nickname / Gender / ID hidden). Permissions row: `None`. Notes hidden. |
| **B** | Self complete | `Myself` | All fields | All fields populated | All Permissions on; controlModel default; Notes provided | 5 sections; every conditional row renders; Permissions row reads all four labels comma-joined; Notes row renders last in *Control & access*. |
| **C** | Child managed (skip-Health) | `Child` | First name + Date of birth | Skip | Default (`independentLater`); all Permissions on | 5 sections; *Release readiness* shows `Managed while they grow` (state `childManaged`); *Health basics* shows skipped-state line; Personal details shows First name + `Last name: Not added` + Date of birth (other rows hidden). |
| **D** | Child release-ready | `Child` | First name | Skip | Click `releaseReady` card | 5 sections; *Release readiness* shows `Release Key ready`; header Badge shows `Release Key set` with dot. Status row in body and Badge in header MUST agree. |
| **E** | Adult parent — null release | `Parent` | First name + Last name | Skip | Default (`managed`); two Permissions on | **4 sections** (no *Release readiness* — predicate returns `null`). Verify: heading + helper + Status row all absent from DOM. Header pill cluster: `Protected` only (no release-readiness pill). |
| **F** | Adult parent — handover planned | `Parent` | All fields | Blood type only | Click `independentLater` card; default Permissions | 5 sections; *Release readiness* shows `Handover planned` (state `adultTransferPossible`); *Health basics* renders one row (Blood type) — verify *not* the skipped-state line. |
| **G** | Adult spouse — release ready | `Spouse / Partner` | First + Last + Nickname + Gender | All fields populated | Click `releaseReady` card; all Permissions on; Notes provided | 5 sections; every conditional row renders; *Release readiness* shows `Release Key ready`; both Provider and Insurance rows show ` · ` real interpunct (NOT `Â·`). |
| **H** | Other family — branched | `Other Family Member` | Mid-fill (First + Date of birth + ID) | Allergies only (one tag) | Default (`managed`); one Permission on | 4 sections (no *Release readiness*); *Health basics* renders the Allergies row only; Permissions row shows the single enabled toggle's label, no comma. |

Shapes **A**, **C**, **D**, **E** are P0 (must walk on every P0 device). Shapes **B**, **F**, **G**, **H** are P1 (walk on at least one device per OS).

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the five `<section>` blocks with their `<h4>` children are the anchor — search for the section heading text (`Identity`, `Personal details`, `Health basics`, `Control & access`, `Release readiness`).
- **Chrome DevTools → Accessibility pane:** for the active step, the Accessibility tree should show: `Create Profile` (`heading level=2`) → `Looking good — let's review` (`heading level=3`) → 5× `heading level=4` for the section names. If any section heading is rendering as `generic` or `paragraph`, the `<h4>` is fake.
- **NVDA elements list (`NVDA + F7`):** filter by `Headings`. Should list 7 headings in DOM order.
- **VoiceOver rotor (Ctrl+Option+U → Headings):** same — 7 headings in DOM order.
- **Firefox DevTools → Inspector → Check for Issues:** run on Review with shape **B** (most populated). Should report zero contrast issues.

---

## 4. Test scenarios

All scenarios begin with the wizard open on Step 1 unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Five sections render in DOM order with correct headings (R1, R2) — **the test-of-record**

For each P0 device, walk shape **B** (Self complete — every section is non-empty, exercises every conditional):

1. Pre-fill the shape per the matrix.
2. Reach Review.
3. Inspect the rendered output via DevTools Elements panel.
4. Confirm five `<section>` blocks exist, each with an `<h4>` child as its first DOM descendant.

**Must hold:**
- Five `<section>` elements present, no more, no fewer.
- DOM order: *Identity* → *Personal details* → *Health basics* → *Control & access* → *Release readiness*.
- Each `<h4>`'s `textContent` exactly matches the corresponding `REVIEW_STEP_COPY.sections.*.heading` value (Appendix A.1).
- No section appears twice.
- No section appears with a different heading (e.g. `Identity Information`, `Health Details`, `Permissions & Control`).
- No bold paragraph (`<p class="font-semibold">`) renders in place of an `<h4>`.

**Severity High findings:**
- Wrong section order (e.g. *Health basics* before *Personal details*) — violates ADR-2 + R1.
- Missing section (e.g. only four sections render when shape **B** is fully populated).
- Section heading rendered as a non-heading element (breaks heading-jump nav, R21).

### S2 — Per-section row content for shape B (R5, R6, R7, R8, R10, R11, R12, R14)

With shape **B** on Review:

| Section | Expected rows (in this order) |
|---|---|
| *Identity* | `Relationship: <picked relationship>` |
| *Personal details* | `First name: <value>` · `Last name: <value>` · `Nickname: <value>` · `Date of birth: <value>` · `Gender: <value>` · `ID / Passport: <value>` |
| *Health basics* | `Blood type: <value>` · `Allergies: <comma-joined>` · `Conditions: <comma-joined>` · `Medications: <comma-joined>` · `Primary provider: <name> · <phone>` · `Insurance: <provider> · <number>` |
| *Control & access* | `Control model: <reviewLabel from CONTROL_STEP_COPY>` · `Permissions: View records, Share with provider, Emergency access, Notify on changes` · `Notes: <value>` |
| *Release readiness* | helper `<p>What happens next if anything changes.</p>` · `Status: <summary from RELEASE_READINESS_COPY>` |

**Must hold:**
- Row order within each section matches the table above.
- `Notes` row appears **last** in *Control & access* (R10).
- Provider and Insurance row values use the real interpunct ` · ` (U+00B7), surrounded by single spaces.
- Permissions row's value is comma-joined with `, ` (comma + space), not interpunct.

### S3 — Empty-state Rule 1 (hide-the-row) for shape A (R6)

With shape **A** (Self minimal, only First name + skipped Health):

1. Reach Review.
2. Inspect *Personal details* section.

**Must hold:**
- *Personal details* renders 3 rows: `First name`, `Last name: Not added`, `Date of birth: Not added`.
- The following rows are **absent from the DOM**: `Nickname`, `Gender`, `ID / Passport`. (Hide-the-row, not `display: none`.)
- DevTools → Elements panel: search the *Personal details* section's `<section>` element. Inside, no descendant element should have `textContent` matching `Nickname`, `Gender`, or `ID / Passport`.

**Severity High findings:**
- A hidden row rendering with an empty value (e.g. `Nickname:` followed by nothing).
- A hidden row rendering with a placeholder hint (e.g. `Nickname: e.g. Soph`).
- A hidden row rendering with `\u2014` or `Not provided` (regression to pre-PD-841 vintage).

### S4 — Empty-state Rule 2 (`Not added`) for shape A (R7)

With shape **A** still on Review:

**Must hold:**
- The `Last name` row renders with value exactly `Not added` (sentence case, no terminal period).
- The `Date of birth` row renders with value exactly `Not added`.
- DevTools → console: `document.body.innerText.match(/Not added/g)?.length` should equal exactly 2 for shape **A** (one per row).
- The `Not added` value uses the same `text-xs` styling as a real value — no italic, no muted-er foreground, no parenthetical.

**Severity High findings:**
- `Last name: Not Added` (Title-Case drift on the value — ADR-3 specifies sentence case).
- `Last name: not added.` (terminal period — none of the empty-state strings carry one).
- `Last name: \u2014` (em-dash regression to pre-PD-841 vintage — Severity High; ADR-3 explicitly retired this).
- `Last name: Not provided` (Severity High — PD-841 retired this string).

### S5 — Empty-state Rule 3 (`None` on Permissions) (R14)

With shape **A** still on Review (all four Permissions toggles default to off):

**Must hold:**
- The `Permissions` row renders with value exactly `None`.
- Source: `REVIEW_STEP_COPY.emptyStates.permissionsNone`.
- DevTools → console: `document.body.innerText.match(/Permissions/)` should resolve to a single match.

Then enable one Permission toggle on Step 4 and return to Review:
- The `Permissions` row's value should now be the toggle's label (e.g. `View records`) — no comma, no `None`.

Then enable a second toggle:
- The value should be `View records, Share with provider` (or similar, depending on which two are on) — comma + space separator.

### S6 — Health basics skipped-state line (R8 + ADR-6) — **load-bearing edge test**

With shape **A** on Review (Health was fully skipped):

**Must hold:**
- The *Health basics* section heading renders as `<h4>Health basics</h4>` — present in DOM, present in accessibility tree, present in heading-jump nav (verify via NVDA's `H` key or VoiceOver rotor).
- Below the heading, **no** `<SummaryRow>` elements render — none of `Blood type`, `Allergies`, `Conditions`, `Medications`, `Primary provider`, `Insurance` should be present.
- A single `<p>` element renders with `textContent` exactly: `Skipped for now — you can add health details from the profile any time.`
- The em-dash in the skipped line is U+2014 (em-dash), not a hyphen-minus or en-dash. DevTools console: `document.querySelector('section h4').textContent === "Health basics"; const p = document.querySelector('section p'); p.textContent.charCodeAt(p.textContent.indexOf("—"))` should equal `8212` (U+2014).
- The skipped line uses the same `text-xs text-foreground-secondary` styling as the *Release readiness* helper — visual consistency between the two helper-style paragraphs.

**Severity High findings:**
- *Health basics* heading absent from DOM when Health is skipped (regresses ADR-6's "heading always renders" rule).
- A `<SummaryRow>` rendering with an empty value alongside the skipped-state line (the two render branches should be mutually exclusive — `hasAnyHealth ? rows : skippedLine`).
- The skipped-state line rendering as a `<SummaryRow>` (e.g. `Status: Skipped for now…`) instead of as a section-level `<p>`.
- The skipped-state line containing a CTA verb or a link (e.g. `Skipped for now — add now`) — leaks unbuilt edit-from-Review affordance; violates ADR-1.

### S7 — Release readiness section suppression on `null` (R12 + ADR-6) — **load-bearing edge test**

With shape **E** (Parent + managed):

**Must hold:**
- The predicate `getReleaseReadinessState(formData)` returns `null` for this shape.
- The Review step renders **only four `<section>` elements** in DOM (no fifth section).
- DevTools console: `document.querySelectorAll('h4').length` should equal `4` (one per visible section).
- DevTools → search the Review-step DOM for the strings `Release readiness` and `What happens next if anything changes.` — both should yield zero matches.
- The header pill cluster on the profile-card shows **only** the `Protected` pill — no second pill.
- The trust-message footer renders directly below the *Control & access* section with no oddly-large gap (the absent fifth section should not leave a visual ghost).

**Severity High findings:**
- A fifth section heading rendering with `Release readiness` text but no row content (regresses ADR-6's "suppress entirely on null" rule).
- The `Status` row rendering with value `null`, `None`, `\u2014`, `Not added`, or any other string when the predicate returns `null` (the row should not exist at all).
- The header pill cluster showing a release-readiness pill with `null` or empty text.

### S8 — Two-surface release-readiness echo (R13 + ADR-5) — **the parity test**

For shapes **C**, **D**, **F**, **G** (each produces a non-null state), confirm the header Badge ↔ body *Status* row parity:

| Shape | Predicate result | Expected header Badge label | Expected body `Status` row value |
|---|---|---|---|
| **A** | `independentAlready` | `Self-managed` | `Self-managed` |
| **B** | `independentAlready` | `Self-managed` | `Self-managed` |
| **C** | `childManaged` | `Child managed` | `Managed while they grow` |
| **D** | `futureReleaseEligible` | `Release Key set` (with dot) | `Release Key ready` |
| **F** | `adultTransferPossible` | `Handover planned` | `Handover planned` |
| **G** | `futureReleaseEligible` | `Release Key set` (with dot) | `Release Key ready` |

**Must hold:**
- For each shape, both surfaces render or neither does (they are gated on the same predicate).
- The header Badge label always matches `RELEASE_READINESS_COPY.states[state].badge` — already validated by PD-837; PD-844 just confirms PD-841 didn't regress this.
- The body *Status* row value always matches `RELEASE_READINESS_COPY.states[state].summary`.
- The two surfaces never disagree at runtime — there is no shape that produces a `Self-managed` Badge with a `Handover planned` Status row, or vice versa.

**Mid-flight parity probe:** with shape **D** on Review (both surfaces showing `Release Key set` / `Release Key ready`), use DevTools to artificially modify the *Status* row's value via `element.textContent = "Different value"` — this should not be possible to introduce naturally; the test is whether the codebase has any code path that updates one surface without the other. Tester should NOT find such a path.

### S9 — Sentence-case microcopy parity (R4 + ADR-4) — **regression sweep**

For shape **B** (every row populated), with Review on screen, run the following DevTools console searches:

```javascript
// Banned: pre-PD-841 Title-Case forms (from ADR-4)
const banned = ['First Name', 'Last Name', 'Date of Birth', 'Blood Type', 'Primary Provider'];
const text = document.body.innerText;
banned.forEach(s => console.log(s, text.includes(s)));
// Expected: every result is `false`
```

**Must hold:**
- Every banned form returns `false` (zero matches).
- The corresponding sentence-case forms (`First name`, `Last name`, `Date of birth`, `Blood type`, `Primary provider`) all return `true`.
- The *Control & access* section heading renders Title Case (`Control & access`) — this is the carve-out (matches `WIZARD_STEPS[3].label` because of the `&`); see ADR-4.

**Observation prompt:** the tester may notice Step 2's form labels are still Title Case (`First Name`, `Last Name`, `Date of Birth`, `ID / Passport Number`). This is intentional (out of scope per ADR-1); log only as Design feedback if the inconsistency is jarring on a real-device walkthrough.

**Severity High findings:**
- Any banned form appearing on Review (regression to pre-PD-841 microcopy).
- The *Control & access* section rendering as `Control & Access` (uppercase A — over-correction).
- A new Title-Case form introduced (e.g. `Profile Notes` instead of `Notes`) — silent drift.

### S10 — Banned-strings sweep (R15) — **regression sweep**

For each P0 device, walk shapes **A**, **C**, **E**, **H** (the four shapes with the most empty/conditional rows). For each, run on Review:

```javascript
// Banned strings from ADR-3 (empty-state vocabulary)
const reviewSection = document.querySelector('[data-step-id="review"]') || document.body;
const text = reviewSection.innerText;
const banned = [
  'Not provided',
  'Empty',
  '(empty)',
  'null',  // as a literal value, not the JS null
  '--',
  'Â·',    // mojibake middle-dot (U+00C2 + U+00B7)
];
banned.forEach(s => console.log(s, text.includes(s)));
```

**Must hold:**
- Every banned form returns `false` for every shape.
- Note: the em-dash (`—`, U+2014) is **allowed** — it appears in the screen header (`Looking good — let's review`), the Health-skipped line (`Skipped for now — you can…`), and the trust message (`securely share with caregivers — all in one place.`). The ban is on em-dash *standing alone in a value slot*, which the empty-state rules already prevent.
- The interpunct (` · `, U+00B7) is **allowed** in the Provider and Insurance row values — that's the real character, not the mojibake.

**Severity High findings:**
- Any of the banned strings appearing in any shape's Review output — regresses ADR-3's empty-state vocabulary.
- The mojibake `Â·` appearing in any joined row value — regresses PD-845 §7's polish fix.

**Observation prompt for `--`:** the dash-dash sequence might legitimately appear inside a free-text Notes value if the user typed it. PD-844 ignores user-typed content for this check; the ban applies to system-rendered empty-states only. If `--` appears in a Notes row that the tester typed `--` into, that's not a finding.

### S11 — Heading hierarchy + screen-reader heading-jump (R21) — **a11y test-of-record**

For each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack):

1. Reach Review with shape **B** (every section non-empty).
2. Open the screen reader's heading list (NVDA: `NVDA + F7` → filter Headings; VoiceOver: rotor → Headings; TalkBack: reading-by-headings).
3. Read the heading list.

**Must hold:**
- Seven headings appear in DOM order:
  1. `Create Profile` (level 2 — Drawer title)
  2. `Looking good — let's review` (level 3 — step title)
  3. `Identity` (level 4)
  4. `Personal details` (level 4)
  5. `Health basics` (level 4)
  6. `Control & access` (level 4)
  7. `Release readiness` (level 4 — only present when state ≠ `null`)
- For shape **E** (no *Release readiness*): six headings instead of seven — the absence is correct (the section is suppressed, not just hidden).
- Heading levels are correct (no `h4` jumping to `h6`, no `h2` → `h4` skip without an `h3`).
- Jumping by heading lands on each section's heading, then continues into its rows.

**Severity High findings:**
- A section heading missing from the heading list (the `<h4>` is rendering as a generic element).
- Heading levels out of order (e.g. `h2` → `h4` skipping the `h3` step title).
- The Drawer's `Create Profile` title not appearing as a heading (regresses Drawer's a11y contract — out of PD-844 scope but worth flagging).

### S12 — Keyboard-only navigation (R19 + R22)

For each P0 desktop browser, with the Review step on screen:

1. Click into the wizard area to set keyboard focus.
2. Press Tab repeatedly. Note where focus lands at each step.
3. Reach the footer Cancel/Back button.
4. Reach the Continue/Create Profile button.

**Must hold:**
- Tab does **not** visit any of the section headings, helper paragraphs, or summary rows (they are non-interactive content — `<h4>`, `<p>`, `<div>`).
- Tab does **not** visit either pill in the header status-pill cluster (PD-835 R11 — preserved).
- Tab visits the back button and the Create Profile button only (and any focusable Drawer-chrome elements like the close button).
- Pressing Enter on the Create Profile button submits the wizard (calls `onComplete`).
- Pressing Escape closes the Drawer (existing Drawer behaviour).
- Reverse Tab (Shift+Tab) walks the same focusable elements in reverse order.

**Severity High findings:**
- Tab landing on a section heading or summary row (would mean a `tabindex="0"` was added by mistake).
- Tab landing on a pill in the header cluster (regresses PD-835 R11).
- Create Profile button not reachable via keyboard.

### S13 — Header pill-cluster regression guard (R17) — **don't regress PD-819 + PD-835**

For each shape, on Review:

1. Inspect the profile-card header pill cluster.
2. Confirm the contract from PD-837 still holds:
   - `Protected` pill renders first, variant `trust`, `dot: true`, text exactly `Protected`, className `text-[9px]`.
   - For non-null release-readiness states: a release-readiness pill renders second, with the variant + label + dot from `RELEASE_READINESS_COPY.states[state]` (Appendix A.4).
   - Cluster wrapper: `ml-auto flex flex-wrap items-center justify-end gap-xs`.

**Must hold:**
- Every shape renders the `Protected` pill (24/24 cells of the PD-837 matrix expectation).
- Non-null shapes render exactly two pills.
- `null` shapes (E) render exactly one pill (`Protected` only).
- Both pills are `text-[9px]`.
- Pill cluster wraps cleanly on narrow viewports (`flex-wrap`).

This scenario is a **regression guard** — PD-837 ratified this behaviour; PD-844 just confirms PD-841 didn't break it. Failure here is Severity High (cross-ticket regression).

### S14 — Closing TrustMessage + footer chrome regression guard (R18 + R19)

For shape **B** on Review:

**Must hold:**
- A trust-message bar renders below the last visible section (either *Release readiness* if present, or *Control & access* if not).
- Its text reads exactly: `Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.`
- Curly apostrophe in `you'll` (U+2019), em-dash before `all in one place` (U+2014).
- Footer renders Cancel/Back · `Step 5 of 5` · `Create Profile` (no Skip button — Step 5 is not skippable).
- DevTools console: `document.body.innerText.includes('Skip for now')` should return `false` on Review (Step 5).

### S15 — Re-render on back-navigate (R20) — **load-bearing state-determinism test**

**S15a — Change `controlModel`, re-visit Review:**

1. Walk shape **D** (Child + releaseReady). Reach Review. Confirm 5 sections; *Release readiness* shows `Release Key ready`; header Badge shows `Release Key set` with dot.
2. Click **Back** to Step 4. Click the `independentLater` card. Click Continue.
3. Confirm Review now shows: 5 sections (state is `childManaged` per the predicate's child-fallback rule); *Release readiness* shows `Managed while they grow`; header Badge shows `Child managed` (variant `info`, no dot).
4. Click **Back** to Step 4. Click the `managed` card. Click Continue.
5. Confirm Review still shows 5 sections (state is still `childManaged`).
6. Click **Back** all the way to Step 1. Pick `Parent`. Walk forward through Steps 2-4 (defaults reset). Land on Review.
7. Confirm Review now shows **4 sections** (state is `null` — `parent + managed` returns null per ADR-2 cascade).

**Must hold:**
- Each Review re-render reflects the latest state without a page refresh.
- No stale section, no stale row, no stale header pill.
- The body *Status* row and the header Badge update together — they cannot disagree mid-transition.

**S15b — Change `relationship`, re-visit Review:**

1. Walk shape **B**. Reach Review. Confirm header includes `Self-managed` Badge.
2. Click Back to Step 1. Pick `Child`. Note that `controlModel` resets to `DEFAULT_CONTROL_MODEL.child` = `independentLater` per PD-823.
3. Walk forward through Steps 2-4 (defaults). Land on Review.
4. Confirm header Badge now shows `Child managed`; body *Status* row shows `Managed while they grow`.

**Severity High findings:**
- Stale section / row / pill carrying through to a re-rendered Review.
- *Status* row and header Badge displaying different states on the same Review paint (violates ADR-5).

### S16 — Section-presence × empty-input matrix (R1, R8, R12) — **mechanical sweep**

Walk every shape (A through H) on at least one P0 device per OS. For each, count the number of `<section>` elements rendered on Review and verify against Appendix B.

**Must hold:**
- Every shape's section count matches Appendix B exactly.
- *Health basics* heading is present on every shape (suppression-only-for-Release-readiness rule from ADR-6).
- *Release readiness* heading is present iff `getReleaseReadinessState() !== null`.

This is the mechanical proof that ADR-2 and ADR-6 are intact.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Section heading style | `<h4 class="text-sm font-semibold text-foreground">` — not a styled `<div>` or `<p>` |
| Section helper paragraph style (Release readiness) | `<p class="text-xs leading-relaxed text-foreground-secondary">` |
| Health-skipped-state paragraph style | Same as section helper — `text-xs text-foreground-secondary` |
| Section gap inside `<ReviewSection>` | `gap-2xs` between heading / helper / row stack |
| Gap between sections | `gap-xs` (in the parent flex container of the renderer) — consistent across all five sections |
| `Not added` value style | Same `text-xs` styling as a real value — no italic, no muted-er foreground, no parenthetical |
| `None` value style | Same as above |
| Provider / Insurance interpunct | ` · ` (space + U+00B7 + space) — single space on each side, exactly one interpunct between two values |
| Permissions value style | Comma-joined with `, ` (comma + space) |
| Header pill cluster (when Release readiness ≠ null) | Two pills, both `text-[9px]`, right-aligned, wrap-cleanly on narrow viewports |
| Header pill cluster (when Release readiness = null) | One pill (`Protected` only), right-aligned |
| Trust-message footer | Renders directly below the last section, no oddly-large gap |
| Step header `<h3>` | `Looking good — let's review` — curly apostrophe in `let's` |
| Footer button row | Cancel/Back · `Step 5 of 5` · `Create Profile` — no Skip button |
| Dark mode | All text remains legible; section headings, row labels, row values, and the two helper paragraphs all maintain ≥ 4.5:1 contrast |
| RTL safety | Out of scope unless RTL exists — defer to a follow-up if/when localised |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-19 |
| Tester | J. Buso |
| Device / OS | iPhone 15 Pro (iOS 17.3), portrait |
| Browser / AT | Safari |
| Profile shape | E (Parent + managed) |
| Scenario | S7 (Release readiness section suppression on `null`) |
| Step to reproduce | 1. Pick Parent on Step 1. 2. First name `Test`. 3. Skip Health. 4. Step 4: accept default `managed`. 5. Reach Review. 6. Inspect DOM. |
| Expected | Four `<section>` elements; no *Release readiness* heading; no body Status row; no `Release readiness`/`What happens next` strings in DOM. |
| Actual | Five `<section>` elements rendered; the fifth has heading `Release readiness` and helper `What happens next if anything changes.`, but the Status row's value is the literal string `null`. |
| Severity | **High** (fails R12 / ADR-6 — Release-readiness section should suppress entirely when predicate returns `null`, not render with a `null` value) |
| Screenshot / video | `pd-844/iphone-portrait-s7-parent-managed-stale-release-section.png` |
| Suspected cause | The `<ReviewSection>` for *Release readiness* is being rendered unconditionally with the predicate result spread into the value slot, instead of being gated by `{releaseReadinessCopy && <ReviewSection>}`. |
| Contract item | R12, ADR-6 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the Review screen unusable, misleading, or incomplete on a P0 platform. | Section count is wrong on > 1 shape (suggests broken section logic); the Create Profile button doesn't submit; the screen-level header is missing or wrong. |
| **High** | A must-hold check fails but a workaround exists. | A single banned string appearing on a single shape (e.g. a stray `Not provided` survived the polish pass); section order off by one; Health-basics skipped-state line missing on full-skip path; release-readiness section suppression broken on a single null cell; sentence-case label drift on a single row. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | Vertical rhythm between sections inconsistent on one viewport; the trust-message footer hugs the last section too tightly; helper paragraph readability borderline on a specific dark-mode + small-screen combination. |
| **Low** | Cosmetic nitpick not covered by the contract. | 1px gap difference between row labels and values on Firefox vs Chrome; `gap-xs` rendering as 3px instead of 4px on one device. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device, **plus** the Appendix B section-presence matrix filled in per-device. Then:

- **All P0 cells green + section-presence matrix all correct → PD-844 passes.** Close with both matrices attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "the five sections feel like a lot of headings for a small profile", "the *Release readiness* section feels redundant with the header pill", "should there be an Edit button per row?") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-844 fixes.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should there be a per-row Edit button (Edit / Change link) on each `SummaryRow` jumping back to the originating step?" | PD-841 ADR-1 (audit-not-greenfield + Review is a confirmation surface) + deferred-decisions table (per-row Edit). The Back button is the v1 edit path. Not a bug. |
| "Should we Save as draft / Continue later from Review?" | PD-841 deferred-decisions (Save as draft). Wizard does not persist mid-flight state in v1. Not a bug. |
| "The *Release readiness* section feels redundant with the header pill — pick one." | PD-841 ADR-5 (two-surface release-readiness echo is intentional — one machine-readable anchor in the header, one human-readable echo in the body; both derive from the same predicate). Re-opening this would force a choice between PD-835's *one anchor surface* contract and PD-841's *summary of … future release mode* AC bullet. Not a bug. |
| "Should the *Release readiness* section render even when predicate is `null` (with a "Not applicable" Status)?" | PD-841 ADR-6 + PD-835 ADR-3 (`null` is first-class; the 8 adult-non-child × `managed`/`sharedLater` cells intentionally have no *Release readiness*; forcing a fifth implicit "no state" value would dilute the four-state vocabulary). Not a bug. |
| "Should the *Health basics* heading suppress on full skip (like *Release readiness* does)?" | PD-841 ADR-6 (two different empty meanings; Health is *intentionally skipped* per PD-806, Release readiness is *honestly absent* per PD-835). Not a bug — the asymmetry is deliberate. |
| "Should we add an `Edit` link inside the Health-skipped-state line (e.g. `Skipped for now — add now`)?" | PD-841 ADR-1 (Review is a confirmation surface, not an edit surface) + PD-806 (Skip is non-mutating; in-Review CTA would re-open Step 3 inside Step 5). Not a bug. |
| "Should Step 2's labels (`First Name`, `Last Name`, `Date of Birth`, `ID / Passport Number`) be normalised to sentence case to match Review?" | PD-841 ADR-4 + deferred-decisions (reconciling Step 2 form-field labels). Re-opens PD-677 / PD-682. Out of PD-841 scope. Log only as Design feedback if jarring. |
| "Should the *Notes* row be its own section, or live inside *Personal details*?" | PD-841 ADR-2 (section ordering — *Notes* is the user's choice during the Control step's *Notes* slot, semantically tied to control rather than identity; current placement under *Control & access* preserves that). Not a bug. |
| "Should the dashboard / `FamilyProfileCard` / `FamilyProfileListRow` echo any of these sections?" | PD-841 deferred-decisions (second visible release-readiness surface — the helper is exported, but v1 is Review-only to keep blast radius small). Mirrors PD-835 ADR-1. Not a bug. |
| "Should `<ReviewSection>` be promoted to `@/components/ui` so other surfaces can use it?" | PD-841 ADR-1 deferred-decisions (promotion when a second consumer appears). Today there's only one consumer; promotion is a future ticket. Not a bug. |
| "Should the *Status* row use a longer `description` field instead of the short `summary`?" | PD-841 ADR-5 + PD-838 §6.2 (the long-form `description` and `intro.helper` are reserved for future surfaces with room for them; the body row uses the compact `summary`). Not a bug. |
| "Should the *Health basics* skipped-state line vary by relationship (different copy for child vs parent)?" | PD-841 ADR-6 (one skipped-state string covers all relationships; the wizard's tone is neutral re: who skipped). Not a bug. |
| "Should we add a fifth section (e.g. Sharing, Documents, Co-caregivers)?" | PD-841 deferred-decisions (fifth section). Five sections map 1:1 to the five AC bullets; adding a sixth requires a new AC bullet on a future story. Not a bug. |
| "The interpunct ` · ` is harder to read than a comma — switch to `, `?" | PD-841 PD-845 §4 (interpunct is the existing convention from `HEALTH_STEP_COPY` Provider/Insurance pre-PD-841; comma reads as a list of two equal values, interpunct reads as a name + identifier pair). Design feedback only. |

---

## 8. Out of scope

- Performance testing (the Review step renders ≤ 25 small text components; no perf concern).
- Full WCAG 2.2 audit (smoke test in S11 + S12 only).
- Network / offline behaviour (Review is a pure-render of the in-memory wizard state — no backend interaction).
- Backend validation (no backend integration in v1 — Create Profile fires the existing `onComplete` callback only).
- Hardware Back button on Android / browser Back gestures (pre-existing wizard / Drawer behaviour; not changed by PD-841).
- Localisation / RTL (not yet adopted in the app; sentence-case rule and curly-apostrophe rendering tested under current en-only assumptions).
- Visual redesign of the Review surface, new section creation, or section-shape restructuring — PD-844 tests the shipped design, not alternatives.
- Telemetry / analytics on Review (drop-off rate, time-on-screen, scroll depth) — deferred per ADR.
- Per-row Edit affordances, Save as draft, edit-from-detail diff view, dashboard release-readiness echo, fifth section — all deferred per the PD-841 ADR's deferred-decisions table.
- Step 2 form-field label normalisation (`First Name` → `First name`) — out of PD-841 scope per ADR-1; future Step-2-focused ticket.
- The pre-existing `Â·` mojibakes in `HEALTH_STEP_COPY` Step-3 placeholder strings (lines 286 / 299) — out of PD-841 scope per the microcopy doc §9; future polish ticket.
- Validation logic (S12 of PD-686) — Review's full-sweep validation is unchanged by PD-841 and was tested under PD-686 / PD-647-era QA.
- Underlying constants (`CONTROL_STEP_COPY`, `RELEASE_READINESS_COPY`) — already validated under PD-822 and PD-837 respectively. PD-844 verifies the **composition shape**, not the sub-constants themselves.

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-844. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1 (section presence + DOM order), S2 (per-section row content), S3 (hide-the-row), S4 (`Not added`), S5 (`None` on Permissions), S6 (Health-skipped-state line), S7 (Release-readiness suppression on `null`), S8 (two-surface parity), S9 (sentence-case sweep), S10 (banned-strings sweep), S12 (keyboard-only nav), S13 (header pill regression), S14 (footer / trust-message regression), S15 (re-render on back-navigate), S16 (section-presence × empty-input matrix)** translate directly to Playwright scripts. S1 + S16 are the crown jewels — DOM-level structural assertions catch the entire section-presence-and-ordering risk in one test. S10 is mechanically perfect for automation — a single regex sweep over the Review-step DOM for the banned strings.
- **S11 (screen-reader heading-jump)** stays **manual** — needs real assistive tech and human listening.
- The visual / consistency checks in §5 stay manual or move to a visual-regression tool (Percy, Chromatic) — out of scope here.

So even once automation exists, the screen-reader scenario remains the canonical cross-device manual test. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `REVIEW_STEP_COPY` + composed-from constants at time of writing — if these have changed, re-run the plan against the new copy). Mirrors [`docs/usability/pd-845-profile-review-screen-copy.md`](../usability/pd-845-profile-review-screen-copy.md) §6.

### §A.1 — Section headings (verbatim — `REVIEW_STEP_COPY.sections.*.heading`)

| Section key | Heading | Sentence case rule |
|---|---|---|
| `identity` | `Identity` | Sentence case |
| `personal` | `Personal details` | Sentence case |
| `health` | `Health basics` | Sentence case |
| `control` | `Control & access` | Title Case carve-out (because of `&`) |
| `release` | `Release readiness` | Sentence case |

### §A.2 — Row labels (verbatim — `REVIEW_STEP_COPY.rows.*`)

All sentence case. Banned forms (Title Case from pre-PD-841) listed alongside.

| Row key | Label (rendered) | Banned form (must NOT appear) |
|---|---|---|
| `relationship` | `Relationship` | — |
| `firstName` | `First name` | `First Name` |
| `lastName` | `Last name` | `Last Name` |
| `nickname` | `Nickname` | — |
| `dateOfBirth` | `Date of birth` | `Date of Birth` |
| `gender` | `Gender` | — |
| `idNumber` | `ID / Passport` | — |
| `bloodType` | `Blood type` | `Blood Type` |
| `allergies` | `Allergies` | — |
| `conditions` | `Conditions` | — |
| `medications` | `Medications` | — |
| `primaryProvider` | `Primary provider` | `Primary Provider` |
| `insurance` | `Insurance` | — |
| `controlModel` | `Control model` | — |
| `permissions` | `Permissions` | — |
| `notes` | `Notes` | — |

The *Release readiness* section also renders a single `Status` row, label sourced from `REVIEW_STEP_COPY.sections.release.rowLabel` = `Status`.

### §A.3 — Empty-state strings (`REVIEW_STEP_COPY.emptyStates.*`)

| Key | Rendered | Where |
|---|---|---|
| `notAdded` | `Not added` | `Last name` (when blank), `Date of birth` (when blank). Defensive fallback also exists for `Relationship` and `First name` but is dead code (both required). |
| `permissionsNone` | `None` | `Permissions` row when no toggles are on |

**Banned empty-state strings (must NOT appear in any value slot):**

| String | Codepoint(s) | Reason |
|---|---|---|
| `\u2014` standing alone | U+2014 (em-dash) | ADR-3 retired this from Review value slots |
| `Not provided` | — | ADR-3 retired this; replaced by `Not added` or hide-the-row |
| `Empty`, `(empty)` | — | Never used; banned to prevent drift |
| `null` (literal) | — | Banned to catch broken predicate-render paths |
| `--` (double hyphen-minus) | U+002D × 2 | Banned to catch ASCII placeholder regressions |
| `Â·` | U+00C2 + U+00B7 | Mojibake middle-dot; PD-841 retired this from Review separators |

### §A.4 — Section helper / sub-strings

| Key | Rendered |
|---|---|
| `REVIEW_STEP_COPY.sections.health.skippedLine` | `Skipped for now — you can add health details from the profile any time.` |
| `REVIEW_STEP_COPY.sections.release.helper` | `What happens next if anything changes.` |
| `REVIEW_STEP_COPY.sections.release.rowLabel` | `Status` |
| `REVIEW_STEP_COPY.separators.providerJoin` | ` · ` (space + U+00B7 + space) |
| `REVIEW_STEP_COPY.separators.insuranceJoin` | ` · ` (space + U+00B7 + space) |

### §A.5 — Composed-from strings (verified upstream — PD-844 confirms composition only)

**`Control model` row value** (from `CONTROL_STEP_COPY.options[controlModel].reviewLabel` — validated under PD-822):

| controlModel | Rendered value |
|---|---|
| `managed` | `You manage this profile` |
| `sharedLater` | `You manage now, with a co-caregiver to add later` |
| `independentLater` | `You manage now, they take over later` |
| `releaseReady` | `You manage now, ready to release later` |

**Header release-readiness Badge** (from `RELEASE_READINESS_COPY.states[state].badge` — validated under PD-837):

| State | Badge label | Variant | Dot |
|---|---|---|---|
| `childManaged` | `Child managed` | `info` | — |
| `futureReleaseEligible` | `Release Key set` | `outline` | ✅ |
| `adultTransferPossible` | `Handover planned` | `trust` | — |
| `independentAlready` | `Self-managed` | `secondary` | — |

**Body *Status* row value** (from `RELEASE_READINESS_COPY.states[state].summary` — validated under PD-837 §A.2):

| State | Status value |
|---|---|
| `childManaged` | `Managed while they grow` |
| `futureReleaseEligible` | `Release Key ready` |
| `adultTransferPossible` | `Handover planned` |
| `independentAlready` | `Self-managed` |

### §A.6 — Screen-level chrome (verbatim)

| Surface | Rendered |
|---|---|
| Drawer title (`<h2>`) | `Create Profile` |
| Step 5 title (`<h3>`) | `Looking good — let's review` (curly apostrophe in `let's`) |
| Step 5 description | `Take a moment to confirm everything looks right, then tap Create Profile to finish.` |
| Closing `TrustMessage` | `Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.` (curly apostrophe in `you'll`, em-dash before `all in one place`) |
| Footer primary button | `Create Profile` |
| Footer back button | `Back` (or `Cancel` if user navigates back to Step 1; this is existing wizard behaviour) |
| Footer step indicator | `Step 5 of 5` |
| Footer Skip button | **Absent** — Step 5 is not in `SKIPPABLE_STEP_INDICES` |

### §A.7 — Character-level sanity checks

- **Curly apostrophe `'` (U+2019):** appears in `let's` (step header) and `you'll` (trust message). Verify it is not a straight `'` (U+0027). DevTools console: `document.querySelector('h3').textContent.includes('let\u2019s')` should return `true`.
- **Em-dash `—` (U+2014):** appears in step header, Health-skipped line, and trust message. Three occurrences total on a Health-skipped Review. Verify each is U+2014, not en-dash (U+2013) or hyphen-minus (U+002D).
- **Interpunct ` · ` (U+00B7):** appears in *Primary provider* and *Insurance* row values (when both name+phone or both provider+number are populated). Verify it is U+00B7, not the Greek ano teleia (U+0387) or the Katakana middle dot (U+30FB).
- **Hyphen-minus `-` (U+002D):** appears in `Self-managed` (the body *Status* row's value when state is `independentAlready`). Verify it is hyphen-minus, not en-dash or minus-sign.
- **No ASCII ellipsis (`...`):** not present anywhere in Review's rendered output.
- **Capitalisation rules:** `Release Key` is a proper noun, both words capitalised. `Control model` is sentence case (one cap). `Personal details` / `Health basics` / `Release readiness` all sentence case. The `Control & access` carve-out (Title Case because of `&`) is the only deliberate Title-Case form.

---

## 11. Appendix B — Section-presence × profile-shape matrix (the test-of-record)

For every shape in §3's test-shape matrix, this is the expected number of `<section>` elements rendered on Review and their per-section composition.

| Shape | Total sections | *Identity* | *Personal details* | *Health basics* | *Control & access* | *Release readiness* | State | Header release-readiness pill |
|---|---|---|---|---|---|---|---|---|
| **A** Self minimal | 5 | ✅ 1 row | ✅ 3 rows (First name, *Last name: Not added*, *Date of birth: Not added*) | ✅ heading + skipped-state line | ✅ Control model + *Permissions: None* | ✅ Status: `Self-managed` | `independentAlready` | `Self-managed` (`secondary`) |
| **B** Self complete | 5 | ✅ 1 row | ✅ 6 rows (all populated) | ✅ heading + 6 rows | ✅ 3 rows (Control model + Permissions + Notes) | ✅ Status: `Self-managed` | `independentAlready` | `Self-managed` (`secondary`) |
| **C** Child managed (skip-Health) | 5 | ✅ 1 row | ✅ 3 rows (First name, *Last name: Not added*, Date of birth) | ✅ heading + skipped-state line | ✅ Control model + Permissions (4 toggles on) | ✅ Status: `Managed while they grow` | `childManaged` | `Child managed` (`info`) |
| **D** Child release-ready | 5 | ✅ 1 row | ✅ 3 rows (First name, *Last name: Not added*, *Date of birth: Not added*) | ✅ heading + skipped-state line | ✅ Control model + Permissions (defaults) | ✅ Status: `Release Key ready` | `futureReleaseEligible` | `Release Key set` (`outline`, dot) |
| **E** Adult parent — null release | **4** | ✅ 1 row | ✅ 3 rows (First name, Last name, *Date of birth: Not added*) | ✅ heading + skipped-state line | ✅ Control model + Permissions (2 toggles on) | **❌ entire section absent** | `null` | **None** (only `Protected`) |
| **F** Adult parent — handover planned | 5 | ✅ 1 row | ✅ 6 rows (all populated) | ✅ heading + 1 row (Blood type only) | ✅ Control model + Permissions (defaults) | ✅ Status: `Handover planned` | `adultTransferPossible` | `Handover planned` (`trust`) |
| **G** Adult spouse — release ready | 5 | ✅ 1 row | ✅ 4 rows (First, Last, Nickname, Gender) | ✅ heading + 6 rows (all populated; verify ` · ` real interpunct) | ✅ 3 rows (Control model + Permissions + Notes) | ✅ Status: `Release Key ready` | `futureReleaseEligible` | `Release Key set` (`outline`, dot) |
| **H** Other family — branched | **4** | ✅ 1 row | ✅ 4 rows (First, *Last name: Not added*, Date of birth, ID / Passport) | ✅ heading + 1 row (Allergies only) | ✅ Control model + Permissions (1 toggle on) | **❌ entire section absent** | `null` | **None** (only `Protected`) |

**Count summary:**

- 5 sections: 6 of 8 shapes (A, B, C, D, F, G)
- 4 sections: 2 of 8 shapes (E, H — both have `controlModel === "managed"` and a non-self / non-child relationship → predicate returns `null`)
- *Health basics* heading present: 8 of 8 shapes (the heading always renders per ADR-6)
- *Release readiness* section present: 6 of 8 shapes (mirrors PD-835's 16-of-24 non-null cells; here only 6-of-8 because the test shapes don't enumerate every cell of the 24-cell matrix — that work is owned by PD-837)

**Load-bearing edge cells:**

- Shape **A** + Shape **C** + Shape **D** test the *Health basics* skipped-state line on three different `controlModel` values (defaults, child default, releaseReady) — proves the skipped-state line renders independently of control state.
- Shape **E** + Shape **H** test the *Release readiness* full-section suppression on two different `relationship` values (Parent, Other) — proves the suppression rule fires across relationship types.
- Shape **D** + Shape **G** test the two-surface release-readiness echo (header Badge ↔ body Status row) for `futureReleaseEligible` on two different relationship values (Child, Spouse) — proves the parity holds across the cells most likely to be confused with `childManaged` vs. `adultTransferPossible`.

---

## 12. Appendix C — Review-step layout reference

Tested in S1, S2, and S15 — reproduced here for quick reference:

```
Review step (top → bottom)
├── Profile card header (flex row) — UNCHANGED FROM PRIOR TICKETS
│   ├── Avatar + first-name / nickname (left, flex-1)
│   └── Pill cluster (right, ml-auto flex flex-wrap items-center justify-end gap-xs)
│       ├── Badge "Protected"  (variant=trust, dot=true, text-[9px])
│       └── Badge (release-readiness)  ← only if state !== null (PD-835)
├── Profile card body — UNCHANGED FROM PRIOR TICKETS
│
├── ReviewSection — Identity                                     ← NEW (PD-841 ADR-2)
│   └── h4 "Identity"
│       └── SummaryRow Relationship: <picked relationship>
│
├── ReviewSection — Personal details                             ← NEW (PD-841 ADR-2)
│   └── h4 "Personal details"
│       ├── SummaryRow First name: <value>
│       ├── SummaryRow Last name: <value> | "Not added"
│       ├── SummaryRow Nickname: <value>           ← only if non-empty
│       ├── SummaryRow Date of birth: <value> | "Not added"
│       ├── SummaryRow Gender: <value>             ← only if non-empty
│       └── SummaryRow ID / Passport: <value>      ← only if non-empty
│
├── ReviewSection — Health basics                                ← NEW (PD-841 ADR-2)
│   └── h4 "Health basics"
│       └── (if hasAnyHealth):
│           ├── SummaryRow Blood type: <value>      ← only if non-empty
│           ├── SummaryRow Allergies: <comma-joined> ← only if .length > 0
│           ├── SummaryRow Conditions: <comma-joined>
│           ├── SummaryRow Medications: <comma-joined>
│           ├── SummaryRow Primary provider: <name> · <phone>   ← only if either non-empty
│           └── SummaryRow Insurance: <provider> · <number>     ← only if either non-empty
│       (else):
│           └── p "Skipped for now — you can add health details from the profile any time."
│
├── ReviewSection — Control & access                             ← NEW (PD-841 ADR-2)
│   └── h4 "Control & access"
│       ├── SummaryRow Control model: CONTROL_STEP_COPY.options[x].reviewLabel   ← always
│       ├── SummaryRow Permissions: <comma-joined enabled toggles> | "None"     ← always
│       └── SummaryRow Notes: <value>           ← only if non-empty
│
├── ReviewSection — Release readiness                            ← NEW (PD-841 ADR-2 + ADR-5/ADR-6)
│   ⚠ entire section absent when getReleaseReadinessState() === null
│   └── h4 "Release readiness"
│       ├── p "What happens next if anything changes."
│       └── SummaryRow Status: RELEASE_READINESS_COPY.states[x].summary
│
└── TrustMessage  "Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place."  ← UNCHANGED FROM PRIOR TICKETS
```

When `getReleaseReadinessState() === null` (shapes E and H), the entire *Release readiness* `<ReviewSection>` block (heading + helper + Status row) is absent from the DOM — the trust-message footer renders directly below *Control & access*.

When `hasAnyHealth === false` (shapes A, C, D, E, H), the *Health basics* heading still renders, but the row stack is replaced by the single skipped-state `<p>`.

---

## 13. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-844 | Plan authored (agent handoff to human tester). Completes the PD-841 subtask set (PD-845 microcopy · PD-841 impl · PD-843 docs · PD-844 QA). Includes the canonical section-presence × profile-shape matrix (Appendix B) as the test-of-record, with shapes **E** and **H** flagged as load-bearing *Release readiness* full-section suppression probes, shapes **A** / **C** / **D** flagged as *Health basics* skipped-state line probes, and shapes **D** / **G** flagged as two-surface release-readiness echo parity probes. Cross-references to PD-845 §6 (microcopy table) and the PD-841 ADR (six ADRs) preserved as non-orphaned anchors. |
