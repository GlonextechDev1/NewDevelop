# PD-834 — Release Key Intro Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-829 — Task 8.5 Build Release Key Intro UX](https://glonextech.atlassian.net/browse/PD-829)
> **Subtask:** [PD-834 — Test Release Key Intro UX Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-834)
> **Artefact under test:**
> - Release Key intro block rendered on Step 4 of `CreateProfileWizard.tsx`, inside the Control Setup section.
> - Driving constants: `RELEASE_KEY_COPY` (copy), `RELEASE_KEY_ICONS` (icon pairing), `ReleaseKeyIconHint` (derived type).
> - Trigger: `formData.controlModel === "releaseReady"` (direct string equality; no helper, no set).
> - Upstream surfaces: the `releaseReady` card's selection on Step 4 (from PD-819 / PD-823); the Control Setup confirmation line above; the `CONTROL_STEP_COPY.trust` bar below.
>
> **Design & ADRs:** [`docs/architecture/pd-829-release-key-intro-design.md`](../architecture/pd-829-release-key-intro-design.md) — ADR-1 through ADR-6.
>
> **Microcopy contract:** [`docs/usability/pd-833-release-key-intro-copy.md`](../usability/pd-833-release-key-intro-copy.md) — the single source of truth for every string. This plan's Appendix A is a mirror; if the two disagree, the microcopy doc wins.
>
> **Companion plans to mirror:** [`docs/qa/pd-715-tag-input-cross-device-test.md`](./pd-715-tag-input-cross-device-test.md), [`docs/qa/pd-814-skip-for-now-cross-device-test.md`](./pd-814-skip-for-now-cross-device-test.md), [`docs/qa/pd-822-profile-control-cross-device-test.md`](./pd-822-profile-control-cross-device-test.md) — this doc follows the same shape.

---

## 1. Purpose

Validate that the Release Key intro block is **correctly triggered, consistently rendered, and accessibly announced** across the device / browser / assistive-tech matrix — with particular attention to:

- The **`releaseReady`-only trigger rule** being enforced symmetrically (show when picked, hide when not picked — same weight on both sides).
- The **four-point grid reflow** from 2×2 (desktop / iPad) to 1×4 (phone) without card clipping, helper overflow, or icon misalignment.
- The **zero-interactive-elements contract** — tab flow across Step 4 must be unchanged by the block's presence.
- The **screen-reader announcement** firing once on appearance (region + polite live-region), and the four points reading as a semantic list.
- The **microcopy parity** — every string from PD-833 §6 renders verbatim, including em-dashes and curly apostrophes.
- The **motion behaviour** matching the control-model confirmation line above: fade + 4px y-translate, 250ms, reduced-motion guarded.

This test is explicitly **about device and browser parity** of the **existing UX contract** as shipped under PD-831. It is **not** a redesign round — any new affordance the tester wants (richer content, dismiss button, a "Learn more" link, a second trigger on `independentLater`, a CTA to "start the release") goes into a separate **"Design feedback"** tab per §7 and maps to an existing ADR. PD-829 ADR-1 chose the inline block shape; ADR-2 chose the `releaseReady`-only trigger; ADR-4 chose declarative-only; ADR-6 chose implicit dismissal. Those are out-of-bounds here.

### The UX contract being validated

| # | Behaviour | Source |
|---|---|---|
| R1 | When `controlModel === "releaseReady"` on Step 4, the intro block renders between the confirmation line and the `CONTROL_STEP_COPY.trust` bar | `renderPermissionsStep` in `CreateProfileWizard.tsx`; ADR-1 placement contract |
| R2 | When `controlModel` is any of `managed` / `sharedLater` / `independentLater`, the block is **not** in the DOM at all — not hidden, not collapsed, not `display: none` | Conditional render (`{selectedControl === "releaseReady" && …}`); ADR-2 |
| R3 | Switching the control model to/from `releaseReady` animates the block in/out via `AnimatePresence`, keyed `release-key-intro`, with the same motion tokens as the confirmation line (fade + 4px y-translate, 250ms) | `motion.section` props; ADR-1 motion alignment |
| R4 | Block header renders: Badge `Release Key` (outline variant), `<h4>` title, one-sentence description | JSX reads `RELEASE_KEY_COPY.badge` / `.title` / `.description` |
| R5 | Exactly **four** reassurance points render, in this exact order: **AlarmClockOff → Compass → Link → Sprout** | `RELEASE_KEY_COPY.points[]` ordering; ADR-3 |
| R6 | Each point renders: 32-px circular icon badge (aria-hidden), bold `label`, body paragraph — matching `RELEASE_KEY_COPY.points[n]` | Render loop in the intro block |
| R7 | Icons come from `RELEASE_KEY_ICONS[point.iconHint]` — advisory hint string → concrete lucide component | ADR-5 icon-copy decoupling |
| R8 | Trust footer is a plain `<p>`, italic, below the grid, reading `RELEASE_KEY_COPY.trust` | JSX at the bottom of the intro block |
| R9 | The intro's trust footer is **separate** from the Control Setup trust bar below (two distinct reassurances; neither removed) | Layout contract — see Appendix B |
| R10 | The block contains **zero focusable descendants** — no buttons, no links, no disclosure toggles | ADR-4 declarative-only stance |
| R11 | Tab flow across Step 4 is unchanged by block visibility — Tab from the last control-model card lands on the first Permissions toggle regardless of whether the block is rendered | Direct consequence of R10 |
| R12 | Block wrapper is a `<motion.section>` with `role="region"`, `aria-labelledby="release-key-intro-heading"`, `aria-live="polite"` — single live-region scope, not four | ADR accessibility checklist |
| R13 | The four points render as a `<ul>` of `<li>`s (semantic list) — the 2×2 grid is CSS-only, not DOM-level | ADR accessibility checklist |
| R14 | Icons are `aria-hidden="true"` — redundant with the visible label, not a replacement | ADR accessibility checklist |
| R15 | Motion is guarded by `useReducedMotion()` — entrance / exit animations are suppressed when the OS reports reduce-motion, matching the confirmation line above | ADR accessibility checklist |
| R16 | No close / dismiss control anywhere on the block — dismissal is by selecting a different control model | ADR-6 implicit-dismiss-only |
| R17 | Block renders only on Step 4. The Review step surfaces nothing Release-Key-specific beyond the `Control model` `SummaryRow` value (`"You manage now, ready to release later"`) already owned by PD-819 / PD-821 | `renderReviewStep` has no intro-block hooks |
| R18 | Visual language matches adjacent surfaces: container `border border-border bg-muted/30`, heading `text-sm font-bold`, body `text-xs leading-relaxed text-foreground-secondary`, trust footer `text-[11px] italic` | JSX className set; ADR-1 typographic register |

### PD-829 parent AC mapping

| PD-829 AC / communication bullet | How this test validates it |
|---|---|
| "Does not happen automatically" | S4 point #1 (`AlarmClockOff` — "It never happens on its own") |
| "Intentional and controlled" | S4 point #2 (`Compass` — "You stay in charge of how and when") |
| "Protects continuity and privacy" | S4 point #3 (`Link` — "Continuity stays intact") |
| "Supports adulthood / independence transition" | S4 point #4 (`Sprout` — "Made for life's transitions") |
| "Release key concept introduced cleanly" | S1 + S4 — Badge + title + description land the concept in ≤ 20 words before any point is read |
| "Not overcomplicated" | S2 (negative trigger) + R10 (zero interactive elements) — the block is reassurance-only on one control model |

---

## 2. Device / Browser matrix

**Target coverage (P0 = must test; P1 = should test; P2 = nice-to-have):**

| Class | Device / OS | Browser | Priority |
|---|---|---|---|
| Desktop | Windows 10/11 | Chrome (latest) | **P0** |
| Desktop | Windows 10/11 | Edge (latest) | **P0** |
| Desktop | Windows 10/11 | Firefox (latest) | P1 |
| Desktop | macOS 14+ | Safari (latest) | **P0** |
| Desktop | macOS 14+ | Chrome (latest) | P1 |
| Mobile | iOS 17+ iPhone | Safari | **P0** |
| Mobile | iOS 17+ iPhone | Chrome (uses WebKit) | P1 |
| Mobile | Android 13+ | Chrome | **P0** |
| Mobile | Android 13+ | Samsung Internet | P2 |
| Tablet | iPad (iOS 17+) | Safari — **portrait + landscape** | **P0** |
| Tablet | Android tablet | Chrome | P2 |

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1/P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

> **Why iPad stays P0 for this ticket** (same rationale as PD-822): the block uses `grid-cols-1 sm:grid-cols-2`. iPad portrait sits right on the Tailwind `sm` breakpoint threshold — it is the canonical device to catch a broken 2×2 ↔ 1×4 reflow. This plan pushes harder on the iPad portrait than PD-822 did because the intro's point bodies (20–30 words each) are longer than the control-card helper copy and more prone to reflow surprises.

### Assistive-tech matrix (smoke level — see S8)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **iPad portrait at the `sm` breakpoint:** two of the four point bodies are 28–30 words (`Compass` and `Sprout`). The 2×2 grid at 768px width with a border + icon badge + body is the tightest horizontal budget in the block. Run S5 / S10 there first — if something clips, it clips here.
- **AnimatePresence on block-appear when the user picks `releaseReady` right after a different model:** the intro block and the Control Setup confirmation line are two separate AnimatePresence trees stacked vertically. On iOS Safari, two AnimatePresence entrances firing in the same frame have historically stuttered. Run S3 with fast clicks between `managed` → `releaseReady` → `managed` → `releaseReady` and watch for dropped entrances, duplicated blocks, or orphan DOM nodes.
- **TalkBack live-region announcement on block appearance:** the block is wrapped with `aria-live="polite"`. TalkBack is known to de-dupe live-region announcements aggressively when the region re-appears after being removed from the DOM. Verify S8 gives a fresh announcement on the second and third select-of-`releaseReady` within the same page session.
- **VoiceOver reading the combined block on iOS:** the block is a single `role="region"` with a list inside it. Verify VO enters the region, reads the heading, reads the description, then navigates *into* the list (requiring the user to advance) — vs. flattening the list into the region-level read. If the whole region is read in one breath including all four points, that's Severity Medium — user can't stop mid-read.
- **Em-dashes and apostrophes across font contexts:** the block uses **seven em-dashes** (`—`, U+2014) and **multiple curly apostrophes** (`'`, U+2019). Verify across Helvetica on iOS, Roboto on Android, system-ui on desktop. Substitution to `--` or straight `'` is Severity High — violates R18 and PD-833 microcopy parity.
- **Tab-flow invariance (R11):** pick `releaseReady`, tab from the last card. Does focus skip past the intro block and land on the first Permissions toggle? Now pick `managed`, tab from the last card. Does focus land on the *same* Permissions toggle? It must. Any difference is Severity High — a focus-flow bug was introduced by block visibility, violating R10 / R11.
- **Dark mode and `bg-muted/30`:** the block's container tint over a dark background might not read as "grouped" visually. Verify the block still reads as a distinct region (≥ 3:1 contrast on border colour) without colour-only signalling.
- **Badge `outline` variant consistency:** the root README reserves `outline` for *"Release key, neutral status"*. Verify the Badge renders with the outline treatment, not the default tinted background — if a default-variant chip appears, somebody passed `variant="default"` somewhere.
- **Re-rendering order on control-model fast switching:** if a tester clicks `releaseReady` → `independentLater` → `releaseReady` in <1 second, the block should exit and re-enter cleanly. Orphan DOM nodes or two stacked blocks are Severity High.
- **Screen-reader navigation between the block's trust footer and the section-level trust bar (R9):** both are static reassurance copy, but they say different things and sit in different DOM contexts. Verify AT users can distinguish them — the block's footer is inside the region, the section trust bar is outside.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get.
- URL: `/family-vault` → click "Add profile" → start at Step 1. Because R1 / R2 test trigger semantics, **do not** fast-forward past Steps 1–3 — the `controlModel` pre-fill depends on relationship selection at Step 1.
- Pre-seed Step 2 (details) and Step 3 (Health) with the minimum needed to reach Step 4:
  - Step 2: first name = `Test`
  - Step 3: skip via the "Skip for now" button (PD-806 / PD-813).

### Tester kit

- Printed or on-laptop copy of this plan + the PD-833 microcopy doc (Appendix A below is derived from PD-833 §6).
- One findings spreadsheet per session — columns in §6.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- A fixed test matrix of **(relationship × control-model action)** to make S1 / S2 / S3 deterministic:

| Relationship | Step-4 default (from `DEFAULT_CONTROL_MODEL`) | Click to trigger block | Click to hide block |
|---|---|---|---|
| Myself (`self`) | `managed` — block hidden | `releaseReady` (card 4) | `managed` (card 1) |
| Child | `independentLater` — block hidden | `releaseReady` (card 4) | `independentLater` (card 3) |
| Parent | `managed` — block hidden | `releaseReady` (card 4) | `sharedLater` (card 2) |
| Spouse | `managed` — block hidden | `releaseReady` (card 4) | `managed` (card 1) |
| Dependent | `managed` — block hidden | `releaseReady` (card 4) | `independentLater` (card 3) |
| Other | `managed` — block hidden | `releaseReady` (card 4) | `sharedLater` (card 2) |

> **Note:** no relationship defaults to `releaseReady`. The block is never visible on initial Step-4 paint — first interaction required to trigger it. This is important for S1 / S2 — the "appear" test is always a deliberate click, never a pre-fill side-effect.

### Accessibility inspector setup

- **Chrome DevTools → Accessibility pane:** use to verify `role="region"`, `aria-labelledby`, `aria-live="polite"`, `aria-hidden="true"` on icons, and list semantics (`role="list"` on the `<ul>`, `role="listitem"` on each `<li>`).
- **Safari Web Inspector → Audit:** use on iOS simulator / macOS to sanity-check the accessibility tree shape.
- **NVDA speech viewer:** enable to read announcements without listening — useful for diffing announcement text between control-model switches.

---

## 4. Test scenarios

All scenarios begin with the wizard open on Step 1 unless stated otherwise. Each scenario lists the **must-hold** checks and an **observation prompt** for the tester.

### S1 — Block renders when `releaseReady` is selected (R1, R3, R4, R5, R6, R7, R8)

1. Pick `Parent` on Step 1 (block will be hidden on Step-4 entry because default is `managed`). Advance through Step 2 (first name `Test`) and Step 3 (Skip). Land on Step 4.
2. Confirm the intro block is **not** rendered on entry (the default is `managed`).
3. Click the `Hold it ready for them` (`releaseReady`) card.

**Must hold:**
- The intro block animates in below the Control Setup confirmation line and above the `CONTROL_STEP_COPY.trust` bar (R1).
- A `Badge` chip reading **`Release Key`** appears at the top-left of the block, using the `outline` variant.
- An `<h4>` reading **`What's a Release Key?`** follows the badge (R4).
- A one-sentence description reads: **`A Release Key is how a profile you manage becomes one they run — quietly, intentionally, and only when you decide.`** (R4, full string in Appendix A).
- Four point cards render in a grid (2×2 on ≥sm, 1×4 on phone), in this exact order (R5):
  1. `AlarmClockOff` icon + **`It never happens on its own`**
  2. `Compass` icon + **`You stay in charge of how and when`**
  3. `Link` icon + **`Continuity stays intact`**
  4. `Sprout` icon + **`Made for life's transitions`**
- Each point shows the exact body copy from Appendix A (R6).
- Italic trust footer below the grid reads: **`Nothing here locks you in. Until the Release Key is used, you can change your mind, adjust the plan, or walk away — the profile stays right where it is, with you.`** (R8).
- The pre-existing `CONTROL_STEP_COPY.trust` bar is still present below the block, with the Shield icon and its own distinct copy (R9).
- The Permissions section (`<h3>` `Permissions` + four toggle switches) renders below the trust bar, unchanged by the block's presence.

### S2 — Block does NOT render for other control models (R2) — **negative test, same weight as S1**

For each of the three non-triggering control models, repeat:

1. Land on Step 4 (any relationship). Click the target non-triggering card — `managed`, `sharedLater`, or `independentLater`.
2. Observe the area between the confirmation line and the trust bar.

**Must hold:**
- **No intro block in the DOM.** Open DevTools → Elements panel. Search for `release-key-intro-heading`. Zero matches. This matters because `display: none` or `visibility: hidden` would still show in DevTools — we want conditional render, not hide.
- No residual DOM nodes from a previous `releaseReady` selection (the AnimatePresence exit must complete; no orphan `<section>` children left behind).
- Control Setup confirmation line and `CONTROL_STEP_COPY.trust` bar are flush against each other — no phantom gap where the block would have been.

Run this for **all three** non-triggering models. Severity High if the block appears on any of them. Severity High if the block persists in the DOM (even invisibly) after switching away from `releaseReady`.

### S3 — Block animates in/out on model switch (R3)

1. Land on Step 4 (any relationship).
2. Click `releaseReady` → `managed` → `releaseReady` → `sharedLater` → `releaseReady` → `independentLater`. One second per click, no more.
3. Watch the intro block on each click.

**Must hold:**
- On each arrival at `releaseReady`, the block fades in + y-translates 4px over ~250ms (same motion tokens as the confirmation line above).
- On each departure from `releaseReady`, the block fades out + y-translates over the same duration.
- No visual flash, no double-rendered block, no orphan node in the DOM after exit (inspect after each click).
- iOS Safari specifically: no jank on the step-footer area during the sequence (this is the platform most likely to glitch on stacked AnimatePresence trees).
- The Control Setup confirmation line animates *independently* — both trees fire their own entrance; neither blocks the other.

### S4 — Point order and content match PD-829 AC order (R5, R6) — **anti-drift test**

1. Land on Step 4. Select `releaseReady`.
2. For each of the four points, read the icon (visually), label, and body.
3. Cross-check against the PD-829 AC "UI Should Communicate" list:

**Must hold (strict ordering — this is the load-bearing test):**

| Point index | Expected icon | Expected label | PD-829 AC bullet it satisfies |
|---|---|---|---|
| 1 | `AlarmClockOff` | `It never happens on its own` | "does not happen automatically" |
| 2 | `Compass` | `You stay in charge of how and when` | "intentional and controlled" |
| 3 | `Link` | `Continuity stays intact` | "protects continuity and privacy" |
| 4 | `Sprout` | `Made for life's transitions` | "supports adulthood / independence transition" |

- Any swap, reorder, or substitution is Severity High — PD-833 §1 declares this order load-bearing and PD-829 ADR-3 pins the rationale.

### S5 — Grid reflow across breakpoints (R18)

On each P0 device, with `releaseReady` selected, verify the grid behaviour at each viewport-class edge:

| Viewport | Expected grid | Verify |
|---|---|---|
| Narrow iPhone (~360px) | 1 column, 4 rows | No horizontal scroll, no icon+text overlap, point cards full-width |
| Wide iPhone (~428px) | 1 column, 4 rows | Same as above — `sm` breakpoint is 640px, so phone stays 1×4 throughout |
| iPad portrait (768px) | 2 columns, 2 rows | Two cards per row, four total, no helper-body clipping on the right edge |
| iPad landscape (1024px) | 2 columns, 2 rows | Same 2×2, generous horizontal space, no oddly-wide cards |
| Desktop (1280px+) | 2 columns, 2 rows | 2×2, block width constrained by Step 4's container width |

**Must hold:**
- At every size, point-card heights within a row are equal (tallest body's height dictates the row — so `Compass` and `Sprout`, being the longest, set the row heights).
- At no size is a card's body clipped, ellipsized, or visually truncated.
- Icon badge (32×32 px circle) stays top-aligned in each card, never vertically-centred on tall bodies.
- Trust footer sits directly under the grid, not floating in a gap.

### S6 — Icons render from `RELEASE_KEY_ICONS` (R7) — icon-copy decoupling probe

1. Land on Step 4. Select `releaseReady`.
2. Inspect each of the four icons visually.
3. Cross-reference against the PD-833 §6.2 "Icon" column.

**Must hold:**
- Point 1 icon is `AlarmClockOff` (crossed-out alarm clock — literal "no alarm").
- Point 2 icon is `Compass` (4-direction compass rose).
- Point 3 icon is `Link` (two interlocking links).
- Point 4 icon is `Sprout` (two leaves growing upward).
- Each icon is rendered via `<svg>` (inspect via DevTools), not a font-icon / emoji / img tag.
- Each icon is 16 × 16 px inside a 32 × 32 px circular `bg-primary/10 text-primary` badge.

**Observation prompt:** do the icon pairings feel right? The PD-829 ADR's icon table is explicit that visual-designer review of these pairings is an **open deferred decision**. Tester disagreement here is Design feedback, not a bug (see §7 / don't-re-litigate table).

### S7 — Tab flow is unchanged by block visibility (R10, R11) — **load-bearing invariance test**

1. Land on Step 4 (any relationship). Select any non-triggering control model first (e.g. `managed`). Do not tab yet.
2. Click focus onto the last control-model card (`releaseReady` card, *without selecting it* — focus without click-select via keyboard arrows after initial mouse focus on card 1, or by tabbing in).
3. Press Tab. Note where focus lands (expected: first Permissions toggle).
4. Now select `releaseReady`. The block appears.
5. Repeat step 2 (focus the last control-model card).
6. Press Tab. Note where focus lands.

**Must hold:**
- In both runs (block hidden + block visible), Tab from the last control-model card lands on the **same** element: the first Permissions toggle.
- Tab does **not** visit the intro block. No focusable descendant exists inside it (no button, no link).
- Inspect the block via DevTools → Elements. No `<button>`, `<a>`, `<input>`, or `tabindex="0"` inside the block.

Severity High on any deviation. Adding a focusable descendant inside the block is a silent regression of ADR-4.

### S8 — Screen reader announces the block on appearance (R12, R13, R14)

For each P0 screen reader (NVDA, VoiceOver desktop, VoiceOver iOS, TalkBack):

1. Land on Step 4. Select a non-triggering control model first (`managed`).
2. Enable screen reader. Navigate to the Control Setup confirmation line (so the block's entry will produce a fresh live-region announcement, not a first-paint announcement).
3. Select `releaseReady`.

**Must hold (announcements, order may vary by AT):**
- The block is announced as a region (e.g. `region, What's a Release Key?`) — via `role="region"` + `aria-labelledby="release-key-intro-heading"`.
- The announcement is **once**, not four times — `aria-live="polite"` lives on the region wrapper only, not per point (R12). Four simultaneous announcements = Severity High.
- Navigating into the region, the heading is read as `What's a Release Key?, heading level 4`.
- The description reads as a paragraph.
- The four points are announced as a **list of 4 items** (R13) — AT should say `list, 4 items` when entering the `<ul>`, then walk each `<li>` with `1 of 4` / `2 of 4` / etc.
- Icons are **not** read (R14) — `aria-hidden="true"` suppresses them; only the label + body text should be announced for each point.
- The trust footer is read as a plain paragraph (not a live region — it's static content within the live region that's already announced).
- Navigating out of the region, the next element announced is the `CONTROL_STEP_COPY.trust` bar's shared `TrustMessage` component (R9 separation confirmed).

**Severity High findings on this scenario:**
- Icons are read aloud (`aria-hidden` dropped somewhere).
- Four simultaneous announcements on entry (`aria-live` applied per point).
- List semantics lost — points announced as four disconnected paragraphs instead of a 4-item list.
- TalkBack fails to announce the block on the 2nd or 3rd select-of-`releaseReady` in the same session (live-region de-dupe).
- VoiceOver flattens the region into a single breath including all four points — user can't stop mid-read.

### S9 — Reduced motion (R15)

1. Turn on the OS-level "reduce motion" setting.
2. Land on Step 4. Select `releaseReady`.

**Must hold:**
- The block **appears instantly** — no fade, no y-translate.
- Selecting a non-triggering model causes the block to **disappear instantly** — no fade-out animation.
- The Control Setup confirmation line above also honours reduced motion (it does already — PD-823 shipped that; this step is also a regression guard).
- No layout shift beyond the pure state change.

### S10 — Microcopy parity end-to-end (R4, R6, R8)

On every P0 device, with the actual rendered UI, confirm all the strings in **Appendix A** render **exactly** as listed.

**Must hold:**
- All strings render verbatim (no truncation, no ellipsis on mobile, no character substitution).
- **Em-dashes (`—`, U+2014) render as a single character in every font context** — Helvetica on iOS, Roboto on Android, system-ui on desktop. Seven em-dashes appear in the block total (Appendix A §A.4 has the count).
- **Curly apostrophes (`'`, U+2019) render as curly, not straight** — appears in `"it's"`, `"life's"`, `"can't"`, etc.
- No "Release Key" with a non-standard capitalisation ("release key" in lowercase in body copy is intentional when used as a noun phrase; the uppercase "Release Key" as a proper noun is intentional in the badge, title, and trust footer — see Appendix A).
- No age-hardcodes (`"18"`, `"21"`, `"when they turn …"`) — PD-833 §5 anti-patterns.

Severity High on any string-level drift. The microcopy constant is the source of truth; the UI must match.

### S11 — Review step does not surface the intro (R17) — **negative test**

1. Land on Step 4. Select `releaseReady`.
2. Advance to Step 5 (Review).

**Must hold:**
- The intro block does **not** appear on the Review step.
- The `Control model` `SummaryRow` shows value `You manage now, ready to release later` — the PD-821 `reviewLabel` for `releaseReady`, unchanged.
- No Badge, no `Release Key` chip, no 4-point grid anywhere on the Review step.

The intro is Step-4-only (R17). Any leakage onto Review is Severity High — it would duplicate the concept at the wrong moment.

### S12 — Leaving and re-entering Step 4 preserves the visibility

1. Pick `Parent` on Step 1. Advance to Step 4.
2. Select `releaseReady` on Step 4. Confirm the block appears.
3. Click **Back** to Step 3, then **Back** to Step 2, then **Back** to Step 1.
4. Click `Parent` again (the same relationship — per PD-819 ADR-3, this preserves the deliberate Step-4 change).
5. Advance back to Step 4.

**Must hold:**
- On Step-4 re-entry, `releaseReady` is still selected.
- The intro block is rendered on Step-4 re-entry (no "requires another click" state).
- The block's AnimatePresence doesn't re-fire an entrance animation — the block was already the selected-option block when we left; it should simply be present.

**Observation prompt:** does the block feel unnecessarily repetitive on re-entry? ADR-6 chose no dismissal for simplicity reasons. If *consistent* tester feedback says the block feels repetitive after 3+ re-entries in a session, log as Design feedback — reversing ADR-6 needs product input.

### S13 — Co-existence with control-setup confirmation line and trust bar (R9)

1. Land on Step 4. Select `releaseReady`.
2. Read the section top-to-bottom.

**Must hold:**
- The order is: `<h3>` "How will this profile be managed?" → description → 4 control-model cards → confirmation line (italic, small) → **intro block** → `CONTROL_STEP_COPY.trust` bar (shared `TrustMessage` with Shield icon) → `<h3>` "Permissions" → toggle switches.
- The intro's **trust footer** (inside the block, italic small) and the Control Setup's **trust bar** (outside the block, shared `TrustMessage`) are **two separate reassurances**, saying different things. Neither has been removed or replaced.
- No visual collision — the block's bottom margin separates it from the trust bar below.
- Screen-reader users reading sequentially hear both reassurances — the block's footer first (inside the region), then the section trust bar (outside the region).

### S14 — No close / dismiss button anywhere on the block (R16) — **negative test**

1. Land on Step 4. Select `releaseReady`.
2. Inspect the block visually and via DevTools.

**Must hold:**
- No `×` / close button in the top-right of the block.
- No `Dismiss`, `Got it`, `Hide`, or `Don't show again` control.
- No keyboard Escape handler that hides the block (try pressing Escape — the block stays).
- Dismissal path is only via selecting a different control model — confirmed by S2.

### S15 — No Skip button on Step 4 (C19 from PD-822) — **regression guard**

Same as PD-822 S15. Re-run once per session to confirm PD-834's implementation didn't accidentally flip Step 4 into the `SKIPPABLE_STEP_INDICES` set:

1. Land on Step 4. Select `releaseReady` (block visible).
2. Inspect the wizard footer.

**Must hold:**
- No Skip button anywhere in the footer.
- `SKIPPABLE_STEP_INDICES` still contains only `[2]`.

---

## 5. Visual / consistency checks

Performed once per browser / device class, not per scenario. For each P0 row in the matrix, record:

| Check | Expected |
|---|---|
| Block container | `border border-border bg-muted/30`, `rounded-xl`, `p-md` — visibly grouped but visually *quieter* than the selected card above (which uses `border-primary bg-primary/5 shadow-sm`) |
| Badge chip | `variant="outline"` — transparent background with a border, text `Release Key` |
| Heading typography | `<h4>` at `text-sm font-bold text-foreground` |
| Description typography | `text-xs leading-relaxed text-foreground-secondary` |
| Point icon badge | 32 × 32 px circle, `bg-primary/10 text-primary`, icon 16 px inside, `aria-hidden="true"` |
| Point container | `flex gap-sm rounded-lg border border-border/60 bg-background p-sm` — lighter background than the outer block to read as nested |
| Point label | `text-xs font-bold text-foreground` |
| Point body | `text-[11px] leading-relaxed text-foreground-secondary` |
| Trust footer | `text-[11px] italic leading-relaxed text-foreground-secondary`, directly below the grid, no extra separator |
| Entrance motion | Fade + 4px y-translate, 250ms, guarded by `useReducedMotion()` — identical tokens to the confirmation line above |
| Hover / focus states on the block | None — zero interactive elements (R10); no hover tint on any part of the block |
| Dark mode (if supported) | Block still reads as grouped; contrast on border colour ≥ 3:1 against page background; text still meets ≥ 4.5:1 contrast |
| iPad portrait 2×2 grid | Two cards per row, four total, no body clipping on the right edge of the right-hand cards |
| iPhone 1×4 stack | Four cards stacked, each full-width, consistent height within ±4 px |
| Badge variant consistency | `outline` variant, not `default` — cross-check against the root README's reserved-variant table |
| RTL safety | Out of scope unless RTL exists — defer to a follow-up if/when localised |

---

## 6. Finding log format

One row per finding. Keep issues atomic — one row per bug.

| Column | Example |
|---|---|
| Date | 2026-04-19 |
| Tester | J. Buso |
| Device / OS | iPad (iOS 17.3), portrait |
| Browser / AT | Safari |
| Scenario | S5 (Grid reflow at breakpoints) |
| Step to reproduce | 1. Pick Parent on Step 1. 2. Skip through to Step 4. 3. Click `releaseReady` card. 4. Observe `Sprout` point's body. |
| Expected | Full body renders without clipping on the right edge. |
| Actual | The last 4–5 words of the `Sprout` point's body wrap onto a 5th line that overflows the card's `p-sm` bottom padding. |
| Severity | **High** (fails R6 / R18 — point body must render fully) |
| Screenshot / video | `pd-834/ipad-portrait-s5-sprout-overflow.png` |
| Suspected cause | `p-sm` is tight for the longest body at 768px width; the `gap-sm` between icon badge and text leaves less horizontal budget than `CONTROL_STEP_COPY`'s `p-md` card padding. |
| Contract item | R6, R18 |

**Severity rubric:**

| Severity | Definition | Example |
|---|---|---|
| **Blocker** | A must-hold check fails in a way that makes the Release Key intro unusable or actively misleading on a P0 platform. | Block renders for `managed` (wrong trigger); or all four points read as a single blob by VoiceOver with no structure; or microcopy is fundamentally wrong (e.g. `Release Key` swapped with `Handover Key`). |
| **High** | A must-hold check fails but a workaround exists. | Point body clips on iPad portrait; TalkBack de-dupes the 2nd block-appearance announcement; one em-dash renders as `--` on Android Chrome; tab lands inside the block on one browser. |
| **Medium** | Visual / consistency drift, or a discoverability concern that could be remediated by copy or hierarchy tweaks. | Tester consistently skims past the block after picking `releaseReady` (comprehension concern — AC "cleanly introduced" question); block's bottom margin visually too close to the trust bar. |
| **Low** | Cosmetic nitpick not covered by the contract. | 1 px gap difference between point cards on Firefox; icon stroke weight slightly thinner on one OS's lucide-react render. |

---

## 7. Synthesis & decision rules

After all sessions, the tester fills in a matrix with one row per scenario × one column per P0 device. Then:

- **All P0 cells green → PD-834 passes.** Close with the matrix attached.
- **Any P0 cell red on a Blocker finding → block ship.** Open a bug ticket, block ship-candidate tag.
- **Any P0 cell red on a High finding → decide per finding.** Default: fix before ship unless workaround is obvious and documented.
- **P1 / P2 reds → file tickets, continue.** Note in the ADR change log which platforms have known cosmetic drift.

Any finding the tester believes is a **design question rather than a bug** (e.g. "the block feels too long", "should there be a Learn more link?", "should `independentLater` also show this?") goes into a separate **"Design feedback"** tab, not the bug log. Those become candidates for a follow-up design spike, **not** PD-834 fixes.

### Findings that map cleanly to existing ADRs (do not re-litigate)

| Finding shape | Where it's already addressed |
|---|---|
| "Should the block be a modal / drawer / tooltip instead of inline?" | PD-829 ADR-1 (rejected — tooltip fails on touch, modal adds ceremony the AC rejects). Design feedback only. |
| "Should the block also show for `independentLater`?" | PD-829 ADR-2 (`independentLater` users ask "when", `releaseReady` users ask "what" — different copy jobs). Design feedback only if *consistent* tester demand. Deferred post-ship research listed in ADR. |
| "Should the block always be visible on Step 4 (regardless of model)?" | PD-829 ADR-2 (punishes 5-of-6 default-to-`managed` relationships with a concept they didn't ask about). Not a bug. |
| "Should we add a Learn more link / docs page out-link?" | PD-829 ADR-1 + PD-833 §5 anti-patterns (fails *"not overcomplicated"*; no docs surface exists). Not a bug. |
| "Should the block have a Start release / Schedule handover CTA?" | PD-829 ADR-4 (declarative-only v1; extends PD-819 ADR-6 — mechanism is a deferred multi-ticket build). Not a bug. |
| "Should we add a *Coming soon* / *Available in v2* placeholder?" | PD-829 ADR-4 (*"leaks roadmap into UI"*). Not a bug. |
| "Should the block have a close / Don't show again button?" | PD-829 ADR-6 (implicit-dismiss only; no new dismissal state). Not a bug. |
| "Should the block persist on Step 5 (Review)?" | R17 / PD-833 §4 placement contract (intro is for the choice moment; Review shows the outcome). Not a bug. |
| "Should the point order be rearranged (e.g. transition first for hope-forward tone)?" | PD-829 ADR-3 (order is load-bearing — 1:1 with PD-829 AC bullets, fear→control→continuity→purpose). Design feedback only. |
| "Should we merge points 1 and 2 ('auto' + 'intentional') into one?" | PD-829 ADR-3 (merging would hide the #1 user fear inside a narrative — evaluated and rejected). Not a bug. |
| "Icons don't feel right — Compass / Sprout are arbitrary." | PD-829 ADR-5 deferred decisions + PD-833 §4.2 (icon review is an open deferred design decision; one-line swap via `RELEASE_KEY_ICONS`). Log as Design feedback — *welcomed*, not a bug. |
| "The word *release* feels loaded." | PD-833 §5 tone rules (*release* is intentionally kept as the verb; *transfer ownership* and *account takeover* were rejected as legalese). Design feedback only. |
| "Why is the intro's trust footer duplicated by the Control Setup trust bar below?" | R9 / PD-833 §2 surface-shape decision (two distinct reassurances — block-level speaks to Release Key specifically; section-level speaks to the whole control decision). Not a bug. |

---

## 8. Out of scope

- Performance testing (the block is four list items + a heading; no perf concern).
- Full WCAG 2.2 audit (smoke test in S8 only).
- Network / offline behaviour (the block is purely client-side static copy).
- Backend validation (no backend interaction; no persistence for `controlModel` yet).
- Hardware Back button on Android / browser Back gestures (pre-existing wizard behaviour; not changed by PD-831).
- Localisation / RTL (not yet adopted in the app; em-dash and curly-apostrophe rendering is tested under current en-only assumptions).
- Visual redesign of the block's container, point-card shape, or icon pairings — PD-834 tests the shipped design, not alternatives. Icon review is an open deferred decision in the ADR but is not in PD-834's scope.
- Telemetry / analytics on how long users read the block or whether they change away from `releaseReady` after reading (deferred per ADR).
- The release **mechanism** itself — PD-829 is only the intro; the mechanism is a future multi-ticket build.
- Dashboard-side Release Key reminders — out of scope; tracked as a deferred decision in the ADR.

---

## 9. Infrastructure note

Automating these scenarios (Playwright, WebdriverIO, etc.) is **not** in scope for PD-834. The repo has no frontend test framework today, and the deferred-infrastructure ticket noted in `pd-706-health-basics-design.md` owns that work. When it lands:

- **S1, S2 (negative trigger per non-triggering model — loopable), S3 (motion entrance/exit), S4 (point order), S7 (tab-flow invariance — critical to automate; tests zero interactive descendants), S11 (Review negative test), S12 (leave-and-return), S14 (no close button — DOM assertion), S15 (no Skip button — DOM assertion)** translate directly to Playwright scripts. S2 and S7 are especially good automation candidates — they are pure structural invariants that are easy to regress silently.
- **S5 (grid reflow at breakpoints — visual), S6 (icon identity — visual), S8 (screen-reader announcements), S9 (reduced motion — OS setting), S10 (microcopy parity — font / em-dash rendering), S13 (co-existence — visual sequencing)** stay **manual** — they need real viewports, real OS settings, real assistive tech, or a human's first-impression judgement.

So even once automation exists, this plan's "manual-only" scenarios remain the canonical cross-device test checklist. Keep this document living.

---

## 10. Appendix A — Microcopy under test

Exact strings the tester should see on screen (from `RELEASE_KEY_COPY` at time of writing — if these have changed, re-run the plan against the new copy). Mirrors [`docs/usability/pd-833-release-key-intro-copy.md`](../usability/pd-833-release-key-intro-copy.md) §6.

### §A.1 — Block header

- **Badge (outline variant):** `Release Key`
- **Title (`<h4>`):** `What's a Release Key?`
- **Description:** `A Release Key is how a profile you manage becomes one they run — quietly, intentionally, and only when you decide.`

### §A.2 — Four reassurance points (order is load-bearing)

| # | Icon (lucide) | `iconHint` string | Label | Body |
|---|---|---|---|---|
| 1 | `AlarmClockOff` | `"AlarmClockOff"` | `It never happens on its own` | `A Release Key won't fire automatically — no timers, no birthday triggers, no surprises. You start it when the time feels right.` |
| 2 | `Compass` | `"Compass"` | `You stay in charge of how and when` | `Every step is yours to approve, and you can pause or back out at any point. The handover happens the way you want, not the way a system assumes.` |
| 3 | `Link` (imported as `LinkIcon`) | `"Link"` | `Continuity stays intact` | `Records, history, and privacy settings move over cleanly. The profile stays whole — nothing is wiped, reshuffled, or lost.` |
| 4 | `Sprout` | `"Sprout"` | `Made for life's transitions` | `Built for real-life handovers — a child reaching adulthood, a dependent returning to self-management, or any moment when care moves to the person it belongs to.` |

(Note: the `iconHint` string is *advisory* — the concrete component binding lives in `RELEASE_KEY_ICONS`. Testers should verify the **rendered icon**, not the string.)

### §A.3 — Trust footer

`Nothing here locks you in. Until the Release Key is used, you can change your mind, adjust the plan, or walk away — the profile stays right where it is, with you.`

### §A.4 — Character-level sanity checks

- **Em-dashes (`—`, U+2014):** 7 total in the block. Distribution:
  - Description: 1
  - Point 1 body: 1
  - Point 2 body: 1
  - Point 3 body: 1
  - Point 4 body: 1 (plus 1 comma-separated list that *might* read like a dash but isn't)
  - Trust footer: 1
- **Curly apostrophes (`'`, U+2019):** appear in `"What's"`, `"won't"`, `"life's"`, `"yours"` (possessive-s), etc. Verify none render as straight `'` (U+0027).
- **Smart double quotes:** none in this block (intentional — no quoted phrases).
- **No hyphens substituting for em-dashes (`--`):** not present; if any tester sees `--` in the rendered UI, that's a Severity High character-substitution bug.
- **No ASCII ellipsis (`...`):** not present; if any tester sees `...` it's either a truncation or a substitution.

### §A.5 — Trigger rule

- Block appears **only** when `controlModel === "releaseReady"`.
- Block does **not** appear when `controlModel` is `managed`, `sharedLater`, `independentLater`, or `null`.

### §A.6 — Block context (surrounding strings)

For orientation — these strings live *above/below* the block and are **not** part of PD-834's parity check (they belong to PD-822 / PD-806), but the tester should verify they still render to confirm no collateral regression:

- Control Setup `<h3>`: `How will this profile be managed?`
- `releaseReady` card label: `Hold it ready for them`
- `releaseReady` confirmation line (appears above the intro block when `releaseReady` selected): `Perfect — we'll keep this profile ready to hand off whenever you need.`
- Control Setup trust bar (appears below the intro block, always visible): `Every option is adjustable — nothing you choose here locks you in. You can bring others in, hand things over, or take them back whenever the moment's right.`
- Permissions section `<h3>` (further below): `Permissions`

---

## 11. Appendix B — Layout order on Step 4 with `releaseReady` selected

Tested in S1 and S13 — reproduced here for quick reference:

```
Step 4 body (top → bottom)
├── <h3>How will this profile be managed?</h3>
├── Control Setup description paragraph
├── 4-card radiogroup (managed / sharedLater / independentLater / releaseReady) — grid
├── Selected-card confirmation line (italic, polite live region)       ← from PD-822
├── ▓▓▓ Release Key intro block (PD-834) ▓▓▓
│   ├── Badge "Release Key" (outline variant)
│   ├── <h4>What's a Release Key?</h4>
│   ├── Description
│   ├── <ul> of 4 points (2×2 grid on ≥sm)
│   │   ├── AlarmClockOff · It never happens on its own
│   │   ├── Compass · You stay in charge of how and when
│   │   ├── Link · Continuity stays intact
│   │   └── Sprout · Made for life's transitions
│   └── Trust footer (italic)
├── Control Setup trust bar (shared TrustMessage w/ Shield icon)       ← from PD-822
├── <h3 id="permissions-heading">Permissions</h3>
└── 4 permission toggles (view / share / emergency / notify)
```

When a non-triggering model is selected, the block (▓▓▓ … ▓▓▓) is removed from the DOM entirely. Everything above and below remains.

---

## 12. Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-17 | PD-834 | Plan authored (agent handoff to human tester). Completes the PD-829 subtask set. |
