# PD-887 — Health Basics Section: Microcopy & Guidance

> **Parent story:** [PD-885 — Task 9.5 — Build Health Basics Section](https://glonextech.atlassian.net/browse/PD-885) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-887 — Write Microcopy and Guidance for Health Basics Section](https://glonextech.atlassian.net/browse/PD-887). Spec authored first per the convention established by PD-870 (hero), PD-876 (cards row), and PD-883 (personal info section). Companion subtasks: [PD-3783](https://glonextech.atlassian.net/browse/PD-3783) (UI implementation — newly filed to close the "no build subtask" gap observed under PD-875→PD-3267), [PD-888](https://glonextech.atlassian.net/browse/PD-888) (cross-device QA), [PD-886](https://glonextech.atlassian.net/browse/PD-886) (implementation reference).
>
> **Spec sources cited inline:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. Owns the section-registry pattern (ADR-3), the `<h2>` per-section heading contract (ADR-6), and the v1 seed of four sections (which this spec extends by one).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the `getProfileById` → `toDetailProfile` data path that produces the `profile` prop the section consumes.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy (no `Coming soon`, no toasts), and the em-dash sentinel `—` (U+2014) convention reused verbatim here.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the Live / Live-zero / Placeholder three-state pattern and the single-shared-stub-slot rule (PD-876 §5.3) this section reuses per field cluster.
> - [`docs/usability/pd-883-personal-info-section-copy.md`](./pd-883-personal-info-section-copy.md) — the **previous section spec**, the closest sibling. Owns: the surface-shape decision (single `<Card>` + vertical `<dl>` stack — Option A), the empty-state regime taxonomy (A / B / C), the DTO-extension-in-spec pattern (gender), the tone gates, the banned-strings list, and the `PERSONAL_INFO_ACTION_IDS` sibling-enum telemetry precedent (Shape B). This doc **copies PD-883's shape deliberately** so the section-family reads uniform; every deliberate divergence is called out (§2, §6.2).
> - [`docs/usability/pd-855-section-registry-copy.md`](./pd-855-section-registry-copy.md) — the **section stack microcopy spec**. Owns the registry's label + description contract. **This doc patches PD-855 §E Appendix A** to add two new rows (§1.4 + Appendix B below).
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns: the banned-strings master list (§F §7), the registry-length-parity invariant (§F §8 — the rule that ties `PROFILE_SECTIONS.length` to `loading.tsx`'s skeleton count), and the "no ticket IDs in DOM" rule (§F §3.6).
> - [`docs/architecture/pd-884-personal-info-section-implementation.md`](../architecture/pd-884-personal-info-section-implementation.md) — the **prior section implementation reference**. Owns: Shape B telemetry extension (ADR-6), the shared-stub-slot component pattern, the `<dl>`-based field primitives the Health Basics section reuses.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 — the **tone gates** ratified for the wider profile-detail surface. Inherited verbatim by §4.
>
> **Reading order.** A first-time author on the section stack should read **PD-864 → PD-867 → PD-855 §E → PD-883 → PD-887 (this doc) → the file you are about to edit**. PD-864 + PD-867 explain *the route and registry shape*; PD-855 §E explains *the registry's label/description microcopy contract*; PD-883 explains *the per-field + per-regime spec conventions* this doc mirrors; PD-887 (this doc) tells you *exactly which strings render where, what every empty state looks like, and what telemetry fires when*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & guidance spec (this doc) | In progress | [PD-887](https://glonextech.atlassian.net/browse/PD-887) | — |
| UI implementation | Not started | [PD-3783](https://glonextech.atlassian.net/browse/PD-3783) | §1 — Surface shape · §2 — Per-field spec · §3 — Empty-state regimes · §5 — Interaction surface · §6 — Telemetry contract · Appendix A — verbatim copy constant |
| Cross-device test plan | Not started | [PD-888](https://glonextech.atlassian.net/browse/PD-888) | §7 — Acceptance gate · Appendix C — per-fixture × per-field matrix · Appendix D — telemetry event reference · Appendix B — PD-855 §E Appendix A amendment |
| Implementation reference doc | Not started | [PD-886](https://glonextech.atlassian.net/browse/PD-886) | (consumes everything below as the spec source) |
| **PD-855 §E Appendix A amendment** (two new rows) | **Filed by this doc** — see Appendix B | PD-887 → PD-855 §E | Two rows: `health-basics.label` + `health-basics.description` |

---

## §1 — Surface placement & shape

### §1.1 Registry placement

Health Basics is a **5th entry** in `PROFILE_SECTIONS` (previously 4: personal-information, medical-records, health-timeline, shared-access). Placement is between personal-information and medical-records because clinically it sits closest to identity ("who is this person") and furthest from document storage ("what files do we have").

Ratified registry values:

| Key | Value | Rationale |
|---|---|---|
| `id` | `health-basics` | URL-safe kebab-case; matches the DOM id scheme `section-<id>` (PD-864 §6); matches the existing `id` field convention (`personal-information`, `medical-records`, etc.). |
| `label` | `Health basics` | Sentence case (PD-855 §E §3.1). 2 words (≤3 per PD-855 §F §4.1 row 17). |
| `description` | `Allergies, conditions, medications, and primary care — at a glance.` | 10 words. Sentence case. Present-active register. Terminal period. Lists the four clinical field categories explicitly (deliberate — the word "basics" alone is too thin to cue users). Insurance is intentionally not named in the description because it is a placeholder at v1 (§2.5); naming it would advertise a capability that does not yet render meaningfully. |
| `icon` | `Heart` (lucide-react) | PD-893's future tab-nav consumes `icon`. `Heart` is the most broadly-understood medical glyph in the lucide-react set without connoting a specific sub-domain (vs. `Stethoscope` → doctor visits, `Pill` → medications only, `Activity` → already used by `health-timeline`). |
| `priority` | `15` | Slots between `personal-information` (10) and `medical-records` (20). Leaves the existing spacing convention untouched (PD-864 §5: "spaced by 10 so PART 2 can insert without renumbering" — a gap of 5 preserves room on either side). |
| `Component` | `HealthBasicsSection` | Graduates the entry from `SectionStub` directly — this section **does not** go through a stub phase in the registry (unlike the three sections still pending PD-879). PD-3783 creates the component file. |

### §1.2 Surface shape — adopt PD-883's Option A verbatim

PD-883 §1 considered three surface shapes (single-card `<dl>`, 2-col grid, split-card) and selected Option A (single `<Card>` with a vertical `<dl>` stack). This spec **adopts Option A verbatim** for four reasons:

1. **Section-family uniformity.** Two adjacent sections with different card shapes would read as editorial noise; the user sees no reason for the shape to change.
2. **AC alignment.** PD-885's AC ("section visually supports future live data") does not constrain the shape; the generic `<dl>` stack supports list, single-value, and placeholder rows identically.
3. **Accessibility parity.** `<dl>`/`<dt>`/`<dd>` semantics work the same for this section's field shapes as they did for Personal Information's.
4. **Landmark economy.** One `<Card>` per section keeps the page's landmark count constant (PD-855 §F §6).

The options PD-883 rejected are **also rejected here** for the same reasons. No re-analysis needed.

### §1.3 Composition graph

```
<section id="section-health-basics"> (registered via registry, rendered by page.tsx)
  ↳ <h2 id="section-health-basics-heading">Health basics</h2>     ← rendered by page.tsx
  ↳ <p>Allergies, conditions, medications, and primary care — at a glance.</p>   ← also page.tsx
  ↳ <HealthBasicsSection profile={…} />
       ↳ <Card>
            ↳ <CardContent>
                 ↳ <dl> (the field stack)
                      ↳ <FieldRow      label="Allergies"        value={listOrPlaceholder} />
                      ↳ <FieldRow      label="Conditions"       value={listOrPlaceholder} />
                      ↳ <FieldRow      label="Medications"      value={listOrPlaceholder} />
                      ↳ <FieldRow      label="Primary provider" value={providerOrPlaceholder} />
                      ↳ <PlaceholderFieldRow label="Insurance"
                                              value="—"
                                              microLine="Not yet on file"
                                              badge="Placeholder"
                                              onTap={…} />
                 ↳ <div role="status">{stubMessage}</div>   ← shared single slot
```

`page.tsx` already iterates `getOrderedProfileSections()` and renders the `<h2>` + optional `<p>`; no page-level edits are needed (§1.1 + §1.3 of PD-867). The **only** page-touch in PD-3783 is adding the fifth entry to the registry (+ the §F §8 registry-length-parity updates: `loading.tsx` skeleton count 4 → 5).

### §1.4 PD-855 §E Appendix A amendment (summary)

Two rows are added to PD-855 §E Appendix A (full diff in Appendix B):

| # | Key | Ratified text |
|---|---|---|
| 9 | `health-basics.label` | `Health basics` |
| 10 | `health-basics.description` | `Allergies, conditions, medications, and primary care — at a glance.` |

PD-855 §E's existing row count moves from 9 (8 label/description rows + `STUB_NOTE`) to 11; the `STUB_NOTE` row renumbers accordingly. PD-855 §F §8's registry-length-parity invariant updates from N = 4 to N = 5; `loading.tsx`'s `Array.from({ length: 4 })` becomes `length: 5` (done in PD-3783, not in this doc).

---

## §2 — Per-field spec

One subsection per field. Each defines: the source (which `DetailProfile` field), the display rule, the empty-state, and any defensive guards. Every one of the five fields is a **new addition to the DTO + domain + mapper + fixtures** (the same pattern PD-883 §2.3 used for gender); the schema extensions are ratified in §2.7.

### §2.1 Allergies

**Source:** `profile.allergies` — newly added `string[] | undefined` on `DetailProfile`. The wire shape is `allergies: string[] | null` on `ProfileDto`; the mapper collapses `null` → `undefined`.

**Display rule:**
- When `allergies` is a non-empty array → render the values as a `<ul>` of `<li>` items inside the `<dd>`, one per line. Each entry is rendered verbatim (no trim, no casing transformation — the backend owns the casing).
- When an entry contains free-text qualifiers (e.g. `Peanuts (anaphylaxis)`) → render verbatim. PD-3783 must **not** parse qualifiers; the section is a display surface only at v1.
- Values have no separators beyond the list chrome (no commas, no bullets beyond what CSS gives the `<ul>`).

**Empty-state (live-zero):** When `allergies === []` (explicit empty array from the backend, meaning "we asked and there are none") → render the em-dash sentinel `—` with the micro-line `None recorded`. Not `No allergies` (the field label already says `Allergies`; the micro-line should not duplicate the label) and not `None yet` (implies incompleteness that is inappropriate for a "no allergies" clinical answer).

**Empty-state (absent):** When `allergies === undefined` (the backend has not supplied the field) → render the em-dash sentinel `—` with the micro-line `Not yet recorded`. The distinction between "no allergies" and "unknown" is clinically important; the micro-line wording preserves it.

**Label:** `Allergies` (sentence case, no terminal punctuation).

**Telemetry:** None at v1 (read-only display).

### §2.2 Conditions

**Source:** `profile.conditions` — newly added `string[] | undefined` on `DetailProfile`. Wire shape: `conditions: string[] | null`.

**Display rule:** Identical to Allergies (§2.1). Render as a `<ul>` of `<li>` items, verbatim values, no separators beyond list chrome. Free-text qualifiers (e.g. `Type 1 diabetes (diagnosed 2015)`) render verbatim.

**Empty-state (live-zero):** `conditions === []` → `—` + micro-line `None recorded`.

**Empty-state (absent):** `conditions === undefined` → `—` + micro-line `Not yet recorded`.

**Label:** `Conditions` (sentence case, no terminal punctuation). Deliberately not `Medical conditions` (the section header `Health basics` already supplies the clinical context; `Medical` would be redundant) and not `Chronic conditions` (would exclude acute, episodic, or resolved conditions a user may still want recorded).

**Telemetry:** None at v1.

### §2.3 Medications

**Source:** `profile.medications` — newly added `string[] | undefined` on `DetailProfile`. Wire shape: `medications: string[] | null`.

**Display rule:** Identical to Allergies / Conditions (§2.1 / §2.2). Render as a `<ul>` of `<li>` items, verbatim values, no separators beyond list chrome.

**Free-text handling.** Free-text qualifiers (e.g. `Metformin 500 mg, twice daily`) render verbatim. PD-3783 must **not** parse dose, frequency, or route at v1 — the display surface treats the value as an opaque string. PART 2 may introduce a structured `Medication` type; this doc does not constrain that future shape.

**Empty-state (live-zero):** `medications === []` → `—` + micro-line `None recorded`. Not `Not taking any` (too conversational; breaks the descriptive-not-addressing-the-user tone rule in §4) and not `Medication-free` (a clinical status, not a UI micro-line).

**Empty-state (absent):** `medications === undefined` → `—` + micro-line `Not yet recorded`.

**Label:** `Medications` (sentence case, no terminal punctuation).

**Telemetry:** None at v1.

### §2.4 Primary provider

**Source:** `profile.primaryProvider` — newly added `PrimaryProvider | undefined` on `DetailProfile`, where:

```ts
export interface PrimaryProvider {
  name: string;
  phone?: string;
  email?: string;
}
```

Wire shape: `primary_provider: { name: string; phone: string | null; email: string | null } | null`. Mapper collapses `null → undefined` at all three levels.

**Display rule:**
- When `primaryProvider` present → render the `name` as the primary value (bold, default chrome). When `phone` or `email` is also present, render them as secondary-chrome facets below the name, one per line. Facet label convention: `Phone` / `Email` (sentence case) + a space + the value. Example:
  ```
  Dr. Helen Carter
    Phone 555-0142
    Email helen.carter@example.com
  ```
- When the provider object is present but only `name` is populated → render just `name`; no `Phone` / `Email` facets render (no empty-value facets).

**Empty-state (absent):** `primaryProvider === undefined` → em-dash sentinel `—` with the micro-line `Not yet recorded`.

**Facet labels:** `Phone`, `Email` (sentence case, no terminal punctuation).

**Label:** `Primary provider` (sentence case, no terminal punctuation). Deliberately not `Primary care provider` (a clinical term that excludes specialists some families designate as the primary point of contact) and not `Main doctor` (too conversational; breaks the neutral-descriptive tone).

**Telemetry:** None at v1 (read-only display).

**Note on future extensions.** If PART 2 adds provider roles (specialty, affiliation, address), each new facet follows the `<facet label> <value>` pattern established here. This doc does not ratify those labels; they are a future-ticket concern.

### §2.5 Insurance (placeholder-only)

**Source:** **No backing field at v1.** The story's AC explicitly calls this out as a placeholder (`insurance placeholder`). No DTO / domain / mapper extension is proposed for insurance v1 — the correct modeling decision (card scan? manual entry? plan lookup? integrated eligibility?) is product work deferred to a future ticket.

**Display rule:**
- Value: em-dash sentinel `—` (U+2014).
- Micro-line: `Not yet on file`. Deliberately **not** `Not yet recorded` (the other four fields use that for "absent from the backend" — insurance is absent from the *schema*, a stronger claim; the distinction keeps QA able to tell the two regimes apart).
- Badge: `Placeholder` (small, uppercase, inline to the right of the label). The badge is the user-facing signal that this row is *not* a data field that simply has no value — it is a slot that has not been built yet. The badge meets PD-855 §F §3.6 (no ticket IDs in DOM) while still disclosing the placeholder nature editorially.
- ARIA label (computed at render time): `Insurance for {firstName} — not yet on file, placeholder`.

**Empty-state:** Not applicable — the field is *always* in the placeholder state at v1. There is no "live" branch to fall through from.

**Tap interaction:** On tap, reveal the inline declarative-stub message:

> Insurance details (plan, member ID, group number) will live here once we model them. {firstName}'s insurance isn't on file yet.

The string is parameterised — `{firstName}` substitutes the profile's first name (synthesiser substitutes `Newly created profile`, which reads acceptably as destination framing).

Mechanics mirror PD-883 §5.2 (and PD-876 §5.3 before it) verbatim:
- Inline `<div role="status">` below the `<dl>` inside the same `<Card>`.
- Auto-dismiss 6000 ms after the most recent tap.
- Re-tap resets the timer.
- Unmounting the section clears the timer (`useEffect` cleanup).
- ≤1 `role="status"` descendant inside the section's `<Card>` at any moment.

**Label:** `Insurance` (sentence case, no terminal punctuation).

**Telemetry:** Single new event id `view-insurance-stub`. See §6.

### §2.6 Field render order (DOM order)

Top to bottom inside the `<dl>`:

1. Allergies
2. Conditions
3. Medications
4. Primary provider
5. Insurance (placeholder, last)

Rationale:
- **Allergies first** — the most safety-critical facet (anaphylaxis → emergency responders check this first). Placing it at the top of the section is deliberate signalling, not typographic.
- **Conditions → Medications** — follows clinical triage order (diagnosis informs medication). PD-888 should verify this ordering matches the sequence the wizard's Health Basics step (PD-708 / PD-806) collects; if the wizard collects medications before conditions, PD-3783 does **not** invert the section's display order — the section is a reading surface, not a data-entry mirror.
- **Primary provider** — contact context; slots between the clinical facts (top) and the placeholder (bottom).
- **Insurance last** — placeholder rows always go to the bottom of a card so live data isn't visually buried (PD-883 §2.6 same rule).

### §2.7 Schema extensions ratified by this spec

PD-3783 lands the following DTO / domain / mapper additions. This doc ratifies the wire shape and the domain shape; PD-3783 owns the implementation. Mirrors PD-883 §2.3's precedent.

**DTO additions** (`src/lib/dto/profile.ts`):

```ts
export const PrimaryProviderDtoSchema = z.object({
  name: z.string().min(1),
  phone: z.string().nullable(),
  email: z.string().nullable(),
});
export type PrimaryProviderDto = z.infer<typeof PrimaryProviderDtoSchema>;

// inside ProfileDtoSchema:
allergies: z.array(z.string()).nullable(),
conditions: z.array(z.string()).nullable(),
medications: z.array(z.string()).nullable(),
primary_provider: PrimaryProviderDtoSchema.nullable(),
```

**Domain additions** (`src/lib/profile-detail/types.ts`):

```ts
export interface PrimaryProvider {
  name: string;
  phone?: string;
  email?: string;
}

// inside DetailProfile:
allergies?: string[];
conditions?: string[];
medications?: string[];
primaryProvider?: PrimaryProvider;
```

**Mapper additions** (`src/lib/mappers/profile.ts` inside `toDetailProfile`):

```ts
allergies: dto.allergies ?? undefined,
conditions: dto.conditions ?? undefined,
medications: dto.medications ?? undefined,
primaryProvider: dto.primary_provider
  ? {
      name: dto.primary_provider.name,
      phone: dto.primary_provider.phone ?? undefined,
      email: dto.primary_provider.email ?? undefined,
    }
  : undefined,
```

**Empty array semantics.** `dto.allergies === []` (empty array) collapses to `profile.allergies === []` (NOT `undefined`). The mapper preserves the distinction between "no allergies" and "unknown" so the section can render the correct micro-line per §2.1.

**Fixture seeding** (PD-3783 will land this; the matrix in Appendix C ratifies the target coverage):
- `self` → all four clinical fields null, provider null (primary account intentionally minimal).
- `sophia` → `allergies: ['Peanuts (anaphylaxis)']`, conditions null, medications null, provider present (`Dr. Helen Carter`, phone, email).
- `james` → allergies null, `conditions: ['Type 2 diabetes', 'Hypertension']`, `medications: ['Metformin 500 mg, twice daily', 'Lisinopril 10 mg, daily']`, provider present (name only, no phone/email — verifies facet-absence branch).
- `margaret` → `allergies: []` (explicit empty array — verifies live-zero branch), `conditions: ['Osteoarthritis']`, medications null, provider null.
- `baby-liam` → all null.
- `uncle-robert` → `allergies: ['Shellfish', 'Latex']`, `conditions: []`, `medications: ['Warfarin 5 mg, daily']`, provider present (name + phone, no email).
- `son-ethan` → allergies null, conditions null, medications null, provider null.
- Synthesised → all null.

Coverage matrix (rows × regimes):

| Fixture | Allergies | Conditions | Medications | Provider |
|---|---|---|---|---|
| `self` | absent | absent | absent | absent |
| `sophia` | Live (1 item) | absent | absent | Live (all facets) |
| `james` | absent | Live (2 items) | Live (2 items) | Live (name only) |
| `margaret` | **Live-zero** | Live (1 item) | absent | absent |
| `baby-liam` | absent | absent | absent | absent |
| `uncle-robert` | Live (2 items) | **Live-zero** | Live (1 item) | Live (name + phone) |
| `son-ethan` | absent | absent | absent | absent |
| Synthesised | absent | absent | absent | absent |

Coverage checklist:
- **Allergies** live: ✓ sophia, uncle-robert. live-zero: ✓ margaret. absent: ✓ self, james, baby-liam, son-ethan, synthesised.
- **Conditions** live: ✓ james, margaret. live-zero: ✓ uncle-robert. absent: ✓ self, sophia, baby-liam, son-ethan, synthesised.
- **Medications** live: ✓ james, uncle-robert. live-zero: ✗ needs coverage. absent: ✓ self, sophia, margaret, baby-liam, son-ethan, synthesised. → **PD-3783 must seed a `medications: []` live-zero case**; simplest fix: set `son-ethan.medications = []` (no change to the other fixtures).
- **Provider** live (all facets): ✓ sophia. live (name-only): ✓ james. live (partial facets): ✓ uncle-robert. absent: ✓ self, margaret, baby-liam, son-ethan, synthesised.

PD-3783 to add the one medications live-zero seed per the coverage checklist above; Appendix C matrix below assumes the corrected seed.

---

## §3 — Empty-state regimes

Reuses the three-regime taxonomy established by PD-883 §3, applied to this section's fields:

### §3.1 Regime A — Required fields (always Live)

**Fields:** *None.* Every field in Health Basics is optional (nullable at the wire boundary).

### §3.2 Regime B — Optional fields with data possible (Live / Live-zero / Absent)

**Fields:** Allergies, Conditions, Medications, Primary provider.

**Three branches:**
- **Live** — the source array is non-empty (or the provider object is present). Renders the formatted value with default chrome.
- **Live-zero** — the source array is `[]` (explicitly empty, meaning "backend queried, nothing to list"). Renders `—` + `None recorded`. **Note:** provider does not have a live-zero branch — a provider is either present (object) or absent (undefined); there is no concept of "empty provider".
- **Absent** — the source is `undefined`. Renders `—` + `Not yet recorded`.

The Live / Live-zero / Absent split is the **key editorial decision in this section**. It lets a user tell, at a glance, whether "Allergies: —" means "we asked and there are none" (good, safe) vs. "we haven't asked yet" (a data-completeness concern). The cost is two micro-lines per list field instead of one; the benefit is clinical legibility.

**Visual treatment:**
- Live: default chrome (muted-foreground label uppercase tracking, foreground bold value).
- Live-zero and Absent: em-dash value in muted-foreground; micro-line in `text-foreground-secondary` at small size.

### §3.3 Regime C — Placeholder-only fields (always Placeholder)

**Fields:** Insurance.

**Rule:** Always renders `—` + `Not yet on file` + `Placeholder` badge + tap-stub message. There is no "live" branch at v1 (see §2.5 — the field is not modelled in the schema yet).

**Visual treatment:** Same as Regime B's empty branch, plus the small uppercase `Placeholder` badge inline to the right of the label. Interactive: tap reveals the stub message in the shared slot.

### §3.4 Banned empty-state values

The em-dash `—` (U+2014) is the **only** acceptable placeholder value. Banned alternatives PD-888 must sweep for:
- ASCII double-hyphen `--`
- ASCII single hyphen `-` (or any hyphen-minus that isn't U+2014)
- `?`
- `N/A`
- Empty string
- Literal `null` or `undefined`
- `Coming soon`
- `TBD`

Mirrors PD-883 §3.4 + PD-876 §4.2's banned lists verbatim.

### §3.5 Banned empty-state copy

The three micro-lines `None recorded`, `Not yet recorded`, and `Not yet on file` are the only acceptable placeholders for this section's empty states. Banned variants PD-888 must sweep for:
- `Empty`
- `None` (bare)
- `No data`
- `Not provided` (accusatory framing)
- `Missing` (alarmist framing)
- `Unknown` (clinically ambiguous — could mean "patient doesn't know" vs. "record incomplete")
- `N/A`
- Punctuation variants (`None recorded.`, `Not yet recorded…`, etc. — micro-lines have no terminal punctuation per §4)

### §3.6 No placeholder in free-text values

If a backend entry contains the string `"N/A"` or `"Unknown"` or any banned-list token (§3.4 / §3.5) as the **value** of an allergy / condition / medication, PD-3783 renders it verbatim — **the banned-list applies to UI-level strings, not to backend data values**. PD-888 should verify this does not cause a banned-strings regression false-positive.

---

## §4 — Tone & guidance gates

Inherited verbatim from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 + PD-883 §4 + PD-855 §F §3:

- **No exclamation marks.** Anywhere — labels, values, micro-lines, badges, stub messages, ARIA labels.
- **No emojis.** Anywhere.
- **Sentence case.** All labels (`Allergies`, `Conditions`, `Medications`, `Primary provider`, `Insurance`), all facet labels (`Phone`, `Email`), all micro-lines (`None recorded`, `Not yet recorded`, `Not yet on file`), all stub messages.
- **Uppercase reserved for the `Placeholder` badge only.** The badge's uppercase tracking signals "this is a slot", not text — it reads as typographic chrome, not copy. Nothing else in the section renders in uppercase.
- **No terminal punctuation on labels, facet labels, or micro-lines.** Period only on full-sentence stub messages (the insurance stub is a multi-sentence string and uses periods between sentences + a terminal period on the last).
- **Present-active register.** `Insurance details will live here once we model them` — not `would live here` / `are going to live here`.
- **Descriptive, not addressing.** None of the section's strings address the user in the second person. "Your allergies" / "Your medications" is banned. The section describes the profile's facts, not the user's actions.
- **No clinical advice framing.** The section is a display surface; it MUST NOT phrase anything as a recommendation (`Take these medications`, `Contact your provider`). PD-888 should include a sweep for imperative verbs in the rendered DOM beyond the stub message's existing grammar.
- **No "your" in clinical-facing prose.** This is a hardened gate beyond PD-883: a prior review of PART 2 mocks found `Manage your medications` and `Update your allergies` as candidate copy; both would violate the descriptive-not-addressing rule. PD-888 adds `your` to the banned-strings sweep for this section only (other sections may legitimately use `your` in instructive contexts).
- **`{firstName}` interpolation via `interpolate()`.** Reuse `interpolate()` from `profile-hero-copy.ts`; do NOT build template strings via `${}` literals at the call site (drift risk between the literal and Appendix A's canonical text).

---

## §5 — Interaction surface

### §5.1 No `Edit` affordance at v1

Mirrors PD-883 §5.1's decision verbatim. The section is read-only; the editor lives on the hero's `Edit profile` button (today the declarative-stub from PD-870 §6; in PART 2 / PD-904 the real drawer). Three options considered:
- **α — Per-field inline edit.** Rejected on the same grounds as PD-883 §5.1 (per-field validation + autosave UX + optimistic UI + rollback handling, all out of scope for v1).
- **β — Section-level `Edit` button.** Rejected — would duplicate / conflict with PD-904's hero drawer.
- **γ — Read-only at v1, link the editor to PD-904.** **Selected.**

This decision is reversible. If PART 2 lands a per-section `Edit` button before the hero drawer ships, PD-3783's component will gain an `Edit` button in the upper-right of the `<Card>`; the placeholder pattern documented here will not change.

### §5.2 Insurance stub mechanics

Mirrors PD-876 §5.3 / PD-883 §5.2 verbatim. The section has **one** interactive row (Insurance), so "shared slot" is trivially self-shared:

- **Trigger:** tap (pointer or keyboard Enter / Space) on the Insurance row.
- **Feedback:** an inline `<div role="status">` immediately below the `<dl>` (inside the same `<Card>`, not floating outside it) renders the parameterised stub message.
- **Auto-dismiss:** 6000 ms after the most recent tap.
- **Re-tap:** resets the timer; message stays the same.
- **Cleanup:** unmount clears the timer via `useEffect` cleanup.
- **Cluster invariant:** ≤1 `role="status"` descendant of the section's `<Card>` at any moment.

### §5.3 No hover / focus affordance on read-only rows

Allergies, Conditions, Medications, and Primary provider are read-only at v1. Hover-darken, focus-ring, or motion on these rows is **explicitly disallowed** — it would signal interactivity that doesn't exist (users would pursue the affordance and find none).

The Insurance row IS interactive; it gets:
- Pointer cursor.
- Subtle hover-darken (`hover:bg-foreground-muted/30`).
- Focus-visible ring (`focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2`).

### §5.4 Touch-target sizing

The Insurance row's interactive area must be ≥ 44 × 44 px (PD-876 §5.6 / PD-870 §4.7 floor). PD-3783 wraps the Insurance row's interactive area in a `<button>` (or `<div role="button" tabIndex={0}>` if `<dl>` semantics require it — shape TBD by PD-3783).

---

## §6 — Telemetry contract

### §6.1 Shape adopted

Adopts **Shape B** verbatim (PD-876 §6.3 / PD-878 ADR-6 / PD-883 §6.1): extend `hero-telemetry.ts` with a new sibling closed-enum `HEALTH_BASICS_ACTION_IDS`, widen `ProfileDetailActionId`, no renames of existing exports.

### §6.2 New event id

Single new event id at v1:

```ts
export const HEALTH_BASICS_ACTION_IDS = [
  "view-insurance-stub",
] as const;

export type HealthBasicsActionId = (typeof HEALTH_BASICS_ACTION_IDS)[number];
```

| Event id | Fires when | Suffix rationale |
|---|---|---|
| `view-insurance-stub` | User taps the Insurance placeholder row. | `-stub` marks events whose tap does NOT navigate (consistent with `view-identifiers-stub`, `view-medications-stub`, `view-providers-stub`). When a future ticket promotes Insurance to a live field, the id renames to `view-insurance` and the new id surfaces every stale call site at compile time. |

**Deliberate scope-narrowing vs. PD-885's `ProfileDetailActionId`-widening proposal.** PD-3783's description proposes `HEALTH_BASICS_ACTION_IDS` as a closed-enum with room for multiple entries (edit, add, manage). This spec narrows it to **one** entry — `view-insurance-stub` — because §5.1 rules out edit/add/manage affordances at v1. When a future ticket adds those affordances (e.g. PART 2's section-level Edit button), the enum grows in one tsc-visible diff.

### §6.3 Payload shape

Identical to the existing seam — no new fields. `at` ISO timestamp is captured inside `trackHeroAction`, not at the call site.

```
[hero-action] {action: 'view-insurance-stub', profileId: 'sophia', profileType: 'child', at: '2026-04-21T10:15:30.000Z'}
```

### §6.4 Widening `trackHeroAction`'s signature

```ts
// src/lib/profile-detail/hero-telemetry.ts (extension)
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId;

export function trackHeroAction(
  action: ProfileDetailActionId,    // already ProfileDetailActionId — no-op widening
  context: HeroActionContext,
): void {
  // body unchanged
}
```

Same no-op widening PD-3267 + PD-884 already ratified. PD-3783's only edit to `hero-telemetry.ts` is adding `HealthBasicsActionId` to the union and exporting `HEALTH_BASICS_ACTION_IDS`. Neither `HeroActionId`, `SummaryCardActionId`, nor `PersonalInfoActionId` is touched.

### §6.5 Why a per-section enum (not appending to `PERSONAL_INFO_ACTION_IDS`)

Mirrors PD-883 §6.5's rationale. Per-section enums (one per section) keep the producer side legible (one enum → one component file → one telemetry surface). Analytics consumers can still segment by inclusion check or by the shared `[hero-action]` namespace prefix.

### §6.6 Telemetry timing

Synchronous; fires *before* any side-effect (setState, setTimeout). `emit('view-insurance-stub')` runs before `setActiveStub('view-insurance-stub')` and before `setTimeout(...)`. Same contract as PD-876 §6.4 / PD-883 §6.6.

---

## §7 — Acceptance gate (25 points)

The Health Basics section is verified-complete when ALL of the following hold (PD-888 traces each to a scenario):

1. **Registry shape.** `PROFILE_SECTIONS` contains a 5th entry at priority `15` with `id: 'health-basics'`, `label: 'Health basics'`, `description: 'Allergies, conditions, medications, and primary care — at a glance.'`, `icon: Heart`, `Component: HealthBasicsSection`. No other registry rows are touched.
2. **Registry-length-parity.** `loading.tsx` renders 5 section skeletons (was 4). PD-855 §D L7 + L20 gates re-pass; PD-855 §E G5 / G6 / G7 / G17 gates re-pass. PD-855 §F §8 invariant reads `N = 5`.
3. **Appendix A amendment filed.** PD-855 §E Appendix A has two new rows (health-basics.label + health-basics.description) appended; `STUB_NOTE` row renumbers correctly.
4. **Per-field display contract.** Every field renders its value per §2's rules: list fields render as `<ul>`/`<li>`; the provider renders its name as primary chrome with optional `Phone` / `Email` facets below; the insurance row renders em-dash + `Not yet on file` + `Placeholder` badge.
5. **Live / Live-zero / Absent distinction.** Allergies, Conditions, Medications correctly distinguish between `Not yet recorded` (absent) and `None recorded` (live-zero) per §3.2. PD-888 verifies at least one fixture exercises each of the six combinations (three fields × two empty-state regimes).
6. **Placeholder row.** Insurance always renders `—` + `Not yet on file` + `Placeholder` badge and is the only interactive row in the section.
7. **Stub mechanics.** Tapping Insurance reveals exactly one `<div role="status">` immediately below the `<dl>`, inside the same `<Card>`. The message contains the profile's first name. Auto-dismisses 6000 ms after the most recent tap. Re-tap resets the timer. Unmount clears the timer.
8. **Telemetry breadcrumb.** Each tap of Insurance emits `[hero-action] {action: 'view-insurance-stub', profileId: …, profileType: …, at: …}` with the same payload shape as PD-876 / PD-883.
9. **Tone gates.** Zero exclamation marks, zero emojis, zero terminal-punctuation drift on labels / facet labels / micro-lines, zero ASCII double-hyphens, zero `Coming soon` / `N/A` / `TBD` / `Empty` / `None` (bare) / `No data` / `Not provided` / `Missing` / `Unknown` / `Optional` UI-string matches, zero `your` UI-string matches (§4), zero imperative-verb matches (§4).
10. **Verbatim microcopy.** All rendered strings match Appendix A verbatim. PD-888 runs a microcopy-parity sweep comparing rendered DOM to the exported `HEALTH_BASICS_COPY` constant.
11. **No ticket IDs in DOM.** The string `PD-` does not appear anywhere in the rendered section body (Stub note, ARIA labels, badges, tooltips). Inherits PD-855 §F §3.6.
12. **Heading hierarchy.** The section contributes exactly one `<h2>` (`Health basics`) to the page. Page total goes from 6 headings (1 hero `<h1>` + 1 cards row sr-only `<h2>` + 4 section `<h2>`s) to 7 (adds `Health basics`).
13. **Accessibility (list).** `<ul>`/`<li>` for list fields reads correctly under VoiceOver / NVDA / TalkBack (each item announces with the list position). `<dl>`/`<dt>`/`<dd>` label / value pairs announce together.
14. **Accessibility (insurance row).** The insurance interactive area is reachable via Tab, activated via Enter / Space, has a focus-visible ring meeting WCAG 2.4.7 contrast, and the `role="status"` live region announces the stub message on reveal.
15. **Touch targets.** Insurance row's interactive area is ≥ 44 × 44 px.
16. **Synthesised-profile parity.** `/family-vault/<random-id>` renders all 5 fields: Allergies / Conditions / Medications → `—` + `Not yet recorded`; Primary provider → `—` + `Not yet recorded`; Insurance → `—` + `Not yet on file` + `Placeholder` badge. The stub tap message substitutes `Newly created profile` as the `{firstName}`.
17. **Card uniformity.** The section's `<Card>` matches the visual treatment of the Personal Information section's `<Card>` and the cards row (same border, same background, same `rounded-card`, same padding). No section-specific card variant.
18. **Provider facet-absence branch.** A fixture with `primary_provider.phone === null` and `primary_provider.email === null` (e.g. `james`) renders only the provider name — no empty `Phone` / `Email` facet labels.
19. **List render order preserved.** The DOM order of list entries matches the source array order (the backend controls the order; PD-3783 does not re-sort).
20. **Free-text qualifiers rendered verbatim.** A fixture with `medications: ['Metformin 500 mg, twice daily']` renders that exact string (including commas, digits, and the `mg` unit) in the `<li>`.
21. **No duplicated heading / description.** The section body does not re-render `Health basics` or the description; `page.tsx` owns both (§1.3 composition graph + PD-855 §E §2.1).
22. **No `<h3>` inside the section.** The `<Card>`'s internal structure uses `<dl>` + list chrome only; no nested headings (keeps the page's heading hierarchy linear per PD-855 §F §6).
23. **Schema extension parity.** `ProfileDtoSchema` has the four new fields (`allergies`, `conditions`, `medications`, `primary_provider`) with the exact shapes in §2.7. The mapper round-trips them correctly (null → undefined at all levels). Every seeded fixture validates.
24. **Fixture coverage.** Every (field × regime) combination in §2.7's coverage matrix is exercised by at least one fixture, including the `medications: []` live-zero seed (PD-3783 to add to `son-ethan` per §2.7).
25. **Banned-strings propagation.** PD-888 confirms this section's additions to the banned-strings list (`your`, imperative verbs, `Unknown` as UI micro-line) are applied ONLY to this section's sweep — the other sections retain their existing banned lists.

---

## Appendix A — Microcopy reference (verbatim TypeScript constant)

This is the literal contents of `src/components/profile-detail/health-basics-copy.ts`. PD-3783 lands the file; PD-888 imports the constant for the microcopy-parity sweep.

```ts
/**
 * Health Basics Section — Microcopy Constant (PD-887 / PD-3783)
 *
 * Single source of truth for every string the Health Basics section
 * renders: the field labels, the facet labels, the empty-state and
 * placeholder micro-lines, the Insurance badge, the insurance stub
 * message, and the ARIA templates.
 *
 * Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only
 * need one import for both hero and health-basics copy concerns (sibling
 * pattern to `profile-summary-copy.ts` and `personal-info-copy.ts`).
 *
 * Spec: docs/usability/pd-887-health-basics-section-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4:
 *   - No exclamation marks (anywhere — including ARIA labels and stubs).
 *   - No emojis.
 *   - Sentence case for labels, facet labels, micro-lines, and stub
 *     messages. Uppercase reserved for the `Placeholder` badge only.
 *   - No terminal punctuation on labels, facet labels, or micro-lines.
 *   - Present-active register; descriptive, never addressing the user.
 *   - No "your" in clinical-facing prose.
 *   - No imperative verbs.
 *
 * If you change a string here, update PD-887 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export { interpolate } from "./profile-hero-copy";

export const HEALTH_BASICS_COPY = {
  fields: {
    allergies: {
      label: "Allergies",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Allergies: {value}",
      ariaTemplateLiveZero: "No allergies recorded for {firstName}",
      ariaTemplateAbsent: "Allergies not yet recorded for {firstName}",
    },
    conditions: {
      label: "Conditions",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Conditions: {value}",
      ariaTemplateLiveZero: "No conditions recorded for {firstName}",
      ariaTemplateAbsent: "Conditions not yet recorded for {firstName}",
    },
    medications: {
      label: "Medications",
      microLineLiveZero: "None recorded",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Medications: {value}",
      ariaTemplateLiveZero: "No medications recorded for {firstName}",
      ariaTemplateAbsent: "Medications not yet recorded for {firstName}",
    },
    primaryProvider: {
      label: "Primary provider",
      facetPhone: "Phone",
      facetEmail: "Email",
      microLineAbsent: "Not yet recorded",
      ariaTemplateLive: "Primary provider: {value}",
      ariaTemplateAbsent:
        "Primary provider not yet recorded for {firstName}",
    },
    insurance: {
      label: "Insurance",
      placeholderValue: "—",
      microLine: "Not yet on file",
      badge: "Placeholder",
      ariaTemplate:
        "Insurance for {firstName} — not yet on file, placeholder",
      stubMessage:
        "Insurance details (plan, member ID, group number) will live here once we model them. {firstName}'s insurance isn't on file yet.",
    },
  },
  defensiveEmpty: {
    value: "—",
    microLine: "Not yet recorded",
  },
} as const;

export type HealthBasicsCopy = typeof HEALTH_BASICS_COPY;
```

---

## Appendix B — PD-855 §E Appendix A amendment (diff)

This amendment is filed as a comment on PD-855 under PD-887's authority. PD-855's §E Appendix A "Verbatim copy table" is amended as follows:

**Before (9 rows):**

| # | Key | Element | Verbatim text |
|---|---|---|---|
| 1 | `personal-information.label` | `<h2>` | `Personal information` |
| 2 | `personal-information.description` | `<p>` | `Identity, contact details, and demographic information.` |
| 3 | `medical-records.label` | `<h2>` | `Medical records` |
| 4 | `medical-records.description` | `<p>` | `Uploaded clinical documents, sorted by date and category.` |
| 5 | `health-timeline.label` | `<h2>` | `Health timeline` |
| 6 | `health-timeline.description` | `<p>` | `Chronological view of medical events, appointments, and milestones.` |
| 7 | `shared-access.label` | `<h2>` | `Shared access` |
| 8 | `shared-access.description` | `<p>` | `Caregivers, providers, and family members with access to this profile.` |
| 9 | `STUB_NOTE` | `<p>` | `Section not yet implemented.` |

**After (11 rows — two new rows inserted at positions 3 / 4; the old rows 3–9 renumber to 5–11):**

| # | Key | Element | Verbatim text |
|---|---|---|---|
| 1 | `personal-information.label` | `<h2>` | `Personal information` |
| 2 | `personal-information.description` | `<p>` | `Identity, contact details, and demographic information.` |
| **3** | **`health-basics.label`** | **`<h2>`** | **`Health basics`** |
| **4** | **`health-basics.description`** | **`<p>`** | **`Allergies, conditions, medications, and primary care — at a glance.`** |
| 5 | `medical-records.label` | `<h2>` | `Medical records` |
| 6 | `medical-records.description` | `<p>` | `Uploaded clinical documents, sorted by date and category.` |
| 7 | `health-timeline.label` | `<h2>` | `Health timeline` |
| 8 | `health-timeline.description` | `<p>` | `Chronological view of medical events, appointments, and milestones.` |
| 9 | `shared-access.label` | `<h2>` | `Shared access` |
| 10 | `shared-access.description` | `<p>` | `Caregivers, providers, and family members with access to this profile.` |
| 11 | `STUB_NOTE` | `<p>` | `Section not yet implemented.` |

**Propagation consequences (PD-855 §F §8 invariant):**

- `PROFILE_SECTIONS.length` moves from 4 to 5 (PD-3783 edits).
- `loading.tsx` skeleton count moves from 4 to 5 (PD-3783 edits).
- PD-855 §D L7 ("skeleton-count parity with registry") gate requires re-verification — PD-888 re-runs.
- PD-855 §D L20 ("loading shell layout matches final shell") gate requires re-verification — PD-888 re-runs.
- PD-855 §E G5 / G6 / G7 / G17 (registry-count-dependent gates) require re-verification — PD-888 re-runs.
- PD-855 §F §7 banned-strings master list gains three entries scoped to Health Basics only: `your`, `Unknown` (as a UI micro-line), and imperative verbs (§4).

---

## Appendix C — Per-fixture × per-field render matrix

PD-888 uses this as the baseline for the per-fixture-branches sibling scenario. Assumes PD-3783 seeds `son-ethan.medications = []` per §2.7's coverage gap.

| Fixture id | Allergies | Conditions | Medications | Primary provider | Insurance |
|---|---|---|---|---|---|
| `self` | Absent: `—` + `Not yet recorded` | Absent | Absent | Absent | Placeholder: `—` + `Not yet on file` + `Placeholder` badge |
| `sophia` | Live: `Peanuts (anaphylaxis)` | Absent | Absent | Live (all facets): `Dr. Helen Carter` + `Phone 555-0142` + `Email helen.carter@example.com` | Placeholder |
| `james` | Absent | Live: `Type 2 diabetes`, `Hypertension` | Live: `Metformin 500 mg, twice daily`, `Lisinopril 10 mg, daily` | Live (name only): `Dr. Ahmed Khan` | Placeholder |
| `margaret` | **Live-zero**: `—` + `None recorded` | Live: `Osteoarthritis` | Absent | Absent | Placeholder |
| `baby-liam` | Absent | Absent | Absent | Absent | Placeholder |
| `uncle-robert` | Live: `Shellfish`, `Latex` | **Live-zero**: `—` + `None recorded` | Live: `Warfarin 5 mg, daily` | Live (name + phone): `Dr. Priya Desai` + `Phone 555-0177` | Placeholder |
| `son-ethan` | Absent | Absent | **Live-zero**: `—` + `None recorded` | Absent | Placeholder |
| Synthesised | Absent | Absent | Absent | Absent | Placeholder (stub message interpolates `Newly created profile` as `{firstName}`) |

**Coverage confirmation:**
- **Allergies** live: ✓ sophia, uncle-robert. live-zero: ✓ margaret. absent: ✓ self, james, baby-liam, son-ethan, synthesised.
- **Conditions** live: ✓ james, margaret. live-zero: ✓ uncle-robert. absent: ✓ self, sophia, baby-liam, son-ethan, synthesised.
- **Medications** live: ✓ james, uncle-robert. live-zero: ✓ son-ethan. absent: ✓ self, sophia, margaret, baby-liam, synthesised.
- **Primary provider** live (all facets): ✓ sophia. live (name only): ✓ james. live (partial): ✓ uncle-robert. absent: ✓ self, margaret, baby-liam, son-ethan, synthesised.
- **Insurance** placeholder: ✓ every fixture.

---

## Appendix D — Telemetry event reference

Single new event id. Slots into `[hero-action]` namespace via widened `trackHeroAction(ProfileDetailActionId, HeroActionContext)`.

| Event id | Action | Producer surface | When it fires | Payload |
|---|---|---|---|---|
| `view-insurance-stub` | Insurance row tapped | Health Basics section | Synchronously inside `handleInsuranceTap`, BEFORE `setActiveStub(...)` and BEFORE `setTimeout(...)` | `{action: 'view-insurance-stub', profileId: string, profileType: ProfileType, at: ISO8601 string}` |

**Same-shape parallels for analytics joining:**
- `view-identifiers-stub` (PD-883 §6 — Personal Information section)
- `view-medications-stub` (PD-876 §6 — Active medications card, cards row)
- `view-providers-stub` (PD-876 §6 — Linked providers card, cards row)
- `edit-profile-stub` (PD-870 §6 — Edit profile button, hero)

All five `*-stub` events share the payload shape; analytics consumers can chart "stub-tap rate" across the page by filtering on the `-stub` suffix.

**When the Insurance field is promoted to live (a future ticket models the field):**
- Rename the event id to `view-insurance` (drop `-stub`).
- Update §6.2 to ratify the new id.
- Update this appendix.
- Update PD-3783's component to remove the stub-message logic (or repurpose it for insurance-edit affordance).
- Compile-time enum membership surfaces every stale call site in one `tsc` pass.

---

## §8 — Out of scope (deferred / intentionally absent)

- **Edit affordance** — read-only at v1 (§5.1); editor lives on the hero's `Edit profile` button (PD-870 §6 stub → PD-904 real drawer).
- **Per-field validation** — no inputs at v1.
- **Modelling Insurance** — what constitutes an insurance record (plan + member ID + group? carrier + policy? eligibility integration?) is product work for a future ticket. v1 reserves the row.
- **Structured medication / condition / allergy types** — v1 treats these as opaque strings. Structured types (`Medication { name, dose, frequency, route, start_date, prescriber }` etc.) are a future concern and do not constrain this v1 spec.
- **Allergy severity indicators** — v1 renders values verbatim, including parenthetical severity qualifiers (`Peanuts (anaphylaxis)`). Semantic severity markers (colour, icon, sorted-by-severity) are a future concern.
- **Interaction warnings** — no drug-interaction or allergy-medication conflict detection at v1.
- **Locale / unit handling** — medication dose strings render as supplied (`500 mg` verbatim); locale-aware units are a v2 concern.
- **Provider role / specialty** — v1 renders only `name` / `phone` / `email`. Specialty, affiliation, address are future concerns.
- **Multiple providers** — v1 tracks one `primaryProvider`. Linked providers (cards row's "Linked providers" card, PD-876 §3.5) cover other providers; a full provider-list section is future work.
- **Insurance card image upload** — v1 has no file-handling. Future ticket.

---

## §9 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-887 | Initial publication. Section placed at registry priority 15 between `personal-information` (10) and `medical-records` (20) with `id: 'health-basics'`, `label: 'Health basics'` (sentence case, 2 words), `description: 'Allergies, conditions, medications, and primary care — at a glance.'` (10 words, sentence case, terminal period, omits `insurance` to avoid advertising a v1 placeholder as a data field). Surface shape adopts PD-883 Option A verbatim (single `<Card>` + vertical `<dl>` stack). Five fields ratified with per-field display rules: Allergies / Conditions / Medications as `<ul>` list fields with Live / Live-zero / Absent three-branch empty-state (using `None recorded` vs. `Not yet recorded` to distinguish backend-answered vs. backend-unqueried); Primary provider as a structured value (`name` + optional `Phone` / `Email` facets); Insurance as placeholder-only (Regime C) with em-dash + `Not yet on file` + `Placeholder` badge + tap-stub message. Schema extensions ratified: `allergies`, `conditions`, `medications` as `string[] \| null` on the wire → `string[] \| undefined` on the domain; `primary_provider: {name, phone, email} \| null` on the wire → `PrimaryProvider \| undefined` on the domain. No schema extension for Insurance (deferred). Fixture seeding plan covers all 5 fields × 4 regimes (Live / Live-zero / Absent / Placeholder); coverage matrix identifies one gap (`medications: []` live-zero) that PD-3783 fills by seeding `son-ethan.medications = []`. Tone gates inherit PD-833 + PD-870 + PD-876 + PD-883 + PD-855 §F, with three hardened additions scoped to this section: `your` banned in clinical-facing prose, `Unknown` banned as a UI micro-line, imperative verbs banned. `Placeholder` badge ratified as the only uppercase token in the section. Telemetry: `HEALTH_BASICS_ACTION_IDS = ['view-insurance-stub']` as a sibling closed-enum (Shape B); widens `ProfileDetailActionId` (no-op since PD-3267 + PD-884 already accepted the union). Interaction surface: insurance row has tap-stub mechanics mirroring PD-876 §5.3 / PD-883 §5.2 verbatim (single-slot `<div role="status">`, 6000 ms auto-dismiss, re-tap timer reset, unmount cleanup); other four rows are read-only with no hover / focus affordance. Registry-length-parity (PD-855 §F §8) propagation documented: `loading.tsx` skeleton count 4 → 5 (PD-3783 edits); PD-855 §D L7 / L20 and §E G5 / G6 / G7 / G17 gates re-verified by PD-888. PD-855 §E Appendix A amendment filed (Appendix B of this doc): two new rows at positions 3 / 4; old rows 3–9 renumber to 5–11; `STUB_NOTE` renumbers from row 9 to row 11. Appendix A carries the verbatim `HEALTH_BASICS_COPY` constant ready for PD-3783. Appendix C carries the 8-fixture × 5-field render matrix for PD-888. Appendix D carries the single-event telemetry reference. Acceptance gate has 25 points covering registry shape, registry-length-parity propagation, Appendix A amendment filing, per-field display contracts, Live / Live-zero / Absent distinction, placeholder row mechanics, stub mechanics, telemetry breadcrumb, tone gates, verbatim-microcopy sweep, no-ticket-IDs-in-DOM sweep, heading hierarchy, accessibility, touch targets, synthesised-profile parity, card uniformity, provider-facet-absence branch, list render order, free-text qualifier handling, no-duplicated-heading rule, no-`<h3>` rule, schema-extension parity, fixture coverage, and banned-strings propagation. Out-of-scope section enumerates 10 deferred items including the editor, per-field validation, insurance modelling, structured types, severity indicators, interaction warnings, locale handling, provider specialty, multi-provider support, and insurance card upload. |
