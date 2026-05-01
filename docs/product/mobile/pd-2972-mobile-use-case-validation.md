# PD-2972 — Mobile Use-Case Stakeholder + End-User Validation Playbook

> **Parent story:** [PD-2971 — Task 1.2 — Define Mobile Core Use Cases](https://glonextech.atlassian.net/browse/PD-2971)
> **Subtask (terminal):** [PD-2972 — Validate Use Cases with Stakeholders and End Users](https://glonextech.atlassian.net/browse/PD-2972)
>
> **Upstream within PD-2971 (the content bundle to be validated):**
> - [PD-2974 — Mobile Use-Case Prioritization](./pd-2974-mobile-use-case-prioritization.md) — *rank* artefact.
> - [PD-2975 — Mobile Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — *map* artefact.
> - [PD-2973 — Mobile Use-Case Flows](./pd-2973-mobile-use-case-flows.md) — *detail* artefact.
>
> **Upstream identity contract (PD-2965 bundle, already ratified):**
> - [PD-2970 — Mobile Positioning](./pd-2970-mobile-positioning-statement.md)
> - [PD-2968 — Mobile Use-Case Catalogue](./pd-2968-mobile-use-cases.md)
> - [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md)
> - [PD-2969 — Mobile vs. Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md)
> - [PD-2966 — PD-2965 Validation Playbook](./pd-2966-mobile-positioning-validation.md) — **structural precedent** for this document.
>
> **Parent AC (verbatim):** *“mobile app priorities reflect real-world user behavior.”*
> **Workflow position.** PD-2971 runs *rank → map → detail → validate*. PD-2974 was *rank*, PD-2975 was *map*, PD-2973 was *detail*. PD-2972 (this document) is the **terminal validate step** — the artefact that runs stakeholders and end-users through the three upstream artefacts, captures amendments, and produces a sign-off memo that unlocks the PD-2971 parent roll-up.
>
> **Artefact shape.** A playbook (process), not new content. Echoes PD-2966 structurally but is scoped to the PD-2971 execution bundle rather than the PD-2965 identity bundle. Six content layers: workflow · stakeholder register · circulation bundle · questionnaires · synchronous-walkthrough agenda · end-user cohort playbook · amendment register · sign-off memo template.

---

## 1. Purpose

### 1.1 What this document is

- **A 5-phase validation workflow** for the PD-2971 bundle (PD-2974 · PD-2975 · PD-2973).
- **A stakeholder register** with 7 mandatory roles + 3 optional / advisory roles, each with a defined review scope.
- **A circulation bundle spec** — what documents circulate, in which order, with expected reading time.
- **Two review questionnaires** — async per-section (3-value register against ~30 review points) + synchronous-walkthrough agenda (90-min + optional 60-min follow-up).
- **An end-user cohort playbook** — how to validate the top-3 T0 flows (P-01 · P-04 · P-07) with 5–7 real users under a paper-prototype posture.
- **An amendment register template + sign-off memo template** — the content artefacts produced by running the playbook.
- **A failure-mode + escalation map** — what happens when validation does not converge.

### 1.2 What this document is NOT

- **Not new product content.** No new use cases, no new features, no new flows, no new positioning. If a new claim appears here, it is out of scope for PD-2972 and belongs to a PD-2974 / PD-2975 / PD-2973 amendment after the walkthrough.
- **Not a re-validation of the PD-2965 identity bundle.** PD-2966 already ratified the identity. PD-2972 inherits the identity as given and validates only the rank · map · detail layer above it.
- **Not a replacement for PD-2966.** PD-2972 is the execution-bundle equivalent; both playbooks remain in force for their respective scopes.
- **Not a release-readiness gate.** Downstream engineering-track gates (code review · staging soak · QA · accessibility audit · legal review) are out of scope. PD-2972 validates the *product intent*, not the *release*.
- **Not a committed schedule.** Phase durations are *typical* and should be adapted to the team cadence. PD-2972 sets the shape; PM calendars the instance.
- **Not a training artefact.** It is written for people who have already internalised the PD-2965 and PD-2971 bundles. First-time readers should start with PD-2970 (positioning) and only then consume this document.

### 1.3 Audience

Primary: the PM facilitating PD-2972 (owner of the playbook) · the product lead signing off · the engineering tech lead agreeing to the map / flows. Secondary: UX lead · clinical-ops advisor · customer-support lead · compliance advisor (mandatory review roles) · end-user cohort (executes the top-3 flows under guidance). Tertiary: PD-2971 parent-story owner (consumes the sign-off memo to roll up the parent) · future PD-2971-v.x authors (use amendments as the change log).

### 1.4 Reading protocol

For a first-time PD-2972 facilitator, read §2 (workflow) and §5 (synchronous-walkthrough agenda) first to get the overall shape. Then §3 (stakeholder register) to identify who to invite. Then §6 (end-user cohort playbook) before scheduling end-user sessions. §7 (amendment register) and §8 (sign-off memo) are templates used during / after the walkthrough, not before.

---

## 2. Validation workflow (5 phases)

### 2.1 Phase 1 — Circulation (days 1–3)

- **Entry.** PD-2973 closed; this document (PD-2972 v0.1) is published; the three upstream artefacts are link-stable.
- **Action.** PM circulates the bundle (§4) with a cover note specifying: (1) the parent AC, (2) the three artefacts with reading-time budgets, (3) the async questionnaire link (§5.1), (4) the synchronous-walkthrough date (end of Phase 3).
- **Output.** Stakeholders acknowledge receipt; each confirms *I will review*, *I will skim*, or *I will not review* (decline triggers a re-routing to an alternate per §3).

### 2.2 Phase 2 — Async per-section review (days 4–10)

- **Entry.** Stakeholders have received the bundle; walkthrough is scheduled.
- **Action.** Each stakeholder walks the bundle per the per-role scope (§3) using the 3-value register (§5.1). For each of ~30 review points they record *agree* · *agree-with-amendment* · *disagree* plus an optional note.
- **Output.** Aggregated async review — a table (one row per review point, one column per stakeholder) that the synchronous walkthrough uses as its input.
- **PM duty.** Deduplicate amendment proposals before the walkthrough; group disagreements thematically; pre-flag high-conflict items for extra agenda time.

### 2.3 Phase 3 — Synchronous walkthrough (day 11)

- **Entry.** Async review aggregated; agenda (§5.2) prepared.
- **Action.** 90-min structured walkthrough with the mandatory roles (optional roles attend when relevant). PM drives; a note-taker records amendments in real time to the register (§7). Ends with explicit go / no-go / conditional-go per section.
- **Output.** Amendment register populated; per-section verdicts recorded; follow-up items scheduled (if any).

### 2.4 Phase 4 — Amendment drafting (days 12–17)

- **Entry.** Walkthrough concluded; register populated.
- **Action.** PM drives upstream-document amendments: PD-2974 / PD-2975 / PD-2973 edited to v0.2 with a changelog entry per amendment. If amendments affect the PD-2965 bundle, those edits require a separate PD-2966-equivalent mini-round (rare — flagged as failure mode in §10).
- **Output.** PD-2974 v0.2 · PD-2975 v0.2 · PD-2973 v0.2 (as needed). Each amendment is traceable via changelog back to the register.

### 2.5 Phase 5 — Sign-off (day 18)

- **Entry.** Amendments drafted; PM has re-circulated the amended documents to the original stakeholders with a *final-read* note (48h review window).
- **Action.** Each mandatory stakeholder signs the memo (§8). Signatures are electronic (email acknowledgement or Jira comment on PD-2972) with explicit language *I sign off on the PD-2971 bundle at v0.2*.
- **Output.** Signed memo attached to PD-2972; PD-2972 transitions to *Done*; PD-2971 parent rolls up.

### 2.6 Phase summary (tabular)

| Phase | Duration | Owner | Input | Output |
|---|---|---|---|---|
| 1 Circulation | d1–d3 | PM | PD-2974 · PD-2975 · PD-2973 published | Stakeholder acknowledgements |
| 2 Async review | d4–d10 | Each stakeholder | Bundle · questionnaire | Aggregated review table |
| 3 Synchronous walkthrough | d11 | PM | Aggregated review | Amendment register · per-section verdicts |
| 4 Amendment drafting | d12–d17 | PM | Register | v0.2 of PD-2974 / PD-2975 / PD-2973 |
| 5 Sign-off | d18 | Stakeholders | v0.2 docs | Signed memo → PD-2971 parent roll-up |

Typical calendar duration: ~3 weeks from circulation to sign-off (adjust to team cadence).

---

## 3. Stakeholder register (7 mandatory + 3 advisory)

### 3.1 Mandatory roles

Each mandatory role must sign the memo (§8) for validation to close.

1. **Product lead** — owns the parent AC (*mobile app priorities reflect real-world user behavior*). Review scope: full bundle. Primary lens: does the ranking match our go-to-market story; does the map match our promised v1 scope; do the flows match the product narrative.
2. **Engineering tech lead (mobile)** — owns build feasibility. Review scope: PD-2975 feature map (§A) · PD-2973 infrastructure patterns (§6). Primary lens: are the features build-able as mapped; are the cross-cutting patterns correctly identified; are the v1/v1.x boundaries feasible.
3. **UX lead** — owns interaction integrity. Review scope: PD-2973 flows (full) · PD-2975 surface assignments. Primary lens: are the flows coherent; do entry triggers / error branches match user-observed behaviour; are cross-cutting patterns consistently applied.
4. **Clinical-ops advisor** — owns the health-domain boundary. Review scope: PD-2967-derived permanent exclusions as surfaced in PD-2975 §9.3 and PD-2973 error branches; P-10 Rx handling; P-13 emergency; P-09 provider flow. Primary lens: does the bundle respect the no-clinical-authoring boundary; does it support rather than supplant clinical judgement.
5. **Customer-support lead** — owns post-ship user help. Review scope: PD-2973 error branches; PD-2975 v1 scope roll-up; deferred features (v1.x) that might generate tickets. Primary lens: can the support team explain the product; are the error paths walk-through-able on a support call.
6. **Compliance advisor** — owns regulatory posture. Review scope: P-12 share flows; P-04 capture consent; P-13 emergency consent; audit ledger (PRV-04). Primary lens: does the bundle uphold consent contracts; is data-minimisation respected; are audit trails intact.
7. **PM (facilitator)** — owns the playbook execution. Not a signer but a required participant throughout.

### 3.2 Advisory / optional roles

Not required to sign; consulted when their domain overlaps a walkthrough item.

8. **Design system lead** — consulted if PD-2973 flows surface a net-new surface pattern not already in the system.
9. **Data / AI lead** — consulted for P-06 (AI-inbox) and FP-04 pattern; also for the AI confidence-threshold question in PD-2973 §7 item 9.
10. **Accessibility lead** — consulted for flow-level a11y implications (PD-2973 §9.4 acknowledges this is not exhaustive); primary a11y audit happens downstream in design-story reviews.

### 3.3 Absences + substitutes

- If a mandatory role cannot participate within the phase windows, PM designates a substitute with equivalent authority (e.g. deputy product lead · staff engineer for tech lead).
- Silent-approval (non-response to circulation) is **not** valid sign-off. Every mandatory signature must be explicit.
- A walkthrough cannot proceed if > 1 mandatory role is absent; reschedule.

### 3.4 End-user cohort (separate from stakeholder register)

End users are validated separately via §6 before the synchronous walkthrough (ideally during Phase 2 async review). Their feedback enters the walkthrough agenda as a consolidated observation set, not as individual signatures. No end user signs the sign-off memo.

---

## 4. Circulation bundle

### 4.1 Bundle contents + reading time

| # | Document | Role | Target reading time |
|---|---|---|---|
| 1 | PD-2974 Mobile Use-Case Prioritization | *Rank* artefact; scoring rubric; 14 ranked items | 45–60 min |
| 2 | PD-2975 Mobile Use-Case → Feature Map | *Map* artefact; 8-field schema; cross-cutting infrastructure; inversion table | 60–75 min |
| 3 | PD-2973 Mobile Use-Case Flows | *Detail* artefact; 14 flows; 8 cross-cutting patterns; pressure-test register | 75–90 min |
| 4 | This document (PD-2972) | Process playbook | 30–40 min |

Total reading time: **~3.5–4.5 hours** per mandatory stakeholder.

### 4.2 Reading order

1. **PD-2974 first** — the rubric sets the vocabulary (tier · rank · score) used by the other two documents.
2. **PD-2975 second** — the feature map cross-cites PD-2974 ranks and introduces the 8-field schema reused by PD-2973.
3. **PD-2973 third** — the flows cite both PD-2974 and PD-2975; reading them last gives the flow prose maximum context.
4. **PD-2972 alongside or after** — stakeholders check the playbook as they review, but the playbook itself is not a prerequisite to understanding the content.

### 4.3 Cover note template

```
Subject: PD-2971 Mobile Use-Case Bundle — Validation Round Opening

Team,

PD-2971 (Task 1.2 — Define Mobile Core Use Cases) has reached the
validate step. The content bundle is ready for review:

  1. PD-2974 — Prioritization (45–60 min)
  2. PD-2975 — Feature Map (60–75 min)
  3. PD-2973 — Flows (75–90 min)
  4. PD-2972 — This validation playbook (30–40 min)

Parent AC: mobile app priorities reflect real-world user behavior.

Your role in this round: see PD-2972 §3 for the per-role review
scope.

Next steps:
  - Acknowledge receipt by EOD Wednesday.
  - Complete the async questionnaire by EOD of next Friday.
  - Synchronous walkthrough — Thursday, 90 min, calendar invite
    follows.

Amendments captured at the walkthrough become PD-2974 / PD-2975 /
PD-2973 v0.2. Sign-off follows 48h after v0.2 re-circulation.

— PM
```

---

## 5. Review questionnaires

### 5.1 Async per-section questionnaire

Each review point takes a 3-value response:

- **Agree.** No changes requested.
- **Agree-with-amendment.** Accept but note a specific proposed change.
- **Disagree.** Reject the current artefact; explain why.

Reviewers optionally add a free-text note per point.

**Review points (~30) are grouped by source document:**

#### 5.1.a PD-2974 (ranking) review points — 10 items

1. Rubric dimensions (5) are the right dimensions for mobile priority scoring.
2. Weights (C×3 · F×2 · M×2 · B×2 · T×1) reflect the correct emphasis.
3. Score-band thresholds (T0 ≥ 40 · T1 30–39 · T2 20–29 · T3 < 20) are correctly calibrated.
4. Top-3 items (P-01 · P-04 · P-07) correctly occupy T0.
5. P-13 scope-decision override (T1 score, ships v1) is the correct call.
6. T1 items in the 30–39 band are ranked in the right order within the tier.
7. T2 items (P-05 · P-11) are correctly deferred to v1.x.
8. The 19-item PD-2968 catalogue crosswalk is complete and accurate.
9. Edge cases / contested items (PD-2974 §7) are correctly reasoned.
10. 10 open questions (PD-2974 Appendix C) capture the right risks.

#### 5.1.b PD-2975 (feature map) review points — 10 items

1. 8-field per-entry schema is the right granularity.
2. T0 feature assignments (P-01 · P-04 · P-07) correctly match the flows we want to ship.
3. T1 feature assignments match v1 scope expectations.
4. Cross-cutting infrastructure register (9 clusters) is complete.
5. PD-2969 surface inversion (22 mobile-in-scope surfaces) is correctly consumed.
6. 2 unmapped surfaces (FAM-03 · CON-03) — resolve: defer · add to priority list · correct-as-unmapped.
7. v1 scope roll-up (§9.1) is shippable.
8. v1.x defers (§9.2) are the right items to defer.
9. Permanent exclusions (§9.3) — P-10 interaction warnings · P-11 insurer integration — correctly cite PD-2967.
10. 10 open questions (PD-2975 Appendix C) capture the right risks.

#### 5.1.c PD-2973 (flows) review points — 10 items

1. 7-field per-flow schema is the right granularity.
2. T0 flow depth (P-01 · P-04 · P-07) is correctly authored.
3. T1 flow depth is consistent across the 9 ranked items.
4. T2 sketch-depth is appropriate for v1.x items (P-05 · P-11).
5. Error / edge branches capture the real-world failure modes.
6. Cross-cutting patterns (FP-01 through FP-08) are correctly identified.
7. Happy-path step citations to PD-2975 / PD-2969 are accurate.
8. Exit-state paragraphs correctly describe post-flow state.
9. 9 scope-boundary pressure-test items (§7) are the right items to flag.
10. 5 PD-2973-unique Appendix C items (method-level) capture the right risks.

### 5.2 Synchronous walkthrough agenda (90 min)

- **00:00–00:05.** PM opens; parent-AC restated; per-section verdicts defined (*go · conditional-go · no-go*); register process named.
- **00:05–00:25.** PD-2974 ranking walkthrough. Focus: async-disagree items; P-13 override; edge cases.
- **00:25–00:50.** PD-2975 map walkthrough. Focus: v1 scope boundary; unmapped surfaces (FAM-03 · CON-03); permanent exclusions; infrastructure register completeness.
- **00:50–01:15.** PD-2973 flows walkthrough. Focus: 9 pressure-test items; error-branch adequacy; cross-cutting pattern consistency.
- **01:15–01:25.** End-user cohort observations (from §6 sessions, consolidated by PM).
- **01:25–01:30.** Per-section verdicts recorded; amendment register finalised; follow-up items scheduled.

### 5.3 Optional follow-up session (60 min)

If the 90-min walkthrough does not converge on verdicts, a follow-up session is scheduled within 48h. Only unresolved items are re-walked; resolved items are not re-opened.

---

## 6. End-user cohort playbook

### 6.1 Cohort composition

- **Size.** 5–7 end users. Smaller than 5 risks idiosyncratic feedback; larger than 7 hits diminishing returns for a non-quantitative round.
- **Composition targets.**
  - 3–4 *primary personas* (account holders responsible for self + 1–2 dependants).
  - 1–2 *dependant-manager personas* (users whose primary intent is managing a child or elderly parent’s records).
  - 1 *power-user persona* (has a large existing archive; will pressure-test P-05 interim behaviour even though P-05 is v1.x).
- **Disqualifying criteria.**
  - Current Nexus employees · their spouses · immediate family.
  - Users who have been asked to validate in the past 90 days (prevents professionalisation).
- **Recruitment.** Standard user-research recruitment channel; recorded-consent protocol per the research-ops playbook.

### 6.2 Session format

- **Length.** 60 min per user.
- **Medium.** Paper-prototype or low-fidelity clickable prototype of the top-3 T0 flows (P-01 · P-04 · P-07). Not the production app. The goal is to validate flow shape, not visual design.
- **Facilitator.** UX lead or a dedicated researcher. PM observes, does not facilitate.
- **Structure.**
  - 5 min — introduction + consent + warm-up.
  - 15 min — P-01 sign-in / onboarding walkthrough with think-aloud.
  - 15 min — P-04 capture walkthrough.
  - 15 min — P-07 timeline walkthrough.
  - 10 min — free-form probing on things the user wishes were included.

### 6.3 Observation categories

Facilitator records observations against four categories:

1. **Flow coherence.** Does the user know what to do next without coaching? If coached, where and how much?
2. **Mental-model fit.** Does the user’s pre-existing mental model of *a health app* match what the flow shows? Where does it diverge?
3. **Error recovery.** When the user makes a mistake, does the flow’s error-branch / on-ramp (PD-2973 §3.1–3.3 error blocks) work? Or does the user abandon?
4. **Unprompted desires.** What does the user expect that is not in the bundle? (Feeds PD-2972 Appendix C as new open questions.)

### 6.4 Aggregation + reporting

- Facilitator writes a per-session summary within 24h of each session.
- UX lead aggregates into a single *end-user observation set* by end of Phase 2.
- PM presents the consolidated set during the synchronous walkthrough (§5.2, 01:15–01:25).

### 6.5 What end-user sessions cannot do

- Cannot validate T1 or T2 flows (out of scope for the 60-min format).
- Cannot validate non-flow artefacts (PD-2974 ranking; PD-2975 feature map). Stakeholders handle those.
- Cannot serve as product-direction authority. Observations feed stakeholder walkthroughs; stakeholders decide.

---

## 7. Amendment register template

The register is a table populated during the synchronous walkthrough. Each amendment has a stable ID (AMD-NNN).

| Field | Description |
|---|---|
| **AMD-ID** | AMD-001 · AMD-002 · … assigned in walkthrough order. |
| **Source** | Async questionnaire item ID · walkthrough discussion · end-user observation. |
| **Upstream doc** | PD-2974 · PD-2975 · PD-2973 · *or* cross-doc. |
| **Section** | Specific section / subsection / item being amended. |
| **Proposed change** | Concise statement (≤ 2 sentences). |
| **Rationale** | Why the change is necessary — maps to async / walkthrough reasoning. |
| **Verdict** | *Accepted* · *Rejected* · *Deferred to vNext*. |
| **Owner** | Person responsible for drafting the amendment in Phase 4. |
| **Status** | *Open* · *In-draft* · *Merged* · *Circulated* · *Signed*. |
| **Links** | Commits / PRs / Jira tickets that execute the amendment. |

### 7.1 Example row (illustrative — actual register is filled at the walkthrough)

```
AMD-003
Source: 5.1.b item 6 (unmapped surfaces FAM-03 · CON-03)
Upstream doc: PD-2974 + PD-2975
Section: PD-2974 §5.5 priority list; PD-2975 §7 inversion table
Proposed change: Add CON-03 (travel export) to the priority list
  as P-15 with tier T1.x; FAM-03 remains unmapped with an explicit
  "not-a-v1-priority" note.
Rationale: Clinical-ops advisor flagged travel-export as a
  continuity-tool pillar requirement; end-user cohort unprompted
  request (3 of 7).
Verdict: Accepted.
Owner: PM.
Status: Open.
Links: (pending).
```

### 7.2 Closing the register

- The register closes when every *Open* and *In-draft* row becomes *Merged* (amendment drafted into v0.2) or *Signed* (no-amendment verdicts that stakeholders still want on the record).
- *Rejected* and *Deferred* rows close immediately — they are kept in the register for traceability.
- A closed register is attached to the PD-2972 Jira ticket on close-out.

---

## 8. Sign-off memo template

The memo is a short, formal artefact. It is attached to PD-2972 before transitioning to *Done*.

```
MEMO — PD-2971 MOBILE USE-CASE BUNDLE — SIGN-OFF

Version: 0.2 (post-walkthrough amendments)
Date of sign-off: YYYY-MM-DD
Parent AC: mobile app priorities reflect real-world user behavior.

1. Artefacts signed off

  - PD-2974 v0.2 — Mobile Use-Case Prioritization
  - PD-2975 v0.2 — Mobile Use-Case → Feature Map
  - PD-2973 v0.2 — Mobile Use-Case Flows

  (v0.2 reflects amendments from AMD-001 … AMD-NNN.)

2. Amendment summary

  (Short list — 1 line per accepted amendment; full register
  attached.)

3. Deferred-to-vNext items

  (Short list — items flagged but not accepted for v0.2.)

4. Known open risks

  (Short list — items the walkthrough acknowledged but could not
  resolve; routed to separate work tracks.)

5. Signatures

  Product lead:                  ___________  (Name, date)
  Engineering tech lead:         ___________
  UX lead:                       ___________
  Clinical-ops advisor:          ___________
  Customer-support lead:         ___________
  Compliance advisor:            ___________
  PM (facilitator, non-signer):  ___________

  Electronic sign-off is valid (email acknowledgement or Jira
  comment on PD-2972 with explicit "I sign off on the PD-2971
  bundle at v0.2").

6. Effect of sign-off

  - PD-2972 transitions to Done.
  - PD-2971 parent story rolls up with a synthesis comment covering
    the rank → map → detail → validate journey.
  - Engineering refinement can cite PD-2975 v0.2 + PD-2973 v0.2
    directly in backlog tickets without further product-side
    gating.
  - Amendments after this sign-off require a new PD-2972-equivalent
    round (or a constrained PD-2971.1 patch round for minor
    corrections).

— PM
```

### 8.1 What sign-off does and does not commit

- **Commits.** Product intent: the PD-2971 bundle at v0.2 accurately describes what we are building for v1.
- **Does not commit.** A ship date · a team allocation · a budget · a specific engineering architecture · a committed v1.x roadmap.
- **Does not waive.** Downstream gates — accessibility audit · security review · legal review · QA sign-off · GTM sign-off — remain in force.

---

## 9. Failure modes + escalation

### 9.1 The walkthrough does not converge

- **Symptom.** > 3 review points end the walkthrough with *no-go* or unresolved *conditional-go*.
- **Escalation.** Schedule the Phase 3.5 follow-up (§5.3). If follow-up also fails, pause PD-2972 and route the unresolved items to product-strategy review (one level above the walkthrough cohort).

### 9.2 A mandatory stakeholder cannot attend within the phase windows

- **Symptom.** Role has not acknowledged receipt by end of Phase 1 · has not submitted async review by end of Phase 2 · cannot attend the walkthrough.
- **Escalation.** PM designates a substitute with equivalent authority. If no substitute is available, slip the phase by the smaller of (5 business days · 1 sprint).

### 9.3 Amendments require PD-2965 bundle edits

- **Symptom.** Walkthrough surfaces a PD-2970 / PD-2968 / PD-2967 / PD-2969 issue (not just PD-2971).
- **Escalation.** Open a narrowly-scoped PD-2966-equivalent mini-round for the affected PD-2965 document(s). This blocks PD-2972 sign-off until the mini-round closes. Rare; expected < 1 per bundle.

### 9.4 End-user cohort strongly disagrees with stakeholder cohort

- **Symptom.** End users unprompted-request something that the stakeholder walkthrough rejected as out-of-scope.
- **Escalation.** Two rules: (1) end-user observations never override stakeholder sign-off (playbook constraint); (2) but a pattern of disagreement in > 3 of 7 users warrants a stakeholder-cohort re-convene to revisit. Flagged in the sign-off memo §4 *known open risks* if it is not fully resolved.

### 9.5 Compliance advisor issues a red flag

- **Symptom.** Compliance lens identifies a regulatory issue with P-12 share · P-13 emergency · P-04 capture consent · PRV-04 audit ledger.
- **Escalation.** Immediate halt to sign-off. Compliance drafts the specific remediation; PM amends upstream docs; a short-form re-circulation (48h) with compliance as the only re-signer before PD-2972 resumes. No other lens can override a compliance red-flag.

### 9.6 Tech-lead declares a feature infeasible as mapped

- **Symptom.** Engineering review of PD-2975 identifies a feature that cannot be built as named within v1 capacity or with available platform APIs.
- **Escalation.** Infeasibility is either (a) a v1-to-v1.x re-scope amendment (common), (b) a *drop* amendment (rare), or (c) a request for architectural review (exceptional). PM drives via the amendment register; the PD-2975 v0.2 reflects the resolution.

---

## 10. Acceptance alignment

### 10.1 Contribution to parent AC

PD-2971 AC: *“mobile app priorities reflect real-world user behavior.”*

This document contributes:

1. **Closes the loop.** PD-2974 is a claim about priority; PD-2975 is a claim about features; PD-2973 is a claim about flows. PD-2972 is where those claims meet stakeholders and end users. Without it, the bundle is a proposal, not a ratified plan.
2. **Makes the priority-to-behaviour link testable.** §5.1 review points force stakeholders to say *yes, these priorities match* or *no, here is what is missing*. §6 end-user cohort does the same from the user side.
3. **Produces a traceable amendment trail.** Every change between v0.1 and v0.2 is cited in the register; the parent roll-up synthesis can cite specific amendments rather than hand-waving.
4. **Unlocks downstream execution.** Once signed, PD-2975 v0.2 features and PD-2973 v0.2 flows become citable in engineering refinement without further product-side gating.

### 10.2 Self-acceptance gate

1. 5-phase workflow defined with clear entry / action / output per phase (§2). ✓
2. Stakeholder register with 7 mandatory + 3 advisory roles and per-role review scope (§3). ✓
3. Circulation bundle specified with reading-time budgets and order (§4). ✓
4. Async questionnaire covers all three documents with ~10 review points each (~30 total) (§5.1). ✓
5. Synchronous-walkthrough agenda specified to 5-min granularity for a 90-min session (§5.2). ✓
6. End-user cohort playbook defines size · composition · session format · observation categories (§6). ✓
7. Amendment register template with all traceability fields (§7). ✓
8. Sign-off memo template with explicit *commits / does not commit / does not waive* clauses (§8). ✓
9. Failure-mode + escalation map with ≥ 5 named failure modes (§9). ✓ (6 failure modes.)
10. Tone-gate: curly apostrophes only · no 2nd-person user-voice · no hype / emoji / competitor names · present-active register. ✓

---

## 11. Known limitations

1. **Calendar durations are typical, not binding.** Phase 1–5 cover ~3 weeks; actual duration depends on stakeholder availability.
2. **Paper-prototype posture for end-user sessions is intentionally low-fidelity.** A high-fidelity prototype would pollute flow-shape feedback with visual-design feedback. Tradeoff accepted.
3. **End-user cohort of 5–7 is intentionally qualitative.** Not powered for statistical significance. For statistical validation, a separate quantitative round (≥ 50 users) would be needed — out of scope for PD-2972.
4. **T1 / T2 flows are not end-user-tested.** §6 restricts end-user testing to T0. T1 flows are stakeholder-reviewed only at this round; T1 end-user testing happens when specific T1 features enter implementation.
5. **Cross-device + cross-browser QA is not part of this playbook.** Those gates live in per-surface QA plans (e.g. the PD-915 cross-device test) after implementation.
6. **Async questionnaire is 3-value only.** No 5-point scale or ranked preference. Tradeoff for conciseness; richer scales invite indecision.
7. **Electronic sign-off is acceptable but not forensic.** For regulator-bound sign-off (rare), the compliance advisor may require a wet signature or a notarised equivalent; out of scope for the default playbook.
8. **Amendment register is flat, not versioned per amendment.** Each amendment has one *Verdict* and one *Status*; nested amendment-of-an-amendment is not modelled. If it happens (rare), PM opens a new AMD-ID with a *supersedes AMD-NNN* note.
9. **Failure-mode 9.3 (PD-2965 mini-round) adds significant time.** Expected to happen < once per bundle but is a load-bearing escape valve.
10. **The playbook assumes a single bundle.** If PD-2971 later spawns a PD-2971.1 patch round (e.g. a single-feature amendment after launch), a constrained version of this playbook applies; authoring a dedicated *patch-round* variant is deferred.

---

## 12. Handoff

### 12.1 When PD-2972 closes

- This document at `docs/product/mobile/pd-2972-mobile-use-case-validation.md`, v0.1.
- The playbook has been executed (in practice, the team runs the 5 phases once the validation round is calendared).
- Amendment register attached to PD-2972 Jira ticket.
- Sign-off memo (§8) attached to PD-2972 Jira ticket with all mandatory signatures.
- PD-2972 transitions to *Done*.

### 12.2 PD-2971 parent roll-up (immediately after)

Once PD-2972 is *Done*, PD-2971 parent rolls up with a synthesis comment covering the full *rank → map → detail → validate* journey:

- PD-2974 *rank* — 14 priority items with score-band rubric.
- PD-2975 *map* — ~84 features + 9 infrastructure clusters.
- PD-2973 *detail* — 14 flows + 8 cross-cutting patterns.
- PD-2972 *validate* — amendments applied, bundle ratified at v0.2.

PD-2971 transitions to *Done*. Structural precedent: PD-2965 parent roll-up (which followed PD-2966 close).

### 12.3 What downstream work consumes

- **Engineering backlog refinement.** Cites PD-2975 v0.2 feature names and PD-2973 v0.2 flow references directly in tickets.
- **Design-story authoring.** Uses PD-2973 v0.2 as the flow spec for each per-surface design story.
- **Customer-support runbook.** Uses PD-2973 v0.2 error branches as the call-center script seed.
- **GTM content.** Product lead uses PD-2970 positioning + PD-2974 ranking as the narrative spine for launch content.

### 12.4 When this playbook gets re-run

- Every major mobile revision (v2, v3 …) — run a new PD-2972-equivalent.
- Never for minor per-feature amendments; those use lightweight per-feature review, not this playbook.
- If the identity bundle (PD-2965) is re-validated (PD-2966 re-run), PD-2972 should be re-run immediately after to check for downstream impact.

---

## 13. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2972 | 2026-04-22 | Initial validation playbook for the PD-2971 bundle. 5-phase workflow (§2) with tabular phase summary. Stakeholder register with 7 mandatory + 3 advisory roles (§3). Circulation bundle with reading-time budgets and order (§4), cover-note template. 3-value async questionnaire covering ~30 review points across the three documents (§5.1); 90-min synchronous-walkthrough agenda (§5.2); optional 60-min follow-up (§5.3). End-user cohort playbook (§6) with 5–7 user size, paper-prototype posture, top-3 T0 flows focus, four observation categories. Amendment register template with 10 fields (§7) + illustrative row. Sign-off memo template with commits / does-not-commit / does-not-waive clauses (§8). Failure-mode + escalation map with 6 named modes (§9). Acceptance alignment (§10) and 10-item self-gate (§10.2, all ✓). 10 known limitations (§11). Handoff specification for PD-2971 parent roll-up (§12). Structural precedent: PD-2966 (PD-2965 bundle validation playbook). Tone-gate swept (curly apostrophes only; no banned characters). |
