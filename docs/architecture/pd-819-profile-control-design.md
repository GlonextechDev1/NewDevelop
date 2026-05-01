# PD-819 — Profile Control Setup Step: Design Decisions

> **Parent story:** [PD-819 — Task 8.4 Build Profile Control Setup Step](https://glonextech.atlassian.net/browse/PD-819)
>
> **Subtasks covered here:** PD-821 (microcopy) · PD-823 (implementation) · PD-820 (this doc) · PD-822 ([cross-device test plan](../qa/pd-822-profile-control-cross-device-test.md))
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` — type `ControlModel`, constants `CONTROL_STEP_COPY` / `DEFAULT_CONTROL_MODEL` / `CONTROL_MODEL_ICONS`, render helper inside `renderPermissionsStep`
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Create Profile Wizard" + "Profile Control Setup" sections
>
> **Supersedes (in part):** the PD-671 *"Record Management Branching Placeholder"* on Step 1. See ADR-1 below.

This document captures the **why** behind the Profile Control Setup section on Step 4 of the Create Profile wizard, the alternatives considered, and the trade-offs accepted. The README covers the **what** (types, constants, render shape). If you only need to render or extend the wizard, read the README. If you're changing how the control model is asked about, who picks a default, or where the selector lives, read this first.

---

## Guiding principle

Direct from PD-819: *"This is where the user defines how this profile is managed."* The AC asks for *"simple human language"* and *"clear options"* covering the four canonical arcs: **you manage everything**, **you share care later**, **they take over one day**, **hold it ready for release**.

Three implicit constraints carried over from prior wizard tickets (PD-706, PD-806):

1. **Every choice must feel reversible.** Nothing the user picks on this step locks them into a workflow they can't exit. The trust bar (`CONTROL_STEP_COPY.trust`) is as load-bearing as any ADR below.
2. **Don't promise features that don't exist.** "Share care later" is a declarative intent — *we are not triggering an invite flow on confirm*. This is the single biggest copywriting constraint.
3. **Keep the wizard at five steps.** PD-818's task block grouped *Permissions / Control Setup* into one step. Splitting it would introduce a sixth step right before Review and punish users who already sit through five.

Every decision below derives from those.

---

## ADR-1: Unify the control decision on Step 4; retire the Step-1 management-path branch

**Status:** Accepted (PD-823)
**Context:** Under PD-671 (shipped as part of the PD-624 → PD-706 arc), Step 1 of the wizard had a conditional *"Will they manage their own health records?"* question that only surfaced for `parent` / `spouse` / `other` relationships. It answered a binary version (`independent` vs. `managed`) of the question PD-819 now answers in 4-way detail.

Leaving both in place would create a painful collision:
- A user picks "managed" on Step 1 → reaches Step 4 → sees four options where "You'll manage everything" is pre-selected → wonders why they're being asked again.
- Worse, if the Step-1 answer disagreed with the Step-4 default (e.g. Step 1 `managed` but Step 4 logic wanted `sharedLater` for that relationship), we'd have to silently override one of them. Either direction is a UX surprise.
- The two questions are *the same question at different resolutions*. Asking both breaks PD-819's AC of *"simple human language"* — the same semantic decision gets reinstated twice with different wording.

**Decision:** Retire the Step-1 branching block entirely (the `NEEDS_MANAGEMENT_QUESTION` set, the two radio cards, the italic confirmation line). The 4-way selector on Step 4 becomes the single point of decision. To preserve a useful default for every relationship, the legacy `AUTO_MANAGEMENT_PATH` (which only covered `self` / `child` / `dependent`) is replaced by `DEFAULT_CONTROL_MODEL` covering all six — see ADR-3.

Step 1 reverts to its pre-PD-671 shape: pick a relationship, see the ownership explanation card, hit Continue. Simpler, faster, less to explain.

**Consequences:**
- **+** Single source of truth for the control decision.
- **+** Step 1 is visibly shorter — three relationships (parent/spouse/other) no longer see a second decision nested inside the first step.
- **+** Step-0 validation drops from a two-field check (`relationship != null && managementPath != null`) to one (`relationship != null`).
- **+** Removes the "what does 'they' mean here?" ambiguity in the Step-1 copy (the PD-671 question used "they" before the relationship noun had fully settled in the user's mind).
- **−** Anyone landing here from an old PD-671 Jira reference or a stale screenshot will find the branch gone. Mitigated by: a left-behind comment block at the former site in `CreateProfileWizard.tsx` cross-referencing this ADR; the PD-671 README section is marked **RETIRED** with a forward-link; this ADR's supersession note is explicit.
- **−** The Step-1 "expected answer" pre-filtering (parent → most likely managed, spouse → most likely sharedLater) is lost. Accepted: ADR-3 re-establishes a safer, simpler default policy; the rich selector on Step 4 gives the user all four choices regardless of Step-1 path.

**Rejected alternatives (and why):**
- **Keep Step 1, drop Step 4:** defeats the PD-819 AC — Step 1's binary question can't express the 4-way arc (`independentLater` vs. `releaseReady`, `sharedLater` as distinct from `managed`).
- **Keep Step 1, make Step 4 conditional on Step 1's answer:** worst of both worlds. The Step-4 selector would only show for some relationships, defeating the "simple human language" AC by introducing an invisible branching rule.
- **Demote Step 1's branch to a pre-fill of Step 4:** this is effectively ADR-3's default policy, but with an extra click (Step-1 "Yes/No" → Step-4 confirmation). Removing the Step-1 click delivers the same outcome with less friction.

---

## ADR-2: Rename `managementPath` → `controlModel`; expand the type from 3 values to 4

**Status:** Accepted (PD-823)
**Context:** The legacy state field was `managementPath: ManagementPath | null` where `ManagementPath = "independent" | "managed" | "auto-managed"`. The new domain introduced by PD-819 has four values (`managed`, `sharedLater`, `independentLater`, `releaseReady`) and the product language is *"control model"* — `CONTROL_STEP_COPY` already uses that name, as does the PD-821 microcopy pass.

Keeping the legacy field name (`managementPath`) alongside the new terminology would:
- Force every future reader to learn two names for the same concept.
- Make TypeScript type errors read oddly (`Type '"sharedLater"' is not assignable to type 'ManagementPath'` — the type name is about *path*, the value is about *arc*).
- Make grep-by-concept lossy (`controlModel` won't surface the state field; `managementPath` won't surface the copy constant).

**Decision:** Rename the field to `controlModel`, the type to `ControlModel`. New type:

```typescript
export type ControlModel =
  | "managed"           // You'll manage everything
  | "sharedLater"       // You'll share care later
  | "independentLater"  // They'll take the reins one day
  | "releaseReady";     // Hold it ready for them
```

Keys deliberately align 1:1 with `CONTROL_STEP_COPY.options` so any consumer can index either with the same string.

No migration pressure because the wizard has no persistence layer yet — state lives only in the open wizard's React state. Day one of persistence work can pick either shape without caring about the legacy name.

**Consequences:**
- **+** One name for the concept, everywhere.
- **+** Grep by either name finds all related code.
- **+** Copy, icons, and state all keyed by the same identifier set.
- **−** Downstream tickets that pick up this work and still read old Jira references will need to translate `managementPath → controlModel` in their heads. Mitigated by: this ADR; this ADR is linked from the README; the README's Type Architecture block shows the new shape directly.

**Rejected alternative:** keep `managementPath: ControlModel | null` (type-only rename, keep field name). Fails the grep-by-concept criterion and leaves the "what is a *path* for a *model*?" confusion in state.

---

## ADR-3: `DEFAULT_CONTROL_MODEL` covers all six relationships; only `child` deviates from `managed`

**Status:** Accepted (PD-823)
**Context:** Because ADR-1 retired the Step-1 branch, the Step-4 selector needs a sensible pre-selection for every relationship type. The legacy `AUTO_MANAGEMENT_PATH` only covered three (`self`, `child`, `dependent`); the other three (`parent`, `spouse`, `other`) relied on the Step-1 branch to force an explicit user pick.

Two philosophies were available:

1. **Predictive defaults:** Infer the most likely arc per relationship (e.g. `spouse → sharedLater` because spouses often co-manage; `parent → sharedLater` because adult kids managing aging parents often coordinate with siblings; `dependent → releaseReady` because some dependents regain independence).
2. **Safe defaults:** Start every relationship at `managed` (the user retains all control); only deviate where a relationship has a single, uncontested canonical arc.

Predictive defaults are seductive but brittle — they bake assumptions ("all spouses co-manage") into a default the user sees before they've thought about it, and users who don't match the assumption have to notice-and-correct rather than notice-and-confirm.

**Decision:** Safe defaults. Only `child` deviates, because PD-819 literally names *"a teen on the path to independence"* as the exemplar case for `independentLater`; pretending that trajectory isn't expected for a child profile would be hiding the ball.

```typescript
const DEFAULT_CONTROL_MODEL: Record<RelationshipType, ControlModel> = {
  self:       "managed",
  child:      "independentLater",  // PD-819 exemplar case
  parent:     "managed",
  spouse:     "managed",
  dependent:  "managed",
  other:      "managed",
};
```

Applied in the relationship-select handler on Step 1: `controlModel: DEFAULT_CONTROL_MODEL[option.value]`. Re-picking the same relationship preserves whatever the user had in `controlModel` (so a deliberate Step-4 change isn't clobbered by walking back to Step 1 and re-picking the current relationship).

**Consequences:**
- **+** `controlModel` is never null after Step 1 — Step-4 validation stays `{}`, no extra gate.
- **+** Users who accept the default simply press Continue on Step 4 without ever interacting with the selector — fastest path through.
- **+** Adding a new relationship to `RelationshipType` forces a compiler error in `DEFAULT_CONTROL_MODEL` (it's `Record<RelationshipType, ControlModel>`, not `Partial<...>`) — a future contributor can't accidentally ship an un-defaulted relationship.
- **−** A spouse who *does* co-manage now has to click "You'll share care later" explicitly. Accepted: the click is cheap, the miscommunication risk of pre-selecting `sharedLater` is not.
- **−** `child` is the only asymmetric case, which might prompt "why not others?" questions from future contributors. Mitigated by the docblock above `DEFAULT_CONTROL_MODEL` explicitly naming the safety-first philosophy.

**Rejected alternative:** `Partial<Record<RelationshipType, ControlModel>>` with fallback to `"managed"`. Compiles, but exhaustiveness is enforced by convention rather than the type. One wrong-looking key and a relationship falls through to the implicit fallback — compiler won't help.

---

## ADR-4: Two stacked sections on one step (Control Setup above Permissions), not two separate steps

**Status:** Accepted (PD-823)
**Context:** PD-818's task-block titled the step *"Permissions / Control Setup"* — one step, both concepts. PD-819 introduced the Control Setup concept; PD-818's Permissions toggles already lived there. Two natural shapes presented themselves:

1. **One step, two sections:** what we shipped. `renderPermissionsStep` now renders a Control Setup section above the existing Permissions section. The step title (`STEP_CONTENT[3]`) speaks to both; each section has its own `<h3>` heading for screen-reader navigation.
2. **Split into two steps:** Step 4 Control, Step 5 Permissions, Step 6 Review. Six steps total.

**Decision:** One step, two sections.

**Consequences:**
- **+** Wizard stays at five steps. PD-818, PD-706, PD-806 all assume five; re-numbering would cascade through every step-indexed lookup (`SKIPPABLE_STEP_INDICES`, `STEP_CONTENT`, `WIZARD_STEPS`, every validation switch-case).
- **+** The two concepts flow logically adjacent — *who manages* immediately followed by *what permissions apply*. The Control model chosen above the toggles frames what those toggles mean ("emergency access" has different connotations when the control model is `releaseReady` vs. `managed`).
- **+** Users who accept both defaults click Continue once, not twice.
- **−** The step is the longest in the wizard. Mitigated: the Control section fits in ~3 card rows on mobile, the Permissions section in ~4 toggles; total height is comparable to Step 2 (Details) which has six fields.
- **−** A future ticket that wants to add a *third* concept to Step 4 (e.g. notification preferences) will push us toward splitting. Accepted — cross that bridge when we reach it.

**Rejected alternatives:**
- **Split into two steps:** six-step re-number, see above. Also introduces a step transition between two decisions that are semantically yoked.
- **Move Permissions into Step 3:** would muddle Step 3's pure *"health info"* frame. Permissions are about access, not about health data.
- **Move Control Setup into Step 1:** this is essentially keeping the retired PD-671 branch and just making it 4-way instead of 2-way. Fails ADR-1's rationale for the same reasons.

---

## ADR-5: Radio-card shape for the selector (4 cards), not segmented control or dropdown

**Status:** Accepted (PD-823)
**Context:** Four options, each with a label (5–10 words) and helper copy (30–50 words) that the user needs to read to distinguish `independentLater` from `releaseReady` (the copy carries the "expected vs. possible handover" distinction). Several control shapes were possible:

| Shape | Verdict |
|---|---|
| Segmented control (4 pills) | ❌ Labels don't fit; helper copy has nowhere to live; accessibility of a 4-way segmented control on small screens is fragile. |
| Dropdown / `<select>` | ❌ Hides helper copy behind a tap; `independentLater` vs. `releaseReady` is indistinguishable from the label alone. |
| Radio list (text-only, vertical) | 🤔 Workable but feels like a form field, not a decision moment. |
| Radio list (icon + text, vertical) | 🤔 Works on mobile but eats vertical space above Permissions. |
| Radio-card grid (2×2 on sm+, 1×4 on mobile) | ✅ **Shipped** — matches the pattern already in use for Step-1 relationship cards and the retired Step-1 management cards; helper copy fits; icon anchors each option visually. |

**Decision:** Radio-card grid. `grid grid-cols-1 sm:grid-cols-2 gap-sm`. Each card has `role="radio"` + `aria-checked` + a combined `aria-label="{label} — {helper}"` so assistive tech users hear the helper without relying on visible text order.

The selected state — primary border, 5%-tint background, 0.5-rem shadow, small checkmark badge top-right — matches the Step-1 relationship cards exactly. This is deliberate: users have already learned this pattern on Step 1.

**Consequences:**
- **+** Visual consistency with Step 1.
- **+** Helper copy lives in the card, not in a secondary region that might be scrolled past.
- **+** Tap targets are large (full card).
- **+** Works without JavaScript-heavy keyboard handling — each card is a real `<button>` with `role="radio"`; arrow-key navigation within the radiogroup is the browser's job, not ours.
- **−** Card grid consumes more vertical space than a segmented control would. Accepted — height is not the binding constraint here; *disambiguation* is.

**Notable implementation choice:** icon↔copy decoupling via `CONTROL_MODEL_ICONS`. The copy constant (`CONTROL_STEP_COPY.options.*.iconHint`) names an icon *concept* (a string like `"ShieldCheck"`); `CONTROL_MODEL_ICONS` maps the model key to a concrete lucide component. Swapping an icon is a one-line change here; renaming an iconHint is a copy change in `CONTROL_STEP_COPY`. Either can evolve without touching the other.

---

## ADR-6: Declarative-only v1 — no invite, no handover, no release flow

**Status:** Accepted (PD-823)
**Context:** Three of the four control models name a future state (`sharedLater`, `independentLater`, `releaseReady`). Each implies a future action: invite a co-caregiver, hand control over to the subject, release the profile cleanly. It would be natural to suggest wiring those flows now — a "send invite" CTA in the `sharedLater` confirmation, a "schedule handover" prompt for `independentLater`, etc.

We didn't.

**Decision:** The copy and the state are **declarative only**. The user is *declaring an intent*, not *triggering a flow*. The confirmation lines (`CONTROL_STEP_COPY.options.*.confirmation`) are carefully phrased to promise nothing:

- `sharedLater`: *"we'll keep it ready for you to add a co-caregiver whenever the moment's right"* — no "invite now" button, no form.
- `independentLater`: *"we'll set this up with a handover path in mind. No rush."* — no "schedule handover" button, no date picker.
- `releaseReady`: *"we'll keep this profile ready to hand off whenever you need."* — no "mark ready" toggle.

**Consequences:**
- **+** Ship PD-819 in one sprint without dragging invite-flow UX, email plumbing, or handover ceremonies into scope.
- **+** Copy stays honest — we're not promising a button that doesn't exist.
- **+** Future tickets that introduce those flows (likely one per model, given the different ceremonies involved) can land incrementally without renegotiating PD-819's control vocabulary.
- **−** Users who pick `sharedLater` expecting to enter a co-caregiver's email right now will be mildly confused. Accepted — the copy's phrasing (*"whenever the moment's right"*) signals this is a declaration, not an action.

**Deferred to future tickets:**
- Invite flow for `sharedLater` (requires backend account-linking that doesn't exist).
- Handover ceremony for `independentLater` / `releaseReady` (requires identity transfer logic).
- Post-creation reminders tied to the control model (e.g. *"You said you'd add a co-caregiver — want to do that now?"*).
- Cross-field warnings (e.g. `self` + `independentLater` is semantically odd — won't block, won't warn in v1).

**Rejected alternative:** ship placeholder "Invite now (coming soon)" disabled buttons. Leaks unbuilt roadmap into the UI, degrades trust the first time a user taps a "coming soon" button.

---

## Accessibility checklist (for reviewers)

- [x] Control Setup section has `role="radiogroup"` with `aria-labelledby="control-setup-heading"` pointing to the section `<h3>`.
- [x] Each card is a real `<button type="button">` with `role="radio"` + `aria-checked={isSelected}`.
- [x] Each card carries `aria-label="{label} — {helper}"` so screen reader users hear the helper copy without relying on DOM order or visible-only text.
- [x] Confirmation line uses `role="status"` + `aria-live="polite"` (same pattern as the retired PD-671 branch and the ownership explanation on Step 1).
- [x] Trust bar uses the shared `TrustMessage` component (already WCAG-audited under PD-706 / PD-624).
- [x] Focus-visible outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`) on every card.
- [x] Icons inside cards are `aria-hidden="true"` — redundancy with the textual label, not a replacement for it.
- [x] Animated checkmark badge guarded by `useReducedMotion`; static on when the user prefers reduced motion.
- [x] Permissions section below has its own `<h3>` (`permissions-heading`) so screen readers can jump between the two sections cleanly.
- [x] Cross-device verification plan authored under [PD-822](../qa/pd-822-profile-control-cross-device-test.md) — execution is a human-tester handoff.

---

## Decisions explicitly deferred (and where they'll be picked up)

| Decision | Deferred to | Why deferred |
|---|---|---|
| Invite flow for `sharedLater` | Future ticket (post-PD-819) | Requires account-linking backend not yet scoped. |
| Handover ceremony for `independentLater` | Future ticket | Requires identity-transfer flow not yet specified. |
| Release mechanism for `releaseReady` | Future ticket | Same as above; likely bundled with handover. |
| Persistence of `controlModel` to a DB | Future ticket | No DB integration yet; deciding now would be premature. |
| Post-creation reminder based on the chosen model | Could extend `IncompleteSetupBanner` (PD-624) | PD-624's banner already handles incomplete-setup nudges; a control-model-specific variant can layer on when user research asks for it. |
| Cross-field warnings (`self` + `independentLater`) | Not planned | Not a real user problem in v1; would require a warning taxonomy we don't have. |
| Icon review (token-aware balance) | Open | Current pairings are advisory from PD-821's `iconHint`; a visual designer may want to swap one or more. One-line change via `CONTROL_MODEL_ICONS`. |

---

## Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-820 | Initial ADR created alongside PD-819 implementation (PD-823) and microcopy (PD-821). Six ADRs captured. |
| 2026-04-17 | PD-822 | Cross-device / cross-browser QA plan authored at [`docs/qa/pd-822-profile-control-cross-device-test.md`](../qa/pd-822-profile-control-cross-device-test.md). Accessibility checklist updated — cross-device verification is no longer open, plan is ready for human-tester execution. |
