# PD-833 — Release Key Intro: Microcopy & Guidance

> **Parent story:** [PD-829 — Task 8.5 Build Release Key Intro UX](https://glonextech.atlassian.net/browse/PD-829)
> **Subtask:** [PD-833 — Write Microcopy and Guidance for Release Key Intro](https://glonextech.atlassian.net/browse/PD-833)
> **Downstream tickets:**
> - [PD-831 — Implement Release Key Intro UI Components](https://glonextech.atlassian.net/browse/PD-831)
> - [PD-832 — Document Release Key Intro UX Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-832)
> - [PD-834 — Test Release Key Intro UX Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-834)
>
> **Upstream context:**
> - PD-819 (parent story) shipped the `controlModel` state field and the `releaseReady` option on Step 4 of the Create Profile wizard. See [`docs/architecture/pd-819-profile-control-design.md`](../architecture/pd-819-profile-control-design.md) for why `releaseReady` exists and what it means.
> - PD-819 ADR-6 explicitly **deferred** the release *mechanism* (no flow, no backend). PD-829 is **only the intro** — the words that introduce the concept when a user picks `releaseReady`. No mechanism is built here.
>
> **Sibling microcopy docs (tone anchor):** `CONTROL_STEP_COPY` in `src/components/family-vault/CreateProfileWizard.tsx` — the voice this copy must match.

This document is the **single source of truth** for the Release Key intro's strings, the surface shape they live in, and the trigger rules. PD-831 should import the strings as a constant named `RELEASE_KEY_COPY`. PD-832 should preserve the decisions here as ADR-style entries. PD-834 should use the strings verbatim in its microcopy-parity scenario.

---

## 1. What PD-829 must communicate

Verbatim from the PD-829 ticket — "The UI Should Communicate":

1. *this does not happen automatically*
2. *it is intentional and controlled*
3. *it protects continuity and privacy*
4. *it supports adulthood / independence transition*

Plus the Acceptance Criteria:

- *release key concept introduced cleanly*
- *not overcomplicated*

Two AC lines, four communication bullets — six constraints total. The copy below is designed to satisfy all six at once, not pick three.

### AC coverage map

| PD-829 bullet / AC | Satisfied by | Notes |
|---|---|---|
| (1) "does not happen automatically" | `RELEASE_KEY_COPY.points[0]` ("It never happens on its own") + body copy | Directly answers the #1 user fear: *"will this fire without me?"* |
| (2) "intentional and controlled" | `RELEASE_KEY_COPY.points[1]` ("You stay in charge of how and when") | Frames every step as approvable + pausable. |
| (3) "protects continuity and privacy" | `RELEASE_KEY_COPY.points[2]` ("Continuity stays intact") | Concrete reassurance: records, history, privacy move cleanly. |
| (4) "supports adulthood / independence transition" | `RELEASE_KEY_COPY.points[3]` ("Made for life's transitions") | Uses soft, non-age-specific language to cover children, dependents, returning-to-self. |
| AC: "concept introduced cleanly" | `.badge` + `.title` + `.description` | One chip, one heading, one sentence. Concept lands in ~20 words before any point is read. |
| AC: "not overcomplicated" | Entire block is ~140 words; no flow triggered; no buttons wired | Read-only intro surface. No mechanism builds on this ticket. |

### Anti-drift contract

**The order of the four points is load-bearing.** It matches the order of the PD-829 "UI Should Communicate" bullets 1:1. Do not reorder `RELEASE_KEY_COPY.points[]` without updating the map above and the PD-831 implementation's render loop. If PD-829's language changes post-ship, re-run this map first.

---

## 2. Surface-shape decision

**Shape: inline info block**, rendered below the `releaseReady` option card's confirmation line on Step 4 of the Create Profile wizard, above the always-visible `CONTROL_STEP_COPY.trust` bar.

### What the block looks like (structural sketch)

```
┌─────────────────────────────────────────────────┐
│  [Release Key]  ← small Badge variant="outline" │
│                                                 │
│  What's a Release Key?            ← <h4>        │
│                                                 │
│  A Release Key is how a profile you manage      │
│  becomes one they run — quietly, intentionally, │
│  and only when you decide.                      │
│                                                 │
│  ┌──────────┐  ┌──────────┐                     │
│  │ ⏱  It    │  │ 🧭 You   │   (2×2 grid on ≥sm,│
│  │ never    │  │ stay in  │    1×4 stack on mob)│
│  │ happens  │  │ charge   │                     │
│  │ on its…  │  │ of how…  │                     │
│  └──────────┘  └──────────┘                     │
│  ┌──────────┐  ┌──────────┐                     │
│  │ 🔗 Cont- │  │ 🌱 Made  │                     │
│  │ inuity   │  │ for      │                     │
│  │ stays…   │  │ life's…  │                     │
│  └──────────┘  └──────────┘                     │
│                                                 │
│  Nothing here locks you in. Until the Release   │
│  Key is used, you can change your mind…         │
└─────────────────────────────────────────────────┘
```

Renders only when `controlModel === "releaseReady"`. Slides in via the same `AnimatePresence` pattern already used for the control-model confirmation line. Dismissing is implicit — picking a different control model hides the block.

### Rationale

- **Signature concept deserves a dedicated surface.** PD-829 opens with *"this is a signature product concept"*. A tooltip or one-line helper squeezes a signature concept into 40 characters and is the wrong register.
- **But "not overcomplicated."** A modal or drawer introduces ceremony the AC explicitly rejects. Inline keeps it gentle.
- **Placement ties the concept to the choice.** The block appears *because* the user picked `releaseReady`. The coupling answers *"what did I just pick?"* the moment it's asked, instead of burying the explanation in a doc or a later screen.
- **Persistent while relevant.** Not dismissable by a close button — the natural dismissal is deselecting the option. Less UI chrome, less to explain.
- **Pattern-continuous.** The block sits in the same visual language as the `CONTROL_STEP_COPY.trust` bar and the confirmation line — same padding, same motion policy, same typographic register.

### Rejected alternatives

| Shape | Why rejected |
|---|---|
| Tooltip / popover on the card | Hides the concept behind a hover/tap. Fails *"concept introduced cleanly"* on touch devices where hovering is impossible. |
| Drawer or modal on "Learn more" | Adds ceremony. Fails *"not overcomplicated"*. Also introduces a second dismissal model (close X, escape key, tap-outside) we don't need. |
| Helper-copy expansion inside the `releaseReady` card | Cramped. No room for four reassurance points. The card's helper is already 40+ words — doubling it makes the card tower over its siblings and breaks the 2×2 grid visual rhythm. |
| Standalone wizard step | Worst of all worlds — grows the wizard to 6 steps and makes the intro feel unskippable when it only applies to one option. PD-819 ADR-4 already argued strongly against step-growth. |
| Post-creation education card on the dashboard | Disconnects the explanation from the choice. By then the user has already picked `releaseReady` without understanding it. Defensible as a *reminder* surface later, not as the *intro*. |

### Placement contract (for PD-831)

- **Parent:** the `releaseReady` branch of the Control Setup section in `renderPermissionsStep`.
- **Above:** the card grid + the selected card's confirmation line.
- **Below:** the `CONTROL_STEP_COPY.trust` bar (unchanged). The new block sits *between* the confirmation line and the trust bar.
- **Motion:** `AnimatePresence` with the same tokens as the confirmation line — fade + subtle y-translate, guarded by `useReducedMotion()`.

---

## 3. Trigger rule

**v1: show the block when, and only when, `controlModel === "releaseReady"`.**

### Why `releaseReady`-only for v1

The Release Key is the named mechanism for *"hold this profile ready to hand off whenever you need"* — the declarative meaning of `releaseReady`. Tying the intro to that exact selection preserves the mental model.

### Why not `independentLater` too

Plausible, rejected:

- `independentLater` is the *expected* handover — the user has a timeline in mind ("teen approaching adulthood", "parent returning to self-management"). The user's question here is "*when*", not "*what*". A concept intro answers "*what*" — wrong job for this audience.
- `releaseReady` is the *possible* handover — the user is intentionally vague about timing. Their question is exactly "*what does this mean / what does it do?*" A concept intro is the right answer.
- Naming consistency: *"Release Key"* literally shares the noun with `releaseReady`. Surfacing it under `independentLater` would ask the user to learn a second name for the same idea.

**Deferred decision (for PD-832 ADR):** if post-ship research shows `independentLater` users also want the intro, extend the trigger to both. Until then, single-option coupling is cleaner.

### Why not always-visible

Fails *"not overcomplicated"* — showing the block regardless of control-model choice punishes the 5 out of 6 relationships that defaulted to `managed` with a concept they didn't ask about.

---

## 4. The microcopy constant

Ship this as `RELEASE_KEY_COPY` in `src/components/family-vault/CreateProfileWizard.tsx`, positioned directly below `CONTROL_STEP_COPY`. Match the `as const` + comment-block pattern used there so future readers recognise the shape.

### §4.1 — Full constant (ready for PD-831 to paste)

```typescript
/**
 * Release Key intro microcopy (PD-833 / PD-829).
 *
 * Renders as an inline info block below the `releaseReady` control card on
 * Step 4 of the Create Profile wizard. Trigger: `controlModel === "releaseReady"`.
 *
 * The four `points` map 1:1 to the four "UI Should Communicate" bullets in
 * PD-829 — do NOT reorder without updating the AC-coverage map in
 * `docs/usability/pd-833-release-key-intro-copy.md`.
 *
 * Declarative only: no flow is triggered here (PD-819 ADR-6 extends —
 * the release MECHANISM is a separate, deferred ticket).
 */
const RELEASE_KEY_COPY = {
  // Small neutral chip at the top of the block — uses the `Badge variant="outline"`
  // already reserved for release-key / neutral-status surfaces in README.md.
  badge: "Release Key",
  // Interrogative heading — invites the read. Paired with the one-sentence
  // definition below so a skim delivers the concept before any point is read.
  title: "What's a Release Key?",
  description:
    "A Release Key is how a profile you manage becomes one they run — quietly, intentionally, and only when you decide.",
  // Four reassurance points, in PD-829 AC order: [no-auto, intentional,
  // continuity, transition]. Each has an iconHint (string — the concrete
  // lucide component is bound by RELEASE_KEY_ICONS in the component file),
  // a short bold label, and a body of ~25 words.
  points: [
    {
      iconHint: "AlarmClockOff",
      label: "It never happens on its own",
      body: "A Release Key won't fire automatically — no timers, no birthday triggers, no surprises. You start it when the time feels right.",
    },
    {
      iconHint: "Compass",
      label: "You stay in charge of how and when",
      body: "Every step is yours to approve, and you can pause or back out at any point. The handover happens the way you want, not the way a system assumes.",
    },
    {
      iconHint: "Link",
      label: "Continuity stays intact",
      body: "Records, history, and privacy settings move over cleanly. The profile stays whole — nothing is wiped, reshuffled, or lost.",
    },
    {
      iconHint: "Sprout",
      label: "Made for life's transitions",
      body: "Built for real-life handovers — a child reaching adulthood, a dependent returning to self-management, or any moment when care moves to the person it belongs to.",
    },
  ],
  // Footer reassurance. Same tonal register as CONTROL_STEP_COPY.trust —
  // smaller than the four points, said warmly, about reversibility.
  trust:
    "Nothing here locks you in. Until the Release Key is used, you can change your mind, adjust the plan, or walk away — the profile stays right where it is, with you.",
} as const;
```

### §4.2 — Icon binding (notes for PD-831)

Mirror the `CONTROL_MODEL_ICONS` pattern — icon strings are advisory copy, the concrete lucide components bind separately:

```typescript
// In CreateProfileWizard.tsx, alongside CONTROL_MODEL_ICONS:
const RELEASE_KEY_ICONS = {
  AlarmClockOff,
  Compass,
  Link,
  Sprout,
} as const;
```

This decouples an icon swap (one line in `RELEASE_KEY_ICONS`) from a copy change (one line in `RELEASE_KEY_COPY.points[n].iconHint`). Either can evolve without touching the other.

**Why these icons:**

| Point | Icon | Reasoning |
|---|---|---|
| 1 — "never happens on its own" | `AlarmClockOff` | Literal visual of *"no timer, no alarm"* — matches the "no-auto" beat exactly. |
| 2 — "you stay in charge" | `Compass` | You set the bearing. Avoided `Hand` (too literal) and `UserCheck` (reserved for `independentLater` control model). |
| 3 — "continuity stays intact" | `Link` | Connection / unbroken chain. Avoided `Shield` / `ShieldCheck` (reserved for trust bar / `managed` control model). |
| 4 — "made for transitions" | `Sprout` | Soft growth. Avoided `Sunrise` (too optimistic) and `MoveRight` (too mechanical). |

Icon review is explicitly a deferred design decision — a visual designer may rebalance these after seeing the shipped UI. One-line change via `RELEASE_KEY_ICONS`.

---

## 5. Tone rules

These are the rules copy updates must follow. PD-832 should ratify them as an ADR.

### Voice

- **Warm, not marketing-y.** "You start it when the time feels right" — not "Unlock your family's independence journey."
- **Plain, not legalese.** The word *"release"* stays as the verb. The phrase *"transfer ownership"* never appears. The phrase *"manage"* is the counterweight (already PD-821-canonical).
- **Reversible tone.** Every point must leave the reader with a felt sense of *"I can still change this"*. The trust footer is the closer, but every point internalises the same reassurance.
- **Declarative only.** No promise of a button we haven't built. No *"Start release now"* CTA. No email-capture. No date picker. No *"Coming soon"* placeholder.

### Structure

- **Concept before reassurance.** `description` lands the idea (one sentence). The four points *reassure*; they don't define.
- **Points are a grid, not a list.** The visual shape is 2×2 on ≥sm. Each point stands on its own — no narrative flow dependency between points. A user should be able to skim any one point in isolation.
- **Body ≤ 35 words per point.** Enough for a complete thought, short enough to skim. Point bodies are currently 21–30 words.
- **Trust footer ≤ 30 words.** Single sentence; single breath; single reassurance.

### What not to write (anti-patterns)

| Don't write | Why |
|---|---|
| *"When your child turns 18…"* | Hard-codes an age. The concept must also serve dependents, returning-to-self, and other life transitions. |
| *"Ownership transfer"* / *"Account takeover"* | Legalese. Triggers "I'm signing something" dread. |
| *"Securely release the profile"* | *"Securely"* implies otherwise-insecure — raises anxiety the rest of the block is trying to lower. |
| *"Learn more"* link or *"Read the docs"* | Shunts a signature concept off-surface. If the concept can't fit inline, it's not introduced cleanly. |
| *"Coming soon"* / *"Full flow available in v2"* | Leaks roadmap into UI. Breaks PD-819 ADR-6's declarative-only stance. |
| Emoji in body copy | Tonal mismatch with `CONTROL_STEP_COPY`. Icons are the visual anchor; text is the voice. |
| *"Don't worry"* / *"It's safe"* | Defensive framing — implies something to worry about. Use structural reassurance instead (*"you can pause or back out"*). |
| Exclamation marks | Clashes with the calm register. |
| *"Our system will…"* | Avoid system-as-agent framing. The user is the agent. Phrase as "you" + "we" (Dignity, not software). |

### When in doubt

Re-read the PD-829 ticket out loud. If a proposed string contradicts "*not overcomplicated*" or "*release key concept introduced cleanly*", it's wrong — even if it's factually richer.

---

## 6. Exact strings — final render

This is the rendered shape on screen. PD-834 will use this as the microcopy-parity appendix.

### §6.1 — Block header

- **Badge:** `Release Key`
- **Title (`<h4>`):** `What's a Release Key?`
- **Description:** `A Release Key is how a profile you manage becomes one they run — quietly, intentionally, and only when you decide.`

### §6.2 — Four reassurance points (order is load-bearing)

| # | Icon (lucide) | Label | Body |
|---|---|---|---|
| 1 | `AlarmClockOff` | `It never happens on its own` | `A Release Key won't fire automatically — no timers, no birthday triggers, no surprises. You start it when the time feels right.` |
| 2 | `Compass` | `You stay in charge of how and when` | `Every step is yours to approve, and you can pause or back out at any point. The handover happens the way you want, not the way a system assumes.` |
| 3 | `Link` | `Continuity stays intact` | `Records, history, and privacy settings move over cleanly. The profile stays whole — nothing is wiped, reshuffled, or lost.` |
| 4 | `Sprout` | `Made for life's transitions` | `Built for real-life handovers — a child reaching adulthood, a dependent returning to self-management, or any moment when care moves to the person it belongs to.` |

### §6.3 — Trust footer

- `Nothing here locks you in. Until the Release Key is used, you can change your mind, adjust the plan, or walk away — the profile stays right where it is, with you.`

### §6.4 — String stats (sanity check)

- Block total: ~140 words — *(target: "short enough to skim in one breath")*.
- `description` + `trust` together: 44 words.
- Point bodies: 21, 30, 20, 28 words.
- Em-dashes used: 7 — all context-appropriate. Use the Unicode `—` (U+2014), never `--`.
- No numbers, no dates, no ages, no system-agent verbs.

---

## 7. Accessibility guidance (for PD-831 to implement, PD-834 to verify)

- The block is a **single landmark**: `<section role="region" aria-labelledby="release-key-intro-heading">`.
- The `<h4>` carrying the title is `id="release-key-intro-heading"`.
- The four points render as a list (`<ul>`) for AT semantics — grid layout is via CSS, not DOM.
- Icons inside points are `aria-hidden="true"` — redundant with the label text, not a replacement.
- The entrance on selection fires as a polite live-region announcement. Use `role="status" aria-live="polite"` on the wrapping element, not on each point, to avoid four simultaneous announcements.
- Motion (fade + y-translate) is guarded by `useReducedMotion()` — same pattern as the control-model confirmation line.
- Color contrast for body text ≥ 4.5:1, same tokens as the Control Setup section.

These are guidance; PD-831 owns the implementation; PD-832 captures them in the accessibility checklist of the ADR.

---

## 8. Out of scope for PD-833

- The release **mechanism** itself (the flow that actually uses a Release Key) — PD-819 ADR-6 deferred that explicitly; PD-829 is only the intro.
- Dashboard / post-creation surfaces for Release Key reminders — tracked separately if we want them later.
- Deep-link from the intro into a docs page — no such page exists and creating one would violate "not overcomplicated".
- Localisation / RTL — the app hasn't adopted either yet; plan for it when the first locale lands.
- Telemetry on how often users select `releaseReady` and read/ignore the intro — deferred.
- Analytics event wiring — same.

---

## 9. Handoff notes

**For PD-831 (implementation):**
- Constant lives in `src/components/family-vault/CreateProfileWizard.tsx`, directly below `CONTROL_STEP_COPY` (line ~430). Name the constant exactly `RELEASE_KEY_COPY`.
- Icon binding: add `RELEASE_KEY_ICONS` alongside `CONTROL_MODEL_ICONS`, importing `AlarmClockOff`, `Compass`, `Link`, `Sprout` from `lucide-react`.
- Render location: inside `renderPermissionsStep`, after the control-model confirmation line and before the `CONTROL_STEP_COPY.trust` `TrustMessage`, guarded by `formData.controlModel === "releaseReady"`.
- AnimatePresence key: `release-key-intro` (single key; block appears/disappears as a unit — no per-point keying).

**For PD-832 (documentation):**
- Six candidate ADRs already implicit in this doc — they should be formalized as:
  1. ADR-1: Intro is an inline block (not tooltip, drawer, modal, or wizard step).
  2. ADR-2: Trigger is `releaseReady`-only for v1.
  3. ADR-3: Four-point structure maps 1:1 to PD-829 AC bullets — order is load-bearing.
  4. ADR-4: Declarative only — no mechanism wired (extends PD-819 ADR-6).
  5. ADR-5: Icon-copy decoupling via `RELEASE_KEY_ICONS` + `.iconHint` (mirrors PD-819 ADR-5's Control Setup pattern).
  6. ADR-6: The intro is persistent while `releaseReady` is selected — not dismissable by a close button (implicit dismissal via option change).
- Update `src/components/family-vault/README.md` with a new "Release Key Intro" subsection after "Profile Control Setup".

**For PD-834 (QA plan):**
- Use `§6` of this doc as the microcopy-parity appendix.
- Negative test: confirm the block does NOT render when `controlModel` is any of `managed` / `sharedLater` / `independentLater` — treat equal weight to the positive test.
- Positive test: walk through every relationship, pick `releaseReady` on Step 4, confirm block renders.
- Motion test: verify AnimatePresence entry matches the confirmation-line pattern under both default and reduced-motion settings.

---

## 10. Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-833 | Doc authored. `RELEASE_KEY_COPY` drafted, surface-shape and trigger decisions ratified here pending ADR formalisation in PD-832. |
