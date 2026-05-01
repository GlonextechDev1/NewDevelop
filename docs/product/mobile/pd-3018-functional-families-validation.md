# PD-3018 — Functional Families Validation Playbook

> **Parent story:** [PD-3017 — Task 2.1 — Group the App into Functional Families](https://glonextech.atlassian.net/browse/PD-3017)
> **Subtask:** [PD-3018 — Validate Functional Family Groupings with Stakeholders](https://glonextech.atlassian.net/browse/PD-3018)
>
> **Role of this document.** PD-3018 ratifies the functional-families doctrine into a v0.2 release-gate via a formal, asynchronous-first stakeholder validation. It is the ratification layer for PD-3020 (register + architecture diagram) and PD-3019 (cross-family navigation). On sign-off it triggers the cascade that adds FG-HOME / FG-INSURANCE / FG-NOTIF to PD-2994, annotates PD-2991 flows with family traversals, and cross-links XNV anti-patterns into PD-3005 / PD-3004.
>
> **Upstream anchors.**
> - **PD-3020** — 10 families + 9-field schema + architecture diagram + 6 DGs (DG-F1..F6).
> - **PD-3019** — 8 navigation mechanisms + 8 cross-family traversals + 14 XNV anti-patterns + 7 DGs (DG-N1..N7).
> - **PD-2984 / PD-2993 / PD-2995** — hard gates (permissions, visibility, enforcement).
> - **PD-2999 / PD-3005** — UX + trust principles doctrine.
> - **PD-2994 / PD-2991 / PD-2988 / PD-2983** — UI architecture, flows, intents, roles.
>
> **Precedent playbooks.** PD-3007 (trust principles validation), PD-3001 (UX principles validation), PD-2996 (role visibility validation). This document inherits their 5-phase workflow shape, async-first protocol, and sign-off memo format.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **5-phase validation workflow** with a ~8-day cadence, mapping to task and calendar deadlines.
2. A **stakeholder register** identifying 7 mandatory signers + 2 advisory reviewers with scope, responsibility, and authority.
3. A **5-artefact circulation bundle** defining exactly what reviewers receive and in what order.
4. An **async questionnaire** covering all 13 inherited DGs (DG-F1..F6 from PD-3020 + DG-N1..N7 from PD-3019) + 4 cross-cutting questions.
5. A **sync workshop agenda** (90 minutes) for synchronous resolution of disputed DGs + final consensus.
6. An **explicit end-user cohort skip** with rationale and compensating controls for later usability validation.
7. **Amendment register schema + sign-off memo template**.
8. **Failure-mode register** with 5 failure modes and mitigations.
9. **Post-sign-off cascade checklist** with 15 downstream steps.
10. **Known limitations**, **self-acceptance gate**, **handoff**, **changelog**.

### 1.2 What this document is NOT

- **Not a user-research plan.** Card-sort + tree-test + task-based usability testing belong to per-FG validation (PD-2994 downstream), not to doctrinal ratification.
- **Not a content approval process.** Microcopy + voice + tone are governed by content-design cadence.
- **Not a redesign session.** Workshop is for DG resolution, not open-canvas redesign.
- **Not a gating document for engineering work.** Pre-ratification engineering is permitted on feature-family boundaries that are stable (e.g. FF-02 Family Vault, FF-03 Records); cross-family handoffs should wait for PD-3018 sign-off.
- **Not a quarterly review.** Ongoing refinement is PD-3017 refinement-protocol territory (not yet authored).

### 1.3 Audience

- **Primary.** 7 mandatory signers listed in §4 and the 2 advisory reviewers.
- **Primary.** PD-3017 parent maintainer (this doc triggers parent rollup on sign-off).
- **Secondary.** PD-2994 / PD-2991 / PD-2988 authors (cascade targets).
- **Tertiary.** Future authors of similar ratification playbooks; onboarding.

### 1.4 How to read this document

- **Running the validation.** §§3–9 in sequence (phases → stakeholders → bundle → questionnaire → workshop → skip → amendment + memo).
- **Preparing as a stakeholder.** §§4 (your role), §5 (what you’ll receive), §6 (what you’ll answer async), §7 (what to expect in workshop).
- **Post-ratification.** §11 cascade checklist.

### 1.5 Conventions inherited

- **Tone-gate.** Sentence case, present-active, curly apostrophes, em-dashes.
- **Async-first.** ≥ 70 % of validation load is asynchronous. Sync is reserved for DG conflicts + final sign-off.
- **Consensus standard.** Unanimous among the 7 mandatory signers. Single veto blocks ratification and triggers amendment cycle.

---

## 2. Anchoring — why this validation + why now

### 2.1 Why validate now

- **Doctrinal maturity.** PD-3020 + PD-3019 form a coherent, internally consistent doctrinal bundle. The open questions (13 DGs) are well-defined; they are decisions, not research.
- **Downstream unblocking.** PD-2994 v0.2 (add 3 FGs), PD-2991 family-traversal annotations, PD-3004 / PD-3005 XNV cross-links, and PD-2978 ticket-template updates all depend on this ratification. Delay is bottleneck.
- **Pre-release window.** Validating doctrine before surface work begins prevents costly re-architecture later.

### 2.2 Why async-first

- **Distributed stakeholders.** Clinical Advisor, Privacy / Compliance Lead, Accessibility Lead may not be available on a single calendar day.
- **Depth of read required.** PD-3020 (~620 lines) + PD-3019 (~570 lines) warrant considered read; not a sync-meeting decision.
- **DG clarity.** Most DGs have a default + 2 alternates authored. Async questionnaire extracts position cleanly.
- **Precedent.** PD-3007 + PD-3001 + PD-2996 used this model with documented success.

### 2.3 Why 7 mandatory signers

- Mobile Product Lead: ownership of mobile doctrine.
- Design Lead: navigation patterns + affordance discipline (§8 of PD-3019).
- Mobile Engineering Lead: deep-link resolution + back-stack implementation (§6 of PD-3019).
- QA Lead: test charter based on 14-entry XNV anti-pattern register (§10 of PD-3019).
- Accessibility Lead: focus-order + announcement rules on family transition.
- Clinical Advisor: medical-artefact traversals (XF-01, XF-02, XF-05, XF-08 in PD-3019 §5; FF-03 / FF-05 / FF-07 in PD-3020 §4).
- Privacy / Compliance Lead: audit + revocation + emergency traversals (XF-03, XF-04, XF-07, XF-08); FF-04 / FF-06 / FF-10 scope implications.

### 2.4 Why end-user cohort is skipped

- The content is doctrinal, not UX artefact. Users cannot meaningfully vote on *should FF-08 be a primary tab*; they can only validate the result via per-FG testing.
- Compensating controls: §8 details the card-sort + tree-test + task-based usability plan scheduled per-FG in PD-2994 downstream.

---

## 3. Five-phase workflow

### 3.1 Cadence overview

- **Total duration.** ~8 working days (target).
- **Hard deadline.** 10 working days (escalation trigger).
- **Phase-by-phase async / sync split.** Async: P-01, P-02, P-04, P-05 (~6 days). Sync: P-03 (90 minutes single workshop).

### 3.2 P-01 — Preparation + circulation (day 0)

- **Owner.** PD-3018 author.
- **Outputs.** Circulation email + 5-artefact bundle (per §5) delivered to stakeholders.
- **Acceptance.** All 7 mandatory + 2 advisory reviewers acknowledge receipt.
- **Duration.** 0.5 day.

### 3.3 P-02 — Async review + questionnaire (days 1–4)

- **Owner.** Stakeholders (self-serve).
- **Outputs.** Completed questionnaire (§6) per stakeholder.
- **Acceptance.** All 7 mandatory questionnaires returned by end of day 4.
- **Follow-up cadence.** Author sends daily digest on day 2 + day 3 of outstanding responses + questions raised.
- **Duration.** 4 days.

### 3.4 P-03 — Sync workshop (day 5)

- **Owner.** PD-3018 author (facilitator) + Design Lead (co-facilitator).
- **Outputs.** Decisions on all DGs where async consensus failed + on cross-cutting questions.
- **Acceptance.** All 13 DGs marked as *ratified*, *amended*, or *deferred*.
- **Duration.** 90 minutes (hard stop at 105 minutes).

### 3.5 P-04 — Amendments + revised doctrine (days 6–7)

- **Owner.** PD-3020 + PD-3019 authors.
- **Outputs.** v0.2 of PD-3020 + v0.2 of PD-3019 reflecting all ratified amendments.
- **Acceptance.** Amendment register (§9) populated; each row cross-linked to DG ID + workshop decision.
- **Duration.** 2 days.

### 3.6 P-05 — Sign-off + cascade kickoff (day 8)

- **Owner.** PD-3018 author.
- **Outputs.** Sign-off memo (§9) signed by all 7 mandatory signers. Cascade checklist (§11) kicked off.
- **Acceptance.** All 7 signatures captured; PD-3017 parent transitioned to *Done*; cascade owners notified.
- **Duration.** 1 day.

### 3.7 Escalation

- **Trigger.** Day 4 — < 7 questionnaires returned. Day 6 — sync workshop failed to resolve ≥ 1 DG. Day 10 — any delay beyond the hard deadline.
- **Escalation path.** Mobile Product Lead → Head of Product (out-of-band).

---

## 4. Stakeholder register

### 4.1 Mandatory signers (7)

| # | Role | Responsibility | Veto scope |
|---|---|---|---|
| S-01 | Mobile Product Lead | Overall doctrine coherence; PD-3020 + PD-3019 own-ability; cascade kickoff. | All DGs. |
| S-02 | Design Lead | Navigation patterns (§3, §8 of PD-3019); FG-to-FF mappings (§6 of PD-3020); breadcrumb + affordance rules. | DG-F3, F6, N2, N4, N7. |
| S-03 | Mobile Engineering Lead | Deep-link resolution + back-stack behaviour (§6 of PD-3019); cross-family modal + handoff implementability. | DG-N1, N5, N6. |
| S-04 | QA Lead | Test charter implied by XNV-01..XNV-14 (§10 of PD-3019); per-family test coverage. | DG-N5. |
| S-05 | Accessibility Lead | Focus-order + screen-reader behaviour on family transition; breadcrumb + back-stack a11y. | DG-N7. |
| S-06 | Clinical Advisor | Medical-artefact handling across FF-03 / FF-05 / FF-07; cross-family traversals carrying clinical content (XF-01, XF-02, XF-05, XF-08); clinical-safety of revocation + expiry. | DG-F1 (re FF-05 Prescriptions + FF-07 Providers split), F6 (re clinical-naming), N3 (re emergency bundle setup path), XNV-12 (audit leak), XNV-09 (dead deep-link on clinical artefacts). |
| S-07 | Privacy / Compliance Lead | Audit + revocation + emergency traversals (XF-03, XF-04, XF-07, XF-08); scope-redaction enforcement; deep-link privacy. | DG-F1 (re FF-04 / FF-06 / FF-10 scope), N6 (ambiguous-shell deep-link privacy), XNV-10 (revocation race), XNV-12 (audit leak). |

### 4.2 Advisory reviewers (2, non-veto)

| # | Role | Consultation scope |
|---|---|---|
| A-01 | PD-2994 author | FG-cascade impact (add FG-HOME / FG-INSURANCE / FG-NOTIF); FG-to-FF mapping coherence. |
| A-02 | PD-2988 author | Intent-coverage completeness; cross-family intent enumeration. |

### 4.3 Why Clinical Advisor is mandatory (elevated from advisory)

- FF-03, FF-05, FF-07 all host medical artefacts.
- XF-01, XF-02, XF-05, XF-08 traversals carry clinical content across family boundaries.
- Doctrinal error here has safety consequences. The Clinical Advisor’s veto right on DG-F1 (re FF-05 / FF-07 splits) and XNV-12 (audit leak) is explicit.

### 4.4 Why Privacy / Compliance is mandatory

- FF-04 (shares), FF-06 (insurance), FF-10 (emergency) each host privacy-sensitive content.
- XNV-09 (dead deep-link on revoked content), XNV-10 (revocation race), XNV-12 (audit leak) are all compliance-adjacent failure modes.
- Deep-link resolution (§6 of PD-3019) is a compliance surface.

### 4.5 Stakeholder conflict resolution

- **Async disagreement.** Author records all positions in daily digest (day 2 + day 3 of P-02). Unresolved items roll into sync workshop.
- **Sync workshop unresolved.** Escalate to Head of Product.
- **Veto used.** Single veto triggers amendment cycle (author proposes alternative, re-circulates to vetoing stakeholder + S-01 + author of affected doc).

---

## 5. Five-artefact circulation bundle

Stakeholders receive the following, in this order, on day 0:

### 5.1 Artefact 1 — Cover memo

- 1-page. Explains purpose, mandatory vs advisory roles, phase timeline, response deadline (day 4), workshop calendar invite (day 5).

### 5.2 Artefact 2 — PD-3020 register + architecture diagram

- Full document: `docs/product/mobile/pd-3020-functional-families-register.md`.
- Reviewer note: focus on §§4 (the 10 families), §5 (rationale), §8 (diagram), §12 (DGs F1..F6).

### 5.3 Artefact 3 — PD-3019 cross-family navigation

- Full document: `docs/product/mobile/pd-3019-cross-family-navigation.md`.
- Reviewer note: focus on §§5 (traversal specs), §7 (preservation contract), §10 (XNV register), §13 (DGs N1..N7).

### 5.4 Artefact 4 — DG summary + questionnaire

- Extracted summary (~2 pages): each DG with ID, question, default, alternates, affected stakeholders.
- Questionnaire format per §6.

### 5.5 Artefact 5 — Workshop agenda + joining info

- Agenda per §7; calendar invite for day 5; dial-in / room info.

---

## 6. Async questionnaire

### 6.1 Per-DG question structure

For each of DG-F1..F6 and DG-N1..N7, stakeholders answer:

1. Do you endorse the default? (yes / no / abstain)
2. If no, which alternate do you prefer, or do you propose something else?
3. Rationale (free text, ≥ 1 sentence).
4. Is there a hard blocker (veto)? (yes / no)

### 6.2 Cross-cutting question 1 — Mental-model naming adequacy

- Are the 10 family names in PD-3020 §4 accurate user-language?
- If not, propose replacements for specific FFs.

### 6.3 Cross-cutting question 2 — Cascade readiness

- Are the 7 downstream cascades (PD-2994, PD-2991, PD-3004, PD-3005, PD-2978, PD-3020 v0.2, PD-3019 v0.2) correctly scoped?
- Are any owners unassigned or unreasonable?

### 6.4 Cross-cutting question 3 — Clinical-safety coverage

- Are FF-03, FF-05, FF-07 clinical-artefact paths adequately protected by XNV-09 and XNV-12 mitigations?
- Any additional clinical anti-patterns we are missing?

### 6.5 Cross-cutting question 4 — Accessibility coverage

- Are focus-order + announcement-on-transition rules implicit in §7 PD-3019 adequate?
- What must be explicit before v0.2 for a11y compliance?

### 6.6 Submission

- Single web-form or shared doc per stakeholder.
- Response deadline: end of day 4.

---

## 7. Sync workshop agenda (90 minutes)

### 7.1 Participants

- 7 mandatory signers + 2 advisory + PD-3018 author (facilitator) + Design Lead (co-facilitator).

### 7.2 Agenda

| Block | Duration | Content |
|---|---|---|
| B-01 Async recap | 10 min | Facilitator summarises response rate, alignment heatmap, DG status (unanimous / majority / disputed). |
| B-02 Disputed DGs | 45 min | Walk through disputed DGs in priority order (clinical-safety, privacy, engineering feasibility, design cohesion). Aim for 5–7 decisions in this block. |
| B-03 Cross-cutting questions | 15 min | Naming adequacy, cascade readiness, clinical / a11y coverage. |
| B-04 Amendment scope | 10 min | Authors confirm amendment volume; rough sizing for P-04 (days 6–7). |
| B-05 Sign-off path | 10 min | Each signer confirms readiness to sign conditional on amendment fidelity. |

### 7.3 Decision output

- Each DG ends with one of: *ratified as default*, *ratified with alternate A / B*, *amended to X*, *deferred to v0.3*.
- All decisions captured in amendment register (§9).

### 7.4 Workshop norms

- Camera-on for decision blocks.
- Single-speaker rule; facilitator moderates.
- No new DGs introduced; new concerns → *deferred to v0.3* with ticket created at the end.

---

## 8. Explicit end-user cohort skip + compensating controls

### 8.1 Why end-user cohort is not invoked here

- The decision being ratified is *doctrinal* — what architecture grouping best maps to user mental models *in principle*. This is an expert-domain decision (design + product + research + clinical).
- End-users are not equipped to vote on DG-level trade-offs (e.g. FF-08 tab vs bell).
- Validation with users is a per-FG UX concern downstream (surface, affordance, labelling, interaction pattern).

### 8.2 Compensating controls

- **Card-sort.** Scheduled pre-PD-2994 v0.2 with 8–12 representative SH-CF users covering CF-01..CF-04 role mix. Aim: confirm the 10-family grouping matches user categorisation (≥ 70 % alignment target).
- **Tree-test.** Scheduled post-PD-2994 v0.2 with 12–16 users per shell (SH-CF primary; lighter SH-PL sample). Aim: validate navigation reachability (≥ 85 % task-success target on the 7 cross-family intents from PD-3020 §7).
- **Task-based usability testing.** Per-FG during surface-design phase. Aim: validate traversal patterns from PD-3019 §5 (4 worked examples are first candidates for task scripts).
- **Field telemetry post-launch.** XNV-05 back-stack-drop, XNV-14 unnecessary-re-auth, XNV-08 deep-link-profile-skip all instrumented from v1 release.

### 8.3 Responsibility for compensating controls

- Research Lead (if role exists) or Design Lead proxy schedules card-sort + tree-test.
- Per-FG task-based testing: design owner of each FG.
- Telemetry instrumentation: Mobile Engineering Lead + QA Lead.

---

## 9. Amendment register + sign-off memo templates

### 9.1 Amendment register schema

Tracked inline in PD-3018 §13 (Changelog / Amendment register) on workshop close:

| Column | Description |
|---|---|
| AM-ID | `AM-NN` per amendment. |
| DG / XCC ID | DG-F1..F6, DG-N1..N7, or XCC-1..XCC-4 (cross-cutting). |
| Decision | Ratified default / ratified alternate A / ratified alternate B / amended / deferred. |
| Amendment summary | One sentence describing the change to PD-3020 and / or PD-3019. |
| Target version | PD-3020 v0.2 / PD-3019 v0.2 / deferred. |
| Section(s) updated | Explicit section reference(s). |
| Owner | Author of the target doc. |
| Status | Pending / in review / committed. |

### 9.2 Sign-off memo template

A 1-page memo circulated on day 8:

- **Title:** PD-3018 — Functional Families Doctrine Sign-off (v0.2).
- **Date.** Day 8 (target).
- **Scope ratified.** PD-3020 v0.2 + PD-3019 v0.2 inclusive of amendments listed below.
- **Amendment summary.** Table of AM-01..AM-NN.
- **Signers.** 7 mandatory with date of sign-off per signer.
- **Advisory acknowledgement.** 2 advisory reviewers note any residual advisory concerns.
- **Cascade kickoff.** Reference to §11 cascade checklist; owner + target date per cascade.
- **Deferred items.** List of DGs / XCCs deferred to v0.3 with rationale + owner.
- **Escalations.** Any escalation events during P-02 / P-03 / P-04.

### 9.3 Signature mechanics

- Electronic (e-signature or acknowledged comment on the memo ticket — use consistent mechanism).
- Signature implies: (a) read + understood the doctrine, (b) endorse all amendments as written, (c) no outstanding veto.
- Single missing signature blocks cascade kickoff.

---

## 10. Failure-mode register

### 10.1 F-01 — Stakeholder non-response

- **Trigger.** A mandatory signer fails to respond to the async questionnaire by day 4.
- **Impact.** P-03 workshop unable to proceed with confidence.
- **Mitigation.** Day 3 digest flags risk; day 4 escalation email; if still non-responsive, Mobile Product Lead escalates to their manager out-of-band. Last resort: reschedule P-03 to day 7 (absorbs 2-day slip).

### 10.2 F-02 — Clinical Advisor or Privacy / Compliance veto

- **Trigger.** Clinical Advisor or Privacy / Compliance Lead vetoes ≥ 1 DG that is load-bearing (e.g. DG-F1, XNV-12, XNV-10).
- **Impact.** Ratification cannot complete as-is.
- **Mitigation.** Author proposes alternate within 2 days; re-circulates to the vetoing stakeholder + S-01 + cross-doc author. If resolved, ratification proceeds; if not, *defer* to v0.3 and unblock the non-affected portion.

### 10.3 F-03 — Unanimous alternate-preference (default overturned)

- **Trigger.** A DG where ≥ 5 stakeholders prefer an alternate over the authored default.
- **Impact.** Significant amendment in P-04; may extend by 1 day.
- **Mitigation.** Author amends; re-circulates only the affected section for 24-hour review window before sign-off.

### 10.4 F-04 — New DG emerges during workshop

- **Trigger.** Workshop identifies a concern not in the authored DG list.
- **Impact.** Cannot be ratified as-is; must be scoped.
- **Mitigation.** Capture as *deferred to v0.3* with a new DG ID (e.g. DG-F7, DG-N8). Create a ticket under PD-3017-follow-up or future refinement cycle. Do not block sign-off of the other 13 DGs.

### 10.5 F-05 — Cascade owner unavailable

- **Trigger.** Sign-off approved but ≥ 1 cascade owner (e.g. PD-2994 author) is unavailable for ≥ 5 days.
- **Impact.** Downstream work stalled; other cascades may proceed independently.
- **Mitigation.** Mobile Product Lead reassigns or defers individual cascades; §11 is a checklist with per-cascade owner + ETA, not a single bottleneck.

---

## 11. Post-sign-off cascade checklist (15 steps)

Activated on memo signature (day 8). Target completion: 10 working days post-sign-off.

| # | Step | Owner | Target | Source |
|---|---|---|---|---|
| C-01 | Publish PD-3020 v0.2 with amendments. | PD-3020 author | Day +1 | AM register |
| C-02 | Publish PD-3019 v0.2 with amendments. | PD-3019 author | Day +1 | AM register |
| C-03 | File cascade ticket to PD-2994 for FG-HOME, FG-INSURANCE, FG-NOTIF addition. | PD-2994 author | Day +2 | PD-3020 CF-01 |
| C-04 | Update PD-2994 v0.2: per-FG table to add FF-ID column. | PD-2994 author | Day +5 | PD-3020 CF-06 |
| C-05 | Annotate PD-2991 flows with family-traversal path + mechanism chain. | PD-2991 author | Day +7 | PD-3019 CN-02 |
| C-06 | Update PD-3004 design-review checklist with breadcrumb + back-stack gate. | PD-3004 author | Day +5 | PD-3019 CN-07 |
| C-07 | Cross-link XNV-01..XNV-14 in PD-3005 trust anti-pattern map. | PD-3005 author | Day +5 | PD-3019 CN-06 |
| C-08 | Update PD-2978 ticket template to include *target FF* field + *cross-family traversal* checklist. | PD-2978 author | Day +4 | PD-3020 CF-07, PD-3019 CN-05 |
| C-09 | Notify PD-2988 author of intent-coverage confirmation; flag any emerging intents. | PD-2988 author | Day +3 | PD-3020 CF-04 |
| C-10 | File QA test charter from XNV-01..XNV-14 + XF-01..XF-08. | QA Lead | Day +7 | PD-3019 §10, §5 |
| C-11 | Schedule card-sort usability session pre-PD-2994 v0.2. | Research / Design Lead proxy | Day +10 | §8.2 |
| C-12 | Instrument telemetry for XNV-05, XNV-08, XNV-14. | Mobile Engineering Lead | Day +10 | §8.2 |
| C-13 | Author accessibility appendix (focus-order + announcements) for PD-3019 v0.3. | Accessibility Lead + PD-3019 author | Day +10 | §6.5, §14.4 |
| C-14 | File PD-3017-follow-up ticket(s) for any deferred DGs. | PD-3018 author | Day +2 | §10.4 |
| C-15 | Roll up PD-3017 parent to *Done* + post roll-up comment on Jira. | PD-3018 author | Day +1 | §11 |

---

## 12. Known limitations

1. **Single ratification cycle.** v0.2 is a single-pass ratification; future evolution uses a refinement protocol (not yet authored — candidate future ticket mirroring PD-3006 pattern).
2. **No dedicated end-user input in v0.2.** Compensating controls (§8.2) scheduled but independent of this playbook.
3. **Workshop is hard-capped at 90 minutes.** Complex DG debates may be truncated; amendment cycle absorbs residual.
4. **Advisory reviewers have no veto.** Intentional: A-01 and A-02 surface concerns, not block ratification. If PD-2994 or PD-2988 concerns rise to veto-level, Mobile Product Lead can elevate them.
5. **Cross-shell deep-link (DG-N6) likely deferred.** Reject-until-v2 is the authored default; ratification may push DG-N6 resolution out entirely.
6. **No pre-authored cascade refinement protocol.** Unlike PD-3003 (trust) where PD-3006 refinement exists, PD-3017 does not yet have a counterpart. Should be authored as follow-up if steady-state governance is required.
7. **Telemetry instrumentation assumed capable.** If telemetry platform cannot capture XNV-05 / XNV-08 / XNV-14 at mobile edge, §8.2 compensating control weakens.
8. **No budget for independent usability vendor.** Compensating controls assume in-house moderators.

---

## 13. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring — why validate now + why async + why 7 signers + why end-user skip (§2). ✓
3. 5-phase workflow with per-phase owner + output + acceptance + duration (§3). ✓
4. Stakeholder register: 7 mandatory + 2 advisory, with veto scope per signer; Clinical Advisor elevated with rationale (§4). ✓
5. 5-artefact circulation bundle (§5). ✓
6. Async questionnaire covering all 13 DGs + 4 cross-cutting questions (§6). ✓
7. 90-minute sync workshop agenda with 5 blocks (§7). ✓
8. Explicit end-user cohort skip + 4 compensating controls (§8). ✓
9. Amendment register schema + sign-off memo template (§9). ✓
10. Failure-mode register with 5 failure modes + mitigations (§10). ✓
11. 15-step post-sign-off cascade checklist with owners + target days (§11). ✓
12. 8 known limitations (§12). ✓

All 12 checked.

---

## 14. Handoff

### 14.1 To PD-3020 + PD-3019 authors

- Execute P-04 within days 6–7. Populate AM register per §9.1 schema.

### 14.2 To PD-2994 + PD-2991 + PD-2988 authors

- Await cascade kickoff (day 8). Target completion days +2 through +7 per §11.

### 14.3 To Clinical Advisor + Privacy / Compliance Lead

- Primary veto scope covers DG-F1 (FF-05 / FF-07 / FF-04 / FF-06 / FF-10 splits), XNV-09, XNV-10, XNV-12, DG-N3, DG-N6.
- Use async questionnaire first; reserve workshop block B-02 for any disputed items.

### 14.4 To Accessibility Lead

- Post-sign-off: author §7 PD-3019 a11y appendix (cascade C-13).
- Pre-sign-off: flag any XCC-4 (a11y coverage) gaps in the async questionnaire.

### 14.5 To QA Lead

- Post-sign-off: publish test charter derived from XNV-01..XNV-14 + XF-01..XF-08 (cascade C-10).

### 14.6 To Mobile Product Lead

- Chair escalation path (§3.7); final say on F-02 vetoes (§10.2); ratification decision conditional on signer alignment.

### 14.7 To PD-3017 parent

- On sign-off memo completion, roll up PD-3017 to *Done* with a parent summary comment citing PD-3020, PD-3019, and this doc.

### 14.8 To future refinement-protocol author

- This playbook is a single-pass ratification; a PD-3006-style refinement doctrine for functional families remains unauthored. §12 item 6 flags this.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3018 | 2026-04-22 | Initial validation playbook for PD-3020 + PD-3019. §§1–2 purpose + scope + anchoring (why validate now, why async-first, why 7 mandatory signers, why end-user cohort is skipped). §3 5-phase workflow with ~8-day cadence (P-01 prep → P-02 async → P-03 sync workshop → P-04 amendments → P-05 sign-off) + escalation triggers. §4 stakeholder register: 7 mandatory signers (Mobile Product Lead, Design Lead, Mobile Engineering Lead, QA Lead, Accessibility Lead, Clinical Advisor, Privacy / Compliance Lead) with per-signer veto scope + 2 advisory (PD-2994 + PD-2988 authors); Clinical Advisor elevated from advisory to mandatory with explicit rationale. §5 5-artefact circulation bundle (cover memo, PD-3020, PD-3019, DG + questionnaire, workshop agenda). §6 async questionnaire covering 13 DGs (DG-F1..F6 + DG-N1..N7) + 4 cross-cutting questions (naming, cascade readiness, clinical-safety coverage, accessibility coverage). §7 90-minute workshop agenda (5 blocks: async recap, disputed DGs, cross-cutting, amendment scope, sign-off path). §8 explicit end-user cohort skip with rationale + 4 compensating controls (card-sort, tree-test, per-FG usability, field telemetry). §9 amendment register schema (8 fields) + 1-page sign-off memo template + signature mechanics. §10 5-failure-mode register (non-response, clinical / privacy veto, default-overturned, new-DG-emerges, cascade-owner-unavailable) with mitigations. §11 15-step post-sign-off cascade checklist with owners + target days (PD-3020 / PD-3019 v0.2 publish, PD-2994 cascade, PD-2991 annotations, PD-3004 / PD-3005 XNV cross-links, PD-2978 template, QA charter, card-sort scheduling, telemetry instrumentation, a11y appendix, deferred-DG tickets, PD-3017 parent rollup). §12 8 known limitations. §13 self-acceptance (12 ✓). §14 handoff to PD-3020 / PD-3019 authors, PD-2994 / PD-2991 / PD-2988 authors, Clinical Advisor, Privacy / Compliance Lead, Accessibility Lead, QA Lead, Mobile Product Lead, PD-3017 parent, future refinement author. |
