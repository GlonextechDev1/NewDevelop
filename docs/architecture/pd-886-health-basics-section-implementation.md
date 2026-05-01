# PD-886 — Health Basics Section Implementation Reference

> **Parent story:** [PD-885 — Build Health Basics Section](https://glonextech.atlassian.net/browse/PD-885) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-886 — Document Health Basics Section Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-886) — close-out reference for what landed under PD-887 (microcopy spec), PD-3783 (UI implementation), and PD-888 (cross-device QA plan).
>
> **Companion documents:**
>
> - [`docs/usability/pd-887-health-basics-section-copy.md`](../usability/pd-887-health-basics-section-copy.md) — the **microcopy / interaction spec**. Authoritative source for *what* every string says, *what* every interaction does, *which* regime branch a given fixture renders, *why* a three-branch regime taxonomy (Live / Live-zero / Absent) was chosen for the four clinical list-and-provider fields, *why* Insurance is a Regime-C placeholder with a badge + tap-stub rather than a fifth Regime-B field, *why* the section is read-only at v1 (editor deferred to PD-904), *why* the `Placeholder` badge is the only uppercase-visual token in the profile-detail page. Appendix A is the verbatim copy table; Appendix B documents the regime-propagation consequences for the schema + mapper + fixtures + `loading.tsx`; Appendix C is the per-fixture × per-field matrix. PD-886 is the spec's **operational counterpart**: file inventory, request lifecycle, extension recipes, testing-seam reference, local-dev runbook.
> - [`docs/qa/pd-888-health-basics-section-cross-device-test.md`](../qa/pd-888-health-basics-section-cross-device-test.md) — the **verified contract**. Thirty-six requirements (C1–C36) traced 1:1 to source files; seventeen executable scenarios (S1–S17) covering every regime branch per fixture, the list-semantic `<ul>`/`<li>` structure, the nested-optional provider-facet combinations, the Insurance Regime-C + badge + tap-stub mechanics, the telemetry-payload-shape contract, the registry-length-parity invariant re-verification, and the screen-reader announcement matrix. PD-886's recipes cite PD-888 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-884-personal-info-section-implementation.md`](./pd-884-personal-info-section-implementation.md) — the **closest sibling implementation reference**. The Personal Information section (PD-880) shipped immediately before this surface and established the single-client-component carve-out, the microcopy-module re-export of `interpolate()`, the closed-enum telemetry extension pattern (Shape B), and the page-owned `<h2>` convention. PD-886's ADRs-1 / 2 / 3 / 7 are inherited from PD-884's ADR-1 / 2 / 3 / 6 verbatim (with no re-litigation of the underlying trade-offs). PD-886's ADRs-4 / 5 / 6 / 8 / 9 are **new decisions** specific to this surface's three-branch regime dispatch, the `null`-vs-`[]` semantic distinction, the Regime-C placeholder-with-badge pattern, the Health-Basics-scoped tone-gate additions, and the second propagation of the registry-length-parity invariant.
> - [`docs/architecture/pd-878-profile-summary-cards-implementation.md`](./pd-878-profile-summary-cards-implementation.md) — the **second sibling implementation reference**. The Profile Context Summary Cards subtree (PD-875) is the earliest surface that ratified the closed-enum telemetry pattern and the em-dash sentinel. PD-886's Insurance tap-stub mechanic is patterned on PD-878's stub cards mechanic — same 6-second auto-dismiss, same single-slot `<div role="status">`, same cleanup-on-unmount contract, same `profileId` + `profileType` payload shape.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **third sibling implementation reference**. The hero subtree (PD-869) introduced the telemetry seam (PD-872) and the `interpolate()` helper (PD-871). PD-886 doesn't extend either of those originals — it consumes both via the bridge that PD-878 and PD-884 ratified.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. PD-867 owns the route segment, the shell, the registry, the four state files, and the data path that produces the `profile` prop. PD-886 picks up at the moment `page.tsx`'s `sections.map(...)` mapper invokes the registry entry's `<Component profile={profile} />`, where `Component` is `HealthBasicsSection` (post-PD-3783 registry insertion).
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. ADR-3 (registry-driven section stack) is the constraint PD-886's composition story is built on — see ADR-1 below for the registry-insertion decision.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](../usability/pd-855-page-microcopy-guide.md) — the page-wide microcopy charter. §E Appendix A (registry rows) was amended during PD-887 to include the `health-basics` row. §F §8 (the registry-length-parity invariant) is the cross-cutting contract PD-886 ADR-9 re-verifies.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-884 → PD-887 → PD-886 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-884 explains *the conventions PD-886 inherits* (single client component, telemetry seam, microcopy module pattern, page-owned `<h2>`); PD-887 explains *what every field-row string and interaction means* plus *the three-branch regime taxonomy* unique to this surface; PD-886 (this doc) tells you *which file does what* and *how to extend or retire each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-887](https://glonextech.atlassian.net/browse/PD-887) | §1 — File inventory · §6 — Known limitations |
| UI implementation (single client component + microcopy module + DTO / domain / mapper extensions for four new fields + fixture seeding + telemetry extension + section-registry insertion + `loading.tsx` skeleton parity) | Shipped | [PD-3783](https://glonextech.atlassian.net/browse/PD-3783) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Cross-device test plan + automated gates | Shipped (physical device exec outstanding, does not block this doc) | [PD-888](https://glonextech.atlassian.net/browse/PD-888) | §4 — Local-dev runbook · §5 — Testing seam reference · [`docs/qa/pd-888-health-basics-section-cross-device-test.md`](../qa/pd-888-health-basics-section-cross-device-test.md) |
| Implementation reference (this doc) | Shipped | [PD-886](https://glonextech.atlassian.net/browse/PD-886) | — |
| In-place editor for health-basics fields (incl. Insurance, Allergies, Conditions, Medications, Primary provider) | Deferred | [PD-904](https://glonextech.atlassian.net/browse/PD-904) | §3 — Extension recipes (Recipe D) · §6 — Known limitations |
| Insurance real data model + carrier / plan / member ID storage | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe B) · §6 — Known limitations |
| Medication free-text structured parse (dose + frequency + notes) | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe C-adjacent) · §6 — Known limitations |
| Provider → medical-records cross-link | Deferred — lands with PD-879's medical-records implementation | [PD-879](https://glonextech.atlassian.net/browse/PD-879) (parent) | §6 — Known limitations |
| Locale-aware clinical-string rendering (ICD-10 code lookup, regional allergy taxonomies, localised medication names) | Deferred — shared with PD-874 / PD-878 / PD-884 locale story | — | §3 — Extension recipes (Recipe F) · §6 — Known limitations |
| Grammar branch for `{firstName}'s` possessive in stub messages (`James's` vs `James'` vs the `You's` artefact on the self fixture) | Deferred — content amendment, may require per-fixture grammar rule | — | §6 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands (shared with PD-874 / PD-878 / PD-884) | — | §3 — Extension recipes (Recipe E) · §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate spec doc (PD-887 for health-basics microcopy/interaction, a new `docs/usability/pd-XXX-*.md` for new surfaces). Microcopy belongs in PD-887's Appendix A.

---

## §1 — File inventory

Every file that exists in service of the Health Basics section as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it.

### 1.1 Section UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `HealthBasicsSection.tsx` | PD-3783 | Client component (`"use client"`) — the section's whole UI in one file. Default export. Renders `<Card><CardContent><dl>{five field rows}</dl>{stub message conditionally}</CardContent></Card>`. Owns three local sub-components (`ListFieldRow` for the three array fields, `ProviderFieldRow` for Primary provider, `InsuranceFieldRow` for Insurance), the `STUB_MESSAGE_DURATION_MS` constant (6000 ms), the section-level `activeStub: HealthBasicsActionId \| null` state, the `stubTimerRef` timer ref, the `handleStubTap` callback that emits telemetry then schedules the auto-dismiss, and the `useEffect` cleanup that clears the timer on unmount. Note: unlike `PersonalInformationSection.tsx`, the section does **not** own pure resolution helpers (e.g. no `resolveAllergies(profile)`) — the three-branch regime dispatch is simple enough to live inline in `ListFieldRow` itself (branches on `values === undefined` / `values.length === 0` / otherwise; see C3–C5 in PD-888). | PD-887 §1 (Option A surface shape inherited from PD-883) · §2 (per-field spec) · §3 (three-branch regime taxonomy) · §5 (interaction surface — read-only @ v1, Insurance tap-stub) · §6 (telemetry — Shape B) · ADR-2 below (single client component) · ADR-4 below (three-branch regime dispatch inline in `ListFieldRow`) |
| `health-basics-copy.ts` | PD-887 (spec) · PD-3783 (file) | The single source of truth for every string the section renders: the five field labels, the two facet labels (`Phone`, `Email`), the Live-zero / Absent micro-lines per field, the Insurance placeholder triplet (value `—`, `Not yet on file`, `Placeholder` badge, ARIA template, stub message), and the `defensiveEmpty` fallback. Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only need one import for both surfaces' microcopy concerns (same pattern PD-884 established for `personal-info-copy.ts`). The `as const` narrowing makes `HealthBasicsCopy` a deeply-readonly type. The file is 92 lines; no stub message carries an exclamation mark, no micro-line uses `Unknown`, no template uses the word `your` — the Health-Basics-scoped tone-gate additions (ADR-8) are enforced at authoring time rather than at runtime. | PD-887 Appendix A (verbatim copy table) |
| `section-registry.ts` | PD-865 (created) · PD-882 (`personal-information` entry wired) · **PD-3783 inserted the `health-basics` entry at priority 15** | Routes the section into the page. PD-3783's contribution: **inserted** a new entry (`{ id: 'health-basics', label: 'Health basics', icon: Heart, priority: 15, description: 'Allergies, conditions, medications, and primary care — at a glance.', Component: HealthBasicsSection }`) in the registry list between the existing `personal-information` entry (priority 10) and `medical-records` entry (priority 20). The `Heart` icon is imported from `lucide-react` (joining the existing `User`, `FileText`, `Activity`, `Users` imports) and is used by the future Block C tab nav (PD-893). The `getOrderedProfileSections()` selector sorts by priority ascending, so the new entry lands in slot 2 of 5 without any call-site changes to the page mapper. | PD-864 ADR-3 (registry-driven section stack) · ADR-1 below (composition via registry insertion) |
| `index.ts` | PD-865 (shape) · extended by PD-871 + PD-872 + PD-3267 + PD-882 + **PD-3783** | Barrel — PD-3783 added re-exports for `HealthBasicsSection` (default), `HEALTH_BASICS_COPY`, and `HealthBasicsCopy` (plus the inherited hero / cards / personal-info exports). | — |

### 1.2 Section domain & telemetry layer

| File | Owner | Role | Spec |
|---|---|---|---|
| `src/lib/profile-detail/types.ts` | PD-865 (shape) · PD-871 (`age` + `dob`) · PD-3267 (`updatedAt`) · PD-882 (`Gender`) · **PD-3783 added `PrimaryProvider` interface + four new optional fields** | Defines `DetailProfile` (the UI-shaped, camelCase view-model). PD-3783 added the `PrimaryProvider` interface (`name: string`, `phone?: string`, `email?: string` — all camelCase; the required `name` matches the DTO's non-empty-string constraint, the optional facets collapse wire `null` to `undefined` at the mapper boundary) and the four new optional fields on `DetailProfile`: `allergies?: string[]`, `conditions?: string[]`, `medications?: string[]`, `primaryProvider?: PrimaryProvider`. The three array fields and the provider are all **optional** (not required) because `undefined` and `[]` carry distinct semantics: `undefined` means the backend has not supplied the field (Absent regime), `[]` means the provider confirmed no items (Live-zero regime). Preserving the `undefined` vs `[]` distinction is the load-bearing domain contract — see ADR-5 below. | PD-887 §2.7 (schema extensions) · ADR-4 below (three-branch regime dispatch) · ADR-5 below (`null` → `undefined` + `[]` preservation) |
| `src/lib/profile-detail/hero-telemetry.ts` | PD-872 (created) · PD-3267 (`SUMMARY_CARD_ACTION_IDS`) · PD-882 (`PERSONAL_INFO_ACTION_IDS`) · **PD-3783 extended with `HEALTH_BASICS_ACTION_IDS` + widened `ProfileDetailActionId` union** | Telemetry seam shared between the hero subtree (PD-869), the cards subtree (PD-875), Personal Information (PD-880), and now Health Basics (PD-885). PD-3783 added `HEALTH_BASICS_ACTION_IDS = ['view-insurance-stub'] as const` (line 142; closed enum of one new event), the `HealthBasicsActionId` type (lines 144–145), and widened the `ProfileDetailActionId` union from `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId` to `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId \| HealthBasicsActionId` (lines 155–159). The `trackHeroAction(action: ProfileDetailActionId, context)` signature accepted the union additively (line 184) — no breaking change to existing call sites. v1 sink remains `console.info('[hero-action]', { action, profileId, profileType, at })` — same payload shape, same `at` ISO timestamp, same console namespace as the hero / cards / personal-info events. | PD-887 §6 (telemetry contract) · §6.2 (Shape B chosen) · ADR-3 below (Shape B pattern inherited from PD-884) |

### 1.3 DTO / mapper extensions for four new health-basics fields (PD-3783)

| Layer | File | Role | Notes |
|---|---|---|---|
| **DTO** | `src/lib/dto/profile.ts` | **PD-3783 added** (a) the `PrimaryProviderDtoSchema` Zod object at line 80 — `{ name: z.string().min(1), phone: z.string().nullable(), email: z.string().nullable() }` (name is required and must be non-empty; phone / email are nullable strings — wire payloads must include the keys, set to `null` when absent); (b) the exported `PrimaryProviderDto` type alias (line 85); and (c) four new nullable fields on `ProfileDtoSchema`: `allergies: z.array(z.string()).nullable()` (line 140), `conditions: z.array(z.string()).nullable()` (line 145), `medications: z.array(z.string()).nullable()` (line 151), `primary_provider: PrimaryProviderDtoSchema.nullable()` (line 158). All four fields are `.nullable()` (not `.optional()`) so wire payloads must include the key (`"allergies": null` for the Absent state) — prevents accidental field omission from being indistinguishable from "data not yet recorded". The wire schema uses snake_case (`primary_provider`) per the project convention. | The `PrimaryProviderDto` type is exported for the mapper's `toPrimaryProvider` bridge. |
| **Mapper** | `src/lib/mappers/profile.ts` | **PD-3783 added** (a) the `toPrimaryProvider` helper function (lines 83–93) that takes a `PrimaryProviderDto \| null` and returns `PrimaryProvider \| undefined` — returns `undefined` if the input is `null` (object-level collapse), otherwise returns `{ name, phone: dto.phone ?? undefined, email: dto.email ?? undefined }` (facet-level collapse); and (b) four new mapper lines inside `toDetailProfile` (lines 120–123): `allergies: dto.allergies ?? undefined`, `conditions: dto.conditions ?? undefined`, `medications: dto.medications ?? undefined`, `primaryProvider: toPrimaryProvider(dto.primary_provider)`. The `??` operator is load-bearing here — it collapses only `null` to `undefined` and **preserves** `[]` verbatim. A regression that changed `??` to `\|\|` or used a truthy check would silently collapse `[]` to `undefined` and merge the Live-zero branch into the Absent branch. See ADR-5 below. | The mapper also converts the wire `primary_provider` (snake_case) → domain `primaryProvider` (camelCase) naming. |
| **Fixtures** | `src/lib/api/_mocks/profile-fixtures.ts` | **PD-3783 added** the four new fields to all seven canonical `SEEDED_PROFILES_DTO` entries and the `synthesizeProfileDto(id)` function. The seeding strategy (documented in the file's JSDoc) exercises every (field, regime) pair at least once: `sophia` = Live allergies (1 item) + Live provider (all facets); `james` = Live conditions (2 items) + Live medications (2 items with embedded commas) + Live provider (name-only); `margaret` = **Live-zero allergies** (`[]`) + Live conditions (1 item) + Absent everything else; `uncle-robert` = Live allergies (2 items) + **Live-zero conditions** (`[]`) + Live medications + Live provider (name + phone, no email); `son-ethan` = **Live-zero medications** (`[]`; the only fixture covering this branch — the PD-887 §2.7 coverage-gap fix); `baby-liam`, `self`, synthesized = all four Absent. | PD-888 Appendix B enumerates the full matrix; S2 consumes it directly. Editing a seed will ripple into S2 first. |

### 1.4 Page composition — `src/app/(protected)/family-vault/[profileId]/page.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · PD-3267 (cards row insertion) · PD-882 (`personal-information` wired to real component) | **No PD-3783 change.** The page reads `getOrderedProfileSections()` from the registry and maps each entry into a `<section id="section-{id}" aria-labelledby="section-{id}-heading">` containing the page-owned `<h2>{label}</h2>`, the `<p>{description}</p>`, and the rendered `<entry.Component profile={profile} />`. PD-3783's contribution to this file is **indirect**: by inserting a new `health-basics` entry in the registry, PD-3783 grew the mapped output from 4 section wrappers to 5 — the page mapper itself is unchanged. The Health Basics section therefore lands as the **second registry-driven section** (priority 15), immediately below Personal information and above Medical records. | PD-864 ADR-3 (registry-driven section stack) · ADR-1 below (composition via registry insertion) |

### 1.5 Suspense skeleton — `src/app/(protected)/family-vault/[profileId]/loading.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `loading.tsx` | PD-867 (created) · PD-3267 (cards-row skeleton) · **PD-3783 bumped section skeleton count 4 → 5** | Renders the suspense placeholder while the route's data fetch is in flight. The section-stack area renders `Array.from({ length: 5 }, ...)` of dashed-border placeholder cards; the length literal must match `PROFILE_SECTIONS.length`. PD-3783's one-line bump from `length: 4` to `length: 5` is the second propagation of the PD-855 §F §8 registry-length-parity invariant (PD-3267 was the first, when it added the cards row). See ADR-9 below. | PD-855 §F §8 (registry-length-parity invariant) · ADR-9 below (second propagation) |

### 1.6 Inherited / shared dependencies

These files are not owned by PD-885's subtree but the section depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the section uses |
|---|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | PD-870 (spec) · PD-871 (file) | `interpolate(template, vars)` helper — re-exported from `health-basics-copy.ts` so call sites import a single source. Sharing the helper is deliberate per ADR-3 (and PD-884's ADR-3, and PD-878 ADR-6). |
| `src/components/family-vault/FamilyProfileCard.tsx` (`ProfileType` type) | PD-714 area | `ProfileType` domain enum (`self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`). Used by `trackHeroAction`'s `context.profileType` (shared with the hero, cards, and personal-info subtrees). |
| `src/components/ui/Card.tsx` + `src/components/ui/CardContent.tsx` | shared | The section's outer container. The `glass` background + rounded-card chrome + sm shadow come from the primitive's existing classes — no new motion or chrome introduced by PD-3783. |
| `src/lib/profile-detail/types.ts` (`DetailProfile`) | PD-865 + extended by PD-871 / PD-3267 / PD-882 / **PD-3783** | The section's prop. Inherits `firstName`, `lastName`, `nickname`, `relationship`, `dob`, `gender`, `id`, `profileType` from prior subtasks; PD-3783 added `allergies`, `conditions`, `medications`, `primaryProvider`. |
| `lucide-react` (`Heart` icon) | external | The registry entry's `icon` field. Used by the future Block C tab nav (PD-893). PD-3783 is the first consumer of `Heart` in the profile-detail subtree. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>` and lands on the Health Basics section. PD-867 §2 owns the route-level chain (URL → `page.tsx` → `getProfileById` → `toDetailProfile` → `<ProfileDetailShell>`). PD-874 §2 covers the hero composition. PD-878 §2 covers the cards row composition. PD-884 §2 covers the Personal information composition. PD-886 picks up at `page.tsx`'s `sections.map(...)` invoking the `health-basics` registry entry's `<Component>`.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here)                            │
│    page.tsx maps the registry entries into:                              │
│                                                                          │
│      <ProfileDetailShell                                                 │
│        hero={<ProfileHero profile={profile} />}                          │
│        sections={                                                         │
│          <>                                                               │
│            <ProfileSummaryCards profile={profile} />   ← PD-3267         │
│            {sections.map((entry) => (                                    │
│              <section id={`section-${entry.id}`} ...>                    │
│                <h2>{entry.label}</h2>                                     │
│                <p>{entry.description}</p>                                 │
│                <entry.Component profile={profile} />                     │
│              </section>                                                  │
│            ))}                                                            │
│          </>                                                              │
│        } />                                                               │
│                                                                          │
│    For the health-basics entry (priority 15, second in the sorted        │
│    list), `entry.Component` is `HealthBasicsSection` (post-PD-3783       │
│    registry insertion).                                                  │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. <HealthBasicsSection profile={profile}>  (client component;          │
│    SSR'd then hydrated)                                                  │
│    - useState(activeStub: HealthBasicsActionId | null = null)           │
│    - useRef<ReturnType<typeof setTimeout> | null>(stubTimerRef = null)  │
│    - handleStubTap = useCallback((action) => {                           │
│        trackHeroAction(action, {                                          │
│          profileId: profile.id,                                           │
│          profileType: profile.profileType,                                │
│        });                                                                │
│        if (stubTimerRef.current) clearTimeout(stubTimerRef.current);     │
│        setActiveStub(action);                                             │
│        stubTimerRef.current = setTimeout(                                 │
│          () => setActiveStub(null), 6000);                                │
│      }, [profile.id, profile.profileType])                                │
│    - useEffect cleanup: clearTimeout on unmount                          │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Per-field regime dispatch (inline in each row primitive)             │
│    - ListFieldRow (Allergies / Conditions / Medications):               │
│        if values === undefined       → Absent branch                    │
│        else if values.length === 0   → Live-zero branch                 │
│        else                          → Live branch (<ul>{items}</ul>)   │
│                                                                          │
│    - ProviderFieldRow:                                                   │
│        if !provider                  → Absent branch                    │
│        else                          → name + optional Phone / Email    │
│                                        facet spans below                │
│                                                                          │
│    - InsuranceFieldRow:                                                  │
│        (no branch — always Placeholder regardless of fixture)           │
│        renders <button> wrapping label + badge + em-dash + micro-line   │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. Section renders                                                       │
│    <Card>                                                                │
│      <CardContent>                                                        │
│        <dl class="m-0 flex flex-col">                                    │
│          <ListFieldRow label="Allergies"       values={...} ... />      │
│          <ListFieldRow label="Conditions"      values={...} ... />      │
│          <ListFieldRow label="Medications"     values={...} ... />      │
│          <ProviderFieldRow label="Primary provider"                     │
│                            provider={...} ... />                        │
│          <InsuranceFieldRow label="Insurance" badge="Placeholder"       │
│                             onTap={() => handleStubTap(                  │
│                               "view-insurance-stub")} ... />            │
│        </dl>                                                             │
│        {stubMessage && (                                                 │
│          <div role="status" class="mt-sm rounded-lg ...">                │
│            {interpolate(insuranceCopy.stubMessage, { firstName })}       │
│          </div>                                                          │
│        )}                                                                │
│      </CardContent>                                                       │
│    </Card>                                                               │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    4. Streamed HTML
                       (hydration adds the onClick handler on the
                        Insurance <button> + activates the section-level
                        stub-message state)
```

### 2.1 Interaction flow per row (post-hydration)

| Row | Element | Click path | Telemetry timing | Side-effect |
|---|---|---|---|---|
| `Allergies` | `<div aria-label>` | (read-only — no click handler) | (n/a) | (none) |
| `Conditions` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Medications` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Primary provider` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Insurance` | `<button type="button" aria-label>` | `onClick={() => handleStubTap('view-insurance-stub')}` → `trackHeroAction(...)` → `clearTimeout(stubTimerRef.current)` → `setActiveStub('view-insurance-stub')` → 6000 ms `setTimeout` to clear | Telemetry fires synchronously *before* the timer setup | (none — reveals the inline stub message) |

### 2.2 Server vs client boundaries

| Module | Bundle | Why |
|---|---|---|
| `page.tsx` | Server only | Resolves profile + composes the registry entries into `<section>` wrappers + invokes `<entry.Component profile={profile} />`. |
| `health-basics-copy.ts` | Server-safe (no directive) | Pure data + a re-exported string-substitution helper. |
| `section-registry.ts` | Server-safe (no directive) | Pure data; the `Component` field references `HealthBasicsSection`'s default export, which carries the `"use client"` directive — Next.js handles the bundle split via the dynamic component reference. |
| `hero-telemetry.ts` | Server-safe (no directive) | Pure function; the `console.info` sink works in both bundles. The existing `if (typeof console === "undefined") return;` guard keeps the helper runtime-tolerant. |
| `src/lib/dto/profile.ts` + `src/lib/mappers/profile.ts` | Server-safe (no directive) | Pure functions; no React, no DOM. |
| `loading.tsx` | Server only | Rendered by Next.js's route-level suspense boundary; no React state. |
| `HealthBasicsSection.tsx` | Client (`"use client"`) | Owns React state (`activeStub`), refs (`stubTimerRef`), effects (cleanup), and event handlers (`onClick`). See ADR-2 for why the whole section is client. |

### 2.3 Why one client component instead of a server parent + client island (ADR-2)

PD-3783 considered three boundary placements; the trade-offs mirror PD-884's ADR-2 for Personal Information:

- **Option A** — server `<Card>` + 4 server Regime-B rows + 1 client island for the Insurance `<button>` (with the timer state living on the island). Rejected: the `<dl>` semantic structure would be split across the server/client boundary (4 rows from server, 1 row from a client island wrapper); the `last:border-b-0` Tailwind selector would no longer apply across the boundary; the timer state would still be section-local, just owned by a child instead of the section.
- **Option B** — server `<Card>` + a client island that wraps **all five rows** so the timer state lives on the cluster wrapper. Rejected for the same reasons PD-884 rejected the equivalent option: indirection (state on the wrapper, but only one child uses it) is more complex than just promoting the entire section to a client component.
- **Option C** — single `"use client"` component for the entire section (`<Card>` + 5 rows + stub-message slot). **Selected.** Mirrors `PersonalInformationSection.tsx` verbatim so the section family stays uniform (both read-only-at-v1 sections with a single tap-stub share the same shape); mirrors `ProfileSummaryCards.tsx` (PD-3267) and `ProfileHeroQuickActions.tsx` (PD-871). The whole-component-is-client cost is paid once on hydration.

The cost of this decision: the entire section hydrates client-side. For v1 this is acceptable — the `profile` prop is small, the component is ~430 lines (including comments + sub-components), and the only client-only work is `useState` + `useRef` + a timer. A future ticket that wanted to ship the section as RSC-only would need to restructure around this decision; PD-886 logs that as a Known limitation in §6.

### 2.4 Where the section sits in the DOM (ADR-1 — composition via section-registry insertion)

PD-3783 considered three placement strategies:

- **Option α** — render the section directly in `page.tsx`'s JSX, outside the registry mapping. Rejected: same reasons PD-884 rejected the equivalent option — loses the symmetry of "every section is a registry entry"; future tickets swapping the section for a different component would have to edit `page.tsx` directly.
- **Option β** — keep the section as a separate top-level surface (a third sibling of the hero and cards row). Rejected: the health-basics section *is* a section in the conceptual section stack — heading + description + body — treating it as a separate top-level surface would orphan it from the section-stack pattern and force every future section-stack feature (e.g. PD-893's tab nav) to special-case it.
- **Option γ** — **insert** a new `health-basics` entry in `PROFILE_SECTIONS` with `priority: 15` and `Component: HealthBasicsSection`. **Selected.** Four lines of addition in `section-registry.ts` (entry literal) + one-line icon import + one-line component import; the page's mapping renders the new component automatically; the `<section id="section-health-basics">` wrapper, the `<h2>Health basics</h2>` heading, and the `<p>{description}</p>` are all owned by the page's mapper and stay unchanged. Priority 15 sits cleanly between the existing Personal information (10) and Medical records (20); no other priorities need renumbering (the PD-864 §5 spacing convention — priorities spaced by 10 — pays off here).

This matters for any future ticket that wants to add a new section: append or insert a new entry in `section-registry.ts` with an unused priority, exactly the same way PD-3783 did for `health-basics`. The registry's `priority: 10` spacing leaves room for up to ~9 additional sections between any two existing entries before a renumbering pass is needed.

Important consequence: inserting a new section **must** be paired with a bump to `loading.tsx`'s skeleton count — the PD-855 §F §8 registry-length-parity invariant. PD-3783 did this as part of the same change; see ADR-9 below.

### 2.5 Why per-section closed-enum telemetry (ADR-3 — Shape B inherited from PD-884)

PD-3783 followed the Shape B pattern PD-884 ratified under ADR-3 for Personal Information, with no re-litigation of the underlying trade-offs (Shape A = generic `track(eventName, payload)`; Shape B = per-section closed enum, union widening on `ProfileDetailActionId`; Shape C = per-section helper with a separate console namespace). PD-884's rationale applies verbatim here.

Operational delta for PD-3783: the `ProfileDetailActionId` union widens from 12 ids (6 hero + 5 cards + 1 personal-info) to 13 ids (+ 1 health-basics). The analytics consumer imports all four closed enums separately and segments by inclusion; no console-namespace change (`[hero-action]` remains the one payload namespace for all 13 ids).

### 2.6 Three-branch regime dispatch (ADR-4 — unique to this surface)

PD-3783 is the first surface in the profile-detail subtree that needed to distinguish three states on the same field: Live (data is present), Live-zero (the provider confirmed none), and Absent (the backend has not supplied the field yet). The distinction matters clinically — an allergies row that reads `None recorded` is **actionable information** (the physician confirmed no allergies); an allergies row that reads `Not yet recorded` is **a prompt to record** (the field is unknown).

Three dispatch strategies were considered:

- **Option α** — collapse Live-zero and Absent into a single empty branch (the pattern PD-884 uses for DOB and Gender — two branches: Live and Empty). Rejected: loses the clinical-semantics distinction; the two states have different meanings to a reader and must render different micro-lines (`None recorded` vs `Not yet recorded`) and different ARIA templates. Merging them would leak into the microcopy in ways that couldn't be fixed without re-separating the data.
- **Option β** — separate boolean flags on the domain type (`allergies?: string[]` plus a sibling `allergiesRecorded: boolean` to distinguish Live-zero from Absent). Rejected: adds a second field to the domain + DTO + fixtures for every list field (three fields → six extra fields); the sibling-flag approach is also easy to get out of sync if a future backend regression sent `allergies: []` without also setting `allergiesRecorded: true`.
- **Option γ** — use the existing JavaScript distinction between `undefined` and `[]` on the `allergies?: string[]` optional field. `undefined` = Absent (the field is optional and not supplied); `[]` = Live-zero (the field is supplied as an empty array); non-empty array = Live. **Selected.** Zero new fields in the domain or DTO; the dispatch is a one-line regime check inside `ListFieldRow` (`if (values === undefined) ... else if (values.length === 0) ... else ...`); the DTO schema's `z.array(z.string()).nullable()` plus the mapper's `?? undefined` preserves the distinction end-to-end (see ADR-5 for the preservation contract).

The cost of this decision: the domain + DTO + mapper must **never** collapse `[]` to `undefined`. A single `??` → `\|\|` regression in the mapper, or a fixture author writing `allergies: null` when they meant `allergies: []`, silently merges Live-zero into Absent. PD-888 S7 verifies the preservation contract via React DevTools inspection of the `profile` prop across the four fixtures that exercise Live-zero (`margaret.allergies`, `uncle-robert.conditions`, `son-ethan.medications`, + the name+email provider mutation path).

This ADR is **unique to Health Basics** in the profile-detail subtree. Future sections that adopt three-branch regimes (e.g. a Medical records section where "no records uploaded yet" vs "records provided but none clinically relevant" might become distinct states) would inherit the same `undefined`-vs-`[]` dispatch pattern; sections that only need two branches stay with the PD-884 pattern.

### 2.7 `null` → `undefined` collapse + `[]` preservation (ADR-5)

Closely related to ADR-4. The wire-level (DTO) type for each list field is `z.array(z.string()).nullable()`: wire payloads carry either `null` (Absent) or an array (possibly empty) (Live-zero or Live). The domain-level type is `string[] \| undefined`: the optional `string[]` uses JavaScript's built-in `undefined` to represent Absent, and the `[]` literal to represent Live-zero.

The mapper collapses `null` → `undefined` but preserves `[]`:

```ts
allergies: dto.allergies ?? undefined,
conditions: dto.conditions ?? undefined,
medications: dto.medications ?? undefined,
```

The `??` (nullish coalescing) operator is load-bearing — it only substitutes `undefined` when the left operand is `null` or `undefined`, and preserves every other value including the empty array `[]`. A regression to `\|\|` (logical OR) or a truthy check (`dto.allergies ? dto.allergies : undefined`) would silently collapse `[]` to `undefined` because `[]` is truthy in JavaScript but passes the nullish check of `??`. Only `??` works here.

For `primary_provider`, the collapse is structural (one object → `undefined`) and happens inside `toPrimaryProvider` — the helper returns `undefined` when the input is `null`, else returns a new domain-shaped object with facet-level null → undefined collapses on `phone` and `email`.

PD-888 S7 verifies the preservation contract via React DevTools inspection of the `profile` prop on all 7 canonical fixtures + the synthesized profile (Appendix B enumerates the expected values).

### 2.8 Insurance as Regime C (placeholder-only with badge), not Regime B (ADR-6)

PD-3783 considered treating Insurance as a fifth Regime-B field (`insurance?: InsurancePlan` on the domain, branching on presence) rather than the Regime-C placeholder it ended up as. The trade-off was a v1-scope question — how much insurance data modelling is required right now:

- **Option α** — model Insurance as Regime-B with a stub `InsurancePlan` type (`{ carrier?: string; plan?: string; memberId?: string; groupNumber?: string }`, all optional). Rejected: the stub type is almost identical to "not modelled at all" — every facet is optional, no facet is populated by any canonical fixture, the Live branch would never fire at v1, and the Absent branch would do the same job the Regime-C placeholder does. The stub type would be a shape without a behaviour.
- **Option β** — model Insurance as Regime-B but actively populate fixtures with sample data (a synthetic `carrier: 'Blue Cross'`, `memberId: 'XXX-XXX'`). Rejected: the PD-887 §4 tone gate prohibits **faked data** — placeholder text is honest ("we haven't modelled this yet"), synthetic insurance data is not ("here's some made-up information presented as real"). The synthetic route would leak into PD-888's banned-string sweep and regressions would be hard to distinguish from fixture edits.
- **Option γ** — Regime C: placeholder-only, with the `Placeholder` badge explicitly signalling "this is an unbuilt slot". **Selected.** No domain field, no DTO field, no fixture data. The `InsuranceFieldRow` component hardcodes the em-dash + badge + `Not yet on file` + ARIA template. Tapping it fires the single `view-insurance-stub` telemetry event and reveals the stub message (same 6-s auto-dismiss mechanic as PD-884's Optional identifiers tap-stub).

The `Placeholder` badge is the load-bearing new pattern here. It's the only uppercase-visual token in any profile-detail section as of this landing; the `text-transform: uppercase` CSS handles the visual treatment, while the underlying string remains sentence-case `Placeholder` (so AT announces "Placeholder", not "P-L-A-C-E-H-O-L-D-E-R"). The badge signals "this slot is intentionally unbuilt" without leaking a ticket ID or a `TBD` placeholder into the DOM.

Recipe B below documents the promotion path when a real insurance data model lands.

### 2.9 Why the section component renders zero headings (ADR-7 — inherited from PD-884 ADR-6)

Same decision as PD-884 ADR-6: the `<h2>Health basics</h2>` is page-owned (rendered by `page.tsx`'s registry mapper); the section component starts at `<Card>` and renders pure body content. PD-888 C29 / S10 verifies zero headings inside the `<Card>`. The heading count for the page bumps from PD-884's 6 to **7** (1× h1 display name + 1× sr-only Profile summary h2 from PD-877 + 5× section h2s — including the new Health basics one).

Same symmetry consequence: every registry entry's `Component` (both `SectionStub` and real implementations) renders no headings of its own.

### 2.10 Health-Basics-scoped tone-gate additions (ADR-8)

PD-887 §4 introduced three tone gates unique to this section on top of the page-wide PD-833 / PD-870 / PD-876 / PD-883 charter:

1. **No `your` in clinical-facing prose.** The section describes a family member's health in the third person (`{firstName}'s allergies`, `Primary provider: Dr. Carter`), never addressing the user directly (`your allergies`). Using `your` on another family member's profile would be semantically wrong ("your" refers to the viewer, but the profile might be a dependent, a parent, or the primary account); using it on the self fixture would be inconsistent with the descriptive third-person register everywhere else. The banned-string sweep in PD-888 S16 enforces this at rendered-DOM time.
2. **No imperative verbs as the first word of any visible string.** `Add allergy`, `Manage insurance`, `Edit medications`, `Update provider` — all banned at v1 because the editor doesn't exist yet (PD-904 territory). Surfacing editor-style CTAs on a read-only section primes an expectation of interactivity that the UI doesn't deliver and produces a broken-feeling surface on first interaction.
3. **No `Unknown` as a UI micro-line.** The semantic distinction between Live-zero (`None recorded`) and Absent (`Not yet recorded`) depends on the wording. Collapsing both into `Unknown` would lose the clinical-semantics distinction that ADR-4 is built on — a provider-confirmed-none row would become indistinguishable from a never-asked row.

These additions are enforced at authoring time (the spec doc's Appendix A is the truth) and verified at test time (PD-888 S16 banned-string sweep + S17 microcopy parity sweep).

### 2.11 Registry-length-parity invariant propagation (ADR-9)

PD-855 §F §8 codifies an invariant that was first propagated by PD-3267 when it added the cards row (bumping `loading.tsx`'s skeleton count from 4 to 4 — no change at that point because the cards row's skeleton lives in a separate placeholder cluster, not the section-stack area): **the section-stack skeleton count in `loading.tsx` must equal `PROFILE_SECTIONS.length`**. PD-3783 is the second propagation: `PROFILE_SECTIONS.length` grew from 4 to 5 (new `health-basics` entry), so `loading.tsx`'s `Array.from({ length: 4 })` bumped to `length: 5` as part of the same commit.

The invariant exists because the dashed-border placeholder cards in the section-stack area are what the user sees during the suspense window. If the skeleton count is less than the registry length, the section stack paints with a visible layout shift (the missing skeletons "pop in" when the real sections mount); if the skeleton count exceeds the registry length, the section stack paints with stranded skeleton cards that never hydrate into real content.

PD-888 S14 re-verifies the invariant during the cross-device QA pass. PD-855 §D gates L7 (section-stack skeleton count matches registry length) and L20 (no layout shift between skeleton and post-paint) are re-run as part of PD-888. PD-855 §E gates G5 (registry-length parity), G6 (loading-skeleton parity), G7 (section-registry label / description parity with Appendix A — now includes the Health basics row), and G17 (inline state copy source-of-truth — no inline strings introduced by the section bump) are also re-run.

Any future ticket that inserts or removes a section from `PROFILE_SECTIONS` must bump `loading.tsx` in the same change. This is the load-bearing cross-subtree contract; a half-propagated invariant is Severity High per PD-888 S14.

---

## §3 — Extension recipes

Concrete, copy-pasteable how-tos for the most likely future edits. Each recipe names the **owning ticket** so authors can cross-reference the design intent, plus the **PD-888 scenario** that regression-guards the change.

### Recipe A — Add a new list-shaped Regime-B field · *Future ticket — typically PART 2 scope*

The section's four Regime-B fields are a deliberate inventory (PD-887 §2). Adding a fifth list-shaped Regime-B field (e.g. `immunizations`, `familyHistory`) follows the same pattern the existing three follow. For a scalar-shaped Regime-B field (e.g. a single blood type), see PD-884 Recipe A (the Personal Information pattern).

1. **Decide the regime.** For list-shaped clinical data, three branches (Live / Live-zero / Absent) are almost always correct (the clinical-semantics distinction applies universally). For list-shaped configuration data, two branches (Live / Empty) may suffice — use PD-884's Optional-Live-or-Empty pattern then.

2. **Extend the microcopy constant** in `src/components/profile-detail/health-basics-copy.ts`. Append a new entry under `fields`. Use the existing Allergies / Conditions / Medications keys as templates:

   ```ts
   immunizations: {
     label: "Immunizations",
     microLineLiveZero: "None recorded",
     microLineAbsent: "Not yet recorded",
     ariaTemplateLive: "Immunizations: {value}",
     ariaTemplateLiveZero: "No immunizations recorded for {firstName}",
     ariaTemplateAbsent: "Immunizations not yet recorded for {firstName}",
   },
   ```

   Update `docs/usability/pd-887-health-basics-section-copy.md` Appendix A in the same change so PD-888 S17 (microcopy parity sweep) keeps passing.

3. **Extend `DetailProfile`** in `src/lib/profile-detail/types.ts`: add `immunizations?: string[];` next to the existing three list fields.

4. **Extend the DTO schema** in `src/lib/dto/profile.ts`: add `immunizations: z.array(z.string()).nullable(),`. Update the JSDoc to note the field follows the same Live / Live-zero / Absent regime as `allergies`.

5. **Extend the mapper** in `src/lib/mappers/profile.ts`: add one line to `toDetailProfile`:
   ```ts
   immunizations: dto.immunizations ?? undefined,
   ```
   Use `??`, not `\|\|` (see ADR-5).

6. **Seed the fixtures** in `src/lib/api/_mocks/profile-fixtures.ts`: add `immunizations` to all 7 canonical `SEEDED_PROFILES_DTO` entries and the `synthesizeProfileDto` function. Ensure the matrix covers every regime at least once (Live on 2+ fixtures including one multi-item; Live-zero on at least 1 fixture; Absent on 2+ fixtures). Update the file's JSDoc seeding-strategy block.

7. **Add the row to the `<dl>`** in `HealthBasicsSection.tsx`. Inside the JSX return, add a fifth `<ListFieldRow>` (before or after the existing list rows; the DOM order is the rendered order):
   ```tsx
   <ListFieldRow
     label={immunizationsCopy.label}
     values={profile.immunizations}
     microLineLiveZero={immunizationsCopy.microLineLiveZero}
     microLineAbsent={immunizationsCopy.microLineAbsent}
     placeholderValue={defensiveValue}
     ariaLabelLive={interpolate(immunizationsCopy.ariaTemplateLive, {
       value: (profile.immunizations ?? []).join(", "),
     })}
     ariaLabelLiveZero={interpolate(
       immunizationsCopy.ariaTemplateLiveZero,
       { firstName: profile.firstName },
     )}
     ariaLabelAbsent={interpolate(immunizationsCopy.ariaTemplateAbsent, {
       firstName: profile.firstName,
     })}
   />
   ```
   Add `const immunizationsCopy = HEALTH_BASICS_COPY.fields.immunizations;` near the other copy-resolution lines at the top of the render body.

8. **Update PD-888's QA scenarios.** Add a row to S2's per-fixture × per-field matrix (Appendix B). Add the new field to the microcopy-parity probe in §3.5. Re-run S1 (section render) to confirm row order; re-run S12 (vertical-stack layout) to confirm border behaviour; re-run S10 (heading / landmark inventory) to confirm the new row doesn't introduce any landmarks or headings.

### Recipe B — Promote Insurance to a real model + editor · *Future ticket — backlog*

Insurance is currently Regime C (placeholder-only) because no v1 data model exists. When a real model lands:

1. **Define the data model** in a new spec doc (`docs/usability/pd-XXX-insurance-data-model.md`). Decide whether insurance is a single active plan (`{ carrier, plan, memberId, groupNumber, effectiveFrom, effectiveTo }`), a list of plans (`InsurancePlan[]` for secondary / tertiary coverage), or a history-aware model with a `current` plus an archived `history[]`. The choice drives every downstream layer.

2. **Extend the DTO** in `src/lib/dto/profile.ts` with the new `insurance` shape. Extend `DetailProfile` in `types.ts` with the corresponding camelCase domain type. Extend the mapper. Add fixture data for at least 4 of the canonical seeds (one with a primary plan, one with primary + secondary, one with history, one with none — so the regimes cover).

3. **Add an `InsuranceFieldRow` render path** that branches on data presence. The current `InsuranceFieldRow` component is hardcoded to the Placeholder branch; extend it with a `plan: InsurancePlan \| undefined` prop that dispatches to a Live render (carrier + plan + member ID, possibly as facets similar to `ProviderFieldRow`) or an Absent render.

4. **Decide on the badge.** The `Placeholder` badge was introduced specifically because v1 insurance is unbuilt. Once insurance has a real model, the badge either (a) goes away (Insurance joins the other Regime-B rows visually), or (b) is repurposed to signal other states (e.g. an `Expired` badge for a past-dated plan, or an `Action needed` badge for a missing member ID). PD-887 §2.5 will need an amendment to ratify the new badge meaning (or its removal).

5. **Promote the tap-stub event.** `view-insurance-stub` → `view-insurance` (or remove it altogether if the row becomes purely read-only and the hero's `Edit profile` button handles all editing). Update `HEALTH_BASICS_ACTION_IDS` accordingly — the rename intentionally surfaces every stale call site at compile time.

6. **Update PD-887 §2.5** (the spec entry for Insurance) to ratify the new live shape. Update PD-887 Appendix A to replace the Insurance triplet (value / micro-line / badge / ARIA / stub message) with the new live-shape microcopy.

7. **Update PD-888's S5** (Insurance Regime-C + badge + tap-stub) — convert it to a "renders correctly per fixture" scenario. Update Appendix B's Insurance row to show the per-fixture live values. Update the stub-message table in Appendix B.6 (or remove it if the tap-stub event was retired).

### Recipe C — Add a new primary-provider facet · *Future ticket — content / API amendment*

The `PrimaryProvider` interface has two optional facets today (`phone`, `email`). Adding a third (e.g. `npi` for the provider's National Provider Identifier, `officeAddress`, `specialty`) requires four edits to keep the optionality bridge clean:

1. **Update the DTO schema** in `src/lib/dto/profile.ts`. Extend `PrimaryProviderDtoSchema`:
   ```ts
   export const PrimaryProviderDtoSchema = z.object({
     name: z.string().min(1),
     phone: z.string().nullable(),
     email: z.string().nullable(),
     specialty: z.string().nullable(),  // new
   });
   ```

2. **Update the domain interface** in `src/lib/profile-detail/types.ts`. Extend `PrimaryProvider`:
   ```ts
   export interface PrimaryProvider {
     name: string;
     phone?: string;
     email?: string;
     specialty?: string;  // new
   }
   ```

3. **Update the mapper** in `src/lib/mappers/profile.ts`. Extend `toPrimaryProvider` with the null → undefined collapse for the new facet:
   ```ts
   return {
     name: dto.name,
     phone: dto.phone ?? undefined,
     email: dto.email ?? undefined,
     specialty: dto.specialty ?? undefined,  // new
   };
   ```

4. **Update the microcopy constant** in `src/components/profile-detail/health-basics-copy.ts`. Add a new facet label:
   ```ts
   primaryProvider: {
     label: "Primary provider",
     facetPhone: "Phone",
     facetEmail: "Email",
     facetSpecialty: "Specialty",  // new
     microLineAbsent: "Not yet recorded",
     ariaTemplateLive: "Primary provider: {value}",
     ariaTemplateAbsent: "Primary provider not yet recorded for {firstName}",
   },
   ```

5. **Update `ProviderFieldRow`** in `HealthBasicsSection.tsx`. Add a `facetSpecialtyLabel: string` prop and a new conditional facet span inside the Live branch:
   ```tsx
   {provider.specialty && (
     <span className={FACET_CLASS}>
       {facetSpecialtyLabel} {provider.specialty}
     </span>
   )}
   ```
   Pass the new prop through from the call site in the main render.

6. **Seed fixture coverage.** Populate at least one canonical fixture's `primary_provider.specialty` (e.g. `sophia.primary_provider.specialty = "Pediatrics"`). Leave others as `null` so the Absent-facet branch stays exercised.

7. **Update PD-887 §2.4** (the Primary provider spec) to ratify the new facet. Update PD-888 S4 (provider facet optionality sweep) to include a row for the new facet. Update Appendix B.4 to show the new facet's presence / absence per fixture.

### Recipe D — Replace the Insurance tap-stub with the in-place editor · *PD-904 onboarding crib*

PD-904 lands the in-place editor for health-basics fields (including Allergies, Conditions, Medications, Primary provider, and — once Recipe B has landed — Insurance). PD-886 documents the recipe so PD-904's author has a clean onboarding path:

1. **Build or import an editor primitive.** Likely shape: Drawer (mobile-first) + Dialog (desktop) per the existing project conventions; use the existing `<Drawer>` + `<Modal>` primitives. The editor renders form controls for the editable fields — multi-select / tag-input for the list fields, structured form for the provider (name + phone + email + any facets added via Recipe C), and the insurance form once Recipe B has landed.

2. **Decide the edit-affordance placement.** Two patterns (same trade-off PD-884 documents for Personal Information):
   - **Per-row edit icon** — each read-only row gains a small pencil icon on hover/focus. Heavier visual; per-field telemetry events (`edit-allergies`, `edit-conditions`, etc.).
   - **Section-level edit button** — one button at the top or bottom of the `<Card>`. Lighter visual; one telemetry event (`edit-health-basics`).

   PD-904's spec doc ratifies which placement was chosen. Note: the Personal Information section is likely to make the same choice, so the two sections should share the pattern.

3. **Replace `InsuranceFieldRow` with a real-data row** once Recipe B has landed (the tap-stub disappears entirely; the `Placeholder` badge may be retired or repurposed — see Recipe B step 4).

4. **Promote each stub event to a real edit event.** `view-insurance-stub` → `edit-insurance` (or removed if the editor handles it globally). Add new event ids in `HEALTH_BASICS_ACTION_IDS` for the editor's interactions — expect 4–8 new events (open / save / cancel per-field or per-section + per-field validation / error events).

5. **Replace the read-only row primitives with editor-aware primitives** if the editor introduces optimistic updates (display the in-flight value while the save round-trip is pending). For a non-optimistic editor that closes-and-refreshes the page, the existing primitives stay unchanged.

6. **Update PD-887 §5** (interaction surface) and §5.1 (editing) to ratify the editor's behaviour. Update PD-888 to add scenarios for the editor (open / cancel / save / validation / error states / accessibility / keyboard navigation).

### Recipe E — Wire telemetry to a real analytics provider · *When telemetry infra lands (shared with PD-874 + PD-878 + PD-884)*

PD-874 / PD-878 / PD-884 already covered this in detail; the recipe is identical for the health-basics subtree because all four surfaces share `trackHeroAction`. Three additional notes specific to Health Basics:

1. **The 1 new event id in `HEALTH_BASICS_ACTION_IDS`** rides on the same wire format as the 12 ids from the other three surfaces. Don't introduce a separate `[health-basics-action]` console namespace — the analytics consumer segments by inclusion in any of the four closed enums.

2. **The `view-insurance-stub` event** is a **stub** event by design (`*-stub` suffix marks events whose tap doesn't navigate). It becomes obsolete the moment Recipe B lands and Insurance becomes a Live row with a real model + editor. The analytics dashboard can chart "stub-tap rate" as a prioritisation signal for when to schedule Recipe B — a high tap rate over `view-identifiers-stub` (from PD-884) plus `view-insurance-stub` (from PD-886) plus `view-medications-stub` / `view-providers-stub` (from PD-878) signals the placeholder patterns are load-bearing and a real-data push should be prioritised.

3. **Migration timing.** When the analytics provider lands, the health-basics section may still be read-only (the editor — Recipe D — may not have shipped). The `view-insurance-stub` event is the only health-basics event the dashboard can chart at v1; once Recipe D lands, expect 4–8 new events.

### Recipe F — Add a new clinical section (template for future health sections) · *Future ticket — PART 2 scope*

The Health Basics section is the first clinical-data-heavy section in the profile-detail subtree. Future clinical sections (e.g. `vaccinations`, `vital-signs`, `growth-chart` for paediatric profiles, `allergy-severity-ranked`) can use this section as a structural template:

1. **Follow PD-884's Recipe A pattern for scalar sections** (DOB + Gender shape) or Recipe A of this doc for list sections (Allergies + Conditions + Medications shape) — both patterns compose into the same registry-insertion + `<dl>` field-stack + `<h2>` page-owned shape.

2. **Pick a priority** between 15 (Health basics) and 20 (Medical records) if the new section is clinically adjacent to Health basics, or between 20 and 30 (Medical records → Health timeline) if it's clinical-history-adjacent. The PD-864 §5 spacing convention (priorities by 10) gives room for ~9 new sections before renumbering is needed.

3. **Mirror the three-branch regime taxonomy** if the section has list-shaped optional fields. The `ListFieldRow` primitive in `HealthBasicsSection.tsx` is small enough (~50 lines) to be copy-pasted into a new section file; if three or more future sections end up with the same primitive, lift it into a shared `src/components/profile-detail/primitives/` module.

4. **Re-use the `defensiveEmpty` sentinel** (em-dash U+2014 + `Not yet recorded`) — the page-wide PD-855 charter ratifies it for every "value missing" case.

5. **Bump `loading.tsx` skeleton count** in the same commit (ADR-9). Never land a registry insertion without the parity bump.

6. **Follow the PD-887 / PD-888 / PD-886 triad** for the new section's subtasks: microcopy spec → UI implementation → cross-device QA → implementation docs. The four-subtask shape has held across PD-880 (PD-883 / PD-882 / PD-881 / PD-884) and PD-885 (PD-887 / PD-3783 / PD-888 / PD-886) and should stay the canonical shape.

---

## §4 — Local-dev runbook

### 4.1 Required environment

The Health Basics section inherits PD-867 §4.1's env: `NEXT_PUBLIC_USE_MOCK_API=true` (default) + `NEXT_PUBLIC_API_BASE_URL` unset. No new env vars introduced by PD-885's subtree.

### 4.2 Surface state probes (mock mode)

| To see this regime combination | Visit this URL | What you'll see |
|---|---|---|
| **All four Regime-B fields Absent** (the happiest "nothing recorded yet" path) | `/family-vault/self` | Allergies · Conditions · Medications · Primary provider all render `—` + `Not yet recorded`. Insurance renders `—` + Placeholder badge + `Not yet on file`. ARIA labels all use first name `You`. |
| **Live allergies (1 item) + Live provider (all facets)** | `/family-vault/sophia` | Allergies: `<ul><li>Peanuts (anaphylaxis)</li></ul>`; Conditions / Medications Absent; Primary provider: `Dr. Helen Carter` + `Phone 555-0142` + `Email helen.carter@example.com`. |
| **Live conditions (2) + Live medications (2 with embedded commas) + Live provider (name-only)** | `/family-vault/james` | Conditions: `<ul><li>Type 2 diabetes</li><li>Hypertension</li></ul>`; Medications: `<ul><li>Metformin 500 mg, twice daily</li><li>Lisinopril 10 mg, daily</li></ul>`; Primary provider: `Dr. Ahmed Khan` (no facets). Verifies embedded commas in medication strings are preserved verbatim (C5). |
| **Live-zero allergies** (the first of the three Live-zero probes) | `/family-vault/margaret` | Allergies: `—` + `None recorded` + ARIA `No allergies recorded for Margaret`. Conditions: `<ul><li>Osteoarthritis</li></ul>`. Medications / Primary provider Absent. Insurance Placeholder. |
| **Live-zero conditions + 2-item Live allergies + 1-item Live medications + name+phone provider** | `/family-vault/uncle-robert` | Allergies: `<ul><li>Shellfish</li><li>Latex</li></ul>`; Conditions: `—` + `None recorded`; Medications: `<ul><li>Warfarin 5 mg, daily</li></ul>`; Primary provider: `Dr. Priya Desai` + `Phone 555-0177` (no email facet — verifies the partial-facet path). |
| **Live-zero medications** (the PD-887 §2.7 coverage-gap fix — the only fixture with this regime) | `/family-vault/son-ethan` | Allergies · Conditions · Primary provider Absent; Medications: `—` + `None recorded` + ARIA `No medications recorded for Ethan`. Insurance Placeholder. |
| **All four Regime-B fields Absent + `isNewlyCreated: true` hero pill** | `/family-vault/baby-liam` | Same Absent rendering as `self` but with the first name `Liam` interpolated and the hero showing the "Newly created" pill. The section's rendering is identical — the `isNewlyCreated` flag does not affect the section. |
| **Synthesized profile** (the wizard's destination) | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | All four Regime-B fields Absent; Insurance Placeholder. The first name `Newly created profile` (with space) interpolates correctly into every ARIA label: `Allergies not yet recorded for Newly created profile`, `Insurance for Newly created profile — not yet on file, placeholder`. |

### 4.3 Telemetry probe

Open DevTools → Console. Visit `/family-vault/sophia`. Tap the Insurance row. Expected console output (1 breadcrumb):

```
[hero-action] {action: 'view-insurance-stub', profileId: 'sophia', profileType: 'child', at: '...'}
```

Tap each of the four Regime-B rows (Allergies, Conditions, Medications, Primary provider). Expected output: **zero new breadcrumbs** — the Regime-B rows don't fire telemetry (they're read-only at v1).

Repeat on `/family-vault/margaret` (care-managed) — the breadcrumb's `profileType` is `care-managed` (kebab-case, NOT `care_managed`). Cross-references PD-873 H16 + PD-877 §4.3 + PD-884 §4.3 (the same domain-enum bridge guarantee across all four surfaces).

> **Tip:** the Insurance row is a `<button>`, so the breadcrumb fires synchronously on click — no preserve-log toggle needed.

### 4.4 Stub-message timer probe

Tap the Insurance row on any profile. Start a stopwatch. Watch the inline `<div role="status">` appear directly below the `<dl>`. The message should auto-hide at the 6-second mark.

Re-tap mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap, NOT vanish at the original 6-s mark. This verifies the `clearTimeout(stubTimerRef.current)` reset path.

Tap Insurance, then immediately navigate away (tap the breadcrumb's `Family Vault` link). Wait 10 seconds. Return to the profile. The message must NOT be visible — verifies the `useEffect` cleanup path on unmount.

Note: the 6-second duration (`STUB_MESSAGE_DURATION_MS`) matches PD-884's Optional identifiers and PD-877's stub cards — the constant is a section-local copy but the UX across all three tap-stub surfaces is uniform.

### 4.5 Regime dispatch probe (the load-bearing three-branch verification)

The ListFieldRow regime dispatch is inline; verify by visiting each fixture and confirming the rendered row matches the expected branch. The DevTools console probe for this lives in PD-888 §3.5 (four probes: one per fixture — Sophia / Margaret / Uncle Robert / Ethan). Paste each into the Console while on the corresponding fixture URL:

- **Sophia** (`/family-vault/sophia`) probe verifies Allergies Live (1 item) + Conditions Absent + Medications Absent + Provider Live (all facets).
- **Margaret** (`/family-vault/margaret`) probe verifies Allergies **Live-zero** (no `<ul>`, `None recorded` micro-line, `No allergies recorded for Margaret` ARIA).
- **Uncle Robert** (`/family-vault/uncle-robert`) probe verifies Allergies Live (2 items, comma-joined ARIA), Conditions **Live-zero**, Medications Live (embedded-comma item preserved), Provider Live (name+phone, no email facet).
- **Ethan** (`/family-vault/son-ethan`) probe verifies Medications **Live-zero** (the PD-887 §2.7 coverage-gap fix).

### 4.6 Schema pass-through probe

Open React DevTools → Components → select `<HealthBasicsSection>` for the active fixture. Inspect the `profile` prop. Verify:

- `profile.allergies` is `undefined` (Absent) / `[]` (Live-zero) / `string[]` (Live) — never `null`.
- Same for `profile.conditions`, `profile.medications`.
- `profile.primaryProvider` is `undefined` (Absent) / `{ name, phone?, email? }` (Live) — never `null`.
- Within a Live provider, `phone` and `email` are either `undefined` or `string` — never `null`.
- `profile` does **not** contain an `insurance` key (Insurance is Regime C — no schema field at v1; ADR-6).

### 4.7 Registry-length-parity probe

Open DevTools → Network panel. Set throttling to `Slow 3G`. Navigate to `/family-vault/sophia` (fresh load, not HMR). During the suspense window, count the dashed-border placeholder cards in the section-stack area. Expected: **5**.

Also open React DevTools → Components → find the page's `ProfileDetailShell` (or the fragment that renders the `sections` prop). Verify the passed `sections` element has 5 rendered `<section>` children (one per registry entry). This matches `PROFILE_SECTIONS.length === 5` (verified by inspecting `section-registry.ts`).

A skeleton count of 4 during loading is Severity High per PD-888 S14 (the PD-855 §F §8 invariant is half-propagated).

### 4.8 Smoke commands

```bash
npx tsc --noEmit --skipLibCheck

npx next lint --dir src

npm run dev
```

The two pre-existing TypeScript errors documented in PD-867 §4.3 (`IncompleteSetupBanner.tsx`, `Drawer.tsx`) are still unrelated to PD-885's subtree. Treat as known baseline.

---

## §5 — Testing seam reference

Every public surface PD-888's QA scenarios consume. When extending the section, run the listed scenarios afterwards as the regression guard.

| Surface | Defined in | Public via | Contract | PD-888 scenarios that consume it |
|---|---|---|---|---|
| `HEALTH_BASICS_COPY` (microcopy constant) | `health-basics-copy.ts` | `index.ts` (`HEALTH_BASICS_COPY`, `HealthBasicsCopy`) | The single source of truth for every section string (5 field labels, 2 facet labels, 3 Live-zero micro-lines, 4 Absent micro-lines, Insurance placeholder triplet + badge + stub message, 11 ARIA templates across 5 fields, `defensiveEmpty` fallback). Drift here is silent — PD-888 S17 catches it. | S16 (tone-gate & banned-string sweep) · S17 (microcopy parity sweep — the AC test of record for copy parity) · Appendix A (verbatim microcopy-parity table) |
| `interpolate(template, vars)` | `profile-hero-copy.ts` | re-exported from `health-basics-copy.ts` | `(string, Record<string, string>) → string`. Replaces `{key}` tokens; unknown tokens drop to `""`. Shared with the hero, cards, and personal-info subtrees. | S2 (per-row ARIA labels include first name for Absent / Live-zero branches, value for Live branches) · S11 (screen-reader announcement matrix — verifies `{firstName}`, `{value}` are substituted, not literal) |
| `HEALTH_BASICS_ACTION_IDS` (closed enum) | `hero-telemetry.ts` | direct (`@/lib/profile-detail/hero-telemetry`) | One event id: `view-insurance-stub`. The `*-stub` suffix marks events whose tap does NOT navigate. v1 emits exactly one because the clinical fields (Allergies / Conditions / Medications / Primary provider) are read-only at v1 (the editor lands with PD-904) and Insurance is the only interactive row. | S5 (Insurance Regime-C + badge + tap-stub) · S6 (telemetry emission + read-only rows silent — the telemetry AC test) |
| `ProfileDetailActionId` (union type) | `hero-telemetry.ts` | direct | `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId \| HealthBasicsActionId`. Thirteen ids total (6 hero + 5 cards + 1 personal-info + 1 health-basics). `trackHeroAction`'s signature accepts the union so all four subtrees use one helper. | S6 (cross-references PD-873 H16 + PD-877 C24 + PD-881 C24 — the same payload shape across surfaces) |
| `trackHeroAction(action, context)` | `hero-telemetry.ts` | direct | Side-effect only. v1 sink: `console.info('[hero-action]', { action, profileId, profileType, at })`. Captures `at` internally for consistency. Same payload shape across the 13 events emitted by all four surfaces. | S6 (also exercised by PD-873 S6 + PD-877 S5 + PD-881 S6 for the other surfaces' ids) |
| `PrimaryProvider` (domain interface) | `src/lib/profile-detail/types.ts` | direct (`@/lib/profile-detail/types`) | `{ name: string; phone?: string; email?: string }`. Required name (matches the DTO's `.min(1)` constraint), optional facets (`null` collapsed to `undefined` at the mapper boundary). Consumer code uses presence checks (`provider.phone` as a truthy check) rather than `=== undefined` because `.min(1)`-constrained strings can't be empty. | S4 (primary-provider facet optionality) · S7 (schema pass-through DTO → domain → UI) |
| `PrimaryProviderDtoSchema` / `PrimaryProviderDto` | `src/lib/dto/profile.ts` | direct | `z.object({ name: z.string().min(1), phone: z.string().nullable(), email: z.string().nullable() })`. Snake-case-compatible (the schema itself uses camelCase; the `profile.primary_provider` field in `ProfileDtoSchema` is what carries the snake-case naming to the wire). The `.min(1)` on `name` enforces non-empty at parse time. | S4 (cross-checks the wire variant matches the bridged domain variant) · S7 |
| `toPrimaryProvider` (mapper bridge) | `src/lib/mappers/profile.ts` | not exported (private to mapper) | `(PrimaryProviderDto \| null) → PrimaryProvider \| undefined`. Object-level collapse (`null` → `undefined`) + facet-level collapse (`phone: null` → `phone: undefined`). | S7 (regression-guard for the bridge being applied at all) |
| `DetailProfile.allergies` / `.conditions` / `.medications` | `src/lib/profile-detail/types.ts` | direct | `string[] \| undefined`. Optional. `undefined` = Absent, `[]` = Live-zero, non-empty array = Live. The `undefined` vs `[]` distinction is load-bearing (ADR-5); a mapper regression that collapses `[]` to `undefined` silently merges Live-zero into Absent. | S2 (per-field regime sweep across 8 shapes) · S7 (schema pass-through) |
| `DetailProfile.primaryProvider` | `src/lib/profile-detail/types.ts` | direct | `PrimaryProvider \| undefined`. Optional. `undefined` = Absent; present object = Live. (Live-zero does not apply to provider — an empty / partial provider doesn't exist as a distinct state; either the provider is recorded or it isn't.) | S2 · S4 · S7 |
| `<ListFieldRow>` (local component) | `HealthBasicsSection.tsx` | not exported | `<div aria-label>` wrapper with inline three-branch dispatch on the `values` prop. Renders `<ul><li>{item}</li></ul>` for the Live branch (no visible bullets via `list-none`); renders em-dash + micro-line for Live-zero and Absent. Used for all three list fields; differentiates via its props (ARIA templates + micro-line strings). | S1 (section render) · S2 (per-field regime branches) · S3 (list-field `<ul>` / `<li>` semantic structure) · S9 (read-only row non-interactivity) |
| `<ProviderFieldRow>` (local component) | `HealthBasicsSection.tsx` | not exported | `<div aria-label>` wrapper with two-branch dispatch on the `provider` prop. Renders the name as a primary value span + zero-to-two facet spans for present phone / email (absent facets render nothing). | S1 · S2 · S4 (facet optionality) · S9 |
| `<InsuranceFieldRow>` (local component) | `HealthBasicsSection.tsx` | not exported | `<button type="button" aria-label>` wrapper with the label + `Placeholder` badge + em-dash + micro-line. Carries `min-h-[44px]` for touch-target compliance, `hover:bg-foreground-muted/30` + `transition-colors` for hover affordance, `focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2` for keyboard focus. | S5 (Regime-C + badge + tap-stub) · S13 (touch-target audit) |
| `STUB_MESSAGE_DURATION_MS` (constant) | `HealthBasicsSection.tsx` | not exported | `6000` ms. Mirrors `PersonalInformationSection.tsx`'s same constant (PD-884) and `ProfileSummaryCards.tsx`'s stub-message duration (PD-877 C18) — same UX for all three tap-stub surfaces. | S5 (auto-dismiss timing) · S8 (cleanup on unmount) |
| `PROFILE_SECTIONS` (registry array) + `getOrderedProfileSections()` | `section-registry.ts` | direct (`@/components/profile-detail/section-registry`) | Five-entry array sorted by priority ascending: `personal-information` (10) → `health-basics` (15) → `medical-records` (20) → `health-timeline` (30) → `shared-access` (40). `getOrderedProfileSections()` is a stable sort. | S1 (section composition order) · S10 (heading / landmark inventory bumped to 7 / 8) · S14 (registry-length-parity — `PROFILE_SECTIONS.length === 5`) |
| `loading.tsx` skeleton count | `src/app/(protected)/family-vault/[profileId]/loading.tsx` | not exported | `Array.from({ length: 5 })` for the section-stack area. Must equal `PROFILE_SECTIONS.length` by the PD-855 §F §8 invariant. | S14 (registry-length-parity re-verification) |

---

## §6 — Known limitations + forward references

This section names **what this surface deliberately does not do today** and points at the ticket where each gap is owned (or "no ticket yet" where the limitation is acknowledged but not yet scheduled).

| Limitation | Owning ticket | Notes |
|---|---|---|
| Section is read-only — no in-place editor | [PD-904](https://glonextech.atlassian.net/browse/PD-904) | The four Regime-B rows show data only; the Insurance row's tap-stub is a "we hear you" acknowledgment, not an editor. PD-904's spec ratifies the editor's behaviour (drawer / modal, per-field vs section-level). See Recipe D. Shared gap with PD-884 (Personal Information is also read-only at v1). |
| Insurance has no real data model | No ticket yet | The row is Regime-C (placeholder-only) — em-dash value, `Placeholder` badge, `Not yet on file` micro-line, 6-s stub message on tap. Stub message: `Insurance details (plan, member ID, group number) will live here once we model them. {firstName}'s insurance isn't on file yet.` The `view-insurance-stub` telemetry event lets us measure tap rate as a prioritisation signal. See Recipe B for the promotion procedure. |
| Medication strings are opaque at v1 | No ticket yet | Each medication is a single free-text string (`Metformin 500 mg, twice daily`) rendered verbatim inside a `<li>` — not parsed into structured fields (name + dose + frequency + notes). Future structured rendering would enable per-facet editing, per-facet search, and per-facet typography (bold the drug name, dim the dose notes). A real EMR integration would likely drive the structured shape. |
| Provider does not cross-link to medical records | Deferred — lands with [PD-879](https://glonextech.atlassian.net/browse/PD-879) (parent) | The Primary provider row shows a provider's name + optional phone / email, but doesn't link to any medical records uploaded from that provider. When Medical records gets its real implementation, a cross-link becomes natural (both sections share the `primaryProvider` handle). |
| Locale is hardcoded sentence-case English | No ticket yet — shared with PD-874 / PD-878 / PD-884 | Micro-lines, facet labels, and ARIA templates are English-only. Clinical strings themselves (allergy names, condition names, medication names) are assumed English and are fixture-authored. Locale-aware rendering is a v2 concern; the i18n infrastructure doesn't exist yet. See Recipe F for the eventual scaling path. |
| Grammar artefact on the possessive in Insurance stub message for the self fixture (`You's insurance isn't on file yet`) | No ticket yet — content amendment | The template `{firstName}'s insurance isn't on file yet.` is interpolated uniformly across every fixture. On the `self` fixture the first name is `You`, producing `You's insurance...` which reads awkwardly. PD-887 §4 documents the trade-off: uniform interpolation vs. per-fixture grammar branch. The uniform approach was chosen at v1 because the grammar-branch path needs more thought (a full possessive-grammar helper would touch every copy module). Acceptable acceptable artefact per PD-887 §4. |
| Clinical-string curly-apostrophe rendering | No ticket yet — informational | The Insurance stub message uses U+2019 (`{firstName}'s`, `isn't`) per the tone-gate. A font that lacks the glyph is rare on modern OSes but possible on stripped-down enterprise Windows builds; PD-888 S5 Severity Low logs the font-fallback case. |
| Telemetry sink is `console.info` | No ticket yet — adopted when telemetry infra lands; shared with PD-874 + PD-878 + PD-884 | `trackHeroAction` is the seam (now widened to a 4-member `ProfileDetailActionId` union). See Recipe E. The closed-enum `HEALTH_BASICS_ACTION_IDS` (alongside `HERO_ACTION_IDS` + `SUMMARY_CARD_ACTION_IDS` + `PERSONAL_INFO_ACTION_IDS`) is the dashboard schema contract. |
| Provider shape gap — no fixture covers `name+email` (without phone) | No ticket yet — informational | The seeded matrix covers Live (all facets), Live (name-only), Live (name+phone), and Absent — four shapes. The fifth shape (Live (name+email)) is verified via React DevTools mutation in PD-888 S4 part-c. Adding a canonical fixture for name+email would expand the profile-fixture matrix and ripple into PD-873 / PD-877 / PD-881; deferred until the ripple cost is justified. |
| Section component renders zero headings of its own (relies on `page.tsx`'s mapper for `<h2>`) | Design choice per ADR-7 | Inherits PD-884 ADR-6 verbatim. A future contributor reading `HealthBasicsSection.tsx` in isolation might be surprised; the leading JSDoc + `section-registry.ts`'s `ProfileSection` interface explain the page-side ownership of `label`. |
| Section is a single client component (the entire surface hydrates client-side) | No ticket yet — design choice per ADR-2 | Inherits PD-884 ADR-2 verbatim. A future ticket wanting to ship the section as RSC-only would need to restructure (4 server-rendered rows + 1 client island for the Insurance tap-stub, with the timer state hoisted to a shared parent that owns just the placeholder row). |
| No defensive coverage for `PrimaryProvider.name` empty-string input | No ticket yet — caught by Zod parse | If a wire payload sends `primary_provider: { name: "", phone: "...", email: null }`, `ProfileDtoSchema.parse()` throws via the `.min(1)` constraint and the page errors out. Caught by the page-level error boundary; PD-888 doesn't test this directly (it's caught at the DTO boundary). A React DevTools mutation that sets `provider.name = ""` after parse would render an empty name span — PD-888 S4 Severity Medium logs the gap. |
| `Placeholder` badge is the only uppercase-visual token in any profile-detail section | Design choice per ADR-6 | Intentional: the badge is a semantic signal, not decoration. A second badge elsewhere (e.g. an `Expired` badge for a future stale-data indicator) would dilute the signal. Any future badge should be ratified at the spec level first (PD-887 amendment or new spec doc). |
| Live-zero branch for Primary provider is not supported | Design choice per PD-887 §2.4 | There's no meaningful "Live-zero" state for a provider — either the provider is recorded or it isn't. PD-886 documents this as an explicit decision rather than a gap; a future ticket that wanted to model `"this profile intentionally has no primary provider"` (vs. `"we haven't asked yet"`) would need to add a boolean sibling field, not an empty object. |
| No write-side `toPrimaryProviderDto` (domain → DTO) mapper | Lands with PD-904's editor | The current bridge is one-direction (DTO → domain — the read path). PD-904's editor needs a sibling mapper for the write path; it'll be added in `src/lib/mappers/profile.ts` next to `toPrimaryProvider`. |
| AT announcement variance for the three list rows' `<ul>` / `<dl>` interaction | Acceptable per WAI-ARIA practice | Some screen readers walk the `<dl>` / `<dt>` / `<dd>` structure chunk-by-chunk, announcing the list items individually; others honour the wrapping `<div>`'s `aria-label` and collapse the inner walk. Both behaviours are acceptable. PD-888 S11 documents the per-AT announcement matrix. |
| Registry-length-parity invariant is a manual contract | Design choice per ADR-9 | There's no compile-time check tying `PROFILE_SECTIONS.length` to `loading.tsx`'s skeleton count. Future: consider a build-time assertion (`assertEquals(PROFILE_SECTIONS.length, SECTION_SKELETON_COUNT)` in a module that `loading.tsx` imports). Worth doing once a third section mutation trips the invariant. |

---

## §7 — Verified-contract summary

As of PD-3783's landing and PD-888's Phase-A QA-plan authoring + Phase-B automated-gate verification, the following contracts hold:

| Contract | Evidence |
|---|---|
| 5 rows render in fixed DOM order: Allergies → Conditions → Medications → Primary provider → Insurance | PD-888 C9 / S1 + automated RSC-payload check in PD-888 Phase B |
| Three-regime dispatch is correct for all 7 canonical fixtures + synthesized | PD-888 Appendix B (per-fixture × per-field matrix) verified via automated RSC-payload inspection against the 7 canonical routes |
| `[]` is preserved from DTO → domain (Live-zero branch) | PD-888 Phase B source-level verification: `margaret.allergies = []`, `uncle-robert.conditions = []`, `son-ethan.medications = []` seeds confirmed in `profile-fixtures.ts` |
| `null` is collapsed to `undefined` at every level (field, provider object, facet) | PD-888 C18 + automated RSC-payload inspection (every Absent regime serialises as `"$undefined"` in the RSC payload, not `null`) |
| Insurance is always Regime C (Placeholder) regardless of fixture | PD-888 Appendix B.5 verified at source (`InsuranceFieldRow` hardcodes the em-dash + badge + micro-line) |
| `Placeholder` badge renders uppercase visually, sentence-case in DOM | PD-888 C7 / S5 (visual verification in physical QA; source verification: `HEALTH_BASICS_COPY.fields.insurance.badge === "Placeholder"`) |
| Insurance tap fires `view-insurance-stub` telemetry synchronously + reveals 6-s auto-dismissing `<div role="status">` | PD-888 C20–C21 / S5 / S8 (physical verification in QA; source verification: `handleStubTap` emits before `setActiveStub`) |
| `PROFILE_SECTIONS.length === 5` and `loading.tsx` renders 5 skeleton cards | PD-888 C36 / S14 + Phase B automated verification: registry = 5 entries, `loading.tsx` has `length: 5` literal |
| Heading count = 7, Landmark count = 8 (post-PD-3783) | PD-888 C30 / S10 (physical verification in QA; structural verification: the section component has zero `<h1>`/`<h2>`/`<h3>` elements) |
| Microcopy matches `HEALTH_BASICS_COPY` verbatim (no drift, no banned strings) | PD-888 Phase B banned-string sweep on `health-basics-copy.ts` returned zero hits in rendered strings |

The 36 UX-contract behaviours (C1–C36) enumerated in PD-888 §1 are the canonical behavioural ground truth. PD-887 Appendix A is the microcopy truth. PD-888 Appendix B is the fixture-matrix truth. Any future change to this section should verify against all three.

---

## §8 — Cross-references

| Document | Why you'd read it |
|---|---|
| [PD-887 — Health Basics Section microcopy spec](../usability/pd-887-health-basics-section-copy.md) | What every field-row string says + every interaction does + the three-branch regime taxonomy. The truth source for any microcopy or behavioural change. |
| [PD-888 — Health Basics Section cross-device QA](../qa/pd-888-health-basics-section-cross-device-test.md) | What the section is *verified* to do. The 36 C-requirements are the regression contract for any future change; Appendix B is the per-fixture × per-field matrix. |
| [PD-884 — Personal Information Section implementation](./pd-884-personal-info-section-implementation.md) | Closest sibling implementation reference. Shares `interpolate()` (re-exported), `trackHeroAction()` (widened additively by PD-3783), the em-dash sentinel, the single-client-component decision (ADR-2), the closed-enum telemetry extension pattern (ADR-3), and the page-owned `<h2>` convention (ADR-7). PD-886's ADRs-1/2/3/7 inherit PD-884's ADRs-1/2/3/6 verbatim. |
| [PD-881 — Personal Information Section cross-device QA](../qa/pd-881-personal-info-section-cross-device-test.md) | The sibling's QA contract. PD-888 mirrors its shape 1:1, adapted for the three-branch regime taxonomy. |
| [PD-878 — Profile Context Summary Cards implementation](./pd-878-profile-summary-cards-implementation.md) | Second sibling implementation reference. Owns the original closed-enum telemetry pattern and the stub-cards tap-stub mechanic that PD-886's Insurance row mirrors. |
| [PD-877 — Profile Context Summary Cards cross-device QA](../qa/pd-877-profile-summary-cards-cross-device-test.md) | The cards' QA contract. Shares the device matrix, severity bands, and telemetry-payload-shape sweep that PD-888 inherits. |
| [PD-874 — Profile Hero Header implementation](./pd-874-profile-hero-implementation.md) | Third sibling implementation reference. Owns the original `interpolate()` helper (PD-871) that PD-886's microcopy module re-exports, and the original `trackHeroAction` helper (PD-872) that PD-3783 extended additively. |
| [PD-873 — Profile Hero Header cross-device QA](../qa/pd-873-profile-hero-cross-device-test.md) | The hero's QA contract. PD-888 inherits the device matrix, severity bands, and the tap-stub mechanics testing template. |
| [PD-867 — Profile Detail Route implementation](./pd-867-profile-detail-implementation.md) | The route's `page.tsx` / `loading.tsx` / `not-found.tsx` / `error.tsx`, the shell, the section registry, the data path that produces the `profile` prop the section consumes. |
| [PD-868 — Profile Detail Route cross-device QA](../qa/pd-868-profile-detail-cross-device-test.md) | The route's QA contract. PD-888 inherits the heading-count and landmark-count contracts; the section contributes ZERO new headings and ONE new landmark (`region: Health basics` — the page-owned `<section>` wrapper). |
| [PD-864 — Profile Detail Page Structure ADR](./pd-864-profile-detail-page-structure.md) | The structural ADR. ADR-3 (registry-driven section stack) is the constraint PD-886's ADR-1 (composition via section-registry insertion) is built on. |
| [PD-855 — Page microcopy guide](../usability/pd-855-page-microcopy-guide.md) | The page-wide microcopy charter. §E Appendix A (registry rows) was amended during PD-887 to include the `health-basics` row. §F §8 (registry-length-parity invariant) is the cross-cutting contract PD-886 ADR-9 re-verifies. |
| [PD-846 — Success State design](./pd-846-success-state-design.md) | The wizard's Success-state primary CTA navigates to `/family-vault/<crypto.randomUUID()>`. The synthesized-profile path the section must render coherently is owned there; the section's four Absent Regime-B rows + Placeholder Insurance row are what make that landing feel intentional rather than half-built. |

---

## §9 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-886 | Initial publication. File inventory enumerates everything that landed under PD-887 (microcopy spec — referenced) and PD-3783 (UI implementation: `HealthBasicsSection.tsx` with inline `ListFieldRow` / `ProviderFieldRow` / `InsuranceFieldRow` primitives, `health-basics-copy.ts`, `section-registry.ts` insertion of the `health-basics` entry at priority 15, `index.ts` extension, `loading.tsx` section-skeleton count bump 4 → 5; `DetailProfile.allergies?` + `.conditions?` + `.medications?` + `.primaryProvider?` fields + `PrimaryProvider` interface; DTO `PrimaryProviderDtoSchema` + four new `.nullable()` fields on `ProfileDtoSchema`; mapper `toPrimaryProvider` helper + four mapper lines with `??` preservation of `[]`; fixture seeding across all seven canonical profiles + synthesizer to cover every (field, regime) pair at least once, including the PD-887 §2.7 coverage-gap fix `son-ethan.medications = []`; `hero-telemetry.ts` extension with `HEALTH_BASICS_ACTION_IDS` + `ProfileDetailActionId` union widening to 4 members). Request-lifecycle diagram captures the chain from page-mapper invocation through the section's hydration, per-field regime dispatch, JSX render order, and per-row interaction flow. Server vs client boundary table documents which modules cross which bundle. §2.3 records the Option C single-client-component decision (ADR-2 inherited from PD-884). §2.4 records the Option γ section-registry-insertion decision (ADR-1 ratified inline). §2.5 records the Shape B telemetry extension decision (ADR-3 inherited from PD-884). §2.6 records the three-branch regime dispatch decision (ADR-4 ratified inline — the first occurrence of this pattern in the profile-detail subtree). §2.7 records the `null` → `undefined` collapse + `[]` preservation decision (ADR-5 ratified inline). §2.8 records the Regime-C placeholder-with-badge decision for Insurance (ADR-6 ratified inline). §2.9 records the page-owned `<h2>` decision (ADR-7 inherited from PD-884 ADR-6). §2.10 records the Health-Basics-scoped tone-gate additions (ADR-8 ratified inline — no `your`, no imperative verbs, no `Unknown`). §2.11 records the registry-length-parity invariant second propagation (ADR-9 ratified inline). Six extension recipes cover the most likely future edits (add a new list-shaped Regime-B field, promote Insurance to a real model + editor, add a new primary-provider facet, replace the tap-stub with the in-place editor, wire telemetry to a real provider, add a new clinical section using this as template). Local-dev runbook documents the per-regime probes (mock-mode), the telemetry breadcrumb probe, the stub-message timer probe, the regime-dispatch probe, the schema pass-through probe, the registry-length-parity probe, and the smoke commands. Testing seam reference enumerates every public surface PD-888 consumes (`HEALTH_BASICS_COPY`, `interpolate` re-export, `HEALTH_BASICS_ACTION_IDS`, `ProfileDetailActionId`, `trackHeroAction`, `PrimaryProvider` + `PrimaryProviderDtoSchema` + `toPrimaryProvider`, the four new `DetailProfile` optional fields, `<ListFieldRow>` / `<ProviderFieldRow>` / `<InsuranceFieldRow>` local components, `STUB_MESSAGE_DURATION_MS` constant, `PROFILE_SECTIONS` + `getOrderedProfileSections`, `loading.tsx` skeleton count) with the contract and the regression-guard scenario for each. Verified-contract summary cites PD-888's 36 UX-contract rows + 17 scenarios + Phase-B automated-gate results as the behavioural ground truth. Known-limitations section names sixteen deliberate v1 gaps with their owning ticket (or "no ticket yet" where applicable), including the read-only-at-v1 design (editor with PD-904, shared with PD-884), the Insurance Regime-C treatment (Recipe B for promotion), the opaque medication strings, the deferred provider → medical-records cross-link, the hardcoded-English clinical strings, the `You's` possessive grammar artefact on the self fixture, the curly-apostrophe font-fallback risk, the `console.info` telemetry sink, the missing Live name+email provider fixture, the page-owned `<h2>` design, the single-client-component design choice, the missing defensive coverage for empty-string provider name, the single-uppercase-token `Placeholder` badge, the absent Live-zero branch for Primary provider, the missing write-side mapper, the AT announcement variance for list rows, and the manual-contract nature of the registry-length-parity invariant. Cross-references point at PD-887 (spec), PD-888 (verification), PD-884 + PD-881 (closest sibling docs), PD-878 + PD-877 (second sibling docs), PD-874 + PD-873 (third sibling docs), PD-867 + PD-868 (parent route), PD-864 (structural ADR), PD-855 (microcopy guide + registry-length-parity invariant), and PD-846 (wizard's Success-state destination). Inline ADRs ratified: ADR-1 (composition via section-registry insertion), ADR-2 (single client component — inherited), ADR-3 (per-section closed-enum telemetry — Shape B — inherited), ADR-4 (three-branch regime dispatch: `undefined` / `[]` / non-empty — new), ADR-5 (`null` → `undefined` collapse + `[]` preservation — new), ADR-6 (Insurance as Regime C placeholder-with-badge, not Regime B — new), ADR-7 (page-owned `<h2>`, zero headings inside the section component — inherited), ADR-8 (Health-Basics-scoped tone-gate additions: no `your`, no imperative verbs, no `Unknown` — new), ADR-9 (registry-length-parity invariant second propagation — new). |

---

## Appendix — Inline ADRs ratified by this implementation

The following design decisions were made during PD-3783 and are captured inline above. This appendix consolidates them as a single index for future authors. "Inherited" = same decision as the named sibling; "new" = first occurrence in the profile-detail subtree.

| ADR | Decision | Status | Located in | Owning rationale |
|---|---|---|---|---|
| **ADR-1** | The Health Basics section is composed via section-registry insertion (a new entry with priority 15, inserted between `personal-information` at 10 and `medical-records` at 20), not a page-level direct render or a top-level surface alongside the cards row. | New application of the PD-884 ADR-1 pattern | §2.4 | Preserves the registry-driven section-stack pattern from PD-864 ADR-3; additive insertion in `section-registry.ts`; the page mapper renders the new component automatically; priority 15 sits cleanly between existing priorities without renumbering. |
| **ADR-2** | The entire section is a single `"use client"` component. | Inherited from PD-884 ADR-2 | §2.3 | The Insurance row owns timer state; splitting at the server/client boundary would have fragmented the `<dl>` semantics and broken the `last:border-b-0` selector across the boundary. Mirrors PD-884's decision for section-family uniformity. |
| **ADR-3** | Telemetry Shape B: extend `HEALTH_BASICS_ACTION_IDS` as a sibling closed enum, widen `trackHeroAction`'s parameter type to `ProfileDetailActionId` (now a 4-union), do NOT rename the existing `*_ACTION_IDS` enums or restructure existing exports. | Inherited from PD-884 ADR-3 | §2.5 + `hero-telemetry.ts` JSDoc + PD-887 §6.2 (spec ratifies) | Zero-rename additive union widening; preserves all PD-874 / PD-878 / PD-884 call-site contracts. |
| **ADR-4** | Three-branch regime dispatch: `undefined` = Absent, `[]` = Live-zero, non-empty array = Live. Inline dispatch in `ListFieldRow` (`if (values === undefined) ... else if (values.length === 0) ... else ...`). | **New — first occurrence in the profile-detail subtree** | §2.6 + `HealthBasicsSection.tsx` `ListFieldRow` | Captures the clinical-semantics distinction between provider-confirmed-none and never-asked; zero new fields in the domain; the dispatch is a one-line regime check; PD-887 §3 ratifies the three-branch taxonomy at the spec level. |
| **ADR-5** | The mapper collapses `null` → `undefined` at every level (field, provider object, facet) but **preserves** `[]` verbatim. The `??` (nullish coalescing) operator is load-bearing. | **New** | §2.7 + `mappers/profile.ts` lines 120–123 + `toPrimaryProvider` helper | Keeps the ADR-4 three-branch dispatch honest end-to-end; a regression to `\|\|` or a truthy check would silently merge Live-zero into Absent. PD-888 S7 verifies via RSC-payload inspection. |
| **ADR-6** | Insurance is Regime C (placeholder-only) with a `Placeholder` badge, not a Regime-B field with a stub data shape. No domain / DTO / fixture data for Insurance at v1. | **New** | §2.8 + `HealthBasicsSection.tsx` `InsuranceFieldRow` + `HEALTH_BASICS_COPY.fields.insurance` | Refuses to ship a stub data shape with no real behaviour; respects the PD-887 §4 tone-gate against faked data; the `Placeholder` badge is the load-bearing new pattern (only uppercase-visual token in any profile-detail section). Recipe B documents the promotion path when a real model lands. |
| **ADR-7** | The section component renders zero headings of its own — the `<h2>Health basics</h2>` is page-owned. | Inherited from PD-884 ADR-6 | §2.9 | Preserves the `page.tsx`-owned `<h2>` convention; keeps the per-section contract symmetric across all registry entries. |
| **ADR-8** | Health-Basics-scoped tone-gate additions: no `your` in clinical-facing prose, no imperative verbs as the first word of any visible string, no `Unknown` as a UI micro-line. | **New** | §2.10 + PD-887 §4 + `health-basics-copy.ts` JSDoc | The `your` gate preserves the descriptive third-person register across family profiles; the imperative-verb gate prevents editor-style priming; the `Unknown` gate preserves the Live-zero vs Absent semantics distinction. Enforced at authoring time via the spec; verified at test time via PD-888 S16 + S17. |
| **ADR-9** | `PROFILE_SECTIONS.length` and `loading.tsx`'s skeleton-card count must stay in lockstep (the PD-855 §F §8 registry-length-parity invariant). PD-3783 is the second propagation (4 → 5). | **New propagation (invariant codified by PD-855)** | §2.11 + `loading.tsx` line 47 | The skeleton count determines what the user sees during the suspense window; any mismatch produces a visible layout shift or stranded skeletons. Future section mutations must bump both in the same commit. PD-888 S14 re-verifies. |
