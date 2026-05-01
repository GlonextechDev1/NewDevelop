# PD-874 — Profile Hero Header Implementation Reference

> **Parent story:** [PD-869 — Develop Profile Hero Header](https://glonextech.atlassian.net/browse/PD-869) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-874 — Document Profile Hero Header Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-874) — close-out reference for what landed under PD-870 (microcopy spec), PD-871 (UI components), PD-872 (integration), and PD-873 (cross-device QA plan).
>
> **Companion documents:**
>
> - [`docs/usability/pd-870-profile-hero-copy.md`](../usability/pd-870-profile-hero-copy.md) — the **microcopy / interaction spec**. Authoritative source for *what* every string says, *what* every interaction does, *which* §3.1 age/DOB branch a profile renders, *when* the disabled-Share rule applies, *why* the declarative-stub pattern was chosen over `Coming soon`. PD-874 is its **operational counterpart**: file inventory, request lifecycle, extension recipes, testing seam reference, local-dev runbook.
> - [`docs/qa/pd-873-profile-hero-cross-device-test.md`](../qa/pd-873-profile-hero-cross-device-test.md) — the **verified contract**. Twenty-eight requirements (H1–H28) traced 1:1 to source files; fifteen executable scenarios (S1–S15) covering every render branch and every interaction outcome. PD-874's recipes cite PD-873 scenarios as the regression guard for each extension path.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The hero is composed into the shell's `hero` slot (PD-864 ADR-2); PD-867 owns the route segment, the shell, the registry, the four state files, and the data path. PD-874 picks up where PD-867 left off — the moment `<ProfileDetailShell>` renders `hero={<ProfileHero profile={profile} />}`.
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. The hero slot's contract (`<section aria-labelledby="profile-hero-heading">`, exactly one `<h1>` per page, hero composition in DOM order ahead of the section stack) is ratified there.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-870 → PD-874 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-870 explains *what every hero string and interaction means*; PD-874 (this doc) tells you *which file does what* and *how to extend or retire each piece safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & guidance spec | Shipped | [PD-870](https://glonextech.atlassian.net/browse/PD-870) | §1 — File inventory · §6 — Known limitations |
| UI components (DTO/mapper/types/fixtures + identity sub-line + Quick Actions cluster) | Shipped | [PD-871](https://glonextech.atlassian.net/browse/PD-871) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Integration (per-profile destination URLs + telemetry seam) | Shipped | [PD-872](https://glonextech.atlassian.net/browse/PD-872) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes · §5 — Testing seam reference |
| Cross-device test plan | Shipped | [PD-873](https://glonextech.atlassian.net/browse/PD-873) | §4 — Local-dev runbook · §5 — Testing seam reference · [`docs/qa/pd-873-profile-hero-cross-device-test.md`](../qa/pd-873-profile-hero-cross-device-test.md) |
| Implementation reference (this doc) | Shipped | [PD-874](https://glonextech.atlassian.net/browse/PD-874) | — |
| Real `Edit profile` drawer (replaces declarative-stub) | Deferred | [PD-904](https://glonextech.atlassian.net/browse/PD-904) (PART 2) | §3 — Extension recipes (Recipe F) |
| Tooltip primitive replacing native `title` on disabled Share | Deferred — no ticket yet | — | §6 — Known limitations |
| Locale-aware DOB formatting | Deferred — no ticket yet | — | §6 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands | — | §3 — Extension recipes (Recipe E) · §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate spec doc (PD-870 for hero microcopy/interaction, a new `docs/usability/pd-XXX-*.md` for new surfaces). Microcopy belongs in PD-870's Appendix B.

---

## §1 — File inventory

Every file that exists in service of the Profile Hero Header as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the spec section** that ratifies it.

### 1.1 Hero UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileHero.tsx` | PD-865 (shape) · PD-871 (age/DOB sub-line + Quick Actions composition) | Server component. Renders the identity card (avatar + display name `<h1>` + relationship + age/DOB sub-line + status pills + optional newly-created note) wrapped in a `<div className="flex flex-col gap-md">` that also contains `<ProfileHeroQuickActions>` as a sibling. The shell's `<section aria-labelledby="profile-hero-heading">` wraps both cards as one landmark region. | PD-870 §2.1 (Option C surface shape) · PD-864 ADR-2, ADR-6 |
| `ProfileHeroQuickActions.tsx` | PD-871 (UI) · PD-872 (per-profile context + telemetry instrumentation) | Client component (`"use client"`). Renders the five Quick Action buttons inside `<Card><CardContent><div role="group" aria-label="Quick actions for {firstName}">...` with breakpoint-scoped column spans, plus the optional `<div role="status">` stub message for `Edit profile`. Owns three local sub-components (`ActionLink`, `ActionStubButton`, `ActionDisabledButton`), the `isShareDisabled` predicate, and the 6-second stub timer logic. | PD-870 §4 (action specs) · §4.4 (disabled-Share rule) · §4.6 (priority hierarchy) · §4.7 (responsive layout) · §6 (declarative-stub pattern) |
| `format.ts` | PD-871 | Pure formatting helpers for the age/DOB sub-line: `formatAge(age)` and `formatBornDate(dob)`. Both return `string \| null`; `null` means "do not render this atom". All defensive guards (negative / non-integer / null age; future-dated / unparseable / empty DOB; year-only string fallback; under-1-year render) live here, not in the mapper. Uses `Intl.DateTimeFormat('en-US', { year, month: 'long', day: 'numeric', timeZone: 'UTC' })`. | PD-870 §3 (display contract) · §3.3 (edge cases) · Appendix B.4 (year-only fallback) |
| `profile-hero-copy.ts` | PD-870 (spec) · PD-871 (file) | The single source of truth for every string the hero renders: age/DOB atoms (`yearsUnit`, `underOneYear`, `bornPrefix`, `separator`), the five action labels + ARIA templates, the disabled-Share tooltip, the Edit-profile stub message. Plus the `interpolate(template, vars)` helper for `{firstName}` token substitution. Re-exported from `index.ts` as `interpolateHeroCopy`. | PD-870 Appendix B (verbatim copy table) |
| `profile-hero-handlers.ts` | PD-872 | Pure URL builder. `buildHeroActionHrefs(profile)` returns a `HeroActionHrefs` object with the four navigating destinations (`upload`, `timeline`, `requests`, `shares`), each appended with `?profileId=…&profileName=…` via `URLSearchParams`. No React, no fetch, no UI imports — safe from anywhere. | PD-870 §4 (action specs) · PD-872 acceptance gate |
| `index.ts` | PD-865 (shape) · extended by PD-871 + PD-872 | Barrel — re-exports `ProfileHero`, `ProfileHeroQuickActions`, `isShareDisabled`, `formatAge`, `formatBornDate`, `buildHeroActionHrefs`, `HeroActionHrefs`, `interpolateHeroCopy`, `PROFILE_HERO_COPY`, `ProfileHeroCopy` (plus the inherited PD-865 exports: `ProfileDetailShell`, `SectionStub`, registry helpers). | — |

### 1.2 Hero domain & telemetry layer — `src/lib/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `types.ts` | PD-865 (shape) · PD-871 (extended with `age?: number` + `dob?: string`) | Defines `DetailProfile` (the UI-shaped, camelCase view-model). PD-871 added the optional `age` and `dob` fields with comments explaining the defensive-render contract. | PD-870 §3 (display contract) |
| `hero-telemetry.ts` | PD-872 | Telemetry seam. Exports `HERO_ACTION_IDS` (closed enum of six events: `upload-record`, `add-health-event`, `request-records`, `share-profile`, `share-profile-blocked`, `edit-profile-stub`), `HeroActionId`, `HeroActionContext`, and `trackHeroAction(action, context)`. v1 sink is `console.info('[hero-action]', { action, profileId, profileType, at })`. Pluggable: when an analytics provider lands, only the `trackHeroAction` body changes; every call site stays untouched. | PD-870 §7.2 (PD-872 acceptance gate) |

### 1.3 DTO / mapper / fixture extensions for `age` + `dob` (PD-871 Layer 1)

| Layer | File | Role | Notes |
|---|---|---|---|
| **DTO** | `src/lib/dto/profile.ts` | `ProfileDtoSchema` extended with `age: z.number().int().nullable()` and `dob: z.string().nullable()`. **Negative ages are intentionally not schema-rejected** — defensive guards live in the formatter, not the wire contract. | Comment block on each field explains the nullable contract and points at PD-870 §3.3. |
| **Mapper** | `src/lib/mappers/profile.ts` | `toDetailProfile(dto)` extended to map `dto.age ?? undefined` and `dto.dob ?? undefined` (collapsing `null` to `undefined` so optional property access stays idiomatic on the consumer side). | One-line additions; no enum bridging needed. |
| **Fixtures** | `src/lib/api/_mocks/profile-fixtures.ts` | All seven canonical seeds (`self`, `sophia`, `james`, `margaret`, `baby-liam`, `uncle-robert`, `son-ethan`) and `synthesizeProfileDto(id)` updated to include `age` + `dob`. Fixture mix covers all four PD-870 §3.1 render branches: both present (sophia/james/baby-liam/son-ethan), age only (margaret), DOB only (uncle-robert), neither (self + synthesized). Plus the under-1-year edge (baby-liam, `age: 0`). | All values pass `ProfileDtoSchema.parse(...)` so QA snapshots stay deterministic. |

### 1.4 Inherited / shared dependencies

These files are not owned by PD-869's subtree but the hero depends on them. Documented for the extension author who needs to know what they're allowed to assume.

| File | Owner | What the hero uses |
|---|---|---|
| `src/components/family-vault/release-readiness-copy.ts` | PD-866 (extracted; see PD-867 §1.3 footnote) | `RELEASE_READINESS_COPY.states[<state>].summary` for the readiness pill text. Importing from this server-safe module (not from `CreateProfileWizard.tsx`) is mandatory — see the footnote for why. |
| `src/components/family-vault/FamilyProfileCard.ts` (`ProfileType` type) | PD-714 area | `ProfileType` domain enum (`self`, `child`, `parent`, `spouse`, `dependent`, `care-managed`). `isShareDisabled` and `HeroActionContext.profileType` both depend on it. |
| `src/components/ui/Card.tsx` + `src/components/ui/CardContent.tsx` | shared | Identity card container + Quick Actions card container. |
| `src/components/ui/Button.tsx` | shared | The `Button` component + `buttonVariants` cva — used by `ActionLink` (`asChild` for `<Link>` composition), `ActionStubButton` (`type="button"`), and `ActionDisabledButton` (raw `<button>` with `buttonVariants(...)` for class string only). |
| `src/components/ui/Badge.tsx` | shared | Status pills (`Protected`, readiness summary, `Just created`). |
| `src/config/routes.ts` | shared | `ROUTES.uploads`, `.timeline`, `.requests`, `.shares` — destinations for `buildHeroActionHrefs`. |
| `src/lib/profile-detail/avatar-gradients.ts` | PD-866 | `gradientForSeed(seed)` consumed by the mapper to derive `avatarGradient`. Used by the identity card's avatar `<div>` background. PD-868 owns the determinism QA. |
| `src/lib/utils.ts` (`cn`) | shared | Tailwind class composer. |
| `lucide-react` (`Upload`, `CalendarPlus`, `FileSearch`, `Share2`, `Pencil`, `LucideIcon`) | external | The five action icons. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>` and lands on the hero. PD-867 §2 owns the route-level chain (URL → `page.tsx` → `getProfileById` → `toDetailProfile` → `<ProfileDetailShell>`). PD-874 picks up at the shell composing the hero into the `hero` slot.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 0. Route renders (PD-867 §2 chain ends here)                             │
│    - <ProfileDetailShell hero={<ProfileHero profile={...} />} ... />     │
│    - Shell wraps `hero` in <section aria-labelledby="profile-hero-       │
│      heading"> (one landmark for the whole hero region)                  │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. <ProfileHero profile={profile}>  (server component — async render)    │
│    - displayName = formatDisplayName(profile)                            │
│      ("firstName lastName" or just "firstName")                          │
│    - releaseCopy = profile.releaseReadinessState                         │
│        ? RELEASE_READINESS_COPY.states[<state>] : null                   │
│    - ageDobAtoms = [formatAge(profile.age),                              │
│                     formatBornDate(profile.dob)]                         │
│                     .filter((s): s is string => s !== null)              │
│    - ageDobLine = ageDobAtoms.length                                     │
│        ? ageDobAtoms.join(PROFILE_HERO_COPY.ageDob.separator)            │
│        : null                                                            │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Identity card renders (synchronous, server-side)                      │
│    <Card>                                                                │
│      <CardContent class="flex flex-col gap-md p-lg sm:flex-row …">       │
│        <div aria-hidden style={{ background: profile.avatarGradient }}>  │
│          {profile.avatarInitials}                                        │
│        </div>                                                            │
│        <div class="min-w-0 flex-1">                                      │
│          <h1 id="profile-hero-heading">{displayName}</h1>                │
│          <p>{profile.relationship}{nicknameInline?}</p>                  │
│          {ageDobLine && <p>{ageDobLine}</p>}    ← PD-871                 │
│          <div class="flex flex-wrap …">                                  │
│            <Badge variant="trust" dot>Protected</Badge>                  │
│            {releaseCopy && <Badge variant="info" dot>{summary}</Badge>}  │
│            {profile.isNewlyCreated && <Badge variant="outline" dot>      │
│              Just created</Badge>}                                       │
│          </div>                                                          │
│          {profile.isNewlyCreated && <p>{NEWLY_CREATED_NOTE}</p>}         │
│        </div>                                                            │
│      </CardContent>                                                      │
│    </Card>                                                               │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. <ProfileHeroQuickActions profile={profile}>  (client component;       │
│    SSR'd then hydrated)                                                  │
│    - useState(showStub = false)                                          │
│    - useRef<NodeJS.Timeout | null>(stubTimerRef = null)                  │
│    - hrefs = useMemo(() => buildHeroActionHrefs(profile), [profile])     │
│    - telemetryContext = useMemo(                                         │
│        () => ({ profileId, profileType }),                               │
│        [profile.id, profile.profileType])                                │
│    - emit = useCallback((id) => trackHeroAction(id, telemetryContext),   │
│              [telemetryContext])                                         │
│    - shareDisabled = isShareDisabled(profile)                            │
│    - useEffect cleanup: clearTimeout on unmount                          │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 4. Quick Actions card renders                                            │
│    <Card><CardContent>                                                   │
│      <div role="group" aria-label="Quick actions for {firstName}"        │
│           class="grid grid-cols-1 gap-sm sm:grid-cols-6 lg:grid-cols-5"> │
│        <ActionLink   icon={Upload}        … variant="primary"   />      │
│        <ActionLink   icon={CalendarPlus}  … variant="secondary" />      │
│        <ActionLink   icon={FileSearch}    … variant="ghost"     />      │
│        {shareDisabled                                                    │
│          ? <ActionDisabledButton icon={Share2} tooltip={...} … />        │
│          : <ActionLink             icon={Share2} variant="ghost" … />}   │
│        <ActionStubButton icon={Pencil}    … onTap={handleEditProfile} /> │
│      </div>                                                              │
│      {showStub && (                                                      │
│        <div role="status" class="mt-md rounded-lg border …">             │
│          {PROFILE_HERO_COPY.actions.editProfile.stubMessage}             │
│        </div>                                                            │
│      )}                                                                  │
│    </CardContent></Card>                                                 │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    5. Streamed HTML
                       (hydration adds the onClick handlers)
```

### 2.1 Interaction flow per Quick Action (post-hydration)

| Action | Click path | Telemetry timing | Navigation |
|---|---|---|---|
| `Upload record` | `<Link href={hrefs.upload} onClick={onTap}>` → `onTap` calls `emit('upload-record')` → React-Router-style `<Link>` triggers navigation | Telemetry fires *before* `<Link>` initiates navigation (synchronous handler) | `/uploads?profileId=…&profileName=…` |
| `Add health event` | Same pattern with `hrefs.timeline` | Same | `/timeline?profileId=…&profileName=…` |
| `Request records` | Same pattern with `hrefs.requests` | Same | `/requests?profileId=…&profileName=…` |
| `Share profile` (enabled) | Same pattern with `hrefs.shares` | Same | `/shares?profileId=…&profileName=…` |
| `Share profile` (disabled) | `<button onClick={(e) => { e.preventDefault(); emit('share-profile-blocked'); }}>` | Telemetry fires after `e.preventDefault()`, no navigation | (none) |
| `Edit profile` | `<Button onClick={handleEditProfile}>`. `handleEditProfile`: `emit('edit-profile-stub')` → `clearTimeout(stubTimerRef.current)` → `setShowStub(true)` → `stubTimerRef.current = setTimeout(() => setShowStub(false), 6000)` | Telemetry fires synchronously before timer setup | (none) |

### 2.2 Server vs client boundaries

| Module | Bundle | Why |
|---|---|---|
| `ProfileHero.tsx` | Server only | Pure read-only render. Composes `ProfileHeroQuickActions` as a child but does not import any of its handlers. |
| `format.ts` | Server-safe (no directive) | Pure functions; no React, no DOM, no `Date.now()` quirks (formatter uses `Intl.DateTimeFormat` with `timeZone: 'UTC'`). |
| `profile-hero-copy.ts` | Server-safe (no directive) | Pure data + a string-substitution helper. |
| `profile-hero-handlers.ts` | Server-safe (no directive) | Pure URL builder (`URLSearchParams` is universal). |
| `hero-telemetry.ts` | Server-safe (no directive) | Pure function; the `console.info` sink works in both bundles. The `if (typeof console === "undefined") return;` guard makes it tolerant of any oddball runtime. |
| `ProfileHeroQuickActions.tsx` | Client (`"use client"`) | Owns React state (`showStub`), refs (`stubTimerRef`), effects (cleanup), and event handlers (`onClick`). |

### 2.3 Why two cards instead of one (PD-870 §2.1 — Option C)

PD-870 §2.1 evaluated three surface shapes:
- **Option A** — single card with everything stacked inside one `<CardContent>`. Rejected: action grid + identity stack would compete for visual hierarchy.
- **Option B** — identity card, then Quick Actions inline as a fragment (no second card). Rejected: actions would visually float, violating the page's card-grid rhythm established by the section stack below.
- **Option C** — identity card + Quick Actions card as siblings inside `<div className="flex flex-col gap-md">`. **Selected.** Both cards live inside the shell's `hero` `<section>` so the landmark structure stays unchanged from PD-868. The `gap-md` between cards keeps the hierarchy reading "who is this person → what can I do for them" without an extra heading.

This matters for any future ticket that wants to add a third card to the hero (a metrics summary, a recent activity strip, …): keep extending the `<div className="flex flex-col gap-md">` wrapper, not the identity card.

---

## §3 — Extension recipes

Concrete, copy-pasteable how-tos for the most likely future edits. Each recipe names the **owning ticket** so authors can cross-reference the design intent, plus the **PD-873 scenario** that regression-guards the change.

### Recipe A — Add a sixth Quick Action button · *Future ticket — typically PART 2 scope*

The 5-button cluster is a deliberate hierarchy (PD-870 §4.6: 1 primary + 1 secondary + 3 tertiaries). Adding a sixth requires touching four files and re-balancing the responsive grid math. This recipe documents the safe sequence.

1. **Extend the microcopy constant** in `src/components/profile-detail/profile-hero-copy.ts`. Append a new entry under `actions`:
   ```ts
   notes: {
     label: "Add note",                                              // 2-3 words, sentence case, no terminal punctuation
     ariaTemplate: "Add a private note to {firstName}'s profile",    // {firstName} substituted at render time
   },
   ```
   Update `docs/usability/pd-870-profile-hero-copy.md` Appendix B in the same change so the PD-873 microcopy-parity scenario (S14) keeps passing.

2. **Extend the telemetry enum** in `src/lib/profile-detail/hero-telemetry.ts`. Append a new id:
   ```ts
   export const HERO_ACTION_IDS = [
     "upload-record",
     // …
     "edit-profile-stub",
     "add-note",                  // new
   ] as const;
   ```
   The `as const` guarantees the union type updates compile-time everywhere `HeroActionId` is referenced.

3. **Extend the destination URL builder** in `src/components/profile-detail/profile-hero-handlers.ts`. Add a new key to the `HeroActionHrefs` interface and the returned object:
   ```ts
   export interface HeroActionHrefs {
     upload: string;
     timeline: string;
     requests: string;
     shares: string;
     notes: string;       // new
   }

   export function buildHeroActionHrefs(profile: DetailProfile): HeroActionHrefs {
     // …
     return {
       // …
       notes: `${ROUTES.notes}?${qs}`,    // requires a routes.ts addition too
     };
   }
   ```

4. **Add the button to the cluster** in `ProfileHeroQuickActions.tsx`. Pick a column-span class consistent with the 1+1+3 priority (or evolve the priority deliberately — that is a PD-870 spec change, not an implementation change). Insert a new `<ActionLink>` (or whichever variant matches the action) at the desired DOM position:
   ```tsx
   <ActionLink
     icon={StickyNote}
     label={PROFILE_HERO_COPY.actions.notes.label}
     ariaLabel={interpolate(PROFILE_HERO_COPY.actions.notes.ariaTemplate, vars)}
     href={hrefs.notes}
     variant="ghost"
     colClass={COL_CLASS_TERTIARY}
     onTap={() => emit("add-note")}
   />
   ```

5. **Re-balance the responsive grid math.** Today the tablet `sm:grid-cols-6` row 2 fits exactly three tertiaries (each `col-span-2`, total 6). A sixth button breaks that arithmetic — choose:
   - **Two-row tablet** with the primary + secondary on row 1 (`col-span-3` each) and four tertiaries on row 2: bump tertiaries to `sm:col-span-3` so two fit per row across two rows; or
   - **Three-row tablet**: keep the 3-tertiary row 2 and add a fourth row with the new button alone; or
   - **Promote the 6-col tablet to 12-col**: switch `sm:grid-cols-6` → `sm:grid-cols-12`, recompute every `col-span` accordingly.

   The first option is least disruptive but spreads tertiaries across more vertical space. Document the chosen balance in PD-870 §4.7.

6. **Update PD-873's QA scenarios.** Add an HQA scenario for the new button's navigation (S5 family) and telemetry (S6 family). Update Appendix C with the new event id. Re-run S3 (responsive layout) at every breakpoint to confirm the new tablet grid math.

### Recipe B — Retire the `Edit profile` declarative-stub for a real drawer · *PD-904 (PART 2)*

The stub exists because in-place editing is deferred to PART 2. When the real editor lands:

1. **Replace `handleEditProfile`** in `ProfileHeroQuickActions.tsx`. Remove the `setShowStub` / `setTimeout` / `stubTimerRef` logic. Replace with a drawer-open handler:
   ```ts
   const handleEditProfile = useCallback(() => {
     emit("edit-profile-open");           // new event id; see step 3
     openEditProfileDrawer({ profile });  // PART 2 drawer trigger
   }, [emit, profile]);
   ```

2. **Remove the stub state.** Delete `useState(showStub)`, the `stubTimerRef`, the cleanup `useEffect`, the `STUB_MESSAGE_DURATION_MS` constant, and the conditional `{showStub && <div role="status">…</div>}` render block. Keep the `emit(...)` call — telemetry stays valuable post-stub.

3. **Update the telemetry enum** in `hero-telemetry.ts`. Replace `'edit-profile-stub'` with `'edit-profile-open'`. Note: the rename intentionally surfaces every stale call site at compile time. Don't keep the old id around as an alias.

4. **Remove the stub microcopy** from `profile-hero-copy.ts`. Delete `actions.editProfile.stubMessage`. Update PD-870 Appendix B accordingly.

5. **Update PD-870 §6 (declarative-stub pattern).** Either delete the section (if no other surface uses the pattern) or reframe it as historical context for the PART 2 retirement.

6. **Update PD-873 S8** (Edit-profile declarative-stub scenario). Replace it with a drawer-open scenario asserting the drawer renders + emits the new event.

### Recipe C — Add a third disabled-Share clause · *PD-870 spec change*

The current rule has two clauses (PD-870 §4.4): `child` profiles, and `care-managed + childManaged`. Adding a third clause (e.g. `dependent + readiness === independentAlready` to deprecate sharing once a dependent self-manages) requires:

1. **Update the spec first.** Edit PD-870 §4.4 to ratify the new clause and the user-facing rationale. The disabled tooltip in `PROFILE_HERO_COPY.actions.shareProfile.disabledTooltip` may need a reword if the new clause changes the explanation; update Appendix B in the same change.
2. **Extend `isShareDisabled`** in `ProfileHeroQuickActions.tsx`:
   ```ts
   function isShareDisabled(profile: DetailProfile): boolean {
     if (profile.profileType === "child") return true;
     if (
       profile.profileType === "care-managed" &&
       profile.releaseReadinessState === "childManaged"
     ) {
       return true;
     }
     // new clause:
     if (
       profile.profileType === "dependent" &&
       profile.releaseReadinessState === "independentAlready"
     ) {
       return true;
     }
     return false;
   }
   ```
3. **Add a fixture that exercises the new branch.** Edit `src/lib/api/_mocks/profile-fixtures.ts` to add a profile in the new disabled cohort, OR change an existing fixture's readiness to surface it.
4. **Add a PD-873 scenario row** for the new disabled cohort. Update Appendix B's Share-rule branch coverage breakdown to reflect the new fixture coverage.

### Recipe D — Change the age/DOB rendering rules · *PD-870 §3 spec change*

The four-branch render contract (both / age-only / DOB-only / neither) and the under-1-year edge are ratified in PD-870 §3. Implementation lives in `format.ts`. To change a rule:

1. **Update the spec first.** Edit PD-870 §3.1 (branches) or §3.3 (edge cases) to ratify the new rule. Update Appendix B if any new copy is involved (`yearsUnit`, `bornPrefix`, `separator`, `underOneYear` are all in there).
2. **Update the formatter** in `format.ts`. Both functions are pure — change the branch logic, return `string | null`. The composer in `ProfileHero.tsx` (`array.filter(Boolean).join(separator)`) handles whatever the formatters produce.
3. **Update the fixture mix** in `profile-fixtures.ts` if the new rule introduces a render branch not currently exercised. Today's seven seeds cover all four §3.1 branches plus the under-1-year edge; adding a "month-only" or "decade-approximate" rule would need a new fixture.
4. **Update PD-873 S2** (the age/DOB sub-line scenario — the AC test of record). Add a new row to the `Shape × Expected sub-line` table.

### Recipe E — Wire telemetry to a real analytics provider · *When telemetry infra lands*

The v1 sink is `console.info`. To replace with Segment / PostHog / a custom backend endpoint:

1. **Edit `src/lib/profile-detail/hero-telemetry.ts`** — replace the `console.info(...)` body with the provider's dispatch. Keep the function signature (`(action: HeroActionId, context: HeroActionContext) => void`) — every call site is sealed by the closed enum, so the signature change ripples nowhere.
2. **Decide on async-safety.** The current contract is "side-effect-only, callers never await". If the real provider is async (network call), keep `void` as the return type and either fire-and-forget or queue. Do not switch to `Promise<void>` unless the call sites are updated to `void emit(...)` or `await`.
3. **Initialise the provider once** in a top-level layout (e.g. `src/app/(protected)/layout.tsx`). Don't initialise inside `trackHeroAction` — that would re-initialise on every tap.
4. **Keep `console.info` as a fallback** for dev mode, gated by `process.env.NODE_ENV === "development"`, so PD-873's S6 scenario keeps verifying the breadcrumb shape during local QA.
5. **Don't change the event-id enum without updating PD-870 + PD-873 + the analytics dashboard schema in lockstep.** Adding a new id is fine (Recipe A); renaming an existing one breaks consumer dashboards.

### Recipe F — Replace native `title` on disabled Share with a Tooltip primitive · *Future polish ticket*

The disabled Share button uses native HTML `title` for the explanation tooltip. Native `title` has known limitations: long-press behaviour varies on iOS Safari, contrast can't be themed, dismissal isn't keyboard-controlled.

1. **Build or import a Tooltip primitive** (Radix UI ships one; the project may eventually own one). It must support `aria-describedby` association so screen readers announce the explanation in addition to the `aria-label`.
2. **Edit `ActionDisabledButton`** in `ProfileHeroQuickActions.tsx`. Wrap the `<button>` in `<Tooltip content={tooltip}>`. Remove the `title={tooltip}` attribute. Decide what to do with the `aria-label` concatenation:
   - **Option A:** keep `aria-label="{label} — {tooltip}"` so the screen reader still announces both in one read; the Tooltip primitive's `aria-describedby` would be redundant.
   - **Option B:** revert `aria-label` to just `{label}` and let the Tooltip's `aria-describedby` carry the explanation. This matches the Tooltip primitive's idiomatic usage.
   - **Option B is preferred long-term**, but only if the chosen Tooltip primitive supports keyboard-triggered visibility (so a keyboard-only user can still get the explanation without hovering).
3. **Update PD-873 S11** (screen-reader announcement matrix). Re-walk each AT and confirm the disabled Share's explanation still reaches keyboard / screen-reader users.

---

## §4 — Local-dev runbook

### 4.1 Required environment

The hero inherits PD-867 §4.1's env: `NEXT_PUBLIC_USE_MOCK_API=true` (default) + `NEXT_PUBLIC_API_BASE_URL` unset. No new env vars introduced by PD-869's subtree.

### 4.2 Surface state probes (mock mode)

| To see this state | Visit this URL | What you'll see |
|---|---|---|
| **Both age + DOB present** (the "happy path") | `/family-vault/sophia` | Identity card with sub-line `8 years · Born March 12, 2018`. Quick Actions cluster with Share **disabled** (sophia is a child). |
| **Age only** | `/family-vault/margaret` | Sub-line `78 years` (no separator, no `Born …`). Quick Actions with Share **enabled** (care-managed + adultTransferPossible — not in the disabled cohort). |
| **DOB only** | `/family-vault/uncle-robert` | Sub-line `Born November 7, 1958` (no age portion). Quick Actions with Share enabled. |
| **Neither** | `/family-vault/self` | Sub-line **not rendered** (both atoms `undefined`). Quick Actions with Share enabled. |
| **Under-1-year edge** | `/family-vault/baby-liam` | Sub-line `Less than 1 year · Born September 12, 2025` (NOT `0 years`). Quick Actions with Share **disabled** (child). Plus `Just created` pill + newly-created note. |
| **Synthesized profile** (the wizard's destination) | `/family-vault/aaaa-bbbb-cccc-dddd` (or any random string) | Identity card with `Newly created profile`, `Pending details`, no sub-line. Quick Actions with Share **enabled** (synthesized type is `dependent`). Destination URLs include `profileName=Newly+created+profile` (URL-encoded space). |

### 4.3 Telemetry probe

Open DevTools → Console. Visit `/family-vault/sophia`. Tap each Quick Action button in order, returning to the hero between taps (Back button for navigations; for Edit profile, just observe the stub).

Expected console output (5 distinct breadcrumbs, in DOM order):
```
[hero-action] {action: 'upload-record',         profileId: 'sophia', profileType: 'child', at: '...'}
[hero-action] {action: 'add-health-event',      profileId: 'sophia', profileType: 'child', at: '...'}
[hero-action] {action: 'request-records',       profileId: 'sophia', profileType: 'child', at: '...'}
[hero-action] {action: 'share-profile-blocked', profileId: 'sophia', profileType: 'child', at: '...'}   ← disabled tap
[hero-action] {action: 'edit-profile-stub',     profileId: 'sophia', profileType: 'child', at: '...'}
```

Repeat on `/family-vault/james` (spouse) — the share breadcrumb becomes `share-profile` (enabled tap, navigates).

> **Tip:** enable DevTools → ⋮ → Settings → Preferences → "Preserve log" before tapping navigating actions, so the breadcrumb survives the page transition.

### 4.4 Edit-profile stub probe

Tap `Edit profile` on any profile. Start a stopwatch. Watch the inline `<div role="status">` appear below the action grid. The message should auto-hide at the 6-second mark.

Re-tap mid-window (e.g. 3 seconds in) — the message must remain visible for a fresh 6 seconds from the second tap, NOT vanish at the original 6-s mark. This verifies the `clearTimeout(stubTimerRef.current)` reset path.

Tap `Edit profile`, then immediately navigate away (tap the breadcrumb's `Family Vault`). Return to the profile. The message must NOT be visible — verifies the `useEffect` cleanup path.

### 4.5 Smoke commands

```bash
npx tsc --noEmit --skipLibCheck

npx next lint --dir src

npm run dev
```

The two pre-existing TypeScript errors documented in PD-867 §4.3 (`IncompleteSetupBanner.tsx`, `Drawer.tsx`) are still unrelated to PD-869's subtree. Treat as known baseline.

---

## §5 — Testing seam reference

Every public surface PD-873's QA scenarios consume. When extending the hero, run the listed scenarios afterwards as the regression guard.

| Surface | Defined in | Public via | Contract | PD-873 scenarios that consume it |
|---|---|---|---|---|
| `formatAge(age)` | `format.ts` | `index.ts` (`formatAge`) | `number \| null \| undefined → string \| null`. Returns `null` for unknown / negative / non-integer. Returns `Less than 1 year` for `age === 0`. Returns `{age} years` otherwise. | S2 (age/DOB sub-line across the four branches) |
| `formatBornDate(dob)` | `format.ts` | `index.ts` (`formatBornDate`) | `string \| null \| undefined → string \| null`. Returns `null` for unknown / unparseable / future. Returns `Born YYYY` for year-only. Returns `Born Month D, YYYY` (en-US, UTC) otherwise. | S2 |
| `isShareDisabled(profile)` | `ProfileHeroQuickActions.tsx` | `index.ts` (`isShareDisabled`) | `DetailProfile → boolean`. `true` iff `profileType === "child"` OR (`profileType === "care-managed"` AND `releaseReadinessState === "childManaged"`). | S7 (disabled-Share rule + blocked-tap telemetry — the safety contract test of record) |
| `buildHeroActionHrefs(profile)` | `profile-hero-handlers.ts` | `index.ts` (`buildHeroActionHrefs`, `HeroActionHrefs`) | `DetailProfile → HeroActionHrefs`. Returns 4 URLs each appended with `?profileId=…&profileName=…` via `URLSearchParams`. | S5 (per-profile destination URLs — the per-profile context AC test of record) |
| `HERO_ACTION_IDS` (closed enum) | `hero-telemetry.ts` | direct (`@/lib/profile-detail/hero-telemetry`) | Six event ids: `upload-record`, `add-health-event`, `request-records`, `share-profile`, `share-profile-blocked`, `edit-profile-stub`. | S6 (telemetry breadcrumbs per tap — the telemetry contract test of record) |
| `trackHeroAction(action, context)` | `hero-telemetry.ts` | direct | Side-effect only. v1 sink: `console.info('[hero-action]', { action, profileId, profileType, at })`. Captures `at` internally for consistency. | S6 |
| `PROFILE_HERO_COPY` (microcopy constant) | `profile-hero-copy.ts` | `index.ts` (`PROFILE_HERO_COPY`, `ProfileHeroCopy`) | The single source of truth for every hero string. Drift here is silent — PD-873 catches it. | S14 (banned-strings sweep + microcopy parity probe) |
| `interpolate(template, vars)` | `profile-hero-copy.ts` | `index.ts` (`interpolateHeroCopy`) | `(string, Record<string, string>) → string`. Replaces `{key}` tokens; unknown tokens drop to `""`. | S11 (screen-reader announcement matrix — verifies `{firstName}` is substituted, not literal) |

---

## §6 — Known limitations + forward references

This section names **what this surface deliberately does not do today** and points at the ticket where each gap is owned (or "no ticket yet" where the limitation is acknowledged but not yet scheduled).

| Limitation | Owning ticket | Notes |
|---|---|---|
| `Edit profile` is a 6-second declarative-stub, not a real editor | [PD-904](https://glonextech.atlassian.net/browse/PD-904) (PART 2) | Stub renders inline `<div role="status">` with the deferral message. Telemetry event `edit-profile-stub` fires on every tap so we can prioritise PART 2 from real friction signal. See Recipe B for the retirement procedure. |
| Disabled Share uses native HTML `title` for the tooltip | No ticket yet | Native `title` long-press behaviour varies across iOS Safari versions; contrast / theming can't be customised. Upgrade to a Tooltip primitive when one is adopted by the project. See Recipe F. |
| Locale is hardcoded `en-US` in `formatBornDate` | No ticket yet | Date formatter is `new Intl.DateTimeFormat('en-US', { timeZone: 'UTC' })`. Locale-aware DOB formatting (`12 March 2018` for en-GB, etc.) is a v2 concern; touching it requires deciding how locale propagates from request → server component. |
| Telemetry sink is `console.info` | No ticket yet — adopted when telemetry infra lands | `trackHeroAction` is the seam. See Recipe E. The closed-enum `HERO_ACTION_IDS` is the dashboard schema contract. |
| The `care-managed + childManaged` Share-disabled clause has no seeded fixture exercising it | No ticket yet — flagged by PD-873 as P3 informational | Margaret is `care-managed + adultTransferPossible` — that's the only care-managed seed. Either add a one-line fixture or ratify the gap as deferred. PD-873 documents the workaround (corrupt-then-revert margaret's readiness inline). |
| `profileName` in destination URLs is a denormalisation | Removable when destination pages adopt the same TanStack Query cache as the grid (PD-866's data-layer pattern) | Destinations could read `profileId` and re-fetch via `useProfile(id)`; v1 includes `profileName` so pages can render "from {firstName}'s profile" without a second API round-trip. |
| The Quick Actions card carries no internal heading (h2 / h3) | No ticket yet — flagged by PD-873 as a future a11y consideration | Today the cluster relies on `<div role="group" aria-label="Quick actions for {firstName}">` for screen-reader announcement. A visually hidden `<h2>` could anchor screen-reader rotor traversal more strongly; trade-off is the additional landmark complexity. |
| First-name with apostrophe (`O'Brien`) renders the apostrophe in the URL as `%27` | Acceptable — `URLSearchParams` round-trips correctly | Verified by PD-873 H26. Destination's `useSearchParams().get('profileName')` decodes back to `O'Brien`. |
| The hero contributes one `<h1>` per page; PD-868 contributes 4 `<h2>` from the section stack | Total 5 headings on success | Verified by PD-873 S9. PD-879's section bodies will introduce additional headings (h3 and below); PD-868 / PD-873 contracts will need to be updated then. |
| No analytics dashboard for the 6 telemetry events | Adopted with telemetry provider | PD-873 Appendix C is the schema; the dashboard implementer can import `HERO_ACTION_IDS` directly to stay in lockstep. |

---

## §7 — Cross-references

| Document | Why you'd read it |
|---|---|
| [PD-870 — Profile Hero microcopy spec](../usability/pd-870-profile-hero-copy.md) | What every hero string says + every interaction does. The truth source for any microcopy or behavioural change. |
| [PD-873 — Profile Hero cross-device QA](../qa/pd-873-profile-hero-cross-device-test.md) | What the hero is *verified* to do. The 28 H-requirements are the regression contract for any future change. |
| [PD-867 — Profile Detail Route implementation](./pd-867-profile-detail-implementation.md) | The route's `page.tsx` / `loading.tsx` / `not-found.tsx` / `error.tsx`, the shell, the section registry, the data path that produces the `profile` prop the hero consumes. |
| [PD-868 — Profile Detail Route cross-device QA](../qa/pd-868-profile-detail-cross-device-test.md) | The route's QA contract. The hero's `<h1>` is one of the route's 5 headings; the avatar's gradient determinism is owned there, not here. |
| [PD-864 — Profile Detail Page Structure ADR](./pd-864-profile-detail-page-structure.md) | The structural ADR. ADR-2 (named-slot composition; the `hero` slot's contract). ADR-6 (a11y scaffolding; one `<h1>` per page lives in the hero). |
| [PD-846 — Success State design](./pd-846-success-state-design.md) | The wizard's Success-state primary CTA navigates to `/family-vault/<crypto.randomUUID()>`. The synthesized-profile path the hero must render coherently is owned there. |

---

## §8 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-874 | Initial publication. File inventory enumerates everything that landed under PD-870 (microcopy spec — referenced), PD-871 (UI components: `format.ts`, `profile-hero-copy.ts`, `ProfileHeroQuickActions.tsx`, age/DOB extension to `ProfileHero.tsx` + `DetailProfile` + `ProfileDtoSchema` + `toDetailProfile` + the seven canonical fixtures), and PD-872 (`profile-hero-handlers.ts`, `hero-telemetry.ts`, telemetry instrumentation in `ProfileHeroQuickActions.tsx`). Request-lifecycle diagram captures the chain from shell composition through identity-card render, Quick Actions hydration, and per-button interaction flow. Server vs client boundary table documents which modules cross which bundle. §2.3 records the Option C surface-shape decision (two stacked cards, both inside the shell's hero `<section>`). Six extension recipes cover the most likely future edits (add a sixth Quick Action, retire the Edit-profile stub for a real drawer, add a third disabled-Share clause, change the age/DOB rules, wire telemetry to a real provider, replace native `title` with a Tooltip primitive). Local-dev runbook documents the per-branch state probes (mock-mode), the telemetry breadcrumb probe, and the Edit-profile stub timer probe. Testing seam reference enumerates every public surface PD-873 consumes (`formatAge`, `formatBornDate`, `isShareDisabled`, `buildHeroActionHrefs`, `HERO_ACTION_IDS`, `trackHeroAction`, `PROFILE_HERO_COPY`, `interpolate`) with the contract and the regression-guard scenario for each. Known-limitations section names ten deliberate v1 gaps with their owning ticket (or "no ticket yet" where applicable), including the declarative-stub deferral, the native `title` tooltip, the en-US-only date formatter, the `console.info` telemetry sink, and the missing `care-managed + childManaged` fixture coverage. Cross-references point at PD-870 (spec), PD-873 (verification), PD-867 (parent route ops), PD-868 (parent route QA), PD-864 (structural ADR), and PD-846 (wizard's Success-state destination). |
