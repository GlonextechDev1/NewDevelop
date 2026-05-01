# PD-715 — `TagInput` Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-711 — Task 8.2 Build Tag Entry / Structured Field UX](https://glonextech.atlassian.net/browse/PD-711)
> **Subtask:** [PD-715 — Test Tag Entry / Structured Field UX Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-715)
> **Artefact under test:**
> - Primitive: `src/components/ui/TagInput.tsx`
> - Live consumers (all three fields on step 3 of Create Profile wizard): `allergies`, `conditions`, `medications` in `src/components/family-vault/CreateProfileWizard.tsx`
> **Design & ADRs:** [`docs/architecture/pd-706-health-basics-design.md`](../architecture/pd-706-health-basics-design.md) — ADR-2, ADR-8, ADR-9.
> **Microcopy contract:** `HEALTH_STEP_COPY` constant in `CreateProfileWizard.tsx`.

---

## 1. Purpose

Validate that `TagInput` behaves consistently and accessibly across the device / browser matrix — not by assertion from a single-machine dev loop, but with evidence from real input hardware.

This test is explicitly **about device and browser parity** of the **existing UX contract**. It is explicitly **not** a redesign round — any surface area the tester finds that is not in the contract below should be filed as a new ticket, not fixed in PD-715.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| C1 | Enter commits the current draft as a tag | `TagInput` keydown handler |
| C2 | Comma commits the current draft as a tag | `TagInput` keydown handler |
| C3 | Backspace on an empty draft removes the most recent tag | `TagInput` keydown handler |
| C4 | Blur commits any non-empty draft (no "lost my text") | `TagInput` onBlur |
| C5 | Duplicate tags are silently dropped (case-insensitive) | `TagInput` `commit()` |
| C6 | Per-chip ✕ button removes that tag and refocuses the input | `TagInput` `removeAt()` |
| C7 | Clicking anywhere inside the wrapper focuses the input | `TagInput` `handleWrapperMouseDown` |
| C8 | Focus ring wraps the whole wrapper when the input is focused | `focus-within:ring-2` |
| C9 | Helper text is announced by screen readers via `aria-describedby` | Per-field `helperText` / `helperId` |
| C10 | Each ✕ carries a descriptive, field-specific `aria-label` | e.g. `"Remove allergy: Penicillin"` |
| C11 | Wrapper never collapses below `min-h-[42px]` (no layout jump) | PD-712 polish |
| C12 | All three fields (allergies, conditions, medications) behave identically | Single primitive, three consumers |

### PD-711 parent AC mapping

| PD-711 AC | How this test validates it |
|---|---|
| Structured input feels clean and modern | Visual pass per device (font rendering, chip spacing, focus ring); any platform that degrades to a "broken textarea" look is a bug. |
| Supports future backend arrays/tags | Not user-facing; covered in PD-713 docs. Out of scope here. |
| Easy to add / remove entries | C1–C7 must hold on every target device. |
| Consistent with overall product style | Compared against `FormField` on the same step — chip strip and plain inputs must share the same focus-ring, corner radius, and text colour. |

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

### Known platform risks worth probing first

- **iOS Safari:** the comma key on the default on-screen keyboard is **on the second page** (`123` key) — C2 "comma commits" is easy to execute on desktop, may be friction on mobile. Enter remains one tap. **Not a bug** if users can still commit via Enter — the contract says "Enter *or* comma".
- **iOS Safari `onBlur` ordering:** when the user taps a chip's ✕ button, iOS fires `blur` on the input *before* the `click` on the button. The `onBlur` commit of the draft should not interfere with the remove action. Verify explicitly (Scenario S6).
- **Android Gboard autocorrect:** may auto-insert a trailing space or capitalise the first letter. Confirm that `commit()` still trims and de-dupes correctly.
- **Samsung Internet** is known to diverge on `focus-visible` — C8 focus ring may differ visually. Acceptable as long as the ring is *present*, not necessarily pixel-matched.
- **Safari (desktop + iOS)** is picky about keyboards vs. IME composition events. Commit-on-comma while typing an accented character should not fire mid-composition. Low risk with the current code (we read `e.key`), but worth one explicit check (Scenario S9).
- **Reduced-motion setting (OS-level):** turn it on. `TagInput` uses colour-only transitions, so nothing visually should disappear. Confirm no motion regressions.

---

## 3. Pre-test setup

### Environment
- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → pre-fill steps 1 and 2 so testing starts on step 3 with a clean Health step.

### Tester kit
- Printed or on-laptop copy of this plan.
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- A small set of fixed inputs so every device is tested with the same strings:

| Label | Value |
|---|---|
| Short string | `Peanuts` |
| String with trailing space | `Latex ` |
| String with embedded comma (edge-case) | `Dr Smith, MD` — should *not* be used as a single tag; enter it to verify comma splits correctly. |
| Duplicate (to test C5) | `peanuts` (lowercase of the first) |
| Long string (80 chars) | `Metformin 500 mg twice daily with meals (morning and evening only)` |
| Unicode / accent (composition test) | `Müller` + `café` |
| Empty submit attempt | just press Enter with no draft |

---

## 4. Test scenarios

All scenarios are run against **all three fields** (allergies, conditions, medications) unless otherwise stated. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester to write down anything surprising.

### S1 — Enter commits a tag
1. Focus the allergies field (tap / click the "Type an allergy and press Enter" placeholder).
2. Type `Peanuts`.
3. Press Enter.

**Must hold:**
- Chip appears above/inline with the input.
- Draft clears.
- Focus stays in the input.
- No page scroll, no form submission, no wizard step advance (PD-711 chips must not trigger Continue).

### S2 — Comma commits a tag
1. With the field still focused, type `Latex`.
2. Press `,`.

**Must hold:**
- Chip `Latex` appears.
- Draft clears (no stray comma visible anywhere).
- Trailing spaces stripped (C5 regex).

**Mobile-specific:** note whether the comma key required switching keyboard layouts. Not a bug if so — observation only.

### S3 — Blur commits pending draft
1. Type `Bee stings` (no Enter, no comma).
2. Tap / click outside the wrapper (e.g. into the blood-type dropdown).

**Must hold:**
- `Bee stings` becomes a chip.
- No "ghost" text left in the input.

### S4 — Backspace on empty draft removes last tag
1. With at least 2 chips present and the input empty, press Backspace.

**Must hold:**
- The most recent chip is removed.
- Focus stays in the input.
- No earlier chip is affected.

### S5 — Duplicate entry is silently dropped
1. Add `Peanuts` (if not already present), then type `peanuts` (lowercase) and press Enter.

**Must hold:**
- No second chip appears.
- Draft clears.
- No error message (by design — de-dup is silent per ADR).

### S6 — Remove via ✕ (touch & mouse)
1. **Desktop:** hover a chip. Observe the hover tint (PD-712). Click the ✕.
2. **Mobile:** tap the ✕ directly — measure with the device's accessibility "Touch accommodations" if unsure about hit size.

**Must hold (both):**
- Chip disappears.
- Focus returns to the input.
- No other chip is affected.
- On mobile, the tap must register on the first attempt — if it takes two tries to hit the ✕, file a finding (PD-712 aimed for ≥ 20 px effective hit area).

### S7 — Wrapper click focuses input
1. Click / tap on an **empty area** of the wrapper (not on a chip, not on the input).

**Must hold:**
- Input receives focus.
- Focus ring appears (visually — the whole wrapper gets the ring).

### S8 — Keyboard-only flow
1. Unplug / ignore the mouse.
2. Tab from the blood-type dropdown into the allergies field.
3. Type `Penicillin`, Enter.
4. Type `Ibuprofen`, Enter.
5. Tab once more — focus should move to the first chip's ✕ button (not back out of the field).
6. Space or Enter on the ✕ — chip removed, focus returns to the input.
7. Shift+Tab back.

**Must hold:**
- Tab order: blood-type → wrapper input → first ✕ → second ✕ → next field's wrapper input.
- Every focus step has a visible focus ring.
- `Space` or `Enter` on the ✕ button both remove the tag (standard button behaviour).

### S9 — IME / composition (macOS Safari, any device with accented-character keyboards)
1. Using an input method that requires composition (e.g. hold `u` on macOS Safari to get the accent popup), produce `Müller`.
2. Press Enter.

**Must hold:**
- `Müller` commits as a single tag, unchanged.
- No `e.preventDefault` on composition-end fires spuriously.

### S10 — Review step reflects tag state
1. Add 2 chips to each of allergies, conditions, medications.
2. Click Continue twice to reach the Review step.

**Must hold:**
- "Allergies: Peanuts, Latex" (or whatever was entered) appears, joined by ", ".
- Same for "Conditions" and "Medications".
- Going back and clearing all chips in one field → that row disappears from Review entirely (not a blank value).

### S11 — Reduced motion
1. Turn on the OS-level "reduce motion" setting.
2. Repeat S1, S6.

**Must hold:**
- No transform-based animations kick in on hover or focus.
- Chips appear / disappear without motion (colour-only).

### S12 — Screen reader smoke test (VoiceOver on macOS / iOS; TalkBack on Android; NVDA on Windows)
1. Navigate to the allergies field with the reader on.
2. Listen to the announcement on first focus.

**Must hold:**
- Announcement includes: label ("Allergies"), "optional", and the helper text ("Medications, foods, insect stings, latex… Press Enter or comma after each one.").
- After committing a chip, activating the ✕ button announces "Remove allergy: Peanuts, button".

**Scope note:** we're doing a smoke test, not a full a11y audit — full audit would be its own ticket.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per field. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Chip corner radius matches badge / button radius elsewhere on the step | `rounded-full` (chips) next to `rounded-xl` (wrapper) — deliberate hierarchy |
| Chip hover tint visible on desktop | `bg-primary/10` → `bg-primary/15` |
| Focus ring on wrapper matches `FormField` focus ring on the same page | Same `ring-primary/20`, same width |
| Wrapper empty vs. populated — no height jump | `min-h-[42px]` holds |
| Placeholder `"Type an allergy and press Enter"` visible only when 0 chips | Hidden when ≥ 1 chip |
| Empty-hint text (`"None added yet — that's fine."`) visible only when 0 chips | Hides as soon as 1 chip exists |
| Dark mode (if the OS / browser is in dark mode or the app is) | Chips remain legible; contrast ratio ≥ 4.5:1 |
| Font rendering of the lucide `X` icon | Crisp at 1× and 2× DPI; not pixelated on Windows Firefox (historic problem area) |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-18 |
| Tester | J. Buso |
| Device / OS | iPhone 15 Pro, iOS 17.3 |
| Browser | Safari |
| Scenario | S6 (remove via ✕) |
| Field | Medications |
| Step to reproduce | 1. Add 3 medication tags. 2. Tap ✕ on the middle one. |
| Expected | Chip disappears, focus returns to input. |
| Actual | First tap dismisses the keyboard but does not remove the chip. Second tap removes it. |
| Severity | **High** (fails C6) |
| Screenshot / video | `pd-715/ios-safari-s6.mp4` |
| Suspected cause | iOS `blur` fires before `click`; blur commit is stealing the tap? |
| Contract item | C6 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the field unusable on a P0 platform. | Enter does not commit on iOS Safari. |
| **High** | A must-hold check fails but a workaround exists. | ✕ requires two taps. |
| **Medium** | Visual / consistency drift that breaks the "clean and modern" AC. | Focus ring invisible on Firefox Windows. |
| **Low** | Cosmetic nitpick not covered by the contract. | Chip right-padding looks 1 px tight on Samsung Internet. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device. Then:

- **All P0 cells green → PD-715 passes.** Close with the matrix attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding that the tester believes is a **design question rather than a bug** (e.g. "on mobile the comma keyboard shift is mildly painful — should we add a dedicated 'Add' button?") goes into a separate "Design feedback" tab, not the bug log. Those become candidates for a follow-up design spike, not PD-715 fixes.

---

## 8. Out of scope

- Performance testing (we're not rendering hundreds of chips; a hard cap is a deferred decision — see ADR section).
- Full WCAG 2.2 audit (smoke test in S12 only).
- Network / offline behaviour (no async work in `TagInput`).
- Backend validation (no backend yet).
- Any field outside the three `TagInput` consumers.
- Visual redesign — PD-715 tests the shipped design, not alternatives.

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-715. The repo has no frontend test framework today, and the deferred-infrastructure ticket we opened during PD-706 owns that work. When it lands:

- S1 through S5, S8, S10 translate directly to Playwright scripts.
- S6 (touch), S7 (click-wrapper), S9 (IME), S11 (reduced motion), S12 (screen reader) stay **manual** — they need real input hardware, real OS settings, or real assistive tech.

So even once automation exists, this plan's "manual-only" scenarios remain the canonical cross-device test checklist. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `HEALTH_STEP_COPY` at time of writing — if these have changed, re-run the plan against the new copy):

### Allergies
- **Label:** `Allergies (optional)`
- **Helper:** `Medications, foods, insect stings, latex… Press Enter or comma after each one.`
- **Placeholder:** `Type an allergy and press Enter`
- **Empty hint:** `None added yet — that's fine.`
- **Remove label:** `Remove allergy: <tag>`

### Ongoing conditions
- **Label:** `Ongoing conditions (optional)`
- **Helper:** `One condition per tag — things a provider should know about. Press Enter or comma after each.`
- **Placeholder:** `Type a condition and press Enter`
- **Empty hint:** `None added yet — no pressure.`
- **Remove label:** `Remove condition: <tag>`

### Current medications
- **Label:** `Current medications (optional)`
- **Helper:** `Names alone are fine — add dose or frequency if you know it. Press Enter or comma after each.`
- **Placeholder:** `Type a medication and press Enter`
- **Empty hint:** `Nothing added yet — that's fine.`
- **Remove label:** `Remove medication: <tag>`

---

## 11. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-715 | Plan authored (agent handoff to human tester). |
