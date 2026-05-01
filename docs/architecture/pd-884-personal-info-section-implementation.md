# PD-884 — Personal Information Section Implementation Reference

> **Parent story:** [PD-880 — Build Personal Information Section](https://glonextech.atlassian.net/browse/PD-880) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-884 — Document Personal Information Section Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-884) — close-out reference for what landed under PD-883 (microcopy spec), PD-882 (UI implementation), and PD-881 (cross-device QA plan).
>
> **Companion documents:**
>
> - [`docs/usability/pd-883-personal-info-section-copy.md`](../usability/pd-883-personal-info-section-copy.md) — the **microcopy / interaction spec**. Authoritative source for *what* every string says, *what* every interaction does, *which* field-state branch a given fixture renders, *why* a single `<Card>` + vertical `<dl>` was chosen over a multi-card layout, *why* the section is read-only at v1 (editor deferred to PD-904), *why* the tap-stub on Optional identifiers is the correct interaction at v1. Appendix A is the verbatim copy table; Appendix B is the per-field × per-state matrix; Appendix C is the telemetry event reference. PD-884 is the spec's **operational counterpart**: file inventory, request lifecycle, extension recipes, testing-seam reference, local-dev runbook.
> - [`docs/qa/pd-881-personal-info-section-cross-device-test.md`](../qa/pd-881-personal-info-section-cross-device-test.md) — the **verified contract**. Thirty-five requirements (C1–C35) traced 1:1 to source files; seventeen executable scenarios (S1–S17) covering every field-state branch, the gender enum bridge across all four variants, the DOB formatter parity sweep, the single-stub-message slot mechanics, the screen-reader announcement matrix, and every interaction outcome. PD-884's recipes cite PD-881 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-878-profile-summary-cards-implementation.md`](./pd-878-profile-summary-cards-implementation.md) — the **closest sibling implementation reference**. The Profile Context Summary Cards subtree (PD-875) shipped immediately before this surface and shares two load-bearing seams: (1) `interpolate()` is owned by `profile-hero-copy.ts` and re-exported from `personal-info-copy.ts` (same pattern PD-878 documented for `profile-summary-copy.ts`); (2) `trackHeroAction()` is owned by `hero-telemetry.ts` and was widened (PD-882) to accept the `ProfileDetailActionId` union covering the hero, cards, **and** personal-info events. Reading PD-878 first explains the conventions (closed-enum telemetry pattern, em-dash sentinel, single client component for surfaces with timer state, declarative-stub philosophy with auto-dismiss + cleanup, microcopy module re-exporting the interpolate helper) that PD-884 inherits without re-litigating.
> - [`docs/architecture/pd-874-profile-hero-implementation.md`](./pd-874-profile-hero-implementation.md) — the **other sibling implementation reference**. The hero subtree (PD-869) introduced the telemetry seam (PD-872) and the `interpolate()` helper (PD-871). PD-884 doesn't extend either of those originals — it consumes both via the bridge that PD-878 ratified.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The Personal Information section is composed into the page via the section registry (PD-865 / PD-864 ADR-3) — PD-867 owns the route segment, the shell, the registry, the four state files, and the data path that produces the `profile` prop. PD-884 picks up at the moment `page.tsx`'s `sections.map(...)` mapper invokes the registry entry's `<Component profile={profile} />`, where `Component` is `PersonalInformationSection` (post-PD-882 rewiring; previously `SectionStub`).
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. ADR-3 (registry-driven section stack) is the constraint PD-884's composition story is built on — see ADR-1 below for the section-registry-wiring decision.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-878 → PD-883 → PD-884 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-878 explains *the conventions PD-884 inherits* (telemetry seam, microcopy module pattern, single client component, em-dash sentinel); PD-883 explains *what every field-row string and interaction means*; PD-884 (this doc) tells you *which file does what* and *how to extend or retire each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-883](https://glonextech.atlassian.net/browse/PD-883) | §1 — File inventory · §6 — Known limitations |
| UI implementation (single client component + microcopy module + DOB formatter + gender DTO/domain/mapper extension + telemetry extension + section-registry rewiring) | Shipped | [PD-882](https://glonextech.atlassian.net/browse/PD-882) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Cross-device test plan | Shipped | [PD-881](https://glonextech.atlassian.net/browse/PD-881) | §4 — Local-dev runbook · §5 — Testing seam reference · [`docs/qa/pd-881-personal-info-section-cross-device-test.md`](../qa/pd-881-personal-info-section-cross-device-test.md) |
| Implementation reference (this doc) | Shipped | [PD-884](https://glonextech.atlassian.net/browse/PD-884) | — |
| In-place editor for personal-info fields | Deferred | [PD-904](https://glonextech.atlassian.net/browse/PD-904) | §3 — Extension recipes (Recipe D) · §6 — Known limitations |
| Real Optional identifiers data model + storage | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe B) · §6 — Known limitations |
| Locale-aware DOB formatting | Deferred — no ticket yet (shared with PD-874 / PD-878) | — | §3 — Extension recipes (Recipe F) · §6 — Known limitations |
| Pronoun field | Deferred — requires wizard collection step + UX audit on placement | — | §6 — Known limitations |
| Avatar duplication inside the section | Deferred by design | — | §6 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands (shared with PD-874 / PD-878) | — | §3 — Extension recipes (Recipe E) · §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate spec doc (PD-883 for personal-info microcopy/interaction, a new `docs/usability/pd-XXX-*.md` for new surfaces). Microcopy belongs in PD-883's Appendix A.

---

## §1 — File inventory

Every file that exists in service of the Personal Information section as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it.

### 1.1 Section UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `PersonalInformationSection.tsx` | PD-882 | Client component (`"use client"`) — the section's whole UI in one file. Default export. Renders `<Card><CardContent><dl>{five field rows}</dl>{stub message conditionally}</CardContent></Card>`. Owns two local sub-components (`ReadOnlyFieldRow`, `PlaceholderFieldRow`), four pure resolution helpers (`resolveName`, `resolveDob`, `resolveGender`, `resolveRelationship`), the `STUB_MESSAGE_DURATION_MS` constant (6000 ms), the section-level `activeStub: PersonalInfoActionId \| null` state, the `stubTimerRef` timer ref, the `handleStubTap` callback that emits telemetry then schedules the auto-dismiss, and the `useEffect` cleanup that clears the timer on unmount. | PD-883 §1 (Option A surface shape) · §2 (per-field spec) · §3 (empty-state regimes) · §5 (interaction surface — read-only @ v1, Optional identifiers tap-stub) · §6 (telemetry — Shape B) · ADR-2 below (single client component) |
| `personal-info-copy.ts` | PD-883 (spec) · PD-882 (file) | The single source of truth for every string the section renders: the five field labels, the empty-branch micro-lines (DOB / Gender), the optional-identifiers placeholder triplet (value + micro-line + ARIA template + stub message), the gender display map (kebab-case domain key → display string), and the `defensiveEmpty` fallback for the Required-always-Live regime. Re-exports `interpolate` from `profile-hero-copy.ts` so consumers only need one import for both surfaces' microcopy concerns (the helper is intentionally shared — a future locale-aware version touches only one function). The `as const` narrowing makes `PersonalInfoCopy` a deeply-readonly type. | PD-883 Appendix A (verbatim copy table) |
| `format.ts` | PD-871 (created with `formatBornDate`) · **PD-882 extended with `formatDobAbsolute`** | Pure formatters. PD-882 added `formatDobAbsolute(dob)` as a sibling to `formatBornDate(dob)` — same defensive guards (parse failure → `null`, future-dated → `null`, year-only fallback returns `String(year)`), same `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })` formatter — the **only** difference is the absence of the `"Born "` prefix. The Personal Information section calls `formatDobAbsolute` because the `<dt>Date of birth</dt>` already provides the field's semantic label; prefixing the value with `Born ` would be redundant and out of register with the read-only field-stack treatment. | PD-883 §2.2 |
| `section-registry.ts` | PD-865 (created) · **PD-882 rewired the `personal-information` entry's `Component` field from `SectionStub` to `PersonalInformationSection`** | Routes the section into the page. The page's `sections.map(...)` mapper invokes `<entry.Component profile={profile} />` for each registry entry; PD-882's one-line change in this file is what moves the personal-info entry from "placeholder card" to "real implementation". The other three registry entries (`medical-records`, `health-timeline`, `shared-access`) remain `Component: SectionStub` until their respective real implementations land. | PD-864 ADR-3 (registry-driven section stack) · ADR-1 below (composition via registry rewiring) |
| `index.ts` | PD-865 (shape) · extended by PD-871 + PD-872 + PD-3267 + **PD-882** | Barrel — re-exports `PersonalInformationSection` (default), `PERSONAL_INFO_COPY`, `PersonalInfoCopy`, `formatDobAbsolute` (plus the inherited PD-865 + PD-871 + PD-872 + PD-3267 hero / cards exports). | — |

### 1.2 Section domain & telemetry layer

| File | Owner | Role | Spec |
|---|---|---|---|
| `src/lib/profile-detail/types.ts` | PD-865 (shape) · PD-871 (`age` + `dob`) · PD-3267 (`updatedAt`) · **PD-882 added `Gender` union + optional `gender` field** | Defines `DetailProfile` (the UI-shaped, camelCase view-model). PD-882 added the `Gender = "female" \| "male" \| "non-binary" \| "prefer-not-to-say"` kebab-case union type and the `gender?: Gender` optional field on `DetailProfile`. The field is **optional** (not required) because `null` is a real production state — many users will not record their gender, and the empty-branch render is a primary path, not a defensive guard. The kebab-case spelling intentionally diverges from the snake_case wire enum so consumer code stays idiomatic at the domain layer. | PD-883 §2.3 · ADR-4 below (kebab-case domain enum) |
| `src/lib/profile-detail/hero-telemetry.ts` | PD-872 (created) · PD-3267 (`SUMMARY_CARD_ACTION_IDS` + `ProfileDetailActionId` union) · **PD-882 extended with `PERSONAL_INFO_ACTION_IDS` + widened `ProfileDetailActionId` union** | Telemetry seam shared between the hero subtree (PD-869), the cards subtree (PD-875), and now the Personal Information section (PD-880). PD-882 added `PERSONAL_INFO_ACTION_IDS` (closed enum of one new event: `view-identifiers-stub`), the `PersonalInfoActionId` type, and widened the `ProfileDetailActionId` union from `HeroActionId \| SummaryCardActionId` to `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId`. The `trackHeroAction(action: ProfileDetailActionId, context)` signature accepted the union additively — no breaking change to existing call sites. v1 sink remains `console.info('[hero-action]', { action, profileId, profileType, at })` — same payload shape, same `at` ISO timestamp, same console namespace as the hero and cards events. | PD-883 §6 (telemetry contract) · §6.3 (Shape B chosen) · ADR-3 below (per-section closed enum + zero-rename extension) |

### 1.3 DTO / mapper extensions for `gender` (PD-882)

| Layer | File | Role | Notes |
|---|---|---|---|
| **DTO** | `src/lib/dto/profile.ts` | **PD-882 added** `GenderDtoSchema = z.enum(['female', 'male', 'non_binary', 'prefer_not_to_say'])` and the `gender: GenderDtoSchema.nullable()` field on `ProfileDtoSchema`. The wire enum is **snake_case** (`non_binary`, `prefer_not_to_say`) — matches the project's existing snake_case-on-the-wire convention (`updated_at`, `is_newly_created`, `first_name`). The field is `.nullable()` (not `.optional()`) so wire payloads must include `gender: null` when no gender is set; this prevents accidental field omission from being indistinguishable from "data not yet recorded". | The `GenderDto` type is exported for use in the mapper's `GENDER_MAP`. |
| **Mapper** | `src/lib/mappers/profile.ts` | **PD-882 added** the `GENDER_MAP: Record<GenderDto, Gender>` constant and the bridge line in `toDetailProfile`: `gender: dto.gender ? GENDER_MAP[dto.gender] : undefined`. The conditional collapses `null` to `undefined` so optional property access (`profile.gender ?? someFallback`) stays idiomatic on the consumer side. The `GENDER_MAP` is exhaustive (TypeScript-checked via the `Record<GenderDto, Gender>` annotation — adding a new wire variant without updating the map is a compile error). | The map is a one-direction bridge: snake → kebab. Reverse-bridging (kebab → snake, e.g. for a future write path) would require a sibling map; PD-904's editor will introduce it. |
| **Fixtures** | `src/lib/api/_mocks/profile-fixtures.ts` | **PD-882 added** the `gender` field to all seven canonical `SEEDED_PROFILES_DTO` entries and the `synthesizeProfileDto(id)` function. The seeding strategy (documented in the file's JSDoc) covers every enum variant once: `sophia` and `margaret` for `female`, `james` for `male`, `son-ethan` for `non_binary` (kebab bridge coverage), `uncle-robert` for `prefer_not_to_say` (kebab bridge across both word separators), `baby-liam` and `self` for the empty branch (`null`). The synthesizer also defaults to `gender: null` so the wizard-arrival path renders the empty branch. | PD-881 S3 (gender enum bridge sweep) consumes this matrix directly; editing a fixture's `gender` will ripple into S3 first. |

### 1.4 Page composition — `src/app/(protected)/family-vault/[profileId]/page.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · PD-3267 (cards row insertion) | **No PD-882 change.** The page reads `getOrderedProfileSections()` from the registry and maps each entry into a `<section id="section-{id}" aria-labelledby="section-{id}-heading">` containing the page-owned `<h2>{label}</h2>`, the `<p>{description}</p>`, and the rendered `<entry.Component profile={profile} />`. PD-882's contribution to this file is **indirect**: by rewiring the registry's `personal-information` entry's `Component` field, PD-882 changed what the existing mapping renders without touching the mapping itself. The Personal Information section therefore lands as the **first registry-driven section** (priority 10), immediately below the cards row from PD-877. | PD-864 ADR-3 (registry-driven section stack) · ADR-1 below (composition via registry rewiring) |

### 1.5 Inherited / shared dependencies

These files are not owned by PD-880's subtree but the section depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the section uses |
|---|---|---|
| `src/components/profile-detail/profile-hero-copy.ts` | PD-870 (spec) · PD-871 (file) | `interpolate(template, vars)` helper — re-exported from `personal-info-copy.ts` so call sites import a single source. Sharing the helper is deliberate per ADR-3 below (and PD-878 ADR-6). |
| `src/components/family-vault/FamilyProfileCard.ts` (`ProfileType` type) | PD-714 area | `ProfileType` domain enum (`self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`). Used by `HeroActionContext.profileType` (shared with the hero and cards subtrees). |
| `src/components/ui/Card.tsx` + `src/components/ui/CardContent.tsx` | shared | The section's outer container. The `glass` background + rounded-card chrome + sm shadow come from the primitive's existing classes — no new motion or chrome introduced by PD-882. |
| `src/lib/profile-detail/types.ts` (`DetailProfile`) | PD-865 + extended by PD-871 / PD-3267 / PD-882 | The section's prop. Inherits `firstName`, `lastName`, `nickname`, `relationship`, `dob` from prior subtasks; PD-882 added `gender`. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>` and lands on the Personal Information section. PD-867 §2 owns the route-level chain (URL → `page.tsx` → `getProfileById` → `toDetailProfile` → `<ProfileDetailShell>`). PD-874 §2 picks up at the shell composing the hero. PD-878 picks up at the shell composing the cards row. PD-884 picks up at `page.tsx`'s `sections.map(...)` invoking the registry entry's `<Component>`.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here)                            │
│    PD-874 §2 covers the hero composition.                                │
│    PD-878 §2 covers the cards row composition.                           │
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
│    For the personal-information entry (priority 10, first in the         │
│    sorted list), `entry.Component` is `PersonalInformationSection`       │
│    (post-PD-882 rewiring) instead of `SectionStub`.                      │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. <PersonalInformationSection profile={profile}>  (client component;   │
│    SSR'd then hydrated)                                                  │
│    - useState(activeStub: PersonalInfoActionId | null = null)            │
│    - useRef<NodeJS.Timeout | null>(stubTimerRef = null)                  │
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
│ 2. Per-field data resolution (pure, in-component helpers)               │
│    - name = resolveName(profile)                                          │
│        → if !profile.firstName: defensive-empty branch                   │
│        → else: { value: <firstName + nickname + lastName>,                │
│                  ariaLabel: "Name: {value}", isEmpty: false }             │
│                                                                          │
│    - dob = resolveDob(profile)                                            │
│        → const formatted = formatDobAbsolute(profile.dob)                │
│        → if !formatted (null/undefined/unparseable/future):              │
│            { value: "—", microLine: "Not yet recorded",                  │
│              ariaLabel: "Date of birth not yet recorded for {firstName}",│
│              isEmpty: true }                                              │
│        → else:                                                            │
│            { value: formatted,                                            │
│              ariaLabel: "Date of birth: {value}", isEmpty: false }        │
│                                                                          │
│    - gender = resolveGender(profile)                                      │
│        → if !profile.gender: empty branch                                 │
│        → else: { value: PERSONAL_INFO_COPY.gender[profile.gender],       │
│                  ariaLabel: "Gender: {value}", isEmpty: false }           │
│                                                                          │
│    - relationship = resolveRelationship(profile)                         │
│        → if !profile.relationship: defensive-empty branch                │
│        → else: { value: profile.relationship,                             │
│                  ariaLabel: "Relationship: {value}", isEmpty: false }     │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. Section renders                                                       │
│    <Card>                                                                │
│      <CardContent>                                                        │
│        <dl class="m-0 flex flex-col">                                    │
│          <ReadOnlyFieldRow label="Name"            ... />                │
│          <ReadOnlyFieldRow label="Date of birth"   ... />                │
│          <ReadOnlyFieldRow label="Gender"          ... />                │
│          <ReadOnlyFieldRow label="Relationship"    ... />                │
│          <PlaceholderFieldRow label="Optional identifiers"               │
│                                onTap={() => handleStubTap(               │
│                                  "view-identifiers-stub")} />            │
│        </dl>                                                             │
│        {stubMessage && (                                                 │
│          <div role="status" class="mt-sm rounded-lg ...">                │
│            {interpolate(identifiersCopy.stubMessage, { firstName })}     │
│          </div>                                                          │
│        )}                                                                │
│      </CardContent>                                                       │
│    </Card>                                                               │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    4. Streamed HTML
                       (hydration adds the onClick handler on the
                        Optional identifiers <button> + activates the
                        section-level stub-message state)
```

### 2.1 Interaction flow per row (post-hydration)

| Row | Element | Click path | Telemetry timing | Side-effect |
|---|---|---|---|---|
| `Name` | `<div aria-label>` | (read-only — no click handler) | (n/a) | (none) |
| `Date of birth` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Gender` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Relationship` | `<div aria-label>` | (read-only) | (n/a) | (none) |
| `Optional identifiers` | `<button type="button" aria-label>` | `onClick={() => handleStubTap('view-identifiers-stub')}` → `trackHeroAction(...)` → `clearTimeout(stubTimerRef.current)` → `setActiveStub('view-identifiers-stub')` → 6000 ms `setTimeout` to clear | Telemetry fires synchronously *before* the timer setup | (none — reveals the inline stub message) |

### 2.2 Server vs client boundaries

| Module | Bundle | Why |
|---|---|---|
| `page.tsx` | Server only | Resolves profile + composes the registry entries into `<section>` wrappers + invokes `<entry.Component profile={profile} />`. |
| `personal-info-copy.ts` | Server-safe (no directive) | Pure data + a re-exported string-substitution helper. |
| `format.ts` | Server-safe (no directive) | Pure functions; no React, no DOM. `Intl.DateTimeFormat` is universal. |
| `hero-telemetry.ts` | Server-safe (no directive) | Pure function; the `console.info` sink works in both bundles. The `if (typeof console === "undefined") return;` guard makes it tolerant of any oddball runtime. |
| `section-registry.ts` | Server-safe (no directive) | Pure data; the `Component` field references `PersonalInformationSection`'s default export, which carries the `"use client"` directive — Next.js handles the bundle split via the dynamic component reference. |
| `PersonalInformationSection.tsx` | Client (`"use client"`) | Owns React state (`activeStub`), refs (`stubTimerRef`), effects (cleanup), and event handlers (`onClick`). See ADR-2 for why the whole section is client (rather than a server parent + a thin client island for the Optional identifiers row). |

### 2.3 Why one client component instead of a server parent + client island (ADR-2)

PD-882 considered three boundary placements:
- **Option A** — server `<Card>` + 4 server `<dt>/<dd>` read-only rows + 1 client island for the Optional identifiers `<button>` (with the timer state living on the island). Rejected: the `<dl>` semantic structure would be split across the server/client boundary (4 rows from server, 1 row from a client island wrapper); the `last:border-b-0` Tailwind selector would no longer apply across the boundary (the island's `<button>` wouldn't see the prior `<dl>`'s children as siblings); the timer state would still be section-local, just owned by a child instead of the section.
- **Option B** — server `<Card>` + a client island that wraps **all five rows** so the timer state lives on the cluster wrapper. Rejected: the wrapper would own state but produce no per-row interactivity for 4 of 5 rows — the indirection (state on the wrapper, but only one child uses it) is more complex than just promoting the entire section to a client component.
- **Option C** — single `"use client"` component for the entire section (`<Card>` + 5 rows + stub-message slot). **Selected.** Mirrors `ProfileSummaryCards.tsx`'s decision under PD-3267 (PD-878 ADR-2) and `ProfileHeroQuickActions.tsx`'s decision under PD-871. The whole-component-is-client cost is paid once on hydration; in exchange the `<dl>` stays in one piece, the timer state is straightforward, and the `useEffect` cleanup is trivially correct.

The cost of this decision: the entire section hydrates client-side. For v1 this is acceptable — the `profile` prop is small, the component is ~380 lines (including comments + sub-components), and the only client-only work is `useState` + `useRef` + a timer. A future ticket that wanted to ship the section as RSC-only (e.g. for a print-style summary view) would need to restructure around this decision; PD-884 logs that as a Known limitation in §6.

### 2.4 Where the section sits in the DOM (ADR-1 — composition via section-registry rewiring)

PD-882 considered three placement strategies:
- **Option α** — render the section directly in `page.tsx`'s JSX, outside the registry mapping (e.g. as an explicit `<PersonalInformationSection profile={profile} />` between the cards row and the registry mapping). Rejected: the page would lose the symmetry of "every section is a registry entry"; future tickets that want to swap the personal-info section for a different component would have to edit `page.tsx` directly rather than the registry.
- **Option β** — keep the section as a separate top-level surface (a third sibling of the hero and cards row), composed via `page.tsx`'s `sections` prop fragment alongside the registry mapping (the same pattern PD-3267 used for the cards row). Rejected: the personal-info section *is* a section in the conceptual section stack — it's the first thing under "Personal information" in the page hierarchy, with a heading + description + body. Treating it as a separate top-level surface would orphan it from the section-stack pattern and force every future section-stack feature (e.g. PD-893's tab nav) to special-case it.
- **Option γ** — rewire the existing `personal-information` registry entry's `Component` field from `SectionStub` to `PersonalInformationSection`. **Selected.** One line of edit in `section-registry.ts`; the page's mapping renders the new component automatically; the `<section id="section-personal-information">` wrapper, the `<h2>Personal information</h2>` heading, and the `<p>{description}</p>` are all owned by the page's mapper and stay unchanged. The registry's `priority: 10` keeps the section as the first item in the section stack (immediately below the cards row from PD-877). Future contributors looking at the registry see exactly what's wired and what's still placeholder.

This matters for any future ticket that wants to add a new section (e.g. PD-879's medical-records implementation): rewire the `medical-records` entry's `Component` field from `SectionStub` to `MedicalRecordsSection` in `section-registry.ts`, exactly the same way PD-882 did for `personal-information`.

### 2.5 Why per-section closed-enum telemetry (ADR-3 — Shape B extension)

PD-882 considered three telemetry-extension strategies (PD-883 §6.2 documents the spec-side decision; this section captures the implementation-side rationale):

- **Shape A** — generic `track(eventName: string, payload: object)` call shape. Rejected: invites typo-driven event-name drift; analytics dashboards can't enforce closed-enum schemas.
- **Shape B** — extend `hero-telemetry.ts` with a sibling closed enum (`PERSONAL_INFO_ACTION_IDS`) and widen `trackHeroAction`'s parameter type to a union (`HeroActionId \| SummaryCardActionId \| PersonalInfoActionId`). **Selected.** Same pattern PD-3267 introduced for the cards subtree (PD-878 ADR-6). Zero rename, zero churn on existing call sites; the union widening is purely additive at the type system level.
- **Shape C** — give Personal Information its own helper (`trackPersonalInfoAction`) and its own console namespace (`[personal-info-action]`). Rejected: would split the analytics dashboard's segmentation across multiple console namespaces, complicating the eventual analytics-provider integration; the per-section closed enum is sufficient signal for the dashboard to segment by surface.

The chosen Shape B keeps the analytics consumer's mental model simple: one helper, one console namespace (`[hero-action]`), one payload shape (`{ action, profileId, profileType, at }`), three closed enums (`HERO_ACTION_IDS`, `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`) that the dashboard imports separately to segment by surface.

### 2.6 Why kebab-case domain enum bridge for gender (ADR-4)

PD-882 considered three enum-style strategies for the `gender` field:

- **Option α** — single enum used at every layer (DTO + domain + display map all keyed on `non_binary`). Rejected: snake_case keys leak into the consumer code (`profile.gender === 'non_binary'` is awkward and inconsistent with the project's domain-layer kebab-case convention for `profileType`, where `care-managed` is the canonical domain key). Also: the display map's strings (`Non-binary`, `Prefer not to say`) wouldn't share visual rhythm with the keys, making code review harder.
- **Option β** — kebab-case at every layer (DTO sends `non-binary`). Rejected: violates the project's snake_case-on-the-wire convention (the wire enum should match the rest of the DTO's snake_case fields like `updated_at`, `is_newly_created`, `first_name` — adopting a different convention for `gender` alone is gratuitous inconsistency).
- **Option γ** — three-layer bridge: snake_case wire (`non_binary`) → kebab-case domain (`non-binary`) → display string (`Non-binary`), bridged by `GENDER_MAP` in the mapper. **Selected.** Matches the existing `profileType` precedent (snake_case wire → kebab-case domain — PD-866's mapper-bridge pattern). The bridge is exhaustive (`Record<GenderDto, Gender>` annotation makes adding a wire variant without updating the map a compile error). The display map (`PERSONAL_INFO_COPY.gender`) is keyed on the kebab-case domain variant for consistency with how other display-string maps work (e.g. relationship labels in `relationship-display.ts`, if such a file existed).

The cost of this decision: any new gender variant requires touching three layers (DTO enum, domain union, display map) plus the mapper's `GENDER_MAP` entry. PD-884 documents this as Recipe C below — a deliberate, four-edit ritual that keeps the bridge exhaustive end-to-end.

### 2.7 Why hardcoded `en-US` + UTC-pinned DOB formatting (ADR-5)

PD-882 considered three DOB-formatter strategies:

- **Option α** — accept user locale via `navigator.language` (or a request-scoped helper). Rejected: locale propagation from server to client component is non-trivial without a request-scoped helper (which doesn't exist yet); first-paint locale would differ from post-hydration locale on browsers that report a different language than the server's default; v1 scope doesn't justify the infrastructure.
- **Option β** — use `Intl.DateTimeFormat()` (no locale argument) — picks the runtime's default locale. Rejected: SSR runs with the server's locale; client-side hydration would re-format with the browser's locale; a date that renders as `12 March 2018` on the server would re-render as `March 12, 2018` after hydration (or vice versa). Hydration mismatches are noisy and can break React's reconciliation guarantees.
- **Option γ** — hardcode `Intl.DateTimeFormat('en-US', { ..., timeZone: 'UTC' })`. **Selected.** Matches `formatBornDate`'s existing behaviour (PD-871) — both formatters produce identical output for the same input, regardless of execution context. The `timeZone: 'UTC'` pin prevents per-tester timezone drift from shifting the rendered date by ±1 day (verified by PD-881 S17).

The cost of this decision: a non-en-US user sees `March 12, 2018` instead of their preferred locale's format. PD-884 documents this as a Known limitation in §6 with Recipe F as the eventual remediation.

### 2.8 Why the section component renders zero headings (ADR-6 — page-owned `<h2>`)

PD-882 considered two heading-ownership strategies:

- **Option α** — the section component renders its own `<h2>Personal information</h2>` inside the `<Card>` (or above it). Rejected: would duplicate the `<h2>` that `page.tsx`'s mapper already renders for every registry entry (every section gets `<section id> <h2>{label}</h2> <p>{description}</p> <Component />`); two `<h2>`s with the same text would confuse heading-navigation in screen readers and break the page's heading-count contract from PD-877 (6 headings total).
- **Option β** — the section component renders no headings of its own; rely on `page.tsx`'s mapper for the `<h2>`. **Selected.** The page-owned `<h2>` carries the section label (`Personal information`) and the `<p>` carries the description (`Identity, contact details, and demographic information.`). The section component starts at `<Card>` and renders pure body content. Symmetry: every other registry entry's `Component` (currently `SectionStub`, eventually the real implementations) follows the same convention.

The cost of this decision: a future contributor who reads `PersonalInformationSection.tsx` in isolation might be surprised that the heading isn't there. The component's leading JSDoc comment explains this (and the section-registry's interface `ProfileSection` documents the page-side ownership of `label`).

### 2.9 Why defensive-empty fallback for Required-always-Live regime (ADR-7)

PD-882 considered three approaches for the Name and Relationship rows (the Required-always-Live regime per PD-883 §3):

- **Option α** — throw if `firstName` or `relationship` is empty. Rejected: would crash the page on partial data; the `notFound()` short-circuit at the route level catches missing profiles, but doesn't catch profiles with empty content fields (a backend bug or a partial wizard write could produce one).
- **Option β** — render `undefined` as the value. Rejected: the literal text `undefined` would render in the DOM (TypeScript allows it; React renders it as the string `"undefined"` for non-`null`/`undefined` interpolation). Visually broken, semantically wrong.
- **Option γ** — defensive-empty fallback (`—` value + `Not yet recorded` micro-line + `isEmpty: true` flag) with a defensive guard at the top of `resolveName` and `resolveRelationship`. **Selected.** Matches the Optional-Live-or-Empty regime's empty-branch render (DOB and Gender), so the visual treatment is consistent across all "value missing" cases. The defensive branch is unreachable via fixtures (the wizard guarantees non-empty Name and Relationship for every saved profile), but it's a cheap insurance policy against partial-write bugs.

The cost of this decision: the resolver functions have an extra defensive branch that's never exercised in production. PD-881 S8 verifies the defensive branch via React DevTools state mutation (the fixture matrix can't reach it).

---

## §3 — Extension recipes

Concrete, copy-pasteable how-tos for the most likely future edits. Each recipe names the **owning ticket** so authors can cross-reference the design intent, plus the **PD-881 scenario** that regression-guards the change.

### Recipe A — Add a new field row · *Future ticket — typically PART 2 scope*

The 5-row field stack is a deliberate inventory (PD-883 §2). Adding a sixth requires touching three files (or four if the field has DTO/domain backing). This recipe documents the safe sequence.

1. **Decide the optionality regime** (PD-883 §3):
   - **Required-always-Live** — every saved profile has the field; the empty branch is a defensive guard only (Name, Relationship pattern).
   - **Optional-Live-or-Empty** — the field is genuinely optional; the empty branch is a primary render path with a field-specific micro-line (DOB, Gender pattern).
   - **Placeholder-only** — the field exists conceptually but has no v1 data model; placeholder treatment + tap-stub (Optional identifiers pattern).

2. **Extend the microcopy constant** in `src/components/profile-detail/personal-info-copy.ts`. Append a new entry under `fields`. Use the existing keys as templates per the chosen regime:

   For **Required-always-Live** (mirroring Name):
   ```ts
   email: {
     label: "Email",
     ariaTemplate: "Email: {value}",
   },
   ```

   For **Optional-Live-or-Empty** (mirroring DOB):
   ```ts
   bloodType: {
     label: "Blood type",
     ariaTemplateLive: "Blood type: {value}",
     microLineEmpty: "Not yet recorded",
     ariaTemplateEmpty: "Blood type not yet recorded for {firstName}",
   },
   ```

   For **Placeholder-only** (mirroring Optional identifiers):
   ```ts
   emergencyContacts: {
     label: "Emergency contacts",
     placeholderValue: "—",
     microLine: "Not yet tracked",
     ariaTemplate: "Emergency contacts for {firstName} — not yet tracked",
     stubMessage:
       "Emergency contact tracking is on the way. We'll surface {firstName}'s designated contacts here once available.",
   },
   ```

   Update `docs/usability/pd-883-personal-info-section-copy.md` Appendix A in the same change so PD-881 S13 (microcopy parity sweep) keeps passing.

3. **Extend `DetailProfile`** in `src/lib/profile-detail/types.ts` if the field has wire backing. For Optional-Live-or-Empty fields, mark the field optional (`email?: string`); for Required-always-Live, mark it required (`email: string`). Update the DTO schema in `src/lib/dto/profile.ts` and the mapper in `src/lib/mappers/profile.ts` correspondingly. Add the field to all 7 canonical seeded fixtures plus the synthesizer in `src/lib/api/_mocks/profile-fixtures.ts`.

4. **Add a resolver helper** in `PersonalInformationSection.tsx` mirroring the existing pattern for the chosen regime. For Optional-Live-or-Empty:
   ```ts
   function resolveBloodType(profile: DetailProfile): FieldResolution {
     const copy = PERSONAL_INFO_COPY.fields.bloodType;
     if (!profile.bloodType) {
       return {
         value: PERSONAL_INFO_COPY.defensiveEmpty.value,
         microLine: copy.microLineEmpty,
         ariaLabel: interpolate(copy.ariaTemplateEmpty, {
           firstName: profile.firstName,
         }),
         isEmpty: true,
       };
     }
     return {
       value: profile.bloodType,
       ariaLabel: interpolate(copy.ariaTemplateLive, { value: profile.bloodType }),
       isEmpty: false,
     };
   }
   ```

5. **Add the row to the `<dl>`** in `PersonalInformationSection.tsx`, in the desired position. For a read-only row:
   ```tsx
   <ReadOnlyFieldRow
     label={PERSONAL_INFO_COPY.fields.bloodType.label}
     value={bloodType.value}
     microLine={bloodType.microLine}
     ariaLabel={bloodType.ariaLabel}
     variant={bloodType.isEmpty ? "empty" : "live"}
   />
   ```
   For a placeholder row with a tap-stub: extend `PERSONAL_INFO_ACTION_IDS` with the new event id (e.g. `view-emergency-contacts-stub`), then use `<PlaceholderFieldRow>` and a `handleStubTap('view-emergency-contacts-stub')` call. The `activeStub` state's type widens automatically via `PersonalInfoActionId`. Extend the `stubMessage` ternary at the bottom of the component to branch on the new id.

6. **Update PD-881's QA scenarios.** Add a row to S2's per-fixture × per-field matrix (Appendix B). Add the new event id to Appendix C if the row is interactive. Re-run S1 (cluster render) to confirm row order; re-run S9 (vertical-stack layout) to confirm border behaviour.

### Recipe B — Promote Optional identifiers to a real model + editor · *Future ticket — backlog*

The Optional identifiers row is a Placeholder-only regime because no v1 data model exists. When a real model lands (medical record numbers, insurance IDs, etc.):

1. **Define the data model** in a new spec doc (`docs/usability/pd-XXX-optional-identifiers-data-model.md`). Decide whether identifiers are a flat list (`{ type, value }[]`), a structured map (`{ medicalRecordNumber, insuranceId, ... }`), or a per-identifier-type collection. The choice drives every downstream layer.

2. **Extend the DTO** in `src/lib/dto/profile.ts` with the new `optional_identifiers` shape. Extend `DetailProfile` in `types.ts` with the corresponding camelCase domain type. Extend the mapper. Add fixture data for at least 3 of the canonical seeds (one with multiple identifiers, one with one, one with none).

3. **Add a `resolveOptionalIdentifiers(profile)` helper** mirroring the existing per-field resolvers. The Optional identifiers row leaves the Placeholder-only regime and joins one of the other two — typically Optional-Live-or-Empty (the field exists but may be empty for a given profile).

4. **Replace `PlaceholderFieldRow` with `ReadOnlyFieldRow`** for the Optional identifiers row. The tap-stub disappears entirely. Promote the `view-identifiers-stub` event to `view-identifiers` (or remove it altogether if there's no destination to navigate to). Update `PERSONAL_INFO_ACTION_IDS` accordingly — the rename intentionally surfaces every stale call site at compile time. Don't keep the `*-stub` id around as an alias.

5. **Update PD-883 §2.5** (the spec entry for Optional identifiers) to ratify the new live shape. Update PD-883 Appendix A's Optional identifiers triplet to remove `placeholderValue` and `stubMessage`; add `microLineLive` + `microLineEmpty` + `ariaTemplateLive` + `ariaTemplateEmpty` entries.

6. **Update PD-881's S5** (Optional identifiers tap-stub mechanic) — convert it to a "renders correctly per fixture" scenario. Update Appendix B's Optional identifiers row to show the live values per fixture. Update Appendix C to remove the `view-identifiers-stub` event (if removed) or to update its meaning.

### Recipe C — Add a new gender variant · *Future ticket — typically a content/spec amendment*

The 4 gender variants (`female`, `male`, `non_binary`, `prefer_not_to_say`) are a deliberate inventory chosen by PD-883 §2.3. Adding a fifth (e.g. `agender`, `genderqueer`) requires four edits to keep the bridge exhaustive.

1. **Update the DTO enum** in `src/lib/dto/profile.ts`. Add the new snake_case wire variant to `GenderDtoSchema`:
   ```ts
   export const GenderDtoSchema = z.enum([
     "female", "male", "non_binary", "prefer_not_to_say",
     "genderqueer",  // new
   ]);
   ```

2. **Update the domain union** in `src/lib/profile-detail/types.ts`. Add the new kebab-case domain variant to `Gender`:
   ```ts
   export type Gender =
     | "female" | "male" | "non-binary" | "prefer-not-to-say"
     | "genderqueer";  // new
   ```

3. **Update the mapper bridge** in `src/lib/mappers/profile.ts`. Add the new entry to `GENDER_MAP`:
   ```ts
   const GENDER_MAP: Record<GenderDto, Gender> = {
     female: "female",
     male: "male",
     non_binary: "non-binary",
     prefer_not_to_say: "prefer-not-to-say",
     genderqueer: "genderqueer",  // new — exact same string both sides if no separator change
   };
   ```
   The `Record<GenderDto, Gender>` annotation enforces exhaustiveness at compile time — omitting the new entry is a compile error.

4. **Update the display map** in `src/components/profile-detail/personal-info-copy.ts`. Add the new entry:
   ```ts
   gender: {
     female: "Female",
     male: "Male",
     "non-binary": "Non-binary",
     "prefer-not-to-say": "Prefer not to say",
     genderqueer: "Genderqueer",  // new — sentence case per PD-883 §4
   },
   ```

5. **Add fixture coverage.** In `src/lib/api/_mocks/profile-fixtures.ts`, change one of the canonical seeded profiles' `gender` field to the new variant (or add a new canonical seed that exercises it). Update the file's JSDoc gender-seeding-strategy block to record the new coverage. Update PD-881 §3.4 (the id-shape matrix) to add a new shape for the new variant, or to note which existing shape now covers it.

6. **Update PD-883 §2.3** (the Gender field spec) to ratify the new variant. Update Appendix B (the per-fixture × per-field matrix) with the new fixture's expected gender display string.

7. **Update PD-881 S3** (gender enum bridge sweep) with the new variant's expected DTO → domain → display string row.

### Recipe D — Replace the tap-stub with the in-place editor · *PD-904 onboarding crib*

PD-904 lands the in-place editor for Personal Information fields. PD-884 documents the recipe so PD-904's author has a clean onboarding path:

1. **Build or import an editor primitive.** The likely shape is a Drawer (mobile-first) + Dialog (desktop) per the existing project conventions; use the existing `<Drawer>` + `<Modal>` primitives. The editor renders form controls for the editable fields (Name, DOB, Gender, Relationship, Optional identifiers — once Recipe B has landed and identifiers have a real model).

2. **Add an "Edit" affordance to the section.** Two natural placements:
   - **Per-row edit icon** — each `<ReadOnlyFieldRow>` gains a small pencil icon on hover/focus. Tapping opens the editor scoped to that field. Heavier visual; per-field telemetry events (`edit-name`, `edit-dob`, etc.).
   - **Section-level edit button** — one button at the top or bottom of the `<Card>`. Tapping opens the editor with all fields editable. Lighter visual; one telemetry event (`edit-personal-info`).

   PD-904's spec doc (forthcoming) ratifies which placement was chosen.

3. **Replace `PlaceholderFieldRow` for Optional identifiers** with `ReadOnlyFieldRow` once Recipe B has landed (the tap-stub disappears entirely).

4. **Promote each stub event to a real edit event.** `view-identifiers-stub` → `edit-identifiers` (or removed if Recipe B removed it). Add new event ids in `PERSONAL_INFO_ACTION_IDS` for the editor's interactions (`edit-personal-info-open`, `edit-personal-info-save`, `edit-personal-info-cancel`, etc.). The editor is a substantial new interaction surface; expect 3–6 new events.

5. **Replace the section component's read-only resolvers with editor-aware resolvers** if the editor introduces optimistic updates (display the in-flight value while the save round-trip is pending). For a non-optimistic editor that closes-and-refreshes the page, the existing resolvers stay unchanged.

6. **Update PD-883 §5** (interaction surface) and §5.1 (editing) to ratify the editor's behaviour. Update PD-881 to add scenarios for the editor (open / cancel / save / validation / error states / accessibility / keyboard navigation).

### Recipe E — Wire telemetry to a real analytics provider · *When telemetry infra lands (shared with PD-874 + PD-878)*

PD-874 / PD-878 already covered this in detail; the recipe is identical for the personal-info subtree because all three surfaces share `trackHeroAction`. Three additional notes specific to Personal Information:

1. **The 1 new event id in `PERSONAL_INFO_ACTION_IDS`** rides on the same wire format as the 6 hero ids and 5 cards ids. Don't introduce a separate `[personal-info-action]` console namespace — the analytics consumer can segment by inclusion in any of the three closed enums (or by scanning the event id's namespace prefix: `upload-`, `add-`, `request-`, `share-`, `edit-`, `view-`).

2. **The `view-identifiers-stub` event** is a **stub** event by design (`*-stub` suffix marks events whose tap doesn't navigate). It becomes obsolete the moment Recipe B lands and Optional identifiers becomes a Live row with a real model + editor. The analytics dashboard can chart "stub-tap rate" as a prioritisation signal for when to schedule Recipe B.

3. **Migration timing.** When the analytics provider lands, the personal-info section may still be read-only (the editor — Recipe D — may not have shipped). The `view-identifiers-stub` event id is the only personal-info event the dashboard can chart at v1; once Recipe D lands, expect 3–6 new events.

### Recipe F — Add locale-aware DOB formatting · *Future i18n ticket — shared limitation with PD-874 / PD-878*

The DOB formatter is hardcoded `en-US` + `timeZone: 'UTC'`. To make it locale-aware:

1. **Decide how locale propagates from request to client component.** Three patterns:
   - **Request-scoped helper** (`getLocale()` from a server-only module) — the cleanest pattern but requires infrastructure that doesn't exist yet.
   - **`accept-language` header parsing** — read the header in a server component, pass the locale down as a prop. Forces every consumer of `formatDobAbsolute` to receive the locale somehow.
   - **`navigator.language` in the client** — accept the SSR-vs-hydration mismatch (or freeze the SSR locale to a known default and re-render after hydration). Quickest but most error-prone.

2. **Update `formatDobAbsolute` (and `formatBornDate`)** in `src/components/profile-detail/format.ts` to accept a locale parameter:
   ```ts
   export function formatDobAbsolute(
     dob: string | null | undefined,
     locale: string = "en-US",
   ): string | null {
     // ... defensive guards unchanged ...
     const formatter = new Intl.DateTimeFormat(locale, {
       year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
     });
     return formatter.format(parsed);
   }
   ```

3. **Cache the `Intl.DateTimeFormat` instance per locale.** Constructing `Intl.DateTimeFormat` is non-trivial; for the en-US-only baseline a single module-level constant suffices, but a per-locale formatter requires a `Map<string, Intl.DateTimeFormat>` cache.

4. **Propagate the locale parameter** to all call sites: `resolveDob` in `PersonalInformationSection.tsx`, the hero's `formatBornDate` consumer in `ProfileHero.tsx`, the cards' `formatLastUpdatedDate` consumer in `ProfileSummaryCards.tsx`. The locale value comes from whichever of the three patterns above was chosen.

5. **Update PD-883 §2.2** to ratify locale-aware DOB rendering. Update PD-881 S17 (timezone-stable DOB rendering) to add per-locale verification rows (en-US: `March 12, 2018`; en-GB: `12 March 2018`; pt-BR: `12 de março de 2018`; etc.).

6. **Update §6.1 of this doc** (and the equivalent sections of PD-874 / PD-878) to remove the hardcoded-en-US Known limitation entry.

---

## §4 — Local-dev runbook

### 4.1 Required environment

The Personal Information section inherits PD-867 §4.1's env: `NEXT_PUBLIC_USE_MOCK_API=true` (default) + `NEXT_PUBLIC_API_BASE_URL` unset. No new env vars introduced by PD-880's subtree.

### 4.2 Surface state probes (mock mode)

| To see this state | Visit this URL | What you'll see |
|---|---|---|
| **DOB live + Gender live (`female`)** | `/family-vault/sophia` | Name `Sophia Williams` · DOB `March 12, 2018` · Gender `Female` · Relationship `Daughter` · Optional identifiers `—` + `Not yet tracked` |
| **DOB live + Gender live (`male`)** | `/family-vault/james` | Name `James Williams` · DOB `May 22, 1981` · Gender `Male` · Relationship `Spouse` · Optional identifiers placeholder |
| **DOB empty + Gender live (`female`)** | `/family-vault/margaret` | Name `Margaret Davis` · DOB `—` + `Not yet recorded` · Gender `Female` · Relationship `Mother` · Optional identifiers placeholder |
| **DOB live + Gender empty** | `/family-vault/baby-liam` | Name `Liam Williams` · DOB `September 12, 2025` · Gender `—` + `Not recorded` · Relationship `Son` · Optional identifiers placeholder |
| **DOB live + Gender live (`prefer-not-to-say`)** | `/family-vault/uncle-robert` | Name `Robert Williams` · DOB `November 7, 1958` · Gender `Prefer not to say` · Relationship `Uncle` · Optional identifiers placeholder. **Critical for the kebab-bridge sweep across both word separators.** |
| **DOB live + Gender live (`non-binary`)** | `/family-vault/son-ethan` | Name `Ethan Williams` · DOB `August 22, 2014` · Gender `Non-binary` · Relationship `Son` · Optional identifiers placeholder |
| **DOB empty + Gender empty** | `/family-vault/self` | Name `You` · DOB `—` + `Not yet recorded` · Gender `—` + `Not recorded` · Relationship `Primary account` · Optional identifiers placeholder. **The both-empty fixture for verifying the empty-branch micro-line wording delta (DOB: `Not yet recorded`; Gender: `Not recorded`).** |
| **Synthesized profile** (the wizard's destination) | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | Name `Newly created profile` · DOB empty · Gender empty · Relationship `Pending details` · Optional identifiers placeholder. All empty-state ARIA labels interpolate the first name with space correctly. |

### 4.3 Telemetry probe

Open DevTools → Console. Visit `/family-vault/sophia`. Tap the Optional identifiers row. Expected console output (1 breadcrumb):

```
[hero-action] {action: 'view-identifiers-stub', profileId: 'sophia', profileType: 'child', at: '...'}
```

Tap each of the four read-only rows (Name, DOB, Gender, Relationship). Expected output: **zero new breadcrumbs** — the read-only rows don't fire telemetry.

Repeat on `/family-vault/margaret` (care-managed) — the breadcrumb's `profileType` is `care-managed` (kebab-case, NOT `care_managed`). Cross-references PD-873 H16 + PD-877 §4.3 (the same domain-enum bridge guarantee for the hero and cards subtrees).

> **Tip:** the Optional identifiers row is a `<button>`, so the breadcrumb fires synchronously on click — no preserve-log toggle needed.

### 4.4 Stub-message timer probe

Tap the Optional identifiers row on any profile. Start a stopwatch. Watch the inline `<div role="status">` appear directly below the `<dl>`. The message should auto-hide at the 6-second mark.

Re-tap mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap, NOT vanish at the original 6-s mark. This verifies the `clearTimeout(stubTimerRef.current)` reset path.

Tap Optional identifiers, then immediately navigate away (tap the breadcrumb's `Family Vault` link). Wait 10 seconds. Return to the profile. The message must NOT be visible — verifies the `useEffect` cleanup path on unmount.

### 4.5 DOB formatter probe

The `formatDobAbsolute(dob)` function isn't exported globally — verify by visiting profiles with different `dob` shapes and confirming the rendered DOB row matches the expected output. For ad-hoc verification of the formatter logic, paste this into the DevTools console:

```javascript
const FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
});
const probe = (dob) => {
  if (!dob) return null;
  const parsed = new Date(dob);
  if (Number.isNaN(parsed.getTime())) return null;
  if (parsed.getTime() > Date.now()) return null;
  if (dob.length === 4 && parsed.getUTCMonth() === 0 && parsed.getUTCDate() === 1) {
    return String(parsed.getUTCFullYear());
  }
  return FORMATTER.format(parsed);
};

// Verify edge cases:
console.assert(probe(null) === null,                  "null branch");
console.assert(probe(undefined) === null,             "undefined branch");
console.assert(probe("") === null,                    "empty-string branch");
console.assert(probe("not-a-date") === null,          "unparseable branch");
console.assert(probe("2099-01-01") === null,          "future-dated branch");
console.assert(probe("1984") === "1984",              "year-only fallback");
console.assert(probe("1984-03-14") === "March 14, 1984", "full ISO");
console.assert(probe("2018-03-12") === "March 12, 2018", "sophia");
console.assert(probe("1958-11-07") === "November 7, 1958", "uncle-robert");
```

PD-881 §3.5 carries the canonical version of this probe.

### 4.6 Gender enum bridge probe

Verify the bridge by visiting each fixture and confirming the rendered Gender row matches the expected display string:

```
sophia       (gender: "female"             — DTO snake)  → domain "female"            → "Female"
james        (gender: "male"               — DTO snake)  → domain "male"              → "Male"
margaret     (gender: "female"             — DTO snake)  → domain "female"            → "Female"
son-ethan    (gender: "non_binary"         — DTO snake)  → domain "non-binary"        → "Non-binary"
uncle-robert (gender: "prefer_not_to_say"  — DTO snake)  → domain "prefer-not-to-say" → "Prefer not to say"
baby-liam    (gender: null                  — DTO null)   → domain undefined           → empty branch ("—" + "Not recorded")
self         (gender: null                  — DTO null)   → domain undefined           → empty branch
```

The `prefer-not-to-say` variant (uncle-robert) is the load-bearing parity check — both word separators (`_` → `-`) and word casing (`prefer not to say` lowercase) must transform correctly. A regression where `Prefer Not To Say` (title case) renders is Severity Medium; a regression where `prefer_not_to_say` (snake-case) leaks to the user is Severity High.

### 4.7 Smoke commands

```bash
npx tsc --noEmit --skipLibCheck

npx next lint --dir src

npm run dev
```

The two pre-existing TypeScript errors documented in PD-867 §4.3 (`IncompleteSetupBanner.tsx`, `Drawer.tsx`) are still unrelated to PD-880's subtree. Treat as known baseline.

---

## §5 — Testing seam reference

Every public surface PD-881's QA scenarios consume. When extending the section, run the listed scenarios afterwards as the regression guard.

| Surface | Defined in | Public via | Contract | PD-881 scenarios that consume it |
|---|---|---|---|---|
| `formatDobAbsolute(dob)` | `format.ts` | `index.ts` (`formatDobAbsolute`) | `(string \| null \| undefined) → string \| null`. Returns `null` for `null` / `undefined` / empty / unparseable / future-dated. Returns `String(year)` for the year-only fallback (length-4 string parsing to `YYYY-01-01` UTC). Returns the `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })` formatted output otherwise. **No `Born ` prefix** (the only difference from `formatBornDate`). | S2 (per-field-state branches) · S4 (DOB formatter parity sweep — the AC test of record) · S17 (timezone-stable DOB rendering) |
| `PERSONAL_INFO_COPY` (microcopy constant) | `personal-info-copy.ts` | `index.ts` (`PERSONAL_INFO_COPY`, `PersonalInfoCopy`) | The single source of truth for every section string (5 field labels, empty-branch micro-lines, ARIA templates, em-dash placeholder triplet for Optional identifiers, gender display map, defensive-empty fallback). Drift here is silent — PD-881 S13 catches it. | S13 (microcopy parity sweep — the AC test of record for copy parity) · S14 (banned-strings sweep) |
| `interpolate(template, vars)` | `profile-hero-copy.ts` | `index.ts` (`interpolateHeroCopy`) **AND** re-exported from `personal-info-copy.ts` | `(string, Record<string, string>) → string`. Replaces `{key}` tokens; unknown tokens drop to `""`. Shared with the hero and cards subtrees. | S2 (per-row ARIA labels include first name) · S11 (screen-reader announcement matrix — verifies `{firstName}`, `{value}` are substituted, not literal) |
| `PERSONAL_INFO_ACTION_IDS` (closed enum) | `hero-telemetry.ts` | direct (`@/lib/profile-detail/hero-telemetry`) | One event id: `view-identifiers-stub`. The `*-stub` suffix marks events whose tap does NOT navigate. v1 emits exactly one because the section is read-only at v1 (the editor lands with PD-904). | S5 (Optional identifiers tap-stub mechanic — the telemetry contract test of record) |
| `ProfileDetailActionId` (union type) | `hero-telemetry.ts` | direct | `HeroActionId \| SummaryCardActionId \| PersonalInfoActionId`. Twelve ids total (6 hero + 5 cards + 1 personal-info). `trackHeroAction`'s signature accepts the union so all three subtrees use one helper. | S5 (cross-references PD-873 H16 + PD-877 C24 — the same payload shape across surfaces) |
| `trackHeroAction(action, context)` | `hero-telemetry.ts` | direct | Side-effect only. v1 sink: `console.info('[hero-action]', { action, profileId, profileType, at })`. Captures `at` internally for consistency. Same payload shape across the 12 events emitted by all three surfaces. | S5 (also exercised by PD-873 S6 + PD-877 S5 for the hero / cards ids) |
| `Gender` (union type) | `src/lib/profile-detail/types.ts` | direct (`@/lib/profile-detail/types`) | `"female" \| "male" \| "non-binary" \| "prefer-not-to-say"`. Kebab-case domain enum. Used by `DetailProfile.gender?: Gender` and as the key type of `PERSONAL_INFO_COPY.gender`. | S3 (gender enum bridge sweep — DTO snake → domain kebab → display string) |
| `GenderDtoSchema` / `GenderDto` | `src/lib/dto/profile.ts` | direct (`@/lib/dto/profile`) | `z.enum(["female", "male", "non_binary", "prefer_not_to_say"])`. Snake-case wire enum. The `.nullable()` field on `ProfileDtoSchema` accepts `null` (not `.optional()` — wire payloads must include the field). | S3 (cross-checks the wire variant matches the bridged domain variant) |
| `GENDER_MAP` (mapper bridge) | `src/lib/mappers/profile.ts` | not exported (private to mapper) | `Record<GenderDto, Gender>`. Exhaustive snake → kebab bridge. Adding a wire variant without updating the map is a compile error. | S3 (regression-guard for the bridge being applied at all) |
| `<ReadOnlyFieldRow>` (local component) | `PersonalInformationSection.tsx` | not exported | `<div aria-label>` wrapper with `<dt>` + `<dd>` interior. Used for Name, DOB, Gender, Relationship. Has a `variant: "live" \| "empty"` prop that controls value text colour (foreground vs muted-foreground). | S1 (section render) · S2 (per-field-state branches) · S7 (read-only rows have no interactive behaviour) |
| `<PlaceholderFieldRow>` (local component) | `PersonalInformationSection.tsx` | not exported | `<button type="button" aria-label>` wrapper with the same `<dt>` + `<dd>` interior. Used for Optional identifiers — the only interactive row. Carries `min-h-[44px]` for touch-target compliance. | S5 (tap-stub mechanic) · S12 (touch-target audit) |
| `STUB_MESSAGE_DURATION_MS` (constant) | `PersonalInformationSection.tsx` | not exported | `6000` ms. Mirrors the cards row's stub-message duration (PD-877 C18) — same UX for both surfaces' tap-stubs. | S5 (auto-dismiss timing) · S6 (cleanup on unmount) |

---

## §6 — Known limitations + forward references

This section names **what this surface deliberately does not do today** and points at the ticket where each gap is owned (or "no ticket yet" where the limitation is acknowledged but not yet scheduled).

| Limitation | Owning ticket | Notes |
|---|---|---|
| Section is read-only — no in-place editor | [PD-904](https://glonextech.atlassian.net/browse/PD-904) | The four read-only rows show data only; the Optional identifiers row's tap-stub is a "we hear you" acknowledgment, not an editor. PD-904's spec ratifies the editor's behaviour (drawer / modal, per-field vs section-level). See Recipe D for the onboarding crib. |
| Optional identifiers has no real data model | No ticket yet | The row is Placeholder-only — em-dash value, `Not yet tracked` micro-line, 6-s stub message on tap. Stub message: `Optional identifiers (medical record numbers, insurance IDs, etc.) will live here once we model them. {firstName}'s identifiers aren't tracked yet.` The `view-identifiers-stub` telemetry event lets us measure tap rate as a prioritisation signal. See Recipe B for the promotion procedure. |
| Locale is hardcoded `en-US` in `formatDobAbsolute` | No ticket yet — shared with PD-874 (hero's `formatBornDate`) and PD-878 (cards' `formatLastUpdatedDate`) | Locale-aware formatting (`Last updated 12 March 2018` for en-GB) is a v2 concern; touching it requires deciding how locale propagates from request → server component. See Recipe F. The personal-info formatter would adopt whatever pattern the hero/cards formatters chose. |
| No pronoun field | No ticket yet — would require wizard collection step + UX audit on placement | Per PD-883 §8: pronouns are a sensitive identity field that deserves its own design conversation about whether they belong in the hero (as a chip near the name) or in this section (as a row alongside Gender). PD-884 doesn't pre-empt either choice. |
| No avatar duplication inside the section | Deferred by design — per PD-883 §8 | The avatar lives in the hero (PD-871). Re-rendering it inside this section would compete for visual hierarchy without adding information. A future profile-PDF-export feature might want a section-bound avatar; that ticket would extend the section component, not the spec. |
| Gender enum variants limited to 4 (`female`, `male`, `non_binary`, `prefer_not_to_say`) | No ticket yet — content amendment | Adding a fifth variant (e.g. `agender`, `genderqueer`) requires the four-edit ritual in Recipe C. PD-883 §2.3 is the ratification touchpoint. |
| Telemetry sink is `console.info` | No ticket yet — adopted when telemetry infra lands; shared with PD-874 + PD-878 | `trackHeroAction` is the seam (now widened to accept `ProfileDetailActionId`). See Recipe E. The closed-enum `PERSONAL_INFO_ACTION_IDS` (alongside `HERO_ACTION_IDS` + `SUMMARY_CARD_ACTION_IDS`) is the dashboard schema contract. |
| Defensive-empty fallback for Required-always-Live regime is unreachable via fixtures | No ticket yet — informational | The Name and Relationship rows have a defensive branch that fires when `firstName` or `relationship` is empty (a backend / wizard partial-write bug). The fixture matrix can't reach the branch (the wizard guarantees non-empty). PD-881 S8 verifies the branch via React DevTools state mutation. |
| Smart-quote rendering for nickname is unreachable via canonical fixtures | No ticket yet — informational | None of the canonical fixtures has a `nickname` field set. The Name resolver's smart-quote branch (`firstName + " " + \u201Cnickname\u201D + " " + lastName`) is correct but only verifiable via React DevTools state mutation (PD-881 S14 nickname leg). When the wizard adds a nickname-collection step, this gap closes naturally. |
| Section component renders zero headings of its own (relies on `page.tsx`'s mapper for `<h2>`) | Design choice per ADR-6 | A future contributor reading `PersonalInformationSection.tsx` in isolation might be surprised; the leading JSDoc + `section-registry.ts`'s `ProfileSection` interface explain the page-side ownership of `label`. |
| Section is a single client component (the entire surface hydrates client-side) | No ticket yet — design choice per ADR-2 | Mirrors PD-878's same decision for the cards row. A future ticket wanting to ship the section as RSC-only would need to restructure (4 server-rendered rows + 1 client island for the tap-stub, with the timer state hoisted to a shared parent that owns just the placeholder row). |
| No defensive coverage for malformed wire `gender` values | No ticket yet — caught by Zod parse | If a wire payload sends `gender: "agender"` (a value not in `GenderDtoSchema`), `ProfileDtoSchema.parse()` throws and the page errors out. Caught by the page-level error boundary; PD-881 doesn't test this — the catch-all is `notFound()` on parse failure, which is its own QA story. |
| No write-side `GENDER_MAP` (kebab → snake) | Lands with PD-904's editor | The current bridge is one-direction (snake → kebab — the read path). PD-904's editor needs a sibling map for the write path; it'll be added in `src/lib/mappers/profile.ts` next to `GENDER_MAP`. |
| The 4 read-only rows' `aria-label` reads the entire row as a single chunk in some screen readers | Acceptable per WAI-ARIA practice | Screen readers handle definition lists in different ways: NVDA reads `<dl>` / `<dt>` / `<dd>` semantically, walking each chunk; VoiceOver may collapse the row's `aria-label` and skip the inner `<dt>` / `<dd>` walk. Both behaviours are acceptable per WAI-ARIA `aria-label` precedence; PD-881 S11 documents the per-AT announcement matrix. |

---

## §7 — Cross-references

| Document | Why you'd read it |
|---|---|
| [PD-883 — Personal Information Section microcopy spec](../usability/pd-883-personal-info-section-copy.md) | What every field-row string says + every interaction does. The truth source for any microcopy or behavioural change. |
| [PD-881 — Personal Information Section cross-device QA](../qa/pd-881-personal-info-section-cross-device-test.md) | What the section is *verified* to do. The 35 C-requirements are the regression contract for any future change. |
| [PD-878 — Profile Context Summary Cards implementation](./pd-878-profile-summary-cards-implementation.md) | Closest sibling implementation reference. Shares `interpolate()` (re-exported), `trackHeroAction()` (widened additively by PD-882), the em-dash sentinel, the single-client-component decision, and the closed-enum-extension pattern. Read for the conventions PD-884 inherits. |
| [PD-877 — Profile Context Summary Cards cross-device QA](../qa/pd-877-profile-summary-cards-cross-device-test.md) | The cards' QA contract. Shares the device matrix, severity bands, and microcopy-parity sweep template that PD-881 mirrors 1:1. |
| [PD-874 — Profile Hero Header implementation](./pd-874-profile-hero-implementation.md) | The other sibling implementation reference. Owns the original `formatBornDate` (PD-871) that `formatDobAbsolute` (PD-882) is patterned on, and the original `interpolate()` helper (PD-871) that PD-884's microcopy module re-exports. |
| [PD-873 — Profile Hero Header cross-device QA](../qa/pd-873-profile-hero-cross-device-test.md) | The hero's QA contract. PD-881 inherits the device matrix, severity bands, and the tap-stub mechanics testing template. |
| [PD-867 — Profile Detail Route implementation](./pd-867-profile-detail-implementation.md) | The route's `page.tsx` / `loading.tsx` / `not-found.tsx` / `error.tsx`, the shell, the section registry, the data path that produces the `profile` prop the section consumes. |
| [PD-868 — Profile Detail Route cross-device QA](../qa/pd-868-profile-detail-cross-device-test.md) | The route's QA contract. PD-881 inherits the heading-count and landmark-count contracts; the section component contributes ZERO new headings/landmarks (page-owned `<h2>` ratifies the registry-mapper convention). |
| [PD-864 — Profile Detail Page Structure ADR](./pd-864-profile-detail-page-structure.md) | The structural ADR. ADR-3 (registry-driven section stack) is the constraint PD-884's ADR-1 (composition via section-registry rewiring) is built on. |
| [PD-846 — Success State design](./pd-846-success-state-design.md) | The wizard's Success-state primary CTA navigates to `/family-vault/<crypto.randomUUID()>`. The synthesized-profile path the section must render coherently is owned there; the section's empty-branch treatment for both DOB and Gender is what makes that landing feel intentional rather than half-built. |

---

## §8 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-884 | Initial publication. File inventory enumerates everything that landed under PD-883 (microcopy spec — referenced) and PD-882 (UI implementation: `PersonalInformationSection.tsx`, `personal-info-copy.ts`, `format.ts` extension with `formatDobAbsolute`, `section-registry.ts` rewiring of the `personal-information` entry's `Component` field, `index.ts` extension; `DetailProfile.gender?: Gender` field + `Gender` kebab-case union; DTO `GenderDtoSchema` snake-case enum + `gender` nullable field; mapper `GENDER_MAP` snake → kebab bridge; fixture seeding across all 4 enum variants + null branch; `hero-telemetry.ts` extension with `PERSONAL_INFO_ACTION_IDS` + `ProfileDetailActionId` union widening). Request-lifecycle diagram captures the chain from page-mapper invocation through the section's hydration, per-field data resolution, JSX render order, and per-row interaction flow. Server vs client boundary table documents which modules cross which bundle. §2.3 records the Option C single-client-component decision (ADR-2 ratified inline). §2.4 records the Option γ section-registry-rewiring decision (ADR-1 ratified inline). §2.5 records the Shape B telemetry extension decision (ADR-3 ratified inline). §2.6 records the three-layer kebab-case bridge for gender (ADR-4 ratified inline). §2.7 records the hardcoded en-US + UTC-pinned DOB formatter (ADR-5 ratified inline). §2.8 records the page-owned `<h2>` decision (ADR-6 ratified inline). §2.9 records the defensive-empty fallback for Required-always-Live regime (ADR-7 ratified inline). Six extension recipes cover the most likely future edits (add a new field row, promote Optional identifiers to a real model + editor, add a new gender variant, replace the tap-stub with the in-place editor, wire telemetry to a real provider, add locale-aware DOB formatting). Local-dev runbook documents the per-state probes (mock-mode), the telemetry breadcrumb probe, the stub-message timer probe, the DOB formatter probe, and the gender enum bridge probe. Testing seam reference enumerates every public surface PD-881 consumes (`formatDobAbsolute`, `PERSONAL_INFO_COPY`, `interpolate` re-export, `PERSONAL_INFO_ACTION_IDS`, `ProfileDetailActionId`, `trackHeroAction`, `Gender` type, `GenderDtoSchema`/`GenderDto`, `GENDER_MAP`, `<ReadOnlyFieldRow>`/`<PlaceholderFieldRow>` local components, `STUB_MESSAGE_DURATION_MS` constant) with the contract and the regression-guard scenario for each. Known-limitations section names fourteen deliberate v1 gaps with their owning ticket (or "no ticket yet" where applicable), including the read-only-at-v1 design (editor with PD-904), the Optional identifiers placeholder-only treatment, the hardcoded-en-US DOB formatter (shared with PD-874 + PD-878), the missing pronoun field, the deferred avatar duplication, the 4-variant gender enum cap, the `console.info` telemetry sink (shared with PD-874 + PD-878), the unreachable defensive-empty fallback for Required-always-Live regime, the unreachable smart-quote nickname rendering, the page-owned-`<h2>` design, the single-client-component design choice (shared with PD-878), the missing write-side `GENDER_MAP` (lands with PD-904), the malformed-`gender`-value catch (handled at the route boundary), and the per-AT screen-reader announcement variation for `<dl>` semantics. Cross-references point at PD-883 (spec), PD-881 (verification), PD-878 (closest sibling implementation reference), PD-877 (closest sibling QA), PD-874 (other sibling implementation), PD-873 (other sibling QA), PD-867 (parent route ops), PD-868 (parent route QA), PD-864 (structural ADR), and PD-846 (wizard's Success-state destination). Inline ADRs ratified: ADR-1 (composition via section-registry rewiring), ADR-2 (single client component), ADR-3 (per-section closed-enum telemetry — Shape B), ADR-4 (kebab-case domain enum bridge for gender), ADR-5 (hardcoded en-US + UTC-pinned DOB formatter), ADR-6 (page-owned `<h2>`, zero headings inside the section component), ADR-7 (defensive-empty fallback for Required-always-Live regime). |

---

## Appendix — Inline ADRs ratified by this implementation

The following design decisions were made during PD-882 and are captured inline above. This appendix consolidates them as a single index for future authors.

| ADR | Decision | Located in | Owning rationale |
|---|---|---|---|
| **ADR-1** | The Personal Information section is composed via section-registry rewiring (the existing `personal-information` entry's `Component` field swapped from `SectionStub` to `PersonalInformationSection`), not a page-level direct render or a top-level surface alongside the cards row. | §2.4 | Preserves the registry-driven section-stack pattern from PD-864 ADR-3; one-line rewire in `section-registry.ts`; the page mapper renders the new component automatically; symmetry with the three remaining `SectionStub` entries. |
| **ADR-2** | The entire section is a single `"use client"` component. | §2.3 | The Optional identifiers row owns timer state; splitting at the server/client boundary would have fragmented the `<dl>` semantics and broken the `last:border-b-0` selector across the boundary. Mirrors PD-878 ADR-2 for the cards row and PD-871's decision for `ProfileHeroQuickActions`. |
| **ADR-3** | Telemetry Shape B: extend `PERSONAL_INFO_ACTION_IDS` as a sibling closed enum, widen `trackHeroAction`'s parameter type to `ProfileDetailActionId` (now a 3-union), do NOT rename `HeroActionId` / `SummaryCardActionId` or restructure existing exports. | §2.5 + `hero-telemetry.ts` JSDoc + PD-883 §6.3 (spec ratifies) | Zero-rename: PD-874 and PD-878 stay valid without amendment; the closed-enum guarantee is preserved for all three surfaces; analytics consumers can still segment by surface via inclusion checks. |
| **ADR-4** | Gender uses a three-layer bridge: snake_case wire (`prefer_not_to_say`) → kebab-case domain (`prefer-not-to-say`) → display string (`Prefer not to say`). The bridge is exhaustive (`Record<GenderDto, Gender>` annotation). | §2.6 + `mappers/profile.ts` `GENDER_MAP` | Matches the existing snake-on-the-wire / kebab-in-domain convention from `profileType` (PD-866 mapper-bridge pattern). Adding a new wire variant without updating `GENDER_MAP` is a compile error. |
| **ADR-5** | DOB formatting is hardcoded `Intl.DateTimeFormat('en-US', { ..., timeZone: 'UTC' })`. | §2.7 + `format.ts` `formatDobAbsolute` | Avoids SSR-vs-hydration locale mismatches; matches `formatBornDate`'s existing behaviour (PD-871); locale-aware formatting deferred to a future i18n ticket (Recipe F). |
| **ADR-6** | The section component renders zero headings of its own — the `<h2>Personal information</h2>` is page-owned (rendered by `page.tsx`'s registry mapper). | §2.8 | Avoids duplicate-heading regression (`page.tsx` already renders `<h2>` per registry entry); preserves the page's heading-count contract from PD-877 (6 headings total); symmetry with the three remaining `SectionStub` entries which also render no headings. |
| **ADR-7** | Required-always-Live regime (Name, Relationship) has a defensive-empty fallback (`—` value + `Not yet recorded` micro-line + `isEmpty: true` flag). The defensive branch is unreachable via fixtures but verified via React DevTools state mutation in PD-881 S8. | §2.9 + `PersonalInformationSection.tsx` `resolveName` / `resolveRelationship` | Cheap insurance against partial-write bugs (backend or wizard); visual treatment consistent with the Optional-Live-or-Empty regime's empty branch (DOB / Gender). |
