# PD-822 — Profile Control Setup Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-819 — Task 8.4 Build Profile Control Setup Step](https://glonextech.atlassian.net/browse/PD-819)
> **Subtask:** [PD-822 — Test Profile Control Step Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-822)
> **Artefact under test:**
> - Control Setup section rendered at the top of Step 4 by `CreateProfileWizard.tsx`.
> - Driving constants: `CONTROL_STEP_COPY` (copy), `DEFAULT_CONTROL_MODEL` (per-relationship defaults), `CONTROL_MODEL_ICONS` (icon pairing).
> - State field: `controlModel: ControlModel | null` on `CreateProfileData`.
> - Downstream surfaces: the pre-fill fired by Step 1's relationship-select handler, the Review step's `Control model` `SummaryRow`.
>
> **Design & ADRs:** [`docs/architecture/pd-819-profile-control-design.md`](../architecture/pd-819-profile-control-design.md) — ADR-1 through ADR-6.
>
> **Microcopy contract:** `CONTROL_STEP_COPY` — section strings, four options (`label` + `helper` + `confirmation` + `reviewLabel` + `iconHint`), and the `trust` bar message.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md) and [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md) — PD-715 and PD-814 established the format this doc follows.

---

## 1. Purpose

Validate that the Profile Control Setup selector on Step 4 is **discoverable, usable, and accessible** across the device / browser / assistive-tech matrix — with particular attention to:

- The **four-way radio-card selector** rendering correctly on every surface.
- The **per-relationship default pre-fill** firing correctly (one behaviour user-visible change the moment they pick a relationship).
- The **Review-step round-trip** (the `reviewLabel` for the chosen option reads back exactly).
- The **co-habitation** of the Control Setup section with the pre-existing Permissions section on the same step — two sections, two `<h3>`s, one Continue.

This test is explicitly **about device and browser parity** of the **existing UX contract** as shipped under PD-823. It is explicitly **not** a redesign round — any new affordance the tester wants (e.g. segmented control, tooltip on helper copy, inline examples of each arc) goes into a separate "Design feedback" tab per §7, not into PD-822 fixes. PD-819 ADR-5 explicitly chose the 4-card shape; ADR-6 explicitly deferred invite/handover flows. Those are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | Control Setup section renders at the **top** of Step 4, above the Permissions section, for **every** relationship selected on Step 1 | `renderPermissionsStep` in `CreateProfileWizard.tsx` |
| C2 | Four radio cards render in this exact order: **managed · sharedLater · independentLater · releaseReady** | `Object.keys(CONTROL_STEP_COPY.options)` ordering; also ADR-5 |
| C3 | Each card shows the exact `label` (bold), `helper` (small muted), and icon (`CONTROL_MODEL_ICONS`) from `CONTROL_STEP_COPY.options[model]` | Render loop in `renderPermissionsStep` |
| C4 | Section-level strings match `CONTROL_STEP_COPY.section.title` (`<h3>`) and `CONTROL_STEP_COPY.section.description` | JSX directly reads the constant |
| C5 | On Step 1, selecting a relationship **pre-fills** `controlModel` per `DEFAULT_CONTROL_MODEL`: `self/parent/spouse/dependent/other → managed`; `child → independentLater` | Relationship-select handler |
| C6 | Re-picking the **same** relationship on Step 1 **preserves** any deliberate Step-4 change (doesn't clobber it back to the default) | Handler's `d.relationship === option.value && d.controlModel ? ... : ...` branch |
| C7 | Picking a **different** relationship resets `controlModel` to the new relationship's default | Same handler, else branch |
| C8 | Exactly one card has `aria-checked="true"` at any moment; clicking a different card moves `aria-checked` atomically | React-controlled radiogroup |
| C9 | Visible selected state (primary border, 5%-tint background, checkmark badge, shadow) tracks `aria-checked` — no visual/state drift | `isSelected` class toggle + JSX checkmark conditional |
| C10 | Confirmation line (italic, small, muted) reads `CONTROL_STEP_COPY.options[selected].confirmation`, wrapped in `role="status"` + `aria-live="polite"` | Confirmation `<motion.p>` in `renderPermissionsStep` |
| C11 | Confirmation line **re-fires** on model switch (AnimatePresence keyed `control-confirmation-{model}`) so a new announcement is sent | AnimatePresence key |
| C12 | Trust bar is always visible, reads `CONTROL_STEP_COPY.trust`, uses the shared `TrustMessage` component with `Shield` icon | Trust JSX at bottom of section |
| C13 | **Permissions section** renders below the Control Setup section with its own `<h3 id="permissions-heading">` and four toggles — it is **not** inside the Control Setup's radiogroup | JSX `<section aria-labelledby="permissions-heading">` |
| C14 | Step-4 Continue is enabled from first render — no gate on Control Setup interaction (the default pre-fill counts as a valid choice) | `canAdvance` switch-case for step 3 returns `true` |
| C15 | Keyboard flow: Tab reaches the four cards as a radiogroup; ←/→ (or ↑/↓) navigate within the group; Enter or Space selects | Native `<button role="radio">` behaviour inherited from the browser |
| C16 | Each card's touch target ≥ **44 × 44 CSS px** — the card itself is the target, not just the icon | Tailwind `p-md` + card sizing |
| C17 | Reduced-motion: the checkmark-badge scale animation and the confirmation-line fade-in are suppressed; the step transition itself is already reduced-motion aware | `useReducedMotion()` guard on `initial` props |
| C18 | Review step renders a `SummaryRow` with label `Control model` and value `CONTROL_STEP_COPY.options[controlModel].reviewLabel` — **not** the card label | `renderReviewStep` JSX |
| C19 | **No Skip button** on Step 4 — the step is not in `SKIPPABLE_STEP_INDICES` (PD-806 ADR-2). The defaults make Continue-without-interaction an *act of acceptance*, not a skip | `SKIPPABLE_STEP_INDICES` excludes index `3` |
| C20 | Step-nav chip on Step 4 shows label `Control & access` with description `Who's in charge?` | `WIZARD_STEPS[3]` |

### PD-819 parent AC mapping

| PD-819 AC | How this test validates it |
|---|---|
| User defines how this profile is managed | C1 + C2 + C3 + C8 — the four-way selector is present, readable, and stateful. |
| Simple human language | C3 + S13 — every string is the verbatim copy from PD-821. |
| Clear options (all four arcs visible) | C2 + S1 — all four cards present; order is deterministic. |
| Consistent behavior across devices and browsers | The whole §4 / §5 matrix. |
| Nothing locked in | C10 + C12 — confirmation line reassures per-selection; trust bar reassures at all times. |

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

> **Why iPad is elevated to P0 for this ticket** (unlike PD-814 where iPad was P1): the Control Setup uses a `grid-cols-1 sm:grid-cols-2` layout. iPad portrait sits right on the Tailwind `sm` breakpoint threshold — it is the canonical device to catch a broken card-to-column ratio. If iPad portrait renders 1×4 instead of 2×2, or 2×2 with truncated helper copy, we want to know before ship.

### Assistive-tech matrix (smoke level — see S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **iPad portrait at the `sm` breakpoint:** helper copy for `independentLater` and `releaseReady` is the longest (~40–50 words). Verify the two right-hand cards don't clip or overflow (Scenario S1 / S15). This is the single most likely "oh that looks wrong" finding.
- **iOS Safari + AnimatePresence on the confirmation line:** the `control-confirmation-{model}` key re-fires a fade-in every click. Older iOS has been observed to stutter on rapid AnimatePresence swaps. Run S4 with the tester clicking between cards quickly (3+ switches in < 3 seconds) and watch for dropped announcements or visual flashes.
- **VoiceOver on iOS reading the combined `aria-label`:** each card carries `aria-label="{label} — {helper}"`. Verify the full string reads (not just the visible label), and that em-dashes render in the speech stream as natural pauses, not as the word "dash". If VO reads "hyphen hyphen" we have a character-substitution problem.
- **TalkBack announcing the confirmation line:** with `aria-live="polite"`, a model switch should produce a fresh announcement. TalkBack is known to de-dupe live-region announcements aggressively — if Android users never hear the confirmation after the first switch, that's the bug.
- **Dark mode and `bg-primary/5` selected state:** a 5%-tint background over a dark card might not read as "selected" on OLED displays. Verify contrast between selected and unselected cards is perceptible without colour vision (take a grayscale screenshot).
- **Re-pick-same-relationship semantics (C6):** this is the subtlest behaviour in the whole ticket. If the user walks back to Step 1 and re-clicks their current relationship, `controlModel` must persist any Step-4 deviation they made. Scenario S8 targets this specifically. Developers reading this plan should stress-test it before handing off.
- **Cross-field semantic oddity (`self` + `independentLater`):** picking `self` on Step 1 and then manually selecting "They'll take the reins one day" on Step 4 is semantically weird — *you* are *them*. PD-819 ADR-6 / ADR-3 explicitly decided not to warn, not to block, not to auto-correct. Testers seeing this as "confusing" should log it as **Design feedback**, not a bug (see §7).
- **Grid reflow at breakpoints between iPhone, iPad-portrait, iPad-landscape, desktop:** the only real layout breakpoint is `sm` (640px). Verify each step of the size continuum: narrow iPhone (360px), wide iPhone (428px), iPad portrait (768px), iPad landscape (1024px), desktop (1280px+). No middle state should have 1½ cards visible.
- **Step 4 "no Skip button" is a *negative* test:** it's the easiest thing to regress silently if the `SKIPPABLE_STEP_INDICES` set ever grows. Treat S14 with the same weight as S1 / S2 / S3.
- **Review-step `reviewLabel` (C18):** the card label and review label are *different strings* for all four options — verify Review reads `"You manage this profile"`, not `"You'll manage everything"`, for the `managed` option. Drift here is a PD-821 copy contract violation, not a CSS / React bug.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → start at Step 1. Because C5–C7 test pre-fill semantics that depend on Step 1, **do not** fast-forward past Step 1 for this plan. The pre-fill is half the feature.
- Pre-seed Step 2 (details) and Step 3 (Health) with the minimum needed to reach Step 4:
  - Step 2: first name = `Test`
  - Step 3: skip via the "Skip for now" button (tests Step-3 independence at zero cost).

### Tester kit

- Printed or on-laptop copy of this plan.
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- A fixed test matrix of **(relationship × action)** combinations to make Scenario S2 and S8 deterministic:

| Relationship | Expected default (S2) | Deliberate Step-4 change (S8) |
|---|---|---|
| Myself (`self`) | `managed` → card 1 selected | Pick `sharedLater` (card 2) |
| Child | `independentLater` → card 3 selected | Pick `releaseReady` (card 4) |
| Parent | `managed` → card 1 selected | Pick `independentLater` (card 3) |
| Spouse | `managed` → card 1 selected | Pick `sharedLater` (card 2) |
| Dependent | `managed` → card 1 selected | Pick `releaseReady` (card 4) |
| Other | `managed` → card 1 selected | Pick `independentLater` (card 3) |

### Accessibility inspector setup

- **Chrome DevTools → Accessibility pane:** use to verify `aria-checked`, `aria-labelledby`, and the computed accessible name on each card.
- **Safari Web Inspector → Audit:** use on iOS simulator / macOS to sanity-check the accessibility tree shape.
- **NVDA speech viewer:** enable to read announcements without listening — helpful for fast iteration.

---

## 4. Test scenarios

All scenarios begin with the wizard open on Step 1 unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester to write down anything surprising.

### S1 — Control Setup section renders correctly on Step 4

1. Pick `Myself` on Step 1. Advance through Step 2 (first name `Test`) and Step 3 (click Skip for now). Land on Step 4.

**Must hold:**
- An `<h3>` reading **"How will this profile be managed?"** is the first heading on Step 4 (C4).
- Below it, a short description reading **"Every profile has one person in charge to start with. Pick the arrangement that fits today — you can move between these as life evolves."** (C4).
- **Four cards** render in a 2×2 grid (desktop / iPad) or 1×4 column (phone), in this exact order: **You'll manage everything · You'll share care later · They'll take the reins one day · Hold it ready for them** (C2).
- Each card has an icon (ShieldCheck / Users / UserCheck / KeyRound respectively — see Appendix A), a bold label, and small muted helper copy matching `CONTROL_STEP_COPY.options[model]` (C3).
- Below the cards: an italic confirmation line reading **"Got it — you're in the driver's seat. You can bring others in whenever you like."** (the `managed` confirmation, because `self → managed` is the default — this is also a smoke test for C5).
- Below the confirmation line: a trust bar with a Shield icon, reading **"Every option is adjustable — nothing you choose here locks you in. You can bring others in, hand things over, or take them back whenever the moment's right."** (C12).
- Below the trust bar: a second `<h3>` reading **"Permissions"**, then the four toggle switches (C13).

### S2 — Default pre-fill fires for every relationship (C5)

Run this scenario **six times**, once per relationship. Each run:
1. Cancel / reopen the wizard to reset state.
2. On Step 1, pick the target relationship.
3. Advance through Steps 2 and 3 (skip Step 3).
4. On Step 4, observe which card is selected *without clicking anything*.

**Must hold (per the pre-test matrix):**
- `Myself` → card 1 (`managed`) selected.
- `Child` → **card 3 (`independentLater`)** selected — this is the only non-`managed` default.
- `Parent` → card 1 (`managed`) selected.
- `Spouse` → card 1 (`managed`) selected.
- `Dependent` → card 1 (`managed`) selected.
- `Other` → card 1 (`managed`) selected.
- In every run, the confirmation line already shows the pre-selected option's `confirmation` text on first paint (no flicker of "no selection" state).

**Observation prompt:** does the `Child → independentLater` default feel presumptuous? If *consistent* tester discomfort surfaces, log as **Design feedback** — PD-819 ADR-3 explicitly chose this default; reversing it needs product input, not a bug fix.

### S3 — Clicking a card changes the selection atomically (C8, C9)

1. Land on Step 4 (use the pre-test matrix, any relationship).
2. Click (desktop) or tap (mobile) each of the four cards, one at a time, in order.

**Must hold:**
- After each click, **exactly one** card has `aria-checked="true"` — verify via DevTools / accessibility inspector.
- The visual selected state (primary border, tinted background, checkmark badge) moves atomically from the previously-selected card to the newly-clicked one — no intermediate "both selected" frame.
- The previously-selected card's checkmark badge disappears; the newly-selected card's checkmark badge animates in (or appears instantly if reduced-motion is on).

### S4 — Confirmation line re-fires on switch (C10, C11)

1. Land on Step 4.
2. Click each card in order: managed → sharedLater → independentLater → releaseReady → back to managed.
3. Watch the confirmation line under the cards.

**Must hold:**
- After each click, the confirmation line updates to the newly-selected option's `confirmation` text. The four expected strings are in Appendix A §A.3.
- The fade/slide animation replays on each switch (unless reduced-motion is on — see S12).
- With a screen reader on, each switch produces a **new** polite announcement (C11) — TalkBack testers should specifically confirm this (see the platform risks note).

### S5 — Rapid clicking doesn't break the AnimatePresence layer

1. Land on Step 4.
2. Click all four cards in rapid succession (< 0.5s between clicks, 3+ cycles).

**Must hold:**
- No visual flash, duplicate confirmation-line element, or ghost card left in the DOM (open DevTools to confirm only one `role="radio"` has `aria-checked="true"`).
- The final-clicked card is the one selected when clicking stops.
- iOS Safari specifically: no jank on the step-footer area during the clicks (this is the platform most likely to glitch on a fast AnimatePresence loop — see the platform risks note).

### S6 — Keyboard-only flow (desktop) (C15)

1. Unplug / ignore the mouse. Land on Step 4 via keyboard.
2. Tab from the Step-4 heading into the page body until focus enters the first card.
3. Use ← / → (or ↑ / ↓) arrow keys to cycle through the four cards.
4. With focus on a non-default card, press **Enter** — verify selection moves.
5. Reset, focus another card, press **Space** — verify selection moves.
6. Tab *out* of the radiogroup — verify focus lands on the first Permissions toggle (the next focusable control below).

**Must hold:**
- Tabbing in lands focus on the **currently-selected** card (roving tabindex behaviour — this is what native `role="radio"` does).
- Arrow keys move the visual focus ring between cards **and** update `aria-checked` simultaneously (this is how browsers implement radiogroups natively; React isn't doing custom key handling for arrows).
- Both Enter and Space commit the selection.
- Focus ring visible on every card during traversal.
- Tabbing out lands on Permissions section's first toggle, not on the trust bar (which is non-interactive).

### S7 — Touch hit area (mobile only) (C16)

1. On a phone, land on Step 4.
2. Tap each card at its visual edges (top-left pixel, bottom-right pixel).

**Must hold:**
- Every edge tap registers on the first attempt.
- No accidental taps on the adjacent card.
- Effective hit area per card ≥ **44 × 44 CSS px** — the whole card is the button; no sub-target like "only the icon" should work. If a tap on the helper text area doesn't register, that's a Severity High finding.
- No double-tap-to-zoom triggers on iOS Safari.

### S8 — Re-picking the same relationship preserves Step-4 deviation (C6)

Per the pre-test matrix "deliberate change" column:

1. Pick `Parent` on Step 1. Advance to Step 4. Confirm `managed` is pre-selected.
2. On Step 4, click the `independentLater` card. Confirm it's now selected.
3. Click **Back** twice to return to Step 1.
4. Click `Parent` **again** (the same relationship).
5. Advance to Step 4.

**Must hold:**
- `independentLater` is **still** the selected card. `managed` is not re-imposed.
- The confirmation line shows the `independentLater` confirmation, not the `managed` one.

Repeat for at least two other relationships from the matrix to shake out any relationship-specific bugs.

### S9 — Switching to a different relationship resets to that relationship's default (C7)

1. Pick `Parent` on Step 1. Advance to Step 4. Click `sharedLater` (non-default for parent).
2. Click **Back** to Step 1.
3. Click `Child` (different relationship).
4. Advance to Step 4.

**Must hold:**
- `independentLater` is selected (child's default) — **not** `sharedLater` (the previous deliberate choice, which belonged to a different relationship).
- The confirmation line shows the `independentLater` confirmation.

### S10 — Step 4 Continue advances without Control Setup interaction (C14)

1. Land on Step 4 (any relationship).
2. Do **not** click any card, do **not** touch any permission toggle.
3. Click Continue.

**Must hold:**
- Advance to Step 5 (Review) succeeds.
- No validation error, no "please choose" warning.
- Review step shows a `Control model` row with the `reviewLabel` matching the pre-filled default.

### S11 — Screen reader announces everything in the Control Setup section

For each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack):

1. Land on Step 4.
2. Navigate sequentially through the Control Setup section.

**Must hold (announcements, order may vary by AT):**
- Heading: `How will this profile be managed? heading level 3` (C4).
- Section description is read.
- Radiogroup is announced, labelled by the `<h3>` via `aria-labelledby="control-setup-heading"`.
- For the first (currently-selected) card: the AT reads the combined `aria-label` (e.g. `You'll manage everything — You keep full control over records, uploads, and who sees what. A good default when you're the primary carer today.`), then `radio button, selected, 1 of 4`.
- Each subsequent card reads its own combined `aria-label` + `radio button, not selected, N of 4`.
- Clicking a different card triggers a fresh **polite** announcement of the new confirmation text (C11).
- The trust bar is read as a paragraph (not as a live region — the bar is static, per PD-819's accessibility checklist).
- The next heading read is `Permissions, heading level 3` (C13).

**Severity High findings on this scenario:**
- AT reads the visible `label` separately from the `aria-label` (double-read).
- AT reads `aria-checked` as "checked" rather than "selected" for some radios but not others (inconsistent across the four).
- TalkBack fails to announce the confirmation-line change on the 2nd or 3rd model switch (live-region de-dupe).

### S12 — Reduced motion (C17)

1. Turn on the OS-level "reduce motion" setting.
2. Land on Step 4. Click each card in turn.

**Must hold:**
- Checkmark badge **appears instantly** on selection — no scale-in animation.
- Confirmation line **changes text instantly** — no fade-in / slide.
- Step transition between Step 3 and Step 4 honours the existing reduced-motion policy (the wizard already does this; PD-823 must not regress it).
- No visible transform, no layout shift beyond the pure state update.

### S13 — Microcopy parity end-to-end (all surfaces)

On every P0 device, with the actual rendered UI, confirm all the strings in **Appendix A** render **exactly** as listed. Note specifically:

**Section block:**
- `CONTROL_STEP_COPY.section.title` — `<h3>` text.
- `CONTROL_STEP_COPY.section.description` — description paragraph.

**Per-option block (run for all four options — so 16 strings total):**
- `label` — bold card text.
- `helper` — muted card helper text.
- `confirmation` — italic confirmation line when that option is selected.
- `reviewLabel` — Review step `SummaryRow` value (covered by S14).

**Trust bar:**
- `CONTROL_STEP_COPY.trust` — reads exactly, including the em-dashes.

**Must hold:**
- All strings render exactly as listed (no truncation, no ellipsis on mobile, no character substitution like `--` for `—`).
- Em-dashes (`—`) render as a single character in every font context (Helvetica on iOS, Roboto on Android, system-ui on desktop).
- Smart quotes (`'`) render as curly apostrophes, not straight.

### S14 — Review step surfaces the exact `reviewLabel` (C18)

For each of the four control models:

1. Land on Step 4, pick the target model.
2. Advance to Step 5 (Review).

**Must hold:**
- A `Control model` `SummaryRow` is present on Review.
- The value reads exactly:

| Selected model | Expected Review value |
|---|---|
| managed | `You manage this profile` |
| sharedLater | `You manage now, co-caregiver joins later` |
| independentLater | `You manage now, they take over later` |
| releaseReady | `You manage now, ready to release later` |

- The `reviewLabel` is **different** from the card `label` (e.g. `managed` card says *"You'll manage everything"*, Review says *"You manage this profile"*). This is intentional per PD-821 — if Review ever shows the card label, that's a bug.

### S15 — Step 4 has no Skip button (C19) — negative test

1. Land on Step 4.
2. Inspect the footer visually and via DevTools.

**Must hold:**
- No Skip button anywhere in the footer (C19).
- Continue is the primary control; Back is the secondary.
- The `SKIPPABLE_STEP_INDICES` set still contains only `[2]` — confirm via source read or by visiting Step 3 and seeing Skip there, then Step 4 and not seeing it.

### S16 — Two-section co-habitation on Step 4 (C13)

1. Land on Step 4.
2. Use the browser's accessibility tree (DevTools → Accessibility) or VoiceOver's rotor (macOS/iOS) to list all headings on the step.

**Must hold:**
- Exactly two `<h3>`s on the step: `How will this profile be managed?` and `Permissions`.
- The two sections are siblings, not nested (Permissions is not inside Control Setup's radiogroup).
- Tabbing from the last Control Setup card (with Tab, not arrow keys) lands on the **first Permissions toggle**, not on the trust bar.
- Screen reader users can jump between the two sections by heading level.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Card height across all four in the grid | Equal — the tallest helper copy dictates the row height; no card visually shorter than its siblings |
| Card corner radius, border width, padding | Identical to the Step-1 relationship cards — `rounded-xl`, `border-2`, `p-md` |
| Icon badge size and colour states | 36 × 36 px; `bg-muted` unselected / `bg-primary text-white` selected; icon 18 px |
| Checkmark badge | 20 × 20 px primary-background circle, top-right of card; `Check` icon 12 px; visible only on selected |
| Hover tint (desktop only) | A subtle `hover:bg-teal-pale/30` tint on unselected cards; no tint on selected card |
| Focus ring on cards | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary` — identical between the four cards |
| Confirmation line typography | `text-[11px] italic text-foreground-secondary` — matches the retired PD-671 confirmation line and the Step-1 ownership explanation style |
| Trust bar | Shared `TrustMessage` component; Shield icon in `text-trust`; should look identical in visual language to the Step-4 "Always in control" bar that shipped before PD-823 (now replaced by `CONTROL_STEP_COPY.trust`) |
| Section spacing | `gap-lg` between Control Setup section and Permissions section; `gap-md` within each section |
| Dark mode (if supported by app or OS) | All four cards remain legible; selected state still distinguishable from unselected (≥ 3:1 contrast on border colour) |
| iPad portrait 2×2 grid | Two cards per row, four total, no helper-copy clipping |
| iPhone 1×4 stack | Four cards stacked, each full-width, consistent height within ±4 px |
| RTL safety | Out of scope unless RTL exists — defer to a follow-up if/when localised |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-18 |
| Tester | J. Buso |
| Device / OS | iPad (iOS 17.3), portrait |
| Browser / AT | Safari |
| Scenario | S1 (Control Setup renders) |
| Step to reproduce | 1. Pick Parent on Step 1. 2. Skip through to Step 4. 3. Observe grid layout. |
| Expected | 2×2 grid of four cards, no clipping. |
| Actual | The `releaseReady` card's helper text clips on the right edge; last word wrapped onto a 4th line that overflows the card padding. |
| Severity | **High** (fails C3 — helper copy must render fully) |
| Screenshot / video | `pd-822/ipad-portrait-s1-clip.png` |
| Suspected cause | `p-md` not enough horizontal padding for the longest helper copy at 768px width. |
| Contract item | C3 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the Control Setup unusable on a P0 platform. | Tapping a card on iOS Safari does nothing; or Review shows the wrong `reviewLabel` for all models. |
| **High** | A must-hold check fails but a workaround exists. | Helper copy clips on iPad portrait; or TalkBack de-dupes the 2nd confirmation announcement. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | Tester consistently confused by `sharedLater` vs. `releaseReady` helper distinction. |
| **Low** | Cosmetic nitpick not covered by the contract. | 1 px gap difference between cards on Firefox. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device. Then:

- **All P0 cells green → PD-822 passes.** Close with the matrix attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "the `child` default to `independentLater` feels presumptuous — should we default to `managed` instead?") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-822 fixes.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should we use a segmented control instead of 4 cards?" | PD-819 ADR-5 (rejected — helper copy doesn't fit; distinguishing `independentLater` vs. `releaseReady` requires the helper text). Design feedback only. |
| "Should `self` default to a different model than `managed`?" | PD-819 ADR-3 (safe-not-predictive). Design feedback only if *consistent* tester discomfort surfaces. |
| "Should `child` default to `managed` instead of `independentLater`?" | PD-819 ADR-3 (child is the PD-819 exemplar; only asymmetric case). Design feedback only. |
| "Should the `sharedLater` confirmation launch an invite flow?" | PD-819 ADR-6 (declarative-only v1). Not a bug. |
| "Should `independentLater` / `releaseReady` schedule a handover?" | PD-819 ADR-6 (declarative-only v1). Not a bug. |
| "Should we re-ask the control question on Step 1 for clarity?" | PD-819 ADR-1 (the Step-1 branch retired on purpose). Not a bug. |
| "Should the Step-1 relationship change *not* reset `controlModel` across relationship types?" | PD-819 ADR-3 (different relationship = different canonical arc = different safe default). File only if *consistent* tester confusion. |
| "Why are Control Setup and Permissions on the same step?" | PD-819 ADR-4 (intentional; PD-818 grouped them). Not a bug. |
| "Step 4 should have a Skip button like Step 3." | PD-806 ADR-2 and PD-819 ADR-4 (Permissions toggles have safe defaults → Continue is acceptance, not skip; adding Skip would muddle the frame). Not a bug. |
| "Card `label` and Review `reviewLabel` say different things — drift?" | PD-821 decision (intentional: card label is a choice-in-the-moment, review label is a declarative statement-of-state). Not a bug. |
| "managementPath is still referenced in an old PR / doc / Jira comment." | PD-819 ADR-2 (renamed to `controlModel`; historical mentions preserved as rename-history in the README and RETIRED callout). Not a bug. |

---

## 8. Out of scope

- Performance testing (Control Setup is four state mutations; no perf concern).
- Full WCAG 2.2 audit (smoke test in S11 only).
- Network / offline behaviour (Control Setup is purely client-side).
- Backend validation (no backend interaction on Step 4; no persistence for `controlModel` yet).
- Hardware Back button on Android / browser Back gestures (pre-existing wizard behaviour; not changed by PD-823 except for the semantics covered by S8 / S9).
- Localisation / RTL (not yet adopted in the app).
- Visual redesign of the radio-card shape or icon pairings — PD-822 tests the shipped design, not alternatives. Icon-review is listed as a deferred decision in PD-819 ADR change log but is not in PD-822's scope.
- Telemetry / analytics on which control model users pick (deferred per PD-819 ADR change log).
- Cross-step interactions between `controlModel` and Permissions toggles (e.g. does `independentLater` change the default of `emergencyAccess`? — currently: no, it doesn't; that's a deferred decision in PD-819 ADR-6).

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-822. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1, S2 (pre-fill per relationship — loopable), S3 (click state), S4 (confirmation switch), S5 (rapid click), S8 (re-pick same relationship preserves), S9 (different relationship resets), S10 (Continue without interaction), S14 (Review `reviewLabel`), S15 (no Skip on Step 4), S16 (two-section structure)** translate directly to Playwright scripts.
- **S6 (keyboard radiogroup arrow keys), S7 (touch hit area), S11 (screen reader announcements), S12 (reduced motion), S13 (microcopy visual render — font / em-dash rendering)** stay **manual** — they need real input hardware, real OS settings, real assistive tech, or a human's first-impression judgment.

So even once automation exists, this plan's "manual-only" scenarios remain the canonical cross-device test checklist. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `CONTROL_STEP_COPY` at time of writing — if these have changed, re-run the plan against the new copy).

### §A.1 — Section strings

- **Title (`<h3>`):** `How will this profile be managed?`
- **Description:** `Every profile has one person in charge to start with. Pick the arrangement that fits today — you can move between these as life evolves.`
- **Trust bar:** `Every option is adjustable — nothing you choose here locks you in. You can bring others in, hand things over, or take them back whenever the moment's right.`

### §A.2 — Card labels and helper copy (per option)

| # | Option key | Card label | Helper copy |
|---|---|---|---|
| 1 | `managed` | `You'll manage everything` | `You keep full control over records, uploads, and who sees what. A good default when you're the primary carer today.` |
| 2 | `sharedLater` | `You'll share care later` | `Start with you in charge, with the plan to bring a co-caregiver — a partner, a co-parent, or a sibling — into the loop down the road.` |
| 3 | `independentLater` | `They'll take the reins one day` | `You're managing this today, with a clear expectation that they'll take charge — like a teen on the path to independence, or a parent returning to self-management.` |
| 4 | `releaseReady` | `Hold it ready for them` | `You're managing this today, and you want the door open — so handover is one clean step if the time comes. Useful for adult dependents or situations where independence may return.` |

### §A.3 — Confirmation lines (italic, appears under cards when that option is selected)

| # | Option key | Confirmation text |
|---|---|---|
| 1 | `managed` | `Got it — you're in the driver's seat. You can bring others in whenever you like.` |
| 2 | `sharedLater` | `Nice — we'll keep it ready for you to add a co-caregiver whenever the moment's right.` |
| 3 | `independentLater` | `Understood — we'll set this up with a handover path in mind. No rush.` |
| 4 | `releaseReady` | `Perfect — we'll keep this profile ready to hand off whenever you need.` |

### §A.4 — Review step summary labels (`SummaryRow` value)

| # | Option key | Review label |
|---|---|---|
| 1 | `managed` | `You manage this profile` |
| 2 | `sharedLater` | `You manage now, co-caregiver joins later` |
| 3 | `independentLater` | `You manage now, they take over later` |
| 4 | `releaseReady` | `You manage now, ready to release later` |

### §A.5 — Icon pairings

| Option key | Icon (lucide-react) | `iconHint` string in `CONTROL_STEP_COPY.options.*.iconHint` |
|---|---|---|
| `managed` | `ShieldCheck` | `"ShieldCheck"` |
| `sharedLater` | `Users` | `"Users"` |
| `independentLater` | `UserCheck` | `"UserCheck"` |
| `releaseReady` | `KeyRound` | `"KeyRound"` |

(Note: the `iconHint` string is *advisory* — the actual component binding lives in `CONTROL_MODEL_ICONS`. Testers should verify the **rendered icon**, not the string.)

### §A.6 — Step nav chip (Step 4 active)

- **Step label:** `Control & access`
- **Description (chip subtitle):** `Who's in charge?`

---

## 11. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-822 | Plan authored (agent handoff to human tester). |
