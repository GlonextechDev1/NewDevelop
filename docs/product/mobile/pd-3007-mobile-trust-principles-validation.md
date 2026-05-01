# PD-3007 — Mobile Trust Principles Validation Playbook

> **Parent story:** [PD-3003 — Task 1.8 — Define Mobile Trust Principles](https://glonextech.atlassian.net/browse/PD-3003)
> **Subtask:** [PD-3007 — Validate Mobile Trust Principles with Stakeholders](https://glonextech.atlassian.net/browse/PD-3007)
>
> **Role of this document.** PD-3007 is the stakeholder-validation playbook that ratifies the trust bundle — [PD-3005 — Trust Principles Register (v0.1)](./pd-3005-mobile-trust-principles-register.md) and [PD-3004 — Trust Principles Guide (v0.1)](./pd-3004-mobile-trust-principles-guide.md) — from v0.1 draft into v0.2 ratified. It defines the workflow, stakeholder register, circulation bundle, async questionnaire, sync workshop, explicit skip of the end-user cohort, amendment + sign-off templates, failure modes, and post-sign-off cascade checklist.
>
> **Upstream anchors.**
> - [PD-3005 — Mobile Trust Principles Register (v0.1)](./pd-3005-mobile-trust-principles-register.md) — doctrine + DG-T1..DG-T7.
> - [PD-3004 — Mobile Trust Principles Guide (v0.1)](./pd-3004-mobile-trust-principles-guide.md) — operational companion + DG-G1..DG-G3.
> - [PD-3001 — Mobile UX Principles Validation Playbook (v0.1)](./pd-3001-mobile-ux-principles-validation.md) — precedent for this document; structural parity maintained.
> - [PD-2999 — Mobile UX Principles Register (v0.1)](./pd-2999-mobile-ux-principles-register.md) and [PD-3000](./pd-3000-mobile-ux-principles-guide.md) — co-referenced soft-gate doctrine.
> - Hard gates: PD-2984 / PD-2993 / PD-2995.
>
> **Sibling subtasks under PD-3003:** PD-3005 (register — Done), PD-3004 (guide — Done), PD-3006 (refinement — pending).

---

## 1. Purpose + scope

### 1.1 What this playbook is

1. A **5-phase workflow** covering kickoff → async review → sync workshop → reconciliation → sign-off + cascade, over ~8 working days.
2. A **stakeholder register** of mandatory + advisory roles with veto model.
3. A **5-artefact circulation bundle** — the single set of artefacts each stakeholder reviews.
4. A **per-DG async questionnaire** covering all 10 DGs (DG-T1..T7 from PD-3005 §12 + DG-G1..G3 from PD-3004 §10) plus 4 cross-cutting questions.
5. A **sync workshop agenda** (90 minutes).
6. An **explicit end-user cohort skip** with rationale.
7. **Amendment register + sign-off memo templates** for reconciliation.
8. **Five failure modes** and their mitigations.
9. A **15-step post-sign-off cascade checklist** aligned with PD-3005 §11 + PD-3004 §9.
10. **Self-acceptance gate**, **handoff**, **changelog**.

### 1.2 What this playbook is NOT

- **Not a doctrine amendment path.** Ongoing amendments live in PD-3006; this playbook is one-shot graduation (v0.1 → v0.2).
- **Not a design-review protocol.** Per-review trust-rendering refusals live in PD-3004 §2 + §8.
- **Not an end-user usability protocol.** Explicit skip with rationale in §8.
- **Not an audit of PD-2984 / PD-2993 / PD-2995 hard gates.** Those are assumed ratified upstream.
- **Not a renaming of PD-3001.** Structure parity is deliberate, but this playbook has trust-specific additions (Clinical Advisor as mandatory, clinical-safety escalation).

### 1.3 Why trust bundle requires its own validation

- **Cannot ride the PD-3001 UX validation.** UX validation (PD-3001) ratified P-01..P-07 + APX-01..APX-10; trust principles touch clinical + privacy + compliance that the UX bundle did not cover in depth.
- **Clinical Advisor is mandatory here (advisory in PD-3001).** Trust substrate includes T-03 draft/final for medical outputs, T-06 provenance, T-07 consent + expiry — all clinical-safety-adjacent.
- **Privacy / Compliance Lead is mandatory.** T-04 scope and T-07 expiry are compliance-critical (consent provenance, data-retention tie-ins).
- **Version-lockstep outcome.** v0.2 simultaneously for PD-3005 and PD-3004.

### 1.4 Success criteria

- **S-1.** All 7 mandatory stakeholders have signed the memo.
- **S-2.** All 10 DGs + 4 cross-cutting questions have explicit resolutions.
- **S-3.** Amendment register lists every change with author + rationale + cascade impact.
- **S-4.** Post-sign-off cascade checklist (§11) is scheduled with owners + dates.
- **S-5.** v0.2 version stamp applied to both PD-3005 and PD-3004.

### 1.5 Out-of-scope

- Changes to hard-gate docs (PD-2984 / PD-2993 / PD-2995).
- End-user usability sessions (skipped per §8).
- Visual-design token alignment with the design-system catalogue (downstream PD-2994 v0.2 work).
- PD-3006 refinement-cycle operation (separate ticket; this playbook only hands off the ratified bundle).

### 1.6 Audience

- **Primary.** Mobile Product Lead (validation owner), Design Lead, Engineering Lead, QA Lead, Privacy / Compliance Lead, Accessibility Lead, Clinical Advisor.
- **Secondary.** Advisory stakeholders (§4.2), observers.
- **Tertiary.** Authors of PD-2994 / PD-2991 / PD-2978 who consume the ratified bundle.

---

## 2. Relationship to PD-3001

### 2.1 Parity

- **Phase count + shape.** 5 phases identical to PD-3001.
- **Artefact count.** 5-artefact bundle (parity).
- **Per-DG async-questionnaire shape.** Identical question template (clarity / correctness / applicability / cascade impact / dissent).
- **Sign-off model.** Veto-capable mandatory signers.

### 2.2 Divergence

- **Clinical Advisor promoted to mandatory** (advisory in PD-3001).
- **Privacy / Compliance Lead retains mandatory status** but with tighter scope (T-04, T-07).
- **End-user cohort skip** — identical position to PD-3001 but rationale referenced here explicitly (§8).
- **Amendment register semantics.** Trust-principle amendments may cascade into PD-2999 (via TPX ↔ APX cross-links) — flagged in §9.
- **Cascade checklist length** — 15 steps vs PD-3001’s 15; content is trust-specific.

### 2.3 Co-validation clause

- If, during this validation, a trust principle amendment surfaces a needed change to a PD-2999 UX principle, the change is not made in this cycle; it is logged as a cross-register DG for the next PD-3006 cycle (UX + trust) to resolve together.

---

## 3. 5-phase workflow

### 3.1 Phase 1 — Kickoff (Day 0, ~60 minutes)

- **Attendees.** All 7 mandatory stakeholders + validation owner.
- **Agenda.**
  - Read PD-3005 §§1–2 + PD-3004 §§1–2 aloud (doctrine context).
  - Walk through the 10 DGs briefly (no decisions yet).
  - Confirm circulation bundle availability + async deadline (Day 4).
  - Confirm sync workshop date (Day 5).
- **Exit.** Stakeholders acknowledge receipt + deadline.

### 3.2 Phase 2 — Async review (Days 1–4)

- **Activity.** Each mandatory stakeholder completes the async questionnaire (§6) in writing within their area of expertise.
- **Per-stakeholder primary focus.**
  - Design Lead: all DGs, especially DG-G1 (checklist length), DG-G2 (FG coverage).
  - Mobile Product Lead: DG-T1 (principle set), DG-T5 (trust-wins arbitration), cross-cutting CC-1.
  - Engineering Lead: DG-T6 (audit-trail ≤ 1 tap), CC-2 (feasibility), CC-3 (telemetry).
  - QA Lead: CC-4 (measurement viability), DG-G3 (role-specific coverage).
  - Privacy / Compliance Lead: DG-T1 (audit-log transparency addition), DG-T2 (re-grant semantics), DG-T5.
  - Accessibility Lead: DG-T3 (multi-cue threshold), TPX-06 / TPX-10.
  - Clinical Advisor: DG-T4 (T-03 scope widening), TPX-06 / TPX-07 / TPX-08, CC-1.
- **Exit.** All questionnaires submitted by Day 4, 17:00.

### 3.3 Phase 3 — Sync workshop (Day 5, 90 minutes)

- **Agenda.** §7.
- **Output.** Per-DG draft resolution (default / alternate / reject) + any net-new amendments.

### 3.4 Phase 4 — Reconciliation (Days 6–7)

- **Activity.** Validation owner authors:
  - Amendment register (template §9.1) with every proposed change + rationale + cascade impact.
  - Sign-off memo (template §9.2).
- **Cross-review.** Mandatory stakeholders review the amendment register within 24 hours; any objection → returns to sync workshop (Day 7 PM slot).

### 3.5 Phase 5 — Sign-off + cascade (Day 8)

- **Activity.**
  - Each mandatory stakeholder signs the sign-off memo.
  - Validation owner applies amendments to PD-3005 and PD-3004; bumps both to v0.2.
  - §11 cascade checklist scheduled with owners + dates.
- **Exit.** v0.2 ratified; cascade tickets created.

### 3.6 Timeline

| Phase | Days | Duration |
|---|---|---|
| 1 kickoff | Day 0 | 60 min |
| 2 async | Days 1–4 | 4 days |
| 3 sync | Day 5 | 90 min |
| 4 reconciliation | Days 6–7 | 2 days |
| 5 sign-off + cascade | Day 8 | ~2 hours real-time |

Total: ~8 working days.

---

## 4. Stakeholder register

### 4.1 Mandatory signers (7)

Each holds veto on their domain; a veto cannot be overridden by the remaining signers.

| # | Role | Primary DGs | Veto domain |
|---|---|---|---|
| M-01 | Mobile Product Lead (validation owner) | DG-T1, DG-T5, CC-1 | Doctrine alignment with product strategy. |
| M-02 | Design Lead | DG-G1, DG-G2, CC-1 | Design-review operability. |
| M-03 | Engineering Lead | DG-T6, CC-2, CC-3 | Engineering feasibility + telemetry contract. |
| M-04 | QA Lead | DG-G3, CC-4 | Signal measurability + test coverage. |
| M-05 | Privacy / Compliance Lead | DG-T1 (audit-log addition), DG-T2, DG-T5 | Consent + scope + expiry semantics. |
| M-06 | Accessibility Lead | DG-T3, TPX-06, TPX-10 | Non-visual trust cues + contrast + target size. |
| M-07 | Clinical Advisor | DG-T4, TPX-06/07/08, CC-1 | Clinical safety of medical-content trust rendering. |

### 4.2 Advisory stakeholders (2, no veto)

| # | Role | Input focus |
|---|---|---|
| A-01 | Engineering Manager (iOS / Android platform) | Platform-specific rendering constraints (e.g. iOS haptics for undo, Android back-stack for profile switch). |
| A-02 | Content / Microcopy Lead | Tone-gate + microcopy semantic-shape review (§6 of PD-3004). |

### 4.3 Explicit absence — end-users

- Not represented in this validation. Rationale in §8.

### 4.4 Observers (optional)

- Authors of PD-2994 / PD-2991 / PD-2978 may observe sync workshop to absorb outcomes; no input authority.

### 4.5 Quorum rules

- **Sync workshop.** All 7 mandatory signers (or delegated proxy with sign-off authority) required; if any absent, workshop is rescheduled within 3 days.
- **Async questionnaire.** All 7 mandatory responses required by Day 4; absence = extension of async phase by 1 day; second absence = escalation to Product Lead + Head of Engineering for replacement.
- **Sign-off.** Unanimous among 7 mandatory signers. Any veto triggers §10 failure-mode handling.

---

## 5. Circulation bundle — 5 artefacts

Sent once, at kickoff, to all stakeholders.

| # | Artefact | Source | Format | Purpose |
|---|---|---|---|---|
| B-01 | PD-3005 — Trust Principles Register (v0.1) | `docs/product/mobile/pd-3005-mobile-trust-principles-register.md` | Markdown | Doctrine + anti-patterns + cross-register + DGs. |
| B-02 | PD-3004 — Trust Principles Guide (v0.1) | `docs/product/mobile/pd-3004-mobile-trust-principles-guide.md` | Markdown | Operational checklist + per-FG + worked examples + TPX sweep. |
| B-03 | DG matrix | §6 of this document | Table, prefilled | 10 DGs + 4 cross-cutting questions with default / alternate / reject options. |
| B-04 | Sign-off memo template | §9.2 of this document | Markdown | Signed at Phase 5. |
| B-05 | Amendment register template | §9.1 of this document | Markdown | Filled at Phase 4. |

### 5.1 Bundle distribution

- **Channel.** Shared drive + link in kickoff calendar invite.
- **Versioning.** Bundle is snapshot; no edits in-place during validation. Amendments flow through the register (B-05), not the source files until Phase 5.
- **Completeness check.** Validation owner confirms all 5 artefacts are linked + accessible before kickoff.

### 5.2 Reading order for first-time reviewers

- B-01 §§1–2 → B-02 §§1–2 → B-01 §4 (principle doctrine) → B-02 §§2–5 (checklist + worked + sweep) → B-03 DG matrix → B-04 + B-05 templates.
- Reviewers familiar with PD-2999 / PD-3000 / PD-3001 may skim §§1–2 and jump to DG matrix + their assigned primary focus (per §3.2).

---

## 6. Async questionnaire

### 6.1 Per-DG structure

For each DG, respondent answers the same 5 sub-questions.

- **Q-1.** Is the doctrine / guidance stated clearly? (yes / partially / no + comment)
- **Q-2.** Is the default correct? (yes / prefer alternate / prefer reject + comment)
- **Q-3.** Is the applicability scope right? (yes / narrower / wider + comment)
- **Q-4.** Is the cascade impact understood? (yes / needs discussion + comment)
- **Q-5.** Any dissent or risk to flag? (free text, optional)

### 6.2 DG matrix (10 entries from PD-3005 + PD-3004)

| ID | Source | Gate | Default | Alternate | Reject |
|---|---|---|---|---|---|
| DG-T1 | PD-3005 §12 | Are T-01..T-07 the right set? | 7 principles | Add T-08 audit-log transparency | Collapse to 6 (merge T-07 into T-04) |
| DG-T2 | PD-3005 §12 | T-07 re-grant disclosure sub-contract? | Expiry + revocation only | Add re-grant provenance | Silent on re-grant |
| DG-T3 | PD-3005 §12 | Colour-only distinction threshold? | Multi-cue mandatory | Two-cue acceptable | Colour + label sufficient |
| DG-T4 | PD-3005 §12 | T-03 non-medical clinical artefacts? | Medical only | Extend to all clinical artefacts | Tighten to prescriptions + labs only |
| DG-T5 | PD-3005 §12 | Trust-wins-in-scope rule correct? | Trust wins | UX wins with justification | Case-by-case without prior rule |
| DG-T6 | PD-3005 §12 | Audit-trail reachability ≤ 1 tap? | ≤ 2 taps (P-04) | ≤ 1 tap (tighter) | ≥ 3 taps acceptable |
| DG-T7 | PD-3005 §12 | TPX register complete? | 16 entries | Add TPX-17/18 | Merge duplicates |
| DG-G1 | PD-3004 §10 | 33-gate checklist right length? | 33 | 28 (consolidate CRC into T-*) | 36 (add 3 HG from PD-2995) |
| DG-G2 | PD-3004 §10 | Per-FG table exhaustive? | 18 FGs | Add FG-NOTIF, FG-ONBOARD | Tighten to 16 (merge PL-list/detail) |
| DG-G3 | PD-3004 §10 | Role-specific notes prescriptive? | Advisory | Per-role checklist | Remove §7 |

### 6.3 Cross-cutting questions (4)

| ID | Question |
|---|---|
| CC-1 | Does the trust bundle embed trust into mobile design logic *from the start* (parent AC of PD-3003)? Where is it still surface-layer vs substrate? |
| CC-2 | Are the operational levers (§4 of PD-3005) feasible for the current engineering stack + timeline? Any principle that cannot be implemented within the next 2 quarters? |
| CC-3 | Is the telemetry contract (§4 of PD-3005 operational levers; §15.5 of PD-3005 handoff) complete + implementable? |
| CC-4 | Are the ≥ 21 testable signals measurable with existing instrumentation, or do new instruments need to be built first? |

### 6.4 Dissent-flagging convention

- Dissent is recorded verbatim in Q-5; not summarised.
- A dissent flagged by a mandatory stakeholder surfaces to the sync workshop and to reconciliation (§3.4).
- A dissent flagged by an advisory stakeholder is noted but not blocking.

### 6.5 Submission mechanics

- **Channel.** Shared doc per stakeholder (one per role) or centralised form — validation-owner choice.
- **Deadline.** Day 4, 17:00.
- **Late handling.** §4.5 escalation rule.

---

## 7. Sync workshop — 90-minute agenda

| Block | Duration | Activity |
|---|---|---|
| 0. Room set-up + read-in | 5 min | Validation owner surfaces the DG matrix + top dissent from async. |
| 1. DG-T1 + DG-T4 (principle set + T-03 scope) | 15 min | Decide whether to add T-08; decide T-03 scope widening. |
| 2. DG-T2 + DG-T3 (re-grant + multi-cue) | 10 min | Close on re-grant disclosure policy; close on multi-cue threshold. |
| 3. DG-T5 + DG-T6 (arbitration + audit-trail reachability) | 10 min | Confirm trust-wins rule; decide 1-tap vs 2-tap audit-trail. |
| 4. DG-T7 + DG-G1 (TPX register + checklist length) | 10 min | Add / merge TPX entries; adjust checklist gate count. |
| 5. DG-G2 + DG-G3 (per-FG coverage + role notes) | 10 min | Add / merge FGs; close role-note prescriptiveness. |
| 6. CC-1..CC-4 (cross-cutting) | 15 min | Embed-from-the-start check; feasibility; telemetry; signal measurability. |
| 7. Net-new amendments + parking lot | 10 min | Anything outside the 10 DGs that surfaced during async. |
| 8. Close-out + next steps | 5 min | Validation owner confirms reconciliation owner + timing. |

### 7.1 Decision discipline

- Each DG closes with one of: *adopt default*, *adopt alternate with amendment*, *reject with rationale*, *park (cross-register DG for PD-3006)*.
- No DG closes with *TBD*.

### 7.2 Facilitation

- Validation owner facilitates; Design Lead takes rolling minutes in the amendment register template.
- 5-minute hard stops per block to respect the 90-minute envelope.

### 7.3 Escalation inside the workshop

- Any clinical-safety objection from Clinical Advisor halts the block, resolves, and resumes.
- Any compliance objection from Privacy / Compliance Lead likewise.

---

## 8. Explicit end-user cohort skip — rationale

### 8.1 Why skipped

- **Doctrinal validation, not usability.** This cycle ratifies *what trust states and anti-patterns exist*; end-user data does not directly resolve doctrinal completeness.
- **Substrate too abstract for user testing.** Users cannot evaluate *whether T-06 provenance is the right abstraction*; they can only evaluate whether a specific rendered surface feels trustworthy. That evaluation belongs downstream (per-feature usability during PD-3006 cycles + pre-release acceptance).
- **Time-to-graduation.** Including an end-user cohort would double the validation window (recruitment + testing + synthesis). v0.2 ratification is blocking PD-2994 v0.2 + PD-2978 ticket-template updates.
- **Safety surrogate.** Clinical Advisor is mandatory (M-07); compliance surrogate via Privacy / Compliance Lead (M-05); accessibility surrogate via Accessibility Lead (M-06). The mandatory stakeholder panel covers the risk surfaces end-users would flag.
- **Precedent.** PD-3001 (UX-principle validation) applied the same skip; no downstream harm observed.

### 8.2 What replaces end-user input

- **Per-feature usability testing in PD-3006 cycles.** Each trust-principle operational lever is evaluated in context on its first real surface; evidence feeds amendments.
- **Pre-release acceptance.** PD-2994 + subsequent release tickets bake in trust-rendering acceptance tests with real users before production.
- **Field telemetry.** Post-release, §4 signals in PD-3005 (undo-rate, expiry-render coverage, active-profile disclosure) monitored via telemetry; anomalies feed PD-3006 triage.

### 8.3 When to reconsider

- If ≥ 3 trust-principle amendments in PD-3006 cycles originate from field-telemetry anomalies, re-open the question of whether an end-user cohort should join doctrinal cycles.
- If a new clinical-safety edge-case (e.g. paediatric consent, cognitive-impairment consent) arises outside the current principle set, end-user research is required separately of this validation.

---

## 9. Amendment register + sign-off memo templates

### 9.1 Amendment register template

Filled during sync workshop + reconciliation.

```markdown
# Amendment register — PD-3005 + PD-3004 v0.1 → v0.2

## Amendments from DG resolutions

| # | Source DG | Resolution | Change to PD-3005 | Change to PD-3004 | Cascade impact | Author | Rationale |
|---|---|---|---|---|---|---|---|
| A-01 | DG-T1 | adopt default / alternate / reject | … | … | PD-2999 / PD-2994 / PD-2978 | … | … |
| A-02 | DG-T2 | … | … | … | … | … | … |

## Net-new amendments (outside DG matrix)

| # | Source | Change | Cascade impact | Author | Rationale |
|---|---|---|---|---|---|
| N-01 | sync workshop §7 parking lot | … | … | … | … |

## Parked cross-register DGs (for PD-3006)

| # | Source | Rationale for parking |
|---|---|---|
| P-01 | … | Cross-register with PD-2999; requires joint UX + trust cycle. |

## Ratified version stamps

- PD-3005: v0.1 → v0.2 (date: …)
- PD-3004: v0.1 → v0.2 (date: …)
```

### 9.2 Sign-off memo template

```markdown
# Sign-off memo — Mobile Trust Principles (PD-3005 + PD-3004) v0.2

**Date.** …
**Validation owner.** …
**Cycle.** PD-3007 5-phase workflow, Days 0–8.

## Ratified bundle

- PD-3005 — Mobile Trust Principles Register — v0.2
- PD-3004 — Mobile Trust Principles Guide — v0.2

## DG resolutions

- DG-T1: …
- DG-T2: …
- DG-T3: …
- DG-T4: …
- DG-T5: …
- DG-T6: …
- DG-T7: …
- DG-G1: …
- DG-G2: …
- DG-G3: …

## Cross-cutting resolutions

- CC-1 embed-from-the-start: …
- CC-2 feasibility: …
- CC-3 telemetry contract: …
- CC-4 signal measurability: …

## Amendments applied

See amendment register — `docs/product/mobile/pd-3007-amendment-register-v0-2.md`.

## Parked for PD-3006

See amendment register §parked.

## Cascade

See §11 of PD-3007 post-sign-off cascade checklist — scheduled with owners + dates.

## Signatures

| Role | Name | Signed | Date |
|---|---|---|---|
| Mobile Product Lead | | | |
| Design Lead | | | |
| Engineering Lead | | | |
| QA Lead | | | |
| Privacy / Compliance Lead | | | |
| Accessibility Lead | | | |
| Clinical Advisor | | | |
```

---

## 10. Failure modes

### 10.1 F-01 — Mandatory stakeholder unavailable

- **Symptom.** Missed async questionnaire or sync workshop no-show.
- **Trigger.** Illness, scheduling conflict, role vacancy.
- **Mitigation.** §4.5 quorum rule. Second absence escalates to Product Lead + Head of Engineering to appoint replacement with veto authority.
- **Impact if unmitigated.** Validation pauses; v0.2 graduation blocked.

### 10.2 F-02 — Unresolvable veto

- **Symptom.** A mandatory stakeholder vetoes a default + alternate + reject path for a DG.
- **Trigger.** Fundamental disagreement on doctrine (e.g. T-03 scope, T-05 reversibility default).
- **Mitigation.**
  - Sync-workshop break-out; re-engage with revised options within 48 hours.
  - If still unresolved after 48 hours, escalate to Mobile Product Lead + CTO for arbitration.
  - Final fallback: park the disputed DG for PD-3006; ratify v0.2 around it.
- **Impact if unmitigated.** Partial v0.2 ratification (DG parked).

### 10.3 F-03 — Clinical-safety objection surfaces late

- **Symptom.** Clinical Advisor raises a blocking objection during reconciliation (Phase 4), not Phase 2.
- **Trigger.** Late access to the bundle, or interaction between principles that only becomes apparent during reconciliation.
- **Mitigation.** Clinical-safety objection halts reconciliation; validation reverts to an abbreviated sync (30 min) to close the specific objection; reconciliation resumes within 24 hours.
- **Impact if unmitigated.** v0.2 ratified with unsafe medical rendering; reputational + regulatory risk.

### 10.4 F-04 — Scope creep into PD-3006 refinement

- **Symptom.** Sync workshop tries to resolve cross-register UX × trust disputes not on the DG matrix.
- **Trigger.** Natural gravitational pull of collocated stakeholders.
- **Mitigation.** Facilitator parks any cross-register dispute in the register’s *parked DGs* column with a single-line summary; does not resolve in-cycle.
- **Impact if unmitigated.** Workshop runs over; some DGs unaddressed; reconciliation overloaded.

### 10.5 F-05 — Telemetry / feasibility gap revealed post-ratification

- **Symptom.** Engineering discovers in post-sign-off cascade that a T-* operational lever is not implementable with the current stack.
- **Trigger.** CC-2 / CC-3 under-investigated during async.
- **Mitigation.** Trigger immediate PD-3006 amendment cycle (emergency track) to downgrade the operational-lever statement from *mandatory* to *planned*, with a timeline.
- **Impact if unmitigated.** Principles rendered un-enforceable in production; trust-rendering drifts from doctrine; credibility erosion.

---

## 11. Post-sign-off cascade checklist (15 steps)

Scheduled during Phase 5; tracked in Jira with owner + target date per step.

| # | Step | Owner | Target |
|---|---|---|---|
| 1 | Apply amendments to PD-3005 v0.2 | Validation owner | Day 8 |
| 2 | Apply amendments to PD-3004 v0.2 | Validation owner | Day 8 |
| 3 | Publish sign-off memo to shared drive | Validation owner | Day 8 |
| 4 | Post Jira close-out on PD-3007 with v0.2 link | Validation owner | Day 8 |
| 5 | File cascade tickets for PD-3005 §11 (C-01..C-08) | Mobile Product Lead | Day 9 |
| 6 | File cascade tickets for PD-3004 §9 (CG-01..CG-06) | Mobile Product Lead | Day 9 |
| 7 | Update PD-2999 §8 APX-03 / APX-05 / APX-08 with TPX cross-links | UX-principles author | Week 2 |
| 8 | Update PD-3000 §6 anti-pattern sweep with TPX cross-links | UX-principles author | Week 2 |
| 9 | Schedule PD-2994 v0.2 trust-rendering AUI update | PD-2994 author | Week 2 |
| 10 | Update PD-2978 ticket template with §2 trust checklist | PM author | Week 3 |
| 11 | Convert CI-enforceable TPX-* (TPX-03, 11, 16) into automated test shapes | QA Lead | Week 3 |
| 12 | Update Clinical-advisor review SOP with §5.9 clinical-advisor TPX-* subset | Clinical Advisor | Week 3 |
| 13 | Confirm telemetry contract with engineering (`trust.*` events) | Engineering Lead | Week 3 |
| 14 | Schedule PD-3006 intake cycle for parked DGs | PD-3006 owner | Week 4 |
| 15 | Announce v0.2 ratification to broader product + engineering orgs | Validation owner | Week 4 |

### 11.1 Tracking

- Cascade tickets created per step 5 + 6 are tagged `trust-bundle-v0.2-cascade`.
- Weekly status check in the standing mobile product sync until all 15 steps are Done.
- Any step slipping by > 1 week triggers escalation to Mobile Product Lead.

### 11.2 Closure

- Checklist is considered closed when all 15 steps are Done; closure recorded in the shared drive alongside the sign-off memo.

---

## 12. Known limitations

1. **Timeline is aspirational.** The ~8-day envelope assumes mandatory stakeholder availability; realistic padding is +2 days.
2. **No formal end-user cohort.** Compensating mechanisms described in §8.2 are scheduled, not yet executed.
3. **Amendment register is flat, not versioned.** Multiple amendments to the same field require manual merge in Phase 4.
4. **Telemetry contract is declarative.** Engineering-feasibility check relies on Engineering Lead’s attestation; no formal feasibility review in-cycle.
5. **Cross-register UX × trust dispute handling is *parking only* in-cycle.** Actual resolution depends on PD-3006 being operational.
6. **Institutional (SH-IN) + partner trust not validated here.** Mobile-only scope.
7. **Clinical-advisor spot-check coverage limited.** The 3 CI-enforceable + 3 clinical TPX items (per PD-3004 §5.9) are in-scope; broader clinical-safety audit deferred to PD-3006 quarterly cycle.
8. **Workshop minutes template not provided.** Validation owner improvises using amendment register template as the minute-capture surface.

---

## 13. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Relationship to PD-3001 (§2). ✓
3. 5-phase workflow with timeline (§3). ✓
4. Stakeholder register with 7 mandatory signers + advisory + observers + quorum rules (§4). ✓
5. 5-artefact circulation bundle + distribution + reading order (§5). ✓
6. Per-DG async questionnaire covering all 10 DGs + 4 cross-cutting questions + dissent-flagging convention (§6). ✓
7. 90-minute sync workshop agenda + decision discipline + facilitation + in-workshop escalation (§7). ✓
8. Explicit end-user cohort skip with rationale + compensating mechanisms + re-open criteria (§8). ✓
9. Amendment register + sign-off memo templates (§9). ✓
10. 5 failure modes with triggers, mitigations, impact-if-unmitigated (§10). ✓
11. 15-step post-sign-off cascade checklist with owners + targets + tracking + closure (§11). ✓
12. Known limitations (§12). ✓

All 12 checked.

---

## 14. Handoff

### 14.1 To PD-3006 (refinement protocol)

- Parked cross-register DGs (per amendment register §parked) feed the first PD-3006 cycle.
- Emergency-track trigger example (F-05 telemetry / feasibility gap) documented here for inheritance.
- Amendment register schema (§9.1) carried forward.

### 14.2 To PD-2994 (UI architecture)

- Post-v0.2 ratification, PD-2994 v0.2 work ingests trust-rendering AUI patterns (ownership row, draft chrome, scope badge, expiry chrome, provenance expansion).
- Cascade step 9.

### 14.3 To PD-2978 (ticket template)

- §2 design-review checklist of PD-3004 becomes the self-scoring section.
- Cascade step 10.

### 14.4 To PD-2999 / PD-3000 (UX principles + guide)

- APX ↔ TPX cross-links updated per cascade steps 7 + 8.
- First MINOR bumps after trust-bundle v0.2.

### 14.5 To QA

- CI-enforceable TPX-* automated tests scheduled per cascade step 11.
- Signal-measurement tooling gaps logged in PD-3006 intake for quarterly cycle.

### 14.6 To Engineering

- Telemetry contract confirmation per cascade step 13.
- Undo-window backend + state-field first-class-ness captured in engineering backlog.

### 14.7 To Clinical Advisor + Privacy / Compliance Lead

- SOP updates per cascade step 12.
- Continued veto authority in PD-3006 cycles on trust doctrine.

### 14.8 To future validation-cycle authors

- Structural parity with PD-3001 is deliberate; maintain it for future register validations (e.g. mobile performance principles, mobile localisation principles).
- Divergences (Clinical Advisor mandatory, end-user skip rationale tie-in) are domain-specific; document them explicitly rather than implicitly.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3007 | 2026-04-22 | Initial validation playbook for the mobile trust bundle (PD-3005 + PD-3004) v0.1 → v0.2. §§1–2 purpose + non-goals + relationship to PD-3001 (parity + divergences + co-validation clause). §3 5-phase workflow (kickoff / async / sync / reconciliation / sign-off + cascade) over ~8 working days. §4 stakeholder register with 7 mandatory signers (Mobile Product Lead, Design Lead, Engineering Lead, QA Lead, Privacy / Compliance Lead, Accessibility Lead, Clinical Advisor) + 2 advisory + observers + quorum rules. §5 5-artefact circulation bundle (PD-3005, PD-3004, DG matrix, sign-off memo template, amendment register template) + distribution + reading order. §6 per-DG async questionnaire covering all 10 DGs (DG-T1..T7 + DG-G1..G3) + 4 cross-cutting questions (CC-1 embed-from-the-start, CC-2 feasibility, CC-3 telemetry, CC-4 measurability) + dissent-flagging convention. §7 90-minute sync workshop agenda with 8 blocks, decision discipline, facilitation, in-workshop escalation. §8 explicit end-user cohort skip with 5-point rationale, 3 compensating mechanisms, 2 re-open criteria. §9 amendment register + sign-off memo templates. §10 5 failure modes (F-01 stakeholder unavailable, F-02 unresolvable veto, F-03 late clinical-safety objection, F-04 scope creep into PD-3006, F-05 post-ratification feasibility gap). §11 15-step post-sign-off cascade checklist with owners + targets + tracking + closure. §12 8 known limitations. §13 self-acceptance (12 ✓). §14 handoff to PD-3006 / PD-2994 / PD-2978 / PD-2999 / PD-3000 / QA / Engineering / Clinical Advisor / Privacy Lead / future validation-cycle authors. |
