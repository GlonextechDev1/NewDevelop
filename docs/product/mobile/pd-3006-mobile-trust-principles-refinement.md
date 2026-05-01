# PD-3006 — Mobile Trust Principles Refinement Protocol

> **Parent story:** [PD-3003 — Task 1.8 — Define Mobile Trust Principles](https://glonextech.atlassian.net/browse/PD-3003)
> **Subtask:** [PD-3006 — Review and Refine Trust Principles Based on Feedback](https://glonextech.atlassian.net/browse/PD-3006)
>
> **Role of this document.** PD-3006 is the long-horizon governance protocol for the mobile trust bundle — [PD-3005 — Trust Principles Register](./pd-3005-mobile-trust-principles-register.md) and [PD-3004 — Trust Principles Guide](./pd-3004-mobile-trust-principles-guide.md) — after graduation from PD-3007 v0.2 ratification. It defines how amendments are triaged, tracked, versioned, and cascaded; how principles are added or retired; how feedback from eight channels is absorbed; and how emergency-track amendments (feasibility gaps, clinical-safety field anomalies) are handled.
>
> **Upstream anchors.**
> - [PD-3005 — Trust Principles Register (v0.1)](./pd-3005-mobile-trust-principles-register.md).
> - [PD-3004 — Trust Principles Guide (v0.1)](./pd-3004-mobile-trust-principles-guide.md).
> - [PD-3007 — Trust Principles Validation Playbook (v0.1)](./pd-3007-mobile-trust-principles-validation.md) — hands off parked DGs + sign-off memo + cascade checklist.
> - [PD-3002 — Mobile UX Principles Refinement Protocol (v0.1)](./pd-3002-mobile-ux-principles-refinement.md) — precedent; structural parity maintained with trust-specific divergences.
> - Hard gates: PD-2984 / PD-2993 / PD-2995 (immutable from this protocol).
>
> **Sibling subtasks under PD-3003:** PD-3005 (Done), PD-3004 (Done), PD-3007 (Done). PD-3006 closes out the parent.

---

## 1. Purpose + scope

### 1.1 What this protocol is

1. A **4-class triage framework** — editorial, structural, doctrinal, cross-doc — with trust-specific routing (clinical-safety + compliance flags).
2. A **5-state amendment lifecycle** with class-indexed SLAs.
3. A **2-track cadence** (graduation track + quarterly track) plus an **emergency track** for feasibility gaps and clinical-safety anomalies.
4. **Semver rules** with PD-3005 + PD-3004 lockstep and a one-way de-linking protocol.
5. **Principle-retirement** + **principle-addition** protocols with Clinical Advisor + Privacy / Compliance Lead mandatory signers.
6. An **8-channel feedback taxonomy** + intake process.
7. An **amendment register schema** (shared with PD-3002 where pragmatic).
8. **Roles + responsibilities** + author rotation.
9. **Six failure modes** + mitigations.
10. A **7-entry cross-document cascade register**.
11. **Four DGs** (DG-R1..DG-R4) for future PD-3006 cycles.
12. **Self-acceptance**, **handoff**, **changelog**.

### 1.2 What this protocol is NOT

- **Not a re-validation playbook.** Graduation-track validation follows PD-3007; this protocol references it, does not replace it.
- **Not a design-review protocol.** Per-review refusals live in PD-3004 §2 + §8.
- **Not a release-management protocol.** Release scheduling is owned elsewhere; this protocol only defines when a version bump graduates.
- **Not a backlog groomer.** Amendments feed Jira via the PD-2978 ticket template; this protocol is upstream of that.
- **Not a cross-product doctrine.** Mobile-only; web / desktop / partner-API trust refinement is separate.

### 1.3 Why a dedicated refinement protocol

- **Trust bundle changes at a different cadence than UX bundle.** Clinical-safety reports and compliance audits can fire outside quarterly cycles; the emergency track is not cosmetic.
- **Cross-register coupling is dense.** A trust amendment may cascade into PD-2999 / PD-3000 / PD-2994 / PD-2978 / PD-2991; triage needs to know how far a change propagates before it is accepted.
- **Regulatory + clinical risk.** Silent doctrinal drift is a safety liability; a formal protocol ensures drift is visible, dated, and signed-off.
- **Author rotation.** Over time, multiple authors touch the trust bundle; shared conventions prevent schema drift.

### 1.4 Success criteria

- **S-1.** Every amendment landing on PD-3005 / PD-3004 has a triage class, lifecycle state, and sign-off trail.
- **S-2.** Every version bump cites the amendments it incorporates.
- **S-3.** Every feedback channel has a named intake owner + triage SLA.
- **S-4.** Emergency-track amendments close within their SLA or escalate.
- **S-5.** Cross-register amendments coordinate with PD-2999 / PD-3000 owners (via PD-3002).

### 1.5 Audience

- **Primary.** Mobile Product Lead (protocol owner + version-stamp authority), Design Lead, Engineering Lead, Privacy / Compliance Lead, Clinical Advisor.
- **Primary.** PD-3005 / PD-3004 amendment authors (rotating).
- **Secondary.** QA Lead (signal-measurement amendments), Accessibility Lead (a11y amendments), PMs filing PD-2978 tickets.
- **Tertiary.** Future authors of related refinement protocols (e.g. mobile performance principles, mobile localisation principles).

### 1.6 Conventions inherited

- **Tone-gate.** Sentence case, present-active, no exclamations, curly apostrophes, em-dashes, no second-person in clinical prose.
- **Schema parity.** PD-3005 §3 9-field schema is authoritative; any proposed new field requires a doctrinal-class amendment.
- **Trust-wins-in-scope** (PD-3005 §9) remains the resolution rule; this protocol does not weaken it.

---

## 2. Relationship to PD-3002

### 2.1 Parity

- **4-class triage.** editorial / structural / doctrinal / cross-doc — identical classes.
- **5-state lifecycle.** proposed → triaged → drafted → reviewed → ratified — identical shape.
- **2-track cadence + emergency track.** Identical structure.
- **Semver** with lockstep versioning — identical.
- **Retirement + addition protocols** — shape-parity.
- **Amendment register schema** — shared where pragmatic (§9).

### 2.2 Divergence

- **Emergency-track triggers.** Trust adds: clinical-safety field anomaly, compliance-audit finding, post-ratification feasibility gap (F-05 from PD-3007).
- **Mandatory signers.** Clinical Advisor + Privacy / Compliance Lead mandatory for all doctrinal-class + cross-doc amendments (PD-3002 made them advisory on non-consent / non-privacy amendments).
- **8-channel feedback taxonomy** vs PD-3002’s 8 channels but with different channel composition (weighted toward clinical + compliance channels).
- **Lockstep unit.** PD-3005 + PD-3004 version in lockstep (PD-3002 locksteps PD-2999 + PD-3000).
- **Cross-register coordination.** Trust amendments often cascade into PD-2999 / PD-3000 via TPX ↔ APX cross-links; explicit coordination mechanism in §9.4.

### 2.3 Joint-cycle clause

- **Joint UX + trust refinement cycle.** Once per year, the quarterly-track cadence of PD-3002 and PD-3006 aligns for a joint cycle to resolve cross-register parked DGs in a single sitting. Owner: Mobile Product Lead.

---

## 3. 4-class triage framework

### 3.1 Triage classes

| Class | Definition | Examples | Default SLA to ratification |
|---|---|---|---|
| **Editorial** | Non-semantic change (typo, clarification, formatting) that cannot alter principle meaning, TPX semantics, or operational levers. | Fix a broken cross-doc link; clarify a sentence in T-02 rationale. | 5 business days |
| **Structural** | Schema- or scope-preserving change to doctrine framing (e.g. narrowing scope, re-ordering principles, splitting a section). No new principle, no removed principle, no changed doctrine sentence. | Narrow T-03 applicability from *clinical artefacts* to *medical artefacts*; split §4 T-06 into two subsections. | 2 weeks |
| **Doctrinal** | Change to a principle’s doctrine sentence, rationale, operational levers, testable signals, or TPX set; adding or removing a principle; changing arbitration rules. | Add T-08 audit-log transparency; tighten TPX-11 to include long-press destructive; change §9 arbitration default. | 1 quarterly cycle (graduation + validation) |
| **Cross-doc** | Change that cascades into ≥ 1 other bundle (PD-2999 / PD-3000 / PD-2994 / PD-2978 / PD-2991). Composed of a doctrinal-class change plus explicit downstream co-amendments. | Amend T-04 in a way that forces PD-2999 APX-08 re-phrasing + PD-2994 scope-badge AUI pattern. | 1 quarterly cycle minimum; joint-cycle if needed |

### 3.2 Triage decision rules

- **Default to the higher class on doubt.** Classifying editorial when structural is warranted creates doctrine drift.
- **Any change to a doctrine sentence is doctrinal.** No exceptions.
- **Any change that impacts a testable signal’s pass / fail outcome is doctrinal.** Signal re-wording without outcome impact is structural.
- **Any change that affects a cascade register row is cross-doc.**
- **Any clinical-safety-originated change is at minimum doctrinal**, even if the textual change appears minor.
- **Any compliance-audit-originated change is at minimum doctrinal.**

### 3.3 Trust-specific routing

- **Clinical-safety flag.** Triage to Clinical Advisor within 24 hours; amendment cannot proceed without Clinical Advisor written sign-off.
- **Compliance flag.** Triage to Privacy / Compliance Lead within 24 hours; amendment cannot proceed without Privacy Lead written sign-off.
- **Both flags.** Both signers required; amendment waits on the slower of the two.

### 3.4 Triage ownership

- **Intake owner.** Mobile Product Lead performs initial triage within 2 business days of feedback arrival.
- **Escalation.** If intake owner and feedback author disagree on class, escalate to Design Lead + Engineering Lead for arbitration.
- **Logging.** Class assignment recorded in the amendment register (§9) with rationale.

---

## 4. 5-state amendment lifecycle

### 4.1 States

| State | Entry criterion | Exit criterion |
|---|---|---|
| proposed | Intake owner creates amendment entry from feedback. | Triage class assigned. |
| triaged | Class assigned; author identified (per §10 rotation). | Author begins drafting. |
| drafted | Author produces amendment text + cascade impact + sign-off list. | Reviewers receive draft. |
| reviewed | Reviewers (mandatory per class) provide written sign-off or dissent. | All required sign-offs present; no blocking dissent. |
| ratified | Amendment applied to PD-3005 / PD-3004 (+ cascade); version stamp bumped. | N/A (terminal). |

### 4.2 Class-indexed SLAs

| Class | proposed → triaged | triaged → drafted | drafted → reviewed | reviewed → ratified | Total SLA |
|---|---|---|---|---|---|
| Editorial | 2 days | 1 day | 1 day | 1 day | 5 days |
| Structural | 2 days | 3 days | 5 days | 4 days | 2 weeks |
| Doctrinal | 2 days | 2 weeks | 2 weeks | 1 week | quarterly cycle |
| Cross-doc | 2 days | 3 weeks | 2 weeks | 2 weeks | quarterly cycle minimum |

### 4.3 Emergency-track override

- Clinical-safety or compliance emergency (see §5.3) compresses: proposed → triaged 2 hours; triaged → drafted 24 hours; drafted → reviewed 48 hours; reviewed → ratified 24 hours. Total ≤ 4 days.

### 4.4 State-change logging

- Every state transition timestamped + author-attributed in the amendment register.
- Missed SLA = automatic escalation to Mobile Product Lead + protocol owner.

### 4.5 Rollback

- Ratified amendments are not rolled back; a rollback is itself an amendment (at least structural class).
- Ratification errors (e.g. incorrect text applied) are corrected via editorial-class amendment within 24 hours.

---

## 5. 2-track cadence + emergency track

### 5.1 Graduation track

- **Purpose.** Applies to amendments surfaced during PD-3007 validation or within the first quarter post-graduation.
- **Cadence.** One-shot; converges on v0.2, v0.3 (if needed), etc.
- **Scope.** Any class; typically doctrinal or cross-doc during early post-graduation.

### 5.2 Quarterly track

- **Purpose.** Ongoing evolution.
- **Cadence.** Quarterly (every 13 weeks).
- **Cycle length.** ~6 weeks intake + triage; 4 weeks drafting + review; 3 weeks sign-off + cascade.
- **Scope.** Any class; editorial + structural may short-circuit the cycle and ship between cadences.
- **Alignment.** Joint cycle with PD-3002 once per year (e.g. Q3 each year) to coordinate cross-register amendments.

### 5.3 Emergency track

- **Triggers (any of 3).**
  - **T-Em-1 clinical-safety field anomaly.** A clinical incident (near-miss, report from clinical user, Clinical Advisor observation) attributable to a trust-rendering ambiguity.
  - **T-Em-2 compliance-audit finding.** A regulatory or internal compliance audit surfaces a rendering that violates consent / scope / retention contracts.
  - **T-Em-3 post-ratification feasibility gap.** Engineering discovers an operational lever is not implementable as authored (PD-3007 §10 F-05).
- **Ownership.** Mobile Product Lead triages within 2 hours of trigger; emergency track runs to completion within 4 business days.
- **Sign-off.** Clinical Advisor (T-Em-1), Privacy / Compliance Lead (T-Em-2), Engineering Lead (T-Em-3) each veto-capable on their trigger class.
- **Communication.** Emergency amendments announced to the broader product + engineering orgs within 24 hours of ratification.
- **Retrospective.** Each emergency amendment feeds a retrospective entry into the next quarterly cycle to assess whether a principle, TPX, or operational lever needs permanent strengthening.

### 5.4 Track assignment decision rules

- Editorial + most structural amendments → quarterly track, may short-circuit.
- Doctrinal amendments → quarterly track (normal) or emergency track (if triggered by T-Em-1/2/3).
- Cross-doc amendments → quarterly track (normal) or joint cycle (if cross-register).
- Emergency track cannot be invoked for doctrine-polish amendments; triggers are specific.

---

## 6. Semver + lockstep versioning

### 6.1 Version scheme

- `vMAJOR.MINOR.PATCH` on each of PD-3005 + PD-3004.
- **PATCH.** Editorial-class amendments.
- **MINOR.** Structural-class amendments; doctrinal-class amendments that preserve the principle set + scope.
- **MAJOR.** Principle added, principle retired, renumbering, arbitration-rule change, schema change.

### 6.2 Lockstep rule

- **Default.** PD-3005 and PD-3004 version in lockstep. A version bump on one triggers a matched bump on the other, even if the other is unchanged, so they always share a version stamp.
- **Rationale.** Consumers of the bundle (PD-3007, PD-2994, PD-2978) cite one version stamp. Drift erodes auditability.

### 6.3 One-way de-linking protocol

- **Trigger.** A change lands on exactly one document and no plausible cascade to the other exists (example: a guide-only clarification in PD-3004 §5.9 detection-tooling list that has no register impact).
- **Protocol.** Record the de-linking in the amendment register with explicit note: *Lockstep de-linked for this amendment; next version bump re-links.*
- **Constraint.** De-linking is one-way; it cannot accumulate across multiple versions. The next lockstep-eligible bump re-aligns both.
- **Limit.** ≤ 2 consecutive de-links; a third triggers mandatory joint lockstep bump.

### 6.4 Version stamping

- Every ratified amendment bumps the version on the ratification date.
- Changelog entry authored by amendment author + reviewed by protocol owner.
- Version stamp recorded in both the document header and the §15 changelog table.

### 6.5 Deprecation markers

- When a principle is scheduled for retirement, a deprecation marker appears in the register with target version + sunset date.
- Guide (PD-3004) cross-references the marker and adds the *deprecated* column to the per-FG table.

---

## 7. Principle retirement + addition protocols

### 7.1 Retirement protocol

- **Trigger.** Principle is superseded (merged into another), empirically non-load-bearing (no TPX refusals or signal measurements in ≥ 2 quarters), or contradicts a new hard-gate change upstream.
- **Process.**
  - **Step 1.** Quarterly-track intake; author proposes retirement + rationale + proposed sunset version.
  - **Step 2.** Clinical Advisor + Privacy / Compliance Lead + Design Lead + Engineering Lead sign-off required (MAJOR bump).
  - **Step 3.** Deprecation marker published for 1 quarter (marker visible in both register + guide).
  - **Step 4.** Retirement MAJOR bump applied; principle removed from §4 of register, from §3 + §5 of guide; TPX entries citing the retired principle updated or retired in lockstep.
  - **Step 5.** Audit trail of retired principles retained in a dedicated `retired-principles.md` appendix (not in the main register).
- **Constraint.** No principle may be retired within the first year post-graduation without explicit Mobile Product Lead + CTO sign-off.

### 7.2 Addition protocol

- **Trigger.** New trust state identified that cannot be expressed as a combination of existing T-01..T-07 (e.g. T-08 audit-log transparency per DG-T1 alternate).
- **Process.**
  - **Step 1.** Quarterly-track intake; author drafts full 9-field principle entry per PD-3005 §3 schema.
  - **Step 2.** Testable signals (≥ 3) and TPX entries (≥ 2) required from the outset; a principle without them cannot graduate.
  - **Step 3.** Interaction matrix updated: new principle evaluated against each existing T-* principle (reinforcing / tensional / orthogonal) and each PD-2999 P-* principle; coverage (C(n,2)) recomputed.
  - **Step 4.** Pillar crosswalk updated.
  - **Step 5.** Applicability scope declared (universal / shell / FG / role).
  - **Step 6.** Cascade register entries added for PD-2999 / PD-3000 / PD-2994 / PD-2978 / PD-2991 if impacted.
  - **Step 7.** Clinical Advisor + Privacy / Compliance Lead + Design Lead + Engineering Lead + QA Lead + Accessibility Lead sign-off required (MAJOR bump).
  - **Step 8.** Applied MAJOR bump; both PD-3005 and PD-3004 updated.
- **Constraint.** At most 1 addition per quarterly cycle to control doctrine complexity; emergency additions require joint Mobile Product Lead + CTO approval.

### 7.3 Renumbering

- **Avoid.** IDs are stable per PD-3005 §3.1.
- **If forced.** Treat as a MAJOR bump; every consuming document gets a cascade ticket to update citations.

---

## 8. 8-channel feedback taxonomy

Each channel: name, intake owner, triage SLA, default triage class hint.

| # | Channel | Intake owner | Triage SLA | Default class hint |
|---|---|---|---|---|
| FC-1 | Design-review recurring refusal pattern | Design Lead | 5 business days | Structural or doctrinal (if ≥ 3 occurrences) |
| FC-2 | Field telemetry anomaly | Engineering Lead | 3 business days | Doctrinal if signal fails; structural if signal mismatched |
| FC-3 | Clinical-safety report | Clinical Advisor | 24 hours (emergency-track candidate) | Doctrinal or emergency |
| FC-4 | Compliance audit finding | Privacy / Compliance Lead | 24 hours (emergency-track candidate) | Doctrinal or emergency |
| FC-5 | PD-2994 cascade request | PD-2994 author | 1 week | Structural or cross-doc |
| FC-6 | PD-2978 ticket-feedback aggregation | PM author | 2 weeks | Editorial or structural |
| FC-7 | Quarterly stakeholder survey | Mobile Product Lead | End of quarter | Mixed (triage each item individually) |
| FC-8 | Incident post-mortem | Mobile Product Lead (chair) | 1 week post-incident | Doctrinal or emergency |

### 8.1 Channel hygiene

- Every channel has a named intake owner (no orphaned channels).
- Intake owner records the feedback in the amendment register at *proposed* state with channel citation.
- Anonymous or unsourced feedback is accepted but lower-priority.

### 8.2 Cross-channel correlation

- An amendment proposed from multiple channels is prioritised higher; the amendment register links all contributing channels.
- Recurring patterns (e.g. ≥ 3 design reviews flag the same TPX gap) automatically escalate to doctrinal class.

### 8.3 Channel coverage monitoring

- Quarterly, the Mobile Product Lead reports: amendments per channel, SLA hit-rate per channel, channels without activity in ≥ 2 quarters.
- Dormant channels are not retired automatically; the report flags them for reconsideration.

---

## 9. Amendment register schema

### 9.1 Register structure

- A single running register file: `docs/product/mobile/pd-3006-trust-amendment-register.md` (created at first amendment; not in scope of this v0.1 document).
- Entries append-only; edits logged as separate entries, never overwrite.

### 9.2 Per-amendment fields

| Field | Description |
|---|---|
| ID | `A-NNNN` zero-padded, incremented sequentially across all amendments. |
| Date proposed | ISO date. |
| Source channel | One of FC-1..FC-8. |
| Triage class | editorial / structural / doctrinal / cross-doc. |
| Emergency-track | yes / no (+ trigger T-Em-1/2/3 if yes). |
| Author | Rotating per §10. |
| Reviewers required | Per class + trust-specific routing (§3.3). |
| States + dates | proposed → triaged → drafted → reviewed → ratified, with date per state. |
| Change description | ≤ 3 paragraphs; cites principles, TPX, guide sections. |
| Cascade impact | Enumerated rows affecting PD-2999 / PD-3000 / PD-2994 / PD-2978 / PD-2991 / others. |
| Sign-off trail | Role + name + date per reviewer. |
| Version stamp on ratification | e.g. PD-3005 v0.3 / PD-3004 v0.3. |

### 9.3 Parked DGs

- Parked cross-register DGs from PD-3007 live in a dedicated section of the register.
- Each parked DG carries source, rationale for parking, and target quarterly cycle for resolution.

### 9.4 Cross-register coordination

- Amendments tagged cross-doc explicitly name the PD-2999 / PD-3000 owner + PD-3002 cycle alignment.
- A cross-register amendment cannot ratify until both sides (trust + UX) sign off.
- The joint cycle (§2.3) is the canonical venue for resolving multiple cross-register amendments together.

### 9.5 Register hygiene audit

- Quarterly, protocol owner audits the register for: SLA hit-rate, missing cascade impact fields, stuck states (≥ 2× SLA).
- Hygiene findings feed a dedicated amendment (self-referential: register improvements).

---

## 10. Roles + responsibilities + author rotation

### 10.1 Role-level responsibilities

| Role | Responsibility |
|---|---|
| Mobile Product Lead (protocol owner) | Triage, version stamping, quarterly cadence chair, joint-cycle chair, hygiene audits. |
| Design Lead | FC-1 intake; structural + doctrinal reviewer on all amendments; guide §3 per-FG owner. |
| Engineering Lead | FC-2 intake; operational-lever + telemetry reviewer; T-Em-3 emergency-track authority. |
| QA Lead | Signal-measurement reviewer; CI-enforceable TPX authority. |
| Privacy / Compliance Lead | FC-4 intake; T-04 + T-07 reviewer; T-Em-2 emergency-track authority. |
| Accessibility Lead | TPX a11y reviewer (TPX-06, TPX-10); cascade to design-system catalogue. |
| Clinical Advisor | FC-3 intake; T-03 + T-06 reviewer; T-Em-1 emergency-track authority. |

### 10.2 Author rotation

- **Rotation cadence.** Per quarterly cycle.
- **Eligible authors.** Design Lead, Mobile Product Lead, Senior Designer, Senior Engineer (Mobile).
- **Rotation rule.** No author authors two consecutive quarterly cycles unless consensus among mandatory reviewers.
- **Emergency-track authorship.** Whoever has deepest domain knowledge for the trigger (Clinical Advisor drafts T-Em-1 amendments; Privacy Lead drafts T-Em-2; Engineering Lead drafts T-Em-3).

### 10.3 Onboarding new authors

- New authors read: PD-3005, PD-3004, PD-3007, PD-3006 (this doc), and 3 prior amendment entries.
- Shadow a senior author for one amendment before authoring independently.
- Tone-gate conventions mandatory from first amendment.

### 10.4 Escalation roles

- Mobile Product Lead + CTO: principle-retirement within first-year block release; emergency-track disputes beyond SLA.
- Head of Product + Head of Engineering: stakeholder replacement if a mandatory role is vacated mid-cycle.

---

## 11. Failure modes

### 11.1 FM-01 — Stuck amendment

- **Symptom.** Amendment remains in a state past 2× SLA.
- **Trigger.** Reviewer unavailability, unresolved dissent, author attrition.
- **Mitigation.** Weekly hygiene audit flags stuck entries; protocol owner reassigns author or escalates reviewer.
- **Impact if unmitigated.** Backlog grows; doctrine drifts as reality evolves but doctrine does not.

### 11.2 FM-02 — SLA overrun on emergency track

- **Symptom.** Emergency-track amendment runs beyond 4 business days.
- **Trigger.** Complex clinical-safety investigation, cross-regulatory jurisdiction issue, engineering blocker.
- **Mitigation.** Day-3 checkpoint; if ratification unlikely by Day 4, pause emergency track and issue a *provisional hold* (interim guidance) to affected teams while the amendment lands on a relaxed 2-week path.
- **Impact if unmitigated.** Affected teams operate without guidance during the gap; trust-rendering drift possible.

### 11.3 FM-03 — Cross-register coordination breakdown

- **Symptom.** A cross-doc amendment lands on PD-3005 without the matching PD-2999 amendment.
- **Trigger.** Owner change on the other side, missed cross-register ping.
- **Mitigation.** Joint-cycle chair (Mobile Product Lead) maintains a cross-register tracker; any cross-doc amendment pre-ratification checks for the paired amendment’s state.
- **Impact if unmitigated.** APX ↔ TPX cross-links go stale; future design reviews cite inconsistent anti-patterns.

### 11.4 FM-04 — Version-stamp drift

- **Symptom.** PD-3005 and PD-3004 versions diverge beyond 2 de-link allowance.
- **Trigger.** De-linking abuse, missed lockstep bump.
- **Mitigation.** Hygiene audit flags ≥ 2 consecutive de-links; mandatory lockstep bump scheduled for next release.
- **Impact if unmitigated.** Bundle citations ambiguous; PD-2994 / PD-2978 consumers unable to pin a reliable version.

### 11.5 FM-05 — Principle-set bloat

- **Symptom.** > 10 trust principles; cross-register interaction matrix exceeds manageable size.
- **Trigger.** Unchecked additions; insufficient retirement discipline.
- **Mitigation.** §7.2 at-most-1-addition-per-quarter rule; annual review of principle load-bearing evidence; merge or retire principles that are redundant or non-load-bearing.
- **Impact if unmitigated.** Doctrine becomes unusable for design review; checklist grows intolerable.

### 11.6 FM-06 — Emergency-track exhaustion

- **Symptom.** ≥ 3 emergency amendments in a single quarter.
- **Trigger.** Systemic weakness in doctrine or validation; recurring clinical-safety or compliance incidents.
- **Mitigation.** Trigger immediate joint review (Mobile Product Lead + CTO + Clinical Advisor + Privacy Lead) to diagnose root cause; may require a MAJOR doctrinal overhaul via graduation-track bump.
- **Impact if unmitigated.** Trust doctrine loses credibility; stakeholders bypass the protocol; emergency-track becomes default cadence.

---

## 12. Cross-document cascade register

Refinement-level cascades.

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CR-01 | PD-3005 | Primary target of most amendments. | Every amendment with doctrinal impact. |
| CR-02 | PD-3004 | Lockstep target. | Every lockstep bump. |
| CR-03 | PD-2999 / PD-3000 | Cross-register update via PD-3002. | Cross-doc amendments with UX impact. |
| CR-04 | PD-2994 | AUI pattern update (ownership row, draft chrome, scope badge, expiry chrome, provenance expansion). | Trust-rendering amendments. |
| CR-05 | PD-2978 ticket template | Update self-scoring section when §2 checklist (PD-3004) changes. | §2 checklist amendment. |
| CR-06 | QA test-plan catalogue | Update CI-enforceable TPX tests when TPX-* changes. | TPX-03 / TPX-11 / TPX-16 amendment. |
| CR-07 | Clinical-advisor review SOP | Update when T-03 / T-06 / TPX-06 / TPX-07 / TPX-08 change. | Clinical-safety amendment. |

---

## 13. Open questions — DGs for future cycles

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-R1 | Is the 4-class triage granular enough? | 4 classes (editorial / structural / doctrinal / cross-doc) | 5 classes (split structural into scope-narrowing vs scope-widening) | 3 classes (merge editorial into structural) |
| DG-R2 | Is the emergency-track 4-day SLA realistic for T-Em-1 clinical-safety? | 4 business days | 3 business days (tighter) | 6 business days (relaxed) |
| DG-R3 | Should the joint-cycle cadence (§2.3) be twice per year instead of once? | Once per year | Twice per year (semi-annual joint cycle) | On-demand only |
| DG-R4 | Should author rotation be enforced (no consecutive quarters) or advisory? | Advisory with consensus override | Enforced; no override | No rotation rule; first-come author |

These DGs are resolved in the first and second post-graduation quarterly cycles; resolutions feed PD-3006 v0.2.

---

## 14. Known limitations

1. **Amendment register file not yet created.** §9.1 defines the schema; the file itself spawns on first amendment.
2. **No tooling automation.** Triage, SLA tracking, and hygiene audits are human-driven; future candidate for Jira-automation tooling.
3. **Cross-register joint cycle unvalidated.** §2.3 annual joint cycle has no precedent; first iteration is the pilot.
4. **Emergency-track exhaustion threshold arbitrary.** FM-06 ≥ 3 per quarter is a heuristic; actual threshold may differ.
5. **Retirement sunset window advisory.** §7.1 *no retirement in first year* is a policy, not a contractual block; overridable by Mobile Product Lead + CTO.
6. **Author rotation is aspirational.** §10.2 depends on eligible-author pool availability.
7. **No formal metrics dashboard.** Channel activity, SLA hit-rate, amendment throughput are reported narratively; future candidate for dashboarding.
8. **Cross-product coordination absent.** Web / desktop trust doctrine is out-of-scope; cross-product-coherent refinement is a future protocol.

---

## 15. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Relationship to PD-3002 with parity + divergences + joint-cycle clause (§2). ✓
3. 4-class triage framework + decision rules + trust-specific routing + triage ownership (§3). ✓
4. 5-state amendment lifecycle + class-indexed SLAs + emergency-track override + state-change logging + rollback rule (§4). ✓
5. 2-track cadence + emergency track with 3 trigger classes + track-assignment rules (§5). ✓
6. Semver + lockstep + one-way de-linking protocol + deprecation markers (§6). ✓
7. Principle retirement + principle addition protocols + renumbering rule (§7). ✓
8. 8-channel feedback taxonomy + channel hygiene + cross-channel correlation + coverage monitoring (§8). ✓
9. Amendment register schema + parked-DG handling + cross-register coordination + hygiene audit (§9). ✓
10. Roles + responsibilities + author rotation + onboarding + escalation roles (§10). ✓
11. 6 failure modes with triggers, mitigations, impact-if-unmitigated (§11). ✓
12. 7-entry cross-document cascade register (§12). ✓
13. 4 DGs for future cycles (§13). ✓
14. 8 known limitations (§14). ✓

All 14 checked.

---

## 16. Handoff

### 16.1 To PD-3003 parent (rollup)

- PD-3005, PD-3004, PD-3007, PD-3006 all Done. Parent story may roll up to Done with this protocol as the governance closure.

### 16.2 To PD-3002 (UX principles refinement)

- Joint-cycle protocol (§2.3) requires coordinated quarterly-cadence scheduling.
- Cross-register amendments flagged in both PD-3006 and PD-3002 amendment registers.

### 16.3 To Mobile Product Lead (protocol owner)

- First action post-graduation: create the amendment register file per §9.1.
- First quarterly cycle: resolve parked DGs from PD-3007 (DG-T1..T7, DG-G1..G3 that were parked, plus DG-R1..R4 from this document).
- Establish metrics for hygiene audits (SLA hit-rate, channel activity, stuck-amendment count).

### 16.4 To Clinical Advisor + Privacy / Compliance Lead

- Emergency-track authorities confirmed (T-Em-1 clinical, T-Em-2 compliance).
- Review SOPs aligned with cascade CR-07.

### 16.5 To Engineering Lead

- T-Em-3 feasibility-gap emergency-track authority confirmed.
- Telemetry contract hygiene becomes a standing quarterly report item.

### 16.6 To design + engineering teams

- Refinement cycle is transparent; amendment register is the single source of pending + ratified changes.
- Channel FC-1 (recurring refusal pattern) + FC-2 (field telemetry anomaly) are your primary intake points.

### 16.7 To future refinement-protocol authors

- Structural parity with PD-3002 is deliberate.
- Divergences (Clinical Advisor mandatory, emergency-track triggers) are domain-specific.
- Schema + SLA tables + cadence model + cascade register + failure modes form the canonical shape for any future principle-register refinement protocol.

### 16.8 To future PD-3006 cycles

- DG-R1..R4 (§13) resolve in quarters 1–2.
- First joint cycle (with PD-3002) scheduled for the fourth quarter post-graduation.
- First retirement eligibility opens 12 months after PD-3005 v0.2 ratification.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3006 | 2026-04-22 | Initial refinement protocol for the mobile trust bundle (PD-3005 + PD-3004). §§1–2 purpose + non-goals + relationship to PD-3002 (parity + 5 divergences + joint-cycle clause). §3 4-class triage framework (editorial / structural / doctrinal / cross-doc) with 6 decision rules, trust-specific routing (clinical-safety + compliance flags with 24h triage), and triage ownership. §4 5-state amendment lifecycle (proposed → triaged → drafted → reviewed → ratified) with class-indexed SLAs, emergency-track override, state-change logging, rollback rule. §5 2-track cadence (graduation + quarterly) plus emergency track with 3 triggers (T-Em-1 clinical-safety field anomaly, T-Em-2 compliance-audit finding, T-Em-3 post-ratification feasibility gap) + track-assignment decision rules. §6 Semver + PD-3005 / PD-3004 lockstep + one-way de-linking protocol (≤ 2 consecutive de-links) + deprecation markers. §7 Principle retirement protocol (5-step MAJOR-bump; first-year block) + principle-addition protocol (8-step MAJOR-bump; at-most-1-per-quarter) + renumbering rule. §8 8-channel feedback taxonomy (FC-1..FC-8: design review, field telemetry, clinical-safety report, compliance audit, PD-2994 cascade, PD-2978 ticket feedback, quarterly survey, incident post-mortem) + channel hygiene + cross-channel correlation + coverage monitoring. §9 Amendment register schema (per-amendment 11-field shape + parked-DG section + cross-register coordination + hygiene audit). §10 Roles + responsibilities + author rotation (per quarterly cycle, 4-author pool, emergency authorship by domain) + onboarding + escalation roles. §11 6 failure modes (FM-01 stuck amendment, FM-02 emergency-track overrun, FM-03 cross-register breakdown, FM-04 version-stamp drift, FM-05 principle-set bloat, FM-06 emergency-track exhaustion). §12 7-entry cross-document cascade register (PD-3005, PD-3004, PD-2999 / PD-3000, PD-2994, PD-2978, QA catalogue, Clinical-advisor SOP). §13 4 DGs (DG-R1..R4) for quarters 1–2. §14 8 known limitations. §15 Self-acceptance (14 ✓). §16 Handoff to PD-3003 rollup / PD-3002 / Mobile Product Lead / Clinical Advisor + Privacy Lead / Engineering Lead / design + engineering teams / future refinement-protocol authors / future PD-3006 cycles. |
