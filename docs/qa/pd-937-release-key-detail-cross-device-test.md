# PD-937 — Release Key Detail Drawer / Modal Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-934 — Task 10.5 — Build Release Key Detail Drawer / Modal](https://glonextech.atlassian.net/browse/PD-934) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-937 — Test Release Key Detail Drawer/Modal Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-937)
> **Sibling subtasks already shipped under PD-934:** [PD-939 — Write Microcopy and Explanatory Content for Release Key Detail](https://glonextech.atlassian.net/browse/PD-939) (Done — Appendix A.1 is the verbatim copy table mirrored by `release-key-detail-copy.ts`; §3 is the visual contract; §5 the tone gates; §7 the 16-item acceptance gate) · [PD-935 — Implement Release Key Detail Drawer/Modal Component](https://glonextech.atlassian.net/browse/PD-935) (Done — 3 new files + 4 amended; the drawer is a client component wrapping `Drawer.tsx`, the trigger is a client component embedded inside the otherwise-pure-server `ReleaseKeyStatusCard.tsx`) · [PD-936 — Ensure Visual Clarity and Accessibility of Release Key Detail Drawer/Modal](https://glonextech.atlassian.net/browse/PD-936) (Done — 8 ADRs + 16-item acceptance gate audit log + 17-pair contrast matrix + 6-AT predicted-announcement matrix + 1 audit-driven correction landed: `hover:text-primary-strong` → `hover:text-primary/80`).
>
> **Sibling subtask still open:** [PD-938 — Document Release Key Detail Drawer/Modal Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-938) — the operational implementation reference. PD-938 will consume PD-937's findings (this plan) plus PD-936 §3 (8 ADRs) + PD-936 Appendix G (audit decision register) as direct inputs.
>
> **Artefacts under test:**
>
> - The trigger surface in `src/components/profile-detail/ReleaseKeyDetailDrawerTrigger.tsx` — a **client component** (`"use client"` directive at line 1) embedded inside the otherwise-pure-server `ReleaseKeyStatusCard.tsx` body. Renders a `<button type="button">` with visible label `Learn about Release Keys` and `aria-label="Open the Release Key explainer"` plus a `ChevronRight` icon (`aria-hidden="true"`). The trigger contributes exactly **one focusable descendant** to the page (PD-936 §3.3 / §1.4) — partially activating PD-931 Recipe B by exactly one stop. Owns the drawer's open/close state via `useState` and emits `release-detail-open` / `release-detail-close` telemetry events with `fromState` carrying the resolved `VisibleStatusCardStateId`.
> - The drawer surface in `src/components/profile-detail/ReleaseKeyDetailDrawer.tsx` — a **client component** that wraps `src/components/ui/Drawer.tsx` (a portal-based centered modal with focus trap, Escape close, backdrop click dismissal, and 250ms scale-translate entrance). The drawer body renders the intro paragraph, 5 universal pillars (each with `<h3>` + body `<p>` + 3-bullet `<ul>`), the state-aware lens block (`<h3>` + variant paragraph), and the italic trust footer. Three `<hr aria-hidden="true">` dividers separate the segments. The drawer body has **zero focusable descendants of its own**; the only focusable element is the close button injected by `Drawer.tsx`'s header.
> - The microcopy module in `src/components/profile-detail/release-key-detail-copy.ts` — `RELEASE_KEY_DETAIL_COPY` verbatim from PD-939 Appendix A.1: `trigger.label`, `trigger.ariaLabel`, `header.title`, `header.description`, `intro`, `pillars` (5 entries with `id` + `headline` + `body` + `bullets[3]`), `lens.title`, `lens.variants` (5 keys typed `Record<VisibleStatusCardStateId, string>`), `trust`. The forward-declared `transferPending` lens variant is **excluded by type** (the constant has 5 keys, not 6). Every apostrophe is U+2019; every em-dash is U+2014.
> - The telemetry enum extension in `src/lib/profile-detail/hero-telemetry.ts` — two new active ids in `RELEASE_KEY_DETAIL_ACTION_IDS` (`release-detail-open`, `release-detail-close`) + 6 forward-declared (commented-out) read-tracking ids + the `ReleaseKeyDetailActionId` type alias + the widened `ProfileDetailActionId` union (the **tenth** surface enum after hero / cards / personal-info / health-basics / tab-nav / strip / recent-activity / suggested-next-actions / release-key-status-card). PD-935 also widened `HeroActionContext` with optional `fromState?: string` for the drawer's open/close events.
> - The barrel re-exports in `src/components/profile-detail/index.ts` — five new re-exports: `ReleaseKeyDetailDrawer` (default), `ReleaseKeyDetailDrawerTrigger` (default), `RELEASE_KEY_DETAIL_COPY` (value), `type ReleaseKeyDetailCopy`, `type ReleaseKeyDetailPillarId`.
> - The card embed in `src/components/profile-detail/ReleaseKeyStatusCard.tsx` — one import line added, one new `<ReleaseKeyDetailDrawerTrigger profileId={profile.id} profileType={profile.profileType} lensState={stateId} />` rendered inside `<CardContent>` after the `outlook` paragraph. The card transitions from "zero focusable descendants" (PD-929 ADR-4) to "exactly one focusable descendant" — deliberately relaxed by exactly one stop per PD-936 §1.4.
>
> **Deliberately NOT touched:**
>
> - `src/components/ui/Drawer.tsx` — shared modal component. PD-935 inherits its a11y contract as-is (PD-936 §3.5 ADR-5). One out-of-scope finding (PD-936 §8.5.1 — `aria-label` duplicate-name pattern) is routed to a future hardening ticket; not addressed by PD-937.
> - `src/lib/profile-detail/types.ts`, `src/lib/dto/profile.ts`, `src/lib/mappers/profile.ts` — no domain changes; the drawer reads only `profile.id`, `profile.profileType`, and the resolved `lensState` (passed from the card).
> - `src/components/profile-detail/release-key-status-card-copy.ts` — `resolveStatusCardState` is consumed unchanged. The drawer's lens variant is keyed off the same resolver output.
> - `src/lib/api/_mocks/profile-fixtures.ts` — fixture set unchanged from PD-930's audit-fixed state (post `son-ethan` reassignment). All 5 visible states are exercisable.
> - `src/components/profile-detail/section-registry.ts` — registry unchanged at N = 6. The drawer is a page-level affordance, not a registry entry.
> - The 9 prior surface enums in `hero-telemetry.ts` — unchanged. The new `RELEASE_KEY_DETAIL_ACTION_IDS` is a 10th-surface addition; the existing enums and types are sealed.
>
> **Design & specs:** [`docs/usability/pd-939-release-key-detail-copy.md`](../usability/pd-939-release-key-detail-copy.md) — §1 conceptual model (the drawer extends the card's at-a-glance signal into a deeper-explanation surface; declarative-only register inherited from PD-829 / PD-929) · §2 surface shape (centered modal-style drawer, single state-agnostic trigger, 700-word reading surface) · §3 visual contract (single layout across all 5 lens variants; 18px/14px/12px font hierarchy; italic trust footer) · §4 content inventory (5 universal pillars + 5 state-aware lens variants + 1 forward-declared) · §5 tone gates (U+2019 apostrophes, U+2014 em-dashes, banned-strings register, 13-paragraph reversibility check, declarative-only stance) · §6 trigger map (single state-agnostic trigger inside `ReleaseKeyStatusCard`'s body; 5 forward-declared CTAs reserved for v2) · §7 16-item acceptance gate (this plan's primary verification target) · Appendix A (verbatim copy) · Appendix B (per-state lens variant register) · Appendix C (telemetry contract — 2 active emitters + 6 forward-declared).
>
> **Audit reference:** [`docs/usability/pd-936-release-key-detail-accessibility.md`](../usability/pd-936-release-key-detail-accessibility.md) §1 (surface placement; dual heading-outline for drawer-closed and drawer-open; dual landmark-outline; tab-order delta), §2 (state inventory), §3 (eight load-bearing ADRs incl. ADR-1 trigger-as-button, ADR-3 zero-focusable-in-body, ADR-4 pillar-section-aria-labelledby, ADR-5 inherited Drawer.tsx contract, ADR-7 hover-state correction, ADR-8 OS-preference reduced motion), §5.5 (17-pair contrast matrix — all ≥ AA), §6 (10th-surface telemetry enum + `fromState` payload extension), §7 (16-item acceptance gate — all Pass on PD-935's shipped artefact), Appendix B (verbatim copy table for diff scenarios), Appendix C (drawer body's heading + landmark structure), Appendix E (per-fixture × per-state lens variant matrix), Appendix F (6-AT predicted-announcement matrix — this plan's primary verification target for the captured-announcement matrix).
>
> **Companion plans to mirror:** [`docs/qa/pd-930-release-key-status-card-cross-device-test.md`](./pd-930-release-key-status-card-cross-device-test.md) (PD-937's closest structural sibling — 18 scenarios, 8 console probes, per-fixture × per-state mapping, banned-string sweep, no-motion sweep; PD-937 **diverges** — verifies a *modal dialog* with 1 trigger-Tab-stop and 1 drawer-close-Tab-stop instead of a single in-flow card with 0 Tab stops, adds active-telemetry-emission scenarios where PD-930 had non-emission scenarios, adds modal-scoping + focus-trap + three-close-path scenarios, and verifies a 6-`<h3>` heading hierarchy inside the drawer body where PD-930 verified a 1-`<h3>` per-state subheading) · [`docs/qa/pd-921-suggested-next-actions-cross-device-test.md`](./pd-921-suggested-next-actions-cross-device-test.md) (PD-937 inherits its banned-string sweep + telemetry-event-emit pattern, adapted for an open / close pair instead of a 4-tile click-to-emit pattern) · [`docs/qa/pd-877-profile-summary-cards-cross-device-test.md`](./pd-877-profile-summary-cards-cross-device-test.md) (PD-937 inherits its per-fixture neutrality probe pattern; the drawer is **fixture-state-aware via the lens** unlike the summary cards which are profile-shape-aware).
>
> **The load-bearing differences from PD-930:**
>
> 1. **PD-937 verifies a modal dialog, not an in-flow card.** The drawer renders through `createPortal` to `document.body` (`Drawer.tsx` line 106) — outside the page's max-width container, outside any landmark. Selectors must reach into the portal: `document.querySelector('[role="dialog"][aria-modal="true"]')`, NOT `document.querySelector('section[aria-labelledby="release-key-status-heading"] [role="dialog"]')`. New scenario S2 covers the open-and-render contract; new scenario S12 covers the modal-scoping behaviour.
> 2. **PD-937 verifies one trigger-Tab-stop on the page (instead of zero).** PD-930 verified zero focusable descendants on the card. PD-935 partially activated Recipe B by adding the trigger button — exactly one focusable descendant. New scenario S1 verifies the trigger renders correctly; new scenario S8 verifies keyboard activation. PD-930 S6's "zero focusable descendants" is replaced by S1's "exactly one trigger".
> 3. **PD-937 verifies active telemetry emission, not non-emission.** PD-930 S7 verified zero `[hero-action]` emissions on click. PD-937 S7 verifies that **exactly two** id types fire (`release-detail-open` + `release-detail-close`) and that the 6 forward-declared read-tracking ids remain unemitted. The fired events must carry `fromState: <visibleStateId>` matching the resolved card state at trigger time.
> 4. **PD-937 verifies three close paths.** The drawer can be dismissed via the close button (`Drawer.tsx` line 175–182), Escape (`Drawer.tsx` line 58–61), or backdrop click (`Drawer.tsx` line 120). All three must dismiss the drawer AND fire `release-detail-close` exactly once per close. New scenario S9 covers all three paths in one sweep.
> 5. **PD-937 verifies focus management contract.** Initial focus on open lands on the dialog panel (`Drawer.tsx` line 91) — NOT on the close button. Focus restores to the trigger on close (`Drawer.tsx` line 86 + 99). New scenario S10 covers both directions of the focus contract.
> 6. **PD-937 verifies a focus trap with one focusable element.** The drawer body has zero focusable descendants of its own; the close button is the only focusable element inside the dialog. With `first === last`, the focus trap parks focus at the close button — Tab and Shift+Tab cycle to the same element. New scenario S11 covers the single-element focus-trap behaviour.
> 7. **PD-937 verifies modal scoping.** When the drawer is open, the 11 background landmarks are inaccessible to AT navigation (per the WAI-ARIA `dialog-modal` pattern). New scenario S12 covers the scoping contract on each AT × browser pair.
> 8. **PD-937 verifies a 5-state lens variant matrix.** PD-930 verified a 5-state visible card matrix. PD-937's drawer surface inverts the structure: the 5 universal pillars are state-agnostic (same prose every fixture); the state variation lives only in the lens block. New scenario S3 verifies the lens variant rendered matches the resolved card state per the §3 fixture-mapping table.
> 9. **PD-937 verifies a 6-`<h3>` heading hierarchy inside the drawer body.** PD-936 §1.2.2 ratified the contract: 5 pillar `<h3>`s + 1 lens `<h3>` = 6 total. New scenario S5 covers the heading-rotor contract; PD-930 S3's "1 `<h3>` per-state subheading" is replaced by S5's "5 pillars + 1 lens".
> 10. **PD-937 verifies the trigger hover state correction.** PD-936 §3.7 / §8.4 landed `hover:text-primary-strong` → `hover:text-primary/80` (the prior class resolved to no token in the codebase). New scenario S17 verifies the hover state produces a visible, contrast-compliant delta on each browser.
> 11. **PD-937 verifies that `transferPending` strings + the `transferPending` lens variant are absent on every fixture.** Same pattern as PD-930 S9, adapted for the drawer's lens block (the lens has 5 keys; `transferPending` is excluded by type). New scenario S18 covers this at both the rendered-DOM layer and the `RELEASE_KEY_DETAIL_COPY.lens.variants` keyset layer.
> 12. **PD-937 hardens the banned-string sweep** with two additions specific to the drawer (per PD-939 §5.3 + PD-936 §4.3):
>     - No **`Don't worry` / `It's safe` / `You're protected`** reassurance phrases — the drawer's reassurance comes from declarative explanation (PD-936 §4.5 13-paragraph reversibility check), not from soothing-language interpolation.
>     - No **forward-declared CTA strings** (`Set Release Key`, `Plan handover`, `View handover plan`, `Invite trusted contact`) appearing as buttons or links inside the drawer body — the body is declarative-only at v1; PD-939 §6.2 reserves these for v2 (Recipe B activation).

---

## 1. Purpose

Validate that the Release Key Detail Drawer / Modal is **trigger-discoverable, drawer-state-correct (open / close), focus-trap-correct, focus-restore-correct, modal-scope-correct, lens-state-correct, microcopy-parity-preserved, telemetry-emission-correct, three-close-path-correct, banned-string-clean, transferPending-render-gated, responsive-layout-stable, motion-OS-preference-respecting, and contrast-compliant** across the device / browser / assistive-tech matrix — with particular attention to:

* **Trigger discoverability.** The `Learn about Release Keys` button renders inside `<ReleaseKeyStatusCard>`'s body, immediately beneath the outlook paragraph, right-aligned with a `ChevronRight` icon. Visible label is the noun phrase; `aria-label="Open the Release Key explainer"` is the verb phrase for SR users. Touch target is ≥ 44px tall (`min-h-[44px]`). Hover state shifts to `text-primary/80` (PD-936 §3.7 / §8.4 audit-driven correction).

* **Drawer rendering.** Click the trigger → drawer opens with portal-based centered-modal layout. Header renders `<h2>What is a Release Key?</h2>` + subtitle. Body renders the intro paragraph, 5 universal pillars (each with `<h3>` + body + 3 bullets), the state-aware lens block (`<h3>What this means for this profile</h3>` + variant paragraph), and the italic trust footer. Three `<hr aria-hidden>` dividers separate intro / pillars / lens / trust segments. Backdrop dims the page; panel scales+translates in over 250ms.

* **Accessibility.** Drawer panel exposes as `role="dialog"` + `aria-modal="true"` + `aria-label="What is a Release Key?"`. The 6 `<section aria-labelledby>` blocks expose as nested `region` landmarks (5 pillars + 1 lens). The 6 `<h3>` headings expose at level 3 with their pillar/lens text. All bullet lists expose as `list with 3 items`. The 3 `<hr>` dividers are `aria-hidden`. The drawer body has zero focusable descendants of its own; the only focusable element is the close button. Initial focus lands on the dialog panel; focus restores to the trigger on close.

* **Microcopy parity.** Every string rendered in the drawer matches `release-key-detail-copy.ts` byte-for-byte (which mirrors PD-939 Appendix A.1 + PD-936 Appendix B). No exclamation marks; no emojis; no `Coming soon` / `Not yet available`; no second-person leakage; no straight apostrophes (U+0027); no straight quote-pairs; em-dashes are U+2014; apostrophes are U+2019; no soothing-reassurance interpolation (`Don't worry`, `It's safe`); no forward-declared CTA strings.

* **Lens state correctness.** Per the §3 fixture-mapping table:
  - `self`, `uncle-robert`, (newly-created) → `privatelyManaged` lens variant
  - `sophia`, `baby-liam` → `futureReleaseEligible` lens variant
  - `james` → `independentAlready` lens variant
  - `margaret` → `adultTransferPossible` lens variant
  - `son-ethan` → `childManaged` lens variant

  The 5 universal pillars render identical prose across every fixture; only the lens paragraph varies.

* **Telemetry emission contract.** Click trigger → exactly one `[hero-action]` event with `action: "release-detail-open"`, `profileId: <fixture id>`, `profileType: <fixture type>`, `fromState: <resolved visible state id>`. Click ×, press Escape, or click backdrop → exactly one `[hero-action]` event with `action: "release-detail-close"` and the same payload shape. The 6 forward-declared `release-detail-pillar-read-*` + `release-detail-lens-read` ids remain unemitted at v1.

* **Three close paths.** ×, Escape, and backdrop all dismiss the drawer. Each fires `release-detail-close` exactly once. Focus restores to the trigger on every path. The body-scroll lock (`document.body.style.overflow = "hidden"`) released on every close path.

* **Modal scoping.** When the drawer is open, the 11 background page landmarks (1 nav + 1 main + 9 regions + 1 nav) are inaccessible to AT navigation. SR users' rotor lists only the dialog and its 6 nested regions while the drawer is open.

* **Focus management.** Initial focus on open lands on the dialog panel (`tabIndex={-1}`). Tab from the panel walks into the close button. Tab from the close button cycles back to the close button (single-element focus trap; `first === last`). Escape returns focus to the trigger; the trigger's `:focus-visible` outline reappears.

* **Forward-declared lens variant exclusion.** `transferPending` lens variant must not render on any fixture. The constant has 5 keys; the type-gate at `release-key-detail-copy.ts` line 113 (`satisfies Record<VisibleStatusCardStateId, string>`) prevents accidental addition of a 6th key.

* **Responsive layout.** Mobile (<640 px): drawer fills `100% - 2rem` width; max-height `min(90vh, 56rem)`; body scrolls within. Tablet (640–1023 px): drawer is 40rem wide, centered. Desktop (≥1024 px): same as tablet. The page's `max-w-6xl` does not affect the portal-rendered drawer.

* **Reduced-motion stance.** The drawer's only motion is the entrance / exit (200ms backdrop fade + 250ms panel scale-translate, both built into `Drawer.tsx`). Under `prefers-reduced-motion: reduce`, the browser disables the CSS transitions at the rendering layer; the drawer appears instantly. PD-935 added zero new motion on top.

* **Trigger hover state.** Hover on the trigger button shifts foreground from `text-primary` (#167a5e at full opacity) to `text-primary/80` (~ 80% opacity). The shift is visible to mouse users and contrast-compliant (5.5:1 → 4.7:1 — both clear AA). Pre-PD-936 the class was `hover:text-primary-strong` (which referenced a non-existent token); the correction landed in PD-936 §8.4.

### The UX contract being validated

The 16 acceptance-gate items lifted verbatim from PD-939 §7 + PD-936 §7. Each item is the spec for one or more scenarios below:

1. Drawer opens from a single state-agnostic trigger with verbatim label `Learn about Release Keys` (S1, S2, S8).
2. Drawer header renders verbatim title `What is a Release Key?` (S2, S5).
3. Drawer body renders the intro paragraph verbatim from `RELEASE_KEY_DETAIL_COPY.intro` (S2, S4).
4. Drawer body renders all 5 pillars in the load-bearing PD-939 §4.1 order (S2, S5).
5. Each pillar headline renders as `<h3>` with verbatim text (S5, S4).
6. Each pillar body + 3 bullets render verbatim (S4).
7. The state-aware lens renders the variant matching `resolveStatusCardState(profile)`'s output (S3).
8. The lens renders byte-for-byte against PD-936 Appendix B for all 5 visible states (S3, S4).
9. The trust footer renders verbatim in italic (S4, S5).
10. Drawer body has zero focusable descendants beyond the close button (S6, S11).
11. Pressing Escape, clicking backdrop, clicking × all close the drawer (S9).
12. Focus returns to the trigger on close (S10).
13. `transferPending`-state strings appear on zero rendered drawer DOMs (S18).
14. Reversibility check: every paragraph leaves the reader reassured (S4 — manual qualitative).
15. Banned strings — zero on every rendered DOM (S14).
16. Telemetry: `release-detail-open` fires exactly once per open; `release-detail-close` fires exactly once per close (S7, S9).

### PD-934 parent AC mapping

PD-934's acceptance criterion is "Release Key concept is fully explained in a calm, dedicated surface". The acceptance gate items decompose it:

- *"Release Key concept"* → items 2–6 (drawer title, intro, 5 pillars cover the concept exhaustively).
- *"Fully explained"* → items 4–6, 9 (5 pillars × 4-paragraph + bullet structure = ~700 words; lens personalises; trust footer reassures).
- *"Calm"* → items 14, 15 (reversibility check; banned-string sweep; declarative-only).
- *"Dedicated surface"* → items 1, 10–12 (single trigger; modal isolation; three close paths; focus restoration).

---

## 2. Device / Browser matrix

Primary test-of-record devices × browsers (the acceptance gate must pass on this matrix; failures here block PD-934 sign-off):

| Device class | Device / emulation | Viewport | Browsers |
|---|---|---|---|
| Small mobile | iPhone SE (gen 3) / Android emulator (Pixel 4a) | 375 × 667 CSS px | Safari 17+ (iOS), Chrome 124+ (Android) |
| Large mobile | iPhone 15 Pro / Pixel 8 | 393 × 852 CSS px | Safari 17+, Chrome 124+ |
| Tablet portrait | iPad (10th gen) | 820 × 1180 CSS px | Safari 17+ |
| Tablet landscape | iPad Pro 11" | 1194 × 834 CSS px | Safari 17+ |
| Laptop | MacBook Pro 14" / Windows 11 | 1440 × 900 CSS px | Chrome 124+, Safari 17+, Firefox 126+, Edge 124+ |
| Large desktop | 1920 × 1080 display | 1920 × 1080 CSS px | Chrome 124+, Firefox 126+ |

Every scenario below must run on at least one row of each device class. Failures on **exactly one** device/browser pair are still valid findings; they become Severity Medium unless the scenario tag escalates them.

### Assistive-tech matrix (the screen-reader test-of-record — see S13)

| Combo | Platform | Operator notes |
|---|---|---|
| NVDA 2024.1 + Chrome 124 | Windows 11 | Primary NVDA record. `R` for region jump, `H` for heading jump, `D` for landmark, `Tab` to walk into focusable elements. **Note:** when the drawer is open, NVDA scopes reading to the dialog (per `aria-modal="true"`) — background regions are inaccessible. |
| NVDA 2024.1 + Firefox 126 | Windows 11 | Secondary NVDA record. Gecko-specific: verify the 5 pillar `<h3>` ids (`release-detail-pillar-whatReleaseMeans` etc.) resolve via `aria-labelledby` to the nested regions. |
| JAWS 2024 + Chrome 124 | Windows 11 | Tertiary (informational). |
| VoiceOver + Safari 17 | macOS Sonoma | Primary VO record. Use rotor (`Ctrl+Option+U`) for region and heading navigation. **Note:** the rotor's `Form Controls` list inside the dialog should contain exactly 1 entry (the close button). |
| VoiceOver + Safari 17 | iOS 17+ | iOS mobile record. iOS announces all `role="dialog"` panels as "alert dialog" by convention — accept this idiomatic variance. |
| TalkBack + Chrome 124 | Android 14 | Android mobile record. TalkBack swipe traverses the dialog header → close button → intro → pillars → lens → trust as a linear reading order. |

### Known platform risks worth probing first

- **Portal rendering and z-index stacking.** `Drawer.tsx` uses `createPortal` to mount the drawer into `document.body` (line 106) with `z-index: 99999` (line 111). Verify no other surface on the profile detail page (header, hero, sections) renders with a higher z-index that would obscure the drawer. The `Drawer.tsx` z-index is the page-wide ceiling; if any other surface exceeds it, file Severity High.
- **Body-scroll lock side effects.** `Drawer.tsx` sets `document.body.style.overflow = "hidden"` on open (line 88) and restores `""` on close (line 97). On iOS Safari, body-scroll locks can produce a layout-shift jolt as the scrollbar disappears. Verify the scroll position is preserved on open and restored on close; verify no visible jolt at the trigger area.
- **Backdrop dim layer rendering.** The backdrop uses `rgba(0, 0, 0, 0.5)` + `backdrop-filter: blur(4px)` (lines 125–127). Safari has historically had bugs with `backdrop-filter` rendering — verify the backdrop is applied uniformly without banding or seams. On older devices, a fallback to a solid 50% dim is acceptable.
- **Focus restoration on dynamic re-render.** `Drawer.tsx`'s `previousFocusRef` captures the focused element at open time (line 86) and restores on close (line 99). If the trigger button is re-rendered while the drawer is open (e.g. due to a parent state change), the ref may point to a detached element. Verify the trigger is stable while the drawer is open — no fixture or interaction should cause the card to re-render.
- **Trigger hover state on touch devices.** Touch devices fire `:hover` momentarily on tap (per the [W3C touch-action spec](https://www.w3.org/TR/pointerevents/#the-pointerover-event)). The hover state's visible delta is mild (`text-primary` → `text-primary/80`); on touch the brief flash should not be visually jarring. Verify on iOS Safari and Android Chrome.
- **Initial focus on dialog panel vs first focusable child.** `Drawer.tsx` lands focus on the panel itself (`tabIndex={-1}`, line 91), not on the close button or the first body content. On VoiceOver iOS, this means the dialog announcement fires immediately on open. On NVDA + Chromium, the announcement also fires immediately. JAWS has historically had a brief delay before announcing dialog focus; verify the announcement lands within ~500ms of open.
- **iOS Safari address-bar collapse during drawer-open.** iOS Safari's address bar can collapse on scroll, which would normally shift the viewport. With the body-scroll lock active during drawer-open, the address bar should stay stable. Verify by opening the drawer at the top of the page and checking the dialog doesn't shift as the user briefly scrolls (the body lock should prevent any scroll, including address-bar-collapse-induced shifts).
- **Microcopy unicode round-trip on Android Chrome.** The drawer's microcopy uses U+2019 (curly apostrophe) and U+2014 (em-dash) in 13 paragraphs. Verify on Android Chrome's font stack (Roboto 4.0+) that both characters render correctly without replacement-character glyphs (the `\uFFFD` fallback). Same check on iOS Safari (San Francisco font).

---

## 3. Pre-test setup

### Environment

- Branch with PD-935 (build), PD-939 (microcopy spec), and PD-936 (audit doc) merged.
- `npm run dev` server on `localhost:3000`.
- Open in Chrome 124+ for the primary device sweep; Safari 17 / Firefox 126 / Edge 124 for the browser-diff sweep.
- DevTools open on the Console panel and the Elements panel throughout; Sources panel for hydration probes.

### Tester kit

- Chrome DevTools device emulation (Ctrl+Shift+M) with the six device classes from §2.
- The console probe snippets from §3.6, pre-copied to a scratch buffer.
- NVDA installed (Windows) or VoiceOver enabled (macOS / iOS) for S13.
- Axe DevTools (or equivalent) for automated a11y spot-check on S2 / S5 / S6.
- A short checklist sheet per scenario with pass / fail + severity + notes.

### The fixture × state matrix (test-of-record fixture set)

The 8 fixtures from `src/lib/api/_mocks/profile-fixtures.ts` and their resolved drawer-lens variants (post PD-929 fixture-gap fix):

| Fixture id | `first_name` | `relationship` (display) | `release_readiness_state` (DTO) | Resolved card state | Drawer lens variant |
|---|---|---|---|---|---|
| `self` | `You` | Primary account | `null` | `privatelyManaged` | `privatelyManaged` lens |
| `sophia` | `Sophia` | Daughter | `future_release_eligible` | `futureReleaseEligible` | `futureReleaseEligible` lens |
| `james` | `James` | Spouse | `independent_already` | `independentAlready` | `independentAlready` lens |
| `margaret` | `Margaret` | Mother | `adult_transfer_possible` | `adultTransferPossible` | `adultTransferPossible` lens |
| `baby-liam` | `Liam` | Son | `future_release_eligible` | `futureReleaseEligible` | `futureReleaseEligible` lens *(same as `sophia`)* |
| `uncle-robert` | `Robert` | Uncle | `null` | `privatelyManaged` | `privatelyManaged` lens *(same as `self`)* |
| `son-ethan` | `Ethan` | Son | `child_managed` | `childManaged` | `childManaged` lens |
| (newly created) | `Newly created profile` | Pending details | `null` | `privatelyManaged` | `privatelyManaged` lens |

**Coverage by lens variant:**

| Lens variant | Fixtures | Count |
|---|---|---|
| `privatelyManaged` | `self`, `uncle-robert`, (newly created) | 3 |
| `futureReleaseEligible` | `sophia`, `baby-liam` | 2 |
| `independentAlready` | `james` | 1 |
| `adultTransferPossible` | `margaret` | 1 |
| `childManaged` | `son-ethan` | 1 |

**Coverage status.** All 5 visible lens variants are exercisable end-to-end. PD-936 Appendix E mirrors this table; PD-937 inherits the matrix verbatim.

Run the structural + microcopy sweeps against `margaret` (`adultTransferPossible`); run the per-lens sweep (S3 + S4) across `margaret`, `sophia`, `james`, `self`, and `son-ethan` — these 5 fixtures cover all 5 lens variants with no overlap. The remaining 3 fixtures (`baby-liam`, `uncle-robert`, newly-created) are redundant coverage and only need spot-checks.

### Accessibility inspector setup

- **Chrome DevTools → Elements → Accessibility tab.** Inspect the trigger `<button>`, the dialog panel, the dialog `<h2>`, each pillar `<section>` + `<h3>`, the lens `<section>` + `<h3>`, and each `<p>`. Confirm role, name, level (for headings), and absence of `tabindex` / `role="button"` / `role="link"` on any descendant of the drawer body.
- **axe DevTools pane.** Run "Scan all of my page" with the drawer closed, then with it open. Card-or-drawer-specific issues (colour contrast, missing labels, focus order, ARIA misuse) are findings. Pre-existing issues on unrelated surfaces are out-of-scope.
- **NVDA Speech Viewer** (Windows) or **VoiceOver Caption Panel** (macOS). Capture announcement transcripts for S13.

### Console JS probes (copy-paste into DevTools Console)

**P1 — Trigger structural probe (drawer-closed state):**

```js
const card = document.querySelector('section[aria-labelledby="release-key-status-heading"]');
const trigger = card?.querySelector('button[aria-label="Open the Release Key explainer"]');
({
  triggerExists: !!trigger,
  triggerLabel: trigger?.textContent?.trim()?.replace(/\s+/g, ' '),  // expected to start with "Learn about Release Keys"
  triggerAriaLabel: trigger?.getAttribute('aria-label'),               // expected: "Open the Release Key explainer"
  triggerType: trigger?.getAttribute('type'),                          // expected: "button"
  triggerHasChevron: !!trigger?.querySelector('svg[aria-hidden="true"]'),
  triggerMinHeight: getComputedStyle(trigger).minHeight,               // expected: "44px"
  triggerColor: getComputedStyle(trigger).color,                       // expected: text-primary RGB
  triggerCount: card?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"]), input, select, textarea').length,
})
// triggerCount MUST equal 1 (exactly one focusable descendant on the card)
```

**P2 — Drawer DOM structural probe (drawer-open state — open the drawer first via P-open then run):**

```js
// P-open helper: simulate a click on the trigger to open the drawer
const trigger = document.querySelector('button[aria-label="Open the Release Key explainer"]');
trigger?.click();
// Wait for the next animation frame, then probe:
await new Promise(r => requestAnimationFrame(r));

const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const body = dialog?.querySelector('.flex-1.overflow-y-auto');
const pillars = body?.querySelectorAll('section[aria-labelledby^="release-detail-pillar-"]');
const lens = body?.querySelector('section[aria-labelledby="release-detail-lens"]');

({
  dialogExists: !!dialog,
  dialogAriaLabel: dialog?.getAttribute('aria-label'),                 // expected: "What is a Release Key?"
  dialogTabIndex: dialog?.getAttribute('tabindex'),                    // expected: "-1"
  hasH2: !!dialog?.querySelector('h2'),
  h2Text: dialog?.querySelector('h2')?.textContent,                    // expected: "What is a Release Key?"
  pillarCount: pillars?.length,                                        // expected: 5
  pillarHeadlines: Array.from(pillars || []).map(p => p.querySelector('h3')?.textContent),
  lensExists: !!lens,
  lensH3: lens?.querySelector('h3')?.textContent,                      // expected: "What this means for this profile"
  hrCount: body?.querySelectorAll('hr[aria-hidden="true"]').length,    // expected: 3
  trustFooterText: Array.from(body?.children || []).pop()?.textContent?.startsWith('Nothing here locks you in'),
  closeButton: !!dialog?.querySelector('button[aria-label="Close"]'),  // expected: true
  bodyFocusableCount: body?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"]), input, select, textarea').length,
})
// bodyFocusableCount MUST equal 0 (drawer body has zero focusable descendants of its own)
```

**P3 — Pillar text verbatim probe (run on any fixture; pillars are state-agnostic):**

```js
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
[
  // Intro
  'A Release Key is the calm, intentional way you hand a profile to the person it belongs to',
  // Pillar 1 — whatReleaseMeans
  'Releasing a profile is the moment you hand its keys to the person it belongs to',
  'sealed envelope you can open whenever the time feels right',
  // Pillar 2 — whatChangesWhenReleased
  'The profile becomes theirs',
  'You step out of the manager role; they step in',
  // Pillar 3 — privacy
  'Privacy moves with the profile',
  'You are no longer the gatekeeper',
  // Pillar 4 — continuity
  'Nothing is wiped, reshuffled, or lost',
  'The data does not move; only the responsibility does',
  // Pillar 5 — independence
  'Once released, the person whose profile this is signs in as themselves',
  'living account in their hands, not a snapshot frozen at the moment of release',
  // Trust footer
  'Nothing here locks you in',
  'plan, pause, change your mind, or walk away',
].map(s => ({ s: s.slice(0, 50) + '\u2026', present: dialogText?.includes(s) }));
// Every `present` MUST be true on every fixture (pillars + intro + trust are state-agnostic)
```

**P4 — Per-state lens variant probe (substitute the expected lens text per fixture):**

```js
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
const lensVariantsByState = {
  childManaged: 'You\u2019re managing this profile today, so a Release Key is something you can choose to set whenever you want',
  futureReleaseEligible: 'A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is',
  adultTransferPossible: 'A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real',
  independentAlready: 'This profile already belongs to you, so a Release Key isn\u2019t needed today',
  privatelyManaged: 'You\u2019re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover',
};
// Identify the resolved card state from the parent card's data-state attribute (drawer-closed):
// const card = document.querySelector('section[aria-labelledby="release-key-status-heading"] [data-state]');
// const expectedState = card?.getAttribute('data-state');
// const expectedLens = lensVariantsByState[expectedState];
// ({ expectedState, lensPresent: dialogText?.includes(expectedLens) });
// All 5 fixtures: lensPresent MUST be true for the matching state, false for the 4 others.
```

**P5 — Telemetry emission probe (with spy):**

```js
const events = [];
const originalInfo = console.info;
console.info = (...args) => {
  if (args[0] === '[hero-action]') events.push(args[1]);
  originalInfo(...args);
};
// Now click the trigger to open the drawer:
document.querySelector('button[aria-label="Open the Release Key explainer"]')?.click();
// Wait, then click the close button:
await new Promise(r => setTimeout(r, 500));
document.querySelector('[role="dialog"] button[aria-label="Close"]')?.click();
// Inspect the captured events:
({
  totalEvents: events.length,                                                         // expected: 2
  openEvent: events.find(e => e.action === 'release-detail-open'),
  closeEvent: events.find(e => e.action === 'release-detail-close'),
  openHasFromState: !!events.find(e => e.action === 'release-detail-open')?.fromState,
  closeHasFromState: !!events.find(e => e.action === 'release-detail-close')?.fromState,
  forwardDeclaredEvents: events.filter(e => e.action?.startsWith('release-detail-pillar-read-') || e.action === 'release-detail-lens-read').length,
})
// totalEvents === 2; openEvent + closeEvent both present with fromState; forwardDeclaredEvents === 0
```

**P6 — Banned-strings sweep (drawer-open state):**

```js
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
[
  '!', '\ud83c\udf89',  // exclamation, party-popper emoji
  'Coming soon', 'coming soon', 'Not yet available', 'Not available', 'TBD', 'N/A',
  'Click here', 'Tap here', 'Click to', 'Tap to',
  // Straight apostrophe (U+0027) — must NOT appear in drawer visible text
  "'",
  // Straight quote pairs — must NOT appear (em-dashes are U+2014)
  '"',
  // Soothing-reassurance interpolation (PD-936 §4.3 banned register)
  'Don\u2019t worry', 'It\u2019s safe', 'You\u2019re protected',
  // Forward-declared CTA strings — must NOT appear as buttons or links
  'Set Release Key', 'Plan handover', 'View handover plan', 'Invite trusted contact',
  // Second-person leakage
  'your child', 'your dependent',
  // transferPending lens variant strings — MUST NOT appear at v1
  'A handover is in motion on this profile.',
  'Steps are happening one at a time',
  'Once every step is confirmed',
  'Handover in motion',
].map(s => ({ s, count: (dialogText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// every count MUST === 0
```

**P7 — Focus-trap probe (drawer-open state):**

```js
// 1. Open the drawer; verify initial focus on panel:
const trigger = document.querySelector('button[aria-label="Open the Release Key explainer"]');
trigger?.click();
await new Promise(r => requestAnimationFrame(r));
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const initialFocus = document.activeElement === dialog;
// 2. Press Tab; verify focus moves to close button:
const closeBtn = dialog?.querySelector('button[aria-label="Close"]');
dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
// (Tab synthetically; in real testing, press the physical Tab key on the keyboard)
// 3. Press Tab again; verify focus stays on close button (single-element trap):
// Tab from close button → cycles to first focusable = close button → focus stays
({
  initialFocusOnPanel: initialFocus,
  closeButtonExists: !!closeBtn,
  closeButtonAriaLabel: closeBtn?.getAttribute('aria-label'),  // expected: "Close"
  bodyFocusableCount: dialog?.querySelector('.flex-1.overflow-y-auto')?.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])').length,  // expected: 0
})
```

**P8 — `transferPending` absence probe (run on every fixture):**

```js
const trigger = document.querySelector('button[aria-label="Open the Release Key explainer"]');
trigger?.click();
await new Promise(r => requestAnimationFrame(r));
const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
const dialogText = dialog?.innerText;
const dialogHTML = dialog?.outerHTML;
[
  // transferPending lens variant strings (PD-939 §4.6 forward-declared) — must be absent on every fixture
  'A handover is in motion on this profile.',
  'Steps are happening one at a time, and nothing finalises until you confirm.',
  'You can pause or step back from the handover whenever you need.',
  'Once every step is confirmed, the profile moves to the person it belongs to',
  'until then, it\u2019s still yours.',
  // The lens block must NOT carry a key for transferPending
  'data-lens-state="transferPending"',
  'aria-labelledby="release-detail-lens-transferPending"',
].map(s => ({ s, textCount: (dialogText.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, htmlCount: (dialogHTML.match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length }));
// Every textCount AND htmlCount MUST equal 0 across all 8 fixtures.
```

---

## 4. Scenarios

Every scenario below names its PD-939 §7 acceptance-gate item dependency (item #N) and PD-936 §3 ADR dependency (ADR-N). Severity bands: **High** = blocks PD-934 sign-off. **Medium** = ship with known-issue note + follow-up ticket. **Low** = cosmetic / nits.

### S1 — Trigger discoverability + structural correctness (P0, covers item #1, ADR-1, ADR-2, ADR-7)

**Operation.** Navigate to `/family-vault/margaret`. Run Console probe P1.

**Expected.** `triggerExists === true`; `triggerLabel` starts with `Learn about Release Keys`; `triggerAriaLabel === "Open the Release Key explainer"`; `triggerType === "button"`; `triggerHasChevron === true`; `triggerMinHeight === "44px"`; `triggerCount === 1`. The trigger renders inside `<CardContent>`, right-aligned via `flex justify-end` wrapper, immediately beneath the outlook paragraph. The trigger is the only focusable element inside the card region.

**Also verify.** Hovering the trigger (mouse) shifts the foreground from `text-primary` to `text-primary/80`. The shift is visible to the eye (mild but discernible). The `:focus-visible` outline is `outline-primary` (2px, offset 2px) — visible when the trigger receives focus via Tab.

**Severity.** High on any miss of items #1 / ADR-1 / ADR-2; High on `triggerCount > 1` (Recipe B activated without retiring this scenario); High on `triggerMinHeight < 44px` (touch-target compliance fails).

### S2 — Drawer opens via trigger click + structural correctness (P0, covers items #2 / #3 / #4, ADR-5)

**Operation.** Navigate to `/family-vault/margaret`. Click the trigger. Run Console probe P2.

**Expected.** `dialogExists === true`; `dialogAriaLabel === "What is a Release Key?"`; `dialogTabIndex === "-1"`; `hasH2 === true`; `h2Text === "What is a Release Key?"`; `pillarCount === 5`; `pillarHeadlines` is exactly `["What release means", "What changes when released", "Privacy implications", "Continuity protection", "Future independent login and control"]` in that load-bearing order; `lensExists === true`; `lensH3 === "What this means for this profile"`; `hrCount === 3`; `trustFooterText === true`; `closeButton === true`; `bodyFocusableCount === 0`.

**Also verify.** The drawer's panel has the `glass`-card visual treatment (1px border, rounded corners, shadow). The body has `padding: 1rem` (the `p-lg` Tailwind utility). Pillar `<h3>` ids derive from pillar slug (`release-detail-pillar-whatReleaseMeans`, `release-detail-pillar-whatChangesWhenReleased`, etc.) — verify by running:

```js
Array.from(document.querySelectorAll('[role="dialog"] section[aria-labelledby^="release-detail-pillar-"] h3')).map(h => h.id);
// expected: [
//   "release-detail-pillar-whatReleaseMeans",
//   "release-detail-pillar-whatChangesWhenReleased",
//   "release-detail-pillar-privacy",
//   "release-detail-pillar-continuity",
//   "release-detail-pillar-independence"
// ]
```

**Severity.** High on any structural miss; High on `pillarCount !== 5`; High on `pillarHeadlines` order drift; High on `bodyFocusableCount > 0` (drawer body has focusable descendants — Recipe B activated without retiring this scenario).

### S3 — Per-fixture lens variant correctness (P0, covers items #7 / #8)

**Operation.** For each of the 5 covered fixtures (`margaret`, `sophia`, `james`, `self`, `son-ethan`), navigate to `/family-vault/:id`; click the trigger to open the drawer; run Console probe P4 (substituting the expected `lensVariantsByState[<state>]` text per fixture).

**Expected (per fixture):**

| Fixture | Expected lens key | Expected first 50 chars of lens variant |
|---|---|---|
| `margaret` | `adultTransferPossible` | `A handover plan is already in place for this profile.` |
| `sophia` | `futureReleaseEligible` | `A Release Key is already set on this profile. Until` |
| `james` | `independentAlready` | `This profile already belongs to you, so a Release Ke` |
| `self` | `privatelyManaged` | `You’re privately managing this profile today.` |
| `son-ethan` | `childManaged` | `You’re managing this profile today, so a Release` |

For each fixture: `lensPresent === true` for the matching variant; the 4 other variants are absent from the drawer's text.

**Also verify.** The 5 universal pillars render identical prose across all 5 fixtures. Run P3 on each — every `present` boolean must be `true` on every fixture.

**Severity.** High on any wrong lens variant (resolver is broken, or the wrong variant is being passed via the `lensState` prop). High on any pillar text drift across fixtures (the universal-pillar contract has regressed).

### S4 — Microcopy parity (P0, covers items #3 / #5 / #6 / #9 / #14, ADR-3)

**Operation.** With the drawer open on `margaret`, run probes P3 + P6. Then for each of the other 4 covered fixtures, repeat P6 (P3 is fixture-invariant).

**Expected.** P3 returns all `present === true` (verbatim pillar + intro + trust strings). P6 returns all `count === 0` across the banned-string sweep — including:

- Zero `'` straight apostrophes in `dialogText`. Every apostrophe is U+2019.
- Zero `"` straight quote-pairs.
- Zero `Coming soon` / `Not yet available` / `Click here` / `Tap here`.
- Zero soothing-reassurance phrases (`Don't worry`, `It's safe`, `You're protected`).
- Zero forward-declared CTA strings (`Set Release Key`, `Plan handover`, `View handover plan`, `Invite trusted contact`).
- Zero `your child` / `your dependent` (dependent-inclusive register on `childManaged` lens).
- Zero `transferPending` lens variant strings (S18 covers this in detail).
- Zero exclamation marks. Zero emojis.

**Also manually verify per pillar (qualitative reversibility check; PD-936 §4.5):**

- Each pillar body ends with a calming, declarative sentence — no questions, no hedges, no instructions.
- Each lens variant frames the user's current situation as *intentional* (not as a deferral or a problem).
- The trust footer reads as a calm closing — `plan, pause, change your mind, or walk away` is the load-bearing reassurance phrase.

**Severity.** High on any non-zero P6 count. High on a byte-level drift from PD-936 Appendix B verbatim copy.

### S5 — Heading hierarchy (1 h2 + 6 h3) inside the dialog (P0, covers items #2 / #5, ADR-4)

**Operation.** With the drawer open on `margaret`, open Chrome DevTools → Elements → Accessibility tab. Inspect the `<h2>` (drawer title) and each of the 6 `<h3>` headings. Record role + level + name.

**Expected.** 1 `<h2>` with `role: heading`, `level: 2`, `name: "What is a Release Key?"`. 6 `<h3>`s with `role: heading`, `level: 3`, names in this order:

1. `What release means`
2. `What changes when released`
3. `Privacy implications`
4. `Continuity protection`
5. `Future independent login and control`
6. `What this means for this profile`

The 6 `<h3>`s are **inside** the dialog landmark; the drawer's `<h2>` is at the same conceptual level as the page-level `<h2>`s but rendered inside the modal, so the dialog's heading hierarchy is independent of the page outline (the page outline is preserved when the drawer is closed; the drawer takes over with its own outline when open).

**Also verify.** Each pillar `<section>` exposes as `role: region` with the pillar `<h3>` as its accessible name (via `aria-labelledby`). The lens `<section>` exposes as `role: region` with `name: "What this means for this profile"`. These nest inside the dialog landmark — 6 nested regions inside 1 dialog.

**Severity.** High on any heading-level mismatch (breaks SR heading-rotor jump). High on missing region labelling (breaks SR region-rotor jump). High on any `<h3>` ordering drift.

### S6 — Drawer body has zero focusable descendants of its own (P0, covers item #10, ADR-3)

**Operation.** With the drawer open on `margaret`, run probe P2's `bodyFocusableCount` field; also run:

```js
const body = document.querySelector('[role="dialog"] .flex-1.overflow-y-auto');
[...body.querySelectorAll('button, a, input, textarea, select, [tabindex], [role="button"], [role="link"]')]
```

**Expected.** The query returns an empty array. The drawer body contains zero `<button>` / `<a>` / `<input>` / `<textarea>` / `<select>` / `[tabindex]` / `[role="button"]` / `[role="link"]` descendants. The only focusable element inside the dialog is the close button (which lives in the drawer header, not the body).

**Also perform the keyboard-traversal sweep:**

1. With the drawer open, press Tab from the dialog panel; focus should move to the close button.
2. Press Tab again; focus should stay on the close button (single-element focus trap; `first === last`).
3. Press Shift+Tab; focus should stay on the close button (same trap behaviour).
4. Verify Tab does not move into the body content (the body has zero focusable descendants).

**Severity.** High on any focusable descendant in the drawer body (PD-936 §3.3 ADR-3 has regressed; Recipe B activated). High on Tab moving into the body content.

### S7 — Telemetry emission contract (P0, covers item #16, ADR-1, ADR-5)

**Operation.** Run probe P5 to install the spy. Then click the trigger to open the drawer; click the × close button to close it. Inspect `events`.

**Expected.**

- `totalEvents === 2`.
- `openEvent.action === "release-detail-open"`; `openEvent.profileId` matches the URL fixture id; `openEvent.profileType` matches the fixture's profile_type; `openEvent.fromState` matches the fixture's resolved card state (e.g. `"adultTransferPossible"` on `margaret`); `openEvent.at` is an ISO timestamp.
- `closeEvent.action === "release-detail-close"` with the same payload shape.
- `forwardDeclaredEvents === 0`. None of the 6 forward-declared `release-detail-pillar-read-*` or `release-detail-lens-read` ids fire.

Then in DevTools → Sources, open `_next/static/chunks/...` and grep for `"release-detail-"` — expected to appear in the `hero-telemetry.js` bundle (the enum definition) AND in the trigger's chunk (the active emit call sites at `ReleaseKeyDetailDrawerTrigger.tsx` lines 73–89). The 6 forward-declared ids appear in the enum bundle as commented-out tuple members — verify by inspecting the source.

**Severity.** High on `totalEvents !== 2` (an extra emit, or a missing emit). High on missing `fromState` payload (the 10th-surface contract has regressed). High on any forward-declared id firing.

### S8 — Trigger keyboard activation (P0, covers items #1 / #11)

**Operation.** Navigate to `/family-vault/margaret`. Press Tab from the document start; count Tab stops until you reach the trigger button. Press Enter; verify the drawer opens. Press Escape; verify the drawer closes and focus returns to the trigger. Press Space (instead of Enter); verify the drawer opens again.

**Expected.**

- The trigger is reachable via sequential Tab from the document start (typically the 7th Tab press: 4 hero quick-action buttons + 4 summary card tiles − 2 disabled = 6, then trigger is 7th).
- Pressing Enter while focused on the trigger opens the drawer.
- Pressing Space while focused on the trigger opens the drawer (HTML spec: `<button>` activates on both Enter and Space).
- Pressing Escape while the drawer is open closes it; focus returns to the trigger; the trigger's `:focus-visible` outline reappears.

**Also verify.** Tab past the trigger continues into the Quick Action Strip (the next page-level surface). The trigger does not trap focus when the drawer is closed.

**Severity.** High on Enter / Space failing to activate the trigger. High on focus not returning to the trigger on Escape.

### S9 — Three close paths each fire `release-detail-close` exactly once (P0, covers item #11)

**Operation.** With the spy from P5 installed, repeat 3 close-path tests on `margaret`:

1. Open the drawer (click trigger). Click the × close button. Inspect events.
2. Open the drawer again. Press Escape. Inspect events.
3. Open the drawer again. Click the backdrop (anywhere outside the panel). Inspect events.

After all 3 sequences (3 opens + 3 closes), inspect the full `events` array.

**Expected.** Six total events: 3 × `release-detail-open` + 3 × `release-detail-close`. Each `release-detail-close` fires exactly once per close path. The body-scroll lock (`document.body.style.overflow`) returns to `""` after each close. Focus returns to the trigger after each close (verify via `document.activeElement` being the trigger button).

**Also verify.** Click on the panel itself (e.g. on the intro paragraph) does NOT close the drawer. Only clicks outside the panel (the backdrop) trigger backdrop-close. Verify by clicking the intro paragraph; the drawer should remain open and `events` should not gain a new `release-detail-close` entry.

**Severity.** High on any close path failing to dismiss. High on `release-detail-close` firing more than once per close (double-emit). High on click on the panel triggering close (the click-outside detection has regressed).

### S10 — Focus management contract (P0, covers item #12, ADR-5)

**Operation.** With the drawer open on `margaret`:

1. Verify initial focus is on the dialog panel (`document.activeElement === document.querySelector('[role="dialog"]')`). The panel has `tabIndex={-1}` so it is programmatically focusable but not in the natural Tab order.
2. Press Tab. Verify focus moves to the close button.
3. Press Escape. Verify the drawer closes AND focus returns to the trigger button (`document.activeElement === document.querySelector('button[aria-label="Open the Release Key explainer"]')`).
4. The trigger's `:focus-visible` outline should be visible after focus returns.

**Expected.** Initial focus on dialog panel; Tab moves to close button; Escape returns focus to trigger.

**Severity.** High on initial focus landing somewhere other than the dialog panel. High on focus failing to return to the trigger on close. High on the trigger's `:focus-visible` outline failing to reappear after focus return.

### S11 — Focus trap with single focusable element (P0, covers item #10, ADR-3, ADR-5)

**Operation.** With the drawer open on `margaret`, focus should be on the dialog panel initially. Press Tab; focus moves to close button. Press Tab again (still inside the dialog, no focus change to background page). Press Tab repeatedly (5 times). Press Shift+Tab repeatedly (5 times).

**Expected.** Focus stays on the close button across all Tab and Shift+Tab presses (the focus trap's `first === last` redirect parks focus at the single focusable element). At no point does focus escape into the background page (the 11 background landmarks remain inaccessible).

**Also verify.** With focus on the close button, press Enter or Space. The drawer closes; focus returns to the trigger. The close button's `:focus-visible` outline (visible while focused) disappears.

**Severity.** High on focus escaping the dialog (the focus trap has broken; modal scoping has regressed). High on the trap behaving inconsistently between Tab and Shift+Tab.

### S12 — Modal scoping (background landmarks inaccessible) (P0, covers item #10)

**Operation.** With the drawer open on `margaret`, on each AT × browser combination from §2:

1. Use the SR's region-rotor (NVDA `D`, JAWS `R`, VoiceOver `Ctrl+Cmd+L`) and verify only the dialog and its 6 nested regions are listed; the 11 background landmarks (1 navigation, 1 main, 9 regions) are not navigable.
2. Use the SR's heading-rotor (NVDA `H`, JAWS `H`, VoiceOver `Ctrl+Cmd+H`) and verify only the 1 dialog `<h2>` + 6 dialog `<h3>`s are listed; the 9 page `<h2>`s and the 1 page `<h3>` (inside the card) are not navigable.
3. Verify pressing Tab does not escape the dialog (covered by S11).

**Expected.** All 6 AT × browser combinations: dialog and its descendants are the sole AT-navigable content while the drawer is open. Background regions, headings, and focus order are inaccessible.

**Severity.** High on any AT exposing background landmarks while the drawer is open (modal-scoping has regressed; this is the conventional `dialog-modal` contract per WAI-ARIA APG).

### S13 — Screen-reader AT sweep (replaces PD-936 Appendix F predictions) (P0, covers items #2 / #5 / #11 / #12, ADR-5)

**Operation.** For each of the 6 AT combinations in §2 AT matrix, navigate to `/family-vault/margaret` and record announcements:

1. Tab to trigger; capture the announcement.
2. Press Enter to open the drawer; capture the dialog open announcement.
3. Press Escape to close; capture the close announcement (typically silent on most ATs).
4. Re-open; arrow-down through the body; capture the reading order.
5. Use `H` heading-rotor to jump through pillars; capture each pillar headline announcement.
6. Use `R` region-rotor to jump through the 6 nested regions; capture each.
7. Press Tab from dialog panel; capture the close button announcement.
8. Press Enter on close button; capture the close + focus restore.

**Expected (NVDA + Chromium template):**

| Step | NVDA + Chromium captured announcement |
|---|---|
| Tab to trigger | `button: Open the Release Key explainer` |
| Press Enter | (drawer opens) `dialog: What is a Release Key?` |
| Read heading (`H`) | `heading level 2: What is a Release Key?` |
| Read subtitle | `A calm read on what release means — and what stays the same.` |
| Tab (from dialog panel) | `button: Close` |
| Read intro | `A Release Key is the calm, intentional way you hand a profile…` |
| Read pillar 1 region (`R`) | `region: What release means` |
| Read pillar 1 h3 (`H3`) | `heading level 3: What release means` |
| Read pillar 1 body | `Releasing a profile is the moment…` |
| Read pillar 1 list | `list with 3 items` … `Release is a deliberate action…` … `list end` |
| Continue through pillars 2–5 | (same shape; 5 region jumps + 5 h3 jumps + 5 list announcements) |
| Read lens region (`R`) | `region: What this means for this profile` |
| Read lens h3 (`H3`) | `heading level 3: What this means for this profile` |
| Read lens body | `<state-specific lens variant verbatim>` |
| Read trust footer | `Nothing here locks you in. You can plan, pause, change your mind…` |
| Press Escape | (drawer closes silently; focus returns to trigger) `button: Open the Release Key explainer` (re-announces because focus has moved) |

**Per-AT contract matrix (capture at runtime; replace each row's "predicted" cell from PD-936 Appendix F with the captured value):**

| AT combo | Dialog announcement | Trigger announcement | h2 in dialog | h3 (any pillar) | Tab stops in dialog |
|---|---|---|---|---|---|
| NVDA 2024.1+ + Chrome 124 | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |
| NVDA 2024.1+ + Firefox 126 | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |
| JAWS 2024+ + Chrome 124 | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |
| VoiceOver + Safari (macOS Sonoma) | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |
| VoiceOver + Safari (iOS 17) | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |
| TalkBack + Chrome (Android 14) | _capture_ | _capture_ | _capture_ | _capture_ | should be 1 |

**Variations.** iOS VoiceOver may announce all `role="dialog"` panels as `alert dialog` (an idiomatic iOS variance — accept). NVDA's announcement of the dialog name happens immediately; JAWS may have a brief delay. Some AT × browser pairs may re-announce the trigger after Escape because focus has moved (this is correct AT behaviour).

**Severity.** High on any missing role / level / name. High on the duplicate-name pattern (`Drawer.tsx` `aria-label` vs visible `<h2>` — this is the out-of-scope finding routed in PD-936 §8.5.1; PD-937 documents it as observed but does NOT block PD-934 sign-off on this single finding alone). Medium on AT-idiomatic wording variance.

### S14 — Banned-string sweep (P0, covers item #15, ADR-3)

**Operation.** With the drawer open on each of the 5 covered fixtures, run probe P6.

**Expected.** All zeros across the banned-string sweep. Specifically:

- Zero straight apostrophes (U+0027) in `dialogText`. Every apostrophe is U+2019.
- Zero straight quote-pairs (`"…"`).
- Zero ASCII double-dashes (`--`). Every parenthetical aside uses U+2014 em-dashes.
- Zero `Coming soon` / `Not available` / `Click here` / `Tap here`.
- Zero soothing-reassurance phrases (`Don't worry`, `It's safe`, `You're protected`).
- Zero forward-declared CTA strings (`Set Release Key`, `Plan handover`, `View handover plan`, `Invite trusted contact`).
- Zero second-person leakage (`your child`, `your dependent`).
- Zero `transferPending` lens variant strings (S18 covers this in detail).
- Zero exclamation marks. Zero emojis.

**Severity.** High on any banned-string hit.

### S15 — Responsive layout (P0, covers ADR-5 / PD-936 §5.2)

**Operation.** At 375px, 768px, 1024px, 1440px, 1920px, with the drawer open on `margaret`:

- Verify the drawer panel renders centered in the viewport.
- At 375px: panel width is `100% - 2rem` (the parent's `padding: 1rem` outside the panel); the drawer has `max-height: min(90vh, 56rem)` which on a 667px-tall iPhone SE means max-height ≈ 600px, less than the body content (which is taller); body must scroll within the panel.
- At 768px and above: panel width is `40rem` (the `Drawer.tsx` default `maxWidth`); the panel is centered horizontally.
- The portal mounts on `document.body`, so the page's `max-w-6xl` does NOT affect the portal; verify the drawer is the same width at 1024px and at 1920px (40rem at both).
- The body content (intro + 5 pillars + lens + trust) scrolls vertically when the panel content exceeds the panel height. The scroll happens inside the `.flex-1.overflow-y-auto` body container, NOT on `document.body` (which is locked).
- The backdrop covers the entire viewport at every viewport size.

**Specifically check:**

- The drawer's panel has `border-radius: 1rem` (`Drawer.tsx` line 148).
- The drawer's panel has a 1px border (`Drawer.tsx` line 147).
- The drawer's panel has the `box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25)` plus a 1px insetting outline.
- At 375px the body scrolls vertically; the close button stays sticky at the top via the header's `flex shrink-0`.
- At 1920px the panel is centered; the surrounding backdrop fills the viewport without any visual seams.

**Expected.** Panel is centered at every viewport; body scrolls within the panel when content exceeds height; no horizontal scroll at any viewport.

**Severity.** High on horizontal scroll at any viewport. High on body scroll happening on `document.body` (the body lock has failed). Medium on minor border-radius / shadow rendering inconsistencies between browsers.

### S16 — Reduced-motion sweep (P0, covers ADR-8)

**Operation.** With the drawer closed:

1. Open the drawer; observe the entrance animation (200ms backdrop fade + 250ms panel scale-translate).
2. Close the drawer.
3. Enable `prefers-reduced-motion: reduce` (Windows: Settings → Accessibility → Visual effects → Animation effects off; macOS: Settings → Accessibility → Display → Reduce motion).
4. Reload the page.
5. Open the drawer; observe the entrance animation.
6. Close the drawer; observe the exit animation.

**Expected.** Without reduced-motion: the drawer enters with a smooth scale-translate over 250ms; the backdrop fades in over 200ms. With reduced-motion enabled: the drawer appears instantly (no scale, no translate, no fade); the backdrop is solid from the moment of mount. The drawer is functionally identical in both modes.

**Severity.** Medium on motion appearing despite reduced-motion enabled (the OS preference is being ignored). Low on minor easing-curve differences between browsers.

### S17 — Trigger hover state correctness (P1, covers ADR-7 / PD-936 §8.4)

**Operation.** With the drawer closed, on each browser (Chrome 124, Safari 17, Firefox 126, Edge 124):

1. Hover over the trigger button with the mouse.
2. Verify the foreground colour shifts from `text-primary` (#167a5e at full opacity, light mode) to `text-primary/80` (~ 80% opacity over `bg-card`).
3. Use Chrome DevTools' "Computed" panel to verify the `color` property changes between `:hover` off and `:hover` on.
4. Visually verify the shift is subtle but discernible.
5. Move the mouse off; verify the foreground returns to `text-primary` at full opacity.

**Expected.** A visible, contrast-compliant hover delta on every browser. The default contrast is 5.5:1; the hover contrast is ~4.7:1 — both clear WCAG AA (≥ 4.5:1 for body text).

**Severity.** High on the hover state producing no visible change (the audit-driven correction has been reverted). Medium on the contrast falling below 4.5:1 (the hover contrast is at the edge of compliance — if the underlying token shifts in a future re-audit, this may need adjusting).

### S18 — `transferPending` strings + lens variant absent on every fixture (P0, covers item #13, ADR-3)

**Operation.** For each of the 8 fixtures, navigate; click the trigger to open the drawer; run probe P8.

**Expected.** All zeros across all 8 fixtures for both `textCount` and `htmlCount`.

**Also verify by source-code inspection.** Open `release-key-detail-copy.ts` and confirm `RELEASE_KEY_DETAIL_COPY.lens.variants` has exactly 5 keys (`childManaged`, `futureReleaseEligible`, `adultTransferPossible`, `independentAlready`, `privatelyManaged`) with the type-gate `satisfies Record<VisibleStatusCardStateId, string>` on line 113. The `transferPending` key is absent from the constant; the `VisibleStatusCardStateId` type excludes it via `Exclude<ReleaseKeyStatusCardStateId, "transferPending">`.

**Severity.** High on any non-zero count. A single non-zero hit means either (a) the `VisibleStatusCardStateId` type-gate has been bypassed at runtime (Recipe A has been activated without retiring this scenario), or (b) a copy leak has hard-coded a `transferPending` string elsewhere on the drawer body. Both are render-gate failures — block PD-934 sign-off.

---

## 5. Findings template

Log each finding in the PD-937 Jira issue (or a linked doc) with:

```
Scenario: S<N> — <scenario title>
Fixture / device / browser: <e.g. Margaret / iPhone SE / Safari 17>
Severity: High | Medium | Low
Observed: <what happened>
Expected: <what PD-939 §7 acceptance gate item / PD-936 ADR requires>
Repro steps: <numbered>
Screen / SR capture: <link to asset>
Suspected cause: <if known>
Suggested owner: PD-935 (component code) / PD-939 (microcopy spec) / PD-936 (audit doc) / PD-938 (architecture doc pickup) / shared (Drawer.tsx hardening ticket)
```

Severity banding is authoritative: **High** blocks PD-934 sign-off; **Medium** ships with known-issue note; **Low** is a polish backlog entry.

---

## 6. Known limitations and moderator notes

1. **The drawer is a partial Recipe B activation.** The trigger contributes exactly one Tab stop to the page (PD-936 §1.4). The wider Recipe B (5 state-conditional CTAs *inside* the drawer body) remains forward-declared (PD-939 §6.2). Testers expecting CTAs in the drawer body should note: there are none at v1; any CTA inside the body is Severity High (the declarative-only contract has regressed).

2. **`transferPending` is forward-declared, not active.** S18 verifies the lens variant strings appear on **zero** rendered DOMs. The constant has 5 keys; the type-gate at `release-key-detail-copy.ts` line 113 prevents accidental addition of a 6th. Until the upstream transfer/release mechanism lands: any rendering of `transferPending` strings is Severity High.

3. **The drawer has active telemetry emitters (unlike PD-930's card).** PD-930 verified zero `[hero-action]` emissions on click; PD-937 verifies exactly two events fire per open/close cycle (`release-detail-open` + `release-detail-close`). Testers familiar with PD-930's non-emission contract should note the inverted expectation here. The 6 forward-declared `release-detail-pillar-read-*` + `release-detail-lens-read` ids remain unemitted — any of those firing is Severity High.

4. **The drawer body has zero focusable descendants of its own.** The single focusable element is the close button injected by `Drawer.tsx`'s header. Testers should expect Tab to park focus on the close button (`first === last` focus trap). Any focusable element appearing in the body is Severity High (Recipe B activated without retiring scenario S6).

5. **The drawer is rendered through a portal at `document.body`.** Selectors must reach into the portal: `document.querySelector('[role="dialog"][aria-modal="true"]')`. Selectors scoped to the page's container (e.g. `document.querySelector('main [role="dialog"]')`) will return null. The portal is the standard `Drawer.tsx` pattern — same as the wizard and any future modal consumer.

6. **The `Drawer.tsx` `aria-label` duplicate-name pattern is a known out-of-scope finding.** PD-936 §8.5.1 routed it to a future hardening ticket. On most AT × browser pairs, the dialog announcement (`What is a Release Key?, dialog`) followed by the visible `<h2>` reading creates a duplicate-name pattern. PD-937's S13 captures this on each AT pair; the duplicate-name does NOT block PD-934 sign-off (it's a Severity Low pattern, not a defect). The fix is `aria-labelledby` pointing at the visible `<h2>` id; that fix touches every Drawer consumer and is therefore out of PD-934 cluster scope.

7. **iOS VoiceOver announces all `role="dialog"` panels as `alert dialog`.** This is an idiomatic iOS VO convention, not a defect. PD-937's S13 captures the variant verbatim; do not file a finding against the iOS announcement.

8. **The trigger's hover state is mild by design.** PD-936 §3.7 ratified `text-primary/80` as the closest-precedent hover treatment (matching `IncompleteSetupBanner.tsx:232`). The hover delta is intentionally subtle — premium-tone surfaces signal hover via opacity-shift rather than colour-family shift. Testers who expect a more dramatic hover may file Low / Medium feedback for v2.

9. **The drawer has no in-body CTAs at v1.** PD-939 §6.2 forward-declares 5 state-conditional CTAs (`Set Release Key`, `Plan handover`, `View handover plan`, `Invite trusted contact`, `Set Release Key from independent`). These are Recipe B for v2; testers should NOT find any of these strings in the drawer body. S14's banned-string sweep includes them.

10. **The pillar content is profile-agnostic AND state-agnostic.** All 5 pillars render identical prose across every fixture and every state. State variation lives ONLY in the lens block. Testers verifying P3 across multiple fixtures should expect identical results — that's the universal-pillar contract. Any drift between fixtures means the universal-pillar contract has regressed.

11. **Three close paths fire `release-detail-close` exactly once each.** Tester expecting only ×-triggered close to fire telemetry should note: Escape and backdrop-click also fire the same event (per `Drawer.tsx`'s unified `onClose` callback). This is correct behaviour; PD-936 §6.1 / §D.1 ratify the unified emit pattern.

12. **The card's `aria-labelledby="release-key-status-heading"` landmark is preserved.** PD-935's trigger embed does not change the card's region landmark or its `<h2>` heading. Testers running PD-930's S1 / S3 / S17 against the post-PD-935 card should see identical results — the card region is unchanged; only its body now contains 1 focusable descendant instead of 0.

13. **The trigger is the only new Tab stop on the profile detail page.** The page's tab order shifts by exactly +1 stop (between summary cards 4 and Quick Action Strip tile 1). If a tester finds two new stops in the card region, Recipe B has been partially activated — file Severity High.

14. **Dev-mode RSC + client-component split.** The card is a server component; the trigger is a client component. The client component's bundle (`ReleaseKeyDetailDrawerTrigger.js`) ships as a `_next/static/chunks/...` file. The `Drawer.tsx` import (`ReleaseKeyDetailDrawer.js`) ships as a separate chunk because of the dynamic-import-on-mount pattern. Testers verifying S15 should see the card content inline in HTML and the trigger + drawer in client chunks.

---

## Appendices

### Appendix A — Environment matrix (quick reference)

| Axis | Primary | Secondary | Notes |
|---|---|---|---|
| Branch | `main` post-PD-935 + PD-936 merge | — | Must contain PD-939 + PD-936 docs and the 4 amended files. |
| Server | `npm run dev` | `npm run build && npm run start` | Prod mode inlines RSC content into HTML; dev mode may Flight-only on the card body. |
| Chrome | 124+ | Latest stable | Primary device emulation. |
| Safari | 17+ (macOS), 17+ (iOS) | — | iOS Safari is the strict-conformance target for the body-scroll lock and the backdrop-filter rendering. |
| Firefox | 126+ | — | Gecko cross-check for portal rendering and focus-trap behaviour. |
| Edge | 124+ | — | High-contrast-mode record. |
| NVDA | 2024.1 | — | Primary SR. |
| VoiceOver | macOS Sonoma / iOS 17 | — | Primary macOS + iOS SR. |
| JAWS | 2024 | — | Tertiary SR (informational). |
| TalkBack | Android 14 | — | Android mobile SR. |

### Appendix B — Telemetry emission quick-reference

```
EVENT SHAPE (active emitters at v1):
  [hero-action] { action: "release-detail-open",
                  profileId, profileType, fromState, at }

  [hero-action] { action: "release-detail-close",
                  profileId, profileType, fromState, at }

PAYLOAD FIELDS:
  - profileId:   stable id of the profile (string)
  - profileType: from ProfileType (string)
  - fromState:   resolved VisibleStatusCardStateId at trigger time (string)
                 — added by PD-935 §6.2 / PD-939 §C.1
  - at:          ISO timestamp (string)

ENUM (10th surface, hero-telemetry.ts):
  RELEASE_KEY_DETAIL_ACTION_IDS = [
    "release-detail-open",
    "release-detail-close",
    // "release-detail-pillar-read-what-release-means",       — forward-declared (read-tracking)
    // "release-detail-pillar-read-what-changes-when-released",— forward-declared
    // "release-detail-pillar-read-privacy",                   — forward-declared
    // "release-detail-pillar-read-continuity",                — forward-declared
    // "release-detail-pillar-read-independence",              — forward-declared
    // "release-detail-lens-read",                             — forward-declared
  ]

EMIT CALL SITES (active at v1):
  - ReleaseKeyDetailDrawerTrigger.tsx line 71–80 (release-detail-open)
  - ReleaseKeyDetailDrawerTrigger.tsx line 82–89 (release-detail-close)

CLOSE PATHS (all fire release-detail-close exactly once):
  - × close button (Drawer.tsx line 175–182)
  - Escape key (Drawer.tsx line 58–61)
  - Backdrop click (Drawer.tsx line 120)

Verifier: Console probe P5 → totalEvents === 2 after 1 open + 1 close.
Failure mode: any non-2 count, or a forward-declared id firing, indicates
the telemetry contract has regressed.
```

### Appendix C — Per-state lens variant register (verbatim from PD-936 Appendix B / `release-key-detail-copy.ts` lines 103–113)

| Lens key | Variant text (verbatim, U+2019 apostrophes, U+2014 em-dashes) |
|---|---|
| `childManaged` | `You’re managing this profile today, so a Release Key is something you can choose to set whenever you want — there’s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.` |
| `futureReleaseEligible` | `A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is — managed by you. When the moment feels right, you decide how the handover happens.` |
| `adultTransferPossible` | `A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real — you decide when, and the profile moves to the person it belongs to with everything intact.` |
| `independentAlready` | `This profile already belongs to you, so a Release Key isn’t needed today. If your situation changes — for example, if you want a trusted contact to be ready to take over later — you can set one whenever you want.` |
| `privatelyManaged` | `You’re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it’s time — for now, the profile stays right where it is, with you.` |
| `transferPending` *(forward-declared, MUST NOT render at v1)* | (not authored in this constant; gated on a separate ticket) |

### Appendix D — Per-fixture × per-viewport render matrix

Run S2 + S3 + S15 on each cell. Record Pass / Fail / Note per cell.

| Fixture | 375 px | 768 px | 1024 px | 1440 px | 1920 px |
|---|---|---|---|---|---|
| `self` (privatelyManaged) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `sophia` (futureReleaseEligible) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `james` (independentAlready) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `margaret` (adultTransferPossible) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `baby-liam` (futureReleaseEligible) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `uncle-robert` (privatelyManaged) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| `son-ethan` (childManaged) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |
| (newly created) (privatelyManaged) | _verify_ | _verify_ | _verify_ | _verify_ | _verify_ |

40 cells total. Compound pass rests on every cell verifying drawer-open + correct lens variant + responsive layout intact.

### Appendix E — Acceptance-gate item ↔ scenario mapping

| Item (PD-939 §7) | Scenarios that exercise it |
|---|---|
| #1 — Trigger renders with verbatim label | S1, S2, S8 |
| #2 — Drawer header has verbatim title | S2, S5 |
| #3 — Body intro renders verbatim | S2, S4 |
| #4 — 5 pillars in load-bearing order | S2, S5 |
| #5 — Each pillar headline as `<h3>` verbatim | S5, S4 |
| #6 — Each pillar body + 3 bullets verbatim | S4 |
| #7 — Lens variant matches resolver output | S3 |
| #8 — Lens renders byte-for-byte against Appendix B | S3, S4 |
| #9 — Trust footer renders verbatim in italic | S4, S5 |
| #10 — Drawer body has zero focusable descendants beyond close | S6, S11 |
| #11 — Three close paths (×, Escape, backdrop) | S9 |
| #12 — Focus returns to trigger on close | S10 |
| #13 — `transferPending` strings absent on every fixture | S18 |
| #14 — Reversibility check on every paragraph | S4 (qualitative) |
| #15 — Banned strings — zero on every rendered DOM | S14 |
| #16 — Telemetry: open + close fire exactly once each | S7, S9 |

### Appendix F — Per-AT × per-browser captured-announcement matrix (replaces PD-936 Appendix F predictions)

This table converts PD-936 Appendix F's predicted announcements into runtime-captured values. Each row is a deliverable: testers fill in the captured cells from real AT runtime.

| AT combo | Trigger announcement (drawer-closed) | Dialog open announcement | h2 in dialog (`H` rotor) | h3 (any pillar, `H3` rotor) | Tab stops in dialog |
|---|---|---|---|---|---|
| NVDA 2024.1+ + Chrome 124 | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |
| NVDA 2024.1+ + Firefox 126 | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |
| JAWS 2024+ + Chrome 124 | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |
| VoiceOver + Safari (macOS Sonoma) | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |
| VoiceOver + Safari (iOS 17) | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |
| TalkBack + Chrome (Android 14) | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | _capture verbatim_ | should be 1 |

After capture, this table feeds back to PD-936 Appendix F as the converted "predicted → captured" reference.

### Appendix G — Verbatim copy expected-text quick-reference (cross-reference to PD-936 Appendix B / `release-key-detail-copy.ts`)

**Header (constant across all profiles + states):**

| Position | String (verbatim, U+2019 apostrophes, U+2014 em-dashes) |
|---|---|
| Trigger label | `Learn about Release Keys` |
| Trigger aria-label | `Open the Release Key explainer` |
| Drawer title | `What is a Release Key?` |
| Drawer subtitle | `A calm read on what release means — and what stays the same.` |
| Body intro | `A Release Key is the calm, intentional way you hand a profile to the person it belongs to — on your timing, with no surprises.` |
| Trust footer | `Nothing here locks you in. You can plan, pause, change your mind, or walk away — and until the Release Key is used, the profile stays exactly as it is, with you.` |

**Pillar inventory (5 universal pillars; profile-agnostic + state-agnostic):**

| Pillar id | Headline | Body (first 50 chars) |
|---|---|---|
| `whatReleaseMeans` | `What release means` | `Releasing a profile is the moment you hand its keys` |
| `whatChangesWhenReleased` | `What changes when released` | `The profile becomes theirs. They sign in with their` |
| `privacy` | `Privacy implications` | `Privacy moves with the profile. Records you uploade` |
| `continuity` | `Continuity protection` | `Nothing is wiped, reshuffled, or lost. Health recor` |
| `independence` | `Future independent login and control` | `Once released, the person whose profile this is sig` |

**Lens (5 state-aware variants; see Appendix C for full text):**

| Lens key | Visible at v1? | Trigger condition |
|---|---|---|
| `childManaged` | Yes | Card resolves to `childManaged` |
| `futureReleaseEligible` | Yes | Card resolves to `futureReleaseEligible` |
| `adultTransferPossible` | Yes | Card resolves to `adultTransferPossible` |
| `independentAlready` | Yes | Card resolves to `independentAlready` |
| `privatelyManaged` | Yes | Card resolves to `privatelyManaged` |
| `transferPending` | **No** (forward-declared) | (Recipe A activation; not v1) |

Apostrophes are U+2019; em-dashes are U+2014. Every paragraph ends with a period (no question marks, no exclamations, no trailing commas).

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-937 | 2026-04-26 | Initial cross-device / cross-browser QA plan for the Release Key Detail Drawer / Modal cluster. Consumes PD-939 §7 16-item acceptance gate, PD-939 Appendix A.1 verbatim copy, PD-936 §3 8 ADRs, PD-936 §7 16-item audit log, PD-936 Appendix B verbatim copy, and PD-936 Appendix F 6-AT predicted-announcement matrix as direct inputs. 18 executable scenarios (S1–S18); 8 console probes (P1–P8 — adapted for portal-rendered modal: trigger structural, drawer DOM structural, pillar text verbatim, lens variant per-state, telemetry emission with spy, banned-string sweep on dialog innerText, focus-trap with single-element behaviour, transferPending absence sweep at both text and HTML layers); 8 fixtures from `_mocks/profile-fixtures.ts` covering all 5 visible lens variants (post-PD-929 fixture-gap fix); 6 AT × browser combinations; 14 load-bearing differences from PD-930 called out. Adds 8 drawer-specific scenarios that PD-930 did not carry: S2 (drawer opens via trigger click), S3 (per-fixture lens variant), S7 (active telemetry emission with `fromState`), S9 (three close paths each fire close exactly once), S10 (focus management contract), S11 (focus trap with single-element behaviour), S12 (modal scoping — background landmarks inaccessible), S17 (trigger hover state correctness post-PD-936 §8.4 correction). Retires four PD-930 scenarios that don't apply to a portal-rendered modal (per-state visual treatment sweep, server-component hydration absence, no-`use client` invariant, loading-skeleton parity — the drawer is client-only and has no skeleton). Documents the inverted enforcement of focusable descendants (PD-930 expects 0 on the card; PD-937 expects 0 in the body but 1 close button) and the inverted telemetry posture (PD-930 expects 0 emits; PD-937 expects 2 emits per open/close cycle). Inherits PD-936 Appendix F's predicted-announcement matrix as Appendix F's "capture verbatim" target — the runtime QA pass converts predictions into captured values that feed back to PD-936 Appendix F as the closing reference. |
