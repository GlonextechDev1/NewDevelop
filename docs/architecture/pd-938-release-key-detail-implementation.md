# PD-938 — Release Key Detail Drawer/Modal Implementation Reference

> **Parent story:** [PD-934 — Task 10.5 — Build Release Key Detail Drawer / Modal](https://glonextech.atlassian.net/browse/PD-934) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-938 — Document Release Key Detail Drawer/Modal Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-938) — operational close-out reference for the cluster shipped under PD-939 (microcopy + explanatory content), PD-935 (component build + telemetry amendment + barrel re-export + card embed), PD-936 (visual clarity + accessibility audit + audit-driven hover-state correction), and PD-937 (cross-device QA plan).
>
> **Companion documents:**
>
> - [`docs/usability/pd-939-release-key-detail-copy.md`](../usability/pd-939-release-key-detail-copy.md) — the **microcopy & explanatory content spec**. Authoritative source for *what* every string says, *how* the 5 universal pillars decompose the Release Key concept (whatReleaseMeans → whatChangesWhenReleased → privacy → continuity → independence), *why* state variation is confined to a single state-aware lens paragraph (PD-939 §4.4), and *which* tone gates the drawer must honour (U+2019 apostrophes, U+2014 em-dashes, banned-strings register, 13-paragraph reversibility check, declarative-only stance). Appendix A.1 is the verbatim copy table mirrored by `release-key-detail-copy.ts`; Appendix B.1 is the 5-variant state-aware lens register; Appendix C.1 is the verbatim mirror of the `hero-telemetry.ts` 10th-surface enum amendment.
> - [`docs/usability/pd-936-release-key-detail-accessibility.md`](../usability/pd-936-release-key-detail-accessibility.md) — the **visual clarity & accessibility audit**. Ratifies the 8 load-bearing ADRs re-stated in §5 below; the dual heading-outline (drawer-closed: card outline; drawer-open: dialog outline with 1 `<h2>` + 6 `<h3>`); the dual landmark-outline (page region + nested dialog with 6 nested regions); the 17-pair contrast matrix (all ≥ AA post-correction); the 6-AT predicted-announcement matrix (PD-937 Appendix F converts to captured); the audit-driven `hover:text-primary-strong` → `hover:text-primary/80` correction (§3.7 / §8.4); the out-of-scope `Drawer.tsx` `aria-label` duplicate-name pattern routed to a future hardening ticket (§8.5.1).
> - [`docs/qa/pd-937-release-key-detail-cross-device-test.md`](../qa/pd-937-release-key-detail-cross-device-test.md) — the **verified contract**. 18 executable scenarios (S1–S18), 8 console probes (P1–P8 — mirrored in §6 below), per-fixture × per-viewport render matrix (8 × 5 = 40 cells), per-AT × per-browser captured-announcement matrix (replaces PD-936 Appendix F's predictions), 14 closed limitations.
> - [`docs/architecture/pd-931-release-key-status-card-implementation.md`](./pd-931-release-key-status-card-implementation.md) — the **immediate structural precedent**. The Release Key Status Card is the 9th page-level surface (this drawer is the 10th, sharing the card's host); PD-931 authored the pure-server-component, forward-declared-telemetry, "every-string-from-a-copy-constant" pattern that PD-935 mirrors and adapts. The key divergence: the card has zero focusable descendants; the drawer's host card now has exactly one (the trigger) — PD-931 ADR-4's "zero focusable descendants" stance is deliberately relaxed by exactly one stop here. PD-931 Recipe B is partially activated by this cluster (the wider 5-CTA Recipe B remains forward-declared).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](./pd-867-profile-detail-implementation.md) — the **parent route's** implementation reference. The drawer is mounted via portal at `document.body`, so it lives **outside** the shell's slot system (`hero` / `nav` / `sections`) — the trigger is embedded inside `ReleaseKeyStatusCard` (which lives in `sections`), but the drawer panel itself is a portal-rendered modal. PD-867's slot opacity contract (the shell does not inspect its children) accommodates the trigger's client-component embed without shell edits.
> - [`docs/architecture/pd-829-release-key-intro-design.md`](./pd-829-release-key-intro-design.md) — the **upstream conceptual precedent**. ADR-1 of PD-829 rejected the drawer/modal shape for the *intro* surface (a wizard-step preview) but explicitly made an exception for future, richer surfaces — the Release Key Detail Drawer is that exception. PD-829's tone register (declarative-only, dependent-inclusive on `childManaged`, no soothing-reassurance interpolation) is inherited by PD-939 / PD-935.
>
> **Reading order.** If you are landing on this surface for the first time, read **PD-867 → PD-931 → PD-939 → PD-935 (the file under it) → PD-938 (this doc) → PD-936 → PD-937 → the file you are about to edit**. PD-867 explains *what the route looks like*; PD-931 explains *the host card's contract* and *the resolver the drawer's lens variant keys off*; PD-939 explains *what every string says, why the pillars are state-agnostic, and which trigger surface is active at v1*; PD-935 (the implementation PR) is the file diff; PD-938 (this doc) tells you *which file does what* and *how to extend or upgrade each piece safely*; PD-936 owns the a11y contract; PD-937 owns the runtime verification; the file's leading comment carries the same context inline.

---

## Status

| Subtask | Status | Owning ticket | This-doc coverage |
|---|---|---|---|
| Microcopy & explanatory content spec | Shipped | [PD-939](https://glonextech.atlassian.net/browse/PD-939) | §1 — File inventory (consumes Appendix A.1 verbatim) · §4.2 — Copy lookup |
| Drawer body component (`ReleaseKeyDetailDrawer.tsx`) | Shipped | [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory · §2 — Request lifecycle · §3 — Component composition · §4 — Data flow |
| Drawer trigger component (`ReleaseKeyDetailDrawerTrigger.tsx`) | Shipped | [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory · §2.3 — Trigger click lifecycle · §3 — Component composition · §4 — Data flow · §5 — ADR-1 |
| Microcopy module (`release-key-detail-copy.ts`) | Shipped | Absorbed into [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory · §4.2 — Copy lookup |
| Telemetry extension (`hero-telemetry.ts` 10th-surface amendment + `fromState` payload) | Shipped — **2 active emitters at v1; 6 forward-declared** | Absorbed into [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory · §2.3 — Emit lifecycle · §5 — ADR-6 · §7 — Recipe B |
| Card embed (`ReleaseKeyStatusCard.tsx` trigger insertion) | Shipped — **card now has exactly 1 focusable descendant** | Absorbed into [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory · §2.1 — Page composition · §5 — ADR-1 |
| Barrel re-exports (`profile-detail/index.ts`) | Shipped | Absorbed into [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — File inventory |
| Hover-state correction (`hover:text-primary/80`) | Shipped — **audit-driven correction during PD-936** | Absorbed into [PD-936](https://glonextech.atlassian.net/browse/PD-936) | §1 — File inventory · §5 — ADR-8 |
| Visual clarity & accessibility audit | Shipped | [PD-936](https://glonextech.atlassian.net/browse/PD-936) | §5 — ADRs (re-stated verbatim) · §8 — Verified contract |
| Cross-device QA plan | Shipped | [PD-937](https://glonextech.atlassian.net/browse/PD-937) | §6 — Runbook (mirrors P1–P8) · §8 — Verified contract (cross-references S1–S18) |
| Implementation reference (this doc) | In progress | [PD-938](https://glonextech.atlassian.net/browse/PD-938) | — |
| `transferPending` lens variant activation (visible union widens, 6th key added) | Deferred — pending upstream transfer/release mechanism ticket | — | §5 — ADR-4 · §7 — Recipe A · §9 — Known limitations |
| Pillar-read telemetry activation (6 forward-declared ids; IntersectionObserver-based) | Deferred — pending analytics product call on read-depth tracking | — | §5 — ADR-6 · §7 — Recipe B · §9 — Known limitations |
| In-body per-state CTAs (5 forward-declared CTAs; full Recipe B from PD-931) | Deferred — pending authority-workflow surfaces | — | §5 — ADR-3 · §7 — Recipe C · §9 — Known limitations |
| Analytics provider integration (replaces `console.info` sink) | Deferred — when telemetry infra lands; coupled with PD-931 Recipe D | — | §7 — Recipe D (coupled) · §9 — Known limitations |
| `Drawer.tsx` `aria-label` hardening (move duplicate-name to `aria-labelledby`) | Deferred — out-of-scope for PD-934 cluster; routed to future shared-component ticket | — | §5 — ADR-5 · §9 — Known limitations |

This doc is **descriptive of what landed**, not prescriptive of what to build next. New design decisions belong in a new usability spec; microcopy belongs in PD-939 §4 + Appendix A.1; QA scenarios belong in PD-937; ADRs belong in PD-936 §3.

---

## §1 — File inventory (PD-934 cluster diff)

Every file that exists in service of the Release Key Detail Drawer as of this writing. Grouped by layer; each row names the **owning subtask**, the **file's role**, and the **spec section** that ratifies it.

### 1.1 Drawer UI layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `ReleaseKeyDetailDrawer.tsx` | New | PD-935 | **Client component** (`"use client"` directive at line 1). Renders the drawer body — intro paragraph, 5 universal pillars (each: `<section aria-labelledby>` + `<h3>` + body `<p>` + 3-bullet `<ul>`), 1 state-aware lens block (`<section aria-labelledby="release-detail-lens">` + `<h3>` + variant `<p>`), and the italic trust footer. Three `<hr aria-hidden>` dividers separate the four segments (intro / pillars / lens / trust). Wraps `src/components/ui/Drawer.tsx` for the centered-modal portal + focus trap + Escape close + backdrop click + 250ms scale-translate. Body has zero focusable descendants of its own; the only focusable element in the dialog is the close button injected by `Drawer.tsx`'s header. | PD-939 §3 (visual contract), §4 (content inventory), §5 (tone gates); PD-936 §3 ADR-3 (zero-focusable-in-body), ADR-4 (pillar-section-aria-labelledby) |
| `ReleaseKeyDetailDrawerTrigger.tsx` | New | PD-935 | **Client component** (`"use client"` directive at line 1). Owns the drawer's open/close gate via `useState(false)`. Renders the single state-agnostic `Learn about Release Keys` trigger button (visible label) with `aria-label="Open the Release Key explainer"` and a `ChevronRight` icon (`aria-hidden="true"`). On click, calls `setOpen(true)` and emits `trackHeroAction("release-detail-open", { profileId, profileType, fromState })`. On the drawer's `onClose` callback (covers ×, Escape, backdrop click — unified by `Drawer.tsx`), calls `setOpen(false)` and emits `trackHeroAction("release-detail-close", …)`. The trigger contributes exactly **one** focusable descendant to the host card, which previously had zero (PD-931 ADR-4) — a partial activation of PD-931 Recipe B by exactly one stop. Touch-target compliance: `min-h-[44px]`. Hover state: `hover:text-primary/80` (audit-driven correction, see ADR-8). | PD-939 §6.1 (single state-agnostic trigger), §6.4 (invariants); PD-936 §3 ADR-1 (trigger-as-button), ADR-2 (trigger embedded inside the card), ADR-7 (hover-state correction) |
| `release-key-detail-copy.ts` | New | PD-935 | Single source of truth for every string rendered by the trigger + drawer — `trigger.label`, `trigger.ariaLabel`, `header.title`, `header.description`, `intro`, 5-entry `pillars` array (each: `id`, `headline`, `body`, 3-string `bullets`), `lens.title`, 5-key `lens.variants` map (`childManaged \| futureReleaseEligible \| adultTransferPossible \| independentAlready \| privatelyManaged`), `trust`. Type-gated at the lens via `satisfies Record<VisibleStatusCardStateId, string>` (line 113) — adding a 6th key (e.g. `transferPending`) is a TypeScript error. `as const` locks the literal types and produces the `ReleaseKeyDetailCopy` and `ReleaseKeyDetailPillarId` (5-member union derived from the pillars' `id` fields) public types. Plain TS module (no `"use client"`) so server components can import the constant for forward-compat SSR rendering. Imports `VisibleStatusCardStateId` from `release-key-status-card-copy` for the type-level link to PD-931 ADR-3's resolver type-gate. | PD-939 Appendix A.1 (verbatim copy mirror), Appendix B.1 (5-variant lens register); PD-936 §3 ADR-4 (pillar id slugs derive telemetry slugs) |

### 1.2 Telemetry layer — `src/lib/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `hero-telemetry.ts` | Amended | PD-935 | Adds the **10th** closed-enum `RELEASE_KEY_DETAIL_ACTION_IDS` (2 active ids: `release-detail-open`, `release-detail-close`) + 6 forward-declared (commented-out) ids: 5 `release-detail-pillar-read-*` + 1 `release-detail-lens-read`. Adds the sibling `ReleaseKeyDetailActionId` type, and widens `ProfileDetailActionId` to include the new member. Also extends `HeroActionContext` with an optional `fromState?: string` field — populated by the drawer's open/close emitters with the resolved `VisibleStatusCardStateId` so analytics can answer *"which release-readiness state drives the most explainer opens?"*. The extension is backward-compatible — the 9 prior surfaces never set `fromState`; the field is suppressed from the emitted breadcrumb when undefined (`hero-telemetry.ts:533`). | PD-939 Appendix C.1 (verbatim amendment); PD-936 §3 ADR-6 (10th-surface enum), §6 (`fromState` payload extension) |

### 1.3 Card host layer — `src/components/profile-detail/`

| File | Status | Owner | Role | Spec |
|---|---|---|---|---|
| `ReleaseKeyStatusCard.tsx` | Amended | PD-935 | One import line added (`import ReleaseKeyDetailDrawerTrigger from "./ReleaseKeyDetailDrawerTrigger";` at line 88). One JSX element added inside `<CardContent>`, immediately after the outlook `<p>` (lines 186–190): `<ReleaseKeyDetailDrawerTrigger profileId={profile.id} profileType={profile.profileType} lensState={stateId} />`. The card transitions from "zero focusable descendants" (PD-931 ADR-4) to "exactly one focusable descendant" (the embedded trigger button). The `data-state` attribute, the per-state `STATE_VISUAL` lookup, the badge variant + dot, the headline / explainer / outlook strings, the heading-cluster `<h2>` + intro `<p>`, and the `<section aria-labelledby="release-key-status-heading">` landmark — all unchanged. The card remains a **server component** (no `"use client"` leaks in); only the trigger subtree hydrates. | PD-939 §6.1 (single trigger placement); PD-936 §1.4 (tab-order delta — exactly +1 stop) |
| `index.ts` | Amended | PD-935 | Five new re-exports added: `RELEASE_KEY_DETAIL_COPY` (value), `type ReleaseKeyDetailCopy`, `type ReleaseKeyDetailPillarId` (lines 76–80), `default as ReleaseKeyDetailDrawer`, `default as ReleaseKeyDetailDrawerTrigger` (lines 88–89). Alphabetical clustering preserved (placed between the `recent-activity-handlers` block and the existing `RELEASE_KEY_STATUS_CARD_COPY` block). | n/a — mechanical |

### 1.4 Inherited / shared dependencies (no edits — read-only usage)

| File | Role to the drawer |
|---|---|
| `src/components/ui/Drawer.tsx` | The shared modal primitive — portal-rendered to `document.body` with `z-index: 99999`, focus trap (line 56–82), Escape close (line 58–61), backdrop click (line 120), 250ms scale-translate entrance + 200ms backdrop fade (lines 128–154), body-scroll lock (line 88), focus restoration (line 99). The drawer body's `aria-label={title}` is set from the `title` prop; this creates the duplicate-name pattern with the visible `<h2>` (PD-936 §8.5.1 — out-of-scope finding, routed to a future hardening ticket). PD-935 inherits this contract verbatim with no Drawer edits. |
| `src/components/profile-detail/release-key-status-card-copy.ts` | Exports `resolveStatusCardState(profile)` (the pure pass-through resolver — PD-931 ADR-1) and the `VisibleStatusCardStateId` type (5-member union excluding `transferPending`). The drawer's `lensState` prop is typed as `VisibleStatusCardStateId`; the trigger calls `resolveStatusCardState(profile)` upstream (in `ReleaseKeyStatusCard.tsx`) and forwards the resolved value as a prop — neither the trigger nor the drawer re-derives. PD-931 ADR-1's "single source of truth" invariant cascades through this cluster. |
| `src/lib/profile-detail/hero-telemetry.ts` (consumer side) | The drawer trigger calls `trackHeroAction("release-detail-open", { profileId, profileType, fromState: lensState })` and the parallel `release-detail-close`. Two active call sites at v1; the 6 forward-declared ids exist as commented-out tuple members for future activation. |
| `src/components/family-vault/FamilyProfileCard.tsx` | Re-exports the `ProfileType` union — consumed by the trigger's prop surface (`profileType: ProfileType`). |
| `src/components/profile-detail/ReleaseKeyStatusCard.tsx` | The trigger's host. The card composes the trigger inside `<CardContent>` and forwards `profileId` / `profileType` / `lensState` from the resolved card state. |
| `lucide-react` | The trigger imports `ChevronRight` (icon to the right of the trigger label). Renders with `size={14}` and `aria-hidden="true"`. |

### 1.5 Files explicitly **not** touched

| File | Why |
|---|---|
| `src/components/ui/Drawer.tsx` | The shared modal primitive is consumed verbatim. The duplicate-name `aria-label` pattern (§5 ADR-5) is routed to a future hardening ticket affecting all Drawer consumers — PD-934 cluster scope is the new drawer surface, not the shared component. |
| `src/app/(protected)/family-vault/[profileId]/page.tsx` | Page composition is unchanged — the trigger is embedded inside the host card; the drawer is portal-rendered. The `sections` slot composition order from PD-931 ADR-6 (Hero → SummaryCards → ReleaseKeyStatusCard → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections) is preserved. |
| `src/app/(protected)/family-vault/[profileId]/loading.tsx` | The skeleton is unchanged — the drawer is opt-in via the trigger; there is no entry skeleton. The host card's skeleton (PD-931 §1.4) does not include a CTA-skeleton bar yet. |
| `src/components/profile-detail/release-key-status-card-copy.ts` | The card's microcopy module is consumed structurally (via the `VisibleStatusCardStateId` type re-import) but its copy + resolver are not edited. The drawer's lens variants are authored in `release-key-detail-copy.ts`, separately from the card's badge / headline / explainer / outlook. |
| `src/components/profile-detail/section-registry.ts` | The drawer is **not** a registry entry. The registry-length-parity invariant (PD-855 §F §8) remains at N=6. |
| `src/components/profile-detail/ProfileSectionNav.tsx` | The drawer is a modal-mounted explanation surface, not a registry section; no nav slot. |
| `src/lib/api/_mocks/profile-fixtures.ts` | Fixture set unchanged. The drawer's lens variant resolver re-uses `resolveStatusCardState(profile)` — every fixture covered by PD-931 §6.1 is exercisable for the drawer too (5 variants covered: `privatelyManaged`, `futureReleaseEligible`, `independentAlready`, `adultTransferPossible`, `childManaged`). |
| `src/lib/profile-detail/types.ts` + `src/lib/dto/profile.ts` + `src/lib/mappers/profile.ts` | No DTO / mapper / type changes — the drawer reads `profile.id`, `profile.profileType`, and the resolved `lensState` (passed through as a prop, not re-derived). All three were already present on `DetailProfile`. |
| `src/components/family-vault/release-readiness-copy.ts` | The release-readiness state taxonomy is consumed via `VisibleStatusCardStateId` (the card's resolver type) — not re-imported here. The drawer's lens variants are authored verbatim in `release-key-detail-copy.ts`. |
| `src/components/family-vault/CreateProfileWizard.tsx` | The upstream `getReleaseReadinessState(relationship, controlModel)` predicate is the source of truth (PD-931 ADR-1); the drawer never re-derives. |

---

## §2 — Request lifecycle

### 2.1 Page composition (PD-867 §4 / PD-931 §2.1)

1. A browser navigates to `/family-vault/:profileId`.
2. Next.js App Router resolves the dynamic segment; `page.tsx` (server component) runs.
3. The page awaits `params`, fetches `ProfileDto` via `getProfileById(profileId)`, calls `notFound()` if null, otherwise maps DTO → `DetailProfile`.
4. `<ProfileDetailShell>` is rendered with `hero`, `nav`, and `sections` slots.
5. The `sections` slot renders, in order:
    * `<ProfileSummaryCards profile={profile} />` (client component — hydrates).
    * **`<ReleaseKeyStatusCard profile={profile} />` (server component — flattened into the RSC payload at SSR; carries an embedded `<ReleaseKeyDetailDrawerTrigger>` client subtree that hydrates).**
    * `<QuickActionStrip profile={profile} />` (client component — hydrates).
    * `<RecentActivityPanel profile={profile} />` (server component).
    * `<SuggestedNextActionsPanel profile={profile} />` (server component).
    * `{sections.map(…)}` — 6 server-component sections from the registry.

The page composition order is unchanged from PD-931 — only the host card's body grew by one trigger element. The trigger contributes exactly +1 Tab stop to the page (PD-936 §1.4); the drawer's panel + close button live behind a portal at `document.body` and only become tab-reachable when the drawer is open.

### 2.2 Initial render (drawer-closed)

At first paint, only the trigger renders inside the host card. The drawer is mounted to `document.body` via `createPortal` only when `open === true` (`Drawer.tsx` line 104 — `if (!portalTarget || !open) return null`).

The trigger's rendered DOM (inside `<CardContent>` at the bottom of the card body):

```html
<div class="flex justify-end">
  <button type="button"
          aria-label="Open the Release Key explainer"
          class="inline-flex min-h-[44px] items-center gap-xs rounded-md
                 px-xs py-xs text-sm font-medium text-primary
                 transition-colors hover:text-primary/80
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
    Learn about Release Keys
    <svg aria-hidden="true" class="lucide-chevron-right" width="14" height="14">…</svg>
  </button>
</div>
```

The trigger's `min-h-[44px]` enforces touch-target compliance (WCAG 2.5.5). The `:focus-visible` outline composes with the foreground `text-primary` class to produce a 2px primary-coloured ring on keyboard focus. The `:hover` shifts foreground to `text-primary/80` — a mild but visible delta (5.5:1 → 4.7:1 contrast against `bg-card`, both clear AA per PD-936 §5.5).

The drawer panel is **absent from the DOM** at first paint. There is no portal mount, no backdrop, no panel — `Drawer.tsx`'s early-return at `!open` ensures zero DOM cost when the drawer is closed.

### 2.3 Trigger click → drawer open lifecycle

When the user clicks the trigger:

1. **Synchronous click handler** (`ReleaseKeyDetailDrawerTrigger.tsx:73–80` — `handleOpen`):
    * `setOpen(true)` schedules a re-render.
    * `trackHeroAction("release-detail-open", { profileId, profileType, fromState: lensState })` emits the open event. The `console.info("[hero-action]", { action: "release-detail-open", profileId, profileType, fromState: <stateId>, at: <ISO> })` breadcrumb fires synchronously inside `trackHeroAction()` (`hero-telemetry.ts:524–536`).
2. **Re-render** — `<ReleaseKeyDetailDrawer open={true} onClose={handleClose} lensState={…} />` is mounted with `open === true`.
3. **Drawer mount** (`Drawer.tsx:30–38` — top of component):
    * `useEffect` at `Drawer.tsx:44–46` sets `portalTarget = document.body` (runs once; cached).
    * `useEffect` at `Drawer.tsx:48–54` schedules `setVisible(true)` on the next animation frame.
4. **Portal render** (`Drawer.tsx:104–192`) — `createPortal(<div … />, document.body)` mounts the backdrop + panel at `document.body`. The backdrop fades from `opacity: 0` → `1` over 200ms; the panel scales+translates from `scale(0.96) translateY(8px)` opacity 0 → `scale(1) translateY(0)` opacity 1 over 250ms (`Drawer.tsx:128–154`).
5. **Focus management** (`Drawer.tsx:84–102`):
    * `previousFocusRef.current = document.activeElement` captures the trigger as the focus to restore on close.
    * `document.addEventListener("keydown", handleKeyDown)` installs the focus trap + Escape handler.
    * `document.body.style.overflow = "hidden"` locks the body scroll so the user cannot scroll the page behind the modal.
    * `requestAnimationFrame(() => panelRef.current?.focus())` lands focus on the dialog panel (`tabIndex={-1}`). The panel is programmatically focusable but not in the natural Tab order — it serves as the announcement target for SR users (the dialog announcement reads `dialog: What is a Release Key?`).
6. **First-paint contents of the dialog** — the body renders intro paragraph, 5 universal pillars, the state-aware lens block keyed by the `lensState` prop, and the trust footer (see §3.1 React tree).

### 2.4 Drawer close lifecycle (3 paths)

The drawer can be dismissed via three paths, all unified by `Drawer.tsx`'s `onClose` prop (which the trigger sets to `handleClose`):

| Path | Site | Trigger |
|---|---|---|
| × close button | `Drawer.tsx:175–182` `<button aria-label="Close" onClick={onClose}>` | Mouse click or keyboard Enter/Space on the close button |
| Escape key | `Drawer.tsx:56–61` `handleKeyDown` → `onClose()` if `e.key === "Escape"` | Document-level keydown handler installed at open time |
| Backdrop click | `Drawer.tsx:118–120` `<div onClick={onClose} aria-hidden="true">` | Mouse click anywhere outside the panel (the backdrop covers the entire viewport) |

All three paths invoke the trigger's `handleClose` (`ReleaseKeyDetailDrawerTrigger.tsx:82–89`):

1. `setOpen(false)` schedules a re-render.
2. `trackHeroAction("release-detail-close", { profileId, profileType, fromState: lensState })` emits the close event with the same payload shape as the open event.
3. **Re-render** — `<ReleaseKeyDetailDrawer open={false} … />` re-renders with `open === false`.
4. **Drawer cleanup** (`Drawer.tsx:95–102`):
    * `document.removeEventListener("keydown", handleKeyDown)` un-installs the focus trap + Escape handler.
    * `document.body.style.overflow = ""` releases the body scroll lock.
    * `previousFocusRef.current?.focus()` restores focus to the trigger (the element captured at open time).
5. **Portal unmount** — `if (!portalTarget || !open) return null` returns null (`Drawer.tsx:104`); React removes the portal subtree from `document.body`.

The trigger's `:focus-visible` outline reappears after focus restoration (PD-936 §1.6 / §5.4).

### 2.5 No suspense / loading state

Unlike the page-level surfaces, the drawer has no suspense boundary or skeleton. The drawer's content is bundled in the trigger's client chunk; the first time the user clicks the trigger, the drawer mounts synchronously from the same bundle. There is no async data fetch — every string is module-level static.

### 2.6 Server-side rendering posture

The drawer's content is **not rendered server-side at v1**. The trigger is hydrated client-side; the drawer is mounted only after a click. SSR HTML at `/family-vault/:profileId` contains:

* The host card's `<section>` with `<h2>`, intro `<p>`, `<Card data-state>`, badge, headline, explainer, outlook (all server-rendered).
* The trigger's outer wrapper (`<div class="flex justify-end">`) and the `<button>` shell — these *are* present in SSR HTML because the trigger is hydrated, not client-only-mounted.
* No drawer content — the dialog `<h2>`, pillar `<h3>`s, lens, trust footer are all module-level constants in `release-key-detail-copy.ts` but are *not* rendered to HTML at SSR. They appear in the client bundle and only mount when the trigger is clicked.

PD-937 S15 (responsive layout) verifies this: at every viewport, the SSR HTML contains the trigger but not the drawer body. The drawer body appears in the JS bundle (`_next/static/chunks/...`) and only mounts on demand.

---

## §3 — Component composition

### 3.1 React tree (drawer-open state)

```
<ReleaseKeyStatusCard profile={profile}>            (server component — host card)
└─ <section aria-labelledby="release-key-status-heading">
   ├─ <div> (heading cluster — h2 + intro p)
   └─ <Card data-state={stateId} className={visual.accent}>
      └─ <CardContent>
         ├─ (badge + h3 headline + explainer + outlook — see PD-931 §3.1)
         └─ <ReleaseKeyDetailDrawerTrigger                            (client component — hydrates)
                profileId profileType lensState={stateId}>
            ├─ <div class="flex justify-end">
            │  └─ <button type="button" aria-label="Open the Release Key explainer">
            │     ├─ "Learn about Release Keys"
            │     └─ <ChevronRight aria-hidden="true" />
            └─ <ReleaseKeyDetailDrawer open={open} onClose={…} lensState={…}>   (client component — mounted only when open)
               └─ <Drawer open={true} onClose title={"What is a Release Key?"}
                          description={"A calm read on what release means…"}>  (portal-rendered)
                  ├─ (portal mounts at document.body; rendered outside the host card)
                  ├─ <div role="dialog" aria-modal="true" aria-label tabIndex={-1}>
                  │  ├─ <header> ─ <h2>What is a Release Key?</h2>
                  │  │            └ <p>A calm read on what release means…</p>
                  │  │            └ <button aria-label="Close">×</button>
                  │  └─ <div class="flex-1 overflow-y-auto">                    (the body — receives children)
                  │     └─ <div class="flex flex-col gap-lg p-lg">
                  │        ├─ <p>{intro}</p>
                  │        ├─ <hr aria-hidden="true" />
                  │        ├─ {pillars.map(pillar =>
                  │        │    <section aria-labelledby={`release-detail-pillar-${pillar.id}`}>
                  │        │       ├─ <h3 id={…}>{pillar.headline}</h3>
                  │        │       ├─ <p>{pillar.body}</p>
                  │        │       └─ <ul>{pillar.bullets.map(b => <li>{b}</li>)}</ul>
                  │        │    </section>
                  │        │ )}
                  │        ├─ <hr aria-hidden="true" />
                  │        ├─ <section aria-labelledby="release-detail-lens">
                  │        │  ├─ <h3 id="release-detail-lens">{lens.title}</h3>
                  │        │  └─ <p>{lensVariant}</p>
                  │        ├─ <hr aria-hidden="true" />
                  │        └─ <p class="italic">{trust}</p>
                  │  └─ </div>
                  └─ </div>
```

The dialog's body produces 1 `<h2>` (drawer title) + 6 `<h3>`s (5 pillars + 1 lens) — see PD-936 §1.2.2 / Appendix C for the full heading + landmark outline.

### 3.2 Two distinct components, one client subtree

Unlike the host card (PD-931 §3.2 — single flat component), the drawer surface is split across **two** components for a deliberate architectural reason: keeping the host card a server component while still owning the open/close state machinery.

| Component | Layer | Reason for split |
|---|---|---|
| `ReleaseKeyDetailDrawerTrigger.tsx` | Client (open/close gate; emits telemetry) | Owns `useState(false)` + the click handler. Embedded inside the (otherwise server-rendered) `ReleaseKeyStatusCard.tsx` — the card hands off to client only at this boundary. |
| `ReleaseKeyDetailDrawer.tsx` | Client (drawer body) | Renders the explainer content. Could conceivably be server-only (no hooks of its own), but is marked `"use client"` because (a) it's only ever consumed by a client component (the trigger), and (b) it imports `Drawer.tsx` which is itself a client component. The `"use client"` boundary is at the Drawer body for symmetry with the trigger; the actual hydration scope is determined by the deepest `"use client"` boundary anyway. |

This split is the **first** time the profile-detail page introduces a client component embedded inside a server component (PD-867's prior surfaces are uniformly one or the other). The pattern is generalisable — see Recipe C for activating per-state CTAs inside the host card via the same boundary technique.

### 3.3 Module-level constants

Two destructured imports at module scope:

* In `ReleaseKeyDetailDrawerTrigger.tsx:64` — `const { trigger } = RELEASE_KEY_DETAIL_COPY;` — narrows to `{ label, ariaLabel }` for verbatim render.
* In `ReleaseKeyDetailDrawer.tsx:69` — `const { header, intro, pillars, lens, trust } = RELEASE_KEY_DETAIL_COPY;` — narrows to the 5 fields the drawer body consumes (skips `trigger`, which is owned by the trigger component).

No `useMemo` is used — the destructured constants are stable identifiers; the lens variant is a single map lookup (`lens.variants[lensState]`) that's cheaper than memoisation overhead.

### 3.4 Per-pillar property reads

The drawer body iterates over `RELEASE_KEY_DETAIL_COPY.pillars` (5-entry array):

| Field | Read shape | Notes |
|---|---|---|
| `pillar.id` | direct | drives the `aria-labelledby` id (`release-detail-pillar-${pillar.id}`) and the `<h3 id>` — the slug also shapes the forward-declared 5 `release-detail-pillar-read-*` telemetry ids (Recipe B) |
| `pillar.headline` | direct | renders inside the pillar's `<h3>` element |
| `pillar.body` | direct | renders inside the pillar's body `<p>` element |
| `pillar.bullets` | iterated | renders as `<li>` items inside an `<ul>`; 3 bullets per pillar |

The 5 pillars render in a load-bearing order (PD-939 §4.1): whatReleaseMeans → whatChangesWhenReleased → privacy → continuity → independence. Reordering requires synchronised edits to `release-key-detail-copy.ts`, PD-939 §4.1, PD-937 S5 (heading hierarchy expected order), and the future Recipe B's 5 `release-detail-pillar-read-*` telemetry slugs.

### 3.5 Lens variant lookup

```ts
const lensVariant = lens.variants[lensState];
```

Single-index access — no `.find(...)` traversal. The `lensState` prop is typed as `VisibleStatusCardStateId` (5-member union); the `lens.variants` map is `satisfies Record<VisibleStatusCardStateId, string>` (line 113 of the copy module). TypeScript guarantees the lookup is total — every `lensState` value resolves to a string. The resolved `lensVariant` is a single paragraph (~ 50–80 words) rendered inside the lens's body `<p>` element.

There is no fallback string — the type-system guarantees the lookup is total. If the `lensState` prop is ever passed `"transferPending"` (which is excluded by type), TypeScript catches it at the call site; the runtime never sees a missing key.

---

## §4 — Data flow

### 4.1 Prop shapes

**Trigger:**

```tsx
interface ReleaseKeyDetailDrawerTriggerProps {
  profileId: string;
  profileType: ProfileType;
  lensState: VisibleStatusCardStateId;
}
```

**Drawer:**

```tsx
interface ReleaseKeyDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  lensState: VisibleStatusCardStateId;
}
```

The trigger consumes `profileId` and `profileType` for telemetry payload denormalisation (mirrors every other call site in the page-detail family). It consumes `lensState` to forward to the drawer + carry as `fromState` in the telemetry events. It does **not** receive the full `DetailProfile` — keeping the surface narrow for testability and to enforce the resolver-already-ran-upstream invariant (§5 ADR-7).

The drawer consumes `open` / `onClose` from the trigger (the open/close state machinery), and `lensState` for the lens-variant lookup. It does not consume `profileId` or `profileType` — the drawer is profile-agnostic apart from the lens variant; rendering does not need any profile-specific value other than the lens key.

### 4.2 Copy lookup (static, module-level)

`RELEASE_KEY_DETAIL_COPY` is imported once per consumer at module scope:

```ts
// In ReleaseKeyDetailDrawerTrigger.tsx
import { RELEASE_KEY_DETAIL_COPY } from "./release-key-detail-copy";
const { trigger } = RELEASE_KEY_DETAIL_COPY;

// In ReleaseKeyDetailDrawer.tsx
import { RELEASE_KEY_DETAIL_COPY } from "./release-key-detail-copy";
const { header, intro, pillars, lens, trust } = RELEASE_KEY_DETAIL_COPY;
```

Module-level destructuring runs once at module load; the destructured constants are stable for every render. There is no re-fetch, no re-derivation, no string template engine — every string is a literal in the source file.

### 4.3 Lens state forwarding (the resolver re-use)

The drawer's `lensState` originates upstream — in `ReleaseKeyStatusCard.tsx:144`:

```ts
const stateId = resolveStatusCardState(profile);
// …
<ReleaseKeyDetailDrawerTrigger profileId profileType lensState={stateId} />
```

The card calls `resolveStatusCardState(profile)` once per render to drive its own `data-state` attribute, badge variant, accent border, and outlook color. The same value is forwarded as `lensState` to the trigger, which forwards it to the drawer.

This is a **single source of truth** invariant inherited from PD-931 ADR-1: the resolver runs once at the card level; the trigger and drawer are pure consumers. Re-deriving in the drawer (e.g. by accepting a `DetailProfile` prop and calling `resolveStatusCardState` again) would risk drift between the card's accent/badge and the drawer's lens variant — both should always agree.

### 4.4 Telemetry context

The trigger builds a `HeroActionContext` object on every emit:

```ts
trackHeroAction("release-detail-open", {
  profileId,
  profileType,
  fromState: lensState,
});
```

The `fromState` field was added to `HeroActionContext` by PD-935 (`hero-telemetry.ts:497–510`) as an **optional** field — every prior caller (the 9 prior surfaces) never sets it, and `trackHeroAction()` suppresses it from the breadcrumb when undefined (`hero-telemetry.ts:533`). The drawer is the first surface to populate it. Future surfaces can use it for other context dimensions without a type widening (the field is permissively typed `string`, not narrowed to `VisibleStatusCardStateId`).

The emitted breadcrumb shape (visible in DevTools Console under `npm run dev`):

```
[hero-action] { action: "release-detail-open",
                profileId: "margaret",
                profileType: "parent",
                fromState: "adultTransferPossible",
                at: "2026-04-26T20:30:56.867Z" }
```

The 6 forward-declared `release-detail-pillar-read-*` + `release-detail-lens-read` ids exist as commented-out tuple members (`hero-telemetry.ts:452–457`) — their activation is gated on Recipe B (IntersectionObserver-based read-tracking).

### 4.5 No data fetching, no async

The drawer has no async boundaries — no Suspense fallback, no `await` on any network call, no `useEffect` for data loading. All content is module-level static; the only side effect is the telemetry emit on open/close. The drawer's first-paint cost is the time to render the JSX and the time for `Drawer.tsx`'s 250ms scale-translate animation.

---

## §5 — Load-bearing ADRs

Eight architectural decisions that define the drawer's v1 shape. Each one is named so future PRs can reference the constraint they're about to weaken. The first 7 are re-stated verbatim from PD-936 §3 (ADR-1 to ADR-7); ADR-8 is the audit-driven correction recorded in PD-936 §3.7 / §8.4.

### ADR-1 — Single state-agnostic trigger embedded inside the host card

**Decision.** The drawer is opened from exactly **one** trigger surface at v1: the `Learn about Release Keys` button rendered inside `<ReleaseKeyStatusCard>`'s `<CardContent>` body. The trigger does NOT vary its label, aria-label, position, or visibility per state — it renders identically across all 5 visible states (privatelyManaged, futureReleaseEligible, adultTransferPossible, independentAlready, childManaged).

**Why.**

* **Predictable discoverability.** The user always finds the explainer in the same place. State-conditional triggers (e.g. "Set Release Key" on `privatelyManaged`, "Review handover plan" on `adultTransferPossible`) are workflow surfaces, not explainers — those belong to Recipe C, not v1.
* **Single mount point for telemetry.** One trigger means one `release-detail-open` emit site; the `fromState` payload encodes the state at click time without needing per-state click handlers.
* **Partial Recipe B activation.** PD-931 ADR-4 mandated zero focusable descendants on the host card; PD-931 Recipe B is the wider activation pass (5 state-conditional CTAs). PD-935 lands exactly **one** Tab stop — PD-931 ADR-4 is deliberately relaxed by exactly one stop. The wider Recipe B (5-CTA per-state) remains forward-declared (Recipe C below).
* **State-aware content lives in the lens, not the trigger.** PD-939 §6.1 / §4.4 establishes the principle: the trigger says "Learn about Release Keys" everywhere; the lens paragraph inside the drawer says what this means *for this profile*. State variation is confined to the lens.

**Mirrors.** PD-931 Recipe B (the forward-declared per-state CTA pattern, partial activation here).

**Diverges from.** PD-931 ADR-4 (the host card's "zero focusable descendants" stance — relaxed by exactly +1 stop here).

### ADR-2 — Trigger as `<button>`, not `<a>` or `<Link>`

**Decision.** The trigger is an HTML `<button type="button">`. It is not an `<a href="…">`, a Next.js `<Link>`, or a `<div role="button" tabIndex>`.

**Why.**

* **No URL.** The drawer is a transient overlay — there is no `/family-vault/:profileId/release-key-detail` route, no shareable link, no browser history entry. URLs imply navigability; this surface is in-page state.
* **Native button semantics.** `<button>` activates on Enter and Space (HTML form-association rules); receives a native `:focus-visible` outline; gets the button accessibility role automatically. No `role="button"` workaround, no `tabIndex="0"` required.
* **No SSR concerns.** A `<button>` SSRs to the same HTML at every viewport; the trigger is hydrated by the client component but the button shell is static. `<Link>` would require Next.js client routing; `<a>` would require a synthetic `event.preventDefault()`.
* **Touch-target compliance is straightforward.** `min-h-[44px]` on the `<button>` directly satisfies WCAG 2.5.5 — no nested element wrapping needed.

**Mirrors.** Quick Action Strip's tile buttons (PD-911) — same shape, same reasoning.

### ADR-3 — Drawer body has zero focusable descendants of its own (declarative-only at v1)

**Decision.** The drawer body (`ReleaseKeyDetailDrawer.tsx`'s rendered children passed to `<Drawer>`) contains **no** `<button>`, `<a>`, `<Link>`, `<input>`, or any other focusable element. The only focusable element inside the dialog is the close button injected by `Drawer.tsx`'s header (`Drawer.tsx:175–182`).

**Why.**

* **Declarative-only register.** PD-939 §1.2 / §5 inherits PD-829 ADR-4 / PD-931 ADR-4's declarative-only stance — the drawer is an *explanation* surface, not a workflow surface. Adding CTAs would shift the register from "explain" to "explain + dispatch" and double-book the surface's purpose.
* **Single-element focus trap simplicity.** With one focusable element (the close button), the focus trap reduces to "Tab and Shift+Tab both park at close" — `Drawer.tsx:73–79`'s `first === last` redirect. Adding CTAs would require multi-element trap behaviour and per-element Tab order assertions.
* **Telemetry simplicity.** v1 telemetry is open + close (2 ids). Adding CTAs would require 5 per-state CTA ids (Recipe C), which is a separate activation pass.
* **Reading-order clarity.** SR users encounter the dialog as: title → subtitle → close button → intro → 5 pillars → lens → trust. There are no interspersed CTAs that would break the linear-explanation flow.

**Mirrors.** PD-931 ADR-4 (the host card's declarative-only stance).

**Diverges from.** None — every prior page-level explainer surface (the wizard release-readiness placeholder PD-829, the host card PD-931) follows the same stance.

### ADR-4 — Universal pillars + state-aware lens (single state-variation point)

**Decision.** The 5 explanation pillars are **universal** — same headline, same body, same 3 bullets across every fixture and every state. State variation is confined to **one** paragraph: the state-aware lens block (`<section aria-labelledby="release-detail-lens">` with `<h3>What this means for this profile</h3>` + 1 variant paragraph).

**Why.**

* **Microcopy drift containment.** State-conditional content tends to grow — every new state requires N edits across N pillars. Confining state variation to a single point means a new state (e.g. `transferPending` via Recipe A) is exactly one new entry in `lens.variants` plus a one-line widening of `VisibleStatusCardStateId`. The 5 pillars never change.
* **Reading consistency.** A user navigating between two profiles (e.g. from `margaret` to `son-ethan`) sees the same explanation pillars; only the closing lens paragraph reframes for the current profile. The mental model "the Release Key concept is universal; only the application varies" reads clearly.
* **Type-gated lens variant lookup.** `lens.variants` is `satisfies Record<VisibleStatusCardStateId, string>` (line 113 of the copy module). Adding a new state to `VisibleStatusCardStateId` is a TypeScript error if the lens variants don't widen in lockstep. PD-936 §3 ADR-4 ratifies this gate.
* **Forward-declared `transferPending` exclusion.** The 6th `transferPending` lens variant is not authored in the constant — `VisibleStatusCardStateId` excludes it (PD-931 ADR-3). Recipe A activates by widening the union and adding a 6th key.

**Mirrors.** PD-931 §4.3 (the resolver's 5-cell mapping table, type-gated against transferPending) — same shape, applied to the lens block.

### ADR-5 — Inherited Drawer.tsx contract (no shell modifications)

**Decision.** The drawer wraps the existing `src/components/ui/Drawer.tsx` shared modal component verbatim. No edits to `Drawer.tsx`. The drawer inherits the focus trap, Escape close, backdrop click dismissal, body-scroll lock, focus restoration, portal-rendering at `document.body`, 250ms scale-translate animation, and all `Drawer.tsx` defaults.

**Why.**

* **Component reuse over forking.** `Drawer.tsx` is consumed by the wizard and other modals. Forking would create a bespoke "release-key-drawer" component that drifts from the shared shape. Inheriting via wrapping keeps both surfaces in lockstep.
* **A11y contract is stable.** The Drawer's focus trap, Escape handler, and backdrop dismissal are well-tested across multiple consumers. The new drawer doesn't risk regressing the shared contract.
* **Out-of-scope improvements stay out of scope.** PD-936 §8.5.1 identified an a11y sub-optimality in `Drawer.tsx`: the `aria-label={title}` pattern duplicates the visible `<h2>` heading text. The fix is `aria-labelledby` pointing at the heading id — a small but breaking change that touches every Drawer consumer. PD-934 cluster scope is the new drawer surface, not the shared component; the finding is routed to a future hardening ticket. PD-937 S13 captures the duplicate-name pattern across all 6 AT × browser pairs as observed-but-not-blocking.

**Trade-off.** A purist could argue the drawer should land its own modal primitive specifically tuned for explanation content (e.g. a wider panel, a different motion easing). The cost would be component proliferation and a parallel maintenance surface. The current shape — wrap once, customise via props — keeps surface count low.

### ADR-6 — 10th-surface telemetry enum + `fromState` payload extension

**Decision.** `hero-telemetry.ts` gains a 10th closed-enum `RELEASE_KEY_DETAIL_ACTION_IDS` with **2 active** ids (`release-detail-open`, `release-detail-close`) and **6 forward-declared** ids (5 `release-detail-pillar-read-*` + 1 `release-detail-lens-read`). `HeroActionContext` gains an optional `fromState?: string` field — populated by the drawer's emitters with the resolved `VisibleStatusCardStateId`.

**Why.**

* **Surface-segmented telemetry schema (Shape B, 10th application).** Every page-detail surface owns its own narrow enum (PD-872 hero → PD-876 summary → PD-883 personal info → PD-887 health basics → PD-896 section nav → PD-911 strip → PD-918 recent activity → PD-924 suggested next actions → PD-929 release key status card → **PD-935 release key detail drawer**). Re-using the host card's `RELEASE_KEY_STATUS_CARD_ACTION_IDS` would conflate two distinct semantics (the card's "view release key state" intent vs. the drawer's "open / close explainer" intent). Analytics needs to tell them apart.
* **2 active emitters at v1, 6 forward-declared.** The open/close events are essential — they answer "how often do users open the explainer, and from which state?" The 6 read-tracking ids are gated on a Recipe B IntersectionObserver activation that requires a product call on read-depth analytics value.
* **`fromState` payload extension.** The drawer's open event needs to carry the state at click time. Adding a field to `HeroActionContext` (rather than a per-event payload) keeps the telemetry shape uniform across surfaces; future surfaces can populate `fromState` for other context without a type widening. The field is optional and suppressed when undefined — backward-compatible with the 9 prior surfaces.
* **Pillar slug derivation.** The 5 forward-declared `release-detail-pillar-read-*` ids derive their slug from each pillar's `id` field in `RELEASE_KEY_DETAIL_COPY.pillars` — reordering or renaming pillars requires a synchronised edit (a TypeScript reviewer touch on `release-key-detail-copy.ts`). PD-936 §3 ADR-4 / Appendix A ratifies the slug derivation.

**Mirrors.** PD-931 ADR-7 (the 9th-surface enum with forward-declared ids).

**Diverges from.** PD-931 ADR-7's "forward-declared with zero v1 emitters" — PD-938 has 2 active emitters at v1 (the drawer is interactive). The 6 read-tracking ids remain forward-declared; the wider 5-CTA set is forward-declared as Recipe C.

### ADR-7 — `lensState` computed at card, forwarded by trigger (no re-derivation)

**Decision.** `resolveStatusCardState(profile)` runs **once** per page render — inside `ReleaseKeyStatusCard.tsx:144`. The resolved value is forwarded to the trigger as `lensState`, which forwards it to the drawer. Neither the trigger nor the drawer re-derives.

**Why.**

* **Single source of truth.** The card's `data-state` attribute, badge variant, accent border, outlook color, and the drawer's lens variant + telemetry `fromState` all derive from the same one-time resolver call. They cannot disagree.
* **Resolver purity invariant.** PD-931 ADR-1 / §4.3 establishes the pure pass-through contract: no re-derivation from `relationship × controlModel`. Cascading the resolved value via prop-passing rather than re-running upstream extends the same invariant to the drawer cluster.
* **Drawer is name-blind and id-blind.** The drawer doesn't receive the full `DetailProfile` — only the resolved `lensState`. Limiting the prop surface to the minimum needed enforces the "drawer is profile-agnostic apart from the lens variant" principle (PD-936 §1.5 / §2 state inventory).
* **Telemetry payload consistency.** The trigger's `fromState` payload is the same value the card's `data-state` attribute carries. Analytics queries can join the two datasets on `fromState === data-state`.

**Mirrors.** PD-931 ADR-1 (the resolver's pure pass-through contract).

### ADR-8 — Audit-driven hover-state correction (`hover:text-primary/80`)

**Decision.** The trigger button's hover state is `hover:text-primary/80` — an 80%-opacity foreground over `bg-card`. The original v1 implementation used `hover:text-primary-strong`, which referenced a non-existent Tailwind token (`--color-primary-strong` does not exist in `tailwind.config.ts` or `globals.css`).

**Why.**

* **Token resolution failure.** The original `hover:text-primary-strong` resolved to no token at runtime — Tailwind silently dropped the class, producing zero visible hover state for mouse users. This was identified during the PD-936 audit pass (§5.5 contrast matrix verification).
* **Closest-precedent token.** `text-primary/80` matches an existing pattern in `IncompleteSetupBanner.tsx:232` (the `Continue setup` link's hover state). The pattern is "shift foreground opacity to ~80% for premium-tone surfaces" — opacity-shift instead of colour-family-shift.
* **Contrast compliance maintained.** Default contrast `text-primary` over `bg-card`: 5.5:1 (AAA). Hover contrast `text-primary/80`: 4.7:1 (AA, ≥ 4.5:1). Both pass WCAG 2.1 AA for body text (PD-936 §5.5 17-pair contrast matrix, row 16).
* **Audit-driven correction.** The fix was landed during PD-936 (the audit ticket) rather than spawning a separate hardening ticket. PD-936 §3.7 documents the rationale for closing the finding at audit time; PD-936 §8.4 records the correction as audit-driven.

**Trade-off.** A custom `--color-primary-strong` token could have been added to `globals.css` (e.g. as a saturated primary hue). The cost would be a new design-token decision that propagates to Tailwind config and other consumers. The current shape — opacity-shift with an existing token — is the minimum-surface fix.

---

## §6 — Local-dev runbook

### 6.1 Observing the trigger and drawer

```
npm run dev
open http://localhost:3000/family-vault/margaret
```

Scroll past the hero, the summary cards, and the Release Key Status Card. The trigger appears at the bottom of the card body, right-aligned, with a `ChevronRight` icon. Click it; the drawer mounts via portal at `document.body`, the backdrop dims the page, and the panel scales+translates in over 250ms.

| Fixture (slug) | Resolved state (host card + drawer lens) | Lens variant rendered |
|---|---|---|
| `self` | `privatelyManaged` | Privately-managed lens |
| `sophia` | `futureReleaseEligible` | Future-release-eligible lens |
| `james` | `independentAlready` | Independent-already lens |
| `margaret` | `adultTransferPossible` | Adult-transfer-possible lens |
| `baby-liam` | `futureReleaseEligible` | Future-release-eligible lens *(same as `sophia`)* |
| `uncle-robert` | `privatelyManaged` | Privately-managed lens *(same as `self`)* |
| `son-ethan` | `childManaged` | Child-managed lens |
| (newly created) | `privatelyManaged` | Privately-managed lens |

Visit each fixture URL and click the trigger to inspect the lens variant. The 5 universal pillars + the trust footer are identical across every fixture; only the lens paragraph varies.

### 6.2 Probe P1 — Trigger structural (drawer-closed state)

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"]');
const trigger = card?.querySelector('button[aria-label="Open the Release Key explainer"]');
({
  triggerExists: !!trigger,
  triggerLabel: trigger?.textContent?.trim()?.replace(/\s+/g, ' '),
  triggerAriaLabel: trigger?.getAttribute('aria-label'),
  triggerType: trigger?.getAttribute('type'),
  triggerHasChevron: !!trigger?.querySelector('svg[aria-hidden="true"]'),
  triggerMinHeight: getComputedStyle(trigger).minHeight,
  triggerCount: card?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"]), input, select, textarea').length,
})
// Expected: triggerCount === 1; triggerLabel starts with "Learn about Release Keys";
//           triggerAriaLabel === "Open the Release Key explainer"; triggerMinHeight === "44px"
```

### 6.3 Probe P2 — Drawer DOM structural (drawer-open state)

```js
document.querySelector('button[aria-label="Open the Release Key explainer"]')?.click();
await new Promise(r => requestAnimationFrame(r));

const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const body = dialog?.querySelector('.flex-1.overflow-y-auto');
const pillars = body?.querySelectorAll('section[aria-labelledby^="release-detail-pillar-"]');
const lens = body?.querySelector('section[aria-labelledby="release-detail-lens"]');
({
  dialogExists: !!dialog,
  dialogAriaLabel: dialog?.getAttribute('aria-label'),
  pillarCount: pillars?.length,                            // expected: 5
  lensExists: !!lens,
  hrCount: body?.querySelectorAll('hr[aria-hidden="true"]').length,  // expected: 3
  closeButton: !!dialog?.querySelector('button[aria-label="Close"]'),
  bodyFocusableCount: body?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])').length,  // expected: 0
})
```

### 6.4 Probe P3 — Pillar text verbatim

```js
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
[
  'A Release Key is the calm, intentional way you hand a profile',
  'Releasing a profile is the moment you hand its keys',
  'The profile becomes theirs',
  'Privacy moves with the profile',
  'Nothing is wiped, reshuffled, or lost',
  'Once released, the person whose profile this is signs in as themselves',
  'Nothing here locks you in',
].map(s => ({ s: s.slice(0, 50), present: dialogText?.includes(s) }));
// Every present === true on every fixture (pillars + intro + trust are state-agnostic)
```

### 6.5 Probe P4 — Per-state lens variant

```js
const lensVariantsByState = {
  childManaged: 'You\u2019re managing this profile today, so a Release Key',
  futureReleaseEligible: 'A Release Key is already set on this profile.',
  adultTransferPossible: 'A handover plan is already in place for this profile.',
  independentAlready: 'This profile already belongs to you, so a Release Key',
  privatelyManaged: 'You\u2019re privately managing this profile today.',
};
// Verify dialogText.includes(lensVariantsByState[expectedState]) for the resolved state.
```

### 6.6 Probe P5 — Telemetry emission spy

```js
const events = [];
const originalInfo = console.info;
console.info = (...args) => {
  if (args[0] === '[hero-action]') events.push(args[1]);
  originalInfo(...args);
};
document.querySelector('button[aria-label="Open the Release Key explainer"]')?.click();
await new Promise(r => setTimeout(r, 500));
document.querySelector('[role="dialog"] button[aria-label="Close"]')?.click();
({
  totalEvents: events.length,                                      // expected: 2
  openEvent: events.find(e => e.action === 'release-detail-open'),
  closeEvent: events.find(e => e.action === 'release-detail-close'),
  openHasFromState: !!events.find(e => e.action === 'release-detail-open')?.fromState,
  closeHasFromState: !!events.find(e => e.action === 'release-detail-close')?.fromState,
})
```

### 6.7 Probe P6 — Banned-strings sweep (drawer-open)

```js
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
[
  '!', "'", '"', '--',
  'Coming soon', 'Click here', 'Tap here',
  'Don\u2019t worry', 'It\u2019s safe', 'You\u2019re protected',
  'Set Release Key', 'Plan handover',
  'your child', 'your dependent',
].map(s => ({ s, count: (dialogText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// every count MUST === 0 on every fixture
```

### 6.8 Probe P7 — Focus-trap behaviour

```js
document.querySelector('button[aria-label="Open the Release Key explainer"]')?.click();
await new Promise(r => requestAnimationFrame(r));
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const closeBtn = dialog?.querySelector('button[aria-label="Close"]');
({
  initialFocusOnPanel: document.activeElement === dialog,        // expected: true
  closeButtonExists: !!closeBtn,
  bodyFocusableCount: dialog?.querySelector('.flex-1.overflow-y-auto')?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])').length,  // expected: 0
})
// After Tab once, focus is on closeBtn; further Tab/Shift+Tab cycles to closeBtn (single-element trap).
```

### 6.9 Probe P8 — `transferPending` absence sweep

```js
document.querySelector('button[aria-label="Open the Release Key explainer"]')?.click();
await new Promise(r => requestAnimationFrame(r));
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
const dialogHTML = dialog?.outerHTML;
[
  'A handover is in motion on this profile.',
  'Steps are happening one at a time, and nothing finalises until you confirm.',
  'Once every step is confirmed, the profile moves to the person it belongs to',
  'until then, it\u2019s still yours.',
  'data-lens-state="transferPending"',
].map(s => ({ s, textCount: (dialogText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, htmlCount: (dialogHTML.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// every textCount AND htmlCount MUST === 0 on every fixture
```

### 6.10 Verifying the SSR posture

```pwsh
$r = Invoke-WebRequest -Uri "http://localhost:3000/family-vault/margaret" -UseBasicParsing
$html = $r.Content
$html.IndexOf("Learn about Release Keys")               # > 0 — trigger label SSR-rendered
$html.IndexOf("Open the Release Key explainer")         # > 0 — trigger aria-label SSR-rendered
$html.IndexOf("What is a Release Key?")                 # >= 0 — drawer content NOT SSR-rendered (only in JS bundle)
$html.IndexOf("A handover plan is already in place")    # >= 0 — drawer lens NOT SSR-rendered
```

The trigger's button shell is in the SSR HTML (the trigger is hydrated, not client-only-mounted). The drawer content (intro, pillars, lens, trust) is in the JS bundle (`_next/static/chunks/...`) but NOT in the SSR HTML — it mounts only after the trigger is clicked.

---

## §7 — Extension recipes

Four worked examples for the most likely future edits. Each recipe lists the files to touch, the order to touch them in, and the regression guard.

### Recipe A — Activate `transferPending` lens variant (when the upstream transfer/release mechanism lands)

**When:** The upstream `getReleaseReadinessState` predicate returns `"transferPending"` (under PD-931 Recipe A's broader activation pass — this recipe is the drawer-side parallel).

**Files to touch (in order):**

1. PD-931 Recipe A's full activation pass — `release-readiness-copy.ts`, `CreateProfileWizard.tsx`, `release-key-status-card-copy.ts` (widen `VisibleStatusCardStateId`), `ReleaseKeyStatusCard.tsx` (`STATE_VISUAL` + 6th entry), `hero-telemetry.ts` (uncomment `release-status-view-transfer-pending`). Land first.
2. **`src/components/profile-detail/release-key-detail-copy.ts`** — add a 6th key to `lens.variants`:
    ```ts
    transferPending: "A handover is in motion on this profile. Steps are happening one at a time — nothing finalises until you confirm. The Release Key continues to do its job until the moment is complete.",
    ```
    The `satisfies Record<VisibleStatusCardStateId, string>` gate (line 113) automatically widens once `VisibleStatusCardStateId` widens (step 1).
3. **`docs/usability/pd-939-release-key-detail-copy.md`** — promote the `transferPending` variant from Appendix B.2 (forward-declared) to Appendix B.1 (active). Update §4.6 from "forward-declared" to "active". Bump the lens variant count from 5 to 6 in §3, §4.5, §7.
4. **`docs/usability/pd-936-release-key-detail-accessibility.md`** — update §2 state inventory (5 → 6 lens variants); update §5.5 contrast matrix if any per-state colour token diverges; update Appendix B (verbatim copy table) with the new entry; update Appendix E (per-fixture × per-state lens variant matrix) — at least one fixture must surface the new state for runtime verification.
5. **`docs/qa/pd-937-release-key-detail-cross-device-test.md`** — flip S18's polarity (`transferPending` strings absent → present on the new fixture); add a 6th row to the §3 fixture-mapping table; add a per-state lens-variant probe row to Appendix C; bump the per-fixture × per-viewport render matrix from 8 × 5 to 9 × 5 (add the new fixture).
6. **`docs/architecture/pd-938-release-key-detail-implementation.md`** (this doc) — update §1 status (the deferred row activates), §3.5 (lens variant lookup — bump to 6 keys), §5 ADR-4 (note the activation), §8 invariants (bump the lens-variant count). Update the changelog.
7. **`src/lib/api/_mocks/profile-fixtures.ts`** — add a fixture with `release_readiness_state: "transfer_pending"` (PD-937 will exercise the new variant on this fixture). The fixture is the test-of-record for the drawer's lens-variant correctness.

**Regression guard.** PD-937's microcopy-parity scenario must pass on the new fixture. PD-937 S18 (transferPending strings absent on every fixture) flips polarity to "transferPending strings present on the new fixture, absent on the 8 existing fixtures". The 6-cell `lens.variants` map replaces the 5-cell map in §3.5.

### Recipe B — Activate pillar-read + lens-read telemetry (IntersectionObserver-based)

**When:** Product makes the call that read-depth analytics for the explainer surface is worth the implementation cost.

**Files to touch (in order):**

1. **`src/components/profile-detail/ReleaseKeyDetailDrawer.tsx`** — wrap each pillar `<section>` with a ref + IntersectionObserver hook. When ≥ 50% of the pillar's bounding box enters the viewport, fire `trackHeroAction("release-detail-pillar-read-${pillar.id}", { profileId, profileType, fromState: lensState })`. The hook needs to be called from the drawer body (currently a thin render-only component), so the drawer body either grows a `useEffect` or extracts an `<ObservedPillar>` sub-component. Same treatment for the lens block (1 read event).
2. **`src/lib/profile-detail/hero-telemetry.ts`** — uncomment the 6 forward-declared id lines (`release-detail-pillar-read-what-release-means`, `release-detail-pillar-read-what-changes-when-released`, `release-detail-pillar-read-privacy`, `release-detail-pillar-read-continuity`, `release-detail-pillar-read-independence`, `release-detail-lens-read`). The `ReleaseKeyDetailActionId` and `ProfileDetailActionId` unions widen automatically.
3. **`src/components/profile-detail/release-key-detail-copy.ts`** — verify the pillar `id` field slugs match the telemetry ids. Currently: `whatReleaseMeans` ↔ `release-detail-pillar-read-what-release-means` (kebab-case derivation). If the slugs need explicit kebab-case, add a derivation helper.
4. **Add a debounce / once-per-mount guard.** A pillar that scrolls in and out of view should fire once per drawer-open, not once per intersection threshold cross. Use `useRef<Set<string>>` to track which pillars have already fired in the current drawer mount.
5. **`docs/usability/pd-939-release-key-detail-copy.md`** §C.1 — promote the 6 forward-declared ids to active. Document the 50%-threshold and once-per-mount semantics.
6. **`docs/architecture/pd-938-release-key-detail-implementation.md`** (this doc) — update §1 status, §2.3 (add the read-event lifecycle), §5 ADR-6 (the 6 ids are no longer forward-declared), §8 invariants. Update the changelog.
7. **`docs/qa/pd-937-release-key-detail-cross-device-test.md`** — extend S7 (telemetry emission contract) with 6 new events expected per drawer open (1 lens-read + up to 5 pillar-reads, depending on which pillars scroll into view). Update Appendix B telemetry quick-reference.

**Regression guard.** PD-937's S7 currently asserts `totalEvents === 2` per open/close cycle. After Recipe B, this becomes `totalEvents === 2 + N` where N is the number of pillars that scrolled into view (0–5) plus 1 if the lens scrolled into view. The S7 expected-value table needs a per-viewport breakdown.

### Recipe C — Activate per-state in-body CTAs (full Recipe B from PD-931)

**When:** Authority-workflow surfaces (release-key set flow, planned-handover review, etc.) ship and product wants the drawer body to deep-link into them per state.

**Files to touch (in order):**

1. **`src/components/profile-detail/release-key-detail-copy.ts`** — extend `lens` with per-variant `cta?: { label: string; ariaTemplate: string; href: string }` field. Author CTAs per PD-939 §6.2's forward-declared 5-CTA register. Likely:
    ```ts
    childManaged:    { …, cta: { label: "Set Release Key",         href: "/release-key/set?profileId=…" } },
    privatelyManaged:{ …, cta: { label: "Plan handover",           href: "/release-key/plan?profileId=…" } },
    futureReleaseEligible: { …, cta: { label: "View handover plan", href: "/release-key/review?profileId=…" } },
    adultTransferPossible: { …, cta: { label: "View handover plan", href: "/release-key/review?profileId=…" } },
    independentAlready:    { …, cta: { label: "Invite trusted contact", href: "/release-key/invite?profileId=…" } },
    ```
2. **`src/components/profile-detail/ReleaseKeyDetailDrawer.tsx`** — add a `<div>` below the lens paragraph rendering the CTA `<button>` (or `<Link>`). The drawer body now grows from "0 focusable descendants" to "1 focusable descendant" — Tab from the close button cycles to the CTA, then back. The single-element focus trap becomes a 2-element trap.
3. **`src/lib/profile-detail/hero-telemetry.ts`** — declare 5 new ids in a separate enum or extend `RELEASE_KEY_DETAIL_ACTION_IDS`: `release-detail-cta-set-key`, `release-detail-cta-plan-handover`, `release-detail-cta-view-handover-plan`, `release-detail-cta-invite-trusted-contact`. Each id fires from the matching state's CTA.
4. **`docs/usability/pd-936-release-key-detail-accessibility.md`** — retire ADR-3 (zero-focusable-in-body) or document it as a v1-only stance; extend the keyboard-navigation matrix; assert the CTA's accessible name; bump the focus-trap's element count from 1 to 2.
5. **`docs/architecture/pd-938-release-key-detail-implementation.md`** (this doc) — update §1 status, §2.3 (the click-to-emit lifecycle gains 1 per-state CTA emit), §5 ADR-3 retire, §5 ADR-6 (enum widens by 4–5 ids), §8 invariants (bump the focusable-descendants count). Update the changelog.
6. **`docs/qa/pd-937-release-key-detail-cross-device-test.md`** — split S6 ("zero focusable descendants in body" — retire) and add a "5 per-state CTAs render and emit" scenario; flip S11 (single-element focus trap → 2-element); update S14 banned-strings to remove the forward-declared CTA strings.

**Spec touch:** PD-939 §6.2 / §1.2 retires; new "v2" section added across PD-936 §3, PD-937 §1, this doc §5.

**Regression guard.** PD-937's S6 ("zero focusable descendants in body") flips polarity. PD-937's S11 (single-element focus trap) flips to 2-element. PD-937's S14 banned-strings sweep removes the 4 forward-declared CTA strings.

### Recipe D — Coupled with Recipe C: swap the telemetry sink for an analytics provider

**When:** A real analytics pipeline (Segment, Posthog, custom backend endpoint) replaces the `console.info` v1 sink, in the same release as Recipe C (per-state CTAs).

**Diff.** `src/lib/profile-detail/hero-telemetry.ts` only. The body of `trackHeroAction(...)` swaps from `console.info(…)` to `analytics.track(…)`. **No drawer or trigger edit beyond Recipe C's**. Every existing call site — hero, summary cards, strip, personal info, health basics, section nav, recent activity, suggested next actions, release key status card (after PD-931 Recipe B), the drawer's open + close (this v1) — works unchanged. This is the payoff for the seam-over-wiring pattern established in PD-872.

**Spec touch.** Hero-telemetry module-level JSDoc updates; no per-surface spec changes.

---

## §8 — Verified contract summary

The following invariants hold as of PD-938 (this doc). PD-937 mechanically verifies items U1–U16; items I17–I30 are pre-commit guards that a reviewer should verify by inspection (a future linting rule or test could automate several).

### User-observable invariants (PD-936 §7 / PD-937 §1 acceptance gate)

1. **U1.** The trigger renders inside `<ReleaseKeyStatusCard>`'s body with verbatim label `Learn about Release Keys` (PD-937 S1 / S2 / S8).
2. **U2.** The drawer header renders verbatim title `What is a Release Key?` as `<h2>` (PD-937 S2 / S5).
3. **U3.** The drawer body intro renders verbatim from `RELEASE_KEY_DETAIL_COPY.intro` (PD-937 S2 / S4).
4. **U4.** The 5 universal pillars render in load-bearing order: whatReleaseMeans → whatChangesWhenReleased → privacy → continuity → independence (PD-937 S2 / S5).
5. **U5.** Each pillar headline renders as `<h3>` with verbatim text (PD-937 S5 / S4).
6. **U6.** Each pillar body + 3 bullets render verbatim (PD-937 S4).
7. **U7.** The state-aware lens renders the variant matching `resolveStatusCardState(profile)`'s output for the active fixture (PD-937 S3).
8. **U8.** The lens variant text matches PD-936 Appendix B / `release-key-detail-copy.ts:104–115` byte-for-byte (PD-937 S3 / S4).
9. **U9.** The trust footer renders verbatim in italic (PD-937 S4 / S5).
10. **U10.** The drawer body has zero focusable descendants of its own — the only focusable element in the dialog is the close button (PD-937 S6 / S11).
11. **U11.** Pressing Escape, clicking the backdrop, and clicking × all close the drawer (PD-937 S9).
12. **U12.** Focus returns to the trigger on every close path (PD-937 S10).
13. **U13.** `transferPending` lens variant strings appear on **zero** rendered drawer DOMs at v1 (PD-937 S18).
14. **U14.** Reversibility check: every paragraph leaves the reader reassured (no trapping, no ceremony, no irreversibility) (PD-937 S4 — qualitative).
15. **U15.** No exclamation marks, emojis, "Coming soon", "Click here", "Don't worry", "Set Release Key" (CTA), or straight apostrophes (U+0027) appear anywhere in the rendered drawer (PD-937 S14).
16. **U16.** Telemetry: `release-detail-open` fires exactly once per open; `release-detail-close` fires exactly once per close; both carry `fromState: <visibleStateId>` (PD-937 S7 / S9).

### Implementation-layer invariants

17. **I17.** `ReleaseKeyDetailDrawer.tsx` and `ReleaseKeyDetailDrawerTrigger.tsx` both have `"use client"` at line 1.
18. **I18.** `ReleaseKeyStatusCard.tsx` has **no** `"use client"` directive — it remains a pure server component (the trigger embed is a client subtree boundary, not a card-level boundary).
19. **I19.** `RELEASE_KEY_DETAIL_ACTION_IDS` has exactly 2 entries at v1: `release-detail-open`, `release-detail-close`. The 6 forward-declared `release-detail-pillar-read-*` + `release-detail-lens-read` ids exist as commented-out tuple members, not as active entries.
20. **I20.** `ProfileDetailActionId` union contains `ReleaseKeyDetailActionId`.
21. **I21.** `HeroActionContext.fromState` is an optional `string` field; the 9 prior surfaces never set it; the field is suppressed from the breadcrumb when undefined.
22. **I22.** `RELEASE_KEY_DETAIL_COPY.lens.variants` has exactly 5 keys at v1: `childManaged`, `futureReleaseEligible`, `adultTransferPossible`, `independentAlready`, `privatelyManaged`. The `satisfies Record<VisibleStatusCardStateId, string>` gate at line 113 enforces type-level exhaustiveness.
23. **I23.** The pillar `id` slugs (`whatReleaseMeans`, `whatChangesWhenReleased`, `privacy`, `continuity`, `independence`) match the forward-declared `release-detail-pillar-read-*` telemetry slugs (kebab-case derivation).
24. **I24.** `ReleaseKeyDetailDrawer` reads only `open`, `onClose`, and `lensState` props. It does NOT receive the full `DetailProfile`, `profileId`, or `profileType`.
25. **I25.** `ReleaseKeyDetailDrawerTrigger` reads only `profileId`, `profileType`, and `lensState` props. The `lensState` is forwarded from the host card without re-derivation.
26. **I26.** `Drawer.tsx` is consumed verbatim — no edits, no forks. The duplicate-name `aria-label={title}` pattern is observed but routed to a future hardening ticket (out of scope for PD-934).
27. **I27.** The barrel (`src/components/profile-detail/index.ts`) re-exports `ReleaseKeyDetailDrawer` (default), `ReleaseKeyDetailDrawerTrigger` (default), `RELEASE_KEY_DETAIL_COPY` (value), `type ReleaseKeyDetailCopy`, and `type ReleaseKeyDetailPillarId`.
28. **I28.** `PROFILE_SECTIONS.length === 6` (registry-length-parity invariant — the drawer is not a registry entry; PD-855 §F §8).
29. **I29.** Page composition order in `page.tsx` is unchanged from PD-931 ADR-6: SummaryCards → ReleaseKeyStatusCard (with embedded trigger) → QuickActionStrip → RecentActivityPanel → SuggestedNextActionsPanel → 6 sections. The drawer is portal-rendered and lives outside the `sections` slot.
30. **I30.** The host card's tab order delta is exactly +1 stop (the trigger). The page's overall tab-order grew by exactly 1 stop in the card's region, between the summary cards' last focusable tile and the strip's first focusable tile.

PD-937's scenario matrix exercises items U1–U16 directly. Items I17–I30 are pre-commit guards that a reviewer should verify by inspection; a future linting rule or test could automate several (I19, I22, I27, I28).

---

## §9 — Known limitations

These limitations are documented here for the extension author; they are **not** audit gates and should not block a PR.

1. **No `transferPending` lens variant at v1.** The state is forward-declared in PD-939 §4.6 / Appendix B.2 + PD-936 §2 state inventory; the `lens.variants` map has 5 keys, not 6. Recipe A activates it.
2. **No pillar-read or lens-read telemetry at v1.** The 6 forward-declared ids exist in `hero-telemetry.ts:452–457` as commented-out tuple members. Recipe B activates them via IntersectionObserver.
3. **No in-body CTAs at v1.** The drawer body is declarative-only (ADR-3). PD-939 §6.2 forward-declares 5 state-conditional CTAs; Recipe C activates them.
4. **Single state-agnostic trigger at v1.** PD-939 §6.2 forward-declares additional triggers (e.g. a state-conditional "Why this matters" link inside the host card per state, or a profile-detail-level "Release Key 101" link in the page header). Recipe in PD-939 §6.2 — not authored in this cluster.
5. **`Drawer.tsx` `aria-label` duplicate-name pattern.** PD-936 §8.5.1 routed it to a future hardening ticket. The fix is `aria-labelledby` pointing at the visible `<h2>` id; the change touches every Drawer consumer (wizard, future modals) and is therefore out of PD-934 cluster scope. PD-937 S13 captures the pattern as observed-but-not-blocking on every AT × browser pair.
6. **No analytics provider integration at v1.** The 2 active emitters fire `console.info("[hero-action]", …)` breadcrumbs. Recipe D (coupled with Recipe C) swaps the sink.
7. **No URL-driven open state.** The drawer's open/close is React state, not URL state. There is no `?drawer=release-key-detail` query param; refreshing the page closes the drawer; deep-linking to the open state is not supported. If product wants deep-linking, the trigger could read a search param + `setOpen(true)` on mount; v1 doesn't.
8. **Reduced-motion is OS-preference-driven.** `Drawer.tsx`'s 250ms scale-translate + 200ms backdrop fade respect `prefers-reduced-motion: reduce` at the browser-rendering layer (CSS transitions are disabled by the browser when the OS preference is set). PD-935 added zero new motion. There is no JS-driven animation override.
9. **iOS VoiceOver `alert dialog` idiom.** PD-937 §6.7 / S13 documents this — iOS VO announces all `role="dialog"` panels as `alert dialog`. This is an iOS convention, not a defect; do not file a finding.
10. **The drawer is a single state-agnostic surface — no per-state body content.** The 5 universal pillars render identically across every fixture and every state. Per-state body variation lives only in the lens (ADR-4). If product wants more state-conditional content (e.g. per-state pillar variations, per-state additional pillars), the structure would need substantial re-shaping — likely a v2 ticket with its own usability spec.
11. **No microcopy interpolation at v1.** All strings are profile-agnostic (no `{firstName}` interpolation). PD-939 §5.3 documents the deliberate non-interpolation stance — the drawer's explanation register reads cleaner without name personalisation. If product reverses this, the interpolation seam is small (`profile.firstName` is not currently passed; the trigger would need to forward it; the drawer's prop surface would widen by one).
12. **The trigger is a single-state-agnostic trigger.** No per-state trigger label, aria-label, or visibility toggle. ADR-1 documents the rationale.
13. **The 5 universal pillars are profile-agnostic and state-agnostic.** State variation is confined to the lens block. ADR-4 documents the rationale.
14. **The drawer's first paint costs are async (the drawer mounts after a click).** The drawer's content is not in the SSR HTML — it mounts only after the trigger is clicked. PD-937 S15 / §6.10 verifies this.

For user-observable known limitations (retroactive spec framing, etc.), see PD-939 §9 / PD-936 §11.

---

## Appendix — Referencing this file from PRs

When a PR touches the Release Key Detail Drawer, link it to this doc in the PR description:

```md
- Respects PD-938 §5 ADR-1 (single state-agnostic trigger embedded inside the host card) — added a second trigger? Update §5 ADR-1; reference PD-939 §6.2.
- Respects PD-938 §5 ADR-2 (trigger as `<button>`, not `<a>`) — promoted the trigger to a `<Link>`? Document the URL semantics; reference PD-939 §6.4.
- Respects PD-938 §5 ADR-3 (drawer body has zero focusable descendants of its own) — added a CTA? Reference Recipe C; flip §2.3 lifecycle; retire §8 invariant U10; bump §8 invariant I30 (focusable count) by N.
- Respects PD-938 §5 ADR-4 (universal pillars + state-aware lens) — added per-state pillar content? Document the structural shift; bump §3.4 from "5-entry array" to N-entry-with-state-keys.
- Respects PD-938 §5 ADR-5 (inherited Drawer.tsx contract) — modified Drawer.tsx? Document the Drawer-cluster-scope ticket; verify all Drawer consumers; reference PD-936 §8.5.1.
- Respects PD-938 §5 ADR-6 (10th-surface telemetry enum + `fromState`) — added a new telemetry id? Update `RELEASE_KEY_DETAIL_ACTION_IDS`; document the activation; reference Recipe B / Recipe C.
- Respects PD-938 §5 ADR-7 (`lensState` computed at card, forwarded by trigger) — re-derived `lensState` in the drawer? Update §4.3; reference PD-931 ADR-1 (the source of the invariant).
- Respects PD-938 §5 ADR-8 (audit-driven hover-state correction) — changed the trigger's hover state? Document the contrast verification; verify against `IncompleteSetupBanner.tsx:232` precedent.
- Respects PD-938 §1.5 (page composition unchanged) — moved the trigger or the drawer? Update PD-939 §6.1 / PD-936 §1.4 / this doc §2.1.
- Respects PD-938 §3.2 (two-component split for RSC boundary preservation) — collapsed to one component? Document the RSC implications; verify the host card stays a server component.
```

Every PD-937 scenario cross-references a numbered invariant from §8 above. Deleting an invariant without retiring the matching scenario (or vice versa) is a doc-code drift that this-doc's "Respects" annotations are designed to surface in code review.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-938 | 2026-04-26 | Initial implementation reference. Ratifies PD-935 file inventory (3 new + 4 amended), PD-939 microcopy spec consumption (Appendix A.1 → `release-key-detail-copy.ts` verbatim mirror; Appendix B.1 → `lens.variants` 5-key map), PD-936 §3 8 ADRs (re-stated verbatim as ADR-1 to ADR-7 + ADR-8 audit-driven correction), and PD-937 §4 18 scenarios (cross-referenced as §8 invariants U1–U16). Cross-references PD-931 (Release Key Status Card — 9th surface, immediate structural precedent) as the host card and the resolver source; PD-829 (Release Key Intro design) as the upstream conceptual precedent that explicitly carved out the drawer/modal exception for richer surfaces. Documents the partial Recipe B activation — exactly +1 Tab stop on the host card (the trigger). Documents the 10th-surface telemetry enum with 2 active emitters (open + close) + 6 forward-declared (5 pillar-read + 1 lens-read) and the new `fromState` payload extension on `HeroActionContext`. Documents the two-component split (`Trigger` + `Drawer`) as the RSC-boundary-preservation pattern that keeps the host card a server component while introducing client-component interactivity at exactly one boundary. Documents the audit-driven `hover:text-primary-strong` → `hover:text-primary/80` correction. Documents the out-of-scope `Drawer.tsx` `aria-label` duplicate-name pattern as routed to a future shared-component hardening ticket. Closes the PD-934 cluster — PD-939 → PD-935 → PD-936 → PD-937 → PD-938 (this doc) → PD-934 parent. |
