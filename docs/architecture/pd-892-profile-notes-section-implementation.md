# PD-892 — Profile Notes / Care Notes Section Implementation Reference

> **Parent story:** [PD-889 — Task 9.6 Build Profile Notes / Care Notes Placeholder](https://glonextech.atlassian.net/browse/PD-889) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-892 — Document Profile Notes / Care Notes Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-892) — close-out reference for what landed under PD-890 (microcopy spec) and PD-3837 (UI implementation), and the acceptance-gate reference that PD-891 (cross-device QA) executes against.
>
> **Companion documents:**
>
> - [`docs/usability/pd-890-profile-notes-section-copy.md`](../usability/pd-890-profile-notes-section-copy.md) — the **microcopy and interaction spec**. Appendix A carries the verbatim `PROFILE_NOTES_COPY` constant; §1 pins the registry-slot decisions (priority 35 between Health timeline and Shared access, `StickyNote` icon from `lucide-react`); §3 ratifies **Regime C at section scale** as the defining novelty (first section-level occurrence of the placeholder regime previously seen only at row level for the Insurance field under PD-887); §4 hardens two tone gates beyond PD-887 (no `your` / `Your`, no lowercase `placeholder` as a body word); §5 establishes the zero-interactive-surface contract at v1; §6 records the explicit telemetry non-stance; §7 is the 17-point acceptance gate PD-891 executes.
> - [`docs/qa/pd-891-profile-notes-section-cross-device-test.md`](../qa/pd-891-profile-notes-section-cross-device-test.md) — the **cross-device test plan** (authored under PD-891). Traces every PD-890 §7 acceptance-gate point to an executable scenario, re-verifies the registry-length-parity invariant at its new N = 6 setting, and covers the Regime-C-at-section-scale visual and a11y sweep across 320 px → desktop breakpoints.
> - [`docs/architecture/pd-886-health-basics-section-implementation.md`](./pd-886-health-basics-section-implementation.md) — the **closest sibling implementation reference**. Health Basics (PD-885) shipped immediately before Profile Notes and was the first section to carry **row-scale** Regime C (the Insurance placeholder row with its tap-stub). PD-892's ADR-2 scales that precedent from row to section; PD-892's ADR-1 diverges from PD-886 ADR-2 (single client component) and PD-884 ADR-6 (sections default to `"use client"`) because Profile Notes has no client-side state at v1.
> - [`docs/architecture/pd-884-personal-info-section-implementation.md`](./pd-884-personal-info-section-implementation.md) — the **structural precedent** Profile Notes inherits indirectly. PD-884 established the microcopy-module boundary (`personal-info-copy.ts`) and the registry-insertion composition model. PD-892's file layout mirrors PD-884 with three files removed from the pattern (no DTO extension, no mapper extension, no telemetry enum).
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. ADR-3 (registry-driven section stack) is the composition contract PD-892 consumes; §5 (v1 seed) has been amended twice (PD-3783 added `health-basics`; PD-3837 added `profile-notes`) and the amended seed now stands at N = 6.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](../usability/pd-855-page-microcopy-guide.md) — the page-wide microcopy charter. §E Appendix A (registry rows) was amended twice (PD-887 added `health-basics`; PD-890 added `profile-notes`). §F §8 (the registry-length-parity invariant) is the cross-cutting contract PD-892 ADR-5 re-verifies at its new N = 6 setting.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. PD-867 owns the route segment, the shell, the four state files, and the data path that produces the `profile` prop. PD-892 picks up at the moment `page.tsx`'s `sections.map(...)` mapper invokes the registry entry's `<Component profile={profile} />`, where `Component` is `ProfileNotesSection` (post-PD-3837 registry insertion).
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-886 → PD-890 → PD-892 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-886 explains *the conventions PD-892 inherits from the immediately-prior section* (card chrome, `<h2>` owned by `page.tsx`, the `Placeholder` badge's uppercase CSS token, the registry-length-parity invariant); PD-890 explains *what every string says and why the section is non-interactive at v1*; PD-892 (this doc) tells you *which file does what*, *how to extend this surface when a future ticket makes notes a real data type*, and *which five design decisions are load-bearing*.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy and guidance spec | Shipped | [PD-890](https://glonextech.atlassian.net/browse/PD-890) | §1 — File inventory · §6 — Known limitations |
| UI implementation (purpose-built placeholder component + microcopy module + section-registry insertion + `loading.tsx` skeleton parity + barrel re-exports) | Shipped | [PD-3837](https://glonextech.atlassian.net/browse/PD-3837) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Cross-device test plan | In progress (authored, physical device exec outstanding and does not block this doc) | [PD-891](https://glonextech.atlassian.net/browse/PD-891) | §4 — Local-dev runbook · §5 — Testing seam reference · [`docs/qa/pd-891-profile-notes-section-cross-device-test.md`](../qa/pd-891-profile-notes-section-cross-device-test.md) |
| Implementation reference (this doc) | Shipped | [PD-892](https://glonextech.atlassian.net/browse/PD-892) | — |
| Notes as a real domain type (a `Note` shape, a `notes: Note[]` field on `DetailProfile`, a DTO schema, a mapper, fixture seeding) | Deferred — no ticket yet | — | §3 — Extension recipes (Recipe A) · §6 — Known limitations |
| In-place editor for notes (add / edit / delete / reorder) | Deferred — no ticket yet; lands after the domain type | — | §3 — Extension recipes (Recipe B) · §6 — Known limitations |
| Per-fixture note previews (to differentiate the card per profile) | Deferred — explicitly rejected at v1 per PD-890 §3.3 | — | §6 — Known limitations |
| Telemetry events for Profile Notes | Deferred — no interactive surface today means no events to emit; recipe lives here for the future ticket | — | §3 — Extension recipes (Recipe C) |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate spec doc (PD-890 for microcopy / interaction, a new `docs/usability/pd-XXX-*.md` for the future real-data section). Microcopy belongs in PD-890's Appendix A.

---

## §1 — File inventory

Every file that exists in service of the Profile Notes section as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it. The inventory is intentionally short — Profile Notes at v1 is the smallest section in the stack.

### 1.1 Section UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileNotesSection.tsx` | PD-3837 | **Server component** — the section's whole UI in one file. Default export. Renders `<Card><CardContent><div flex>{intro <p>}{Placeholder <span>}</div><ul>{four <li>}</ul></CardContent></Card>`. No state, no effects, no handlers, no refs, no timers, no `role="status"` live region. The four facet items render from `PROFILE_NOTES_COPY.facets.map(...)` with the facet string itself as the `key` (safe because the array is a literal tuple frozen in a sibling module). See ADR-1 below for the server-component rationale, ADR-2 for the Regime-C-at-section-scale rationale, ADR-3 for the telemetry non-stance. | PD-890 §1 (surface placement) · §2 (section contents) · §3.3 (Regime C at section scale) · §5.1 (zero interactive affordances) · §6.1 (telemetry non-stance) |
| `profile-notes-copy.ts` | PD-890 (spec) · PD-3837 (file) | The single source of truth for every string the section renders: the `intro` sentence, the four-item `facets` tuple, and the `badge` literal (`"Placeholder"`, capital P; the uppercase rendering is CSS chrome, not source). Exports `PROFILE_NOTES_COPY` (frozen `as const`) and the `ProfileNotesCopy` type alias. **Does not re-export `interpolate`** — there are no interpolation sites at v1 (no `{firstName}`, no `{profileType}`), so the helper would be dead weight. A future ticket that adds per-fixture previews (explicitly rejected at v1 per PD-890 §3.3) would restore the re-export to match `health-basics-copy.ts` / `personal-info-copy.ts`. The file is ~55 lines; the leading comment block documents the tone-gate chain back to PD-890 §4. | PD-890 Appendix A (verbatim copy table) |
| `section-registry.ts` | PD-865 (created) · PD-882 (`personal-information` entry wired) · PD-3783 (`health-basics` entry inserted at priority 15) · **PD-3837 inserted the `profile-notes` entry at priority 35** | Routes the section into the page. PD-3837's contribution: **inserted** a new entry (`{ id: 'profile-notes', label: 'Profile notes', icon: StickyNote, priority: 35, description: 'Family notes, reminders, and care observations \u2014 a place for the details that matter.', Component: ProfileNotesSection }`) between the existing `health-timeline` entry (priority 30) and `shared-access` entry (priority 40). The `StickyNote` icon is imported from `lucide-react` (joining the existing `Activity`, `FileText`, `Heart`, `User`, `Users` imports) and is used by the future Block C tab nav (PD-893). The `getOrderedProfileSections()` selector sorts by priority ascending, so the new entry lands in slot 5 of 6 without any call-site changes to the page mapper. The em-dash in the description is written as a `\u2014` escape (matching the `health-basics` entry's precedent) so the file survives encoding round-trips. | PD-864 ADR-3 (registry-driven section stack) · ADR-4 below (`StickyNote` icon choice) |
| `index.ts` | PD-865 (shape) · extended by PD-871 + PD-872 + PD-3267 + PD-882 + PD-3783 + **PD-3837** | Barrel — PD-3837 added re-exports for `ProfileNotesSection` (default), `PROFILE_NOTES_COPY`, and `ProfileNotesCopy` type. The block sits between `ProfileHero` and the `profile-hero-handlers` re-exports to preserve alphabetical-ish file ordering (matches the `HealthBasicsSection` block's position in the file). | — |

### 1.2 Section domain and telemetry layer — **deliberately not touched**

Unlike PD-3783 (which extended `types.ts`, the DTO, the mapper, fixtures, and the telemetry seam with `HEALTH_BASICS_ACTION_IDS`), PD-3837 touched **zero** files in the domain or telemetry layer. This is a load-bearing non-action — see ADR-3 (telemetry non-stance) and Recipe A (the forward recipe for the future real-data section).

| File | Status under PD-3837 |
|---|---|
| `src/lib/profile-detail/types.ts` | Unchanged. No `Note` type, no `notes?: Note[]` field on `DetailProfile`. |
| `src/lib/dto/profile.ts` | Unchanged. No notes-shaped DTO, no new Zod schema. |
| `src/lib/mappers/profile.ts` | Unchanged. No `toNote` / `toNotes` helpers. |
| `src/lib/api/_mocks/profile-fixtures.ts` | Unchanged. Per-fixture variation is intentionally absent at v1 — every profile renders the same placeholder card (PD-890 §3.3). |
| `src/lib/profile-detail/hero-telemetry.ts` | Unchanged. No `PROFILE_NOTES_ACTION_IDS` enum, no union widening on `ProfileDetailActionId`. The Shape B enum lands with the first interactive surface — see Recipe C. |

The non-extension is the right call for three reasons, each stated once here for future reference:

1. **No interactive surface ⇒ no events to emit.** PD-890 §6.1 rejects speculative event IDs; the Shape B precedent (PD-878 / PD-884 / PD-887) lands the enum in the same diff as the first tap handler, not earlier.
2. **No per-fixture variation ⇒ no fixture seeding.** PD-890 §3.3 explicitly rejects differentiating the card per profile at v1; the section is Regime C at section scale and every fixture renders identically.
3. **No live data ⇒ no DTO / mapper / types extension.** The `notes` field shape is a future ticket's concern; speculatively freezing a shape today risks an awkward migration when the real domain arrives.

### 1.3 Page composition — `src/app/(protected)/family-vault/[profileId]/page.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · PD-3267 (cards row insertion) · PD-882 (`personal-information` wired to real component) · PD-3783 (indirect via registry) | **No PD-3837 change.** The page reads `getOrderedProfileSections()` from the registry and maps each entry into a `<section id="section-{id}" aria-labelledby="section-{id}-heading">` containing the page-owned `<h2>{label}</h2>`, the `<p>{description}</p>`, and the rendered `<entry.Component profile={profile} />`. PD-3837's contribution to this file is **indirect**: by inserting a new `profile-notes` entry in the registry, PD-3837 grew the mapped output from 5 section wrappers to 6. The Profile Notes section therefore lands as the **fifth registry-driven section** (priority 35), immediately below Health timeline and above Shared access. | PD-864 ADR-3 (registry-driven section stack) |

### 1.4 Suspense skeleton — `src/app/(protected)/family-vault/[profileId]/loading.tsx`

| File | Owner | Role | Spec |
|---|---|---|---|
| `loading.tsx` | PD-867 (created) · PD-3267 (cards-row skeleton) · PD-3783 (bumped section skeleton count 4 → 5) · **PD-3837 bumped section skeleton count 5 → 6** | Renders the suspense placeholder while the route's data fetch is in flight. The section-stack area renders `Array.from({ length: 6 }, ...)` of dashed-border placeholder cards; the length literal must match `PROFILE_SECTIONS.length`. PD-3837's one-line bump from `length: 5` to `length: 6` is the **third propagation** of the PD-855 §F §8 registry-length-parity invariant (PD-3267 was the first, when it added the cards row; PD-3783 was the second, when `health-basics` landed). The inline comment was updated in the same diff to document both the 4 → 5 and 5 → 6 bumps so the next section ticket inherits the audit trail. | PD-855 §F §8 (registry-length-parity invariant) · ADR-5 below (third propagation) |

### 1.5 Inherited / shared dependencies

These files are not owned by PD-889's subtree but the section depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the section uses |
|---|---|---|
| `src/components/ui/Card.tsx` | shared | Default-exported `<Card>` and `<CardContent>` primitives. The `glass` background, `rounded-card` radius, `shadow-sm` drop shadow, and `p-md` content padding come from the primitive's existing classes — no new chrome introduced by PD-3837. Same primitive the sibling sections (`PersonalInformationSection`, `HealthBasicsSection`) consume, which is what gives the section stack its visual uniformity. |
| `src/lib/profile-detail/types.ts` (`DetailProfile`) | PD-865 + extended by prior subtasks | The section's prop. **Profile Notes does not read any field** from the `DetailProfile` at v1 — the component declares `profile: DetailProfile` in its props interface for shape parity with the sibling sections, but the prop is currently unused (prefixed `_props` per the project's underscore-unused convention). This keeps the `ProfileSectionProps` contract stable across the registry, and means a future ticket that starts reading `profile.notes` can do so without a prop-signature churn. |
| `lucide-react` (`StickyNote` icon) | external | The registry entry's `icon` field. Used by the future Block C tab nav (PD-893). PD-3837 is the first consumer of `StickyNote` in the profile-detail subtree. See ADR-4 below for why `StickyNote` over `NotebookPen` / `MessageSquare`. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>` and lands on the Profile Notes section. PD-867 §2 owns the route-level chain (URL → `page.tsx` → `getProfileById` → `toDetailProfile` → `<ProfileDetailShell>`). PD-886 §2 owns the section-stack chain up to the `sections.map(...)` mapper. PD-892 picks up at the moment the mapper invokes the `profile-notes` registry entry's `<Component>`.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here)                            │
│    page.tsx maps the registry entries into the sections slot.           │
│    For the profile-notes entry (priority 35, fifth in the sorted        │
│    list of six), `entry.Component` is `ProfileNotesSection`.            │
│                                                                          │
│    Because the component is a **server component**, there is no         │
│    client-bundle contribution for this section — no `"use client"`      │
│    boundary is crossed, no hydration payload is emitted for the         │
│    section's subtree. The card renders as static HTML at SSR time       │
│    and ships zero JS beyond what React itself needs for the rest of     │
│    the tree.                                                            │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. ProfileNotesSection renders                                          │
│                                                                          │
│    The component's body is intentionally straight-line:                  │
│                                                                          │
│      <Card>                                                              │
│        <CardContent className="flex flex-col gap-sm">                    │
│          <div className="flex items-start justify-between gap-sm">       │
│            <p className={INTRO_CLASS}>                                   │
│              {PROFILE_NOTES_COPY.intro}                                  │
│            </p>                                                          │
│            <span className={BADGE_CLASS}>                                │
│              {PROFILE_NOTES_COPY.badge}                                  │
│            </span>                                                       │
│          </div>                                                          │
│          <ul className={LIST_CLASS}>                                     │
│            {PROFILE_NOTES_COPY.facets.map((facet) => (                   │
│              <li key={facet} className={ITEM_CLASS}>{facet}</li>         │
│            ))}                                                           │
│          </ul>                                                           │
│        </CardContent>                                                    │
│      </Card>                                                             │
│                                                                          │
│    Six class-name constants (INTRO_CLASS, BADGE_CLASS, LIST_CLASS,       │
│    ITEM_CLASS — plus `flex flex-col gap-sm` and `flex items-start        │
│    justify-between gap-sm` inline) are hoisted to module scope for       │
│    per-render stability.                                                 │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Browser renders                                                      │
│                                                                          │
│    The section appears as a single card with:                           │
│      • Page-owned <h2>Profile notes</h2> above the card (owned by        │
│        page.tsx, not the section — matches PD-884 / PD-886 pattern).    │
│      • Page-owned <p>Family notes, reminders, and care                   │
│        observations — a place for the details that matter.</p>          │
│        (the registry entry's description field).                         │
│      • Card body: intro sentence on the left, Placeholder badge          │
│        aligned to the top-right of the flex row.                         │
│      • Four-item facet list below, each item a noun phrase with no       │
│        terminal punctuation (per PD-890 §4.3).                          │
│                                                                          │
│    No tab stops inside the card. No ARIA live region. No focus-         │
│    visible rings on descendants (there are no focusable descendants).   │
└──────────────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. User interactions                                                    │
│                                                                          │
│    There are none. The section emits no events, mutates no state,       │
│    opens no drawers, fires no telemetry. Tab, Enter, Space, Esc, and    │
│    screen-reader focus all skip the card cleanly and land on the next   │
│    interactive surface (the page footer / nav on desktop, the next      │
│    section's <h2> target on mobile).                                    │
└──────────────────────────────────────────────────────────────────────────┘
```

The lifecycle is intentionally boring. It is the reference point an extension recipe deviates from when a future ticket activates the section.

---

## §3 — Extension recipes

Five recipes for the most likely near-term extensions. Each recipe names the files that change, the order the changes land, and the PD-890 / PD-892 invariants the change must preserve.

### Recipe A — Promote Profile Notes to a real data section (add a `Note` domain type)

The future ticket (no Jira ID yet) that introduces a real `notes` field on a profile. Six files change in one PR, in this order:

1. **`src/lib/profile-detail/types.ts`** — add a `Note` interface (`id: string`, `body: string`, `createdAt: string`, `createdBy?: string` — camelCase per convention) and a `notes?: Note[]` field on `DetailProfile`. Use `?` (optional) not `.nullable()` at the domain layer; the mapper collapses wire `null` → `undefined` (preserving the PD-886 ADR-5 `null`-vs-`[]` distinction for live-zero / absent semantics).
2. **`src/lib/dto/profile.ts`** — add a `NoteDtoSchema` Zod object (mirroring `PrimaryProviderDtoSchema`'s shape) and a `notes: z.array(NoteDtoSchema).nullable()` field on `ProfileDtoSchema`. Use `.nullable()` (not `.optional()`) so wire payloads must include the key.
3. **`src/lib/mappers/profile.ts`** — add a `toNote` helper (mirror `toPrimaryProvider`'s shape) and a `notes: dto.notes?.map(toNote) ?? undefined` mapper line inside `toDetailProfile`. The `??` operator preserves `[]` verbatim (same load-bearing pattern as PD-886 ADR-5).
4. **`src/lib/api/_mocks/profile-fixtures.ts`** — seed the four regime branches across the seven canonical fixtures, matching the PD-887 §2.7 coverage-gap pattern: at least one fixture per (Live with notes / Live-zero `[]` / Absent `null`) branch.
5. **`src/components/profile-detail/profile-notes-copy.ts`** — add new strings for the Live / Live-zero / Absent regime branches (matching the `health-basics-copy.ts` `microLineLiveZero` / `microLineAbsent` pattern). Re-export `interpolate` from `profile-hero-copy.ts` at the same time — the Live branch likely needs `{firstName}` for addressing. Update PD-890 Appendix A in the same diff.
6. **`src/components/profile-detail/ProfileNotesSection.tsx`** — replace the body with a three-branch switch (Live → render `<ul>` of `<li>` notes; Live-zero → render placeholder + micro-line; Absent → render placeholder + micro-line). Flip the component to `"use client"` only if the new branches need state (they probably don't — the read-only v1 is still read-only; the editor lands in Recipe B). Remove the `Placeholder` badge or keep it only on the Absent branch — the choice is a PD-890-amendment question, not an implementation question.

The registry entry itself does not change. The skeleton-parity invariant (ADR-5) holds because `PROFILE_SECTIONS.length` does not change. Update PD-892 §1 and the `Status` table above to mark the deferred row `Shipped`.

### Recipe B — Add an in-place editor for notes

Blocks on Recipe A landing first. Mirror the pattern PD-904 will establish for Health Basics:

1. Promote `ProfileNotesSection.tsx` to a client component (`"use client"` directive).
2. Add an `isEditing: boolean` local state and an `Edit` button hooked to the hero's `edit-profile` affordance (future PD-904 pattern).
3. Extend `PROFILE_NOTES_ACTION_IDS` in `src/lib/profile-detail/hero-telemetry.ts` with `'edit-notes'` and any sub-events (matches the Shape B pattern PD-886 ADR-3 ratifies).
4. Update PD-890 §5 (interaction surface) to move from "zero interactive affordances" to the PD-904-shaped editor contract. The `Placeholder` badge is removed when Recipe A lands; the editor shows on hover / focus / press of the card's affordance region.

### Recipe C — Introduce the first telemetry event (e.g. a "learn more" tap-stub before Recipes A / B land)

A middle path between the v1 zero-interactive surface and Recipe A's full data model. If the product team wants any interactive surface before the real data lands, the shape is already worked out:

1. **`src/lib/profile-detail/hero-telemetry.ts`** — add `PROFILE_NOTES_ACTION_IDS = ['view-notes-stub'] as const` (matches the single-element `HEALTH_BASICS_ACTION_IDS` pattern PD-3783 established). Widen the `ProfileDetailActionId` union to include `ProfileNotesActionId`. The union is additive — no call sites break.
2. **`src/components/profile-detail/ProfileNotesSection.tsx`** — flip to `"use client"`. Add a tap target (matches `InsuranceFieldRow`'s shape from PD-887 §5.2). Fire `trackHeroAction('view-notes-stub', { profileId, profileType, at })` on tap, then reveal a `<div role="status">` with a 6-second timer. The timer ref and `useEffect` cleanup pattern is in `HealthBasicsSection.tsx` lines 67+ — copy verbatim.
3. **Update PD-890 §6.1** (the explicit telemetry non-stance) to cite the event ID and payload shape. Amend Appendix A with the stub message string.
4. Update PD-892 §1.2 to move `hero-telemetry.ts` out of the "deliberately not touched" table and into the main inventory.

Recipes A and B supersede this recipe when the real data model arrives. Treat this as the interim shape for an intermediate product milestone.

### Recipe D — Add a section between Profile Notes (35) and Shared access (40)

Priorities are spaced by 10 for this exact reason (PD-864 §5.2). Drop a new entry at priority 37 or 38; no other file changes. If the new section is a full section (not another placeholder), it will also bump `loading.tsx`'s skeleton count from 6 to 7 — the **fourth propagation** of the registry-length-parity invariant (ADR-5).

### Recipe E — Retire the Profile Notes placeholder (if product direction changes)

Remove the registry entry from `section-registry.ts`, remove the barrel re-exports from `index.ts`, delete `ProfileNotesSection.tsx` and `profile-notes-copy.ts`, and bump `loading.tsx`'s skeleton count from 6 back to 5. Amend PD-855 §E Appendix A and PD-864 §5 to remove the row. Close PD-889 and all subtasks as `Won't Do` with a pointer to this recipe. This is the inverse of Recipe A's first six steps (and of the PD-890 authoring work).

---

## §4 — Local-dev runbook

The shortest loop for editing Profile Notes:

1. **`npm run dev`** — the long-running task in terminal 1 of the session. The dev server lives at `http://localhost:3000`. HMR picks up edits to `ProfileNotesSection.tsx`, `profile-notes-copy.ts`, and `section-registry.ts` within ~400 ms.
2. **Edit a string.** Edit `profile-notes-copy.ts` in place. Save. HMR recompiles; refresh any open `/family-vault/<id>` tab to see the change. The change must also land in PD-890 Appendix A in the same PR — the QA microcopy-parity sweep (PD-891 S-MICROCOPY) reads from the spec, not the source.
3. **Edit the registry.** Edit `section-registry.ts`. If the `priority` changes, the section moves up or down in the stack; if the `icon` changes, the Block C tab-nav preview (PD-893) will also move. If `PROFILE_SECTIONS.length` changes, **also update `loading.tsx`'s skeleton count literal** — the two must stay in parity (ADR-5). The TypeScript compiler does not enforce this invariant; the PD-891 skeleton-parity scenario does.
4. **Verify on the seven canonical fixtures.** `curl http://localhost:3000/family-vault/<id>` for `id ∈ {self, sophia, james, margaret, uncle-robert, son-ethan, baby-liam}` should return 200 and the response body should contain every string from `PROFILE_NOTES_COPY` (intro, all four facets, the `Placeholder` badge). Plus one synthesised ID (anything not in the canonical seven) to exercise the `isNewlyCreated` branch. The response body is React's Flight-serialised markup, so string-based grep is enough; DOM-structural parity is PD-891's concern.
5. **Type-check.** `npx tsc --noEmit -p tsconfig.json` on the touched files. The project has pre-existing errors in `IncompleteSetupBanner.tsx` and `Drawer.tsx` that PD-892 does not own; anything new is a regression.
6. **Lint.** The editor's inline lint surface covers the five touched files; CI runs the same ruleset.

A full physical-device sweep (320 px → desktop, Chrome / Safari / Firefox / iOS Safari, VoiceOver / NVDA / TalkBack) lives with PD-891. Local dev is sufficient for source-level and browser-desktop changes.

---

## §5 — Testing seam reference

Profile Notes is the simplest section in the stack to test — there are no conditional branches, no state transitions, no timers, no telemetry payload to snapshot. The testing seam is almost entirely visual / microcopy-parity / structural.

| Seam | What to check | Where the truth lives |
|---|---|---|
| **Microcopy parity** | Rendered DOM contains every string in `PROFILE_NOTES_COPY` verbatim. Intro sentence, four facet items, `Placeholder` badge. | PD-890 Appendix A (spec); `profile-notes-copy.ts` (source). |
| **Registry-length parity** | `PROFILE_SECTIONS.length === 6`; `loading.tsx`'s skeleton `length` literal equals `PROFILE_SECTIONS.length`. | PD-855 §F §8; ADR-5 below. |
| **Fixture neutrality** | Every profile fixture (seven canonical + synthesised) renders the same card. No per-fixture variation at v1. | PD-890 §3.3 (the section-scale Regime C rationale); PD-890 Appendix C (the per-fixture matrix). |
| **Zero interactive surface** | Source-level audit: no `<button>`, `<a>`, `role="button"`, `tabIndex`, `onClick`, `role="status"`, `useState`, `useEffect`, `useRef`. DOM-level audit: tab order skips the card cleanly. | PD-890 §5.1; ADR-1 below. |
| **Heading hierarchy** | Page carries one `<h2>` for Profile Notes (owned by `page.tsx`); no `<h2>` / `<h3>` inside the section body. | PD-884 (the `<h2>` convention); PD-890 §1.2. |
| **Card uniformity** | Same `<Card>` / `<CardContent>` primitives, same glass chrome, same padding, same border-radius as Personal Information and Health Basics. | `src/components/ui/Card.tsx`; visual diff vs. the sibling sections. |
| **Tone-gate sweep** | No `your`, no imperative verbs, no lowercase `placeholder` as body word, no `!`, no emoji, no ASCII `--`, no ASCII `'`. The `Placeholder` badge (capital P) is the only `placeholder` surface. | PD-890 §4 (the hardened tone gates). |

PD-891's scenario list (S1 … Sn) traces 1:1 to these seven seams plus the physical-device a11y sweep (VoiceOver / NVDA / TalkBack announcement of the section heading, the Tab-through behaviour at 320 px, visual parity at the 320 / 375 / 414 / 768 / 1024 / 1440 breakpoints).

---

## §6 — Known limitations + forward references

The deferred items from the Status table, elaborated. Each row names the constraint, the reason it wasn't addressed under PD-889, and the ticket (or recipe) that resolves it.

| Limitation | Why deferred | Resolved by |
|---|---|---|
| The section reads no field from `DetailProfile`. The `profile` prop is declared for shape parity with sibling sections but unused. | PD-890 §3.3 rejects per-fixture variation at v1 — without variation, there is no field to read. Declaring an unused prop keeps the `ProfileSectionProps` contract stable across the registry (it is what `<entry.Component profile={profile} />` passes in `page.tsx`). | Recipe A — the future real-data ticket adds a `notes` field and reads it. |
| Every profile renders an identical card. No preview of "the first note" or "the most recent note". | Same rationale as above. Also: at v1 there are no notes to preview — the data model does not yet exist. | Recipe A, then a follow-up UX pass (no ticket yet) that decides whether the card shows a preview or a count. |
| No add-a-note affordance, no editor, no "paste from clipboard" shortcut. | PD-890 §5.1 rejects CTAs on placeholder surfaces (the declarative-stub lineage from PD-806 / PD-829 / PD-835 / PD-841 / PD-846). The affordance lands with the domain type, not before. | Recipe B — blocks on Recipe A. |
| No telemetry events. | No interactive surface to instrument. The Shape B precedent (PD-878 / PD-884 / PD-887) lands the telemetry enum in the same diff as the first tap handler. | Recipe C (interim interactive-stub path) or Recipe A / B (when the real affordance lands). |
| The `Placeholder` badge is the only uppercase token in the section. | This is correct and intentional per PD-890 §4.4 (the badge's uppercase CSS chrome is the semantic signal that the surface is unbuilt; no other string in the section carries uppercase rendering). | Not a limitation — stays this way. When Recipe A lands, the badge is removed from the Live / Live-zero branches and stays only on the Absent branch. |
| Locale-aware rendering (translated facets, localised badge) is not addressed. | Shared concern across the profile-detail subtree (PD-874 / PD-878 / PD-884 / PD-886 also defer it). No ticket yet. | The shared locale story; no ticket yet. |
| The `StickyNote` icon may read as note-like in some locales and not in others. | Icon-semantic universality is an open question shared with the rest of the `lucide-react` consumers in the codebase. | PD-893 (Block C tab nav) will surface icon-readability issues in the field; product will swap icons across the registry if needed. See ADR-4. |

---

## §7 — Verified-contract summary

Twelve self-verification claims that PD-3837 closed out under (see the PD-3837 Jira close-out comment for the verbatim table). PD-891 executes the physical cross-device sweep that the remaining five PD-890 §7 points (14–17) demand; PD-892 (this doc) does not re-verify them.

| # | Claim | Verified by |
|---|---|---|
| 1 | Registry id `profile-notes` at priority 35 | Source inspection of `section-registry.ts`; runtime render on all 8 fixture routes. |
| 2 | `PROFILE_SECTIONS.length === 6` | Source inspection of `section-registry.ts`. |
| 3 | `loading.tsx` skeleton count === 6 (parity) | Source inspection of `loading.tsx`; ADR-5 below. |
| 4 | Microcopy verbatim vs. PD-890 Appendix A | Source inspection of `profile-notes-copy.ts`; runtime render of all three string groups on every fixture. |
| 5 | Renders on 7 canonical fixtures + 1 synthesised | `curl` 200 OK on `self`, `sophia`, `james`, `margaret`, `uncle-robert`, `son-ethan`, `baby-liam`, `random-xyz-99`; intro string / section DOM id / all four facet strings present in every response. |
| 6 | Zero interactive elements in the card | Source audit: no `<button>`, `<a>`, `role="button"`, `tabIndex`, `onClick`, `role="status"`, `useState`, `useEffect`, `useRef`. |
| 7 | Heading hierarchy unchanged | Source audit: no `<h2>` / `<h3>` in the section body; `<h2>` still owned by `page.tsx`. |
| 8 | Card uniformity with Personal Information / Health Basics | Visual diff vs. sibling sections; same `<Card>` primitive. |
| 9 | Tone gates | Source audit: no `your`, no imperatives, no lowercase body `placeholder`, no `!`, no emoji, em-dash is `\u2014`, apostrophe is `\u2019`. |
| 10 | No `"use client"` directive | Source inspection of `ProfileNotesSection.tsx`. ADR-1 below. |
| 11 | `StickyNote` icon from `lucide-react` | Source inspection of `section-registry.ts`. ADR-4 below. |
| 12 | Lint + type-check clean on 5 touched files | `ReadLints` returned no errors; `tsc --noEmit` passed on touched files (pre-existing unrelated errors in `IncompleteSetupBanner.tsx` and `Drawer.tsx` are untouched by PD-889's subtree). |

---

## §8 — Architecture Decision Records

Five ADRs. Three are **new** to this doc (ADR-1, ADR-2, ADR-3); two are **re-verifications** of pre-existing invariants that PD-3837 propagated (ADR-4 is a new one-off icon choice; ADR-5 is the third propagation of a PD-855-ratified invariant). No ADR re-litigates a trade-off that an earlier doc (PD-864 / PD-867 / PD-874 / PD-878 / PD-884 / PD-886) already settled.

### ADR-1 — Profile Notes is a server component

**Context.** `PersonalInformationSection` (PD-884) and `HealthBasicsSection` (PD-887) are both marked `"use client"`. PD-884 ADR-6 ratified the single-client-component pattern as the section-family default on the grounds that future editors, hover states, and disclosure triggers are near-term, so paying the client-boundary cost up front avoids a later flip.

**Decision.** `ProfileNotesSection` diverges from the sibling pattern and ships as a server component (no directive).

**Rationale.**

1. The surface at v1 has **zero client-side state**: no `useState`, no `useEffect`, no `useRef`, no timers, no event handlers. PD-890 §5.1 is explicit that Profile Notes carries no interactive affordances, no tap-to-reveal, no "notify me when available" button.
2. Marking a component `"use client"` crosses a React Server Component boundary and ships the module to the browser even if the module is render-pure. For this surface, that would ship ~95 lines of JS for a component whose output is semantically static HTML.
3. The directive is not free in diff cost either: every future reviewer needs to justify why a static component carries a client directive. The precedent says "sections are client components by default"; the evidence (no state, no effects, no handlers) says "this one isn't". Evidence wins.

**Consequences.**

1. Recipes A / B / C each explicitly flip the component to `"use client"` — the flip is a first-class step in each recipe and is not free. If a future ticket needs a minor affordance (a disclosure toggle, a hover preview), it must either flip the whole component or extract the affordance into a client island. Reviewers should accept either; the important thing is that the flip is an explicit choice, not drift.
2. The server-component choice means the rendered output is indexable / scrape-friendly by default (the placeholder copy appears in SSR-emitted HTML). This is a minor upside for SEO-adjacent concerns (not strongly relevant to a logged-in family-vault surface, but worth noting).
3. The divergence from PD-884 ADR-6 is an acceptable precedent. The rule is "sections are client components *when they need client state*", not "sections are client components unconditionally". PD-892 ADR-1 narrows the PD-884 default to the stated condition.

**Alternatives rejected.**

- **Keep `"use client"` for consistency with the sibling sections.** Rejected because consistency-for-its-own-sake is not a valid justification for carrying unused JS. If any of the three forward recipes lands, the flip happens then with a real reason.
- **Extract the two style constants into a shared module.** Rejected because the constants (`INTRO_CLASS`, `BADGE_CLASS`, `LIST_CLASS`, `ITEM_CLASS`) are surface-local and an abstraction would add an import without removing any duplication. The sibling sections also hoist their class-name constants inside the component's module; PD-892 follows the same convention.

### ADR-2 — Regime C extended from row scale to section scale

**Context.** PD-887 §3.3 introduced **Regime C** (placeholder-only) for the Insurance row of the Health Basics section. The Insurance row renders an em-dash value, a `Not yet on file` micro-line, a `Placeholder` badge, and a tap-stub that reveals a 6-second live-region message. Regime C at the row level is an acknowledgement that the data model for Insurance does not yet exist.

Profile Notes at v1 is the same situation at a larger scope: the data model for notes does not yet exist, and the section is whole-surface placeholder. The question PD-890 §3.3 posed was: should Profile Notes render a `<dl>` of placeholder rows (mirroring the Health Basics surface at the section level), or should it render a bespoke descriptive card?

**Decision.** Profile Notes renders a bespoke descriptive card. The **whole section** is Regime C — there is no Live / Live-zero branch at v1 and no per-fixture variation.

**Rationale.**

1. A `<dl>` structure is semantically wrong for Profile Notes. The section's content preview is four **use-case facets**, not four **field labels with placeholder values**. `<dl>` means "here are name/value pairs"; `<ul>` means "here are related items". The facets are the latter.
2. Regime C at section scale is the simplest truthful answer to "there is nothing here yet". A row-level Regime C would imply row-shaped data exists behind the placeholder; a section-level Regime C correctly communicates that the whole surface is pre-data.
3. The declarative-stub lineage (PD-806 / PD-829 / PD-835 / PD-841 / PD-846) rejects CTAs, "Coming soon" toasts, and tap-to-reveal affordances on section-scale placeholders. The bespoke descriptive card is the lineage-native shape — it sets register without overclaiming.

**Consequences.**

1. Profile Notes is the **first section in the profile-detail stack to carry section-scale Regime C**. Future section-scale placeholders (Medical records, Health timeline, Shared access) currently render the generic `SectionStub`; a future ticket may promote any of them to a bespoke Regime-C card if the product team wants more character on a given surface. The precedent stands that bespoke Regime-C cards are acceptable when the declarative-stub philosophy applies and the card has a distinct voice.
2. The `Placeholder` badge (PD-887's row-level convention) is re-used at section scale. This is visually consistent (same badge chrome, same uppercase CSS) and semantically consistent (both surfaces are pre-data). PD-890 §4.4 keeps the badge's capital-P source / uppercase CSS convention; the badge is the only `placeholder` surface in the section.
3. When Recipe A lands, the section graduates out of Regime C into (likely) Regime B — three-branch Live / Live-zero / Absent. The `Placeholder` badge stays only on the Absent branch, matching PD-887's precedent for optional data.

**Alternatives rejected.**

- **Render a `<dl>` with four "coming soon" rows.** Rejected on declarative-stub grounds (PD-806 et al. reject "Coming soon") and on semantic grounds (the content isn't field-shaped).
- **Render the generic `SectionStub`.** Rejected because the parent story AC (PD-889: *"notes block exists and fits design language"*) asked for a purpose-built placeholder — the generic stub is explicitly not sufficient.
- **Render nothing (omit the section until the data model arrives).** Rejected because the parent story AC requires the section to exist today and set register.

### ADR-3 — Telemetry non-stance at v1

**Context.** PD-878 (summary cards) / PD-884 (Personal Information) / PD-887 (Health Basics) each added a closed-enum telemetry ID group (`SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`, `HEALTH_BASICS_ACTION_IDS`) in the same diff as the surface's first interactive surface. The Shape B pattern (PD-886 ADR-3, PD-884 ADR-3) is to land the enum additively with its first consumer.

**Decision.** Do not add a `PROFILE_NOTES_ACTION_IDS` enum at v1. Do not widen the `ProfileDetailActionId` union.

**Rationale.**

1. The Shape B precedent says "enum + first tap handler in one diff". Profile Notes has no tap handler at v1. Adding the enum speculatively would create a dead symbol that the linter or a future reviewer would be tempted to exercise — inviting drift.
2. The cost of adding the enum later (when Recipe C or Recipe A / B lands) is one tsc-visible diff: one line in the enum, one widening of the union type, zero call-site churn. The cost of removing a speculatively-added enum (if Recipe C is skipped in favour of Recipe A / B's direct introduction of the real event) is also one diff, but is harder to justify to a reviewer ("we added this six months ago, never used it, removing").
3. PD-890 §6.1 explicitly ratifies the non-stance: *"no telemetry at v1. If a future ticket promotes Profile Notes to a live section, a PROFILE_NOTES_ACTION_IDS sibling enum lands in one tsc-visible diff per the Shape B precedent"*.

**Consequences.**

1. `hero-telemetry.ts` is unchanged by this ticket. The `ProfileDetailActionId` union remains `HeroActionId | SummaryCardActionId | PersonalInfoActionId | HealthBasicsActionId`.
2. Recipes A / B / C each include an explicit step for the enum extension. The fourth propagation of the Shape B pattern will therefore be a one-line change.
3. The non-stance is itself the PD-892 / PD-890 invariant. Adding a speculative event before a real tap handler is a regression relative to this decision.

**Alternatives rejected.**

- **Add a speculative `view-notes-stub` event.** Rejected on Shape B grounds. Events without handlers are dead weight and drift risk.
- **Emit a "section rendered" event.** Rejected on principle: passive impressions are a separate telemetry concern from the active-interaction Shape B pattern, and the project has not made a general decision about whether to emit impression events. A one-off here would be ad-hoc.

### ADR-4 — `StickyNote` icon over `NotebookPen` / `MessageSquare`

**Context.** `lucide-react` offers ~20 note-shaped icons. The three strongest candidates for Profile Notes are `StickyNote`, `NotebookPen`, and `MessageSquare`. The Block C tab nav (PD-893) will render the registry entry's `icon` as the tab's visual affordance, so the icon choice needs to read as "short, lightweight, personal" rather than "long-form document" or "conversation".

**Decision.** Use `StickyNote` from `lucide-react`.

**Rationale.**

1. **Metaphor fit.** `StickyNote` reads as "quick memory, stuck somewhere for later reference" — which is precisely the register PD-890 Appendix A's intro line ("lightweight place for the detail that does not belong in a clinical field but still matters at a glance") sets.
2. **Scale.** A sticky note is smaller than a notebook. Notes in this section are expected to be short ("Allergic to penicillin per last ER visit", "Prefers morning appointments") rather than long-form. `NotebookPen` suggests the latter.
3. **Tone neutrality.** `MessageSquare` implies a conversation — two or more parties exchanging. Profile Notes is a unilateral act (someone records something for later reading). `MessageSquare` would miscue the interaction model.
4. **Registry distinctiveness.** The existing registry icons are `User`, `Heart`, `FileText`, `Activity`, `Users`. Adding `StickyNote` keeps the visual spectrum diverse; adding `NotebookPen` would introduce a second "document-shaped" icon alongside `FileText` (Medical records), which is visually confusing.

**Consequences.**

1. The Block C tab nav's icon strip (future PD-893) shows six distinct silhouettes at a glance — `User`, `Heart`, `FileText`, `Activity`, `StickyNote`, `Users`.
2. If a future locale / UX review finds that a sticky-note glyph doesn't carry the same connotation outside certain cultures, the icon swap is a one-line change in the registry and a corresponding swap in PD-890 and PD-892. The decision is revisit-friendly.
3. No visual asset is bundled — `lucide-react` ships the SVG. No additional bundle cost beyond the icon's ~1 kB path data.

**Alternatives rejected.**

- `NotebookPen` — too long-form; also visually overlaps with `FileText`.
- `MessageSquare` — miscues the interaction as a conversation.
- `Edit3` / `Pencil` — miscues as "currently editing", which is wrong for a placeholder.
- `BookOpen` — too formal; also reads as "reading material".

### ADR-5 — Third propagation of the registry-length-parity invariant (5 → 6)

**Context.** PD-855 §F §8 ratified the rule that **`PROFILE_SECTIONS.length` and `loading.tsx`'s section-skeleton count literal must stay in parity**. When the two drift apart, the suspense skeleton either over-reserves space (a card's worth of dashed-border placeholder shows briefly then disappears as the real section lands shorter than expected) or under-reserves (the last section pops in unexpectedly). Both are visible on slow networks.

The invariant has been propagated twice before:

- **PD-3267** (cards-row insertion under PD-874) was the first propagation — at the time, the rule was expressed as "four skeleton cards" because the cards row was then the only registry-driven content and the four static sections were placeholder stubs with a different skeleton shape. The `length: 4` literal was already in place.
- **PD-3783** (Health Basics under PD-885) was the second propagation — bumped `length: 4` to `length: 5`.

**Decision.** PD-3837 bumps the literal from `length: 5` to `length: 6`.

**Rationale.**

1. One new entry in `PROFILE_SECTIONS` ⇒ one more skeleton card. This is the simplest possible rule and has survived three propagations without exception.
2. The invariant is **not** enforced by the TypeScript compiler — there is no type-level link between the registry's length and `loading.tsx`'s literal. The invariant is enforced by QA (PD-891 S-PARITY) and by this documentation chain.
3. The alternative (derive the skeleton count from `PROFILE_SECTIONS.length` at runtime) would tie `loading.tsx` to the registry module. This is not free: `loading.tsx` is a route-segment file and importing the registry into it would drag the registry's transitive imports (`lucide-react`, three section components, the `SectionStub`) into the loading bundle. The runtime-derived count is the "cleaner" design choice but the manual literal is the faster-loading one. The manual literal has been kept since PD-867 for this reason.

**Consequences.**

1. The inline comment in `loading.tsx` now documents both the 4 → 5 (PD-3783) and 5 → 6 (PD-3837) bumps. The next section ticket inherits the audit trail and can tack on its own bump rationale.
2. PD-891 S-PARITY is the runtime guard: the QA scenario compares the number of dashed-border cards rendered during the suspense window against the number of real sections rendered after resolution. If the two counts disagree by even one, PD-891 fails.
3. PD-855 §E Appendix A (the canonical registry row table) was amended under PD-890 to include the `profile-notes` row; PD-864 §5 (the v1 seed) receives a parallel amendment under PD-892 (see the close-out comment on PD-864).

**Alternatives rejected.**

- **Derive the count at runtime from `PROFILE_SECTIONS.length`.** Rejected on bundle-cost grounds (see Rationale 3). Revisit if the route-segment's loading.tsx ever needs to import from `src/components/profile-detail/` for another reason.
- **Co-locate the invariant with a lint rule or a custom ESLint plugin.** Rejected on maintenance cost — a bespoke lint rule for a single invariant is overkill. The QA scenario (PD-891 S-PARITY) is the guard.

---

## §9 — Cross-references

| Document | Section | Why PD-892 cites it |
|---|---|---|
| [PD-890 (microcopy spec)](../usability/pd-890-profile-notes-section-copy.md) | §1–§7, Appendix A | Every string, every regime choice, every tone gate, every acceptance-gate point. |
| [PD-886 (Health Basics implementation)](./pd-886-health-basics-section-implementation.md) | §1, §2, §3 (Recipe C), §8 ADR-2 through ADR-9 | Structural precedent; row-scale Regime C (ADR-2's source); registry-length-parity invariant's second propagation; the uppercase `Placeholder` badge's convention. |
| [PD-884 (Personal Information implementation)](./pd-884-personal-info-section-implementation.md) | §1, §8 ADR-6 | Single-client-component section-family default (which PD-892 ADR-1 narrows); microcopy-module boundary pattern; `<h2>` ownership convention. |
| [PD-878 (Summary Cards implementation)](./pd-878-profile-summary-cards-implementation.md) | §8 ADR-6 | Shape B closed-enum telemetry pattern (which PD-892 ADR-3 declines to extend at v1). |
| [PD-867 (Profile Detail route implementation)](./pd-867-profile-detail-implementation.md) | §1, §2 | Route-level request lifecycle upstream of PD-892 §2. |
| [PD-864 (Profile Detail structural ADR)](./pd-864-profile-detail-page-structure.md) | ADR-3, §5 | Registry-driven section stack (the composition contract); v1 seed table (amended under PD-892's close-out comment). |
| [PD-855 (page microcopy charter)](../usability/pd-855-page-microcopy-guide.md) | §E Appendix A, §F §8 | Canonical registry row table (amended under PD-890); registry-length-parity invariant (ADR-5's source). |
| [PD-891 (cross-device QA)](../qa/pd-891-profile-notes-section-cross-device-test.md) | All scenarios | The verified contract that PD-892 documents and PD-891 executes. |
| [PD-806 / PD-829 / PD-835 / PD-841 / PD-846](./) | Design record lineage | The declarative-stub philosophy (no CTAs, no "Coming soon", no toasts) that ADR-2 inherits. |

---

## §10 — Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-21 | PD-892 | Doc created. Closes out PD-889's documentation subtask. Ratifies ADRs 1–5. |
