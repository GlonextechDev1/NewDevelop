# PD-902 — Tab Shell Panels Microcopy and Guidance

> **Parent story:** [PD-900 — Task 9.8 Build Tab Shell Panels](https://glonextech.atlassian.net/browse/PD-900) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-902 — Write Microcopy and Guidance for Tab Shell Panels](https://glonextech.atlassian.net/browse/PD-902)
> **Sibling subtasks under PD-900:** [PD-901 — Document Tab Shell Panel Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-901) (Done after PD-902 lands) · [PD-903 — Test Tab Shell Panels Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-903) (Done after PD-901 lands).
>
> **Load-bearing decision:** PD-900 ships with no dedicated **Build** subtask (unlike PD-889 which spawned PD-3837). This spec **absorbs the build** — the three new shell panel components (`MedicalRecordsSection.tsx`, `HealthTimelineSection.tsx`, `SharedAccessSection.tsx`) and their copy modules (`medical-records-copy.ts`, `health-timeline-copy.ts`, `shared-access-copy.ts`) land alongside this document so PD-901 (docs) and PD-903 (QA) audit a frozen surface.
>
> **Sibling specs already shipped under Part 1 (reading order):**
>
> - [`docs/usability/pd-876-personal-information-section-copy.md`](./pd-876-personal-information-section-copy.md) — first section-scale microcopy spec (Personal information, priority 10). Established the Regime-A "Live, Live-zero, Absent" branching pattern and the §4 tone-gate scaffold.
> - [`docs/usability/pd-883-personal-info-additional-fields-copy.md`](./pd-883-personal-info-additional-fields-copy.md) — Personal Information "Add additional identifier" chip microcopy (complementary to PD-876).
> - [`docs/usability/pd-887-health-basics-section-copy.md`](./pd-887-health-basics-section-copy.md) — Health basics (priority 15); introduced row-scale Regime C for the Insurance row, the `Placeholder` badge chrome, and the three-regime Live/Live-zero/Absent taxonomy for interior rows.
> - **[`docs/usability/pd-890-profile-notes-section-copy.md`](./pd-890-profile-notes-section-copy.md)** — **PD-902's closest sibling** — Profile notes (priority 35); introduced **section-scale Regime C** (every fixture renders an identical card; no per-fixture branching), the four-facet preview list pattern, and the "no `your`, no imperative verbs, no lowercase `placeholder` as body word" hardened bans. PD-902 extends Regime C from 1 section to **4 sections** (Medical records / Health timeline / Profile notes / Shared access).
> - [`docs/usability/pd-896-tab-navigation-copy.md`](./pd-896-tab-navigation-copy.md) — Tab/section navigation microcopy (the `ProfileSectionNav` landmark labels). Establishes the closed-prop-surface rationale PD-902 inherits per panel.
>
> **Operational reference for the shell already in place:** [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) §5 (v1-seed) and [`docs/architecture/pd-892-profile-notes-section-implementation.md`](../architecture/pd-892-profile-notes-section-implementation.md) §1 (the component template PD-902's three panels copy line-for-line).
>
> **Scope of PD-902 — the three registry entries still routed through `SectionStub`:**
>
> | Registry id | Label | Icon | Priority | PD-902 deliverable |
> |---|---|---|---|---|
> | `medical-records` | Medical records | `FileText` | 20 | `MedicalRecordsSection` (new) |
> | `health-timeline` | Health timeline | `Activity` | 30 | `HealthTimelineSection` (new) |
> | `shared-access` | Shared access | `Users` | 40 | `SharedAccessSection` (new) |
>
> **Deliberately NOT in scope:**
>
> - `personal-information` (PD-876 / PD-880) — already a bespoke Regime-A panel (`PersonalInformationSection.tsx`). Unchanged by PD-902.
> - `health-basics` (PD-887 / PD-885) — already a bespoke Regime-A/B/C panel (`HealthBasicsSection.tsx`). Unchanged by PD-902.
> - `profile-notes` (PD-890 / PD-3837) — already a bespoke Regime-C panel (`ProfileNotesSection.tsx`). Unchanged by PD-902; it is the **template** PD-902's three panels copy.
> - `SectionStub.tsx` — the generic stub component. After PD-902, no registry entry routes through it. The module remains in the repo as a fallback utility.
> - `ProfileDetailShell.tsx`, `page.tsx`, `loading.tsx`, `section-registry.ts` (except for 3 `Component:` field swaps), `hero-telemetry.ts`, `tab-navigation-copy.ts`, `types.ts`, `dto/profile.ts`, `mappers/profile.ts`, `_mocks/profile-fixtures.ts` — unchanged.

---

## 1. Surface placement

### 1.1 Why bespoke shell panels per registry entry?

The generic `SectionStub` (PD-865) renders a single sentence — "Section not yet implemented." — in a dashed-border card. It was designed as a v1-seed placeholder to let the shell ship before Block B authors replaced each entry with the real implementation.

After Part 1 shipped Personal information (PD-880), Health basics (PD-885), and Profile notes (PD-889), three registry entries remained routed through `SectionStub`:

- `medical-records` (priority 20)
- `health-timeline` (priority 30)
- `shared-access` (priority 40)

PD-900's acceptance criterion is **"profile page structure is future-proof"**, interpreted as: every registry entry must render its own semantically-named shell component (even when the contents are placeholder), so that (a) future live implementations extend a pre-named component file rather than forking from a generic stub, (b) QA gates per section can reference a stable file path, (c) the production bundle no longer ships the generic stub, and (d) each panel owns its own microcopy module in the same pattern as sibling sections.

PD-902 ships three new bespoke shell panels, all following the `ProfileNotesSection` template (Regime C at section scale, zero interactive affordances, server component, closed prop surface). The single divergence between the three panels is their copy source — each reads from a section-specific copy module.

### 1.2 Placement on the page

Each panel renders inside `<ProfileDetailShell>`'s `sections` slot, composed by `src/app/(protected)/family-vault/[profileId]/page.tsx` via the standard registry-mapping fragment:

```
<section id="section-<registry-id>" aria-labelledby="section-<registry-id>-heading">
  <h2 id="section-<registry-id>-heading">{section.label}</h2>
  <p>{section.description}</p>
  <section.Component profile={profile} />   ← PD-902 ships this for the three registry entries
</section>
```

The page-owned `<h2>` and description `<p>` are unchanged — they come from the registry entry's `label` and `description` fields, both of which were frozen at PD-865 §5 and are **not** re-litigated by this spec. PD-902 only authors the **inner Card body** for each of the three panels.

### 1.3 Composition (per panel — identical to PD-890 §1.3)

```
<Card>
  <CardContent>
    <div flex>                      — horizontal flow row
      <p>{intro}</p>
      <span>{Placeholder}</span>    ← small uppercase badge chrome
    </div>
    <ul>
      <li>{facet 1}</li>
      <li>{facet 2}</li>
      <li>{facet 3}</li>
      <li>{facet 4}</li>
    </ul>
  </CardContent>
</Card>
```

No sub-regions beyond the two blocks (intro-with-badge flex row, then the facet list). No sub-headings inside the Card body — PD-892 §2 + PD-897 §1 contract item C10 ratify zero `<h2>` / `<h3>` / `<h4>` inside section bodies.

### 1.4 Registry invariants re-verified

- **`PROFILE_SECTIONS.length === 6`** — unchanged. PD-902 does not add or remove sections.
- **Loading skeleton count === 6** — unchanged. `loading.tsx` is untouched.
- **Nav item count === 6** — unchanged. PD-894's `ProfileSectionNav` already lists all six sections.
- **`SECTION_NAV_ACTION_IDS.length === 6`** — unchanged. The telemetry ids for the three panels (`view-section-medical-records`, `view-section-health-timeline`, `view-section-shared-access`) shipped under PD-899 and remain click-only (they fire when the user clicks the nav item, not when viewing the panel content).

The 4-term registry-length-parity chain (PD-898 ADR-6, PD-897 S16) holds at N = 6.

---

## 2. Per-section contents

### 2.1 Medical records (priority 20, icon `FileText`)

**Registry `label`:** `Medical records` (sentence case; unchanged from PD-865 §5).
**Registry `description`:** `Uploaded clinical documents, sorted by date and category.` (unchanged from PD-865 §5 v1-seed).

**Card body — `intro` string (one sentence, one em-dash U+2014):**

> Medical records live here — clinical documents, lab results, and correspondence organised by date and category.

**Card body — `facets` (four items; no terminal punctuation; no curly apostrophes in this panel):**

1. Clinical documents, lab results, and correspondence
2. Sorted by date and filterable by category
3. Attachments linked to the source appointment
4. Visible to anyone granted shared access

**Card body — `badge`:** `Placeholder` (capital P; rendered uppercase via CSS chrome).

**Section-scoped bans (adds to §4 shared bans):**

- No `your records` — the section is read-only at v1 and descriptive; possessive pronouns address the user prematurely.
- No `upload` / `import` / `download` as imperative verbs — the v1 panel is zero-affordance; verbs leak a mental model of the future CTA surface.
- No `patient` in body copy — the product voice (PD-855 §2) prefers `profile` or the profile-type-specific label; `patient` is a clinician-facing register we have not scoped in yet.

### 2.2 Health timeline (priority 30, icon `Activity`)

**Registry `label`:** `Health timeline` (sentence case).
**Registry `description`:** `Chronological view of medical events, appointments, and milestones.` (unchanged from PD-865 §5).

**Card body — `intro` string:**

> A timeline lives here — appointments, milestones, and clinical events in the order they happened.

**Card body — `facets`:**

1. Appointments, admissions, and milestones
2. Medication changes and immunisations
3. Entries anchored to the date they occurred
4. Context a provider would want at a glance

**Card body — `badge`:** `Placeholder` (capital P; uppercase CSS chrome).

**Section-scoped bans:**

- No `your timeline` — same rationale as §2.1.
- No `history` as a synonym for `timeline` in body copy — the registry label is `Health timeline`; using `history` interchangeably drifts the mental model (History implies a chronological record with gaps already filled; Timeline implies an active, continuing sequence).
- No clinical-register words (`diagnosis`, `prognosis`, `aetiology`, `pathology`) in the facet list — the panel is family-facing; clinical register is Phase 2 once provider-side integrations land.

### 2.3 Shared access (priority 40, icon `Users`)

**Registry `label`:** `Shared access` (sentence case).
**Registry `description`:** `Caregivers, providers, and family members with access to this profile.` (unchanged from PD-865 §5).

**Card body — `intro` string:**

> Shared access lives here — the people granted view or edit rights to this profile.

**Card body — `facets`:**

1. Family members with view or edit rights
2. Caregivers added by the profile owner
3. Providers granted read-only access
4. Invites pending acceptance or revocation

**Card body — `badge`:** `Placeholder` (capital P; uppercase CSS chrome).

**Section-scoped bans:**

- No `your family` / `your circle` / `loved ones` — `loved ones` was banned at `profile-notes` scale (PD-890 §4) for sentimental register drift; re-ratified here for `shared-access`. `Family members` and `caregivers` are the canonical role-nouns.
- No `permission` as a synonym for `access` in body copy — PD-855 §2 product-voice register prefers `access` (less adversarial, closer to healthcare UX norms). `Permission` is fine as an internal API term; not fine as a surface-visible body word.
- No `admin` / `owner` (lowercase common-noun) as body word — `profile owner` is permissible because `owner` is role-scoped by the possessive `profile`; `admin` or bare `owner` drift toward an SaaS-permissions mental model that does not fit a family-vault product.

---

## 3. Empty-state regime

### 3.1 Regime C at section scale — extended from 1 section to 4 sections

PD-890 introduced **Regime C at section scale** for Profile notes: every profile fixture renders an identical card; no Live / Live-zero / Absent branching.

PD-902 extends Regime C to **three more sections**. After this spec lands, Regime C is the v1 stance for four of the six registry entries:

| Section | Regime | Rationale |
|---|---|---|
| `personal-information` | A (Live/Live-zero/Absent per field) | Identity fields are always populated somehow (even Live-zero fallbacks are per-field, not per-section). |
| `health-basics` | Mixed (A for Allergies / Conditions / Medications; C for Insurance) | Partially-live section; per-row regime decision. |
| `medical-records` | **C (section scale)** | v1 surface is placeholder; no fixture data; no per-fixture variation. |
| `health-timeline` | **C (section scale)** | v1 surface is placeholder. |
| `profile-notes` | **C (section scale)** | v1 surface is placeholder. (PD-890 introduced this stance.) |
| `shared-access` | **C (section scale)** | v1 surface is placeholder. |

Note that only `personal-information` and `health-basics` escape Regime C at v1. The three new PD-902 panels, plus Profile notes, form a four-panel Regime-C cluster — two-thirds of the profile-detail page's section stack is placeholder at v1.

### 3.2 Fixture neutrality

Every canonical fixture (`self`, `sophia`, `james`, `margaret`, `uncle-robert`, `son-ethan`, `baby-liam`) plus any synthesised id (e.g. `random-xyz-99`) renders the identical card body for each of the three PD-902 panels. No per-fixture interpolation, no per-fixture branching, no per-fixture copy variation.

QA verifies this in PD-903 by loading all eight shapes and side-by-side comparing each of the three panels. Any divergence between fixtures is Severity High under the PD-891 sibling precedent.

### 3.3 When Regime C retires (per panel)

Each panel moves out of Regime C independently when its backing data + interaction surface ships. The retirement path is always:

1. Add the domain type (`type MedicalRecord`, `type TimelineEntry`, `type SharedAccessGrant`) to `src/lib/profile-detail/types.ts`.
2. Extend the fixture corpus with per-profile variation.
3. Replace the section component's Card body with a Regime-A / Regime-B render path.
4. Amend this spec's §2.X sub-section with the new copy contract.
5. Remove the section-scoped `Placeholder` badge.
6. Add a `<PANEL>_ACTION_IDS` enum to `hero-telemetry.ts` if interaction events land (PD-890 §6.1 Shape B pattern).

Until a panel retires from Regime C, it remains fixture-neutral and zero-affordance.

---

## 4. Tone and guidance gates

### 4.1 Shared bans (inherited from PD-855 §5 / PD-870 §5.1 / PD-876 §4.1 / PD-883 §4 / PD-887 §4 / PD-890 §4)

- No exclamation marks — anywhere, including ARIA attributes.
- No emojis.
- Sentence case only for intro / facet / badge source strings.
- Uppercase reserved for CSS chrome on the `Placeholder` badge; source string is `Placeholder` (capital P, rest lowercase).
- No terminal punctuation on facet list items.
- No ASCII `--` (double-hyphen); em-dashes are U+2014.
- No ASCII `'` (straight apostrophe) in body prose; curly apostrophe is U+2019. (None of the three PD-902 panels contain apostrophes in their v1 copy; this ban applies prospectively.)
- No `your` / `Your` addressing the user in any panel body copy — descriptive voice only.
- No imperative verbs in panel bodies (`Add`, `Edit`, `Manage`, `Remove`, `Click`, `Tap`, `Go to`, `Jump to`, `Open`) — v1 is zero-affordance.
- No `Coming soon`, `Coming in v2`, `Future release`, `TBD`, `N/A`, `Empty`, `None`, `No data`, `Not provided`, `Missing`, `Unknown`, `Optional`.
- No lowercase `placeholder` as a body word — the `Placeholder` badge (capital P in source, uppercase CSS) is the only acceptable surface for the word.
- No `loved ones` / `dear ones` / sentimental possessives — register drift from descriptive to emotive.

### 4.2 Per-panel hardened bans

In addition to §4.1, each panel carries a small drift guard tuned to its subject matter:

**Medical records (§2.1):** no `patient`, no `upload` / `import` / `download` as imperative verbs, no `your records`.
**Health timeline (§2.2):** no `history` as a synonym for `timeline`, no `diagnosis` / `prognosis` / `aetiology` / `pathology` clinical-register words, no `your timeline`.
**Shared access (§2.3):** no `loved ones`, no `permission` as a synonym for `access`, no `admin` / bare `owner` as a body word, no `your family`.

### 4.3 Glyph contract

Each of the three `intro` strings contains exactly one em-dash (U+2014). Each registry `description` string (inherited, unchanged) also contains exactly **one or zero** em-dashes per the PD-865 §5 v1-seed — Medical records and Health timeline's descriptions carry zero em-dashes; Shared access's description carries zero em-dashes.

Per-panel em-dash count in the rendered DOM (body + registry-owned description above):

| Panel | Body em-dashes | Registry-description em-dashes | Total in section |
|---|---|---|---|
| Medical records | 1 | 0 | 1 |
| Health timeline | 1 | 0 | 1 |
| Shared access | 1 | 0 | 1 |

QA verifies this in PD-903 via the DevTools Console probe.

---

## 5. Interaction surface

### 5.1 Zero interactive affordances per panel (inherited from PD-890 §5.1)

Every one of the three PD-902 panels carries:

- No `<button>`, no `<a>` (except possibly the page-owned `<h2>` heading anchor, which is owned by `page.tsx`, not the panel).
- No `role="button"`.
- No `tabIndex` attribute.
- No `onClick` handler.
- No `role="status"` live region.
- No `contenteditable`.
- No `<input>`, `<textarea>`, `<select>`, `<form>`.
- No hover transitions.
- No focus rings (there are no focusable descendants).
- No entrance / exit animations.
- No CTAs.
- No "Notify me when available" subscription seam.
- No tap-to-reveal, no disclosure, no modal.

Tab / Shift-Tab / Enter / Space / Esc keyboard interactions have **no effect** inside any of the three panels — the keyboard traversal skips the panel bodies entirely, flowing from the page-owned `<h2>` straight to the next interactive surface on the page (nav item, breadcrumb, footer).

### 5.2 Why zero affordances is the right v1 stance

- **Data model not yet landed.** Medical records, Health timeline entries, and Shared access grants all need domain types (`MedicalRecord`, `TimelineEntry`, `SharedAccessGrant`) that PD-902 explicitly does not author. Shipping an "Add" affordance against no backing type would create a dead button.
- **Placement informed by user data.** PD-902's four-facet previews are a *preview* of the planned data shape. We ship placeholder copy now to establish the visual footprint and get product-design feedback before committing to a data model.
- **Regime C consistency.** Profile Notes (PD-890) set the precedent; the three PD-902 panels follow it. Users reading the page see a consistent "these sections will be populated later" visual language.

### 5.3 Editing stance

Each of the three panels is **read-only at v1**. No Add-a-record / Add-a-timeline-entry / Invite-someone affordance. The Add-surface mechanics will land with the panel's data model in future tickets.

---

## 6. Telemetry contract

### 6.1 Deliberate non-stance (per panel) — no panel-level events at v1

PD-902 adds **zero** telemetry ids. The three panels have no interactive surfaces; there are no events to emit.

The nav-click action ids `view-section-medical-records`, `view-section-health-timeline`, `view-section-shared-access` already shipped under PD-899 as part of the `SECTION_NAV_ACTION_IDS` enum in `src/lib/profile-detail/hero-telemetry.ts`. These fire when the user clicks the corresponding nav item in `ProfileSectionNav` — **they do not fire on panel render, on scroll, on deep-link, or on any panel-body interaction** (because there are no panel-body interactions at v1).

When a future ticket promotes any of the three panels from Regime C to Regime A / B, a sibling `<PANEL>_ACTION_IDS` enum lands in the same tsc-visible diff per the Shape B precedent (PD-876 §6.3 / PD-878 ADR-6 / PD-887 §6.1 / PD-890 §6.1). The widening adds the panel-scoped ids to the `ProfileDetailActionId` union; no breaking change.

### 6.2 Invariant at ship

The `SECTION_NAV_ACTION_IDS` enum length must equal `PROFILE_SECTIONS.length` (the 4th term of the PD-898 ADR-6 invariant chain). This holds at 6 throughout PD-902. No future ticket can add a panel to the registry without updating the enum; no future ticket can add an enum id without updating the registry. The invariant is runtime-guarded in PD-897 S16 and re-verified in PD-903.

---

## 7. 17-point acceptance gate (per panel)

Each of the three PD-902 panels must pass **17 source-checkable acceptance points** before PD-902 can close. The gate is copied from PD-890 §7 and re-parametrised per panel. Three panels × 17 gate points = **51 gate points total**.

Pattern (identical for each panel; replace `<PANEL>` with `MedicalRecords` / `HealthTimeline` / `SharedAccess`):

1. `<PANEL>Section.tsx` exists and default-exports a server component named `<PANEL>Section`.
2. The component signature is `function <PANEL>Section({ profile }: { profile: DetailProfile })` — `profile` is declared for sibling-parity and unused.
3. The component renders one `<Card>` containing one `<CardContent>` with `className="flex flex-col gap-sm"`.
4. `<CardContent>` contains exactly two direct children: a horizontal flex `<div>` (intro row) and a `<ul>` (facet list).
5. The horizontal flex `<div>` contains one `<p>` (the intro) and one `<span>` (the Placeholder badge).
6. The `<ul>` contains exactly four `<li>` children in registry-spec order.
7. The intro `<p>` text content matches the §2.X `intro` string verbatim (including U+2014 em-dash).
8. The four `<li>` text contents match the §2.X `facets` tuple verbatim, in order, with no terminal punctuation.
9. The badge `<span>` text content is `Placeholder` (capital P); rendered uppercase via CSS `text-transform: uppercase`.
10. The badge `<span>` styles match the PD-890 chrome: `rounded-sm bg-border/60 px-xs py-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground`.
11. The Card contains zero interactive elements (`<button>`, `<a>`, `role="button"`, `tabIndex`, `onClick`, `role="status"`, `contenteditable`, `<input>`, `<textarea>`, `<select>`, `<form>`).
12. The Card contains zero `<h2>` / `<h3>` / `<h4>` elements.
13. The component is a **server component** — no `"use client"` directive.
14. The copy module `<panel>-copy.ts` exists and exports `<PANEL>_COPY` + `<PANEL>Copy` type.
15. The barrel `index.ts` re-exports the default component, the copy constant, and the copy type.
16. The registry `section-registry.ts` `Component:` field for the matching registry entry points to the new component, not `SectionStub`.
17. The banned-string sweep passes: none of the shared bans (§4.1) or per-panel hardened bans (§4.2) appear in the rendered DOM or the source copy constant.

### 7.1 Shared-across-panels additional gate points

Beyond the 51 per-panel points, PD-902 also verifies these cross-panel invariants:

- **SA1** `PROFILE_SECTIONS.length === 6` after the 3 `Component:` field swaps.
- **SA2** No registry entry routes through `SectionStub` after PD-902 (production-use retirement).
- **SA3** `SectionStub.tsx` remains in the repo (safe fallback for future rollback) and remains compilable.
- **SA4** The 4-term registry-length-parity invariant (PD-898 ADR-6) holds at N = 6 after PD-902.
- **SA5** PD-894's `ProfileSectionNav` continues to list all six sections in the correct order; the active-indicator scrollspy flips correctly as the user scrolls through the page (PD-897 S5 contract).
- **SA6** The page renders with no hydration warnings.
- **SA7** No new client-bundle chunks ship — all three new panels are server components (same as ProfileNotesSection).

---

## Appendix A — Verbatim copy constants

These three modules are the truth source. If any rendered string diverges from these values, it is drift.

### A.1 `src/components/profile-detail/medical-records-copy.ts`

```ts
export const MEDICAL_RECORDS_COPY = {
  intro:
    "Medical records live here \u2014 clinical documents, lab results, and correspondence organised by date and category.",
  facets: [
    "Clinical documents, lab results, and correspondence",
    "Sorted by date and filterable by category",
    "Attachments linked to the source appointment",
    "Visible to anyone granted shared access",
  ],
  badge: "Placeholder",
} as const;

export type MedicalRecordsCopy = typeof MEDICAL_RECORDS_COPY;
```

### A.2 `src/components/profile-detail/health-timeline-copy.ts`

```ts
export const HEALTH_TIMELINE_COPY = {
  intro:
    "A timeline lives here \u2014 appointments, milestones, and clinical events in the order they happened.",
  facets: [
    "Appointments, admissions, and milestones",
    "Medication changes and immunisations",
    "Entries anchored to the date they occurred",
    "Context a provider would want at a glance",
  ],
  badge: "Placeholder",
} as const;

export type HealthTimelineCopy = typeof HEALTH_TIMELINE_COPY;
```

### A.3 `src/components/profile-detail/shared-access-copy.ts`

```ts
export const SHARED_ACCESS_COPY = {
  intro:
    "Shared access lives here \u2014 the people granted view or edit rights to this profile.",
  facets: [
    "Family members with view or edit rights",
    "Caregivers added by the profile owner",
    "Providers granted read-only access",
    "Invites pending acceptance or revocation",
  ],
  badge: "Placeholder",
} as const;

export type SharedAccessCopy = typeof SHARED_ACCESS_COPY;
```

---

## Appendix B — Registry wiring diff

`src/components/profile-detail/section-registry.ts` changes under PD-902:

```diff
+ import HealthTimelineSection from "@/components/profile-detail/HealthTimelineSection";
+ import MedicalRecordsSection from "@/components/profile-detail/MedicalRecordsSection";
  import PersonalInformationSection from "@/components/profile-detail/PersonalInformationSection";
  import ProfileNotesSection from "@/components/profile-detail/ProfileNotesSection";
- import SectionStub from "@/components/profile-detail/SectionStub";
+ import SharedAccessSection from "@/components/profile-detail/SharedAccessSection";

  // ... registry entries ...

    {
      id: "medical-records",
      // ...
-     Component: SectionStub,
+     Component: MedicalRecordsSection,
    },
    {
      id: "health-timeline",
      // ...
-     Component: SectionStub,
+     Component: HealthTimelineSection,
    },
    // ...
    {
      id: "shared-access",
      // ...
-     Component: SectionStub,
+     Component: SharedAccessSection,
    },
```

The `import SectionStub` line is removed from the registry because no entry references it after PD-902. The module remains in the repo (`src/components/profile-detail/SectionStub.tsx`) and remains barrel-re-exported for rollback safety.

---

## Appendix C — SectionStub retirement note

### C.1 Before PD-902

- `SectionStub.tsx` was the v1 `Component` for three registry entries (`medical-records`, `health-timeline`, `shared-access`).
- Rendered once per entry, producing three identical dashed-border cards with a single sentence ("Section not yet implemented.") in the sections stack.
- Shipped to production.

### C.2 After PD-902

- `SectionStub.tsx` is **retired from production use** — no registry entry references it after Appendix B's diff lands.
- The module stays in the repo and remains barrel-re-exported. Rationale:
  - **Rollback safety.** If PM reviews the three new PD-902 panels and rejects the copy, reverting the three `Component:` field swaps reverts the panels to `SectionStub` without requiring a new file.
  - **Possible future re-use.** If a future ticket introduces a transitional section (added to the registry but not yet ready for a bespoke panel), `SectionStub` is the canonical holding pattern.
  - **Source-level utility.** Other future panels may wish to render `SectionStub` inside a nested sub-region (unlikely, but not contradicted by the module's API).
- The module carries no direct production render path after PD-902 but remains compilable and re-exportable.

### C.3 Expected tree-shaking behaviour

Webpack / Turbopack bundlers should tree-shake `SectionStub.tsx` out of the production chunk after PD-902 — it is only imported from `index.ts` (barrel). Consumers of the barrel that do not destructure `SectionStub` will not pull the module into the client bundle. PD-903 S14 verifies this via a network-panel chunk inspection.

### C.4 Re-instatement procedure

If a rollback is needed:

1. Revert the three `Component:` field changes in `section-registry.ts` back to `SectionStub`.
2. Revert the `import SectionStub` line removal in `section-registry.ts`.
3. Optionally delete the three new `<Panel>Section.tsx` and `<panel>-copy.ts` files.
4. Re-run QA for the stubbed state (trivial — identical to pre-PD-902).

---

## Appendix D — Closed prop surface per panel

Each of the three PD-902 panels takes exactly one prop:

```ts
interface <PANEL>SectionProps {
  profile: DetailProfile;
}
```

The `profile` prop is declared for **interface parity** with `PersonalInformationSection`, `HealthBasicsSection`, and `ProfileNotesSection` — all of which take the same shape. At v1, `profile` is **unused** inside the three PD-902 panels (because Regime C does not branch on profile data). The prop is kept so that future data-aware revisions of the panels can consume `profile.<field>` without breaking the registry's `Component: ComponentType<ProfileSectionProps>` contract.

**Deliberately absent props** (drift guards):

- `activeId` / `isActive` — the panel does not know whether it is the user's current scroll target (that logic lives in `ProfileSectionNav`).
- `onInteract` / `onAction` — zero affordances; no events.
- `variant` / `className` — the panels use fixed chrome; drift into caller-styling would undermine visual parity.
- `children` — the panels own their own body; callers cannot inject.
- `copy` / `overrideCopy` — the panel always reads from its co-located copy module.

This closed prop surface matches PD-896 Appendix D's stance for `ProfileSectionNav`; the same invariant applies here.

---

## Appendix E — Per-fixture uniformity re-ratified

Every one of the three PD-902 panels renders an identical card body across all fixture shapes. The complete fixture matrix from PD-891 §3.3 is re-applied here:

| Shape | URL | Fixture `profileType` | Panel render |
|---|---|---|---|
| A | `/family-vault/self` | `self` | Identical |
| B | `/family-vault/sophia` | `daughter` | Identical |
| C | `/family-vault/james` | `spouse` | Identical |
| D | `/family-vault/margaret` | `parent` | Identical |
| E | `/family-vault/uncle-robert` | `other` | Identical |
| F | `/family-vault/son-ethan` | `son` | Identical |
| G | `/family-vault/baby-liam` | `son` | Identical |
| H | `/family-vault/random-xyz-99` | any | Identical |

The only per-fixture difference page-wide is the page-owned `<h2>` / description / hero / summary / Personal Information / Health basics content — none of that is owned by PD-902.

PD-903 verifies this side-by-side across all eight shapes for each of the three panels.

---

## Change log

| Date | Change | Ticket |
|---|---|---|
| 2026-04-21 | Authored. Microcopy spec + build absorbed for three panels (Medical records / Health timeline / Shared access); SectionStub retired from production use; registry-length-parity invariant re-ratified at N = 6. | PD-902 |

Future edits should append a row here and cite the ticket that motivated the change.
