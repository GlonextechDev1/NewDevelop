# PD-3005 — Mobile Trust Principles Register

> **Parent story:** [PD-3003 — Task 1.8 — Define Mobile Trust Principles](https://glonextech.atlassian.net/browse/PD-3003)
> **Subtask:** [PD-3005 — Draft Clear Definitions and Examples for Each Trust Principle](https://glonextech.atlassian.net/browse/PD-3005)
>
> **Role of this document.** PD-3005 is the canonical register of mobile trust principles for the product. It establishes per-principle doctrine, rationale, operational levers, testable signals, anti-patterns, and cross-document anchors. It is the upstream source of truth cited by PD-3004 (operational guide), PD-3007 (validation playbook), PD-3006 (refinement protocol), and all downstream design + engineering work that surfaces trust state.
>
> **Upstream anchors (authoritative):**
> - **Hard gates:** [PD-2984 permissions matrix], [PD-2993 role visibility map], [PD-2995 visibility technical requirements]. Trust principles render the *perception* of what hard gates enforce.
> - **UX principles:** [PD-2999 v0.1 register](./pd-2999-mobile-ux-principles-register.md) — especially P-05 *visible trust* and P-07 *safe family switching*. Trust principles are the domain-specific substrate of P-05.
> - **Strategic base:** PD-2970 (pillars), PD-2976 / PD-2981 (exclusions), PD-2983 (roles), PD-2988 (intents), PD-2991 (flows), PD-2994 (UI architecture).
>
> **Parent AC (verbatim):** *“trust is embedded into mobile design logic from the start.”*
>
> **Sibling subtasks under PD-3003:** PD-3004 (guide), PD-3007 (validation), PD-3006 (refinement). PD-3005 is the foundation; all three depend on it.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **register of 7 mobile trust principles**, each with a 9-field schema identical to PD-2999’s schema for citation consistency.
2. A **principle-interaction matrix** (reinforcing / tensional / orthogonal) among the 7 trust principles.
3. A **cross-register matrix** mapping each trust principle to each PD-2999 UX principle.
4. A **consolidated testable-signals catalogue** (≥3 signals per principle, ≥21 total).
5. A **trust-anti-pattern register** (TPX-01..TPX-12) enumerating prohibited trust-rendering patterns.
6. A **pillar crosswalk** mapping trust principles to PD-2970 product-identity pillars.
7. A **resolution protocol** for trust × UX-principle collisions.
8. An **applicability scope** (universal / shell-scoped / FG-scoped).
9. A **cross-document cascade register** of downstream docs that must update on PD-3005 version bumps.
10. **7 DGs** (DG-T1..DG-T7) for PD-3007 validation, **10 known limitations**, **self-acceptance gate**, **handoff**, **changelog**.

### 1.2 What this document is NOT

- **Not a replacement for hard gates.** PD-2984 / PD-2993 / PD-2995 remain authoritative for *what is allowed*; trust principles govern *how the allowed / disallowed state is communicated to the user*.
- **Not a restatement of PD-2999 P-05.** P-05 remains the surface-level UX principle (*visible trust without clutter*); this register is the domain-deep substrate that P-05 points into.
- **Not a microcopy catalogue.** Operational levers reference microcopy conventions; exact copy lives downstream (PD-3004 §7 and tone-gate convention docs).
- **Not a ticket backlog.** Downstream tickets are seeded via §11 cascade register + the PD-2978 ticket template (post PD-3007 validation).
- **Not a visual-design system spec.** Components and tokens live in PD-2994 + the design-system catalogue.
- **Not an audit log / data-retention spec.** Telemetry emission and provenance storage are engineering contracts owned elsewhere; trust principles merely reference them.

### 1.3 Why this register is necessary

- **Healthtech trust cannot be implicit.** Without a register, trust-rendering decisions recur ad hoc in every design review; inconsistency is the default state.
- **The 6 trust rules in PD-3003 need schema-rigour.** A bullet list is citable but not auditable; a register with per-principle signals and anti-patterns is both.
- **PD-2999 P-05 is deliberately thin on domain specifics.** P-05 establishes *trust must be visible*; this register establishes *which trust, at which surface, with which signals, under which collision rules*.
- **Cross-document coupling is dense.** Trust principles touch PD-2984 (who can do what), PD-2993 (who sees what), PD-2994 (how it appears), PD-2995 (how it enforces), PD-2991 (how flows surface state), PD-2999 (soft-gate overlay). A central register prevents trust-semantics drift across these docs.
- **Regulatory + clinical risk.** Draft-vs-final medical distinction, record-ownership clarity, destructive-action safety, and provenance preservation are not stylistic choices; they are safety contracts.

### 1.4 Workflow position

- **Predecessors.** Hard gates (PD-2984 / PD-2993 / PD-2995) ratified; PD-2999 v0.1 authored; PD-2994 v0.1 authored.
- **This subtask.** PD-3005 foundational register authored.
- **Successors.**
  - **PD-3004** — operational companion (reference guide) built on this register.
  - **PD-3007** — validation playbook ratifies PD-3005 + PD-3004 as a bundle.
  - **PD-3006** — refinement protocol governs amendments to both.

### 1.5 Audience

- **Primary.** Design Lead, Mobile Product Lead, Privacy / Compliance Lead (owns trust-doctrine review), Clinical Advisor (owns clinical-safety review).
- **Primary.** Engineering Lead (implements trust-rendering; owns telemetry emission per §5 operational levers).
- **Secondary.** QA Lead (owns testable-signals measurement).
- **Secondary.** Accessibility Lead (reviews trust-rendering for non-visual trust cues).
- **Tertiary.** PMs authoring new tickets; downstream-doc authors (PD-2994 / PD-2991 / PD-2978) citing this register.

### 1.6 How to read this document

- **First-time read.** §§1–4, then §§7 + 9 for operational impact. §§5–6 + §8 for reference.
- **Design review.** §§4 (principle doctrine) + §7 (TPX anti-pattern register) — read via PD-3004 which operationalises this.
- **Amendment work.** §§3 schema + §9 resolution protocol + §10 scope + §11 cascade register.
- **Onboarding.** §§1, 2, 4, 7, 9 as orientation.

---

## 2. Anchoring — relationship to surrounding doctrine

### 2.1 Hard gates vs trust principles

- **Hard gates (PD-2984 / PD-2993 / PD-2995)** answer *is this allowed?* (permission, visibility, enforcement).
- **Trust principles (this document)** answer *how is the allowed / disallowed state rendered so the user correctly perceives it?*
- **Example.** PD-2984 CF-04 viewer cannot edit a record — the hard gate. PD-2993 CF-04 sees a read-only surface — the visibility verb. PD-3005 T-02 (unambiguous ownership) + T-04 (private/shared/visible clarity) govern *how the surface communicates read-only scope and ownership to the viewer* so they cannot mistakenly believe they can edit.

### 2.2 UX principles vs trust principles

- **PD-2999 P-05 *visible trust*** is the surface-level UX principle. It says trust must be visible without clutter; it does not enumerate *which* trust states count, or *how* they are rendered in domain-specific contexts.
- **Trust principles** are the domain-specific substrate. They enumerate trust states, render-contracts, and anti-patterns per surface class.
- **Example.** P-05 says *expiry is visible*. T-06 (critical provenance preserved) specifies *what provenance accompanies an expiring share*: granting user, date, scope, expiry clock, revocation path.

### 2.3 Trust principles vs tone-gate conventions

- **Tone-gate conventions** govern *how copy sounds* (sentence case, present-active, no exclamations, curly apostrophes, em-dashes, no second-person in clinical prose). Inherited from PD-2965 / PD-2971 / PD-2976 / PD-2983 / PD-2988 / PD-2992 / PD-2998.
- **Trust principles** govern *what semantic content the copy must convey* (scope, source, expiry, ownership, draft/final state, reversibility, consent).
- **Interaction.** A violation of tone-gate is a refusal-at-author issue; a violation of trust principle is a refusal-at-design-review issue. Both are refusals.

### 2.4 Trust principles vs APX-03 / APX-05 / APX-08 in PD-2999

- **APX-03** (persistent unchanged trust banner): a trust-rendering anti-pattern currently sitting in PD-2999 §8. On PD-3005 graduation, PD-3004 §6 takes over TPX handling for trust-specific anti-patterns; PD-2999 APX-03 will cross-reference but continues to live in the UX register as a universal soft-gate anti-pattern.
- **APX-05** (silent profile switch via deep-link) and **APX-08** (empty state leaks counts / identifiers): the same pattern applies — referenced from both sides, source of truth migrates to PD-3004 for trust specifics.
- **Cascade.** First PD-2999 MINOR bump post-PD-3005 graduation should cross-link APX-03 / APX-05 / APX-08 to TPX-* equivalents.

### 2.5 Scope of the register

- **In-scope.** Any user-perceivable state that carries trust meaning: profile identity, record ownership, draft-vs-final status, private/shared/visible status, destructive-action safety, provenance, expiry, consent.
- **Out-of-scope.** Backend integrity (checksum, signed-payload, crypto provenance) — engineering concerns that enable trust but do not themselves render it. Trust principles reference these as upstream dependencies.

---

## 3. Per-principle schema — 9 fields

Same 9-field shape as PD-2999 §3 so downstream citations and cross-register queries work identically.

| Field | Description |
|---|---|
| ID | `T-NN` zero-padded. |
| Name | Short imperative phrase (present-active, sentence case). |
| Doctrine sentence | One-sentence statement of the principle. |
| Rationale | Why it exists; what failure mode it prevents. |
| Scope | Universal / shell-scoped / FG-scoped / role-scoped. |
| Operational levers | Design-side + microcopy-side + engineering-side mechanisms. |
| Testable signals | Measurable behaviours that validate the principle (≥3). |
| Anti-patterns | TPX-* references prohibited under this principle (≥2). |
| Cross-doc anchors | PD-* citations upstream (hard gates) and downstream (cascade). |

### 3.1 Schema discipline

- **Every principle carries all 9 fields.** A principle missing a field is not register-ready.
- **IDs are stable across versions.** Renumbering requires a MAJOR bump (per PD-3006 §5 when that exists; interim: co-chair decision).
- **Doctrine sentence is the load-bearing field.** Designers and engineers cite the doctrine verbatim; it is the minimum surface of the principle.

---

## 4. The 7 trust principles

### 4.1 T-01 — Active profile disclosure

- **Doctrine.** At every moment, the active profile is visible to the user, without friction, without ambiguity.
- **Rationale.** In a multi-profile consumer shell (SH-CF), a hidden or weak active-profile indicator leads to the canonical trust failure: capturing a record into the wrong profile, acting on behalf of the wrong family member, or sharing from the wrong identity. This is a safety-critical loss of context.
- **Scope.** SH-CF universal; silent for SH-PL / SH-IN (no profile concept).
- **Operational levers.**
  - **Design.** Top-chrome profile indicator (avatar + name) on every SH-CF surface; mirrored in bottom-sheet modal headers; post-switch banner on mount.
  - **Microcopy.** *Now viewing [profile-name].* Present-active, scope-bound. Never *switched successfully*.
  - **Engineering.** Profile-context assertion in every client-side render; emit `trust.profile.active_disclosed` telemetry per surface mount.
- **Testable signals.**
  - Active-profile indicator visible (not clipped, not behind scroll) on ≥ 99 % of SH-CF surface mounts (measurable via instrumented screenshot audit).
  - Post-switch banner renders within 400 ms of switch commit on 95 th-percentile devices.
  - User surveys: *“do you always know which profile you are viewing”* ≥ 95 % strongly agree.
- **Anti-patterns.** TPX-01 profile indicator only in *More* menu; TPX-02 icon-only active-profile indicator without name for multi-profile users; TPX-05 silent profile switch via deep-link without disclosure.
- **Cross-doc anchors.** PD-2994 §7 role-switch UX; PD-2999 P-07 safe family switching; PD-2993 SH-CF shell morphology; PD-2995 §6 shell-selection.

### 4.2 T-02 — Unambiguous record ownership

- **Doctrine.** Every record in the system declares, to every user who can see it, which profile it belongs to, who created it, and who currently holds it.
- **Rationale.** Ownership ambiguity corrupts the care trail: a medication record attributed to the wrong profile creates a false medical history; an inbound share whose origin is unclear cannot be trusted; a capture whose uploader is ambiguous cannot be validated. Ownership is the foundation on which every other trust statement rests.
- **Scope.** Universal across SH-CF / SH-PL / SH-IN; any surface rendering a record.
- **Operational levers.**
  - **Design.** Per-record ownership row (owner profile + creator + custodian if different) in every detail surface; list surfaces show owner profile in the primary row slot.
  - **Microcopy.** *Belongs to [profile-name]* / *Created by [user-name], [date]* / *Held by [custodian-name]*.
  - **Engineering.** Ownership fields are first-class in the record schema; missing values fail closed (surface refuses to render rather than render as *unknown*).
- **Testable signals.**
  - Zero records rendered without an owner attribution in production (CI assertion on record-render unit tests).
  - Usability test: user correctly identifies owner of 100 % of shown records in a 5-record test set.
  - Engineering contract: no PR merging with a record-render path that tolerates null owner.
- **Anti-patterns.** TPX-03 record rendered with null / unknown owner; TPX-04 owner field truncated below fold without overflow affordance.
- **Cross-doc anchors.** PD-2984 record-permission cells; PD-2994 §5 surface-root patterns (detail surface); PD-2995 data-contract requirements; PD-2978 ticket template (record-class fields).

### 4.3 T-03 — Draft vs final distinction for medical outputs

- **Doctrine.** Any medical output (prescription, lab result, clinical note, referral) visually and semantically distinguishes its draft state from its finalised state at every rendering surface.
- **Rationale.** A draft medication list misread as final is a dosing risk. A lab result viewed while still *pending verification* and interpreted as confirmed is a diagnostic risk. Final-state ambiguity is a healthtech red line.
- **Scope.** FG-MEDS, FG-INBOX (when medical content is inbound), FG-SHARE-IN (when medical), FG-BROWSE (when medical content); any surface that can render a clinical artefact.
- **Operational levers.**
  - **Design.** Persistent *draft* chrome on all non-finalised medical artefacts (colour + icon + label strip, not a single cue); finalisation introduces a distinct chrome change (banner removed, icon changes) that is never reversible silently.
  - **Microcopy.** *Draft — not clinically released* / *Final — released [date] by [provider]*. Never *pending*, which is ambiguous.
  - **Engineering.** State field (draft / final / superseded) is a first-class property; render pipeline refuses to render without it; telemetry `trust.medical.state_disclosed` on mount.
- **Testable signals.**
  - Clinical-advisor audit: 100 % of tested medical surfaces correctly distinguish draft vs final within 2 seconds of view.
  - Zero surfaces render a medical artefact without a state label (CI assertion).
  - Usability test (clinical users): 100 % correctly classify draft vs final in a 10-item blind set.
- **Anti-patterns.** TPX-06 colour-only distinction (accessibility and ambiguity risk); TPX-07 state label hidden inside expandable accordion; TPX-08 final state rendered without provenance (see T-06).
- **Cross-doc anchors.** PD-2984 medical-record-edit permissions; PD-2994 §5 detail surface for clinical artefacts; PD-2995 §6 state-change propagation; PD-2988 clinical-decision intents (IN-04, IN-05).

### 4.4 T-04 — Private / shared / visible clarity

- **Doctrine.** Every surface that can render a record with a non-private scope declares that scope inline, at the record level, with equal visual weight to the record’s primary content.
- **Rationale.** Users routinely misjudge whether a record is private-to-profile, shared-with-provider, shared-with-family, or visible-via-emergency. Acting on a record without correctly understanding its scope leads to inadvertent oversharing (capturing into a shared scope thinking it is private) or withheld sharing (believing a record is already shared when it is not).
- **Scope.** Universal; every FG that renders record content.
- **Operational levers.**
  - **Design.** Per-record scope badge in list surfaces; scope chrome band in detail surfaces; scope preview in capture and share flows before commit.
  - **Microcopy.** *Private to this profile* / *Shared with [N] provider(s) — tap to see* / *Visible via emergency bundle* / *Shared with family, read-only*. Explicit, never *access controlled* or *restricted*.
  - **Engineering.** Scope descriptor computed at render time from the authoritative permission + sharing graph; telemetry `trust.scope.disclosed` per render.
- **Testable signals.**
  - Usability test: 100 % of users correctly identify the scope of 10 shown records within 3 seconds each.
  - Zero records rendered without a scope badge in any list surface (CI assertion).
  - Survey: *“before sharing, it is clear to me whether the record is already shared”* ≥ 90 % strongly agree.
- **Anti-patterns.** TPX-09 scope hidden in a secondary tab or below fold; TPX-10 scope badge identical for private and shared; APX-08 (PD-2999) inheritance — empty state must not leak scope-as-count.
- **Cross-doc anchors.** PD-2984 share-scope matrix; PD-2993 FG-SHARE-OUT / FG-SHARE-IN visibility; PD-2994 §5 share-surface patterns; PD-2991 share-out intent flows; PD-2999 P-05 visible trust.

### 4.5 T-05 — Destructive-action safety

- **Doctrine.** No single, unconfirmed gesture can cause loss of user-owned content. Destructive actions are reversible (undo-window), confirmed (explicit intent), or both.
- **Rationale.** On mobile, accidental gestures (swipe-too-far, fat-finger on delete, long-press misfire) are common. A destructive action that is both irreversible and unconfirmed is a trust liability; users will stop trusting the app with records they care about.
- **Scope.** Universal; applies to any action that deletes, archives, unshares irrevocably, or transforms content in a non-reversible way.
- **Operational levers.**
  - **Design.** Reversible destructive actions: undo-toast (≥ 5 seconds) with clear undo affordance, no confirmation dialog. Irreversible destructive actions: explicit confirmation dialog with typed or double-tapped confirmation; never one-tap. Intermediate actions (e.g. revoke share): single confirmation with clear consequence preview.
  - **Microcopy.** *Deleted — undo* (toast) / *Remove [record] permanently? This cannot be undone.* (modal). Never *are you sure?*
  - **Engineering.** Undo-window backed by a soft-delete queue with a minimum retention period (e.g. 5s UI + 24h server-side for recovery); telemetry `trust.destructive.invoked` + `trust.destructive.undone` to measure undo-rate.
- **Testable signals.**
  - Undo-rate on destructive actions ≥ 5 % (if lower, either users never make mistakes or the undo affordance is not discoverable — both warrant investigation).
  - Zero irreversible destructive actions invokable by a single unconfirmed gesture (CI assertion on action handlers).
  - Usability test: 0 % of users accidentally lose content during a 30-minute scripted session.
- **Anti-patterns.** TPX-11 swipe-to-delete without undo affordance; TPX-12 confirmation modal that does not preview consequence; PD-2999 APX-02 inheritance — confirmation on a reversible action (over-confirmation is itself a trust-eroder).
- **Cross-doc anchors.** PD-2984 delete / revoke / archive permissions; PD-2994 §6 empty-state patterns (after destructive action); PD-2995 §6 state-change events; PD-2999 APX-02.

### 4.6 T-06 — Critical provenance preserved

- **Doctrine.** Every record and every significant state change carries provenance — who, when, from where, under what authority — and that provenance is reachable from the record at all times.
- **Rationale.** In healthtech, a record without provenance is a record without legal / clinical weight. A share without consent provenance is a share that cannot be audited. A medication revision without authoring provenance cannot be trusted to reflect the current clinical truth.
- **Scope.** Universal; mandatory on medical content, shares, consents, and any record state transition.
- **Operational levers.**
  - **Design.** Provenance row on every detail surface (*Created by / on*, *Last updated by / on*, *Shared by / on / to / until*); audit-trail affordance one tap from every record.
  - **Microcopy.** *Shared by [user] on [date] with [scope] until [expiry]* — structural, auditable. Never *shared recently*.
  - **Engineering.** Provenance fields are immutable append-only; telemetry `trust.provenance.rendered` + `trust.provenance.audit_opened`; audit-trail surface is itself scope-and-role-respecting.
- **Testable signals.**
  - 100 % of medical record detail surfaces expose provenance inline (CI assertion).
  - Audit-trail affordance reachable in ≤ 2 taps from every record (consistent with PD-2999 P-04).
  - Clinical / compliance audit: every logged state change is reconstructable from provenance alone.
- **Anti-patterns.** TPX-13 provenance rendered only on long-press or secondary menu; TPX-14 provenance truncation without expansion affordance.
- **Cross-doc anchors.** PD-2984 audit-trail permissions; PD-2993 FG-AUDIT-UI visibility; PD-2994 §5 audit-trail surface-root pattern; PD-2988 IN-family intents; PD-2995 telemetry contract.

### 4.7 T-07 — Consent and expiry transparency

- **Doctrine.** Every time-bounded trust grant (share, emergency bundle, inbound record access, consent) discloses its origin consent, its current state, and its expiry clock on every surface where it renders.
- **Rationale.** Shares that silently expire leak trust; shares that appear revoked but are still live leak data. Emergency bundles live on a knife-edge — their time-bounded nature is the safety contract. A user who cannot see the expiry clock cannot plan revocation, re-grant, or cancellation.
- **Scope.** FG-SHARE-OUT, FG-SHARE-IN, FG-EMRG, any time-bounded consent artefact.
- **Operational levers.**
  - **Design.** Expiry chrome band on time-bounded surfaces; decay colour as expiry approaches (amber at T-24h, red at T-1h); revocation affordance within 1 tap.
  - **Microcopy.** *Expires in [N] hours* / *Expires [absolute date + time]* (dual display for long-horizon grants); *Consent given on [date]*; revocation: *Revoke access now — this cannot be undone.*
  - **Engineering.** Server-side expiry enforcement paired with client-side render; no client-side clock drift tolerance; telemetry `trust.expiry.rendered`, `trust.expiry.approaching`, `trust.grant.revoked`.
- **Testable signals.**
  - 100 % of time-bounded surfaces render an expiry clock (CI assertion).
  - Usability test: user correctly identifies expiry of 5 shown grants in < 10 seconds.
  - Clinical / compliance audit: every active grant’s origin consent is reconstructable.
- **Anti-patterns.** TPX-15 expiry clock buried inside provenance expansion; TPX-16 time-bounded grant rendered without any expiry indication.
- **Cross-doc anchors.** PD-2984 share + emergency permissions; PD-2993 FG-SHARE-* + FG-EMRG visibility; PD-2994 §5 expiry chrome pattern; PD-2991 share / emergency intent flows; PD-2999 P-05 visible trust.

---

## 5. Principle-interaction matrix

Among the 7 trust principles. Reinforcing / tensional / orthogonal.

### 5.1 Reinforcing pairs

| Pair | Composition note |
|---|---|
| T-01 × T-04 | Active profile disclosure is the scope-anchor for private/shared/visible rendering. |
| T-02 × T-03 | Ownership + draft/final distinction together reconstruct clinical authority of any medical record. |
| T-02 × T-06 | Ownership is a provenance field; provenance subsumes ownership. |
| T-04 × T-07 | Scope + expiry together describe a time-bounded share completely. |
| T-05 × T-06 | Destructive actions must preserve provenance of the destruction (undo-queue + audit-log). |
| T-06 × T-07 | Provenance and expiry are complementary time-semantics. |
| T-01 × T-07 | Profile context scopes which grants belong to whom. |

### 5.2 Tensional pairs

| Pair | Tension | Resolution |
|---|---|---|
| T-03 ↔ T-04 | Draft vs final + scope clarity both compete for surface-header space. | Both render at header; T-03 as primary chrome strip, T-04 as inline badge; PD-3004 §3 per-FG table enforces. |
| T-05 ↔ T-06 | Destructive actions with strong undo vs preserving full provenance. | Undo during window is a state-transition in provenance, not an erasure; post-window destruction retains provenance as tombstone. |
| T-06 ↔ P-03 (PD-2999) | Provenance density adds concepts; P-03 cognitive-load principle constrains concepts-per-surface. | Progressive-disclose provenance (inline summary + 1-tap audit-trail); keep inline to ≤ 2 provenance fields; deeper detail on tap. |
| T-07 ↔ T-05 | Revocation is a destructive-to-trust-grant action; T-05 mandates undo/confirm. | Revocation always confirmed (never reversible in most cases); undo only if the server contract supports pre-propagation rollback. |
| T-01 ↔ P-07 (PD-2999) | Profile switching UX + active-profile-disclosure overlap; P-07 owns switching, T-01 owns persistent disclosure. | P-07 governs the switch event; T-01 governs the quiescent state; no real conflict when boundaries are respected. |

### 5.3 Orthogonal pairs

| Pair | Note |
|---|---|
| T-01 × T-02 | Independent axes (identity-of-viewer vs identity-of-record). |
| T-01 × T-03 | Profile identity orthogonal to draft/final state. |
| T-01 × T-05 | Active profile orthogonal to destructive-action safety. |
| T-01 × T-06 | Profile context orthogonal to record provenance. |
| T-02 × T-04 | Ownership orthogonal to share scope (ownership anchors scope but does not determine it). |
| T-02 × T-05 | Ownership does not change under reversible destruction. |
| T-02 × T-07 | Ownership is not time-bounded; grants are. |
| T-03 × T-05 | Draft/final state orthogonal to destructive-action safety. |
| T-03 × T-06 | Draft/final state is *a* provenance fact, orthogonal to fuller provenance chain. |
| T-03 × T-07 | Draft medical artefacts are not time-bounded grants. |
| T-04 × T-05 | Scope orthogonal to destructive safety. |
| T-04 × T-06 | Scope is *a* provenance fact; orthogonal to fuller chain. |
| T-05 × T-07 | Destructive-action safety + expiry co-exist on revocation (already in §5.2). |

### 5.4 Coverage confirmation

C(7, 2) = 21 pairs. §5.1 7 reinforcing + §5.2 3 intra-register tensional (+ 2 cross-register noted for context) + §5.3 11 orthogonal = 21 intra-register pairs. Full coverage.

---

## 6. Cross-register matrix — trust × UX

Each of the 7 trust principles against each of the 7 PD-2999 UX principles. This is the operational map for *which trust principle refines which UX principle* and where collisions occur.

| | P-01 (fewer steps + clearer trust) | P-02 (action-first) | P-03 (cognitive load) | P-04 (1–2-tap reach) | P-05 (visible trust) | P-06 (effortless capture) | P-07 (safe family switching) |
|---|---|---|---|---|---|---|---|
| T-01 active profile | reinforces | orthogonal | mild tension (another concept) | reinforces (profile in top chrome) | reinforces (substrate) | reinforces (profile scope at capture) | reinforces (P-07 is switch event; T-01 is quiescent) |
| T-02 ownership | reinforces | orthogonal | mild tension | reinforces | reinforces (substrate) | orthogonal | orthogonal |
| T-03 draft/final | reinforces | orthogonal | mild tension | orthogonal | reinforces (substrate) | orthogonal | orthogonal |
| T-04 scope | reinforces | orthogonal | tension (scope adds concepts) | reinforces | reinforces (substrate) | reinforces (scope preview pre-save) | orthogonal |
| T-05 destructive safety | tension (confirm adds step) | orthogonal | orthogonal | reinforces (undo ≤ 1 tap) | reinforces (trust-of-safety) | orthogonal | orthogonal |
| T-06 provenance | tension (provenance adds steps) | orthogonal | tension (provenance adds concepts) | reinforces (audit ≤ 2 taps) | reinforces (substrate) | orthogonal | orthogonal |
| T-07 expiry | reinforces | orthogonal | tension (expiry adds chrome) | reinforces (revoke ≤ 1 tap) | reinforces (substrate) | orthogonal | orthogonal |

### 6.1 Cross-register resolution rules

- **Reinforcing.** Satisfy both; composition is additive.
- **Mild tension.** Apply PD-3004 §2 checklist + PD-2999 §5.3 resolution protocol; usually resolved by progressive disclosure.
- **Tension.** Trust principle wins in-scope (healthtech trust is non-negotiable); UX principle adapts via progressive disclosure, chrome consolidation, or inline instead of modal.
- **Orthogonal.** Evaluate independently.

### 6.2 Notable composition patterns

- **T-06 × P-03.** Most common tension in practice: provenance density vs concept-budget. Resolution: render ≤ 2 provenance fields inline, move remainder into audit-trail 1-tap-away.
- **T-05 × P-01.** Common tension: safety confirmation vs step-count. Resolution: make reversibility the default (undo-toast); keep confirmation modals for the truly irreversible minority.
- **T-01 × P-05 × P-07.** Triple reinforcement (substrate + surface + switching); this is the most thoroughly-guarded trust surface in the corpus.

---

## 7. Trust anti-pattern register (TPX-01..TPX-16)

Each entry: ID, name, description, operational-trigger (when it typically appears in design), affected principles, refusal rationale.

### 7.1 TPX entries

| ID | Name | Description | Trigger | Affects |
|---|---|---|---|---|
| TPX-01 | Profile indicator only in *More* menu. | Active profile is not visible in persistent chrome; users must navigate to see it. | Late-stage nav polish that deprioritises chrome real-estate. | T-01 |
| TPX-02 | Icon-only active-profile indicator for multi-profile users. | Avatar without name, causing ambiguity when multiple profiles share visual traits. | Design compression for compact screens. | T-01 |
| TPX-03 | Record rendered with null / unknown owner. | Record detail renders with *—* or *unknown* in owner slot. | Legacy records or data-migration artefacts. | T-02 |
| TPX-04 | Owner field truncated below fold without overflow affordance. | Long profile names truncated silently; user cannot see full ownership. | Fixed-width layouts without ellipsis-to-tooltip patterns. | T-02 |
| TPX-05 | Silent profile switch via deep-link. | Deep-link opens cross-profile surface without intermediary disclosure. | Notification handling or share-receive handlers. | T-01 (also PD-2999 APX-05) |
| TPX-06 | Colour-only draft/final distinction. | Draft vs final differentiated only by colour; accessibility + device-gamut risk. | Visual-design shortcut. | T-03 |
| TPX-07 | State label hidden inside expandable accordion. | Draft/final label not visible in default rendered state. | Dense clinical-record detail surfaces. | T-03 |
| TPX-08 | Final medical artefact rendered without provenance. | Final state displayed without *who released / when*. | Render-pipeline that conflates state with authorisation. | T-03, T-06 |
| TPX-09 | Scope hidden in a secondary tab or below fold. | Share scope revealed only on tab-change or scroll. | List surfaces over-optimising for density. | T-04 |
| TPX-10 | Scope badge identical for private and shared. | Same visual badge renders for private and shared records, distinguished only by text. | Design-system constraint or placeholder. | T-04 |
| TPX-11 | Swipe-to-delete without undo affordance. | Gesture-triggered delete with no undo-toast; destruction is immediate. | Mobile-idiomatic shortcut. | T-05 |
| TPX-12 | Confirmation modal without consequence preview. | *Are you sure?* without stating what will be lost. | Generic confirmation libraries. | T-05 |
| TPX-13 | Provenance rendered only on long-press or secondary menu. | Provenance is the fourth-tap concern instead of inline. | Dense list surfaces pushing provenance to second-class. | T-06 |
| TPX-14 | Provenance truncation without expansion affordance. | *by …* truncation that cannot be expanded. | Fixed-width layouts. | T-06 |
| TPX-15 | Expiry clock buried inside provenance expansion. | Time-bounded grant without inline expiry; only visible on audit-trail open. | Over-consolidation of time metadata. | T-07 |
| TPX-16 | Time-bounded grant rendered without any expiry indication. | Grant surface renders as if permanent when it is not. | State mapping that does not distinguish grant-types. | T-07 |

### 7.2 Escalation + refusal

- **Any TPX hit at design review is a refusal** — returned to author with rationale.
- **TPX is not the same as APX.** PD-2999 APX-* is the universal UX anti-pattern register; TPX-* is the domain-specific trust anti-pattern register. Cross-links in PD-3004 §6 on graduation.

### 7.3 Detection hygiene

- **CI-enforceable items.** TPX-03 (null owner), TPX-11 (swipe-delete without undo), TPX-16 (time-bounded without expiry) have unit-testable assertions.
- **Design-review items.** TPX-01 / TPX-02 / TPX-06 / TPX-07 / TPX-09 / TPX-10 / TPX-13 / TPX-14 / TPX-15 are design-review refusals.
- **Clinical-advisor items.** TPX-06 / TPX-07 / TPX-08 benefit from clinical-advisor audit during validation.

---

## 8. Pillar crosswalk

Each trust principle mapped to the PD-2970 product-identity pillars.

| Principle | Pillar 1 (care continuity) | Pillar 2 (privacy + consent) | Pillar 3 (action + access) | Pillar 4 (clinical truth) |
|---|---|---|---|---|
| T-01 active profile | medium | high | medium | low |
| T-02 ownership | high | medium | low | high |
| T-03 draft/final | high | low | low | high (critical) |
| T-04 scope | low | high (critical) | medium | low |
| T-05 destructive safety | high | medium | high | medium |
| T-06 provenance | high | high | low | high (critical) |
| T-07 expiry | medium | high (critical) | medium | medium |

Trust principles collectively own the *privacy + consent* and *clinical truth* pillars’ user-perception layer.

---

## 9. Resolution protocol — trust × UX principle collisions

### 9.1 Priority rule

- **In-scope, trust principle wins.** Where a trust principle and a UX principle collide on a surface that renders trust-critical state (medical, consent, ownership, scope), the trust principle is authoritative.
- **Out-of-scope, UX principle wins.** On surfaces where no trust principle binds (e.g. settings roots, onboarding screens without record exposure), UX principles govern unimpeded.
- **Always, hard gates win.** PD-2984 / PD-2993 / PD-2995 outrank both registers. A trust principle cannot prescribe a rendering that violates permission / visibility / enforcement contracts.

### 9.2 4-step collision protocol

1. **Identify the surface’s trust-scope.** Does it render medical, consent, ownership, or time-bounded content?
2. **If yes**, list the binding trust principles and the binding UX principles.
3. **If there is intersection**, apply §6.1 resolution rule (reinforcing / mild tension / tension / orthogonal).
4. **If still ambiguous**, escalate to Design Lead + Privacy / Compliance Lead for arbitration; record in the design-review escalation log; open a DG for PD-3007 or PD-3006 cycle.

### 9.3 Anti-patterns in resolution

- **Do not hand-wave a tension.** Every cross-register tension must be resolved with a named pattern (progressive disclosure, chrome consolidation, inline instead of modal, etc.).
- **Do not use UX principle to deprioritise trust principle in-scope.** P-01’s *fewer steps* is never a licence to collapse T-06 provenance.
- **Do not use trust principle to invent new surfaces outside hard-gate boundaries.** Trust renders what is allowed; it does not create new access.

---

## 10. Applicability scope

### 10.1 Universal principles (apply on every surface that can render the relevant state)

- T-02 ownership — universal.
- T-05 destructive safety — universal.

### 10.2 Shell-scoped

- T-01 active profile — SH-CF only; silent on SH-PL / SH-IN.
- T-06 provenance — universal, but *audit-trail affordance* is shell-tuned (SH-CF abridged, SH-PL clinical-detail, SH-IN full).

### 10.3 FG-scoped

- T-03 draft/final — FG-MEDS, FG-INBOX (medical subset), FG-SHARE-IN (medical subset), FG-BROWSE (medical subset).
- T-04 scope — FG-SHARE-OUT, FG-SHARE-IN, FG-SHARE-AUDIT, FG-EMRG; degrades to *private / own-profile* label elsewhere.
- T-07 expiry — FG-SHARE-OUT, FG-SHARE-IN, FG-EMRG, and any future time-bounded consent artefact.

### 10.4 Role-scoped

- Not currently used; all trust principles apply regardless of role within their shell / FG scope. Future candidate: T-07 *revocation affordance* may vary by role (CF-01 can revoke, CF-04 cannot).

### 10.5 Scope evolution

- Scope narrowing or widening is a PD-3006 T-02 structural amendment (not T-03 doctrinal) unless it changes which principle binds a surface class.

---

## 11. Cross-document cascade register

Downstream docs that must update on PD-3005 version bumps.

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| C-01 | PD-3004 | Incorporate TPX register into §6 sweep map; per-FG table gains trust-binding column. | Every PD-3005 MINOR or MAJOR. |
| C-02 | PD-2999 | Cross-link APX-03, APX-05, APX-08 to TPX equivalents. | First MINOR post-PD-3005 graduation (one-time), then on changes. |
| C-03 | PD-2994 | Add trust-rendering AUI patterns: ownership row, draft-chrome, scope badge, expiry chrome, provenance expansion. | v0.2. |
| C-04 | PD-2984 | Confirm record-render refusal-on-null-owner aligns with T-02. | Annual. |
| C-05 | PD-2993 | Confirm visibility verbs respect T-04 *hidden-vs-disabled-vs-absent* trichotomy for scope. | v0.2. |
| C-06 | PD-2995 | Confirm telemetry contract enumerates `trust.*` events per §4 operational levers. | v0.2. |
| C-07 | PD-2991 | Flow audit: every share / emergency / medical flow surfaces T-04 / T-03 / T-07 at the right steps. | v0.2. |
| C-08 | PD-2978 | Ticket template gains trust-principle scoring + TPX sweep checklist. | First use post-graduation. |

---

## 12. Open questions — DGs for PD-3007 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-T1 | Are the 7 trust principles (T-01..T-07) the right set? | 7 principles authored | Add T-08 *audit-log transparency* (distinct from T-06 provenance: meta-audit on who read what) | Collapse to 6 (merge T-07 into T-04 as scope-with-expiry) |
| DG-T2 | Should T-07 expiry include an *re-grant* disclosure sub-contract? | Authored as expiry + revocation only | Add explicit re-grant provenance rendering | Silent on re-grant (treat as new grant) |
| DG-T3 | Is *colour-only distinction* (TPX-06) the right threshold? | Multi-cue mandatory (colour + icon + label) | Two-cue acceptable (colour + icon) | Colour + label sufficient (drop icon requirement) |
| DG-T4 | Does T-03 apply to non-medical clinical artefacts (e.g. care notes, family-created logs)? | Medical only as authored | Extend to all clinical artefacts | Tighten to prescriptions + lab results only |
| DG-T5 | Is the trust-wins-in-scope rule (§9.1) the correct arbitration? | Trust wins | UX wins with justification | Case-by-case without prior rule |
| DG-T6 | Should provenance audit-trail be reachable in ≤ 1 tap (tighter than PD-2999 P-04’s ≤ 2)? | ≤ 2 taps (P-04 inherited) | ≤ 1 tap (trust-tightened) | ≥ 3 taps acceptable for low-frequency audit |
| DG-T7 | Is the TPX register complete, or are there patterns missing? | 16 entries (TPX-01..16) | Add TPX-17 *unsigned consent rendered as signed* and TPX-18 *provenance shown but non-actionable* | Merge duplicates (TPX-09 ≅ TPX-15 both about buried time/scope chrome) |

---

## 13. Known limitations

1. **No visual-spec depth.** This register describes rendering patterns abstractly; pixel-level specs live in PD-2994 + design-system catalogue.
2. **Signal measurement depends on instrumentation.** Many §4 testable signals require telemetry emission not yet in place; limitation passed to engineering via cascade C-06.
3. **T-03 boundary (medical vs non-medical) is gated on DG-T4.** v0.1 adopts the narrow reading; widening is the v0.2 candidate.
4. **T-07 re-grant semantics not yet authored.** Gated on DG-T2.
5. **TPX register has no CI-linter implementation.** CI-enforceable subset enumerated in §7.3, but no actual linter shipped.
6. **Role-scoped trust-rendering stubs.** §10.4 notes role-scoping of T-07 revocation as a future candidate; not authored.
7. **Clinical-advisor coverage is audit-only in v0.1.** Live-clinical validation scheduled within PD-3007; v0.1 authored against clinical-documentation precedent, not empirical clinical elicitation.
8. **Cross-product trust alignment absent.** Web / desktop / partner-API trust rendering is not covered; mobile-only.
9. **No offline-mode trust-rendering sub-contract.** Offline degrades provenance / expiry fidelity; not authored here; candidate for future principle T-08 *offline-tolerant trust disclosure*.
10. **No cross-version trust-state-change log.** When a principle is amended (e.g. T-03 widens), downstream surfaces must upgrade; a per-amendment migration log is a cascade-register item not an in-this-doc artefact.

---

## 14. Self-acceptance gate

1. Purpose + scope + anchoring (§§1–2). ✓
2. 9-field per-principle schema (§3). ✓
3. All 7 principles fully authored against the schema (§4). ✓
4. 21-pair intra-register interaction matrix (§5) with coverage confirmation. ✓
5. 7 × 7 cross-register matrix + resolution rules (§6). ✓
6. 16-entry TPX anti-pattern register + escalation + detection hygiene (§7). ✓
7. Pillar crosswalk (§8). ✓
8. 4-step resolution protocol + priority rule + anti-patterns in resolution (§9). ✓
9. Applicability scope (universal / shell / FG / role) + scope-evolution note (§10). ✓
10. 8-entry cross-document cascade register (§11). ✓
11. 7 DGs for PD-3007 (§12). ✓
12. 10 known limitations (§13). ✓

All 12 checked.

---

## 15. Handoff

### 15.1 To PD-3004 (operational guide)

- Operationalise §§3–4 per-principle doctrine into a design-review checklist, per-FG binding table, worked examples, and TPX sweep map.
- Cross-link PD-2999 APX-03 / APX-05 / APX-08 to TPX equivalents.
- Inherit tone-gate conventions + schema.

### 15.2 To PD-3007 (validation playbook)

- Circulate PD-3005 + PD-3004 as the soft-gate + domain-substrate bundle.
- Run DG-T1..DG-T7 (§12) through structured async + sync review.
- Clinical-advisor is mandatory (not advisory) for this register’s validation — trust semantics touch clinical truth (pillar 4).
- Privacy / Compliance Lead is mandatory.

### 15.3 To PD-3006 (refinement protocol)

- Adopt the PD-3002-class protocol; adapt stakeholder register to include clinical-advisor as mandatory signer.
- Retirement + addition protocols inherit §3 schema requirements.
- Amendment register for trust principles is shared with UX principles’ register where pragmatic (cross-register amendments are common).

### 15.4 To PD-2994 (UI architecture) authors

- Add trust-rendering AUI patterns per §4 operational levers.
- Pre-empt cascade C-03 by starting design for ownership row, draft chrome, scope badge, expiry chrome, and provenance expansion.

### 15.5 To engineering

- Record-schema invariants: owner (T-02), state (T-03), scope (T-04), provenance (T-06), expiry (T-07) are first-class fields; null / missing fails closed (render refused).
- Telemetry contract: emit `trust.profile.active_disclosed`, `trust.medical.state_disclosed`, `trust.scope.disclosed`, `trust.destructive.invoked`, `trust.destructive.undone`, `trust.provenance.rendered`, `trust.provenance.audit_opened`, `trust.expiry.rendered`, `trust.expiry.approaching`, `trust.grant.revoked`.
- Undo-window backend (soft-delete queue) with ≥ 24h server-side retention.

### 15.6 To QA

- Signal measurement: every §4 testable signal needs a test plan; some are unit-testable (CI assertions), some are integration-level (screenshot audit), some are usability-level (scripted tests).
- TPX detection: §7.3 enumerates the CI-enforceable subset; QA owns the design-review subset checklist.

### 15.7 To Clinical Advisor

- Review §§4.3 (T-03), 4.6 (T-06), 4.7 (T-07) and the clinical-relevance of TPX-06 / TPX-07 / TPX-08.
- Advise whether DG-T4 (T-03 scope widening) should graduate now or defer.

### 15.8 To Privacy / Compliance Lead

- Review §§4.4 (T-04), 4.7 (T-07) and §11 cascade to PD-2984.
- Advise on DG-T1 (T-08 audit-log transparency) whether it should be a distinct principle.

### 15.9 To onboarding / future authors

- §§1, 2, 3, 4, 7, 9 are the canonical orientation reading.
- Schema (§3) is deliberately shared with PD-2999; future trust or UX registers should maintain shape parity for cross-register queries.

---

## 16. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3005 | 2026-04-22 | Initial trust-principles register. Anchoring relative to hard gates (PD-2984 / PD-2993 / PD-2995), UX principles (PD-2999 P-05 / P-07), and tone-gate conventions (§2). Nine-field per-principle schema identical to PD-2999 §3 (§3). Seven principles fully authored (§4: T-01 active profile / T-02 ownership / T-03 draft-final / T-04 scope / T-05 destructive safety / T-06 provenance / T-07 expiry) with doctrine, rationale, scope, design + microcopy + engineering levers, ≥ 3 testable signals, ≥ 2 TPX anti-patterns, cross-doc anchors. Twenty-one-pair intra-register interaction matrix (§5: 7 reinforcing + 3 tensional + 11 orthogonal, C(7,2) coverage confirmed) plus 7 × 7 cross-register matrix (§6) with resolution rules. Sixteen-entry TPX anti-pattern register (§7) with CI-enforceable / design-review / clinical-advisor detection hygiene. Pillar crosswalk (§8) mapping principles to the 4 PD-2970 pillars. Trust-wins-in-scope resolution protocol (§9) with 4-step collision procedure and 3 anti-patterns in resolution. Applicability scope (§10) — universal (T-02, T-05), shell-scoped (T-01, T-06), FG-scoped (T-03, T-04, T-07). Eight-entry cross-document cascade register (§11: PD-3004 / PD-2999 / PD-2994 / PD-2984 / PD-2993 / PD-2995 / PD-2991 / PD-2978). Seven DGs (§12: DG-T1..T7) for PD-3007. Ten known limitations (§13). Twelve-item self-acceptance gate (§14, all ✓). Handoff to PD-3004 / PD-3007 / PD-3006 / PD-2994 / engineering / QA / Clinical Advisor / Privacy Lead / onboarding (§15). |
