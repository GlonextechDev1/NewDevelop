# PD-2990 — Validate Role-Based Intents and Flows with Stakeholders

> **Parent story:** [PD-2988 — Task 1.5 — Define Role-Based Mobile Intent](https://glonextech.atlassian.net/browse/PD-2988)
> **Subtask:** [PD-2990 — Validate Role-Based Intents and Flows with Stakeholders](https://glonextech.atlassian.net/browse/PD-2990) — terminal.
>
> **Artefacts under review:**
>
> - [PD-2989 v0.1 — Intent Register + Intent-Scoped Permissions](./pd-2989-mobile-role-intent-scopes.md) — 18 intents, intent-to-permission mapping, 10-item anti-intent register, 10-item cascade register, 8 DGs.
> - [PD-2991 v0.1 — Intent-Indexed Mobile User Flows](./pd-2991-mobile-intent-flows.md) — 18 intent-indexed flows, cross-intent pivot spec, cadence classification, 3 multi-intent composites, 6-entry anti-flow register, 6 DGs.
>
> **Upstream doctrine (for cross-reference):**
>
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md)
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md)
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md)
> - [PD-2970 v0.1 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md)
> - [PD-2968 v0.2 — Mobile Use Cases](./pd-2968-mobile-use-cases.md)
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md)
> - [PD-2981 v0.1 — Mobile Exclusion Criteria](./pd-2981-mobile-exclusion-criteria.md)
>
> **Parent AC (verbatim):** *“mobile experience is designed around actual user intent.”*
>
> **Role of this document.** PD-2990 is the *process* by which stakeholders review and ratify the PD-2988 bundle (PD-2989 + PD-2991), producing **v0.2 intent doctrine** and clearing the path for Design Lead and Engineering to act. It is the terminal subtask under PD-2988.

---

## 1. Purpose + scope

### 1.1 What this playbook is

1. A **5-phase validation workflow** (§2) spanning ~8 business days.
2. A **stakeholder register** (§3) — 6 mandatory + 2 advisory roles.
3. A **circulation bundle** (§4) — 5 artefacts to ship with review invites.
4. Review instruments — **async questionnaire** (§5) + **sync workshop agenda** (§6) for the 14 decision gates (DG-I1..I8 from PD-2989 + DG-F1..F6 from PD-2991).
5. An **end-user cohort skip justification** (§7), consistent with PD-2985.
6. **Amendment register + sign-off memo** templates (§8).
7. **Failure-mode register** (§9) — 5 failure modes + escalation paths.
8. **Post-sign-off cascade checklist** (§10) — downstream doc amendments triggered by PD-2990 outcomes.
9. **Known limitations** (§11), **self-acceptance gate** (§12), **changelog** (§13).

### 1.2 What this playbook is NOT

- **Not a re-authoring of PD-2989 or PD-2991.** It ratifies; it does not re-draft.
- **Not a user-research instrument.** End-user validation is explicitly skipped (§7).
- **Not a detailed project plan.** It is a phase-level contract; day-by-day scheduling is owned by the Mobile PM Lead.
- **Not a permanent governance document.** It is a one-shot ratification for PD-2988; a re-validation for future v0.x intent work would require a new playbook.
- **Not a Design-Production sign-off.** Design Production is downstream; ratification of doctrine is PD-2990’s scope.

### 1.3 Why it is needed

- **PD-2989 + PD-2991 = v0.1 doctrine, not yet binding.** Without stakeholder ratification, Design Lead and Engineering cannot invest time on intent-shaped production without risk of rework.
- **14 DGs carry policy weight.** Several DGs (IN-02 role ratification, IN-17 aggregates, J-15/J-16 promotions, JP-09 pivot pattern) have ripple consequences into PD-2986, PD-2984, and PD-2987 v0.2.
- **Cross-functional consent is load-bearing.** Clinical, privacy, and security perspectives are under-represented in the v0.1 authoring; a one-document-author path cannot substitute.
- **Cascade coordination.** PD-2989 CC-1..CC-10 and PD-2991 §8 gaps need to be resolved as a set, not piecemeal.

### 1.4 Workflow position

- **Predecessor.** PD-2989 authored; PD-2991 authored.
- **This subtask.** PD-2990 runs the ratification workflow, produces v0.2 doctrine.
- **Successor.** PD-2988 parent story rolls up; intent doctrine is ready to feed Design Production and Engineering sizing. v0.2 cascade amendments land in PD-2986, PD-2984, PD-2987.

### 1.5 Audience

- **Primary.** Stakeholder-register attendees (§3).
- **Secondary.** Mobile PM Lead (orchestrator), Mobile Product Lead (owner).
- **Tertiary.** Downstream PD-2990-outcomes consumers (Design Lead, Engineering Lead).

### 1.6 How to use this document

- **Mobile PM Lead.** Own the workflow; operate the phase gates.
- **Stakeholders.** Skim §§1.5, 3, 4, 5; execute §5 asynchronously; attend §6 sync.
- **Mobile Product Lead.** Collect DG decisions; author amendments; issue sign-off memo.

---

## 2. Five-phase workflow

Total calendar: ~8 business days, wall-to-wall. Optimised for the narrower 14-DG load (vs. PD-2985’s 25).

### 2.1 Phase 1 — Circulation (Day 0)

- **Owner.** Mobile PM Lead.
- **Inputs.** This playbook + §4 circulation bundle + §5 async questionnaire.
- **Actions.**
  - Send review invites to §3 stakeholders.
  - Attach circulation bundle; link async questionnaire; schedule sync workshop at Day 6.
  - Set response deadline: **end of Day 4**.
- **Output.** Review invites sent. Phase-exit criterion: all stakeholders acknowledge receipt within 24h.

### 2.2 Phase 2 — Asynchronous review (Days 1–4)

- **Owner.** Each individual stakeholder.
- **Actions.**
  - Read the circulation bundle.
  - Complete async questionnaire (§5). Each DG gets one of 3 values: *accept-default / accept-alternate / reject*.
  - Flag any out-of-band concerns (issues not covered by the 14 DGs).
- **Output.** Completed questionnaires submitted by end of Day 4. Phase-exit criterion: ≥ 80% of mandatory stakeholders respond.
- **Failure mode.** If < 80% responses, Mobile PM Lead escalates per §9 F-01 and slips Phase 3.

### 2.3 Phase 3 — Consolidation (Day 5)

- **Owner.** Mobile Product Lead (with Mobile PM Lead as scribe).
- **Actions.**
  - Collate async responses per DG.
  - Identify *convergent* DGs (all respondents aligned) and *divergent* DGs (mixed verdicts).
  - Prepare divergent-DG summary for sync workshop agenda.
  - Pre-brief sync-workshop chair on any contentious items.
- **Output.** DG consolidation matrix (per-DG verdict distribution + outstanding-question list). Phase-exit criterion: divergent-DG list finalised.

### 2.4 Phase 4 — Sync workshop (Day 6)

- **Owner.** Mobile Product Lead (chair).
- **Attendees.** All mandatory stakeholders (§3.1) + relevant advisory stakeholders per contested-DG topic.
- **Duration.** **2 hours** (envelope comfortable for 14 DGs; ~8 minutes per DG budget for the divergent set, with convergent DGs gavelled in batches).
- **Agenda.** Per §6.
- **Output.** Workshop minutes with per-DG resolutions. Phase-exit criterion: every DG has a binding verdict.

### 2.5 Phase 5 — Amendment + sign-off (Days 7–8)

- **Owner.** Mobile Product Lead.
- **Actions.**
  - Author amendment register per §8.1.
  - Apply amendments to PD-2989 + PD-2991 as a v0.2 changelog entry (do not fork; amend in place).
  - Circulate sign-off memo (§8.2) for stakeholder ratification (24h async window; explicit-assent model, no silent-assent).
  - Transition PD-2990 to Done on sign-off.
- **Output.** v0.2 doctrine ratified. PD-2988 parent rolls up. Cascade checklist (§10) triggered.

### 2.6 Phase cadence diagram

```
Day:  0    1    2    3    4    5    6    7    8
      |----[ Phase 2 async ]----|
      |P1|                       |P3| |P4 sync|  |P5 sign|
      ↑                           ↑   ↑          ↑
      bundle out                  consolidation  sign-off
```

---

## 3. Stakeholder register

### 3.1 Mandatory stakeholders

6 mandatory roles. Every DG requires ≥ 4-of-6 mandatory assent to pass as ratified; ties or < 4 trigger escalation per §9 F-02.

| # | Role | Why mandatory | Primary review lens |
|---|---|---|---|
| S-01 | Mobile Product Lead | Owns the bundle | Intent fit to pillars (PD-2970); doctrine consistency |
| S-02 | Design Lead | Primary downstream consumer | Flow catalogue usability for design production |
| S-03 | Engineering Lead | Runtime feasibility | Session-state preservation, pivot engineering, audit seam |
| S-04 | Clinical Informatics Lead | Clinical fit | Provider intents (IN-11..IN-14); refusal of IN-??-clinical-charting |
| S-05 | Privacy + Compliance Lead | Consent + scope | IN-10 consent flow, IN-16 scoped support, anti-flow AF-04 |
| S-06 | Security Lead | Audit seam + permissions | IN-18 audit, intent-to-permission envelope mapping |

### 3.2 Advisory stakeholders

2 advisory roles. Invited async; invited sync only for contested DGs within their remit.

| # | Role | Contested-DG trigger |
|---|---|---|
| A-01 | Accessibility Lead | Any DG touching F-08 at-a-glance or F-02 capture (frequent-surface accessibility risk) |
| A-02 | Data Analytics Lead | DG-I2 IN-02/IN-17 aggregates |

### 3.3 Attendance rules

- **Mandatory async response.** Non-response triggers §9 F-01.
- **Mandatory sync attendance.** A deputy may stand in with prior written assent authority.
- **Advisory.** Async response optional; sync attendance as needed.
- **Quorum.** Phase 4 sync requires ≥ 5-of-6 mandatory in attendance to proceed; else reschedule within 48h.

### 3.4 End-user cohort

**Excluded, consistent with PD-2985.** See §7 for full justification.

---

## 4. Circulation bundle

5 artefacts, shipped together.

| # | Artefact | Purpose | Required? |
|---|---|---|---|
| B-01 | PD-2989 v0.1 | Intent register + mapping | Mandatory |
| B-02 | PD-2991 v0.1 | Intent-indexed flows | Mandatory |
| B-03 | This playbook (PD-2990) | Workflow + instruments | Mandatory |
| B-04 | Consolidated 14-DG register (§5.1 below) | Single-page DG list for async use | Mandatory |
| B-05 | Cross-doc cascade summary (§10) | What amendments cascade post-sign-off | Mandatory |

### 4.1 Delivery format

- All artefacts delivered as permalinks to the git-tracked Markdown in `docs/product/mobile/`.
- Commit hash pinned in the invite email for reproducibility.
- No separate PDF export (live-docs posture, consistent with prior validation playbooks).

### 4.2 Pre-read expectations

Stakeholders are expected to read:

- PD-2989 §§1, 4, 6, 7, 9, 10 (~20 min).
- PD-2991 §§1, 3, 6, 7, 8, 10, 11 (~20 min).
- This playbook §§1, 3, 5, 6 (~10 min).

Total pre-read: **~50 minutes**.

---

## 5. Asynchronous review instrument

### 5.1 Consolidated 14-DG register

The instrument is a single-page questionnaire listing all 14 DGs. For each DG, the respondent selects one of three values.

| DG ID | Origin | Summary | Default | Alternate | Reject |
|---|---|---|---|---|---|
| DG-I1 | PD-2989 §10 | Is 18-intent inventory complete? | Yes | Add IN-19 specialist-handoff | Reduce to ≤ 15 |
| DG-I2 | PD-2989 §10 | IN-02 role + IN-17 ratified v0.2? | Yes v0.2 | Yes v1 | Never |
| DG-I3 | PD-2989 §10 | Intent granularity (goal-sentence schema) acceptable? | Yes | Add sub-intent tier | Coarsen |
| DG-I4 | PD-2989 §10 | Anti-intent register sufficient? | Yes 10 entries | Add 2–3 entries | Reduce |
| DG-I5 | PD-2989 §10 | Intent-to-pillar crosswalk pattern acceptable? | Yes | Add weightings | Remove |
| DG-I6 | PD-2989 §10 | Cascade register accurate? | Yes | Add entries | Reject specific entries |
| DG-I7 | PD-2989 §10 | PD-2984 DG-6 (CF-side support ticket-author) re-visit outcome? | Re-visit v0.2 | Close v1 | Escalate |
| DG-I8 | PD-2989 §10 | Goal-sentence testability (*I can __ such that __*) doctrinal for future intent additions? | Yes | Optional | No |
| DG-F1 | PD-2991 §11 | Is 18-flow inventory complete for v1? | Yes | Add specialty flows | Reduce to ≤ 14 |
| DG-F2 | PD-2991 §11 | Promote F-08 at-a-glance to PD-2987 J-16? | Yes v0.2 | Yes v1 | No |
| DG-F3 | PD-2991 §11 | Promote F-15 provider-presence to PD-2987 J-15? | v0.2 (per CC-9) | v1 | Never |
| DG-F4 | PD-2991 §11 | Is 3-composite set sufficient? | Yes | Add CF-05 post-transition composite | Remove composites |
| DG-F5 | PD-2991 §11 | Is 6-entry anti-flow register sufficient? | Yes | Add 2–4 entries | Remove register |
| DG-F6 | PD-2991 §11 | Formalise §6 pivot matrix as PD-2987 JP-09 cross-cutting pattern? | Yes v0.2 | Yes v1 | No |

### 5.2 Response schema

For each DG:

```
DG-ID   | verdict (accept-default / accept-alternate / reject)
        | free-text justification (mandatory on accept-alternate or reject; optional on accept-default)
        | cross-reference flags (mandatory if verdict cascades elsewhere)
```

### 5.3 Out-of-band concern intake

A final free-text field: *concerns outside the 14-DG register*. Mobile PM Lead triages during Phase 3; material concerns become ad-hoc DGs added to the sync agenda.

### 5.4 Response hygiene rules

- **No silent assent.** Non-response = non-ratification; triggers §9 F-01.
- **No anonymous responses.** Stakeholder identity is required for audit.
- **Sync escalation possible.** A stakeholder may mark any DG *request-sync-discussion* instead of verdicting; such DGs route to Phase 4.

---

## 6. Synchronous workshop agenda (Day 6)

### 6.1 Duration + structure

- **Duration.** 2 hours wall-clock.
- **Chair.** Mobile Product Lead.
- **Scribe.** Mobile PM Lead.
- **Structure.** Per-DG resolution, ordered by §6.2.

### 6.2 Agenda ordering

1. *Convergent DGs — batch gavel* (~10 min): any DG where async verdicts are unanimous or near-unanimous is gavelled in a consolidated block. Dissenting individual assent is still captured.
2. *Divergent DGs — structured discussion* (~80 min, 8–10 min per DG): per-DG discussion, constrained by chair to remain on the decision surface; decision recorded in the minute-book.
3. *Out-of-band concerns* (~15 min): concerns surfaced via §5.3 that warranted sync time.
4. *Cascade implications* (~10 min): review PD-2987 v0.2, PD-2986 DG-2, PD-2984 DG-6 cascade entries as a set.
5. *Close + next-steps* (~5 min): summarise decisions; confirm amendment authoring begins Day 7.

### 6.3 Decision rules

- **Assent threshold.** Each DG requires ≥ 4-of-6 mandatory assent for ratification.
- **Disaffiliated DGs.** DGs with < 4 assent OR active escalation are routed per §9 F-02 (escalate to Mobile Product Lead + senior sponsor); not immediately dispositioned in the workshop.
- **No consensus-by-erosion.** The chair may not extend discussion past the per-DG budget without explicit assent of all mandatory attendees.

### 6.4 Workshop artefacts

- **Minute book.** Per-DG verdict, dissents, cross-reference flags.
- **Amendment-queue list.** What text changes to which document, flagged against DG.
- **Attendance log.** Mandatory + advisory attendance for audit.

---

## 7. End-user cohort skip (justification)

Consistent with PD-2985, end-user cohort validation is **explicitly skipped** at PD-2990. Rationale:

1. **Doctrine-layer ratification.** PD-2989 is a register of *intents*, not flows; PD-2991 is intent-indexed narrative, not screens. End users cannot reliably assent to abstract intent doctrine.
2. **Flow narrative is not a prototype.** Flows describe *what a session should do for an intent* without affordances, copy, or interaction semantics — the primitives end users react to. A premature end-user test would drift toward surface-level feedback that Design Production should not absorb this early.
3. **User research attaches downstream.** Per PD-2985 §7 precedent, user research attaches at the design-production + prototype stage, which is gated by *this* ratification.
4. **Priority intents are not user-controversial.** IN-01 safeguard, IN-02 capture, IN-08 at-a-glance, IN-11 bundle-90s are already validated by the PD-2968 use-case research and PD-2974 prioritisation evidence.
5. **End-user cohort becomes formal at Design Production.** Mobile Product Lead commits to end-user validation on the first design-production prototype that realises ≥ 3 intents (estimated v1 pre-beta).

This skip is a **policy decision**, not a deferral of principle. It is documented here so that downstream reviewers can audit the decision.

---

## 8. Amendment register + sign-off memo

### 8.1 Amendment register template

On Phase 5 execution, Mobile Product Lead authors the amendment register as a single block appended to both PD-2989 and PD-2991 (in their respective changelog sections, as v0.2 entries).

```
Amendment register — PD-2990 ratification — [date]

[Per-DG block]
AM-xx
- Source DG: DG-I# / DG-F#
- Document(s) affected: PD-2989 | PD-2991 | PD-2986 | PD-2987 | PD-2984 | PD-2967 | PD-2970
- Section(s): §##
- Text change: (from / to OR new insert OR deletion)
- Cascade: (list of downstream doc amendments this triggers, with owner)
- Approver(s): (list of mandatory stakeholders who signed off on this amendment)

[Consolidated table]
AM-01 | DG-I1 | PD-2989 §4     | accept-default, no text change           | no cascade
AM-02 | DG-I2 | PD-2989 §6.3   | ratify IN-02/IN-17 as v0.2-conditional   | cascade → PD-2986 v0.2 DG-2
...
AM-14 | DG-F6 | PD-2991 §6     | promote pivot-matrix to PD-2987 JP-09    | cascade → PD-2987 v0.2
```

### 8.2 Sign-off memo template

```
Sign-off memo — PD-2988 v0.2 doctrine ratification

Ratification date: [date]
Bundle: PD-2989 v0.2 + PD-2991 v0.2 (as amended per AM-01..AM-14).

Parent AC: "mobile experience is designed around actual user intent."
Parent AC status: saturated (pending cascade completion per §10).

Mandatory stakeholder ratification (6):
- S-01 Mobile Product Lead: [assent / escalate]
- S-02 Design Lead: [assent / escalate]
- S-03 Engineering Lead: [assent / escalate]
- S-04 Clinical Informatics Lead: [assent / escalate]
- S-05 Privacy + Compliance Lead: [assent / escalate]
- S-06 Security Lead: [assent / escalate]

Advisory stakeholder consultation (as triggered):
- A-01 Accessibility Lead: [consulted / not triggered]
- A-02 Data Analytics Lead: [consulted / not triggered]

Cascade commitments:
- PD-2987 v0.2: [owner] [due date] — J-15, J-16, JP-09 per AM-##
- PD-2986 v0.2: [owner] [due date] — DG-2 IN-02 role per AM-##
- PD-2984 v0.2: [owner] [due date] — DG-6 CF-side support ticket per AM-##

Handoff:
- Design Production can now begin intent-shaped work.
- Engineering sizing can now treat intent-cadence classification as doctrine.
- PD-2988 parent story transitions to Done.

Signatures:
S-01 ___  S-02 ___  S-03 ___  S-04 ___  S-05 ___  S-06 ___
```

### 8.3 Silent-assent rule

**Silent assent is not permitted.** All 6 mandatory stakeholders must explicit-assent within the 24h Phase 5 window. Non-response triggers §9 F-05.

---

## 9. Failure-mode register

5 failure modes + escalation paths. Ordered by likelihood.

| # | Failure mode | Likelihood | Trigger | Escalation path |
|---|---|---|---|---|
| F-01 | < 80% async response by end of Day 4 | Moderate | Phase 2 exit check fails | Mobile PM Lead escalates; 24h individual reminder cycle; slip Phase 3 one business day |
| F-02 | Divergent DG with < 4 mandatory assent | Moderate | Phase 4 decision-rule fails | Mobile Product Lead + senior sponsor (CTO / CPO) review out-of-band; DG-specific adjudication within 5 business days; playbook does not block on this DG |
| F-03 | IN-17 aggregates contested as hard-reject (not v0.2-conditional) | Low | DG-I2 reject verdict | Drop IN-17 from intent register as v0.1 amendment; mark IN-02 role as *advisory-only*; no rework to PD-2986 required; cascade note added |
| F-04 | JP-09 pivot-pattern ratification cascades into PD-2987 v0.2 timing conflict | Low | DG-F6 v1 alternate selected without capacity | Chair notes capacity exception; cascade amendment shifts to v0.2 regardless of DG-F6 verdict; stakeholder assent logged |
| F-05 | Mandatory stakeholder does not assent to sign-off memo within 24h Phase 5 window | Low | Phase 5 completion blocked | Mobile Product Lead escalates; 48h extension granted once; if still non-response, role deputy assents (if prior authority granted per §3.3) OR sign-off memo records *deferred-assent* and PD-2990 closes with cascade-only note |

### 9.1 Escalation rate ceiling

If ≥ 3 DGs enter §9 F-02 escalation, the chair pauses the workshop and the entire bundle returns to Phase 2 with an extended 48h review window. This is a last-resort pattern and indicates material drift from the PD-2988 authoring intent.

---

## 10. Post-sign-off cascade checklist

Downstream amendments triggered by PD-2990 outcomes. Each is tracked to a named owner + due-date at Phase 5.

### 10.1 Cascade table

| # | Cascade | Default trigger | Owner | Due relative to sign-off |
|---|---|---|---|---|
| CC-01 | PD-2987 v0.2 — new journey J-15 *provider-presence* | DG-F3 accept-default | Design Lead | Before next PD-2987 v0.2 release |
| CC-02 | PD-2987 v0.2 — new journey J-16 *at-a-glance* | DG-F2 accept-default | Design Lead | Before next PD-2987 v0.2 release |
| CC-03 | PD-2987 v0.2 — new cross-cutting pattern JP-09 *intent-pivot* | DG-F6 accept-default | Design Lead | Concurrent with CC-01, CC-02 |
| CC-04 | PD-2986 v0.2 — DG-2 IN-02 role ratification | DG-I2 accept-default | Mobile Product Lead | Before next PD-2986 v0.2 release |
| CC-05 | PD-2984 v0.2 — DG-6 CF-side support ticket authoring | DG-I7 re-visit-v0.2 | Mobile Product Lead | With next PD-2984 v0.2 release |
| CC-06 | PD-2967 v0.2 — confirm no new exclusions cascade | No-op if no DG cascades exclusion changes | Mobile Product Lead | Within 2 business days of sign-off |
| CC-07 | PD-2989 + PD-2991 v0.2 changelog entries | Automatic per §8.1 | Mobile Product Lead | Phase 5 |
| CC-08 | PD-2988 parent rollup + transition to Done | Automatic | Mobile PM Lead | Phase 5 |
| CC-09 | Design-Production kickoff note to Design Lead | Automatic | Mobile Product Lead | Within 2 business days of sign-off |
| CC-10 | Engineering sizing note to Engineering Lead | Automatic; highlights pivot session-state preservation (PD-2991 §6.4) | Mobile Product Lead | Within 2 business days of sign-off |

### 10.2 Cascade execution tracking

Mobile PM Lead maintains a cascade-completion log (table in Confluence or equivalent). Each cascade has three states: *pending / in-progress / complete*. PD-2990 is formally closed only when CC-07 and CC-08 are complete; the other cascades continue under their own ownership without blocking PD-2990 closure.

### 10.3 Parent AC saturation criterion

PD-2988 parent AC *(mobile experience is designed around actual user intent)* is considered saturated when:

1. CC-07 complete (v0.2 changelogs written).
2. CC-08 complete (PD-2988 transitioned to Done).
3. CC-09, CC-10 complete (kickoff notes dispatched).

Cascades CC-01..CC-06 are post-saturation: they do not block PD-2988 closure, but their non-completion triggers governance review within 30 days.

---

## 11. Known limitations

1. **2-hour sync envelope** assumes ≤ 8 DGs go divergent. If more DGs require sync, §9.1 rate-ceiling pattern applies.
2. **No formal role-rotation** for stakeholder sign-off. A deputy may stand in per §3.3 but only with prior written authority.
3. **Cascade completion is honour-system.** CC-01..CC-06 rely on named owners; there is no mechanical enforcement that they land on time.
4. **End-user skip is durable.** Re-opening end-user validation later would require a separate research instrument, not a PD-2990 revision.
5. **No retrospective review.** This playbook does not commit to a PD-2990 retrospective; if intent doctrine needs revision post-v0.2, a new validation ticket is required.
6. **Two-tier stakeholder register may under-represent ops.** Delivery ops (on-call provider support) is not represented at v0.1; Mobile PM Lead may add an advisory slot if needed.
7. **No separate cross-device test.** PD-2990 is document-ratification; screen-level cross-device testing is downstream (analogous to PD-919 / PD-844).
8. **Sign-off memo is explicit-assent only.** Stakeholders on leave or out-of-office during Phase 5 delay closure; this is by design, but may extend calendar time by 1–2 days.
9. **No appeal path in-playbook.** Post-ratification appeals route through standard governance; no PD-2990-specific mechanism.
10. **Silent-assent prohibition is strict.** Creates friction but protects the audit of doctrine decisions.

---

## 12. Self-acceptance gate

10-item self-check.

1. 5-phase workflow with day-level cadence (§2). ✓
2. Stakeholder register — 6 mandatory + 2 advisory (§3). ✓
3. Circulation bundle — 5 artefacts named (§4). ✓
4. Async questionnaire covers all 14 DGs (§5.1: DG-I1..I8 + DG-F1..F6). ✓
5. Sync workshop agenda with time-budget (§6.1: 2 hours). ✓
6. Decision rules with assent threshold (§6.3). ✓
7. End-user skip justified (§7). ✓
8. Amendment + sign-off templates (§8). ✓
9. Failure-mode register (§9: 5 F-01..F-05). ✓
10. Cascade checklist with named owners (§10: CC-01..CC-10). ✓

All 10 checked. Playbook ready for execution.

---

## 13. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2990 | 2026-04-22 | Initial playbook. 5-phase workflow (§2) spanning ~8 business days: circulation → async → consolidation → sync → amendment/sign-off. Stakeholder register (§3) of 6 mandatory (Mobile Product, Design, Engineering, Clinical Informatics, Privacy + Compliance, Security) + 2 advisory (Accessibility, Data Analytics). Circulation bundle (§4) of 5 artefacts. Async questionnaire (§5) covering all 14 DGs (DG-I1..I8 from PD-2989 + DG-F1..F6 from PD-2991) with 3-value verdict schema. Sync workshop agenda (§6) in a 2-hour envelope with ≥ 4-of-6 mandatory-assent decision rule. End-user cohort skip justified (§7) consistent with PD-2985. Amendment register + sign-off memo templates (§8) with explicit-assent rule. Failure-mode register (§9: F-01..F-05) with escalation-rate ceiling. Post-sign-off cascade checklist (§10: CC-01..CC-10) including PD-2987 v0.2 (J-15, J-16, JP-09), PD-2986 v0.2 (DG-2), PD-2984 v0.2 (DG-6). 10 known limitations (§11). 10-item self-acceptance gate (§12, all ✓). |
