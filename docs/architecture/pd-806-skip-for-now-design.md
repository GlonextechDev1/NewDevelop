# PD-806 — "Skip for Now" Wizard UX: Design Decisions

> **Parent story:** [PD-806 — Task 8.3 Build "Skip for Now" UX Logic](https://glonextech.atlassian.net/browse/PD-806)
>
> **Subtasks covered here:** PD-813 (implementation) · PD-816 (microcopy) · PD-815 (this doc) · PD-814 ([cross-device test plan](../qa/pd-814-skip-for-now-cross-device-test.md))
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` (constants `SKIPPABLE_STEP_INDICES`, `WIZARD_SKIP_COPY`; handler `handleSkip`; footer button JSX)
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Create Profile Wizard" + "Health Basics Step" sections
>
> **Related ADR:** [`pd-706-health-basics-design.md`](./pd-706-health-basics-design.md) — ADR-5 originally rejected an explicit Skip button under PD-706. This document supersedes it.

This document captures the **why** behind the explicit "Skip for now" affordance added to the Create Profile wizard, the alternatives considered, and the trade-offs accepted. The README covers the **what** (constants, handler, render conditions). If you only need to render or extend the wizard, read the README. If you're changing skip semantics, scope, or microcopy, read this first.

---

## Guiding principle

Direct from PD-806: *"Provide a clear option for users to skip non-essential steps during setup, allowing them to proceed without filling in optional information."*

Two implicit constraints carried over from PD-706:

1. **Skippability must already exist technically** — pressing Continue with nothing filled in already worked under PD-706 (Step 3 had no validation gating). PD-806 is a *discoverability* problem, not a navigation problem.
2. **Don't penalise users who skipped** — no warning banners, no "you missed this" badges, no incomplete-flag state. Skipping is a first-class outcome.

Every decision below derives from those.

---

## ADR-1: Add an explicit "Skip for now" footer button on skippable steps (supersedes PD-706 ADR-5)

**Status:** Accepted (PD-813)
**Context:** Under PD-706 (ADR-5) we deliberately *did not* add a Skip button. The reasoning was that `Continue` is never disabled on Step 3, so pressing `Continue` with nothing filled in **is** skipping — and a separate Skip button would fork the user journey for no real benefit. We hedged that decision: *"if ≥ 2 usability participants hunt for a Skip button in PD-708 Task 1, promote this to a follow-up subtask."*

PD-806 is that follow-up. Even without a formal usability run finding the trigger condition, the product decision was made to lean toward discoverability — for two reasons that didn't surface clearly in PD-706:

1. **Continue's affordance is overloaded.** On Steps 1, 2, and 4, Continue means "I've completed this step." On Step 3 it can also mean "I'm skipping this step." Users coming off the personal-details step (where Continue was gated until they entered a name) read Continue as a commitment, not a skip. Microcopy alone (*"Skip anytime"* in the chip, *"You can skip this step entirely"* in the subtitle) is doing the work of disambiguating those two meanings, and that's a lot to ask of microcopy.
2. **An explicit button names the path.** Naming it removes a small but real cognitive bridge ("does Continue here mean skip?"). For a step *whose entire point* is that users can leave without contributing data, that cost is worth paying.

**Decision:** Render an explicit `Skip for now` button in the wizard footer on any step listed in `SKIPPABLE_STEP_INDICES`. Use the `ghost` variant of the shared `Button` component so `Continue` remains visually primary. Position the Skip button to the *left* of `Continue`. On click, advance to the next step without running validation reveal.

**Consequences:**
- **+** Discoverability of the skip path is no longer an inference from microcopy.
- **+** `Continue` regains a single, unambiguous meaning ("I'm done with this step") on every step that's reachable.
- **+** Visual hierarchy preserved — `ghost` variant means Continue is still the primary CTA on skippable steps.
- **+** No fork in *application* state — Skip and Continue both call `setCurrentStep(s + 1)`; they only differ in whether validation reveal runs (it doesn't on Skip; it does on Continue if there are required fields, which there aren't on Step 3 today). Same outcome, two named paths to it.
- **−** Slightly more footer real estate consumed on skippable steps. Acceptable: only one step is skippable today, and the `ghost` variant footprint is small.

**Rejected alternatives (and why):**
- **Contextual `Continue` label** ("Skip & continue" or "Continue without health info"): bloats the primary CTA, mixes two ideas in one button, and is harder to localize cleanly. Also makes the Continue button width unstable across steps.
- **Text link below the form** ("Skip this step →"): less affordant than a button on touch, easier to miss visually, and screen-reader announcement is weaker (link role vs. button role for what is functionally an action).
- **Inline copy nudge only** ("You can press Continue to skip"): doubles down on the failed PD-706 ADR-5 strategy. We're past that.
- **Modal confirmation on skip** ("Are you sure?"): violates the "skipping is a first-class outcome" principle. Skipping is *encouraged*; gating it with friction contradicts that.

---

## ADR-2: Skippability is opt-in per step via `SKIPPABLE_STEP_INDICES`, indexed by position

**Status:** Accepted (PD-813)
**Context:** The wizard has 5 steps. Of those:
- Steps 1 (relationship), 2 (personal details), 5 (review) are genuinely required.
- Step 3 (Health) was specced as optional under PD-706.
- Step 4 (Permissions) has all optional toggles with safe defaults.

A naive design would render Skip on every step where `getStepValidationErrors` returns `{}` empty. That sounds principled, but it conflates two things — *no validation errors right now* vs. *intentionally skippable* — and would have rendered Skip on Step 4 too.

**Decision:** A constant `SKIPPABLE_STEP_INDICES: ReadonlySet<number>` enumerates the steps that get a Skip button. Today it contains only `2` (Health). The footer derives `isSkippableStep` from this set; no other code path is needed.

```typescript
const SKIPPABLE_STEP_INDICES: ReadonlySet<number> = new Set([2]);
```

**Why exclude Step 4 (Permissions) from the skippable set:** Permissions toggles ship with safe defaults. Pressing `Continue` with no interaction is an *act of acceptance* — the user is consenting to those defaults — not an *act of skipping*. Adding a Skip button there would muddle that intent and risks normalising "I just bypassed permissions without thinking" as a path through the wizard. The trust copy on Step 4 says "Always in control"; rendering Skip on the same step would undercut that frame.

**Why index-based and not id-based:** Step `id`s (`"basics"`, `"details"`, `"health"`, `"permissions"`, `"review"`) are user-facing identifiers; they're the labels the assistive-tech announcement reads. Coupling navigation policy to those strings would mean a copy change on one of those id-derived labels could subtly break the policy. Indexes are the position the user actually sees in the progress chip ("Step 3 of 5"); using index keeps the policy aligned with how the wizard is actually presented.

**Consequences:**
- **+** Adding a step to the skippable set is a one-line change. Removing one is equally trivial.
- **+** No accidental skippability — adding a step that *happens* to have no required fields doesn't auto-render a Skip button.
- **−** A future contributor needs to know to update this set when reordering steps. Mitigated by the docblock above the constant explicitly calling out the "by index, not by id" choice and pointing here.

**Rejected alternatives:**
- **Boolean field on `StepDefinition`** (`{ id, label, icon, description, skippable: true }`): would push a navigation-policy concern into a struct that's currently presentation-only. `StepDefinition` lives in `@/components/ui/StepProgress`, which has no business knowing about wizard nav semantics. Keeping the policy local to the wizard is cleaner.
- **Derive from validator** (`SKIPPABLE_STEP_INDICES` = the set of `i` where `getStepValidationErrors(i, INITIAL_DATA) === {}`): conflates "currently has no errors" with "intentionally skippable" — see Step 4 / Permissions argument above.
- **Render Skip on every non-last step**: gives Step 1 / Step 2 a Skip button, which contradicts that those steps actually require data.

---

## ADR-3: `handleSkip` advances without validation reveal — and that's all it does

**Status:** Accepted (PD-813)
**Context:** `handleNext` does three things on a non-last step: run `getStepValidationErrors`, call `revealStepErrors` if any errors exist, otherwise advance. We considered routing Skip through the same handler and just suppressing the reveal step.

**Decision:** `handleSkip` is a separate, intentionally minimal callback:

```typescript
const handleSkip = useCallback(() => {
  setCurrentStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
}, []);
```

It does **not**:
- Branch on `isLastStep` — `isSkippableStep` already excludes the last step.
- Run validation — there's nothing to validate (membership in `SKIPPABLE_STEP_INDICES` is the contract that says "this step has no gating concerns").
- Mutate `formData` — skipping leaves the user's existing data intact (e.g. if they typed an allergy and then chose Skip, the allergy is still there if they navigate back).
- Set any `skippedSteps` state — see ADR-5.

**Consequences:**
- **+** Reading `handleSkip` once tells you everything Skip does. No hidden side-effects.
- **+** Cheap to remove or extend. If a future ticket says "track which steps were skipped for analytics", it adds one line; it doesn't have to untangle a shared handler.
- **−** Skip and Continue both call `setCurrentStep(s + 1)` on Step 3 today. Mild duplication; preferred over an over-clever shared handler with a `mode: "skip" | "continue"` argument.

**Rejected alternative:** route Skip through `handleNext` with a `skipValidation` flag. Rejected — it forces every future maintainer of `handleNext` to consider how their change interacts with the skip path. The cost of remembering compounds; the cost of two simple handlers does not.

---

## ADR-4: `Skip for now` is `ghost` variant, positioned to the left of `Continue`

**Status:** Accepted (PD-813)
**Context:** The Button primitive offers `primary`, `secondary`, `ghost`, and `outline` variants. The footer already uses `secondary` for Back and `primary` for Continue. Skip needed a third visual register.

**Decision:** `ghost` variant (transparent background, subtle hover), `size="sm"` (matching Continue), placed *left* of Continue and *right* of the "Step N of M" indicator.

**Visual hierarchy rationale:**
- `primary` is reserved for the action we want the user to take by default. On Step 3 that's still "fill in some health info, then Continue" — Skip is the alternate path, not the recommended one.
- `secondary` is taken by Back on the left side of the footer. Repeating `secondary` for Skip would suggest equivalence with Back, which is wrong (Back goes to a previous step; Skip goes forward).
- `outline` is too visually loud — it would compete with Continue.
- `ghost` reads as "available but not pushed" — exactly the affordance Skip needs.

**Position rationale:** placing Skip immediately to the left of Continue groups it with the forward-motion controls (you read left-to-right: counter → skip-forward → continue-forward), while keeping Back anchored on the far left for the back-motion control. That's the same spatial logic as a media player's transport bar.

**Consequences:**
- **+** No new Button variant required.
- **+** Layout is stable — Skip's width doesn't shift the position of Continue (Skip renders or doesn't render, but never resizes in place).
- **−** The `ghost` variant relies on hover/focus styles to feel like a button. On touch-only devices the Skip button is visible as a labelled rectangle but lacks the hover affordance. Acceptable: PD-814 will validate this on real touch hardware.

**Rejected alternative:** put Skip on the *opposite* side of the footer (far right), past Continue. Tested in mock — felt detached, and broke the natural reading order of "back → step indicator → forward actions".

---

## ADR-5: No `skippedSteps` state, no banners, no reminder UI

**Status:** Accepted (PD-813)
**Context:** It's tempting to surface "you skipped step X — want to fill it in?" later in the flow, e.g. on the Review step or via the existing `IncompleteSetupBanner` (PD-624). That would have meant tracking a `skippedSteps: Set<number>` on the wizard state.

**Decision:** Track nothing. The Health step is already tracked as "incomplete" by `IncompleteSetupBanner`'s existing logic (which inspects whether health fields are populated, not whether the user clicked Skip). That existing post-creation nudge is sufficient — it kicks in on the dashboard after the profile is created, with the right context, instead of mid-wizard.

**Why no in-wizard reminder:**
- Adding a banner to the Review step ("you skipped Health — go back?") *does* contradict ADR-1's "skipping is a first-class outcome". It's the exact friction we removed by adding an explicit Skip button in the first place.
- The Review step already shows skipped Health fields by *omission* — only filled fields appear as `SummaryRow`s. That's the cleanest possible signal: "here's what you contributed; if you contributed nothing, the section is empty."
- `IncompleteSetupBanner` already exists for the dashboard-side nudge. Duplicating that logic in the wizard would mean two surfaces saying the same thing in different tones.

**Consequences:**
- **+** Zero new state on the wizard. `formData`, `currentStep`, `touchedFields`, `revealedSteps` is the whole state model — Skip doesn't expand it.
- **+** No risk of `skippedSteps` and `formData` falling out of sync (e.g. user skips, then navigates back and fills in — what should `skippedSteps` say now?).
- **−** Analytics on "users who explicitly clicked Skip" is unavailable today. If product later wants that signal, it's a one-field addition (`skippedStepsAtSubmit: number[]`) at submit time, not a per-step state machine.

**Rejected alternatives:**
- **`skippedSteps: Set<number>` in component state**: introduces sync questions for no current product need.
- **Persist Skip events to telemetry on click**: out of scope for PD-806 and we don't have a telemetry story in this code yet.
- **Toast on skip** ("Skipped — you can come back later"): redundant with the trust message footer that already says exactly this, and feels patronising on a deliberate user action.

---

## ADR-6: Microcopy is split between `WIZARD_SKIP_COPY` (nav chrome) and `HEALTH_STEP_COPY` (step content)

**Status:** Accepted (PD-816)
**Context:** PD-806 introduced three new copy surfaces: footer button label, footer button `aria-label`, and the step-nav chip description ("Skip anytime") that previously lived inline in `WIZARD_STEPS`. Two pre-existing surfaces also speak to skip behaviour: the Health step subtitle and the Health step trust message — both already centralised under `HEALTH_STEP_COPY` (PD-710).

**Decision:** Two constants, by ownership rather than by topic.

- **`WIZARD_SKIP_COPY`** owns the nav-chrome strings (footer button label + `aria-label`, step-nav chip description). These are wizard-shell concerns; they apply to *any* step in `SKIPPABLE_STEP_INDICES`, current or future.
- **`HEALTH_STEP_COPY.step.description`** and **`HEALTH_STEP_COPY.fields.trust.message`** stay where they are — they're step *content*, not nav chrome, even though they happen to mention skipping.

**Why not one mega-constant:** they have different review cadences. Step content is reviewed by whoever owns the step's domain (here: the Health step's product owner). Nav-chrome strings are reviewed by whoever owns the wizard's UX. Conflating them would force every Health-copy edit through wizard review, and vice versa.

**Canonical recovery phrase:** the short surfaces (subtitle, `aria-label`) use *"fill it in later"*. The long emotional surface (trust message) uses *"come back whenever it suits you"*. The variation is intentional and called out in `WIZARD_SKIP_COPY`'s docblock so it doesn't get accidentally "fixed" by a future copy editor.

**Tone audit summary** (full table in PD-816 comment thread):

| # | Surface | Source | Phrase |
|---|---|---|---|
| 1 | Step-nav chip (active Health step) | `WIZARD_SKIP_COPY.stepChipDescription` | `Skip anytime` |
| 2 | Step subtitle | `HEALTH_STEP_COPY.step.description` | `…You can skip this step entirely and fill it in later.` |
| 3 | Footer button label | `WIZARD_SKIP_COPY.buttonLabel` | `Skip for now` |
| 4 | Footer button `aria-label` | `WIZARD_SKIP_COPY.buttonAriaLabel` | `Skip this step — you can fill it in later` |
| 5 | Trust message footer | `HEALTH_STEP_COPY.fields.trust.message` | `Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you.` |

All surfaces share the verb `skip`. None of the per-field `emptyHint` strings (allergies / conditions / medications) say "skip" — they use phrases like `"None added yet — that's fine."` to avoid duplicating the macro skip messaging at the field level.

**Consequences:**
- **+** Future "make Step N skippable" work is one constant lookup, not three.
- **+** Localization later has two well-bounded objects, each owned by the right reviewer.
- **−** Slight indirection — a contributor reading the JSX has to look up two constants to see the full skip messaging story. Mitigated by both constants having explicit docblocks naming the other.

**Rejected alternatives:**
- **One `SKIP_COPY` covering both nav chrome and step content**: violates ownership-per-constant pattern set by PD-710. Same review-friction problem.
- **Inline strings in JSX**: regresses the PD-710 win.

---

## Accessibility checklist (for reviewers)

| Item | Status |
|---|---|
| Skip button uses `<button>` semantics (via shared `Button` primitive) | ✓ |
| Skip button has visible label | ✓ (`Skip for now`) |
| Skip button has descriptive `aria-label` extending the visible label with the recovery promise | ✓ (`Skip this step — you can fill it in later`) |
| Skip button has visible focus ring (inherited from Button primitive) | ✓ |
| Skip button is reachable in tab order between "Step N of M" and Continue | ✓ |
| Skip activation keys: Enter, Space (inherited from native `<button>`) | ✓ |
| Touch target ≥ 44×44px effective area | ✓ (`size="sm"` + `touch-manipulation` class — to be confirmed on real hardware in PD-814) |
| Skip is hidden via conditional rendering on non-skippable steps (not just `display: none`), so it's absent from the accessibility tree on those steps | ✓ |
| Step-nav chip "Skip anytime" announces alongside the step label, not as a standalone interactive element | ✓ (`StepProgress` renders chip description as `<span>`, not interactive) |
| `prefers-reduced-motion` respected — Skip causes no animation; step transitions follow existing wizard motion policy | ✓ |

---

## Decisions explicitly deferred

| Deferred item | Trigger to revisit |
|---|---|
| Telemetry on Skip clicks (count, per-step rate) | When product asks for setup-funnel analytics |
| `skippedStepsAtSubmit: number[]` field on the submitted profile payload | When backend or product wants to differentiate "user skipped" from "user filled with empty values" |
| Skip button on additional steps (e.g. parts of a future "Documents" step) | When a new step is genuinely skippable in the same sense as Step 3 (no required data, recoverable later) |
| In-wizard reminder banner on Review step ("you skipped step X") | If PD-814 or a future usability run shows users regret the skip *during* wizard flow rather than discovering the gap on the dashboard |
| Confirmation modal on Skip ("Are you sure? You can come back later.") | Don't add — contradicts ADR-1's "skipping is a first-class outcome". Only revisit if real harm is observed (e.g. a future required-by-regulation field accidentally lands on a skippable step). |
| Skip on Permissions step (Step 4) | Don't add — see ADR-2 rationale. Revisit only if Permissions defaults change such that Continue is no longer an act of acceptance. |
| Per-field skip indicators on Review step ("not provided" placeholders) | Conflicts with ADR-5 "skipping shows by omission". Revisit only if support tickets show Review-step ambiguity is hurting users. |
| Playwright regression coverage for the Skip path | Repo has no test framework today — tracked under the existing infra ticket noted in `pd-706-health-basics-design.md` |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-813 | Implementation: add `SKIPPABLE_STEP_INDICES`, `isSkippableStep`, `handleSkip`. Render `Skip for now` ghost button in footer left of Continue (rendered only on Step 3 today). |
| 2026-04-17 | PD-816 | Microcopy: introduce `WIZARD_SKIP_COPY` constant for nav-chrome skip strings; wire footer button label, `aria-label`, and `WIZARD_STEPS[2].description` to it. Tone audit confirms parity across 5 surfaces with one intentional warmer variation in the trust message. |
| 2026-04-17 | PD-815 | This document. Marks `pd-706-health-basics-design.md` ADR-5 superseded; updates `family-vault/README.md` Jira breadcrumb and adds a "Skip for now" subsection. |
| 2026-04-17 | PD-814 | Cross-device / cross-browser QA plan published at [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](../qa/pd-814-skip-for-now-cross-device-test.md) — 12 scenarios, P0/P1/P2 device + AT matrices, severity rubric, intentional reuse of the PD-715 plan format. |
