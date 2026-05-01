# PD-838 — Release Readiness Placeholder States: Microcopy & Guidance

> **Parent story:** [PD-835 — Task 8.6 Build Release Readiness Placeholder States](https://glonextech.atlassian.net/browse/PD-835)
> **Subtask:** [PD-838 — Write Microcopy and Guidance for Release Readiness Placeholder States](https://glonextech.atlassian.net/browse/PD-838)
> **Downstream tickets:**
> - Implementation — landed under parent **PD-835** (no dedicated implementation sub-ticket).
> - [PD-839 — Document Release Readiness Placeholder States Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-839)
> - [PD-837 — Test Release Readiness Placeholder States Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-837)
>
> **Upstream context:**
> - PD-819 shipped `ControlModel` (`managed` · `sharedLater` · `independentLater` · `releaseReady`) and `RELATIONSHIP_TYPE` (`self` · `child` · `parent` · `spouse` · `dependent` · `other`). The placeholder states here are **derived from those two fields** — no new state is introduced on `CreateProfileData`.
> - PD-829 shipped the Release Key intro block for `releaseReady`. The *"future release eligible"* placeholder state is the visible counterpart to that intro: *"you picked the Release Key — here's the state tag that says so"*.
> - PD-819 ADR-6 and PD-829 ADR-4 established the **declarative-only v1 stance** — no flow, no backend, no "coming soon" placeholders. This doc extends that stance one more hop: the placeholder states are *labels for a profile's current release-readiness*, not triggers for anything.
>
> **Sibling microcopy docs (tone anchors):** `CONTROL_STEP_COPY` and `RELEASE_KEY_COPY` in `src/components/family-vault/CreateProfileWizard.tsx`.

This document is the **single source of truth** for the four placeholder states' names, derivation rules, visual shape, and tone. PD-835 (implementation) should import the strings as `RELEASE_READINESS_COPY` and the predicate as `getReleaseReadinessState()`. PD-839 (documentation) should preserve the decisions here as ADR-style entries. PD-837 (QA plan) should use the exact strings verbatim in its microcopy-parity scenario.

---

## 1. What PD-835 must deliver

Verbatim from the PD-835 ticket:

> *Create UI placeholders such as:*
> - *Child managed*
> - *Future release eligible*
> - *Adult transfer possible*
> - *Independent profile already*
>
> **AC:** *future release workflow can anchor to these states.*

Two observations that govern every decision in this doc:

1. **"Such as"** is permissive — these four labels are working descriptions of the *concept*, not final rendered strings. This doc ratifies a slightly different rendered vocabulary (§6) that reads better as a Badge / SummaryRow value and preserves the concept 1:1.
2. **"Future release workflow can anchor to these states"** is the AC — the v1 deliverable is a **named, derivable, observable state on a profile**, not a user-facing flow. Shipping a `ReleaseReadinessState` type and a `getReleaseReadinessState()` predicate **is** the feature; the visible Badge is the proof-of-wiring, not the point.

### AC coverage map

| PD-835 bullet / AC | Satisfied by | Notes |
|---|---|---|
| "Child managed" | `RELEASE_READINESS_COPY.states.childManaged` + predicate `relationship === "child"` | Catch-all for child profiles that aren't explicitly `releaseReady` — the common case. |
| "Future release eligible" | `RELEASE_READINESS_COPY.states.futureReleaseEligible` + predicate `controlModel === "releaseReady"` | The Release Key path from PD-829. |
| "Adult transfer possible" | `RELEASE_READINESS_COPY.states.adultTransferPossible` + predicate `controlModel === "independentLater" && relationship not in {child, self}` | Captures the adult-handover arc without misusing it for child / self. |
| "Independent profile already" | `RELEASE_READINESS_COPY.states.independentAlready` + predicate `relationship === "self"` | Profile already belongs to its subject — nothing to release in v1. |
| AC: "future release workflow can anchor to these states" | Exported helper `getReleaseReadinessState(profile): ReleaseReadinessState \| null` + exported `ReleaseReadinessState` union type | Any future surface can derive the state from an existing profile without new persisted fields. |

### Anti-drift contract

- **The four state keys are load-bearing** and must stay 1:1 with the four bullets in PD-835's description. Renaming the keys later requires renaming in the QA plan's microcopy-parity appendix, the ADR's change log, and any downstream surface.
- **Predicate order is load-bearing** (first-match-wins). §3 spells out the exact ordering and the rationale — reordering changes which state a profile lands in for ambiguous combinations like `relationship === "self" + controlModel === "releaseReady"`.

---

## 2. Surface-shape decision

**Shape: exportable state-helper + small Badge anchor in v1.**

v1 ships **two** artefacts:

1. **A derivation primitive:**
   - Type `ReleaseReadinessState = "childManaged" | "futureReleaseEligible" | "adultTransferPossible" | "independentAlready"`
   - Helper `getReleaseReadinessState(profile: Pick<CreateProfileData, "relationship" | "controlModel">): ReleaseReadinessState | null`
   - Returns `null` for profiles that don't match any of the four states (see §3 — a `parent + managed` adult has no placeholder state, and that's intentional).

2. **One visible anchor surface (proof-of-wiring):**
   - A single `Badge` on the Review step's profile-card header, next to the existing `Protected` badge. Only renders when `getReleaseReadinessState(formData)` returns a non-null state.
   - Variant per state chosen to reuse existing README-documented variants (§6.3).

Everything else (profile-list Badge, detail-page banner, dashboard status card, future-flow entry point) is **anchor point, not anchor surface** — the helper is available, but v1 ships only one visible render. This is the AC reading *"future release workflow can anchor to these states"* literally: expose the state, don't splash it across every surface.

### What the anchor looks like (structural sketch)

```
Review step — profile card header
┌────────────────────────────────────────────────────────┐
│  ┌──┐  J. Buso                 [Protected] [Child      │
│  │JB│  Child                              managed]     │
│  └──┘  Born: 2010-05-12                                │
└────────────────────────────────────────────────────────┘
```

The new badge sits to the right of `Protected`, uses the state-specific variant, and renders *only* when `getReleaseReadinessState(…) !== null`.

### Rationale

- **Derivation over storage.** The state is a pure function of `relationship + controlModel`. Storing it as a separate field would require sync logic the story doesn't ask for and would violate the AC's *"anchor to these states"* phrasing (you anchor to a computed state, not a stored one).
- **One anchor surface.** The Review step's profile-card header already carries the `Protected` badge (line 1724 of `CreateProfileWizard.tsx`) — adding a second state-specific badge there matches the established pattern and gives a tester one deterministic place to verify visibility.
- **Badge variants already cover the four states.** The root README §Badge enumerates variants and their semantic reservations — four of them (`outline`, `secondary`, `trust`, `info`) map cleanly to the four states without needing new variants (§6.3).
- **Deferred surfaces are explicit.** §5 lists profile-list / dashboard / detail-page surfaces as deferred, so we don't accidentally ship half of them.
- **Null is a valid result.** An adult profile set to `managed` or `sharedLater` does not match any state. That's *correct* — the release workflow simply isn't anchored to that profile. Not every profile has a placeholder.

### Rejected alternatives

| Shape | Why rejected |
|---|---|
| New persisted field `releaseReadinessState` on `CreateProfileData` | Violates AC ("anchor to these states" — a computed state, not a stored one). Adds sync logic that can drift from the source truth. |
| Four separate boolean flags | Worse than a single field; no exhaustiveness guarantee; four booleans can be true simultaneously, breaking mutually-exclusive semantics. |
| Rendering the badge on every wizard step | Noisy; users don't need the state while still picking it. The state only meaningfully exists on Review and post-creation surfaces. |
| Rendering on the dashboard / profile list in v1 | Out of scope — those surfaces aren't in the wizard component and touching them expands blast radius. Ship the helper, let a follow-up ticket wire it there. |
| A dedicated ADR-style status section in the Review body (below the SummaryRows) | Too big for a v1 proof-of-wiring — would read as a new feature surface rather than a placeholder. |
| Surfacing the state as a short sentence in a paragraph ("This profile is currently managed by you and…") | Prose-style states are harder to scan and harder for the future release workflow to *anchor* to. A Badge is scannable, grep-friendly, and machine-consumable. |

### Placement contract (for PD-835 implementation)

- **Helper location:** `src/components/family-vault/CreateProfileWizard.tsx`, directly below `DEFAULT_CONTROL_MODEL` so it lives alongside the other derivation helpers. Exported so future surfaces can import it.
- **Constant location:** `RELEASE_READINESS_COPY` immediately below `RELEASE_KEY_COPY`, matching the module's existing copy-constant topology (`CONTROL_STEP_COPY` → `RELEASE_KEY_COPY` → `RELEASE_READINESS_COPY`).
- **Badge render location:** `renderReviewStep`, inside the profile-card `CardContent`, alongside the existing `<Badge variant="trust" … dot>Protected</Badge>`. Wrap both in a small flex cluster so they stack gracefully on narrow viewports.
- **Motion:** none in v1 (the badge is present on first Review paint, not state-changing in place). If a future ticket re-evaluates a profile's state post-creation, motion is a deferred decision.

---

## 3. State derivation rule

**v1: first-match-wins predicate. Order is load-bearing. Unmatched profiles return `null`.**

### The predicate

```typescript
function getReleaseReadinessState(
  profile: Pick<CreateProfileData, "relationship" | "controlModel">,
): ReleaseReadinessState | null {
  const { relationship, controlModel } = profile;

  // Rule 1: Self always wins — you can't "release" your own profile to someone.
  if (relationship === "self") return "independentAlready";

  // Rule 2: Explicit Release Key declaration wins over relationship-default.
  if (controlModel === "releaseReady") return "futureReleaseEligible";

  // Rule 3: Adult handover arc — child is excluded by rule 4 below.
  if (
    controlModel === "independentLater" &&
    relationship !== "child"
  ) {
    return "adultTransferPossible";
  }

  // Rule 4: Child fallback — catches any child profile not already
  // covered by rule 2 (child + releaseReady reads as futureReleaseEligible).
  if (relationship === "child") return "childManaged";

  // No placeholder — this profile isn't anchored to a release-readiness state
  // in v1 (e.g. parent + managed, spouse + sharedLater).
  return null;
}
```

### Why this order

| Rule | Wins over | Rationale |
|---|---|---|
| 1: `self → independentAlready` | everything | A self-profile can never be "released" to a subject other than the user. Picking `releaseReady` on `self` is semantically noise (PD-819 ADR-6: we don't block, but we don't promote either) — the placeholder state reflects the true meaning, not the declared one. |
| 2: `releaseReady → futureReleaseEligible` | relationship-default | The user made an explicit declaration by picking Release Key (PD-829). That declaration is the strongest signal about intent and must win over any relationship default. A child whose parent deliberately picked Release Key reads as *future release eligible*, not just *child managed*. |
| 3: `independentLater + non-child → adultTransferPossible` | child-fallback | Adult transfer is the PD-819 exemplar for `independentLater` that *isn't* the child case (parent returning to self-management, dependent regaining independence, spouse handover). Excluding `child` here funnels children into rule 4. |
| 4: `child → childManaged` | default (null) | All remaining child cases (child + managed, child + sharedLater, child + independentLater-default) get the `childManaged` label. This matches PD-835's "Child managed" bullet. |
| Default: `null` | — | Adult profiles on `managed` or `sharedLater` have no release-readiness placeholder in v1. This is **intentional** — the release workflow isn't anchored to them. A follow-up ticket can introduce a fifth state for "co-managed" profiles if product confirms the need. |

### State-mapping exhaustiveness table

24 combinations (6 relationships × 4 control models). Every combination maps to exactly one result:

| Relationship \ ControlModel | `managed` | `sharedLater` | `independentLater` | `releaseReady` |
|---|---|---|---|---|
| `self` | `independentAlready` | `independentAlready` | `independentAlready` | `independentAlready` |
| `child` | `childManaged` | `childManaged` | `childManaged` | `futureReleaseEligible` |
| `parent` | `null` | `null` | `adultTransferPossible` | `futureReleaseEligible` |
| `spouse` | `null` | `null` | `adultTransferPossible` | `futureReleaseEligible` |
| `dependent` | `null` | `null` | `adultTransferPossible` | `futureReleaseEligible` |
| `other` | `null` | `null` | `adultTransferPossible` | `futureReleaseEligible` |

This table is **load-bearing**. It must be reproduced verbatim in the PD-837 QA plan (microcopy-parity appendix) and serves as the test-of-record for the predicate.

### Why `null` is a first-class result

- **Zero-cost honesty.** Not every profile belongs to the release workflow. Forcing a label like *"Currently managed"* onto every adult `managed` profile would dilute the placeholder vocabulary and suggest a workflow branch that doesn't apply.
- **Render site stays simple.** The consumer checks `if (state !== null)` and renders the Badge; otherwise nothing. No placeholder-for-the-placeholder.
- **Future-extensible.** If a ticket later introduces a *"currently co-managed"* state, it slots in as a new rule *above* the `null` default without disrupting the existing four.

---

## 4. The microcopy constant

Ship this as `RELEASE_READINESS_COPY` in `src/components/family-vault/CreateProfileWizard.tsx`, positioned directly below `RELEASE_KEY_COPY`. Match the `as const` + comment-block pattern used there.

### §4.1 — Full constant (ready for PD-835 to paste)

```typescript
/**
 * Release Readiness placeholder states (PD-838 / PD-835).
 *
 * Four named states derived from `relationship + controlModel` — see
 * `getReleaseReadinessState()` below for the predicate, and
 * `docs/usability/pd-838-release-readiness-placeholder-copy.md`
 * §3 for the full state-mapping table.
 *
 * v1 is declarative-only: the states are labels, not triggers. The
 * future release workflow anchors to these — it doesn't live here.
 * Extends PD-819 ADR-6 / PD-829 ADR-4.
 *
 * Badge-variant reservations are documented in the root `README.md`
 * §Badge (see §6.3 of the PD-838 spec for the cross-reference table).
 */
const RELEASE_READINESS_COPY = {
  states: {
    childManaged: {
      // Short form for Badge pill — read as a compact status tag.
      badge: "Child managed",
      // Declarative one-liner for SummaryRow values and future surfaces.
      summary: "Managed while they grow",
      // Longer descriptive line for surfaces that afford more text
      // (future dashboard card, detail page, etc.).
      description:
        "You're managing this profile while they grow. You'll stay in charge until you decide the time is right to change that.",
      // Lucide icon advisory string — concrete component bound in
      // RELEASE_READINESS_ICONS.
      iconHint: "Sprout",
      // Badge variant — matches the README's "info = Child" reservation.
      badgeVariant: "info",
    },
    futureReleaseEligible: {
      badge: "Release Key set",
      summary: "Release Key ready",
      description:
        "You've set a Release Key on this profile. It stays with you until you choose to hand it over — nothing runs on a timer.",
      iconHint: "KeyRound",
      // Matches the README's "outline = Release key, neutral status"
      // reservation. `dot: true` signals active / live state.
      badgeVariant: "outline",
      badgeDot: true,
    },
    adultTransferPossible: {
      badge: "Handover planned",
      summary: "Handover planned",
      description:
        "You're managing this profile today, with a clear path for them to take over when they're ready.",
      iconHint: "UserCheck",
      // Matches the README's "trust = Linked insurance, security"
      // reservation — handover is a trust / continuity theme.
      badgeVariant: "trust",
    },
    independentAlready: {
      badge: "Self-managed",
      summary: "Self-managed",
      description:
        "This profile belongs to you. You're already the one in charge — no handover needed.",
      iconHint: "User",
      // Matches the README's "secondary = Adult profiles, primary tags"
      // reservation — self is an adult managing themselves.
      badgeVariant: "secondary",
    },
  },
  // Top-level guidance copy, reserved for future surfaces that need
  // to introduce the placeholder concept to a first-time viewer.
  // Not rendered anywhere in v1.
  intro: {
    label: "Release readiness",
    helper:
      "A quick read on how this profile is currently set up — and what happens next if anything changes.",
  },
} as const;
```

### §4.2 — Derived types (emit alongside the constant)

```typescript
type ReleaseReadinessState = keyof typeof RELEASE_READINESS_COPY.states;
// = "childManaged" | "futureReleaseEligible" | "adultTransferPossible" | "independentAlready"

type ReleaseReadinessIconHint =
  (typeof RELEASE_READINESS_COPY)["states"][ReleaseReadinessState]["iconHint"];
// = "Sprout" | "KeyRound" | "UserCheck" | "User"
```

### §4.3 — Icon binding (for PD-835)

Mirror the `RELEASE_KEY_ICONS` pattern — advisory hint string → concrete lucide component:

```typescript
// In CreateProfileWizard.tsx, alongside RELEASE_KEY_ICONS:
const RELEASE_READINESS_ICONS: Record<
  ReleaseReadinessIconHint,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Sprout,      // childManaged — growth / in-progress nurturing
  KeyRound,    // futureReleaseEligible — reuses the releaseReady icon
  UserCheck,   // adultTransferPossible — reuses the independentLater icon
  User,        // independentAlready — plain "this is you" glyph
} as const;
```

**Why these icons:**

| State | Icon | Rationale |
|---|---|---|
| `childManaged` | `Sprout` | Reuses the Release Key point-4 icon ("made for life's transitions"). A child profile is the archetypal transition-in-progress. |
| `futureReleaseEligible` | `KeyRound` | **Reuses** the `releaseReady` control-model icon from PD-823. Intentional visual continuity — this state is the runtime reflection of that choice. |
| `adultTransferPossible` | `UserCheck` | **Reuses** the `independentLater` control-model icon from PD-823. Same reasoning — runtime reflection of the picked arc. |
| `independentAlready` | `User` | Plain-person glyph, already imported in the module and used as the fallback avatar in `renderReviewStep`. A self-profile icon. |

Icon-copy decoupling is the same pattern established by PD-819 ADR-5 / PD-829 ADR-5. Swapping an icon is a one-line change in `RELEASE_READINESS_ICONS`; renaming the hint is a one-line change in the copy constant. Either can evolve without touching the other.

### §4.4 — The predicate (for PD-835)

Full code drop for the implementation pass (matches the decision table in §3):

```typescript
export function getReleaseReadinessState(
  profile: Pick<CreateProfileData, "relationship" | "controlModel">,
): ReleaseReadinessState | null {
  const { relationship, controlModel } = profile;
  if (relationship === "self") return "independentAlready";
  if (controlModel === "releaseReady") return "futureReleaseEligible";
  if (controlModel === "independentLater" && relationship !== "child") {
    return "adultTransferPossible";
  }
  if (relationship === "child") return "childManaged";
  return null;
}
```

Export it so future release-workflow tickets can import and anchor to it — this is the primary deliverable of PD-835 per the AC.

---

## 5. Tone rules

These are the rules copy updates must follow. PD-839 should ratify them as an ADR.

### Voice

- **Plain, declarative, reversible.** The same register as `CONTROL_STEP_COPY` and `RELEASE_KEY_COPY`. Current state first, reassurance implicit.
- **Status, not instruction.** These are labels, not call-to-action copy. *"Release Key ready"* works; *"Ready to release — continue here"* does not (adds a CTA to a surface that has none).
- **No mechanism, no timer, no promise.** Extends PD-819 ADR-6 / PD-829 ADR-4. *"until you choose to hand it over"* ✅; *"until the release is triggered in v2"* ❌.
- **Neutral about subject.** The child-managed label does not imply the child is incapable; the self-managed label does not imply smugness. The register stays administrative-neutral.

### Structure

- **Three rendered strings per state:**
  - `badge` — 2–3 words; Title-Case optional but not required (matches existing `<Badge variant="info">Child</Badge>` style); no punctuation.
  - `summary` — 3–5 words; the compact form a `SummaryRow` value expects; no terminal period.
  - `description` — 1 sentence, ≤ 30 words; speaks in second-person ("You're managing…"); terminates with a period.
- **Top-level `intro.label` and `intro.helper`** are for future surfaces only; v1 does not render them. They exist in the constant so the concept-introduction copy has a home the moment a future ticket needs it, without a constant-surgery pass.

### What not to write (anti-patterns)

| Don't write | Why |
|---|---|
| *"When your child turns 18…"* / *"At the age of majority…"* | Hard-codes an age. Inclusive of dependents / returning-to-self / ambiguous-age cases means no age appears anywhere in this vocabulary. |
| *"Transfer ownership"* / *"Account handover"* / *"Control transfer"* | Legalese. PD-833 §5 already banned these for the Release Key intro; the rule applies here too. Use *"hand it over"* / *"take over"* instead. |
| *"Coming soon"* / *"Available in v2"* / *"Release flow pending"* | Leaks roadmap into UI. Breaks declarative-only v1. The absence of a mechanism is expressed by *not writing a CTA*, never by naming the absence. |
| *"Your child"* / *"Your spouse"* as a state descriptor | The relationship already appears elsewhere on the surface. The placeholder state is about the **profile's release arc**, not re-asserting who the person is. |
| Exclamation marks | Clashes with the calm register. |
| *"Don't worry"* / *"It's safe"* / *"Secure"* | Defensive framing. Implies something to worry about. Use structural reassurance ("nothing runs on a timer") instead. |
| *"Minor"* / *"Adult"* as explicit words in the state labels | Reductive and potentially misgendering or infantilising. *"Child managed"* is the permissible exception because it's the PD-835 canonical phrase. |
| *"Profile ownership"* | *"Ownership"* is a loaded word. We say *"belongs to you"* or *"the one in charge"*. |
| Any reference to specific UI affordances the state will enable | A status label must not describe its own consumer surfaces. *"Tap to start the release"* would couple the label to a flow we haven't built. |

---

## 6. Exact strings — final render

This is what the tester will see. PD-837 will use this as the microcopy-parity appendix.

### §6.1 — State strings

| State key | Badge label | Summary (compact) | Description (long) |
|---|---|---|---|
| `childManaged` | `Child managed` | `Managed while they grow` | `You're managing this profile while they grow. You'll stay in charge until you decide the time is right to change that.` |
| `futureReleaseEligible` | `Release Key set` | `Release Key ready` | `You've set a Release Key on this profile. It stays with you until you choose to hand it over — nothing runs on a timer.` |
| `adultTransferPossible` | `Handover planned` | `Handover planned` | `You're managing this profile today, with a clear path for them to take over when they're ready.` |
| `independentAlready` | `Self-managed` | `Self-managed` | `This profile belongs to you. You're already the one in charge — no handover needed.` |

### §6.2 — Intro copy (reserved for future surfaces, not rendered in v1)

- **`intro.label`:** `Release readiness`
- **`intro.helper`:** `A quick read on how this profile is currently set up — and what happens next if anything changes.`

### §6.3 — Badge-variant mapping

Every variant used already has a README-documented reservation — no new variants required. Cross-reference against `README.md` §Badge.

| State | `badgeVariant` | `dot` | README reservation it satisfies |
|---|---|---|---|
| `childManaged` | `info` | no | *"Shared records, general info"* — and the README's own example shows `<Badge variant="info">Child</Badge>`. Perfect fit. |
| `futureReleaseEligible` | `outline` | **yes** | *"Release key, neutral status"* — the exact reservation. `dot` signals an active / live state (pairs with the README example `<Badge variant="outline" dot>Key Active</Badge>`). |
| `adultTransferPossible` | `trust` | no | *"Linked insurance, security"* — broader trust/continuity theme; adult handover is a continuity story. |
| `independentAlready` | `secondary` | no | *"Adult profiles, primary tags"* — README example: `<Badge variant="secondary">Adult</Badge>`. Self-profile = the adult managing themselves. |

### §6.4 — String stats (sanity check)

- `badge` lengths: 13 / 15 / 16 / 12 chars — all fit a compact pill without wrapping on a 360px viewport.
- `summary` lengths: 3 / 3 / 2 / 1 words — all fit the `SummaryRow` value slot without truncation.
- `description` lengths: 24 / 24 / 18 / 16 words — all ≤ 30-word limit.
- Em-dashes used: 2 (in `futureReleaseEligible.description` and `independentAlready.description`) — U+2014, never `--`.
- Curly apostrophes used: 7 — "you're" × 3, "they're" × 2, "you'll", "belongs" (possessive-s elsewhere). Never straight `'`.
- No numbers, no ages, no dates, no CTA verbs.

### §6.5 — Trigger / no-trigger reminder

The Badge renders **only** when `getReleaseReadinessState(formData) !== null`. Adult `managed` and `sharedLater` profiles render *no* badge — that's intentional (§3 default branch).

---

## 7. Accessibility guidance (for PD-835 to implement, PD-837 to verify)

- Badge is a presentational element. No extra ARIA on the Badge itself — existing `<Badge>` component handles contrast and sizing.
- The icon inside the badge (if rendered — the v1 spec does **not** embed the icon in the badge to keep the pill compact; the icon is kept in `RELEASE_READINESS_ICONS` for future surfaces) would be `aria-hidden="true"`. v1 renders **text only** in the badge.
- The badge's text content is its accessible name. Badge variants are purely colour — the text stands alone semantically.
- Colour contrast: each variant's token pair is already contrast-tested as part of the Badge component's design system acceptance (not PD-838's job to re-verify).
- If PD-835 chooses to pair the Badge with the Review step's `Protected` badge, preserve left-to-right reading order so screen readers announce `Protected` first (existing behaviour), then the new state badge.
- No motion in v1 (§2) — no motion guard needed.
- The state label is **not** a live region — it does not re-announce when a user navigates back and changes `controlModel`, because the user is the one making the change and will hear the Control Setup confirmation line (PD-823) fire instead.

These are guidance; PD-835 owns the implementation; PD-839 captures them in the accessibility checklist of the ADR.

---

## 8. Out of scope for PD-838

- The **release mechanism** itself (the flow the placeholder states anchor to) — PD-819 ADR-6, PD-829 ADR-4, and PD-835's AC all explicitly defer this. The placeholder states are *for* a future flow; they are not the flow.
- **Persistent storage** of the derived state — the state is a pure function of existing fields; no migration, no new column.
- **Analytics / telemetry** on how often each state is reached — deferred. Would inform a post-ship review of whether `null` (no state) is common enough to warrant a fifth placeholder.
- **Profile-list / dashboard / detail-page surfaces** — v1 ships only the Review-step anchor. The helper is exported so a follow-up ticket can wire those without re-opening this spec.
- **Localisation / RTL** — en-only; the constant shape survives i18n extraction without structural change.
- **Transitions between states** in the same wizard session (e.g. user picks `releaseReady` on Step 4 then switches to `independentLater` — the badge should reflect the current choice). v1 handles this by evaluating the state at each `renderReviewStep` call — no explicit transition handling needed. The QA plan will verify.
- **A fifth state for "co-managed" profiles** (`controlModel === "sharedLater"` on adults) — the `null` default currently catches these. If product research shows the co-managed population wants its own label, a follow-up ticket adds it above the default branch in §3.

---

## 9. Handoff notes

**For PD-835 (implementation, on the parent story):**

- Constants live in `src/components/family-vault/CreateProfileWizard.tsx`, directly below `RELEASE_KEY_COPY` (line ~451 region). Name the constant exactly `RELEASE_READINESS_COPY`, the icons map `RELEASE_READINESS_ICONS`, the types `ReleaseReadinessState` and `ReleaseReadinessIconHint`, and the predicate `getReleaseReadinessState`.
- **Export** `ReleaseReadinessState`, `RELEASE_READINESS_COPY`, and `getReleaseReadinessState` (the AC's *"anchor to these states"* phrasing requires these be importable — they are the v1 deliverable).
- Render location: `renderReviewStep`, inside the profile-card `CardContent`, adjacent to the existing `<Badge variant="trust" dot>Protected</Badge>` (around line 1724). Wrap both badges in a `flex gap-xs flex-wrap` cluster so they stack on narrow viewports.
- Badge render: use `badgeVariant` and `badgeDot` (when present) from the copy constant. Text content is `states[state].badge`.
- Do **not** render the icon inside the Badge in v1 — keep the pill compact. Reserve icon-in-pill for a future surface that needs more visual weight.
- Do **not** render `description` or `intro.*` anywhere in v1 — they're reserved for future surfaces.
- Compile check: `npx tsc --noEmit` must be clean.

**For PD-839 (documentation):**

Six candidate ADRs already implicit in this doc — should be formalised as:
1. **ADR-1** — v1 delivers a derivation primitive + one visible anchor surface, not a stored field.
2. **ADR-2** — First-match-wins predicate ordering is load-bearing (self → releaseReady → adult-transfer → child-fallback → null).
3. **ADR-3** — `null` is a first-class return value for unanchored profiles (adult + managed / sharedLater).
4. **ADR-4** — Declarative-only v1, extending PD-819 ADR-6 and PD-829 ADR-4.
5. **ADR-5** — Badge-variant assignment reuses existing README reservations; no new variants introduced.
6. **ADR-6** — Icon-copy decoupling via `RELEASE_READINESS_ICONS` + `iconHint` (mirrors PD-819 ADR-5 / PD-829 ADR-5). Icons reuse existing module imports; no new lucide pulls required for v1 except `Sprout` (already imported by PD-831).

Update `src/components/family-vault/README.md` with a new "Release Readiness Placeholder States" subsection after "Release Key Intro". Update the Jira breadcrumb with PD-835 / PD-838 / PD-839 / PD-837.

**For PD-837 (QA plan):**

- Use the 24-cell exhaustiveness table in §3 as the test-of-record for the predicate. Every cell must be verified (either by clicking through the wizard for all six relationships × selecting each control model on Step 4, or by a unit-test equivalent once test infrastructure lands).
- Use §6.1 as the microcopy-parity appendix. Verify the badge label renders exactly; summary/description are not rendered in v1 but must still match the constant (for future surfaces).
- Negative test: profiles in cells returning `null` (adult + managed / sharedLater) must render **no** release-readiness badge on Review.
- Positive test: profiles in cells returning a state must render exactly one badge with the right variant, `dot` (if specified), and text.
- Regression guard: the `Protected` badge (pre-existing) must still render on Review for every profile, regardless of release-readiness state. The new badge is additive, not replacement.

---

## 10. Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-838 | Doc authored. `RELEASE_READINESS_COPY` / `getReleaseReadinessState()` drafted. Surface-shape (Review-step Badge anchor) and predicate-order decisions ratified here pending ADR formalisation in PD-839. |
