# PD-849 — Success State: Microcopy & Guidance

> **Parent story:** [PD-846 — Task 8.8 Build Confirmation / Success State](https://glonextech.atlassian.net/browse/PD-846)
> **Subtask:** [PD-849 — Write Microcopy and Guidance for Success State](https://glonextech.atlassian.net/browse/PD-849)
> **Downstream tickets:**
> - [PD-850 — Implement Success State Functionality](https://glonextech.atlassian.net/browse/PD-850)
> - [PD-848 — Document Success State Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-848)
> - [PD-847 — Test Success State Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-847)
>
> **Upstream context:**
> - PD-647 / PD-661 / PD-677 / PD-682 / PD-706 / PD-806 / PD-819 / PD-829 / PD-835 / PD-841 — every Create Profile wizard step preceding this one. The success state is the **terminal surface** of the wizard — every prior step culminates here.
> - PD-841 / PD-845 (Review screen) — immediately upstream. The user lands on Success by tapping the Review screen's `Create Profile` CTA. The closing `TrustMessage` on Review (`Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.`) opens a contract that **Success is the one surface that delivers on**.
> - PD-833 §5 — wizard tone rules. **No exclamation marks. No emojis. Sentence case. Present-active register.** Success must honour these rules even in its most celebration-shaped moment.
> - PD-806 §6 — the Skip-for-now precedent for declarative-only affordances. Reused here: the three CTAs are real navigation, not promises of unbuilt flows.
> - PD-819 ADR-6 / PD-829 ADR-4 / PD-835 ADR-4 / PD-841 ADR-1 — the declarative-only / confirmation-not-edit / single-anchor-surface stance. Success extends this contract one hop: it is a **completion surface**, not a **dashboard surface**.
>
> **Sibling microcopy docs (tone anchors):** `HEALTH_STEP_COPY`, `CONTROL_STEP_COPY`, `RELEASE_KEY_COPY`, `RELEASE_READINESS_COPY`, `REVIEW_STEP_COPY` — all in `src/components/family-vault/CreateProfileWizard.tsx`. The new `SUCCESS_STATE_COPY` constant proposed in this spec slots into the same module-level pattern.

This document is the **single source of truth** for the Success State's structure, microcopy, surface shape, and tone. PD-850 (implementation) should consume the strings, surface-shape decision, and CTA wiring rules here. PD-848 (documentation) should preserve the decisions here as ADR-style entries. PD-847 (QA plan) should use the exact strings verbatim in its microcopy-parity scenario.

---

## 1. What PD-846 must deliver

Verbatim from the PD-846 ticket:

> *After profile creation, show:*
> - *success message*
> - *"Go to Profile"*
> - *"Upload First Record"*
> - *"Create Another Profile"*
>
> **AC:** *success feels meaningful and actionable.*

Three observations that govern every decision in this doc:

1. **The four bullets are the contract.** One success message + three CTAs. Anything beyond that (a trust message echo, a release-readiness summary, a confetti effect) is **additive** at best and out-of-scope at worst — the AC is satisfied by exactly these four pieces, and the test of "meaningful and actionable" reduces to *"is the success message intelligible and are the three CTAs actually navigable?"*
2. **The Success state does not exist today.** Unlike PD-841 (which was an audit-and-polish pass on an existing surface), PD-846 is **greenfield**. The current `handleNext` on the last step does:
   ```typescript
   onComplete?.(formData);   // currently just console.log on the page
   resetWizard();             // wipes formData
   onClose();                 // closes the Drawer immediately
   ```
   The user gets **zero feedback** that submission worked. The Drawer disappears. PD-846 inserts a real success surface between *Create Profile clicked* and *Drawer closes / wizard resets*. This means the `resetWizard()` call has to **defer** — the success surface needs to reference `formData.firstName` to personalise the success message and the *Go to profile* CTA label.
3. **"Meaningful and actionable" is a tone gate, not a structural gate.** The structural pieces (one message + three CTAs) are obvious; the AC's load-bearing word is *meaningful*. **Meaningful** in this product context means:
    - The user's just-created profile is **named** in the success message (uses `firstName`) — generic "Profile created" reads as a system-confirmation, not an acknowledgment.
    - The success message acknowledges **completion** without overclaiming (no "Congratulations!", no "You did it!", no "Yay!" — the user filled in a form, not climbed a mountain).
    - The three CTAs each **lead somewhere real** in v1 (no placeholder buttons that toast "Coming soon").
    - The CTA priority is **explicit** (one primary, two secondary) — not three equal-weight buttons that turn the surface into a chooser screen.

Two implicit constraints inherited from prior wizard tickets:

1. **No exclamation marks anywhere on Success** (PD-833 §5). Every other step in the wizard avoids exclamations; success is not the place to break that. The warm-declarative register is *the* register.
2. **No promises of unbuilt flows.** Every CTA on Success has to navigate to a route that exists today. Placeholder routes are acceptable; placeholder *labels* like *Coming soon* are not.

---

## 2. Surface-shape decision

Six surface shapes were plausible. The decision is **Option B** (step replacement inside the same Drawer); the other five were rejected for the reasons in the verdict table.

| # | Shape | What it looks like | Verdict |
|---|---|---|---|
| **A** | Sixth wizard step (extend `WIZARD_STEPS` to 6) | Step Progress shows `Step 6 of 6`; Drawer header says `Create Profile`; the success surface lives inside the existing motion-div as a new `WIZARD_STEPS` entry | ❌ Step Progress reading is wrong — success is not "another step in the form"; Back button from Success would let the user "un-submit" the profile, which is incoherent; reset semantics get muddled (does Step 6 → Step 1 reset, or just navigate?) |
| **B** | **Step replacement** — when `submittedProfile !== null`, `renderReviewStep` swaps to `renderSuccessStep` inside the same Drawer; Step Progress and Back button hide; Drawer Close (X) preserved | Same Drawer; same chrome (Drawer title `Create Profile` reads accurately as the just-completed action); the step area renders the success view; the footer becomes the three CTA buttons | ✅ **Shipped** |
| **C** | Separate Drawer view (close current Drawer, open success Drawer) | Two distinct drawers; success drawer has its own header / chrome | ❌ Two-drawer transition reads as janky on mobile (close animation + open animation back-to-back); breaks Drawer continuity for the user who was already inside the wizard's mental model |
| **D** | Modal overlay (`<Dialog>` after Drawer closes) | Wizard closes on submit; a Dialog appears with success message + 3 CTAs over the family-vault page | ❌ Modal-on-page-after-Drawer-closes is heavy stacking; the existing `<Dialog>` component's shape doesn't naturally accommodate three primary-priority CTAs (Dialogs typically take one primary + one secondary action) |
| **E** | Inline overlay (card on the family-vault page) | Wizard closes; a card slides in on the page itself | ❌ Loses the focused attention of an in-Drawer surface; competes with the page's existing content (Family Member Grid, Quick Actions); hard to get the celebration moment right on small viewports where the card has to share screen real estate with the rest of the page |
| **F** | Status quo + toast | Wizard closes immediately; a snackbar / toast appears: "Profile created" | ❌ Loses three of four AC bullets — toast is *"meaningful"* (the user knows it worked) but **not** *"actionable"* (the three CTAs have nowhere to live). Adding the three CTAs to a toast turns it into a non-toast |

**Why Option B wins (in one sentence):** the user's mental model is already inside the wizard Drawer when they tap *Create Profile*; keeping them there for the success moment preserves continuity, naturally re-purposes existing chrome, and matches the audit-not-greenfield-where-possible heuristic that worked cleanly on PD-841.

### What Option B implies (the contract for PD-850)

- A new piece of wizard state — `submittedProfile: SubmittedProfileSnapshot | null` — captures (a) `firstName`, (b) `relationship`, (c) the derived release-readiness state, and (d) a synthetic `profileId` (a UUID — backend will replace). Set when the user taps *Create Profile* on Review; cleared when the user dismisses the Drawer or taps *Create another profile*.
- `resetWizard()` is **deferred** — no longer fires inside `handleNext` on the last step. Instead, it fires on Drawer close (so a fresh open is a fresh wizard) and on *Create another profile* (so the user can start a second one without dismissing).
- A new render branch in the wizard's main render — when `submittedProfile !== null`, render `<SuccessState submittedProfile={submittedProfile} />` instead of `renderReviewStep()`.
- Step Progress hides when `submittedProfile !== null` (the surface is not "another step"). The Back button hides (back-from-success is meaningless). The Drawer's Close (X) button stays (user can dismiss without choosing a CTA — taps Close → `resetWizard()` + `onClose()`).
- Three CTAs render as a vertical stack in the wizard footer area (or a stack-on-mobile, side-by-side-on-desktop layout — implementation detail).
- The existing `onComplete?.(formData)` still fires (the page's `onComplete` callback is the integration point for future analytics / backend).

### What Option B explicitly preserves

- The Drawer chrome: header (`Create Profile` title, Close X button), the Drawer's existing animation-on-open / animation-on-close.
- The wizard component's external API: `<CreateProfileWizard open onClose onComplete>` is unchanged. The `onComplete` callback still fires with the submitted `CreateProfileData`. The page-level wiring in `src/app/(protected)/family-vault/page.tsx` does not need to change for Success to work.
- The `formData` shape (`CreateProfileData`) — the success state is a **read** of just-submitted data, not a new write surface.
- Tone register, font sizes, spacing tokens, the `Card` / `Button` / `Badge` / `TrustMessage` primitives — Success reuses every primitive Review uses; no new design tokens.

---

## 3. Screen-level copy contract

These are the strings that frame the Success state. Every string lives in a new module-level constant `SUCCESS_STATE_COPY` (mirrors `REVIEW_STEP_COPY` from PD-845), exported from `CreateProfileWizard.tsx`.

### §3.1 — Success header (the success message)

| Slot | String | Notes |
|---|---|---|
| Success heading (h3) | `<firstName>'s profile is ready.` | Acknowledgment + naming + ownership. Period instead of exclamation (PD-833 §5). The h3 inherits the same level the step titles use today (`Looking good — let's review`). |
| Sub-line (p) | `Everything's saved. Here's where to go next.` | Closure of the create flow + explicit handoff to the three CTAs below. Two sentences (matches the rhythm of `Looking good — let's review` / `Take a moment to confirm…`). |

**Why these strings:**

- **`<firstName>'s profile is ready.`** — names the just-created subject by their given name. Possessive `'s` (curly apostrophe U+2019) attributes the profile to its **subject** (the family member), not its **author** (the current user). This matters for `self` profiles too: `Sarah's profile is ready.` reads naturally whether Sarah is the user or the user's mother. The verb *is ready* is **passive-receptive** — the profile, not the user, is the subject; this avoids the "you did it!" tone trap. The period instead of an exclamation is non-negotiable per PD-833 §5.
- **`Everything's saved.`** — confirms the operation completed; uses the contraction (`Everything's`) to match the conversational register. The word `saved` is deliberately neutral — it doesn't claim "synced" (would imply backend), "uploaded" (would imply remote), or "stored" (sounds like a database). *Saved* covers all of those without over-promising.
- **`Here's where to go next.`** — explicitly hands off to the CTAs below. Without this sentence, the three CTAs read as a chooser without context; with it, they read as a guided next-step list.

**Anti-patterns explicitly rejected:**

- ❌ `Profile created!` — exclamation; system-confirmation tone, not user-acknowledgment.
- ❌ `Congratulations!` — overclaims; the user filled in a form, not won a contest.
- ❌ `<firstName> is ready.` (without *'s profile*) — anthropomorphises the family member ("they're ready for what?"); reads as creepy in a health-data context.
- ❌ `You created <firstName>'s profile.` — claims the user as creator before the system has verified anything backend-side; also reads narrational ("You opened the door."). The passive *is ready* is honest.
- ❌ `Welcome, <firstName>.` — wrong vocative; we're not greeting the family member, we're confirming the user's action.
- ❌ Em-dash sub-line `Everything's saved — here's where to go next.` — the two ideas are sequential, not co-equal; the period reads cleaner.

### §3.2 — Three CTAs (the actionable layer)

PD-846 lists the CTAs in this order: *Go to Profile* · *Upload First Record* · *Create Another Profile*. The order is intentional and ratifies a **primary / secondary / tertiary** priority:

| # | Slot | String (rendered label) | Variant | Wired to | Priority rationale |
|---|---|---|---|---|---|
| **1** | Primary CTA | `Go to <firstName>'s profile` | `Button variant="primary"` (filled, brand colour) | `/family-vault/[profileId]` | The natural-curiosity action — "I just made this thing; let me see what it looks like." Names the subject (`<firstName>'s`) so the user knows where they're going. |
| **2** | Secondary CTA | `Upload first record` | `Button variant="secondary"` (outlined) | `/uploads` (with profile context query param `?profile=<profileId>`) | The product's value loop — Family Vault is fundamentally about records. Sentence case. **Not** primary because uploading is a bigger commitment than viewing; the user just finished one form, not great UX to immediately push them into another upload UI. |
| **3** | Tertiary CTA | `Create another profile` | `Button variant="ghost"` or `variant="link"` (text-only) | In-Drawer reset → Step 1 (no route change) | Common for users with multiple family members in a session. **Not** secondary because most users will create one profile per session — making this visually equal to *Upload first record* would imply the typical user flow includes creating multiple profiles back-to-back. |

**Why this priority ordering:**

- **Primary = `Go to <firstName>'s profile`** matches PD-846's bullet ordering, satisfies the AC's *"meaningful"* clause (the user gets to see the thing they made), and is the lightest commitment of the three (a navigation, not a new task).
- **Secondary = `Upload first record`** carries the product's value proposition. The visual hierarchy (outlined button instead of filled) communicates "this is important but optional right now"; users who want to use it can, users who don't can ignore it.
- **Tertiary = `Create another profile`** is text-link-styled rather than button-styled because it represents a flow-restart, not a flow-progression. The visual weight matches the action's frequency.

**Anti-patterns explicitly rejected:**

- ❌ `View Profile` (Title Case + ambiguous "view") — sentence case violation; doesn't name the subject; reads as a page-level navigation rather than a profile-specific action.
- ❌ `Upload Records` (plural, Title Case) — Title Case violation; plural over-promises (the user has zero records right now; "upload records" implies a batch operation when the right action is one record at a time).
- ❌ `Add Another Profile` — *Add* is the verb the existing `FamilyVaultHeader` CTA uses (`Add profile`); reusing it on the success surface confuses the action ("am I adding to my just-created profile?"). *Create* preserves the wizard's vocabulary.
- ❌ `Done` / `Close` / `Back to Vault` as a fourth CTA — duplicates the Drawer Close (X) button. The Close X is the dismissal path; adding a labelled button to the same effect is redundant and competes with the three meaningful CTAs.
- ❌ Three filled primary buttons — turns the surface into a chooser screen and forces every user to make an active choice. The visual hierarchy is the gentle nudge that the "view what I made" path is the default.

### §3.3 — Closing trust line (the product-narrative echo)

| Slot | String | Notes |
|---|---|---|
| Trust line (`<TrustMessage>`) | `<firstName>'s profile lives in your Family Vault — protected and ready when you are.` | Echoes the PD-841 Review's *"Once created…"* TrustMessage promise without repeating the three verbs (upload/track/share). |

**Why a closing trust line at all:**

- Every other step of the wizard has a closing TrustMessage (Step 1 ratified by PD-661; Steps 2-5 by PD-677 / PD-706 / PD-819 / PD-829 / PD-835 / PD-841). Success continuing the pattern preserves the wizard's bottom-of-screen rhythm.
- The Review screen's TrustMessage opens a **forward-looking promise** (*"Once created, you'll be able to…"*). The Success screen is the one surface that delivers on it — the trust line here closes the loop with a **present-tense statement** (*"…lives in your Family Vault…"*).
- *"protected and ready when you are"* is a quiet echo of the four release-readiness states from PD-835 / PD-838 (`Self-managed`, `Child managed`, `Release Key set`, `Handover planned`). It carries the Family Vault's protection stance without repeating any specific state's vocabulary — works regardless of which state the just-created profile resolved to.

**Why these specific words:**

- **`<firstName>'s profile lives in your Family Vault`** — *lives* is the most product-narrative-honest verb (the profile is now part of the user's Vault; *lives* claims durability without claiming backend persistence).
- **`— protected and ready when you are`** — em-dash (U+2014) gives the line two beats; *protected* anchors the security promise; *ready when you are* hands control back to the user (no urgency, no "don't forget to upload now!").

**Anti-patterns explicitly rejected:**

- ❌ Reusing the Review TrustMessage verbatim (`Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place.`) — wrong tense (the *Once created* clause becomes nonsensical post-creation); also redundant — the user just read this on the previous screen.
- ❌ A second link ("Learn more about your Vault") — leaks roadmap; the help / docs surface isn't built; learning-more-about-vault is a future ticket.
- ❌ A telemetry / analytics opt-in / consent line — out of scope; consent flows are their own ticket.

### §3.4 — Wizard chrome on the Success surface

| Slot | Treatment | Source |
|---|---|---|
| Drawer title | `Create Profile` (unchanged from wizard chrome) | Existing `<Drawer title="Create Profile">` |
| Drawer Close (X) button | **Visible** — taps trigger `resetWizard()` + `onClose()` | Existing Drawer chrome |
| Step Progress (`Step N of 5`) | **Hidden** when `submittedProfile !== null` | New conditional render in `renderStepProgress` |
| Back button | **Hidden** when `submittedProfile !== null` | New conditional render in footer |
| Skip button | Hidden (already correctly hidden — Step 5 is not in `SKIPPABLE_STEP_INDICES`; Success inherits) | PD-806 / `SKIPPABLE_STEP_INDICES` |
| Footer area | Replaced by the three CTA stack | New conditional render in footer |

---

## 4. The success surface — full layout

Top → bottom inside the Drawer, when `submittedProfile !== null`:

```
┌─ Drawer header ──────────────────────────────────────┐
│  h2 "Create Profile"     [✕ Close]                   │ ← unchanged
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌── (Step Progress hidden) ───────────────────┐    │
│                                                      │
│  ┌── Profile preview card (preserved) ─────────┐    │
│  │  Avatar + <firstName> <lastName>             │    │
│  │  [Protected]  [release-readiness pill if!=null]   │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  ┌── Success message ──────────────────────────┐    │
│  │  h3 "<firstName>'s profile is ready."        │    │
│  │  p  "Everything's saved. Here's where to go  │    │
│  │     next."                                   │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  ┌── CTA stack ─────────────────────────────────┐    │
│  │  [ Go to <firstName>'s profile     ]   ← primary  │
│  │  [ Upload first record              ]   ← secondary│
│  │  Create another profile  ← tertiary (text-link)   │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  ┌── Closing trust message ─────────────────────┐    │
│  │  <firstName>'s profile lives in your Family  │    │
│  │  Vault — protected and ready when you are.   │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
├──────────────────────────────────────────────────────┤
│  (Footer: empty — CTAs render in body, not footer)   │
└──────────────────────────────────────────────────────┘
```

**Section ordering rationale (top → bottom):**

1. **Profile preview card** sits first because it's the visual anchor for the just-created subject — the user's eye lands on the avatar + name as a confirmation of *what* was created. Reusing the same card primitive Review used keeps continuity (the user recognises the card from the previous screen).
2. **Success message** sits second because the heading + sub-line is the **acknowledgment moment** — the user reads "<firstName>'s profile is ready" *after* seeing the visual confirmation, which feels honest (acknowledgment after evidence, not before).
3. **CTA stack** sits third because the AC's *"actionable"* clause loads here. The three buttons are the directional handoff — once the user has been acknowledged, they need somewhere to go.
4. **Closing trust message** sits last because it's the **bottom-of-surface rhythm** every other wizard step has. It also serves as a quiet reassurance after the CTAs (the profile is safe regardless of which CTA the user taps, or whether they tap none and just close the Drawer).

**Why CTAs render in the body, not the footer:**

- The footer area on every other wizard step renders Cancel/Back · `Step N of 5` · Continue/Create Profile. On Success, all three of those slots are gone (Back is hidden, Step Progress is hidden, Continue is replaced by three CTAs).
- Three vertically-stacked CTAs in a footer row would either need the footer to grow taller (visual disruption) or the CTAs would need to compress horizontally (tight on mobile).
- Putting the CTAs in the body keeps the footer either entirely empty (clean) or repurposed for a tertiary action like *Create another profile* if the visual hierarchy wants it there. **Recommendation: empty footer; all three CTAs in the body.**

---

## 5. Tone rules

The success surface inherits every tone rule from the rest of the wizard, with one new constraint specific to confirmation surfaces.

### §5.1 — Inherited rules (must apply)

- **Sentence case for headings, CTAs, and prose.** The only Title Case carve-outs in the wizard are step labels with `&` (e.g. `Control & access`) and proper nouns (`Release Key`). Success has neither — sentence case throughout.
- **No exclamation marks.** PD-833 §5. *"Profile created!"* and *"You did it!"* both fail this rule.
- **No emojis.** PD-833 §5 + the wizard's vocabulary in `CreateProfileWizard.tsx` is emoji-free. *"🎉"*, *"✓"*, *"💾"* — all ❌.
- **No second-person commands.** Use *Go to*, not *Visit*; use *Create another profile*, not *Make another*. Verbs are gentle navigations, not directives.
- **Curly apostrophes (U+2019) and em-dashes (U+2014).** No straight `'` (U+0027), no double-hyphen `--`. PD-845 §A.5 character-level sanity rules apply verbatim.
- **First-person possessives are warm; second-person possessives are cold.** Use `<firstName>'s profile` (the subject's), not `your profile` (the user's), even when the subject IS the user (`Sarah's profile is ready` reads natural for self-profiles too).
- **Don't promise unbuilt flows.** Every CTA navigates to an existing route. *Upload first record* sends the user to `/uploads` — a real page that exists today.

### §5.2 — New rule specific to confirmation surfaces

- **Acknowledgment, not celebration.** The user filled in a form. The right tone is *"the system noticed what you did and recognises it"*, not *"you achieved something heroic"*. Practically: declarative sentences, period punctuation, neutral verbs (*is ready* / *lives in* / *saved*). Banned: *Congratulations*, *Great job*, *Welcome*, *Awesome*, *You did it*, any verb of triumph.

### §5.3 — Banned strings (anti-drift)

| String | Reason |
|---|---|
| `Profile created!` | Exclamation; system-tone instead of user-tone |
| `Congratulations!` | Overclaims; wrong tone register |
| `Welcome, <firstName>.` | Wrong vocative — we're not greeting the family member |
| `You created <firstName>'s profile.` | Narrational; over-credits the user before backend confirmation |
| `Done` (as a CTA label) | Duplicates the Drawer Close (X) button |
| `Close` (as a CTA label) | Same as above |
| `Coming soon` (anywhere on the surface) | Roadmap leak; PD-806 §6 declarative-only stance |
| `View Profile` | Title Case violation; doesn't name the subject |
| `Upload Records` | Title Case + plural over-promises |
| `Add Another Profile` | Title Case + reuses *Add* which is the page-level CTA verb |
| `🎉` / `✓` / `💾` / any emoji | PD-833 §5 |
| `Profile #<id>` | Exposes implementation detail; users don't think in IDs |

---

## 6. Exact strings — final render

Every string the user sees on the Success surface, sourced from the new `SUCCESS_STATE_COPY` constant. PD-850 implements; PD-847 verifies verbatim.

```typescript
export const SUCCESS_STATE_COPY = {
  heading: (firstName: string) => `${firstName}\u2019s profile is ready.`,
  subline: "Everything\u2019s saved. Here\u2019s where to go next.",
  ctas: {
    goToProfile: {
      label: (firstName: string) => `Go to ${firstName}\u2019s profile`,
      variant: "primary",
    },
    uploadFirstRecord: {
      label: "Upload first record",
      variant: "secondary",
    },
    createAnother: {
      label: "Create another profile",
      variant: "ghost", // or "link" — implementation choice
    },
  },
  trustLine: (firstName: string) =>
    `${firstName}\u2019s profile lives in your Family Vault \u2014 protected and ready when you are.`,
} as const;
```

**Rendered examples for representative shapes:**

| Shape | Heading | Sub-line | Primary CTA | Trust line |
|---|---|---|---|---|
| Self profile (Sarah) | `Sarah's profile is ready.` | `Everything's saved. Here's where to go next.` | `Go to Sarah's profile` | `Sarah's profile lives in your Family Vault — protected and ready when you are.` |
| Child profile (Sophia) | `Sophia's profile is ready.` | (same) | `Go to Sophia's profile` | `Sophia's profile lives in your Family Vault — protected and ready when you are.` |
| Parent profile (Mom — using `firstName: Mom`) | `Mom's profile is ready.` | (same) | `Go to Mom's profile` | `Mom's profile lives in your Family Vault — protected and ready when you are.` |
| Spouse profile (Alex) | `Alex's profile is ready.` | (same) | `Go to Alex's profile` | `Alex's profile lives in your Family Vault — protected and ready when you are.` |

**Note on possessive grammar with names ending in `s`:**

Names ending in `s` (e.g. `Chris`, `James`, `Lucas`) take `Chris's profile`, `James's profile`, `Lucas's profile` — the standard modern style guide rule (Chicago, Oxford, AP all agree post-1970s). The constant uses `${firstName}\u2019s` unconditionally; the result reads grammatically across all common name endings:

- `Sarah's profile is ready.` ✓
- `Chris's profile is ready.` ✓
- `Lucas's profile is ready.` ✓

PD-850 does **not** need a special-case for names ending in `s`. PD-847's microcopy parity scenario should include at least one name ending in `s` to confirm the rendered apostrophe is U+2019 and not the straight `'` U+0027.

---

## 7. CTA wiring — what each button does today

Every CTA must navigate somewhere real in v1. PD-850 wires them per the table below; PD-848 ratifies the wiring decisions; PD-847 verifies each one navigates correctly.

### §7.1 — Primary CTA: `Go to <firstName>'s profile`

| Aspect | v1 wiring |
|---|---|
| Route | `/family-vault/[profileId]` |
| Profile ID source | The synthetic UUID generated when `submittedProfile` is set (a `crypto.randomUUID()` call inside the wizard's submit handler — backend will replace this once the create-profile API exists). |
| Side effects on tap | `resetWizard()` fires; `onClose()` fires; Next.js router pushes the route. |
| What the destination shows | The existing `src/app/(protected)/family-vault/[profileId]/page.tsx` — its current behaviour is out of PD-846 scope. If that page renders an empty state for unknown IDs, that's the existing UX; PD-850 does not need to make the destination page aware of just-created profiles. |
| Failure mode | If the destination page 404s on the synthetic ID, the user lands on the page's own empty state. This is acceptable for v1; the integration point is a separate ticket. |

### §7.2 — Secondary CTA: `Upload first record`

| Aspect | v1 wiring |
|---|---|
| Route | `/uploads?profile=<profileId>` (the `?profile=` query param is a hint for the destination page; the destination is not required to consume it in v1) |
| Side effects on tap | Same as primary — `resetWizard()` + `onClose()` + router push. |
| What the destination shows | The existing `src/app/(protected)/uploads/page.tsx`. The query-param hint is forward-compatible — when the uploads page learns to scope to a specific profile, it will already have the param available. |
| Why a query param, not a path param | The uploads page doesn't have a per-profile route today; adding one is a separate ticket. The query param keeps the URL meaningful without breaking the existing route shape. |

### §7.3 — Tertiary CTA: `Create another profile`

| Aspect | v1 wiring |
|---|---|
| Route | None — in-Drawer reset |
| Side effects on tap | `resetWizard()` fires (clears `formData` to `INITIAL_DATA`); `setSubmittedProfile(null)` fires (clears the success-state slot); `setCurrentStep(0)` fires. The Drawer **stays open** and the user lands back on Step 1. The Step Progress, Back button, and footer Continue/Skip return to their normal wizard behaviour. |
| Why no `onClose()` | The tertiary CTA is *"start another one immediately"*; closing and re-opening the Drawer would add friction and lose the user's "I'm in profile-creation mode" mental model. |

### §7.4 — Drawer Close (X) — the implicit fourth path

| Aspect | v1 wiring |
|---|---|
| Trigger | User taps the Drawer's existing Close (X) button, or hits Escape, or taps outside the Drawer (existing Drawer dismiss behaviours) |
| Side effects | `resetWizard()` + `onClose()` (the existing `handleClose` in the wizard) |
| Why this still works | The Drawer Close button is **not** removed on the Success surface — it stays visible per §3.4. The user can dismiss without choosing any of the three CTAs; the wizard treats this as a neutral "I'll come back to it later". `submittedProfile` is cleared when the Drawer closes, so re-opening the wizard starts fresh on Step 1. |

---

## 8. Accessibility guidance

For PD-850 to implement, PD-847 to verify.

### §8.1 — Focus management on entry

When `submittedProfile` flips from `null` → non-null (i.e. the user just tapped *Create Profile* on Review), focus must move deterministically. Two options:

1. **Move focus to the success heading (`<h3>`)** — screen readers announce the heading on focus, which doubles as the success acknowledgment.
2. **Move focus to the primary CTA (*Go to <firstName>'s profile*)** — gives keyboard-only users an immediate Tab target and an Enter-to-action.

**Recommendation: Option 1 (focus to heading).** Reasons:
- The heading is the acknowledgment moment; focusing there makes the success message the first thing announced.
- A keyboard user can still Tab to the primary CTA after hearing the acknowledgment.
- Focusing the primary CTA first risks an accidental Enter-to-navigate from a user who tapped Create Profile and immediately re-tapped (most input devices fire on `up`, not `down`, but the perceived risk is non-zero on touch).

Implementation: render the `<h3>` with `tabIndex={-1}` and call `headingRef.current?.focus()` inside an effect that fires when `submittedProfile` transitions to non-null.

### §8.2 — Screen-reader announcement of success

The success message is the most important moment on the surface for an AT user. Two layers carry the announcement:

1. **The heading focus (above)** — the `<h3>`'s text is read on focus.
2. **An `aria-live="polite"` region wrapping the success message** — guarantees the announcement even if focus management has a hiccup. Use `polite` (not `assertive`) so it doesn't interrupt any in-flight announcement.

**Important:** the `aria-live` region wraps **only** the success message body, not the entire success surface. The CTAs do not need to be announced as a live update — they're announced when the user Tabs to them.

### §8.3 — Heading hierarchy

Drawer (`<h2>` *Create Profile*) → success (`<h3>` *<firstName>'s profile is ready.*) — same two-level hierarchy as every other wizard step. No `<h4>` on the success surface (no sub-sections — the surface is a single moment, not a collection of sections).

### §8.4 — Keyboard navigation order

1. Heading `<h3>` (focused on entry; not a Tab target — `tabIndex={-1}`).
2. Primary CTA (*Go to <firstName>'s profile*).
3. Secondary CTA (*Upload first record*).
4. Tertiary CTA (*Create another profile*).
5. Drawer Close (X) button (existing Drawer chrome).

Reverse Tab walks the same elements in reverse order.

### §8.5 — Reduced motion

The transition from Review → Success uses the existing wizard step-fade animation (the `<motion.div key={WIZARD_STEPS[currentStep].id}>` pattern). Under `prefers-reduced-motion: reduce`, the step transition already respects the OS preference (existing `useReducedMotion()` hook). PD-850 does **not** need to add any new animation; the success entrance inherits the existing reduced-motion behaviour.

### §8.6 — Colour contrast

All three CTA variants (`primary`, `secondary`, `ghost`) already pass contrast as part of the design system. The trust message inherits the existing `<TrustMessage>` component's contrast guarantees. PD-850 introduces no new colour tokens.

### §8.7 — Touch target sizes

The three CTAs must each meet the 44×44px minimum touch target on mobile. The existing `Button` component's default sizing already meets this; PD-850 must **not** override the button's vertical padding to make the stack more compact.

---

## 9. Out of scope for PD-849 / PD-846

These are **deliberately deferred** so PD-846's blast radius stays inside the *one success message + three CTAs* contract.

| Item | Why deferred |
|---|---|
| **Real backend integration for the synthetic `profileId`** | No backend exists for profile creation today. PD-850 generates a UUID locally; replacing it with a backend-issued ID is a separate ticket on the API epic. |
| **Per-profile destination state on `/uploads?profile=<profileId>`** | The uploads page doesn't have profile-scoping logic today. The query param is forward-compatible; consuming it is a separate ticket. |
| **A "Continue setup later" CTA** | The PD-624 "Incomplete Profile Setup" empty state owns the *resume incomplete profiles* flow. Adding a save-as-draft CTA here would require persistence; deferred. |
| **Telemetry / analytics on CTA selection** | No telemetry infrastructure in the app yet. The page-level `onComplete` callback is the integration point for whenever telemetry lands. |
| **A celebratory animation** (confetti, pulse, glow) | Conflicts with §5.2 *acknowledgment-not-celebration* tone rule. The existing step-fade animation is sufficient. |
| **A countdown auto-dismiss** ("Returning to vault in 5…") | Hostile to users who want to read the success message; also fights the AC's *"actionable"* clause (auto-dismiss bypasses the CTAs). |
| **Sharing / referral CTAs** ("Invite a caregiver") | Out of scope for the create-profile epic; lives in the sharing epic (PD-1567 series). |
| **Comparison to a previous creation** ("This is your 3rd profile") | Premature personalisation; the user's profile count isn't tracked in v1. |
| **A second visible release-readiness surface on Success** | PD-841 ADR-5 / PD-835 ADR-1 — release readiness is single-anchor-surface in v1. The success-surface profile-card header inherits the Badge from PD-835 (it's the same profile-card primitive); no additional Status row is added. |
| **A printable / shareable receipt** | No print stylesheet for the wizard; no shareable confirmation link until backend lands. |
| **Profile card edit affordance on Success** | PD-841 ADR-1 + the no-per-row-Edit deferred decision — Success is a confirmation surface, not an edit surface. *Go to profile* is the edit path. |
| **Internationalisation / RTL** | App is en-only today; the constant's shape (`SUCCESS_STATE_COPY.heading(firstName)`, `.subline`, `.ctas.*`, `.trustLine(firstName)`) survives i18n extraction without structural change. |

---

## 10. Handoff notes

### §10.1 — For PD-850 (implementation)

The audit-vs-greenfield framing is **greenfield**. Unlike PD-841 (audit + polish), PD-846 adds a real new render branch to `CreateProfileWizard.tsx`. Suggested implementation outline (PD-850 may deviate, but should preserve the surface-shape decision in §2 and the strings in §6):

1. Add a `SubmittedProfileSnapshot` type:
   ```typescript
   type SubmittedProfileSnapshot = {
     profileId: string;
     firstName: string;
     lastName: string;
     relationship: RelationshipKey;
     releaseReadinessState: ReleaseReadinessState | null;
     submittedAt: number; // Date.now()
   };
   ```
2. Add `submittedProfile: SubmittedProfileSnapshot | null` to wizard state (`useState<SubmittedProfileSnapshot | null>(null)`).
3. Add `SUCCESS_STATE_COPY` (verbatim from §6) directly below `REVIEW_STEP_COPY`.
4. Modify `handleNext`'s last-step branch:
   ```typescript
   if (isLastStep) {
     // existing validation sweep
     for (let i = 0; i < WIZARD_STEPS.length - 1; i++) { ... }
     onComplete?.(formData);
     setSubmittedProfile({
       profileId: crypto.randomUUID(),
       firstName: formData.firstName,
       lastName: formData.lastName,
       relationship: formData.relationship!,
       releaseReadinessState: getReleaseReadinessState(formData),
       submittedAt: Date.now(),
     });
     // resetWizard() and onClose() NO LONGER fire here
     return;
   }
   ```
5. Modify `handleClose` (the existing Drawer-close handler — wherever `onClose` is called in response to user dismissal) to also clear `submittedProfile`:
   ```typescript
   const handleClose = useCallback(() => {
     setSubmittedProfile(null);
     resetWizard();
     onClose();
   }, [resetWizard, onClose]);
   ```
6. Add a new render branch in the wizard's main return:
   ```typescript
   if (submittedProfile) {
     return <Drawer ... > <SuccessState submittedProfile={submittedProfile} /> </Drawer>;
   }
   ```
   (Or, if cleaner, a conditional inside the existing render — the wizard chrome stays the same Drawer either way.)
7. Implement the file-local `<SuccessState>` component (mirrors the file-local `<ReviewSection>` pattern from PD-841 ADR-1):
   ```typescript
   function SuccessState({ submittedProfile, onCreateAnother, onGoToProfile, onUploadFirstRecord }: ...) {
     const { firstName } = submittedProfile;
     // Profile preview card (reuse the Review card)
     // h3 + p (success message) — wrapped in aria-live="polite"
     // CTA stack
     // TrustMessage closing line
   }
   ```
8. Wire the three CTAs:
   - `onGoToProfile`: `router.push(\`/family-vault/${submittedProfile.profileId}\`)` then `handleClose()`.
   - `onUploadFirstRecord`: `router.push(\`/uploads?profile=${submittedProfile.profileId}\`)` then `handleClose()`.
   - `onCreateAnother`: `setSubmittedProfile(null)`, `resetWizard()`, `setCurrentStep(0)` — Drawer stays open.
9. Hide Step Progress when `submittedProfile !== null` (conditional render in the existing step-progress JSX).
10. Hide the Back button when `submittedProfile !== null` (conditional render in the existing footer JSX).
11. Footer area renders **empty** when `submittedProfile !== null` (CTAs are in body — see §4).
12. Focus management: `useEffect(() => { if (submittedProfile) headingRef.current?.focus(); }, [submittedProfile])`.

### §10.2 — For PD-848 (documentation)

Six candidate ADRs are implicit in this spec:

1. **ADR-1: Success is a step-replacement surface inside the same Drawer** (the §2 verdict — Option B over A/C/D/E/F).
2. **ADR-2: One message + three CTAs is the contract** (per §1 observation 1 — additive elements like a release-readiness echo are out of scope).
3. **ADR-3: Acknowledgment, not celebration** (the §5.2 tone rule — periods not exclamations, *is ready* not *Congrats*).
4. **ADR-4: Primary / secondary / tertiary visual hierarchy across the three CTAs** (the §3.2 priority rationale — the three CTAs are not equal-weight).
5. **ADR-5: `resetWizard()` is deferred to Drawer-close, not submit** (the §2 / §10.1 implication — `submittedProfile` outlives `formData`).
6. **ADR-6: All CTAs wired to existing routes; no Coming-soon placeholders** (the §1 observation 2 + §5.1 *don't promise unbuilt flows* rule).

Suggested README addition: a new "Success State" section under `src/components/family-vault/README.md`, mirroring the "Profile Review Screen" section structure.

### §10.3 — For PD-847 (QA plan)

The mechanical checks PD-847 should own:

1. **Section-presence sweep** — the success surface always renders (a) profile card, (b) heading, (c) sub-line, (d) primary CTA, (e) secondary CTA, (f) tertiary CTA, (g) trust line. Seven elements; no shape variation.
2. **`firstName` substitution sweep** — across at least four shapes (Sarah / Chris / Mom / one international name), the rendered heading + primary CTA + trust line all interpolate correctly with curly apostrophe U+2019.
3. **Banned-strings sweep** — the §5.3 banned strings must not appear (`Profile created!`, `Congratulations!`, `Welcome,`, `Done`, `Close`, `Coming soon`, `View Profile`, `Upload Records`, `Add Another Profile`, any emoji).
4. **CTA navigation sweep** — each of the three CTAs lands on the correct route; *Create another profile* keeps the Drawer open and resets to Step 1.
5. **Drawer Close from Success** — Close X / Escape / outside-click all trigger `resetWizard()` + `onClose()` and clear `submittedProfile`.
6. **Re-open after close** — closing the Drawer post-Success and re-opening starts fresh on Step 1 with empty `formData`.
7. **Step Progress + Back hidden on Success** — DOM inspection confirms neither element is in the rendered tree.
8. **Heading focus on entry** — focus lands on `<h3>` after `submittedProfile` becomes non-null.
9. **Screen-reader announcement** — VoiceOver / NVDA / TalkBack announce the success message via `aria-live="polite"` on entry.
10. **Possessive grammar across name endings** — at least one name ending in `s` (e.g. `Chris`, `Lucas`) renders `Chris's profile`, not `Chris' profile`.

PD-847 should also re-run the PD-844 banned-strings sweep on the Success surface to catch any pre-PD-841 vintage residue (`\u2014` standing alone, `Not provided`, `Empty`, etc.) — those rules apply to every wizard surface, not just Review.

### §10.4 — For future tickets (out of PD-846 scope but anticipated)

- **Backend integration** — when the create-profile API lands, replace the `crypto.randomUUID()` synthetic ID with the backend-returned ID. The `onComplete` callback already receives `formData` and can be extended to receive the backend response.
- **Profile-scoped uploads page** — when `/uploads` learns to consume `?profile=<id>`, the secondary CTA's wiring is forward-compatible.
- **Telemetry on CTA selection** — when telemetry lands, instrument the three CTAs (`profile_created_go_to_profile`, `profile_created_upload_first_record`, `profile_created_create_another`) and the Drawer-close-without-CTA path (`profile_created_dismissed`).
- **A "what to upload first?" hint inside the destination uploads page** — could surface "you just created <firstName>'s profile — try uploading their ID document or insurance card first." Out of PD-846 scope; lives on the uploads epic.

---

## 11. Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-849 | Microcopy spec authored. Surface-shape decision ratified (Option B — step replacement inside same Drawer). One message + three CTAs contract locked. Primary / secondary / tertiary visual hierarchy ratified across the three CTAs. *Acknowledgment-not-celebration* tone rule formalised. `SUCCESS_STATE_COPY` constant shape proposed. Six candidate ADRs flagged for PD-848. Ten mechanical QA checks flagged for PD-847. |
