# PD-814 — "Skip for Now" Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-806 — Task 8.3 Build "Skip for Now" UX Logic](https://glonextech.atlassian.net/browse/PD-806)
> **Subtask:** [PD-814 — Test 'Skip for Now' UX Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-814)
> **Artefact under test:**
> - Footer button rendered by `CreateProfileWizard.tsx` whenever `isSkippableStep` is true.
> - Driving constants: `SKIPPABLE_STEP_INDICES` (today: `Set([2])` — Step 3 / Health) and `WIZARD_SKIP_COPY`.
> - Step-nav chip description on Step 3 (also driven by `WIZARD_SKIP_COPY.stepChipDescription`).
> **Design & ADRs:** [`docs/architecture/pd-806-skip-for-now-design.md`](../architecture/pd-806-skip-for-now-design.md) — ADR-1 through ADR-6.
> **Microcopy contract:** `WIZARD_SKIP_COPY` constant + the existing `HEALTH_STEP_COPY.step.description` and `HEALTH_STEP_COPY.fields.trust.message`.
> **Companion plan to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md) — PD-715 established the format this doc follows.

---

## 1. Purpose

Validate that the explicit "Skip for now" footer button is **discoverable, usable, and accessible** on the device / browser matrix — and equally important, that it is **invisible and absent from the accessibility tree** on the steps where it should not appear.

This test is explicitly **about device and browser parity** of the **existing UX contract**. It is explicitly **not** a redesign round — any new affordance the tester wants (e.g. confirmation modal, toast on skip) goes into a separate "Design feedback" tab per §7, not into PD-814 fixes.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | Skip button **renders** in the footer when, and only when, `currentStep ∈ SKIPPABLE_STEP_INDICES` (today: Step 3 / Health) and the step is not the last step | `isSkippableStep` derivation in `CreateProfileWizard.tsx` |
| C2 | Skip button does **not** render — and is **absent from the accessibility tree** — on Steps 1, 2, 4, and 5 | Conditional `{isSkippableStep && …}` JSX (not `display: none`) |
| C3 | Visible label is `Skip for now` | `WIZARD_SKIP_COPY.buttonLabel` |
| C4 | `aria-label` is `Skip this step — you can fill it in later` | `WIZARD_SKIP_COPY.buttonAriaLabel` |
| C5 | Click / tap advances exactly one step (Step 3 → Step 4 / Permissions) | `handleSkip` |
| C6 | Keyboard activation: Enter and Space both advance (native `<button>` semantics inherited from shared `Button` primitive) | `Button.tsx` |
| C7 | Visible focus ring on the Skip button when reached via Tab | `Button.tsx` `focus-visible` styles |
| C8 | Tab order in footer: Back → "Step N of M" indicator (skipped, not focusable) → **Skip for now** → Continue | Source order in JSX |
| C9 | Touch target ≥ 44 × 44 CSS px effective hit area on touch devices | PD-806 ADR-4 + `touch-manipulation` class |
| C10 | Visual hierarchy: Continue remains the primary CTA — Skip uses `ghost` variant (transparent background) so it reads as available-but-not-pushed | PD-806 ADR-4 |
| C11 | Skipping does **not** mutate `formData` — anything typed before the click survives a Back navigation | `handleSkip` is `setCurrentStep((s) => s + 1)` only |
| C12 | Step-nav chip on Step 3 shows the description **`Skip anytime`** beneath the "Health" label | `WIZARD_STEPS[2].description` → `WIZARD_SKIP_COPY.stepChipDescription` |
| C13 | No reminder banner / toast / modal fires after Skip — the dashboard-side `IncompleteSetupBanner` is the only post-skip surface | PD-806 ADR-5 |
| C14 | Reduced-motion (OS setting) does not regress: Skip causes no animation beyond the existing wizard step transition | PD-806 ADR-1 / accessibility checklist |

### PD-806 parent AC mapping

| PD-806 AC | How this test validates it |
|---|---|
| Provide a clear option for users to skip non-essential steps | C1 + C3 + C12 — the button and the chip co-signal skippability. |
| Allow users to proceed without filling in optional information | C5 + C11 — Skip advances, formData preserved. |
| Consistent behavior and user experience across devices and browsers | The whole §4 / §5 matrix. |
| Skipping is a first-class outcome (no friction) | C13 — no confirmation, no toast, no banner. |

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
| Tablet | iPad (iOS 17+) | Safari | P1 |
| Tablet | Android tablet | Chrome | P2 |

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1/P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

### Assistive-tech matrix (smoke level — see S10 / S11)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **iOS Safari, `ghost` variant on touch:** the ghost variant's hover tint never fires on touch, so the button must read as actionable from its **label, padding, and position** alone. Verify Step-3 mobile users perceive it as a button (Scenario S2 / S4).
- **Mobile keyboards stuck open after Skip:** if the user typed something into a Health field and then taps Skip *without* dismissing the keyboard first, iOS / Android may keep the keyboard up after step transition. The next step (Permissions) has no text inputs — verify the keyboard dismisses cleanly when focus moves out of the input on step change (Scenario S5).
- **Android hardware Back button:** **out of scope** for PD-814 — current wizard behaviour for hardware Back is owned by the existing drawer/wizard logic and was not changed by PD-806. If observed behaviour differs from expectations, file as a separate ticket.
- **NVDA + Firefox `ghost` button focus ring:** the ghost variant relies on `focus-visible` for ring visibility. NVDA + Firefox combinations occasionally miss focus indicators. Verify ring is visible under keyboard navigation (Scenario S3).
- **iOS VoiceOver — rotor "Buttons" list:** confirm the entry reads as `Skip this step, you can fill it in later` (i.e. the `aria-label`) rather than `Skip for now` (the visible label). If both are read together (`Skip for now Skip this step …`) it is a stuttering bug.
- **Android TalkBack on the step chip:** verify the chip's "Skip anytime" description reads alongside the step label and is **not** announced as an interactive element — it's a `<span>` per `StepProgress`, but cross-platform TalkBack heuristics sometimes promote text near step indicators.
- **Reduced-motion (OS-level):** turn it on. Skip click triggers no new animation beyond the existing step transition; verify no regression vs. Continue click (Scenario S8).
- **Negative test importance:** the most common bug-class with conditionally-rendered controls is "the control leaks into other steps". Treat S1-negative (Skip absent from Steps 1/2/4/5) with equal weight to S1-positive.

---

## 3. Pre-test setup

### Environment
- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → pre-fill Step 1 (relationship + management) and Step 2 (first name) so testing starts at Step 3 with a clean Health step. Re-running the wizard from Step 1 every time wastes session minutes.

### Tester kit
- Printed or on-laptop copy of this plan.
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- A small set of fixed inputs so every device hits the same code paths:

| Label | Value | Why |
|---|---|---|
| Health step blank | (no input — open Step 3, do nothing, click Skip) | Tests "skip with empty form" — the canonical happy path. |
| Health step partially filled | `Allergies: Peanuts` chip + nothing else | Tests C11 — Back must show the Peanuts chip still present. |
| Health step deeply filled | All three tag fields with 2 chips each + provider name + insurance number | Tests C11 at the messy end — every field type must survive Skip → Back. |
| Step 4 sanity | After Skip, on Permissions, leave defaults and click Continue | Confirms Step 4 advances normally and never tries to render Skip. |

---

## 4. Test scenarios

All scenarios are run on **Step 3 (Health)** unless explicitly noted (S1-negative, S6, S7 explicitly walk other steps). Each scenario lists the **must-hold** checks and an **observation prompt** for the tester to write down anything surprising.

### S1 — Skip button visible only on Step 3 (positive + negative)
1. **Positive:** open the wizard, advance to Step 3. Confirm a button labelled **"Skip for now"** is visible in the footer.
2. **Negative:** navigate back to Step 1. Confirm **no** Skip button is anywhere in the footer.
3. **Negative:** advance to Step 2. Confirm **no** Skip button.
4. **Positive:** advance to Step 3 again. Confirm Skip is back.
5. **Negative:** advance past Step 3 to Step 4 (Permissions). Confirm **no** Skip button.
6. **Negative:** advance to Step 5 (Review). Confirm **no** Skip button.

**Must hold:**
- Skip button renders **only** on Step 3.
- On the negative steps the button is **not** in the DOM (open DevTools to confirm — this is C2: conditional rendering, not `display: none`).
- Continue button position does not visually shift between steps when Skip appears / disappears (Skip occupies its own footer slot; Continue's coordinates stay stable).

### S2 — Tap / click advances exactly one step
1. On Step 3, click (desktop) or tap (mobile) **Skip for now**.

**Must hold:**
- The wizard advances to Step 4 (Permissions).
- The advance happens once — no double-step (would land on Review, which is wrong).
- No confirmation modal, no toast, no banner appears (C13).
- The page does not scroll, no form submit fires, no full-page reload.

### S3 — Keyboard-only flow (desktop)
1. Unplug / ignore the mouse.
2. Tab from the last Health field through the footer.
3. Observe focus order: Back → "Step N of M" indicator (this should **skip** — it's a `<span>`, not interactive) → Skip → Continue.
4. With focus on Skip, press **Enter** — verify advance.
5. Reload, repeat to Step 3, focus Skip again, press **Space** — verify advance.

**Must hold:**
- Tab order matches C8.
- The "Step N of M" indicator is **not** focusable (`<span>`).
- Both Enter and Space activate Skip (C6).
- Focus ring visible on Skip during Tab traversal (C7).

### S4 — Touch hit area (mobile only)
1. On a mobile device with a Step 3 wizard open, attempt to tap **only** the Skip button — try a deliberately small / off-centre tap.

**Must hold:**
- Tap registers on the first attempt anywhere within the visible button rectangle.
- No accidental Continue press from a near-miss.
- Effective hit area meets **≥ 44 × 44 CSS px** (C9). If the visible button is smaller, the surrounding `touch-manipulation` padding must compensate. If two taps are required, file a finding (Severity High).
- On iOS Safari specifically: no double-tap-to-zoom triggers (the `touch-manipulation` class disables it). If zoom triggers, the class is missing or being overridden.

### S5 — Skip dismisses any open keyboard cleanly
1. On Step 3, focus the **Allergies** field so the on-screen keyboard pops up (mobile) or just sits in the input (desktop).
2. Without dismissing the keyboard, **tap Skip for now**.

**Must hold (mobile):**
- The on-screen keyboard dismisses before, during, or after the step transition — it must not still be on screen blocking Step 4.
- If the keyboard remains visible on Step 4 with no input focused, file a finding (Severity Medium — Step 4 has no text inputs to justify it).

**Must hold (desktop):**
- Focus moves cleanly off the Allergies input as the step transitions.

### S6 — `formData` survives Skip → Back (C11)
1. On Step 3, add `Peanuts` to allergies, fill `Dr Adebayo` as provider name.
2. Click **Skip for now**.
3. On Step 4 (Permissions), click **Back**.

**Must hold:**
- Returns to Step 3.
- The `Peanuts` chip is still present.
- The `Dr Adebayo` value is still in the provider name field.
- No "are you sure" dialog fires when going Back.

### S7 — Step 4 (Permissions) confirmed as not skippable
1. From Step 3, click Skip to reach Step 4.
2. Look for any Skip button in the footer.

**Must hold:**
- No Skip button on Step 4 (C2).
- Continue is enabled (Step 4 has no validation gating).
- Pressing Continue with no toggles touched advances normally — confirms PD-806 ADR-2's "act of acceptance" framing still works.

### S8 — Reduced motion
1. Turn on the OS-level "reduce motion" setting.
2. Repeat S1 (positive Step-3 case) and S2.

**Must hold:**
- Step transition between Step 3 and Step 4 honours the OS preference (the wizard's existing motion policy already does this; PD-806 must not regress it).
- No new animation kicks in on the Skip button itself (no transform, no scale).

### S9 — Step-nav chip "Skip anytime" announces correctly
1. With a screen reader on (any P0 in the AT matrix), navigate to Step 3 in the wizard.
2. Listen to the announcement when the active step indicator is reached.

**Must hold:**
- The reader announces both the step label (`Health`) and the description (`Skip anytime`) — order may vary by AT.
- The chip is **not** announced as a button or interactive element.
- No phantom "graphic" / "image" announcements (the icon is decorative).

### S10 — Skip button announces correctly across screen readers
1. With each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack), navigate to the Skip button on Step 3.

**Must hold:**
- Announcement uses the **`aria-label`** (`Skip this step, you can fill it in later`), not the visible label (`Skip for now`).
- The role is announced as `button`.
- The visible label is **not** double-read alongside the `aria-label` (e.g. "Skip for now Skip this step you can fill it in later") — if it is, the override is mis-configured and is a Severity High finding.
- Activating with the screen-reader's activate gesture (VO + Space, NVDA Enter, etc.) advances the wizard.

### S11 — Microcopy parity end-to-end
On every P0 device, with the actual rendered UI, confirm all five surfaces from the PD-816 audit are intact:

| # | Surface | Expected exact string |
|---|---|---|
| 1 | Step-nav chip on Step 3 | `Skip anytime` |
| 2 | Step subtitle on Step 3 | `Everything here is optional — add only what you have on hand. You can skip this step entirely and fill it in later.` |
| 3 | Footer button visible label | `Skip for now` |
| 4 | Footer button `aria-label` (DevTools / accessibility inspector) | `Skip this step — you can fill it in later` |
| 5 | Trust message footer on Step 3 | `Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you.` |

**Must hold:**
- All five strings render exactly as listed (no text truncation due to layout, no character substitution like `--` for `—`).
- Em-dashes (`—`) render as a single character, not as two hyphens. iOS Safari has historically rendered some em-dashes oddly under certain font fallbacks.

### S12 — Visual hierarchy preserved (C10)
On each P0 desktop browser, look at the Step-3 footer with no input focused.

**Must hold:**
- Continue is the most visually dominant control (filled `primary` variant).
- Skip reads as available-but-secondary (transparent background, label + subtle hover tint on hover).
- Back reads as tertiary (secondary variant on the far left).
- The order left-to-right is: Cancel/Back · "Step N of M" · Skip · Continue.

If a tester *automatically* reaches for Skip first (mistaking it for the primary action), record as a Severity Medium design finding — not a per-platform bug, but a hierarchy concern to surface to product.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Skip button height matches Continue height | Same `size="sm"` height in `Button.tsx` |
| Skip button label vertical alignment | Centred inside the button — no baseline drift vs. Continue |
| Hover tint on Skip (desktop only) | A subtle background tint appears on hover, then disappears on hover-out — colour-only, no transform |
| Focus ring on Skip vs. Continue | Same ring colour and width — `Button.tsx` ring tokens are shared |
| Skip slot empty on non-skippable steps | The slot is **gone**, not "blank" — no leftover whitespace that pushes Continue to a different x-coordinate |
| Dark mode (if the OS / browser is in dark mode or the app supports it) | Skip remains legible against the wizard footer background; contrast ratio ≥ 4.5:1 for text |
| Step chip "Skip anytime" type weight matches other chip descriptions | Same tone, same size, same colour as "Confirm & create" on Step 5 |
| RTL safety (if the app supports any RTL locale today) | Out of scope unless RTL exists — defer to a follow-up if/when localized |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-18 |
| Tester | J. Buso |
| Device / OS | iPhone 15 Pro, iOS 17.3 |
| Browser / AT | Safari + VoiceOver |
| Scenario | S10 (screen-reader announce) |
| Step to reproduce | 1. Open Step 3 with VoiceOver on. 2. Swipe-right to Skip button. |
| Expected | "Skip this step, you can fill it in later, button" |
| Actual | "Skip for now, Skip this step you can fill it in later, button" — visible label and `aria-label` both read |
| Severity | **High** (fails C4 / S10 must-hold) |
| Screenshot / video | `pd-814/ios-vo-s10.mp4` |
| Suspected cause | `aria-label` not overriding visible text under VO — possibly missing `aria-labelledby`-style override |
| Contract item | C4 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes Skip unusable on a P0 platform. | Tap on Skip does nothing on iOS Safari. |
| **High** | A must-hold check fails but a workaround exists. | Two taps required; or screen reader stutters label. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | Tester instinctively presses Skip thinking it's the primary action. |
| **Low** | Cosmetic nitpick not covered by the contract. | 1 px spacing difference between Skip and Continue on Edge. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device. Then:

- **All P0 cells green → PD-814 passes.** Close with the matrix attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "on mobile the ghost variant looks too quiet, users almost miss Skip — should we promote to a soft-secondary?") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-814 fixes. PD-806 ADR-1 / ADR-4 explicitly chose ghost; reversing that needs a fresh design conversation, not a bug fix.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should we add a confirmation modal?" | PD-806 ADR-1 (rejected — friction contradicts "skipping is a first-class outcome"). File only as Design feedback if testers *consistently* report regret. |
| "Should we show a banner on Review listing skipped steps?" | PD-806 ADR-5 (rejected — Review shows skipped data by omission). Same — Design feedback only. |
| "Should Step 4 also have Skip?" | PD-806 ADR-2 (rejected — Permissions toggles have safe defaults; pressing Continue is acceptance). Design feedback only. |
| "Trust message says 'come back whenever it suits you' but `aria-label` says 'fill it in later' — drift?" | PD-806 ADR-6 (intentional — different surfaces, different tonal jobs). Not a bug. |

---

## 8. Out of scope

- Performance testing (Skip is a single state mutation; no perf concern).
- Full WCAG 2.2 audit (smoke test in S9 / S10 only).
- Network / offline behaviour (Skip is purely client-side).
- Backend validation (no backend interaction on Skip).
- Hardware Back button on Android / browser Back gestures (pre-existing wizard behaviour; not changed by PD-806).
- Localization / RTL (not yet adopted in the app).
- Visual redesign of the ghost variant — PD-814 tests the shipped design, not alternatives.
- Telemetry / analytics on Skip clicks (deferred per PD-806 deferred-decisions table).

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-814. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1 (positive + negative), S2, S3 (keyboard), S6 (Skip → Back data preservation), S7 (Step 4 has no Skip), S11 (microcopy parity)** translate directly to Playwright scripts.
- **S4 (touch hit area), S5 (keyboard dismissal), S8 (reduced motion), S9 / S10 (screen reader announcement), S12 (visual hierarchy judgment)** stay **manual** — they need real input hardware, real OS settings, real assistive tech, or a human's first-impression judgment.

So even once automation exists, this plan's "manual-only" scenarios remain the canonical cross-device test checklist. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `WIZARD_SKIP_COPY` and `HEALTH_STEP_COPY` at time of writing — if these have changed, re-run the plan against the new copy):

### Skip button (footer)
- **Visible label:** `Skip for now`
- **`aria-label`:** `Skip this step — you can fill it in later`
- **Variant:** `ghost`
- **Position:** between the "Step N of M" indicator and Continue

### Step-nav chip (Step 3 active)
- **Step label:** `Health`
- **Description (chip subtitle):** `Skip anytime`

### Health step subtitle
- `Everything here is optional — add only what you have on hand. You can skip this step entirely and fill it in later.`

### Health step trust message footer
- `Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you.`

(Note: surfaces 1 & 4 share the canonical short recovery phrase **"fill it in later"**; surface 5 uses the warmer longer **"come back whenever it suits you"** — intentional emotional variation per PD-806 ADR-6.)

---

## 11. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-814 | Plan authored (agent handoff to human tester). |
