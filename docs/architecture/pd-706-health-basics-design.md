# PD-706 / PD-711 — Health Basics Step & Structured Tag Entry: Design Decisions

> **Parent stories:**
> - [PD-706 — Task 8.1 Create Health Basics Step](https://glonextech.atlassian.net/browse/PD-706)
> - [PD-711 — Task 8.2 Build Tag Entry / Structured Field UX](https://glonextech.atlassian.net/browse/PD-711)
>
> **Subtasks covered here:** PD-710 (Health microcopy) · PD-708 (Health usability test) · PD-709 (Health documentation) · PD-714 (tag microcopy) · PD-712 (tag UI polish) · PD-713 (this doc pass) · PD-715 (tag cross-device QA plan)
>
> **Implementation:**
> - `src/components/family-vault/CreateProfileWizard.tsx` — step wiring
> - `src/components/ui/TagInput.tsx` — shared tag-entry primitive (promoted under PD-711)
>
> **API / component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Health Basics Step" section.

This document captures the **why** — the decisions made while building the Health Basics step *and* its structured tag-entry primitive, the alternatives considered, and the trade-offs accepted. The README covers the **what** (fields, props, behaviours). If you only need to know how to render the step or extend its copy, read the README. If you're changing the step's shape or the tag primitive, read this first.

---

## Guiding principle

Direct from PD-706: *"Not full medical history yet. Just the starter health identity layer. Keep this step light and skippable. Future-expandable."*

Every decision below is derived from those three constraints:

1. **Starter layer, not a medical record** — resist every impulse to add clinical structure.
2. **Light and skippable** — nothing required, nothing blocking, nothing guilt-tripping.
3. **Future-expandable** — shape decisions so v2 can layer structure on top without a rewrite.

---

## ADR-1: Microcopy lives in a single `HEALTH_STEP_COPY` constant

**Status:** Accepted (PD-710)
**Context:** Early drafts had strings scattered across `renderHealthStep`, `WIZARD_STEPS`, and `STEP_CONTENT`. A copy change required edits in three places, any of which could drift.
**Decision:** Extract every user-facing string into one `const HEALTH_STEP_COPY = { … } as const;` at the top of the file. `WIZARD_STEPS[2]`, `STEP_CONTENT[2]`, and `renderHealthStep` all reference it.
**Consequences:**
- **+** Copy changes are a single-diff PR. Localization later has one object to translate.
- **+** PD-708 usability test script and PD-709 documentation quote the constant directly (no stale mock copy).
- **+** Appendix A of the usability plan is a rendered view of this constant — participants test the shipping copy, not what someone remembered.
- **−** Slight indirection when reading the JSX. Mitigated by destructuring `const { fields, trust } = HEALTH_STEP_COPY;` at the top of the render function.
**Rejected alternatives:**
- **i18n framework (e.g. `next-intl`):** out of scope — the project hasn't adopted one yet. When it does, `HEALTH_STEP_COPY` is a single well-defined migration boundary.
- **Strings inline, "refactor when we localize":** guarantees the refactor is never done cleanly.

---

## ADR-2: Allergies, conditions, and medications are tag lists (`string[]`), not free-text

**Status:** Accepted — landed incrementally: allergies in PD-706, conditions + medications in PD-711.
**Context:** The pre-PD-706 implementation used a single `string` textarea per field with "Separate with commas" guidance. This had three problems:
1. Review step rendered the raw user input ("penicillin, peanuts,bee stings" — spacing and case inconsistent).
2. Sharing the data downstream (PD-706's "future-expandable" clause) required re-parsing free-text every time.
3. The cognitive load of composing a sentence is higher than adding items one at a time.

The PD-711 parent AC ("structured input feels clean and modern", "supports future backend arrays/tags") extended the same logic to conditions and medications — there was no reason the three fields should have asymmetric shapes.

**Decision:** All three fields are `string[]` and render through a single `TagInput` primitive (promoted to `src/components/ui/TagInput.tsx` under PD-711 — see ADR-8). Enter or comma commits a tag. Backspace on an empty draft pops the last tag. ✕ on each chip removes it. Case-insensitive de-duplication.

**Consequences:**
- **+** Review step displays cleanly (`.join(", ")`) for all three fields.
- **+** Downstream consumers (APIs, record-share payloads, provider-match logic, future medication-conflict warnings) get a structured list for free — no per-consumer parser.
- **+** Users can edit tags atomically — removing one allergy / condition / medication doesn't require re-reading a sentence.
- **+** Scans better visually: three chips are easier to parse than "Penicillin, peanuts, bee stings".
- **+** Only one mental model for users across three fields — the chip-entry pattern is learned once.
- **−** One schema migration needed for any user who saved data against the old schema. Currently zero users on this code path, so cost is zero.
- **−** The component is slightly more complex than a `<textarea>`. Mitigated by giving it a single purpose (multi-value tagging) and a clean prop surface.

**Rejected alternatives:**
- **Keep as `string` with lazy parsing at read time:** moves the cost to every consumer forever. Classic tax on future work.
- **Structured allergy / medication objects `{ name, severity, reaction }[]` or `{ name, dose, frequency }[]`:** violates the "starter layer, not a medical record" guiding principle. These are v2 shapes — the string list can be upgraded to objects by mapping existing entries to `{ name }` without breaking any consumer that treats the structure as strings.
- **`TagInput` for allergies but `FormTextarea` for conditions/medications** (the shape we shipped after PD-706 and before PD-711): regresses PD-706's "consistent, structured" mandate once you have more than one multi-value field. Users had to learn two input patterns on the same step, and the Review step rendered them asymmetrically. PD-711 correctly unified them.

**Forward compatibility notes:**
- **Allergies:** `allergies: string[]` can upgrade to `allergies: (string | AllergyEntry)[]` or migrate cleanly to `allergies: AllergyEntry[]` with a one-shot mapper. Neither path requires renaming the field.
- **Medications (v2 path):** `medications: string[]` upgrades to `medications: (string | MedicationEntry)[]` where `MedicationEntry = { name: string; dose?: string; frequency?: string; notes?: string }`. The current helper copy (*"Names alone are fine — add dose or frequency if you know it"*) deliberately describes the same information model we'd structure later, so users who filled "Metformin 500 mg twice daily" produced parseable strings for a future migration script.
- **Conditions:** likely to stay flat `string[]` longer than the other two — it's genuinely a free-form list in practice.

---

## ADR-3: Primary provider and Insurance are plain text inputs, not integrations

**Status:** Accepted
**Context:** PD-706's copy (*"starter health identity layer"*) explicitly excludes full provider directories and real-time insurance verification. Both fields exist because they're the two questions a clinician asks first, not because we want to build directory/verification features now.

**Decision:** Render each as a `<fieldset>` with a `<legend>` (accessible grouping), helper copy, and two `FormField` inputs. No validation, no autocomplete against a backend, no dropdown. `autoComplete="tel"` on the phone input is the only browser-side assist.

**Consequences:**
- **+** Ships today, no backend work, no provider-data-licensing conversation.
- **+** Users with partial info ("I know the clinic name but not the phone") can fill just one field. A dropdown would have forced a match.
- **+** `<fieldset>` grouping is what screen readers expect for related-input clusters.
- **−** Data quality is lower than it would be with a curated provider list. Acceptable: this is an identity layer, not a provider-matching system.

**Rejected alternatives:**
- **Dropdown sourced from a provider API:** out of scope, blocks shipping on vendor selection + legal review.
- **Single combined "Provider info" textarea:** loses structure, regresses the PD-706 win of having named fields. Also worse for PD-708 usability — a labelled field is more inviting to fill than a blank box.

**Forward compatibility note:** when a provider directory ships, `providerName` can be promoted to a provider id with `providerName` becoming a display-only denormalised string. The field name doesn't have to change.

---

## ADR-4: Zero validation on the Health step

**Status:** Accepted (reinforces an existing wizard pattern — see README "Form Validation States" section)
**Context:** PD-706's AC is *"light and skippable"*. Validation, even soft validation, communicates "you should have got this right" and contradicts skippability.

**Decision:** `getStepValidationErrors` returns `{}` for step 3 unconditionally. No required fields, no format checks, no length checks. The phone input uses `autoComplete="tel"` only to cue the browser — no rejection of unformatted input.

**Consequences:**
- **+** No anxiety for users who skip or partially fill.
- **+** No wizard-nav gating on optional data.
- **−** Accepts dirty data (e.g. "IDK" as a blood type). Acceptable — cleanup can happen at read time, and the "right" values can be constrained later with stricter inputs (the blood-type `<select>` already does this).

**Rejected alternatives:**
- **Validate phone number format:** rejects legitimate intl formats, annoys users who write "+234 801 234 5678" vs. "08012345678". The cost of annoyance > the cost of one dirty string.
- **Require a blood type if any other health field is filled:** cross-field gating contradicts "skip what you don't know" at a visceral level.

---

## ADR-5: No dedicated "Skip" button in the footer (SUPERSEDED by PD-806 ADR-1)

**Status:** **SUPERSEDED** by [`pd-806-skip-for-now-design.md`](./pd-806-skip-for-now-design.md) ADR-1 (PD-813). Kept here for historical context — this was the original PD-706 decision; PD-806 reversed it. See the new doc's ADR-1 for the full reasoning.

**Original context:** The footer already has a `Continue` button that is never disabled on step 3 (no validation → always advanceable). Pressing `Continue` with nothing filled in **is** skipping.

**Original decision:** Do not add a `Skip` button. Lean on microcopy — *"You can skip this step entirely"* in the subtitle, *"Skip anytime"* in the step nav chip, and the trust message footer — to signal skippability.

**Why superseded:** the "Continue means skip" inference put too much load on microcopy alone, and `Continue`'s affordance was overloaded across steps (gated commitment on Step 2 vs. unguarded skip on Step 3). PD-806 ADR-1 explicitly names the skip path with a `Skip for now` ghost button rendered only on steps in `SKIPPABLE_STEP_INDICES` (today: just Step 3), so the visual hierarchy stays intact while discoverability improves.

---

## ADR-6: Helper text is always visible, not a tooltip or placeholder

**Status:** Accepted (PD-710)
**Context:** Placeholder text disappears the moment the user types. Tooltips are hidden unless explicitly triggered, which fails on touch and fails screen readers.

**Decision:** Every field has a short, always-visible helper rendered between the label and the input, in muted `text-[11px]` type, wired to the input via `aria-describedby`. `FormTextarea` got a new `helperText` prop; `TagInput` accepts `helperText` and an additional `emptyHint`.

**Consequences:**
- **+** Guidance survives user input — useful on Review when the user comes back.
- **+** Screen readers announce it with the input, not as a separate tooltip.
- **−** Adds two lines of vertical height per field. Acceptable trade-off for a step designed to communicate permission to skip.

**Rejected alternatives:**
- **Tooltip on the label:** inaccessible on touch, surfaces too late.
- **Placeholder-only guidance:** gone the moment the user types. Also a known accessibility anti-pattern (WCAG 3.3.2).

---

## ADR-7: `TagInput` starts co-located, promotes on the second consumer (SUPERSEDED by ADR-8)

**Status:** Superseded by ADR-8 (PD-711). Kept for historical context — this was the original PD-706 decision.
**Context:** `TagInput` was reusable in principle but had exactly one consumer (allergies) at the end of PD-706.
**Decision (original):** Keep it co-located in `CreateProfileWizard.tsx` alongside the other form subcomponents. Promote to `src/components/ui/TagInput.tsx` the first time a second consumer needs it.
**Why kept in the record:** The trigger ("second consumer") fired during PD-711. The "wait for real reuse before generalising" discipline is what gave us a clean promotion — see ADR-8 for the actual move.

---

## ADR-8: `TagInput` promoted to `@/components/ui/TagInput` on the second consumer (PD-711)

**Status:** Accepted (supersedes ADR-7).
**Context:** PD-711 needed the same tag-entry UX for conditions and medications. That moved the count of consumers from 1 to 3. The ADR-7 trigger fired.

**Decision:** Move the `TagInput` definition from `CreateProfileWizard.tsx` to `src/components/ui/TagInput.tsx`. Export it as `{ TagInput, TagInputProps }`. Import it from all three call sites (`allergies`, `conditions`, `medications`) via `@/components/ui/TagInput`. Delete the co-located copy and any imports (`X`, `useRef`) that are no longer referenced elsewhere in the wizard file.

**Why PD-711 is the right moment (and not a pre-emptive promotion under PD-706):**
1. The primitive's API has already absorbed one round of polish (PD-712) before it became public. If we'd promoted under PD-706, the polish pass would have shipped as a breaking change to an already-public module.
2. We now have three call sites using every prop (`placeholder`, `removeAriaLabel`, `emptyHint`, `helperText`). The API surface is validated by real consumers rather than designed speculatively.
3. The microcopy contract (PD-714) is identical across all three consumers, confirming the prop shape generalises cleanly.

**Consequences:**
- **+** Any future surface (pharmacy list, diet restrictions, tags on an entity, etc.) adopts the exact same chip-entry UX with one import — zero duplication.
- **+** The primitive now carries its own docblock covering UX contract, accessibility, deferred behaviours, and v1 scope boundaries — future contributors don't have to re-derive them.
- **+** Bug fixes and polish (touch target, focus ring, hover affordance) land in one place.
- **−** Touches four files instead of one when interaction semantics change. Acceptable — that's the explicit trade for reuse.

**Rejected alternative at promotion time:** add a `variant` or `density` prop in anticipation of non-Health consumers. Rejected — there's no second domain *yet*, and the current shape is visually token-consistent already. Add variants when a real consumer asks for them.

**Deliberately kept out of the promoted primitive (v1 boundary):**
- Chip-level click-to-edit (would change interaction semantics).
- Per-chip tab stop (keeps keyboard navigation tight).
- Max-count / validation / async suggestions.
- Structured-object tags. `TagInput` stays a `string[]` primitive; structured entries belong in a purpose-built component (`MedicationsInput` etc.) that can *use* `TagInput` or replace it.

---

## ADR-9: Visual polish is scoped to existing design tokens (PD-712)

**Status:** Accepted (PD-712).
**Context:** The PD-711 AC calls for "clean and modern" UX. "Clean and modern" is subjective, but the codebase already has consistent design tokens (`rounded-xl`, `border-border/60`, `focus:ring-primary/20`, `gap-xs`, `bg-card`). Drifting from those would have made the tag fields look like a different product area.

**Decision:** The PD-712 polish pass made eight surgical changes, **all within existing tokens**: raw `×` → `lucide-react` `X` (codebase convention), ✕ hit target 16→18px, click-wrapper-to-focus, chip hover tint, stable wrapper `min-h`, token-consistent `gap-xs`/`py-xs`, and refocus-after-remove. No new tokens, no new colour stops, no new radii.

**Consequences:**
- **+** No designer sign-off required — every change was provable against existing primitives (`FormField`, `FormTextarea`).
- **+** Polish is automatically "on-brand" as long as the tokens are.
- **−** If the product ever wants a deliberately distinct chip style (e.g. tag colour by category), it requires a new token *and* a new prop surface — not a quick class override. Acceptable: that's a real design decision that should go through design review.

**Rejected alternative:** let the polish pass introduce any new token values inline. Pattern abuse — the tag component would silently diverge from the rest of the app.

---

## Accessibility checklist (for reviewers)

| Item | Status |
|---|---|
| Every input has a `<label>` or `<legend>` | ✓ |
| Helper text is linked via `aria-describedby` | ✓ (blood type, all three `TagInput`s, provider + insurance fields) |
| Chip remove buttons have per-item `aria-label` | ✓ (`"Remove allergy: Penicillin"`, `"Remove condition: Asthma"`, `"Remove medication: Metformin 500 mg"`) |
| Fieldset-legend for grouped inputs | ✓ (primary provider, insurance) |
| Phone input has `autoComplete="tel"` | ✓ |
| No reliance on colour alone | ✓ (text + border, not just red/green) |
| Focus rings on chip ✕ buttons | ✓ (`focus-visible:ring-2 focus-visible:ring-primary/40`) |
| Keyboard-only flow works for all three `TagInput` fields | ✓ (Enter, comma, Backspace on empty draft) |
| ✕ button touch target meets ≥ 20px effective hit area (PD-712) | ✓ (18×18 visual + chip padding) |
| Clicking wrapper focuses input (no "aim for text cursor" trap) | ✓ (PD-712) |
| Colour-only transitions (safe under `prefers-reduced-motion`) | ✓ (no transforms on hover / focus) |

---

## Decisions explicitly deferred

These came up during the build, were consciously not tackled, and should open as new tickets when needed:

| Deferred item | Trigger to revisit |
|---|---|
| Structured allergy objects (`{ name, severity, reaction }`) | When a clinical feature (e.g. medication conflict warning) needs the structure |
| Structured medication objects (`{ name, dose, frequency, notes }`) | When prescriptions integration or refill/interaction features land — current helper copy deliberately keeps users' free-form strings parseable for a future migration (see ADR-2 forward-compat note) |
| Provider autocomplete from a directory API | When we sign a provider-directory vendor or build our own |
| Insurance provider dropdown / scheme code validation | When we sign an insurance verification vendor |
| Emergency contact field | PD-706 explicitly scopes it out; separate ticket owns this |
| Playwright regression coverage for skippable flow + `TagInput` behaviours | Repo has no test framework today — tracked as its own infra ticket |
| Footer "Skip" button | ~~PD-708 must show ≥ 2 participants hunt for it~~ — **superseded**: PD-806 / PD-813 added the explicit Skip button. See [`pd-806-skip-for-now-design.md`](./pd-806-skip-for-now-design.md). |
| Tag-body clickable (vs. only ✕ button) for removal | PD-708 / PD-715 must show ≥ 2 participants try clicking the chip |
| Chip-level click-to-edit | Needs a separate design round — would change interaction semantics |
| Per-chip tab stop | Only if accessibility audit identifies a real need; keeping tab order minimal for now |
| `TagInput` visual variants (category colour, density) | When a non-Health consumer asks for them; no speculative variants today |
| Max-count / rate-limit UI on tag fields | Needs real-world data on typical list length |
| Migration for any persisted data using old `allergies: string`, `conditions: string`, `medications: string` | Needed when a real backend exists |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-710 | Extract `HEALTH_STEP_COPY`, extend `FormTextarea` with `helperText`, rewrite Health step tone (no emergency framing) |
| 2026-04-17 | PD-706 | Add `TagInput` component (co-located under ADR-7). Convert `allergies: string` → `string[]`. Add `providerName`, `providerPhone`, `insuranceProvider`, `insuranceNumber` to `CreateProfileData`. Render Primary Provider and Insurance fieldsets in the Health step. Surface both in Review |
| 2026-04-17 | PD-708 | `docs/usability/pd-708-health-basics-test.md` — runnable usability test plan |
| 2026-04-17 | PD-709 | First pass of this file. README `CreateProfileWizard` section updated to match current schema |
| 2026-04-17 | PD-714 | Extend `HEALTH_STEP_COPY` with tag-shaped microcopy for `conditions` and `medications` (label/helper/placeholder/removeAriaLabel/emptyHint) |
| 2026-04-17 | PD-712 | `TagInput` visual polish pass — lucide `X` icon, larger ✕ hit target, click-wrapper-to-focus, chip hover tint, stable wrapper `min-h`, token-consistent spacing, refocus-after-remove. ADR-9 added |
| 2026-04-17 | PD-711 | Parent implementation: extend `TagInput` to `conditions` and `medications` (both → `string[]`). Promote primitive to `src/components/ui/TagInput.tsx`. Update Review step to join all three tag lists conditionally. ADR-7 superseded by ADR-8; ADR-2 broadened to cover all three tag fields |
| 2026-04-17 | PD-713 | This doc pass. README refreshed: new schema, unified Fields table, `TagInput` moved to "Shared UI primitives" section, a11y + Review-step examples updated for all three tag fields |
| 2026-04-17 | PD-815 | ADR-5 marked **SUPERSEDED** by PD-806 ADR-1 (explicit "Skip for now" footer button shipped under PD-813). Deferred-decisions row for "Footer Skip button" struck through with pointer to [`pd-806-skip-for-now-design.md`](./pd-806-skip-for-now-design.md). |
