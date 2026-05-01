# PD-3026 — Family Importance Hierarchy Validation Playbook

> **Parent story:** [PD-3021 — Task 2.2 — Define Family Importance Hierarchy](https://glonextech.atlassian.net/browse/PD-3021)
> **Subtask:** [PD-3026 — Validate Family Importance Hierarchy with Stakeholders](https://glonextech.atlassian.net/browse/PD-3026)
>
> **Role of this document.** PD-3026 is the stakeholder validation playbook for the paired family-importance bundle — **PD-3025 (ranking doctrine)** + **PD-3024 (app-structure operationalisation)**. It defines the workflow, stakeholder composition, artefacts, questionnaire, workshop agenda, amendment + sign-off templates, failure-mode register, and post-sign-off cascade that translate the bundle from authored doctrine into ratified doctrine ready for downstream use.
>
> **Upstream anchors.**
> - **PD-3025** — 6-factor ranking methodology + 4-tier taxonomy + per-shell + per-role rankings + DG-R1..R6.
> - **PD-3024** — primary-tab / FAB / home-excerpt / off-app / secondary-nav / per-shell / per-role / emphasis-overlay rules + DG-S1..S6.
> - **PD-3020** — 10 functional families.
> - **PD-3019** — navigation mechanisms + DG-N reconciliation consumed by PD-3024.
> - **PD-2994** — UI architecture + FGs.
> - **PD-2993 / PD-2984 / PD-2995** — hard gates (visibility, permissions, enforcement) — invariant.
> - **PD-2999 / PD-3005** — UX + trust principles — invariant.
> - **PD-2983** — roles.
> - **PD-3018** — functional families validation playbook (proven pattern reused here).
> - **PD-3001 / PD-3007** — UX + trust principles validation playbooks (proven pattern reused here).
>
> **Sibling subtasks under PD-3021.** PD-3025 (done), PD-3024 (done), PD-3026 (this doc), PD-3023 (refinement — pending).
>
> **Parent AC alignment (PD-3021).** *“app structure reflects probable real-world behavior”* — validation is the formal ratification that the paired doctrine + structure bundle reflects real-world behaviour before downstream design + engineering commit.

---

## 1. Purpose + scope

### 1.1 What this document is

1. **Validation workflow** — 5-phase async-first process (§3).
2. **Stakeholder register** — 7 mandatory signers + 2 advisory roles with rationale for each (§4).
3. **Circulation bundle** — 5 artefacts shared with reviewers (§5).
4. **Async questionnaire** — 12 DGs from PD-3025 + PD-3024 plus 4 cross-cutting questions (§6).
5. **Sync workshop agenda** — 90-minute structured session (§7).
6. **End-user cohort skip** — explicit rationale + 4 compensating controls (§8).
7. **Amendment register + sign-off memo templates** (§9).
8. **Failure modes + mitigations** (§10).
9. **Post-sign-off cascade checklist** — 15 downstream actions (§11).
10. **DGs for PD-3023** — refinement-protocol inputs (§12).
11. **Known limitations**, **self-acceptance**, **handoff**, **changelog** (§§13–16).

### 1.2 What this document is NOT

- **Not a re-authoring of PD-3025 ranking** — ranking comes in as an input; amendments that emerge go back into PD-3025 under change control.
- **Not a re-authoring of PD-3024 structure** — structure comes in as an input; amendments go back into PD-3024.
- **Not an end-user usability test** — this is doctrinal validation with product + clinical + privacy stakeholders (see §8 for deliberate exclusion + compensating controls).
- **Not a launch-readiness gate** — ratifying the doctrine is necessary-but-not-sufficient for launch.
- **Not a pick-one-of-the-alternates tool** — the DG worksheet offers default / alternate / reject and stakeholders can propose amendments outside that set.
- **Not a generic validation template** — this doc is scoped to PD-3025 + PD-3024; reusable patterns should flow back to a shared validation-playbook template document.

### 1.3 Why validate this bundle formally

- The ranking carries real allocation weight (primary-tab slots, FAB scope, off-app surfacing, emphasis overlays) — incorrect rankings ripple into every downstream design + engineering decision.
- PD-3025 deliberately parks DG-R1..R6 for ratification (not resolution by a single author).
- PD-3024 deliberately parks DG-S1..S6 for ratification.
- Clinical emphasis on FF-05 + emergency emphasis on FF-10 + off-app surfacing rules all touch clinical-safety + privacy; these are not single-author calls.

### 1.4 Audience

- **Primary.** The 7 mandatory signers (§4) + 2 advisory roles.
- **Primary.** PD-3023 refinement-protocol author.
- **Secondary.** PD-2994 maintainer, PD-3019 maintainer, PD-2978 ticket-template author, release-planning doctrine author.
- **Tertiary.** Mobile onboarding + design-system catalogue authors.

### 1.5 How to read this document

- **Stakeholder prep read.** §§1, 4, 5, 6 (questionnaire), §8 (why end-users are excluded here).
- **Facilitator prep read.** §§3, 7, 9, 10.
- **Post-workshop close-out.** §§9, 11.
- **Refinement author (PD-3023) prep.** §§10, 11, 12, 13.

### 1.6 Conventions inherited

- Tone-gate: sentence case, present-active, curly apostrophes, em-dashes, no exclamations.
- Hard gates win; trust wins in-scope; UX wins out-of-scope.
- Validation does not override hard gates, trust principles, or UX principles — if a stakeholder objection collides with one, the principle wins and the objection becomes a cascade issue for the affected doctrine.
- Validation does not re-rank or re-structure unilaterally — amendments follow §9 amendment register + §11 cascade checklist.

---

## 2. Anchoring — how this playbook relates to surrounding doctrine

### 2.1 Relationship to PD-3025 (ranking doctrine)

- PD-3025 is the primary ratification target. DG-R1..R6 are carried into §6 async questionnaire verbatim.
- Ranking amendments follow PD-3025 change control (semver, cascade).

### 2.2 Relationship to PD-3024 (structure operationalisation)

- PD-3024 is the secondary ratification target, paired with PD-3025 because structure depends on ranking.
- DG-S1..S6 are carried into §6 verbatim.
- Structural amendments follow PD-3024 change control.

### 2.3 Relationship to PD-3019 (navigation mechanisms)

- PD-3024 reconciled PD-3019 DG-N1..N4 with explicit defaults. Validation confirms those reconciliations; if a reviewer objects to a DG-N reconciliation, the amendment cascades into PD-3019 v0.2 as well as PD-3024.

### 2.4 Relationship to PD-3020 (functional families)

- Family definitions are already ratified via PD-3018. This playbook does not re-validate family definitions; it treats the 10 FFs as given.
- Exception: if ranking debate surfaces a family-definition flaw (e.g. FF-06 should fold into FF-03), the amendment is routed to PD-3020 rather than absorbed here (§10 failure-mode FM-03).

### 2.5 Relationship to PD-3018 (families validation) + PD-3001 + PD-3007 (principles validation)

- This playbook reuses the proven 5-phase async-first pattern — preparation → async review → sync workshop → amendments → sign-off.
- Stakeholder register shape, artefact-bundle shape, questionnaire structure, workshop agenda shape, and amendment templates all inherit from those predecessors.
- Deviations from the pattern are explicit (e.g. tighter 8-day cycle; single workshop; elevated Clinical Advisor + Privacy / Compliance Lead mandatory signers).

### 2.6 Relationship to hard gates + principles

- Hard gates (PD-2993 / PD-2984 / PD-2995) + principles (PD-2999 / PD-3005) are invariants. A reviewer cannot validate a ranking or structural rule that violates them. The workshop explicitly checks each DG answer for invariant compliance.

---

## 3. 5-phase validation workflow

### 3.1 Overview

| Phase | Duration (business days) | Mode | Owner | Output |
|---|---|---|---|---|
| P1 Preparation | 1 | sync | Facilitator (Mobile Product Lead) | Artefact bundle locked + stakeholder kick-off sent. |
| P2 Async review | 3 | async | Each stakeholder | Completed questionnaire + raised objections logged. |
| P3 Sync workshop | 0.5 (90 min) | sync | Facilitator + all mandatory signers | Consensus on each DG; amendments proposed + agreed. |
| P4 Amendments + confirm | 2 | async + short sync checks | Document authors (PD-3025 + PD-3024) | Amended docs + amendment register populated. |
| P5 Sign-off | 1 | async | Mandatory signers | Signed sign-off memo; doctrine ratified. |

**Total cycle:** ~8 business days (2 calendar weeks with weekends + buffer).

### 3.2 Phase P1 — Preparation (day 0 → day 1)

1. Facilitator confirms both source docs (PD-3025, PD-3024) are at stated v0.1 and tone-gate clean.
2. Facilitator locks the artefact bundle (§5) and publishes to the shared review space (Confluence or equivalent).
3. Facilitator sends kick-off message to all mandatory + advisory reviewers:
   - review deadline (end of day 4).
   - workshop date (day 5 morning).
   - expected time commitment (~60 min async + 90 min workshop).
   - link to artefact bundle + questionnaire form.
4. Facilitator confirms attendance from each mandatory signer; if any mandatory signer cannot attend the workshop within the 8-day cycle, cycle slips by the minimum days needed (with project-lead sign-off).

### 3.3 Phase P2 — Async review (day 1 → day 4)

1. Each stakeholder reads the bundle in their order-of-interest (prep read in §1.5).
2. Each stakeholder completes the questionnaire (§6) individually.
3. Objections + open questions are logged via the questionnaire *comment* fields, not via out-of-band DMs.
4. Facilitator monitors submissions daily; at day 3 sends reminder to non-submitters.
5. Facilitator reviews submissions on day 4 evening and compiles a **consolidated objection list** for the workshop.

### 3.4 Phase P3 — Sync workshop (day 5 morning, 90 min)

- Agenda in §7.
- Attendance: all 7 mandatory signers required; advisory roles optional but invited.
- Outcome: each DG has a ratified answer (default / alternate / reject / amendment-with-new-default); open objections are either resolved, marked as amendments, or deferred to PD-3023 refinement.

### 3.5 Phase P4 — Amendments + confirmation (day 5 afternoon → day 7)

1. Document authors draft amendments based on workshop outcomes.
2. Amendment register populated (§9.1 template).
3. Amended docs circulated to mandatory signers for a **48-hour objection window** (async).
4. Silent acceptance after 48 hours; explicit acknowledgement preferred.

### 3.6 Phase P5 — Sign-off (day 7 → day 8)

1. Facilitator publishes final sign-off memo (§9.2 template).
2. Each mandatory signer posts their sign-off (async comment + name + date).
3. Once all 7 mandatory signatures are in, the doctrine is ratified (marked *v1.0* on PD-3025 + PD-3024).
4. Post-sign-off cascade checklist (§11) begins.

### 3.7 Workflow invariants

- The 5-phase sequence is fixed; phases do not reorder.
- Async review always precedes sync workshop — no cold-workshop format.
- Sign-off always follows the amendment window; silent sign-off is never assumed without a published final.
- Failure-mode triggers (§10) can pause, not skip, phases.

---

## 4. Stakeholder register

### 4.1 Seven mandatory signers

| # | Role | Name / owner | Why mandatory |
|---|---|---|---|
| S1 | Mobile Product Lead | (facilitator) | Owns the bundle + facilitates; doctrine must reflect product strategy. |
| S2 | Design Lead | — | Owns surface density + chrome + tab-bar + home composition; structure decisions must be design-feasible. |
| S3 | Mobile Engineering Lead | — | Owns shell architecture + routing + off-app platform plumbing; must confirm build-feasibility of tabs + widgets + push + badge. |
| S4 | QA Lead | — | Owns STR-01..STR-12 test strategy + CI lint coverage; must confirm that anti-patterns can be detected + regressed on. |
| S5 | Accessibility Lead | — | Owns tab-labelling + FAB target size + trust-chip rendering + emphasis-overlay gesture accessibility. |
| S6 | Clinical Advisor | — | Owns FF-05 clinical-emphasis surfacing + medication push defaults + moment-at-clinic overlay correctness + emergency reveal behaviour. Elevated to mandatory because clinical misjudgement has patient-safety impact. |
| S7 | Privacy / Compliance Lead | — | Owns off-app scope preservation + push leak + emergency widget opt-in + calendar-derived overlay consent. Elevated to mandatory because off-app surfaces are the most common leak surface. |

### 4.2 Two advisory roles (non-signing)

| # | Role | Why advisory |
|---|---|---|
| A1 | PD-3020 author | Present to flag family-definition ambiguity discovered during ranking debate (FM-03 safeguard). |
| A2 | PD-3019 author | Present to flag navigation-mechanism mismatch discovered during structure debate (FM-04 safeguard). |

### 4.3 Signers not invited (with rationale)

- **Direct end users of the consumer app** — excluded here; compensated by §8 downstream usability pathway.
- **Direct end users of provider + institutional shells** — excluded here; same rationale.
- **Finance / business-ops sponsors** — not doctrine-relevant; informed via summary note post-sign-off.

### 4.4 Sign-off authority

- Every mandatory signer holds **blocking veto** on objections that fall within their domain (e.g. Clinical Advisor can block FF-05 + FF-10 surfacing decisions even if majority ratifies; Privacy / Compliance Lead can block off-app surfacing decisions).
- Cross-domain objections are resolved by facilitator + the two domain owners; escalation to Mobile Product Lead if unresolved.

### 4.5 Substitution rules

- A mandatory signer may nominate a named delegate for a single cycle only; delegate must have explicit written authority + domain competence.
- Permanent re-assignment requires updating §4.1 in a MINOR version bump of this playbook.

---

## 5. Circulation bundle (5 artefacts)

| # | Artefact | Source | Purpose for reviewer |
|---|---|---|---|
| AR-01 | PD-3025 ranking doctrine (v0.1) | `docs/product/mobile/pd-3025-family-importance-hierarchy.md` | Primary ratification target. |
| AR-02 | PD-3024 structure operationalisation (v0.1) | `docs/product/mobile/pd-3024-app-structure-hierarchy.md` | Secondary ratification target. |
| AR-03 | Async questionnaire (§6) | This doc §6 | Reviewer input channel. |
| AR-04 | DG worksheet | Derived from §6 (DG-R1..R6 + DG-S1..S6 in one table) | Single-page reviewer decision sheet. |
| AR-05 | Sign-off memo template | This doc §9.2 | Final ratification artefact. |

### 5.1 Artefact freshness rules

- AR-01 + AR-02 must be at the exact v0.1 hash that was tone-gated and closed out; any change between bundle lock and sign-off triggers a re-circulation (§10 FM-05).
- AR-03 + AR-04 + AR-05 are derived from this playbook; changes to them require a PD-3026 MINOR bump.

### 5.2 Access + privacy

- Bundle is internal-only. No external sharing (industry peers, vendors, end users) without explicit approval.
- Reviewer comments are visible to all reviewers to maximise cross-pollination; facilitator redacts sensitive information before workshop if needed.

### 5.3 Out-of-scope artefacts

- **Full PD-3020 families register** — not in bundle; referenced via link. Reviewers are assumed to have ratified this via PD-3018.
- **Full PD-3019 navigation doctrine** — not in bundle; referenced via link.
- **PD-2994 FG catalogue** — not in bundle; referenced via link.

---

## 6. Async questionnaire

### 6.1 Structure

The questionnaire has three parts:
- **Part A — Ranking decision gates** (DG-R1..R6 from PD-3025).
- **Part B — Structure decision gates** (DG-S1..S6 from PD-3024).
- **Part C — Cross-cutting questions** (4 questions spanning both documents).

Each DG answer records: **choice** (default / alternate / reject / amend) + **rationale (≤ 3 sentences)** + **objections (free text)**.

### 6.2 Part A — Ranking DGs (from PD-3025)

| # | Gate | Default | Alternate | Reject / Amend |
|---|---|---|---|---|
| DG-R1 | Weighting of the 6 ranking factors — equal weighting vs F1 intent-frequency-weighted | Equal weighting (baseline, lowest-bias default) | F1-weighted (elevates intent frequency) | Factor-specific custom weights |
| DG-R2 | Emphasis rule for rare-but-critical families (FF-10) — overlay vs re-ranking | Emphasis overlay (tier preserved, surfacing elevated) | Re-rank FF-10 into T2 | No special treatment (ranked purely) |
| DG-R3 | Per-role ranking divergence — explicit matrix vs shell-default with per-role overlay | Shell-default + per-role surfacing overlay (chosen) | Explicit per-role ranking matrix | Role-agnostic ranking only |
| DG-R4 | Per-shell ranking divergence — separate rankings per shell vs SH-CF canonical with SH-PL + SH-IN sub-rankings | Per-shell rankings (chosen) | SH-CF canonical only | Single universal ranking |
| DG-R5 | Tier cutoff thresholds (T1 ≥ 12, T2 9–11, T3 5–8, T4 ≤ 4) | Score-driven cutoffs (chosen) | Fixed count per tier (2 T1, 4 T2, 3 T3, 1 T4) | Ordinal-only (no tiers) |
| DG-R6 | SH-CF primary-tab count — 5 vs 6 (carried to PD-3024 DG-S1) | Resolve with DG-S1 | — | — |

### 6.3 Part B — Structure DGs (from PD-3024)

| # | Gate | Default | Alternate | Reject / Amend |
|---|---|---|---|---|
| DG-S1 | SH-CF tab count — 5 or 6 (jointly with DG-R6) | 5 tabs (FF-01, FF-03, FF-02, FF-08, FF-05) | 6 tabs (+ FF-04) | 4 tabs (drop FF-05 to overflow) |
| DG-S2 | Emergency widget default | Opt-in (off by default) | Opt-out (on by default) | Mandatory on (no toggle) |
| DG-S3 | Persistent shell-chrome emergency affordance | Long-press gesture | Always-visible icon | No persistent affordance |
| DG-S4 | Home composition source order | Notifications first | Records first | Family-switch first |
| DG-S5 | Moment-at-clinic overlay trigger | Both (calendar opt-in + manual) | Manual only | Calendar only |
| DG-S6 | App-icon badge composition | Sum of FF-08 + FF-04 + FF-05 | FF-08 only | No badge |

### 6.4 Part C — Cross-cutting questions

| # | Question | Why it matters |
|---|---|---|
| CC-1 | Do the rankings + structural rules violate any hard gate (PD-2993 / PD-2984 / PD-2995), trust principle (PD-3005), or UX principle (PD-2999)? If yes, cite which. | Invariant check — violations block sign-off. |
| CC-2 | Are there real-world usage patterns in your domain (clinical, provider, institutional) that the ranking under-weights or over-weights? | Domain-expertise check — catches F1..F6 blind spots. |
| CC-3 | Will the STR-01..STR-12 anti-pattern register be enforceable in your area (design review, CI, QA, privacy review)? Any that are unenforceable should be flagged. | Enforcement-feasibility check — an unenforceable anti-pattern is a latent bug. |
| CC-4 | Are there any high-risk cascade targets (PD-2994, PD-2978, release-planning) that need earlier engagement given the ratified doctrine? | Cascade-readiness check — informs §11. |

### 6.5 Questionnaire completion norms

- Each reviewer completes all 16 items (12 DGs + 4 CCs).
- *"Agree with default"* is acceptable; silence is not.
- Objection text must reference the specific section + line reference in AR-01 or AR-02.
- Proposed amendments must be self-contained (understandable without further reading).

---

## 7. Sync workshop agenda (90 minutes)

### 7.1 Agenda

| Time (min) | Segment | Owner | Output |
|---|---|---|---|
| 0–5 | Welcome + invariants recap (hard gates + principles invariant) | Facilitator | Shared ground rules. |
| 5–10 | Consolidated objection summary (from async) | Facilitator | Shared view of open items. |
| 10–30 | Part A — Ranking DGs (DG-R1..R6) walkthrough + consensus | Facilitator + all | Ratified answer per DG or amendment. |
| 30–50 | Part B — Structure DGs (DG-S1..S6) walkthrough + consensus | Facilitator + all | Ratified answer per DG or amendment. |
| 50–65 | Cross-cutting objections (CC-1..CC-4) + domain-veto checks | Facilitator + domain owners | Invariant-compliance + enforcement-feasibility confirmed. |
| 65–80 | Amendment authoring + ownership | Document authors | Amendment register populated + owners assigned. |
| 80–85 | Cascade readiness snapshot | Facilitator | §11 cascade checklist reviewed. |
| 85–90 | Wrap + next-step commitments | Facilitator | Amendment window + sign-off date confirmed. |

### 7.2 Facilitation rules

- Time-box each DG: **3 minutes to consensus or amendment**; if not reached, the DG is **marked as parked** and escalated to facilitator + domain owners post-workshop (never left ambiguous).
- Domain veto (Clinical Advisor + Privacy / Compliance Lead) is **acknowledged immediately**, not debated in-workshop.
- Decisions reached in the workshop are **recorded live** — no post-hoc reconstruction.

### 7.3 Attendance enforcement

- If a mandatory signer is missing at T-minus-1 hour, facilitator defers the workshop.
- If an advisory role is missing, facilitator continues (advisory input may be captured async post-workshop).

### 7.4 Remote vs in-person

- Default remote (video + shared screen).
- In-person acceptable when all 7 mandatory signers + facilitator are co-located.
- Hybrid discouraged (uneven participation).

### 7.5 Workshop artefacts

- **Live decision log** — one row per DG + objection.
- **Parked-decisions list** — items not resolved in 3 minutes.
- **Amendment queue** — items requiring document edits.

---

## 8. End-user cohort skip — explicit rationale + 4 compensating controls

### 8.1 Why end users are excluded from PD-3026

1. **This is doctrinal validation, not usability validation.** Asking end users to ratify tier cutoffs + push-notification defaults + emphasis-overlay triggers would be mis-framing their input.
2. **Doctrine must be coherent before usability.** Showing users a half-ratified structure invites volatile feedback + risks legitimising whichever structure is tested last.
3. **Domain expertise is required.** Clinical safety + privacy + enforcement feasibility + build cost are better evaluated by domain signers than by end users.
4. **Sample bias risk.** A small user cohort disproportionately weights the ranking; 100+ user samples are needed, which PD-3026 cannot deliver in its 8-day cycle.

### 8.2 What this means for the bundle

- The ratified bundle has **doctrinal authority**, not empirical authority.
- Empirical validation follows (via compensating controls below).
- If empirical evidence contradicts ratified doctrine, PD-3023 refinement handles the change under its evidence-driven re-evaluation cycle.

### 8.3 Four compensating controls (downstream, not gated by PD-3026)

| # | Control | Owner | Trigger | Input to PD-3023 |
|---|---|---|---|---|
| CC-X1 | Card-sort study (FF naming + tier perception) | Mobile Design Lead | After PD-2994 v0.2 | Ranking + tier misperception evidence. |
| CC-X2 | Tree-test (primary-tab navigation success) | Mobile Design Lead + QA | Before major release | Tab misinterpretation + drawer discoverability evidence. |
| CC-X3 | Per-FG usability test (flow-anchor completion + trust-state comprehension) | UX Researcher | Per flow-anchor shipped | FG surface issues that surface ranking gaps. |
| CC-X4 | Post-launch field telemetry (per-FF session + tab usage + FAB usage + widget / badge interaction) | Mobile Engineering + Analytics | Post-launch, ongoing | F1..F6 empirical refresh. |

### 8.4 Why 4 controls (not 1)

- Each control captures a different signal; none alone is sufficient.
- Card-sort catches cognitive grouping errors; tree-test catches navigation failures; per-FG usability catches surface issues; field telemetry refreshes the base rates.
- PD-3023 refinement protocol consumes all four.

### 8.5 Governance of compensating controls

- Controls do not feed back into PD-3025 / PD-3024 directly — they feed into PD-3023 refinement.
- PD-3023 packages evidence + proposes amendments; amendments go through PD-3026-style (or lighter-weight equivalent) validation.

---

## 9. Amendment register + sign-off memo templates

### 9.1 Amendment register schema

| Field | Type | Required | Notes |
|---|---|---|---|
| AM-ID | string (AM-0001..) | yes | Sequential. |
| Raised by | reviewer name | yes | — |
| Source DG / CC | DG-Rx / DG-Sx / CC-y / free-text | yes | Traceability. |
| Target doc | PD-3025 / PD-3024 / PD-3019 / other | yes | Cascade tracking. |
| Target section + line | doc anchor | yes | — |
| Proposed change | text | yes | Exact before / after. |
| Rationale | text | yes | ≤ 3 sentences. |
| Impact assessment | text | yes | Cascade targets, risk, effort. |
| Owner | document author | yes | Editor of the change. |
| Status | open / accepted / rejected / deferred-to-PD-3023 | yes | Decision state. |
| Ratified in workshop | yes / no / parked | yes | Decision trace. |
| Sign-off reference | memo ID | optional | Populated at sign-off. |

### 9.2 Sign-off memo template

```
Subject: PD-3025 + PD-3024 — ratification sign-off
Date: YYYY-MM-DD
Cycle: PD-3026 cycle #N
Doctrine version: PD-3025 v1.0 + PD-3024 v1.0

1. Scope ratified
   - PD-3025 v1.0 (ranking + tiers + per-shell + per-role)
   - PD-3024 v1.0 (primary-tab + FAB + home-excerpt + off-app + secondary-nav + per-shell + per-role + emphasis overlays + DG-N reconciliation)

2. Amendments incorporated
   - (list AM-0001..AM-000N, each with one-line summary)

3. Open items deferred to PD-3023
   - (list any parked items + rationale)

4. Mandatory signatures
   - Mobile Product Lead: (name + date)
   - Design Lead: (name + date)
   - Mobile Engineering Lead: (name + date)
   - QA Lead: (name + date)
   - Accessibility Lead: (name + date)
   - Clinical Advisor: (name + date)
   - Privacy / Compliance Lead: (name + date)

5. Advisory acknowledgements (optional)
   - PD-3020 author: (name + date)
   - PD-3019 author: (name + date)

6. Next cadence checkpoint
   - (date of next review; routine cadence lives in PD-3023)

7. Cascade checklist initiation
   - (link to §11 execution tracker)
```

### 9.3 Sign-off completion rules

- All 7 mandatory signatures required within the 48-hour final window; otherwise cycle slips.
- Conditional sign-off (e.g. *“sign-off pending resolution of AM-0007”*) is permissible but must close before v1.0 is tagged.
- Silent sign-off is **not** valid in this playbook (contrast with amendment confirmation window in §3.5, where silent acceptance is permitted).

---

## 10. Failure modes + mitigations

### 10.1 Register

| FM | Failure mode | Early signal | Mitigation | Fallback |
|---|---|---|---|---|
| FM-01 | Reviewer non-completion (async) | < 60 % of reviewers by day 3 | Direct facilitator follow-up; escalate to line manager | Extend P2 by 2 days; slip workshop |
| FM-02 | Workshop deadlock on a DG | 3-minute time-box elapsed without consensus twice | Park DG; assign facilitator + domain owners to resolve offline | Defer DG to PD-3023 with explicit flag |
| FM-03 | Family-definition challenge surfaces (PD-3020 flaw) | Reviewer argues a family should be merged / split | Route to PD-3020 amendment (separate cycle) | Pause PD-3026 until PD-3020 amends and re-run |
| FM-04 | Navigation-mechanism challenge surfaces (PD-3019 flaw) | Reviewer argues a mechanism is missing / mis-specified | Route to PD-3019 amendment; PD-3024 §11 reconciliation may need re-work | Pause PD-3026 until PD-3019 amends and re-run |
| FM-05 | Artefact change between bundle lock + sign-off | Author edits AR-01 or AR-02 mid-cycle | Re-circulate bundle; reset P4 window | Cycle slips by the minimum re-review time |
| FM-06 | Domain veto not raised in workshop but raised at sign-off | Domain signer flags objection in §9.3 window | Facilitator escalates to resolve within 2 days | Mandatory re-workshop on the parked DG |
| FM-07 | Empirical evidence (from earlier telemetry / research) contradicts ranking mid-cycle | New data lands during P2 or P3 | Pause P4; consult Clinical + Product + Research; amend before sign-off | Cycle slips; re-ratify after amendment |

### 10.2 Pattern observations

- Every failure mode has a **signal**, a **mitigation**, and a **fallback**. No failure mode leaves the cycle in ambiguous state.
- FM-03 + FM-04 deliberately route outside PD-3026 rather than absorbing the amendment — cross-doctrine amendments must not skip their home change-control.
- FM-07 is the only failure mode that can cause a v1.0 to defer past the 8-day cycle by design.

---

## 11. Post-sign-off cascade checklist (15 steps)

Once the sign-off memo is published, these 15 steps execute in order. Ownership named per step; facilitator tracks completion.

| # | Step | Owner | Gating? |
|---|---|---|---|
| 1 | Tag PD-3025 v1.0 + PD-3024 v1.0; archive v0.1. | Document authors | yes |
| 2 | Merge amendment register into both docs' changelogs. | Document authors | yes |
| 3 | Apply DG-N1..N4 reconciliation to PD-3019 v0.2. | PD-3019 maintainer | yes |
| 4 | Add tier annotation to PD-2994 FG schema (CR-S05). | PD-2994 maintainer | no |
| 5 | Update PD-2978 ticket template with *target tier* + *surfacing mechanism* fields (CR-S06). | PD-2978 author | no |
| 6 | Publish release-planning doctrine alignment note (T1 + emphasis families are release-1 candidates) (CR-S07). | Release-planning author | no |
| 7 | Extend PD-3005 XNV register with STR-01..STR-12 references (CR-S08). | PD-3005 maintainer | no |
| 8 | Open PD-3023 subtask for refinement-protocol authoring. | Mobile Product Lead | yes |
| 9 | Brief Mobile Engineering on §3, §4, §6, §8, §9, §11 of PD-3024 for build handoff. | Mobile Engineering Lead | no |
| 10 | Brief QA on §12 anti-pattern register + CI coverage; scope CI lint tasks. | QA Lead | no |
| 11 | Brief Privacy / Compliance on §6 off-app rules + §10 emphasis overlay consent. | Privacy / Compliance Lead | no |
| 12 | Brief Accessibility on §3.8 tab labels + §4.6 FAB + §5.4 trust-chips + §10 gestures. | Accessibility Lead | no |
| 13 | Schedule first compensating control (card-sort, CC-X1) with UX Research. | Mobile Design Lead | no |
| 14 | Add PD-3025 + PD-3024 to onboarding reading list. | Onboarding author | no |
| 15 | Post parent-roll-up summary on PD-3021 + transition PD-3021 to Done. | Mobile Product Lead | yes |

### 11.1 Gating rules

- Steps marked *gating* must complete before downstream design / engineering work begins (e.g. no primary-tab build before Step 1 + 3 + 9).
- Non-gating steps run in parallel within their owning teams.

### 11.2 Tracking

- Cascade checklist is reviewed weekly by facilitator until all 15 items close.
- Any step blocked for > 5 business days is escalated to Mobile Product Lead.

---

## 12. DGs for PD-3023 (refinement-protocol inputs)

| # | Gate | Notes |
|---|---|---|
| DG-P1 | Refinement cadence — scheduled (e.g. quarterly) vs evidence-triggered vs both | Inputs: §10 FM-07; CC-X4 telemetry volatility. |
| DG-P2 | Evidence threshold for re-ranking — fixed (e.g. ≥ 20 % usage delta) vs committee-judged | Inputs: F1 frequency volatility; clinical-safety concerns. |
| DG-P3 | Refinement amendment lifecycle — mirror PD-3006 5-state vs lighter 3-state | Inputs: velocity of change vs governance burden. |
| DG-P4 | Refinement sign-off quorum — full 7-signer vs streamlined (3-signer minimum) | Inputs: FM-06 risk; cycle-time constraint. |
| DG-P5 | Compensating controls (CC-X1..X4) frequency + ownership | Inputs: research capacity + launch schedule. |
| DG-P6 | Relationship between PD-3023 and other refinement protocols (PD-3002, PD-3006) — shared template vs bespoke | Inputs: maintenance cost of duplicated protocols. |

---

## 13. Known limitations

1. **8-day cycle is aggressive.** Complex objections may force slippage.
2. **No direct end-user input.** See §8 rationale; mitigated by compensating controls, but doctrinal authority ≠ empirical authority.
3. **7 mandatory signers is a coordination cost.** Delegate rule (§4.5) mitigates single-point absence, not systemic calendar pressure.
4. **Artefact bundle is text-heavy.** Less-technical reviewers may find density high; mitigate with DG worksheet (AR-04).
5. **Workshop is single session.** A 2-hour session would reduce time-box pressure but increase coordination difficulty.
6. **Domain veto is binary (block / accept).** Graduated objection levels would increase nuance but add process cost.
7. **No dedicated reviewer onboarding session.** New reviewers joining the cycle must self-orient.
8. **Cascade checklist is manual.** Automated tracking (Jira subtasks) would reduce facilitator burden; deferred to a future PD-3026 MINOR.
9. **Async questionnaire is static.** Adaptive questioning (e.g. *show CC-3 only if CC-1 flagged*) would improve signal but add tooling need.
10. **Sign-off memo is single-artefact.** Multi-stakeholder digital signature tooling not yet standardised.

---

## 14. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring to PD-3025, PD-3024, PD-3019, PD-3020, PD-2994, hard gates, principles, PD-3018 / PD-3001 / PD-3007 reuse (§2). ✓
3. 5-phase workflow with durations + owners + outputs (§3). ✓
4. 7 mandatory signers + 2 advisory roles + rationale (§4). ✓
5. 5-artefact circulation bundle with freshness + access + out-of-scope rules (§5). ✓
6. Async questionnaire covering DG-R1..R6 + DG-S1..S6 + CC-1..CC-4 (§6). ✓
7. 90-minute sync workshop agenda with facilitation + enforcement rules (§7). ✓
8. End-user cohort skip with rationale + 4 compensating controls + governance (§8). ✓
9. Amendment register schema + sign-off memo template + completion rules (§9). ✓
10. 7-entry failure-mode register with signals + mitigations + fallbacks (§10). ✓
11. 15-step post-sign-off cascade checklist with owners + gating rules (§11). ✓
12. 6 DGs for PD-3023 refinement protocol (§12). ✓
13. 10 known limitations (§13). ✓

All 13 checked.

---

## 15. Handoff

### 15.1 To stakeholders (mandatory signers + advisory roles)

- Read §§1, 4, 5, 6, 8 before the cycle opens.
- Complete §6 questionnaire during P2.
- Attend §7 workshop.
- Sign off via §9.2 memo.

### 15.2 To facilitator (Mobile Product Lead)

- Own P1 preparation (artefact lock, kick-off) + P3 workshop + P4 amendment window + P5 sign-off tracking.
- Monitor §10 failure modes; escalate early.
- Drive §11 cascade checklist to completion.

### 15.3 To document authors (PD-3025 + PD-3024)

- Own amendment authoring + amendment register (§9.1).
- Re-circulate amended docs + track 48-hour objection window.

### 15.4 To PD-3023 author

- §10 + §11 + §12 + §13 feed refinement-protocol authoring.
- Evidence from compensating controls (CC-X1..X4) feeds refinement cycles.

### 15.5 To PD-3019 maintainer

- §11 step 3 — apply DG-N reconciliation (already authored in PD-3024 §11).

### 15.6 To PD-2994 + PD-2978 + release-planning + PD-3005 maintainers

- §11 steps 4–7 — each consumes one cascade.

### 15.7 To Mobile Engineering + QA + Privacy + Accessibility

- §11 steps 9–12 — domain-specific briefings post-sign-off.

### 15.8 To UX Research

- §11 step 13 — schedule CC-X1 card-sort; plan CC-X2..X4 roll-in.

### 15.9 To onboarding

- §11 step 14 — add PD-3025 + PD-3024 to canonical onboarding reading list.

---

## 16. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3026 | 2026-04-23 | Initial validation playbook for the PD-3025 + PD-3024 bundle. §§1–2 purpose + scope + non-goals + anchoring to PD-3025 / PD-3024 / PD-3019 / PD-3020 / PD-2994 / hard gates / principles / PD-3018 + PD-3001 + PD-3007 reuse. §3 5-phase async-first workflow (~8 business days): P1 preparation (1 day) → P2 async review (3 days) → P3 sync workshop (90 min) → P4 amendments + confirmation (2 days) → P5 sign-off (1 day); workflow invariants. §4 7 mandatory signers (Mobile Product Lead, Design Lead, Mobile Engineering Lead, QA Lead, Accessibility Lead, Clinical Advisor, Privacy / Compliance Lead) with elevation rationale; 2 advisory roles (PD-3020 author, PD-3019 author); end-user cohort + finance deliberately excluded; blocking-veto authority + substitution rules. §5 5-artefact bundle (PD-3025 v0.1, PD-3024 v0.1, questionnaire, DG worksheet, sign-off memo) with freshness + access + out-of-scope rules. §6 async questionnaire: Part A DG-R1..R6 (ranking gates from PD-3025), Part B DG-S1..S6 (structure gates from PD-3024), Part C CC-1..CC-4 (invariant check, domain blind-spot check, anti-pattern enforceability, cascade readiness); completion norms. §7 90-min workshop agenda with per-segment time-boxing + facilitation rules (3-min consensus time-box, domain-veto handling, remote / in-person / hybrid posture, live artefacts). §8 end-user cohort skip with 4-point rationale + 4 compensating controls (CC-X1 card-sort, CC-X2 tree-test, CC-X3 per-FG usability, CC-X4 field telemetry) + governance. §9 amendment register schema (12-field) + sign-off memo template (7-section) + completion rules (all 7 signatures, conditional sign-off allowed, no silent sign-off). §10 7 failure modes (FM-01 non-completion, FM-02 workshop deadlock, FM-03 family-definition challenge, FM-04 navigation-mechanism challenge, FM-05 artefact change mid-cycle, FM-06 late domain veto, FM-07 empirical contradiction) with signal + mitigation + fallback per mode. §11 15-step post-sign-off cascade checklist with per-step owner + gating flag + weekly-review tracking. §12 6 DGs for PD-3023 (cadence, evidence threshold, amendment lifecycle, sign-off quorum, compensating-control frequency, protocol template relationship). §13 10 known limitations. §14 self-acceptance gate (13 ✓). §15 handoff to stakeholders / facilitator / doc authors / PD-3023 / PD-3019 / PD-2994 / PD-2978 / release-planning / PD-3005 / Mobile Engineering / QA / Privacy / Accessibility / UX Research / onboarding. |
