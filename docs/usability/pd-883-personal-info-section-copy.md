# PD-883 — Personal Information Section: Microcopy & Guidance

> **Parent story:** [PD-880 — Task 9.4 — Build Personal Information Section](https://glonextech.atlassian.net/browse/PD-880) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-883 — Write Microcopy and Guidance for Personal Information Section](https://glonextech.atlassian.net/browse/PD-883). Spec authored first per the convention established by PD-870 (hero) and PD-876 (cards row). Companion subtasks: PD-882 (UI implementation), PD-881 (cross-device QA), PD-884 (implementation reference).
>
> **Spec sources cited inline:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. Owns the section-registry pattern (ADR-3) the Personal Information section is registered against, the `<h2>` per-section heading contract (ADR-6), and the v1 seed list of four sections.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the `getProfileById` → `toDetailProfile` data path that produces the `profile` prop the section consumes; the section-registry stub `Component: SectionStub` that PD-882 replaces with the real implementation.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns the `interpolate(template, vars)` helper, the declarative-stub philosophy (no `Coming soon`, no toasts), the placeholder-pattern atoms (em-dash sentinel, `Not yet recorded` and `Not yet tracked` micro-line conventions), and the `formatBornDate(dob)` formatter the Personal Information section reuses verbatim for the Date of birth row.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the three-state pattern (Live / Live-zero / Placeholder) the Personal Information section adapts at field level, the single-shared-stub-slot rule (PD-876 §5.3) the optional-identifiers placeholder reuses scoped to this section, and the Shape-B telemetry-extension pattern (PD-876 §6.3) this spec adopts for the new `view-identifiers-stub` event id.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](../architecture/pd-874-profile-hero-implementation.md) — the **hero implementation reference**. Owns the testing-seam contracts for `formatBornDate` and `interpolate` the section will consume.
> - [`docs/architecture/pd-878-profile-summary-cards-implementation.md`](../architecture/pd-878-profile-summary-cards-implementation.md) — the **cards row implementation reference**. Owns the `trackHeroAction(action, context)` widened seam (`ProfileDetailActionId` union) the section's telemetry id slots into, and the inline-ADR pattern PD-884 will mirror.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **tone gates** ratified for the wider profile-detail product surface. Inherited verbatim by §4 below.
>
> **Reading order.** First-time author on this surface should read **PD-867 → PD-870 → PD-876 → PD-883 → the file you are about to edit**. PD-867 explains *what the route looks like and where the section slots in*; PD-870 explains *the placeholder atoms + tone gates*; PD-876 explains *the multi-state field/card pattern + the single-slot stub rule*; PD-883 (this doc) tells you *exactly which strings render where, what every empty state looks like, and what telemetry fires when*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & guidance spec (this doc) | In progress | [PD-883](https://glonextech.atlassian.net/browse/PD-883) | — |
| UI implementation (the section component, the field-row primitives, copy module, page-level wiring via section registry) | Not started | [PD-882](https://glonextech.atlassian.net/browse/PD-882) | §1 — Surface shape · §2 — Per-field spec · §3 — Empty-state pattern · §5 — Interaction surface · §6 — Telemetry contract · Appendix A — verbatim copy table |
| Cross-device test plan | Not started | [PD-881](https://glonextech.atlassian.net/browse/PD-881) | §7 — Acceptance gate · Appendix B — per-field × per-state matrix · Appendix C — telemetry event reference |
| Implementation reference doc | Not started | [PD-884](https://glonextech.atlassian.net/browse/PD-884) | (consumes everything below as the spec source) |

---

## §1 — Surface shape

The story's AC ("personal data section is clean and readable") leaves the surface shape to the spec. Three options were considered. Recommendation drives PD-882's component design.

### §1.1 Options considered

#### Option A — Single `<Card>` with a vertical field stack (`<dl>`-driven)

A single `<Card><CardContent>` containing a `<dl>` (description list) where each field is a `<div>` carrying a `<dt>` (label) and a `<dd>` (value), stacked vertically with `gap-sm` between rows.

```
┌─────────────────────────────────────────┐
│  ┌───────────────────────────────────┐  │
│  │ NAME                              │  │   ← <dt>
│  │ Sophia Williams                   │  │   ← <dd>
│  │                                   │  │
│  │ DATE OF BIRTH                     │  │
│  │ March 12, 2018 (8 years)          │  │
│  │                                   │  │
│  │ GENDER                            │  │
│  │ Female                            │  │
│  │                                   │  │
│  │ RELATIONSHIP                      │  │
│  │ Daughter                          │  │
│  │                                   │  │
│  │ OPTIONAL IDENTIFIERS              │  │
│  │ —                                 │  │   ← em-dash sentinel
│  │ Not yet tracked                   │  │   ← micro-line
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

**Pros:**
- Reads top-to-bottom on every viewport — no horizontal eye-jumping at small widths.
- `<dl>` is the semantically correct landmark for label/value pairs; screen readers announce "Name, Sophia Williams" as a single unit.
- Matches the existing `SectionStub` slot's geometry; no shell coordination needed.
- AC ("clean and readable") is best satisfied by a single visual rhythm.

**Cons:**
- Tall on mobile (5 rows × ~60-80 px each ≈ 300-400 px section height). Still scrollable but contributes to overall page length.
- Doesn't use horizontal screen real-estate at desktop — the right half of the card is blank.

#### Option B — Single `<Card>` with a 2-column responsive grid at desktop

Same fields, but at `lg:` breakpoints two `<dt>/<dd>` pairs per row instead of one.

**Pros:**
- Halves the section's vertical footprint at desktop.
- Visually denser — feels closer to a "card" than a "list".

**Cons:**
- The DOM order vs visual order can decouple at desktop (Name + DOB on row 1, Gender + Relationship on row 2 — but on a screen reader the announcement order is still DOM order). Users with a 2-col mental model and a screen reader hear something other than what they see.
- Optional identifiers (the placeholder row) doesn't fit a 2-col grid cleanly — it would either span both columns (visually dominant for a placeholder) or sit alone in the leftmost column (visually orphaned).
- Adds breakpoint testing surface area to PD-881 for marginal density gain.

#### Option C — Two `<Card>`s: an identity card (Name, DOB, Gender, Relationship) + a separate Optional identifiers placeholder card

Splits the section into two cards inside a vertical stack.

**Pros:**
- Visually segregates "data we have" from "data we don't have yet" — no risk of the placeholder row reading as a fifth equal-weight field.

**Cons:**
- Two cards inside one section landmark conflict with the section-registry's "one section, one card" implicit contract (PD-867 §1.5; reinforced by `SectionStub`'s single-`<Card>` shape).
- The label "Optional identifiers" suggests an *attribute set*, not a *category* — splitting it into its own card overweights it.
- Adds an extra `<h3>` (or makes the inner card unlabelled) — more landmark complexity for QA to verify.
- Doesn't generalise: when Health Basics, Contact, etc. land in PART 2, will every section need its own "split for placeholders" rule?

### §1.2 Selected — **Option A** (single card, vertical `<dl>` stack)

**Rationale:**
- Optimises the AC's "clean and readable" promise across every viewport without breakpoint-specific behaviour.
- Reuses the existing `<Card>` primitive idiomatically (one `<Card>` per section is the established pattern; PD-867's `SectionStub` ratifies it).
- `<dl>` provides accessible semantics for free — no extra ARIA needed for label/value association.
- Generalises naturally to PART 2's other section bodies (Health Basics will face the same field-list problem).
- Vertical density is acceptable for v1: the section sits below the cards row and above three other sections; users naturally scroll past it the moment they're past the identity / DOB they were checking for. The cards row already provides the at-a-glance summary.

### §1.3 Composition graph

```
<section> (registered via registry, rendered by page.tsx)
  ↳ <h2>Personal information</h2>             ← rendered by page.tsx, NOT the section
  ↳ <p>Identity, contact details, …</p>      ← description, also rendered by page.tsx
  ↳ <PersonalInformationSection profile={…} />
       ↳ <Card>
            ↳ <CardContent>
                 ↳ <dl> (the field stack)
                      ↳ <FieldRow label="Name"             value="Sophia Williams" />
                      ↳ <FieldRow label="Date of birth"    value="March 12, 2018 (8 years)" />
                      ↳ <FieldRow label="Gender"           value="Female" />
                      ↳ <FieldRow label="Relationship"     value="Daughter" />
                      ↳ <PlaceholderFieldRow label="Optional identifiers"
                                              value="—"
                                              microLine="Not yet tracked"
                                              onTap={…} />
                 ↳ <div role="status">{stubMessage}</div>   ← shared single slot, only when active
```

`page.tsx` already renders the section's `<h2>` + `<p>description>` outside the section component (per the existing fragment in `src/app/(protected)/family-vault/[profileId]/page.tsx`). The section component contributes only the `<Card>` body. **No changes to `page.tsx` other than swapping `Component: SectionStub` for `Component: PersonalInformationSection` in the registry.**

---

## §2 — Per-field spec

One subsection per field. Each defines: the source (which `DetailProfile` field), the display rule, the empty-state, and any defensive guards.

### §2.1 Name

**Source:** `profile.firstName` (always present per `ProfileDtoSchema` — `z.string().min(1)`) + `profile.lastName` (optional per `z.string().nullable()` → mapped to `string | undefined`).

**Display rule:**
- When `lastName` present → `${firstName} ${lastName}` (single space separator).
- When `lastName` absent (or empty) → `firstName` alone.
- When `nickname` present (already on `DetailProfile` per PD-865) → suffix in parentheses: `Robert Williams ("Bob")` or `Sophia ("Soph")`. Quotes are smart-quote curly: `"…"` (U+201C / U+201D), not straight ASCII.
- Newly-created profile (synthesizer renders `firstName: "Newly created profile"`, `lastName: null`, `nickname: null`) → renders the literal `"Newly created profile"` as the value. Do not special-case — the hero's "Just created" pill + newly-created note already carry the editorial framing.

**Empty-state:** Name has no empty-state at v1. The DTO guarantees `first_name` is non-empty; if it ever were empty (defensive), render the em-dash sentinel `—` with the micro-line `Not yet recorded`.

**Label:** `Name` (sentence case, no terminal punctuation).

**Telemetry:** None. Name is a read-only display field.

### §2.2 Date of birth

**Source:** `profile.dob` (optional ISO-8601 date string per PD-871).

**Display rule:**
- When `dob` present + parseable + not future-dated → `formatBornDate(dob)` (returns `Born YYYY` for year-only fallback or `Born Month D, YYYY` for full dates). The `Born ` prefix is part of the formatter's output; PD-870 §3.3 ratifies this.
- **However**, in the Personal Information section the value reads better as the absolute date *without* the `Born ` prefix — that prefix only made sense in the hero where space was tight and the field was an inline atom. The Personal Info section displays DOB with full label + value, so `Born ` becomes redundant.
- **Decision:** introduce a sibling formatter `formatDobAbsolute(dob)` in `src/components/profile-detail/format.ts` (or as a thin wrapper inside the section component) that calls the same `Intl.DateTimeFormat('en-US', { year, month, day, timeZone: 'UTC' })` pipeline as `formatBornDate` but **omits the `Born ` prefix**. Returns `March 12, 2018` (not `Born March 12, 2018`).
- When `profile.age` is also present, suffix the age in parentheses: `March 12, 2018 (8 years)`. Reuse `formatAge(age)` from PD-871 (returns `8 years`, `Less than 1 year`, etc.). The age suffix is parenthetical, lowercase preposition — no `at` or `aged` framing.
- When `age === 0` → `formatAge` already returns `Less than 1 year` (PD-871 §3.3 under-1-year edge); the suffix becomes `(Less than 1 year)`. Not `(0 years)`.

**Empty-state:** When `dob` absent / unparseable / future-dated → em-dash sentinel `—` with the micro-line `Not yet recorded`.

**Year-only fallback:** When the source is `2018` (no month/day) → `formatBornDate`'s year-only branch already returns `Born 2018`; the new `formatDobAbsolute` should symmetrically return `2018` (just the year). Document the year-only edge in PD-882's component JSDoc.

**Label:** `Date of birth` (sentence case, no abbreviation — `DOB` is a developer term, not a user-facing one).

**Telemetry:** None at v1 (read-only display).

### §2.3 Gender

**Source:** **Not on the schema today.** Decision-point ratified by this spec:

> **Extend the DTO + domain + mapper + fixtures** to add `gender` as a nullable enum field. Mirrors what PD-871 did for `age` + `dob`. The alternative (treat as placeholder-only at v1) defers a real-data field unnecessarily — the data exists on the backend, just hasn't been wired to the wire contract yet. Wiring it in PD-882 is one zod field + one mapper line + one type-property addition + a fixture-mix update.

**Schema additions ratified by this spec (handled in PD-882):**

```ts
// src/lib/dto/profile.ts
export const GenderDtoSchema = z.enum([
  "female",
  "male",
  "non_binary",
  "prefer_not_to_say",
]);
export type GenderDto = z.infer<typeof GenderDtoSchema>;

// inside ProfileDtoSchema:
gender: GenderDtoSchema.nullable(),
```

```ts
// src/lib/profile-detail/types.ts
export type Gender = "female" | "male" | "non-binary" | "prefer-not-to-say";

// inside DetailProfile:
gender?: Gender;
```

```ts
// src/lib/mappers/profile.ts (inside toDetailProfile)
gender: dto.gender
  ? (dto.gender.replace(/_/g, "-") as Gender)
  : undefined,
```

The wire keeps idiomatic snake_case (`non_binary`, `prefer_not_to_say`); the domain bridges to kebab-case (`non-binary`, `prefer-not-to-say`) — same convention `ProfileType` already follows (`care_managed` → `care-managed`).

**Display rule:**
- `female` → `Female`
- `male` → `Male`
- `non-binary` → `Non-binary`
- `prefer-not-to-say` → `Prefer not to say`

The display strings live in `PERSONAL_INFO_COPY.gender` (Appendix A). Never derive the display string from the enum at render time via casing tricks (`charAt(0).toUpperCase()` etc.) — always look up via the copy map, so editorial control of capitalisation, hyphenation, and any future locale-aware variants stays in one place.

**Empty-state:** When `gender === undefined` → em-dash sentinel `—` with the micro-line `Not recorded`.

**Note on micro-line wording:** Gender uses `Not recorded` (no "yet"), not `Not yet recorded`. The implication in `Not yet recorded` is that the user is expected to add this; for gender that framing is presumptuous. `Not recorded` is purely descriptive.

**Label:** `Gender` (sentence case, no terminal punctuation).

**Telemetry:** None at v1 (read-only display).

**Fixture seeding** (PD-882 will land this):
- `self` → `null` (the primary account intentionally minimal)
- `sophia` → `female`
- `james` → `male`
- `margaret` → `female`
- `baby-liam` → `male`
- `uncle-robert` → `male`
- `son-ethan` → `male`
- Synthesised → `null` (no value to synthesise)

That's 6 of 8 fixture shapes covering `female`, `male`, and `null`. `non-binary` and `prefer-not-to-say` need at least one fixture each so PD-881 can verify the display string mapping. PD-882 will edit Sophia or Margaret to surface `non-binary` (and add an 8th fixture for `prefer-not-to-say`, OR re-seed Uncle Robert).

### §2.4 Relationship

**Source:** `profile.relationship` (always present per `ProfileDtoSchema` — `z.string().min(1)`). Free-text string set by the wizard / backend.

**Display rule:** Render `profile.relationship` verbatim. Already sentence-case on every existing fixture (`Daughter`, `Son`, `Spouse`, `Mother`, `Uncle`, `Primary account`, `Pending details`). PD-882 must not transform the casing — the source is treated as authoritative.

**Empty-state:** Same defensive policy as Name. The DTO guarantees `relationship` is non-empty; if it ever were empty (defensive), render `—` with `Not yet recorded`.

**Newly-created handling:** The synthesizer renders `relationship: "Pending details"`. Render the literal `"Pending details"` as the value. The hero's "Just created" pill + newly-created note already carry the editorial framing; the section does not double-down with another note.

**Label:** `Relationship` (sentence case, no terminal punctuation).

**Telemetry:** None.

### §2.5 Optional identifiers

**Source:** **Placeholder-only at v1.** No backing field. The story's wording ("optional identifiers placeholder") explicitly scopes this row as a placeholder; v1 does not attempt to model what an "optional identifier" is (medical record number? insurance ID? government ID? all three?) — that's deferred to a future ticket once product has a definitive list.

**Display rule:**
- Value: em-dash sentinel `—` (U+2014).
- Micro-line: `Not yet tracked`.
- ARIA label: `Optional identifiers for {firstName} — not yet tracked`.

**Empty-state:** Not applicable — the field is *always* in the placeholder state at v1. There is no "live" branch to fall through from.

**Tap interaction:** This is the section's only interactive element at v1. On tap, render the inline declarative-stub message:

> Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.

(The string is parameterised — `{firstName}` substitutes the profile's first name; for the synthesiser the substitution becomes `Newly created profile`'s identifiers, which reads acceptably as the editorial framing for that destination.)

The message uses the **same single-slot mechanics as PD-876 §5.3**, scoped to this section:
- Tapping the placeholder row reveals a `<div role="status">` immediately below the `<dl>` with the message above.
- The message auto-dismisses after 6 seconds (consistent with the cards row's `STUB_MESSAGE_DURATION_MS`).
- Re-tapping the placeholder row resets the timer to a fresh 6 seconds.
- Unmounting the section (e.g. user navigates away) clears the timer via the `useEffect` cleanup path.
- Only ONE row in this section is interactive (no other field has a stub); the slot's single-slot rule is therefore trivially satisfied.

**Label:** `Optional identifiers` (sentence case, no terminal punctuation).

**Telemetry:** Single new event id `view-identifiers-stub`. See §6 below.

### §2.6 Field render order (DOM order)

Top to bottom inside the `<dl>`:

1. Name
2. Date of birth
3. Gender
4. Relationship
5. Optional identifiers (placeholder, last)

Rationale:
- **Name first** — most semantically important; matches identity-card precedent (the hero's `<h1>` is also the name).
- **Date of birth + Gender + Relationship** — demographic core, sequenced in the order the wizard's Health Basics step (PD-708 / PD-806) collects them so the page reads as a verification of what the user just entered.
- **Optional identifiers last** — placeholder rows always go to the bottom of a card so the live data isn't visually buried.

---

## §3 — Empty-state pattern

Adapts PD-876's three-card-state pattern (Live / Live-zero / Placeholder) to the field level. Three optionality regimes apply across the five fields:

### §3.1 Regime A — Required fields (always Live)

**Fields:** Name, Relationship.

**Rule:** Always renders the real value. Defensive em-dash + `Not yet recorded` micro-line is reserved for a DTO-validation breach (which Zod's `.min(1)` should prevent at the boundary). PD-881 should sweep for accidental empty-string values to confirm the defensive branch is unreachable in practice.

**Visual treatment:** Default chrome — `<dt>` muted-foreground uppercase tracking, `<dd>` foreground bold.

### §3.2 Regime B — Optional fields with data possible (Live OR empty)

**Fields:** Date of birth, Gender.

**Rule:**
- When the source field is present and parseable → render the formatted value with default chrome.
- When absent → render em-dash sentinel `—` with the per-field micro-line. DOB uses `Not yet recorded`; Gender uses `Not recorded` (per §2.3's wording rationale).

**Visual treatment:**
- Live: default chrome.
- Empty: em-dash value uses muted-foreground (same as the cards row's placeholder cards); micro-line uses `text-foreground-secondary` at small size.

### §3.3 Regime C — Placeholder-only fields (always Placeholder)

**Fields:** Optional identifiers.

**Rule:** Always renders em-dash + `Not yet tracked` + tap-stub message. There is no "live" branch.

**Visual treatment:** Same as Regime B's empty branch (muted-foreground value, secondary-foreground micro-line). The row is interactive (tap reveals the stub message); the visual chrome should not change pre/post-tap (no hover-darken, no focus background swap) — only the inline `<div role="status">` below the `<dl>` toggles.

### §3.4 Banned empty-state values

The em-dash `—` (U+2014) is the **only** acceptable placeholder value. Banned alternatives PD-881 must sweep for:
- ASCII double-hyphen `--`
- ASCII single hyphen `-` (or any hyphen-minus that isn't U+2014)
- `?`
- `N/A`
- Empty string
- Literal `null` or `undefined`
- `Coming soon`
- `TBD`

This list mirrors PD-876 §4.2's banned-list verbatim.

### §3.5 Banned empty-state copy

The micro-line strings `Not yet recorded`, `Not recorded`, and `Not yet tracked` are the only three acceptable placeholders for the section's empty states. Banned variants PD-881 must sweep for:
- `Empty`
- `None`
- `No data`
- `Not provided` (slightly accusatory framing)
- `Missing` (alarmist framing)
- `Optional` (would be redundant with the field label `Optional identifiers`)
- Punctuation variants (`Not yet recorded.`, `Not yet recorded…`, etc. — micro-lines have no terminal punctuation per §4 below)

---

## §4 — Tone & guidance gates

Inherited verbatim from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1:

- **No exclamation marks.** Anywhere — labels, values, micro-lines, stub messages, ARIA labels.
- **No emojis.** Anywhere.
- **Sentence case.** All labels (`Name`, `Date of birth`, `Gender`, `Relationship`, `Optional identifiers`), all micro-lines (`Not yet recorded`, `Not recorded`, `Not yet tracked`), all stub messages.
- **No terminal punctuation on labels or micro-lines.** Period only on full-sentence stub messages (the optional-identifiers stub is a full sentence and may end with a period).
- **Present-active register.** `Optional identifiers will live here once we model them` — not `would live here` or `are going to live here`.
- **Second-person reserved for instructive copy only.** None of the section's strings address the user directly; all are descriptive of the profile or the surface state.
- **`{firstName}` interpolation for ARIA labels.** Reuse `interpolate()` from `profile-hero-copy.ts`; do NOT build template strings via `${}` literals at the call site (drift risk between the literal and the spec's Appendix A).
- **No editorial duplication of the hero's framing.** The hero already announces the profile's name (`<h1>`), the relationship (sub-line), the readiness state (pill), and the newly-created note. The section does NOT re-announce any of these — it just renders them in the field stack as data.

---

## §5 — Interaction surface

### §5.1 No `Edit` affordance at v1

The section is read-only at v1. Three options were considered:

- **Option α — Per-field inline edit.** Each row gains a pencil icon that promotes the row to an editable input. Rejected: requires per-field validation logic (Name has none, DOB has parseability, Gender has enum membership), an autosave-vs-explicit-save UX decision, optimistic UI design, and rollback handling on failure — all out of scope for a v1 read-only section that explicitly carries the "personal data section is clean and readable" AC.
- **Option β — Single `Edit` button at the section header.** Promotes the whole section to a drawer / modal containing a form with all editable fields. Rejected for v1: the `Edit profile` affordance on the hero (PD-870 §6) is already deferred to PD-904 / PART 2 as a declarative-stub; introducing a parallel drawer here would either (a) duplicate that effort with a different shape, or (b) immediately conflict with the hero's stub when both ship. PART 2's editor will own both surfaces.
- **Option γ — Read-only at v1, link the Edit affordance to PD-904.** **Selected.** The section ships read-only; the "edit personal info" entry point lives on the hero's `Edit profile` button, which today is the declarative-stub from PD-870 §6 and in PART 2 (PD-904) will become the real editor that opens with the Personal Information fields pre-populated.

This decision is reversible. If PART 2 product lands a per-section "edit" button before the hero's drawer ships, PD-882's component will gain an `Edit` button in the upper-right of the `<Card>`, the placeholder pattern documented here will not change, and PD-884's extension recipe will document the addition.

### §5.2 Optional identifiers stub mechanics

Mirrors PD-876 §5.3's single-shared-slot rule, scoped to this section. The cluster has only one interactive row (Optional identifiers), so the "shared" slot is trivially shared with itself:

- **Trigger:** tap the Optional identifiers row.
- **Feedback:** an inline `<div role="status">` appears immediately below the `<dl>` (inside the same `<Card>`, not floating outside it) with the parameterised stub message.
- **Auto-dismiss:** 6000 ms after the most recent tap. Re-tap resets the timer.
- **Cleanup:** unmounting the section clears the timer (standard `useEffect` cleanup).
- **Re-tap behaviour:** identical to the first tap — the message stays the same (same `firstName`-interpolated string), the timer restarts. No visual flash, no dismiss-then-reveal cycle.
- **Cluster invariant:** at most ONE `<div role="status">` ever exists inside the section's `<Card>`. PD-881 should verify by counting `[role="status"]` descendants of the section's `<Card>` element across the lifecycle.

### §5.3 No keyboard / pointer hover-state on the read-only fields

Hover-darken, focus-ring, or any motion on the four read-only field rows (Name, DOB, Gender, Relationship) is **explicitly disallowed at v1**. Hover-state suggests interactivity that doesn't exist; users would pursue the affordance and find none, eroding trust.

The Optional identifiers row IS interactive (tap reveals the stub), so it gets:
- Pointer cursor.
- Subtle hover-darken on the row's background (e.g. `hover:bg-foreground-muted/30`).
- Focus-visible ring when tabbed-to (`focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2`).

### §5.4 Touch-target sizing

The Optional identifiers row's interactive area must be at least **44 × 44 px** (PD-876 §5.6 / PD-870 §4.7's touch-target floor). The row's content stack (label `<dt>` + value `<dd>` + micro-line) naturally exceeds 44 px when stacked vertically; PD-882 should wrap the row's interactive area in a `<button>` (or `<div role="button" tabIndex={0}>` if `<dl>` semantic constraints make a `<button>` problematic — preferred shape TBD by PD-882's component design).

---

## §6 — Telemetry contract

### §6.1 Shape adopted

Adopts PD-876 §6.3 / PD-878 ADR-6's **Shape B** approach: extend `hero-telemetry.ts` (the shared seam) with a new sibling closed-enum `PERSONAL_INFO_ACTION_IDS`, widen `ProfileDetailActionId` to `HeroActionId | SummaryCardActionId | PersonalInfoActionId`, do NOT rename any existing exports.

### §6.2 New event id

Single new event id at v1:

```ts
export const PERSONAL_INFO_ACTION_IDS = [
  "view-identifiers-stub",
] as const;

export type PersonalInfoActionId = (typeof PERSONAL_INFO_ACTION_IDS)[number];
```

| Event id | Fires when | Suffix rationale |
|---|---|---|
| `view-identifiers-stub` | User taps the Optional identifiers placeholder row. | The `-stub` suffix marks events whose tap does NOT navigate (consistent with `view-medications-stub` and `view-providers-stub` from PD-876). When PART 2 promotes Optional identifiers to a real (live or navigating) field, the event id renames to `view-identifiers` and the new id surfaces every stale call site at compile time. |

### §6.3 Payload shape

Identical to the existing seam — no new fields. The `at` ISO timestamp continues to be captured inside `trackHeroAction`, not at the call site.

```
[hero-action] {action: 'view-identifiers-stub', profileId: 'sophia', profileType: 'child', at: '2026-04-19T20:55:30.000Z'}
```

### §6.4 Widening `trackHeroAction`'s signature

```ts
// src/lib/profile-detail/hero-telemetry.ts (extension)
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId;

export function trackHeroAction(
  action: ProfileDetailActionId,    // already ProfileDetailActionId — no-op widening
  context: HeroActionContext,
): void {
  // body unchanged
}
```

The signature change is a **no-op** because PD-3267 already widened the parameter type to `ProfileDetailActionId`. PD-882's only edit to `hero-telemetry.ts` is adding the new id to the union — neither `HeroActionId` nor `SummaryCardActionId` is touched.

### §6.5 Why a per-section enum (not appending to `SUMMARY_CARD_ACTION_IDS`)

Two options were considered:
- **Option α — append to `SUMMARY_CARD_ACTION_IDS`.** Simpler diff (1 line in 1 array). Rejected: the cards row and the Personal Information section are different surfaces with different owning specs; collapsing their telemetry into one enum would erode the "one closed enum per surface" producer-side legibility ratified by PD-876 §6.3 (and inherited by every future section).
- **Option β — create `PERSONAL_INFO_ACTION_IDS` as a sibling enum.** **Selected.** When the four PART 2 sections (Health Basics, Contact, Medical Records, etc.) each gain telemetry, having one enum per section keeps the producer-side legible (one enum maps to one component file owns one telemetry surface). The analytics consumer can still segment by inclusion (`if (HERO_ACTION_IDS.includes(id))` etc.) or join on `[hero-action]` console-namespace prefix.

### §6.6 Telemetry timing

Same contract as PD-876 §6.4: synchronous; fires *before* any side-effect (modal open, navigation, etc.). The Optional identifiers stub has no side-effect beyond setting state, so timing is straightforward — `emit('view-identifiers-stub')` runs before `setActiveStub('view-identifiers-stub')` and `setTimeout(...)`.

---

## §7 — Acceptance gate

The Personal Information section is verified-complete when ALL of the following hold (PD-881 traces each item to a scenario):

1. **AC restated.** The section's `<Card>` renders inside the registry slot (`section-personal-information`) with the section heading `Personal information`, the description `Identity, contact details, and demographic information.`, and a vertical `<dl>` of five field rows in the order Name → Date of birth → Gender → Relationship → Optional identifiers.
2. **Per-field display contract.** Every field renders its value per §2's display rule — including the new `formatDobAbsolute` formatter, the `Born ` prefix removed from the section's DOB row, the `(N years)` parenthetical age suffix when both DOB and age are present, the gender-display-string lookup via `PERSONAL_INFO_COPY.gender`, the `firstName + lastName` join with optional `nickname` parenthetical, and the verbatim `relationship` rendering.
3. **Empty-state pattern.** Optional fields (DOB, Gender) render the em-dash sentinel `—` with the per-field micro-line (`Not yet recorded` for DOB, `Not recorded` for Gender) when the source field is absent. Required fields (Name, Relationship) never enter the empty branch on seeded fixtures.
4. **Placeholder-only field.** Optional identifiers always renders `—` + `Not yet tracked` and is the only interactive row in the section.
5. **Stub mechanics.** Tapping Optional identifiers reveals exactly ONE `<div role="status">` immediately below the `<dl>`, inside the same `<Card>`. The message contains the profile's first name. The message auto-dismisses 6000 ms after the most recent tap. Re-tapping resets the timer cleanly. Unmounting the section clears the timer.
6. **Telemetry breadcrumb.** Each tap of the Optional identifiers row emits `[hero-action] {action: 'view-identifiers-stub', profileId: …, profileType: …, at: …}` with the same payload shape as the hero/cards events.
7. **Tone gates.** Banned-strings sweep across the rendered DOM finds: zero exclamation marks, zero emojis, zero terminal-punctuation drift on labels/micro-lines, zero ASCII double-hyphens, zero `Coming soon` / `N/A` / `TBD` / `Empty` / `None` / `No data` / `Not provided` / `Missing` / `Optional` strings. All copy matches Appendix A verbatim.
8. **Heading hierarchy + landmarks.** The section contributes one `<h2>` to the page (rendered by `page.tsx`'s registry-driven `.map(...)`), zero new landmarks (the section is inside the shell's `<main>` and the `sections` slot's `<div>`; the `<Card>` itself doesn't need a `role` attribute beyond what the `<dl>` provides). Page total stays at 6 headings (1 hero `<h1>` + 1 cards row sr-only `<h2>` + 4 section `<h2>`s).
9. **Accessibility.** The `<dl>` reads label/value pairs correctly under VoiceOver / NVDA / TalkBack. The Optional identifiers row's `<button>` is reachable via Tab and operable via Enter/Space. The focus-visible ring meets WCAG 2.4.7 contrast.
10. **Synthesised-profile parity.** `/family-vault/<random-id>` renders the section with: Name = `Newly created profile`, Date of birth = `—` + `Not yet recorded`, Gender = `—` + `Not recorded`, Relationship = `Pending details`, Optional identifiers = `—` + `Not yet tracked`. The page does not crash, does not double-render, and the stub message (when triggered) substitutes `Newly created profile` as the `{firstName}`.
11. **Card uniformity.** The section's `<Card>` matches the visual treatment of the cards row's cards (same border, same background, same `rounded-card`, same padding). PD-882 should NOT introduce a section-specific card variant.

---

## Appendix A — Microcopy reference (verbatim TypeScript constant)

This is the literal contents of `src/components/profile-detail/personal-info-copy.ts`. PD-882 lands the file; PD-881 imports the constant for the microcopy-parity sweep.

```ts
/**
 * Personal Information Section — Microcopy Constant (PD-883 / PD-882)
 *
 * Single source of truth for every string the Personal Information
 * section renders: the field labels, the placeholder values, the
 * empty-state and placeholder micro-lines, the gender display-string
 * map, the optional-identifiers stub message, and the ARIA templates.
 *
 * Re-exports `interpolate` from `profile-hero-copy.ts` so consumers
 * only need one import for both hero and personal-info copy concerns
 * (sibling pattern to `profile-summary-copy.ts`).
 *
 * Spec: docs/usability/pd-883-personal-info-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4:
 *   - No exclamation marks (anywhere — including ARIA labels and stubs).
 *   - No emojis.
 *   - Sentence case for labels, micro-lines, and stub messages.
 *   - No terminal punctuation on labels or micro-lines.
 *   - Present-active register.
 *
 * If you change a string here, update PD-883 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export { interpolate } from "./profile-hero-copy";

export const PERSONAL_INFO_COPY = {
  fields: {
    name: {
      label: "Name",
      ariaTemplate: "Name: {value}",
    },
    dob: {
      label: "Date of birth",
      ariaTemplateLive: "Date of birth: {value}",
      microLineEmpty: "Not yet recorded",
      ariaTemplateEmpty: "Date of birth not yet recorded for {firstName}",
    },
    gender: {
      label: "Gender",
      ariaTemplateLive: "Gender: {value}",
      microLineEmpty: "Not recorded",
      ariaTemplateEmpty: "Gender not recorded for {firstName}",
    },
    relationship: {
      label: "Relationship",
      ariaTemplate: "Relationship: {value}",
    },
    optionalIdentifiers: {
      label: "Optional identifiers",
      placeholderValue: "—",
      microLine: "Not yet tracked",
      ariaTemplate:
        "Optional identifiers for {firstName} — not yet tracked",
      stubMessage:
        "Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.",
    },
  },
  gender: {
    female: "Female",
    male: "Male",
    "non-binary": "Non-binary",
    "prefer-not-to-say": "Prefer not to say",
  },
  // Reserved for §3 defensive-empty branch on Required fields. PD-882
  // wires these to render only when a Required field is somehow empty
  // (Zod's `.min(1)` should prevent this at the boundary).
  defensiveEmpty: {
    value: "—",
    microLine: "Not yet recorded",
  },
} as const;

export type PersonalInfoCopy = typeof PERSONAL_INFO_COPY;
```

---

## Appendix B — Per-field × per-state matrix

The rendered output for every (fixture × field) combination. PD-881 uses this as the baseline for S2 (per-card-state-branches sibling scenario).

Legend:
- **Live** — the source field is present; renders the formatted value with default chrome.
- **Empty** — the source field is absent; renders `—` + the per-field micro-line.
- **Placeholder** — always-placeholder (Optional identifiers).

| Fixture id | Name | Date of birth | Gender | Relationship | Optional identifiers |
|---|---|---|---|---|---|
| `self` | Live: `You` | Empty: `—` + `Not yet recorded` | Empty: `—` + `Not recorded` | Live: `Primary account` | Placeholder: `—` + `Not yet tracked` |
| `sophia` | Live: `Sophia Williams` | Live: `March 12, 2018 (8 years)` | Live: `Female` | Live: `Daughter` | Placeholder |
| `james` | Live: `James Williams` | Live: `May 22, 1981 (45 years)` | Live: `Male` | Live: `Spouse` | Placeholder |
| `margaret` | Live: `Margaret Davis` | Empty: `—` + `Not yet recorded` (DOB null on this fixture) | Live: `Female` | Live: `Mother` | Placeholder |
| `baby-liam` | Live: `Liam Williams` | Live: `September 12, 2025 (Less than 1 year)` | Live: `Male` | Live: `Son` | Placeholder |
| `uncle-robert` | Live: `Robert Williams` | Live: `November 7, 1958` (no age suffix — age null on this fixture) | Live: `Male` | Live: `Uncle` | Placeholder |
| `son-ethan` | Live: `Ethan Williams` | Live: `August 22, 2014 (12 years)` | Live: `Male` | Live: `Son` | Placeholder |
| **Synthesised** | Live: `Newly created profile` | Empty: `—` + `Not yet recorded` | Empty: `—` + `Not recorded` | Live: `Pending details` | Placeholder |

**Coverage notes for PD-882 fixture seeding:**
- The `non-binary` and `prefer-not-to-say` gender variants do NOT have a fixture in the matrix above. PD-882 must add coverage by either: (a) re-seeding one of the existing children (e.g. Sophia → `non-binary`) and adding an 8th fixture for the other variant, or (b) adding two new synthetic fixtures purely for QA. PD-881 will fail without coverage of the missing two display strings.
- The under-1-year age edge (`Less than 1 year`) is exercised by `baby-liam` per the existing PD-871 fixture mix.
- The DOB-only branch (no age suffix) is exercised by `uncle-robert`.
- The Empty-DOB branch is exercised by `margaret` and the synthesiser.

---

## Appendix C — Telemetry event reference

Single new event id introduced by this surface. Slots into the existing `[hero-action]` console namespace via the widened `trackHeroAction(ProfileDetailActionId, HeroActionContext)` signature.

| Event id | Action | Producer surface | When it fires | Payload |
|---|---|---|---|---|
| `view-identifiers-stub` | Optional identifiers tapped | Personal Information section | Synchronously inside `handleIdentifiersTap`, BEFORE `setActiveStub(...)` and BEFORE `setTimeout(...)` | `{action: 'view-identifiers-stub', profileId: string, profileType: ProfileType, at: ISO8601 string}` |

**Same-shape parallels for analytics joining:**
- `view-medications-stub` (PD-876 §6 — Active medications card, cards row)
- `view-providers-stub` (PD-876 §6 — Linked providers card, cards row)
- `edit-profile-stub` (PD-870 §6 — Edit profile button, hero)

All four `*-stub` events share the payload shape; analytics consumers can chart "stub-tap rate" across the page by filtering on the `-stub` suffix.

**When the Optional identifiers field is promoted to live (a future ticket models the field):**
- Rename the event id to `view-identifiers` (drop `-stub`).
- Update PD-883 §6.2 to ratify the new id.
- Update Appendix C above.
- Update PD-882's component to remove the stub-message logic.
- The compile-time enum membership check guarantees every stale call site surfaces in one `tsc` pass.

---

## §8 — Out of scope (deferred / intentionally absent)

- **Edit affordance** — read-only at v1; per §5.1 the editor lives on the hero's `Edit profile` button, today the declarative-stub from PD-870 §6, in PART 2 (PD-904) the real drawer.
- **Per-field validation** — no inputs at v1; validation surface area is PART 2.
- **Modelling Optional identifiers** — what *constitutes* an optional identifier (medical record number? insurance ID? government ID?) is product work for a future ticket. v1 just reserves the row.
- **Locale-aware date formatting** — `formatDobAbsolute` reuses `formatBornDate`'s hardcoded `en-US` + `timeZone: 'UTC'` pipeline. Locale-aware dates are a v2 concern shared with PD-870 (hero) and PD-876 (cards row's `formatLastUpdatedDate`).
- **Pluralisation of `(N years)`** — `formatAge(1)` returns `1 years` (the same coverage gap PD-876 documented for relative-time strings). Singularisation is a future i18n ticket.
- **Pronouns** — distinct from gender; not part of the v1 schema. A future ticket may add them.
- **Avatar in the section** — the hero already renders the avatar as the identity card; the section does not duplicate.

---

## §9 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-883 | Initial publication. Selected Option A (single `<Card>`, vertical `<dl>` field stack) for the surface shape; rejected Option B (2-col grid) on screen-reader announcement-order grounds and rejected Option C (split into two cards) on section-registry-contract grounds. Specified five fields with display rules (Name, Date of birth, Gender, Relationship, Optional identifiers). Ratified the schema extension for Gender (`GenderDtoSchema` enum + `gender?: Gender` on `DetailProfile` + the `non_binary` → `non-binary` mapper bridge); fixture seeding plan covers female / male / `non-binary` / `prefer-not-to-say` / null. Introduced sibling formatter `formatDobAbsolute(dob)` that omits the `Born ` prefix from PD-871's `formatBornDate` output for the section's display context. Defined the three optionality regimes (Required-always-Live, Optional-Live-or-Empty, Placeholder-only) and the per-regime visual treatment. Banned-strings list mirrors PD-876 §4.2. Tone gates inherited verbatim from PD-833 + PD-870 + PD-876. Confirmed read-only at v1 (Option γ — defer the editor to PD-904 / PART 2 via the hero's existing stub button). Optional identifiers row gains a tap-stub message with single-slot mechanics scoped to the section, 6000 ms auto-dismiss, mid-window reset, and unmount cleanup — mirrors PD-876 §5.3 verbatim. Telemetry: introduces `PERSONAL_INFO_ACTION_IDS = ['view-identifiers-stub']` as a sibling closed-enum, widens `ProfileDetailActionId` (no-op since PD-3267 already accepted the union), no rename of existing exports — Shape B per PD-876 §6.3. Appendix A carries the verbatim `PERSONAL_INFO_COPY` constant ready for PD-882. Appendix B carries the 8-fixture × 5-field render matrix for PD-881. Appendix C carries the single-event telemetry reference. Out-of-scope section enumerates 7 deferred items including the editor, per-field validation, identifier modelling, locale-aware dates, pluralisation, pronouns, and avatar duplication. |
