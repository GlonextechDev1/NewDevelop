# PD-2999 — Mobile UX Principles Register

> **Parent story:** [PD-2998 — Task 1.7 — Define Mobile UX Principles](https://glonextech.atlassian.net/browse/PD-2998)
> **Subtask:** [PD-2999 — Document Rationale for Each UX Principle](https://glonextech.atlassian.net/browse/PD-2999)
>
> **Role of this document.** PD-2999 is the **foundational subtask** for PD-2998. It authors the canonical register of mobile UX principles — each with a one-sentence doctrine, rationale, operational levers, testable signals, anti-patterns, and cross-document anchors. Every subsequent PD-2998 subtask (PD-3000 reference guide, PD-3001 validation, PD-3002 refinement) cites this register as its source of truth. This register is also immediately usable by Design Production and design-review forums even before PD-3000 ships.
>
> **Upstream anchors:**
>
> - [PD-2970 v0.1 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) — 4 product-identity pillars (source of principle grounding).
> - [PD-2968 v0.1 — Mobile Core Use Cases](./pd-2968-mobile-use-cases.md) — 24 use cases (primary validation targets for principles).
> - [PD-2974 v0.1 — Use Case Prioritisation](./pd-2974-mobile-use-case-prioritization.md) — 5-dim rubric (adjacent rubric; principles are softer).
> - [PD-2981 v0.1 — Exclusion Criteria](./pd-2981-mobile-exclusion-criteria.md) — 6-dim rubric (adjacent rubric; scope gate).
> - [PD-2984 v0.1 — Role × FG × Permission](./pd-2984-mobile-role-feature-permission-matrix.md) — permission contract (hard gate; principles are the soft gate above it).
> - [PD-2993 v0.1 — Role Visibility Map](./pd-2993-mobile-role-visibility-map.md) — visibility doctrine (hard gate).
> - [PD-2994 v0.1 — Role UI Architecture](./pd-2994-mobile-role-ui-architecture.md) — UI architecture (downstream realisation).
> - [PD-2995 v0.1 — Visibility Technical Requirements](./pd-2995-mobile-visibility-technical-requirements.md) — runtime enforcement.
>
> **Sibling subtasks under PD-2998:** PD-3000 (guide), PD-3001 (validation), PD-3002 (refinement).
>
> **Parent AC (verbatim):** *“app design decisions have a stable UX philosophy.”*

---

## 1. Purpose + scope

### 1.1 What this document is

1. The canonical register of **7 mobile UX principles** (§4), one subsection per principle, each realising a 9-field schema (§3).
2. A **principle-interaction matrix** (§5) resolving tensions and dependencies between principles.
3. A **principle-to-pillar crosswalk** (§6) tying each principle to one or more PD-2970 product-identity pillars.
4. A **testable-signals catalogue** (§7) with measurable proxies per principle.
5. An **anti-pattern register** (§8) — 10 UX no-goes the principles collectively refuse.
6. An **applicability scope** (§9) — which principles are universal, which are shell-scoped (SH-CF / SH-PL / SH-IN), which are FG-scoped.
7. A **cross-document cascade register** (§10) identifying downstream audits after v0.2 ratification.
8. **Open questions** (§11) — 7 DGs (DG-P1..P7) for PD-3001 validation.
9. **Known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), **changelog** (§15).

### 1.2 What this document is NOT

- **Not the reference guide.** PD-3000 authors the *how to apply these at design-review time* guide; PD-2999 authors the *what and why*.
- **Not a validation instrument.** PD-3001 owns validation; PD-2999 lists DGs for that phase.
- **Not a retroactive audit.** PD-2999 names the anti-patterns that the principles refuse; it does not audit whether shipped surfaces comply. That audit is PD-2998 cascade work (§10).
- **Not a permission or visibility doctrine.** Permissions (PD-2984) and visibility (PD-2993) are **hard** gates. UX principles are the **soft** gate — they steer design inside the space that permissions and visibility permit.
- **Not a re-authoring of PD-2970.** Principles are grounded in PD-2970 pillars (§6) but do not restate them.
- **Not copy, tokens, or a design system.** Specific microcopy and tokens are downstream; principles steer their creation.
- **Not a behavioural style guide.** Tone and voice for microcopy already live in the ADR on tone-gate conventions across prior documents; principles touch product behaviour, not voice.

### 1.3 Why this register is necessary

- **Design decisions need a soft rubric.** Permissions and visibility constrain *what is possible*; UX principles constrain *what is desirable*. Without a stable soft rubric, design decisions drift toward the lowest-friction answer at each junction instead of a coherent philosophy.
- **PD-2970 pillars are too abstract to steer a design review.** *Ambient continuity of care* is a pillar; *high-frequency actions reachable in 1–2 taps* is a design-review tool.
- **The 7 principles are load-bearing across the product.** Every mobile shell, every FG, every affordance should pass the 7-check.
- **Audit trail.** When a downstream ADR claims a design decision *reduces cognitive load*, the register lets auditors verify the claim against a definition rather than a platitude.
- **Onboarding for new designers.** The register is the canonical orientation artefact for any new designer joining the mobile product; reading §§4–9 should be enough to steer their first design review.

### 1.4 Workflow position

- **Predecessors.** PD-2970 pillars; PD-2968 use cases; PD-2981 exclusion rubric; PD-2984 permission contract; PD-2993 visibility doctrine; PD-2994 UI architecture; PD-2995 enforcement contract. All Done.
- **This subtask (PD-2999).** Authors the register.
- **Successors.** PD-3000 (reference guide for applying); PD-3001 (validation); PD-3002 (refinement).

### 1.5 Audience

- **Primary.** Design Lead (owns principle adoption in design reviews); Mobile Product Lead (owns cascade into downstream docs).
- **Secondary.** Design Production contributors; Engineering Lead (principle-aware component decisions); Accessibility Lead (P-03, P-05, P-06 a11y implications).
- **Tertiary.** PD-3001 reviewer; Product Manager PMs authoring new tickets (for the PD-2978 template update, §10 cascade); auditors / compliance.

### 1.6 How to read this document

- **Design Lead.** Read end-to-end; commit §§4, 5, 7 to memory.
- **Engineering Lead.** Read §§4 (principle one-sentence doctrines), §7 (testable signals), §9 (shell scope).
- **Accessibility Lead.** Read §§4.3, 4.5, 4.6 fully; skim §§4.1, 4.4.
- **Mobile Product Lead.** Read end-to-end; focus on §§5, 10 for cross-document cascade planning.
- **PMs authoring new tickets.** Read §4 (one-sentence doctrines) + §7 (testable signals); the ticket template (PD-2978) will cite these.

---

## 2. Anchoring

### 2.1 Hard gates vs. soft gates

| Layer | Gate type | Authority | Concern |
|---|---|---|---|
| Role × FG × Permission (PD-2984) | **Hard** | What a role *may* do | Auth |
| Role Visibility (PD-2993) | **Hard** | What a role *sees* | Trust |
| Visibility enforcement (PD-2995) | **Hard** | Runtime correctness | Security |
| UX principles (PD-2999) | **Soft** | Within permitted space, which designs are better? | Product quality |
| Exclusion rubric (PD-2981) | **Adjacent** | Is the feature mobile-appropriate at all? | Scope |
| Prioritisation rubric (PD-2974) | **Adjacent** | How do we rank must-dos? | Sequencing |

Principles never override hard gates. A principle-compelling design that violates a permission is refused by PD-2984. A principle-compelling design that breaches visibility doctrine is refused by PD-2993.

### 2.2 Ordering of gates at design review

Design reviews evaluate a design in gate order:

1. **PD-2984 / PD-2993 / PD-2995** — is the design permitted / visible / enforceable?
2. **PD-2981** — is the feature inside mobile scope?
3. **PD-2974** — does the work align with current priority?
4. **PD-2999** — does the design satisfy the 7 principles?
5. **PD-2994** — is the UI architecture realised faithfully?

Only designs passing 1–3 reach principle review in step 4. Step 5 checks the UI architecture-level realisation.

### 2.3 Principle grounding in PD-2970 pillars

The 7 principles are grounded in the 4 PD-2970 pillars. §6 is the full crosswalk. Short form: every principle must trace to at least one pillar; pillars may trace to multiple principles. No principle stands outside the pillars.

### 2.4 Relationship to use cases (PD-2968)

Every PD-2968 use case (24 total) must pass the 7-check to be considered production-ready. A use case that requires violating a principle is either (a) re-scoped to be principle-compliant, (b) elevated to a DG for PD-3001, or (c) refused.

### 2.5 Relationship to flows (PD-2991)

Intent-indexed flows (PD-2991) are the narrative realisation of principles. A flow that deviates from the principles is either a deliberate anti-pattern register entry (PD-2991 §7) or a flow defect.

---

## 3. Principle schema

Each principle in §4 uses this 9-field schema. Fields are mandatory unless marked otherwise.

| Field | Content |
|---|---|
| **ID** | P-NN stable identifier. |
| **Name** | Short title, sentence case, present-active register. |
| **Doctrine (one sentence)** | The binding statement. This is the quote-citable form of the principle. |
| **Rationale** | Why this principle exists; what problem it solves; what outcome it enables. 2–4 paragraphs. |
| **Scope** | *universal* / *shell-scoped* / *FG-scoped*. Details in §9. |
| **Operational levers** | The concrete design dials the principle turns. 4–6 bullets. |
| **Testable signals** | Measurable proxies that verify the principle. 3–5 signals. |
| **Anti-patterns** | Design patterns the principle explicitly refuses. 3–5 entries. |
| **Cross-doc anchors** | References to PD-2970, PD-2993, PD-2994, PD-2991, PD-2987 where the principle surfaces. |

Each principle subsection in §4 also carries **interaction notes** — how this principle composes with the other six principles when they apply to the same surface.

---

## 4. The seven principles

### 4.1 P-01 — Fewer steps, clearer trust

#### Doctrine

*Every mobile flow reaches its outcome in the fewest reasonable steps while each step makes the trust model more evident, not less.*

#### Rationale

Mobile users act in short, interrupted windows. Every extra step is a drop-off risk, especially for the caregiver / provider / family-manager archetypes who operate under cognitive load (clinical, familial, temporal). Simultaneously, the mobile product carries sensitive records and consent primitives; a frictionless flow that obscures trust is as harmful as a verbose flow that preserves it.

P-01 therefore refuses the false dichotomy between *fast* and *trustworthy*. The principle binds the two: shorter flows must be *also* clearer on trust, and clearer trust disclosures must be *also* shorter flows. Every step collapsed must not lose a trust signal; every trust signal added must not bloat the step count.

Concretely, P-01 steers toward progressively-disclosed trust chrome (trust badges surface when and where they matter, not as a persistent header), one-tap confirmations with inline consequence summaries, and elimination of screens that exist solely for *about to*, *just done*, or *are you sure you want to proceed?* patterns when the action is reversible or the consequences are minor.

P-01 is paired with P-05 (visible trust) — P-01 is the *shorter* half; P-05 is the *clearer* half. Both are required.

#### Scope

Universal. Applies to every shell, every FG, every flow.

#### Operational levers

- **Tap-count budget per flow.** Each PD-2991 flow gets a tap-count budget at design-review time; P-01 is breached if the realised flow exceeds budget.
- **Trust-signal placement.** Progressive-disclosure patterns (badge / inline summary / full disclosure) rather than persistent trust chrome.
- **Reversibility substitution.** Replace confirmation dialogs with reversible actions + undo window wherever consequence class permits.
- **Screen consolidation.** Merge *about-to* and *doing* screens into a single step whenever async work permits.
- **Trust stamps inside flows, not as prerequisites.** A share-out flow does not first force the user to visit a provider-profile page before sharing; the provider identity is disclosed inline at share-approval time.

#### Testable signals

- **S-01-1.** Tap count from entry to outcome ≤ budget (per-flow, set at design review).
- **S-01-2.** Trust-signal-per-step ratio — at least 1 in N steps must expose a trust element, where N is flow length.
- **S-01-3.** Median flow completion time in usability testing.
- **S-01-4.** Drop-off per step < 15% on flows carrying PD-2970 primary intents.

#### Anti-patterns

- **AP-01-A.** Confirmation dialogs for reversible actions.
- **AP-01-B.** Persistent trust chrome that does not adapt to flow context.
- **AP-01-C.** Step-padding for perceived reassurance (e.g. adding a *reviewing your request* screen when the work is instant).
- **AP-01-D.** Trust signals deferred to post-action toasts.

#### Interaction notes

- **P-01 × P-02.** Action-first landing (P-02) lowers entry-to-action steps; P-01 compounds by keeping the onward flow short.
- **P-01 × P-05.** Direct complement; enforced together.
- **P-01 × P-07.** Family-switch flows may require an extra step (P-07); P-01 yields to P-07 in this scope and the extra step must be trust-dense.

#### Cross-doc anchors

- PD-2970 pillar A (ambient continuity of care): short flows preserve continuity in-the-moment.
- PD-2991 F-02 quick-capture, F-04 share-out, F-05 emergency-bundle: tap-count budgets documented per flow.
- PD-2994 §5 affordance rendering: P-01 informs the choice between button vs. row vs. icon for primary actions.

---

### 4.2 P-02 — Action-first, not dashboard-first

#### Doctrine

*Mobile shell landings default to the single highest-intent action for the current role, not a dashboard of metrics, statuses, or tiles.*

#### Rationale

Dashboards are web-first artefacts. They reward users who arrive with exploratory intent in long sessions on large screens. Mobile users arrive with specific intent in short sessions on small screens. A dashboard-first landing imposes a scan-before-act cost on every entry; an action-first landing lets the user satisfy intent on entry.

P-02 is structural, not cosmetic. A *slightly smaller dashboard* is still a dashboard. P-02 demands that the landing-surface primary region expose **the action** (or a ≤ 3-tile action shortlist) ranked for the current role, with secondary surfaces (at-a-glance, activity) below the fold or on adjacent surfaces.

The principle acknowledges that some roles have no single dominant action (e.g. PL-01 receiving-provider whose only act is review-shares). For those roles, the landing *is* the inbox — which is itself an action surface, not a dashboard. The refusal is of *metric-first* and *tile-first* landings, not of inbox-first ones.

P-02 supersedes web-habit design reflexes. A web product may retain a dashboard on mobile, but the *default* on a fresh-mount must be action-primed.

#### Scope

Universal at the landing surface; does not constrain non-landing surfaces.

#### Operational levers

- **Landing-role-action mapping.** Each of the 13 PD-2986 roles has a named primary action exposed on the landing.
- **Dashboard-tile budget.** ≤ 3 tiles allowed in the primary region; more requires design-review explicit waiver.
- **At-a-glance-below-fold.** Read-only status moves below the fold or to adjacent tabs.
- **Empty-landing handling.** When no primary action is available (e.g. provider with no inbound shares), render educational-empty (PD-2994 E2), not a metric dashboard.
- **Notification tray is not the landing.** Notifications live in the top-chrome bell, not the landing surface.

#### Testable signals

- **S-02-1.** Time-to-first-primary-action from app launch ≤ 3s (target; measured in usability testing).
- **S-02-2.** Scroll-to-act rate — landing users who scroll before acting should be < 30% per role.
- **S-02-3.** Landing abandonment rate per role.

#### Anti-patterns

- **AP-02-A.** Multi-card dashboard on SH-CF landing (family dashboard).
- **AP-02-B.** Metric-first hero panels (e.g. *47 profiles, 12 active shares*).
- **AP-02-C.** Landing surfaces that require a tab-switch before any action is reachable.

#### Interaction notes

- **P-02 × P-01.** Action-first landing + short-flow downstream = cumulative reachability gain.
- **P-02 × P-04.** 1–2 tap reachability (P-04) depends on action-first landing to be achievable.
- **P-02 × P-05.** Trust state must still be visible on the landing; P-02 does not exclude trust chrome, it excludes metric chrome.

#### Cross-doc anchors

- PD-2994 §2.2 / §2.3 / §2.4 shell landing compositions (family-home / provider-home / ticket-queue) are P-02 realisations.
- PD-2970 pillar B (mobile as the capture + lookup surface): action-first landings make capture and lookup primary.
- PD-2991 F-01, F-02, F-08 landing-resolving flows.

---

### 4.3 P-03 — Mobile should reduce cognitive load

#### Doctrine

*Every mobile surface is designed to minimise the number of concepts a user must hold in working memory to act safely and correctly.*

#### Rationale

The mobile context has inherently higher extraneous cognitive load than desktop: smaller screens, poorer environmental focus, fragmented attention, higher interruption rate. The product compounds this with its own intrinsic load: medical records, role semantics, family relationships, consent scopes, trust states. A surface designed at parity with web will exceed the user’s working memory budget.

P-03 insists on explicit **load budgeting** — every surface must be designed with a target count of simultaneously-held concepts. When the budget is exceeded, the surface must either (a) split into two surfaces, (b) externalise some state (memory prompts, saved state, resume-where-you-were patterns), or (c) collapse information via summary + drill-down.

P-03 is not anti-information. It refuses *ambient* information that the user need not process to complete the current task. It is equally anti-oversimplification when the simplification discards a trust-load-bearing concept; oversimplified flows that hide consent or role context breach P-03 and P-05 together.

P-03 is the operational principle most cited by Accessibility Lead. Cognitive accessibility is a named WCAG dimension; P-03 gives it a concrete register.

#### Scope

Universal. All surfaces.

#### Operational levers

- **Per-surface concept budget.** ≤ 5 concepts simultaneously visible without scrolling.
- **Memory-externalisation patterns.** Saved-state banners, resume-where-you-were, breadcrumb back-stacks.
- **Progressive disclosure.** Summary → detail → deep-detail hierarchy; do not jump to deep-detail.
- **Scoped terminology.** A screen that introduces a new term must glossary it inline (or link to glossary) within 1 tap.
- **Reduced visual hierarchy simultaneity.** ≤ 2 elements carrying primary emphasis per viewport.

#### Testable signals

- **S-03-1.** On-screen concept count (qualitative, measured by design-review heuristic).
- **S-03-2.** Error rate on usability-testing tasks; high-load surfaces produce wrong-tap and back-tap chains.
- **S-03-3.** Task-completion time without prior tutorial.

#### Anti-patterns

- **AP-03-A.** Surfaces requiring knowledge of a concept introduced on another surface, with no in-context explainer.
- **AP-03-B.** Information-dense summary rows that exceed ~4 data points each.
- **AP-03-C.** Simultaneous presentation of *state*, *action*, *explanation*, and *secondary action* without hierarchy.
- **AP-03-D.** Over-simplification that hides role scope or consent class (P-03 × P-05 joint breach).

#### Interaction notes

- **P-03 × P-05.** Visible trust (P-05) must satisfy P-03’s concept budget; trust chrome that exceeds budget defeats both.
- **P-03 × P-06.** Capture flows (P-06) are highest-cognitive-risk; P-03 rules the capture flow design.
- **P-03 × P-07.** Role-switch (P-07) is a cognitive-load event; P-07 flows must be specifically designed under P-03.

#### Cross-doc anchors

- PD-2970 pillar C (trust without clutter): P-03 is the *without clutter* operational form.
- PD-2994 §6 empty-state patterns: canonical composition refuses concept-dense empty states.
- PD-2994 §8.8 dynamic-type support: content that scales without overflow respects P-03 across accessibility settings.

---

### 4.4 P-04 — High-frequency actions reachable in 1–2 taps

#### Doctrine

*Actions identified as high-frequency for the current role must be reachable from the default landing in at most two taps, and preferably one.*

#### Rationale

Frequency is the actionable proxy for user cost. A daily-used action behind three taps costs the user multiples of a once-a-year action behind three taps. P-04 quantifies the insight: *if you use it often, it must be close*.

*High-frequency* is defined per role via the PD-2991 flow cadence classification. Flows marked *daily* or *weekly* are high-frequency for that role. Flows marked *monthly* or *event-triggered* are not high-frequency; they may be deeper.

P-04 binds to P-02 (action-first landing) — one-tap reachability from a landing requires the landing to *be* action-first. It also binds to P-01 (fewer steps) — reaching the action is only part of the work; completing it must also be short.

The 1–2-tap envelope is deliberate. Zero-tap (*automatic*) is sometimes right but usually surprises the user and violates P-05 (visible trust). Three-plus taps is rejected because each additional tap multiplies abandonment risk on frequent actions.

Some actions that are high-frequency in calendar terms are low-frequency per session (a caregiver who uploads twice a week has a weekly capture action, but within a session, the upload happens once). P-04 is session-aware — a single-session user hits high-frequency actions via landing / tab-bar / quick-action patterns.

#### Scope

Universal doctrine; realisation is shell-scoped (different tabs per shell host different high-frequency actions).

#### Operational levers

- **Landing primary-action CTA.** 1 tap from landing for the single highest-frequency action.
- **Tab-bar composition.** High-frequency actions become tabs; medium-frequency go to *More*; rare go to deep navigation.
- **Quick-action strip.** A persistent row of 2–4 quick actions on the landing, covering the top high-frequency actions.
- **Siri / Widget / lock-screen.** Platform-level zero-tap paths may be offered for the top 1 action per role (opt-in; observes P-05).
- **Deep-link preservation.** High-frequency actions have stable deep-links for muscle-memory typing.

#### Testable signals

- **S-04-1.** Actual tap-depth per action per role (measured; must ≤ 2 for flows marked daily / weekly in PD-2991).
- **S-04-2.** Session-per-action ratio — an action used > once per session is a red flag for nav placement.
- **S-04-3.** Muscle-memory error rate — low error rate on path-to-action suggests P-04 + P-02 compounding.

#### Anti-patterns

- **AP-04-A.** Three-or-more tap path to a daily-cadence action.
- **AP-04-B.** Hiding the primary action in a hamburger menu.
- **AP-04-C.** Zero-tap automation without user consent or trust disclosure (P-04 × P-05 breach).
- **AP-04-D.** Using tab-bar real estate for low-frequency actions (calendar-low, not session-low).

#### Interaction notes

- **P-04 × P-02.** Landing-primary + ≤ 2-tap depth = compounding reachability.
- **P-04 × P-01.** P-04 is the *reach*; P-01 is the *complete*. Both required for low-friction high-frequency actions.
- **P-04 × P-03.** Quick actions must still fit P-03’s concept budget; a quick-action strip with 6 icons breaches P-03.

#### Cross-doc anchors

- PD-2991 cadence field (§4): *daily* / *weekly* flows trigger P-04 mandate.
- PD-2994 §§2.2, 3.1 tab-bar composition: tab compositions encode P-04.
- PD-2994 §2.2 quick-action strip (SH-CF home + quick-capture): canonical P-04 realisation.

---

### 4.5 P-05 — Trust state must be visible without clutter

#### Doctrine

*Every surface must expose the trust state that applies to the content in view — role scope, consent scope, share scope, provenance — without overwhelming the surface.*

#### Rationale

Medical-adjacent trust is not optional in this product. A user looking at a share must know *who the share is with, what it contains, and when it expires*. A caregiver looking at a record must know *their access-scope*. A provider looking at an inbound share must know *the scope granted, not the patient’s full profile*.

However, trust chrome that becomes visual noise defeats itself. A persistent banner on every surface is ignored within days. A modal for every trust change produces modal fatigue. The principle is therefore both-and: trust *must be* visible *and* must be placed / weighted / timed such that the user perceives it when they need it without it becoming background noise the rest of the time.

P-05 is operationalised through:

- **Progressive trust disclosure** (chrome → inline badges → explainer on tap).
- **Contextual trust surfacing** (trust info rises to prominence only when the action about to be taken affects trust).
- **Trust on change, not on read** (a banner appears when a share is granted, not on every subsequent session).
- **Role / scope in chrome, details in surfaces** (the shell label discloses role; the surface discloses scope).

P-05 is the single most-cited principle in anti-pattern refusals across PD-2993 / PD-2994 / PD-2995. It is the philosophical underpinning of the empty-state privacy rule, the redirect-disclosure badge, the aria-describedby disclosure pattern, and the first-tap confirmation dialog.

#### Scope

Universal. Every surface with access-scoped, role-scoped, or share-scoped content is in scope.

#### Operational levers

- **Trust badge hierarchy.** Three weights (shell chrome / surface header / inline affordance) — assigned per trust element.
- **Change-event banners.** Trust-state changes produce a single banner on the next surface mount, then decay.
- **Scope disclosure on tap.** A *why is this here* affordance exposes scope rationale in ≤ 1 tap.
- **Provenance badges.** Content origin (who uploaded, when, via which share) available inline on every record surface.
- **Expiry chrome.** Time-bounded access must show residual time (not just *expires soon*).

#### Testable signals

- **S-05-1.** User recall of role scope in post-usability-test interview — should be accurate ≥ 80% of the time.
- **S-05-2.** Rate of *unexpected access* support tickets — should be near-zero if P-05 is met.
- **S-05-3.** Trust-chrome click-through rate — too high suggests trust chrome is overused; too low suggests it is invisible.

#### Anti-patterns

- **AP-05-A.** Persistent trust banner unchanged across sessions (habituation).
- **AP-05-B.** Trust disclosure only in settings / help, not in-surface.
- **AP-05-C.** Role label shown only at login, not in-shell.
- **AP-05-D.** Expiry notices as toasts (dismissable; missed).
- **AP-05-E.** Silent access-scope expansion (new content appearing without a trust-change event).

#### Interaction notes

- **P-05 × P-03.** Trust visibility must respect cognitive-load budget; over-chromed trust defeats both principles.
- **P-05 × P-07.** Family / role switching is the canonical trust-change event; P-07 flows carry P-05 weight.
- **P-05 × P-01.** Short flows must still expose trust; P-01 does not permit trust erosion.

#### Cross-doc anchors

- PD-2970 pillar C (trust without clutter): P-05 is the direct realisation.
- PD-2993 §7.4 empty-state privacy rule: P-05 × privacy-doctrine joint.
- PD-2994 §5.4 redirect-disclosure badge; §6.5 empty-state privacy; §10 AUI-06: all P-05 realisations.
- PD-2987 role-switch journey: P-05 + P-07 composite flow.

---

### 4.6 P-06 — Scanning and upload must feel effortless

#### Doctrine

*Capture flows (scan, photo, file upload) are designed as the highest-ergonomic, lowest-cognitive-cost surfaces in the product.*

#### Rationale

Capture is the gateway to the mobile product. A user who cannot easily scan a document does not populate their records and does not benefit from the product. A user who scans once and quits mid-flow does not return to try again. P-06 recognises capture’s gatekeeper role and puts it under a higher ergonomic bar than any other flow.

*Effortless* is operationalised: the flow must accommodate environmental imperfection (poor lighting, unsteady hands, one-handed operation, moving subjects), platform hardware heterogeneity (camera quality variance), and cognitive interruption (the user may be in a waiting room, in a car, or on a phone call). The principle binds specific design patterns: auto-edge-detect, auto-rotate, auto-crop, tap-to-focus, multi-page continuation without modal exits, draft-save without confirmation.

P-06 prohibits confirmation dialogs during capture. A confirmation dialog during scan is a drop-off opportunity; the correct pattern is auto-save + user-controlled review later. The principle also prohibits capture flows that exit the camera view to capture metadata; metadata capture happens after the image is secured, not before.

P-06 is PD-2991 F-02 and F-03’s UX contract; the cadence of capture (daily for caregivers) means this principle has compounding value.

#### Scope

FG-scoped — applies to capture-related FGs (FG-CAPTURE, parts of FG-MEDS, parts of FG-PROFILE-edit when a photo is attached). Universal within its FG-scope.

#### Operational levers

- **Auto-everything on first pass.** Auto-edge-detect / auto-crop / auto-rotate / auto-deskew; manual override available but not required.
- **Multi-page continuation.** After the first page, camera returns to capture-ready state without a modal exit.
- **Offline-first capture.** Capture works with no network; upload deferred automatically.
- **Draft autosave.** Any interrupted capture saves as draft; resume pattern is one tap.
- **Metadata later.** Required metadata (document type, date) is captured after the image, not before; optional metadata is deferred to post-save.
- **One-handed ergonomics.** Primary capture affordance sits in the bottom third of screen within thumb reach.

#### Testable signals

- **S-06-1.** First-time-use success rate on scan task without tutorial ≥ 90%.
- **S-06-2.** Average time from *open capture* to *first page saved* ≤ 10s.
- **S-06-3.** Mid-flow abandonment rate < 10%.
- **S-06-4.** Retry rate (same document, multiple captures) < 15%.

#### Anti-patterns

- **AP-06-A.** Capture flows requiring metadata entry before the first image.
- **AP-06-B.** Confirmation dialogs between pages in a multi-page scan.
- **AP-06-C.** Forcing users back to a document-list surface between pages.
- **AP-06-D.** Capture that refuses to operate offline.
- **AP-06-E.** Primary capture button at top of screen out of thumb reach.

#### Interaction notes

- **P-06 × P-01.** Capture is a flow; P-01 tap-count applies compoundingly.
- **P-06 × P-03.** Capture is high-risk for cognitive overload (environmental stress + decision density); P-03 governs capture UI decisions.
- **P-06 × P-04.** Capture is high-frequency for caregiver / family-manager; P-04 makes it 1–2 taps from landing.

#### Cross-doc anchors

- PD-2968 use cases UC-02, UC-03 (capture-driven).
- PD-2970 pillar B (mobile as capture + lookup surface): P-06 is the capture half of the pillar.
- PD-2991 F-02 (quick-capture), F-03 (multi-page capture): flow-level realisation.
- PD-2994 §4 wizard pattern: capture is the canonical wizard realisation; P-06 customises it.

---

### 4.7 P-07 — Family switching must feel safe and obvious

#### Doctrine

*Switching between families or profiles is a first-class action with a visible, unambiguous affordance, an explicit confirmation, and a post-switch state transition users cannot miss.*

#### Rationale

The mobile product’s central complexity for consumer roles is multi-profile cohabitation. A family manager may manage 4+ profiles (partner, two children, elderly parent); a caregiver may manage profiles across two families. The active-profile context is the most load-bearing variable in the consumer shell — every record, every action, every share is scoped to the active profile.

A silent or ambiguous profile switch is a potentially dangerous event. Uploading a document to the wrong profile contaminates records. Sharing the wrong profile’s records to a provider breaches consent. P-07 therefore treats profile-switching with the same UX weight as a role switch (PD-2987 §7 / PD-2994 §7), not as a dropdown selection.

*Safe* means the switch cannot happen silently. *Obvious* means the post-switch state is visually distinct enough that the user notices instantly. The principle realises as:

- **Dedicated profile-switcher affordance** in the top chrome.
- **Confirmation on switch** when unsaved work exists in the current profile context.
- **Post-switch state transition** — the landing surface re-mounts with the new profile’s identity visibly prominent (header avatar, name, colour signature if designed).
- **No silent switches.** Deep-links that target a non-active profile either redirect via a switch (explicit) or refuse.

P-07 is the consumer-shell parallel to PD-2994 §7’s role-switch; the two patterns may share visual treatments (bottom-sheet, confirmation contract) but semantically remain distinct (*role* vs. *profile*).

#### Scope

Shell-scoped — applies to SH-CF (consumer) only. SH-PL and SH-IN do not host multi-profile contexts; the principle is silent there.

#### Operational levers

- **Profile-switcher in top chrome.** Left-side; dropdown or bottom-sheet on tap; never buried in *More*.
- **Active-profile visual signature.** Avatar + name in top chrome; optional per-profile colour tint.
- **Confirmation on pending-state.** If capture is mid-flight, the switch warns before discard.
- **Post-switch banner.** Landing surface shows a single-session banner *now viewing [profile-name]* on first mount after switch; fades after acknowledgement.
- **Deep-link cross-profile.** Refused by default; user may be prompted to switch.

#### Testable signals

- **S-07-1.** Wrong-profile upload rate — should be near-zero; a single event in testing triggers design revisit.
- **S-07-2.** User-reported *I was on the wrong profile* feedback — zero tolerance at v1.
- **S-07-3.** Time-to-notice-switch in usability testing — median < 1s.
- **S-07-4.** Post-switch banner dismissal rate — healthy is ≥ 70% dismissed within 3s (indicates noticed).

#### Anti-patterns

- **AP-07-A.** Silent profile switches via deep-link.
- **AP-07-B.** Profile-switcher as hamburger menu item.
- **AP-07-C.** No visual change on landing after switch (user cannot distinguish contexts).
- **AP-07-D.** Switch affordance with no confirmation for pending capture.
- **AP-07-E.** Profile switcher and role switcher visually identical (PD-2994 §7 reuse without differentiation; breaches P-07’s *obvious* clause).

#### Interaction notes

- **P-07 × P-05.** Profile switch is a trust-critical event; P-05’s change-event banner pattern applies.
- **P-07 × P-01.** Profile switch justifies an extra flow step (confirmation); P-01 yields here.
- **P-07 × P-03.** Switch flow must not overload; concept budget applies.

#### Cross-doc anchors

- PD-2987 §7 role-switch journey: adjacent pattern; visual separation required.
- PD-2994 §7 role-switch UX: reused substrate (bottom-sheet, confirmation), specialised visuals.
- PD-2991 F-16 profile-switch flow: P-07 is its UX contract.
- PD-2968 use cases UC-04, UC-08 (family-manager flows): P-07 underpins.

---

## 5. Principle interactions

Principles compose; some reinforce, some trade off. This table documents the significant interactions; the full 21-pair matrix is deferred to PD-3000 for operational use.

### 5.1 Reinforcing interactions

| Pair | Relationship |
|---|---|
| P-01 × P-04 | *Reach* (P-04) + *complete* (P-01) = low-friction high-frequency flow. |
| P-01 × P-05 | Fewer-steps + clearer-trust are semantically bound; the principle pair is the product of P-01’s doctrine. |
| P-02 × P-04 | Action-first landing is the prerequisite for 1-tap reachability. |
| P-03 × P-06 | Capture is cognitive-heavy by context; P-03’s budget governs P-06’s realisation. |
| P-05 × P-07 | Profile switch is the canonical trust-change event; P-07 inherits P-05. |

### 5.2 Tensional interactions

| Pair | Tension | Resolution rule |
|---|---|---|
| P-01 ↔ P-05 | Trust chrome could bloat a short flow. | P-05 trust signals must use progressive-disclosure patterns; P-05 wins, P-01 resolves via lower-weight trust surfaces. |
| P-01 ↔ P-07 | P-07 demands an extra confirmation step on profile switch; P-01 resists step-padding. | P-07 wins in its scope; the confirmation is part of the safety contract. P-01 ensures the confirmation itself is concise. |
| P-02 ↔ P-05 | Dashboard chrome carries trust disclosure; removing it risks trust loss. | Move trust disclosure into inline, action-adjacent placements. P-02 wins structurally; P-05 wins tactically. |
| P-03 ↔ P-05 | Visible trust adds concepts to the surface. | Budget trust elements as concepts; when budget breaks, split or progressively disclose. Both principles win. |
| P-04 ↔ P-03 | A quick-action strip with many actions raises reachability but breaches concept budget. | Hard cap at ≤ 4 quick actions; above this, move to *More*. |

### 5.3 Resolution protocol (for design-review use)

When two principles collide on a design:

1. **Identify the hard-gate anchor.** If permission / visibility is at stake, the hard gate wins (§2.1).
2. **Identify the protective principle.** If a trust / safety principle (P-05 / P-07) is in the pair, it wins in its scope.
3. **If pair is symmetric.** Apply the tensional-resolution rule from §5.2 table.
4. **If pair is not in §5.2.** Escalate to Mobile Product Lead; result feeds PD-3000 v0.2.

---

## 6. Principle-to-pillar crosswalk

### 6.1 PD-2970 pillars (recap)

- **Pillar A — Ambient continuity of care.** Mobile as the ever-present, low-friction continuation of the user’s care relationship.
- **Pillar B — Capture + lookup as the canonical mobile loop.** Mobile’s primary mode is *add something quickly, find something quickly*.
- **Pillar C — Trust without clutter.** Trust visibility is a non-negotiable, and it is the designer’s job to achieve it without visual noise.
- **Pillar D — Respectful of context.** Mobile sessions are short, interrupted, stressed. Design accepts this rather than resisting it.

### 6.2 Crosswalk table

| Principle | A continuity | B capture + lookup | C trust no clutter | D context |
|---|---|---|---|---|
| P-01 fewer steps + trust | ✓ | ✓ | ✓ | ✓ |
| P-02 action-first | — | ✓ | — | ✓ |
| P-03 reduce cognitive load | — | — | ✓ | ✓ |
| P-04 1–2-tap reach | ✓ | ✓ | — | ✓ |
| P-05 visible trust no clutter | ✓ | — | ✓ | — |
| P-06 effortless capture | — | ✓ | — | ✓ |
| P-07 safe family switching | ✓ | — | ✓ | — |

Every principle traces to at least one pillar. Every pillar is traced by at least three principles. No pillar is orphaned; no principle is unanchored.

### 6.3 Pillar coverage analysis

- **Pillar A.** Covered by P-01, P-04, P-05, P-07 — 4 principles. Continuity is sustained by low-friction-reach and profile-safety.
- **Pillar B.** Covered by P-01, P-02, P-04, P-06 — 4 principles. Capture + lookup loop is the most principle-dense pillar.
- **Pillar C.** Covered by P-01, P-03, P-05, P-07 — 4 principles. Trust-without-clutter is the most architecturally-anchored pillar.
- **Pillar D.** Covered by P-01, P-02, P-03, P-04, P-06 — 5 principles. Context-respect is the most-principle-referenced pillar.

Balanced coverage; no pillar is under-served by the current set of 7.

---

## 7. Testable-signals catalogue

Per-principle signal table for use in design reviews, usability testing, and post-ship analytics. Signals are indicative; specific thresholds are set per-flow at design-review time.

### 7.1 Consolidated signal table

| Principle | Signal ID | Signal | Measurement source |
|---|---|---|---|
| P-01 | S-01-1 | Tap count per flow ≤ budget | Design review |
| P-01 | S-01-2 | Trust-signal-per-step ratio | Design review |
| P-01 | S-01-3 | Median flow completion time | Usability testing |
| P-01 | S-01-4 | Drop-off per step < 15% on primary-intent flows | Post-ship analytics |
| P-02 | S-02-1 | Time-to-first-primary-action ≤ 3s | Usability testing |
| P-02 | S-02-2 | Scroll-to-act rate < 30% | Usability testing + analytics |
| P-02 | S-02-3 | Landing abandonment rate per role | Post-ship analytics |
| P-03 | S-03-1 | On-screen concept count ≤ 5 | Design review |
| P-03 | S-03-2 | Error rate on usability tasks | Usability testing |
| P-03 | S-03-3 | Task completion time without tutorial | Usability testing |
| P-04 | S-04-1 | Tap-depth ≤ 2 for daily / weekly flows | Design review |
| P-04 | S-04-2 | Session-per-action ratio | Post-ship analytics |
| P-04 | S-04-3 | Muscle-memory error rate | Usability testing |
| P-05 | S-05-1 | User recall of scope ≥ 80% | Usability testing |
| P-05 | S-05-2 | Unexpected-access ticket rate | Support analytics |
| P-05 | S-05-3 | Trust-chrome click-through rate | Post-ship analytics |
| P-06 | S-06-1 | First-time scan success rate ≥ 90% | Usability testing |
| P-06 | S-06-2 | Capture-to-save time ≤ 10s | Usability testing + analytics |
| P-06 | S-06-3 | Mid-flow abandonment < 10% | Post-ship analytics |
| P-06 | S-06-4 | Retry rate < 15% | Post-ship analytics |
| P-07 | S-07-1 | Wrong-profile upload rate near zero | Post-ship analytics |
| P-07 | S-07-2 | User-reported wrong-profile feedback = 0 | Support analytics |
| P-07 | S-07-3 | Time-to-notice-switch < 1s | Usability testing |
| P-07 | S-07-4 | Post-switch banner dismissal ≥ 70% within 3s | Usability testing |

### 7.2 Signal-source mix

- **Design-review-time** signals (5): S-01-1, S-01-2, S-03-1, S-04-1. Low-cost, quickly checked.
- **Usability-testing** signals (11): most principle verification happens in moderated testing.
- **Post-ship analytics** signals (7): longitudinal verification; telemetry must instrument to capture.
- **Support-analytics** signals (2): trust-sensitive (S-05-2, S-07-2).

### 7.3 Minimum-viable instrumentation

Post-ship verification requires at minimum:

- Tap-depth-per-primary-action telemetry.
- Flow-completion time per PD-2991 flow ID.
- Capture-flow-state transitions (open / first-image / save / retry / abandon).
- Profile-switch events.
- Support-ticket categorisation (scope / trust / wrong-profile classes).

These instrumentation categories align with PD-2995 §10 telemetry contract and do not add new events.

---

## 8. Anti-pattern register

Ten cross-principle anti-patterns. Each entry names which principle(s) refuse it, the risk if shipped, and the refusal layer (design-review / architecture / runtime).

### 8.1 Consolidated anti-pattern table

| # | Anti-pattern | Principles violated | Risk | Refusal layer |
|---|---|---|---|---|
| APX-01 | Dashboard-first SH-CF landing | P-02 | Low engagement with primary intents; time-to-first-action > 5s | Design review |
| APX-02 | Confirmation dialog on reversible action | P-01 | Drop-off; user fatigue | Design review |
| APX-03 | Persistent trust banner unchanged across sessions | P-05, P-03 | Habituation; banner ignored when it matters | Design review |
| APX-04 | Metadata-before-image in capture | P-06 | Drop-off at capture gate | Design review + UI architecture |
| APX-05 | Silent profile switch via deep-link | P-07, P-05 | Data contamination; trust incident | UI architecture + runtime |
| APX-06 | Role / profile switcher buried in hamburger | P-07, P-04 | Users do not find switch; fall back to wrong-profile acts | UI architecture |
| APX-07 | Tab-bar icon-only for multi-role users | P-03, P-07 | Cognitive load; wrong-shell acts | UI architecture (already in PD-2994 AUI-03) |
| APX-08 | Empty state leaks counts or identifiers | P-05 | Privacy / trust breach | UI architecture + runtime (PD-2993 §7.4 / PD-2995 §9.5) |
| APX-09 | Capture flow exits to list surface between multi-page scans | P-06 | Multi-page abandonment | Design review + UI architecture |
| APX-10 | High-frequency action behind ≥ 3 taps | P-04, P-01 | Reduced usage; drop-off; unmet intent | Design review |

### 8.2 Relationship to earlier anti-pattern registers

- **PD-2993 §9 anti-patterns** are visibility-specific; PD-2999 §8 is principle-specific. Overlap exists (APX-05 ↔ AP-07 cross-profile leakage; APX-08 ↔ AP-03 count leak).
- **PD-2994 §10 AUI anti-patterns** are UI-architecture-specific; PD-2999 §8 is principle-rationale-specific. Overlap exists (APX-07 ↔ AUI-03).
- **No duplication of refusals.** Where an anti-pattern already has a hard-gate refusal (visibility / UI architecture), PD-2999 cites it; it does not re-refuse.

### 8.3 Refusal cadence

Every anti-pattern must be refused at the earliest possible cadence:

- **Design review** (first pass). Most anti-patterns caught here.
- **UI architecture** (PD-2994). Anti-patterns that survive design review are refused at architecture time.
- **Runtime** (PD-2995). Anti-patterns that pose security or privacy risk are also refused at runtime.

A design that breaches an anti-pattern caught at design review is blocked before architecture; PD-2999 is therefore a *first-line-of-defence* document.

---

## 9. Applicability scope

### 9.1 Universal principles

- **P-01** fewer steps + clearer trust.
- **P-02** action-first landing.
- **P-03** reduce cognitive load.
- **P-04** 1–2-tap high-frequency reach.
- **P-05** visible trust without clutter.

These five apply to every shell (SH-CF / SH-PL / SH-IN), every FG, every role.

### 9.2 Shell-scoped principles

- **P-07** family switching. Applies to SH-CF only; SH-PL and SH-IN have no multi-profile concept.

### 9.3 FG-scoped principles

- **P-06** effortless scan + upload. Applies to FG-CAPTURE primarily; FG-MEDS + FG-PROFILE-edit secondarily when image attachment is part of the flow.

### 9.4 Not-scoped examples

Intentional; to prevent future drift:

- **P-02** does not apply to settings surfaces (settings are reachable via *More*, not the landing — they are not the primary entry).
- **P-04** does not constrain rare / calendar-low actions such as licensure-profile update.
- **P-07** does not constrain role-switching (that is PD-2987 §7 / PD-2994 §7 territory).

### 9.5 Scope-boundary anti-pattern

Applying a shell-scoped or FG-scoped principle outside its scope is itself an anti-pattern (e.g. forcing a dashboard-first landing on an inbox surface because of a misreading of P-02). Scope boundaries are load-bearing.

---

## 10. Cross-document cascade register

Eight cascade entries. Each triggers on PD-2998 v0.2 ratification (via PD-3001 sign-off).

| # | Target | Cascade action | Owner |
|---|---|---|---|
| UC-01 | PD-3000 (new) | Author reference guide applying P-01..P-07 at design-review time. | Design Lead |
| UC-02 | PD-2993 v0.2 | Retro-audit §9 anti-patterns vs. §8 APX-* entries; de-duplicate where already covered. | Mobile Product |
| UC-03 | PD-2994 v0.2 | Retro-audit §10 AUI-* entries vs. §8 APX-* entries; cite PD-2999 as principle anchor. | Design Lead |
| UC-04 | PD-2978 v0.2 (ticket template) | Add principle-scoring subsection referencing §4 doctrines + §7 signals. | Mobile Product |
| UC-05 | PD-2981 v0.2 (exclusion rubric) | Add principle-fit as a 7th dimension (optional). | Mobile Product |
| UC-06 | PD-2987 v0.2 (role journeys) | Audit each journey for §4 principle compliance; flag breaches. | Design Lead |
| UC-07 | PD-2991 v0.2 (intent flows) | Audit each flow for tap-count vs. P-01 budget + P-04 depth. | Design Lead |
| UC-08 | New ADR — principle-review cadence | Establish quarterly principle-review cadence post-v0.2 sign-off. | Mobile Product |

---

## 11. Open questions (for PD-3001)

Seven decision gates (DG-P1..DG-P7).

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-P1 | Is 7 the right count of principles? | Yes (7 as authored) | Collapse P-01 and P-05 into one principle *fewer-steps-with-trust* | Expand to 9 by adding *reversible-by-default* + *offline-resilient* |
| DG-P2 | Is P-04 envelope *1–2 taps* or *1–3 taps*? | 1–2 taps (§4.4 default) | 1–3 taps (more realistic for some roles) | 1 tap only (too aggressive) |
| DG-P3 | Is P-03 concept budget of 5 right? | 5 concepts | 7 concepts (less aggressive) | 3 concepts (too aggressive) |
| DG-P4 | Is P-06 FG-scoped or universal? | FG-scoped (§9.3) | Universal | Restricted to FG-CAPTURE only |
| DG-P5 | Does P-07 apply only to SH-CF, or also to SH-PL in a multi-clinic scenario? | SH-CF only (§9.2) | Add SH-PL if multi-clinic support emerges | Restricted to family, not profile |
| DG-P6 | Should the resolution protocol (§5.3) include an explicit Mobile Product Lead veto on tensional pairs? | Default escalates to MPL, no formal veto | MPL has formal veto on non-hard-gate collisions | Design Lead has equal veto |
| DG-P7 | Should testable signals (§7) become v1 instrumentation requirements, or advisory only? | Advisory (design-review + usability + post-ship mix) | Required instrumentation for all S-*-* signals | Design-review-only signals binding; others advisory |

---

## 12. Known limitations

1. **Soft gate.** Principles do not refuse any permission / visibility / security decision; those are PD-2984 / PD-2993 / PD-2995 territory.
2. **Design-review-heavy.** Most verification happens at design-review time; automated enforcement is limited.
3. **No automated tap-depth audit.** P-04 verification is currently design-review + usability-testing; an automated navigation-graph audit is future work.
4. **No per-principle training module.** Onboarding of new designers is assumed through register-reading; a training module is not authored here.
5. **No quantitative thresholds on §7 signals.** Thresholds are set per-flow at design-review time; the register does not globally set them.
6. **No principle-coverage index.** A coverage index showing which principles each shipped feature satisfies is future work; it would be the retroactive audit instrument.
7. **Non-English considerations deferred.** Principles are authored English-first; localisation implications (e.g. P-03 concept-budget in language-dense scripts) are future work.
8. **Accessibility-principle overlap.** P-03 overlaps cognitive-accessibility doctrine; formal WCAG mapping deferred to a joint accessibility doc.
9. **Zero-tap Siri / widget patterns under-specified.** P-04 mentions them as levers; detailed pattern authoring is future work.
10. **Principle-interaction matrix is 5-pair, not 21-pair.** §5 covers only the significant pairs; the full 21-pair matrix is PD-3000’s operational territory.

---

## 13. Self-acceptance gate

10-item self-check.

1. 7 principles authored with 9-field schema (§§3, 4). ✓
2. Rationale (2–4 paragraphs) per principle. ✓
3. Principle-interaction matrix (§5) covering reinforcing + tensional pairs + resolution protocol. ✓
4. Principle-to-pillar crosswalk (§6) with every principle tracing ≥ 1 pillar. ✓
5. Testable signals catalogue (§7) with source-mix coverage. ✓
6. Anti-pattern register (§8) with 10 entries and relationship to earlier registers. ✓
7. Applicability scope (§9) with universal / shell-scoped / FG-scoped classification + not-scoped examples + scope-boundary anti-pattern. ✓
8. Cross-document cascade register (§10) with 8 downstream triggers. ✓
9. Open questions (§11) with 7 DGs for PD-3001. ✓
10. Known limitations (§12) with 10 items. ✓

All 10 checked.

---

## 14. Handoff

### 14.1 To PD-3000 (reference guide)

- Inherits §4 principle doctrines and §7 signals.
- Extends to a design-review checklist, a per-FG application table, and the full 21-pair interaction matrix.
- UC-01 cascade assigns authorship to Design Lead.

### 14.2 To PD-3001 (validation)

- 7 DGs (§11) anchor the validation questionnaire.
- Stakeholder register expected to match doctrine-validation precedent (Mobile Product / Design / Engineering / Accessibility / Clinical / Privacy + Compliance / Support at minimum).

### 14.3 To PD-3002 (refinement)

- Receives stakeholder feedback; graduates PD-2999 to v0.2 via amendment register.

### 14.4 To Design Lead

- Immediate use: this register is immediately citable at any design review from v0.1 publication.
- Pre-v0.2: acknowledge that DG-P1..P7 may shift specifics (e.g. P-04 envelope).

### 14.5 To Engineering Lead

- §7 minimum-viable instrumentation (§7.3) aligns with PD-2995 §10; no new events needed.
- §10 UC-04 cascade will modify PD-2978 ticket template; principle-scoring enters the ticket-creation seam.

### 14.6 To Accessibility Lead

- P-03 is the cognitive-accessibility anchor; WCAG cognitive-criteria mapping is a §12 known limitation (future doc).
- P-05 + P-07 anchor disclosure-pattern requirements across shells.

### 14.7 To Mobile Product Lead

- Owns §10 cascade planning post-PD-3001 sign-off.
- Owns §11 DG resolution decisions if §5.3 protocol escalates.

### 14.8 To PMs authoring new tickets

- Cite principle IDs in ticket rationale.
- Use §7 signals as acceptance criteria hints.
- Await PD-2978 v0.2 template for formal scoring.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2999 | 2026-04-22 | Initial register (framework-agnostic). 7 principles authored with 9-field schema (§3): P-01 fewer steps + clearer trust, P-02 action-first landing, P-03 reduce cognitive load, P-04 1–2-tap high-frequency reach, P-05 visible trust without clutter, P-06 effortless scan + upload, P-07 safe family switching (§4). Anchoring doctrine (§2) distinguishing hard gates (PD-2984 / PD-2993 / PD-2995) from the soft gate (PD-2999) and adjacent rubrics (PD-2974 / PD-2981). Principle-interaction matrix (§5) covering 5 reinforcing + 5 tensional pairs with a 4-step resolution protocol. Principle-to-pillar crosswalk (§6) tying all 7 principles to the 4 PD-2970 pillars; balanced coverage confirmed. Testable-signals catalogue (§7) with 24 signals across design-review / usability-testing / post-ship-analytics / support-analytics sources + minimum-viable instrumentation aligned with PD-2995 §10. Anti-pattern register (§8) with 10 APX-* entries, mapped principles, and refusal-layer assignment + relationship to PD-2993 §9 + PD-2994 §10 registers without duplication. Applicability scope (§9) with 5 universal + 1 shell-scoped + 1 FG-scoped principles, not-scoped examples, scope-boundary anti-pattern. Eight-entry cross-document cascade register (§10: UC-01..UC-08) including PD-3000 authorship, PD-2993 / PD-2994 retro-audits, PD-2978 template update, PD-2981 optional dimension, PD-2987 / PD-2991 audits, principle-review cadence ADR. Seven DGs (§11: DG-P1..P7) for PD-3001. Ten known limitations (§12). 10-item self-acceptance gate (§13, all ✓). Handoff to PD-3000 / PD-3001 / PD-3002 / Design Lead / Engineering Lead / Accessibility Lead / Mobile Product Lead / PMs (§14). |
