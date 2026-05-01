# PD-2994 — Mobile Role UI Architecture

> **Parent story:** [PD-2992 — Task 1.6 — Define Role Visibility Differences](https://glonextech.atlassian.net/browse/PD-2992)
> **Subtask:** [PD-2994 — Draft Role-Based Mobile UI Mockups](https://glonextech.atlassian.net/browse/PD-2994)
>
> **Scope framing.** Consistent with the documentation posture established across PD-2988 and the earlier PD-2992 subtasks, PD-2994 delivers the **UI architecture specification** that any future mockup production (Figma, prototypes, shipped pixels) must realise. Actual pixel mockups are Design Production downstream; the ticket title is read as *draft the UI architecture necessary for mockups*.
>
> **Upstream anchors (direct):**
>
> - [PD-2993 v0.1 — Role Visibility Map](./pd-2993-mobile-role-visibility-map.md) — 6-verb taxonomy, 5-layer taxonomy, 13×18 matrix, shell morphology, empty-state decision tree, anti-pattern register.
> - [PD-2995 v0.1 — Visibility Technical Requirements](./pd-2995-mobile-visibility-technical-requirements.md) — resolver, verb behaviours, predicate catalogue, a11y contract, shell-switch mechanics.
>
> **Upstream anchors (supporting):**
>
> - [PD-2984 v0.1 — Role × FG × Permission](./pd-2984-mobile-role-feature-permission-matrix.md).
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md).
> - [PD-2987 v0.1 — Role Journeys](./pd-2987-mobile-role-journeys.md) — §7 role-switch UX.
> - [PD-2991 v0.1 — Intent-Indexed Flows](./pd-2991-mobile-intent-flows.md) — §§4–5 flow cadence + §6 pivots.
> - [PD-2989 v0.1 — Intent Register](./pd-2989-mobile-role-intent-scopes.md).
> - [PD-2970 v0.1 — Positioning Pillars](./pd-2970-mobile-positioning-statement.md).
>
> **Sibling subtasks under PD-2992:** PD-2993 (done), PD-2995 (done), PD-2996 (terminal).
>
> **Parent AC (verbatim):** *“mobile permissions begin influencing UX architecture from day one.”*
>
> **Role of this document.** PD-2994 is the architectural bridge between the visibility doctrine (PD-2993), the enforcement contract (PD-2995), and any future screen-level design production. It specifies shell-level, navigation-level, surface-level, affordance-level, and empty-state-level UI patterns that must be used; and it enumerates anti-pattern UI behaviours that must be refused.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **per-shell UI architecture** (§2) — SH-CF, SH-PL, SH-IN skeletons with chrome, tab-bar, landing composition, role-switcher placement.
2. A **navigation architecture** (§3) — tab conventions per shell, more-menu contents, conditional-tab visibility, deep-link routing per role.
3. **Surface-root architectural patterns** (§4) — per-FG surface patterns (list / detail / wizard / inbox / queue / settings) with per-role variants.
4. **Affordance architectural patterns** (§5) — how each PD-2993 verb manifests at the affordance layer (button / row / section / icon) with disabled-reason-string placement conventions.
5. **Empty-state architectural patterns** (§6) — four patterns realising PD-2993 §7 decision tree.
6. **Role-switch UX architecture** (§7) — concrete affordance, skeleton design, focus rules, confirmation contract.
7. **Accessibility UI patterns** (§8) — realisation of PD-2995 §9 contracts.
8. **Cross-shell consistency contract** (§9) — surfaces and patterns that must feel the same across all three shells + intentional divergences.
9. **Anti-pattern UI register** (§10) — 8 UI no-goes.
10. **Design-system implications** (§11) — tokens / component categories required before mockup production.
11. **Cross-document cascade register** (§12), **open questions** (§13), **known limitations** (§14), **self-acceptance gate** (§15), **handoff** (§16), **changelog** (§17).

### 1.2 What this document is NOT

- **Not visual mockups.** No Figma, no pixel specs, no screen illustrations. Visual production is downstream.
- **Not copy.** Disabled-reason strings, empty-state microcopy, redirect-disclosure strings are named here but authored in Design Production.
- **Not a component library.** §11 names categories; implementation is Engineering.
- **Not an interaction prototype.** Animation curves and motion spec are Design Production.
- **Not a re-authoring of PD-2993 / PD-2995 / PD-2987.** References and realises; does not redefine.
- **Not a validation instrument.** PD-2996 owns validation.

### 1.3 Why this UI architecture is necessary

- **PD-2993 doctrine + PD-2995 contracts define behaviour.** But the *shape* of the UI (chrome, tabs, surface patterns, affordance patterns) is not yet specified. Without it, Design Production has a contract but no architecture.
- **Three-shell morphology needs concrete pattern parity.** An audit-trail surface must feel consistent across SH-CF, SH-PL, SH-IN; PD-2994 §9 specifies what must be consistent.
- **Anti-patterns must be concretised as UI refusals.** PD-2993 §9 listed 6 anti-patterns abstractly; PD-2994 §10 specifies the UI-layer symptoms.
- **Design-system scope must be scoped before production.** PD-2994 §11 lists what tokens, components, and primitives must exist before production begins, preventing design-system drift.
- **Mockup production must have architectural constraints.** Mockups without architecture become inconsistent; architecture without mockups is under-specified. PD-2994 is the missing layer.

### 1.4 Workflow position

- **Predecessors.** PD-2993 (doctrine) + PD-2995 (enforcement). Both Done.
- **This subtask (PD-2994).** Authors the UI architecture.
- **Successor.** PD-2996 (stakeholder validation; terminal). Combined DG load now ~20 DGs.

### 1.5 Audience

- **Primary.** Design Lead (owner of UI architecture) and any Design Production contributors.
- **Secondary.** Engineering Lead (reads §§3, 5, 7, 8 for component architecture).
- **Tertiary.** Accessibility Lead (reads §8); Privacy + Compliance Lead (reads §§6, 10); Mobile Product Lead (cascade coordinator); PD-2996 reviewer.

### 1.6 How to read this document

- **Design Lead.** Read end-to-end.
- **Engineering Lead.** Read §§3, 5, 7, 8.
- **Accessibility Lead.** Read §8 in full; cross-reference §5, §6.
- **Privacy + Compliance Lead.** Read §6 + §10.
- **PD-2996 reviewer.** Read §1 + §13.

---

## 2. Shell architecture

Three shells, as declared in PD-2993 §5. Each shell has a distinct architectural skeleton below.

### 2.1 Common shell structure

Every shell shares a canonical spatial hierarchy:

```
┌─ Status bar (OS-owned)
├─ Top chrome         ← role identity, role-switcher (multi-role only), notification tray entry
├─ Surface area       ← mounted surface (landing or navigated)
└─ Tab bar            ← persistent L2 navigation, ≤ 5 tabs
```

The status bar is OS-owned; the top chrome + surface area + tab bar are app-owned. No shell deviates from this hierarchy.

### 2.2 SH-CF consumer shell

- **Top chrome.** Left: active-profile avatar + name (or family dropdown if multi-profile); centre: shell label (*family* for multi-role users, omitted for single-role); right: notification bell.
- **Default landing.** *Family home* — a composite of the at-a-glance surface (PD-2991 F-08) and quick-capture entry (PD-2991 F-02).
- **Tab bar (5 tabs).** Home · Capture · Family · Audit · More.
- **Role-switcher.** Shown in the top chrome right-side only when the user holds roles outside SH-CF; tapping opens a bottom-sheet listing shells (per §7).
- **More-menu contents.** Share-out, share-in, requests, emergency bundle, trusted-contact grants, travel (v0.2), settings, help.

### 2.3 SH-PL provider shell

- **Top chrome.** Left: provider clinic + credential badge; centre: shell label (*provider*); right: notification bell (scoped to inbound shares + clinic-queue).
- **Default landing.** *Provider home* — inbound-shares list + clinic-queue summary (conditional to PL-05).
- **Tab bar (4 tabs).** Home · Queue · Audit · More. *Queue* is PL-05-only; hidden for PL-01..PL-04.
- **Role-switcher.** Top-chrome right-side; identical pattern to SH-CF.
- **More-menu contents.** Inbound-shares (detail), outbound-requests, licensure profile, settings, help.

### 2.4 SH-IN internal shell

- **Top chrome.** Left: support role identifier; centre: shell label (*support*); right: notification bell (ticket queue).
- **Default landing.** *Ticket queue* — active tickets with state badges.
- **Tab bar (4 tabs).** Home · Tickets · Audit · More.
- **Role-switcher.** Only applicable if staff hold a consumer role in their personal capacity; pattern identical.
- **More-menu contents.** Closed tickets, settings, help.

### 2.5 Shell label convention

- **Single-role users.** Shell label omitted; the shell *is* the app.
- **Multi-role users.** Shell label is always visible in the top chrome centre to disambiguate.

### 2.6 Cross-shell chrome invariants

- Top chrome height identical across shells.
- Tab-bar height identical across shells.
- Notification bell is always top-right.
- Role-switcher affordance (when present) is always to the right of the shell label.

---

## 3. Navigation architecture

### 3.1 Tab conventions per shell

| Shell | Tabs (in order) | Max visible | Conditional |
|---|---|---|---|
| SH-CF | Home · Capture · Family · Audit · More | 5 | Audit hidden for CF-06 (DG-V3 default: visible) |
| SH-PL | Home · Queue · Audit · More | 4 | Queue hidden for PL-01..04; Audit hidden for PL-04 locum when session < 30min (DG-V3 default: visible) |
| SH-IN | Home · Tickets · Audit · More | 4 | None conditional in v1 |

### 3.2 More-menu organisation

The *More* tab is a surface (not an overlay) with grouped list rows:

- **Group A — primary actions for this role.** Non-tab-surfaced features still used regularly (e.g. share-out, emergency bundle).
- **Group B — role management.** Settings, licensure (PL-*), support-ticket (redirect to web per PD-2984 DG-6 / PD-2993 FG-SUPPORT).
- **Group C — help + legal.** Help centre (redirect), privacy notice, terms.

Each row may be *visible*, *disabled-with-reason*, *hidden*, or *redirect*; no row appears *conditional* — if conditional-false, the row is simply hidden.

### 3.3 Deep-link routing per role

- **Authoritative predicate.** The visibility resolver (PD-2995 §2) decides whether a deep-linked route mounts for the active role.
- **Absent route.** Redirect to the role’s default landing with a transient toast: *that surface is not available for your role*.
- **Conditional route, predicate false.** Redirect to the satisfying CTA (empty-state surface), not to default landing.
- **Redirect route (e.g. FG-SUPPORT on CF).** First-tap confirmation dialog per PD-2993 AP-06 refusal.

### 3.4 Per-role deep-link behaviour (sample)

| Deep-link target | CF-01 | CF-04 | PL-01 | IN-01 | Notes |
|---|---|---|---|---|---|
| `/family` | mount | mount | redirect (absent) | redirect (absent) | FG-FAMILY |
| `/capture` | mount | redirect (hidden affordance) | redirect (absent) | redirect (absent) | CF-04 viewer cannot capture |
| `/emergency-bundle` | mount | redirect (hidden) | redirect (absent) | redirect (absent) | |
| `/inbound-shares/{id}` | mount (if own) | mount (if own) | mount (if licensure ok) | redirect (absent) | |
| `/tickets/{id}` | redirect (absent) | redirect (absent) | redirect (absent) | mount (if assigned) | |

### 3.5 Intra-shell navigation model

Inside a shell, navigation is **stack-per-tab** (each tab has its own stack); switching tabs preserves the per-tab stack. This is the standard pattern for mobile apps with a persistent tab bar.

### 3.6 Cross-shell navigation refused

A tap on a surface that belongs to another shell *never* navigates to it. Instead, it triggers the redirect verb (role-switch or web).

---

## 4. Surface-root architectural patterns

### 4.1 Six canonical surface patterns

Every surface-root maps to one of six architectural patterns.

| Pattern | Shape | Typical FG usage |
|---|---|---|
| **List** | Vertical list with optional header / filter / search | FG-BROWSE, FG-INBOX, FG-SHARE-AUDIT |
| **Detail** | Header + body sections + actions footer | FG-PROFILE (detail), FG-SHARE-IN detail |
| **Wizard** | Multi-step with progress indicator + back/next | FG-CAPTURE (multi-page), FG-SHARE-OUT scope builder |
| **Inbox** | Grouped list with unread affordances | FG-INBOX, FG-NOTIF |
| **Queue** | List with workflow actions per row | FG-REQ-RECV (PL-05), FG-SUPPORT (IN-01) |
| **Settings** | Grouped-list with rows | FG-PROFILE (edit), More-menu root |

### 4.2 Per-FG pattern table (sample)

| FG | Pattern | Notes |
|---|---|---|
| FG-PROFILE (self) | Detail | Role-switcher never inside profile detail |
| FG-FAMILY (roster) | List + Detail | Rows → Detail; invite is a wizard |
| FG-CAPTURE | Wizard | 5-step max; cancel dismisses with draft-save prompt |
| FG-INBOX | Inbox | Unread badge respects PD-2995 telemetry sampling |
| FG-BROWSE | List (timeline) | Filter affordance scoped per role |
| FG-MEDS | List (active) + Detail | PL-* shows same pattern but read-only |
| FG-SHARE-OUT | Wizard | Scope-builder is 3 steps |
| FG-SHARE-IN | Inbox + Detail | Provider default landing is derived |
| FG-SHARE-AUDIT | List | Cross-shell consistency invariant (§9) |
| FG-REQ-SEND | Wizard | 2 steps (provider picker + scope) |
| FG-REQ-RECV | Queue | PL-05 workflow rows |
| FG-NOTIF | Inbox | Notification tray patterns |
| FG-EMRG | Detail | Emergency bundle is a single detail surface |
| FG-TRUST | Wizard + List | Issue grant (wizard) + active grants (list) |
| FG-SUPPORT (IN-01) | Queue | Tickets are queue rows |
| FG-AUDIT-UI | List | Cross-shell invariant |

### 4.3 Per-role surface variants

A single FG may render different *content density* or *action affordance* per role, while preserving the pattern:

- **FG-BROWSE for CF-01** — full filters, capture CTA.
- **FG-BROWSE for CF-04 viewer** — same list pattern, capture CTA hidden, filter subset available.
- **FG-BROWSE for PL-01** — same list pattern but scoped to shared bundle only; filters scoped accordingly.

Content variation does not change the pattern; patterns are the stable architectural primitive.

### 4.4 Surface headers

Every surface has a top header with:

- **Back affordance** (unless the surface is a tab root).
- **Title** (surface identity; never a role identity).
- **Actions** (≤ 2 primary actions, right-aligned).

Role is never disclosed in the surface header (role disclosure lives in the top chrome of the shell, not the surface).

### 4.5 Surface footers

Actions footer (sticky) appears only on Detail and Wizard patterns. Inbox, Queue, List, and Settings patterns do not use sticky footers.

### 4.6 Surface-root pattern selection is a constraint

Mockup production may not invent a seventh pattern without amending §4.1. If a new pattern is proposed, PD-2994 v0.2 must add it.

---

## 5. Affordance architectural patterns

### 5.1 Affordance categories

Affordances fall into four categories, each of which has a visibility-verb-indexed pattern.

- **Primary buttons** (tab-bar actions, wizard *next*, sticky-footer CTAs).
- **Secondary buttons** (header actions, inline buttons).
- **Rows** (list rows, inbox rows, settings rows).
- **Icons + badges** (notification dot, redirect badge, status badge).

### 5.2 Per-verb affordance rendering

| Verb | Primary button | Secondary button | Row | Icon / badge |
|---|---|---|---|---|
| visible | Enabled, standard treatment | Enabled | Enabled + tap target ≥ 44pt | Visible |
| disabled | Rendered greyed + reason string in tooltip / long-press | Greyed + inline reason-helper | Greyed + inline reason-text below title | Rendered disabled + aria-label augmentation |
| hidden | Not rendered | Not rendered | Row absent from list | Not rendered |
| absent | N/A (surface missing entirely) | N/A | N/A | N/A |
| conditional | Per resolved verb | Per resolved verb | Per resolved verb | Per resolved verb |
| redirect | Rendered with external-link / role-switch badge suffix | Same | Same + chevron | Badge rendered |

### 5.3 Disabled-reason-string placement conventions

Three placement patterns; choose per affordance category.

- **Tooltip / long-press** — primary + secondary buttons. Desktop-equivalent tooltip; on mobile, long-press surfaces the reason.
- **Inline helper text** — rows and wizard inputs. Reason text displayed below the affordance in a de-emphasised weight.
- **Aria-only** — icons and badges. Reason carried solely in accessible name; no visible text (icon is already de-emphasised).

### 5.4 Redirect affordance badge

Every *redirect* affordance has a suffix badge:

- **Web redirect.** Small external-link glyph (↗) to the right of the affordance label.
- **Role-switch redirect.** Small role-switch glyph (⇄) to the right of the affordance label.

The badge is part of the affordance (not separate). Tapping the affordance triggers the redirect dialog per PD-2995 §3.6.

### 5.5 Conditional affordance predicate display

A conditional affordance, when rendered as *visible*, shows no indication of its predicate; the predicate is internal. A conditional affordance, when rendered as *hidden*, is simply absent. A conditional affordance must never be rendered as *disabled*-because-predicate-false — that is an AP-05 (permanent-disable-instead-of-hidden) risk.

### 5.6 Affordance tap target minimums

All interactive affordances meet the following (AA accessibility + platform conventions):

- Primary buttons: ≥ 48pt height.
- Secondary buttons: ≥ 40pt height.
- Rows: ≥ 44pt height (48pt recommended).
- Icons + badges: ≥ 32pt tap area (even if visual size smaller).

### 5.7 Affordance-level anti-pattern refusal

No affordance may render *visible* at the surface layer while the resolver returns *deny* at Layer C (PD-2995 §5.4). If the resolver does not return a verb, the affordance must not render — *fail-closed hidden*.

---

## 6. Empty-state architectural patterns

### 6.1 Four empty-state patterns

Realising PD-2993 §7 decision tree.

- **Pattern E1 — primed-empty.** Surface is always-present but empty; satisfying CTA exists. User can act. Microcopy teaches the surface. Example: FG-FAMILY empty for CF-01 fresh account.
- **Pattern E2 — educational-empty.** Surface is always-present but empty; no satisfying action for this role. Microcopy describes what will appear. No CTA. Example: FG-SHARE-IN empty for PL-01 with no active shared bundles.
- **Pattern E3 — hidden-no-surface.** Surface is state-conditional; predicate is false; the role cannot satisfy the predicate. The surface is not rendered in the nav. Example: FG-TRUST for CF-04 viewer.
- **Pattern E4 — scope-empty.** Surface is present; role has scoped access that happens to be empty for this profile / patient / window. Microcopy is role-generic to avoid AP-03 leak. Example: CF-03 caregiver FG-BROWSE on a profile where they have zero access-scope matches.

### 6.2 Empty-state composition

All empty-state patterns share a canonical composition:

- **Icon or illustration.** Non-judgemental, role-neutral.
- **Heading.** One short sentence naming the surface purpose.
- **Body.** One or two short sentences. Never enumerates privileged content.
- **CTA (E1 only).** Single primary action; other patterns omit.

### 6.3 Empty-state tone

- Sentence case.
- Present-active register.
- No exclamations.
- No second-person *your* in clinical / records-adjacent prose.
- Role-generic copy mandated on scope-empty patterns (§6.1 E4) to prevent AP-03.

### 6.4 Skeleton vs. empty-state

- **Skeleton.** Rendered during data fetch (pre-data). Role-agnostic. No empty-state content.
- **Empty-state.** Rendered after data fetch returns zero items. Role-aware but role-generic-on-copy.

Never show an empty-state during load; never show a skeleton indefinitely.

### 6.5 Empty-state privacy rule (from PD-2993 §7.4 + PD-2995 §9.5)

No empty state may include:

- Counts of records the role cannot access (e.g. *3 records hidden from you*).
- Provider / patient identifiers for shares the role cannot view.
- Any phrasing that confirms the existence of data the role cannot read.

---

## 7. Role-switch UX architecture

### 7.1 Switch affordance

Role-switch is accessed via a top-chrome affordance (to the right of the shell label, per §2.6). Tapping opens a **bottom-sheet modal** listing available shells for the user.

### 7.2 Bottom-sheet design

- **Header.** *Switch view* (not *Switch role* — the user sees *views*, not internal RBAC).
- **List rows.** One row per available shell: shell label + short description (*your family*, *clinic*, *support*).
- **Current shell row.** Marked as active; tapping dismisses the sheet.
- **Footer.** Cancel action.

### 7.3 Confirmation contract

Tapping a non-current shell row triggers:

1. **Unsaved-state check.** If the current shell has unsaved state (wizard mid-flight, capture mid-process), prompt user to discard or cancel.
2. **Confirmation dialog** (first-ever switch only). One-time educational dialog explaining the switch model.
3. **Switch execution.** Per PD-2995 §6.3 six-stage mechanic.

### 7.4 Skeleton during switch

During the 6-stage switch (between Stage 2 unmount and Stage 6 mount), the screen renders a **role-agnostic skeleton**:

- Top chrome: shell label of target shell (known immediately).
- Surface area: neutral skeleton shapes matching the default landing pattern of the target shell.
- Tab bar: target shell’s tab bar (rendered but non-interactive during hydrate).

The skeleton never leaks affordances from either the prior or target shell.

### 7.5 Focus preservation

After switch completion, focus lands on the target shell’s default landing surface header (not the first interactive element — avoids accidental interactions). Screen reader announces the new shell identity first.

### 7.6 Emergency-session block

If the current shell has an active emergency share (PD-2991 F-05 fire path), the role-switch affordance is **disabled** (not hidden) with reason *emergency session in progress* per PD-2995 §6.6 + DG-T6 default.

### 7.7 Single-role users

The switch affordance is absent for single-role users. The top chrome right-side renders only the notification bell for these users.

---

## 8. Accessibility UI patterns

### 8.1 Aria-disabled disclosure pattern

- Disabled affordances wear `aria-disabled=true`.
- A hidden-visible `<span>` with the reason text is linked via `aria-describedby`.
- On focus, the screen reader announces: *[affordance label], disabled, [reason]*.

### 8.2 Hidden-vs-absent focus handling

- **Hidden affordances.** Absent from render output; not in tab order; not announced.
- **Absent surfaces.** Route not registered; not reachable from any affordance in the role’s shell.
- **Disabled affordances.** Always in tab order. Always announced.

### 8.3 Redirect-disclosure badge a11y

- Badge is rendered as an accessible `<span>` with role `img` and `aria-label` of *opens in browser* or *switches to [shell]*.
- Screen readers announce the badge after the affordance label.

### 8.4 Empty-state live-region pattern

- Empty states that appear after user interaction (filter, search, data refresh) render inside an `aria-live=polite` region.
- Empty states that appear on first surface mount do not use live-region (avoids double-announcement with screen-reader already reading the surface).

### 8.5 Tab-bar a11y

- Tab bar is `role=tablist` with each tab as `role=tab`.
- Active tab carries `aria-selected=true`.
- Tab labels are always announced; for multi-role users with shell label, labels include shell context on first announcement per session.

### 8.6 Role-switch a11y

- Bottom-sheet is focus-trapped while open.
- Opening announces *switch view*; closing returns focus to the affordance that opened it.
- Switch completion announces the new shell identity (*now in provider view*) via live-region.

### 8.7 Contrast targets

- All text / icons meet WCAG AA (4.5:1 for body, 3:1 for large text / icons).
- Disabled affordances meet 3:1 against background (per PD-2995 §9.7) while remaining visually distinguishable from enabled.

### 8.8 Dynamic type support

- All surfaces scale with platform dynamic type settings up to ≥ 200% without truncating content.
- Wizard and Queue patterns receive particular attention to dynamic-type overflow.

---

## 9. Cross-shell consistency contract

### 9.1 Consistent surfaces (must feel identical across shells)

| Surface | Why consistent | Governing FG |
|---|---|---|
| Audit trail | Universal doctrine surface; trust anchor | FG-AUDIT-UI |
| Notification tray | Universal access point | FG-NOTIF |
| Redirect-disclosure badge | Pattern must not drift | §5.4 |
| Empty-state composition | Cross-audience readability | §6.2 |
| Settings root | User expectations | More-menu |
| Shell label + role-switcher | Muscle memory | §§2.6, 7 |

### 9.2 Consistent patterns (must feel similar)

- Tab-bar height, position, icon size.
- Top chrome height, top padding, notification bell position.
- Primary button treatment (same visual weight across shells).
- Empty-state iconography (shared visual vocabulary).

### 9.3 Intentional divergences

- **Top chrome content.** Role identity differs per shell (profile avatar on CF; clinic badge on PL; support ID on IN).
- **Landing surface composition.** CF is at-a-glance + quick-capture; PL is inbound-shares + queue summary; IN is ticket queue.
- **Tab bar composition.** CF has 5; PL has 4; IN has 4. Tab order is role-use-case-optimised per shell.
- **Primary action language.** CF uses *your family*; PL uses *clinic*; IN uses *tickets*. Role-local nouns deliberate.

### 9.4 Consistency audit

Any new surface added to a shell must pass the following audit:

- Does an analogous surface exist in another shell? If yes, does it follow the same pattern (§4)?
- Does any affordance rendering differ from the §5 verb mapping?
- Is the empty-state pattern (§6) correctly applied?

If any answer is *no*, the surface requires amendment or explicit divergence rationale.

---

## 10. Anti-pattern UI register

Eight UI no-goes, realising PD-2993 §9 anti-patterns at the UI architecture layer.

### 10.1 AUI-01 — Permission toast after tap-on-visible

- **What.** User taps a visible affordance and a toast fires: *you do not have permission*.
- **Why refused.** AP-02 realisation. Visible + deny = broken trust.
- **Refusal.** Visible-verb means tappable; if deny is possible, the verb must be *disabled* (with reason) or *hidden*.

### 10.2 AUI-02 — Role label in surface header

- **What.** Surface header displays *[role]’s [surface]*.
- **Why refused.** Role leaks into surface; undermines cross-role cohabitation; risks AP-03 if role is privileged.
- **Refusal.** Role disclosure lives in top chrome shell label; never in surface headers.

### 10.3 AUI-03 — Tab-bar icon without label for multi-role users

- **What.** Tabs rendered icon-only for a user who holds multiple shells.
- **Why refused.** Multi-role users need label context for disambiguation across shells.
- **Refusal.** Multi-role users always see labels; single-role users may see icon-only after configuration opt-in.

### 10.4 AUI-04 — Role-switch without confirmation

- **What.** Tapping a role-switch row immediately switches, no confirmation.
- **Why refused.** Role-switch is a session-level change; users must be aware.
- **Refusal.** §7.3 confirmation contract (first-switch educational dialog + unsaved-state check).

### 10.5 AUI-05 — Skeleton indefinitely

- **What.** Skeleton rendered > 5 seconds during hydration with no error fallback.
- **Why refused.** User perceives app as broken; trust damage.
- **Refusal.** After 5 seconds, switch to error state with retry affordance.

### 10.6 AUI-06 — Empty state with leaked counts

- **What.** Empty state says *3 records not visible to you*.
- **Why refused.** AP-03 realisation. Leaks existence.
- **Refusal.** §6.5 privacy rule.

### 10.7 AUI-07 — Redirect without badge

- **What.** A redirect-verb affordance rendered without visual disclosure.
- **Why refused.** AP-06 realisation. Surprise redirects.
- **Refusal.** §5.4 badge is mandatory.

### 10.8 AUI-08 — Cross-shell surface embedded

- **What.** A provider-shell surface rendered inside consumer shell (e.g. *preview provider view*).
- **Why refused.** AP-04 realisation. Shell mutual exclusion broken.
- **Refusal.** Shells are only enterable via switch; no shell may embed another.

### 10.9 Refusal shape

Every anti-pattern is refused at three layers:

- **Architecture.** PD-2994 refuses the pattern.
- **Runtime.** PD-2995 resolver refuses the state that produces it (for AUI-01 and AUI-06 especially).
- **Testing.** PD-2995 §11 anti-pattern regression tests cover AUI-01 (= AP-02), AUI-06 (= AP-03), AUI-07 (= AP-06), AUI-08 (= AP-04).

---

## 11. Design-system implications

### 11.1 Tokens required before production

- **Shell label.** Colour, type, spacing tokens for the top-chrome shell label.
- **Role-switcher badge.** Icon, colour, pressed-state tokens.
- **Redirect badges.** External-link glyph, role-switch glyph tokens.
- **Disabled affordance state.** Opacity / desaturation / contrast tokens.
- **Empty-state iconography.** Icon set for empty-state patterns E1–E4.
- **Skeleton primitives.** Role-agnostic skeleton shapes.

### 11.2 Components required before production

- **Shell chrome component.** Top chrome with role label, role-switcher affordance, notification bell slot.
- **Tab bar component.** 4 / 5 tab variants with active-indicator state.
- **Role-switch bottom-sheet.** Modal pattern with focus-trap.
- **Empty-state component.** Four variants (E1–E4) sharing a composition.
- **Disabled affordance wrappers.** Primary / secondary / row variants with aria-describedby reason slot.
- **Redirect-disclosure badge.** Suffix badge primitive.
- **Confirmation dialog.** First-switch educational + unsaved-state variants.

### 11.3 Component-library scope decision

- **v1 scope.** All components in §11.2 must exist in the design system before mockup production begins.
- **v0.2 scope.** Refinements, additional empty-state variants if new FGs emerge.

### 11.4 Tooling expectations

- All components have a *verb* prop (or slot) that downstream consumers use to render the correct verb; components never directly read the visibility resolver.
- Storybook / component catalogue must include the 6 verbs × component-type matrix as visual regressions.

---

## 12. Cross-document cascade register

| # | Target | Cascade | Trigger |
|---|---|---|---|
| UC-01 | PD-2993 v0.2 | Add pattern column (one of §4 patterns) to §4 matrix entries. | §4 mapping. |
| UC-02 | PD-2995 v0.2 | Confirm §5 verb rendering aligns with §3 runtime behaviours. | §5 + PD-2995 §3. |
| UC-03 | PD-2987 v0.2 §7 | Adopt role-switch bottom-sheet pattern (§7.2) as canonical affordance. | §7.1. |
| UC-04 | Design-system ADRs (new) | 7-token + 7-component scope anchor. | §11. |
| UC-05 | PD-2991 v0.2 §6.4 | Session-state preservation at switch Stage 1 maps to wizard / capture mid-flight surfaces. | §7.3. |
| UC-06 | PD-2984 v0.2 | Confirm no FG requires a 7th surface pattern (§4.6 constraint). | §4 table. |
| UC-07 | Accessibility review (new) | §8 contract audit before mockup production. | §8. |

---

## 13. Open questions (for PD-2996)

Six decision gates (DG-U1..U6).

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-U1 | Is the 6-pattern surface taxonomy (§4.1) complete? | Yes | Add *dashboard* pattern for FG-AGGREGATE (v0.2) | Reduce to 4 patterns |
| DG-U2 | Role-switch affordance location — top-chrome right vs. tab-bar centre? | Top-chrome right (§2.6) | Tab-bar centre for multi-role frequent switchers | Menu-buried |
| DG-U3 | Is *Switch view* the right label (§7.2) vs. *Switch role*? | *Switch view* (user-friendly) | *Switch role* (doctrine-accurate) | *Change profile* |
| DG-U4 | Tab bar max 5 for SH-CF (§3.1) — is 4 better? | 5 tabs (capture as dedicated tab) | 4 tabs (capture in More) | 3 tabs |
| DG-U5 | Disabled reason-string placement (§5.3) — tooltip / long-press vs. inline helper? | Per-category default (buttons: tooltip; rows: inline) | Inline helper universally | Aria-only universally |
| DG-U6 | Emergency-session role-switch — disabled with reason (§7.6) vs. hidden? | Disabled with reason (maintains discoverability) | Hidden (reduces emergency-session distraction) | Allow-with-warning |

**Combined PD-2996 validation load.** PD-2993 (7) + PD-2995 (7) + PD-2994 (6) = **20 DGs**. ~2.5-hour sync envelope.

---

## 14. Known limitations

1. **No visual mockups.** Intentional — production is downstream.
2. **No copy authored.** Named strings are placeholders for Design Production.
3. **No motion spec.** Animation curves and transition timings are Design Production.
4. **No dark-mode token specification.** Token categories listed in §11.1; dark-mode specifics deferred.
5. **No platform-specific interaction nuances.** iOS haptics, Android ripples, gesture conventions deferred.
6. **Single-shell-at-a-time assumption.** Multi-window / multi-pane iPad and foldable form factors out of scope.
7. **No landscape design.** v1 is portrait-only; landscape deferred.
8. **No onboarding flow.** Per-role onboarding (J-01, F-15) is under Design Production ownership.
9. **Tab-bar 5-vs-4 decision is live (DG-U4).** May require amendment depending on PD-2996 outcome.
10. **Redirect-badge iconography is indicative.** Final glyph choice lives in the design system.

---

## 15. Self-acceptance gate

10-item self-check.

1. Three-shell architecture (§2). ✓
2. Navigation architecture + per-shell tab conventions (§3). ✓
3. Six surface patterns (§4.1) with per-FG mapping (§4.2). ✓
4. Affordance rendering per verb (§5.2) with placement conventions (§5.3). ✓
5. Four empty-state patterns (§6.1) with privacy rule (§6.5). ✓
6. Role-switch UX (§7) with confirmation + skeleton + emergency-block. ✓
7. Accessibility UI patterns (§8). ✓
8. Cross-shell consistency contract (§9). ✓
9. Eight anti-pattern UI refusals (§10: AUI-01..08). ✓
10. Design-system scope (§11) + cascade register (§12) + 6 DGs (§13). ✓

All 10 checked.

---

## 16. Handoff

### 16.1 To PD-2996

- **6 DGs (§13).** Added to PD-2996 questionnaire; combined 20 DGs with PD-2993 + PD-2995.
- **Cascade register (§12).** Amendments downstream.

### 16.2 To Design Lead

- **§§2–4.** Shell + nav + surface architecture. This *is* the pre-production constraint.
- **§§5–6.** Affordance + empty-state patterns.
- **§7.** Role-switch UX.
- **§9.** Cross-shell consistency contract.
- **§10.** Refused patterns.
- **§11.** Design-system scope. **Before mockup production starts**, ensure §11 tokens + components exist.

### 16.3 To Engineering Lead

- **§3 deep-link routing + §5 affordance categories + §7.4 skeleton + §8 a11y patterns** as component-architecture inputs.
- **§11.4 tooling expectations** — components take a *verb* prop; resolver is never read from within components.

### 16.4 To Accessibility Lead

- **§8** in full.
- **§§5.6, 6.2, 9** contain cross-cutting a11y anchors.

### 16.5 To Privacy + Compliance Lead

- **§6.5 empty-state privacy rule.**
- **§10 AUI-02, AUI-06, AUI-07, AUI-08** refusals.

### 16.6 To Mobile Product Lead

- **§12 cascade register** for PD-2996 Phase 5 amendment planning.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2994 | 2026-04-22 | Initial UI architecture specification (framework- and mockup-agnostic). Three-shell architecture (§2: SH-CF / SH-PL / SH-IN) with canonical spatial hierarchy, per-shell top chrome, default landing, tab bar, role-switcher placement, cross-shell chrome invariants. Navigation architecture (§3) with per-shell tab conventions, more-menu organisation, deep-link routing per role, intra-shell stack-per-tab model. Six surface-root patterns (§4: List / Detail / Wizard / Inbox / Queue / Settings) with per-FG mapping and per-role content variants. Affordance architectural patterns (§5) with per-verb rendering across 4 affordance categories, disabled-reason-string placement conventions (tooltip / inline / aria-only), redirect-badge specification, conditional-affordance predicate-display rule, tap-target minimums. Four empty-state patterns (§6: E1 primed / E2 educational / E3 hidden-no-surface / E4 scope-empty) with canonical composition, tone register, privacy rule (§6.5). Role-switch UX architecture (§7) with top-chrome bottom-sheet affordance, confirmation contract (unsaved-state + first-switch educational), 6-stage skeleton, focus preservation, emergency-session block. Accessibility UI patterns (§8) with 8 sub-contracts realising PD-2995 §9. Cross-shell consistency contract (§9) with 6 consistent surfaces, consistent patterns, and intentional divergences. Eight-entry anti-pattern UI register (§10: AUI-01..08) refusing at architecture / runtime / testing layers. Design-system implications (§11) with 6-token + 7-component v1 scope. Seven-entry cascade register (§12: UC-01..UC-07). Six DGs (§13: DG-U1..U6) for PD-2996. Ten known limitations (§14). 10-item self-acceptance gate (§15, all ✓). Handoff to PD-2996, Design Lead, Engineering Lead, Accessibility Lead, Privacy + Compliance Lead, Mobile Product Lead (§16). |
