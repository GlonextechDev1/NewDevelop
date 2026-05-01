# PD-3023 — Family Importance Hierarchy Refinement Protocol

> **Parent story:** [PD-3021 — Task 2.2 — Define Family Importance Hierarchy](https://glonextech.atlassian.net/browse/PD-3021)
> **Subtask:** [PD-3023 — Refine Family Importance Hierarchy Based on Feedback](https://glonextech.atlassian.net/browse/PD-3023)
>
> **Role of this document.** PD-3023 is the long-horizon governance protocol for the family-importance bundle — [PD-3025 — Family Importance Hierarchy + Rationale Register](./pd-3025-family-importance-hierarchy.md) and [PD-3024 — App Structure Operationalisation](./pd-3024-app-structure-hierarchy.md) — after the bundle has been ratified through [PD-3026](./pd-3026-family-importance-validation.md). It defines how amendments are triaged, tracked, versioned, and cascaded; how families are added or retired (in coordination with PD-3020); how tiers shift in response to live evidence; how emphasis overlays are governed; how the four compensating controls (CC-X1 card-sort, CC-X2 tree-test, CC-X3 per-FG usability, CC-X4 field telemetry) feed the protocol; and how emergency-track amendments (clinical-safety field anomaly, regulatory finding, post-ratification feasibility gap) are handled.
>
> **Upstream anchors (authoritative).**
> - [PD-3025 — Family Importance Hierarchy (v0.1)](./pd-3025-family-importance-hierarchy.md) — methodology, tiers, per-family rationale, §10 limitations, §12 DG-R1..R6.
> - [PD-3024 — App Structure Operationalisation (v0.1)](./pd-3024-app-structure-hierarchy.md) — tab + FAB + home + off-app structure, §15 limitations, §14 DG-S1..S6.
> - [PD-3026 — Validation Playbook (v0.1)](./pd-3026-family-importance-validation.md) — hands off §10 failure modes, §11 cascade, §12 DG-P1..DG-P6, §13 limitations, CC-X1..CC-X4 compensating controls.
> - [PD-3002 — Mobile UX Principles Refinement Protocol (v0.1)](./pd-3002-mobile-ux-principles-refinement.md) — precedent template; structural parity inherited.
> - [PD-3006 — Mobile Trust Principles Refinement Protocol (v0.1)](./pd-3006-mobile-trust-principles-refinement.md) — precedent template; structural parity inherited; emergency-track + 8-channel taxonomy borrowed.
> - **Hard gates.** PD-2984 / PD-2993 / PD-2995 — immutable from this protocol.
>
> **Supporting anchors.** PD-3020 (functional-families register — family additions / retirements route here first), PD-3019 (cross-family navigation — DG-N reconciliation cascades), PD-2994 (UI architecture — per-FG surface density cascades), PD-2978 (ticket template — *target tier* + *target FF* fields), PD-3005 (trust principles register — clinical-safety overlay coordination), PD-2999 / PD-3000 (UX principles bundle — joint-cycle coordination via PD-3002).
>
> **Sibling subtasks under PD-3021.** PD-3025 (Done), PD-3024 (Done), PD-3026 (Done). PD-3023 is the terminal subtask; ratification of this v0.1 closes PD-3021.
>
> **Parent AC alignment (PD-3021).** *“app structure reflects probable real-world behavior.”* Real-world behaviour is observable only post-launch; PD-3023 is the doctrinal apparatus that keeps the structure aligned with that behaviour as evidence accrues.

---

## 1. Purpose + scope

### 1.1 What this protocol is

1. A **4-class triage framework** (§3) — editorial / structural / doctrinal / cross-doc — with ranking-specific routing for tier shifts, methodology amendments, emphasis overlays, and segment overlays.
2. A **5-state amendment lifecycle** (§4) — proposed → triaged → drafted → reviewed → ratified — with class-indexed SLAs and an emergency-track override.
3. A **3-track cadence** (§5) — graduation track (one-shot post-PD-3026), quarterly track (scheduled), evidence-triggered track (telemetry-driven) — plus an **emergency track** for clinical-safety, regulatory, and post-ratification feasibility-gap incidents.
4. An **evidence-threshold + re-ranking gate** (§6) — defines what telemetry signal magnitudes, durations, and corroboration profiles justify a tier shift.
5. **Semver + lockstep rules** (§7) for PD-3025 + PD-3024 with one-way de-linking and downstream citation discipline.
6. A **tier-shift protocol** (§8) — the ranking-domain operation: how a tier change in PD-3025 cascades through PD-3024 §§3–7 + §10 plus PD-3019 / PD-2994 / PD-2978.
7. A **family-addition / family-retirement protocol** (§9) — routed primarily through PD-3020, with PD-3025 + PD-3024 cascades.
8. **Emphasis-overlay governance** (§10) — adding, removing, sunset-window, and conflict-precedence rules for FF-10 + FF-07 overlays and any future overlays.
9. **Compensating-control governance** (§11) — operationalises CC-X1 card-sort, CC-X2 tree-test, CC-X3 per-FG usability, CC-X4 field telemetry; ownership, cadence, evidence schema, and intake into the §13 register.
10. An **8-channel feedback taxonomy** (§12) with intake owners + SLAs.
11. An **amendment register schema** (§13) — append-only, ranking-specific fields, cross-register coordination.
12. **Roles + responsibilities + author rotation** (§14) with class-indexed sign-off quorums.
13. **Eight failure modes** (§15) covering ranking thrash, evidence-threshold gaming, segment-overlay sprawl, and emergency-track exhaustion.
14. A **cross-document cascade register** (§16).
15. **Four DGs** for future PD-3023 cycles (§17), **ten known limitations** (§18), **self-acceptance gate** (§19), **handoff** (§20), **changelog** (§21).

### 1.2 What this protocol is NOT

- **Not a re-validation playbook.** Graduation-track validation follows PD-3026; this protocol references it, does not replace it. Re-validation cycles for major doctrinal change reuse the PD-3026 5-phase workflow.
- **Not a re-author of PD-3025 or PD-3024.** It never authors ranking or structural doctrine; it authors *the process by which doctrine changes*.
- **Not a release-planning protocol.** Release scheduling is owned in the release-planning doctrine (PD-3025 cascade CR-07); this protocol only defines when a version bump graduates.
- **Not a backlog groomer.** Amendments feed Jira via the PD-2978 ticket template; this protocol is upstream of that.
- **Not a cross-product doctrine.** Mobile-only; web / desktop / partner-API ranking refinement is separate.
- **Not a research-protocol authoring doc.** CC-X1..CC-X4 protocol details (card-sort instrument, tree-test scenarios, telemetry schema) live with UX Research + Engineering Analytics; this document defines *governance* of those controls, not their *execution*.

### 1.3 Why ranking + structure refinement needs a dedicated protocol

- **PD-3025 is evidence-pending.** §10 limitation #1 explicitly notes there is no pre-launch telemetry. The bundle is doctrinally ratifiable (PD-3026) but empirically open. PD-3023 is the protocol that consumes empirical evidence and applies it to doctrine.
- **Ranking is structurally load-bearing.** A tier change in PD-3025 cascades into 6+ sections of PD-3024 (tab set, FAB scope, home composition, off-app surfacing, secondary navigation, emphasis overlays). Without coordinated amendment governance, structure drifts silently from ranking.
- **Emphasis overlays are non-uniform.** FF-10 disaster recovery + FF-07 release-key are Tier 4 / Tier 2 in raw frequency but operationally critical at moment-of-need. Their overlay treatment can be eroded or over-applied without a governance spine.
- **Segment + cohort variance is unmodelled in v0.1.** PD-3025 §10 limitations 2–3 + 9 explicitly defer chronic-illness, onboarding-vs-steady-state, and power-user cohorts. PD-3023 is where these surface as proposed amendments grounded in segmentation evidence.
- **PD-3019 has reserved DG-Ns for ranking-derived defaults.** PD-3024 §11 already reconciled DG-N1..N4. If subsequent ranking shifts re-open DG-Ns, PD-3023 owns the protocol that re-cascades to PD-3019.
- **Versioning hygiene matters downstream.** PD-3019 / PD-2994 / PD-2978 / release-planning all cite PD-3025 + PD-3024 by version; without defined semver + lockstep, downstream citations cannot be audited.
- **Tri-cycle coordination.** PD-3002 + PD-3006 both run quarterly cycles. Without a joint-cycle clause, cross-register amendments (e.g. a P-05 trust-principle change that lands a new emphasis overlay on FF-08) drift across the three protocols.

### 1.4 Workflow position

- **Predecessors.** PD-3025 v0.1 (Done). PD-3024 v0.1 (Done). PD-3026 v0.1 (Done; cascade step 8 explicitly opens this subtask).
- **This subtask.** Refinement protocol authored at v0.1; authoring is the deliverable.
- **Successors.**
  - **Immediate.** PD-3021 parent rollup to *Done* (all four subtasks complete).
  - **Recurring.** Each quarterly + evidence-triggered cycle consumes this protocol.
  - **Ad hoc.** Emergency-track invocations as triggers fire (clinical-safety, regulatory, feasibility-gap).

### 1.5 Audience

- **Primary.** Mobile Product Lead (protocol owner + version-stamp authority), Mobile Design Lead (co-owner of triage + tier-shift drafting), Mobile Engineering Lead (telemetry contract owner, T-Em-3 emergency-track authority).
- **Primary.** PD-3025 / PD-3024 amendment authors (rotating per §14.3).
- **Secondary.** QA Lead (signal-measurement amendments + STR-01..STR-12 regression), Privacy / Compliance Lead (off-app + emergency overlay cascades), Accessibility Lead (PD-3025 §10.7 limitation closure + tab + chrome amendments), Clinical Advisor (FF-05 placement + clinical-safety emphasis overlays).
- **Secondary.** Mobile Research Lead (CC-X1 / CC-X2 / CC-X3 owner), Engineering Analytics Lead (CC-X4 owner).
- **Tertiary.** PD-3002 + PD-3006 maintainers (joint-cycle coordination), PD-3020 maintainer (family-add / family-retire routing), PD-3019 maintainer (DG-N re-cascade), PD-2994 maintainer (per-FG surface density cascade), PD-2978 maintainer (ticket template *target tier* field), release-planning author, future Mobile Product Leads (this document is the onboarding artefact for governance of the family-importance corpus).

### 1.6 Conventions inherited

- **Tone-gate.** Sentence case for headings + body; present-active register; em-dashes for asides; curly apostrophes; no exclamations; no second-person in clinical / safety prose. Inherited from PD-3025 / PD-3024 / PD-3026 / PD-3002 / PD-3006.
- **Schema parity.** PD-3025 §3 6-factor methodology + 4-tier taxonomy is authoritative; any proposed methodology change is doctrinal-class. PD-3024 §12 STR-01..STR-12 anti-pattern register is authoritative; any new STR is doctrinal-class.
- **Hard-gate inviolability.** PD-2984 / PD-2993 / PD-2995 are immune from amendment under this protocol. Any change touching them is routed to the appropriate hard-gate amendment cycle (out of scope here).
- **Emphasis rule (PD-3025 §3.6).** Rare-but-critical families remain protected; tier downgrades alone never remove emphasis overlay without an explicit §10 amendment.

### 1.7 How to read this document

- **First-time read.** §§1–2 to understand the governance spine; skim §§3–6 for triage + lifecycle + cadence + evidence threshold; reference §§7–11 as needed for ranking-specific operations; §§12–16 for register + cascade.
- **At quarterly cycle start.** §5.2 (quarterly track) + §4 (lifecycle) + §13 (register).
- **When telemetry surfaces a candidate tier shift.** §6 (evidence threshold) → §8 (tier-shift protocol).
- **When a new family is proposed.** §9 — but route to PD-3020 first.
- **When an emergency-track candidate fires.** §5.4 + §15.FM-08.
- **When coordinating with PD-3002 / PD-3006.** §2 + §5.5 (annual joint cycle).

---

## 2. Relationship to PD-3002 + PD-3006

### 2.1 Parity

The three refinement protocols share a deliberate template; downstream readers and authors switching between protocols carry transferable skill.

- **4-class triage.** Editorial / structural / doctrinal / cross-doc — identical class names + decision rules.
- **5-state lifecycle.** Proposed → triaged → drafted → reviewed → ratified — identical shape; only SLAs vary by domain risk profile.
- **Quarterly cadence.** All three protocols run ~13-week cycles aligned to product quarters.
- **Emergency track.** Compressed cycle ≤ 4 business days; identical structure.
- **Semver + lockstep.** Both PD-3002 (PD-2999 + PD-3000) and PD-3006 (PD-3005 + PD-3004) lockstep two documents. PD-3023 lock-steps PD-3025 + PD-3024 — same pattern.
- **Retirement + addition protocols.** Shape-parity; only the *unit being retired* differs (PD-3002 retires UX principles, PD-3006 retires trust principles, PD-3023 retires families — and the family-retirement primary owner is PD-3020, not this doc).
- **Amendment register schema.** Shared 12-field schema; ranking-specific fields are additions, not replacements.
- **Author rotation discipline.** No author chairs two consecutive quarterly cycles unless the mandatory-reviewer set explicitly consents.

### 2.2 Divergence

- **Evidence-triggered track is first-class.** PD-3002 + PD-3006 invoke telemetry as a feedback source within the quarterly track. PD-3023 elevates telemetry to its own track (§5.3) because ranking is empirically falsifiable in a way principle doctrine is not.
- **Tier-shift is a ranking-specific operation.** PD-3002 / PD-3006 have no analogue; §8 is bespoke to PD-3023.
- **Family-add / family-retire routes through PD-3020 first.** PD-3002 / PD-3006 author principle additions / retirements internally; PD-3023 *consumes* family-roster changes and re-derives ranking + structure (§9).
- **Emphasis-overlay governance is bespoke.** PD-3024 §10 establishes overlays for FF-10 + FF-07; PD-3023 §10 governs their evolution. PD-3002 / PD-3006 have no analogue concept.
- **Segment-overlay sprawl is a domain-specific failure mode.** §15.FM-07. PD-3002 / PD-3006 have no equivalent because principles are universal-by-default.
- **Compensating-control governance is bespoke.** PD-3026 §3 enumerates CC-X1..CC-X4 explicitly; §11 here governs them. PD-3001 / PD-3007 have lighter compensating-control sets.
- **Triage-class hint differs by source.** Field telemetry → typically *structural* in PD-3002 (signal mismatch); in PD-3023, field telemetry → typically *doctrinal* (because ranking is the doctrine, and telemetry is the primary evidence).
- **Sign-off quorum default.** PD-3023 default is *streamlined 3-signer for editorial + structural; full 7-signer for doctrinal + cross-doc* (resolves DG-P4; see §14.2). PD-3002 uses 6-signer floor; PD-3006 uses 7-signer floor with class-relaxation. PD-3023 is closer to PD-3006 with the same 7-signer panel inherited from PD-3026 §4.

### 2.3 Annual joint cycle

- **Joint UX + trust + ranking cycle.** Once per year (target Q3 each year), the quarterly-track cadences of PD-3002, PD-3006, and PD-3023 align for a 2-day joint cycle to resolve cross-register amendments in a single sitting.
- **Owner.** Mobile Product Lead (chair across all three protocols).
- **Scope.** Cross-doc amendments tagged in any one of the three registers that name another register as a co-amendment target.
- **Output.** Coordinated MAJOR or MINOR bumps across the three bundles; shared sign-off memo.
- **Cadence rationale.** Once per year balances coordination cost against drift risk; raised in §17.DG-RR3 for review after one full cycle.

### 2.4 Resolution of DG-P6 — template-vs-bespoke

- **Default (resolved here).** Bespoke document for PD-3023 with **shared schema where pragmatic**.
- **Bespoke elements.** §6 evidence-threshold gate, §8 tier-shift protocol, §10 emphasis-overlay governance, §11 compensating-control governance, §15.FM-05 / FM-06 / FM-07 ranking-domain failure modes.
- **Shared elements.** §3 triage class definitions, §4 lifecycle states, §13 register schema fields (with ranking-additions), §14 author-rotation discipline.
- **Rationale.** Ranking-domain operations have no analogue in PD-3002 / PD-3006; folding them into a shared template would either dilute principle-domain governance or force ranking-domain operations into ill-fitting structural homes. Shared schema preserves auditability + author transferability without erasing domain specificity.
- **Reversal trigger.** If after 2 full cycles ≥ 70 % of PD-3023 amendments are class-overlap with PD-3002 / PD-3006 (cross-doc amendments dominating), §17.DG-RR4 re-opens the template-vs-bespoke decision.

---

## 3. 4-class triage framework

### 3.1 Triage classes

| Class | Definition | Ranking-domain examples | Default total SLA |
|---|---|---|---|
| **Editorial** | Non-semantic change (typo, clarification, formatting) that cannot alter ranking, tier, methodology, or structural rule. | Fix a broken cross-doc link in PD-3025 §3; clarify the wording of PD-3024 §3.4 inclusion-criterion sentence. | 5 business days |
| **Structural** | Schema- or scope-preserving change to doctrine framing — narrowing scope, re-ordering, splitting a section. No tier change, no methodology weight change, no overlay change, no STR addition. | Re-order PD-3025 §5 per-family rationale entries; split PD-3024 §6 off-app surfacing into widget + lock-screen + push subsections. | 2 weeks |
| **Doctrinal** | Change to ranking, tier placement, methodology factor weights, cutoff thresholds, emphasis-overlay inclusion, STR-* addition / removal, or any per-shell / per-role variation. | Move FF-04 from T2 to T1; tighten cutoff sensitivity from ± 1 score-unit to ± 2; add a new STR for low-tier surface bloat. | 1 quarterly cycle (or evidence-track if telemetry-corroborated) |
| **Cross-doc** | Doctrinal-class change whose cascade reaches ≥ 1 document outside the PD-3025 + PD-3024 bundle (PD-3019 / PD-2994 / PD-2978 / PD-3005 / PD-3020 / PD-2999 / PD-3000 / release-planning). | A tier shift on FF-04 that triggers PD-3024 §3 SH-CF tab change + PD-3019 DG-N re-cascade + PD-2994 per-FG density bump. | 1 quarterly cycle minimum; joint cycle if cross-register |

### 3.2 Ranking-specific triage rules

- **Any tier change is doctrinal.** No exceptions. Tier changes always force a PD-3024 cascade audit even if the cascade conclusion is *no structural change required*.
- **Any methodology factor weight change is doctrinal.** Even a single-factor adjustment ripples through every per-family score.
- **Any cutoff-threshold change is doctrinal.** Cutoffs determine tier placement.
- **Any emphasis-overlay add / remove is doctrinal.** Sunset windows are always declared per §10.4.
- **Any STR-* addition is doctrinal.** Any STR-* removal is doctrinal-class with cross-doc impact (test catalogue update).
- **Any per-shell or per-role variation change is doctrinal.** SH-CF / SH-PL / SH-IN tab differences carry product weight.
- **Any change touching PD-3019 DG-N1..N4 reconciliation is cross-doc** — must coordinate with PD-3019 maintainer.
- **Any change touching the off-app surfacing rules (PD-3024 §6) is cross-doc** when it impacts privacy / compliance defaults — Privacy / Compliance Lead is mandatory reviewer.
- **Any change that affects FF-05 placement, FF-10 emphasis, or FF-07 emphasis is cross-doc** — Clinical Advisor is mandatory reviewer.

### 3.3 Default triage heuristic

- **Tone-gate fixes, link repairs, typo sweeps** → editorial.
- **Schema column additions, section splits, re-ordering for clarity** → structural.
- **Anything touching score, weight, tier, cutoff, overlay, STR, per-shell / per-role variation** → doctrinal.
- **Any doctrinal change whose cascade exits the PD-3025 / PD-3024 bundle** → cross-doc.

### 3.4 Triage ambiguity

- When a proposal could be structural or doctrinal, escalate up. Under-classification is the greater risk; doctrine drift is downstream-invisible.
- When a proposal could be doctrinal or cross-doc, escalate up. Cross-doc blast-radius must be identified before drafting starts.
- Escalations are recorded in the §13 register *Triage* field with a one-sentence rationale.

### 3.5 Triage ownership

- **Intake owner.** Mobile Product Lead performs initial triage within 2 business days of capture.
- **Co-triager.** Mobile Design Lead consulted on all structural + doctrinal candidates.
- **Cross-doc gate.** Mobile Engineering Lead consulted whenever cascade scope is uncertain (e.g. telemetry-driven proposals where the schema impact is not yet enumerated).
- **Escalation.** Contested triage routes to the §11.6 mandatory-reviewer panel of the candidate class.
- **Logging.** Class assignment is recorded in the §13 register with rationale; reclassification mid-cycle requires a logged backward transition (§4.5).

### 3.6 Anti-pattern triage decisions

- **Do not merge multiple items into a single amendment** unless they share a tier, an FF, or a structural rule.
- **Do not promote an editorial sweep into a doctrinal amendment** — they travel separately even if they touch the same section.
- **Do not defer triage** beyond 5 calendar days of capture; stale captures lose evidentiary momentum.
- **Do not down-classify a candidate** to fit it into a faster cycle. Cycle pressure is governed in §15.FM-01, not by under-classification.

---

## 4. 5-state amendment lifecycle

### 4.1 States

| State | Entry criterion | Owner | Exit criterion |
|---|---|---|---|
| **proposed** | Intake owner creates amendment row from a §12 channel. | Whoever recorded it. | Triage class assigned per §3. |
| **triaged** | §3 class assigned; lifecycle SLA begins. | Mobile Product Lead. | Author identified per §14 rotation; cycle slot assigned (§5). |
| **drafted** | Author produces amendment text + cascade-impact list + sign-off list. | Assigned author (typically a mandatory reviewer for the class). | Draft circulated to consultation circle. |
| **reviewed** | Consultation circle returns verdict — accepted / accepted-with-revision / rejected / deferred. | Mobile Product Lead drives consensus. | All required sign-offs captured per §14.2; no blocking dissent. |
| **ratified** | Amendment merged; PD-3025 / PD-3024 changelog updated; §7 version bumped. | Author + Mobile Product Lead. | Terminal. Reversals are new amendments, never silent edits. |

### 4.2 Class-indexed SLAs

| Class | Proposed → triaged | Triaged → drafted | Drafted → reviewed | Reviewed → ratified | Total SLA |
|---|---|---|---|---|---|
| Editorial | 2 days | 1 day | 1 day | 1 day | 5 business days |
| Structural | 2 days | 3 days | 5 days | 4 days | 2 weeks |
| Doctrinal | 2 days | 2 weeks | 2 weeks | 1 week | 1 quarterly cycle |
| Cross-doc | 2 days | 3 weeks | 2 weeks | 2 weeks | 1 quarterly cycle minimum (joint cycle if cross-register) |

### 4.3 Evidence-track SLA

- **Trigger.** Tier-shift candidate with telemetry corroboration meeting §6 thresholds.
- **Compressed SLA.** Proposed → triaged 2 days; triaged → drafted 1 week; drafted → reviewed 1 week; reviewed → ratified 1 week. Total ≤ 4 weeks.
- **Justification.** Empirical evidence is freshness-sensitive; a 13-week wait erodes signal relevance. The compressed path nonetheless preserves all sign-off requirements (§14.2).

### 4.4 Emergency-track override

- Clinical-safety, regulatory, or feasibility-gap emergency (see §5.4) compresses further: proposed → triaged 2 hours; triaged → drafted 24 hours; drafted → reviewed 48 hours; reviewed → ratified 24 hours. Total ≤ 4 business days.

### 4.5 State-change logging

- Every state transition is timestamped + author-attributed in the §13 register.
- Backward transitions are logged with a one-sentence rationale (e.g. *re-triaged from structural to doctrinal after cascade-impact analysis*).
- Missed SLA = automatic escalation to Mobile Product Lead per §15.FM-01.

### 4.6 Rollback

- Ratified amendments are not silently rolled back.
- A rollback is itself an amendment — minimum structural class, doctrinal class if the rolled-back amendment was doctrinal.
- Ratification clerical errors (typo applied, wrong link merged) are correctable via editorial-class amendment within 24 hours; the correction cites the original AM-ID.

### 4.7 Lifecycle invariants

- Every register row advances strictly left-to-right except where §4.5 backward transitions are explicitly logged.
- An amendment exceeding 2× its class SLA is escalated to Mobile Product Lead per §15.FM-01; reassignment is logged.
- Cycle boundaries do not regress state; an item in *drafted* at quarterly close-out remains in *drafted* into the next cycle.

---

## 5. Cadence model — 3-track + emergency

### 5.1 Graduation track

- **Trigger.** PD-3026 v0.1 sign-off.
- **Cycle.** Single occurrence (one-shot).
- **Input.** PD-3026 §9 amendment register populated during P2–P4 of the validation cycle, plus any DG-R / DG-S / DG-P items deferred to PD-3023 by the PD-3026 workshop (per PD-3026 §10.FM-02 deferral rule).
- **Output.** PD-3025 v0.2 + PD-3024 v0.2 lockstep bump.
- **Owner.** Mobile Product Lead + PD-3026 facilitator (often the same person).
- **Handoff.** Post-graduation, any items not landed in v0.2 are carried into the first quarterly cycle with their state preserved.

### 5.2 Quarterly track

- **Trigger.** Calendar — every ~13 weeks, aligned to product quarter.
- **Cycle length.** ~5 weeks intake + triage; 4 weeks drafting + review; 4 weeks sign-off + cascade.
- **Input.** §13 register items not yet ratified, new captures from §12 channels, post-ship analytics report, design-review escalation log, CC-X3 per-FG usability report.
- **Output.** MINOR bump (PD-3025 v0.N.(M+1) + PD-3024 v0.N.(M+1)) — doctrinal change may trigger MAJOR per §7.1.
- **Owner.** Mobile Product Lead (chair) + Mobile Design Lead (co-chair).
- **Phases.** Q-1 prep (week 1) → Q-2 triage + draft (weeks 2–5) → Q-3 review (weeks 6–9) → Q-4 sign-off + cascade (weeks 10–13).

### 5.3 Evidence-triggered track

- **Trigger.** §6 evidence threshold met for a tier-shift candidate, outside the quarterly cadence.
- **Cycle.** ≤ 4 weeks (per §4.3 compressed SLA).
- **Input.** Telemetry report (CC-X4), corroborating CC-X1 / CC-X2 / CC-X3 evidence if available, plus the candidate amendment.
- **Output.** Doctrinal MINOR or MAJOR bump per §7.
- **Owner.** Mobile Product Lead + Engineering Analytics Lead (telemetry data steward) + Mobile Design Lead (cascade owner).
- **Constraint.** No more than 2 evidence-track amendments per quarter without Mobile Product Lead + Mobile Design Lead joint approval; thrash risk is governed in §15.FM-05.
- **Retrospective.** Each evidence-track amendment is reviewed in the next quarterly cycle for doctrine-stability impact.

### 5.4 Emergency track

- **Triggers (any of three).**
  - **T-Em-1 clinical-safety field anomaly.** A clinical incident (near-miss, report from clinical user, Clinical Advisor observation) attributable to a ranking or structural decision (e.g. FF-05 medications surfaced too low; FF-10 disaster-recovery overlay missed an at-risk surface).
  - **T-Em-2 regulatory or compliance finding.** A regulator or internal compliance audit flags a structural rule (e.g. off-app surfacing leaks PHI; emergency widget defaults violate consent ledger).
  - **T-Em-3 post-ratification feasibility gap.** Engineering discovers a structural rule is not implementable as authored on a target platform (e.g. iOS widget budget cannot host the four-widget inventory; Android lock-screen quick-actions are gated behind unavailable permissions).
- **Ownership.** Mobile Product Lead triages within 2 hours of trigger; emergency cycle runs to completion within 4 business days.
- **Sign-off authority.** Clinical Advisor (T-Em-1), Privacy / Compliance Lead (T-Em-2), Mobile Engineering Lead (T-Em-3) each veto-capable on their trigger class.
- **Communication.** Emergency amendments announced to Mobile Engineering, Design, QA, Privacy, and Clinical orgs within 24 hours of ratification.
- **Retrospective.** Each emergency amendment seeds an entry in the next quarterly retrospective to assess whether a permanent doctrinal strengthening is warranted.

### 5.5 Annual joint cycle (with PD-3002 + PD-3006)

- **Trigger.** Pre-scheduled, target Q3 each year.
- **Cycle length.** ~2 days workshop (preceded by ~4 weeks async preparation across all three protocols).
- **Scope.** Cross-register amendments — items in PD-3023 / PD-3002 / PD-3006 register where a co-amendment in another register is required.
- **Owner.** Mobile Product Lead (chair).
- **Output.** Coordinated MAJOR or MINOR bumps across affected bundles; shared sign-off memo committed at `pd-joint-cycle-[yyyy]-signoff.md`.

### 5.6 Track-assignment decision rules

- Editorial + most structural amendments → quarterly track.
- Doctrinal amendments → quarterly track (default) or evidence-triggered track (if §6 threshold met) or emergency track (if §5.4 trigger fires).
- Cross-doc amendments → quarterly track or annual joint cycle (cross-register).
- Emergency track cannot be invoked for doctrinal-polish amendments; triggers are specific.
- Evidence-triggered track cannot be invoked without explicit telemetry corroboration; opinion-driven proposals route through quarterly.

---

## 6. Evidence threshold + re-ranking gate

This section resolves PD-3026 DG-P2.

### 6.1 Telemetry signal types

- **S-1 session-frequency.** Daily / weekly active surface-rate per FF, normalised by active-user count.
- **S-2 task-completion rate.** Per-FF completed task count per active user (e.g. medication-check-in completions for FF-05).
- **S-3 cross-FF traversal density.** Volume of M-* navigation transitions sourcing from each FF (PD-3019 anchor).
- **S-4 dwell-time.** Time-on-FF per session, distributed across users.
- **S-5 exit-path.** Where users go *after* an FF — informs flow-anchor density (F-02 in PD-3025 §3.2).
- **S-6 abandonment.** FF-entries that do not complete a recognised task within session.

### 6.2 Default re-ranking threshold (resolves DG-P2)

- **Default rule (resolved here).** A tier-shift candidate is supportable when **all three** of the following are met:
  1. **Magnitude.** ≥ 20 % sustained delta on S-1 and ≥ 1 of {S-2, S-3, S-4} versus the rank-justifying baseline.
  2. **Duration.** Sustained over **2 consecutive monthly observation windows** (≥ 60 days).
  3. **Corroboration.** ≥ 1 non-telemetry signal (CC-X1 card-sort, CC-X2 tree-test, CC-X3 per-FG usability, or design-review escalation log) consistent with the telemetry direction.
- **Alternate (committee-judged).** When telemetry magnitude is < 20 % but ≥ 10 % and duration / corroboration are met, the proposal advances to quarterly track only; evidence-track is gated on the 20 % threshold.
- **Rationale.** 20 % over 60 days filters seasonal / launch-bump / promotional noise; corroboration filters telemetry artefacts (instrumentation drift, cohort skew). Both are PD-3025 §10 limitations the protocol must defend against.

### 6.3 Confounders + sensitivity

- **Onboarding cohorts.** New-user surge can inflate FF-02 + FF-09 spuriously. Telemetry must be cohort-stratified before threshold is evaluated.
- **Promotional + release events.** A new feature shipping inside an FF inflates S-1 / S-2 for ≥ 1 cycle. Threshold evaluation excludes the release cycle and the one immediately following.
- **Seasonal effects.** FF-04 (Requests & Shares) plausibly varies with school-year + holiday cycles. Threshold evaluation requires a year-over-year comparison once 12 months of telemetry exist; pre-12-month data uses cohort-controlled baselines instead.
- **Instrumentation drift.** Engineering Analytics Lead is mandatory reviewer on every evidence-track amendment to confirm signal definition has not changed across the observation window.

### 6.4 Multi-signal corroboration rule

- A single signal in isolation is insufficient evidence. Three converging lines (e.g. S-1 + S-2 + CC-X3 finding) are required for evidence-track promotion.
- Conflicting signals (e.g. S-1 up but S-2 down) route to quarterly track for narrative analysis; evidence-track is denied.

### 6.5 Pre-launch evidence

- **Pre-launch.** The 20 % / 60-day rule is non-applicable — there is no production telemetry. PD-3025 §10 limitation #1 stands. Pre-launch tier shifts route through quarterly track only and require ≥ 2 corroborating non-telemetry signals (CC-X1 + CC-X2 + design-review escalation are eligible substitutes).

---

## 7. Semver + lockstep versioning

### 7.1 Version scheme

- `vMAJOR.MINOR.PATCH` applied to both PD-3025 + PD-3024.
- **PATCH.** Editorial-class amendments only.
- **MINOR.** Structural-class amendments; doctrinal-class amendments that preserve the family roster, the tier count, and the methodology factor set.
- **MAJOR.** Family added or retired (PD-3020-routed); methodology factor set changed (factor added / removed); tier-count change (4 → 3 or 4 → 5); cutoff-threshold scheme replaced; emphasis-overlay scope rewritten; STR register restructured.

### 7.2 Lockstep rule

- **Default.** PD-3025 + PD-3024 version in lockstep through v0.x. A version bump on one triggers a matched bump on the other, even if the other is unchanged at content level, so they always share a version stamp.
- **Rationale.** Downstream consumers (PD-3019, PD-2994, PD-2978, PD-3005, release-planning) cite one version stamp per bundle. Drift erodes auditability.

### 7.3 One-way de-linking protocol

- **Trigger.** A change lands on exactly one document with no plausible cascade to the other (rare; example: a clarification in PD-3024 §7 secondary-navigation drawer ordering that has no PD-3025 ranking implication).
- **Protocol.** Record the de-linking in the §13 register with explicit note: *Lockstep de-linked for this amendment; next eligible bump re-links.*
- **Constraint.** De-linking is one-way; ≤ 2 consecutive de-links allowed; a third triggers a mandatory lockstep bump.
- **Hygiene.** §13 hygiene audit (§13.4) flags ≥ 2 consecutive de-links.

### 7.4 Cascade citation discipline

- **Every downstream doc citing PD-3025 / PD-3024 includes the version stamp at citation time** (e.g. *PD-3025 v0.2 §4.3 Tier 1 placements*).
- **On version bump**, Mobile Product Lead runs a citation audit (§16 cascade C-08) to verify no stale references linger in PD-3019 / PD-2994 / PD-2978 / PD-3005 / release-planning / onboarding reading lists.
- **No cascade audit drift.** Audits run within 2 weeks of version-stamp date; overruns are §15.FM-04 escalation candidates.

### 7.5 Tagging + commit hygiene

- **Each version bump is a single commit** with format: `PD-3025+PD-3024 v0.N.M: [AM-IDs]`.
- **Tags.** Repo tags `pd-3025-v0.N.M`, `pd-3024-v0.N.M` applied at release.
- **Parallel work.** No version bump mid-draft; all amendments for the bump land first.

### 7.6 Deprecation markers

- When a family is scheduled for retirement or a tier scheme is scheduled for replacement, a deprecation marker appears in the §13 register with target version + sunset date.
- Both PD-3025 and PD-3024 cross-reference the marker; PD-3024 §10 carries an explicit *deprecated* note for any retiring overlay.

---

## 8. Tier-shift protocol

The ranking-domain core operation. Every tier change touches both PD-3025 and PD-3024 and may cascade further.

### 8.1 Trigger conditions

- **TS-Tg-1 telemetry-driven.** §6 threshold met on a tier-shift candidate; routes to evidence-triggered track.
- **TS-Tg-2 segment-overlay derivation.** A segment cohort (chronic-illness household, power-user, accessibility-anchored) consistently exhibits tier-divergent behaviour and a *segment-adjusted overlay* is proposed (PD-3025 §10 limitation #2 / DG-R3).
- **TS-Tg-3 cohort-effect maturation.** Onboarding-vs-steady-state divergence stabilises; e.g. FF-02 settles to Tier 2 once families complete vault setup (PD-3025 §10 limitation #3).
- **TS-Tg-4 emphasis re-evaluation.** An overlay candidate is re-evaluated and the underlying frequency tier shifts as a consequence (e.g. FF-10 frequency rises into Tier 3 from Tier 4 during an extended-care season).
- **TS-Tg-5 hard-gate-driven shift.** A change in PD-2984 / PD-2993 / PD-2995 forces a tier change (e.g. a new role that elevates a previously-low-frequency family).

### 8.2 Pre-shift gates

Before a tier-shift candidate enters *drafted* state, the author confirms:

- **Gate G-1 — corroboration.** §6.4 multi-signal corroboration met.
- **Gate G-2 — confounder check.** §6.3 confounders ruled out (cohort, seasonal, instrumentation, release-event).
- **Gate G-3 — hard-gate compatibility.** Proposed shift does not violate PD-2984 / PD-2993 / PD-2995. (Hard gates are inviolable; if the shift requires a hard-gate change, the proposal is out of scope and routed to the hard-gate amendment cycle.)
- **Gate G-4 — principle compatibility.** Proposed shift is consistent with PD-2999 + PD-3005 doctrine; if not, joint-cycle coordination with PD-3002 + PD-3006 is required.
- **Gate G-5 — methodology consistency.** Proposed shift can be justified under PD-3025 §3 6-factor methodology with current weights; if a weight change is needed, the proposal is doctrinal MAJOR per §7.1, not a tier shift.

### 8.3 Shift mechanics

A ratified tier shift on FF-X cascades through the bundle as follows:

1. **PD-3025 §4.3** SH-CF tier outcome — re-stated; per-tier acceptance gate re-checked.
2. **PD-3025 §5** per-family rationale entry for FF-X — score breakdown amended; counter-considerations updated.
3. **PD-3025 §6** per-shell variation — SH-PL + SH-IN re-checked for shift consistency.
4. **PD-3025 §7** per-role variation — CF-01..CF-04 re-checked.
5. **PD-3024 §3** primary-tab selection per shell — re-derived if FF-X enters or exits the in-band set.
6. **PD-3024 §4** FAB scope — re-checked if FF-X gains or loses tab status.
7. **PD-3024 §5** home-excerpt density + ordering — re-derived if FF-X enters or exits the 5-default-section list.
8. **PD-3024 §6** off-app surfacing — widget / lock-screen / push inventory re-checked.
9. **PD-3024 §7** secondary navigation — drawer order re-derived for tier-affected entries.
10. **PD-3024 §10** emphasis overlays — re-checked if FF-X is on overlay; overlay status independently re-justified per §10 of this protocol.
11. **PD-3019** DG-N reconciliation re-checked (cascade row CR-S03 from PD-3024 §13).
12. **PD-2994** per-FG surface density re-checked (cascade row CR-S05).
13. **PD-2978** ticket template *target tier* field — back-populate prior tickets if explicit tier was cited.

### 8.4 Post-shift audit

- **Window.** 2 quarterly cycles (~6 months).
- **Owner.** Mobile Product Lead + Engineering Analytics Lead.
- **Method.** Re-evaluate §6 signals against the new tier; check whether the structural cascade is bedding in (no STR-* regression; no cross-FF traversal anomaly).
- **Outcome.** *stable* / *partial* / *unstable*. *unstable* triggers a reverse-shift proposal in the next quarterly cycle (treated as a new amendment, never silent).

### 8.5 Anti-pattern shifts

- **Do not shift a tier on telemetry magnitude alone.** §6.4 multi-signal rule is non-negotiable.
- **Do not shift more than one family per evidence-track cycle** without explicit Mobile Product Lead + Mobile Design Lead joint approval. Concurrent shifts confound post-shift audit.
- **Do not shift to accommodate a single feature launch.** Feature-launches inflate signals temporarily; shift candidates must persist beyond the launch window.
- **Do not shift to reduce engineering effort.** Tier is a doctrinal output, not an effort allocator. Effort decisions consume tier (per PD-3025 §9), not the other way round.

---

## 9. Family-addition / family-retirement protocol

### 9.1 Routing principle

- **Family identity is owned by PD-3020.** PD-3023 does not author family additions or retirements; it consumes them.
- **Order of operations.** Proposal lands on PD-3020; PD-3020 amendment cycle ratifies the family change; PD-3023 then runs a re-derivation cycle on PD-3025 + PD-3024.
- **No backward routing.** A ranking-driven proposal to merge or split a family enters PD-3020 first; it cannot land on PD-3025.

### 9.2 Family-addition trigger conditions

- **FA-Tg-1.** A concept repeatedly appears in PD-2994 / PD-2991 / PD-2978 that the existing 10-FF roster cannot classify cleanly.
- **FA-Tg-2.** A regulator or clinical-advisory body identifies a domain (e.g. mental-health-specific care, end-of-life planning) that the current roster excludes.
- **FA-Tg-3.** Cross-product convergence requires a family alignment (e.g. web introduces a family that mobile must mirror).

### 9.3 Family-addition cascade (post-PD-3020 ratification)

1. **PD-3025 §3** methodology re-applied to the new FF-XI; F-01..F-06 scores derived; tiebreakers applied; tier assigned.
2. **PD-3025 §4.3** SH-CF tier outcome — new FF-XI placed; cutoff sensitivity re-checked.
3. **PD-3025 §5** new per-family rationale entry authored.
4. **PD-3025 §6 + §7** per-shell + per-role variation — new FF-XI evaluated.
5. **PD-3024 §3** SH-CF / SH-PL / SH-IN tab inclusion re-derived; tab-count ceiling (PD-3024 §3.7 + DG-S1) re-checked.
6. **PD-3024 §4** FAB scope re-checked.
7. **PD-3024 §5** home-excerpt re-checked.
8. **PD-3024 §6** off-app surfacing inventory re-checked.
9. **PD-3024 §7** secondary navigation drawer position assigned.
10. **PD-3024 §10** emphasis-overlay candidacy evaluated.
11. **PD-3019** DG-N1..N4 re-cascaded if tab count or home composition changed.

### 9.4 Family-retirement trigger conditions

- **FR-Tg-1.** Family is empirically non-load-bearing across ≥ 2 quarterly cycles (S-1 < 5 % of weakest-Tier-3 family; no S-2 task completions).
- **FR-Tg-2.** Family is functionally absorbed by another (e.g. FF-06 Insurance overlap with FF-03 Records grows so dense the families merge).
- **FR-Tg-3.** Hard-gate change forecloses the family (e.g. regulatory ban on the domain in a target market).

### 9.5 Family-retirement cascade

- Mirror §9.3 but in reverse; affected sections of PD-3025 and PD-3024 are reviewed for orphaned references.
- The retired family is **never deleted** from PD-3025; it is moved to a *retired families* appendix with retirement date + reason. This preserves the audit trail and prevents accidental re-introduction without explicit re-ratification.
- Per-FG content in PD-2994 is migrated or archived per the PD-2994 maintainer’s judgement.

### 9.6 Sign-off requirements

- Both family-addition and family-retirement are **MAJOR** version bumps per §7.1.
- Mandatory signers (full 7-signer panel inherited from PD-3026 §4): Mobile Product Lead, Mobile Design Lead, Mobile Engineering Lead, QA Lead, Accessibility Lead, Clinical Advisor, Privacy / Compliance Lead.
- PD-3020 maintainer is mandatory advisor; PD-3019 + PD-2994 + PD-2978 maintainers are mandatory advisors.
- No family-addition or family-retirement may ratify within the **first two quarters** post-PD-3026 sign-off without explicit Mobile Product Lead + CTO joint approval; doctrine stability is privileged early-life.

---

## 10. Emphasis-overlay governance

PD-3024 §10 establishes overlays for FF-10 (disaster recovery) + FF-07 (release-key intro). PD-3023 governs their evolution.

### 10.1 Overlay scope discipline

- **Eligibility.** A family is overlay-eligible only when its raw frequency tier (Tier 3 or 4) understates its operational importance at moment-of-need. Two markers are required:
  - **M-1 rare-but-critical.** Low frequency; high consequence-of-absence.
  - **M-2 trigger-discoverability.** A non-trivial trigger condition (event, calendar, role state) makes the family contextually surface-able.
- **Bar.** ≥ 2 mandatory signers + Clinical Advisor (when clinical-relevant) must endorse overlay candidacy.

### 10.2 Adding an overlay

- **Trigger.** A previously non-overlay family meets §10.1 criteria as evidenced by ≥ 1 quarterly cycle of design-review escalation log entries OR ≥ 1 clinical-safety entry (T-Em-1 trigger pattern even if no incident yet).
- **Process.** Doctrinal-class amendment routed via quarterly track (or evidence-track if telemetry-corroborated). Author drafts the overlay specification matching PD-3024 §10 schema (trigger, surface-set, suppression rules, accessibility specs, conflict-precedence note).
- **Sign-off.** Full 7-signer panel + Clinical Advisor (if M-1 cites clinical consequence) + Privacy / Compliance Lead (if the trigger uses calendar or location).
- **Effect.** PD-3024 §10 amended; PD-3025 §3.6 emphasis rule cross-checked; overlay added to STR-* surveillance set in PD-3024 §12 if a new anti-pattern is foreseen.

### 10.3 Removing an overlay

- **Trigger.** Overlay no longer satisfies §10.1 markers — frequency rose into Tier 1 / 2 (no longer rare), or the trigger condition has materially diminished (no longer a moment-of-need pattern), or operational importance has been absorbed by another structural mechanism.
- **Process.** Doctrinal-class amendment routed via quarterly track only (never evidence-track or emergency-track — overlay removal is a de-risking decision that benefits from deliberation).
- **Sunset window.** Minimum 1 quarter notice; overlay marked *deprecated* in PD-3024 §10 and PD-3024 §13 cascade register; consumers (PD-2994, PD-2978) cited.
- **Sign-off.** Full 7-signer panel.
- **Reversal.** If post-removal evidence shows the overlay was load-bearing (e.g. clinical-safety incidents emerge), re-addition follows §10.2; never silent re-instatement.

### 10.4 Conflict-precedence rules

- **Overlay > tier default** (per PD-3024 §15 limitation #8) — when a Tier 4 family on overlay temporarily occupies real-estate that another mechanism would otherwise hold, overlay wins.
- **Overlay vs hard-gate.** Hard gate wins; overlays cannot override PD-2984 / PD-2993 / PD-2995. If a proposed overlay surface violates hard gates, the overlay is non-eligible.
- **Multiple overlays on the same surface.** Conflict resolution by (1) clinical-safety priority (T-01..T-08 trust principles winning), (2) operational-criticality heuristic (FF-10 disaster > FF-07 release-key > others), (3) Mobile Product Lead arbitration as final tie-break.
- **Surface budget.** No more than 2 overlays may target the same shell-chrome region simultaneously without explicit Mobile Design Lead + Mobile Product Lead joint approval; sprawl is governed in §15.FM-06.

### 10.5 Overlay sunset rule

- Each overlay carries a sunset review date in the §13 register: **2 quarterly cycles after introduction**.
- Sunset review confirms the overlay is still load-bearing (M-1 + M-2 still met) or proposes removal per §10.3.
- A skipped sunset review is §15.FM-06 escalation; overlays do not survive on inertia.

---

## 11. Compensating-control governance

PD-3026 §3.6 + §8 establish four compensating controls — CC-X1 card-sort, CC-X2 tree-test, CC-X3 per-FG usability, CC-X4 field telemetry — that substitute for direct end-user validation. PD-3023 §11 governs them. This section resolves PD-3026 DG-P5.

### 11.1 CC-X1 — card-sort

- **Purpose.** Detect cognitive grouping errors in the family roster + tier banding (PD-3025 §3 / §4).
- **Cadence.** **Once at v0.2** (post-PD-3026 sign-off, before first quarterly cycle); **then on demand** when family-add / family-retire is proposed (§9), or when DG-RR1 cadence revision warrants.
- **Owner.** Mobile Research Lead (recruit, instrument, analyse) + Mobile Design Lead (consume findings).
- **Output.** Card-sort report committed at `docs/research/cc-x1-cardsort-[yyyy-qn].md`; findings transcribed to §13 register as one or more proposed amendments.

### 11.2 CC-X2 — tree-test

- **Purpose.** Detect navigation-failure patterns under the PD-3024 §§3 / 7 structural rules.
- **Cadence.** **Twice a year** (Q1 + Q3) **and** on demand when PD-3024 §3 SH-CF tab set changes.
- **Owner.** Mobile Research Lead + Mobile Design Lead.
- **Output.** Tree-test report committed at `docs/research/cc-x2-treetest-[yyyy-qn].md`; findings transcribed to §13 register.

### 11.3 CC-X3 — per-FG usability

- **Purpose.** Detect surface-level usability issues per family group; feeds STR-* register evolution.
- **Cadence.** **Rolling** — one FG per quarter, prioritised by §13 amendment activity + tier-shift candidacy.
- **Owner.** Mobile Research Lead + per-FG owner (PD-2994 cross-link).
- **Output.** Per-FG usability report committed at `docs/research/cc-x3-fg-[ff-id]-[yyyy-qn].md`.

### 11.4 CC-X4 — field telemetry

- **Purpose.** Maintain S-1..S-6 signal definitions (§6.1); feed evidence-triggered track.
- **Cadence.** **Continuous** (instrumented in product; reports compiled monthly).
- **Owner.** Engineering Analytics Lead + Mobile Engineering Lead.
- **Output.** Monthly signal report; quarterly cumulative report committed at `docs/analytics/cc-x4-telemetry-[yyyy-qn].md`.

### 11.5 Ownership + cadence summary

| Control | Owner | Cadence | Default report cadence |
|---|---|---|---|
| CC-X1 card-sort | Research Lead + Design Lead | Once at v0.2 + on demand | Per execution |
| CC-X2 tree-test | Research Lead + Design Lead | 2×/year + on demand | Per execution |
| CC-X3 per-FG usability | Research Lead + per-FG owner | Rolling (1 FG / quarter) | Per execution |
| CC-X4 field telemetry | Analytics Lead + Engineering Lead | Continuous | Monthly + quarterly cumulative |

### 11.6 Intake into the §13 register

- Every CC report seeds at least one §13 row tagged *Source = CC-X[N]*.
- CC-X4 monthly reports do not automatically seed amendments; only signal anomalies meeting §6 thresholds advance.
- CC-X1 / CC-X2 / CC-X3 findings seed at least one row even if the recommendation is *no change* — to preserve audit trail.

### 11.7 Funding + capacity

- **Capacity floor.** ≥ 1 Research-Lead-week / quarter dedicated to CC governance; ≥ 0.25 Engineering-Analytics-week / month to CC-X4.
- **Capacity overrun mitigation.** If CC-X3 rolling cadence cannot complete one FG / quarter, Mobile Product Lead documents the slip in §13 register *Notes* field and escalates to capacity planning.
- **De-prioritisation discipline.** Telemetry (CC-X4) is never de-prioritised; the other three may slip with logged rationale.

### 11.8 Anti-patterns

- **Do not skip CC-X1 / CC-X2 to fast-track a tier shift** — corroboration discipline (§6.4) is non-negotiable.
- **Do not commission a one-off card-sort to ratify a pre-decided amendment** — research-as-rubber-stamp is governance breach.
- **Do not let CC-X4 telemetry definitions drift silently** — every signal-definition change is itself a §13 amendment (structural class minimum).

---

## 12. Feedback-source taxonomy

| # | Channel | Intake owner | Triage SLA | Default class hint |
|---|---|---|---|---|
| FC-1 | PD-3026 graduation backlog (parked DGs from validation workshop) | Mobile Product Lead | 5 business days | Doctrinal |
| FC-2 | Quarterly stakeholder review (UC-08 analogue) | Mobile Product Lead | End of quarter | Mixed |
| FC-3 | CC-X4 field-telemetry anomaly | Engineering Analytics Lead | 3 business days | Doctrinal (if §6 threshold met) or structural |
| FC-4 | CC-X1 / CC-X2 / CC-X3 research findings | Mobile Research Lead | 1 week post-report | Doctrinal or structural |
| FC-5 | Design-review escalation log (PD-3024 §12 STR-* surveillance) | Mobile Design Lead | 1 week | Structural or doctrinal |
| FC-6 | Clinical-safety report | Clinical Advisor | 24 hours (emergency-track candidate) | Doctrinal or emergency |
| FC-7 | Compliance / regulatory finding | Privacy / Compliance Lead | 24 hours (emergency-track candidate) | Doctrinal or emergency |
| FC-8 | Cross-doc cascade request (from PD-3019 / PD-2994 / PD-2978 / PD-3005 / PD-3020 / PD-3002 / PD-3006 maintainers) | Mobile Product Lead | 1 week | Cross-doc |

### 12.1 Channel hygiene

- Every channel has a named intake owner; orphaned channels are governance breach.
- Intake owner records the feedback in the §13 register at *proposed* state with channel citation.
- Anonymous or unsourced feedback is accepted but lower-priority (default class hint = editorial).

### 12.2 Cross-channel correlation

- An amendment proposed from multiple channels is prioritised higher; the §13 row links all contributing channels.
- Recurring patterns (e.g. ≥ 3 FC-5 design-review entries flag the same tier placement) automatically escalate to doctrinal class.

### 12.3 Channel coverage monitoring

- Quarterly, Mobile Product Lead reports: amendments per channel, SLA hit-rate per channel, channels without activity in ≥ 2 quarters.
- Dormant channels are not retired automatically; the report flags them for reconsideration in the annual joint cycle.

### 12.4 Channel discipline

- **Every amendment has exactly one primary FC.** Mixed-source items are split into per-source rows that link via *Cross-channel* field.
- **FC is recorded in the §13 register** so provenance is never lost.
- **Channels are not hierarchical.** FC-3 telemetry is not more authoritative than FC-6 clinical-safety; both are triaged on merit.

---

## 13. Amendment register schema

### 13.1 Schema

| Field | Description |
|---|---|
| AM-ID | `AM-` + zero-padded index, globally monotonic across all PD-3023 cycles. |
| Date proposed | ISO date. |
| Source channel (FC) | One of FC-1..FC-8. |
| Cross-channel | Optional list of corroborating channels. |
| Source stakeholder | Name / role. |
| Description | One-paragraph proposal statement. |
| Affected sections | PD-3025 / PD-3024 section IDs (and downstream doc citations for cross-doc). |
| Affected family / tier | FF-ID + tier (ranking-specific field). |
| Affected overlay | Overlay name (if any) (ranking-specific field). |
| Triage class | Editorial / structural / doctrinal / cross-doc. |
| Track | Graduation / quarterly / evidence / emergency / joint-cycle. |
| Lifecycle states + dates | proposed → triaged → drafted → reviewed → ratified, with date per state. |
| Author | Drafter (rotating per §14.3). |
| Reviewers required | Per §14.2 quorum. |
| Sign-off trail | Role + name + date per reviewer. |
| Cascade impact | Enumerated rows affecting PD-3019 / PD-2994 / PD-2978 / PD-3005 / PD-3020 / release-planning / others. |
| Verdict | Accepted / accepted-with-revision / rejected / deferred. |
| Version stamp on ratification | e.g. PD-3025 v0.3 / PD-3024 v0.3. |
| Notes | Free-text (de-link rationale, capacity slips, post-shift audit cross-link). |

### 13.2 Storage

- **Location.** `docs/product/mobile/pd-3023-amendment-register.md` — created on first amendment; not in scope of this v0.1.
- **Append-only.** Rows are never edited beyond their own state-transition fields; reversal amendments are new rows.
- **Indexing.** AM-IDs are globally monotonic across cycles + tracks (graduation, quarterly, evidence, emergency, joint).

### 13.3 Append-only discipline

- **No silent edits.** A clerical fix is itself an editorial-class amendment with its own AM-ID citing the original.
- **Version-stamp field is set once** at ratification; later corrections create a new row.

### 13.4 Hygiene audit

- **Monthly.** Mobile Product Lead scans for items in *proposed* or *triaged* longer than SLA (§4.7); escalates per §15.FM-01.
- **Per-cycle close.** End of each quarterly cycle, open items are carried over with their state preserved; state does not regress at cycle boundaries.
- **Annual.** Mobile Product Lead reports register hygiene metrics (SLA hit-rate, channel activity, stuck-amendment count, de-link count) into the annual joint cycle preparation packet.

### 13.5 Cross-register coordination

- Cross-doc amendments tagged *cross-register* explicitly name the PD-3002 / PD-3006 register row + cycle alignment.
- A cross-register amendment cannot ratify until both sides sign off; the joint cycle (§5.5) is the canonical venue.
- Cross-register coordination failures are §15.FM-03 escalation candidates.

---

## 14. Roles + responsibilities + author rotation

### 14.1 Per-role responsibilities

| Role | Responsibility |
|---|---|
| Mobile Product Lead (protocol owner) | Triage, version stamping, quarterly cadence chair, evidence-track chair, joint-cycle chair, hygiene audits. |
| Mobile Design Lead (co-owner) | Triage co-decider; structural + doctrinal reviewer; tier-shift drafting; CC-X1 / CC-X2 finding consumer. |
| Mobile Engineering Lead | T-Em-3 emergency-track authority; telemetry contract owner; cascade-feasibility reviewer. |
| QA Lead | STR-01..STR-12 regression authority; signal-measurement reviewer; CI-enforceable test catalogue owner. |
| Privacy / Compliance Lead | T-Em-2 emergency-track authority; FC-7 intake; off-app + emphasis-overlay cascade reviewer. |
| Accessibility Lead | a11y reviewer on tab + chrome + overlay amendments; PD-3025 §10.7 limitation closure tracker. |
| Clinical Advisor | T-Em-1 emergency-track authority; FC-6 intake; FF-05 placement + clinical-safety overlay reviewer. |
| Mobile Research Lead | CC-X1 / CC-X2 / CC-X3 owner; FC-4 intake. |
| Engineering Analytics Lead | CC-X4 owner; FC-3 intake; signal-definition steward. |

### 14.2 Sign-off quorum (resolves DG-P4)

- **Editorial class.** Streamlined 3-signer quorum: Mobile Product Lead + Mobile Design Lead + 1 domain reviewer (whoever is closest to the affected text).
- **Structural class.** 5-signer quorum: Mobile Product Lead + Mobile Design Lead + Mobile Engineering Lead + 2 domain reviewers (whichever among QA / Privacy / Accessibility / Clinical / Research are domain-relevant).
- **Doctrinal class.** Full 7-signer panel (Product + Design + Engineering + QA + Accessibility + Clinical + Privacy / Compliance) inherited from PD-3026 §4.
- **Cross-doc class.** Full 7-signer panel + named external maintainer for each cascading document.
- **Emergency class.** Full 7-signer panel **plus** veto-capable trigger-class authority (Clinical / Privacy / Engineering depending on T-Em-1/2/3).
- **MAJOR bumps (per §7.1).** Always require full 7-signer panel regardless of underlying class.
- **Substitution rules.** Inherited from PD-3026 §4.5 (named delegate; replacement briefed by §1–§3 of this document).

### 14.3 Author rotation

- **Rotation cadence.** Per quarterly cycle.
- **Eligible authors.** Mobile Product Lead, Mobile Design Lead, Senior Mobile Designer, Senior Mobile Engineer, Mobile Research Lead.
- **Rotation rule.** No author chairs two consecutive quarterly cycles unless mandatory-reviewer consensus override.
- **Evidence-track authorship.** Whoever has deepest signal-domain knowledge for the candidate (Engineering Analytics Lead drafts signal-definition amendments; Mobile Design Lead drafts cascade-impact amendments).
- **Emergency-track authorship.** Trigger-class authority drafts (Clinical Advisor for T-Em-1; Privacy / Compliance Lead for T-Em-2; Mobile Engineering Lead for T-Em-3).

### 14.4 Onboarding new authors

- New authors read: PD-3025, PD-3024, PD-3026, PD-3023 (this doc), and ≥ 3 prior amendment entries.
- Shadow a senior author for one amendment before authoring independently.
- Tone-gate conventions mandatory from first amendment.

### 14.5 Escalation roles

- **Mobile Product Lead + CTO.** Family-retirement within first-year block release; emergency-track disputes beyond SLA; methodology MAJOR-bump approval.
- **Head of Product + Head of Engineering.** Stakeholder replacement if a mandatory role is vacated mid-cycle; capacity-floor breach for CC governance (§11.7).

---

## 15. Failure modes

### 15.1 FM-01 — Stuck amendment

- **Symptom.** Amendment remains in a state past 2× SLA.
- **Trigger.** Reviewer unavailability, unresolved dissent, author attrition, cascade-impact analysis stalling.
- **Mitigation.** §13.4 monthly hygiene audit flags stuck entries; protocol owner reassigns author or escalates reviewer; SLA breach reported in the next cycle retrospective.
- **Impact if unmitigated.** Backlog grows; doctrine drifts as evidence accrues but ratification stalls.

### 15.2 FM-02 — Evidence-threshold gaming

- **Symptom.** Telemetry signal definitions are tweaked mid-observation-window to push a candidate over the §6.2 threshold.
- **Trigger.** Stakeholder pressure to ratify a tier shift faster than corroboration discipline allows.
- **Mitigation.** Engineering Analytics Lead is mandatory reviewer on every evidence-track amendment; signal-definition changes are themselves §13 amendments (§11.8); evidence-track requires a *signal-stability attestation* from Analytics Lead.
- **Impact if unmitigated.** Tier shifts ratify on instrumentation artefact; ranking loses empirical credibility; FM-05 thrash follows.

### 15.3 FM-03 — Cross-register coordination breakdown

- **Symptom.** A cross-doc amendment lands on PD-3025 / PD-3024 without the matching cascade ratification on PD-3019 / PD-2994 / PD-2978 / PD-3005 / etc.
- **Trigger.** Owner change on the other side, missed cross-register ping, joint-cycle deferral.
- **Mitigation.** Joint-cycle chair (Mobile Product Lead) maintains a cross-register tracker; cross-doc amendments cannot ratify pre-cascade-confirmation; §5.5 annual joint cycle absorbs accumulated cross-register backlog.
- **Impact if unmitigated.** Citations to PD-3025 / PD-3024 versions go stale across the org; downstream design-review escalations cite obsolete tier placements.

### 15.4 FM-04 — Version-stamp drift

- **Symptom.** PD-3025 + PD-3024 versions diverge beyond the §7.3 2-de-link allowance.
- **Trigger.** De-linking abuse, missed lockstep bump, rushed quarterly close-out.
- **Mitigation.** §13.4 hygiene audit flags ≥ 2 consecutive de-links; mandatory lockstep bump scheduled for next release; cascade citation audit (§7.4) catches downstream drift within 2 weeks.
- **Impact if unmitigated.** Bundle citations ambiguous; PD-3019 + PD-2994 + PD-2978 consumers cannot pin a reliable version.

### 15.5 FM-05 — Ranking thrash

- **Symptom.** ≥ 3 tier shifts in a 6-month window, or the same FF tier-shifts twice within 12 months.
- **Trigger.** Over-eager evidence-track promotion; insufficient cohort / seasonal control on telemetry; FM-02 evidence gaming.
- **Mitigation.** §8.5 anti-pattern shifts (≤ 1 family / evidence-cycle); §8.4 post-shift audit must close *stable* before the same family is shift-eligible again; quarterly retrospective reviews thrash candidates.
- **Impact if unmitigated.** Users cannot build a stable mental model of the structure; downstream documentation churns; design + engineering effort wasted on cascading rework.

### 15.6 FM-06 — Emphasis-overlay sprawl

- **Symptom.** > 4 active overlays simultaneously, or ≥ 2 overlays competing on the same shell-chrome region without explicit conflict-precedence resolution.
- **Trigger.** Stakeholder pressure to elevate every rare-but-critical concern via overlay; insufficient sunset discipline (§10.5 skipped reviews).
- **Mitigation.** §10.4 surface budget (max 2 / region without joint approval); §10.5 mandatory sunset review at 2-cycle mark; quarterly overlay-inventory report.
- **Impact if unmitigated.** Chrome budget exhausted; overlays lose signal value (everything is emphasised → nothing is); STR-* anti-patterns multiply.

### 15.7 FM-07 — Segment-overlay proliferation

- **Symptom.** > 3 segment-adjusted overlays simultaneously (chronic-illness, power-user, accessibility-anchored, market-specific, etc.).
- **Trigger.** PD-3025 §10 limitations 2 / 3 / 8 / 9 raise legitimate cohort variance, but each cohort lobbies for its own overlay rather than a shared segment-overlay framework.
- **Mitigation.** Segment-overlay proposals must demonstrate (1) cohort population ≥ 5 % of active users, (2) divergent S-1 / S-2 patterns ≥ 2σ from baseline, (3) absence of an accommodating mechanism in existing structure. Proposals not meeting all three are rejected; quarterly retrospective reviews segment-overlay inventory.
- **Impact if unmitigated.** Per-cohort fragmentation; doctrine becomes per-segment doctrine; cross-cohort users lose coherent experience; engineering complexity multiplies.

### 15.8 FM-08 — Emergency-track exhaustion

- **Symptom.** ≥ 3 emergency amendments in a single quarter.
- **Trigger.** Systemic weakness in doctrine; recurring clinical-safety, regulatory, or feasibility-gap incidents; insufficient pre-launch validation absorbed risk.
- **Mitigation.** Trigger immediate joint review (Mobile Product Lead + CTO + Clinical Advisor + Privacy / Compliance Lead + Mobile Engineering Lead) to diagnose root cause; may require a graduation-style MAJOR doctrinal overhaul; CC-X1 / CC-X2 commissioned out-of-cadence to refresh evidence base.
- **Impact if unmitigated.** Family-importance doctrine loses credibility; stakeholders bypass the protocol; emergency-track becomes default cadence.

---

## 16. Cross-document cascade register

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| C-01 | PD-3025 | Primary amendment target. | Every doctrinal-class amendment with ranking impact. |
| C-02 | PD-3024 | Lockstep target; structural-rule amendments live here. | Every lockstep bump or doctrinal-class amendment with structural cascade. |
| C-03 | PD-3019 | DG-N1..N4 re-cascade; cross-family navigation defaults updated. | Tab-set or home-composition amendments. |
| C-04 | PD-2994 | Per-FG surface density review; tier-annotation field updates. | Tier shifts; family-add / family-retire (§9). |
| C-05 | PD-2978 ticket template | *Target tier* + *target FF* field updates; template MINOR bump. | Tier scheme changes; methodology factor weight changes. |
| C-06 | PD-3005 / PD-3004 | Coordinated trust-principle review when emphasis overlay touches clinical-safety surfaces. | Overlay add / remove on FF-05 / FF-08 / clinical-relevant surfaces. |
| C-07 | PD-2999 / PD-3000 | Coordinated UX-principle review when home-excerpt density or tab-set composition changes meaningfully. | Doctrinal-class amendment affecting home-screen or primary-tab UX. |
| C-08 | Citation audit (org-wide) | Sweep downstream docs for stale PD-3025 / PD-3024 version stamps. | Every version bump within 2 weeks per §7.4. |
| C-09 | Release-planning doctrine | Tier-1 / Tier-4 release prioritisation revisited. | Tier shifts that change the Tier-1 set. |
| C-10 | Onboarding reading list | PD-3025 + PD-3024 latest version added; previous version retained as historical reference. | Every MINOR + MAJOR bump. |
| C-11 | PD-3020 | Reverse-cascade trigger: a ranking-driven proposal that is actually a family-definition issue (§9.1 routing). | Identified during triage. |
| C-12 | PD-3002 / PD-3006 register | Cross-register row created for joint-cycle resolution. | Cross-register amendments per §5.5. |

---

## 17. Open questions — DGs for future PD-3023 cycles

| # | Gate | Default (v0.1) | Alternate | Reject |
|---|---|---|---|---|
| DG-RR1 | CC-X1 card-sort cadence — once at v0.2 + on demand, or fixed annual cadence? | Once at v0.2 + on demand (resolved in §11.1) | Annual fixed cadence (Q1 each year) | On-demand only |
| DG-RR2 | Evidence-track concurrency — max 2 evidence-track amendments per quarter, or higher / lower? | 2 per quarter (resolved in §5.3) | 1 per quarter (more conservative) | 4 per quarter (less conservative) |
| DG-RR3 | Annual joint-cycle frequency — once per year or twice? | Once per year (resolved in §5.5) | Twice per year (semi-annual) | On-demand only |
| DG-RR4 | Template-vs-bespoke posture — bespoke with shared schema, or migrate to fully shared template with PD-3002 / PD-3006? | Bespoke with shared schema (resolved in §2.4) | Fully shared template after 2 cycles | Independent template (no shared schema) |

These DGs are revisited in the **second** post-graduation quarterly cycle; resolutions feed PD-3023 v0.2.

---

## 18. Known limitations

1. **Amendment register file not yet created.** §13.2 defines the schema; the file itself spawns on first amendment.
2. **No tooling automation.** Triage, SLA tracking, hygiene audits are human-driven; future candidate for Jira-automation tooling. PD-3026 §13 limitation #8 carries forward.
3. **Annual joint cycle unvalidated.** §5.5 has no precedent across all three protocols simultaneously; first iteration is the pilot.
4. **Evidence-threshold parameters provisional.** §6.2 *20 % / 60 days / multi-signal* is a heuristic; real-world signal noise + cohort distributions may force revision.
5. **CC-X4 telemetry definitions pre-launch are theoretical.** Signal definitions (S-1..S-6) require ratification once instrumentation ships; v0.1 §6.1 is design-time only.
6. **Family-retirement first-year block is policy, not contractual.** §9.6 *no retirement in first two quarters* is overridable by Mobile Product Lead + CTO; absent governance tooling, drift is possible.
7. **Author rotation depends on eligible-author pool availability.** §14.3 may degrade in early-org-stage when bench is shallow.
8. **No formal dashboard for register hygiene metrics.** §13.4 audits are narratively reported; future candidate for analytics dashboarding.
9. **Cross-product coordination absent.** Web / desktop / partner-API ranking refinement is out-of-scope; cross-product-coherent refinement is a future protocol.
10. **Compensating-control capacity floor not contractually guaranteed.** §11.7 *≥ 1 Research-Lead-week / quarter* depends on capacity-planning honour-system; no escalation hard-stop.

---

## 19. Self-acceptance gate

1. Purpose + scope + non-goals + audience + conventions + reading guide (§1). ✓
2. Relationship to PD-3002 + PD-3006 with parity, divergences, joint-cycle clause, DG-P6 resolution (§2). ✓
3. 4-class triage framework + ranking-specific rules + heuristic + ambiguity rules + ownership + anti-patterns (§3). ✓
4. 5-state amendment lifecycle + class-indexed SLAs + evidence-track SLA + emergency-track override + state-change logging + rollback + invariants (§4). ✓
5. 3-track cadence + emergency track + annual joint cycle + track-assignment decision rules; resolves DG-P1 (§5). ✓
6. Evidence threshold + re-ranking gate with signal types, magnitude / duration / corroboration rule, confounders, multi-signal corroboration, pre-launch handling; resolves DG-P2 (§6). ✓
7. Semver + lockstep + one-way de-linking + cascade citation discipline + tagging hygiene + deprecation markers (§7). ✓
8. Tier-shift protocol with triggers, pre-shift gates, shift mechanics, post-shift audit, anti-patterns (§8). ✓
9. Family-addition / family-retirement protocol routed via PD-3020 + cascades + sign-off (§9). ✓
10. Emphasis-overlay governance with eligibility, addition, removal, conflict precedence, sunset rule (§10). ✓
11. Compensating-control governance for CC-X1..CC-X4 with ownership, cadence, intake, capacity, anti-patterns; resolves DG-P5 (§11). ✓
12. 8-channel feedback taxonomy with intake owners, SLAs, hygiene, cross-channel correlation, coverage monitoring (§12). ✓
13. Amendment register schema with ranking-specific fields, storage, append-only discipline, hygiene audit, cross-register coordination (§13). ✓
14. Roles + responsibilities + sign-off quorums + author rotation + onboarding + escalation; resolves DG-P4 (§14). ✓
15. 8 failure modes covering stuck amendments, evidence gaming, cross-register breakdown, version drift, ranking thrash, overlay sprawl, segment proliferation, emergency exhaustion (§15). ✓
16. 12-entry cross-document cascade register (§16). ✓
17. 4 DGs for future cycles (§17). ✓
18. 10 known limitations (§18). ✓

All 18 checked.

---

## 20. Handoff

### 20.1 To PD-3021 parent (rollup)

- PD-3025, PD-3024, PD-3026, PD-3023 all Done at v0.1. Parent story may roll up to *Done* with this protocol as the governance closure.

### 20.2 To Mobile Product Lead (protocol owner)

- **First action post-PD-3026 sign-off.** Run the graduation track (§5.1); transition any DG-R / DG-S / DG-P items deferred from PD-3026 into the §13 register; bump PD-3025 + PD-3024 to v0.2.
- **First quarterly cycle.** Schedule + chair per §5.2 phases; commission CC-X1 card-sort per §11.1; resolve §17.DG-RR1..DG-RR4 in the second post-graduation cycle.
- **First evidence-track invocation.** Wait for ≥ 60 days of post-launch telemetry per §6.5; do not invoke evidence-track pre-launch.
- **Establish hygiene metrics.** SLA hit-rate, channel activity, stuck-amendment count, de-link count, overlay-inventory count, segment-overlay count.

### 20.3 To Mobile Design Lead (co-owner)

- Co-triage all structural + doctrinal candidates; lead drafting on tier-shift and overlay amendments per §8 + §10.
- Curate FC-5 design-review escalation log; escalate recurring patterns to doctrinal class per §12.2.

### 20.4 To Mobile Engineering Lead

- Own T-Em-3 emergency-track authority; own telemetry contract for CC-X4.
- Standing quarterly report on signal-definition stability (FM-02 mitigation).

### 20.5 To Mobile Research Lead

- Own CC-X1 / CC-X2 / CC-X3 execution per §11; intake FC-4 findings within 1 week of report publication.
- Commission CC-X1 card-sort at v0.2 per §11.1 (graduation deliverable).

### 20.6 To Engineering Analytics Lead

- Own CC-X4 telemetry; publish monthly + quarterly cumulative reports per §11.4.
- Mandatory reviewer on every evidence-track amendment (FM-02 mitigation).

### 20.7 To Clinical Advisor + Privacy / Compliance Lead

- Emergency-track authorities confirmed (T-Em-1 clinical, T-Em-2 compliance / regulatory).
- Review SOPs aligned with §16 cascade C-06 + C-07.

### 20.8 To QA Lead + Accessibility Lead

- STR-01..STR-12 regression authority (QA); a11y reviewer on tab + chrome + overlay amendments (Accessibility).
- Closure tracker for PD-3025 §10.7 limitation (Accessibility).

### 20.9 To PD-3020 maintainer

- Family-addition / family-retirement proposals route here first per §9.1; PD-3023 consumes ratified roster changes only.

### 20.10 To PD-3019 / PD-2994 / PD-2978 / PD-3005 / release-planning maintainers

- §16 cascade rows C-03 / C-04 / C-05 / C-06 / C-09 each consume one cascade per ratified amendment.
- Cite PD-3025 + PD-3024 by version stamp per §7.4.

### 20.11 To PD-3002 + PD-3006 maintainers

- Annual joint cycle (§5.5) target Q3 each year; align quarterly cadences accordingly.
- Cross-register amendments (§13.5) coordinate via the joint cycle.

### 20.12 To onboarding

- Add PD-3023 v0.1 to the canonical onboarding reading list alongside PD-3025 / PD-3024 / PD-3026.
- New authors complete the §14.4 onboarding sequence before drafting independently.

---

## 21. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3023 | 2026-04-26 | Initial refinement protocol for the PD-3025 + PD-3024 family-importance bundle, authored as the terminal subtask of PD-3021. §§1–2 purpose + scope + non-goals + audience + conventions + reading guide; relationship to PD-3002 + PD-3006 with parity, divergences, annual joint-cycle clause, DG-P6 template-vs-bespoke resolution (bespoke with shared schema). §3 4-class triage framework (editorial / structural / doctrinal / cross-doc) with ranking-specific rules — every tier change, methodology weight change, cutoff change, overlay add/remove, STR add, per-shell / per-role variation is doctrinal — plus heuristic, ambiguity, ownership, and 4 anti-patterns. §4 5-state amendment lifecycle (proposed → triaged → drafted → reviewed → ratified) with class-indexed SLAs, compressed evidence-track SLA (≤ 4 weeks), emergency-track override (≤ 4 business days), state-change logging, rollback discipline, lifecycle invariants. §5 3-track cadence + emergency + annual joint cycle: graduation track (one-shot post-PD-3026), quarterly track (~13-week cycle), evidence-triggered track (telemetry-driven, ≤ 2 / quarter), emergency track (T-Em-1 clinical / T-Em-2 regulatory / T-Em-3 feasibility) with veto-capable trigger authorities, annual joint cycle target Q3 with PD-3002 + PD-3006; track-assignment decision rules; resolves DG-P1 (both scheduled and evidence-triggered). §6 evidence threshold + re-ranking gate: 6 signal types (S-1 session-frequency, S-2 task-completion, S-3 traversal density, S-4 dwell-time, S-5 exit-path, S-6 abandonment); default rule ≥ 20 % sustained delta over ≥ 60 days with multi-signal corroboration; alternate committee-judged path at 10–20 %; confounder controls (cohort, seasonal, release-event, instrumentation drift); multi-signal corroboration rule; pre-launch handling; resolves DG-P2. §7 semver + lockstep versioning with PATCH / MINOR / MAJOR rules, lockstep default, one-way de-linking (≤ 2 consecutive de-links), cascade citation discipline (2-week audit), tagging + commit hygiene, deprecation markers. §8 tier-shift protocol with 5 trigger types (telemetry, segment-overlay derivation, cohort-effect maturation, emphasis re-evaluation, hard-gate-driven), 5 pre-shift gates (corroboration, confounder, hard-gate, principle, methodology), 13-step shift mechanics cascading PD-3025 + PD-3024 + PD-3019 + PD-2994 + PD-2978, 2-cycle post-shift audit, 4 anti-patterns. §9 family-addition / family-retirement protocol routed via PD-3020 primary, with addition + retirement triggers, 11-step addition cascade, mirror retirement cascade, MAJOR sign-off requirements, first-2-quarter block. §10 emphasis-overlay governance with eligibility markers (M-1 rare-but-critical, M-2 trigger-discoverability), addition + removal protocols, conflict-precedence rules (overlay > tier default; hard-gate > overlay; surface budget ≤ 2 / region), 2-cycle sunset review. §11 compensating-control governance for CC-X1 card-sort (once at v0.2 + on demand), CC-X2 tree-test (2×/year), CC-X3 per-FG usability (rolling 1 FG / quarter), CC-X4 field telemetry (continuous); ownership matrix; intake schema; capacity floor (≥ 1 Research-Lead-week / quarter); 3 anti-patterns; resolves DG-P5. §12 8-channel feedback taxonomy (FC-1..FC-8) with intake owners, SLAs, default class hints, channel hygiene, cross-channel correlation, coverage monitoring, channel discipline. §13 amendment register schema (18-field) with ranking-specific fields (affected family / tier / overlay), storage location, append-only discipline, monthly + per-cycle + annual hygiene audits, cross-register coordination. §14 roles + responsibilities (9 roles) + class-indexed sign-off quorum (3-signer editorial → 5-signer structural → 7-signer doctrinal / cross-doc / emergency / MAJOR) inheriting PD-3026 §4 panel; resolves DG-P4 (full 7-signer for doctrinal + cross-doc); author rotation; onboarding sequence; escalation roles. §15 8 failure modes (FM-01 stuck amendment, FM-02 evidence-threshold gaming, FM-03 cross-register breakdown, FM-04 version-stamp drift, FM-05 ranking thrash, FM-06 emphasis-overlay sprawl, FM-07 segment-overlay proliferation, FM-08 emergency-track exhaustion) with symptom + trigger + mitigation + impact-if-unmitigated. §16 12-entry cross-document cascade register (PD-3025, PD-3024, PD-3019, PD-2994, PD-2978, PD-3005 / PD-3004, PD-2999 / PD-3000, citation audit, release-planning, onboarding, PD-3020 reverse-cascade, PD-3002 / PD-3006 cross-register). §17 4 DGs for future PD-3023 cycles (DG-RR1 CC-X1 cadence, DG-RR2 evidence-track concurrency, DG-RR3 joint-cycle frequency, DG-RR4 template-vs-bespoke posture). §18 10 known limitations. §19 self-acceptance gate (18 ✓). §20 handoff to PD-3021 parent / Mobile Product Lead / Design Lead / Engineering Lead / Research Lead / Analytics Lead / Clinical Advisor / Privacy Lead / QA Lead / Accessibility Lead / PD-3020 / PD-3019 / PD-2994 / PD-2978 / PD-3005 / release-planning / PD-3002 / PD-3006 / onboarding. |
