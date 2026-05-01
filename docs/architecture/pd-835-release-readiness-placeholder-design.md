# PD-835 — Release Readiness Placeholder States: Design Decisions

> **Parent story:** [PD-835 — Task 8.6 Build Release Readiness Placeholder States](https://glonextech.atlassian.net/browse/PD-835)
>
> **Subtasks covered here:** PD-838 (microcopy) · PD-835 (implementation — landed under the parent story, no dedicated implementation sub-ticket) · PD-839 (this doc) · PD-837 (cross-device test plan — forthcoming)
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` — constants `RELEASE_READINESS_COPY` / `RELEASE_READINESS_ICONS`, type `ReleaseReadinessState`, helper `getReleaseReadinessState()`, Review-step Badge render in `renderReviewStep`.
>
> **Microcopy spec:** [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../usability/pd-838-release-readiness-placeholder-copy.md) — the source of truth for every string, the 24-cell exhaustiveness table, and the anti-patterns.
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Release Readiness Placeholder States" section.
>
> **Upstream:**
> - [`docs/architecture/pd-819-profile-control-design.md`](./pd-819-profile-control-design.md) — the Control Setup ADR that shipped `ControlModel`. The placeholder states are *derived from* `controlModel + relationship`.
> - [`docs/architecture/pd-829-release-key-intro-design.md`](./pd-829-release-key-intro-design.md) — the Release Key intro ADR. The `futureReleaseEligible` placeholder is the post-creation counterpart to that intro.
>
> This doc *extends* PD-819 ADR-6 and PD-829 ADR-4 (declarative-only v1) one more hop: the placeholder states are *labels for a profile's current release-readiness*, not triggers for anything.

This document captures the **why** behind the four placeholder states, the alternatives considered, and the trade-offs accepted. The README covers the **what** (constants, render shape, how to extend). The microcopy doc covers every string and the exhaustiveness table. If you only need to render or extend a placeholder, read the README. If you're changing what the states mean, when they fire, or where they appear, read this first.

---

## Guiding principle

Direct from PD-835: *"Create UI placeholders such as: Child managed · Future release eligible · Adult transfer possible · Independent profile already."* The AC asks exactly one thing: *"future release workflow can anchor to these states."*

Two readings of that AC are load-bearing:

1. **"Such as"** is permissive — the four bullets are working descriptions of the *concept*, not final rendered strings. PD-838 ratified a slightly different rendered vocabulary that reads better as a Badge / SummaryRow value and preserves the concept 1:1.
2. **"Anchor to these states"** is the product ask — the v1 deliverable is a **named, derivable, observable state on a profile**, not a user-facing flow. Shipping a `ReleaseReadinessState` type and a `getReleaseReadinessState()` predicate *is* the feature; the visible Badge is the proof-of-wiring, not the point.

Three implicit constraints inherited from prior wizard tickets:

1. **Every choice stays reversible.** Nothing the placeholder states reflect locks the user in; switching relationships or control models re-derives the state at render time.
2. **Don't promise features that don't exist.** PD-819 ADR-6 and PD-829 ADR-4 are the canonical statements. The placeholder states *name* a release workflow; they do not *wire* one.
3. **No new persisted fields on `CreateProfileData`.** The two fields the states depend on (`relationship`, `controlModel`) were shipped under PD-819 / PD-823 — adding a third just to denormalise a computed value creates drift we don't need.

Every decision below derives from those.

---

## ADR-1: v1 ships a derivation primitive + one visible anchor surface — not a stored field, not every surface

**Status:** Accepted (PD-835 implementation)

**Context:** The AC asks for *"UI placeholders"* the future release workflow can anchor to. Three implementation shapes were plausible:

| Shape | Verdict |
|---|---|
| New persisted field `releaseReadinessState` on `CreateProfileData` | ❌ Violates the AC's *"anchor to these states"* phrasing (you anchor to a computed state, not a stored one). Adds sync logic that can drift from the source truth. Forces a migration for something pure-function-derivable. |
| Four separate boolean flags (`isChildManaged`, `isReleaseEligible`, …) | ❌ No exhaustiveness guarantee; four booleans can be true simultaneously, breaking mutually-exclusive semantics. No compile-time check that every profile has exactly one state. |
| Pure function + render everywhere (profile list, dashboard, detail page, Review step) in v1 | ❌ Over-reach. v1 only needs **proof** the state derivation works; shipping four surfaces blows up blast radius and conflicts with *"anchor to these states"* (which is about making the states *available*, not *pervasive*). |
| Pure function + prose sentence on Review (*"This profile is currently managed by you and…"*) | ❌ Prose states are harder to scan, harder for the future release workflow to anchor to programmatically. A Badge is scannable, grep-friendly, and machine-consumable. |
| A dedicated ADR-style status block in the Review body (below the SummaryRows) | ❌ Too big for a v1 proof-of-wiring — reads as a new feature surface rather than a placeholder. |
| **Pure derivation function + exported state type + single visible Badge on Review-step profile card** | ✅ **Shipped** — exposes the state contract (`ReleaseReadinessState`, `getReleaseReadinessState`, `RELEASE_READINESS_COPY`, `RELEASE_READINESS_ICONS` all exported), renders one proof-of-wiring surface, defers the rest to the tickets that actually need them. |

**Decision:** v1 ships **two** artefacts:

1. **A derivation primitive:**
   - Exported `ReleaseReadinessState` union type (`"childManaged" | "futureReleaseEligible" | "adultTransferPossible" | "independentAlready"`).
   - Exported `getReleaseReadinessState(profile)` helper — pure function of `relationship + controlModel`; returns `null` for unanchored profiles (see ADR-3).
   - Exported `RELEASE_READINESS_COPY` microcopy constant + `RELEASE_READINESS_ICONS` icon map.

2. **One visible anchor surface (proof-of-wiring):**
   - A single `Badge` on the Review-step profile-card header, rendered in a right-aligned `flex flex-wrap items-center justify-end gap-xs` cluster alongside the pre-existing `Protected` pill.
   - Only renders when `getReleaseReadinessState(formData) !== null` — so adult `managed` / `sharedLater` profiles render just the `Protected` pill, unchanged from before.

**Consequences:**

- **+** The AC's *"anchor to these states"* is satisfied literally — a downstream ticket imports `getReleaseReadinessState()` and the state type, no wizard-module surgery needed.
- **+** The state is a pure function of existing fields — no migration, no sync logic, no storage drift.
- **+** One surface in v1 = one deterministic place for the PD-837 tester to verify, without the blast radius of touching profile-list / dashboard / detail-page surfaces.
- **+** Badge variants reuse existing README reservations (see ADR-5) — zero new variants to design-review.
- **+** The placement (next to `Protected`) reuses an already-established visual idiom — the Review card already has a status pill; we're adding a second one to the cluster.
- **−** A user who only reaches the dashboard (not the Review step) won't see their profile's release-readiness state in v1. Accepted — v1 is proof-of-wiring, not proof-of-everywhere. Wiring the dashboard is a follow-up ticket that can now happen without re-opening this spec.
- **−** The Badge label is short (2–3 words) and can't carry the full `description` field from the copy constant. Accepted — `description` is reserved for future surfaces (dashboard card, detail page banner) where there's room for longer-form copy.

**Rejected alternatives** (see the verdict table above) are revisitable. The helper is exported, so any of the deferred surfaces can be wired by a future ticket that imports the primitive without touching this module.

---

## ADR-2: First-match-wins predicate; order is load-bearing

**Status:** Accepted (PD-838, implemented PD-835)

**Context:** Four states × 24 possible (relationship × controlModel) combinations = every combination must resolve to exactly one result (or `null` — see ADR-3). Two predicate shapes were plausible:

1. **Boolean AND on every property for every state** — e.g. `state === "childManaged"` iff `relationship === "child" && controlModel !== "releaseReady"`. Correct but enumerative; every state's predicate has to know about every other state's edge cases.
2. **First-match-wins cascade** — stronger signals checked first; weaker signals as fallbacks; the first matching rule wins. *(Shipped.)*

The signals themselves are not equally strong:

- `relationship === "self"` is the sharpest signal of all — you literally cannot "release" your own profile to anyone.
- `controlModel === "releaseReady"` is the next-sharpest — it's an explicit user declaration of release intent.
- `controlModel === "independentLater"` is weaker — it's a timing declaration, not a mechanism one. Plus the semantics change with relationship (a child on `independentLater` reads as normal childhood growth; an adult dependent on `independentLater` reads as a planned handover).
- `relationship === "child"` is a fallback — if the user didn't declare a stronger signal, but the profile is for a child, the child-managed state is still the right label.

**Decision:** First-match-wins cascade, in this exact order:

```typescript
function getReleaseReadinessState(profile) {
  if (relationship === "self") return "independentAlready";
  if (controlModel === "releaseReady") return "futureReleaseEligible";
  if (controlModel === "independentLater" && relationship !== "child") {
    return "adultTransferPossible";
  }
  if (relationship === "child") return "childManaged";
  return null;
}
```

**The order is load-bearing.** Reordering the rules changes which state a profile lands in for ambiguous combinations — most visibly `child + releaseReady` (which currently reads as `futureReleaseEligible`, honouring the explicit declaration over the child-fallback) and `self + releaseReady` (which currently reads as `independentAlready`, because self can never meaningfully release to someone else).

**The 24-cell exhaustiveness table** in [the microcopy doc §3](../usability/pd-838-release-readiness-placeholder-copy.md#state-mapping-exhaustiveness-table) is the test-of-record. Every cell maps to exactly one result; PD-837 will verify at render time.

**Consequences:**

- **+** Each rule is local — you can reason about `childManaged`'s predicate without caring about what `futureReleaseEligible` does, because the cascade already handled `releaseReady` upstream.
- **+** Adding a new state is additive — slot a new rule into the appropriate priority tier, document the rationale in the change log, regenerate the exhaustiveness table.
- **+** The "self always wins" rule is a single line at the top — making the most-specific case visually prominent in the code.
- **+** Grep-friendly: each state name appears exactly once in the predicate; easy to find the rule that produces a given label.
- **−** Order-dependence is a load-bearing invariant that tests must enforce. PD-837 owns this.
- **−** An engineer reading the predicate for the first time has to internalise that later rules don't run if earlier ones match. Mitigated by the ordered prose in the JSDoc comment on the function and the `§3` link to the full table.

**Rejected alternatives:**

- **Boolean AND per state** — enumerative, fragile, each predicate has to know about every other state's edges. Harder to add a new state.
- **Switch on `controlModel` first, then on relationship** — forces `self` into the switch as a relationship check, losing the "self always wins regardless of controlModel" clarity.
- **Switch on `relationship` first, then on controlModel** — makes `releaseReady`'s cross-relationship semantics (it should win for any non-self relationship) require repeating the rule inside each relationship arm.
- **A rules-engine abstraction** — premature abstraction for 4 rules.

---

## ADR-3: `null` is a first-class return value — unanchored profiles render no badge

**Status:** Accepted (PD-838)

**Context:** The predicate has 24 cells (6 relationships × 4 control models) and only four state values. The honest math is that 8 cells (`parent / spouse / dependent / other × managed / sharedLater`) don't match any of the four placeholder states. Two plausible ways to handle those cells:

1. **Force everyone into a state** — add a fifth "Currently managed" or "Co-managed" label for the 8 unanchored cells. Every profile has a badge.
2. **Return `null` for unanchored profiles; render no badge.** *(Shipped.)*

**Decision:** `null` is a first-class return value. The Badge cluster conditionally renders the release-readiness pill only when `getReleaseReadinessState(…) !== null`. Adult profiles on `managed` / `sharedLater` render just the pre-existing `Protected` pill — the visual state is *"Protected + no release-readiness claim"*, which is an honest description.

**Consequences:**

- **+** Zero-cost honesty. Not every profile is in the release workflow; labeling every profile forces the vocabulary to dilute (*"Currently managed"* is not meaningfully different from having `controlModel === "managed"` in the Review summary row already).
- **+** Render site stays simple: `if (state !== null) render badge`. No placeholder-for-the-placeholder.
- **+** Grep-discoverable: the four state names are the *only* badge labels the user will ever see. No surprise fifth label in edge cases.
- **+** Future-extensible — if a ticket later ratifies a fifth state (e.g. `coManaged` for `sharedLater`), it slots in as a new rule *above* the `null` default, without disrupting the four existing states.
- **+** Maps cleanly to the AC: *"future release workflow can anchor to these states"* — a profile with `null` state simply isn't anchored, which is a valid outcome.
- **−** A tester seeing an adult `parent + managed` Review header with no release-readiness badge might file a bug ("missing label"). Mitigated by the PD-837 plan's don't-re-litigate table, which pre-categorises this as expected.

**Rejected alternatives:**

- **Fifth "Co-managed" state for `sharedLater`** — premature. `sharedLater` is a commitment to add a co-caregiver *later*; the current state is just "managed". Adding a label would invent a distinction the user hasn't made yet.
- **Generic "Currently managed" fallback** — dilutes the vocabulary. Any profile-type-plus-control-model surfaces already communicate this via the `Control model` SummaryRow. A badge would be noise.
- **Render a greyed-out "No status" pill** — contradicts ADR-4 (declarative-only, no visual-design promises) and ADR-5 (reuse README reservations only).

---

## ADR-4: Declarative-only v1 — no flow, no CTA, no persisted state

**Status:** Accepted (PD-835 implementation, extends PD-819 ADR-6 and PD-829 ADR-4)

**Context:** The placeholder states *name* concepts in the future release workflow. The temptation is strong to wire at least one forward motion — a *"Start release"* action on `futureReleaseEligible`, a *"Plan handover"* link on `adultTransferPossible`, a *"Grant independence"* CTA on `childManaged`. All were rejected.

PD-819 ADR-6 established the declarative-only principle for the Control Setup section. PD-829 ADR-4 extended it to the Release Key intro block. **PD-835 extends it to the placeholder states.** The placeholders are labels for a *future* workflow; they are not triggers for one.

**Decision:** The Review-step Badge renders **only text**. It has no `onClick`, no `href`, no menu, no contextual tooltip, no disclosure affordance. The state's `description` and `intro.*` copy is present in the constant but **not rendered anywhere in v1** — reserved for future surfaces that need longer-form copy.

No persisted field on `CreateProfileData`. No migration. No sync logic. The state is derived at render time from two fields that already exist.

**Consequences:**

- **+** Ship PD-835 in one sprint. The release mechanism is a multi-ticket future build (identity transfer, notification ceremonies, backend account-linking) — the placeholders can ship ahead of it without blocking.
- **+** The Badge is announce-safe for screen readers because there's nothing to interact with — just a short label to listen to, matching the existing `Protected` pill's behaviour.
- **+** Zero tab-order impact on Review. Tabbing from the profile card lands on the Continue button just like before.
- **+** Future tickets adding the release mechanism can do so incrementally, without renegotiating PD-835's vocabulary.
- **+** No migration ever needed — adding a fifth state or renaming an existing one is a code-only change.
- **−** Users who see a `futureReleaseEligible` label with intent to act now will wonder where the "start" button is. Accepted — the `description` copy (*"it stays with you until you choose to hand it over — nothing runs on a timer"*) sets that expectation; the v1 Badge is deliberately the short form.
- **−** A downstream ticket that *does* want CTA behaviour will need to introduce it; the helper `getReleaseReadinessState()` is a pure-function anchor that doesn't dictate consumer UX.

**Rejected alternatives:**

- **Clickable Badge opening a release plan** — leaks unbuilt roadmap. Breaks the trust the `Protected` pill (which is also non-clickable) establishes.
- **Disabled *"Start release"* placeholder button** — the "disabled-but-present" pattern teaches the user that this product ships dead UI. Same argument as PD-829 ADR-4.
- **Tooltip with `description` copy on hover** — hover fails on touch devices. Also fails ADR-5's "reuse existing idioms" (the existing pills are non-tooltipped).

---

## ADR-5: Badge-variant assignment reuses existing README reservations; zero new variants introduced

**Status:** Accepted (PD-838 microcopy, implemented PD-835)

**Context:** The four states need four distinct visual treatments that: (a) stay within the existing Badge variant vocabulary, (b) match the semantic register of each state, and (c) don't collide with pre-existing reservations.

The root README `§Badge` reserves these variants for these meanings:

| Variant | Reservation | README example |
|---|---|---|
| `success` | Active meds, completed states | `<Badge variant="success" dot>Active</Badge>` |
| `warning` | Pending requests, placeholders (dashboard-wise) | `<Badge variant="warning" dot>Pending</Badge>` |
| `error` | Expired, failed | `<Badge variant="error">Expired</Badge>` |
| `info` | Shared records, general info — **and the README's own example is `Child`** | `<Badge variant="info">Child</Badge>` |
| `trust` | Linked insurance, security | `<Badge variant="trust">Insured</Badge>` |
| `outline` | **Release key, neutral status** | `<Badge variant="outline" dot>Key Active</Badge>` |
| `secondary` | Adult profiles, primary tags | `<Badge variant="secondary">Adult</Badge>` |
| `staging` | Non-prod environment badge only | — |

**Decision:** Each of the four placeholder states maps to the variant whose pre-existing reservation is the closest semantic fit, with zero new variants introduced.

| State | `badgeVariant` | `dot` | Rationale |
|---|---|---|---|
| `childManaged` | `info` | — | README already uses `info` for a `Child` badge. Perfect continuity — the existing visual language for "this is a child profile" carries directly to "this is a child-managed profile". |
| `futureReleaseEligible` | `outline` | ✅ | README's exact reservation is *"Release key, neutral status"*. `dot: true` signals active/live state (mirrors the README's own `<Badge variant="outline" dot>Key Active</Badge>` example). Visually pairs with the Release Key intro block on Step 4 (PD-829). |
| `adultTransferPossible` | `trust` | — | `trust` is reserved for *"Linked insurance, security"* — a continuity/protection theme. Adult handover is a continuity story ("you're managing today with a clear path for them to take over") — the trust register is the right semantic. |
| `independentAlready` | `secondary` | — | README uses `secondary` for *"Adult profiles, primary tags"* — `<Badge variant="secondary">Adult</Badge>`. A `self` profile is the adult managing themselves; the exact README example applies. |

**Consequences:**

- **+** Zero new variants to design-review. Every variant already has a documented reservation.
- **+** Every variant already has contrast/token treatment from prior Badge component work — no new accessibility audit scope.
- **+** Visual register is inherited, not invented. A user who's already seen the `Protected` pill (trust variant) or a `Child` pill (info variant) elsewhere in the app carries that mental model into these placeholders.
- **+** The `info` choice for `childManaged` intentionally matches the README's own `Child` example — so a future ticket that wants to render a second `Child`-themed badge on a profile list elsewhere inherits the same variant.
- **+** `futureReleaseEligible` gets the `dot` flag; no other state does. The `dot` signals a live/active marker — consistent with its meaning ("release key is set and standing by").
- **−** A visual designer may later want to distinguish release-readiness badges more sharply from generic child/adult tags. Accepted — if that happens, the fix is a new variant + one-line change in `RELEASE_READINESS_COPY.states[x].badgeVariant`. The decoupling is preserved in ADR-6.
- **−** `trust` is semantically stretched — "adult handover" isn't literally "insurance/security". Accepted as the closest existing register; the alternative was inventing a new variant for one state.

**Rejected alternatives:**

- **Introduce a new `release` or `readiness` variant** — design-review overhead for four states that pair cleanly with existing variants.
- **All four states use `outline`** — visually flat; loses the per-state distinction. Also defeats the purpose of having a state machine if the visual is uniform.
- **All four states use `secondary`** — collides with the existing `Adult` usage without meaningfully distinguishing the placeholder states.
- **`success` for `independentAlready`** — *"completed/active"* is close but reads too celebratory. `secondary` matches the existing `Adult` pattern without the connotation that self-management is a "win state".

---

## ADR-6: Icon-copy decoupling via `RELEASE_READINESS_ICONS` + `iconHint`

**Status:** Accepted (PD-838 microcopy, implemented PD-835, mirrors PD-819 ADR-5 and PD-829 ADR-5)

**Context:** Each state has an icon. Two binding strategies were plausible:

1. **Hardcode the lucide component in the copy constant** (e.g. `icon: Sprout` directly on each state).
2. **Decouple via `iconHint` string + `RELEASE_READINESS_ICONS` map.** *(Shipped — third time this pattern is used in the module.)*

**Decision:** `RELEASE_READINESS_COPY.states[x].iconHint` is an advisory string (`"Sprout"`, `"KeyRound"`, `"UserCheck"`, `"User"`); `RELEASE_READINESS_ICONS` binds each hint to a concrete lucide component. Both the type and the icon map are exported so future surfaces can render icons without reconstructing the mapping.

A derived type `ReleaseReadinessIconHint` keeps the map's keys compile-checked against the copy constant:

```typescript
type ReleaseReadinessIconHint =
  (typeof RELEASE_READINESS_COPY)["states"][ReleaseReadinessState]["iconHint"];
```

**Icon choices, for the record:**

| State | Icon | Why |
|---|---|---|
| `childManaged` | `Sprout` | **Reuses** the Release Key point-4 icon ("made for life's transitions"). A child profile is the archetypal transition-in-progress; the softer growth metaphor fits the "managed while they grow" summary line. |
| `futureReleaseEligible` | `KeyRound` | **Reuses** the `releaseReady` control-model icon from PD-823. Intentional visual continuity — this state is the runtime reflection of that control-model choice, so it inherits the glyph. |
| `adultTransferPossible` | `UserCheck` | **Reuses** the `independentLater` control-model icon from PD-823. Same reasoning — the state is the runtime reflection of the picked arc. |
| `independentAlready` | `User` | Plain self-glyph. Already imported as the fallback avatar icon in `renderReviewStep`. No new metaphor required. |

**All four icons were already imported by the module** before this change — no new lucide pulls introduced by v1. This is deliberate: the icon map can ship alongside the Badge-render without import-cost review.

**Note on v1 render:** the Badge itself renders **text-only** in v1 (no icon inside the pill) — keeps the pill compact on the Review-step cluster. The `RELEASE_READINESS_ICONS` export exists so future surfaces that want a larger, iconic treatment (dashboard card, detail-page banner) don't have to reconstruct the mapping. See the deferred decisions table.

**Consequences:**

- **+** Swapping an icon is a one-line change in `RELEASE_READINESS_ICONS`.
- **+** Renaming a hint is a one-line change in `RELEASE_READINESS_COPY`.
- **+** Either can evolve without the other — exact same pattern as `CONTROL_MODEL_ICONS` ↔ `CONTROL_STEP_COPY` and `RELEASE_KEY_ICONS` ↔ `RELEASE_KEY_COPY`.
- **+** Type-safe: `ReleaseReadinessIconHint` ensures the icon map's keys stay in sync with the constant's hints at compile time.
- **+** Two of the four icons intentionally share glyphs with their parent control-model options (`KeyRound` for `releaseReady` / `futureReleaseEligible`, `UserCheck` for `independentLater` / `adultTransferPossible`). Visual reinforcement — the user who sees a `KeyRound` on the Release Key intro card on Step 4 and later sees a `KeyRound` icon on the Review badge gets the "that's the same thing" signal without us having to say it in copy.
- **−** One extra indirection for the reader. Accepted — the pattern is already familiar from two prior ADRs, so the cost is nil for anyone who's read PD-819 ADR-5 or PD-829 ADR-5.
- **−** The v1 Badge doesn't actually render the icon, so `RELEASE_READINESS_ICONS` is shipped "dormant" for consumers. Accepted — shipping it now is cheaper than extracting it when the first icon-using surface lands.

**Rejected alternatives:**

- **Hardcode lucide components in the copy constant** — collapses two concerns into one structure. Breaks the module's established decoupling pattern.
- **A single icon for all four states** — visually flat; loses per-state distinction where future icon-using surfaces would benefit most.
- **Introduce a new icon per state (no reuse)** — defeats the visual-continuity story with the control-model icons. The whole point of `KeyRound` showing up on both Step 4 (`releaseReady` option) and Review (`futureReleaseEligible` badge) is the through-line.

---

## Accessibility checklist (for reviewers)

- [x] Badge text content *is* the accessible name. The `<Badge>` component is presentational — no extra ARIA on the badge itself. Text stands alone semantically.
- [x] v1 badge renders **text only** — no icon inside the pill. `RELEASE_READINESS_ICONS` is shipped but reserved for future surfaces; no `aria-hidden` contract to enforce in v1.
- [x] The placeholder badge sits **after** the pre-existing `Protected` badge in DOM order, so screen readers announce `Protected` first (existing behaviour), then the release-readiness label. No re-ordering of existing content.
- [x] Badge variants rely on **both colour and text** — text content always makes the state explicit, so no colour-only signalling.
- [x] `flex flex-wrap items-center justify-end gap-xs` cluster ensures narrow viewports stack the two pills cleanly instead of overflowing the profile card. Reading order preserved.
- [x] No motion in v1 — the badge is present on first Review paint, not state-changing in place. No motion guard needed.
- [x] Not a live region — the badge does not re-announce when a user navigates back to Step 4 and changes `controlModel`. Rationale: the user is the one making the change and will hear the Control Setup confirmation line (PD-823) fire anyway. Re-announcing on Review would be redundant and noisy.
- [x] Conditional rendering (not `display: none`) when state is `null` — adult `managed`/`sharedLater` profiles have the badge absent from the accessibility tree, not just visually hidden.
- [x] Contrast: each chosen variant's token pair was contrast-tested as part of the Badge component's design-system acceptance (not PD-835's job to re-verify). See root README `§Badge` and the `Badge` component source.
- [x] Cross-device verification plan landed under PD-837 — see [`docs/qa/pd-837-release-readiness-cross-device-test.md`](../qa/pd-837-release-readiness-cross-device-test.md) for the full scenarios (15 — covering derivation correctness, predicate-ordering probes, per-state parity, `Protected` regression guard, pill-cluster reflow, zero-interactive-elements invariance, Review re-render on back-navigate, screen-reader DOM-order announcement, microcopy parity, single-anchor-surface negative tests, exported API smoke, no-Skip / no-icon-in-pill regression), the 24-cell matrix enumeration (Appendix B — mirrors PD-838 §3 as the test-of-record), and the assistive-tech smoke scope. Execution is a separate tester-owned step tracked on PD-837.

---

## Decisions explicitly deferred (and where they'll be picked up)

| Decision | Deferred to | Why deferred |
|---|---|---|
| Release **mechanism** (the actual workflow the placeholders anchor to) | Future ticket series | Requires identity-transfer flow + backend account-linking + notification ceremonies — multi-ticket build. PD-835 is only the placeholder vocabulary. |
| Rendering the badge on **profile-list rows** (`FamilyProfileListRow`) | Future ticket | The helper is exported; wiring it is a one-line import + `<Badge>` render in the list-row component. Out of scope for v1 to keep blast radius small. |
| Rendering the badge on **grid profile cards** (`FamilyProfileCard`) | Future ticket | Same reasoning as list rows. `FamilyProfileCard` already has status badges; adding one more is straightforward once we know the visual balance is right on Review first. |
| **Dashboard card** or detail-page **banner** using `description` / `intro.*` copy | Future ticket | The longer-form copy is already drafted in `RELEASE_READINESS_COPY` so a future surface can import and render without opening this spec. |
| Rendering the **icon inside the v1 Badge** | Not planned for v1 | Keeps the Review pill compact. `RELEASE_READINESS_ICONS` is exported — future iconic surfaces can consume it directly. |
| A **fifth state for `sharedLater` / co-managed profiles** | Post-ship research window | Currently covered by `null` (adult + `sharedLater` profiles have no badge). If post-ship research shows the co-managed population wants a distinct label, slot a new rule into ADR-2's cascade above the `null` default. |
| **Analytics / telemetry** on badge visibility distribution (how often each state is reached; how often `null` is returned) | Future ticket | Would inform the "should we add a fifth state?" question. No telemetry infrastructure in place yet. |
| **Persistence** of the derived state | Not planned | Contradicts ADR-1 (derivation primitive, not stored field). Revisit only if the release mechanism itself forces a persisted artefact. |
| **Localisation / RTL** | When the first non-en locale lands | App is en-only today; copy is plain-English-calibrated. The constant's shape will survive i18n extraction without structural change. |
| A **"Why this label?"** tooltip on hover | Not planned for v1 | Contradicts ADR-4 (zero interactive elements). The `description` copy in the constant is the answer; when a surface with room for it lands, it'll render there. |
| **Rendering the release-readiness badge on the created profile's dashboard entry** (once creation is wired to the real API) | Future ticket | v1 is wizard-scoped; post-create dashboard surfaces are a separate build. |

---

## Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-838 | Microcopy spec authored — `docs/usability/pd-838-release-readiness-placeholder-copy.md`. Four states defined; first-match-wins predicate ratified; 24-cell exhaustiveness table finalised; badge-variant mapping locked against existing README reservations. |
| 2026-04-17 | PD-835 | Implementation landed on parent PD-835 (no dedicated implementation sub-ticket). `RELEASE_READINESS_COPY`, `ReleaseReadinessState`, `RELEASE_READINESS_ICONS`, and `getReleaseReadinessState()` all exported from `CreateProfileWizard.tsx`. Review-step Badge cluster wired. |
| 2026-04-17 | PD-839 | This ADR authored. Six ADRs captured (derivation-primitive-vs-stored, predicate ordering, `null` as first-class, declarative-only extension, badge-variant reuse, icon-copy decoupling). Component README extended with a new "Release Readiness Placeholder States" section; Jira breadcrumb updated. Cross-device QA plan (PD-837) pending. |
| 2026-04-17 | PD-837 | Cross-device QA plan authored — `docs/qa/pd-837-release-readiness-cross-device-test.md`. 15 scenarios; 24-cell exhaustiveness matrix (Appendix B) reproduced as the test-of-record with load-bearing-probe cells (#4 `self + releaseReady`, #8 `child + releaseReady`) flagged. Accessibility checklist cross-device-verification item flipped to done. |
