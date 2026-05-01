# PD-901 — Tab Shell Panels Implementation and Design Decisions

> **Parent story:** [PD-900 — Task 9.8 Build Tab Shell Panels](https://glonextech.atlassian.net/browse/PD-900) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-901 — Document Tab Shell Panel Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-901)
> **Sibling subtasks under PD-900:** [PD-902 — Microcopy & Guidance (build absorbed)](https://glonextech.atlassian.net/browse/PD-902) (Done) · [PD-903 — Cross-device QA](https://glonextech.atlassian.net/browse/PD-903) (Done after PD-901 lands).
>
> **Scope:** Operational reference for the three new Regime-C shell panels that PD-902 shipped as part of the PD-900 roll-up:
>
> - `MedicalRecordsSection.tsx` (registry priority 20 / icon `FileText`)
> - `HealthTimelineSection.tsx` (registry priority 30 / icon `Activity`)
> - `SharedAccessSection.tsx` (registry priority 40 / icon `Users`)
>
> **Sibling specs already shipped:**
>
> - **[`docs/usability/pd-902-tab-shell-panels-copy.md`](../usability/pd-902-tab-shell-panels-copy.md)** — the microcopy + interaction spec PD-901 implements against. Every acceptance gate point referenced in this doc maps to that spec's §7 table.
> - [`docs/architecture/pd-892-profile-notes-section-implementation.md`](./pd-892-profile-notes-section-implementation.md) — the closest precedent. PD-901 mirrors its structure section-for-section and borrows its verified-contract rubric. The three PD-902 panels are a 3× extension of the PD-890 ProfileNotesSection template, so much of this doc reads as "three of thing X, same invariants as the first" — the sibling reference keeps us from re-litigating what PD-892 already ratified.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the shell structure spec that still governs the outer render frame (unchanged by PD-902).
> - [`docs/architecture/pd-898-tab-navigation-implementation.md`](./pd-898-tab-navigation-implementation.md) — PD-894's implementation reference; the registry-length-parity invariant chain (4 terms, N = 6) cited throughout §7 of this doc comes from PD-898 ADR-6.
>
> **Scope deliberately excluded:**
>
> - The three panels' microcopy strings — owned entirely by PD-902 Appendix A. This doc cites them but does not re-print them.
> - `ProfileNotesSection.tsx`, `PersonalInformationSection.tsx`, `HealthBasicsSection.tsx`, `ProfileDetailShell.tsx`, `page.tsx`, `loading.tsx`, `hero-telemetry.ts`, `ProfileSectionNav.tsx` — unchanged by PD-902; owned by their respective PDR chains.
> - The QA probes (state probe, telemetry probe, scroll-position probe) — owned by PD-903.

---

## 1. File inventory (PD-902 diff)

| # | Path | Status | Owner lifecycle |
|---|---|---|---|
| 1 | `docs/usability/pd-902-tab-shell-panels-copy.md` | New (PD-902) | Microcopy & interaction contract for the three panels. |
| 2 | `src/components/profile-detail/medical-records-copy.ts` | New (PD-902) | `MEDICAL_RECORDS_COPY` + `MedicalRecordsCopy` type. |
| 3 | `src/components/profile-detail/health-timeline-copy.ts` | New (PD-902) | `HEALTH_TIMELINE_COPY` + `HealthTimelineCopy` type. |
| 4 | `src/components/profile-detail/shared-access-copy.ts` | New (PD-902) | `SHARED_ACCESS_COPY` + `SharedAccessCopy` type. |
| 5 | `src/components/profile-detail/MedicalRecordsSection.tsx` | New (PD-902) | Server component, Regime C at section scale. |
| 6 | `src/components/profile-detail/HealthTimelineSection.tsx` | New (PD-902) | Server component, Regime C at section scale. |
| 7 | `src/components/profile-detail/SharedAccessSection.tsx` | New (PD-902) | Server component, Regime C at section scale. |
| 8 | `src/components/profile-detail/section-registry.ts` | Amended (PD-902) | 3 `Component:` field swaps + import-header adjustment + `Component` doc block history note. |
| 9 | `src/components/profile-detail/index.ts` | Amended (PD-902) | +9 re-exports (3 × [default + constant + type]). `SectionStub` re-export retained for rollback safety. |
| 10 | `docs/architecture/pd-901-tab-shell-panels-implementation.md` | **New (this doc)** | Operational implementation reference. |

### 1.1 Files deliberately unchanged

- `src/components/profile-detail/SectionStub.tsx` — module retained for rollback safety (see §5 ADR-2).
- `src/components/profile-detail/ProfileDetailShell.tsx` — registry-agnostic; PD-902 was a registry amendment, not a shell amendment.
- `src/app/(protected)/family-vault/[profileId]/page.tsx` — renders `section.Component` by reference; no per-panel code path.
- `src/app/(protected)/family-vault/[profileId]/loading.tsx` — skeleton count remains at 6.
- `src/lib/profile-detail/hero-telemetry.ts` — `SECTION_NAV_ACTION_IDS` enum already carries the three panel-scoped ids (shipped under PD-899); PD-902 does not extend it.
- `src/lib/profile-detail/types.ts` — no new `DetailProfile` field needed (Regime C at section scale does not branch on profile data).
- `src/lib/profile-detail/_mocks/profile-fixtures.ts` — no per-fixture variation at v1.

---

## 2. Request lifecycle

### 2.1 Route resolution (unchanged from PD-864 §4 / PD-892 §2)

The App Router's route handler at `src/app/(protected)/family-vault/[profileId]/page.tsx` resolves the profile id, fetches the `DetailProfile` via the mock data layer, and renders `<ProfileDetailShell>` with three slots: `hero`, `summary`, `sections`. The shell itself is registry-agnostic.

Inside the `sections` slot, the page maps `getOrderedProfileSections()` to a list of framed `<section>` elements:

```
{sections.map((section) => (
  <section
    key={section.id}
    id={`section-${section.id}`}
    aria-labelledby={`section-${section.id}-heading`}
    className="scroll-mt-2xl"
  >
    <h2 id={`section-${section.id}-heading`}>{section.label}</h2>
    {section.description && <p>{section.description}</p>}
    <section.Component profile={profile} />
  </section>
))}
```

After PD-902 lands, three of those six `section.Component` references resolve to `MedicalRecordsSection`, `HealthTimelineSection`, and `SharedAccessSection` respectively. Before PD-902, all three resolved to `SectionStub`.

### 2.2 Panel render (per panel, identical shape)

Each of the three PD-902 panels is a pure, synchronous server component that:

1. Accepts `{ profile }` (unused at v1; declared for interface parity with `PersonalInformationSection` / `HealthBasicsSection` / `ProfileNotesSection`).
2. Imports its co-located copy module at top-level (no dynamic import; no lazy boundary).
3. Returns a single `<Card>` with a single `<CardContent>` in `flex flex-col gap-sm` orientation:
   - First child: a horizontal flex `<div>` holding a `<p>` (intro) and a `<span>` (Placeholder badge).
   - Second child: a `<ul>` with exactly four `<li>` children rendering `COPY.facets`.

No client directive, no effects, no state, no handlers, no refs, no hooks. The render is fully determined by the compile-time copy constant.

### 2.3 Streaming and hydration behaviour

The three panels stream with the rest of the page as part of the server render; they contain zero client components, so the React Flight payload carries them as plain DOM (not `$L<id>` module references). After hydration, the panels are inert — no client-side reconciliation is required for them.

The `ProfileSectionNav` client component (PD-894 / PD-899) continues to resolve `#section-medical-records` / `#section-health-timeline` / `#section-shared-access` deep-link anchors by id, because the three new panels sit inside the same `<section id="section-<id>">` wrappers the page owns.

### 2.4 Bundle implications

Server components with no client dependencies add **zero bytes** to the client bundle. Copy modules (`medical-records-copy.ts`, `health-timeline-copy.ts`, `shared-access-copy.ts`) are compiled into the server component's render output as inline string literals; they also ship zero bytes to the client. The production client chunk is unchanged in size by PD-902.

`SectionStub.tsx` is removed from the production render path but remains in the barrel's export graph (see §5 ADR-2). Bundlers that tree-shake barrel re-exports strictly (Webpack's `sideEffects: false` + Next.js's server-component partitioning) are expected to drop `SectionStub` from the server-only module graph because no runtime code path imports it after PD-902. PD-903 verifies this expectation.

---

## 3. Extension recipes

### 3.1 Promoting any of the three panels out of Regime C

When the data model for a panel lands (e.g., `MedicalRecord[]` on `DetailProfile.medicalRecords`), the panel moves to Regime A / B. The migration is per-panel and does **not** require touching the other two.

Step sequence (per panel, per PD-902 §3.3):

1. Extend `DetailProfile` in `src/lib/profile-detail/types.ts` with the new collection field.
2. Extend the fixture corpus (`_mocks/profile-fixtures.ts`) so each shape exposes at least one live / live-zero / absent variation.
3. Replace the panel's `<CardContent>` body with a Regime-A render path (`profile.<field>.length > 0` → live rows; `=== 0` → live-zero message; `undefined` → absent message).
4. Remove the `Placeholder` badge once the panel no longer ships a placeholder visual.
5. Add a `<PANEL>_ACTION_IDS` enum to `hero-telemetry.ts` per the Shape B precedent (PD-876 §6.3 / PD-878 ADR-6 / PD-887 §6.1 / PD-890 §6.1) if interaction events land.
6. Amend `docs/usability/pd-902-tab-shell-panels-copy.md` §2.X with the new copy contract (or supersede it with a new ticket's microcopy doc and cross-link back).
7. Amend this doc's §7 verified-contract table with the new regime.
8. Re-run the PD-903 cross-device QA plan against the updated panel.

The three panels are decoupled — each has its own copy module, its own component file, its own registry entry. Migration of one does not cascade into the others.

### 3.2 Adding a seventh section in PART 2 (PD-904)

PART 2's sections follow the same template the three PD-902 panels established. The add-a-section recipe (unchanged from PD-864 §7 / PD-892 §3.2):

1. Create `<NewSection>Section.tsx` in `src/components/profile-detail/` using the Regime-C Card template (or a Regime-A template if the data model is live).
2. Create `<new-section>-copy.ts` with `<NEW_SECTION>_COPY` + type alias.
3. Append a registry entry to `PROFILE_SECTIONS` with `priority` spaced from existing entries (e.g., `45`, `50`).
4. Amend `index.ts` with three new re-exports (default + constant + type).
5. Amend `loading.tsx` to add a seventh skeleton card.
6. Amend `SECTION_NAV_ACTION_IDS` in `hero-telemetry.ts` to add `view-section-<new-id>`.
7. Amend the 4-term registry-length-parity invariant documentation (PD-898 ADR-6) to state `N = 7`.
8. Amend PD-903's matrix with the seventh panel's test cases.

No edits to `ProfileDetailShell.tsx`, `page.tsx`, or `ProfileSectionNav.tsx` are required — they read the registry by reference.

### 3.3 Retiring a panel from the registry

Remove the registry entry, remove the component, remove the copy module, remove the three barrel re-exports, remove the `SECTION_NAV_ACTION_IDS` enum entry, remove the matching `loading.tsx` skeleton card, and decrement the registry-length-parity invariant. No mid-registry renumbering is required because `priority` is spaced by 5–10 (PD-864 §5).

No PD-900 subtask exercises this recipe, but the operational shape is documented for completeness.

---

## 4. Local-dev runbook

### 4.1 Verify the three panels render

```
npm run dev
# In a separate terminal:
Invoke-WebRequest -Uri "http://localhost:3000/family-vault/self" -UseBasicParsing
```

Expected: HTTP 200; the HTML body contains the three PD-902 intro strings verbatim (`"Medical records live here"`, `"A timeline lives here"`, `"Shared access lives here"`). Expected `Placeholder` occurrences: 4 (the three PD-902 panels + the PD-890 Profile notes panel).

### 4.2 Verify SectionStub retirement from production use

```
rg -i "Section not yet implemented" src/
```

Expected: zero matches in `src/components/profile-detail/section-registry.ts`; one match in `src/components/profile-detail/SectionStub.tsx` (the module remains in the repo).

```
rg -w "SectionStub" src/
```

Expected: 2 matches in `src/components/profile-detail/SectionStub.tsx` (file docblock + default-export identifier) and 1 match in `src/components/profile-detail/index.ts` (rollback-safety barrel re-export). **Zero** matches in `section-registry.ts`.

### 4.3 Verify registry-length-parity invariant at N = 6

```
rg -c "priority:" src/components/profile-detail/section-registry.ts
```

Expected: 6.

```
rg -c "<li " src/components/profile-detail/ProfileSectionNav.tsx
```

Expected: 0 (the component renders `<li>` via a `.map()` call; the JSX tag is emitted at runtime, not at source). Instead verify by `Count` expression on the rendered DOM in DevTools — PD-903 S16 covers this.

### 4.4 Verify per-panel acceptance gate (PD-902 §7)

Per-panel DevTools probe (paste into Console on `/family-vault/self`):

```js
const panelSelectors = {
  "medical-records": '[id="section-medical-records"]',
  "health-timeline": '[id="section-health-timeline"]',
  "shared-access": '[id="section-shared-access"]',
};

Object.entries(panelSelectors).forEach(([id, sel]) => {
  const section = document.querySelector(sel);
  const card = section?.querySelector('[class*="rounded-card"], [class*="card"]') ?? section;
  const badges = section.querySelectorAll('span');
  const items = section.querySelectorAll('li');
  const buttons = section.querySelectorAll('button, a, [role="button"], input, textarea, form');
  const headings = section.querySelectorAll('h3, h4');
  const cardRootHeadings = card?.querySelectorAll('h2, h3, h4') ?? [];
  console.log(id, {
    placeholderBadge: Array.from(badges).some(b => b.textContent?.trim() === 'Placeholder'),
    facetCount: items.length,
    interactiveDescendants: buttons.length,
    subHeadings: headings.length,
    cardRootHeadings: cardRootHeadings.length,
  });
});
```

Expected (per panel): `placeholderBadge: true`, `facetCount: 4`, `interactiveDescendants: 0`, `subHeadings: 0`, `cardRootHeadings: 0` (the `<h2>` section heading is a sibling, not a Card descendant).

### 4.5 Rebuild and type-check

```
npx tsc --noEmit
```

Expected: only pre-existing errors in `IncompleteSetupBanner.tsx` (5 errors) and `Drawer.tsx` (2 errors), both untouched by PD-902. Zero new errors from the PD-902 file set.

---

## 5. ADRs

Six load-bearing decisions frozen under PD-902 that PD-901 formally records.

### ADR-1 — Template reuse from PD-890 over per-panel bespoke chrome

**Decision.** The three PD-902 panels use the exact `Card` → `CardContent` (flex column) → (intro flex-row + Placeholder badge) → 4-item `<ul>` composition that `ProfileNotesSection` established under PD-890. Only the copy module swap differs.

**Alternatives considered.**
- **Per-panel bespoke visual treatment** — e.g., Medical records as a table stub, Health timeline as a vertical-axis stub, Shared access as an avatar-row stub. Rejected: shape-matching to the (future) data model prematurely commits us to a data contract we have not scoped. The Regime-C visual language communicates "placeholder" consistently without leaking a shape.
- **Single shared component parametrised by copy + icon** — one `RegimeCPlaceholderSection` reading a `{ copy, icon }` prop pair. Rejected: the savings are ~50 LOC; the cost is an abstraction layer that impedes per-panel specialisation once each panel starts to promote out of Regime C at its own pace.

**Consequences.**
- PD-892's §5 ADR-1 Regime-C rationale re-applies to three additional panels without re-litigation.
- Future per-panel specialisation is a localized edit (change one panel's body) rather than a shared-component split.
- The visual language of Regime-C placeholders is unified across 4 of the 6 profile-detail sections.

### ADR-2 — SectionStub retired from production use, retained in repo

**Decision.** After PD-902, no registry entry references `SectionStub.tsx`, but the module remains in the repo and remains re-exported from `src/components/profile-detail/index.ts`.

**Alternatives considered.**
- **Delete `SectionStub.tsx` and its barrel re-export outright.** Rejected: if PM reviews the three new PD-902 panels and rejects the copy, the rollback path (revert three `Component:` fields in `section-registry.ts`) depends on `SectionStub` being importable. Deleting it turns a mechanical revert into a restore-a-file-plus-restore-an-import operation.
- **Relocate `SectionStub` to a `__internal` or `__deprecated` subfolder.** Rejected: no other component in the codebase uses that convention; introducing it here would signal "this is going away" when in fact the module is actively load-bearing as a rollback anchor.

**Consequences.**
- `SectionStub.tsx` has zero runtime callers. Bundlers tree-shake it from the production bundle unless a consumer destructures it from the barrel (PD-902 §C.3).
- The rollback procedure stays a 3-line registry revert, no file-system archaeology.
- `SectionStub`'s absence from the production render path is checkable (PD-903 §4.2) as a regression guard.

### ADR-3 — Closed prop surface per panel (`{ profile: DetailProfile }` only)

**Decision.** Each of the three PD-902 panels accepts exactly one prop (`profile: DetailProfile`) and uses it for interface parity only; the panel body is profile-invariant at v1.

**Alternatives considered.**
- **No props at all** — drop `profile` from each panel signature. Rejected: the registry's `Component: ComponentType<ProfileSectionProps>` contract requires every panel to accept `{ profile }`; diverging from it would require a polymorphic registry entry type or a union `ComponentType<ProfileSectionProps | {}>` — both worse than the prefix-underscore ignore we ship.
- **Expose `variant`, `className`, `copy`, `children`** — standard React component flexibility. Rejected: invites caller-side visual drift; the point of a registry-driven section is that every panel is rendered identically regardless of call site.

**Consequences.**
- All six registry entries satisfy the same `ComponentType<ProfileSectionProps>` shape.
- The `_props` parameter prefix in each panel's source is the idiomatic signal that the prop is deliberately unused.
- Future promotion of a panel out of Regime C simply drops the `_` prefix and consumes `profile.<field>`.

### ADR-4 — Server components, no `"use client"` directive

**Decision.** All three PD-902 panels are server components. None carry a `"use client"` directive.

**Alternatives considered.**
- **Client components with `useEffect`-driven entrance animation.** Rejected: PD-902 §5 rules out entrance / exit animations. A pure placeholder needs no client runtime.
- **Mixed — client for Shared access (future avatar rendering), server for the other two.** Rejected: premature divergence; none of the three panels needs client-side state at v1.

**Consequences.**
- Zero new client chunks ship in PD-902. The React Flight payload carries the three panels as plain DOM (not `$L<id>` module references), matching `ProfileNotesSection`'s pattern.
- When the data model for any panel lands, a future ticket can upgrade that panel to a client component in isolation without affecting the other two.

### ADR-5 — Four-facet preview as the Regime-C visual language

**Decision.** Each panel's `<ul>` renders exactly four facet items; each facet is a short noun phrase without terminal punctuation.

**Alternatives considered.**
- **Variable facet count per panel** (e.g., Medical records gets 3, Health timeline gets 5). Rejected: visual asymmetry undermines the Regime-C signal that all four panels (Profile notes + 3 PD-902 panels) are the same kind of placeholder.
- **No facet list, intro + badge only.** Rejected: PD-890 already established the four-facet preview as the Regime-C body; it gives PM a hook for early product-design feedback on the planned data shape.
- **Facets as full sentences ending with periods.** Rejected: period at end of item reads as declarative copy; no-terminal-punctuation noun phrases read as preview taxonomy, which is what the surface actually is.

**Consequences.**
- Four panels (Profile notes + the three PD-902 panels) render an identical body shape.
- Adding a fifth panel in Regime C at v1 would carry the same constraint; deviating would be a visual regression.
- The facet count (4) is a source-checkable invariant per PD-902 §7 gate point 8.

### ADR-6 — No panel-level telemetry at v1; re-ratify Shape B pattern for future expansion

**Decision.** PD-902 adds **zero** telemetry ids. The three panels have no interactive surfaces; nav-click ids for the three panel ids (`view-section-medical-records` / `-health-timeline` / `-shared-access`) already shipped under PD-899.

**Alternatives considered.**
- **Render-time impression event per panel** (`panel-rendered-medical-records`, etc.). Rejected: render-time events have no signal over nav-click events (user cannot see a panel without either scrolling past it or clicking its nav item — both of which already emit events). Duplicate signal, analytics volume pollution.
- **Pre-declare `<PANEL>_ACTION_IDS` enums as empty tuples.** Rejected: empty enums have no load-bearing consumers; adding them now creates type-level ballast that future tickets would have to clean up before renaming.

**Consequences.**
- `ProfileDetailActionId` union is unchanged by PD-902.
- `SECTION_NAV_ACTION_IDS.length === PROFILE_SECTIONS.length === 6` (the 4-term invariant) holds.
- When any of the three panels promotes out of Regime C and introduces interaction, a sibling enum lands in the same tsc-visible diff per Shape B — the precedent chain is PD-876 / PD-878 / PD-887 / PD-890, and PD-901 re-ratifies it here so the chain remains unbroken.

---

## 6. Verified-contract summary

Invariants verified at PD-902 ship; regression gates for future tickets.

| # | Invariant | Verified by | Recheck under |
|---|---|---|---|
| V1 | `PROFILE_SECTIONS.length === 6` | `section-registry.ts` source read | PD-904 (expected to bump to 7). |
| V2 | Loading skeleton count (`loading.tsx`) === `PROFILE_SECTIONS.length` | `loading.tsx` source read | Any section add/remove. |
| V3 | `ProfileSectionNav` nav items count === `PROFILE_SECTIONS.length` | Registry-driven `.map()` — same source as V1. | Any section add/remove. |
| V4 | `SECTION_NAV_ACTION_IDS.length === PROFILE_SECTIONS.length` | `hero-telemetry.ts` + `section-registry.ts` hand-count | Any section add/remove. |
| V5 | Zero registry entries reference `SectionStub` after PD-902 | `rg -w SectionStub src/components/profile-detail/section-registry.ts` | Any future stubbed section (expected to route through SectionStub again). |
| V6 | Each PD-902 panel body has 0 interactive elements (button, a, role=button, input, textarea, form) | DevTools probe §4.4 | Any panel promotion out of Regime C. |
| V7 | Each PD-902 panel body has 0 sub-headings (h3, h4) and 0 Card-root headings (h2 inside the Card) | DevTools probe §4.4 | Any panel that adds structured sub-regions. |
| V8 | Each PD-902 panel intro has exactly 1 U+2014 em-dash | Copy module visual audit | Any copy change. |
| V9 | Each PD-902 panel facet list has exactly 4 `<li>` children | DevTools probe §4.4 | Any panel promotion. |
| V10 | No `"use client"` directive in any PD-902 panel source | `rg '"use client"' src/components/profile-detail/{Medical,Health,Shared}*` | Any panel promotion that introduces client state. |
| V11 | Zero lint errors introduced by PD-902 file set | `ReadLints` | Any edit to the 10 PD-902 files. |
| V12 | Zero tsc errors introduced by PD-902 file set | `npx tsc --noEmit` | Any edit to the 10 PD-902 files. |
| V13 | Dev server compiles the amended module graph | `npm run dev` → `✓ Compiled in …` | Any registry amendment. |
| V14 | SSR response for `/family-vault/self` carries all three PD-902 intro strings | `Invoke-WebRequest` probe | Any copy change or rollback. |
| V15 | SSR response does NOT carry `"Section not yet implemented."` | `Invoke-WebRequest` probe | Rollback scenarios. |

---

## 7. Known limitations

Limitations deliberately carried forward by PD-902 and re-acknowledged by PD-901.

### 7.1 Panels are fixture-neutral (Regime C section scale)

None of the three panels branch on `profile.<anyField>` at v1. Every profile fixture renders an identical card body. This is the PD-890 precedent extended to three more panels.

PM impact: users viewing Medical records for "self" vs "son-ethan" vs "uncle-robert" see the same placeholder text. When the data model lands, per-fixture variation will be re-introduced per the per-panel migration recipe (§3.1).

### 7.2 No interactive affordances inside panel bodies

Zero `<button>`, zero `<a>` in panel bodies. No Add-a-record, no Invite-someone, no Expand-more. Keyboard traversal Tab / Shift+Tab / Enter / Space skips the panel bodies entirely; the focus flows from the page-owned `<h2>` section heading (part of the page frame, not the panel) to the next interactive surface on the page.

PM impact: the panels are read-only at v1. When CTAs land, they'll be part of the per-panel promotion out of Regime C.

### 7.3 Three panels × zero-affordance × four-facet list = identical-by-shape, differentiated-by-copy

The visual differentiator between Medical records / Health timeline / Shared access at v1 is entirely the copy (+ the section-heading icon rendered by the nav). A user scrolling fast could mistake one panel for another — this is acceptable placeholder UX because (a) the page-owned `<h2>` + description above each panel is distinctive, (b) the `ProfileSectionNav` rail gives each panel a distinctive icon + label, and (c) the panels live 100+ px apart vertically.

PM impact: accessibility audit (PD-903) must verify screen reader users can navigate between the three panels without ambiguity. Expected: passes on the strength of the `<h2 id="section-<id>-heading">` landmark coupling.

### 7.4 Placeholder badge chrome occurs at two scales

The `Placeholder` badge chrome (`text-[10px] uppercase tracking-wider` etc.) appears at **section scale** in the four Regime-C panels (Medical records / Health timeline / Profile notes / Shared access) and at **row scale** in the Health basics Insurance row (PD-887). The chrome styles are identical; the contextual placement signals scale.

Design impact: if the badge chrome ever diverges between scales, two design tokens are needed. At v1 they share the same Tailwind class string, which is a micro-DRY violation PD-902 accepted for the sake of visual consistency.

### 7.5 `SectionStub` lives in a quiet state

`SectionStub.tsx` is in the repo, barrel-re-exported, but has zero runtime callers. Standard tree-shaking removes it from the production bundle, but static-analysis tools that don't understand tree-shaking may flag it as dead code. PD-901 ratifies the carrying cost as acceptable in exchange for rollback safety.

---

## 8. Change log

| Date | Change | Ticket |
|---|---|---|
| 2026-04-21 | Authored. Operational implementation reference for the three Regime-C shell panels PD-902 shipped; ADRs for template reuse, SectionStub retirement policy, closed-prop surface, server-component default, four-facet visual language, and no-telemetry non-stance; verified-contract summary (V1–V15) as regression gates. | PD-901 |

Future edits should append a row here and cite the ticket that motivated the change.
