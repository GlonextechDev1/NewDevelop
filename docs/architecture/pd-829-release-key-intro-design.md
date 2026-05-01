# PD-829 — Release Key Intro: Design Decisions

> **Parent story:** [PD-829 — Task 8.5 Build Release Key Intro UX](https://glonextech.atlassian.net/browse/PD-829)
>
> **Subtasks covered here:** PD-833 (microcopy) · PD-831 (implementation) · PD-832 (this doc) · PD-834 (cross-device test plan — forthcoming)
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` — constants `RELEASE_KEY_COPY` / `RELEASE_KEY_ICONS`, type `ReleaseKeyIconHint`, inline render block inside `renderPermissionsStep`
>
> **Microcopy spec:** [`docs/usability/pd-833-release-key-intro-copy.md`](../usability/pd-833-release-key-intro-copy.md) — the source of truth for every string in the intro block
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — "Create Profile Wizard" + "Release Key Intro" sections
>
> **Upstream:** [`docs/architecture/pd-819-profile-control-design.md`](./pd-819-profile-control-design.md) — the Control Setup ADR that shipped the `releaseReady` option this intro piggybacks on. This doc *extends* PD-819's declarative-only v1 stance to the Release Key surface.

This document captures the **why** behind the Release Key intro block on Step 4 of the Create Profile wizard, the alternatives considered, and the trade-offs accepted. The README covers the **what** (constants, render shape, how to extend). If you only need to render or extend the intro, read the README. If you're changing where the intro lives, what it says, or what triggers it, read this first.

---

## Guiding principle

Direct from PD-829: *"This is a signature product concept."* The AC asks for *"release key concept introduced cleanly, not overcomplicated"* and the UI *must* communicate four things:

1. It does not happen automatically.
2. It is intentional and controlled.
3. It protects continuity and privacy.
4. It supports adulthood / independence transition.

Three implicit constraints carried over from prior wizard tickets:

1. **Every choice must feel reversible.** Nothing the user picks on this step locks them in. The block's trust footer is as load-bearing as any ADR below.
2. **Don't promise features that don't exist.** PD-819 ADR-6 is the canonical statement of this — the Release Key *mechanism* is deferred. PD-829 is the *intro*, not the flow.
3. **Keep the wizard at five steps.** PD-819 ADR-4 refused to grow the wizard for Control Setup; the same constraint applies here.

Every decision below derives from those.

---

## ADR-1: Intro renders as an **inline block** on Step 4, not a tooltip, drawer, modal, or new step

**Status:** Accepted (PD-831)
**Context:** The Release Key is a *signature product concept* (per PD-829's opening line) that also must be *introduced cleanly* and *not overcomplicated* (AC). Five UI shapes were available:

| Shape | Verdict |
|---|---|
| Tooltip / popover on the `releaseReady` card | ❌ Hides the concept behind hover/tap. Fails *"introduced cleanly"* on touch devices where hover is impossible. |
| `"Learn more"` link opening a drawer / modal | ❌ Adds ceremony. Fails *"not overcomplicated"*. Also introduces a second dismissal model (close X, escape key, tap-outside) we don't need. |
| Helper-copy expansion inside the `releaseReady` card | ❌ Cramped. No room for four reassurance points. The card's helper copy is already ~40 words — doubling it breaks the 2×2 grid's visual rhythm. |
| New standalone wizard step (Step 5, before Review) | ❌ Grows the wizard to six steps for a concept that only applies to one of four control-model options. Fails PD-819 ADR-4's explicit "five steps" constraint. |
| Post-creation education card on the dashboard | ❌ Disconnects the explanation from the choice. The user has already committed to `releaseReady` by then, with no idea what they committed to. |
| **Inline block beneath the selected `releaseReady` card** | ✅ **Shipped** — couples the explanation to the choice, fits the "signature concept" weight without the ceremony of a modal, renders only when relevant. |

**Decision:** Inline block rendered inside the Control Setup section of Step 4, between the selected card's confirmation line and the always-visible `CONTROL_STEP_COPY.trust` bar. Structure: `Badge` chip + heading + one-sentence description + 2×2 grid of four reassurance points + italic trust footer.

Visual language matches adjacent surfaces:
- **Motion:** AnimatePresence + `motion.section` with fade + 4px y-translate, 250ms — same tokens as the confirmation line.
- **Typography:** heading `text-sm font-bold`, description `text-xs leading-relaxed text-foreground-secondary`, point bodies `text-[11px] leading-relaxed`, trust footer `text-[11px] italic`. Matches `CONTROL_STEP_COPY`'s typographic register one-for-one.
- **Container:** `border border-border bg-muted/30` — visibly *grouped* but visually *quieter* than the primary-tinted selected card above it. The intro reads as a consequence of the choice, not a competing decision.

**Consequences:**
- **+** Concept is read where the choice is made — highest-comprehension placement.
- **+** Ceremony stays low — no modal chrome, no escape key to press, no focus trap to manage.
- **+** Motion is option-owned: picking a different control model dismisses the block cleanly; picking `releaseReady` again re-fires the entrance animation.
- **+** Zero new dismissal state — the block's visibility is a pure function of `formData.controlModel`. No React state added.
- **−** Users who pick `releaseReady` quickly and hit Continue may scroll past the block without reading it. Accepted — the concept card label + helper already set expectations; the block is *reinforcement*, not *gatekeeping*.
- **−** A future ticket that wants a richer Release Key surface (e.g. a walkthrough with video or an FAQ) would need a new surface. Accepted — a walkthrough is out of scope for v1 and would violate *"not overcomplicated"*.

---

## ADR-2: Trigger is `releaseReady`-only for v1

**Status:** Accepted (PD-833)
**Context:** Two of the four `ControlModel` values involve eventual subject-control transfer: `independentLater` (*"they'll take the reins one day"* — handover is **expected**) and `releaseReady` (*"hold it ready for them"* — handover is **possible**). Both semantically touch the Release Key mechanism. So which should trigger the intro?

- `independentLater` users are asking **"when"** — they have a timeline in mind (teen approaching adulthood, parent returning to self-management). A concept intro doesn't answer their question.
- `releaseReady` users are asking **"what does this mean?"** — they're intentionally vague about timing. A concept intro answers their question exactly.
- Naming consistency: *"Release Key"* literally shares the noun stem with `releaseReady`. Surfacing it under `independentLater` would force the user to learn a second name for the same idea.

**Decision:** Trigger the intro block when, and only when, `formData.controlModel === "releaseReady"`. Guard condition in JSX is a direct string equality check — no set lookup, no helper, so the trigger is grep-discoverable.

**Consequences:**
- **+** Intro surface is tightly coupled to the model named after it.
- **+** The 5-of-6 relationships that default to `managed` never see the intro unless they explicitly change to `releaseReady` — preserves *"not overcomplicated"* for the common path.
- **+** No set constant to keep in sync (`SKIPPABLE_STEP_INDICES`-style centralisation was considered; overkill for a single value today).
- **−** An `independentLater` user who wants the Release Key explanation has to discover it by switching to `releaseReady` (and switching back). Accepted — in practice, users who land on `independentLater` already know what they mean.

**Deferred:** If post-ship research shows `independentLater` users also want the intro, extend the trigger to both. Tracked in the deferred-decisions table.

**Rejected alternatives:**
- **Always visible** — punishes the 5-of-6 relationships that default to `managed` with a concept they didn't ask about.
- **Visible on any model that implies handover** (`independentLater` + `releaseReady`) — conflates two different user questions ("when" vs "what"). Forces the copy to serve two intents, weakening both.
- **A `RELEASE_KEY_TRIGGER_MODELS` set** like `SKIPPABLE_STEP_INDICES` — premature abstraction for a one-value lookup; adds cognitive load without a second use case.

---

## ADR-3: Four reassurance points, order load-bearing, 1:1 with PD-829 AC bullets

**Status:** Accepted (PD-833)
**Context:** PD-829 explicitly lists four things the UI *must communicate*. Three structural options were plausible:

1. **Four points, order matches AC order.** *(Shipped.)*
2. **One paragraph per AC bullet.** Longer, denser, harder to skim.
3. **Three points covering "not automatic + intentional" / "continuity" / "transition"** — merging bullets 1 and 2 into one. Cleaner numerically but hides the *"does not happen automatically"* message inside a dense paragraph.

**Decision:** Four points, one per AC bullet, **in the same order** as the ticket. The order — *auto? → intentional? → continuity? → transition?* — is chosen to walk the user from their sharpest fear to their softest hope: *"will this fire without me?"* → *"can I actually control it?"* → *"what happens to what's already here?"* → *"why does this exist?"*.

**The order is load-bearing.** Reordering `RELEASE_KEY_COPY.points[]` without updating the AC-coverage map in the microcopy doc is a drift event. The comment block above the constant in `CreateProfileWizard.tsx` explicitly says so.

**Consequences:**
- **+** The ticket's "must communicate" list is auditable by index against `RELEASE_KEY_COPY.points[]`.
- **+** Each point stands on its own — users can skim any one in isolation. No narrative dependency between points.
- **+** 2×2 grid fills visually: four items, two rows of two on `sm+`.
- **+** Compiler can't help enforce the order, but the microcopy doc's AC-coverage map is the test-of-record. PD-834 will verify this at render time.
- **−** Adding a fifth bullet to PD-829 would require breaking the grid or accepting an awkward 3+2 shape. Accepted — PD-829's "UI Should Communicate" list is stable.

**Rejected alternatives:**
- **One paragraph per AC bullet** — denser, harder to skim, doesn't exploit the eye's natural scan of a grid.
- **Three merged points** — hides the #1 user fear (*will this happen automatically?*) inside a narrative. Higher cognitive cost.
- **Free-form prose with no structure** — fails the "auditable against AC" test and makes future edits risky.

---

## ADR-4: Declarative only — no mechanism, no CTA, no flow wired

**Status:** Accepted (PD-831, extends PD-819 ADR-6)
**Context:** The Release Key block *introduces* the concept. The temptation is strong to wire at least one forward motion: a *"Start release"* CTA, a *"Schedule handover"* link, a *"Learn more"* out-link to a docs page. All were rejected.

PD-819 ADR-6 established the declarative-only principle for the Control Setup section's `sharedLater` / `independentLater` / `releaseReady` copy. PD-829 extends that stance to the intro block: **the intro is reassurance copy. It triggers nothing.**

**Decision:** The intro block renders only text, a Badge, a heading, four icon+text list items, and a trust footer. It contains **zero interactive elements** — no buttons, no links, no disclosure toggles. The whole block has no focusable descendants.

Visually, there is also no placeholder CTA — no disabled *"Coming soon"* button, no *"Release Key flow available in v2"* banner. PD-819 ADR-6's *"leaks unbuilt roadmap into the UI"* argument holds: a disabled CTA teaches the user that this product ships dead features.

**Consequences:**
- **+** Ship PD-829 in one sprint. The release mechanism is a multi-ticket build (identity transfer, notification ceremonies, backend account-linking) — the intro can ship ahead of it without blocking.
- **+** The block is announce-safe for screen readers (see ADR-6) because there's nothing to interact with — just text to listen to.
- **+** Zero tab-order impact on Step 4. Tabbing from the last control-model card lands on the first Permissions toggle, just like before.
- **+** Future tickets adding the release mechanism can do so incrementally, without renegotiating PD-829's introductory vocabulary.
- **−** Users who pick `releaseReady` with intent to act now will wonder where the "start" button is. Accepted — the block's copy (*"you start it when the time feels right"*, *"until the Release Key is used"*) signals that action is for later.

**Rejected alternatives:**
- **Disabled "Start release" placeholder button** — leaks roadmap. Breaks the trust built by the reassurance copy.
- **"Learn more" link to a docs page** — no docs page exists, and creating one to satisfy a link would violate *"not overcomplicated"*.
- **"Remind me later" toggle** — new state, new persistence, new UX surface. Out of scope.

---

## ADR-5: Icon-copy decoupling via `RELEASE_KEY_ICONS` + `iconHint`

**Status:** Accepted (PD-831, mirrors PD-819 ADR-5's Control Setup pattern)
**Context:** The four points need icons. Two binding strategies were plausible:

1. **Hardcode the lucide component inline** in the JSX render loop.
2. **Decouple via `iconHint` string + `RELEASE_KEY_ICONS` map.**

**Decision:** Decouple. `RELEASE_KEY_COPY.points[n].iconHint` is an advisory string (`"AlarmClockOff"`, `"Compass"`, `"Link"`, `"Sprout"`); `RELEASE_KEY_ICONS` binds each hint to a concrete lucide component. Render code reads `RELEASE_KEY_ICONS[point.iconHint as ReleaseKeyIconHint]`.

A derived type `ReleaseKeyIconHint` is exported for anyone needing to type-check an icon-hint string against the constant:

```typescript
type ReleaseKeyIconHint = (typeof RELEASE_KEY_COPY)["points"][number]["iconHint"];
```

**Consequences:**
- **+** Swapping an icon is a one-line change in `RELEASE_KEY_ICONS`.
- **+** Renaming a hint is a one-line change in `RELEASE_KEY_COPY`.
- **+** Either can evolve without the other — exact same pattern as `CONTROL_MODEL_ICONS` ↔ `CONTROL_STEP_COPY.options.*.iconHint`.
- **+** Type-safe: `ReleaseKeyIconHint` ensures the icon map's keys stay in sync with the constant's hints at compile time.
- **−** One extra indirection for the reader. Accepted — the pattern is already familiar from Control Setup, so the cost is nil for anyone who's read PD-819 ADR-5.

**Icon choices, for the record:**

| Point | Icon | Why |
|---|---|---|
| 1 — "never happens on its own" | `AlarmClockOff` | Literal "no timer, no alarm". Matches the no-auto beat exactly. |
| 2 — "you stay in charge of how and when" | `Compass` | You set the bearing. `Hand` was too literal; `UserCheck` is taken by the `independentLater` control model. |
| 3 — "continuity stays intact" | `Link` (imported as `LinkIcon`) | Connection / unbroken chain. `Shield` / `ShieldCheck` are taken by the trust bar / `managed` option. |
| 4 — "made for life's transitions" | `Sprout` | Soft growth. `Sunrise` was too optimistic; `MoveRight` too mechanical. |

The import aliases `Link as LinkIcon` defensively — it's a generic name that could collide with a future Next.js `Link` import in this file.

---

## ADR-6: Block is persistent while `releaseReady` is selected — no close button

**Status:** Accepted (PD-831)
**Context:** Static-content info blocks in UI tradition often include a close ("×") button. Should ours?

Two models:
1. **Explicit dismiss:** a close button (or keyboard Escape) hides the block until the page reloads.
2. **Implicit dismiss:** the block is hidden whenever `controlModel !== "releaseReady"`; to dismiss, the user picks a different option. *(Shipped.)*

**Decision:** Implicit dismiss only. No close button, no Escape handler.

**Consequences:**
- **+** Zero new state. The block's visibility is `formData.controlModel === "releaseReady"` — pure function of existing state, no dismissal flag.
- **+** Zero new keyboard handling. The block has no focusable descendants (ADR-4), so there's no Escape-close behaviour to implement.
- **+** The intro is *consequential* — it reads as "here's what you just picked", not as an ephemeral popover. That matches the "signature concept" framing.
- **+** A user who dismissed the block and then clicks around might forget why they picked `releaseReady`; implicit-dismiss keeps the explanation available for the duration of the choice.
- **−** A power user who has already read the block three times has to scroll past it again on re-entry. Accepted — the block is small (~8 lines of vertical space on desktop) and the cost of re-scroll is lower than the cost of adding dismissal state.

**Rejected alternatives:**
- **Close button on the block** — new state, new keyboard handling, and now *"did I already dismiss this?"* becomes a question at the wizard scope. Out of proportion to the concept's surface.
- **Collapse to a "What's this?" chip after first view** — same issue plus a second interactive element.
- **Show only on first `releaseReady` selection of the session** — requires session state, and the user might select it once at the start and Continue past before reading.

---

## Accessibility checklist (for reviewers)

- [x] Block wrapper is a `<motion.section>` with `role="region"` and `aria-labelledby="release-key-intro-heading"` pointing to the `<h4>` title.
- [x] The four points render as a `<ul>` with `<li>` children — semantic list for assistive tech; CSS grid for layout.
- [x] Icons inside points are wrapped in an `aria-hidden="true"` `<span>` — redundant with the textual label, not a replacement for it.
- [x] Block has `aria-live="polite"` on the wrapper (not per-point) so entrance is announced once on appearance, not four times in parallel.
- [x] Entrance / exit animations are guarded by `useReducedMotion()` via the existing `reduceMotion` local — same pattern as the confirmation line above.
- [x] No interactive elements inside the block (no buttons, no links) — zero tab-order impact on Step 4.
- [x] Block renders between the control-model confirmation line and the `CONTROL_STEP_COPY.trust` bar; screen-reader users navigating by heading level hear `control-setup-heading` → `release-key-intro-heading` → `permissions-heading` in order.
- [x] Text contrast: body text uses `text-foreground-secondary` (≥ 4.5:1 against `bg-muted/30`, token-tested under existing accessibility audits).
- [x] No colour-only signalling — every visual state has a textual counterpart.
- [x] Cross-device verification plan landed under PD-834 — see [`docs/qa/pd-834-release-key-intro-cross-device-test.md`](../qa/pd-834-release-key-intro-cross-device-test.md) for the full scenarios, device matrix, and assistive-tech smoke scope. Execution (running the plan against devices) is a separate tester-owned step tracked on PD-834.

---

## Decisions explicitly deferred (and where they'll be picked up)

| Decision | Deferred to | Why deferred |
|---|---|---|
| Release Key **mechanism** (the actual flow that uses the key) | Future ticket series | Requires identity-transfer flow + backend account-linking + notification ceremonies — multi-ticket build. PD-829 is only the intro. |
| Extending the trigger to `independentLater` | Post-ship research window | Initial release keeps the concept coupled to its namesake option. If data shows `independentLater` users want the intro, expand. |
| Dashboard-side Release Key reminders for profiles that picked `releaseReady` | Future ticket | Could extend `IncompleteSetupBanner` (PD-624) or land as a standalone surface. Not scoped today. |
| Docs page for deeper Release Key reading | Not planned for v1 | No docs site exists; creating one for one concept would violate *"not overcomplicated"*. Revisit when a general product-docs surface lands. |
| Icon review | Open | Current pairings (`AlarmClockOff`, `Compass`, `Link`, `Sprout`) were chosen functionally; a visual designer may rebalance. One-line swap via `RELEASE_KEY_ICONS`. |
| Telemetry on intro-visibility duration or scroll-past rate | Future ticket | Would inform the "should `independentLater` also see this?" question. No telemetry infrastructure in place yet. |
| Localisation / RTL | When the first non-en locale lands | App is en-only today; copy is plain-English-calibrated. The constant's shape will survive i18n extraction without structural change. |
| Persisted *"don't show again"* preference | Not planned | Contradicts ADR-6 (implicit-dismiss-only). Revisit only if tester sessions consistently show the block feels repetitive. |

---

## Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-832 | Initial ADR created alongside PD-829 implementation (PD-831) and microcopy (PD-833). Six ADRs captured. Cross-device QA plan (PD-834) pending. |
| 2026-04-17 | PD-834 | Cross-device QA plan authored — `docs/qa/pd-834-release-key-intro-cross-device-test.md`. 15 scenarios covering trigger symmetry, grid reflow, tab-flow invariance, screen-reader semantics, reduced motion, microcopy parity, and Review-step negative test. Accessibility checklist cross-device-verification item flipped to done. |
