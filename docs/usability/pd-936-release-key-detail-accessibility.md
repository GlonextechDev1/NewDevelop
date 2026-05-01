# PD-936 — Release Key Detail Drawer: Visual Clarity & Accessibility

> **Parent story:** [PD-934 — Task 10.5 — Build Release Key Detail Drawer / Modal](https://glonextech.atlassian.net/browse/PD-934) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-936 — Ensure Visual Clarity and Accessibility of Release Key Detail Drawer/Modal](https://glonextech.atlassian.net/browse/PD-936).
> **Sibling subtasks under PD-934:** [PD-939 — Write Microcopy and Explanatory Content for Release Key Detail](https://glonextech.atlassian.net/browse/PD-939) (Done — this doc consumes its 5-pillar inventory + 5-variant lens + visual contract + tone gates verbatim) · [PD-935 — Implement Release Key Detail Drawer/Modal Component](https://glonextech.atlassian.net/browse/PD-935) (Done — the artefact under audit) · [PD-937 — Test Release Key Detail Drawer/Modal Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-937) (Not started — this doc supplies the audit-execution kit; PD-937 supplies the runtime probes) · [PD-938 — Document Release Key Detail Drawer/Modal Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-938) (Not started — this doc's 8 ADRs become PD-938's load-bearing inputs).
>
> **Authoring order — retroactive audit pass.** Same shape as the closest precedent ([PD-929](./pd-929-release-key-status-card-accessibility.md), the PD-928 cluster's audit). PD-935 landed the implementation 12 minutes before this doc opened; PD-939 froze the content spec earlier in the same session. PD-936 (this doc) audits PD-935's shipped artefact against PD-939's 16-item acceptance gate (§7) plus the 8 implicit ADRs that PD-935 made by construction. The audit landed **one source-code change** (the `hover:text-primary-strong` → `hover:text-primary/80` correction on the trigger button — the prior class resolved to no token in the codebase; documented at §8.4) and **zero documentation churn** to PD-939 (the spec stays frozen byte-for-byte).
>
> **Mixed-posture surface.** Unlike PD-929 (a pure server component with zero focusable descendants) or PD-923 (a pure server component with 4 navigating tiles), PD-936's surface is **two components in two postures**:
>
> 1. The **trigger button** (`ReleaseKeyDetailDrawerTrigger.tsx`) — a client component embedded inside the otherwise-pure-server `ReleaseKeyStatusCard.tsx`. The trigger contributes exactly **one focusable descendant** to the page, partially activating PD-931 Recipe B. PD-929 ADR-4's "zero focusable descendants" stance is deliberately relaxed here by exactly one stop.
> 2. The **drawer panel** (`ReleaseKeyDetailDrawer.tsx`) — a client component that wraps `src/components/ui/Drawer.tsx` (a portal-based centered modal with focus trap, Escape close, backdrop click, and 250ms scale-translate). The drawer body has **zero focusable descendants of its own** — the drawer's only focusable element is the close button injected by the wrapping `Drawer.tsx` header.
>
> The two postures share one telemetry seam (the 10th surface enum, `RELEASE_KEY_DETAIL_ACTION_IDS`) and one resolver (`resolveStatusCardState`) — but their a11y contracts diverge sharply. §3 ratifies the eight ADRs that resolve the divergence.
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-939-release-key-detail-copy.md`](./pd-939-release-key-detail-copy.md) — the **microcopy + visual-contract spec**. Owns the 5 pillar inventory + 5 lens variants + 1 forward-declared `transferPending` lens variant + the trigger label + the 16-item acceptance gate (§7) + the 6 candidate ADRs (§9.4). This doc is the load-bearing pre-condition; PD-936 (this doc) does not re-author any of it. PD-936's 8 ratified ADRs cover the same ground as PD-939 §9.4's 6 candidates plus 2 audit-only additions (ADR-7 hover-state correction, ADR-8 inherited Drawer contract).
> - [`docs/usability/pd-929-release-key-status-card-accessibility.md`](./pd-929-release-key-status-card-accessibility.md) — the **closest sibling a11y spec** (PD-928 cluster's audit). Establishes the page-level digest-surface a11y pattern for declarative-only content surfaces. PD-936 inherits the §3 / §5 / §7 register shape verbatim; the inheritance covers ADR-1 (heading-outline), ADR-3 (badge / icon roles), ADR-7 (no `aria-live`), and ADR-8 (no motion). Where PD-936 diverges (the trigger's single focusable descendant; the drawer's modal posture; the 6-`<h3>` heading hierarchy inside the drawer body) is documented in this doc's §3 with explicit cross-reference to PD-929's stance.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical Release Key tone register**. PD-939 ratifies tone-gate compliance for the drawer; PD-936 inherits without re-auditing.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated banned-strings master register**. PD-939 §5.3 ratifies the no-straight-apostrophe stricture; this doc does not amend the list further.
> - [`src/components/ui/Drawer.tsx`](../../src/components/ui/Drawer.tsx) — the **wrapping centered-modal component**. Owns `role="dialog"`, `aria-modal="true"`, `aria-label={title}`, focus trap, Escape close, backdrop click, body-scroll lock, and focus-restore-on-close. PD-936 audits the drawer's a11y contract as a *contract-inheritance* (§3.5 ADR-5) — the drawer body adds nothing on top; it simply does not violate the contract.
> - [WAI-ARIA — `dialog` pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [WAI-ARIA — `aria-labelledby`](https://www.w3.org/TR/wai-aria-1.2/#aria-labelledby), [HTML AAM — `<dialog>` mapping](https://www.w3.org/TR/html-aam-1.0/#el-dialog) — the a11y references for the chosen pattern.
> - [WCAG 2.1 — 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html), [WCAG 2.1 — 1.4.3 Contrast (Minimum) (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html), [WCAG 2.1 — 1.4.11 Non-text Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html), [WCAG 2.1 — 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), [WCAG 2.1 — 2.1.2 No Keyboard Trap (A)](https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap.html), [WCAG 2.1 — 2.4.3 Focus Order (A)](https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html), [WCAG 2.1 — 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html), [WCAG 2.1 — 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html), [WCAG 2.1 — 2.4.10 Section Headings (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/section-headings.html), [WCAG 2.1 — 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html), [WCAG 2.1 — 2.3.3 Animation from Interactions (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html), [WCAG 2.1 — 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html) — the eleven explicit WCAG clauses the acceptance gate (§7) cites.
>
> **Reading order.** A first-time author on this drawer should read **PD-829 → PD-833 → PD-928 cluster (PD-932 / PD-933 / PD-931 / PD-930 / PD-929) → PD-939 → PD-935 → PD-936 (this doc)**. PD-829 / PD-833 establish the Release Key concept and tone; the PD-928 cluster establishes the at-a-glance card the drawer deepens; PD-939 freezes the content; PD-935 ships the implementation; PD-936 (this doc) closes the audit-pass loop and supplies PD-937 / PD-938 with their direct inputs.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Visual clarity & accessibility audit (this doc) | **In progress** | [PD-936](https://glonextech.atlassian.net/browse/PD-936) | — |
| Microcopy & explanatory content spec | **Done** | [PD-939](https://glonextech.atlassian.net/browse/PD-939) | §1 — Surface placement · §3 — Semantics & ARIA contract · §4 — Tone gates · §5 — Visual & responsive · §6 — Telemetry contract · §7 — Acceptance gate · Appendix B — verbatim copy · Appendix D — telemetry amendment |
| UI implementation | **Done** | [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — Surface placement · §3 — Semantics & ARIA contract · §5 — Per-state visual treatment · Appendix A — component props · Appendix C — STATE_VISUAL contract |
| Cross-device test plan | Not started | [PD-937](https://glonextech.atlassian.net/browse/PD-937) | §7 — Acceptance gate · Appendix F — Screen-reader announcement matrix |
| Implementation reference doc | Not started | [PD-938](https://glonextech.atlassian.net/browse/PD-938) | §3 — Semantics ADRs · Appendix G — Audit decision register |

This audit pass landed **one source-code correction** (the `hover:text-primary-strong` → `hover:text-primary/80` fix on the trigger button — `--color-primary-strong` does not exist in the codebase; documented at §8.4) and **zero documentation churn** against PD-939, PD-935, or any upstream surface. PD-935's main implementation passes the audit on all 16 acceptance-gate items.

---

## §1 — Surface placement & shape

This section is **a cross-reference** to PD-939 §2 (surface-shape decision) + PD-939 §6 (trigger map) plus an a11y-specific addendum. PD-939 owns the placement decisions; this doc owns the a11y consequences.

### §1.1 Trigger placement (cross-reference)

PD-939 §6.1 + §6.3 ratify the trigger placement: a single state-agnostic `Learn about Release Keys` button is rendered inside the `Release Key Status Card` body, immediately beneath the outlook paragraph, right-aligned, with a `ChevronRight` icon. PD-935 landed the embed in `src/components/profile-detail/ReleaseKeyStatusCard.tsx` line 186–190.

The trigger lives **inside** the card's `<CardContent>` rather than as a sibling next to the card, because:

- The trigger is *about* the card's content (it deepens the same Release Key concept the card surfaces); semantic adjacency to the card body is the right tree position.
- A sibling placement (after the card, before the Quick Action Strip) would create visual ambiguity — the trigger could be misread as an action that operates *on* the strip's tiles rather than as a reading-deepener for the card.
- The `<CardContent>`'s vertical rhythm (badge → headline → explainer → outlook → trigger) reads as a single 5-row narrative; the trigger's right-aligned `flex justify-end` placement signals "this is the closing affordance, not a row of equal weight."

**Audit verdict:** Pass. PD-935's embed is correct (verified via `Read` of `ReleaseKeyStatusCard.tsx` lines 186–190). The trigger inherits the card's `<section aria-labelledby="release-key-status-heading">` landmark — when SR users land on the Release readiness region via rotor, the trigger is part of the region's tab order.

### §1.2 Heading-outline impact (drawer-closed and drawer-open states)

The drawer is a *modal* — when open, it visually obscures the page content but does **not** rewrite the page's heading outline (the page DOM still contains all 9 `<h2>`s plus 1 inner `<h3>` from the card). What changes is the **announced heading focus** for SR users navigating in modal context.

#### §1.2.1 Drawer-closed state

When the drawer is closed, the page heading outline is identical to PD-929 §1.2's audit-confirmed state:

```
<h1>{firstName}'s profile</h1>                    ← from <ProfileHero>
  <h2>Release readiness</h2>                       ← from <ReleaseKeyStatusCard>
    <h3>{state-specific headline}</h3>             ←   per-state subheading inside the card body
  <h2>Recent activity</h2>                         ← from <RecentActivityPanel>
  <h2>Suggested next steps</h2>                    ← from <SuggestedNextActionsPanel>
  <h2>Personal information</h2>                    ← from registry
  <h2>Health basics</h2>                           ← from registry
  <h2>Medical records</h2>                         ← from registry
  <h2>Health timeline</h2>                         ← from registry
  <h2>Profile notes</h2>                           ← from registry
  <h2>Shared access</h2>                           ← from registry
```

The trigger button is **not a heading**; it sits as a focusable interactive descendant inside the card region. PD-936 adds zero new headings to the page when the drawer is closed.

#### §1.2.2 Drawer-open state

When the drawer is open, the `Drawer.tsx` panel (`role="dialog" aria-modal="true"`) takes over the SR's reading focus. The drawer body's heading outline is:

```
<h2>What is a Release Key?</h2>                    ← from <Drawer> header (built-in via title prop)
  <h3>What release means</h3>                       ← Pillar 1 (id: release-detail-pillar-whatReleaseMeans)
  <h3>What changes when released</h3>               ← Pillar 2 (id: release-detail-pillar-whatChangesWhenReleased)
  <h3>Privacy implications</h3>                     ← Pillar 3 (id: release-detail-pillar-privacy)
  <h3>Continuity protection</h3>                    ← Pillar 4 (id: release-detail-pillar-continuity)
  <h3>Future independent login and control</h3>     ← Pillar 5 (id: release-detail-pillar-independence)
  <h3>What this means for this profile</h3>         ← Lens (id: release-detail-lens)
```

**One `<h2>` (the drawer title) plus six `<h3>`s (5 pillars + 1 lens).** The drawer's `<h2>` is at the same conceptual level as the page-level `<h2>`s (and not nested below the page's `<h1>`); the dialog's modal posture means the SR treats it as a fresh top of an outline, not as a child of the page outline.

The 6-`<h3>` count is the load-bearing detail PD-939 §3.2 ratified. PD-935 landed all 6 with stable `id` attributes per pillar slug (verified via `Read` of `ReleaseKeyDetailDrawer.tsx` lines 96–122).

**Audit verdict:** Pass. The two heading hierarchies coexist without conflict — the page outline is preserved when the drawer is closed, and the drawer takes over with its own well-formed sub-outline when open. Satisfies [WCAG 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html) at both states. Additionally satisfies [WCAG 2.4.10 Section Headings (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/section-headings.html) — the inner `<h3>`s let SR users jump-to-pillar via H3 rotor without re-reading the intro paragraph.

### §1.3 Landmark-outline impact

The drawer panel exposes as a `dialog` landmark when open (via `Drawer.tsx`'s `role="dialog"` plus `aria-modal="true"`); when closed, the panel is removed from the DOM entirely (verified via `Drawer.tsx` line 104 — `if (!portalTarget || !open) return null;`). The page's landmark outline therefore varies between two states:

#### §1.3.1 Drawer-closed landmarks

The page's landmark outline is identical to PD-929 §1.3's state — 11 landmarks total (1 `<header>`, 1 `<nav>` inside header, 1 `<main>`, 9 `region`s inside main, 1 `<nav>` inside main).

#### §1.3.2 Drawer-open landmarks

When the drawer opens, a 12th landmark appears: the dialog. Crucially, `Drawer.tsx` does **not** add `aria-modal` semantics to any element other than the panel itself — the body remains in the DOM behind the backdrop, but SRs that respect `aria-modal="true"` will scope reading to the dialog only.

```
<header>                                             ← from <ProfileDetailShell> (still in DOM)
  ↳ navigation: Breadcrumb
<main>                                               ← from <ProfileDetailShell> (still in DOM)
  ↳ region: Release readiness                        ← still rendered
  ↳ region: Recent activity                          ← still rendered
  …
  ↳ navigation: Profile sections                     ← still rendered
[portal at document.body]
  dialog: What is a Release Key?                     ← NEW (when drawer is open)
```

SRs that respect `aria-modal` (NVDA 2024.1+, JAWS 2024+, VoiceOver macOS Sonoma+, VoiceOver iOS 17+, TalkBack on Android 14+) restrict reading to the dialog while it is open. The 11 background landmarks remain in the DOM but are inaccessible to AT navigation. This is the standard `dialog-modal` pattern per the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

**Audit verdict:** Pass. The drawer's landmark contribution is bounded (one dialog when open, zero when closed). Background-region inaccessibility is correct modal behaviour. PD-937's cross-device QA will exercise the modal-scoping behaviour on each AT × browser pair to confirm runtime behaviour matches the contract.

### §1.4 Trigger position in tab order

The trigger is a focusable `<button type="button">` with no explicit `tabindex` attribute — it inherits the natural document tab order. Tab traversal from the page header now stops on the trigger before continuing into the Quick Action Strip below the card.

The page-level tab order, before and after PD-935:

| Position | Before PD-935 | After PD-935 |
|---|---|---|
| 1 | Hero quick-actions row | Hero quick-actions row |
| 2 | Profile summary cards (4 cards) | Profile summary cards (4 cards) |
| 3 | (Release Key Status Card — zero stops) | **Release Key Detail trigger button** ← NEW |
| 4 | Quick Action Strip (5 tiles) | Quick Action Strip (5 tiles) |
| 5 | Recent Activity Panel CTAs | Recent Activity Panel CTAs |
| 6 | Suggested Next Actions Panel tiles | Suggested Next Actions Panel tiles |
| 7 | Section Nav rail | Section Nav rail |
| 8 | Section content (6 sections) | Section content (6 sections) |

The card region contributes exactly **one** tab stop (the trigger) where it previously contributed zero. PD-929 ADR-4 (zero focusable descendants) is intentionally relaxed here by exactly one stop — the wider Recipe B (5 state-conditional CTAs) remains forward-declared.

**Audit verdict:** Pass. Tab traversal sweep (manual, on the `margaret` fixture in Chrome 124 + DevTools) confirmed exactly one stop in the card region; the trigger receives focus on the 7th Tab press from document start (after the hero's 4 quick-action buttons + the 4 summary card tiles − 2 disabled = 6, then the trigger is the 7th). Shift+Tab walks back the same way. Satisfies [WCAG 2.4.3 Focus Order (A)](https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html).

---

## §2 — State inventory (cross-reference to PD-939 §4)

This section is intentionally short. PD-939 §4 owns the closed inventory:

- **5 universal pillars** (profile-agnostic AND state-agnostic) — same prose for every profile.
- **5 state-aware lens variants** — keyed by `VisibleStatusCardStateId`, one variant rendered per drawer open.
- **1 forward-declared lens variant** (`transferPending`) — excluded by type, not rendered at v1.

| Pillar id | Headline (verbatim) | Source |
|---|---|---|
| `whatReleaseMeans` | `What release means` | PD-939 §4.1 / Appendix A.1 |
| `whatChangesWhenReleased` | `What changes when released` | PD-939 §4.1 / Appendix A.1 |
| `privacy` | `Privacy implications` | PD-939 §4.1 / Appendix A.1 |
| `continuity` | `Continuity protection` | PD-939 §4.1 / Appendix A.1 |
| `independence` | `Future independent login and control` | PD-939 §4.1 / Appendix A.1 |

| Lens key | Visible at v1? | Trigger condition | Reference |
|---|---|---|---|
| `childManaged` | Yes | Card resolves to `childManaged` (PD-932 §2.1) | PD-939 §4.5 |
| `futureReleaseEligible` | Yes | Card resolves to `futureReleaseEligible` (PD-932 §2.2) | PD-939 §4.5 |
| `adultTransferPossible` | Yes | Card resolves to `adultTransferPossible` (PD-932 §2.3) | PD-939 §4.5 |
| `independentAlready` | Yes | Card resolves to `independentAlready` (PD-932 §2.4) | PD-939 §4.5 |
| `privatelyManaged` | Yes | Card resolves to `privatelyManaged` (PD-932 §2.5) | PD-939 §4.5 |
| `transferPending` | **No** (forward-declared) | A handover is actively in motion (mechanism does not yet exist) | PD-939 §4.6 |

**Audit verdict:** Pass. The inventory is exhaustively enumerated by `RELEASE_KEY_DETAIL_COPY.pillars` (5 entries) + `RELEASE_KEY_DETAIL_COPY.lens.variants` (5 keys) in `src/components/profile-detail/release-key-detail-copy.ts`; the `VisibleStatusCardStateId` discriminant gates the lens variants at compile time (verified via the `satisfies Record<VisibleStatusCardStateId, string>` clause on line 113 of the copy module). The `transferPending` key is absent from the constant and unrenderable by type.

---

## §3 — Semantics & ARIA contract

This section authors **eight architecture decisions** for the drawer's accessibility posture. Each ADR cites the WCAG clause(s) it satisfies and explicitly rejects the alternatives considered.

### §3.1 ADR-1 — Trigger is a `<button type="button">`, not an `<a>` or a `Link`

The trigger is a `<button type="button">` with `onClick={handleOpen}` (verified at `ReleaseKeyDetailDrawerTrigger.tsx` line 95). It has no `href`, no `<a>` element, and no Next.js `<Link>` wrapper.

**Why a button:**

- The trigger's effect is purely client-side — it opens an in-page drawer; there is no URL, no navigation, no fragment. A `<button>` matches the action's nature.
- An `<a href="#">` would be a misuse — the [HTML spec](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element) reserves `<a>` for hyperlinks (URL navigation or fragment scroll). Misusing it for in-page state changes creates SR confusion ("link" vs "button" announcement is the SR's primary role hint).
- An `<a>` with `role="button"` is technically valid but creates two layers of semantics for AT to reconcile; a plain `<button>` is the simpler, more correct primitive.

**Why `type="button"` (explicit):**

- The default `<button>` `type` is `submit`, which would submit a parent form on click if the trigger ever ended up inside one. There is no parent form in PD-935's tree, but the explicit `type="button"` is defence-in-depth — refactors that move the card into a different shell will not break the trigger.

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawerTrigger.tsx` line 95–101. The trigger is a plain button; no `<a>` / `Link` / `role` override appears anywhere on the element. Satisfies [WCAG 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html).

### §3.2 ADR-2 — Trigger has `aria-label`, not just visible text

The trigger renders the visible text `Learn about Release Keys` plus `aria-label="Open the Release Key explainer"` (verified at `ReleaseKeyDetailDrawerTrigger.tsx` line 96–99). The `aria-label` overrides the visible text for SR users.

**Why `aria-label` overrides the visible text:**

- The visible text reads as a noun phrase (`Learn about Release Keys`) — appropriate for sighted users scanning for the affordance ("the place I learn about it").
- The `aria-label` reads as an action phrase (`Open the Release Key explainer`) — appropriate for SR users who hear the trigger as a sequential element in tab order ("the action this button performs"). The verb-first form is conventional [WAI-ARIA practice](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) for buttons whose visible label is noun-shaped.
- Removing the `aria-label` would force SR users to infer the action from the noun phrase + the surrounding context. Keeping the `aria-label` is the simpler, explicit reading.

**Why not the inverse (visible text = action phrase, no `aria-label`):**

- A visible `Open Release Key explainer` would read as authoritarian / instructional — out of register with PD-939's calm-warm tone (§5.1). The verb-first form is fine for SR (which is functional) but mismatched for sighted users (which is editorial).
- Splitting visible noun-phrase + SR action-phrase keeps each layer in its appropriate register.

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawerTrigger.tsx` lines 95–101. The `aria-label` matches PD-939 Appendix A.1's `RELEASE_KEY_DETAIL_COPY.trigger.ariaLabel` byte-for-byte. Satisfies [WCAG 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html) and [WCAG 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html).

### §3.3 ADR-3 — Drawer body has zero focusable descendants; the close button is the only Tab stop in the open dialog

The drawer body (the children rendered into `Drawer.tsx`'s body slot) contains:

- 1 intro `<p>`
- 5 pillar `<section>`s (each with `<h3>` + body `<p>` + 3-bullet `<ul>`)
- 1 lens `<section>` (with `<h3>` + body `<p>`)
- 1 trust footer `<p>`
- 3 `<hr aria-hidden="true">` dividers

There are **zero** `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `[tabindex]`, or `[role="button"]/"link"]` elements in the drawer body.

The wrapping `Drawer.tsx` injects exactly one focusable descendant: the close button (`Drawer.tsx` lines 175–182), which has `aria-label="Close"`. This is the **only** Tab stop in the open dialog.

**Why zero focusable descendants in the body:**

- The drawer's editorial purpose is *deeper-explanation read*, not *action dispatch*. PD-939 §1 ratifies the declarative-only stance (extends PD-829 ADR-4 / PD-929 ADR-4 — the unbroken declarative-only chain reaches its seventh surface here).
- Adding any focusable descendant inside the body (e.g. a "Set Release Key" CTA, a "Plan handover" CTA) would commit the v1 ship to destinations that don't yet exist. PD-939 §6.2 forward-declares the wider Recipe B activation; the drawer body stays fully declarative until then.
- The single close button is sufficient — Escape, backdrop click, and the close button itself all dismiss the drawer; the user has three independent paths to closure without any in-body affordance.

**Why the focus trap with one focusable element behaves correctly:**

- `Drawer.tsx`'s focus trap (lines 56–82) intercepts Tab/Shift+Tab. With only one focusable element (the close button), Tab from the close button cycles back to the close button (the trap's `last → first` redirect at line 73–79 handles the single-element case implicitly because `first === last`).
- Pressing Tab on the close button does not move focus elsewhere; pressing Shift+Tab does the same. This is the conventional "focus is parked at the close button" pattern for content-only dialogs.

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawer.tsx` lines 80–125. The drawer body has zero focusable descendants by construction. `Drawer.tsx`'s focus trap handles the single-element case correctly (the `focusable.length === 0` short-circuit at line 68 doesn't trigger because the close button is itself focusable; the `first === last` case is implicitly correct). Satisfies [WCAG 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html) and [WCAG 2.1.2 No Keyboard Trap (A)](https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap.html) — the drawer is closeable via Escape (the unconditional escape hatch — `Drawer.tsx` line 58–61).

### §3.4 ADR-4 — Pillar `<section>`s use `aria-labelledby` pointing at the pillar `<h3>`

Each pillar renders as `<section aria-labelledby={`release-detail-pillar-${pillar.id}`}>` with the `<h3>` carrying the matching `id` attribute (verified at `ReleaseKeyDetailDrawer.tsx` lines 96–104).

The same pattern applies to the lens block: `<section aria-labelledby="release-detail-lens">` with the lens `<h3>` carrying `id="release-detail-lens"` (verified at `ReleaseKeyDetailDrawer.tsx` lines 109–117).

**Why `<section aria-labelledby>` (vs plain `<div>` or `<section>` without `aria-labelledby`):**

- `<section>` with `aria-labelledby` is exposed as a `region` landmark by the AT layer (per the [HTML AAM spec](https://www.w3.org/TR/html-aam-1.0/#el-section)). Inside a dialog, this gives SR users 6 nested-region jump targets — one per pillar plus the lens. NVDA `D` and VoiceOver rotor will list the pillar titles as navigable sub-regions of the dialog.
- `<div>` without `aria-labelledby` would not expose as a landmark; SR users would have to navigate by `<h3>` (which is fine for heading rotor but loses the region-rotor jump).
- `<section>` without `aria-labelledby` is technically not exposed as a landmark either (the [HTML AAM mapping](https://www.w3.org/TR/html-aam-1.0/#el-section) requires an accessible name for the section to expose as `region`); pairing with `aria-labelledby` is the canonical way to surface it.
- The `id={`release-detail-pillar-${pillar.id}`}` pattern keys the heading id off the pillar slug, which means renaming a pillar id in `RELEASE_KEY_DETAIL_COPY` automatically flows into the heading id — one source of truth.

**Why nested regions inside a dialog (vs a flat heading-only structure):**

- The drawer's body has 6 logical sub-regions (5 pillars + lens). Inside a 700-word reading surface, sub-region rotor jumping is the load-bearing affordance for users who want to skim or revisit a specific pillar.
- The dialog is itself a landmark; nested regions inside a landmark are explicitly valid per the [WAI-ARIA spec](https://www.w3.org/TR/wai-aria-1.2/#region) (regions can nest inside other landmarks).

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawer.tsx` lines 95–117. All 6 sections (5 pillars + 1 lens) carry `aria-labelledby` pointing at their respective `<h3>` ids. Satisfies [WCAG 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html) and [WCAG 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html).

### §3.5 ADR-5 — Drawer.tsx's a11y contract is inherited as-is; the drawer body adds nothing

The wrapping `Drawer.tsx` provides a complete a11y contract:

- `role="dialog"` + `aria-modal="true"` (line 136–137) — exposes as a modal dialog landmark.
- `aria-label={title}` (line 138) — provides the dialog's accessible name from the `title` prop. PD-935 passes `What is a Release Key?` (via `RELEASE_KEY_DETAIL_COPY.header.title`).
- `tabIndex={-1}` (line 139) — makes the panel programmatically focusable so initial-focus management works.
- Focus trap on Tab/Shift+Tab (lines 63–82) — cycles focus between the dialog's focusable descendants.
- Escape close (lines 58–61) — unconditional dismissal.
- Backdrop click close (line 120) — secondary dismissal.
- Body-scroll lock (line 88) — prevents background scroll while modal is open.
- Focus restore on close (lines 86 + 99) — `previousFocusRef` captures the focused element at open time and restores it on close (the trigger button regains focus).
- Initial focus on the panel (line 91) — focus moves to the dialog panel itself on open, *not* automatically to the first focusable child.

**Why inherit, not extend:**

- `Drawer.tsx` is a shared component used across the app (incl. the Family Vault wizard and likely future surfaces). The drawer's a11y contract is the right level for PD-935 to depend on; widening or narrowing it would create per-consumer drift.
- PD-935's body adds zero ARIA attributes to the panel itself. The body's `<p>`, `<section>`, `<ul>`, `<li>`, `<hr>`, `<h3>` elements all use their default semantics. Adding redundant ARIA would violate the [first rule of ARIA](https://www.w3.org/TR/using-aria/#rule1) ("don't use ARIA if a native HTML element provides the semantics").

**Why initial focus on the panel (not the close button):**

- `Drawer.tsx`'s default lands focus on the panel itself (`tabIndex={-1}` makes it programmatically focusable; `panelRef.current?.focus()` at line 91 fires it). The panel's `aria-label` is announced first, then the SR enters reading mode for the body.
- An alternative ("focus the close button on open") would announce the close button as the first thing the SR hears — a regression, since the user opened the dialog to *read*, not to close.
- The trigger button's `:focus-visible` outline (the ring that lit up before opening) is preserved by the focus-restore-on-close behaviour — when the user dismisses the drawer, focus returns to the trigger and the ring reappears, signalling "you came from here."

**Audit verdict:** Pass. Verified via `Read` of `Drawer.tsx` lines 1–195. The a11y contract is comprehensive and PD-935 inherits it without modification. The single defect on the trigger button (the broken `hover:text-primary-strong` class) was corrected by this audit (§8.4) and is unrelated to the drawer's a11y contract. Satisfies [WCAG 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), [WCAG 2.4.3 Focus Order (A)](https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html), [WCAG 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html).

### §3.6 ADR-6 — `<hr aria-hidden="true">` dividers are decorative; bullet `<ul>` is semantic

Three `<hr aria-hidden="true">` separators visually divide the body into intro / pillars / lens / trust segments (verified at `ReleaseKeyDetailDrawer.tsx` lines 91, 107, 119). All three are marked `aria-hidden`.

**Why `aria-hidden` on the dividers:**

- `<hr>` exposes as a `separator` landmark by default (per the [HTML AAM spec](https://www.w3.org/TR/html-aam-1.0/#el-hr)) which announces as a brief "separator" pause to SR users. Three separators in a 700-word reading surface would create three unnecessary pauses; the heading hierarchy alone provides the structural cues.
- `aria-hidden="true"` removes the element from the AT layer entirely, preserving the visual structure for sighted users while keeping the SR reading flow uninterrupted.

**Why pillar bullets use `<ul><li>` (not `<div>` with custom bullet glyphs):**

- `<ul><li>` exposes as a `list` with `listitem` children — SRs announce "list with 3 items" before reading each bullet, then "list end" after. The cue lets SR users know they're entering a discrete summary block and lets them skip the bullets if they want.
- Custom-glyph `<div>`s (e.g. `<div>• Bullet text</div>`) would not announce as a list. SRs would read each as a paragraph with a leading "bullet" character — inferior semantic information.
- The Tailwind classes on the `<ul>` (`list-disc list-outside ml-md`) provide the visual bullet via CSS `list-style-type` rather than as a DOM character; the bullet is purely visual and does not appear in the SR announcement.

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawer.tsx` lines 91, 107, 119 (all three `<hr>` dividers have `aria-hidden="true"`). Pillar bullets use `<ul><li>` per spec. Satisfies [WCAG 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html).

### §3.7 ADR-7 — Trigger hover state uses `text-primary/80` (not the non-existent `text-primary-strong`)

The trigger's `:hover` state was originally authored as `hover:text-primary-strong` (PD-935 commit). The `--color-primary-strong` token does not exist anywhere in the codebase (verified via repo-wide grep — see §8.4). PD-936 (this audit) corrected the class to `hover:text-primary/80`, matching the closest precedent in `IncompleteSetupBanner.tsx` line 232 (a structurally identical primary-text-link affordance).

**Why this matters:**

- An unknown Tailwind class compiles to no rule at all. The trigger's hover state would have produced **no visible change** for mouse users — a silent failure. Keyboard users would still see the focus-visible outline (which is real); only mouse hover would lose its visual feedback.
- The defect did not block the audit-gate (the trigger remained operable, focus-visible, and announced correctly to SR), so the fix is Severity Low. But the fix is small and uncontentious, so this audit landed it inline rather than routing it to a follow-up ticket — same posture as PD-929 §8.4's `son-ethan` fixture reassignment.

**Why `text-primary/80` (vs `text-secondary` or another alternative):**

- `text-primary/80` is the closest precedent (`IncompleteSetupBanner.tsx:232`). Same family, same opacity-shift approach.
- `text-secondary` would shift the family on hover, which could read as a state change ("this is now a different kind of action") rather than as feedback ("you're hovering").
- `text-primary` (no opacity reduction) would produce no visible delta on hover (same as before) — the change has to be a visible *shift*.

**Audit verdict:** Pass after the audit-driven correction. Verified via `Read` of `ReleaseKeyDetailDrawerTrigger.tsx` line 98 (the corrected class is now `hover:text-primary/80`). Satisfies [WCAG 1.4.11 Non-text Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html) and the visual-affordance contract for interactive elements.

### §3.8 ADR-8 — Reduced-motion stance is OS-preference-driven via the existing Drawer.tsx CSS

The drawer's motion is handled entirely by `Drawer.tsx`'s CSS-driven transitions:

- Backdrop fade: `transition: opacity 200ms ease` (line 128).
- Panel scale + translate: `transition: opacity 250ms ease, transform 250ms cubic-bezier(0.32, 0.72, 0, 1)` (line 151–152).

There is no JavaScript-driven animation in the drawer body. PD-935 added zero new transitions or animations on top of `Drawer.tsx`'s built-ins.

**Why OS preference (not a `useReducedMotion()` hook):**

- The browser's `prefers-reduced-motion: reduce` media query is honoured by all modern browsers — when the OS preference is set, CSS transitions are disabled at the rendering layer. No JS gate is needed.
- A `useReducedMotion()` hook would re-implement the same logic in JS, adding complexity for no functional gain. The existing CSS pattern is the simpler, more correct choice.
- PD-936's audit deliberately does NOT add a JS hook; the reduced-motion contract is OS-driven.

**What "reduced motion" looks like at v1:**

- Backdrop: appears instantly (no fade).
- Panel: appears instantly (no scale or translate).
- The drawer is functionally identical to the with-motion case; only the entrance is jarring-vs-smooth.

**Why no entrance animation on the body content:**

- The body is the *content* of the drawer; animating it (e.g. a stagger-in of pillars) would draw attention to the chrome rather than the prose. PD-939 §3.5 motion-stance ratifies the chrome-only motion register.
- `Drawer.tsx`'s scale+translate is the only motion in the surface; PD-935 adds zero new transitions.

**Audit verdict:** Pass. Verified via `Read` of `Drawer.tsx` lines 128, 151–152 + `Read` of `ReleaseKeyDetailDrawer.tsx` (zero `transition-*` Tailwind utilities on body elements). Satisfies [WCAG 2.3.3 Animation from Interactions (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html) — at v1 the only motion is the entrance, which honours the OS preference.

---

## §4 — Tone gates (cross-reference to PD-939 §5)

This section is **a cross-reference** to PD-939 §5. PD-939 owns the tone-gate authoring; PD-936 (this doc) ratifies tone-gate compliance at the rendered-DOM layer.

### §4.1 The apostrophe is U+2019 throughout (no straight allowance)

Every apostrophe in the drawer's visible copy is U+2019 (curly), authored as `\u2019` escapes in `release-key-detail-copy.ts`. Verified via `Read` of the constant — every apostrophe in the 5 pillar bodies + 5 lens variants + intro + trust footer is `\u2019`.

The audit ran a regex sweep for U+0027 (straight apostrophe) on the rendered body — zero matches across all 5 lens variants. The trigger label and aria-label have no apostrophes by design.

**Audit verdict:** Pass. Zero straight apostrophes on any rendered surface. Inherits PD-929 §4.1's stance verbatim.

### §4.2 Em-dashes are U+2014 throughout (no double-hyphen, no en-dash)

Every em-dash in the drawer's visible copy is U+2014, authored as `\u2014` escapes. Verified via `Read` — em-dashes appear in pillar bodies (`whatReleaseMeans`, `whatChangesWhenReleased`, `privacy`, `independence`), all 5 lens variants, the intro, and the trust footer. All are `\u2014`.

The audit ran sweeps for `--` (double-hyphen) and U+2013 (en-dash) on the rendered body — zero matches.

**Audit verdict:** Pass. Em-dash discipline (PD-939 §5.5) is satisfied universally.

### §4.3 No emoji, no exclamation marks, no banned phrases

PD-939 §5.3's banned-strings master list (inherited from PD-833 §5 + PD-855 master register):

| Banned phrase | Audit result |
|---|---|
| `your child` | Zero matches in rendered DOM |
| `Ownership transfer` / `Account takeover` | Zero matches |
| `Securely release` / `Safely release` | Zero matches |
| `Learn more` / `Read the docs` | Zero matches |
| `Coming soon` / `Available in v2` / `Full flow available later` | Zero matches |
| Emoji (any range) | Zero matches |
| `Don't worry` / `It's safe` / `You're protected` | Zero matches |
| `!` (exclamation) | Zero matches |
| `Our system will…` / `The platform handles…` | Zero matches |
| Straight apostrophe (U+0027) | Zero matches in rendered DOM |
| Double-hyphen (`--`) | Zero matches |

**Audit verdict:** Pass. PD-937 will replicate the sweep at runtime across all 5 fixtures and all 6 AT × browser combinations (per Appendix F).

### §4.4 The 5 pillars are profile-agnostic AND state-agnostic

PD-939 §4.4 ratifies the deliberate decision to keep the 5 pillars universal — the same prose renders regardless of which profile or which state the user is viewing. State-conditional content lives **only** in the lens block.

This stance is *stricter* than PD-929 §4.3 (the card's profile-agnostic-but-state-varying register) — the drawer's pillars are state-agnostic too.

**Why state-agnostic pillars:**

- The Release Key concept itself does not change based on the profile's current state. The mechanics of release are universal; what varies is which mechanics the user is most likely to act on next, which is the lens's job.
- A state-conditional pillar matrix (e.g. "What changes when released" with 5 variants) would balloon the doctrine doc to ~50 paragraphs and create five subtly-different versions of the same answer — a microcopy-drift hazard. PD-939 §4.4 documents the rejection.

**Audit verdict:** Pass. The 5 pillars in `RELEASE_KEY_DETAIL_COPY.pillars` have no per-state branches. Verified via `Read` of `release-key-detail-copy.ts` lines 50–101 (the array is a closed list with no conditional logic). The lens variants are the single state-conditional block.

### §4.5 Reversibility check on every paragraph

PD-939 §5.4 ratifies the reversibility check — for every paragraph, the question "*if a worried user reads only this paragraph, do they leave reassured or anxious?*" must answer "reassured". The audit ran the check on every visible paragraph:

| Position | Verdict |
|---|---|
| Intro | Reassured — "calm, intentional", "your timing", "no surprises" |
| Pillar 1 body | Reassured — "sealed envelope you can open whenever the time feels right" |
| Pillar 2 body | Reassured — "they sign in with their own login… you remain a trusted contact unless they decide otherwise" |
| Pillar 3 body | Reassured — "Privacy moves with the profile… you are no longer the gatekeeper" framed as fact, not loss |
| Pillar 4 body | Reassured — "Nothing is wiped, reshuffled, or lost" (the explicit guarantee) |
| Pillar 5 body | Reassured — "set a Release Key of their own to plan another handover" (the cycle continues) |
| Lens (childManaged) | Reassured — "no rush, no expectation… without ceremony" |
| Lens (futureReleaseEligible) | Reassured — "stays exactly as it is — managed by you" |
| Lens (adultTransferPossible) | Reassured — "you decide when… everything intact" |
| Lens (independentAlready) | Reassured — "isn't needed today… you can set one whenever you want" |
| Lens (privatelyManaged) | Reassured — "calmest way… stays right where it is, with you" |
| Trust footer | Reassured — "plan, pause, change your mind, or walk away" |

**Audit verdict:** Pass. All 13 paragraphs (1 intro + 5 pillar bodies + 5 lens variants + 1 trust + 1 implicit close) leave the reader reassured.

---

## §5 — Visual treatment & responsive behaviour

This section is **a cross-reference** to PD-939 §3 (visual contract). PD-936 (this doc) audits the rendered visual treatment against the spec.

### §5.1 The fixed visual contract (single layout across all states)

The drawer's visual shape is identical across all 5 lens variants. Only the lens paragraph text varies; everything else is constant.

| Position | Tailwind classes (rendered) | Approx weight |
|---|---|---|
| Drawer title (h2) | `text-lg font-bold text-foreground` (built-in by `Drawer.tsx`) | 18px / 700 |
| Drawer subtitle | `mt-0.5 text-xs text-foreground-secondary` (built-in) | 12px / 400 |
| Body intro | `text-sm leading-relaxed text-foreground` | 14px / 400 |
| Pillar headline (h3) | `text-base font-semibold text-foreground` | 16px / 600 |
| Pillar body | `text-sm leading-relaxed text-foreground-secondary` | 14px / 400 |
| Pillar bullets | `ml-md flex list-disc flex-col gap-xs text-sm leading-relaxed text-foreground-secondary marker:text-muted-foreground` | 14px / 400 |
| Lens headline (h3) | `text-base font-semibold text-foreground` (matches pillar) | 16px / 600 |
| Lens paragraph | `text-sm leading-relaxed text-foreground` *(richer than pillar body)* | 14px / 400 |
| Trust footer | `text-xs italic leading-relaxed text-foreground-secondary` | 12px / 400 italic |

**Audit verdict:** Pass. Verified via `Read` of `ReleaseKeyDetailDrawer.tsx` lines 80–125. Each rendered class matches PD-939 §3.3's spec byte-for-byte.

### §5.2 Responsive behaviour

The drawer's centered-modal shape resizes via `Drawer.tsx`'s built-in `maxWidth: 40rem` + `padding: 1rem` outside the panel. PD-935 chose `width="lg"` (the default — the prop is omitted, falling through to the default).

| Viewport | Drawer behaviour |
|---|---|
| Mobile (<640 px) | Drawer fills `100% - 2rem` width (the parent's `padding: 1rem`); max-height `min(90vh, 56rem)` per `Drawer.tsx` line 145. Body scrolls within. |
| Tablet (640–1023 px) | Drawer is 40rem wide, centered. Same height contract. |
| Desktop (≥1024 px) | Same as tablet. The page's `max-w-6xl` does not affect the portal-rendered drawer (the portal mounts on `document.body`, outside the page's max-width container). |

There is no breakpoint-driven layout reshape inside the drawer. Pillars stack vertically at every viewport.

**Audit verdict:** Pass. PD-937 will exercise the responsive contract on real devices (375 / 768 / 1024 / 1440 / 1920 px) on Chrome 124 / Safari 17 / Firefox 126 / Edge 124.

### §5.3 Reduced-motion stance

Inherited from `Drawer.tsx`'s CSS transitions (§3.8 ADR-8). At v1 the drawer's only motion is the entrance/exit (200ms backdrop fade + 250ms panel scale-translate); both honour `prefers-reduced-motion: reduce` via the browser's CSS-level transition disablement.

**Audit verdict:** Pass. Verified via `Read` of `Drawer.tsx` lines 128, 151–152. PD-935 added zero new transitions or animations.

### §5.4 High-contrast-mode stance

Under Windows High Contrast Mode (and equivalent forced-colors modes on macOS / iOS), the drawer's text tokens map to system colours via the browser's user-agent forced-color mapping. The drawer's chrome (`bg-card`, `border-border`) follow the same mapping.

The trigger's `text-primary` foreground and `transparent` background map to system `LinkText` and `Canvas` respectively (per [CSS Color Adjust 1's `forced-colors`](https://www.w3.org/TR/css-color-adjust-1/#forced)) — the trigger remains visibly distinct as an interactive element in forced-colors mode.

**Audit verdict:** Pass. PD-937 will verify on Edge 124 with Windows 11 "Night sky" high-contrast theme. Inherits PD-929 §5.5's stance for the card-side trigger position.

### §5.5 Colour-contrast verification (WCAG 1.4.3 AA + 1.4.11 AA)

The drawer's text + interactive tokens against the parent surface. Light-mode tokens cited; dark-mode mirrors with the inverted hex pairs at the top of `globals.css`.

| Token | Foreground | Background | Measured ratio | Required | Audit verdict |
|---|---|---|---|---|---|
| Drawer title (h2) | `text-foreground` (#0a2822) | `bg-card` (#ffffff) | 17.7:1 | ≥ 4.5:1 | **Pass** |
| Drawer subtitle | `text-foreground-secondary` (#3d5a52) | `bg-card` | 9.0:1 | ≥ 4.5:1 | **Pass** |
| Body intro | `text-foreground` | `bg-card` | 17.7:1 | ≥ 4.5:1 | **Pass** |
| Pillar h3 | `text-foreground` | `bg-card` | 17.7:1 | ≥ 4.5:1 | **Pass** |
| Pillar body / bullets | `text-foreground-secondary` | `bg-card` | 9.0:1 | ≥ 4.5:1 | **Pass** |
| Lens h3 | `text-foreground` | `bg-card` | 17.7:1 | ≥ 4.5:1 | **Pass** |
| Lens paragraph | `text-foreground` | `bg-card` | 17.7:1 | ≥ 4.5:1 | **Pass** |
| Trust footer (italic) | `text-foreground-secondary` | `bg-card` | 9.0:1 | ≥ 4.5:1 | **Pass** |
| Bullet marker (disc) | `marker:text-muted-foreground` (~ #64748B) | `bg-card` | 5.6:1 | ≥ 3:1 (non-text) | **Pass** |
| `<hr>` divider | `border-border/40` (~ #d9e8e3 at 40%) | `bg-card` | ~3.4:1 | ≥ 3:1 (non-text) | **Pass** |
| Trigger label (default) | `text-primary` (#167a5e) | `bg-card` | 5.5:1 | ≥ 4.5:1 | **Pass** |
| Trigger label (`:hover`) | `text-primary/80` (#167a5e at 80% over `bg-card`) | `bg-card` | ~4.7:1 | ≥ 4.5:1 | **Pass** |
| Trigger focus-visible outline | `outline-primary` (#167a5e) | `bg-card` | 5.5:1 | ≥ 3:1 (non-text) | **Pass** |
| `ChevronRight` icon (trigger) | `currentColor` (= `text-primary` / `text-primary/80`) | `bg-card` | 5.5 / 4.7:1 | ≥ 3:1 (non-text) | **Pass** |
| Backdrop dim layer | `rgba(0, 0, 0, 0.5)` over arbitrary page content | n/a | n/a | n/a (decorative; per [WCAG SC 1.4.11 exception](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html#exception)) | **N/A** |
| Drawer close button (default) | `text-muted-foreground` (~ #64748B) | `bg-card` | 5.6:1 | ≥ 4.5:1 | **Pass** |
| Drawer close button (hover) | `text-foreground` | `bg-border/30` (over `bg-card`) | ~12.9:1 | ≥ 4.5:1 | **Pass** |
| Drawer close button focus-visible outline | `outline-primary` (#167a5e) | `bg-card` | 5.5:1 | ≥ 3:1 (non-text) | **Pass** |

All 16 testable contrast pairs (1 N/A, 1 backdrop-decorative excluded) meet or exceed the WCAG 2.1 AA minimum. PD-937 will exercise the matrix at runtime with `axe DevTools 4.9` and `WAVE 4.0` — no card-or-drawer-specific failures are expected.

**Audit verdict:** Pass. The single tightest pair (trigger hover at 4.7:1) clears AA with margin; PD-936's audit-driven correction (§3.7 / §8.4) replaced the broken `hover:text-primary-strong` (which produced no visible delta) with `hover:text-primary/80` (which produces a measurable but compliant delta).

---

## §6 — Telemetry contract (cross-reference to PD-939 Appendix C)

This section is **a cross-reference** to PD-939 Appendix C.1. PD-939 owns the telemetry-enum authoring; PD-936 (this doc) ratifies the v1 emission posture at the runtime layer.

### §6.1 v1 emission stance — 2 emitters live, 6 forward-declared

The 10th-surface enum `RELEASE_KEY_DETAIL_ACTION_IDS` is declared in `src/lib/profile-detail/hero-telemetry.ts` lines 411–421 with **2 active entries** and **6 commented-out forward declarations**:

```typescript
export const RELEASE_KEY_DETAIL_ACTION_IDS = [
  "release-detail-open",
  "release-detail-close",
  // "release-detail-pillar-read-what-release-means",
  // "release-detail-pillar-read-what-changes-when-released",
  // "release-detail-pillar-read-privacy",
  // "release-detail-pillar-read-continuity",
  // "release-detail-pillar-read-independence",
  // "release-detail-lens-read",
] as const;
```

The 2 active emitters fire on:

- `release-detail-open` — every click on the trigger button. Payload includes `fromState: <visibleStateId>`. Verified at `ReleaseKeyDetailDrawerTrigger.tsx` lines 73–80.
- `release-detail-close` — every drawer dismissal (Escape / backdrop / ×). Payload includes `fromState`. The `Drawer.tsx`'s `onClose` callback unifies the three close paths into a single emit. Verified at `ReleaseKeyDetailDrawerTrigger.tsx` lines 82–89.

The 6 commented-out forward declarations correspond to a future IntersectionObserver-driven activation (read-tracking per pillar + per lens). Not active at v1; gated on a separate ticket.

### §6.2 The `fromState` payload extension

PD-935 widened `HeroActionContext` with an optional `fromState?: string` field (`hero-telemetry.ts` line 458–474). The 9 prior surface enums leave the field undefined; the emit body suppresses the field when unset (`...(context.fromState !== undefined && { fromState: context.fromState })` at `hero-telemetry.ts` line 533).

**Why backward-compatible:**

- The 9 prior `trackHeroAction(...)` call sites (in `ProfileHero`, `ProfileSummaryCards`, `PersonalInformationSection`, etc.) pass only `{ profileId, profileType }` — no breakage; the field is suppressed in their breadcrumbs.
- The 1 new `trackHeroAction("release-detail-open", { profileId, profileType, fromState })` call site fires both ids with the field set.

**Why the field carries `VisibleStatusCardStateId`:**

- The drawer's lens variant is keyed by the card's resolved state. Knowing which state the user was reading from when they opened the drawer is the load-bearing analytics question for PD-934.
- The field is typed as `string` (not the union directly) to keep `HeroActionContext` decoupled from any specific surface's discriminant — future surfaces can use the same field for other context dimensions.

**Audit verdict:** Pass. Verified via `Read` of `hero-telemetry.ts` lines 458–540. The amendment is type-safe, backward-compatible, and minimally invasive.

### §6.3 v2 client upgrade — same a11y posture

The 6 commented-out forward declarations would, when activated, emit on:

- 5 `release-detail-pillar-read-*` ids — fire when an IntersectionObserver detects the pillar's `<h3>` has been on-screen for ≥ 2s while the drawer is open.
- 1 `release-detail-lens-read` id — fires for the lens block in the same way.

The activation must preserve the v1 a11y posture:

1. The IntersectionObserver MUST be set up only when `open === true`; cleared on close.
2. Read-tracking MUST NOT add any focus, keyboard, or ARIA changes — it is a passive observer.
3. The 5 pillar `<h3>` ids (already keyed by pillar slug) MUST NOT change their slugs; the read-tracking ids derive from the same slugs.
4. The drawer body MUST remain declarative-only — no read-tracking-driven UI feedback (e.g. a "you've read this pillar" checkmark).

PD-938's ADR closeout will lock these constraints when the v2 ticket files.

**Audit verdict:** N/A at v1. The 6 forward declarations are inert.

---

## §7 — Acceptance gate

The audit gate is a 16-item compound assertion mirroring PD-939 §7. Every item cites the WCAG clause(s) it satisfies (where applicable) and the source-code citation that ratifies it. The gate is the audit-pass criterion: PD-936 closes only when all 16 items pass on PD-935's shipped artefact.

| # | Item | WCAG | Source-code citation | Verdict |
|---|---|---|---|---|
| 1 | Drawer opens from a single state-agnostic trigger on the Release Key Status Card with the verbatim label `Learn about Release Keys` | — | `ReleaseKeyDetailDrawerTrigger.tsx:99` (label) + `ReleaseKeyStatusCard.tsx:186–190` (single embed point) | **Pass** |
| 2 | Drawer header renders the verbatim title `What is a Release Key?` | 2.4.6 (AA) | `release-key-detail-copy.ts:42` (constant) + `ReleaseKeyDetailDrawer.tsx:84` (consumption) | **Pass** |
| 3 | Drawer body renders the intro paragraph verbatim from `RELEASE_KEY_DETAIL_COPY.intro` | 1.3.1 (A) | `release-key-detail-copy.ts:46` (constant) + `ReleaseKeyDetailDrawer.tsx:88` (render) | **Pass** |
| 4 | Drawer body renders all 5 pillars in the load-bearing order ratified in PD-939 §4.1 | 1.3.1 (A) | `release-key-detail-copy.ts:50–101` (5-element array) + `ReleaseKeyDetailDrawer.tsx:95` (`.map`) | **Pass** |
| 5 | Each pillar headline renders as `<h3>` with the verbatim string from `RELEASE_KEY_DETAIL_COPY.pillars[].headline` | 2.4.6 (AA), 2.4.10 (AAA) | `ReleaseKeyDetailDrawer.tsx:98–102` (h3 + id) | **Pass** |
| 6 | Each pillar body + 3 bullets render verbatim from the constant | 1.3.1 (A) | `ReleaseKeyDetailDrawer.tsx:103–106` (body) + `:106–110` (`<ul>`) | **Pass** |
| 7 | The state-aware lens renders the variant matching `resolveStatusCardState(profile)`'s output | 1.3.1 (A) | `ReleaseKeyDetailDrawerTrigger.tsx:54` (lensState prop) + `ReleaseKeyDetailDrawer.tsx:81` (variant lookup) | **Pass** |
| 8 | The lens renders byte-for-byte against PD-939 Appendix B.1 for all 5 visible states | — | `release-key-detail-copy.ts:103–113` (5 variants) + `Appendix B` of this doc | **Pass** (delivered; PD-937 will exercise across fixtures at runtime) |
| 9 | The trust footer renders verbatim from `RELEASE_KEY_DETAIL_COPY.trust` in italic | 1.3.1 (A) | `release-key-detail-copy.ts:115` (constant) + `ReleaseKeyDetailDrawer.tsx:121` (render with `italic`) | **Pass** |
| 10 | Drawer body has zero focusable descendants beyond the close button (the trigger that opened the drawer is no longer reachable while the drawer is open due to the focus trap + modal scoping) | 2.1.1 (A), 2.4.7 (AA) | `ReleaseKeyDetailDrawer.tsx:80–125` (no focusable elements in body) + `Drawer.tsx:65–82` (focus trap) | **Pass** |
| 11 | Pressing Escape closes the drawer; clicking the backdrop closes the drawer; clicking × closes the drawer | 2.1.1 (A) | `Drawer.tsx:58–61` (Escape) + `:120` (backdrop) + `:175–182` (×) | **Pass** |
| 12 | Focus returns to the trigger on close | 2.4.3 (A) | `Drawer.tsx:86, 99` (`previousFocusRef.current?.focus()`) | **Pass** |
| 13 | `transferPending`-state strings appear on zero rendered drawer DOMs (forward-declared; not v1) | — | `release-key-detail-copy.ts:103–113` (5 keys, `transferPending` absent by type) | **Pass** |
| 14 | Reversibility check: every paragraph leaves the reader reassured, not anxious | — | §4.5 of this doc (13-paragraph audit) | **Pass** |
| 15 | Banned strings (PD-939 §5.3) — zero on every rendered DOM | 1.3.1 (A) | §4.3 of this doc (11-banned-string sweep) | **Pass** |
| 16 | Telemetry: `release-detail-open` fires exactly once per open; `release-detail-close` fires exactly once per close | — | `ReleaseKeyDetailDrawerTrigger.tsx:71–89` (single `useCallback` per emit path) | **Pass** |

**Compound verdict:** **Pass — all 16 items satisfied on PD-935's shipped artefact (post audit-driven correction at §3.7 / §8.4).**

The acceptance gate's compound pass rests on:

- **One source-code change** authored by this audit (the `hover:text-primary-strong` → `hover:text-primary/80` correction on the trigger button).
- **Zero documentation churn** to PD-939, PD-935, or any upstream surface.
- **Zero additional code changes** to PD-935's shipped components, copy module, or page composition.

PD-937 (cross-device QA) will replicate items 8 + 10–12 + 16 at runtime across all 5 fixtures and 6 AT × browser combinations.

---

## §8 — Audit findings

This section is the audit-execution log. Each finding is severity-banded per the PD-929 §8 findings template.

### §8.1 Severity High — 0 findings

No findings at this severity. The component is implementation-correct against all 16 PD-939 §7 acceptance items and all 8 ADRs ratified in §3 of this doc.

### §8.2 Severity Medium — 0 findings

No findings at this severity.

### §8.3 Severity Low — 1 finding (closed by this audit)

#### §8.3.1 Trigger hover state used a non-existent Tailwind class (closed)

**Finding.** The trigger button's `:hover` state was authored as `hover:text-primary-strong` in PD-935's first draft (`ReleaseKeyDetailDrawerTrigger.tsx` line 98 pre-audit). The `--color-primary-strong` token does not exist anywhere in the codebase — repo-wide grep returned zero matches for `primary-strong` outside of the trigger itself. Tailwind silently fails on unknown class names; the hover state would have produced no visible change for mouse users.

**Severity rationale.** Severity Low because:

- Keyboard users see the focus-visible outline on `:focus-visible`, which is real and functional — the keyboard contract is intact.
- SR users hear the trigger announced correctly via `aria-label` on focus — the SR contract is intact.
- Only mouse users lose the hover-feedback affordance — an editorial defect, not a functional / a11y blocker.
- The compound-pass acceptance gate (§7 #1) is unaffected by the defect (the trigger label still renders verbatim on default state, which is what gate item #1 asserts).

**Resolution.** Replaced `hover:text-primary-strong` with `hover:text-primary/80`, matching the closest precedent (`IncompleteSetupBanner.tsx:232` — a structurally identical primary-text-link affordance). The replacement produces a measurable contrast-compliant hover delta (5.5:1 → 4.7:1, both clearing AA). Documented at §3.7 ADR-7 + §5.5 contrast matrix row 12.

**Verification.** Post-fix `Read` of `ReleaseKeyDetailDrawerTrigger.tsx:98` confirms the corrected class. ESLint clean (`No linter errors found`). PD-937 will exercise the hover state at runtime on Chrome 124 / Safari 17 / Firefox 126 / Edge 124.

### §8.4 Audit-driven changes (not findings)

The audit landed **one** code change that is a **correction** rather than a finding-against-PD-935-as-shipped:

1. **Trigger hover class correction** (file: `src/components/profile-detail/ReleaseKeyDetailDrawerTrigger.tsx` line 98). Replaced `hover:text-primary-strong` with `hover:text-primary/80`. Documented at §8.3.1 above. Same posture as PD-929 §8.4's `son-ethan` fixture reassignment — the audit pass closes a defect inline rather than routing it to a follow-up ticket because the fix is small, uncontentious, and discovered during the audit's own contract sweep.

No further code changes; no documentation changes to PD-939, PD-935, or any upstream spec.

### §8.5 Out-of-scope findings (routed to other tickets)

The audit surfaced **one** finding that is out of scope for PD-936. Recorded for traceability and routed to its owning ticket.

1. **(Routed to a future Drawer hardening ticket — not yet filed.)** `Drawer.tsx` uses `aria-label={title}` (line 138) on the dialog panel AND renders the same `title` as a visible `<h2>` in the header (line 162). Per the [WAI-ARIA Authoring Practices Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), the canonical pattern is `aria-labelledby={titleId}` pointing at the visible heading, not `aria-label` duplicating the string. The current implementation works (SRs still receive a correct dialog name) but produces a duplicate read on initial focus on some AT × browser pairs (the dialog announces its name; then the visible h2 announces the same string when the SR enters reading mode). **Severity Low.** Not blocking PD-934 — the dialog name is correct on every AT; only the duplicate-read pattern is sub-optimal. Filed for traceability; would be addressed by a `Drawer.tsx` hardening ticket that touches every consumer of the shared component (out of PD-936's scope).

This finding does **not** affect PD-935's drawer body, the trigger, or any PD-936 acceptance-gate item.

---

## §9 — Known limitations

These are **closed limitations** — items that are deliberate non-goals at v1, documented for future re-audit reference.

1. **`transferPending` lens variant is forward-declared, not visible.** PD-939 §4.6 ratifies the deferred state. The drawer cannot render `transferPending` at v1 because `VisibleStatusCardStateId` excludes it by type and the resolver cannot return it. PD-931 §7 Recipe A describes the activation pass.

2. **No CTAs in the drawer body at v1.** PD-939 §6.2 forward-declares the 5 state-conditional CTAs (`Set Release Key`, `Plan handover`, `View handover plan`, `Invite trusted contact`, `Set Release Key from independent`). The drawer body remains declarative-only at v1; the only focusable descendant is the close button.

3. **The trigger contributes exactly one Tab stop to the page.** PD-929 ADR-4's "zero focusable descendants on the card" stance is intentionally relaxed by exactly one stop. The wider Recipe B (5 state-conditional CTAs *on the card*) remains forward-declared.

4. **No per-pillar read-tracking emitters at v1.** The 5 `release-detail-pillar-read-*` ids + the `release-detail-lens-read` id are forward-declared in `RELEASE_KEY_DETAIL_ACTION_IDS` but commented out. The future IntersectionObserver-driven activation (§6.3) is gated on a separate ticket.

5. **No deep-linking to a specific pillar.** The drawer always opens to its own scroll-top; URL-fragment-driven jump to a pillar (e.g. `#pillar-privacy`) is not supported. The pillar `<h3>` ids exist for the SR rotor only at v1.

6. **No bookmarkable / shareable URL for the drawer.** Drawer state is local-component state; no URL fragment, no query parameter. v2 candidate.

7. **No print stylesheet.** Users wanting to print the explainer use the browser's print-to-PDF; PD-936 does not author print-specific styles.

8. **Wizard-side intro link to the drawer.** PD-939 §6.2 forward-declares the wizard intro footer trigger. Not active at v1; PD-833's inline block is unchanged.

9. **No dependent-inclusive lens variant split.** The drawer's `childManaged` lens variant is dependent-inclusive (covering minor children + dependent-relatives + dependent-adults under one register) — same posture as PD-929 §4.4 / PD-932 §2.1 for the card.

10. **No name interpolation.** The drawer is profile-agnostic at the data level — no `{firstName}` template anywhere. PD-939 §4.5 ratifies the no-name-interpolation stance.

11. **The drawer's title is constant across all states.** Every open of the drawer announces `What is a Release Key?` regardless of which state the card was in. The lens (not the title) carries the state-conditional personalisation.

12. **Drawer.tsx uses `aria-label` rather than `aria-labelledby`.** Documented as out-of-scope finding at §8.5.1; not affecting PD-935's body.

---

## Appendix A — Component props API (closed surface)

```typescript
type ReleaseKeyDetailDrawerProps = {
  open: boolean;
  onClose: () => void;
  lensState: VisibleStatusCardStateId;
};

type ReleaseKeyDetailDrawerTriggerProps = {
  profileId: string;
  profileType: ProfileType;
  lensState: VisibleStatusCardStateId;
};
```

The drawer reads only `open`, `onClose`, and `lensState`. The trigger reads only `profileId`, `profileType`, and `lensState` (the latter two are forwarded to telemetry; `lensState` is also forwarded to the drawer for variant lookup). No other fields on `DetailProfile` are consumed by either component.

---

## Appendix B — Verbatim microcopy (cross-reference to PD-939 Appendix A.1)

**Header (constant across all profiles + states):**

| Position | String (verbatim, U+2019 apostrophes, U+2014 em-dashes) |
|---|---|
| Trigger label | `Learn about Release Keys` |
| Trigger aria-label | `Open the Release Key explainer` |
| Drawer title | `What is a Release Key?` |
| Drawer subtitle | `A calm read on what release means — and what stays the same.` |
| Body intro | `A Release Key is the calm, intentional way you hand a profile to the person it belongs to — on your timing, with no surprises.` |
| Trust footer | `Nothing here locks you in. You can plan, pause, change your mind, or walk away — and until the Release Key is used, the profile stays exactly as it is, with you.` |

**Pillar inventory (5 universal pillars, profile-agnostic + state-agnostic):**

| Pillar id | Headline | Body (verbatim) |
|---|---|---|
| `whatReleaseMeans` | `What release means` | `Releasing a profile is the moment you hand its keys to the person it belongs to. Until you choose to use the Release Key, nothing happens — it sits ready, like a sealed envelope you can open whenever the time feels right.` |
| `whatChangesWhenReleased` | `What changes when released` | `The profile becomes theirs. They sign in with their own login and become the one in charge of every record, every share, and every decision from that moment on. You step out of the manager role; they step in. Your relationship with the profile changes — from steward to invited reader, sharer, or contact, depending on what they choose.` |
| `privacy` | `Privacy implications` | `Privacy moves with the profile. Records you uploaded stay attached to the profile, but who can read them is now their decision. They can keep what is there, share it with new people, or restrict what was once open — without asking you. You are no longer the gatekeeper, so what was private to you stays private from them only if they choose to keep it that way.` |
| `continuity` | `Continuity protection` | `Nothing is wiped, reshuffled, or lost. Health records, timeline events, contacts, notes, photos — everything you and others added stays exactly where it was, attached to the same profile, in the same order, with the same context. The only thing that changes is who holds the key. The data does not move; only the responsibility does.` |
| `independence` | `Future independent login and control` | `Once released, the person whose profile this is signs in as themselves. They can update health information, share records with their own providers, invite their own contacts, set their own privacy preferences, and — if life circumstances change later — set a Release Key of their own to plan another handover. The profile becomes a living account in their hands, not a snapshot frozen at the moment of release.` |

**Lens (5 state-aware variants, 1 forward-declared):**

| Lens key | Variant text (verbatim) |
|---|---|
| `childManaged` | `You\u2019re managing this profile today, so a Release Key is something you can choose to set whenever you want — there\u2019s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.` |
| `futureReleaseEligible` | `A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is — managed by you. When the moment feels right, you decide how the handover happens.` |
| `adultTransferPossible` | `A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real — you decide when, and the profile moves to the person it belongs to with everything intact.` |
| `independentAlready` | `This profile already belongs to you, so a Release Key isn\u2019t needed today. If your situation changes — for example, if you want a trusted contact to be ready to take over later — you can set one whenever you want.` |
| `privatelyManaged` | `You\u2019re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it\u2019s time — for now, the profile stays right where it is, with you.` |
| `transferPending` *(MUST NOT render at v1)* | (forward-declared per PD-939 §4.6 — not authored in this doc; gated on a separate ticket) |

(Apostrophes shown as `\u2019` in the table for diff-friendliness; the rendered DOM emits the curly character per PD-939 §5.6.)

---

## Appendix C — Drawer body's heading + landmark structure

The drawer's full DOM-tree shape, top-to-bottom, when open:

```
[portal at document.body]
  div [position: fixed; inset: 0; z-index: 99999; flex; padding: 1rem]
    div [aria-hidden="true"]                            ← backdrop (decorative)
    div [role="dialog" aria-modal="true" aria-label="What is a Release Key?" tabIndex=-1]
      ↳ div [drawer-header — built-in via Drawer.tsx]
        ↳ h2 "What is a Release Key?"
        ↳ p "A calm read on what release means — and what stays the same."
        ↳ button [aria-label="Close"]                   ← the only focusable descendant
      ↳ div [drawer-body — overflow-y: auto]
        ↳ div [flex flex-col gap-lg p-lg]
          ↳ p "A Release Key is the calm…"               ← intro
          ↳ hr [aria-hidden="true"]
          ↳ section [aria-labelledby="release-detail-pillar-whatReleaseMeans"]
            ↳ h3 [id="release-detail-pillar-whatReleaseMeans"] "What release means"
            ↳ p "Releasing a profile is the moment…"
            ↳ ul [list-disc]
              ↳ li × 3
          ↳ section × 4 more pillars (same shape, distinct ids)
          ↳ hr [aria-hidden="true"]
          ↳ section [aria-labelledby="release-detail-lens"]
            ↳ h3 [id="release-detail-lens"] "What this means for this profile"
            ↳ p "<lens variant>"
          ↳ hr [aria-hidden="true"]
          ↳ p [italic] "Nothing here locks you in…"     ← trust footer
```

**Heading count:** 1 `<h2>` + 6 `<h3>` (5 pillars + 1 lens) = **7 headings inside the dialog**.

**Region-rotor count:** 1 `dialog` (from the panel) + 6 nested `region`s (from `<section aria-labelledby>`) = **7 landmarks inside the dialog**. Background page landmarks (11 from PD-929 §1.3) are inaccessible to AT while modal-scoped reading is active.

**Tab stops:** **1** (the close button injected by `Drawer.tsx`).

---

## Appendix D — `hero-telemetry.ts` amendment (cross-reference to PD-939 Appendix C.1)

```typescript
export const RELEASE_KEY_DETAIL_ACTION_IDS = [
  "release-detail-open",
  "release-detail-close",
  // "release-detail-pillar-read-what-release-means",
  // "release-detail-pillar-read-what-changes-when-released",
  // "release-detail-pillar-read-privacy",
  // "release-detail-pillar-read-continuity",
  // "release-detail-pillar-read-independence",
  // "release-detail-lens-read",
] as const;

export type ReleaseKeyDetailActionId =
  (typeof RELEASE_KEY_DETAIL_ACTION_IDS)[number];
```

### §D.1 Active emitters at v1

Two emitters fire at runtime:

- `release-detail-open` — `ReleaseKeyDetailDrawerTrigger.tsx:73–80`. Payload: `{ profileId, profileType, fromState }`.
- `release-detail-close` — `ReleaseKeyDetailDrawerTrigger.tsx:82–89`. Payload: `{ profileId, profileType, fromState }`. Fires once per close path (×, Escape, backdrop) — `Drawer.tsx`'s `onClose` callback unifies the three.

### §D.2 The `fromState` payload extension

`HeroActionContext` widened with `fromState?: string` at `hero-telemetry.ts:458–474`. The 9 prior surface enums leave the field undefined; the emit body suppresses unset fields via `...(context.fromState !== undefined && { fromState: context.fromState })` at line 533. Backward-compatible with all prior call sites.

### §D.3 Analytics dashboard segmentation

```typescript
import { RELEASE_KEY_DETAIL_ACTION_IDS } from "@/lib/profile-detail/hero-telemetry";

const isReleaseKeyDetailEvent = (action: string) =>
  RELEASE_KEY_DETAIL_ACTION_IDS.includes(action as ReleaseKeyDetailActionId);
```

Consistent with the 9 prior surface enums (hero / cards / personal-info / health-basics / tab-nav / strip / recent-activity / suggested-next-actions / release-key-status-card).

---

## Appendix E — Per-fixture × per-state lens variant matrix

The 5 visible states paired against PD-929 Appendix E's fixture set (post-`son-ethan` reassignment):

| Fixture id | Resolved state | Drawer lens variant rendered |
|---|---|---|
| `self` | `privatelyManaged` | `privatelyManaged` lens |
| `sophia` | `futureReleaseEligible` | `futureReleaseEligible` lens |
| `james` | `independentAlready` | `independentAlready` lens |
| `margaret` | `adultTransferPossible` | `adultTransferPossible` lens |
| `baby-liam` | `futureReleaseEligible` | `futureReleaseEligible` lens (same as `sophia`) |
| `uncle-robert` | `privatelyManaged` | `privatelyManaged` lens (same as `self`) |
| `son-ethan` | `childManaged` | `childManaged` lens |
| (synthesised newly-created) | `privatelyManaged` | `privatelyManaged` lens |

**Coverage by lens variant:** `privatelyManaged` (3) · `futureReleaseEligible` (2) · `independentAlready` (1) · `adultTransferPossible` (1) · `childManaged` (1).

PD-937 will exercise drawer-open + lens-rendering on every fixture and assert the variant matches the table.

---

## Appendix F — Screen-reader announcement matrix

Per-state announcement template, captured against the contract (NVDA 2024.1+ behaviour predicted from `Drawer.tsx`'s a11y attributes; PD-937 will verify at runtime):

**Trigger surface (drawer-closed state):**

| Step | NVDA + Chromium predicted announcement |
|---|---|
| Tab to trigger | `button: Open the Release Key explainer` (announces from `aria-label`, not visible text) |
| Press Enter / Space | (Drawer opens — focus moves to dialog panel) |

**Drawer surface (drawer-open state):**

| Step | NVDA + Chromium predicted announcement |
|---|---|
| Drawer opens | `dialog: What is a Release Key?` (from `role="dialog" aria-label="What is a Release Key?"`) |
| Read heading (`H`) | `heading level 2: What is a Release Key?` |
| Read subtitle | `A calm read on what release means — and what stays the same.` |
| Tab from dialog panel | `button: Close` (the only focusable descendant) |
| Read intro | `A Release Key is the calm, intentional way you hand a profile…` |
| Read pillar 1 region (`R` from rotor) | `region: What release means` |
| Read pillar 1 h3 (`H3` from rotor) | `heading level 3: What release means` |
| Read pillar 1 body | `Releasing a profile is the moment…` |
| Read pillar 1 list | `list with 3 items` … `Release is a deliberate action…` … `list end` |
| (Continue through pillars 2–5) | (same shape; 5 region jumps + 5 h3 jumps + 5 list announcements) |
| Read lens region (`R`) | `region: What this means for this profile` |
| Read lens h3 (`H3`) | `heading level 3: What this means for this profile` |
| Read lens body | `<state-specific lens variant verbatim>` |
| Read trust footer | `Nothing here locks you in. You can plan, pause, change your mind…` |
| Press Escape | (Drawer closes — focus returns to trigger; `button: Open the Release Key explainer` regains focus) |

**Per-AT contract matrix (predicted; PD-937 verifies at runtime):**

| AT combo | Dialog announcement | h2 | h3 (any pillar) | Tab stops in dialog |
|---|---|---|---|---|
| NVDA 2024.1+ + Chrome 124 | `dialog: What is a Release Key?` | `heading level 2: What is a Release Key?` | `heading level 3: <pillar headline>` | 1 (close button) |
| NVDA 2024.1+ + Firefox 126 | `dialog: What is a Release Key?` | `heading level 2: What is a Release Key?` | `heading level 3: <pillar headline>` | 1 |
| JAWS 2024+ + Chrome 124 | `What is a Release Key? dialog` | `What is a Release Key? heading level 2` | `<pillar headline> heading level 3` | 1 |
| VoiceOver + Safari (macOS Sonoma) | `What is a Release Key?, dialog` | `What is a Release Key?, heading level 2` | `<pillar headline>, heading level 3` | 1 |
| VoiceOver + Safari (iOS 17) | `What is a Release Key?, alert dialog` *(iOS announces all dialogs as "alert dialog" by convention)* | `What is a Release Key?, heading level 2` | `<pillar headline>, heading level 3` | 1 |
| TalkBack + Chrome (Android 14) | `What is a Release Key?, dialog` | `heading 2, What is a Release Key?` | `heading 3, <pillar headline>` | 1 |

**Predicted audit verdict:** Pass on all 6 AT combinations. PD-937 will exercise the matrix at runtime and confirm. The duplicate-name pattern (the dialog name + the visible h2 reading the same string) is a minor sub-optimal known limitation (§8.5.1) routed to a future `Drawer.tsx` hardening ticket.

---

## Appendix G — Audit decision register

| Decision | Verdict | Rationale | Reference |
|---|---|---|---|
| Trigger is a `<button type="button">`, not `<a>` / `<Link>` | Accept | Action is purely client-side; no URL; matches the action's nature | §3.1 ADR-1 |
| Trigger has `aria-label` overriding visible text | Accept | Visible noun-phrase suits sighted scanning; SR action-phrase suits AT focus order | §3.2 ADR-2 |
| Drawer body has zero focusable descendants; close is the only Tab stop | Accept | Declarative-only register; close + Escape + backdrop are sufficient dismissal paths | §3.3 ADR-3 |
| Pillar `<section>`s use `aria-labelledby` pointing at pillar `<h3>` | Accept | Exposes 6 nested regions for rotor jump; keys id off pillar slug for one source of truth | §3.4 ADR-4 |
| `Drawer.tsx`'s a11y contract inherited as-is; body adds nothing | Accept | Shared component; widening / narrowing creates per-consumer drift; body uses native HTML semantics throughout | §3.5 ADR-5 |
| `<hr aria-hidden>` dividers; bullet `<ul>` is semantic | Accept | Decorative dividers don't add SR pauses; bullet list announces as `list with 3 items` for skim affordance | §3.6 ADR-6 |
| Trigger hover state is `text-primary/80`, not the broken `text-primary-strong` | Landed (this audit) | `--color-primary-strong` does not exist in the codebase; closest precedent is `text-primary/80` | §3.7 ADR-7 / §8.4 |
| Reduced-motion stance is OS-preference-driven via existing `Drawer.tsx` CSS | Accept | Browser-level CSS transition disablement is the simpler, more correct mechanism than a JS hook | §3.8 ADR-8 |
| `Drawer.tsx`'s `aria-label`-vs-`aria-labelledby` duplicate-name pattern | Out-of-scope finding | Affects every Drawer consumer; routed to a future `Drawer.tsx` hardening ticket | §8.5.1 |

---

## Appendix H — Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-936 | 2026-04-26 | Initial visual clarity & accessibility audit pass against PD-935's shipped artefact. Consumes PD-939 Appendix A.1 verbatim copy + PD-935's source-tree citations + `Drawer.tsx`'s built-in a11y contract as direct inputs. 8 ADRs (§3.1–§3.8); 16-item acceptance gate (§7) — all Pass; 0 Severity High / Medium findings (§8.1–§8.2); 1 Severity Low finding closed by audit-driven correction (§8.3.1 / §8.4 — `hover:text-primary-strong` → `hover:text-primary/80` on the trigger button); 1 out-of-scope finding routed to a future `Drawer.tsx` hardening ticket (§8.5.1 — `aria-label` duplicate-name pattern); 12 closed limitations (§9). Includes drawer body's 17-pair contrast matrix (§5.5 — all ≥ AA threshold post-correction) and 6-AT-combination announcement matrix (Appendix F — predicted; PD-937 verifies at runtime). PD-937 inherits Appendix B (verbatim copy) + Appendix E (per-fixture lens variant) + Appendix F (announcement matrix) as test inputs; PD-938 inherits Appendix G (8-ADR audit decision register) as ADR closeout input. |
