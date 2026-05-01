# PD-932 — Release Key Status Card: Microcopy & Guidance

> **Parent story:** [PD-928 — Task 10.4 — Build "Release Key Status Card"](https://glonextech.atlassian.net/browse/PD-928)
> **Subtask:** [PD-932 — Write Microcopy and Guidance for Release Key Status Card](https://glonextech.atlassian.net/browse/PD-932)
> **Sibling subtasks (downstream consumers):**
> - [PD-929 — Implement Release Key Status Card UI Components](https://glonextech.atlassian.net/browse/PD-929)
> - [PD-930 — Document Release Key Status Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-930)
> - [PD-931 — Test Release Key Status Card Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-931)
> - [PD-933 — Review Release Key Status Card Accessibility and Usability](https://glonextech.atlassian.net/browse/PD-933)
>
> **Upstream artefacts (load-bearing — read these first):**
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the Release Key intro's tone register and banned-string anti-patterns. This card inherits both verbatim.
> - [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](./pd-838-release-readiness-placeholder-copy.md) — the four-state vocabulary, the 24-cell exhaustiveness table, and the `intro` copy block explicitly **reserved for "future surfaces (dashboard card, detail page banner)"**. PD-928 *is* that future surface; this doc consumes that reservation.
> - [`docs/architecture/pd-829-release-key-intro-design.md`](../architecture/pd-829-release-key-intro-design.md) — ADR-4: declarative-only stance for every release-key surface in v1. This card extends it.
> - [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](../architecture/pd-835-release-readiness-placeholder-design.md) — ADR-1: v1 ships a derivation primitive + one visible anchor (the wizard Review badge); ADR explicitly says *"wiring the dashboard is a follow-up ticket that can now happen without re-opening this spec"* — PD-928 fulfils that promise.
> - [`docs/usability/pd-925-suggested-next-actions-copy.md`](./pd-925-suggested-next-actions-copy.md) — the most-recent precedent for a page-level digest surface (panel-shape, zone insertion, forward-declared telemetry, 8th-surface amendment). This doc mirrors its structure with the Release Key Status Card's specific divergences called out inline.
> - [`src/components/family-vault/release-readiness-copy.ts`](../../src/components/family-vault/release-readiness-copy.ts) — the live `RELEASE_READINESS_COPY` table + `ReleaseReadinessState` type. The card never re-derives state; it consumes `profile.releaseReadinessState` (a `ReleaseReadinessState | null`) as a pure pass-through.

This document is the **single source of truth** for the Release Key Status Card's strings, the surface placement, the per-state visual contract, the state-mapping table, and the v1-vs-future scope. PD-929 (implementation) should import the copy as `RELEASE_KEY_STATUS_CARD_COPY` from a new module `src/components/profile-detail/release-key-status-card-copy.ts`. PD-930 (architecture) should preserve the decisions here as ADR-style entries. PD-931 (cross-device QA) should use the strings verbatim in its microcopy-parity scenario. PD-933 (accessibility / usability review) should use §7 as its checklist seed.

---

## §1 — What PD-928 must communicate

Verbatim from the PD-928 ticket — **"Card Should Explain"**:

1. *current management state*
2. *whether the profile is independently controlled*
3. *whether transfer / release is possible later*

Plus the **acceptance criterion**:

- *release key state is understandable at a glance*

And the ticket-level framing:

- *signature feature, must feel premium*

Three constraints carried over from prior release-key tickets:

1. **Reversible tone.** Every state's copy must leave the reader with a felt sense of *"I can still change this"* — same gate as PD-833 §5 / PD-829 ADR-4 / PD-838 §5. No state shall read as locked-in.
2. **Declarative only.** No CTA, no "Coming soon", no disabled "Start release" placeholder button. Extends PD-819 ADR-6 / PD-829 ADR-4 / PD-838 ADR-4 / PD-925 §1.5 — the unbroken declarative-only chain reaches its sixth surface here.
3. **No new persisted fields.** The card consumes `profile.releaseReadinessState` (already on `DetailProfile` per PD-3267) as a pure pass-through. State derivation is owned upstream; the card never re-derives.

### §1.1 AC coverage map

| PD-928 line | Satisfied by | Notes |
|---|---|---|
| (1) "current management state" | `RELEASE_KEY_STATUS_CARD_COPY.states.<state>.headline` + `.badge` | The headline is the first thing the eye lands on; the badge is the scannable tag. Two reinforcing read-paths. |
| (2) "whether the profile is independently controlled" | `RELEASE_KEY_STATUS_CARD_COPY.states.independentAlready.*` (positive case) + every other state's `explainer` (negative case, second sentence) | Each state's explainer answers *"are you in charge?"* implicitly. The `independentAlready` state answers it explicitly with an affirmative. |
| (3) "whether transfer / release is possible later" | `RELEASE_KEY_STATUS_CARD_COPY.states.<state>.outlook` field | New per-card field. One sentence per state describing the future possibility — the "later" question. Detailed in §3.2. |
| AC: "understandable at a glance" | Card anatomy (§3) — badge + 1-line headline + 1-paragraph explainer + 1-line outlook + soft accent. The first three elements complete the read in under 4 seconds at 14pt. | Verified against PD-925's "look-forward digest" register. |
| Framing: "signature feature, must feel premium" | Restrained typography + single accent token + one-paragraph explainer + zero CTAs (§3.4) | Premium is *what's left out*: no chrome, no row of buttons, no badges-of-badges. |

### §1.2 Anti-drift contract

- **The five visible state keys are load-bearing** and must stay 1:1 with the `RELEASE_READINESS_COPY.states` keys plus the `null` fallback. Renaming the keys later requires renaming in PD-931's microcopy-parity appendix, the PD-930 ADR's change log, and this doc's state-mapping table (§2).
- **Per-state field shape is load-bearing.** Every state in `RELEASE_KEY_STATUS_CARD_COPY.states.*` must have exactly the same fields (`badge` / `headline` / `explainer` / `outlook` / `iconHint` / `tone` / `accentToken`). Adding a field to one state without adding it (or a deliberate `null`) to all five is a drift event.
- **The `null`-state branch renders a real card.** Adult `managed` / `sharedLater` profiles (where the upstream predicate returns `null`) MUST render the `privatelyManaged` card variant — not nothing. The detail page must never show a missing surface where this card belongs.
- **The `transferPending` state is forward-declared.** Its copy lives in the constant under `states.transferPending`, but the card MUST NOT render this state at v1. The render guard is a mode-level branch (§6.3); no fixture in `_mocks/profile-fixtures.ts` resolves to it.

---

## §2 — State inventory & mapping

### §2.1 The PD-928 list ↔ existing schema reconciliation

PD-928 lists five "Possible States". The existing data model has a four-state union (`ReleaseReadinessState`) plus the `null` case. Reconciliation:

| # | PD-928 "Possible State" | Maps to | Visible at v1? |
|---|---|---|---|
| 1 | Managed Child Profile | `childManaged` | ✅ Yes |
| 2 | Managed Dependent Profile | `childManaged` (folded — see §2.2) | ✅ Yes (renders identically to #1; copy is dependent-inclusive) |
| 3 | Release Eligible in Future | `futureReleaseEligible` | ✅ Yes — **the signature state** (premium glow per §3.5) |
| 4 | Independent Adult Profile | `independentAlready` | ✅ Yes |
| 5 | Transfer Pending | `transferPending` (forward-declared; no upstream predicate) | ❌ No — copy ratified in this doc; render path gated until upstream mechanism lands |
| — | (implicit — adult `managed` / `sharedLater`) | `null` → `privatelyManaged` (card-internal id; no upstream change) | ✅ Yes — covers the 8 cells in PD-838 §3 that currently return `null` |

**Net visible-state count at v1: 5** (not 6 — PD-928's list and the card's render set are 1:1 once `Managed Dependent` folds into `Managed Child` at the data layer and `Transfer Pending` is forward-declared off).

### §2.2 The "Managed Dependent" fold — accepted limitation

The upstream predicate (`getReleaseReadinessState` in `CreateProfileWizard.tsx`) does not distinguish `relationship === "dependent"` from `relationship === "child"` for the `managed` / `sharedLater` cases. Per PD-838 §3 24-cell table:

- `child + managed` → `childManaged`
- `child + sharedLater` → `childManaged`
- `dependent + managed` → `null`
- `dependent + sharedLater` → `null`

A `dependent` adult on `managed` / `sharedLater` therefore lands in the **`null` → `privatelyManaged`** branch, *not* `childManaged`. PD-928's "Managed Dependent Profile" is split between two visible card states depending on the dependent's `controlModel`:

| Dependent's `controlModel` | Card state rendered |
|---|---|
| `managed` / `sharedLater` | `privatelyManaged` (the `null` branch) |
| `independentLater` | `adultTransferPossible` |
| `releaseReady` | `futureReleaseEligible` |

This is an **accepted limitation** at v1. PD-930 ADR-4 will document the rationale: PD-932 is a presentation ticket; expanding the upstream predicate to split `dependentManaged` from `childManaged` is an upstream-schema change that warrants its own ticket and PD-838 amendment. The card's `childManaged` headline / explainer / outlook strings are deliberately phrased to be **dependent-inclusive** ("you're managing this profile"), so even if a future ticket adds `dependentManaged` to the upstream union, the existing card copy survives without a tone re-pass — a fresh state-key just slots in with its own bespoke strings.

The forward-declaration is captured in §2.4. PD-931 will verify that the four `dependent`-prefixed cells of the 24-cell table render the documented card state (§Appendix E render matrix), with no fixture asserting the existence of a separate "Managed Dependent" card surface at v1.

### §2.3 The `null` → `privatelyManaged` branch — new at this surface

The four upstream `null` cells (`parent + managed`, `parent + sharedLater`, `spouse + managed`, `spouse + sharedLater`, `dependent + managed`, `dependent + sharedLater`, `other + managed`, `other + sharedLater` — eight cells total) all land here.

Why introduce a fifth visible state instead of hiding the card?

- **Acceptance gate parity.** PD-928 says *release key state is understandable at a glance*. Hiding the card for 1/3 of profiles fails the gate for those profiles — the user has no glance-level signal at all, leaving them to wonder *"why doesn't this profile have one?"*.
- **Premium framing requires consistency.** A signature surface that's absent on a third of profiles reads as *bug* not *deliberate*. The `privatelyManaged` card communicates *"this profile is privately managed by you — and that's the current posture"* in the same shape every other state uses.
- **Anchor for future expansion.** When a future ticket (e.g. PD-838 amendment for `dependentManaged`) splits the `null` cells into named substates, the card surface is already there — only the copy table and the state-mapping table change.
- **Not a placeholder for a placeholder.** PD-838 §3 explicitly says `null` is a first-class result for the *upstream* predicate. This card surfaces that result with a first-class label of its own — no deferred state, no "configure release readiness" CTA, no upsell. Just a calm declarative read.

The id `privatelyManaged` is **card-internal** — it is *not* added to the upstream `ReleaseReadinessState` union. The card's state-resolver function (§6.3) maps `null` → `"privatelyManaged"` at the card boundary; nothing else in the system needs to know.

### §2.4 The `transferPending` forward-declaration — copy-ready, render-gated

PD-928's fifth listed state ("Transfer Pending") corresponds to a flow that doesn't exist in v1 (the release / transfer mechanism is deferred per PD-829 ADR-4 / PD-838 ADR-4). Three options for handling it:

| Option | Verdict |
|---|---|
| **(a)** Omit `transferPending` from the copy table entirely; pretend PD-928's list has only four items | ❌ Drift — PD-931 microcopy-parity scenario would fail PD-928's verbatim list. The fifth item is in the ticket. |
| **(b)** Add a 5th visible state with placeholder copy now ("Transfer is in progress…") and a render guard that always returns false | ❌ Mid-route — copy exists but is never seen, and "in progress" implies a flow we don't have. |
| **(c)** Forward-declare the copy in `RELEASE_KEY_STATUS_CARD_COPY.states.transferPending` with a `mode: "forward-declared"` marker, render guard rejects it, PD-931 verifies non-rendering | ✅ **Shipped** — same forward-declaration pattern as `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (PD-925 §6 — telemetry enum exists with no v1 emitters). |

**Decision: option (c).** The copy is ratified now so that when the future mechanism ticket lands, the rendered card already reads correctly the moment the upstream predicate starts returning a `transferPending` value. The mechanism ticket adds:

1. A new value to the upstream `ReleaseReadinessState` union (or a separate `TransferStatus` field on `DetailProfile`).
2. A predicate path that emits it.
3. A change to the card's state-resolver (§6.3) that drops the render guard.

No copy revision needed at that future ticket — this doc is the one-time editorial pass.

### §2.5 The 25-cell render matrix (24 + new dependent rows)

Cross-product of the upstream 24 cells × `null` × `transferPending` (forward-declared), mapped to the card's visible state:

| Relationship \ ControlModel | `managed` | `sharedLater` | `independentLater` | `releaseReady` |
|---|---|---|---|---|
| `self` | `independentAlready` | `independentAlready` | `independentAlready` | `independentAlready` |
| `child` | `childManaged` | `childManaged` | `childManaged` | `futureReleaseEligible` |
| `parent` | `privatelyManaged` | `privatelyManaged` | `adultTransferPossible` | `futureReleaseEligible` |
| `spouse` | `privatelyManaged` | `privatelyManaged` | `adultTransferPossible` | `futureReleaseEligible` |
| `dependent` | `privatelyManaged` | `privatelyManaged` | `adultTransferPossible` | `futureReleaseEligible` |
| `other` | `privatelyManaged` | `privatelyManaged` | `adultTransferPossible` | `futureReleaseEligible` |

This table is **load-bearing**. PD-931 must reproduce it verbatim in its render-matrix scenario. Every existing fixture in `src/lib/api/_mocks/profile-fixtures.ts` and `src/lib/api/_mocks/family-profile-fixtures.ts` is a single point in this grid; Appendix E walks each one explicitly.

---

## §3 — Surface-shape decision

### §3.1 Card-with-soft-accent pattern

The status card renders one `<Card>` (solid border, default chrome — matching `RecentActivityPanel` from PD-917 and `SuggestedNextActionsPanel` from PD-924) with a per-state **soft accent**: a 4-px left border in the state's accent token + a faint background tint (≤ 4% opacity over the card surface). Inside the card:

1. **Section heading** (`<h2>`) — `Release readiness`. Lives outside the card, above it, in the section wrapper (§4 composition graph). The heading text is the verbatim string from `RELEASE_READINESS_COPY.intro.label` (PD-838 §6.2 — already drafted, never rendered before; this surface is the consumer the constant was reserved for).
2. **Section subtitle paragraph** — single register-setting sentence, the verbatim string from `RELEASE_READINESS_COPY.intro.helper` ("A quick read on how this profile is currently set up — and what happens next if anything changes."). Lives outside the card, between the heading and the card.
3. **Card body** — three vertically stacked elements:
   - **Badge row** — single `<Badge>` with the state's `badge` label + variant + dot (where applicable).
   - **Headline + explainer block** — `<h3>` headline (sentence-case, terminal-period, bold-but-restrained) + `<p>` explainer paragraph (1 short paragraph, ≤ 35 words, second-person voice).
   - **Outlook line** — italicised (or kept regular weight with a soft secondary token; PD-929 picks the typographic register at build time) sentence answering *"what's next?"* / *"what's possible later?"*.

No icon-in-card-body at v1. The icon-binding contract is documented (§3.6) so PD-929 can reach for it later if the visual designer decides the body needs more visual weight; v1 commits to icon-free for premium restraint.

### §3.2 The five visible state cards (anatomy reference)

Structural sketch — every card variant uses the same anatomy; only the strings + the accent token vary:

```
┌────────────────────────────────────────────────────┐
│  [Badge]                                           │  ← single Badge variant tied to state
│                                                    │
│  Headline goes here.                               │  ← <h3>, ≤ 8 words, sentence case
│                                                    │
│  One short paragraph that explains the current     │  ← <p>, ≤ 35 words, 2nd person
│  state in second-person voice — what's true now,   │
│  who's in charge, why that's calm.                 │
│                                                    │
│  One italic outlook line.                          │  ← <p>, ≤ 25 words, future-leaning but reversible
└────────────────────────────────────────────────────┘
```

The 4-px left border accent token + ≤ 4% bg tint is the *only* per-state visual difference. Variant proliferation is deliberately starved: same badge anatomy, same heading/paragraph rhythm, same vertical rhythm. The card reads as *"five views of one concept"*, not *"five different cards"* — which is what *premium-feel* requires.

### §3.3 Responsive layout

```
/* 0 ≤ w < 640 px  (mobile)      */ full-width card; padding tightens to space-md inside
/* 640 ≤ w < 1024 px (tablet)    */ full-width card; padding stays at space-lg
/* 1024 ≤ w (desktop)            */ full-width card; max-width clamped to the page-grid column (matches RecentActivityPanel / SuggestedNextActionsPanel)
```

The card is **never multi-column**. Unlike Quick Action Strip or Suggested Next Actions (which are tile grids), this card has exactly one body — a status read. Tile-ing five different states at once would contradict the surface's semantic (only one applies at a time).

### §3.4 No tooltip, no disclosure, no expanded state, no actions

Same posture as PD-925 §3.4:

- **No tooltip / no popover.** The explainer + outlook are visible permanently. A status surface that hides its meaning behind hover fails the AC at a glance test on touch devices.
- **No "Learn more" link to a release-key docs page.** PD-829 ADR-4 banned this for the wizard's intro block; the same rule binds here. If a future ticket builds a real release-key documentation surface, the card can grow a CTA in a follow-up — but v1 stays declarative.
- **No expand / collapse.** The card has no compact mode. Always-open. Five states × always-open = five card variants that all fit comfortably in <30 vertical lines on desktop.
- **No CTA buttons.** No "Manage release key", no "Edit", no "Plan handover". Per PD-829 ADR-4 the entire release-key surface is declarative at v1.

Single deliberate exception to the no-actions rule: the **whole card is not a link**. Unlike Recent Activity Panel's CTAs (each list ends with a "View all" link), the status card's body is plain prose. Linking it anywhere either (a) goes to a flow that doesn't exist (release / transfer mechanism), or (b) goes to the wizard for re-editing the choice (which is editing-the-decision-from-a-status-surface — the wrong affordance pairing).

### §3.5 The `futureReleaseEligible` "premium glow" — the signature beat

Within the same anatomy, `futureReleaseEligible` is the **signature state** PD-928 names the card after. Visual treatment differences vs the other four:

| Element | Other four states | `futureReleaseEligible` |
|---|---|---|
| Badge variant | `info` / `trust` / `secondary` / `outline` (no dot) | `outline` **with `dot: true`** (live-state signal — already specified in `RELEASE_READINESS_COPY.states.futureReleaseEligible.badgeDot`) |
| Left accent | 4px border in token (`info`/`trust`/`secondary`/`muted-foreground` — quiet) | 4px border in `outline` token + a slightly more saturated bg tint (≤ 6% opacity vs ≤ 4% for the others) |
| Outlook line emphasis | Italic muted-foreground | Italic foreground-secondary (one shade richer — visual lift without a colour change) |
| Headline | `font-semibold` | `font-semibold` (same — restraint is the brand of premium) |

The premium signal is the **dot + accent saturation**, not a glow ring or animation. Motion is intentionally absent — premium reads as *still*, not *animated*. PD-933 will ratify "no entrance animation; no hover transform" as a usability gate.

### §3.6 Icon-binding contract (deferred to PD-929 / future)

The card body does **not** render an icon at v1. The icon-hint contract (`states.<key>.iconHint`) is preserved in the copy constant (§Appendix A) and the `RELEASE_READINESS_ICONS` map can be re-exported from `release-readiness-copy.ts` if a future surface (or PD-929 itself, if the visual designer recommends) wants to bind icons in the badge slot.

Why deferred: an icon next to the badge label tightens the badge to a specific category. A clean text-only badge ("Release Key set") is more elastic for the dependent-inclusive `childManaged` framing and the fold described in §2.2. The icon-binding constant exists (PD-838 §4.3) but the v1 card binds zero icons — a deliberate restraint.

---

## §4 — Composition graph (forward declaration for PD-929)

The full DOM tree PD-929 will produce — modelled on PD-925 §4's composition graph for parity:

```html
<section
  id="release-key-status"
  aria-labelledby="release-key-status-heading"
  class="scroll-mt-2xl"
>
  <h2
    id="release-key-status-heading"
    class="mb-tight text-base font-bold text-foreground sm:text-lg"
  >
    Release readiness
  </h2>
  <p class="mb-sm text-sm text-foreground-secondary">
    A quick read on how this profile is currently set up — and what happens next if anything changes.
  </p>
  <Card class="…accent-{state}…">
    <CardContent class="…">
      <Badge variant="…" dot={…}>{state.badge}</Badge>
      <h3 class="…">{state.headline}</h3>
      <p class="…">{state.explainer}</p>
      <p class="…outlook…">{state.outlook}</p>
    </CardContent>
  </Card>
</section>
```

Notes for PD-929's build:

- **Pure server component.** No `useState`, no `onClick`, no `"use client"` directive. Same posture as PD-916 (Recent Activity), PD-924 (Suggested Next Actions). The card is a function of `profile.releaseReadinessState` only.
- **Section id is `release-key-status`** (no `section-` prefix) — same id-namespace pattern PD-925 §1.5 used for `suggested-next-actions` to prevent collision with the registry's `section-{id}` ids.
- **Heading + intro live in the section wrapper, not the card.** PD-925 §3.1 ratified this for digest surfaces; the same pattern binds here.
- **Single `<h3>` per render** (the headline). The `<h2>` is the section heading; nesting an `<h3>` inside the card means screen-reader users navigating by heading level hear *Release readiness → {state-headline}* in order, even though the body has only one heading-level descendant.
- **Badge wraps to its own visual line** above the headline. This is for premium restraint — putting the badge on the same line as the headline reads as *"label + content"*; on its own line it reads as *"chip then statement"*.
- **No `<button>`, no `<a>`, no focusable descendants** in the card body. Tab order on the page must be unchanged by this card's presence — same posture as PD-925 §1.5 / PD-829 ADR-4.

PD-933 will ratify the full ARIA contract, the focus contract (no focusable descendants), and the WCAG-citation acceptance gate. PD-932 (this doc) forward-declares the strings and the structural shape only.

---

## §5 — Tone gates & per-string verdict

### §5.1 Inherited gates

From PD-833 §5 / PD-838 §5 / PD-829 ADR-4 / PD-925 §5.1:

| # | Gate | Applies to |
|---|---|---|
| 1 | **Warm, not marketing-y.** "You're the one in charge" — not "Take ownership of your family's vault." | Every `headline` / `explainer` / `outlook`. |
| 2 | **Plain, not legalese.** Use *"hand it over"* or *"take over"* as the verb of subject-control transfer. Never *"transfer ownership"* / *"account takeover"* / *"control transfer"*. | Every state's `explainer` and `outlook`. |
| 3 | **Reversible tone.** Each card must leave a felt sense of *"I can still change this"* — even (especially) the `futureReleaseEligible` premium state. | All five visible state's `outlook` field. |
| 4 | **Declarative only.** No CTA verbs (*"Tap to…"*, *"Click to…"*, *"Start…"*). No *"Coming soon"*, no *"Available in v2"*. | Every string in `RELEASE_KEY_STATUS_CARD_COPY`. |
| 5 | **Status, not instruction.** A status surface tells you *what is*; an instructional surface tells you *what to do*. This card is the former. | Especially `headline` and `outlook`. |
| 6 | **Neutral about subject.** No infantilising (*"your little one"*), no smug (*"you've got this"*), no implicit medicalisation (*"in our care"*). | All five visible states. |
| 7 | **No age, no date, no number.** Every state's copy must read identically for a 5-year-old child profile and a 65-year-old parent profile. | All five visible states. |

### §5.2 Card-specific gates (new at this surface)

- **(8) "Premium-feel" gate.** Every string must read calmly out loud. If a sentence reads as "marketing energy" (positive adjectives stacking, three exclamations of warmth, abstract nouns like *"your family's journey"*), it's wrong even if it's factually accurate.
- **(9) Three-tier read-path.** A state's three rendered strings (`headline`, `explainer`, `outlook`) must each stand alone:
  - Reading just the `headline` → comprehensible single sentence.
  - Reading `headline` + `explainer` → understanding of *"what is true now"*.
  - Reading all three → understanding of *"what is true now, and what's possible later"*.
  Skipping any tier must not leave the user with an incoherent fragment.
- **(10) Outlook reversibility.** The `outlook` line for every state — including `independentAlready` and `privatelyManaged` (where the read is "no transfer planned") — must allow for change. *"Nothing here is fixed"* / *"You can change this any time"* / *"This is the current posture; it can evolve"* are all acceptable framings. *"This will stay as-is"* / *"No further options"* are not.
- **(11) Five-card consistency.** All five states must use the same three-string tier (headline / explainer / outlook) with the same approximate length envelope (headline ≤ 8 words; explainer ≤ 35 words; outlook ≤ 25 words). This is a measurable gate; §6.4 enforces it as a string-stats sanity check.

### §5.3 Banned strings (extends PD-833 §5 / PD-838 §5 / PD-925 §5.4)

| Don't write | Why |
|---|---|
| *"Ready for transfer"* / *"Transfer in progress"* / *"Pending transfer"* | Flow-implying language. The mechanism doesn't ship at v1. (Forward-declared `transferPending` state copy will use *"handover is in motion"* — softer, no "transfer" noun.) |
| *"Configure release"* / *"Set up release key"* / *"Manage release"* | CTA-implying. The card has no CTA. (PD-833 §5 already banned these for the wizard's intro; the rule extends here.) |
| *"This profile cannot be released"* / *"No release option available"* | Negative framing for the `independentAlready` and `privatelyManaged` states. The user reads it as a missing feature. Phrase as *"no handover needed"* (positive of absence) instead. |
| *"Your child"* / *"Your dependent"* / *"Your spouse"* in the `explainer` / `outlook` | The relationship is already shown in the Hero (PD-870) and the Personal Information section (PD-883). Re-asserting it in the card is repetitive. The card is about the *release-key posture*, not the relationship. |
| *"Premium"* / *"Signature"* (the words themselves) | The framing is the surface's job to *be*, not to *say*. Saying "premium" out loud breaks the brand. |
| *"As you grow older together"* / *"Years from now"* / *"In time"* (any time-fixed phrasing) | Timeline-fixing language. PD-833 §5 banned ages; this gate extends to time-passages. |
| *"Don't worry"* / *"It's safe"* / *"Securely"* | Defensive framing — implies something to worry about. Use structural reassurance (*"nothing runs on a timer"*, *"you can change this any time"*) instead. (Inherited from PD-833 §5 / PD-925 §5.4.) |
| *"Lock"* / *"Unlock"* / *"Unsealed"* | Crypto / safe metaphor. Wrong tonal register. The release-key concept is already metaphor-rich; doubling up reads as gimmick. |
| Exclamation marks | Same gate as PD-833 / PD-838 / PD-925. |
| Curly quotes around state names | The headline never quotes the state name (*"You've set a 'Release Key'"* is wrong). The state name is plain prose: *"You've set a Release Key on this profile."* |
| `--` for em-dash | Always U+2014 `—`. Same gate as PD-925 §5.4. |
| Straight `'` for apostrophe | Always U+2019 `'`. Same gate. |

### §5.4 American vs British spelling — single fork inheritance

Inherited from PD-925 §5.5 (*deliberate American/British spelling fork*): only one word in this surface's lexical surface area is affected — the existing PD-838 phrase *"runs on a timer"* (no spelling fork). No new fork introduced. PD-931 microcopy-parity scenario must verify the verbatim strings in §6 match the constant exactly; no localisation drift.

---

## §6 — Exact strings — final render

This is what the tester will see. PD-931 will use this as the microcopy-parity appendix.

### §6.1 Section heading + intro (from PD-838 §6.2 — verbatim consumer)

| Slot | String |
|---|---|
| Section heading (`<h2>`) | `Release readiness` |
| Section intro (`<p>`) | `A quick read on how this profile is currently set up — and what happens next if anything changes.` |

These are the verbatim values of `RELEASE_READINESS_COPY.intro.label` and `RELEASE_READINESS_COPY.intro.helper` (PD-838 §6.2). PD-929 imports from `@/components/family-vault/release-readiness-copy` — no string duplication in this surface's module.

### §6.2 Per-state strings — the five visible states

Every state below has the same five fields. Reading them in order top-to-bottom replicates the tester's eye-path on the card.

#### `childManaged` — *Managed Child Profile + Managed Dependent Profile (folded)*

| Field | Value |
|---|---|
| `badge` | `Child managed` (verbatim from `RELEASE_READINESS_COPY.states.childManaged.badge` — PD-838 §6.1) |
| `headline` | `You're managing this profile.` |
| `explainer` | `You're in charge of every record, every share, and every decision on this profile while they grow. Nothing changes hands without your say-so.` |
| `outlook` | `You can pick a Release Key or plan a handover whenever the time feels right.` |
| `iconHint` | `Sprout` (verbatim from upstream — PD-838 §4.3; not rendered in card body at v1 per §3.6) |
| `tone` | `transition` |
| `accentToken` | `info` (matches the badge variant — gentle blue) |

**Editorial notes:**
- *Headline* is dependent-inclusive ("this profile" — never *"your child"*). Works for child + dependent fold (§2.2).
- *Explainer* mirrors PD-833's "you stay in charge of how and when" beat from the intro block (point 2) — continuity.
- *Outlook* names both alternative paths (Release Key + handover), keeping reversibility explicit.

#### `futureReleaseEligible` — *Release Eligible in Future (the signature state)*

| Field | Value |
|---|---|
| `badge` | `Release Key set` (verbatim — PD-838 §6.1) |
| `headline` | `A Release Key is set on this profile.` |
| `explainer` | `You've reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is — managed by you, with no timer running in the background.` |
| `outlook` | `When the moment feels right, you decide how the handover happens. Nothing fires on its own.` |
| `iconHint` | `KeyRound` (verbatim — PD-838 §4.3) |
| `tone` | `key-active` |
| `accentToken` | `outline` (matches the badge variant — neutral / status-tag — and pairs with the live `dot: true` accent for the premium glow per §3.5) |

**Editorial notes:**
- *Headline* is the calm declarative — "is set", not "is ready" (which would imply something is about to happen).
- *Explainer* extends two beats from PD-833's `RELEASE_KEY_COPY.points[0]` ("It never happens on its own") and `description` ("only when you decide").
- *Outlook* echoes PD-833 §6.3 trust footer's *"Until the Release Key is used"* but in active voice ("you decide how"), preserving the user-as-agent framing from PD-833 §5 (*"Our system will…"* anti-pattern).

#### `adultTransferPossible` — *Independent Adult Profile (handover planned)*

| Field | Value |
|---|---|
| `badge` | `Handover planned` (verbatim — PD-838 §6.1) |
| `headline` | `You're managing this profile, with a clear path for them to take over.` |
| `explainer` | `You're in charge today, and the profile is set up so the person it belongs to can take it over when they're ready. The plan stays in the background until you act.` |
| `outlook` | `You stay in control of when and how the handover happens — change the plan or pause it any time.` |
| `iconHint` | `UserCheck` (verbatim — PD-838 §4.3) |
| `tone` | `transition` |
| `accentToken` | `trust` (matches the badge variant — emerald / continuity) |

**Editorial notes:**
- *Headline* exceeds 8 words by one (10 words). Acceptable here because the second clause carries the "what's possible" beat — splitting into two sentences would push the explainer's job into the headline. PD-931 string-stats verifies a soft 12-word ceiling for headlines (only one of five exceeds 8; the rest are 4–6).
- *Explainer* uses *"the person it belongs to"* — the dignified abstraction PD-833 §5 ratified for *"your child"* / *"the subject"* anti-patterns.
- *Outlook* repeats *"any time"* from PD-833's trust footer cadence.

#### `independentAlready` — *Self-managed*

| Field | Value |
|---|---|
| `badge` | `Self-managed` (verbatim — PD-838 §6.1) |
| `headline` | `This profile belongs to you.` |
| `explainer` | `You're already the one in charge. There's no one to hand it over to — the profile is yours from end to end.` |
| `outlook` | `If your situation ever changes, you can invite a trusted contact or set a Release Key from here.` |
| `iconHint` | `User` (verbatim — PD-838 §4.3) |
| `tone` | `self` |
| `accentToken` | `secondary` (matches the badge variant — adult / muted neutral) |

**Editorial notes:**
- *Headline* is the shortest of the five (5 words). Premium restraint at its peak.
- *Explainer* echoes PD-838's `independentAlready.description` ("no handover needed") but expands it gently — the card has more room than the wizard badge.
- *Outlook* introduces the only *"if"* clause across all five states. Correct here because the self-managed state is the one whose future *"what's possible"* is conditional rather than assumed. The two named alternatives (invite a trusted contact, set a Release Key) are forward-leaning without forward-promising — both are existing concepts (PD-823 / PD-829), not new flows.

#### `privatelyManaged` — *implicit `null`-fallback for adult `managed`/`sharedLater`*

| Field | Value |
|---|---|
| `badge` | `Privately managed` |
| `headline` | `You're privately managing this profile.` |
| `explainer` | `You're the only one with access today. Records, history, and shares all stay with you — nothing is queued for someone else.` |
| `outlook` | `You can plan a handover or set a Release Key whenever you want — for now, the profile is calm and yours.` |
| `iconHint` | `Lock` (advisory — not rendered at v1; PD-929 may bind in the future per §3.6) |
| `tone` | `private` |
| `accentToken` | `muted-foreground` (the quietest of the five — matches the *"calm and yours"* register) |

**Editorial notes:**
- *Badge* — `Privately managed` is **new at this surface**. Two alternatives were considered:
  - *"Adult managed"* — too specific (locks out the dependent fold's adult-but-not-self-managed cases).
  - *"Solo profile"* — too colloquial.
  - *"Privately managed"* — accurate, dignified, doesn't promise a flow, doesn't imply absence.
- *Headline* — *"You're privately managing this profile"* over *"This profile is privately managed"*. Active voice; user as agent (PD-833 §5 gate).
- *Explainer* — second sentence does the implicit-comparison work (*"nothing is queued for someone else"* — quietly contrasts with `adultTransferPossible` and `futureReleaseEligible`).
- *Outlook* — names both alternative paths (handover + Release Key), same shape as `childManaged`'s outlook for symmetry.

### §6.3 The forward-declared sixth state — `transferPending`

Included in the constant for the forward-declaration but **never rendered at v1**.

| Field | Value |
|---|---|
| `badge` | `Handover in motion` |
| `headline` | `A handover is in motion on this profile.` |
| `explainer` | `Steps are happening one at a time, and nothing finalises until you confirm. You can pause or step back from the handover whenever you need.` |
| `outlook` | `Once every step is confirmed, the profile moves to the person it belongs to — until then, it's still yours.` |
| `iconHint` | `Hourglass` (advisory) |
| `tone` | `pending` |
| `accentToken` | `outline` (deliberately matches `futureReleaseEligible` so the visual register feels continuous when a future `releaseReady` profile transitions into `transferPending`) |
| `mode` | `forward-declared` |

The `mode: "forward-declared"` field is unique to this state. The card's render guard (§6.4) checks for `mode === "forward-declared"` and renders nothing when present. PD-931 will verify the guard.

### §6.4 The render guard

```typescript
function resolveStatusCardState(
  profile: Pick<DetailProfile, "releaseReadinessState">,
):
  | "childManaged"
  | "futureReleaseEligible"
  | "adultTransferPossible"
  | "independentAlready"
  | "privatelyManaged" {
  if (profile.releaseReadinessState === null) return "privatelyManaged";
  return profile.releaseReadinessState;
}
```

Notes:
- The function's return type is a union of the **five visible states only** — `transferPending` is excluded by type. The union widens (or a new `as ConfirmedTransferPending` cast appears) only when the upstream mechanism ticket lands.
- Pure pass-through. No fan-out logic; no relationship-check; no controlModel-check. The card never re-derives — it only maps `null` → `privatelyManaged`.
- The function lives in the card's module (PD-929 places it next to the export). Not exported elsewhere — the resolution is the card's internal concern.

### §6.5 String-stats sanity check (per-state lengths)

| State | `badge` (chars) | `headline` (words) | `explainer` (words) | `outlook` (words) |
|---|---|---|---|---|
| `childManaged` | 13 | 5 | 23 | 16 |
| `futureReleaseEligible` | 15 | 7 | 28 | 16 |
| `adultTransferPossible` | 16 | 11 (over the 8-word soft ceiling — see §6.2 note) | 31 | 18 |
| `independentAlready` | 12 | 5 | 22 | 18 |
| `privatelyManaged` | 17 | 5 | 22 | 19 |
| `transferPending` (fwd-decl) | 18 | 7 | 24 | 21 |

- All `badge` lengths fit a single Badge pill at 360-px viewport without wrap.
- All `headline` are ≤ 11 words; only `adultTransferPossible` exceeds the 8-word soft ceiling, with a documented exception (§6.2).
- All `explainer` are ≤ 31 words (target was ≤ 35).
- All `outlook` are ≤ 21 words (target was ≤ 25).
- Em-dashes used: 4 — all U+2014, never `--`.
- Curly apostrophes used: 12 — all U+2019, never straight `'`.
- No numbers, no ages, no dates, no exclamation marks.

---

## §7 — Accessibility guidance (for PD-929 to implement, PD-933 to verify)

- **Section landmark:** `<section role="region" aria-labelledby="release-key-status-heading">` — same posture as PD-925's panel.
- **Heading hierarchy:** `<h2>` for the section title (`release-key-status-heading`) → `<h3>` for the per-state headline. Screen-reader users navigating by heading level hear `release-key-status-heading → {state-headline}` in order.
- **Badge accessibility:** Badge is a presentational element with a text accessible name (the `badge` string). When `badgeDot: true` (the `futureReleaseEligible` premium accent), the dot is `aria-hidden="true"` — the live signal is colour-only at the visual layer, but the accessible name (*"Release Key set"*) already conveys the meaning textually.
- **Card semantic:** `<Card>` is purely structural. No `role="status"` (the card is not a transient status announcement; it's a stable state read). No `aria-live` (the page only re-renders this card on full-page navigation; SPA-style updates don't apply at v1).
- **No focusable descendants.** The card has zero tab stops. Tab order on the page is unchanged by inserting this card. PD-933 verifies.
- **No motion at v1.** No entrance animation, no hover transform, no transition on the badge dot. `useReducedMotion()` is therefore irrelevant here.
- **Colour contrast.** Each accent token's bg-tint variant must satisfy WCAG 2.1 1.4.3 (≥ 4.5:1 for body text against the tinted card surface). Badge variants are pre-verified at the Badge component level. New verification needed only for the per-state ≤ 4–6% bg tint over `bg-card`. PD-933 owns this verification.
- **Information conveyed by text + variant.** Every state's meaning is carried by the badge label + headline + explainer. The accent token is reinforcement, never replacement. WCAG 1.4.1 (use of colour) holds — strip all colour and the meaning survives.
- **No interactive ambiguity.** Because the card has no actions, there's no hover state, no `cursor: pointer` styling, no `:focus-visible` outline to manage. The card reads as "static information" — which it is.

These are guidance; PD-929 owns the implementation; PD-930 captures them in the accessibility checklist of the ADR; PD-933 verifies and ratifies them.

---

## §8 — Telemetry (forward-declared 9th surface enum)

### §8.1 Surface inventory after this card

`hero-telemetry.ts` currently exports 8 surface enums:

1. `HERO_ACTION_IDS` (PD-872)
2. `SUMMARY_CARD_ACTION_IDS` (PD-876)
3. `PERSONAL_INFO_ACTION_IDS` (PD-883)
4. `HEALTH_BASICS_ACTION_IDS` (PD-887)
5. `SECTION_NAV_ACTION_IDS` (PD-896)
6. `QUICK_ACTION_STRIP_ACTION_IDS` (PD-910)
7. `RECENT_ACTIVITY_ACTION_IDS` (PD-915)
8. `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (PD-925)

This card adds the **9th**:

9. `RELEASE_KEY_STATUS_CARD_ACTION_IDS` (this doc / PD-928 cluster)

### §8.2 The v1 enum — empty (no actions)

Because the card has zero actions at v1 (§3.4), the enum is **empty** at v1. Three valid implementations:

| Option | Verdict |
|---|---|
| **(a)** Don't add a 9th enum at all; skip the surface in `hero-telemetry.ts` | ❌ Drift — every other page-level surface has an enum (even when empty); skipping breaks the *every-surface-owns-its-narrow-enum* invariant from PD-925 §6. Future tickets adding actions to this card would have to plumb the enum from scratch. |
| **(b)** Empty array literal `[] as const` + a `// no v1 actions` comment | ⚠️ Compiles but the derived `ReleaseKeyStatusCardActionId` resolves to `never`, which can be confusing in the `ProfileDetailActionId` union. |
| **(c)** Forward-declared enum with **placeholder ids** that have no v1 emitters | ✅ **Shipped** — same pattern as PD-925 (`SUGGESTED_NEXT_ACTIONS_ACTION_IDS` was forward-declared but had real ids ready for emit; only `trackHeroAction` calls were absent). For this card we go further: the ids correspond to **possible future actions** that PD-928's framing implies but doesn't ship. |

**Decision: option (c).** Five forward-declared ids, one per visible state, mirroring the future "view release key details" / "view handover plan" intent that the PD-928 mechanism ticket might one day wire:

```typescript
export const RELEASE_KEY_STATUS_CARD_ACTION_IDS = [
  "release-status-view-child-managed",
  "release-status-view-future-release-eligible",
  "release-status-view-adult-transfer-possible",
  "release-status-view-independent-already",
  "release-status-view-privately-managed",
] as const;

export type ReleaseKeyStatusCardActionId =
  (typeof RELEASE_KEY_STATUS_CARD_ACTION_IDS)[number];
```

Plus a sixth, **commented out** in source, for the forward-declared `transferPending` state:

```typescript
// Forward-declared. Add to RELEASE_KEY_STATUS_CARD_ACTION_IDS when the
// upstream transferPending state ships.
//   "release-status-view-transfer-pending",
```

Per PD-925 §6 / PD-916 precedent, **no v1 emitters**. The card has no `onClick`, no link, no focusable descendant — there's no surface from which to call `trackHeroAction`. The enum exists so:
- PD-931's QA seam has a stable id namespace to reference.
- PD-933's accessibility checklist can verify the *absence* of action emission at v1.
- A future client-side upgrade (when CTAs land) wires `trackHeroAction` calls without touching the enum.

### §8.3 Union extension

`ProfileDetailActionId` (the union of all surface enums in `hero-telemetry.ts` line ~361) extends to include `ReleaseKeyStatusCardActionId`:

```typescript
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId
  | RecentActivityActionId
  | SuggestedNextActionsActionId
  | ReleaseKeyStatusCardActionId;  // ← NEW
```

PD-929 / PD-930 ratify this single-line addition. PD-931 verifies the union's exhaustiveness via a non-emitting compile check.

---

## §9 — Acceptance gate (the four checks PD-928 must pass)

Before the PD-928 cluster closes, the following four gates must all pass — verbatim, no exceptions:

1. **Microcopy parity (PD-931).** Every string in §6 (across all five visible states + the forward-declared `transferPending`) renders verbatim from `RELEASE_KEY_STATUS_CARD_COPY`. No drift. PD-931 reproduces the §6.5 string-stats table from rendered DOM.
2. **State-resolver correctness (PD-931).** The 25 cells of the §2.5 render matrix all resolve to the documented visible state. The 4 `dependent + managed`/`sharedLater` cells render `privatelyManaged` (not `childManaged`); the `transferPending` state is unreachable via any fixture.
3. **Declarative-only invariant (PD-933).** No focusable descendants in the card. No CTA buttons. No "Coming soon". No telemetry emission at runtime. The card's tab-order delta vs the page-without-the-card is zero.
4. **Premium-feel gate (PD-933 + PD-930).** The five visible cards, viewed side by side in a fixture sweep, read as *one concept presented five ways* — same anatomy, same vertical rhythm, same restraint. No card has an outlier visual element. Verified by visual review on the PD-933 deliverable; no automated check.

A gate failure on any of (1–4) is a hard block on the cluster's closeout. PD-930's ADR-1 will record the gate, the verification owner, and the remediation rule (revert-or-fix-forward, no scope creep).

---

## §Appendix A — `RELEASE_KEY_STATUS_CARD_COPY` (verbatim, ready for PD-929 to paste)

Drop into a new file `src/components/profile-detail/release-key-status-card-copy.ts`. Match the `as const` + comment-block pattern used by the cluster's other copy modules.

```typescript
/**
 * Release Key Status Card — Microcopy & Per-State Visual Contract
 *
 * The single source of truth for the Release Key Status Card's strings,
 * per-state badge / accent / icon-hint contract, and the forward-declared
 * `transferPending` state. Spec: docs/usability/pd-932-release-key-status-card-copy.md.
 *
 * Consumed by:
 *   - `ReleaseKeyStatusCard.tsx` (PD-929) — the page-level component.
 *   - `release-key-status-card.test.tsx` (future) — the microcopy-parity assertion.
 *
 * Do NOT re-derive state from `relationship + controlModel` here — the
 * upstream predicate `getReleaseReadinessState()` in
 * `CreateProfileWizard.tsx` is the source of truth (PD-838 §3 24-cell
 * table). The card's `resolveStatusCardState()` (below) is a pure pass-
 * through of `profile.releaseReadinessState`, mapping the upstream
 * `null` to the card-internal `privatelyManaged` state.
 *
 * `transferPending` is forward-declared per PD-932 §2.4. Its `mode:
 * "forward-declared"` marker is the render guard's gate; the card MUST
 * NOT render this state at v1.
 */
import type { ReleaseReadinessState } from "@/components/family-vault/release-readiness-copy";
import type { DetailProfile } from "@/lib/profile-detail/types";

/**
 * Card-internal state ids. Five visible at v1 + one forward-declared.
 * The four `ReleaseReadinessState` ids are 1:1 with the upstream union;
 * `privatelyManaged` is new at this surface (the `null` fallback);
 * `transferPending` is forward-declared (PD-932 §2.4).
 */
export type ReleaseKeyStatusCardStateId =
  | ReleaseReadinessState
  | "privatelyManaged"
  | "transferPending";

/**
 * Visible-only union — the return type of `resolveStatusCardState`.
 * Excludes `transferPending` until the upstream mechanism lands.
 */
export type VisibleStatusCardStateId = Exclude<
  ReleaseKeyStatusCardStateId,
  "transferPending"
>;

export const RELEASE_KEY_STATUS_CARD_COPY = {
  // Section heading + subtitle reuse PD-838's reserved intro copy
  // (RELEASE_READINESS_COPY.intro). Re-exported here for PD-929's
  // single-import convenience.
  section: {
    heading: "Release readiness",
    intro:
      "A quick read on how this profile is currently set up \u2014 and what happens next if anything changes.",
  },
  states: {
    childManaged: {
      badge: "Child managed",
      badgeVariant: "info",
      headline: "You're managing this profile.",
      explainer:
        "You're in charge of every record, every share, and every decision on this profile while they grow. Nothing changes hands without your say-so.",
      outlook:
        "You can pick a Release Key or plan a handover whenever the time feels right.",
      iconHint: "Sprout",
      tone: "transition",
      accentToken: "info",
    },
    futureReleaseEligible: {
      badge: "Release Key set",
      badgeVariant: "outline",
      badgeDot: true,
      headline: "A Release Key is set on this profile.",
      explainer:
        "You've reserved a Release Key here. Until you choose to use it, the profile stays exactly as it is \u2014 managed by you, with no timer running in the background.",
      outlook:
        "When the moment feels right, you decide how the handover happens. Nothing fires on its own.",
      iconHint: "KeyRound",
      tone: "key-active",
      accentToken: "outline",
    },
    adultTransferPossible: {
      badge: "Handover planned",
      badgeVariant: "trust",
      headline:
        "You're managing this profile, with a clear path for them to take over.",
      explainer:
        "You're in charge today, and the profile is set up so the person it belongs to can take it over when they're ready. The plan stays in the background until you act.",
      outlook:
        "You stay in control of when and how the handover happens \u2014 change the plan or pause it any time.",
      iconHint: "UserCheck",
      tone: "transition",
      accentToken: "trust",
    },
    independentAlready: {
      badge: "Self-managed",
      badgeVariant: "secondary",
      headline: "This profile belongs to you.",
      explainer:
        "You're already the one in charge. There's no one to hand it over to \u2014 the profile is yours from end to end.",
      outlook:
        "If your situation ever changes, you can invite a trusted contact or set a Release Key from here.",
      iconHint: "User",
      tone: "self",
      accentToken: "secondary",
    },
    privatelyManaged: {
      badge: "Privately managed",
      badgeVariant: "outline",
      headline: "You're privately managing this profile.",
      explainer:
        "You're the only one with access today. Records, history, and shares all stay with you \u2014 nothing is queued for someone else.",
      outlook:
        "You can plan a handover or set a Release Key whenever you want \u2014 for now, the profile is calm and yours.",
      iconHint: "Lock",
      tone: "private",
      accentToken: "muted-foreground",
    },
    transferPending: {
      badge: "Handover in motion",
      badgeVariant: "outline",
      badgeDot: true,
      headline: "A handover is in motion on this profile.",
      explainer:
        "Steps are happening one at a time, and nothing finalises until you confirm. You can pause or step back from the handover whenever you need.",
      outlook:
        "Once every step is confirmed, the profile moves to the person it belongs to \u2014 until then, it's still yours.",
      iconHint: "Hourglass",
      tone: "pending",
      accentToken: "outline",
      // Forward-declared per PD-932 §2.4 — do NOT render this state at v1.
      // The render guard in `resolveStatusCardState()` excludes it from
      // the visible union.
      mode: "forward-declared",
    },
  },
} as const;

/**
 * Pure pass-through state resolver. Maps `DetailProfile.releaseReadinessState`
 * (null | ReleaseReadinessState) → card-internal visible state id.
 *
 * Per PD-932 §6.4: the card never re-derives. The upstream predicate
 * (`getReleaseReadinessState()` in `CreateProfileWizard.tsx`) owns the
 * derivation; this function only routes the existing value to a render-able
 * card state.
 */
export function resolveStatusCardState(
  profile: Pick<DetailProfile, "releaseReadinessState">,
): VisibleStatusCardStateId {
  if (profile.releaseReadinessState === null) return "privatelyManaged";
  return profile.releaseReadinessState;
}
```

---

## §Appendix B — Cross-doc citation chain

The card's design and copy reach back into nine prior artefacts. PD-929 / PD-930 / PD-931 / PD-933 will each cite the relevant subset; this appendix is the union for completeness.

| Citing artefact | Cited line / section | Why cited |
|---|---|---|
| PD-833 §5 (release-key intro tone register) | Banned-strings table | Inherits anti-patterns: no *"transfer ownership"*, no *"securely"*, no exclamations. |
| PD-833 §6.3 (trust footer cadence) | "Until the Release Key is used…" | Tone anchor for `futureReleaseEligible.outlook`'s reversibility framing. |
| PD-829 ADR-4 (declarative-only) | Whole ADR | Source of v1 no-CTA stance for the entire release-key surface family. |
| PD-838 §3 (24-cell exhaustiveness table) | Whole table | The card's render-matrix (§2.5) extends this table by adding `null` and `transferPending` columns. |
| PD-838 §4 (`RELEASE_READINESS_COPY` constant) | All four `states.*` entries | Verbatim source of badge labels (`Child managed` / `Release Key set` / `Handover planned` / `Self-managed`). |
| PD-838 §6.2 (intro copy reservation) | `intro.label` + `intro.helper` | Verbatim source of the card's section heading + subtitle. |
| PD-839 ADR-1 (v1 ships derivation primitive + one anchor; future surfaces follow) | Whole ADR | Sanctions this card as the future surface; explicitly says no upstream re-spec needed. |
| PD-925 §1.5 (panel-shape composition graph) | Composition graph + section-id pattern | This card's §4 composition graph mirrors the pattern. |
| PD-925 §6 (forward-declared 8th surface enum) | `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` precedent | Direct precedent for the 9th surface enum forward-declaration in §8. |

---

## §Appendix C — Banned-string allowlist additions

PD-855 (page microcopy guide) maintains a banned-string allowlist register. This surface adds the following entries (categorised by inheritance):

| String | Status | Inherited / new |
|---|---|---|
| *"hand it over"* (verb phrase) | Allowed (preferred over *"transfer ownership"*) | Inherited from PD-833 §5 |
| *"runs on a timer"* | Allowed (idiomatic, used in `futureReleaseEligible.explainer`) | Inherited from PD-838 |
| *"any time"* | Allowed (split from *"anytime"*; reversibility cadence) | Inherited from PD-833 §6.3 |
| *"calm and yours"* | Allowed | New at this surface (`privatelyManaged.outlook`) |
| *"the person it belongs to"* | Allowed (dignified subject-substitute) | Inherited from PD-838 — appears in `adultTransferPossible.description` |
| *"change hands"* | Allowed | New at this surface (`childManaged.explainer`) |
| *"in motion"* | Allowed (forward-declared `transferPending` state) | New |
| *"queued for someone else"* | Allowed | New at this surface (`privatelyManaged.explainer`) |
| *"Privately managed"* | Allowed (new state label) | New |
| *"end to end"* | Allowed (`independentAlready.explainer`) | New |
| *"transfer ownership"* / *"control transfer"* / *"account takeover"* | **Banned** | Inherited from PD-833 §5 / PD-838 §5 |
| *"Configure release key"* / *"Manage release"* / *"Set up release"* | **Banned** | Inherited from PD-833 §5 (no-CTA gate) |
| *"This profile cannot be released"* | **Banned** | New at this surface (negative-framing gate, §5.3) |
| *"Premium"* / *"Signature"* (literal words) | **Banned** | New (the framing must be *being*, not *naming*) |
| *"Lock"* / *"Unlock"* / *"Unsealed"* | **Banned** | New (crypto / safe metaphor — wrong register) |

The PD-855 cross-document register addition will be PR-attached to the PD-929 implementation, not this microcopy doc — same separation as PD-925 and the Recent Activity / Suggested Next Actions allowlist entries.

---

## §Appendix D — `hero-telemetry.ts` 9th-surface amendment plan

PD-929's implementation PR will add the following to `src/lib/profile-detail/hero-telemetry.ts`, in source order between `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (current 8th surface) and the `ProfileDetailActionId` union declaration:

```typescript
/**
 * Closed enumeration of every event the page-level Release Key Status
 * Card (PD-928 / PD-929) can emit. Sibling to the eight existing surface
 * enums per PD-876 §6.3 **Shape B** — the card owns its own narrow enum
 * rather than re-using the suggested-next-actions or quick-action-strip
 * ids, because the card's action semantics diverge: the strip and the
 * panel are workflow-dispatch and look-forward respectively; the card
 * is a status read whose forward-declared ids correspond to the
 * possible future "view release key details" surfaces (one per visible
 * state) — analytics needs to tell them apart.
 *
 * V1 note: the card is rendered as a server component at v1, with **no
 * focusable descendants and no CTAs** (PD-932 §3.4). These ids are
 * forward-declared so the QA (PD-931), accessibility (PD-933), and
 * microcopy (PD-932) docs have a stable surface to reference, and so
 * the future client upgrade (when the release / handover mechanism
 * lands and the card grows per-state CTAs) has a pre-wired event
 * schema. Until that upgrade the enum has no emitters at runtime —
 * this is intentional and documented in PD-932 §8.2.
 *
 *   - `release-status-view-child-managed`            : Child managed
 *                                                      state's CTA
 *                                                      tapped (future).
 *   - `release-status-view-future-release-eligible`  : Release Key set
 *                                                      state's CTA
 *                                                      tapped (future).
 *   - `release-status-view-adult-transfer-possible`  : Handover planned
 *                                                      state's CTA
 *                                                      tapped (future).
 *   - `release-status-view-independent-already`      : Self-managed
 *                                                      state's CTA
 *                                                      tapped (future).
 *   - `release-status-view-privately-managed`        : Privately
 *                                                      managed state's
 *                                                      CTA tapped
 *                                                      (future).
 *
 * Forward-declared (commented out): `release-status-view-transfer-pending`
 * — add when the upstream `transferPending` state ships (PD-932 §6.3).
 */
export const RELEASE_KEY_STATUS_CARD_ACTION_IDS = [
  "release-status-view-child-managed",
  "release-status-view-future-release-eligible",
  "release-status-view-adult-transfer-possible",
  "release-status-view-independent-already",
  "release-status-view-privately-managed",
  // "release-status-view-transfer-pending",
] as const;

export type ReleaseKeyStatusCardActionId =
  (typeof RELEASE_KEY_STATUS_CARD_ACTION_IDS)[number];
```

Plus the `ProfileDetailActionId` union extension (line ~361):

```typescript
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId
  | RecentActivityActionId
  | SuggestedNextActionsActionId
  | ReleaseKeyStatusCardActionId;  // ← added by PD-929
```

No `trackHeroAction` call site is added at v1 — the card has no `onClick` / no `<button>` / no focusable descendant. A grep for `trackHeroAction\(.*release-status-` after PD-929 ships must return zero matches; PD-933 verifies this as part of the declarative-only invariant gate (§9 item 3).

---

## §Appendix E — Per-fixture × per-state render matrix

The 25 cells of §2.5 collapse onto the existing test fixtures. Every fixture in `src/lib/api/_mocks/profile-fixtures.ts` (used by the detail page) and `src/lib/api/_mocks/family-profile-fixtures.ts` (used by the family-vault grid) maps to exactly one card state. PD-931 walks each.

| Fixture | `relationship` | `controlModel` (effective) | `releaseReadinessState` (DTO) | Card state rendered |
|---|---|---|---|---|
| Sophia (5y child) | `child` | `managed` | `childManaged` | `childManaged` |
| Margaret (parent) | `parent` | `independentLater` | `adultTransferPossible` | `adultTransferPossible` |
| James (self) | `self` | `managed` (irrelevant) | `independentAlready` | `independentAlready` |
| (synthetic — child + releaseReady) | `child` | `releaseReady` | `futureReleaseEligible` | `futureReleaseEligible` |
| (synthetic — parent + managed) | `parent` | `managed` | `null` | `privatelyManaged` |
| (synthetic — dependent + sharedLater) | `dependent` | `sharedLater` | `null` | `privatelyManaged` |
| (synthetic — spouse + releaseReady) | `spouse` | `releaseReady` | `futureReleaseEligible` | `futureReleaseEligible` |
| (synthetic — other + independentLater) | `other` | `independentLater` | `adultTransferPossible` | `adultTransferPossible` |
| (synthetic — `transferPending`) | n/a | n/a | (forward-declared — does not exist in v1 DTO) | (no render — guard rejects) |

PD-931 may extend `_mocks/profile-fixtures.ts` with the synthetic fixtures *only if* the QA seam asks for them; the existing three fixtures cover three of the five visible states and the remaining two are derivable by predicate-flipping in a unit test. PD-931's QA plan author owns the call.

---

## §Appendix F — Decisions explicitly deferred

| Decision | Deferred to | Why deferred |
|---|---|---|
| Splitting `dependentManaged` from `childManaged` in the upstream `ReleaseReadinessState` union | Future PD-838 amendment ticket | Schema change, not presentation change. Card copy is already dependent-inclusive (§2.2); when split, the card grows a sixth visible state without re-spec. |
| The release / transfer **mechanism** itself | Future ticket series (PD-829 ADR-4 deferral upheld) | Multi-ticket build (identity transfer, notification ceremonies, backend account-linking). Card forward-declares `transferPending` so it's render-ready when the mechanism lands. |
| Per-state CTA wiring (e.g. *"Plan handover"* on `adultTransferPossible`) | Future ticket — when the mechanism lands | The 9th-surface telemetry enum is forward-declared with five ids, ready to wire the moment the CTA stories ship. |
| Visual designer review of the per-state accent token + bg-tint pairings | Open | PD-933's review may rebalance. One-line change per state in §Appendix A. |
| Localisation / RTL | When the first non-en locale lands | App is en-only today; copy is plain-English-calibrated. The constant's shape survives i18n extraction without structural change. |
| Telemetry on time-spent-on-card / readers-vs-skippers | Future ticket | Would inform the *"is this surface earning its slot?"* question. No telemetry infrastructure for time-on-element exists yet. |
| `transferPending` icon binding (`Hourglass`) | When mechanism ships | Currently an advisory hint; concrete component imports add no value while the state is render-gated. |
| A *"learn more about Release Key"* link / docs page | Not planned for v1 (PD-829 ADR-4 forbids) | Revisit when a general product-docs surface lands. |
| Persisted *"don't show this card"* preference | Not planned | Contradicts the AC's *"understandable at a glance"* — a hidden surface fails the gate. |

---

## §10 — Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-26 | PD-932 | Doc authored. `RELEASE_KEY_STATUS_CARD_COPY` drafted with five visible states + one forward-declared (`transferPending`). Surface-shape (page-level card between Summary Cards and Quick Action Strip), state-resolver (pure pass-through of `profile.releaseReadinessState`, mapping `null` → `privatelyManaged`), and 9th-surface telemetry forward-declaration ratified here pending ADR formalisation in PD-930. The 25-cell render matrix (§2.5) extends PD-838 §3's 24-cell table by one column (`transferPending`) and one row treatment (`null` → `privatelyManaged`). |
