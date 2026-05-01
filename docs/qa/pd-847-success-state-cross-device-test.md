# PD-847 — Confirmation / Success State Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-846 — Task 8.8 Build Confirmation / Success State](https://glonextech.atlassian.net/browse/PD-846)
> **Subtask:** [PD-847 — Test Success State Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-847)
> **Artefact under test:**
> - The post-submit Success state inside the Create Profile wizard, rendered by the file-local `<SuccessState>` component in `src/components/family-vault/CreateProfileWizard.tsx`.
> - Driving constants: `SUCCESS_STATE_COPY` (single source of truth for every Success-state string — heading, sub-line, three CTA labels, trust line — three of which are functions of `firstName`).
> - Driving type: `SubmittedProfileSnapshot` (the read-only ferry capturing `profileId` / `firstName` / `lastName` / `nickname` / `relationship` / `releaseReadinessState` / `submittedAt` at submit-time).
> - Driving state: `submittedProfile: SubmittedProfileSnapshot | null` (the single render gate); `successHeadingRef` (the focus-management anchor).
> - Driving handlers: `handleNext` (last-step branch — sets snapshot, defers `resetWizard()`); `handleClose` (clears snapshot + resets + closes); `handleGoToProfile` / `handleUploadFirstRecord` / `handleCreateAnother` (the three CTA handlers); the focus-management `useEffect`.
> - Composed-from constants: `RELEASE_READINESS_COPY.states[state].badge` / `.badgeVariant` / `.badgeDot` (drives the conditional release-readiness pill on the Success profile-card header) and the `RELATIONSHIPS` map (drives the relationship label on the profile card). PD-847 verifies the **composition shape**, not the sub-constants — those were validated under PD-822 / PD-837 / PD-844 respectively.
> - Upstream surfaces: every wizard step (PD-647 / PD-654 / PD-661 / PD-677 / PD-682 / PD-686 / PD-706 / PD-806 / PD-819 / PD-829 / PD-835 / PD-841) feeds the snapshot via `formData` at submit-time. PD-847 validates that the snapshot captures the *right* fields and that Success renders them faithfully — not the wizard's data-entry surfaces themselves.
>
> **Design & ADRs:** [`docs/architecture/pd-846-success-state-design.md`](../architecture/pd-846-success-state-design.md) — ADR-1 (greenfield-not-audit) · ADR-2 (step-replacement surface inside same Drawer / Option B) · ADR-3 (one-message-three-CTAs is the contract; additive elements catalogued + rejected) · ADR-4 (acknowledgment-not-celebration tone rule) · ADR-5 (primary / secondary / tertiary CTA hierarchy) · ADR-6 (deferred `resetWizard()` + wired-to-existing-routes — no `Coming soon`).
>
> **Microcopy & surface-shape contract:** [`docs/usability/pd-849-success-state-copy.md`](../usability/pd-849-success-state-copy.md) — the single source of truth for every string, the AC-coverage map, the six surface-shape options table (A-F) with Option B verdict, the §10.1 12-step implementation outline that PD-850 followed verbatim, and the §10.2 six candidate ADRs that ratified into PD-848. This plan's Appendix A mirrors the strings; Appendix B mirrors the section-presence × profile-shape matrix. If this plan disagrees with the microcopy doc, the microcopy doc wins.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md), [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](./pd-834-release-key-intro-cross-device-test.md), [`docs/qa/pd-837-release-readiness-cross-device-test.md`](./pd-837-release-readiness-cross-device-test.md), [`docs/qa/pd-844-profile-review-screen-cross-device-test.md`](./pd-844-profile-review-screen-cross-device-test.md) — this doc follows the same shape, adapted for a **terminal greenfield surface** with personalised microcopy, three real-route CTAs, programmatic focus management, and a deferred-`resetWizard()` lifecycle contract.

---

## 1. Purpose

Validate that the Confirmation / Success State is **structurally correct, microcopy-faithful, focus-managed, route-honest, and accessibly navigable** across the device / browser / assistive-tech matrix — with particular attention to:

- **Section presence + element ordering** (the test-of-record). The seven Success elements must render in DOM order: profile preview card → success heading → success sub-line → primary CTA → secondary CTA → tertiary CTA → closing trust message. A wrong order or a missing element is Severity High. Unlike PD-844's five-section presence sweep, Success has **no per-input conditional sections** — every successful submission renders the same seven elements (the only conditional element is the release-readiness pill on the profile preview card; see R5).
- **One load-bearing edge test:** the wizard chrome (Step Progress strip + footer navigation: Back / step indicator / Skip / Continue) must be **entirely absent** from the DOM when `submittedProfile !== null` (ADR-2's step-replacement contract). A stale Step Progress strip showing `Step 5 of 5` on Success would dilute the surface; a stray footer with a `Continue` button on Success would be a Severity Blocker (the user would think they had another step).
- **`firstName` substitution sweep** (ADR-4). Three Success strings interpolate `firstName` (heading, primary CTA label, trust line). Each must render the user's typed-in first name verbatim, with the curly apostrophe `'` (U+2019) for the possessive — not the straight apostrophe `'` (U+0027). Names ending in `s` (e.g. `Chris`, `Lucas`) must produce `Chris's`, `Lucas's` — modern style guide rule (Chicago / Oxford / AP all agree). Names with diacritics (`José`, `Müller`) must render unchanged through the interpolation.
- **Acknowledgment-not-celebration banned-strings sweep** (ADR-4). The Success surface's tone register is **acknowledgment**; celebration vocabulary is banned. The banned strings (`Congratulations`, `Welcome`, `You did it`, `Yay`, `Awesome`, `Great job`, `Fantastic`, `Way to go`, any `!`, any emoji, `Coming soon`, `View Profile` Title-Case, `Upload Records` Title-Case + plural, `Add Another Profile` Title-Case, `Profile created`, `Done` as a CTA label, `Close` as a CTA label, `Profile #<id>`) must not appear anywhere in Success's rendered output. This is a finite regression sweep PD-847 owns.
- **Three CTAs in primary / secondary / tertiary visual hierarchy** (ADR-5). The three buttons must use `<Button variant="primary">` / `<Button variant="secondary">` / `<Button variant="ghost">` in that exact DOM order. Equal-weight buttons (e.g. all three `primary`) is a Severity High finding (regresses ADR-5; turns the surface into a chooser screen). All three are full-width vertically stacked — side-by-side layout is also a Severity High finding (breaks responsive parity + 44×44px touch-target compliance).
- **CTA navigation parity** (ADR-6 part B). Each CTA must lead to the contracted destination: primary → `/family-vault/[profileId]` (where `profileId` is the snapshot's `crypto.randomUUID()`); secondary → `/uploads?profile=<profileId>` (same UUID carried as query param); tertiary → in-Drawer reset to Step 1 (no route change, Drawer stays open). Each CTA must also dismiss the Drawer (primary + secondary) or NOT dismiss it (tertiary). A `Coming soon` toast / a no-op handler / a wrong destination is Severity High.
- **Deferred-`resetWizard()` lifecycle** (ADR-6 part A) — *the load-bearing implementation difference between PD-846 and every prior wizard ticket*. Submitting on Step 5 must NOT call `resetWizard()` immediately; the snapshot must survive until the user dismisses (via Drawer Close X / Escape / outside-click / primary CTA / secondary CTA) or restarts (via tertiary CTA). Re-opening the Drawer after a successful submission must always start fresh on Step 1 with `submittedProfile === null` and `formData` reset to its initial shape.
- **Programmatic heading focus on entry** (ADR's accessibility checklist). When `submittedProfile` transitions from `null` to non-null, the `useEffect` must call `successHeadingRef.current?.focus()`. Screen readers must announce the success heading **first** (before sub-line, before CTAs). The heading must have `tabIndex={-1}` so it can receive programmatic focus without being a Tab target. A subsequent Tab from the heading must skip the heading and land on the primary CTA.
- **Single-anchor release-readiness on Success** (mirrors PD-835 ADR-1; explicit contrast with PD-841 ADR-5). The profile preview card's pill cluster carries the `Protected` pill always plus the release-readiness pill conditionally. There must be **no** body *Status* row on Success — PD-841 ADR-5's two-surface echo applies to Review only. A stray *Release readiness* section appearing on Success is a Severity High finding (regresses ADR-3's one-message-three-CTAs contract).
- **Drawer chrome regression guard** (ADR-2). The Drawer header (`Create Profile` `<h2>` + Close X button) must remain visible and functional on Success — they live above the conditional render. Drawer Close (X), Escape, and outside-click must all trigger `handleClose` which clears `submittedProfile` + resets + closes. Drawer focus-trap must continue to cycle through whatever focusable elements exist on Success (three CTAs + Close X).
- **Re-render correctness on `Create another profile`** (the snapshot-cleanup contract). Tapping the tertiary CTA must clear `submittedProfile` (returning the wizard to Step 1) without flickering, without leaking the prior snapshot's `firstName` into the empty Step 1 form, and without leaving stale focus on the no-longer-mounted heading.

This test is explicitly **about device and browser parity** of the **existing UX contract** as shipped under PD-850. It is **not** a redesign round — any new affordance the tester wants (a fourth CTA, celebration animation, countdown auto-dismiss, sharing CTA, body Status row mirroring PD-841 ADR-5, edit-profile CTA, save-as-draft) goes into a separate **"Design feedback"** tab per §7 and maps to an existing ADR. PD-846 ADR-1 chose greenfield; ADR-2 pinned the step-replacement surface; ADR-3 pinned the one-message-three-CTAs contract; ADR-4 pinned acknowledgment-not-celebration; ADR-5 pinned the primary/secondary/tertiary hierarchy; ADR-6 pinned deferred-`resetWizard()` + wired-to-existing-routes. Those are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| R1 | The Success state is rendered by a single ternary on `submittedProfile === null` at the wizard's main return. When `null`, Step Progress + step body + footer navigation render. When non-null, only `<SuccessState>` renders — wrapped in a `<motion.div key="success">` so it picks up the existing wizard step-fade animation | `CreateProfileWizard.tsx` main return; ADR-2 |
| R2 | Seven elements render inside `<SuccessState>` in DOM order: profile preview card → success heading (`<h3>`) → success sub-line (`<p>`) → primary CTA (`<button>` via shared `<Button>`) → secondary CTA → tertiary CTA → closing `<TrustMessage>`. No other elements between them, no other elements after the trust line | `<SuccessState>` JSX; ADR-3 |
| R3 | The success heading is a real semantic `<h3>` with `tabIndex={-1}` and `ref={successHeadingRef}`. Its text matches `SUCCESS_STATE_COPY.heading(submittedProfile.firstName)` exactly: `<firstName>'s profile is ready.` (curly apostrophe U+2019, terminal period) | `<SuccessState>` JSX; ADR-4 |
| R4 | The success sub-line is a real `<p>` element with text matching `SUCCESS_STATE_COPY.subline` exactly: `Everything's saved. Here's where to go next.` (two curly apostrophes, two terminal periods, no exclamation mark) | `<SuccessState>` JSX; ADR-4 |
| R5 | The profile preview card renders: avatar (initials or relationship-type icon if no name) + `<firstName> <lastName>` (or just `<firstName>` if `lastName` is blank) + nickname inline if present (`(<nickname>)`) + relationship label sourced from the `RELATIONSHIPS` map. The status-pill cluster on the card header renders: `<Badge variant="trust" dot>Protected</Badge>` always; `<Badge variant={badgeVariant} dot={badgeDot}>{badge}</Badge>` only when `submittedProfile.releaseReadinessState !== null` (sourced from `RELEASE_READINESS_COPY.states[state]`) | `<SuccessState>` JSX; PD-835 ADR-1 preservation |
| R6 | **There is no body *Status* row on Success.** The release-readiness state appears **only** on the header pill cluster (R5). PD-841 ADR-5's two-surface echo applies to Review only — Success preserves PD-835 ADR-1's *single anchor surface* invariant | ADR-3; explicit contrast with PD-841 ADR-5 |
| R7 | The three CTAs render in this order with these variants: (1) primary — `<Button variant="primary" className="w-full" size="md">{SUCCESS_STATE_COPY.ctas.goToProfile.label(firstName)}</Button>`; (2) secondary — `<Button variant="secondary" className="w-full" size="md">{SUCCESS_STATE_COPY.ctas.uploadFirstRecord.label}</Button>`; (3) tertiary — `<Button variant="ghost" className="w-full" size="md">{SUCCESS_STATE_COPY.ctas.createAnother.label}</Button>`. All three are **full-width vertically stacked**, not side-by-side. Each guarantees a 44×44px minimum touch target via `size="md"` (`h-10`). No icons on any CTA | `<SuccessState>` JSX; ADR-5 |
| R8 | The three CTA labels match the constants verbatim: primary reads `Go to <firstName>'s profile` (curly apostrophe in `<firstName>'s`, no terminal punctuation); secondary reads `Upload first record` (sentence case, no terminal punctuation); tertiary reads `Create another profile` (sentence case, no terminal punctuation) | `SUCCESS_STATE_COPY.ctas.*`; ADR-4 |
| R9 | Tapping the primary CTA navigates to `/family-vault/${submittedProfile.profileId}` AND calls `handleClose()` (which clears the snapshot + resets the wizard + closes the Drawer). The destination route exists today (`src/app/(protected)/family-vault/[profileId]/page.tsx`); the synthetic UUID may produce a 404 / empty-state on the destination page in v1 — this is the explicitly-deferred backend integration point and NOT a PD-847 finding | `handleGoToProfile`; ADR-6 part B |
| R10 | Tapping the secondary CTA navigates to `/uploads?profile=${submittedProfile.profileId}` AND calls `handleClose()`. The destination route exists today (`src/app/(protected)/uploads/page.tsx`); the query param is forward-compatible (the page is not required to consume it in v1) — also NOT a PD-847 finding if the uploads page ignores the param | `handleUploadFirstRecord`; ADR-6 part B |
| R11 | Tapping the tertiary CTA clears `submittedProfile` AND calls `resetWizard()` — but does **NOT** call `onClose()`. The Drawer stays open; the user lands back on Step 1 with `formData` at its initial shape; the wizard's step-fade animation plays as on a fresh open. No flicker of the prior snapshot's data, no stale Step Progress, no leaked focus on the unmounted success heading | `handleCreateAnother`; ADR-6 part A |
| R12 | The closing `TrustMessage` reads exactly: `<firstName>'s profile lives in your Family Vault — protected and ready when you are.` (curly apostrophe U+2019 in `<firstName>'s`, em-dash U+2014 before `protected`, terminal period). Rendered via the shared `<TrustMessage icon={ShieldCheck} color="trust">` primitive — same primitive every other wizard step uses for its trust message | `SUCCESS_STATE_COPY.trustLine(firstName)`; ADR-3 (structural-rhythm preservation) |
| R13 | **Wizard chrome suppression on Success:** when `submittedProfile !== null`, the Step Progress strip (with its border-b wrapper), the per-step `motion.div` content area (other than the success body), and the entire footer navigation (Back / step indicator / Skip / Continue / Create Profile) are ALL absent from the DOM — not `display: none`, not `visibility: hidden`, but absent. DevTools console: `document.body.innerText.includes('Step 5 of 5')` should return `false` on Success; `document.querySelector('button[type="submit"]')?.textContent.includes('Create Profile')` should be falsy | `CreateProfileWizard.tsx` conditional render; ADR-2 |
| R14 | **Drawer chrome preservation on Success:** the Drawer header (`<h2>Create Profile</h2>` + Close X button) remains visible and functional. Drawer Close (X), Escape, and outside-click all trigger `handleClose` → clears snapshot + resets wizard + closes Drawer. Re-opening the Drawer after dismissal lands on Step 1 with `submittedProfile === null` and `formData` at initial shape | `<Drawer>` chrome unchanged by PD-850; ADR-2 |
| R15 | **Programmatic heading focus on entry:** when `submittedProfile` transitions from `null` to non-null, the `useEffect` calls `successHeadingRef.current?.focus()`. The success heading receives focus before any other element. Screen readers (NVDA, JAWS, VoiceOver, TalkBack) announce the heading text first | `useEffect([submittedProfile])`; ADR's a11y checklist |
| R16 | **Heading is `tabIndex={-1}`, not Tab-reachable:** subsequent Tab presses from the focused heading walk to the primary CTA, then secondary, then tertiary, then the Drawer Close X. Tab does NOT cycle back to the heading. Reverse Tab (Shift+Tab) walks the same elements in reverse order | `<SuccessState>` JSX; ADR's a11y checklist |
| R17 | **`aria-live="polite"` + `aria-atomic="true"` on the success message body** (heading + sub-line wrapper). Belt-and-braces fallback in case focus management has a hiccup under HMR or transition animations. The CTAs are NOT inside the live region — they're announced when the user Tabs to them, not when they appear | `<SuccessState>` JSX; ADR's a11y checklist |
| R18 | **Acknowledgment-not-celebration banned-strings sweep:** the Success-state rendered output contains zero occurrences of any of the banned strings enumerated in §A.3. The em-dash (`—`, U+2014) is **allowed** — it appears in the trust line. The interpunct (` · `, U+00B7) does NOT appear on Success (no joined values; that pattern lives on Review). The hyphen-minus `-` is allowed in `Self-managed` (release-readiness state) and in `text-foreground-secondary` Tailwind class names | ADR-4; PD-849 §5.2 |
| R19 | **CTA `firstName` substitution:** the heading's `<firstName>'s` and the primary CTA's `Go to <firstName>'s profile` and the trust line's `<firstName>'s` all interpolate `submittedProfile.firstName` verbatim. The possessive uses the curly apostrophe U+2019 (not the straight U+0027). Names ending in `s` produce `Chris's`, `Lucas's`. Names with diacritics (`José`, `Müller`) render unchanged. Names with hyphens (`Mary-Jane`) render unchanged. Names with apostrophes (`O'Brien`) render with the user-typed apostrophe preserved | `SUCCESS_STATE_COPY.heading` / `.ctas.goToProfile.label` / `.trustLine`; ADR-4 |
| R20 | **Snapshot-cleanup on `Create another profile`:** after tapping the tertiary CTA, the wizard re-renders Step 1 with `formData.firstName === ""`, `formData.relationship === null`, `formData.controlModel === null`, etc. The prior snapshot's data does NOT leak into the empty Step 1 form. `submittedProfile` is `null`. The success heading element is unmounted (no zombie `<h3>` in the DOM) | `handleCreateAnother`; ADR-6 part A; ADR's a11y checklist |
| R21 | **Snapshot survives across CTA taps:** between the moment the user taps Create Profile on Review and the moment they tap any of the three CTAs (or dismiss via Drawer Close X / Escape / outside-click), the `submittedProfile` snapshot remains stable. No background re-render flips it to `null` mid-interaction. No `formData` mutation can affect it (the snapshot is a copy, not a reference) | `useState<SubmittedProfileSnapshot \| null>`; ADR-6 part A |
| R22 | **`onComplete` fires before snapshot capture:** in `handleNext`'s last-step branch, `onComplete?.(formData)` is called **before** `setSubmittedProfile(...)`. This sequencing is load-bearing for any future telemetry / analytics integration — the page-level callback receives the form data before any UI state transition. PD-847 verifies the call order via DevTools console.log instrumentation; production code is unchanged | `handleNext`'s last-step branch; ADR-6 part A |
| R23 | **No `Coming soon` strings anywhere on Success.** None of the three CTAs is a placeholder. Each has a real handler that either navigates or restarts the wizard. Tapping any CTA does NOT toast `Coming soon`, `Implementation pending`, `Feature not available`, or any equivalent. The wizard's declarative-only stance (PD-806 §6 / PD-829 ADR-4 / PD-835 ADR-4 / PD-841 ADR-1) extends to Success | ADR-6 part B |
| R24 | **Heading hierarchy on Success:** Drawer's `<h2>` (`Create Profile`) → success surface's `<h3>` (`<firstName>'s profile is ready.`). No `<h4>` levels (Success is a single moment, not a multi-section surface — contrast with Review's 5×`<h4>`). Heading-jump nav (NVDA `H` key, VoiceOver rotor → headings, TalkBack reading-by-headings) lists exactly two headings on Success | ADR's a11y checklist |
| R25 | **Reduced motion:** the success surface's `<motion.div key="success">` enters with the existing wizard step-fade animation. Under `prefers-reduced-motion: reduce`, the existing `useReducedMotion()` hook in the wizard suppresses the fade (`initial={reduceMotion ? false : { opacity: 0, x: 20 }}`). PD-850 introduces no new motion. No oscillation when transitioning from Step 5 → Success → tertiary CTA → Step 1 with reduced motion on | `useReducedMotion()`; ADR-2 |
| R26 | **Single-anchor release-readiness on Success** (PD-835 ADR-1 preservation): the release-readiness pill on the profile preview card uses the same `RELEASE_READINESS_COPY.states[state].badge` / `.badgeVariant` / `.badgeDot` triple PD-844 validates on Review's profile-card header. The state was captured at submit-time as part of the snapshot, so it survives any subsequent `formData` reset (e.g. after `Create another profile`'s `resetWizard()` call, the snapshot — and therefore the pill — is also cleared, but only because `submittedProfile` itself is set to `null` and `<SuccessState>` unmounts entirely) | PD-835 ADR-1; ADR-6 part A |
| R27 | **External wizard API stable:** the `<CreateProfileWizard>` component's prop signature (`open` / `onClose` / `onComplete`) is unchanged by PD-850. Page-level callers (`src/app/(protected)/family-vault/page.tsx`) do not need to change for Success to work. PD-847 confirms this by inspecting the component's exported props and confirming `family-vault/page.tsx` was NOT touched by PD-850 | ADR-1 |

### PD-846 parent AC mapping

| PD-846 AC bullet | How this test validates it |
|---|---|
| *"After profile creation, show: success message"* | S1 (element presence) + S2 (heading + sub-line content) + R3 + R4 — the heading + sub-line render as the first two visible elements after the profile preview card, with personalised content. |
| *"After profile creation, show: 'Go to Profile'"* | S1 + S3 (CTA hierarchy) + S6 (CTA navigation) + R7 + R8 + R9 — the primary CTA renders first in the CTA stack with the `primary` variant, label includes `firstName`, and tap navigates to `/family-vault/[profileId]` + dismisses the Drawer. |
| *"After profile creation, show: 'Upload First Record'"* | S1 + S3 + S6 + R7 + R8 + R10 — the secondary CTA renders second with the `secondary` variant, fixed label `Upload first record`, and tap navigates to `/uploads?profile=<profileId>` + dismisses the Drawer. |
| *"After profile creation, show: 'Create Another Profile'"* | S1 + S3 + S7 + R7 + R8 + R11 + R20 — the tertiary CTA renders third with the `ghost` variant, fixed label `Create another profile`, and tap clears the snapshot + resets the wizard but keeps the Drawer open — landing the user back on Step 1 with `formData` at initial shape. |
| *"AC: success feels meaningful and actionable"* | S2 (the heading + sub-line *meaningfully* name the just-created subject + acknowledge completion) + S6/S7 (the three CTAs *actionably* lead somewhere real today) + S5 (banned-strings sweep enforcing the acknowledgment-not-celebration register) + S8 (programmatic focus management ensures the acknowledgment is the **first thing announced** by screen readers — meaningful for assistive-tech users too). |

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

> **Why iPhone narrow-portrait is the riskiest viewport for this ticket** (different failure mode from PD-844): the three CTAs are full-width vertically stacked. On a 360px viewport, the primary CTA's label `Go to <firstName>'s profile` can run to ~24-30 chars with a long first name (`Mary-Jane`'s profile, `Maximilian`'s profile). A label that wraps to two lines is **acceptable** — `<Button>` handles wrap natively — but the touch target must remain ≥44px tall after the wrap. Run S3 + S9 with shape **D** (long-name probe) on iPhone portrait first.

> **Why iPad portrait stays P0** (same rationale as PD-837 / PD-844): the profile preview card's pill cluster (`Protected` + conditional release-readiness pill) is preserved verbatim from PD-835's contract. Re-run S4 to confirm PD-850 didn't regress that cluster on the Success surface.

### Assistive-tech matrix (the screen-reader test-of-record — see S8 + S10)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **Programmatic focus on the heading is the load-bearing a11y test for this ticket** (different from PD-844, which has no focus-on-entry contract). The `useEffect([submittedProfile])` calls `successHeadingRef.current?.focus()` — if any of the following regress, the test fails:
  - The heading's `tabIndex={-1}` is removed (focus call would no-op on a focusable-by-default `<h3>`-without-tabindex per WCAG, but in practice browsers will accept the focus — the regression here is subtler).
  - The `useEffect`'s dependency array drifts from `[submittedProfile]` to `[]` (effect runs once on mount only — would still work for the first transition but break under HMR).
  - The `successHeadingRef` is created with `null` initial value but never attached via `ref={successHeadingRef}` on the `<h3>`.
  - The `useEffect` runs before the heading mounts (race condition under React 18 concurrent rendering — would fix by using `useLayoutEffect`).
  - A future Drawer-level `autoFocus` attribute steals focus from the heading.

  Verify with NVDA's *speech viewer* on Windows: the first announcement after the surface enters should be the heading text. Verify with VoiceOver iOS: tapping Create Profile on Step 5, then waiting silently — VoiceOver should announce the heading without any user action (focus was set programmatically). If VoiceOver instead announces the profile preview card's avatar first, focus management failed.

- **Step Progress + footer suppression on Success** (R13) is a finite, mechanical check with high blast-radius if it regresses. The DOM should NOT contain a Step Progress `<ol>` or any of `Back` / `Continue` / `Create Profile` / `Skip for now` button text when `submittedProfile !== null`. Use DevTools → Elements panel → search for `Step 5 of 5` and `Create Profile` — both should yield zero matches inside the wizard body when on Success. If either matches, the conditional render is broken.

- **Banned-strings sweep is finite and mechanical:** PD-846 banned celebration vocabulary (ADR-4) and unbuilt-flow placeholders (ADR-6 part B). PD-847's job is to confirm those bans actually held in PD-850's implementation. Use DevTools → console → run the script in S5. Zero matches expected. A single match is Severity High (regression to authoring debt or unimplemented stub).

- **`firstName` interpolation is the personalisation contract.** Three slots interpolate `firstName`. Test with at least four name shapes:
  - Standard short name (`Sarah`) — sanity check.
  - Name ending in `s` (`Chris`, `Lucas`) — verifies the possessive is `Chris's`, not `Chris'` (the rendered template uses `${firstName}\u2019s` which appends an `s` after the apostrophe — modern style guide rule).
  - Name with diacritic (`José`, `Müller`, `Renée`) — verifies Unicode character pass-through.
  - Long name (`Maximilian`, `Mary-Jane`) — verifies the primary CTA label wraps cleanly on narrow viewports.

  All four must work; the curly apostrophe must be U+2019, not U+0027.

- **CTA navigation on iOS Safari** has historical Drawer-close-then-route-change race conditions (the Drawer's exit animation may race the `router.push` if both fire in the same tick). Verify on iPhone Safari: tap primary CTA → Drawer closes → URL changes to `/family-vault/<uuid>`. The destination page may render its own loading state or 404 (acceptable per the deferred backend integration); what's NOT acceptable is the Drawer remaining visible after navigation completes (focus-trap leak) or the URL changing without the Drawer closing (the user would see the Drawer floating over the destination page).

- **`Create another profile` snapshot cleanup is the deferred-`resetWizard()` lifecycle test.** Walk: shape **B** (Self complete with all fields) → reach Success → confirm heading reads `Sarah's profile is ready.` → tap *Create another profile* → confirm Step 1 renders with NO relationship selected, NO `firstName` pre-filled in any subsequent step's input. If `firstName` (or any other field) leaks into Step 2 after the reset, `resetWizard()` is incomplete or `formData` is being mutated outside the expected handler.

- **Drawer Close from Success** (R14): tap the Close X button on Success → Drawer closes → re-open the Drawer (via the page's *Add profile* CTA) → wizard MUST land on Step 1, not Success, not Step 5. If the wizard re-opens on Success (showing the prior snapshot's heading), `handleClose` failed to clear `submittedProfile`. If the wizard re-opens on Step 5 with the prior `formData` still in the inputs, `handleClose` failed to call `resetWizard()`. Both are Severity Blocker.

- **`onComplete` fires before snapshot capture** (R22) — load-bearing for future telemetry. Wire a temporary `console.log('onComplete', data)` and `console.log('snapshot set', snapshot)` instrumentation on the page-level `onComplete` handler and inside `handleNext`'s last-step branch. The console output sequence MUST read `onComplete <data>` then `snapshot set <snapshot>` — never the reverse, never interleaved.

- **Heading-jump nav across the two heading levels** (R24): on iOS VoiceOver, the rotor's *Headings* mode should list exactly two headings on Success — `Create Profile` (Drawer h2) and `<firstName>'s profile is ready.` (success h3). If only the Drawer heading appears, the success `<h3>` is rendering as a `<p>` or `<div>`. Severity High.

- **TalkBack DOM-order traversal across the CTA stack:** swiping right from the success sub-line should land on the primary CTA (`Go to <firstName>'s profile`), then secondary (`Upload first record`), then tertiary (`Create another profile`), then the Drawer Close X. If TalkBack jumps directly from the sub-line to the trust line (skipping the CTAs), the buttons are being announced as decorative — likely a `role="presentation"` or `aria-hidden="true"` regression on the `<Button>` primitive (which would also break the entire wizard's footer buttons; smoke this on Step 1 first to localise).

- **Reduced-motion regression guard:** PD-850 introduces no new motion. The existing step-transition fade on the wizard's `<motion.div>` wraps Success's body via `key="success"`. With OS-level reduced motion on, the page should paint instantly with no fade-in. Verify no oscillation when navigating Step 5 → Success → tertiary CTA → Step 1 with reduced motion. Also verify that *focus* still fires on the heading even with reduced motion — focus management is independent of the fade animation.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click *Add profile* → start at Step 1. Because R14, R20, R21 test snapshot lifecycle, **do not** fast-forward through steps via direct routes — exercise the wizard's actual Step Progress + Continue path so `formData` populates per the test scenario and `handleNext` fires its last-step branch exactly once per session.
- The *Add profile* trigger should land on Step 1 with `formData` at initial shape and `submittedProfile === null`. Verify each session by inspecting the wizard's React state via React DevTools (or by confirming Step 1's relationship cards are all unselected on entry).

### Tester kit

- Printed or on-laptop copy of this plan + the PD-849 microcopy doc (Appendix A below is derived from PD-849 §6; Appendix B is derived from PD-849 §3 + ADR-3).
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the banned-strings sweep (S5), heading-hierarchy verification (S8), `onComplete` sequencing test (S13), and snapshot-cleanup probe (S11).
- One profile-shape variation per row of the test-shape matrix below — the tester should walk every shape at least once across the session set.
- React DevTools browser extension installed — required for inspecting `submittedProfile` state and `successHeadingRef` attachment.

### The test-shape matrix (profile-input variations)

Five named profile shapes that together exercise every conditional render branch in `<SuccessState>` plus the four name-substitution edge cases. Each shape is a Step 1 → Step 4 pre-fill recipe; the tester reaches Step 5 (Review), confirms the rendered Review matches the shape (smoke check — full Review validation is owned by PD-844), then taps *Create Profile* and runs the relevant Success scenarios with that shape.

| # | Shape name | Step 1 (relationship) | Step 2 (`firstName` / `lastName` / `nickname`) | Step 3 (Health) | Step 4 (controlModel) | Expected Success composition |
|---|---|---|---|---|---|---|
| **A** | Self minimal — short name, no last name | `Myself` | `Sarah` / (blank) / (blank) | Skip | Default (`managed`) | Profile card: `Sarah` only, no last name, no nickname; relationship label `Myself`. Pill cluster: `Protected` + `Self-managed` (`secondary`). Heading: `Sarah's profile is ready.`. Sub-line: `Everything's saved. Here's where to go next.`. Primary CTA: `Go to Sarah's profile`. Trust line: `Sarah's profile lives in your Family Vault — protected and ready when you are.`. |
| **B** | Self complete — full name | `Myself` | `Sarah` / `Williams` / `Sue` | All fields populated | All Permissions on; default (`managed`); Notes provided | Profile card: `Sarah Williams (Sue)` + relationship label `Myself`. Pill cluster: `Protected` + `Self-managed`. Heading + CTA + trust line all use `Sarah` (NOT `Sarah Williams` or `Sue`). |
| **C** | Child release-ready — name with diacritic | `Child` | `José` / `Hernández` / (blank) | Skip | Click `releaseReady` card | Profile card: `José Hernández` + relationship label `Child`. Pill cluster: `Protected` + `Release Key set` (`outline`, dot). Heading: `José's profile is ready.` (verify the acute accent on `é` is preserved; verify the curly apostrophe). Primary CTA: `Go to José's profile`. |
| **D** | Adult parent — long name + null release | `Parent` | `Maximilian` / `Müller-Hoffmann` / (blank) | Skip | Default (`managed`) | Profile card: `Maximilian Müller-Hoffmann` + relationship label `Parent`. Pill cluster: `Protected` only (no release-readiness pill — predicate returns `null` for `parent + managed`). Heading: `Maximilian's profile is ready.`. Primary CTA: `Go to Maximilian's profile` — verify this label wraps cleanly on iPhone portrait without overflowing the button container. |
| **E** | Adult spouse — name ending in `s` | `Spouse / Partner` | `Chris` / `Stevens` / `Christopher` | Allergies: `Penicillin` | Click `independentLater` card; default Permissions | Profile card: `Chris Stevens (Christopher)` + relationship label `Spouse / Partner`. Pill cluster: `Protected` + `Handover planned` (`trust`). Heading: `Chris's profile is ready.` (verify the rendered string is `Chris's`, not `Chris'` — the template appends `s` after the apostrophe per modern style guide rule). Primary CTA: `Go to Chris's profile`. Trust line: `Chris's profile lives in your Family Vault — protected and ready when you are.`. |

Shapes **A**, **C**, **D**, **E** are P0 (must walk on every P0 device). Shape **B** is P1 (walk on at least one device per OS).

**Why these five shapes** (different rationale from PD-844's eight):

- Success has **no per-input conditional sections** to exercise — every successful submission renders the same seven elements. The shape variations exist to exercise (a) the four `firstName` edge cases (short, diacritic, long, ending-in-s), (b) the conditional release-readiness pill (states: `independentAlready`, `futureReleaseEligible`, `null`, `adultTransferPossible`), (c) the optional `lastName` and `nickname` rendering in the profile preview card, and (d) one self-check of the snapshot's `releaseReadinessState` field across both null and non-null branches.
- Shapes **D** and the absence of a *Status* row on every shape together prove R6 — the body *Status* row from PD-841 ADR-5 is correctly absent from Success even when the predicate returns non-null.
- Shape **C** is the canonical *futureReleaseEligible* probe (Release Key set on the pill); shape **E** is the canonical *adultTransferPossible* probe (Handover planned); shape **D** is the canonical `null` probe (no release-readiness pill).

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the success surface should show, in DOM order: `<div>` (overflow-y-auto wrapper) → `<motion.div key="success">` → `<div>` (Card with profile preview) → `<div>` (aria-live wrapper) → `<h3 ref tabindex="-1">` → `<p>` (sub-line) → 3× `<button>` (the CTAs) → `<div>` (trust message wrapper). Search for `<firstName>'s profile is ready` (with the test shape's `firstName`) — exactly one match expected.
- **Chrome DevTools → Accessibility pane:** for the active Success surface, the Accessibility tree should show: `Create Profile` (`heading level=2`) → `<firstName>'s profile is ready.` (`heading level=3`) → button `Go to <firstName>'s profile` → button `Upload first record` → button `Create another profile`. If the success heading is rendering as `generic` or `paragraph`, the `<h3>` is fake.
- **Chrome DevTools → Accessibility pane → "Properties" tab on the focused heading:** confirm `Focusable: true`, `Tabbable: false`. The combination indicates `tabindex="-1"`.
- **Chrome DevTools → Console — focus probe:** with the success surface visible, run `document.activeElement` — it should return the success `<h3>` (or, after the user has Tabbed once, the primary `<button>`). If `document.activeElement` is `<body>` immediately after the surface enters, focus management failed.
- **NVDA elements list (`NVDA + F7`):** filter by `Headings`. Should list exactly 2 headings on Success (`Create Profile` h2, `<firstName>'s profile is ready.` h3). Filter by `Buttons`. Should list 4 buttons (3 CTAs + Drawer Close X).
- **VoiceOver rotor (Ctrl+Option+U → Headings):** same — 2 headings on Success.
- **VoiceOver rotor → Form Controls** (iOS): should list 4 controls (3 CTAs + Drawer Close X). Each CTA's label must include the visible button text. If a CTA shows only an icon-name (e.g. `Button`, `Untitled`), accessible-name regression.
- **Firefox DevTools → Inspector → Check for Issues:** run on Success with shape **B**. Should report zero contrast issues.
- **React DevTools (Components tab):** select `<CreateProfileWizard>`. Verify `state.submittedProfile` flips from `null` to a `SubmittedProfileSnapshot` object exactly when the user taps Create Profile on Step 5; verify it flips back to `null` exactly when the user taps any of the four dismissal paths (Drawer Close X / Escape / outside-click / tertiary CTA — the primary and secondary CTAs also clear it via `handleClose`).

---

## 4. Test scenarios

All scenarios begin with the wizard open on Step 1 unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Seven elements render in DOM order with correct content (R2, R3, R4, R5, R7, R8, R12) — **the test-of-record**

For each P0 device, walk shape **B** (Self complete — every visible element non-empty, exercises every interpolation):

1. Pre-fill the shape per the matrix.
2. Reach Step 5 (Review). Confirm the Review surface is correct (smoke check — full Review validation is PD-844's job).
3. Tap *Create Profile*.
4. Wait for the success surface to paint (existing step-fade animation; ≤ 250ms).
5. Inspect the rendered output via DevTools Elements panel.

**Must hold:**
- The wizard body contains exactly one `<motion.div key="success">` block.
- Inside it, in DOM order, the following elements exist:
  1. A `<div>` rendering the profile preview Card (avatar + name + relationship + status-pill cluster).
  2. A `<div>` with `aria-live="polite"` and `aria-atomic="true"` wrapping the heading + sub-line.
  3. An `<h3>` with `tabindex="-1"` and the `successHeadingRef` attached. Its text matches `Sarah's profile is ready.` (curly apostrophe U+2019, terminal period).
  4. A `<p>` with text `Everything's saved. Here's where to go next.` (two curly apostrophes, two terminal periods).
  5. A `<div>` (CTA wrapper) containing 3× `<button>` elements:
     - First button: variant `primary`, text `Go to Sarah's profile`, full-width.
     - Second button: variant `secondary`, text `Upload first record`, full-width.
     - Third button: variant `ghost`, text `Create another profile`, full-width.
  6. A `<div>` (trust message wrapper) containing the trust line `Sarah's profile lives in your Family Vault — protected and ready when you are.` rendered via `<TrustMessage>`.
- No Step Progress strip exists in the wizard body.
- No footer-navigation buttons exist (no `Back`, no `Skip for now`, no `Continue`, no `Create Profile`).

**Severity High findings:**
- Wrong element order (e.g. CTAs above the heading) — violates ADR-3's structural contract + R2.
- Missing element (e.g. only two CTAs render, or the trust line is absent).
- Heading rendered as a non-heading element (breaks heading-jump nav, R24).
- Step Progress strip still visible on Success (regresses ADR-2's step-replacement contract; R13).
- Footer navigation still visible on Success (Severity Blocker — the user would think there's another step).

### S2 — Heading + sub-line + trust line content (R3, R4, R12, R19) — **personalisation parity test**

For each shape (A through E), with Success on screen, verify the `firstName` interpolation across all three personalisation slots:

| Shape | `firstName` | Heading text | Primary CTA label | Trust line |
|---|---|---|---|---|
| **A** | `Sarah` | `Sarah's profile is ready.` | `Go to Sarah's profile` | `Sarah's profile lives in your Family Vault — protected and ready when you are.` |
| **B** | `Sarah` | `Sarah's profile is ready.` | `Go to Sarah's profile` | `Sarah's profile lives in your Family Vault — protected and ready when you are.` |
| **C** | `José` | `José's profile is ready.` | `Go to José's profile` | `José's profile lives in your Family Vault — protected and ready when you are.` |
| **D** | `Maximilian` | `Maximilian's profile is ready.` | `Go to Maximilian's profile` | `Maximilian's profile lives in your Family Vault — protected and ready when you are.` |
| **E** | `Chris` | `Chris's profile is ready.` | `Go to Chris's profile` | `Chris's profile lives in your Family Vault — protected and ready when you are.` |

**Must hold:**
- Every `<firstName>'s` slot uses the curly apostrophe U+2019. DevTools console: `document.querySelector('h3').textContent.charCodeAt('Sarah'.length)` should equal `8217` (U+2019), not `39` (U+0027).
- Shape **C**: the `é` in `José` is preserved (U+00E9 or `e` + U+0301 combining acute — both renderings are acceptable; the rendered glyph must be visually `é`, not `e`).
- Shape **D**: the long name `Maximilian's profile` does not horizontally overflow the primary CTA's button container at 360px viewport. The button is allowed to wrap to two lines — the constraint is *no horizontal scroll*, not *no wrap*. After wrap, the touch target remains ≥44px tall.
- Shape **E**: the rendered heading is exactly `Chris's profile is ready.` — a string of length 24 (5 chars `Chris` + 1 apostrophe + 1 `s` + 1 space + 7 chars `profile` + 1 space + 2 chars `is` + 1 space + 5 chars `ready` + 1 period). NOT `Chris' profile is ready.` (length 23 — missing the appended `s`). The rendered template uses `${firstName}\u2019s` which always appends `s` after the apostrophe.

**Severity High findings:**
- Straight apostrophe (U+0027) appearing in any of the three slots — typographic regression to ASCII.
- Missing `s` after the apostrophe on shape **E** (`Chris' profile`) — regresses the rendered template's `\u2019s` shape.
- Diacritic stripped on shape **C** (`Jose's profile` instead of `José's profile`) — Unicode pass-through regression.
- Long name truncated with ellipsis on shape **D** (`Maximi…'s profile`) — the button must wrap, not truncate.
- A different name interpolated (e.g. `lastName` substituted for `firstName`, or `nickname` substituted) — wrong field read.

### S3 — Three CTAs in primary / secondary / tertiary visual hierarchy (R7, R8) — **CTA hierarchy regression sweep**

For each P0 device, with Success on screen (any shape):

1. Inspect the three CTAs' rendered classes via DevTools Elements panel.
2. Confirm the variant classes match `<Button>`'s cva output for each variant.

**Must hold:**
- Three `<button>` elements render in DOM order: primary → secondary → tertiary.
- The first button (primary) carries the brand-filled treatment — `bg-secondary text-white` (per the `<Button>` cva for variant `primary`).
- The second button (secondary) carries the muted-brand-tint outlined treatment — `bg-teal-pale text-secondary` (per the `<Button>` cva for variant `secondary`).
- The third button (tertiary) carries the transparent treatment — `bg-transparent` (per the `<Button>` cva for variant `ghost`).
- All three buttons are full-width (`className="w-full"` on each).
- All three buttons are `size="md"` (`h-10 px-lg`) — guarantees ≥44px touch target.
- All three buttons render in a vertical stack (parent `flex flex-col gap-sm`), NOT side-by-side (`flex flex-row` would be a regression).
- No icons render inside any of the three buttons. The button text is the only visible content per button.

**Severity High findings:**
- All three CTAs rendering with the same variant (e.g. all three `primary` filled) — regresses ADR-5's hierarchy; turns the surface into a chooser screen.
- CTAs rendered side-by-side instead of vertically stacked — regresses ADR-5's responsive contract; would compress to ~110px each on a 360px viewport.
- A fourth CTA rendering (e.g. an `Edit profile` ghost button slipped in) — regresses ADR-3's three-CTA contract.
- Icons rendering inside any CTA — regresses ADR-5's no-icons rule.
- A CTA rendering with a different variant than expected (e.g. tertiary as `secondary`) — silent visual hierarchy drift.

### S4 — Profile preview card + status-pill cluster (R5, R26) — **regression guard for PD-835 / PD-841**

For each shape, on Success:

1. Inspect the profile preview card's status-pill cluster.
2. Confirm the pill cluster's contract from PD-835 / PD-844 still holds:

| Shape | Expected pills (in DOM order) | Variants / dot |
|---|---|---|
| **A** | `Protected`, `Self-managed` | trust+dot, secondary |
| **B** | `Protected`, `Self-managed` | trust+dot, secondary |
| **C** | `Protected`, `Release Key set` | trust+dot, outline+dot |
| **D** | `Protected` only | trust+dot |
| **E** | `Protected`, `Handover planned` | trust+dot, trust |

**Must hold:**
- Every shape renders the `Protected` pill (5/5).
- Non-null shapes (A, B, C, E) render exactly two pills.
- Shape **D** (`null`) renders exactly one pill (`Protected` only — no second pill).
- Both pills are `text-[9px]`.
- Pill cluster wraps cleanly on narrow viewports (`flex-wrap`).
- The `Release Key set` pill (shape **C**) shows the dot (`badgeDot: true`); the others' dot state matches Appendix A.4.

**There must NOT be a body *Status* row on Success** — searching the Success-surface DOM for the strings `Status:`, `Release readiness`, `What happens next if anything changes.` should yield zero matches across all 5 shapes. This is the load-bearing distinction from Review (PD-841 ADR-5); Success preserves PD-835 ADR-1's *single anchor surface* invariant.

**Severity High findings:**
- A second pill rendering on shape **D** (null state) — the predicate returned non-null somehow OR the pill is rendering unconditionally with a stale state.
- A body *Status* row appearing on Success — regresses ADR-3's one-message-three-CTAs contract; bleeds Review's two-surface echo into Success.
- Pill cluster overflowing the card horizontally on a 360px viewport — `flex-wrap` failed.
- Wrong variant on the release-readiness pill (e.g. `Release Key set` rendering as `info` instead of `outline+dot`) — composition regression.

### S5 — Banned-strings sweep (R18, R23) — **acknowledgment-not-celebration enforcement**

For each P0 device, walk shapes **A**, **C**, **D**, **E** (the four shapes that exercise different name shapes + different release-readiness states). For each, on Success, run in DevTools console:

```javascript
const successSurface = document.querySelector('[role="dialog"]') || document.body;
const text = successSurface.innerText;

// ADR-4 — celebration vocabulary banned
const celebration = [
  'Congratulations', 'congratulations',
  'Welcome ', 'welcome ',
  'You did it', 'you did it',
  'Yay', 'YAY',
  'Awesome', 'awesome',
  'Great job', 'great job',
  'Fantastic', 'fantastic',
  'Way to go', 'way to go',
  'Amazing', 'amazing',
];
celebration.forEach(s => console.assert(!text.includes(s), `BANNED celebration: ${s}`));

// ADR-4 — exclamation marks banned anywhere on Success
console.assert(!text.includes('!'), 'BANNED: exclamation mark');

// ADR-4 — emojis banned (smoke check — match common emoji ranges)
console.assert(!/[\u{1F300}-\u{1FAFF}]|[\u{2600}-\u{27BF}]/u.test(text), 'BANNED: emoji');

// ADR-6 part B — unbuilt-flow placeholders banned
const placeholders = [
  'Coming soon', 'coming soon',
  'Implementation pending',
  'Feature not available',
  'Not yet available',
  'TODO', 'TBD',
];
placeholders.forEach(s => console.assert(!text.includes(s), `BANNED placeholder: ${s}`));

// ADR-4 — Title-Case CTA labels banned (sentence case is the rule)
const titleCase = [
  'View Profile',
  'Upload Records',
  'Upload Record',  // singular-Title-Case also banned (the contract uses sentence case "Upload first record")
  'Add Another Profile',
  'Add Profile',
  'Create New Profile',
  'Profile Created',
];
titleCase.forEach(s => console.assert(!text.includes(s), `BANNED Title-Case: ${s}`));

// ADR-4 — generic system-confirmation register banned
const systemRegister = [
  'Profile created.',
  'Operation successful',
  'Operation completed',
  'Profile #',  // generic ID display — the label is "<firstName>'s profile", not "Profile #N"
];
systemRegister.forEach(s => console.assert(!text.includes(s), `BANNED system register: ${s}`));

// ADR-4 — generic CTA labels banned
const genericCtas = [
  '>Done<', '>Close<', '>OK<', '>Continue<', '>Next<',
  '>View<',  // alone — the contract is "Go to <firstName>'s profile"
];
genericCtas.forEach(s => console.assert(!document.body.outerHTML.includes(s), `BANNED generic CTA label: ${s}`));
```

**Must hold:**
- Every banned form: zero matches.
- Note: the em-dash `—` (U+2014) is **allowed** — it appears once in the trust line (`— protected and ready when you are`). The hyphen-minus `-` is allowed in `Self-managed` (release-readiness state value, when applicable to the active shape) and in CSS class names like `text-foreground-secondary`. The interpunct ` · ` (U+00B7) does NOT appear on Success and is NOT in the banned list (banning it would be silly — its absence is the test).
- The user-typed `firstName` MAY contain banned characters in pathological cases (e.g. a user types `Sue!`); PD-847 ignores user-typed content for this check; the ban applies to system-rendered output only. If a tester types `Sarah!` as `firstName` and sees the heading render as `Sarah!'s profile is ready.`, that's the user's content, not a finding (though it's worth a separate note on input sanitisation if egregious).

**Severity High findings:**
- Any of the celebration vocabulary appearing on Success — regresses ADR-4 (acknowledgment-not-celebration).
- Any exclamation mark in system-rendered text — regresses ADR-4 + PD-833 §5.
- Any emoji — regresses the wizard's emoji-free convention.
- `Coming soon` or any unbuilt-flow placeholder — regresses ADR-6 part B (declarative-only stance).
- Title-Case CTA labels — regresses ADR-4 (sentence-case rule).
- A generic CTA label like `Done` or `OK` — regresses ADR-4 (named CTAs are the contract).

### S6 — Primary CTA navigation parity (R9) — **route-honest test**

For each shape (A through E), on Success:

1. Note the current URL (should be `/family-vault`).
2. Open React DevTools → Components → `<CreateProfileWizard>` → note `state.submittedProfile.profileId` (a UUID like `1a2b3c4d-...`).
3. Tap the primary CTA (`Go to <firstName>'s profile`).
4. Wait for the navigation to complete.

**Must hold:**
- The URL changes to `/family-vault/<profileId>` — where `<profileId>` matches the UUID noted in step 2.
- The Drawer closes (no longer visible).
- The destination page renders (may show empty state / 404 — acceptable per the deferred backend integration; what matters is the URL is correct and the Drawer is gone).
- Re-opening the wizard via the family-vault page's *Add profile* CTA (after the destination page is reached) lands on Step 1 with `submittedProfile === null` and `formData` at initial shape — the snapshot was cleared by `handleClose` before navigation.

**Severity High findings:**
- URL doesn't change after the tap — `router.push` failed.
- URL changes to a different route (e.g. `/family-vault` without the `[profileId]` segment, or `/profile/<id>`) — wrong destination.
- Drawer remains visible after navigation completes — `handleClose` failed to fire.
- The destination URL contains `undefined` instead of the UUID — snapshot read failed.
- Re-opening the wizard from `/family-vault/<profileId>` (via browser back, then *Add profile*) lands on Success again instead of Step 1 — `submittedProfile` was not cleared.

### S7 — Secondary CTA navigation parity (R10)

Same procedure as S6, but tap the **secondary** CTA (`Upload first record`):

**Must hold:**
- The URL changes to `/uploads?profile=<profileId>` — the query param uses the same UUID as the primary CTA's path segment would have.
- The Drawer closes.
- The destination page (`/uploads`) renders. The page is NOT required to consume the query param in v1 — if the uploads page ignores it and renders its own state, that's acceptable.

**Severity High findings:**
- URL changes to `/uploads` without the query param — the param was dropped.
- URL changes to `/uploads/<profileId>` (path segment instead of query param) — wrong route shape.
- Drawer remains visible after navigation completes.

### S8 — Tertiary CTA in-Drawer reset (R11, R20) — **load-bearing snapshot-cleanup test**

For shape **B** (Self complete with all fields populated) on Success:

1. Note the current URL (should still be `/family-vault` — the Drawer is overlaid on the page).
2. Open React DevTools → Components → `<CreateProfileWizard>` → note that `state.submittedProfile` is non-null and `state.formData.firstName === "Sarah"`, etc.
3. Tap the tertiary CTA (`Create another profile`).
4. Wait for the wizard's step-fade animation (≤ 250ms).

**Must hold:**
- The URL does NOT change — still `/family-vault`.
- The Drawer remains visible (does NOT close).
- The wizard renders Step 1 (relationship selection cards). Step Progress strip shows `Step 1 of 5` with the relationship step active.
- React DevTools shows: `state.submittedProfile === null`; `state.formData.firstName === ""`; `state.formData.relationship === null`; `state.formData.controlModel === null`; every other `formData` field at its initial empty / default state (allergies `[]`, conditions `[]`, etc., all four Permissions toggles `false`).
- No Step 1 relationship card is visually selected.
- The success heading element is no longer in the DOM (verify via DevTools Elements panel — search for `Sarah's profile is ready.` should yield zero matches).
- Walking forward through the wizard (pick a relationship, advance, observe Step 2's First name field) — the First name field is empty. The prior snapshot's `Sarah` does NOT pre-populate.

**Severity Blocker findings:**
- The tertiary CTA closes the Drawer instead of resetting in-place.
- The wizard re-opens on Step 5 with the prior `formData` still populated — `resetWizard()` was not called.
- Step 1 renders with the prior relationship still selected — `formData.relationship` was not reset.

**Severity High findings:**
- Step 2's First name field is pre-filled with `Sarah` after the reset — `formData.firstName` was not cleared.
- A flicker of the success heading visible after the reset — the unmount didn't complete cleanly.
- Focus is left dangling on the no-longer-mounted heading element — DevTools console `document.activeElement` returns `null` or `<body>` after the reset (focus should land on the first relationship card or the Drawer body).

### S9 — Drawer Close (X) / Escape / outside-click from Success (R14) — **dismissal-path regression test**

For each of the three dismissal paths, with Success on screen (any shape):

**S9a — Drawer Close (X) button:**

1. Tap the Close (X) button in the Drawer header.
2. Confirm the Drawer closes.
3. Re-open the wizard via the page's *Add profile* CTA.
4. Confirm Step 1 renders (not Success).

**S9b — Escape key (desktop only):**

1. Press Escape with focus anywhere inside the Drawer.
2. Confirm the Drawer closes.
3. Re-open and confirm Step 1.

**S9c — Outside-click (desktop + tablet):**

1. Click the Drawer backdrop (outside the modal).
2. Confirm the Drawer closes.
3. Re-open and confirm Step 1.

**Must hold (all three paths):**
- The Drawer closes immediately (no confirmation modal appears).
- Re-opening the wizard ALWAYS lands on Step 1 with `submittedProfile === null` and `formData` at initial shape — never on Success, never on Step 5 with prior data.
- React DevTools state: `state.submittedProfile === null`, `state.currentStep === 0`, `state.formData` at initial shape.

**Severity Blocker findings:**
- Re-opening the wizard lands on Success (showing the prior snapshot's heading) — `handleClose` failed to clear `submittedProfile`.
- Re-opening the wizard lands on Step 5 with the prior `formData` still populated — `handleClose` failed to call `resetWizard()`.

**Observation prompt:** `outside-click` may behave differently on touch devices (some mobile Drawer implementations require a swipe-down gesture instead). The standard Drawer behaviour from PD-647 governs — if the existing Drawer doesn't support outside-click on a particular platform, that's not a PD-847 finding.

### S10 — Programmatic heading focus on entry (R15, R16, R17) — **a11y test-of-record**

For each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack):

1. Reach Step 5 (Review) with shape **B**.
2. Tap *Create Profile*.
3. Wait silently — do NOT touch the device after the tap.
4. Listen to the screen reader's announcement.

**Must hold:**
- The screen reader announces the success heading (`Sarah's profile is ready.`) as the first new content after the tap.
- The announcement order is: heading → sub-line (because `aria-live="polite"` + `aria-atomic="true"` on the wrapper announces both as one logical block) → silence (the CTAs are NOT announced until the user navigates to them).
- After waiting, tap Tab once. Focus moves to the primary CTA (`Go to Sarah's profile`). The screen reader announces the button text + role (`Button`).
- Tap Tab again. Focus moves to the secondary CTA. Announcement: `Upload first record. Button.`
- Tap Tab again. Focus moves to the tertiary CTA. Announcement: `Create another profile. Button.`
- Tap Tab again. Focus moves to the Drawer Close X (existing chrome). The success heading is NOT re-visited.
- Reverse Tab (Shift+Tab) walks the same elements in reverse order; the heading is NOT a Tab stop.

**Severity High findings:**
- The screen reader announces the profile preview card's avatar / name / relationship label first, instead of the heading — focus management failed.
- The screen reader announces nothing after the tap (silence) — `aria-live` failed AND focus management failed (both safety nets broken).
- Tabbing from the heading lands on the heading itself (the heading is incorrectly Tab-reachable) — the `tabIndex={-1}` is missing or wrong.
- The CTAs are NOT announced when Tabbed to (announced as `Untitled` or `Button`) — accessible-name regression on the `<Button>` primitive (smoke this on Step 1 first to localise; if Step 1's *Continue* button also breaks, it's not a PD-847 finding but a `<Button>` primitive regression).
- The trust line is announced as part of the live region (`aria-live` wrapper extends too wide) — narrows the precision of the announcement.

### S11 — Snapshot-cleanup probe — `Create another profile` chained twice (R20, R21) — **lifecycle-determinism test**

For shape **B** on Success:

1. Tap the tertiary CTA (`Create another profile`).
2. Wizard lands on Step 1.
3. Pick `Spouse / Partner`.
4. Walk forward to Step 2. First name `Marcus`. Skip everything else.
5. Walk to Step 4 (defaults). Walk to Step 5. Tap *Create Profile*.
6. Confirm Success renders with heading `Marcus's profile is ready.` and primary CTA `Go to Marcus's profile`.
7. Tap the tertiary CTA again (`Create another profile`).
8. Wizard lands on Step 1 again.

**Must hold:**
- After step 6, the heading reads `Marcus's profile is ready.` — NOT `Sarah's profile is ready.` (the prior snapshot was correctly cleared during the first tertiary CTA tap, allowing the new snapshot to be captured cleanly).
- After step 8, the wizard lands on Step 1 with `formData` at initial shape — NOT pre-filled with Marcus's data.
- React DevTools: at step 6, `state.submittedProfile.firstName === "Marcus"`. At step 8, `state.submittedProfile === null`.
- The synthetic `profileId` UUIDs differ between the two submissions (each call to `crypto.randomUUID()` produces a unique value).

**Severity High findings:**
- After step 6, the heading reads `Sarah's profile is ready.` — the prior snapshot leaked through; `setSubmittedProfile` is using stale state.
- After step 8, Step 1 renders with `Spouse / Partner` still selected — `resetWizard()` is incomplete.
- The two submissions produce the same `profileId` UUID — `crypto.randomUUID()` is being memoised somewhere it shouldn't be.

### S12 — `onComplete` fires before snapshot capture (R22) — **sequencing test for future telemetry**

This scenario requires temporary instrumentation. Wire two console.logs as follows:

1. In `src/app/(protected)/family-vault/page.tsx`, replace the existing `onComplete={(data) => console.log("Profile created:", data)}` line with:

   ```tsx
   onComplete={(data) => {
     console.log("STEP 1: onComplete fired with:", data);
     console.log("STEP 1 timestamp:", performance.now());
   }}
   ```

2. In `src/components/family-vault/CreateProfileWizard.tsx`, inside `handleNext`'s last-step branch, immediately after the `setSubmittedProfile({...})` call, add:

   ```tsx
   console.log("STEP 2: snapshot scheduled (state update queued):", performance.now());
   ```

3. Walk shape **B**. Reach Step 5. Open DevTools console. Tap *Create Profile*.

**Must hold:**
- Console output lines appear in this order:
  1. `STEP 1: onComplete fired with: <CreateProfileData object>`
  2. `STEP 1 timestamp: <number>`
  3. `STEP 2: snapshot scheduled (state update queued): <number>`
- The timestamp on STEP 2 is **strictly greater than** the timestamp on STEP 1 (call order: `onComplete` first, `setSubmittedProfile` second).
- No interleaving (no `STEP 2` before `STEP 1`).
- Removing the instrumentation after the test restores the original code — log the diff in the finding sheet but do NOT commit the instrumentation.

**Severity High findings:**
- Order is reversed (snapshot scheduled before `onComplete` fired) — sequence regression; would break any telemetry that relies on `onComplete` being called with the form data before the UI transitions.
- `onComplete` not called at all — the page-level callback is silently broken.
- Multiple `STEP 1` lines in console for a single tap — `onComplete` fired more than once (would double-fire any telemetry).

**Cleanup:** revert the instrumentation immediately after the test. PD-847 includes the instrumentation only as a temporary probe; production code is unchanged.

### S13 — Heading hierarchy on Success (R24) — **screen-reader heading-jump test**

For each P0 screen reader:

1. Reach Success with shape **B**.
2. Open the screen reader's heading list (NVDA: `NVDA + F7` → filter Headings; VoiceOver: rotor → Headings; TalkBack: reading-by-headings).
3. Read the heading list.

**Must hold:**
- Exactly two headings appear in DOM order:
  1. `Create Profile` (level 2 — Drawer title — preserved on Success per ADR-2)
  2. `Sarah's profile is ready.` (level 3 — success heading)
- No `<h4>` levels (Success is a single moment, not a multi-section surface — explicit contrast with Review's 5×`<h4>`).
- No skipped levels (no `h2` → `h4`, no `h1` outside the Drawer chrome).

**Severity High findings:**
- The success heading missing from the heading list — the `<h3>` is rendering as a generic element.
- A spurious `<h4>` appearing on Success (e.g. an *Acknowledgment* or *Next steps* sub-heading slipped in) — would dilute the surface and regress ADR-3.
- The Drawer's `Create Profile` title not appearing as a heading — regresses Drawer's a11y contract (out of PD-847 scope but worth flagging).

### S14 — Keyboard-only navigation on Success (R16, R7)

For each P0 desktop browser, with Success on screen:

1. Click into the wizard area (or wait — the heading should already be focused programmatically per S10).
2. Press Tab repeatedly. Note where focus lands at each step.

**Must hold:**
- Focus order: success heading (programmatically focused; receives focus on entry — verify with `document.activeElement` console probe) → Tab → primary CTA → Tab → secondary CTA → Tab → tertiary CTA → Tab → Drawer Close X (existing chrome) → Tab → cycles back to the first focusable element inside the Drawer per the Drawer's focus-trap (PD-647 contract).
- Pressing Enter on the primary CTA navigates per S6.
- Pressing Enter on the secondary CTA navigates per S7.
- Pressing Enter on the tertiary CTA resets per S8.
- Pressing Escape closes the Drawer per S9b.
- Reverse Tab (Shift+Tab) walks the same focusable elements in reverse order.
- The success heading is NOT a Tab stop — Tab from the heading goes to the primary CTA, never back to the heading.
- The profile preview card's avatar / name text / relationship label are NOT focusable (decorative content).
- The trust line is NOT focusable.

**Severity High findings:**
- Tab landing on the heading after the initial programmatic focus (the `tabIndex={-1}` is wrong — the heading is incorrectly Tab-reachable).
- Tab landing on the trust line (a `tabIndex="0"` was added by mistake).
- Tab not reaching one of the three CTAs (Drawer focus-trap regression OR `<Button>` primitive regression).
- Enter on a CTA not triggering the navigation — handler regression.

### S15 — Closing TrustMessage content + `<TrustMessage>` primitive parity (R12) — **structural-rhythm preservation guard**

For each shape, on Success:

**Must hold:**
- A trust-message bar renders below the third CTA.
- Its text reads exactly: `<firstName>'s profile lives in your Family Vault — protected and ready when you are.` (curly apostrophe in `<firstName>'s`, em-dash before `protected`, terminal period).
- Rendered via the shared `<TrustMessage>` primitive — same primitive every other wizard step uses for its trust message.
- Icon: `ShieldCheck` (lucide); `aria-hidden="true"`.
- Color variant: `trust` (matches the wizard's other trust messages).
- Verify the em-dash is U+2014, not U+2013 or hyphen-minus. DevTools console: `[...document.querySelectorAll('p')].find(p => p.textContent.includes("Family Vault"))?.textContent.charCodeAt(/Family Vault/.exec(...).index + 12)` — quickest visual check is to copy-paste the rendered text and compare against the expected string char-by-char.

**Severity High findings:**
- Trust line text differs from the contract.
- Trust line uses straight apostrophe (U+0027) instead of curly (U+2019).
- Trust line uses hyphen-minus or en-dash instead of em-dash.
- Trust line rendered via a non-`<TrustMessage>` element (raw `<p>` with manual styling) — regresses the wizard's primitive consistency.
- Trust line missing the `ShieldCheck` icon.

### S16 — Section-presence × profile-shape matrix (R2, R5, R7) — **mechanical sweep**

Walk every shape (A through E) on at least one P0 device per OS. For each, count the seven Success elements and verify against Appendix B.

**Must hold:**
- Every shape's element count matches Appendix B exactly (always 7 visible elements + the conditional release-readiness pill in the card header per shape).
- The CTA stack always has exactly 3 buttons (no fourth, no missing).
- The trust line always renders.
- The release-readiness pill renders iff `submittedProfile.releaseReadinessState !== null`. Shape **D** is the canonical `null` probe.

This is the mechanical proof that ADR-2 (step-replacement) and ADR-3 (one-message-three-CTAs) are intact.

### S17 — Reduced-motion regression guard (R25)

For each P0 device:

1. Enable OS-level reduced motion (Windows: Settings → Accessibility → Visual effects → Animation effects: Off; macOS: System Settings → Accessibility → Display → Reduce motion; iOS / Android: settings vary by version).
2. Walk shape **B**. Reach Step 5. Tap *Create Profile*.

**Must hold:**
- The Success surface paints instantly (no fade-in animation).
- Programmatic focus still moves to the heading on entry — focus is independent of the motion setting.
- Tapping the tertiary CTA (`Create another profile`) instantly transitions to Step 1 (no fade-out + fade-in).
- Tapping the Drawer Close X instantly closes the Drawer (no scale-out animation).
- No oscillation when chaining: Step 5 → Success → tertiary CTA → Step 1 → walk forward → Step 5 → Success.

**Severity High findings:**
- Animations still play with reduced motion enabled — the `useReducedMotion()` hook is being bypassed somewhere.
- Programmatic focus is suppressed when reduced motion is on — focus management is incorrectly tied to the animation setting.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Success heading style | `<h3 class="text-lg font-bold text-foreground outline-none">` — not a styled `<div>` or `<p>` |
| Success heading focus ring | When focused programmatically on entry, NO visible focus ring (the `outline-none` class is intentional; the heading is a content anchor, not an interactive element) |
| Sub-line style | `<p class="mt-1 text-sm text-foreground-secondary">` — matches the heading's left alignment, not centred |
| CTA stack wrapper | `<div class="flex flex-col gap-sm">` — vertical stack, consistent gap |
| CTA primary | filled `bg-secondary text-white`, full-width, `h-10 px-lg` |
| CTA secondary | muted `bg-teal-pale text-secondary`, full-width, `h-10 px-lg` |
| CTA tertiary (ghost) | transparent, full-width, `h-10 px-lg` |
| CTA spacing | `gap-sm` between buttons (consistent — same gap between primary/secondary as between secondary/tertiary) |
| Profile preview card | Same `<Card>` primitive Review uses; gradient background derived from relationship type; avatar 80px circular; name `font-bold`; relationship label `text-sm text-foreground-secondary` |
| Pill cluster on profile card | `flex flex-wrap items-center justify-end gap-xs` — wraps cleanly on narrow viewports |
| `Protected` pill | `<Badge variant="trust" dot>Protected</Badge>` — same as Review |
| Conditional release-readiness pill | Variant + dot per `RELEASE_READINESS_COPY.states[state]`; only renders when state non-null |
| Trust message | `<TrustMessage icon={ShieldCheck} color="trust">` — same primitive as every other wizard step |
| Drawer header on Success | `Create Profile` `<h2>` + Close X — UNCHANGED FROM PRIOR STEPS |
| Step Progress strip on Success | **ABSENT** |
| Footer navigation on Success | **ABSENT** |
| Outer success-body wrapper | `<div class="flex-1 overflow-y-auto px-lg py-lg">` — consistent padding, scrollable on short viewports |
| Dark mode | All text remains legible; success heading, sub-line, CTA labels, trust line, profile card name + relationship — all maintain ≥ 4.5:1 contrast against the Drawer background |
| RTL safety | Out of scope unless RTL exists — defer to a follow-up if/when localised |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-19 |
| Tester | J. Buso |
| Device / OS | iPhone 15 Pro (iOS 17.3), portrait |
| Browser / AT | Safari + VoiceOver |
| Profile shape | E (Adult spouse — name ending in `s`) |
| Scenario | S2 (heading + sub-line + trust line content — personalisation parity) |
| Step to reproduce | 1. Pick `Spouse / Partner` on Step 1. 2. First name `Chris`, Last name `Stevens`, Nickname `Christopher`. 3. Skip Health. 4. Step 4: click `independentLater` card. 5. Reach Review. 6. Tap *Create Profile*. 7. Inspect heading text via DevTools. |
| Expected | Heading reads `Chris's profile is ready.` (length 24, U+2019 apostrophe, terminal period). |
| Actual | Heading reads `Chris' profile is ready.` (length 23 — missing the `s` after the apostrophe). DevTools confirms the rendered string lacks the appended `s`. |
| Severity | **High** (fails R3 / R19 — the rendered template should be `${firstName}\u2019s` which always appends `s` after the apostrophe; modern style guide rule). |
| Screenshot / video | `pd-847/iphone-portrait-s2-shape-e-missing-possessive-s.png` |
| Suspected cause | The template literal in `SUCCESS_STATE_COPY.heading` was edited to `${firstName}\u2019` (missing the trailing `s`), or a locale-aware possessive helper was substituted that strips the `s` for names ending in `s`. |
| Contract item | R3, R19, ADR-4, PD-849 §6 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the Success state unusable, misleading, or destructive on a P0 platform. | The tertiary CTA (`Create another profile`) closes the Drawer instead of resetting in-place; re-opening the wizard after Success lands on Success again with the prior snapshot's data; a CTA navigates to `undefined` or `null` in the URL; `onComplete` doesn't fire at all. |
| **High** | A must-hold check fails but a workaround exists. | A celebration string survives on Success (`Welcome Sarah!` slipped into a sub-line variant); the missing-`s` possessive bug in the example above; the heading is rendering as a `<p>` instead of an `<h3>`; one of the three CTAs uses the wrong variant; the body *Status* row from PD-841 ADR-5 leaked into Success; the snapshot-leak across `Create another profile` taps. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | The CTA stack's gap is `gap-xs` instead of `gap-sm` (8px instead of 12px); the trust line wraps oddly on a 360px viewport; the profile preview card's pill cluster overflows by 2px on Android Chrome; helper paragraph readability borderline on a specific dark-mode + small-screen combination. |
| **Low** | Cosmetic nitpick not covered by the contract. | 1px difference in the focus-ring offset between Firefox and Chrome; the Drawer's exit animation duration is 200ms on iOS Safari instead of 250ms. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device, **plus** the Appendix B element-presence matrix filled in per-device. Then:

- **All P0 cells green + element-presence matrix all correct → PD-847 passes.** Close with both matrices attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "the success surface feels too quiet — let's add a confetti burst", "the three CTAs should be a single primary + a menu", "let's add an `Edit profile` CTA so the user doesn't have to navigate to view + back to edit") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-847 fixes.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should there be a celebration animation (confetti, pulse, glow) on Success?" | PD-846 ADR-4 (acknowledgment-not-celebration tone rule). Banned vocabulary enumerated; no animation beyond the existing step-fade. Not a bug. |
| "Should the success surface auto-dismiss after N seconds?" | PD-846 deferred-decisions table (countdown auto-dismiss). Hostile to readers; bypasses the AC's *actionable* CTAs. Not a bug. |
| "Should we add a fourth CTA (e.g. *Invite a caregiver* or *Edit profile*)?" | PD-846 ADR-3 (one-message-three-CTAs is the contract; ten additive elements catalogued + rejected). Adding a fourth dilutes ADR-5's hierarchy and violates the AC's three-CTA bullet. Not a bug. |
| "Should there be a body *Status* row on Success mirroring PD-841 ADR-5's two-surface echo?" | PD-846 ADR-3 + ADR-6 part B. PD-841 ADR-5's two-surface echo applies to **Review** only; on Success, the header pill cluster is the **single anchor surface** (preserves PD-835 ADR-1's invariant). Adding a body row would dilute the AC's three-CTA contract. Not a bug. |
| "Should the three CTAs be equal-weight (all `primary`)?" | PD-846 ADR-5 (primary / secondary / tertiary visual hierarchy). Equal-weight buttons turn the surface into a chooser screen; the variant hierarchy is the contract. Not a bug. |
| "Should the CTAs render side-by-side on desktop?" | PD-846 ADR-5 (full-width vertical stack). Side-by-side breaks responsive parity (mobile and desktop read differently); compressed touch targets on mobile. Not a bug. |
| "Should the CTAs have icons?" | PD-846 ADR-5 (no icons). Icons either dilute the variant hierarchy (each gets its own icon = each is its own thing) or require choosing one to receive an icon. Not a bug. |
| "Should the Drawer title change to *Profile Created* on Success?" | PD-846 ADR-2 (Drawer title preserved as `Create Profile`). Dynamic title changes mid-flow are confusing; the existing title accurately labels the surface (which is the create-profile flow's success state). Not a bug. |
| "Should there be a *Save as draft* / *Continue setup later* CTA?" | PD-846 deferred-decisions (save-as-draft). Wizard does not persist mid-flight state in v1; PD-624 *Incomplete Profile Setup* empty state owns the resume flow. Not a bug. |
| "Should the destination route (`/family-vault/[profileId]`) actually render the just-created profile?" | PD-846 ADR-6 part B + deferred-decisions. The synthetic UUID is the explicitly-deferred backend integration point; the destination page may render its empty state for the unknown ID in v1. Not a PD-847 finding. |
| "Should the *Upload first record* CTA pre-scope the destination uploads page to the just-created profile?" | PD-846 deferred-decisions (per-profile destination state on `/uploads?profile=<profileId>`). The query param is forward-compatible; the uploads page is not required to consume it in v1. Not a PD-847 finding. |
| "Should there be a *Continue setup* / *Resume* CTA on Success?" | PD-846 deferred-decisions (resume flow). PD-624 *Incomplete Profile Setup* empty state owns this. Not a bug. |
| "Should there be telemetry on which CTA the user picks?" | PD-846 deferred-decisions (telemetry / analytics on CTA selection). No telemetry infrastructure yet; the page-level `onComplete` callback is the integration point for whenever telemetry lands. Not a PD-847 finding. |
| "Should we replace the synthetic UUID with a deterministic placeholder?" | PD-846 deferred-decisions (deterministic placeholder). Buys nothing in v1 because the destination page can't actually render the just-created data either way; backend integration is the proper fix. Not a bug. |
| "Should there be a close-confirmation modal (*Are you sure you want to dismiss without going anywhere?*)?" | PD-846 deferred-decisions. The user has explicitly four paths off Success (three CTAs + Drawer Close X); a confirmation modal would treat closing as a mistake — it isn't. Not a bug. |
| "Should `<SuccessState>` be promoted to `@/components/ui` so other surfaces can use it?" | PD-846 deferred-decisions (promotion when a second consumer appears). Today there's only one consumer; promotion is a future ticket. Not a bug. |
| "Should the heading say *Welcome <firstName>!* instead of *<firstName>'s profile is ready.*?" | PD-846 ADR-4 (acknowledgment register). *Welcome* is celebration vocabulary; *<firstName>'s profile is ready.* is acknowledgment. The ADR's ratified strings are the contract. Not a bug. |
| "Should there be a printable / shareable receipt of the just-created profile?" | PD-846 deferred-decisions. No print stylesheet for the wizard; no shareable confirmation link until backend lands. Not a bug. |
| "Should the success surface render the user's profile-count (*'This is your 3rd profile'*)?" | PD-846 ADR-3 (additive element rejected). Premature personalisation; user's profile count isn't tracked in v1; reads as a vanity metric. Not a bug. |

---

## 8. Out of scope

- Performance testing (the Success surface renders 7 small components; no perf concern).
- Full WCAG 2.2 audit (smoke test in S10 + S13 + S14 only).
- Network / offline behaviour (Success is a pure-render of the in-memory snapshot — no backend interaction).
- Backend validation (no backend integration in v1 — `Create Profile` fires the existing `onComplete` callback only; the synthetic `profileId` is `crypto.randomUUID()`).
- Hardware Back button on Android / browser Back gestures from Success (pre-existing wizard / Drawer behaviour; not changed by PD-850 — but worth a one-shot smoke check that Browser Back from `/family-vault/<uuid>` lands on `/family-vault` and the wizard is closed).
- Localisation / RTL (not yet adopted in the app; sentence-case rule, possessive grammar, and curly-apostrophe rendering tested under current en-only assumptions).
- Visual redesign of the Success surface, new CTA additions, alternative surface shapes (modal, inline overlay, separate route) — PD-847 tests the shipped design, not alternatives.
- Telemetry / analytics on Success (CTA selection rates, dismiss rates, time-on-screen) — deferred per ADR.
- Per-CTA destination-page UX (the `/family-vault/[profileId]` page's empty state, the `/uploads` page's profile-scoping behaviour) — deferred to the respective destination-page tickets.
- Backend integration for the synthetic `profileId` — deferred to the create-profile API epic.
- Validation logic on Step 1-4 (S12 of PD-686) — Review's full-sweep validation runs on `Create Profile` tap inside `handleNext`'s last-step branch BEFORE `setSubmittedProfile(...)`; PD-847 tests Success only after a successful submission. Validation regression is owned by PD-686.
- Underlying constants (`RELEASE_READINESS_COPY`, `RELATIONSHIPS`) — already validated under PD-837 / PD-844 respectively. PD-847 verifies the **composition shape**, not the sub-constants themselves.
- The Review surface itself — owned by PD-844.
- The `<TrustMessage>` primitive's intrinsic behaviour — owned by the design-system tickets that introduced it.
- The `<Drawer>` chrome's intrinsic behaviour (focus-trap, Escape, outside-click, animation) — owned by PD-647.

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-847. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1 (element presence + DOM order), S2 (`firstName` substitution), S3 (CTA hierarchy), S4 (pill cluster), S5 (banned-strings sweep), S6 (primary CTA navigation), S7 (secondary CTA navigation), S8 (tertiary CTA in-Drawer reset), S9 (Drawer Close from Success), S11 (snapshot cleanup chained), S12 (`onComplete` sequencing — though this currently requires manual instrumentation), S14 (keyboard-only nav), S15 (trust message), S16 (element-presence matrix), S17 (reduced-motion regression)** translate directly to Playwright scripts. S1 + S5 + S16 are the crown jewels — DOM-level structural assertions catch the entire element-presence-and-vocabulary risk in three tests. S5 is mechanically perfect for automation — a single regex sweep over the Success-surface DOM for the banned strings.
- **S10 (programmatic heading focus + screen-reader announcement order)** stays **manual** — needs real assistive tech and human listening. Playwright can verify `document.activeElement` is the heading on entry, but cannot verify NVDA / VoiceOver / TalkBack announcement *order*.
- **S13 (heading-jump nav)** can be partially automated via Playwright's accessibility tree probes, but the manual screen-reader walk remains the canonical test.
- The visual / consistency checks in §5 stay manual or move to a visual-regression tool (Percy, Chromatic) — out of scope here.

So even once automation exists, the screen-reader scenarios (S10 + S13) remain the canonical cross-device manual tests. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `SUCCESS_STATE_COPY` + composed-from constants at time of writing — if these have changed, re-run the plan against the new copy). Mirrors [`docs/usability/pd-849-success-state-copy.md`](../usability/pd-849-success-state-copy.md) §6.

### §A.1 — Success state strings (verbatim — `SUCCESS_STATE_COPY.*`)

| Key | Function / value | Rendered (with `firstName = "Sarah"`) |
|---|---|---|
| `heading(firstName)` | Function | `Sarah\u2019s profile is ready.` (curly apostrophe U+2019, terminal period) |
| `subline` | Constant | `Everything\u2019s saved. Here\u2019s where to go next.` (two curly apostrophes, two terminal periods) |
| `ctas.goToProfile.label(firstName)` | Function | `Go to Sarah\u2019s profile` (curly apostrophe, no terminal punctuation) |
| `ctas.uploadFirstRecord.label` | Constant | `Upload first record` (sentence case, no terminal punctuation) |
| `ctas.createAnother.label` | Constant | `Create another profile` (sentence case, no terminal punctuation) |
| `trustLine(firstName)` | Function | `Sarah\u2019s profile lives in your Family Vault \u2014 protected and ready when you are.` (curly apostrophe in `Sarah\u2019s`, em-dash U+2014 before `protected`, terminal period) |

### §A.2 — Drawer chrome (verbatim — preserved from PD-647)

| Surface | Rendered |
|---|---|
| Drawer title (`<h2>`) | `Create Profile` — UNCHANGED on Success |
| Drawer Close X button | Lucide `X` icon, `aria-label="Close"` (or equivalent) — UNCHANGED on Success |
| Step Progress strip | **ABSENT** on Success (R13) |
| Step body content | **ABSENT** on Success (replaced by `<SuccessState>`) |
| Footer Back button | **ABSENT** on Success (R13) |
| Footer step indicator (`Step N of 5`) | **ABSENT** on Success (R13) |
| Footer Skip button | **ABSENT** on Success (already gated by `isSkippableStep`; defence-in-depth) |
| Footer Continue / Create Profile button | **ABSENT** on Success (R13) |

### §A.3 — Banned strings on Success (must NOT appear in any rendered output)

**Celebration vocabulary (ADR-4):**

| String | Reason |
|---|---|
| `Congratulations`, `congratulations` | Closure-shaped vocabulary fights the AC's *actionable* clause |
| `Welcome `, `welcome ` (followed by a name) | Celebration register; not the wizard's voice |
| `You did it`, `you did it` | Triumph vocabulary; tone-deaf in health-data context |
| `Yay`, `YAY`, `yay` | Casual celebration register |
| `Awesome`, `Great job`, `Fantastic`, `Amazing`, `Way to go` | Triumph vocabulary |
| Any `!` (exclamation mark) | PD-833 §5 rule extends to Success unchanged |
| Any emoji (Unicode ranges U+1F300-U+1FAFF, U+2600-U+27BF) | Wizard is emoji-free end-to-end |

**Unbuilt-flow placeholders (ADR-6 part B):**

| String | Reason |
|---|---|
| `Coming soon`, `coming soon` | Banned by the wizard's declarative-only stance (PD-806 §6 / PD-829 ADR-4 / PD-835 ADR-4 / PD-841 ADR-1) |
| `Implementation pending` | Same |
| `Feature not available` | Same |
| `Not yet available` | Same |
| `TODO`, `TBD` | Authoring debt leak |

**Title-Case CTA labels (ADR-4 — sentence case is the rule):**

| Banned form | Sentence-case form (rendered) |
|---|---|
| `View Profile` | `Go to <firstName>'s profile` (the contract is named, not generic) |
| `Upload Records` | `Upload first record` (singular, sentence case) |
| `Upload Record` | `Upload first record` |
| `Add Another Profile` | `Create another profile` |
| `Add Profile` | `Create another profile` (the page-level CTA is *Add profile*, but Success uses *Create* to differentiate from page-level vocabulary) |
| `Create New Profile` | `Create another profile` |
| `Profile Created` | `<firstName>'s profile is ready.` (the contract is named, not system-toned) |

**Generic CTA labels (ADR-4 — named CTAs are the contract):**

| Banned form | Reason |
|---|---|
| `Done` | Closure-shaped; not actionable |
| `Close` | Reserved for the Drawer Close X aria-label |
| `OK` | System-confirmation register |
| `Continue` | Reserved for the wizard's Continue button (not on Success) |
| `Next` | Generic; the contract has three named options |
| `View` (alone, without `<firstName>`) | The contract names the subject |

**System-confirmation register (ADR-4):**

| Banned form | Reason |
|---|---|
| `Profile created.` | System-toned (reads as a console log, not an acknowledgment) |
| `Operation successful` | Same |
| `Operation completed` | Same |
| `Profile #` (followed by an ID) | The contract uses the named subject (`<firstName>'s profile`), not a numeric ID |

### §A.4 — Composed-from strings (verified upstream — PD-847 confirms composition only)

**Profile preview card relationship label** (from `RELATIONSHIPS` map — validated under PD-661):

| Relationship | Rendered label |
|---|---|
| `self` | `Myself` |
| `child` | `Child` |
| `parent` | `Parent` |
| `spouse` | `Spouse / Partner` |
| `dependent` | `Dependent` |
| `other` | `Other Family Member` |

**Conditional release-readiness pill** (from `RELEASE_READINESS_COPY.states[state]` — validated under PD-837):

| State | Badge label | Variant | Dot |
|---|---|---|---|
| `childManaged` | `Child managed` | `info` | — |
| `futureReleaseEligible` | `Release Key set` | `outline` | ✅ |
| `adultTransferPossible` | `Handover planned` | `trust` | — |
| `independentAlready` | `Self-managed` | `secondary` | — |
| `null` | (pill absent) | — | — |

**`Protected` pill** (UNCHANGED FROM PRIOR TICKETS): `<Badge variant="trust" dot>Protected</Badge>`, `text-[9px]`.

### §A.5 — Character-level sanity checks

- **Curly apostrophe `'` (U+2019):** appears in `<firstName>'s` (heading), `Everything's` and `Here's` (sub-line), `<firstName>'s` (primary CTA), `<firstName>'s` (trust line). **Five occurrences total** on Success. Verify each is U+2019, not the straight `'` (U+0027). DevTools console (with `firstName = "Sarah"`):
  ```javascript
  const text = document.body.innerText;
  console.assert(text.match(/\u2019/g).length === 5, `expected 5 curly apostrophes, got ${text.match(/\u2019/g)?.length}`);
  console.assert(!text.match(/'/), `straight apostrophe leaked into Success`);
  ```
- **Em-dash `—` (U+2014):** appears once in the trust line (`— protected and ready when you are`). **One occurrence total** on Success. Verify it is U+2014, not en-dash (U+2013) or hyphen-minus (U+002D).
- **Hyphen-minus `-` (U+002D):** allowed in `Self-managed` (release-readiness pill on shape **A** / **B**), `Mary-Jane` if the user typed it, and CSS class names. NOT allowed standing alone in any visible string.
- **No interpunct `·` (U+00B7):** the interpunct is a Review-only pattern (separator in Provider / Insurance row values). It does NOT appear on Success. DevTools console: `console.assert(!document.body.innerText.includes('\u00B7'), 'interpunct leaked into Success')`.
- **No mojibake `Â·` (U+00C2 + U+00B7):** PD-841 retired this; the absence on Review was validated under PD-844. Smoke check on Success: `console.assert(!document.body.innerText.includes('Â·'), 'mojibake on Success')`.
- **No ASCII ellipsis (`...`):** not present anywhere in Success's rendered output.
- **Capitalisation rules:** `Family Vault` is a proper noun, both words capitalised (in the trust line). `Release Key` is a proper noun, both words capitalised (in the conditional release-readiness pill on shape **C** / shape **G** if present). `Self-managed` uses lowercase after the hyphen (Title Case would be `Self-Managed`). All three CTAs use sentence case (one initial cap each: `Go to ...`, `Upload first record`, `Create another profile`).

---

## 11. Appendix B — Element-presence × profile-shape matrix (the test-of-record)

For every shape in §3's test-shape matrix, this is the expected count of the seven Success elements rendered + the conditional release-readiness pill.

| Shape | Profile card | Heading | Sub-line | Primary CTA | Secondary CTA | Tertiary CTA | Trust line | Release pill | State | Visible name |
|---|---|---|---|---|---|---|---|---|---|---|
| **A** Self minimal — short name | ✅ | ✅ `Sarah's profile is ready.` | ✅ | ✅ `Go to Sarah's profile` | ✅ `Upload first record` | ✅ `Create another profile` | ✅ `Sarah's profile lives in your Family Vault — …` | ✅ `Self-managed` (`secondary`) | `independentAlready` | `Sarah` (no last name) |
| **B** Self complete — full name | ✅ | ✅ `Sarah's profile is ready.` | ✅ | ✅ `Go to Sarah's profile` | ✅ `Upload first record` | ✅ `Create another profile` | ✅ `Sarah's profile lives …` | ✅ `Self-managed` | `independentAlready` | `Sarah Williams (Sue)` |
| **C** Child release-ready — diacritic | ✅ | ✅ `José's profile is ready.` | ✅ | ✅ `Go to José's profile` | ✅ `Upload first record` | ✅ `Create another profile` | ✅ `José's profile lives …` | ✅ `Release Key set` (`outline`, dot) | `futureReleaseEligible` | `José Hernández` |
| **D** Adult parent — long name + null release | ✅ | ✅ `Maximilian's profile is ready.` | ✅ | ✅ `Go to Maximilian's profile` (may wrap on iPhone portrait) | ✅ `Upload first record` | ✅ `Create another profile` | ✅ `Maximilian's profile lives …` | **❌ pill absent** | `null` | `Maximilian Müller-Hoffmann` |
| **E** Adult spouse — name ending in `s` | ✅ | ✅ `Chris's profile is ready.` (verify the appended `s`) | ✅ | ✅ `Go to Chris's profile` | ✅ `Upload first record` | ✅ `Create another profile` | ✅ `Chris's profile lives …` | ✅ `Handover planned` (`trust`) | `adultTransferPossible` | `Chris Stevens (Christopher)` |

**Count summary:**

- 7 visible elements (profile card + heading + sub-line + 3× CTA + trust line): **5 of 5** shapes always (no per-input conditional sections — Success is uniform).
- Release-readiness pill present: 4 of 5 shapes (A, B, C, E).
- Release-readiness pill absent: 1 of 5 shapes (D — predicate returns `null` for `parent + managed`).
- Heading character `'` (U+2019): 5 of 5 shapes (every shape's `firstName` is interpolated with the curly apostrophe).

**Load-bearing edge cells:**

- Shape **D** is the canonical *null* probe — proves the release-readiness pill correctly suppresses on Success when `releaseReadinessState === null`. PD-847 verifies this pill suppression mirrors the Review-side behaviour (PD-844 R12); the underlying predicate is `getReleaseReadinessState(...)` which is the same function called on submit-time to populate the snapshot.
- Shape **E** is the canonical *name-ending-in-s* probe — proves the rendered template `${firstName}\u2019s` correctly produces `Chris's` (length 7 — `Chris` + `'` + `s`), not `Chris'` (length 6).
- Shape **C** is the canonical *Unicode pass-through* probe — proves the diacritic on `é` renders without normalization or stripping; also exercises the *futureReleaseEligible* pill state.
- Shape **D** is the canonical *long-name responsive* probe — proves the primary CTA's label wraps cleanly on a 360px viewport without horizontal overflow.
- Shape **A** is the canonical *missing-lastName* probe — proves the profile preview card renders cleanly with only `firstName` (no orphan space, no broken layout).

---

## 12. Appendix C — Success-state layout reference

Tested in S1, S4, S15, and S16 — reproduced here for quick reference:

```
Drawer chrome (UNCHANGED from prior steps)
├── Drawer header
│   ├── h2 "Create Profile"
│   └── Close X button
└── Drawer body
    └── Conditional render — when submittedProfile !== null:
        └── div (px-lg py-lg overflow-y-auto)
            └── motion.div (key="success", step-fade animation)
                └── SuccessState component
                    ├── div (Card — profile preview) — UNCHANGED PRIMITIVE FROM REVIEW
                    │   ├── Avatar (initials or relationship icon)
                    │   ├── div (name + relationship column)
                    │   │   ├── h4 / strong "<firstName> <lastName>" (or just <firstName> if no last name)
                    │   │   │   └── (optional) span " (<nickname>)"
                    │   │   └── p relationship label (RELATIONSHIPS[relationship])
                    │   └── div (pill cluster: ml-auto flex flex-wrap items-center justify-end gap-xs)
                    │       ├── Badge "Protected" (variant=trust, dot=true, text-[9px])
                    │       └── Badge release-readiness ← only if state !== null (PD-835)
                    │
                    ├── div aria-live="polite" aria-atomic="true"
                    │   ├── h3 ref={successHeadingRef} tabIndex={-1}
                    │   │   └── "<firstName>'s profile is ready."
                    │   └── p (mt-1 text-sm text-foreground-secondary)
                    │       └── "Everything's saved. Here's where to go next."
                    │
                    ├── div (CTA stack: flex flex-col gap-sm)
                    │   ├── Button variant=primary  className=w-full size=md
                    │   │   └── "Go to <firstName>'s profile"
                    │   ├── Button variant=secondary className=w-full size=md
                    │   │   └── "Upload first record"
                    │   └── Button variant=ghost    className=w-full size=md
                    │       └── "Create another profile"
                    │
                    └── TrustMessage icon=ShieldCheck color=trust
                        └── "<firstName>'s profile lives in your Family Vault — protected and ready when you are."
```

**Conditional render — when submittedProfile === null:** the wizard renders Step Progress + the active step's body + footer navigation (Back / step indicator / Skip / Continue / Create Profile). **None** of these elements appear on Success.

**The seven visible Success elements are uniform across every successful submission** — there is no per-input conditional content to render or hide (unlike Review's five sections, several of which gate on the AC's "summary of …" bullets). The only conditional element on Success is the release-readiness pill in the profile preview card's pill cluster (per shape **D**'s `null` probe). Everything else is a 1:1 read of the snapshot.

---

## 13. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-847 | Plan authored (agent handoff to human tester). Completes the PD-846 subtask set (PD-849 microcopy + surface-shape spec · PD-850 implementation · PD-848 docs · PD-847 QA). Includes the canonical element-presence × profile-shape matrix (Appendix B) as the test-of-record, with shape **D** flagged as the load-bearing *null release-readiness* + *long-name responsive* probe, shape **E** flagged as the *name-ending-in-s* possessive probe, shape **C** flagged as the *Unicode pass-through* + *futureReleaseEligible* probe, and shape **A** flagged as the *missing-lastName* + *short-name personalisation* probe. Cross-references to PD-849 §6 (microcopy table) and the PD-846 ADR (six ADRs) preserved as non-orphaned anchors. Four Success-specific failure modes ratified as test-of-record scenarios: programmatic heading focus on entry (S10), snapshot survives `Create another profile` chained (S11), `onComplete` fires before snapshot capture (S12), Drawer Close from Success resets cleanly (S9). |
