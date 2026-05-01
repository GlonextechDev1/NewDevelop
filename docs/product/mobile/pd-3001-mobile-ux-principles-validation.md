# PD-3001 — Mobile UX Principles Validation Playbook

> **Parent story:** [PD-2998 — Task 1.7 — Define Mobile UX Principles](https://glonextech.atlassian.net/browse/PD-2998)
> **Subtask:** [PD-3001 — Validate UX Principles with Stakeholders](https://glonextech.atlassian.net/browse/PD-3001)
>
> **Role of this document.** PD-3001 is the stakeholder-validation playbook for the PD-2998 soft-gate bundle (PD-2999 register + PD-3000 guide). It defines the 5-phase workflow, stakeholder register, circulation bundle, async and sync review instruments, amendment protocol, sign-off memo, failure modes, and post-sign-off cascade. Its execution is a downstream activity; its **authoring** is the deliverable for this subtask.
>
> **Upstream anchors (authoritative):**
> - [PD-2999 v0.1 — Mobile UX Principles Register](./pd-2999-mobile-ux-principles-register.md) — 7 principles, 7 DGs (DG-P1..P7).
> - [PD-3000 v0.1 — Mobile UX Principles Reference Guide](./pd-3000-mobile-ux-principles-guide.md) — operational companion, 3 DGs (DG-G1..G3).
>
> **Supporting anchors:** PD-2970 (pillars), PD-2972 / PD-2979 / PD-2985 / PD-2990 / PD-2996 (prior playbook precedents), PD-2984 / PD-2993 / PD-2994 / PD-2995 (hard-gate substrate).
>
> **Sibling subtasks under PD-2998:** PD-2999 (done), PD-3000 (done), PD-3002 (refinement; fed by this playbook’s output).
>
> **Parent AC (verbatim):** *“app design decisions have a stable UX philosophy.”* Validation converts v0.1 *proposed* philosophy into v0.2 *ratified* philosophy.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **5-phase workflow** (~8 days) that moves the PD-2998 bundle from v0.1 to v0.2.
2. A **stakeholder register** with veto model, declaring who signs off and who advises.
3. A **circulation bundle** specification — the set of artefacts every stakeholder receives.
4. An **async review instrument** — structured questionnaire covering all 10 DGs.
5. A **sync workshop agenda** — 90-minute timebox for DG consolidation.
6. An **end-user cohort disposition** — explicitly skipped with justification.
7. An **amendment register + sign-off memo** — canonical templates for §4 and §5 of the workflow.
8. **Failure modes and escalation paths** for when the process stalls.
9. A **post-sign-off cascade checklist** — activates PD-3002 + UG-01..UG-06 from PD-3000 + any PD-2999 cascades.

### 1.2 What this document is NOT

- **Not a re-authoring of doctrine.** PD-2999 and PD-3000 remain the authoritative bodies. PD-3001 only ratifies.
- **Not a usability test plan.** See §7 for explicit rationale; principles are internal-facing soft gates at this stage.
- **Not a rolling-review cadence spec.** The quarterly principle-review cadence (PD-2999 §10 UC-08) is a separate governance mechanism; PD-3001 is the *initial* graduation ceremony.
- **Not a sign-off enforcement system.** The veto model is documented here; the enforcement surfaces live in the shared ticket tracker + this playbook’s sign-off memo.
- **Not a design-review instrument.** That is PD-3000 §2.

### 1.3 Why this validation is necessary

- **v0.1 is draft.** Without structured stakeholder ratification, PD-2999 and PD-3000 remain proposals.
- **Downstream surfaces are waiting.** PD-2994 v0.2 (UI architecture), PD-2991 v0.2 (flow tap-count audit), PD-2978 v0.2 (ticket template) all depend on ratified principles (UG-01..UG-06 cascade from PD-3000 §10).
- **Cross-function alignment.** Principles touch design, engineering, accessibility, privacy, and product — all must agree before the doctrine can bind.
- **Ambiguity exposure.** Authoring alone cannot surface edge-cases that a design lead, an accessibility lead, or an engineering lead will identify when reviewing at their domain’s resolution.

### 1.4 Workflow position

- **Predecessors.** PD-2999 v0.1 (done). PD-3000 v0.1 (done).
- **This subtask.** Validation playbook authored; execution begins once stakeholders confirm availability.
- **Successor.** PD-3002 — Review and Refine Principles Based on Feedback (consumes §8.3 amendment register).

### 1.5 Audience

- **Primary.** Design Lead, Mobile Product Lead (co-chairs of validation).
- **Primary.** Engineering Lead, QA Lead, Privacy / Compliance Lead, Accessibility Lead (signing stakeholders).
- **Secondary.** Clinical Advisor, Customer Support Lead (advisory stakeholders).
- **Secondary.** Mobile engineering team (consumes v0.2 output for UG-04 cascade).
- **Tertiary.** Product ops / ticket triage (consumes PD-2978 v0.2 post-ratification).

### 1.6 How to read this document

- **Before circulation.** Co-chairs read §§1–4 to set up the process.
- **During async review.** Each stakeholder receives §5.
- **During sync workshop.** Facilitator follows §6.
- **During amendment + sign-off.** §8 templates are populated.
- **Post-ratification.** §10 checklist is run end to end.

---

## 2. Workflow — 5 phases, ~8 days

Shorter than PD-2996’s 10-day cycle because the DG load is 10 (vs 20) and neither register (PD-2999) nor guide (PD-3000) depend on external-partner review.

### 2.1 Phase 1 — Circulation (day 0, 0.5 day)

**Inputs**
- PD-2999 v0.1 (register).
- PD-3000 v0.1 (guide).
- Circulation bundle per §4.

**Activities**
- Co-chairs post the bundle in the shared validation channel.
- Each stakeholder receives a personal kickoff note with: role, mandatory vs advisory, DG responsibilities, async window, workshop date, sign-off deadline.
- Co-chairs publish the §6 workshop calendar hold.

**Exit criteria**
- All mandatory stakeholders (§3.2) confirm receipt.
- All advisory stakeholders (§3.3) confirm receipt or decline with note.
- Async window start-time is on record.

### 2.2 Phase 2 — Async review (days 1–3, 3 days)

**Inputs**
- Circulation bundle.
- Async questionnaire (§5).

**Activities**
- Each stakeholder reads PD-2999 + PD-3000; answers per-DG questionnaire.
- Stakeholders flag any out-of-band amendments or challenges via the shared amendment register (§8.3 template, editable).
- Co-chairs monitor questionnaire submission rate; at day-2 noon, ping non-responders.

**Exit criteria**
- All mandatory stakeholders have submitted questionnaires.
- Amendment register has candidate amendments ready for workshop discussion.
- Co-chairs produce a Phase-2 summary: DG responses, dissent patterns, unresolved items.

### 2.3 Phase 3 — Sync workshop (day 4, 0.5 day)

**Inputs**
- Phase-2 summary.
- Amendment register (candidate amendments).
- §6 workshop agenda.

**Activities**
- 90-minute timeboxed session per §6 agenda.
- Each DG reviewed; if default was accepted unanimously, confirm. If dissent, resolve per PD-2999 §5.3 resolution protocol.
- Amendments agreed / deferred / refused; amendment register updated live.
- If any DG cannot be resolved in session, it is deferred to a second async round (Phase 3a, unscheduled by default).

**Exit criteria**
- 100 % of DGs have a resolution: *accepted-default* / *accepted-alternate* / *deferred-to-v0.2-review* / *rejected-with-amendment*.
- Amendment register is complete for Phase 4.
- Facilitator posts workshop minutes to shared channel.

### 2.4 Phase 4 — Amendment window (days 5–6, 2 days)

**Inputs**
- Amendment register (finalised post-workshop).

**Activities**
- Co-chairs apply non-controversial amendments directly to PD-2999 and PD-3000 in a *v0.2-candidate* branch.
- Any amendment requiring rewriting (e.g. a principle’s doctrine sentence) is drafted + circulated for lightweight lazy-consensus (24-hour silence = accept).
- Tone-gate sweep on all amended sections.

**Exit criteria**
- All accepted amendments are applied to v0.2-candidate docs.
- Rewritten sections have lazy-consensus lapse.
- Co-chairs flag no open amendments to sign-off.

### 2.5 Phase 5 — Sign-off (day 7, 1 day)

**Inputs**
- v0.2-candidate PD-2999.
- v0.2-candidate PD-3000.
- §8.4 sign-off memo template.

**Activities**
- Each mandatory stakeholder records a sign-off verdict: *approved / approved-with-reservations / blocked*.
- A single *blocked* verdict halts v0.2 graduation; escalates per §9.
- Co-chairs publish the sign-off memo.
- Co-chairs trigger §10 post-sign-off cascade.

**Exit criteria**
- All 6 mandatory stakeholders recorded *approved* or *approved-with-reservations*.
- PD-2999 v0.2 and PD-3000 v0.2 published (changelog entries added).
- PD-3002 kickoff scheduled.

---

## 3. Stakeholder register + veto model

### 3.1 Model

- **Mandatory signers.** Must submit questionnaire and sign-off verdict. A *blocked* verdict from any mandatory signer halts graduation until resolved.
- **Advisory contributors.** Submit questionnaire comments; their verdicts inform but do not block graduation. They do not vote in sign-off.
- **Chairs.** Co-chair the process. Do not separately sign off beyond their lead-role capacity.

### 3.2 Mandatory signers (6)

| # | Role | Coverage | Reviews which DGs most closely |
|---|---|---|---|
| M-01 | Design Lead | §§1–3 + 7–8 of PD-2999; §§2–5 + 7–8 of PD-3000. Principle coherence, per-FG binding, microcopy tone. | DG-P1, DG-P2, DG-P3, DG-P4, DG-P7; DG-G1, DG-G2, DG-G3. |
| M-02 | Mobile Product Lead | Full register + guide. Strategic alignment, PD-2970 pillar fit, scope demarcation. | All 10 DGs; co-chair. |
| M-03 | Engineering Lead | PD-2999 §§4, 9; PD-3000 §§2 (G-01..G-05 pre-flight), 8, 10 (UG-04 cascade). Implementation feasibility, component-level principle tagging. | DG-P1, DG-P4, DG-P6, DG-P7. |
| M-04 | QA Lead | PD-2999 §§6 (testable signals), 7 (anti-patterns); PD-3000 §§2, 5 (worked examples), 6 (APX sweep). Test coverage of signals, APX detectability. | DG-P1..P7 (signals slice); DG-G2. |
| M-05 | Privacy / Compliance Lead | PD-2999 P-05, P-07, §5 resolution protocol; PD-3000 §§6, 7 (copy-to-principle escalation), 8 (role-specific trust rules). | DG-P5, DG-P7. |
| M-06 | Accessibility Lead | PD-2999 §§4 (P-03 concept budget), 6; PD-3000 §§2 (C-03), 6, 8. Cognitive-load signals, focus / contrast implications of operational levers. | DG-P3; cross-cuts DG-P1, DG-P4. |

### 3.3 Advisory contributors (2)

| # | Role | Coverage |
|---|---|---|
| A-01 | Clinical Advisor | Reviews P-05 (visible trust) and P-07 (family switching) for clinical fidelity; reviews FG-MEDS / FG-EMRG rows in PD-3000 §3. Advisory only. |
| A-02 | Customer Support Lead | Reviews SH-IN shell application (PD-3000 §8.3), APX-08 (empty-state phrasing risk for support reports), P-05 disclosure in support flows. Advisory only. |

### 3.4 Co-chairs

- **Design Lead (M-01) + Mobile Product Lead (M-02).**
- Jointly own circulation, async monitoring, workshop facilitation, amendment-register curation, sign-off publication, and §10 cascade triggering.

### 3.5 Stakeholder responsibilities — deadlines

- Day 0 — confirm receipt.
- Day 3 — submit questionnaire.
- Day 4 — attend workshop.
- Day 6 — respond to any lazy-consensus circulation on amendments.
- Day 7 — submit sign-off verdict.

### 3.6 Replacement rules

- If a mandatory signer is unavailable, co-chairs propose a named delegate with domain authority.
- Delegation is recorded in the Phase-1 kickoff note.
- Unreachable mandatory signer without delegate → escalation §9.2.

### 3.7 Why these 6 + 2

- **No clinical stakeholder as mandatory** — principles are product-general; clinical domain influence is localised (P-05, P-07) and handled advisorially.
- **No customer-support stakeholder as mandatory** — same reasoning: support shell is 1 of 3 shells; covered advisorially.
- **No end-user stakeholder** — see §7 end-user cohort skip.

---

## 4. Circulation bundle

Five artefacts packaged as a single folder link in the validation channel.

### 4.1 Artefact list

| # | Artefact | Source | Audience gate |
|---|---|---|---|
| B-01 | PD-2999 v0.1 register | This repo | Mandatory + advisory. |
| B-02 | PD-3000 v0.1 guide | This repo | Mandatory + advisory. |
| B-03 | DG summary sheet (§4.2) | Derived from §§5.1–5.10 | Mandatory + advisory. |
| B-04 | Async questionnaire (§5) | This playbook | Mandatory + advisory. |
| B-05 | Scenario pack (§4.3) | Authored by co-chairs ad hoc | Mandatory (optional for advisory). |

### 4.2 DG summary sheet

A single-page distillation listing all 10 DGs in two columns — *DG ID*, *one-line statement* — so stakeholders can scan before deep-reading the register / guide. Template at §5.1 onwards.

### 4.3 Scenario pack

A set of 3–4 concrete design decisions — hypothetical or recently reviewed — which stakeholders audit against the register / guide to stress-test the instruments in practice. Seeds: PD-3000 §5 worked examples A (quick-capture), D (CF-04 viewer), E (emergency bundle). Scenario pack surfaces realistic friction before the formal sign-off.

### 4.4 Circulation format

- Shared folder (Confluence / Drive) with all five artefacts.
- Single link posted in validation channel.
- Kickoff note pins the folder.
- Expiry window: folder remains the source of truth for the entire 8 days.

---

## 5. Async questionnaire — per-DG instrument

Structured 3-value response: **accept default / accept alternate / reject** plus free-text rationale. Covers all 10 DGs.

### 5.1 DG-P1 (from PD-2999) — fewer steps + clearer trust

- Default: principle is authored as stated.
- Alternate: split into two principles (speed vs trust).
- Reject: remove *clearer trust* clause; keep *fewer steps* only.
- Asked to: M-01, M-02, M-03, M-04, M-05, A-01.

### 5.2 DG-P2 — action-first mobile

- Default: landings are action-primed.
- Alternate: dashboard-first landings allowed for PL / IN roles.
- Reject: remove principle as redundant with P-04.
- Asked to: M-01, M-02, M-03, M-06.

### 5.3 DG-P3 — reduce cognitive load

- Default: ≤ 5 concepts simultaneously-visible.
- Alternate: ≤ 4 (tighter) or ≤ 7 (looser).
- Reject: drop per-surface budget; keep principle qualitative.
- Asked to: M-01, M-06, M-04.

### 5.4 DG-P4 — 1–2 tap reach for high-frequency actions

- Default: ≤ 2 taps from landing for daily / weekly actions.
- Alternate: ≤ 3 taps with quick-action strip.
- Reject: remove hard bound; keep qualitative reach goal.
- Asked to: M-01, M-02, M-03, M-06.

### 5.5 DG-P5 — visible trust

- Default: scope + expiry + source surfaced on every applicable surface.
- Alternate: progressive (chrome → inline → on-tap) only.
- Reject: reduce to role-scope only (no expiry chrome).
- Asked to: M-01, M-02, M-05, A-01.

### 5.6 DG-P6 — effortless capture

- Default: auto-edge / auto-crop / auto-rotate; metadata deferred.
- Alternate: metadata optional, surfaced inline but non-blocking.
- Reject: scope principle to documents only (exclude images).
- Asked to: M-01, M-02, M-03, M-04.

### 5.7 DG-P7 — safe family switching (SH-CF only)

- Default: top-chrome switcher; banner on post-switch mount; switch-blocked in capture / emergency.
- Alternate: top-chrome switcher with inline confirm (no banner).
- Reject: demote to operational guidance, not principle.
- Asked to: M-01, M-02, M-05, A-01.

### 5.8 DG-G1 (from PD-3000) — checklist size

- Default: 14 binding questions.
- Alternate: 7 (one per principle).
- Reject: 21 (three per principle).
- Asked to: M-01, M-02, M-03, M-04.

### 5.9 DG-G2 — worked example count

- Default: 6 examples.
- Alternate: 8–9 (add multi-role switch + emergency-edge).
- Reject: 3 (landing + capture + switch).
- Asked to: M-01, M-02, M-04, A-02.

### 5.10 DG-G3 — checklist scope

- Default: mandatory for every design review.
- Alternate: mandatory for binding-impacting designs only.
- Reject: advisory (recommended, not required).
- Asked to: M-01, M-02, M-03.

### 5.11 Cross-cutting questions

Four additional questions every stakeholder answers regardless of DG slice:

- **X-01** — Is any principle missing that should be present? (Seed: *always reversible*, *offline-tolerant*, *latency-budgeted*.)
- **X-02** — Is any principle redundant or should be merged?
- **X-03** — Are any APX entries (PD-2999 §8 / PD-3000 §6) incorrectly framed?
- **X-04** — Are there tone-gate or microcopy conventions we have under-specified?

### 5.12 Questionnaire submission

- Each stakeholder submits via shared-doc or form (co-chairs’ choice).
- Submissions are time-stamped and append-only.
- Free-text rationales are mandatory for *accept-alternate* and *reject*; optional for *accept-default*.

---

## 6. Sync workshop agenda — 90 minutes

### 6.1 Timebox

- 00:00–05:00 — facilitator intro, workshop goals, non-goals.
- 05:00–15:00 — Phase-2 summary walkthrough (DG response heatmap).
- 15:00–55:00 — DG consolidation: each DG addressed in order (DG-P1..P7, DG-G1..G3). Default-accepted DGs confirmed in ≤ 30 seconds each; dissent DGs get 3–5 minutes of discussion.
- 55:00–70:00 — Amendment register review: accept / defer / refuse each candidate amendment.
- 70:00–80:00 — Resolution protocol demo: pick one tensional example (e.g. P-01 ↔ P-05) and walk the PD-2999 §5.3 4-step resolution aloud so stakeholders are calibrated.
- 80:00–85:00 — Any cross-cutting X-01..X-04 responses needing airtime.
- 85:00–90:00 — Close-out: named owners for amendment drafting, confirm Phase 4 window, confirm sign-off date.

### 6.2 Roles in the workshop

- **Facilitator.** Design Lead (M-01) by default; can rotate with Mobile Product Lead.
- **Scribe.** Co-chair not facilitating; maintains amendment register in real-time.
- **Timekeeper.** Any attendee; calls time at transitions.
- **Tension arbiter.** Mobile Product Lead for P-level tensions; Design Lead for G-level tensions.

### 6.3 Ground rules

- **Timebox enforcement.** Past 90 minutes, unresolved items defer to Phase 3a async.
- **No rewriting in session.** Amendment proposals are captured verbatim; rewriting happens in Phase 4.
- **Resolution protocol is canonical.** Where PD-2999 §5.3 applies, invoke it explicitly; do not improvise.
- **Minutes are authoritative.** Scribe’s minutes become the workshop record.

### 6.4 Attendance

- **Mandatory attendees.** All 6 M-* signers.
- **Advisory attendees.** Invited; attendance optional.
- **Quorum.** If fewer than 5 M-* signers attend, workshop is rescheduled within 48 hours.

### 6.5 Alternative formats

- **Distributed-only.** If geography / timezone precludes synchronous workshop, Phase 3 runs as a structured doc review with 72-hour asynchronous DG consolidation. Documented verdicts per DG replace live discussion.
- **Hybrid.** Mix of in-person and remote; facilitator manages both channels.

---

## 7. End-user cohort disposition — explicit skip

### 7.1 Decision

**End-user validation is not conducted for PD-3001.**

### 7.2 Rationale

1. **Principles are internal doctrine.** They guide designers; they are not end-user-facing artefacts.
2. **Real signal lives downstream.** The right way to learn whether *fewer steps + clearer trust* resonates is to user-test a design that applies it (post-v0.2), not to show users the principles in prose.
3. **Precedent.** PD-2990 (intent-and-flow validation), PD-2996 (role-visibility validation) took the same disposition for the same reason.
4. **Principles that do surface end-user-visible elements** (P-05 trust microcopy, P-07 switch disclosure) inherit their user-facing copy from tone-gate conventions already validated across PD-2965 / PD-2971 / PD-2976 / PD-2983 / PD-2988 / PD-2992 doctrine.

### 7.3 Future end-user exposure

- PD-3002 may open user-testable design surfaces if amendment debate surfaces a principle requiring empirical resolution.
- Quarterly principle-review cadence (PD-2999 §10 UC-08) remains the continuous-validation instrument; it incorporates end-user signal from post-ship analytics rather than direct elicitation at principle level.

### 7.4 Recording the skip

- The Phase-5 sign-off memo records the skip verbatim.
- Any stakeholder dissent on the skip is logged and becomes a cross-cutting question X-01..X-04 response.

---

## 8. Amendment register + sign-off memo

### 8.1 Amendment register — schema

| Field | Description |
|---|---|
| AM-ID | `AM-` + zero-padded index. |
| Origin | DG-P*, DG-G*, or X-01..X-04. |
| Source stakeholder | M-* or A-*. |
| Proposal | Verbatim text of proposed amendment. |
| Scope | PD-2999 section, PD-3000 section, or both. |
| Decision | *accepted / deferred-to-v0.2-review / refused*. |
| Rationale | Short justification of decision. |
| Applied in | Phase-4 commit link once applied. |

### 8.2 Amendment register — worked example (illustrative)

| AM-ID | Origin | Source | Proposal | Scope | Decision | Rationale | Applied in |
|---|---|---|---|---|---|---|---|
| AM-01 | DG-P3 | M-06 | Tighten concept budget to ≤ 4 on compact surfaces (≤ 375pt width). | PD-2999 §4.3, PD-3000 §2 C-03. | accepted | Accessibility-driven; compact surfaces need tighter budget. | Phase-4 commit. |

### 8.3 Amendment register — output of Phase 2 + 3

- Register is seeded in Phase 2 by async questionnaire amendments.
- Finalised in Phase 3 sync workshop (all candidates get a decision).
- Applied in Phase 4.
- Published in Phase 5 sign-off memo.

### 8.4 Sign-off memo — template sections

1. **Preamble.** *PD-2998 soft-gate bundle v0.2 sign-off memo.*
2. **Doc versions.** PD-2999 v0.2 commit hash; PD-3000 v0.2 commit hash.
3. **Signers.** Six rows: M-01..M-06, each with verdict (*approved / approved-with-reservations / blocked*).
4. **Advisory input.** Two rows: A-01, A-02, verdicts (informational).
5. **DG resolutions.** Ten rows: one per DG, with outcome summary.
6. **Amendment summary.** Count + list of accepted / deferred / refused amendments.
7. **End-user cohort skip.** Verbatim §7.1 decision + rationale.
8. **Residual reservations.** Any *approved-with-reservations* verdicts itemised.
9. **Effective date.** Day on which PD-2999 v0.2 / PD-3000 v0.2 become authoritative for downstream work.
10. **Cascade activation.** Confirms §10 checklist has been initiated.

### 8.5 Sign-off memo — storage

- Committed to this repo at `docs/product/mobile/pd-3001-signoff-memo.md` (future file — created on Phase 5 execution).
- Linked from PD-3001 Jira ticket close-out comment.

---

## 9. Failure modes + escalation paths

### 9.1 FM-01 — No-response mandatory signer

- **Signal.** Day 3 close; fewer than 6 questionnaires.
- **Escalation.** Co-chairs escalate to the signer’s line manager within 24 hours.
- **Fallback.** Delegate per §3.6 if available; otherwise sign-off is deferred 48 hours.

### 9.2 FM-02 — Deadlocked DG (no resolution in workshop)

- **Signal.** DG-P* or DG-G* exits Phase 3 without decision.
- **Escalation.** Co-chairs convene a 24-hour Phase 3a async round with the dissenting signers; if still deadlocked, escalate to Head of Product for tie-break decision.
- **Fallback.** DG is recorded as *deferred-to-v0.2-review* and the v0.2 default holds; the deferral is itemised in sign-off memo residual reservations.

### 9.3 FM-03 — Blocked sign-off verdict

- **Signal.** Any M-* signer records *blocked*.
- **Escalation.** Co-chairs halt graduation; schedule a resolution session with the blocking signer within 48 hours.
- **Fallback.** If the block is framework-level (principle doctrine itself rejected), a Phase 4.5 re-draft is triggered and Phase 5 restarts. If the block is guide-level, PD-2999 can graduate to v0.2 and PD-3000 sits on v0.1+errata until resolved.

### 9.4 FM-04 — Scope-creep during workshop

- **Signal.** Discussion proposes amendments outside PD-2999 / PD-3000 (e.g. PD-2994 change).
- **Escalation.** Facilitator parks the proposal; logs in a *cross-doc change request* register; addresses separately via the relevant cascade channel.
- **Fallback.** No PD-3001 workshop time is spent on out-of-scope items.

### 9.5 FM-05 — Tone-gate regression during amendments

- **Signal.** Phase 4 tone-gate sweep finds new violations.
- **Escalation.** Co-chairs correct inline; if systemic, add a tone-gate-linter task (cross-doc).
- **Fallback.** Phase 5 does not commence until sweep is clean.

### 9.6 Non-escalation conditions

- A single *approved-with-reservations* verdict does not block graduation (reservations move to §8.4 residual list).
- Advisory stakeholder dissent does not block graduation.
- Cross-cutting X-01..X-04 responses that cannot be agreed in-session are deferred to PD-3002 without blocking.

---

## 10. Post-sign-off cascade checklist

Run immediately after Phase-5 sign-off memo publication.

| # | Action | Owner | Done when |
|---|---|---|---|
| C-01 | PD-2999 v0.2 published (changelog entry added; repo commit). | Co-chairs | Commit visible; changelog row present. |
| C-02 | PD-3000 v0.2 published. | Co-chairs | Commit visible; changelog row present. |
| C-03 | PD-3001 sign-off memo file committed at `pd-3001-signoff-memo.md`. | Co-chairs | File visible; linked from Jira close-out. |
| C-04 | Amendment register published alongside sign-off memo. | Scribe | Register committed. |
| C-05 | Residual-reservations list routed to PD-3002 as starting backlog. | Mobile Product Lead | PD-3002 backlog seeded. |
| C-06 | UG-01 — PD-2978 ticket template v0.2 drafted. | Mobile Product Lead | Draft ready. |
| C-07 | UG-02 — PD-2994 §10 APX-to-AUI cross-reference added. | Design Lead | Cross-reference merged. |
| C-08 | UG-03 — design-review workflow doc updated to reference PD-3000 §2 as mandatory pre-review artefact. | Design Lead | Workflow doc merged. |
| C-09 | UG-04 — design-system component catalogue tagged with applicable principles. | Design + Engineering | Tagging complete for top-20 components. |
| C-10 | UG-05 — PD-2991 v0.2 tap-count audit vs P-01 budget. | Mobile Product | Audit report committed. |
| C-11 | UG-06 — onboarding / training doc adopts §§1, 2, 3, 5, 6 of PD-3000 as canonical reading. | Mobile Product | Onboarding doc updated. |
| C-12 | PD-2999 §10 UC-08 quarterly principle-review cadence calendar holds placed for next 12 months. | Mobile Product Lead | Calendar visible to all M-*. |
| C-13 | PD-3002 Jira ticket transitioned to *Ready for Development* with seeded backlog. | Mobile Product Lead | Ticket status updated. |
| C-14 | Stakeholders notified via validation channel that v0.2 is live and effective. | Co-chairs | Channel post made. |
| C-15 | PD-3001 Jira ticket transitioned to *Done* with close-out comment. | Co-chairs | Ticket status = Done. |

Checklist completion marks the end of the PD-3001 validation cycle.

---

## 11. Known limitations

1. **Single-cycle playbook.** PD-3001 describes the first validation. Subsequent quarterly reviews use a lighter variant (to be authored during PD-3002 or the first UC-08 cycle).
2. **No end-user testing.** §7 justifies this; a future iteration may add a cohort if principles evolve.
3. **Timebox is aggressive.** 8 days assumes availability; geo-distributed teams may need to extend to 10–12 days.
4. **Single workshop.** Complex dissent may need a second workshop; §9.2 covers but adds 2–3 days.
5. **Lazy-consensus amendments have silence-risk.** A stakeholder who overlooks the 24-hour circulation auto-assents; mitigation: co-chairs ping at T-6h.
6. **Veto model is soft.** *Blocked* is honoured, but absence of explicit verdict (non-response) is treated as *approved-with-reservations* after reminder window — debatable; may need firmer rule post-experience.
7. **Workshop minutes are prose, not structured.** Scribe’s minutes may be harder to query programmatically; future iteration could adopt structured DG-outcome export.
8. **No formal failure-mode post-mortem template.** FM-01..FM-05 escalation paths exist but lack a closing retrospective instrument; ad-hoc for v0.1.
9. **Advisory stakeholder influence unbounded.** A-01 / A-02 comments can land substantial amendments without vote; co-chairs arbitrate.
10. **No principle-retirement protocol.** If a principle is judged unfit post-ship, PD-3001 does not define retirement; handled in PD-2999 §10 UC-08 cadence.

---

## 12. Self-acceptance gate

1. 5-phase workflow with per-phase inputs / activities / exit criteria (§2). ✓
2. 6-mandatory + 2-advisory stakeholder register with veto model + replacement rules (§3). ✓
3. 5-artefact circulation bundle + DG summary sheet + scenario pack (§4). ✓
4. Per-DG async questionnaire covering all 10 DGs + 4 cross-cutting questions (§5). ✓
5. 90-minute sync workshop agenda with ground rules, attendance, alternative formats (§6). ✓
6. Explicit end-user cohort skip with rationale + future-exposure note (§7). ✓
7. Amendment register schema + sign-off memo template (§8). ✓
8. 5 failure modes with escalation paths + non-escalation conditions (§9). ✓
9. 15-step post-sign-off cascade checklist (§10). ✓
10. 10 known limitations (§11). ✓

All 10 checked.

---

## 13. Handoff

### 13.1 To PD-3002 (refinement)

- Consumes §8.3 amendment register *deferred* entries.
- Consumes residual reservations from §8.4.
- Triggers after C-05 of §10.

### 13.2 To PD-2998 parent

- On C-15, PD-3001 is *Done*. PD-2998 can then roll up once PD-3002 is also complete.

### 13.3 To Co-chairs (Design Lead + Mobile Product Lead)

- Own §§1–6 execution.
- Maintain §8 amendment register + sign-off memo.
- Publish §10 cascade activation.

### 13.4 To other stakeholders

- Follow §3.5 deadlines.
- Submit questionnaires per §5.
- Attend workshop per §6.
- Record sign-off verdict per §8.4.

### 13.5 To downstream teams

- Do not cite PD-2999 / PD-3000 as v0.2 until C-01 + C-02 are marked done.
- UG-01..UG-06 owners are listed in §10; they start work at the completion of C-03.

### 13.6 To next quarter’s UC-08 cadence

- Use §§5 + 6 as the template for a lighter-touch review cycle.
- Carry amendment register across cycles (append-only).

---

## 14. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3001 | 2026-04-22 | Initial playbook (framework-agnostic). Five-phase workflow over ~8 days (§2: circulation / async review / sync workshop / amendment window / sign-off). Stakeholder register (§3) with 6 mandatory signers (Design Lead co-chair, Mobile Product Lead co-chair, Engineering Lead, QA Lead, Privacy / Compliance Lead, Accessibility Lead) + 2 advisory (Clinical Advisor, Customer Support Lead), veto model, replacement rules. Five-artefact circulation bundle (§4: PD-2999 / PD-3000 / DG summary sheet / async questionnaire / scenario pack). Async questionnaire (§5) with per-DG 3-value instruments covering all 10 DGs (DG-P1..P7 + DG-G1..G3) + 4 cross-cutting X-01..X-04 questions. 90-minute sync workshop agenda (§6) with roles, ground rules, attendance quorum, distributed-only + hybrid alternatives. Explicit end-user cohort skip (§7) with 4-point rationale and future-exposure note. Amendment register schema + sign-off memo template (§8) with 10-section memo layout. Five failure modes (§9: no-response signer / deadlocked DG / blocked verdict / scope-creep / tone-gate regression) with escalation paths + non-escalation conditions. Fifteen-step post-sign-off cascade checklist (§10) covering v0.2 publication + sign-off memo commit + UG-01..UG-06 activation + quarterly cadence calendar + PD-3002 kickoff + PD-3001 close-out. Ten known limitations (§11) + 10-item self-acceptance gate (§12, all ✓) + handoff to PD-3002 / PD-2998 / co-chairs / stakeholders / downstream teams / next UC-08 cycle (§13). |
