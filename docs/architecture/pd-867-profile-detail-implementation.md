# PD-867 — Profile Detail Route Implementation Reference

> **Parent story:** [PD-863 — DAY 9 TASK BLOCK A — Build Profile Detail Route and Shell](https://glonextech.atlassian.net/browse/PD-863) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **Story:** [PD-864 — Task 9.1 Create Profile Detail Route](https://glonextech.atlassian.net/browse/PD-864).
> **This subtask:** [PD-867 — Document Profile Detail Route Implementation](https://glonextech.atlassian.net/browse/PD-867) — close-out reference for what landed under PD-865 (page structure) and PD-866 (data fetching). Sibling subtask: [PD-868 — Test Dynamic Routing and Page Scalability](https://glonextech.atlassian.net/browse/PD-868) (QA plan, downstream of this doc).
>
> **Companion documents:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](./pd-864-profile-detail-page-structure.md) — the **design / ADR** record. Authoritative source for *why* every structural choice was made (server-component shell, named-slot composition, section registry, framework-native state files, sticky-rail responsive layout, a11y scaffolding, mock-resolver shape). PD-867 is its **operational counterpart**: file inventory, request lifecycle, extension recipes, local-dev runbook.
> - [`docs/architecture/pd-846-success-state-design.md`](./pd-846-success-state-design.md) — the upstream surface that routes the user **into** `/family-vault/[profileId]` via `crypto.randomUUID()`. The wizard's Success-state primary CTA is the dominant production entry point; the synthesized-fallback resolver behaviour exists to keep that flow coherent today.
> - [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — sibling component reference (covers wizard / drawer / family-vault grid). The detail-page surface intentionally does **not** live there; it has its own root at `src/components/profile-detail/`.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-864 → PD-867 → the file you are about to edit**. PD-864 explains *why* the surface is shaped the way it is; PD-867 (this doc) tells you *which file does what* and *how to extend safely*; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Page structure (shell + registry + state files + mock resolver) | Shipped | [PD-865](https://glonextech.atlassian.net/browse/PD-865) | §1 — File inventory · §2 — Request lifecycle |
| Data fetching layer (DTO + mapper + API + query hook + `error.tsx`) | Shipped | [PD-866](https://glonextech.atlassian.net/browse/PD-866) | §1 — File inventory · §2 — Request lifecycle · §3 — Extension recipes |
| Implementation reference (this doc) | Shipped | [PD-867](https://glonextech.atlassian.net/browse/PD-867) | — |
| Cross-device test plan | Shipped | [PD-868](https://glonextech.atlassian.net/browse/PD-868) | §5 — Verification matrix (preview) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](../qa/pd-868-profile-detail-cross-device-test.md) |
| Block B section bodies (replaces `SectionStub`) | Deferred | [PD-879](https://glonextech.atlassian.net/browse/PD-879) | §3 — Extension recipes (recipe A) |
| Block C tab navigation chrome | Deferred | [PD-893](https://glonextech.atlassian.net/browse/PD-893) | §3 — Extension recipes (recipe G) |
| Surface-wide microcopy ratification | Deferred | [PD-855](https://glonextech.atlassian.net/browse/PD-855) | §6 — Known limitations |
| PART 2 read-only Release Key echo + edit affordances | Deferred | [PD-904](https://glonextech.atlassian.net/browse/PD-904) | §6 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build. New design decisions belong in the appropriate ADR doc (PD-864 for structure, a new `docs/architecture/pd-XXX-*.md` for new surfaces). Microcopy belongs in PD-855's forthcoming spec.

---

## §1 — File inventory

Every file that exists in service of `/family-vault/[profileId]` as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and a **link to the design ADR** that ratifies it (when one exists).

### 1.1 Route segment — `src/app/(protected)/family-vault/[profileId]/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `page.tsx` | PD-865 (shape) · PD-866 (data layer integration) | Async server-component entry. Awaits `params`, calls `getProfileById`, runs the mapper, assembles the registry-driven `sections` slot, renders `<ProfileDetailShell>`. Calls `notFound()` when the resolver returns `null`. **Throws on `ApiError` / `ZodError`** — caught by `error.tsx`. | PD-864 ADR-1, ADR-2, ADR-3, ADR-4 |
| `loading.tsx` | PD-865 | Per-segment skeleton matching the shell's shape (breadcrumb stub + hero stub + 4 section card stubs). Wrapped in `role="status" aria-label="Loading profile"`. | PD-864 ADR-4, §6 (state copy) |
| `not-found.tsx` | PD-865 | Per-segment soft 404 — heading, sub-line, single primary CTA back to `/family-vault`. Triggered by `notFound()` in `page.tsx`. | PD-864 ADR-4, §6 (state copy), §7 (reserved IDs) |
| `error.tsx` | PD-866 | Per-segment error boundary — calm tone matching `not-found.tsx`. Two CTAs: `Try again` (calls `reset()`) and `Back to Family Vault`. Logs `error` to `console.error` for telemetry-future. Catches both `ApiError` (transport) and `ZodError` (contract drift). | PD-864 ADR-4 (deferred to PD-866), `error.tsx` leading comment |

### 1.2 Detail-page UI components — `src/components/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `ProfileDetailShell.tsx` | PD-865 | Pure-layout server component. Five-slot prop API (`breadcrumbs`, `hero`, `nav?`, `sections`, `footer?`). Owns the responsive grid (single-column when `nav` is null, sticky left rail when populated) and the `<main>` landmark. | PD-864 ADR-2, ADR-5, ADR-6 |
| `ProfileHero.tsx` | PD-865 | Profile identity card. Renders avatar (`avatarGradient` background + `avatarInitials`), `<h1>` display name, relationship + profile-type pills, and the optional "freshly created" soft note when `profile.isNewlyCreated === true`. Imports release-readiness copy from the non-`"use client"` module (see §1.3 footnote). | PD-864 ADR-1, ADR-6, §6 (state copy) |
| `SectionStub.tsx` | PD-865 | The v1 placeholder body that every registry entry renders inside until PD-879 swaps it. Renders the section's `description` and the declarative `Section not yet implemented — owned by PD-879.` note. **Not a CTA, not a toast.** | PD-864 ADR-3, §6 (banned strings) |
| `section-registry.ts` | PD-865 | `ProfileSection[]` constant + `getOrderedProfileSections()` selector + `getProfileSectionById(id)` lookup. The **single source of truth** for what sections exist on the surface. | PD-864 ADR-3, §5 (v1 seed) |
| `index.ts` | PD-865 | Barrel — re-exports `ProfileDetailShell`, `ProfileHero`, `SectionStub`, `getOrderedProfileSections`, `getProfileSectionById`, `PROFILE_SECTIONS`, and the `ProfileSection` / `ProfileSectionProps` / `ProfileDetailShellProps` types. | — |

### 1.3 Profile-detail domain layer — `src/lib/profile-detail/`

| File | Owner | Role | Spec |
|---|---|---|---|
| `types.ts` | PD-865 (shape) · PD-866 (extracted from old mock-profile.ts) | Defines `DetailProfile` (the UI-shaped, camelCase view-model every detail-page component depends on) and the reserved `NOT_FOUND_TEST_ID = "not-found-test"` constant. | PD-864 §6 (DetailProfile shape), §7 (reserved IDs) |
| `avatar-gradients.ts` | PD-866 (extracted from old mock-profile.ts) | `AVATAR_GRADIENTS` palette (7 entries, append-only contract) + `gradientForSeed(seed)` deterministic hash-to-gradient resolver. Pure / dependency-free. | PD-864 ADR-3 footnote (avatar derivation) |

> **Footnote — `release-readiness-copy.ts`.** During PD-866 verification a runtime error (`TypeError: Cannot read properties of undefined (reading 'futureReleaseEligible')`) surfaced in `ProfileHero.tsx`. Root cause: a server component (`ProfileHero`) was importing `RELEASE_READINESS_COPY` from `CreateProfileWizard.tsx` (a `"use client"` module); Next.js's RSC boundary mangles nested `as const` proxies, leaving `.states` undefined server-side. Fix: extract the constant + its types (`ReleaseReadinessState`, `ReleaseReadinessIconHint`) into a new non-`"use client"` module at **`src/components/family-vault/release-readiness-copy.ts`**. `CreateProfileWizard.tsx` re-exports for back-compat. New consumers should import from `release-readiness-copy.ts` directly. This is a cross-cutting fix — it lives under `family-vault/` because that is where the constant always conceptually belonged — but PD-866 owns the change.

### 1.4 DTO + mapper + API + query layer (PD-866)

This is the architecture that the rest of the application now extends from. Its conventions (`snake_case` wire / `camelCase` domain, hand-written mappers, schema parse at every boundary, mock-vs-real toggle, single typed `ApiError`) are applied surface-by-surface as new endpoints land.

| Layer | File | Role | Notes |
|---|---|---|---|
| **DTO** | `src/lib/dto/profile.ts` | `ProfileDtoSchema` (zod) + `ProfileTypeDtoSchema` + `ReleaseReadinessStateDtoSchema`. **Wire shape only**, snake_case. | Pure data — no React, no fetch. |
| **DTO barrel** | `src/lib/dto/index.ts` | Re-exports every per-resource DTO. | Add new resources here. |
| **Mapper** | `src/lib/mappers/profile.ts` | `toDetailProfile(dto)` — bridges wire (snake_case) to domain (camelCase), bridges enum representations (`care_managed` ↔ `care-managed`, `child_managed` ↔ `childManaged`, …), derives `avatarGradient` via `gradientForSeed()`. Pure function. | Intentionally hand-written, not generated — see PD-866 design notes. |
| **Mapper barrel** | `src/lib/mappers/index.ts` | Re-exports every per-resource mapper. | — |
| **API config** | `src/lib/api/config.ts` | Reads `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_USE_MOCK_API`; exports typed `API_BASE_URL`, `USE_MOCK_API`, `DEFAULT_REVALIDATE_SECONDS = 60`. | Single source of truth for env-derived constants. |
| **API errors** | `src/lib/api/errors.ts` | `ApiError` class (`status`, `endpoint`, `body?`) + `isApiError(err)` robust type guard (uses duck-typed `name === "ApiError"` so it survives RSC bundle boundaries). | `ZodError` is intentionally NOT wrapped — it indicates contract drift and merits its own telemetry path. |
| **API fetch** | `src/lib/api/fetch.ts` | Generic `apiFetch<T>(path, opts)` wrapper. Builds URL, applies default headers, forwards Next.js `tags` / `revalidate` cache hints, parses JSON, throws `ApiError` on non-2xx (except `treat404AsNull` opt-in for single-resource readers). **Does not validate response shape** — that is the per-resource caller's job. | Throws an explicit error if called while `USE_MOCK_API === true`, so an accidental wiring mistake fails loudly. |
| **API resource** | `src/lib/api/profile.ts` | `getProfileById(id)`. Mock-mode reads from `_mocks/profile-fixtures.ts`; real-mode hits `/profiles/:id` through `apiFetch` with the `profile:<id>` cache tag and `treat404AsNull: true`. Always validates with `ProfileDtoSchema.parse(...)`. Returns `null` for the not-found sentinel and for backend 404s. | Cache tag helper `profileCacheTag(id)` is exported so future mutation endpoints (PD-879 inline edits) can `revalidateTag(...)` consistently. |
| **API mocks** | `src/lib/api/_mocks/profile-fixtures.ts` | `SEEDED_PROFILES_DTO` (the seven canonical IDs from PD-864 §7) + `synthesizeProfileDto(id)` for any other id. Validated through the same `ProfileDtoSchema.parse(...)` so mock drift fails the same way real drift would. | Pinned timestamps for deterministic QA snapshots. |
| **Query hook** | `src/lib/queries/profile.ts` | `useProfile(id)` — TanStack Query hook for client components. `select` runs the mapper inside the cached entry so identical `dto` payloads share a mapped reference. Cache keys live on `profileQueryKeys`. | Server components do **not** use this — they call `getProfileById` + `toDetailProfile` directly. |
| **Provider mount** | `src/components/providers/QueryProvider.tsx` | Mounts `QueryClientProvider` once for the protected layout. Per-app default options (30s `staleTime`, no focus refetch, single retry). Created inside `useState` initialiser per the TanStack Query Next.js App Router guidance — never share a `QueryClient` across server requests. | — |
| **Layout wireup** | `src/app/(protected)/layout.tsx` | Wraps the protected shell in `<QueryProvider>` so every client component under `(protected)/` can use the hooks. | — |

### 1.5 Environment configuration

| File | Role |
|---|---|
| `.env.example` | Documents `NEXT_PUBLIC_API_BASE_URL` (consumed when mocks are off) and `NEXT_PUBLIC_USE_MOCK_API` (mock-vs-real switch, defaults to `true` for safe local development). Copy to `.env.local` to override. |

---

## §2 — Request lifecycle

The end-to-end flow when a user navigates to `/family-vault/<profileId>`. All four surface states are reachable from the same code path; the branch point is `getProfileById`'s return value (or thrown error).

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 1. URL                                                                   │
│    GET /family-vault/<profileId>                                         │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 2. Route segment resolves                                                │
│    Next.js matches  src/app/(protected)/family-vault/[profileId]/page.tsx│
│    Concurrently mounts the segment's loading.tsx skeleton                │
│    (PD-865 ADR-4) until the server component resolves.                   │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ 3. Server component awaits params + calls the resolver                   │
│    const { profileId } = await params                                    │
│    const dto = await getProfileById(profileId)                           │
│    └─► getProfileById:                                                   │
│        if USE_MOCK_API:    serve from SEEDED_PROFILES_DTO /              │
│                            synthesizeProfileDto(id) /                    │
│                            null for NOT_FOUND_TEST_ID                    │
│        else:               apiFetch('/profiles/:id', {                   │
│                              tags: ['profile:<id>'],                     │
│                              treat404AsNull: true,                       │
│                            }) → ProfileDtoSchema.parse(raw)              │
└──────────────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   dto === null            dto valid           throws
        │                     │                     │
        ▼                     ▼                     ▼
   notFound()         toDetailProfile(dto)     error.tsx renders
   (4a)               (4b)                     (4c)
        │                     │                     │
        ▼                     │                     ▼
  not-found.tsx               │              <ProfileDetailError>
  renders                     │              with reset() retry
                              ▼
            ┌──────────────────────────────────────────┐
            │ 5. Section assembly                      │
            │    sections = getOrderedProfileSections()│
            │    → [{ id, label, icon, priority,       │
            │        description?, Component }, …]     │
            └──────────────────────────────────────────┘
                              │
                              ▼
            ┌──────────────────────────────────────────┐
            │ 6. <ProfileDetailShell>                  │
            │    - breadcrumbs slot:                   │
            │        Family Vault › Profile            │
            │    - hero slot:                          │
            │        <ProfileHero profile={...} />     │
            │    - nav slot: null   (Block C, PD-893)  │
            │    - sections slot:                      │
            │        sections.map(s => (               │
            │          <section id="section-{s.id}">   │
            │            <h2>{s.label}</h2>            │
            │            {s.description && <p>…</p>}   │
            │            <s.Component profile={p} />   │
            │          </section>                      │
            │        ))                                │
            │    - footer slot: undefined (deferred)   │
            └──────────────────────────────────────────┘
                              │
                              ▼
                       7. Streamed HTML
                          (TanStack Query cache primed
                           lazily by future client islands)
```

### 2.1 The four surface states (mapped to the lifecycle above)

| State | Branch | Files involved | Trigger |
|---|---|---|---|
| **Loading** | Step 2 (concurrent) | `loading.tsx` | Always — rendered while step 3 is suspending. |
| **Success** | Step 4b → 5 → 6 → 7 | `page.tsx`, `ProfileDetailShell.tsx`, `ProfileHero.tsx`, `section-registry.ts`, `SectionStub.tsx` | `getProfileById` returns a valid DTO. |
| **Not-found** | Step 4a | `not-found.tsx` | `getProfileById` returns `null` (today: only the `not-found-test` sentinel; under PD-866 with `USE_MOCK_API=false`: any backend 404). |
| **Error** | Step 4c | `error.tsx` | `getProfileById` (or anything downstream) throws — `ApiError` from transport, `ZodError` from contract drift, or any other unexpected `Error`. |

Note that **Step 6** is the structural contract PD-879 (Block B) and PD-893 (Block C) extend without touching the rest of the chain. Block B replaces each entry's `Component` in the registry; Block C populates the `nav` slot. The shell, the page, and the data path all stay constant.

### 2.2 Server vs client boundaries

| Module | Bundle | Why |
|---|---|---|
| `page.tsx`, `ProfileDetailShell.tsx`, `ProfileHero.tsx`, `SectionStub.tsx`, `section-registry.ts`, `not-found.tsx` | Server only | Read-only first paint; no state, no effects, no event handlers. |
| `loading.tsx` | Server only | Pure render of skeleton primitives. |
| `error.tsx` | Client (`"use client"`) | Required by Next.js — the `reset()` callback is a client-side handle. |
| `useProfile` hook (`src/lib/queries/profile.ts`) | Client (`"use client"`) | TanStack Query hook. v1 detail page does **not** use it (server fetch is sufficient); future Block B inline editors will. |
| `release-readiness-copy.ts` | Server-safe (no directive) | Pure data. Importable from server components without RSC proxy mangling. See §1.3 footnote. |

---

## §3 — Extension recipes

Concrete, copy-pasteable how-tos for the most likely future edits. Each recipe names the **owning ticket** so authors can cross-reference the design intent.

### Recipe A — Add a new Block B section to the registry · *PD-879 / PD-904*

1. **Create the section component.** Land it under `src/components/profile-detail/sections/<section-id>/` (new directory; follow the file layout PD-864 reserves there). It should accept `ProfileSectionProps` (`{ profile: DetailProfile }`) and may be a server or client component depending on whether it needs interactivity.
2. **Append the registry entry** in `src/components/profile-detail/section-registry.ts`:

   ```ts
   {
     id: "<url-safe-id>",
     label: "<Sentence-case label>",
     icon: <LucideIcon>,
     priority: <number>,             // see priority guidance below
     description: "<one-line subtitle, optional>",
     Component: <YourComponent>,
   }
   ```

3. **Pick the priority.** v1 sections are spaced by 10 (`10`, `20`, `30`, `40`). Insert between two existing sections by picking a value that sorts where you want (e.g. `25` for "between Medical Records and Health Timeline"). Append at the end with `priority: 50` or higher. Renumbering is **not** required — sort is by `priority` ascending, with stable secondary order preserved.
4. **Do not edit `ProfileDetailShell.tsx` or `page.tsx`.** The registry is the only file the structural shell reads from. PD-864 ADR-3 is explicit about this; an edit to the shell to accommodate a new section is the symptom of a bug in the registry abstraction, not a normal extension.
5. **Update the section's `Component` from `SectionStub` to your real implementation.** Block B replaces stubs in place; the row's `id`, `label`, `icon`, `priority`, `description` should remain stable so URL fragments and the future tab nav (PD-893) keep working.

### Recipe B — Flip from mocks to a real backend · *PD-866 (already implemented)*

1. Set `NEXT_PUBLIC_USE_MOCK_API=false` in `.env.local`.
2. Set `NEXT_PUBLIC_API_BASE_URL=https://your-backend.example.com/api` in `.env.local`.
3. Restart the Next.js dev server (env vars are inlined at module load).
4. **Verify wired endpoints.** Today only `/profiles/:id` is wired (this surface). Other surfaces (e.g. the family-vault grid) are independent — see their own docs. With the flag flipped, an unwired endpoint will throw `ApiError(status: 0)` from `apiFetch`'s network-error branch.
5. **404 semantics.** `getProfileById` opts into `treat404AsNull: true` so a backend 404 surfaces as `not-found.tsx`, not `error.tsx`. Any other non-2xx response surfaces as `error.tsx` via the thrown `ApiError`.
6. **Schema drift surfaces loudly.** A backend response that doesn't match `ProfileDtoSchema` will throw `ZodError`, which `error.tsx` catches and the segment renders with the standard retry CTA. The `console.error` in `error.tsx` carries the full Zod issue list for debugging.

### Recipe C — Add or edit a mock fixture · *Inside the mock toggle*

1. **For an existing canonical id** (one of the seven from PD-864 §7), edit the entry in `src/lib/api/_mocks/profile-fixtures.ts` → `SEEDED_PROFILES_DTO`. Keep it conformant to `ProfileDtoSchema` — the resolver `parse(...)` will throw if you don't, which both fails fast in dev and protects QA snapshots.
2. **For a new canonical id**, add a new key to `SEEDED_PROFILES_DTO`. Decide if it should also surface in the family-vault grid mock (`src/lib/api/_mocks/family-profile-fixtures.ts` — separate fixture file for the list endpoint); the two are independent today.
3. **For ad-hoc QA**, just visit `/family-vault/<any-id-not-in-the-seed-set>`. `synthesizeProfileDto(id)` returns a deterministic `is_newly_created: true` profile so the wizard → Success → primary CTA flow renders a coherent destination today (PD-846).
4. **For the not-found state**, visit `/family-vault/not-found-test`. The `NOT_FOUND_TEST_ID` constant is the single reserved id that resolves to `null` in mock mode.

### Recipe D — Change the avatar palette · *Cross-cutting (PD-866 owned)*

1. Edit `src/lib/profile-detail/avatar-gradients.ts` → `AVATAR_GRADIENTS`. **Append-only**: adding a colour at the end shifts no existing seeds. Inserting in the middle or removing a colour shifts every seed past that index — canonical fixtures will visually drift, and QA snapshots will fail.
2. To re-seed canonical profiles intentionally (e.g. you want `sophia` to land on a specific gradient), edit the `avatar_color_seed` field in the relevant fixture. Both `_mocks/profile-fixtures.ts` and `_mocks/family-profile-fixtures.ts` carry an `avatar_color_seed` per profile.
3. The hash function (`hashSeed`) is documented as deterministic across server / client / test / QA — do **not** change it without coordinating with PD-868 QA snapshots. If you change it, every canonical seed shifts and every QA snapshot must be regenerated.

### Recipe E — Tune cache TTL or override per-call · *PD-866 surface*

- **Global default.** Edit `DEFAULT_REVALIDATE_SECONDS` in `src/lib/api/config.ts`. Affects every call that does not pass an explicit `revalidate` in its `apiFetch` options.
- **Per-call override.** Pass `revalidate: <seconds>` (or `0` to opt out of caching for that specific request) in the second arg to `apiFetch`. Example use case: a session-bound endpoint that should never cache.
- **On-demand invalidation.** Use the `profileCacheTag(id)` helper to invalidate a single profile from a future mutation handler:

  ```ts
  // inside a future POST/PATCH handler under PD-879
  import { revalidateTag } from "next/cache";
  import { profileCacheTag } from "@/lib/api/profile";
  // ...after a successful write...
  revalidateTag(profileCacheTag(profileId));
  ```

### Recipe F — Customise `error.tsx` retry behaviour · *Per-segment*

`error.tsx` calls Next.js's `reset()` callback to re-mount the segment and re-run the server component. For richer behaviour:

- **Add a backoff** by wrapping the `reset()` invocation in your own state (e.g. disable the button for 1s after a click).
- **Distinguish error kinds** in the `useEffect` log block by checking `error instanceof ApiError` (via `isApiError(error)` for cross-bundle safety) vs. `ZodError`. `ApiError` carries `status`, `endpoint`, and parsed `body`; a `ZodError` carries `issues[]` with full path info.
- **Surface different copy per kind** — only do this if the underlying ticket explicitly calls for it. PD-866 deliberately keeps the surface uniform: the user sees the same calm retry regardless of cause, which matches the family-vault surface's tone (PD-864 ADR-4, §6 state copy).

### Recipe G — Populate the `nav` slot · *PD-893 (Block C)*

1. **Create the tab-nav component** as a `"use client"` island under `src/components/profile-detail/` (e.g. `ProfileSectionTabs.tsx`).
2. **Read the same registry** the sections do: `import { getOrderedProfileSections } from "@/components/profile-detail"`. The "registry as single source of truth" invariant (PD-864 ADR-3) means tab list and section list **cannot disagree** at runtime.
3. **Pass it into the shell's `nav` slot** from `page.tsx`:

   ```tsx
   <ProfileDetailShell
     // ...
     nav={<ProfileSectionTabs sections={sections} />}
     sections={/* ...same as today... */}
   />
   ```

4. The shell's responsive grid auto-switches from single-column to sticky-rail layout when `nav` is non-null. No shell edit required (PD-864 ADR-5).
5. Implement the WAI-ARIA tab pattern documented in PD-864 ADR-6 (`role="tab"` on buttons, `role="tabpanel"` on the section regions, `aria-labelledby` cross-link). The section regions in `page.tsx` already carry stable `id="section-<slug>"` and `aria-labelledby="section-<slug>-heading"` attributes — Block C can target them without page edits.

---

## §4 — Local dev runbook

### 4.1 Required environment

Copy `.env.example` to `.env.local`. Defaults are tuned for **mock-first** local development, so the surface works out of the box with no backend running.

| Variable | Default | When you change it |
|---|---|---|
| `NEXT_PUBLIC_USE_MOCK_API` | `true` | Set to `"false"` once a real backend is reachable. See Recipe B. |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:3001/api` | Only consumed when the flag above is `false`. Trailing slashes are stripped. |

Restart `npm run dev` after editing env vars — they are inlined at module load.

### 4.2 Surface state probes (mock mode)

| To see this state | Visit this URL | What you'll see |
|---|---|---|
| **Success — seeded canonical profile** | `/family-vault/sophia` (or `self`, `james`, `margaret`, `baby-liam`, `uncle-robert`, `son-ethan`) | Hero with the seeded display name + relationship + readiness badge; four `SectionStub` cards. |
| **Success — synthesized "newly created"** | `/family-vault/aaaa-bbbb-cccc-dddd` (or any `crypto.randomUUID()` output, or any unknown string) | Hero with placeholder name `Newly created profile` + the soft `This profile was just created…` note; same four section stubs. This is the wizard's Success-CTA destination today. |
| **Not-found** | `/family-vault/not-found-test` | `not-found.tsx` renders with the `Profile not found` heading and the back-to-vault CTA. |
| **Error** | Temporarily corrupt a fixture in `src/lib/api/_mocks/profile-fixtures.ts` (e.g. set `profile_type: "wizard"`, an unknown enum value) and visit `/family-vault/<that-id>`. The `ProfileDtoSchema.parse(...)` throws `ZodError`; `error.tsx` catches it. **Revert the fixture immediately** — the parse runs in mock mode too, so a left-behind corruption breaks every seeded route. |

### 4.3 Smoke commands

```bash
# Type check (skip libs for speed; matches CI signal)
npx tsc --noEmit --skipLibCheck

# Lint (Next.js ESLint config; auto-fix where safe)
npx next lint --dir src
npx eslint --fix <path/to/file>

# Dev server (watch mode, hot reload)
npm run dev
```

Two pre-existing TypeScript errors live under `src/components/family-vault/IncompleteSetupBanner.tsx` and `src/components/ui/Drawer.tsx`. They predate PD-864 and are out of scope for both PD-865 and PD-866. Treat them as a known baseline; do not delete them silently if you happen to fix something nearby — they have their own ticket queue.

### 4.4 Verifying the mock-vs-real switch

When you flip `NEXT_PUBLIC_USE_MOCK_API` to `"false"` without setting `NEXT_PUBLIC_API_BASE_URL`, `apiFetch`'s `assertConfigured` throws an explicit `Error` with the misconfiguration message. This is intentional — the surface fails loudly rather than silently sending requests to `https:///profiles/sophia`.

When you flip it back to `"true"` (or unset it entirely), the next request is served from mocks. No restart required if the dev server has not been killed *between* the two flips, but a restart is required to bind a fresh `API_BASE_URL`.

---

## §5 — Verification matrix

Smoke tests performed under PD-865 + PD-866. PD-868 will land the full QA matrix (cross-device, screen-reader walkthroughs, profile-shape × device permutations); this section is the **engineer-side** baseline.

| # | Scenario | Mode | Outcome | Verified by |
|---|---|---|---|---|
| 1 | Navigate to `/family-vault/sophia` (seeded canonical id) | Mock | Renders hero + four sections + readiness pill | PD-865 manual smoke |
| 2 | Navigate to `/family-vault/self` (seeded id with no readiness state) | Mock | Renders hero + four sections, no readiness pill | PD-865 manual smoke |
| 3 | Navigate to `/family-vault/aaaa-bbbb-cccc-dddd` (synthesized) | Mock | Renders hero with `Newly created profile` + soft note + four section stubs | PD-865 manual smoke |
| 4 | Navigate to `/family-vault/not-found-test` | Mock | `not-found.tsx` renders with breadcrumb + heading + CTA | PD-865 manual smoke |
| 5 | Navigate to a deliberately corrupted fixture id | Mock | `error.tsx` renders; `console.error` carries a `ZodError` with `issues[]` pointing at the bad field | PD-866 manual smoke (then reverted) |
| 6 | Wizard → Success → `Go to Profile` CTA round-trip | Mock | Wizard's `crypto.randomUUID()` lands on the synthesized hero; PD-846 contract holds | PD-865 manual smoke |
| 7 | `tsc --noEmit --skipLibCheck` passes for every PD-865/PD-866-touched file | n/a | 0 new errors. Pre-existing baseline (Drawer + IncompleteSetupBanner) unchanged. | PD-865 + PD-866 close-out |
| 8 | `next lint` passes for every PD-865/PD-866-touched file | n/a | 0 new errors. Pre-existing `no-console` warnings on dashboard / family-vault pages unchanged. | PD-865 + PD-866 close-out |
| 9 | Mock-on with unset `API_BASE_URL` does not throw at boot | Mock | App boots, all routes work — `apiFetch` is never called in mock mode. | PD-866 manual smoke |
| 10 | `apiFetch` called accidentally in mock mode | Mock | Throws an explicit `Error` naming `NEXT_PUBLIC_USE_MOCK_API` so the wiring bug fails loudly | PD-866 unit-level safety check |

**Deferred to PD-868 (cross-device / a11y test plan):**

- Screen-reader heading-jump traversal (NVDA `H` key, VoiceOver rotor, TalkBack reading-by-headings) per PD-864 ADR-6.
- Touch-target audit (≥ 44×44px) on mobile.
- Reduced-motion audit (no animations should run when `prefers-reduced-motion: reduce`).
- Keyboard-only navigation flow across the 7 canonical profiles + the synthesized + not-found states.
- Sticky-rail behaviour when Block C lands (premature today; ratified for the future test pass).
- Profile-shape × device matrix (16+ scenarios per PD-864 deferred-decisions item 9).

---

## §6 — Known limitations + forward references

This section names **what this surface deliberately does not do today** and points at the ticket where each gap is owned. PD-864's deferred-decisions table (its end of doc) is the canonical list — the entries below are the ones a typical extension author needs at hand.

| Limitation | Owning ticket | Notes |
|---|---|---|
| All four section bodies are stubs | [PD-879](https://glonextech.atlassian.net/browse/PD-879) (Block B) | Replace each registry entry's `Component` field. See Recipe A. |
| No tab navigation chrome | [PD-893](https://glonextech.atlassian.net/browse/PD-893) (Block C) | Populate the shell's `nav` slot. See Recipe G. The shell already supports both layouts via the `nav?` prop. |
| No edit affordances (hero, sections) | [PD-904](https://glonextech.atlassian.net/browse/PD-904) (PART 2) | Will land alongside the read-only Release Key surface integration. |
| `breadcrumb.profile` reads `Profile` (not the display name) | [PD-855](https://glonextech.atlassian.net/browse/PD-855) → PART 2 polish | Ratified provisional in PD-864 §6. PART 2 will swap to the real display name. |
| `loading.tsx` does not match the *exact* Block B/C content shape | [PD-879](https://glonextech.atlassian.net/browse/PD-879) / [PD-893](https://glonextech.atlassian.net/browse/PD-893) | Today it matches the stub-only shell shape. As Block B / C land, the skeleton will be tuned to match their actual content. |
| Cross-device + a11y test plan | [PD-868](https://glonextech.atlassian.net/browse/PD-868) | Engineer-side smoke (§5) is the baseline; PD-868 is the formal QA pass — see [`docs/qa/pd-868-profile-detail-cross-device-test.md`](../qa/pd-868-profile-detail-cross-device-test.md). |
| Surface-wide microcopy ratification | [PD-855](https://glonextech.atlassian.net/browse/PD-855) | All current strings are inline-ratified (PD-864 §6). PD-855 will issue a surface-wide spec; conflicts there win and `pd-864 §6` becomes a referenced subset. |
| Telemetry hooks (section-render, error rates) | When telemetry infra lands | `error.tsx` already calls `console.error(...)` with the structured error so a future hook can be added in one place. |
| Real-time updates (WebSocket / polling) | When backend supports it | Today's resolver is request-time only. The TanStack Query layer (`useProfile`) is wired and ready to receive `refetchInterval` / `refetchOnReconnect` per-call when needed. |
| Cache-tag invalidation on mutations | [PD-879](https://glonextech.atlassian.net/browse/PD-879) (first mutation owner) | The tag (`profile:<id>`) is in place; the `revalidateTag` call lands with the first POST/PATCH handler. See Recipe E. |
| Print stylesheet | Future polish ticket | Out of scope for PART 1. |

PD-864's full deferred-decisions table (15 entries) remains the canonical inventory; do not duplicate it here. When updating that table, also update the relevant row above so this doc keeps pointing at live tickets.

---

## §7 — Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-867 | Initial publication. File inventory enumerates everything that landed under PD-865 (page structure: shell, hero, registry, stub, loading, not-found, mock resolver, domain types, avatar-gradient module) and PD-866 (data fetching: DTO, mapper, API config / errors / fetch / resource / mocks, query hook, query provider, layout wireup, `error.tsx`, `release-readiness-copy.ts` extraction). Request-lifecycle diagram captures the URL → page → resolver → mapper → shell → registry chain plus the four state branches (loading, success, not-found, error). Seven extension recipes cover the most common future edits (add a section, flip mock→real, edit a fixture, change palette, tune cache, customise error retry, populate nav slot for Block C). Local-dev runbook documents env vars, the four state probes, smoke commands, and the mock-vs-real switch behaviour. Verification matrix records the engineer-side smoke tests; PD-868 owns the formal QA pass. |
