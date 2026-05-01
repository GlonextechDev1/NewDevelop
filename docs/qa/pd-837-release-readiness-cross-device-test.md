# PD-837 — Release Readiness Placeholder States Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-835 — Task 8.6 Build Release Readiness Placeholder States](https://glonextech.atlassian.net/browse/PD-835)
> **Subtask:** [PD-837 — Test Release Readiness Placeholder States Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-837)
> **Artefact under test:**
> - Release-readiness Badge rendered on the Review step of `CreateProfileWizard.tsx`, inside the profile-card header's pill cluster, directly after the pre-existing `Protected` pill.
> - Driving constants: `RELEASE_READINESS_COPY` (per-state copy), `RELEASE_READINESS_ICONS` (icon pairing — shipped dormant for future surfaces), `ReleaseReadinessState` (exported union type), `ReleaseReadinessIconHint` (derived type).
> - Derivation: `getReleaseReadinessState({ relationship, controlModel })` — pure function, first-match-wins predicate, returns `ReleaseReadinessState | null`.
> - Upstream surfaces: Step 1's `relationship` selection (PD-661), Step 4's `ControlModel` card selection (PD-819 / PD-823), the pre-existing `Protected` pill in the Review-step profile-card header.
>
> **Design & ADRs:** [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](../architecture/pd-835-release-readiness-placeholder-design.md) — ADR-1 through ADR-6.
>
> **Microcopy & predicate contract:** [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../usability/pd-838-release-readiness-placeholder-copy.md) — the single source of truth for every string **and** the 24-cell exhaustiveness table. This plan's Appendix A mirrors the strings; Appendix B mirrors the 24-cell table. If this plan disagrees with the microcopy doc, the microcopy doc wins.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md), [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](./pd-834-release-key-intro-cross-device-test.md) — this doc follows the same shape, adapted for a derivation-primitive + single-Badge surface.

---

## 1. Purpose

Validate that the four Release Readiness Placeholder States are **correctly derived, consistently rendered, and accessibly announced** across the device / browser / assistive-tech matrix — with particular attention to:

- The **24-cell derivation correctness** — every (relationship × controlModel) combination must resolve to exactly the state listed in the exhaustiveness table (Appendix B). This is the load-bearing test. A wrong state on a single cell is Severity High.
- The **first-match-wins predicate ordering** — two cells specifically probe the order (`self + releaseReady` and `child + releaseReady`). Order drift is the single biggest silent-regression risk.
- The **`null`-as-first-class contract** — 8 of the 24 cells (adult non-child on `managed` / `sharedLater`) must render **no** release-readiness badge. The `Protected` pill still renders unchanged.
- The **pill-cluster reflow** on the Review-step profile-card header: `flex flex-wrap items-center justify-end gap-xs` must stack cleanly on narrow viewports without overflowing.
- The **zero-interactive-elements contract** — the badge is presentational; tab flow across the Review step must be unchanged by the badge's presence, absence, or state-change.
- The **Badge variant + `dot` parity** — each of the four states maps to a specific variant that reuses an existing README reservation. Variant drift is Severity Medium; a `dot` flipped on the wrong state is Severity High (it's the only state-shape differentiator besides label).
- The **microcopy parity** — every badge label from PD-838 §6 renders verbatim, including curly apostrophes and the em-dash in `Release Key set`'s helper context.
- The **regression guard on the pre-existing `Protected` pill** — it must still render on every Review-step profile card, in the same position, with the same variant + dot, regardless of release-readiness state.

This test is explicitly **about device and browser parity** of the **existing UX contract** as shipped under PD-835. It is **not** a redesign round — any new affordance the tester wants (icon inside the pill, clickable badge, extra surface on profile list / dashboard, tooltip with description, fifth state for co-managed) goes into a separate **"Design feedback"** tab per §7 and maps to an existing ADR. PD-835 ADR-1 chose the derivation-primitive + single-Review-anchor shape; ADR-3 chose `null`-is-first-class; ADR-4 chose declarative-only; ADR-5 pinned the variants. Those are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| R1 | `getReleaseReadinessState({ relationship, controlModel })` returns exactly the state named in the 24-cell matrix (Appendix B) for every combination | Helper function in `CreateProfileWizard.tsx`; ADR-2 predicate contract |
| R2 | When the helper returns non-null, a `Badge` renders on the Review-step profile-card header, positioned **after** the pre-existing `Protected` pill | `renderReviewStep` JSX; ADR-1 single-anchor-surface contract |
| R3 | When the helper returns `null`, **no release-readiness badge is in the DOM** — not hidden, not collapsed, not `display: none`. The `Protected` pill still renders unchanged | Conditional render (`{releaseReadinessCopy && <Badge …/>}`); ADR-3 `null`-first-class |
| R4 | The badge's `children` text exactly matches `RELEASE_READINESS_COPY.states[x].badge` (e.g. `Child managed` / `Release Key set` / `Handover planned` / `Self-managed`) | Render source |
| R5 | The badge's `variant` prop exactly matches `RELEASE_READINESS_COPY.states[x].badgeVariant` per the mapping: `childManaged → info`, `futureReleaseEligible → outline`, `adultTransferPossible → trust`, `independentAlready → secondary` | ADR-5 badge-variant reservation |
| R6 | The `dot` prop is `true` **only** for `futureReleaseEligible`; all three other states render without the dot | ADR-5 — `dot: true` is the live/active signal reserved for the Release Key state |
| R7 | The badge is rendered with `className="text-[9px]"` — matching the size of the adjacent `Protected` pill | JSX `className` set; visual-parity invariant |
| R8 | The badge cluster is wrapped in `<div class="ml-auto flex flex-wrap items-center justify-end gap-xs">` — pill order is DOM-order-stable (`Protected` first, release-readiness second) | `renderReviewStep` JSX |
| R9 | On narrow viewports, the two pills wrap to a second line (release-readiness pill drops below the `Protected` pill), right-aligned within the header's flex row | `flex-wrap` behaviour; R7's width + header width interaction |
| R10 | The pre-existing `Protected` badge (variant `trust`, `dot: true`, text `Protected`, className `text-[9px]`) renders on every Review-step profile card, unchanged by the presence or state of the release-readiness pill | Regression guard on PD-819-era behaviour |
| R11 | The release-readiness badge has **zero focusable descendants** — no `onClick`, no `href`, no tooltip, no menu, no disclosure toggle | ADR-4 declarative-only stance |
| R12 | Tab flow across the Review step is unchanged by the badge's presence, absence, or state — Tab from the profile-card area lands on the Continue button regardless | Direct consequence of R11 |
| R13 | The helper is a pure function of `relationship` + `controlModel` — **no persisted state** on `CreateProfileData` for release-readiness. Re-navigating away from and back to Review re-derives the state identically | ADR-1 derivation-primitive-not-stored contract |
| R14 | Changing `controlModel` on Step 4 and returning to the Review step updates the badge (or its absence) to reflect the new state | Consequence of R13 + the Review step re-rendering on each visit |
| R15 | Changing `relationship` on Step 1 (after it resets `controlModel` to `DEFAULT_CONTROL_MODEL[newRelationship]` per PD-823) and returning to Review updates the badge accordingly. Most visibly: switching from `child` → `parent` flips the default from `independentLater` to `managed`, which re-derives from `childManaged` → `null` (no badge) | Consequence of R13 + the relationship-select handler's default pre-fill |
| R16 | The badge renders **only on the Review step (Step 5)**. The profile-card card in the wizard does not appear anywhere else; the badge does not leak onto Step 4's Control Setup section, Step 1's relationship grid, or any other pre-Review surface | `renderReviewStep` placement; single-anchor-surface contract |
| R17 | `FamilyProfileCard` (grid view), `FamilyProfileListRow` (list view), dashboard cards, and the individual profile page do **not** render a release-readiness badge in v1 — even though `getReleaseReadinessState()` is exported and could be imported | Single-anchor-surface contract (ADR-1); deferred-decisions table |
| R18 | `RELEASE_READINESS_ICONS` is shipped dormant — the v1 badge renders text only. No icon appears inside the pill | ADR-6 — icon map is exported for future surfaces only |
| R19 | When screen readers read the profile-card header, they announce `Protected` **first** (existing behaviour), then the release-readiness label **second** (if present) — DOM order dictates announcement order | R8 DOM-order-stable contract |
| R20 | The `info` / `outline+dot` / `trust` / `secondary` variant treatments inherit from the shared `Badge` component without any new tokens introduced by PD-835 | ADR-5 "zero new variants" invariant |

### PD-835 parent AC mapping

| PD-835 AC / bullet | How this test validates it |
|---|---|
| "Create UI placeholders such as: *Child managed*" | S3 + S10 + Appendix B row-group 1 — the `childManaged` state fires on all child-relationship profiles whose control model is not explicitly `releaseReady`; rendered Badge reads `Child managed`. |
| "Create UI placeholders such as: *Future release eligible*" | S3 + S10 + Appendix B column `releaseReady` (for non-self) — the `futureReleaseEligible` state fires on all non-self profiles with `releaseReady`; rendered Badge reads `Release Key set` with `dot: true`. |
| "Create UI placeholders such as: *Adult transfer possible*" | S3 + S10 + Appendix B intersections (parent/spouse/dependent/other × `independentLater`) — the `adultTransferPossible` state fires there; rendered Badge reads `Handover planned`. |
| "Create UI placeholders such as: *Independent profile already*" | S3 + S10 + Appendix B row-group 0 — the `independentAlready` state fires on every `self` profile regardless of control model; rendered Badge reads `Self-managed`. |
| "Future release workflow can anchor to these states" | S1 (derivation) + S13 (exported API still importable) — the helper, the type, the copy constant, and the icon map are all `export`ed from `CreateProfileWizard.tsx`. This AC is proven by the API being importable and the derivation being deterministic — not by a user-facing flow in v1. |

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

> **Why iPad stays P0 for this ticket** (same rationale as PD-822 / PD-834, different failure mode): the two-pill cluster (`Protected` + release-readiness badge) lives in a right-aligned `flex flex-wrap` container inside the profile-card header. On iPad portrait the profile-card header is wide enough that both pills *usually* fit on one line — but the `Release Key set` pill is the longest of the four labels (12 characters + a dot), and paired with `Protected` that's the tightest horizontal budget the cluster will ever see. Run S5 there first. If something wraps ugly or overflows, it wraps ugly here.

### Assistive-tech matrix (smoke level — see S8)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **iPad portrait pill-cluster reflow at the `sm` / `md` breakpoint edge:** the `Release Key set` pill is ~95px wide including dot + padding; the `Protected` pill is ~60px wide including dot. Profile-card header titles with long nicknames (e.g. `"Jacqueline (Jacq)"`) eat into the cluster's horizontal budget. Run S5 with a long-first-name profile first; that's where clipping or awkward wrapping shows.
- **Two pills with dots on the same card:** both `Protected` and `futureReleaseEligible` carry `dot: true`. Verify the dots render at the same vertical position and don't visually collide with each other, with the pill text, or with the card header's title text.
- **The 24-cell matrix is the test-of-record:** don't skip cells. A single wrong state — especially `child + releaseReady` resolving to `childManaged` instead of `futureReleaseEligible` — is Severity High. These two specific edge-cells probe whether the first-match-wins cascade ordering is correct. Do them explicitly in S1 and don't defer to "typical" combinations.
- **`null` cells must render NO release-readiness pill:** 8 of the 24 cells (all adult-non-child × `managed` / `sharedLater`) expect the helper to return `null` and no pill to render. Verify via DOM inspection, not just visual — a release-readiness pill with `variant="secondary"` rendered on a `parent + managed` profile would visually look plausible but be wrong.
- **Microcopy parity across four badges:** the four labels are very short (`Self-managed`, `Child managed`, `Release Key set`, `Handover planned`). Short strings are where font substitution bugs hide best — verify the hyphen in `Self-managed` is U+002D (hyphen-minus), not a Unicode minus U+2212 or en-dash U+2013. Any of the three would render visually similar but fail a strict `textContent === "Self-managed"` assertion.
- **TalkBack announcing two adjacent pills:** the cluster has no live-region wrapper — it's static on Review-step paint. TalkBack should read them in DOM order (`Protected, Child managed`) as two separate announcements, not merge them into a single `Protected Child managed` utterance. Verify under S8.
- **VoiceOver on iOS swipe-to-read across pills:** swiping right from the profile-card name should land on `Protected`, then on the release-readiness pill (if present), then move onto the next Review-step summary row. If VO skips one of the pills, a child `aria-hidden` is wrong somewhere.
- **Review step re-render on back-navigate:** a user who picks `releaseReady` on Step 4, reaches Review (badge appears), navigates back to Step 4, picks `managed`, and advances to Review must see the badge disappear (R14). Re-render correctness is load-bearing — caching or state-desync here breaks the "state is a pure function" promise (ADR-1).
- **Dark mode and `variant="outline"` with `dot: true`:** the `outline` variant on a dark background needs the dot to remain perceptible. Verify the dot color against the outline border color provides ≥ 3:1 contrast in dark mode.
- **Reduced-motion regression guard:** there's no motion on the badge in v1 (R18 corollary — it's static on first Review paint). But re-enabling reduced-motion OS-wide and running the full S1 smoke must not break any other Review-step animation (e.g. the profile-card entrance).

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → start at Step 1. Because R1 / R13 / R14 / R15 test derivation across state transitions, **do not** fast-forward through steps — the state is derived from both `relationship` (Step 1) and `controlModel` (Step 4).
- Pre-seed Step 2 (details) and Step 3 (Health) with the minimum needed to reach Step 5:
  - Step 2: first name = `Test`
  - Step 3: skip via the "Skip for now" button (PD-806 / PD-813).
  - Step 4: accept the `DEFAULT_CONTROL_MODEL` pre-fill *initially*; later scenarios will exercise each of the four control models explicitly.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-838 microcopy doc (Appendix A below is derived from PD-838 §6; Appendix B is the full 24-cell exhaustiveness table from PD-838 §3).
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- A printed blank 24-cell matrix to tick off as scenarios are run. Every cell must be ticked by the end of session P0.

### 24-cell exhaustiveness walk

This is the canonical test-of-record for R1. The full matrix is in Appendix B. For time-budget reasons, split it three ways:

| Priority tier | Cells | Why this tier |
|---|---|---|
| **Tier 1 (must run on every P0 device)** | 6 cells: `self + managed`, `child + independentLater`, `child + releaseReady`, `parent + managed`, `parent + independentLater`, `parent + releaseReady` | Exercises all four states + the `null` outcome + the two predicate-ordering probes (`child + releaseReady` and `self + managed`). Covers 100% of the four state labels and the 5 cascade rules in a 6-cell budget. |
| **Tier 2 (run on at least one P0 per OS)** | 8 cells: remaining `self` row + remaining `child` row | Closes out the "self always wins" and "child is the fallback" invariants. |
| **Tier 3 (run on desktop-Chrome only, representative sampling)** | 10 cells: the remaining spouse / dependent / other rows | Confirms the adult-non-child rows follow the same shape as parent. Spot-check each row. |

The 24-cell total must be traversed **at least once** across the full session set. Don't skip cells on the assumption that "parent behaves like spouse" — the plan is cheap insurance against a silent regression.

### The fixed test-matrix (relationship × control-model action)

Reproduces Tier 1 for determinism:

| # | Step 1 relationship | Step 4 default (from `DEFAULT_CONTROL_MODEL`) | Step 4 action | Expected Review-step badge | Expected state |
|---|---|---|---|---|---|
| 1 | Myself (`self`) | `managed` | Accept default | `Self-managed` (variant `secondary`, no dot) | `independentAlready` |
| 2 | Myself (`self`) | `managed` | Click `releaseReady` card | `Self-managed` (unchanged — self always wins) | `independentAlready` |
| 3 | Child | `independentLater` | Accept default | `Child managed` (variant `info`, no dot) | `childManaged` |
| 4 | Child | `independentLater` | Click `releaseReady` card | `Release Key set` (variant `outline`, **dot: true**) | `futureReleaseEligible` |
| 5 | Parent | `managed` | Accept default | **No release-readiness pill** (only `Protected`) | `null` |
| 6 | Parent | `managed` | Click `independentLater` card | `Handover planned` (variant `trust`, no dot) | `adultTransferPossible` |
| 7 | Parent | `managed` | Click `releaseReady` card | `Release Key set` (variant `outline`, **dot: true**) | `futureReleaseEligible` |

Run Tier 1 on every P0 device via the table above. The additional Tier 2 + Tier 3 runs can follow the same pattern, just varying relationship.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** use the `ml-auto flex flex-wrap items-center justify-end gap-xs` wrapper as the anchor — search for that class string or for the `data-slot="badge"` attribute Radix Badge renders.
- **Chrome DevTools → Accessibility pane:** confirm the `Protected` badge comes before the release-readiness badge in the accessibility tree. DOM order should match accessibility-tree order (no `aria-flowto` tricks).
- **NVDA speech viewer:** enable to read announcements without listening — useful for confirming DOM-order announcement of the two-pill cluster.
- **Firefox DevTools → Inspector → Check for Issues:** run on Review with `releaseReady` selected; should report zero contrast issues on either pill.

---

## 4. Test scenarios

All scenarios begin with the wizard open on Step 1 unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Derivation correctness across the 24-cell matrix (R1, R2, R3) — **the test-of-record**

For each cell in the **Tier 1** table above (or the full Appendix B matrix, device permitting):

1. Start the wizard. Pick the specified `relationship` on Step 1.
2. Advance through Step 2 (first name `Test`) and Step 3 (Skip). Land on Step 4.
3. Interact with the Control Setup section per the test-matrix row (accept default, or click the specified card).
4. Advance to Step 5 (Review).
5. Inspect the profile-card header pill cluster.

**Must hold:**
- The `Protected` pill renders first (DOM order), with variant `trust`, `dot: true`, text `Protected`, className `text-[9px]` — **unchanged from prior tickets** (R10).
- If the expected state is non-`null`: a release-readiness pill renders second, with the expected label + variant + `dot` from the test-matrix row.
- If the expected state is `null`: **no release-readiness pill appears in the DOM**. Inspect via Elements panel — the wrapper div contains only the single `Protected` `<span>` Badge element, no second sibling (R3).
- The two pills (when both present) sit in a single right-aligned flex row, both at `text-[9px]`, neither clipped, neither overflowing the header.

**Severity High findings:**
- Wrong state label on any cell (e.g. `child + releaseReady` rendering `Child managed` instead of `Release Key set`) — first-match-wins order violation.
- Missing release-readiness pill on a cell that should have one (e.g. `parent + releaseReady` rendering only `Protected`) — broken derivation.
- Extra release-readiness pill on a `null`-expected cell (e.g. `parent + managed` rendering `Self-managed` or any other label) — broken `null` handling.
- Wrong variant on a correctly-labeled state (e.g. `childManaged` rendering with `variant="secondary"` instead of `info`) — mapping regression.

### S2 — Predicate-ordering probe (R1, ADR-2) — **load-bearing edge-cell test**

Two cells in the 24-cell matrix are load-bearing for the first-match-wins cascade:

1. **`self + releaseReady`:** per ADR-2, `self` wins over `releaseReady`. Expected state: `independentAlready` (Badge reads `Self-managed`). If the cascade order were reversed (releaseReady-first), this cell would show `Release Key set`.
2. **`child + releaseReady`:** per ADR-2, `releaseReady` wins over the `child` fallback rule. Expected state: `futureReleaseEligible` (Badge reads `Release Key set` with dot). If the cascade order were reversed (child-first), this cell would show `Child managed`.

Run both cells on every P0 device. Log any deviation immediately — this is the silent-regression red line.

**Must hold:**
- `self + releaseReady` renders Badge `Self-managed` (variant `secondary`, no dot).
- `child + releaseReady` renders Badge `Release Key set` (variant `outline`, dot: true).

### S3 — Each of the four states renders with the expected label + variant + dot (R4, R5, R6, R7)

Four mini-scenarios, one per state. For each, pick a cell from the matrix known to produce that state, then inspect the pill:

| State | Any cell from | Expected Badge text | Expected `variant` | Expected `dot` |
|---|---|---|---|---|
| `childManaged` | child × any of `managed` / `sharedLater` / `independentLater` | `Child managed` | `info` | — |
| `futureReleaseEligible` | non-self × `releaseReady` | `Release Key set` | `outline` | ✅ |
| `adultTransferPossible` | non-child-adult × `independentLater` | `Handover planned` | `trust` | — |
| `independentAlready` | self × any control model | `Self-managed` | `secondary` | — |

**Must hold for each:**
- Badge `textContent` matches exactly — no extra whitespace, no truncation, no ellipsis on mobile.
- Badge `variant` classes match the shared `Badge` component's output for that variant. Visually cross-reference against the root README's Badge example rows.
- Only `futureReleaseEligible` has the dot. If `Child managed`, `Handover planned`, or `Self-managed` renders with a dot, that's Severity High (ADR-5 specifically reserves the dot for the `outline` state).

**Observation prompt:** do the four variant colours read as meaningfully distinct? Tester disagreement on the *choice* of variant (`trust` for `adultTransferPossible`, etc.) is Design feedback — ADR-5's rationale is in the design doc. Log as feedback, not a bug.

### S4 — Protected pill regression guard (R10) — **don't break prior tickets**

For every cell in the 24-cell matrix (across the full session sweep):

1. Reach Review with the chosen relationship + control-model.
2. Confirm the `Protected` pill is present, first in the cluster, with the exact same styling and text as before PD-835 shipped.

**Must hold:**
- `Protected` renders on 100% of cells (24/24). If any cell is missing `Protected`, PD-835 broke a pre-existing pill — Severity High.
- `Protected` variant is `trust`, `dot: true`, text `Protected`, className `text-[9px]`.
- `Protected` renders even on `null`-state cells — its visibility is independent of the release-readiness state.

### S5 — Pill cluster reflow across breakpoints (R8, R9)

On each P0 device, with `child + releaseReady` selected (the longest label pairing), verify the cluster behaviour:

| Viewport | Expected cluster | Verify |
|---|---|---|
| Narrow iPhone (~360px) | Two pills stack vertically on narrow cards; both right-aligned within the header flex row | No horizontal scroll, no pill clipping, neither pill reflows its own text to a second line |
| Wide iPhone (~428px) | Either both pills on one line or stacked — dependent on header-title width. Both must be right-aligned | Same — neither pill clips its own text |
| iPad portrait (768px) | Both pills on one line, right-aligned | No overlap with the profile-card title on the left; ≥ 8px gap between the card title and the pill cluster's left edge |
| iPad landscape (1024px) | Both pills on one line, generous spacing | No oddly-wide pills; `gap-xs` (4px) visible between them |
| Desktop (1280px+) | Both pills on one line | Same as iPad landscape |

**Must hold:**
- Both pills remain right-aligned within the header flex row at every size (`ml-auto` + `justify-end`).
- When the cluster wraps (narrow viewport), the release-readiness pill drops *below* the `Protected` pill — DOM order is preserved in the visual order (R8).
- Neither pill has `overflow: hidden` + ellipsis — the full label always reads.
- `gap-xs` spacing between pills is consistent (4px) whether they are on one line or stacked.

**Observation prompt on narrow viewports:** does the two-line cluster feel heavy on the card header? If *consistent* tester feedback says the header looks visually busy on narrow iPhone, that's Design feedback — the ADR's single-anchor-surface contract is deliberate; a redesign would re-open ADR-1.

### S6 — Zero interactive elements (R11, R12) — **load-bearing invariance test**

1. Reach Review with any non-`null` state. Two pills visible.
2. Click focus onto the profile-card header area.
3. Press Tab. Note where focus lands.
4. Try to click on the release-readiness pill.

**Must hold:**
- Tab does not visit either pill — focus moves from the profile-card area (if focusable) straight to the Continue button in the wizard footer.
- Clicking the release-readiness pill does nothing — no navigation, no popup, no tooltip, no menu.
- Inspecting the pill via DevTools shows it as a `<span>` (or whatever the Badge component renders as a presentational element), not a `<button>` or `<a>`.
- No `tabindex="0"` on the pill.
- No `onClick` handler attached.
- No `title` tooltip attribute causing a native browser tooltip on hover.

Severity High on any deviation. Making the badge clickable silently regresses ADR-4.

### S7 — Review-step re-render on back-navigate + change (R13, R14, R15)

**S7a — Change `controlModel`, re-visit Review (R14):**

1. Start wizard, pick `Parent` on Step 1. Advance to Step 4. Accept default (`managed`). Advance to Review.
2. Confirm the Review-step profile card has **only** the `Protected` pill (no release-readiness pill — `parent + managed` is `null`).
3. Click **Back** to Step 4. Pick `releaseReady`. Advance to Review.
4. Confirm the profile card now shows `Protected` + `Release Key set` with dot.
5. Click **Back** to Step 4. Pick `managed` again. Advance to Review.
6. Confirm the profile card has **only** the `Protected` pill again.

**Must hold:**
- Each Review re-render reflects the new `controlModel` without requiring a page refresh.
- No residual pill from a previous selection hangs around.
- The order of pills (DOM-order) stays `Protected` first, release-readiness second — never reversed.

**S7b — Change `relationship`, re-visit Review (R15):**

1. Start wizard, pick `Child` on Step 1. Advance to Step 4. Default is `independentLater`. Advance to Review.
2. Confirm Review shows `Protected` + `Child managed`.
3. Click all the way back to Step 1. Pick `Parent`. Advance to Step 4. The relationship-select handler resets `controlModel` to `DEFAULT_CONTROL_MODEL.parent` = `managed`. Advance to Review.
4. Confirm Review now shows **only** `Protected` (no release-readiness pill — `parent + managed` is `null`).

**Must hold:**
- Relationship change flows through to default-control-model reset and then to Review re-derivation.
- No stale `Child managed` pill appears when the user has switched to `parent`.

Severity High on any stale render.

### S8 — Screen reader announces both pills in DOM order (R19)

For each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack):

1. Reach Review with any non-`null` state (use `child + independentLater` for a representative `Child managed` case).
2. Navigate the screen reader to the profile-card header.
3. Read the cluster content.

**Must hold:**
- `Protected` is announced **first** — matches DOM order.
- The release-readiness label is announced **second** — e.g. `Protected, Child managed` or `Protected. Child managed.` depending on the AT's pause semantics.
- Badges are announced as separate entities (Badge components render as span-like presentational elements; no nested semantic nesting).
- The badge icon/dot is **not** read aloud on either pill — the dots are presentational (CSS pseudo-elements, not DOM-level).
- Navigating past the cluster, the AT moves on to the next Review-step content (summary rows) without re-announcing the pills.

**Severity High findings on this scenario:**
- Pills announced in reverse DOM order (release-readiness before `Protected`).
- One pill silently skipped (missing from the reading order).
- Either pill's dot read aloud (e.g. `Protected bullet point`).
- Pills announced as a single merged string (`Protected Child managed` without separation) — acceptable Medium unless it makes the two labels indistinguishable.

### S9 — No motion on the badge in v1, no regressions elsewhere (R18 corollary)

1. Turn on the OS-level "reduce motion" setting.
2. Run the Tier 1 test matrix.

**Must hold:**
- The release-readiness badge is **static** on first Review paint — no fade-in, no y-translate. (In v1 there was no motion to disable, but reduced motion should not *introduce* a visual glitch either.)
- The profile-card entrance animation still honours reduced motion on Review — no regression from prior tickets.
- Returning to Review after a back-navigate repaints the cluster instantly; no stale fade-in.

**Observation prompt:** if a tester suggests adding a motion entrance for the badge (e.g. "it would feel nicer with a fade"), that's Design feedback — ADR-4 declarative-only and ADR-1 single-anchor-surface keep v1 static on purpose.

### S10 — Microcopy parity end-to-end (R4)

On every P0 device, with the four different states exercised, confirm all the strings in **Appendix A** render **exactly** as listed.

**Must hold:**
- All four badge labels render verbatim: `Child managed`, `Release Key set`, `Handover planned`, `Self-managed`.
- The hyphen in `Self-managed` is U+002D (hyphen-minus), not an en-dash or minus-sign. Inspect via DevTools → `textContent` in the console.
- No "release key set" with a non-standard capitalisation — the label is `Release Key set` with exactly two capital letters (R and K).
- No ellipsis on mobile (`Child mana…` etc.) — the badge is `text-[9px]` and short; clipping would be an overflow bug, not a design limit.
- No age-hardcodes, CTA verbs, or instructions in any badge label — PD-838 tone rules. (The short labels trivially satisfy this, but verify on any future edit.)

Severity High on any string-level drift. The microcopy constant is the source of truth; the UI must match.

### S11 — Single-anchor-surface contract (R16, R17) — **negative test**

Verify the release-readiness badge appears **only** on the Review step and **only** inside the wizard-preview profile card:

1. Run the Tier 1 matrix, but at each step BEFORE Review, inspect the UI for any release-readiness label.
   - Step 1 (relationship grid): No badge anywhere.
   - Step 2 (details): No badge anywhere.
   - Step 3 (Health): No badge anywhere.
   - Step 4 (Control + Permissions): No badge on any of the four control-model cards, no badge on the Release Key intro block, no badge anywhere in the Permissions section.
2. After reaching Review and confirming the badge appears on the wizard-preview profile card, leave the wizard (via Cancel or Close).
3. Go to the dashboard.
4. Go to the Family Vault page. Inspect the profile-list / grid profile cards.
5. Open any existing profile's individual profile page (if accessible).

**Must hold:**
- The release-readiness badge does **not** render on any of the above surfaces in v1 (R17).
- Only the wizard-preview profile card on Review shows the badge.
- `FamilyProfileCard` (grid), `FamilyProfileListRow` (list), dashboard quick-action cards — all continue to render their pre-existing badges (`Active`, `New Profile`, etc.) exactly as before PD-835.

Severity High if the release-readiness badge leaks onto `FamilyProfileCard` or any dashboard surface — that would violate ADR-1's v1-scope decision (see deferred-decisions table).

### S12 — Exported API is still importable (R13) — **smoke test for the AC**

The parent AC says *"future release workflow can anchor to these states."* Verify the anchor surface is intact:

1. In the shipped bundle, open DevTools console on a page that has loaded the wizard module.
2. Verify the four exports are accessible via the module's public surface (specific mechanism depends on how the tester surfaces modules — via a debug hook, a devtools inspector, or by just inspecting the source bundle).

**Must hold:**
- `getReleaseReadinessState` is a function.
- `ReleaseReadinessState` type exists (TypeScript-level — via source inspection).
- `RELEASE_READINESS_COPY` object exists with all four states present and the `intro` block intact.
- `RELEASE_READINESS_ICONS` object exists with all four keys.

This scenario is best completed in a dev-flavoured build where the symbols aren't tree-shaken. On a production build, surface-inspection via TypeScript type output or the `src/components/family-vault/CreateProfileWizard.tsx` `export` keywords is sufficient proof.

### S13 — No Skip button on Step 5 / Review (regression guard from PD-822 / PD-834)

Same shape as PD-822 S15 / PD-834 S15. Re-run once per session to confirm PD-835's docs/impl passes didn't accidentally flip Step 5 into the `SKIPPABLE_STEP_INDICES` set:

1. Reach Review.
2. Inspect the wizard footer.

**Must hold:**
- No Skip button anywhere in the footer.
- `SKIPPABLE_STEP_INDICES` still contains only `[2]` (Step 3, Health — unchanged).

### S14 — Icon map is shipped dormant (R18) — **negative test**

1. Inspect the release-readiness Badge visually on every state.

**Must hold:**
- The badge's visible content is **text only** — no `<svg>` rendered inside the pill (`RELEASE_READINESS_ICONS` exists in the module but is not rendered by the v1 render site).
- No space / padding / gap suggesting a reserved slot for an icon that failed to render.
- Inspecting via DevTools shows the pill's only child is the text node (for badges without a dot) or a text node + a `::before` pseudo-element dot (for `futureReleaseEligible`).

Severity High if an `<svg>` appears inside any release-readiness pill — that would mean the dormant icon map has been accidentally wired to the Badge render.

### S15 — Co-existence with Review summary rows (R16)

1. Reach Review for `child + releaseReady` (exercises two `Release Key`-adjacent surfaces: the intro block's prior Step-4 appearance + the Review pill).
2. Read the Review step top-to-bottom.

**Must hold:**
- The profile-card header: `Protected` + `Release Key set` pills (2 pills, right-aligned, `text-[9px]`).
- Below the card: the standard Review-step summary rows render (Name, DOB if present, Relationship, Control model, etc.). The `Control model` row shows `You manage now, ready to release later` (from `CONTROL_STEP_COPY.options.releaseReady.reviewLabel`, unchanged).
- No duplication of release-readiness content anywhere else on Review — the badge is the single anchor.
- The existing `Control model` summary row and the new release-readiness badge are **not** confused as saying the same thing — they serve different purposes (control-model is the user's choice; release-readiness is the derived state label). Tester should confirm they read as complementary, not redundant.

**Observation prompt:** do the `Control model` row and the `Release Key set` badge feel redundant when both are on screen? If consistent tester feedback says yes, that's Design feedback — ADR-1's single-anchor-surface decision is deliberate; the badge is the state, the row is the choice.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Pill cluster wrapper | `ml-auto flex flex-wrap items-center justify-end gap-xs` — right-aligned within the header flex row, wraps cleanly on narrow |
| `Protected` pill | `variant="trust"`, `dot: true`, text `Protected`, className `text-[9px]` — **unchanged** from prior tickets |
| `childManaged` pill | `variant="info"`, no dot, text `Child managed`, className `text-[9px]` |
| `futureReleaseEligible` pill | `variant="outline"`, `dot: true`, text `Release Key set`, className `text-[9px]` |
| `adultTransferPossible` pill | `variant="trust"`, no dot, text `Handover planned`, className `text-[9px]` |
| `independentAlready` pill | `variant="secondary"`, no dot, text `Self-managed`, className `text-[9px]` |
| Pill spacing | `gap-xs` (4px) between pills whether on one line or stacked |
| Pill vertical alignment | Both pills align via `items-center` — visual mid-lines match |
| Dot visual parity | `Protected`'s dot and `Release Key set`'s dot (when on the same card) render at the same vertical position and the same size |
| Hover / focus states | None on either pill — zero interactive elements (R11) |
| Dark mode | All four variants remain perceptible; dot contrast ≥ 3:1 against pill background on both `trust` and `outline` variants |
| Icon inside pill | **Absent** in v1 (R18) |
| Cluster narrow-viewport wrap | `Protected` above, release-readiness below, both right-aligned |
| RTL safety | Out of scope unless RTL exists — defer to a follow-up if/when localised |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-19 |
| Tester | J. Buso |
| Device / OS | iPad (iOS 17.3), portrait |
| Browser / AT | Safari |
| Scenario | S1 (cell `child + releaseReady`) |
| Step to reproduce | 1. Pick Child on Step 1. 2. Advance to Step 4. 3. Click `releaseReady` card. 4. Advance to Review. 5. Inspect pill cluster. |
| Expected | `Protected` + `Release Key set` (variant `outline`, dot: true). |
| Actual | Only `Protected` + `Child managed` (variant `info`, no dot) renders. |
| Severity | **High** (fails R1 / ADR-2 — predicate-ordering regression; `child + releaseReady` should resolve to `futureReleaseEligible`, not `childManaged`) |
| Screenshot / video | `pd-837/ipad-portrait-s1-child-releaseready-wrong-state.png` |
| Suspected cause | The child-fallback rule is ahead of the `releaseReady` rule in the cascade — ADR-2's ordering was inverted somewhere. |
| Contract item | R1, ADR-2 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the release-readiness states unusable or actively misleading on a P0 platform. | 24-cell matrix has ≥ 3 wrong cells; or `Protected` pill missing on a Review card (PD-819-era regression); or the exported helper is not importable at all. |
| **High** | A must-hold check fails but a workaround exists. | One cell in the 24-cell matrix produces the wrong state (predicate ordering drift); wrong variant on a correctly-labeled state; release-readiness pill rendering on a `null`-expected cell; pill leaking onto `FamilyProfileCard`; tab lands on the badge. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | Two-pill cluster wraps awkwardly on one specific viewport; dot contrast in dark mode borderline; `Handover planned` and `Control model` summary row feel redundant (Design feedback borderline). |
| **Low** | Cosmetic nitpick not covered by the contract. | 1px gap difference between pills on Firefox; outline variant's border stroke looks slightly thinner on one OS. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device, **plus** the 24-cell Appendix B matrix filled in per-device. Then:

- **All P0 cells green + 24-cell matrix all correct → PD-837 passes.** Close with both matrices attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "the pill cluster looks busy", "`Handover planned` isn't clear", "should the dashboard also show this badge?") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-837 fixes.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should the badge also render on `FamilyProfileCard` / `FamilyProfileListRow` / the dashboard / the profile detail page?" | PD-835 ADR-1 (single-anchor-surface v1 decision to constrain blast radius). Log as Design feedback — the helper is exported, wiring is trivial for a follow-up ticket. Not a bug. |
| "Why do adult `parent + managed` profiles have no release-readiness badge?" | PD-835 ADR-3 (`null` is first-class; the 8 adult-non-child × `managed`/`sharedLater` cells intentionally have no placeholder). Not a bug. |
| "Should there be a fifth state for `sharedLater` / co-managed profiles?" | PD-835 ADR-3 deferred-decisions (*"fifth state for sharedLater / co-managed"*). Log as Design feedback if consistent, not a bug. |
| "Should the badge be clickable and open a release plan / handover wizard?" | PD-835 ADR-4 (declarative-only v1; extends PD-819 ADR-6 + PD-829 ADR-4 — mechanism is a deferred multi-ticket build). Not a bug. |
| "Should we add a *Coming soon* / *Available in v2* placeholder CTA near the badge?" | PD-835 ADR-4 + PD-829 ADR-4 (*"leaks roadmap into UI"*). Not a bug. |
| "Should the badge have a tooltip showing the `description` field?" | PD-835 ADR-4 (zero interactive elements). The longer-form copy is reserved for future surfaces with room for it. Not a bug. |
| "Should we use a different Badge variant for `adultTransferPossible` — `trust` feels too security-flavoured?" | PD-835 ADR-5 rationale (trust is the closest existing reservation for a continuity/handover theme). Design feedback only — reversing means introducing a new variant (out of v1 scope). |
| "Should `futureReleaseEligible`'s dot be removed?" | PD-835 ADR-5 (dot is the live/active signal reserved for the `outline` + Release Key context; mirrors the root README's `<Badge variant="outline" dot>Key Active</Badge>` example). Not a bug. |
| "Should we render the icon inside the pill?" | PD-835 ADR-6 + deferred-decisions (*"icon inside the v1 Badge — not planned for v1"*; the icon map is shipped dormant for future iconic surfaces). Log as Design feedback if consistent, not a bug. |
| "The predicate ordering feels wrong — shouldn't `releaseReady` always win regardless of relationship?" | PD-835 ADR-2 (self-always-wins is the sharpest signal; `releaseReady` wins over the child fallback but not over self). Not a bug; re-opening this inverts the 24-cell matrix. |
| "Should we persist the derived state on `CreateProfileData` for performance?" | PD-835 ADR-1 (derivation primitive, not stored field). Not a bug — derivation is O(1) constant-time string comparisons. |
| "Should the badge persist on Step 4 (so the user sees what they're about to get)?" | R16 / PD-835 ADR-1 (single-anchor-surface v1). The Release Key intro block on Step 4 already handles the "about to get" surface for `releaseReady` (PD-829). Not a bug. |
| "The word *Handover* / *Transfer* / *Release* feels legalese." | PD-838 §5 tone rules (three verbs were evaluated; *hand off / handover* won as warmer than *transfer*, less loaded than *release*). Design feedback only — a re-word cycle would require PD-838 re-visit. |

---

## 8. Out of scope

- Performance testing (the badge is one Badge component render; no perf concern).
- Full WCAG 2.2 audit (smoke test in S8 only).
- Network / offline behaviour (derivation is pure-function, client-side, no backend).
- Backend validation (no backend interaction; no persistence for release-readiness state — it's derived at render time).
- Hardware Back button on Android / browser Back gestures (pre-existing wizard behaviour; not changed by PD-835).
- Localisation / RTL (not yet adopted in the app; hyphen and curly-apostrophe rendering tested under current en-only assumptions).
- Visual redesign of the Badge component itself, new variant creation, or pill-cluster restructuring — PD-837 tests the shipped design, not alternatives.
- Telemetry / analytics on state-distribution across real users (deferred per ADR).
- The release **mechanism** itself — PD-835 is only the placeholder vocabulary; the mechanism is a future multi-ticket build.
- Rendering the badge on `FamilyProfileCard` / `FamilyProfileListRow` / dashboard / detail page — explicit v1-scope decision (ADR-1); tracked in the deferred-decisions table.
- Rendering the icon inside the pill — v1 is text-only per ADR-6 corollary; icon map is shipped dormant for future iconic surfaces.
- A fifth placeholder state for `sharedLater` / co-managed profiles — deferred per ADR-3.

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-837. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1 (24-cell derivation matrix), S2 (predicate-ordering probe), S3 (per-state parity), S4 (`Protected` regression), S6 (tab-flow + no-click invariance), S7 (re-render on back-navigate), S11 (single-anchor-surface negative tests on pre-Review steps + non-wizard surfaces), S12 (exported API smoke), S13 (no Skip button on Review), S14 (no icon in pill)** translate directly to Playwright scripts. S1 is the crown jewel — a loop over the 24-cell matrix with strict `textContent` / variant / dot assertions catches the entire predicate-ordering risk in one test. S6 is especially worth automating — DOM-level structural invariants are where silent regressions hide.
- **S5 (pill-cluster reflow across breakpoints — visual), S8 (screen-reader announcement order), S9 (reduced motion — OS setting), S10 (microcopy parity — font / hyphen rendering), S15 (co-existence with summary rows — visual sequencing)** stay **manual** — they need real viewports, real OS settings, real assistive tech, or a human's first-impression judgement.

So even once automation exists, this plan's "manual-only" scenarios remain the canonical cross-device test checklist. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `RELEASE_READINESS_COPY` at time of writing — if these have changed, re-run the plan against the new copy). Mirrors [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../usability/pd-838-release-readiness-placeholder-copy.md) §6.

### §A.1 — Per-state Badge labels (the only strings visible in v1)

| State | Badge label (verbatim) | Variant | Dot |
|---|---|---|---|
| `childManaged` | `Child managed` | `info` | — |
| `futureReleaseEligible` | `Release Key set` | `outline` | ✅ |
| `adultTransferPossible` | `Handover planned` | `trust` | — |
| `independentAlready` | `Self-managed` | `secondary` | — |

### §A.2 — Per-state `summary` strings (reserved, **not rendered in v1**)

These are stored in `RELEASE_READINESS_COPY.states[x].summary` for future `SummaryRow`-shaped surfaces but are not visible anywhere in v1. Do **not** fail a test if you can't find them on screen — their absence is correct for v1.

| State | Summary (verbatim) |
|---|---|
| `childManaged` | `Managed while they grow` |
| `futureReleaseEligible` | `Release Key ready` |
| `adultTransferPossible` | `Handover planned` |
| `independentAlready` | `Self-managed` |

### §A.3 — Per-state `description` strings (reserved, **not rendered in v1**)

Same note as §A.2 — these are reserved for future long-form surfaces.

| State | Description (verbatim) |
|---|---|
| `childManaged` | `You're managing this profile while they grow. You'll stay in charge until you decide the time is right to change that.` |
| `futureReleaseEligible` | `You've set a Release Key on this profile. It stays with you until you choose to hand it over — nothing runs on a timer.` |
| `adultTransferPossible` | `You're managing this profile today, with a clear path for them to take over when they're ready.` |
| `independentAlready` | `This profile belongs to you. You're already the one in charge — no handover needed.` |

### §A.4 — `intro` block (reserved, **not rendered in v1**)

- **Label:** `Release readiness`
- **Helper:** `A quick read on how this profile is currently set up — and what happens next if anything changes.`

### §A.5 — Character-level sanity checks

- **Hyphens (`-`, U+002D):** appear in `Self-managed` (the v1-visible label) and elsewhere in reserved copy. Verify this is hyphen-minus, not en-dash (U+2013) or minus-sign (U+2212). DevTools console: `document.querySelector('[data-state="self-managed"]')?.textContent.charCodeAt(4)` — expect `45` (hyphen-minus).
- **Em-dashes (`—`, U+2014):** appear in reserved `description` + `intro.helper` strings (not visible in v1). Confirmed present when those surfaces land in a future ticket.
- **Curly apostrophes (`'`, U+2019):** appear in reserved `description` strings (`"You're"`, `"You'll"`, `"You've"`, `"They're"`). Not visible in v1 — but verify none render as straight `'` (U+0027) when future surfaces render them.
- **No ASCII ellipsis (`...`):** not present; if any tester sees `...` in a badge label it's a truncation bug (pills should never ellipsize since all four labels are ≤ 16 characters at `text-[9px]`).
- **Capitalisation rules:** `Release Key` is a proper noun, both words capitalised, exactly as it appears in `RELEASE_KEY_COPY` (PD-833). Any drift to `release key` or `Release key` in the badge is Severity High.

### §A.6 — Badge context (surrounding strings on the Review-step profile card)

For orientation — these strings live *around* the badge cluster on the Review-step profile card and are **not** part of PD-837's parity check (they belong to earlier wizard tickets), but the tester should verify they still render to confirm no collateral regression:

- `Protected` badge — renders always, first in DOM order (R10 — regression guard).
- Profile card header: the first name + optional nickname from Step 2 (e.g. `Test` or `Test (Nickname)`).
- `Control model` summary row (below the card): one of `You manage this profile` / `You manage now, with a co-caregiver to add later` / `You manage now, they take over later` / `You manage now, ready to release later` (from `CONTROL_STEP_COPY.options[controlModel].reviewLabel`).

---

## 11. Appendix B — The 24-cell exhaustiveness matrix (the test-of-record)

Mirrors [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../usability/pd-838-release-readiness-placeholder-copy.md) §3. Every cell must produce exactly the state listed. The predicate is first-match-wins (ADR-2); the rule that matches first wins.

| # | Relationship | ControlModel | Expected state | Expected Badge | Predicate rule that fired |
|---|---|---|---|---|---|
| 1 | `self` | `managed` | `independentAlready` | `Self-managed` | Rule 1: self always wins |
| 2 | `self` | `sharedLater` | `independentAlready` | `Self-managed` | Rule 1: self always wins |
| 3 | `self` | `independentLater` | `independentAlready` | `Self-managed` | Rule 1: self always wins |
| 4 | `self` | `releaseReady` | `independentAlready` | `Self-managed` | Rule 1: self always wins (**load-bearing probe** — order-dependence test) |
| 5 | `child` | `managed` | `childManaged` | `Child managed` | Rule 4: child fallback |
| 6 | `child` | `sharedLater` | `childManaged` | `Child managed` | Rule 4: child fallback |
| 7 | `child` | `independentLater` | `childManaged` | `Child managed` | Rule 4: child fallback (rule 3 excluded by non-child clause) |
| 8 | `child` | `releaseReady` | `futureReleaseEligible` | `Release Key set` (dot) | Rule 2: releaseReady wins over child fallback (**load-bearing probe**) |
| 9 | `parent` | `managed` | `null` | **No pill** | All rules fall through → `null` |
| 10 | `parent` | `sharedLater` | `null` | **No pill** | All rules fall through → `null` |
| 11 | `parent` | `independentLater` | `adultTransferPossible` | `Handover planned` | Rule 3: non-child independentLater |
| 12 | `parent` | `releaseReady` | `futureReleaseEligible` | `Release Key set` (dot) | Rule 2: releaseReady |
| 13 | `spouse` | `managed` | `null` | **No pill** | All rules fall through → `null` |
| 14 | `spouse` | `sharedLater` | `null` | **No pill** | All rules fall through → `null` |
| 15 | `spouse` | `independentLater` | `adultTransferPossible` | `Handover planned` | Rule 3: non-child independentLater |
| 16 | `spouse` | `releaseReady` | `futureReleaseEligible` | `Release Key set` (dot) | Rule 2: releaseReady |
| 17 | `dependent` | `managed` | `null` | **No pill** | All rules fall through → `null` |
| 18 | `dependent` | `sharedLater` | `null` | **No pill** | All rules fall through → `null` |
| 19 | `dependent` | `independentLater` | `adultTransferPossible` | `Handover planned` | Rule 3: non-child independentLater |
| 20 | `dependent` | `releaseReady` | `futureReleaseEligible` | `Release Key set` (dot) | Rule 2: releaseReady |
| 21 | `other` | `managed` | `null` | **No pill** | All rules fall through → `null` |
| 22 | `other` | `sharedLater` | `null` | **No pill** | All rules fall through → `null` |
| 23 | `other` | `independentLater` | `adultTransferPossible` | `Handover planned` | Rule 3: non-child independentLater |
| 24 | `other` | `releaseReady` | `futureReleaseEligible` | `Release Key set` (dot) | Rule 2: releaseReady |

**Count summary:**

- `independentAlready` — 4 cells (all `self`)
- `childManaged` — 3 cells (`child + managed`/`sharedLater`/`independentLater`)
- `futureReleaseEligible` — 5 cells (all non-`self` × `releaseReady`)
- `adultTransferPossible` — 4 cells (non-child-adult × `independentLater`)
- `null` (no pill) — 8 cells (non-child-adult × `managed`/`sharedLater`)

**Total:** 24 cells, 16 rendering a release-readiness pill + 8 rendering none.

**Load-bearing probe cells:** #4 (`self + releaseReady`) and #8 (`child + releaseReady`). If either fails, the cascade order is wrong and the entire matrix needs re-verification.

---

## 12. Appendix C — Review-step profile card layout with a non-`null` release-readiness state

Tested in S1 and S15 — reproduced here for quick reference:

```
Review step profile card (top → bottom)
├── Profile card header (flex row)
│   ├── Avatar + first-name / nickname (left, flex-1)
│   └── Pill cluster (right, ml-auto flex flex-wrap items-center justify-end gap-xs)
│       ├── ▓▓▓ Badge "Protected" ▓▓▓                    ← existing (PD-819 era)
│       │     (variant=trust, dot=true, text-[9px])
│       └── ▓▓▓ Badge (release-readiness) ▓▓▓             ← new (PD-835)
│             (variant depends on state, text-[9px], dot: true only for futureReleaseEligible)
├── Card body: status / stats / separator
└── (below the card) Review summary rows
    ├── Relationship
    ├── DOB (if provided)
    ├── Control model                                     ← from CONTROL_STEP_COPY.options[x].reviewLabel
    ├── Permissions summary rows
    └── …
```

When the release-readiness state is `null` (8 of 24 cells), the cluster contains **only** the `Protected` Badge — the second Badge slot is absent from the DOM entirely (R3).

---

## 13. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-837 | Plan authored (agent handoff to human tester). Completes the PD-835 subtask set (PD-838 microcopy · PD-835 impl · PD-839 docs · PD-837 QA). Includes the canonical 24-cell exhaustiveness matrix (Appendix B) as the test-of-record, with cells #4 and #8 flagged as load-bearing predicate-ordering probes. |
