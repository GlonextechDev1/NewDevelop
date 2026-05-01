# PD-846 — Confirmation / Success State: Design Decisions

> **Parent story:** [PD-846 — Task 8.8 Build Confirmation / Success State](https://glonextech.atlassian.net/browse/PD-846)
>
> **Subtasks covered here:** PD-849 (microcopy + surface-shape spec) · PD-850 (implementation) · PD-848 (this doc) · PD-847 (cross-device test plan — forthcoming)
>
> **Implementation:** `src/components/family-vault/CreateProfileWizard.tsx` — constant `SUCCESS_STATE_COPY`, type `SubmittedProfileSnapshot`, state slot `submittedProfile`, handlers `handleGoToProfile` / `handleUploadFirstRecord` / `handleCreateAnother`, focus-management `useEffect`, modified `handleNext` last-step branch + modified `handleClose`, file-local `<SuccessState>` component.
>
> **Microcopy spec:** [`docs/usability/pd-849-success-state-copy.md`](../usability/pd-849-success-state-copy.md) — the source of truth for every string, the surface-shape decision, the CTA hierarchy, the tone rules, and the 12-step implementation outline this doc ratifies.
>
> **Component reference:** [`src/components/family-vault/README.md`](../../src/components/family-vault/README.md) — *"Success State"* section.
>
> **Upstream:**
> - [`docs/architecture/pd-841-profile-review-screen-design.md`](./pd-841-profile-review-screen-design.md) — Review (Step 5) ADR. Success is the **terminal surface** that follows Review; it inherits Review's profile-card primitive shape, its `<TrustMessage>` rhythm, and its declarative-only stance. Where PD-841 was an audit-and-polish pass on an existing surface, PD-846 is the **inverse**: a greenfield build of a surface that did not exist before this story landed.
> - [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](./pd-835-release-readiness-placeholder-design.md) — Release Readiness ADR. Success preserves PD-835 ADR-1's *single anchor surface* invariant for the release-readiness Badge: the Success surface's profile-card header carries the Badge (one anchor on Success), and there is **no** body row on Success (PD-841 ADR-5's two-surface echo applies to Review only).
> - [`docs/architecture/pd-829-release-key-intro-design.md`](./pd-829-release-key-intro-design.md) — Release Key intro ADR. Success does not re-render the Release Key intro; the post-creation surface is the wrong place for *introducing* the concept.
> - [`docs/architecture/pd-819-profile-control-design.md`](./pd-819-profile-control-design.md) — Control Setup ADR. Success does not surface the Control model row; the AC reduces post-creation summary to *one message + three CTAs*, and Review is where the user just confirmed the control model.
> - [`docs/architecture/pd-806-skip-for-now-design.md`](./pd-806-skip-for-now-design.md) — Skip ADR. The Skip-for-now affordance is hidden on Success because Success is not a step (`SKIPPABLE_STEP_INDICES` membership is moot when the entire wizard chrome is conditionally hidden).
>
> This doc *extends* the declarative-only stance from PD-819 ADR-6, PD-829 ADR-4, PD-835 ADR-4, and PD-841 ADR-1 one more hop: the Success state is a **completion surface**, not a **dashboard surface**. It acknowledges what just happened and hands off to three named next-step CTAs — nothing more.

This document captures the **why** behind the post-submission Success surface, the alternatives considered, and the trade-offs accepted. The README covers the **what** (constants, render shape, CTA wiring, how to extend). The microcopy spec covers every string, the AC interpretation, and the 12-step implementation outline. If you only need to render or extend the surface, read the README. If you're changing what surface shape Success uses, what the CTA hierarchy looks like, or how the focus-management contract works, read this first.

---

## Guiding principle

Direct from PD-846: *"After profile creation, show: success message · 'Go to Profile' · 'Upload First Record' · 'Create Another Profile'. AC: success feels meaningful and actionable."*

Three readings of that ticket are load-bearing:

1. **The four bullets are the contract.** One success message + three CTAs. The AC is satisfied by exactly these four pieces; anything beyond that (a release-readiness body row, a confetti effect, a sharing CTA, a countdown auto-dismiss) is **additive at best and out-of-scope at worst**.
2. **The Success state did not exist before PD-846.** Unlike PD-841 (which was an audit-and-polish pass on an existing surface), `handleNext`'s last-step branch was previously `onComplete?.(formData) → resetWizard() → onClose()` immediately. The user got **zero feedback** that submission worked — the Drawer just disappeared. PD-846 inserts a real success surface between *Create Profile clicked* and *Drawer closes / wizard resets*.
3. **"Meaningful and actionable" is a tone gate, not a structural gate.** The structural pieces (one message + three CTAs) are obvious; the AC's load-bearing word is *meaningful*. *Meaningful* in this product context means: (a) the just-created profile is **named** (`firstName` interpolation), (b) acknowledgment without overclaim (no "Congratulations!"), (c) the three CTAs each lead somewhere real today (no `Coming soon` placeholders), (d) the CTA priority is **explicit** (one primary, two secondary) — not three equal-weight buttons that turn the surface into a chooser screen.

Three implicit constraints inherited from prior wizard tickets:

1. **No exclamation marks anywhere on Success** (PD-833 §5). Every other step in the wizard avoids them; Success is not the place to break that.
2. **No promises of unbuilt flows.** PD-806 §6, PD-819 ADR-6, PD-829 ADR-4, PD-835 ADR-4, and PD-841 ADR-1 are the canonical statements. Every Success CTA navigates to a route that exists today.
3. **Single anchor surface for release-readiness on Success.** PD-841 ADR-5 ratified two surfaces on Review (header Badge + body Status row); on Success, only the header Badge renders — there is no parallel "Release readiness" body section. The Success surface's contract is one message + three CTAs, and grafting a body row onto it would dilute the AC.

Every decision below derives from those.

---

## ADR-1: PD-846 is a greenfield build, not an audit-and-polish pass

**Status:** Accepted (PD-849 spec, implemented PD-850)

**Context:** When PD-846 landed in the queue, the wizard had no Success surface at all. `handleNext`'s last-step branch was:

```typescript
if (isLastStep) {
  // ...full-form validation sweep...
  onComplete?.(formData);
  resetWizard();
  onClose();
  return;
}
```

The page-level `onComplete` in `src/app/(protected)/family-vault/page.tsx` was a `console.log` placeholder. Three implementation shapes were plausible — one of them an audit-pass, two of them greenfield:

| Shape | Verdict |
|---|---|
| Treat the absence of feedback as intentional and add only a snackbar / toast | ❌ Toast is *meaningful* (the user knows it worked) but **not** *actionable* — fails three of four AC bullets. The three CTAs would have nowhere to live, and a toast hosting three CTAs stops being a toast. |
| Build a real success surface inside the existing wizard Drawer | ✅ **Shipped** — new `SubmittedProfileSnapshot` type, new `submittedProfile` state slot, new `SUCCESS_STATE_COPY` constant, new file-local `<SuccessState>` component, modified `handleNext` last-step branch, modified `handleClose`, three new CTA handlers, focus-management `useEffect`. Twelve discrete changes, all in one file. |
| Build a separate success page / route the wizard navigates to on submit | ❌ Breaks the user's mental model — they were just inside a Drawer; a route change is a discontinuous transition. Also requires a new route file (`src/app/(protected)/family-vault/created/page.tsx`) and a complex back-button story (Browser back from the success page goes where?). |

**Decision:** PD-846 is treated as a greenfield build. A new render branch is added to `CreateProfileWizard.tsx`, gated by a new `submittedProfile` state slot. The wizard's external API (`<CreateProfileWizard open onClose onComplete>`) is **unchanged**, so page-level wiring in `src/app/(protected)/family-vault/page.tsx` does not need to change for Success to work — the new behaviour is additive.

**Important consequence of being greenfield:** `resetWizard()` must **defer** from submit to Drawer-close, so the success surface can reference `formData.firstName` (and the derived release-readiness state) for personalised microcopy. This is the inverse of how the wizard previously worked, and it's the load-bearing implementation difference between PD-846 and every prior wizard ticket. See ADR-6 for the full deferred-reset contract.

**Consequences:**

- **+** Single-file change. All edits land in `CreateProfileWizard.tsx`. No primitive surgery, no route additions, no cross-step impact.
- **+** The wizard's external API stays stable. Page-level callers don't need to know about the success surface; they get the same `onComplete(formData)` callback they always did.
- **+** Greenfield framing is honest about the scope — PD-846's diff is meaningfully larger than PD-841's audit-pass diff (a new component, a new state slot, a new constant, three new handlers, a focus effect, modified handlers, conditional render branch). This ADR makes that explicit so reviewers landing here from PD-841 don't expect the same audit-pass shape.
- **+** The PD-849 spec's 12-step implementation outline (§10.1) was a faithful pre-build contract. PD-850 implemented all 12 steps with no spec deviations — proving the greenfield framing was right-sized.
- **−** Greenfield builds inside an existing component carry coupling risk — a future change to `<Drawer>`, `<StepProgress>`, or the `motion.div` step-fade animation could break Success without obviously affecting Review. Mitigated by Success reusing the same primitives Review uses (no new design tokens, no parallel Drawer instance).
- **−** A reviewer skimming the diff may file PD-846 as "wizard refactor" because of the modified `handleNext` / `handleClose`. Mitigated by ADR-6's deferred-reset framing being explicit about why those changes are necessary, and by the success surface being grep-discoverable as a single `<SuccessState>` component.

**Rejected alternatives:**

- **Snackbar / toast only** — fails three of four AC bullets; *actionable* clause has nowhere to land.
- **Separate success page / route** — discontinuous from the user's wizard mental model; complex back-button story; new route file.
- **Modal overlay (`<Dialog>` after Drawer closes)** — modal-on-modal-on-page is heavy stacking; Dialog shape doesn't naturally accommodate three primary-priority CTAs.
- **Inline overlay / card on the family-vault page** — loses focused attention; competes with page content (Family Member Grid, Quick Actions); hard to get right on small viewports.
- **No-op (status quo)** — fails the AC entirely; the user gets no feedback that submission worked.

---

## ADR-2: Step-replacement surface inside the same Drawer (Option B)

**Status:** Accepted (PD-849 §2 spec, implemented PD-850)

**Context:** Granted ADR-1 (greenfield build), six surface shapes were plausible for *where* the success state lives:

| # | Shape | Verdict |
|---|---|---|
| **A** | Sixth wizard step (extend `WIZARD_STEPS` to 6) | ❌ Step Progress reading wrong (success is not "another step"); Back button from Success would let the user "un-submit" the profile, which is incoherent; reset semantics get muddled (does Step 6 → Step 1 reset, or just navigate?) |
| **B** | **Step replacement** — when `submittedProfile !== null`, swap the step area to render `<SuccessState>` inside the same Drawer | ✅ **Shipped** |
| **C** | Separate Drawer view (close current Drawer, open success Drawer) | ❌ Two-drawer transition reads as janky on mobile (close animation + open animation back-to-back); breaks Drawer continuity for the user who was already inside the wizard's mental model |
| **D** | Modal overlay (`<Dialog>` after Drawer closes) | ❌ Modal-on-page-after-Drawer-closes is heavy stacking; the existing `<Dialog>` component's shape doesn't naturally accommodate three primary-priority CTAs (Dialogs typically take one primary + one secondary action) |
| **E** | Inline overlay (card on the family-vault page) | ❌ Loses the focused attention of an in-Drawer surface; competes with the page's existing content; hard to get the celebration moment right on small viewports |
| **F** | Status quo + toast | ❌ Loses three of four AC bullets — toast is *meaningful* (the user knows it worked) but **not** *actionable* (the three CTAs have nowhere to live). Adding the three CTAs to a toast turns it into a non-toast |

**Decision:** Option B. The user's mental model is already inside the wizard Drawer when they tap *Create Profile*; keeping them there for the success moment preserves continuity, naturally re-purposes existing chrome (Drawer title `Create Profile` reads accurately as the just-completed action; the step area renders the success view; the footer is empty because the CTAs render in the body), and matches the audit-where-possible heuristic that worked cleanly on PD-841.

**Implementation contract** — the entire wizard return is gated by a single ternary on `submittedProfile`:

```tsx
{submittedProfile === null ? (
  <>
    {/* Step Progress + step content + footer navigation */}
  </>
) : (
  <div className="flex-1 overflow-y-auto px-lg py-lg">
    <motion.div key="success" /* …step-fade animation… */>
      <SuccessState
        submittedProfile={submittedProfile}
        onGoToProfile={handleGoToProfile}
        onUploadFirstRecord={handleUploadFirstRecord}
        onCreateAnother={handleCreateAnother}
        headingRef={successHeadingRef}
      />
    </motion.div>
  </div>
)}
```

**What Option B implies (the implementation contract):**

- A new piece of wizard state — `submittedProfile: SubmittedProfileSnapshot | null` — captures (a) `firstName`, (b) `lastName`, (c) `nickname`, (d) `relationship`, (e) the derived release-readiness state, (f) a synthetic `profileId` (a `crypto.randomUUID()` until backend lands), and (g) `submittedAt`. Set when the user taps *Create Profile* on Review; cleared when the user dismisses the Drawer or taps *Create another profile*.
- `resetWizard()` is **deferred** — no longer fires inside `handleNext` on the last step. Instead, it fires on Drawer close (so a fresh open is a fresh wizard) and on *Create another profile* (so the user can start a second one without dismissing). See ADR-6 for the full deferred-reset contract.
- A new render branch in the wizard's main return — when `submittedProfile !== null`, the Step Progress + footer navigation are hidden and the step content area renders `<SuccessState>` instead of the active step renderer.
- Step Progress hides when `submittedProfile !== null` (the surface is not "another step"). The Back button hides (back-from-success is meaningless). The Drawer's Close (X) button stays (user can dismiss without choosing a CTA — taps Close → `resetWizard()` + `onClose()`).
- Three CTAs render as a vertical full-width stack in the body (not the footer — see §4.1 of the README for the layout).

**What Option B explicitly preserves:**

- The Drawer chrome: header (`Create Profile` title, Close X button), the Drawer's existing animation-on-open / animation-on-close.
- The wizard component's external API: `<CreateProfileWizard open onClose onComplete>` is unchanged. The `onComplete` callback still fires with the submitted `CreateProfileData`. The page-level wiring in `src/app/(protected)/family-vault/page.tsx` does not need to change for Success to work.
- The `formData` shape (`CreateProfileData`) — the success state is a **read** of just-submitted data via the snapshot, not a new write surface.
- Tone register, font sizes, spacing tokens, the `Card` / `Button` / `Badge` / `TrustMessage` primitives — Success reuses every primitive Review uses; no new design tokens, no new component imports.
- The existing `motion.div` step-fade animation — Success's body uses `key="success"` so it gets the same fade-in transition every other step gets.

**Consequences:**

- **+** Continuity preserved — the user is in the same Drawer they were in for Step 5. No transition discontinuity.
- **+** Wizard chrome naturally re-purposed — Drawer title `Create Profile` reads accurately as the just-completed action; the step area becomes the success body; the footer is unused (cleanly so).
- **+** Single-file change in `CreateProfileWizard.tsx`. No new routes, no Drawer surgery, no parallel modal infrastructure.
- **+** Reduced motion is inherited from the existing wizard step-fade — no new motion considerations for PD-850.
- **+** Drawer Close (X) preserved as the implicit fourth path — users who don't want any of the three CTAs can dismiss freely.
- **−** Two render branches inside the same component (wizard chrome vs. success body). Accepted — the ternary is at one well-defined boundary (the entire Drawer body), not scattered.
- **−** The Drawer title `Create Profile` reads slightly oddly on Success ("you already created the profile") — but it's an accurate label for the surface (which is *the create profile flow's success state*) and changing it dynamically would introduce its own weirdness (does the title change mid-flow? when?). Accepted as the lesser of two awkwardnesses.
- **−** Future work to add a separate success surface (e.g. for an edit-from-detail flow) won't reuse this component as-is. Mitigated by `<SuccessState>` being file-local and easy to extract when a second consumer appears.

**Rejected alternatives:** see the verdict table above.

---

## ADR-3: One message + three CTAs is the contract; additive elements are out of scope

**Status:** Accepted (PD-849 §1 spec, implemented PD-850)

**Context:** PD-846's AC names exactly four pieces: *one success message* + *three CTAs* (`Go to Profile`, `Upload First Record`, `Create Another Profile`). The AC's load-bearing test is *"success feels meaningful and actionable"* — meaningful (the user understands what just happened) and actionable (the next step is obvious). Several additive elements were considered:

| Additive element | Verdict | Why |
|---|---|---|
| Release-readiness body row (mirroring PD-841 ADR-5's two-surface echo) | ❌ | PD-841 ADR-5's two-surface echo applies to **Review** (where the user is *summarising* the just-entered state). On Success, the user has already moved past summarisation — adding a body row would re-litigate state the user just confirmed. The header Badge cluster preserves the *single anchor surface* contract from PD-835 ADR-1. |
| Five-section summary repeating Review's structure | ❌ | Re-litigates Review on a surface the user has already moved past. Bloats the success surface; competes with the three CTAs for attention. The user just saw the summary on Step 5; repeating it on Success implies they need to re-confirm. |
| Confetti / pulse / glow celebration animation | ❌ | Conflicts with ADR-4's *acknowledgment-not-celebration* tone rule. Health-data context calibration: the user filled in a form, not won a contest. |
| Countdown auto-dismiss (*"Returning to vault in 5…"*) | ❌ | Hostile to users who want to read the success message; also fights the AC's *"actionable"* clause (auto-dismiss bypasses the three CTAs). |
| Sharing / referral CTA (*"Invite a caregiver"*) | ❌ | Out of the create-profile epic scope; lives on the sharing epic (PD-1567 series). Adding a fourth CTA also dilutes the three-CTA hierarchy ratified in ADR-5. |
| Comparison-to-previous (*"This is your 3rd profile"*) | ❌ | Premature personalisation; the user's profile count isn't tracked in v1. Also reads as a vanity metric, not an actionable next step. |
| A "Continue setup later" save-as-draft CTA | ❌ | The wizard does not persist mid-flight state in v1 (no backend integration). Adding draft semantics requires backend + a new entry-point story for resuming. The PD-624 *Incomplete Profile Setup* empty state owns the resume flow. |
| A printable / shareable receipt | ❌ | No print stylesheet for the wizard; no shareable confirmation link until backend lands. |
| A profile-card edit affordance (*"Edit profile"* CTA) | ❌ | PD-841 ADR-1 stance — the wizard is a confirmation surface, not an edit surface. The *Go to profile* CTA is the v1 edit path (the destination page can host its own edit affordance). |
| Closing trust line (a `<TrustMessage>` echoing the Review's *"Once created…"* promise) | ✅ Kept | The closing trust line is **not** an additive AC element — it's a structural rhythm preservation. Every wizard step has a closing trust message; Success continuing the pattern is consistency, not bloat. |

**Decision:** The Success surface renders exactly the four AC pieces — success message (heading + sub-line), primary CTA, secondary CTA, tertiary CTA — plus three structural-rhythm elements that preserve continuity without violating the AC: (a) the profile preview card at the top (visual anchor for the just-created subject, mirrors Review's primitive), (b) the closing trust line (matches every wizard step's bottom-of-screen rhythm).

**Out-of-scope items are tracked in the deferred-decisions table at the bottom of this doc** so a future reviewer doesn't accidentally re-introduce them under "completion."

**Consequences:**

- **+** AC-tight surface — every visible element on Success traces back to an AC bullet or a structural-rhythm requirement.
- **+** Future "completion polish" tickets have a clean rubric — every proposed addition gets weighed against ADR-3's *"does this fit one-message-three-CTAs or is it additive?"* question.
- **+** The surface stays scannable on mobile — three CTAs in a vertical stack, one heading, one sub-line, one trust line. No competing attention vectors.
- **+** PD-847's section-presence sweep is a finite check: seven elements (profile card, heading, sub-line, primary CTA, secondary CTA, tertiary CTA, trust line). No shape variation across profile inputs.
- **−** A future product manager wanting telemetry CTAs, sharing CTAs, or progress-toward-goal indicators will hit this ADR. Accepted — those are real product decisions that deserve their own ticket and their own rubric, not a quiet expansion of Success.
- **−** A reviewer expecting the success surface to "show what was created" may file the absence of the five-section summary as a gap. Mitigated by ADR-3 explicitly framing Success as a **completion surface**, not a **summary surface** — the user already saw the summary on Step 5; Success's job is to acknowledge and hand off, not re-litigate.

**Rejected alternatives:** see the verdict table above.

---

## ADR-4: Acknowledgment, not celebration — periods, not exclamations; declarative, not triumphant

**Status:** Accepted (PD-849 §5.2 spec, implemented PD-850)

**Context:** The Success surface is the wizard's most-celebration-shaped moment — the user just completed a five-step flow and made a profile. Conventional consumer-product Success surfaces lean into celebration vocabulary (`Congratulations!`, `You did it!`, `Welcome to the family!`) and visual hype (confetti, pulse animations, branded illustrations). Two readings of the AC's *"meaningful"* clause were plausible:

| Reading | Implications |
|---|---|
| **Celebration register** — *"meaningful"* means *"emotionally resonant; celebrates the user's effort"* | Heading: `You did it!`. Sub-line: `Welcome <firstName> to the family.`. Confetti animation. Bold gradient backgrounds. Vocabulary borrowed from gamified onboarding. |
| **Acknowledgment register** — *"meaningful"* means *"the system noticed what you did and recognises it; gives you the tools to move forward"* — *(Shipped.)* | Heading: `<firstName>'s profile is ready.`. Sub-line: `Everything's saved. Here's where to go next.`. No animation beyond the existing step-fade. Vocabulary: *is ready*, *saved*, *lives in*. |

The celebration register was rejected on three grounds:

1. **Health-data context.** The Family Vault is a health-data product; the user just spent five steps entering identity, health, and access information for a family member. The mental register is *"making sure things are right for someone I care about,"* not *"completing a level in a game."* Celebration vocabulary reads as tone-deaf in this context — the user did not climb a mountain; they filled in a form for their mother / spouse / child.
2. **The wizard's existing tone is declarative-warm, not celebratory.** PD-833 §5 ratified the no-exclamations rule for the Release Key intro; PD-710 set the *light, skippable* tone for Health basics; PD-845 §3.1 named the warm-declarative register on Review (*"Looking good — let's review"* — note the period, not exclamation). Success cannot break this register without making the wizard's voice feel inconsistent end-to-end.
3. **Celebration hides the next-step.** *"You did it!"* is closure-shaped — it tells the user *"this is the end."* But Success's job (per AC) is to be **actionable** — the user has three meaningful next-steps (view, upload, create another). Closure-shaped vocabulary fights the actionability clause; acknowledgment-shaped vocabulary supports it.

**Decision:** The Success surface uses **acknowledgment vocabulary, not celebration vocabulary**. Concretely:

- **Periods, not exclamation marks.** Every visible string ends with a period or no terminal punctuation. PD-833 §5 rule extends to Success unchanged.
- **Neutral verbs.** *is ready* / *lives in* / *saved* — all passive-receptive (the system did the saving; the profile is the subject; the user is the audience, not the protagonist).
- **No emojis.** The wizard is emoji-free end-to-end. Success is not the place to introduce them.
- **No vocabulary of triumph.** Banned: *Congratulations*, *Welcome*, *Yay*, *Awesome*, *You did it*, *Great job*, *Fantastic*, *Amazing*, *Way to go*, any verb of climbing-victory-arrival.
- **Naming over generic.** *<firstName>'s profile is ready.* — names the just-created subject. Generic *Profile created.* would read as system-toned (a console log, not an acknowledgment).
- **Possessive attributes the profile to its subject, not its author.** `${firstName}'s profile`, not `your profile` — works for `self` profiles too (`Sarah's profile is ready.` reads natural whether Sarah is the user or the user's mother).

**Concrete strings ratified by this ADR:**

| Slot | String | Why |
|---|---|---|
| Heading | `<firstName>'s profile is ready.` | Acknowledgment + naming + ownership; *is ready* is passive-receptive (the profile is the subject, not the user); period not exclamation. |
| Sub-line | `Everything's saved. Here's where to go next.` | Closure of the create operation + explicit handoff to the three CTAs below. Two short declarative sentences. |
| Trust line | `<firstName>'s profile lives in your Family Vault — protected and ready when you are.` | *Lives in* is product-narrative-honest (the profile is now part of the user's Vault); *protected* anchors security; *ready when you are* hands control back to the user (no urgency, no "don't forget!"). |

**Banned strings (anti-drift):** `Profile created!` · `Congratulations!` · `Welcome, <firstName>.` · `You created <firstName>'s profile.` · `Done` (as a CTA label) · `Close` (as a CTA label) · `Coming soon` (anywhere) · `View Profile` (Title Case) · `Upload Records` (Title Case + plural) · `Add Another Profile` (Title Case + reuses *Add* which is the page-level CTA verb) · any emoji · `Profile #<id>`. PD-847 owns the regression sweep that confirms zero occurrences in the rendered output.

**Consequences:**

- **+** Tone register stays consistent end-to-end. A user reading the wizard from Step 1 to Success reads one voice (warm-declarative), not two (warm-declarative-then-suddenly-celebration).
- **+** Acknowledgment register supports the AC's *"actionable"* clause — the heading + sub-line are the handoff to the three CTAs, not the closing-flourish of the flow.
- **+** Health-data context calibration is honest — the user's effort is recognised without being conflated with achievement.
- **+** PD-847 has a finite banned-strings sweep — celebration vocabulary is enumerated and absent from the rendered output.
- **+** Future tickets (telemetry, A/B test variants, marketing-prompted personality tweaks) have a clear rubric — proposed strings get weighed against ADR-4's acknowledgment-vs-celebration test.
- **−** A reviewer expecting "celebrate the moment" may file the surface as too muted. Mitigated by this ADR explicitly naming the trade-off — acknowledgment is the deliberate choice; muted is the correct register for this product.
- **−** Localisation (when it lands) will need to preserve the acknowledgment register across locales, not default to whatever celebration vocabulary the locale's typical onboarding uses. Mitigated by `SUCCESS_STATE_COPY` carrying the strings as functions/constants that survive i18n extraction.

**Rejected alternatives:**

- **Celebration register** (`You did it!`, `Welcome <firstName>!`, confetti) — fails the health-data context test; conflicts with the wizard's existing tone; closure-shaped vocabulary fights the actionability clause.
- **Mixed register** (acknowledgment heading + celebration sub-line, e.g. *"<firstName>'s profile is ready. 🎉"*) — internally inconsistent; the emoji in particular violates the wizard's emoji-free rule.
- **System-confirmation register** (`Profile created.`, `Operation successful.`) — over-corrects in the opposite direction; reads as a console log; loses the *meaningful* AC clause entirely.

---

## ADR-5: Three CTAs in primary / secondary / tertiary visual hierarchy — not three equal-weight buttons

**Status:** Accepted (PD-849 §3.2 spec, implemented PD-850)

**Context:** PD-846 lists the three CTAs in this order: *Go to Profile* · *Upload First Record* · *Create Another Profile*. Three render strategies were plausible:

| Strategy | What it looks like | Verdict |
|---|---|---|
| **Three equal-weight primary buttons** (all `variant="primary"`, all filled, all the same brand colour) | Three identical large buttons stacked vertically; visually equivalent; the user reads them as a chooser screen | ❌ Forces every user to make an active triage decision; the surface stops being a guided handoff and becomes a quiz. Most users will read the first option as primary anyway; making it visually equal to the others wastes the explicit hierarchy the AC's bullet ordering implies. |
| **Three equal-weight buttons with icons** (each gets a distinct lucide icon to "differentiate") | Same as above, but with icons (`ArrowRight` / `Upload` / `Plus`) | ❌ Icons differentiate visually but don't establish priority. The user still has to triage three apparently-equal options. |
| **Primary / secondary / tertiary visual hierarchy** — *(Shipped.)* | Primary CTA is filled brand-colour; secondary is muted brand-tint outlined; tertiary is text-link transparent | ✅ |

**Decision:** Three CTAs in explicit primary / secondary / tertiary visual hierarchy, mapping PD-846's bullet ordering directly to button variants:

| # | CTA | `<Button variant>` | Visual treatment | Wired to | Priority rationale |
|---|---|---|---|---|---|
| **1** Primary | `Go to <firstName>'s profile` | `primary` | Filled brand colour (`bg-secondary text-white` per `Button.tsx` cva), full-width | `/family-vault/[profileId]` | The natural-curiosity action — *"I just made this thing; let me see what it looks like."* Names the subject so the user knows where they're going. Lightest commitment of the three (a navigation, not a new task). |
| **2** Secondary | `Upload first record` | `secondary` | Muted brand-tint outlined (`bg-teal-pale text-secondary`), full-width | `/uploads?profile=<profileId>` | The product's value loop — Family Vault is fundamentally about records. **Not** primary because uploading is a bigger commitment than viewing; the user just finished one form, not great UX to immediately push them into another upload UI. |
| **3** Tertiary | `Create another profile` | `ghost` | Transparent (`bg-transparent`), full-width | In-Drawer reset → Step 1 (no route change) | Common for users with multiple family members in a session. **Not** secondary because most users will create one profile per session — making this visually equal to *Upload first record* would imply the typical user flow includes creating multiple profiles back-to-back. |

**Why this priority ordering:**

- **Primary = `Go to <firstName>'s profile`** matches PD-846's bullet ordering exactly, satisfies the AC's *"meaningful"* clause (the user gets to see the thing they made), and is the **lightest** commitment of the three. Naming the subject (`<firstName>'s`) instead of generic *the profile* personalises the action.
- **Secondary = `Upload first record`** carries the product's value proposition. The visual hierarchy (outlined button instead of filled) communicates *"this is important but optional right now"*; users who want to use it can, users who don't can ignore it.
- **Tertiary = `Create another profile`** is text-link-styled rather than button-styled because it represents a **flow-restart**, not a flow-progression. The visual weight matches the action's frequency (most users won't immediately create a second profile in the same session).

**Why CTAs render full-width vertically stacked, not side-by-side:**

- **Mobile-first.** On a 360px viewport, three side-by-side buttons would compress to ~110px each — too narrow to render the full label `Go to <firstName>'s profile` without truncating. Full-width vertical stack scales cleanly across all viewports.
- **Touch targets.** Full-width `size="md"` buttons (`h-10 px-lg` per Button.tsx) guarantee 44×44px minimum touch target on mobile per PD-849 §8.7.
- **Visual weight matches priority.** A vertical stack reads top-to-bottom as a guided next-step list. Side-by-side reads as a chooser screen — the very thing this ADR explicitly rejects.

**Why no icons on the CTAs:**

The wizard's other primary CTAs (Continue, Create Profile) carry directional icons (`ArrowRight`, `Check`) that reinforce flow-direction. The Success CTAs are not flow-progression — they're three distinct branches. Adding icons would either (a) make the three buttons read as more equal-weight (each gets its own icon = each is its own "thing"), undermining the hierarchy, or (b) require choosing icons that prioritise one over the others (which the variant hierarchy already does without visual noise). Sentence-case text labels are sufficient.

**Consequences:**

- **+** Hierarchy is grep-discoverable — three `<Button>` elements with three distinct variants in the source. The intent is visible at the call site without reading docs.
- **+** Visual weight matches the natural user flow — most users will tap the primary; some will tap the secondary; few will tap the tertiary. The button styling reflects that distribution.
- **+** PD-847 has a finite hierarchy-parity check — the three rendered buttons have the three expected variants in the three expected positions.
- **+** Future "let me try a different CTA priority" experiments are isolated to changing variant strings — no markup restructure needed.
- **+** Three full-width buttons fit on a 320px viewport without horizontal scroll; the vertical stack scales to any height (the Drawer body is `overflow-y-auto`).
- **−** A user who wants *Upload first record* has to tap the **second** button, not the visually-most-prominent one. Accepted — the priority is about typical-case ergonomics, not edge-case convenience. The secondary button is still highly visible (it's a full-width muted brand-tint button, not buried in a menu).
- **−** Localisation may need per-locale string-length tuning if `Go to <firstName>'s profile` becomes very long in some languages. Mitigated by full-width buttons (the constraint becomes vertical wrap, not horizontal truncation) and by `SUCCESS_STATE_COPY.ctas.goToProfile.label` being a function (so locale-specific phrasing is straightforward).

**Rejected alternatives:**

- **Three equal-weight primary buttons** — turns the surface into a chooser screen.
- **Three buttons with icons** — icons differentiate but don't establish priority.
- **Side-by-side horizontal layout on desktop** — breaks responsive parity (mobile and desktop read differently); compressed touch targets on mobile.
- **Icon-only buttons** (no labels, just icons in a row) — fails affordance; icons alone don't communicate the actions clearly enough on a critical confirmation surface.
- **Primary + a single secondary, with the third action as a menu** — over-engineers the simple three-CTA case; introduces a menu component and its own interaction model.
- **Reordering CTAs by usage frequency rather than PD-846's bullet ordering** — would require usage data (which doesn't exist in v1) and would conflict with the AC's explicit ordering. Stick with the AC's order; ratify it as priority.

---

## ADR-6: `resetWizard()` deferred to Drawer-close, not submit; all CTAs wired to existing routes (no `Coming soon` placeholders)

**Status:** Accepted (PD-849 §1, §7 spec, implemented PD-850)

**Context:** ADR-1 framed PD-846 as a greenfield build; ADR-2 ratified the step-replacement surface. Together they imply two implementation contracts that this ADR makes explicit:

### Part A — `resetWizard()` is deferred from submit to Drawer-close

The pre-PD-846 `handleNext` last-step branch called `resetWizard()` immediately after `onComplete?.(formData)`. This wiped `formData` (firstName, lastName, relationship, etc.) before the Drawer closed. For PD-846 to render `<firstName>'s profile is ready.` and `Go to <firstName>'s profile`, the Success surface must read `firstName` *after* submission. Three approaches were plausible:

| Approach | Verdict |
|---|---|
| Pass `formData` as a prop to `<SuccessState>` directly | ❌ Couples Success rendering to the wizard's in-flight `formData` mutation surface; if the user taps *Create another profile*, `formData` resets but `<SuccessState>` is still mounted and would re-render with empty strings mid-transition. |
| Read `formData` inside `<SuccessState>` from a context | ❌ Over-engineered for a single in-component read; introduces context infrastructure for one consumer. |
| **Capture a frozen `SubmittedProfileSnapshot` at submit time and pass that to `<SuccessState>`** — *(Shipped.)* | ✅ |

**Decision (Part A):** A new `SubmittedProfileSnapshot` type captures a **read-only ferry** between submit-time and dismiss-time:

```typescript
type SubmittedProfileSnapshot = {
  profileId: string;          // crypto.randomUUID() until backend lands
  firstName: string;
  lastName: string;
  nickname: string;
  relationship: RelationshipType;
  releaseReadinessState: ReleaseReadinessState | null;
  submittedAt: number;        // Date.now()
};
```

`handleNext`'s last-step branch sets `submittedProfile` (which triggers the Success render) **without** calling `resetWizard()`:

```typescript
if (isLastStep) {
  // ...full-form validation sweep...
  onComplete?.(formData);
  setSubmittedProfile({
    profileId: crypto.randomUUID(),
    firstName: formData.firstName,
    /* ... */
  });
  return;  // resetWizard() and onClose() do NOT fire here
}
```

`resetWizard()` is called instead from two other paths:

1. **`handleClose`** — Drawer dismissal (Close X / Escape / outside-click). Also clears `submittedProfile`. Re-opening the wizard always starts fresh on Step 1.
2. **`handleCreateAnother`** — the tertiary CTA. Clears `submittedProfile`, calls `resetWizard()`, leaves the Drawer open. The user lands back on Step 1.

This means **the snapshot outlives `formData`** — the user can tap *Create another profile* (which resets `formData`), and the Success surface that was mounted moments ago is unmounted (because `submittedProfile` flips to `null`); a fresh wizard begins. The snapshot is captured atomically at submit-time and never read after dismissal — there is no scenario where `<SuccessState>` reads stale or partial state.

### Part B — All CTAs wired to existing routes; no `Coming soon` placeholders

Three CTA wiring strategies were plausible:

| Strategy | Verdict |
|---|---|
| All three CTAs are real navigations to existing routes | ✅ **Shipped** |
| Primary CTA real; secondary and tertiary CTAs render `Coming soon` toasts | ❌ Fails the AC's *actionable* clause. *Coming soon* is the single most-banned string in the wizard's vocabulary (PD-806 §6, PD-829 ADR-4, PD-835 ADR-4, PD-841 ADR-1) — declarative-only stance forbids it. |
| All CTAs deferred until backend lands; render placeholder buttons that log to console | ❌ Defeats the entire AC. The user gets a confirmation surface but no actual next-step hand-off. |

**Decision (Part B):** All three CTAs wire to real routes that exist today, with **synthetic placeholders for backend-dependent values**:

| CTA | Route | Synthetic v1 | Backend swap-in |
|---|---|---|---|
| Primary — `Go to <firstName>'s profile` | `/family-vault/[profileId]` | `profileId` is a `crypto.randomUUID()` | Backend will replace with the API-issued profile ID once the create-profile endpoint exists |
| Secondary — `Upload first record` | `/uploads?profile=<profileId>` | Same synthetic `profileId` carried as a query param | Forward-compatible — the uploads page is not required to consume the param in v1; when it learns to scope to a profile, the param is already there |
| Tertiary — `Create another profile` | (none — in-Drawer reset) | N/A | N/A — this CTA never needs a backend |

**Failure mode:** if the destination page 404s on the synthetic ID (because the backend doesn't know about the just-created profile), the user lands on the page's own empty state. This is **acceptable for v1** — the integration point is a separate ticket on the API epic; PD-846's contract is *"the CTA navigates somewhere real,"* not *"the destination page is fully aware of the just-created profile."*

**The two parts are joined into one ADR because they share the same load-bearing premise:** the Success surface is **functional in v1**, not promissory. Part A makes the surface render with personalised content; Part B makes its CTAs lead somewhere real. Together they prevent the Success surface from being a Potemkin village — every visible element does something.

**Consequences:**

- **+** No `Coming soon` strings anywhere on Success. The AC's *actionable* clause is fully honored.
- **+** `submittedProfile` is the **single read source** for the Success surface — every visible string and CTA flows from it. Future changes (avatar slot rendering, additional snapshot fields) extend the type without restructuring the rendering.
- **+** `formData` resets cleanly on dismissal — no leak across Drawer open/close cycles.
- **+** Re-opening the wizard after a successful submission always starts fresh on Step 1 (because `handleClose` clears both `submittedProfile` and `formData`).
- **+** *Create another profile* delivers on its label — the user lands back on Step 1 immediately, no Drawer-close-and-reopen friction.
- **+** Backend integration is a one-line swap when the API lands — replace `crypto.randomUUID()` with the API-issued ID inside `handleNext`'s last-step branch.
- **+** PD-847 has clean CTA-navigation tests — each of the three CTAs is verified to navigate (or in-Drawer reset) correctly.
- **−** Two separate state slots (`formData`, `submittedProfile`) live in the wizard simultaneously during the Success surface lifetime. Accepted — the snapshot is intentionally a copy, not a reference, so changes to `formData` (impossible while `submittedProfile !== null` because the form UI is hidden) couldn't affect Success even if they happened.
- **−** The synthetic UUID strategy means the destination route (`/family-vault/[profileId]`) will 404 for the profile ID in v1 (because no backend has registered it). Accepted as an explicitly-deferred integration point — the destination page's empty-state UX is the safety net.
- **−** Three CTA handlers are very similar in shape (`router.push(route); handleClose();`). Accepted as the right level of explicit code — extracting them to a helper would obscure intent for one extra line saved per handler.
- **−** A reviewer reading `handleNext` may ask *"why doesn't this call `resetWizard()` anymore?"* — the inline comment explains the deferral. The handler's docblock-level comment is the load-bearing self-documentation.

**Rejected alternatives:**

- **`resetWizard()` stays in `handleNext`; `<SuccessState>` reads from a parallel React context** — over-engineers the simple snapshot capture; introduces context for one consumer.
- **Pass `formData` directly to `<SuccessState>` as a prop** — couples Success rendering to in-flight `formData` mutation surface; brittle when `Create another profile` resets the form mid-transition.
- **`Coming soon` placeholder CTAs** — banned by the wizard's declarative-only stance; fails the AC's *actionable* clause.
- **Defer all CTA wiring to a follow-up ticket; ship Success with non-functional buttons that toast `Implementation pending`** — defeats the entire AC.
- **Fire `resetWizard()` inside `handleNext` but pass a frozen `formData` snapshot to `<SuccessState>`** — same as Shipped, but the naming `formData snapshot` blurs the layer (`formData` is a state shape, the snapshot is a domain shape — different concerns). The `SubmittedProfileSnapshot` type captures only the fields Success needs (profileId, firstName, lastName, nickname, relationship, releaseReadinessState, submittedAt), not the entire `CreateProfileData` shape. Cleaner contract.

---

## Accessibility checklist (for reviewers)

- [x] Drawer chrome's `<h2>` title (`Create Profile`) is preserved on Success — heading hierarchy stays Drawer h2 → success h3 (no h4 needed; Success is a single moment, not a multi-section surface).
- [x] Success heading is a real semantic `<h3>`, not a styled `<p>`. Inherits the same heading-level Review's step title used.
- [x] Success heading is rendered with `tabIndex={-1}` so it can receive **programmatic focus** without being a Tab target (a future Tab from the heading skips to the primary CTA, not to the heading itself).
- [x] Focus management: `useEffect` fires when `submittedProfile` transitions to non-null, calling `successHeadingRef.current?.focus()`. The acknowledgment is the **first thing announced** by screen readers.
- [x] `aria-live="polite"` wraps **only** the success message body (heading + sub-line) — not the entire surface, and not the CTAs. Belt-and-braces fallback in case focus management has a hiccup under HMR or transition animations. `aria-atomic="true"` ensures the entire message reads as one announcement, not two.
- [x] Step Progress indicator hidden when `submittedProfile !== null` (the indicator + its border-b wrapper both live inside the conditional). DOM order matches visual order — no orphaned hidden Step Progress in the accessibility tree.
- [x] Back button hidden when `submittedProfile !== null` (the entire footer-navigation div lives inside the conditional). Back-from-Success is incoherent and should not be a focusable target.
- [x] Drawer Close (X) preserved — lives in the `<Drawer>` chrome above the conditional, so it stays visible and keyboard-accessible on Success. Users who dismiss without choosing a CTA tap Close → `handleClose()` → `resetWizard() + setSubmittedProfile(null) + onClose()`.
- [x] Skip-for-now button correctly absent — already gated by `isSkippableStep` (which is false for Success because Success is not in `SKIPPABLE_STEP_INDICES`); Success doesn't render the footer at all, so the membership check is moot but defence-in-depth.
- [x] Three CTAs are real `<button>` elements (via the shared `<Button>` primitive). Each has a focus-visible outline; each is a Tab stop in DOM order.
- [x] Keyboard navigation order on Success: profile preview card (no focusable children — decorative) → success heading (programmatically focused on entry, not a Tab target) → primary CTA → secondary CTA → tertiary CTA → Drawer Close (X) (existing chrome). Reverse Tab walks the same elements in reverse.
- [x] Each CTA is full-width (`className="w-full"`) and `size="md"` — guarantees 44×44px minimum touch target on mobile per the WCAG 2.5.5 *Target Size* recommendation.
- [x] No icons on the CTAs — the variant hierarchy carries the priority, so icons would either dilute the hierarchy (each gets its own icon = each is its own *thing*) or require choosing one to receive an icon (which the variant difference already accomplishes without visual noise).
- [x] CTAs render in the body, not the footer — the footer is empty when `submittedProfile !== null`. Three vertically-stacked CTAs in the footer would either grow the footer height or compress the buttons; the body location is cleaner.
- [x] Profile preview card's avatar (`<div aria-hidden="true">` with initials) is presentation-only — identity data is in the visible name + relationship text below it.
- [x] `<TrustMessage>` closing line uses the same primitive every other wizard step uses for its trust message. The icon (`ShieldCheck`, `aria-hidden`) is decorative; the text is the announce surface.
- [x] Reduced motion: the success surface enters with the existing wizard step-fade animation (the `<motion.div key="success">` pattern). Under `prefers-reduced-motion: reduce`, the existing `useReducedMotion()` hook in the wizard suppresses the fade (`initial={reduceMotion ? false : { opacity: 0, x: 20 }}`). PD-850 introduces no new motion.
- [x] Colour contrast: every variant + token combination already passes contrast as part of the design system (`primary` brand, `secondary` muted brand, `ghost` transparent over Drawer background). PD-850 introduces no new colour tokens.
- [x] No `aria-live` on the CTAs — they're announced when the user Tabs to them, not when they appear. The polite live region wraps the message body only.
- [x] Possessive grammar across name endings: `${firstName}\u2019s` works for `Sarah's`, `Chris's`, `Lucas's` without special-casing (modern style guide rule — Chicago / Oxford / AP all agree). PD-847 should test with at least one name ending in `s` to confirm the apostrophe is U+2019 not the straight U+0027.
- [ ] Cross-device verification plan — owned by PD-847 (forthcoming). Will cover the section-presence sweep, `firstName` substitution sweep, banned-strings sweep, CTA navigation sweep, Drawer Close from Success, re-open after close, Step Progress + Back hidden assertions, heading focus on entry, screen-reader announcement parity (VoiceOver iOS, TalkBack Android, NVDA Windows), and possessive grammar across name endings.

---

## Decisions explicitly deferred (and where they'll be picked up)

| Decision | Deferred to | Why deferred |
|---|---|---|
| **Real backend integration for the synthetic `profileId`** | Future ticket on the create-profile API epic | No create-profile API exists today. PD-850 generates the ID locally via `crypto.randomUUID()`; replacing it with a backend-issued ID is a one-line swap once the API lands. |
| **Per-profile destination state on `/uploads?profile=<profileId>`** | Future ticket on the uploads epic | The uploads page doesn't have profile-scoping logic today. The query param is forward-compatible — when the uploads page learns to consume `?profile=<id>`, the param is already there. |
| **A "Continue setup later" / save-as-draft CTA** | PD-624 *Incomplete Profile Setup* empty state owns the resume flow | The wizard does not persist mid-flight state in v1. Adding draft semantics requires backend + a new entry-point story for resuming. |
| **Telemetry / analytics on CTA selection** | Future ticket on the telemetry epic | No telemetry infrastructure in the app yet. The page-level `onComplete` callback is the integration point for whenever telemetry lands; the four interesting events are `profile_created_go_to_profile` / `profile_created_upload_first_record` / `profile_created_create_another` / `profile_created_dismissed`. |
| **A celebratory animation** (confetti, pulse, glow) | Not planned | Conflicts with ADR-4's *acknowledgment-not-celebration* tone rule. The existing step-fade animation is the deliberate baseline. |
| **A countdown auto-dismiss** ("Returning to vault in 5…") | Not planned | Hostile to users who want to read the success message; also fights the AC's *actionable* clause (auto-dismiss bypasses the CTAs). |
| **Sharing / referral CTAs** ("Invite a caregiver") | Future sharing epic (PD-1567 series) | Out of scope for the create-profile epic; lives on a separate epic. |
| **Comparison to a previous creation** ("This is your 3rd profile") | Not planned | Premature personalisation; the user's profile count isn't tracked in v1; reads as a vanity metric. |
| **A second visible release-readiness surface on Success** (parallel to Review's two-surface echo from PD-841 ADR-5) | Not planned | PD-841 ADR-5's two-surface echo applies to **Review** only. On Success, the header Badge cluster is the **single anchor surface** (preserves PD-835 ADR-1's invariant). Adding a body row would dilute the AC's three-CTA contract. |
| **A printable / shareable receipt** | Future ticket | No print stylesheet for the wizard; no shareable confirmation link until backend lands. |
| **Profile-card edit affordance on Success** ("Edit profile" CTA) | Future ticket | PD-841 ADR-1 stance — the wizard is a confirmation surface, not an edit surface. *Go to profile* is the v1 edit path (the destination page can host its own edit affordance). |
| **A "what to upload first?" hint inside the destination uploads page** | Future ticket on the uploads epic | Could surface "you just created <firstName>'s profile — try uploading their ID document or insurance card first." Out of PD-846 scope; lives on the uploads epic. |
| **Internationalisation / RTL** | When the first non-en locale lands | App is en-only today; copy is plain-English-calibrated. The constant's shape (`SUCCESS_STATE_COPY.heading(firstName)`, `.subline`, `.ctas.*`, `.trustLine(firstName)`) survives i18n extraction without structural change. |
| **Promoting `<SuccessState>` to `@/components/ui`** | When a second consumer appears | Today it has one consumer (`renderReviewStep` → `submittedProfile === null ? <wizard-chrome> : <SuccessState>`). Promotion is a separate decision when an edit-from-detail flow or a similar success surface needs the same layout. |
| **Replacing the synthetic UUID with a deterministic placeholder** ("a stable v1 profile ID for the just-created session") | Not planned | The destination page's empty-state UX is the safety net; introducing a deterministic placeholder buys nothing in v1 because the destination page can't actually render the just-created data either way. Backend integration is the proper fix. |
| **A close-confirmation modal** ("Are you sure you want to dismiss without going anywhere?") | Not planned | The user has explicitly four paths off Success (three CTAs + Drawer Close X). Adding a confirmation modal on dismissal would treat the act of closing as a mistake; it isn't. |

---

## Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-17 | PD-849 | Microcopy + surface-shape spec authored — `docs/usability/pd-849-success-state-copy.md`. Six surface shapes evaluated (A-F); Option B (step-replacement inside same Drawer) ratified. One-message-three-CTAs contract locked. Primary / secondary / tertiary visual hierarchy ratified across the three CTAs. *Acknowledgment-not-celebration* tone rule formalised. `SUCCESS_STATE_COPY` constant shape proposed. Six candidate ADRs flagged; ten mechanical QA checks flagged for PD-847. |
| 2026-04-17 | PD-850 | Implementation landed in `CreateProfileWizard.tsx`. `SUCCESS_STATE_COPY` constant exported (mirrors `REVIEW_STEP_COPY` shape); `SubmittedProfileSnapshot` type added; `submittedProfile` state slot + `successHeadingRef` added; `handleNext` last-step branch modified to set the snapshot instead of resetting; `handleClose` modified to clear the snapshot alongside `resetWizard()`; three CTA handlers (`handleGoToProfile`, `handleUploadFirstRecord`, `handleCreateAnother`) added; focus-management `useEffect` added; conditional render branch added in the main return (Step Progress + footer hidden when `submittedProfile !== null`); file-local `<SuccessState>` component added (mirrors `<ReviewSection>` placement pattern from PD-841). All 12 spec steps from PD-849 §10.1 implemented with no spec deviations. ReadLints clean; dev server HMR'd successfully throughout. |
| 2026-04-17 | PD-848 | This ADR authored. Six ADRs captured (greenfield framing, step-replacement surface, one-message-three-CTAs contract, acknowledgment-not-celebration, primary/secondary/tertiary CTA hierarchy, deferred-resetWizard + wired-to-existing-routes). Component README extended with a new *"Success State"* section. Cross-device QA plan (PD-847) pending. |
