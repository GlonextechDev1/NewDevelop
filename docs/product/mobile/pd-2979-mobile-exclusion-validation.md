# PD-2979 — Mobile Exclusion Validation Playbook

> **Parent story:** [PD-2976 — Task 1.3 — Define What Should NOT Be Mobile-Heavy](https://glonextech.atlassian.net/browse/PD-2976)
> **Subtask:** [PD-2979 — Validate Exclusion List with Stakeholders](https://glonextech.atlassian.net/browse/PD-2979) (terminal subtask)
>
> **Sibling subtasks under PD-2976 (upstream inputs, all shipped):**
>
> - [PD-2981 — Mobile Exclusion Criteria Framework](./pd-2981-mobile-exclusion-criteria.md) v0.1.
> - [PD-2980 — Exclusion Rationale Register](./pd-2980-mobile-exclusion-rationale.md) v0.1.
> - [PD-2977 — Mobile Feature Audit](./pd-2977-mobile-feature-audit.md) v0.1.
> - [PD-2978 — Mobile Product Documentation Updates](https://glonextech.atlassian.net/browse/PD-2978) v0.2 bundle (PD-2967 v0.2 · PD-2968 v0.2 · PD-2969 v0.2 · PD-2974 v0.2 · PD-2975 v0.2 · ticket template v0.1).
>
> **Parent AC (verbatim):** *“mobile scope is protected from web bloat.”*
>
> **Role of this document.** PD-2979 is the **terminal subtask** under PD-2976. It does not author new scope content; it defines the **process** by which the PD-2981 / PD-2980 / PD-2977 / PD-2978 outputs are ratified by stakeholders and locked into doctrine. On PD-2979 sign-off, the v0.2 bundle is ratified and PD-2976 closes.

---

## 1. Purpose

### 1.1 What this document is

A **stakeholder validation playbook** — a workflow definition, not a feature design. Prescribes:

1. A **5-phase validation workflow** (pre-circulation → async circulation → synchronous walkthrough → amendment → publication) with explicit durations and gates.
2. A **stakeholder register** naming 7 mandatory + 3 advisory roles, each with a defined review scope and sign-off authority.
3. A **circulation bundle** of 9 artefacts with reading-time estimates and a recommended reading order.
4. **Review questionnaires** — a 40-point async questionnaire plus a 2-hour synchronous walkthrough agenda.
5. **Decision gates** — 7 aggregated ratification questions aggregated from upstream flags.
6. An **amendment register** and **sign-off memo** template.
7. **Failure modes** — 6 scenarios with escalation paths.
8. A **self-acceptance gate** confirming the playbook is executable.

### 1.2 What this document is NOT

- **Not new scope content.** PD-2979 does not re-derive PD-2967 exclusions, PD-2981 dimensions, or PD-2974 scoring. The content is in the upstream artefacts; this document governs their ratification.
- **Not a retrospective on PD-2981 design choices.** The rubric and verdict taxonomy are treated as ratified once this document closes; retrospective review would be a separate story.
- **Not an end-user cohort playbook.** Scope exclusion ratification is a stakeholder-doctrine decision, not a user-experience decision (see §7 for the explicit skip rationale). PD-2972 covered the end-user cohort for affirmative use cases; PD-2979 deliberately does not replicate that arm.
- **Not automated.** Every phase is human-mediated. Scripts and templates in this document are supports, not substitutes.

### 1.3 Workflow position

PD-2976 runs a five-step workflow: **criteria → rationale → audit → propagate → validate**. This document is step 5 — *validate*. It is the **last** subtask; on sign-off, PD-2976 parent closes.

### 1.4 Audience

- **Primary.** Product Manager (facilitator) + 7 mandatory signers (§3).
- **Secondary.** 3 advisory reviewers (§3).
- **Tertiary.** Downstream consumers who will treat the ratified bundle as doctrine (engineers at grooming; PMs at ticket refinement; designers at scope review).

### 1.5 How to read this document

- **If you are the PM facilitating.** Read §2 workflow, §4 circulation, §5 questionnaires, §8 amendment register in full. Use §10 sign-off memo template as the final artefact.
- **If you are a mandatory signer.** Read §3 to confirm your review scope, then receive the circulation bundle (§4) and complete the async questionnaire (§5.1).
- **If you are an advisory reviewer.** Read §3.2 to confirm your advisory scope; you may contribute written feedback but do not sign.
- **If you are a downstream consumer.** Once §10 is signed, read the ratified v0.2 bundle as doctrine.

---

## 2. 5-phase workflow

### 2.1 Phase summary

| Phase | Duration | Output | Gate |
|---|---|---|---|
| 1 — Pre-circulation prep | 2 business days | Bundle assembled; recipients confirmed | PM sign-off on bundle completeness |
| 2 — Async circulation | 5 business days | Written feedback from every mandatory signer | 100 % mandatory-signer response rate |
| 3 — Synchronous walkthrough | 2 hours (one session) | Verbal debate; consensus or deferred items | Quorum ≥ 5 of 7 mandatory signers present |
| 4 — Amendment register + sign-off memo | 3 business days | Amendment register populated; memo drafted | Amendments re-circulated if material |
| 5 — Publication + doctrine lock | 1 business day | v0.2 artefacts marked *ratified*; PD-2976 closes | All 7 mandatory signers sign |

**Total end-to-end.** ~11 business days (~2.5 weeks) from Phase 1 kickoff to doctrine lock. Accelerated path possible if async phase returns feedback early (minimum ~7 business days).

### 2.2 Phase 1 — Pre-circulation prep (2 business days)

**Owner.** PM.

**Tasks.**

1. Confirm the circulation bundle (§4) is complete and links resolve.
2. Confirm all 7 mandatory signers are available in the 5-day async window; reschedule if any is unavailable (no substitution for mandatory roles).
3. Send calendar invite for the Phase 3 synchronous walkthrough (2 hours, scheduled on business day 7 or 8 post-kickoff).
4. Pre-load the async questionnaire (§5.1) in a shared workspace document, with a per-signer response section.
5. Post a kickoff announcement referencing this playbook and linking the circulation bundle.

**Gate to advance.** PM self-certifies bundle completeness + recipients confirmed.

### 2.3 Phase 2 — Async circulation (5 business days)

**Owner.** PM monitors; mandatory signers execute.

**Tasks.**

1. Each mandatory signer reads their assigned artefacts (§4) and completes the async questionnaire (§5.1). Estimated reading time: 3–5 hours per signer across the full bundle.
2. PM posts a day-3 check-in reminder in the shared workspace.
3. PM posts a day-5 deadline reminder 4 hours before cutoff.
4. PM aggregates async feedback into a consolidated pre-read document for Phase 3.

**Gate to advance.** 100 % mandatory-signer questionnaire response rate. If < 100 %, PM escalates (§9.1).

### 2.4 Phase 3 — Synchronous walkthrough (2 hours)

**Owner.** PM facilitates; all mandatory signers attend.

**Agenda.** See §5.2 for the 2-hour timeboxed walkthrough agenda.

**Tasks.**

1. PM walks the consolidated pre-read document from Phase 2.
2. Mandatory signers debate decision gates (§6) in turn.
3. PM records consensus, deferred items, or unresolved disputes in the amendment register (§8) in real time.
4. PM closes the session with the amendment summary and confirms next steps.

**Gate to advance.** Quorum ≥ 5 of 7 mandatory signers present. If < 5, reschedule (§9.3).

### 2.5 Phase 4 — Amendment register + sign-off memo (3 business days)

**Owner.** PM drafts; authors of upstream artefacts edit.

**Tasks.**

1. PM finalises the amendment register (§8) with all Phase 3 outcomes.
2. For each amendment, PM identifies the target artefact (PD-2967 v0.3, PD-2968 v0.3, PD-2974 v0.3, PD-2981 v0.2, etc.) and opens a follow-up ticket to author the amendment.
3. PM drafts the sign-off memo (§10) with amendment outcomes + per-signer sign-off rows.
4. If any amendment is material (changes a verdict, adds/removes a PD-2967 entry, or restructures PD-2981 rubric), PM re-circulates for a **24-hour async confirmation** before proceeding to Phase 5.

**Gate to advance.** Amendment register finalised; material amendments re-confirmed.

### 2.6 Phase 5 — Publication + doctrine lock (1 business day)

**Owner.** PM.

**Tasks.**

1. PM collects signatures on the §10 memo (digital ok).
2. PM updates the v0.2 artefacts to v0.3 (or, for amendments that land as a PD-2981 v0.2, the rubric doc) with the ratified status noted in each changelog.
3. PM posts a *ratification announcement* in the PD-2976 story with a link to the signed memo.
4. PM transitions PD-2979 to Done.
5. PM transitions PD-2976 parent to Done with a roll-up comment summarising the ratified bundle.

**Gate to advance.** All 7 mandatory signers signed; no material amendment outstanding.

---

## 3. Stakeholder register

### 3.1 Mandatory signers (7 roles)

Every mandatory signer must sign for PD-2979 to close.

| Role | Review scope | Sign-off authority |
|---|---|---|
| Mobile Product Lead | Full bundle; accepts verdicts for the mobile product identity | Veto on any verdict |
| Clinical-Ops Lead | PD-2967 HS / CDS zones + PD-2981 D1 regulatory dimension + PD-2970 §4.1 anti-intent | Veto on clinical-facing entries (HS-*, CDS-*, HS-11) |
| Compliance Advisor | PD-2981 D1 regulatory + PD-2967 D1=2 override entries + AP-12 portability pipeline | Veto on regulatory-touching entries; escalates to Legal if needed |
| Engineering Lead | PD-2975 §6 infrastructure clusters + v1 scope boundaries + PD-2974 blocker scoring | Veto on engineering-infeasible verdicts |
| Design Lead | PD-2981 D4 posture + D6 input-density + PD-2969 treatment pairs + mobile UX ergonomics | Veto on posture / ergonomics verdicts |
| Customer-Support Lead | PD-2967 AP-10 / AP-11 / AP-13 + PD-2974 P-15 candidate (end-user support) + ticket-template review-gate | Veto on support-surface verdicts |
| Program Manager | PD-2976 process integrity + sign-off memo + amendment register + doctrine lock | Process veto only; does not vote on content |

### 3.2 Advisory reviewers (3 roles)

Advisory reviewers contribute written feedback but do not sign. Their input is surfaced in Phase 3 via the PM.

| Role | Review scope |
|---|---|
| Clinical Advisor (external / part-time) | Cross-check PD-2967 HS / CDS rationale against clinical practice norms |
| Partner-relations Lead | Cross-check exclusions that partners have requested (NX-01 clinician views, NX-02 moderated chat, NX-05 care-coordination workflow) |
| Legal Advisor (external) | Cross-check D1 regulatory framing; engaged only on Compliance Advisor escalation |

### 3.3 Out of scope (explicitly not signers)

- **Individual engineers, designers, or PMs outside the 7 mandatory roles.** They may consume the ratified bundle but do not sign.
- **External partners** (beyond Partner-relations advisory). Partner ratification happens through the Partner-relations Lead, not directly.
- **End users.** See §7 — end-user cohort is deliberately out of scope for this subtask.

---

## 4. Circulation bundle

### 4.1 Artefacts (9 documents)

| Doc ID | Artefact | File | Size | Reading time |
|---|---|---|---|---|
| A1 | PD-2981 v0.1 — Exclusion Criteria Framework | [pd-2981-mobile-exclusion-criteria.md](./pd-2981-mobile-exclusion-criteria.md) | ~400 lines | 25 min |
| A2 | PD-2980 v0.1 — Exclusion Rationale Register | [pd-2980-mobile-exclusion-rationale.md](./pd-2980-mobile-exclusion-rationale.md) | 659 lines | 45 min |
| A3 | PD-2977 v0.1 — Mobile Feature Audit | [pd-2977-mobile-feature-audit.md](./pd-2977-mobile-feature-audit.md) | 578 lines | 40 min |
| A4 | PD-2967 v0.2 — Scope Exclusions | [pd-2967-mobile-scope-exclusions.md](./pd-2967-mobile-scope-exclusions.md) | 552 lines | 35 min (v0.1 known; read v0.2 §6.3 delta) |
| A5 | PD-2968 v0.2 — Use Cases | [pd-2968-mobile-use-cases.md](./pd-2968-mobile-use-cases.md) | 557 lines | 25 min (v0.1 known; read v0.2 §6.5 delta) |
| A6 | PD-2969 v0.2 — Mobile-vs-Web Differentiators | [pd-2969-mobile-vs-web-differentiators.md](./pd-2969-mobile-vs-web-differentiators.md) | 710 lines | 25 min (v0.1 known; read v0.2 §9.5 delta) |
| A7 | PD-2974 v0.2 — Use Case Prioritisation | [pd-2974-mobile-use-case-prioritization.md](./pd-2974-mobile-use-case-prioritization.md) | 497 lines | 20 min (v0.1 known; read v0.2 §4b delta) |
| A8 | PD-2975 v0.2 — Use Case Feature Map | [pd-2975-mobile-use-case-feature-map.md](./pd-2975-mobile-use-case-feature-map.md) | 625 lines | 20 min (v0.1 known; read v0.2 §12b delta) |
| A9 | PD-2978 — Backlog-Ticket Template | [pd-2978-mobile-feature-ticket-template.md](./pd-2978-mobile-feature-ticket-template.md) | 116 lines | 10 min |

**Total reading time (full bundle).** ~3 hours 45 minutes.
**Abbreviated reading (v0.2 deltas only, assuming v0.1 context is known).** ~2 hours.

### 4.2 Recommended reading order

1. **A9 (template)** first — 10 min. Gives the operational context for why validation matters.
2. **A1 (PD-2981)** second — 25 min. Framework grounding.
3. **A2 (PD-2980)** third — 45 min. Applies the framework to the existing register.
4. **A3 (PD-2977)** fourth — 40 min. Applies the framework to the affirmative side.
5. **A4 (PD-2967 v0.2)** fifth — 35 min. Canonical doctrine.
6. **A5 → A8** (v0.2 deltas only) — ~1 hour 30 min. Propagated amendments.

### 4.3 Per-signer reading assignment (abbreviated path)

| Signer | Required | Optional |
|---|---|---|
| Mobile Product Lead | A1, A2, A3, A4, A7, A8 | A5, A6, A9 |
| Clinical-Ops Lead | A1, A2 (HS/CDS rows), A4 (§3 + §6.1 + §6.3 HS-11) | A3, A8 |
| Compliance Advisor | A1 (D1 dim), A2 (D1=2 entries + AP-12), A4 (AP-12 + RP zone) | A3 |
| Engineering Lead | A1 (D4 + D6), A3 (§5 infrastructure), A8 (§12b) | A7 |
| Design Lead | A1 (D4 + D6), A6 (full), A9 | A5, A8 |
| Customer-Support Lead | A1 (D3 audience), A2 (AP-06 + AP-10), A3 (§6 NX-01/02/03/05 + §7 WL-01/04/05), A4 (AP-10/11/13), A9 | A7 (P-15) |
| Program Manager | Full bundle at skim depth | n/a |

---

## 5. Review questionnaires

### 5.1 Async questionnaire (40 points)

Distribute via the shared workspace with a per-signer response section. Each question is answered *Agree / Disagree / Abstain / Needs-discussion*. For *Disagree* and *Needs-discussion*, a written rationale is required.

**Section A — Framework integrity (PD-2981). 8 points.**

1. D1 Regulatory dimension is correctly specified and correctly scaled 0 / 1 / 2.
2. D2 Pillar dimension is correctly specified.
3. D3 Audience, D4 Posture, D5 Session-length, D6 Input density are correctly specified.
4. Override rules (D1=2, D2=2 → auto-Exclude-permanent) are correctly load-bearing.
5. 5-verdict taxonomy (Include-full / Include-scoped / Include-bridged / Exclude-v.next-revisit / Exclude-permanent) is correctly specified.
6. 9-step decision tree is reproducible from the rubric.
7. 7 worked examples in PD-2981 are consistent with the rubric.
8. No dimension is redundant or dead weight.

**Section B — Rationale register (PD-2980). 8 points.**

9. 27-agreement entries are correctly aligned with PD-2967 v0.1 framing.
10. 6 RF-03 family discrepancies are correctly identified as *feature-name vs. data-need* distinctions.
11. 2 rubric-limit discrepancies (DT-05 / DT-08) are correctly identified as category-does-not-map cases.
12. Override-trigger distribution (12 × D1=2, 15 × D2=2) is correctly surfaced.
13. Adjacent-included audit is accurate (32 / 35 entries have user-facing analogs).
14. AP-10 new-entry proposal is correctly justified.
15. RF-03 position paper proposes the right resolution (PD-2967 wording softening + PD-2981 D7 amendment).
16. No override mechanism weakening is proposed.

**Section C — Feature audit (PD-2977). 8 points.**

17. 14 P-IDs scoring Include-full or Include-scoped is correctly derived.
18. 9 infrastructure clusters scoring Include-full is correctly derived.
19. 5 new-exclusions candidates (HS-11 / AP-11 / AP-12 / AP-13 / DT-09) are correctly surfaced.
20. 5 watch-list features are correctly band-placed.
21. 3 latent-priority candidates (P-15 / P-16 / P-17) are correctly identified.
22. Framework-calibration report (98.5 % override specificity, 86.2 % combined agreement) is correctly derived.
23. PD-2969 surface-inversion reconciliation surfaces no orphan bridges.
24. Adjacent-included currency audit is accurate.

**Section D — Propagation (PD-2978 bundle). 8 points.**

25. PD-2967 v0.2 correctly folds 6 new entries.
26. PD-2968 v0.2 SY cluster correctly closes anchor gaps.
27. PD-2969 v0.2 correctly adds DT-09 + cluster extensions.
28. PD-2974 v0.2 scoring for P-15 / P-16 / P-17 is correct.
29. PD-2975 v0.2 inversion-table amendments are correct.
30. Backlog-ticket template correctly operationalises the framework at ticket creation.
31. v1 T0 / T1 scope is confirmed unchanged by the v0.2 bundle.
32. No shipping-behaviour change is introduced at v1.

**Section E — Decision gates. 8 points.**

33. 6 new PD-2967 entries (AP-10, HS-11, AP-11, AP-12, DT-09, AP-13) — ratify.
34. 5 new PD-2968 SY-cluster entries — ratify.
35. P-15 candidate — ratify as T2 / scope-override to T1 / reject.
36. P-16 candidate — ratify as T2 / scope-override to T1 / reject.
37. P-17 candidate — ratify as T2 / scope-override to T1 / reject.
38. PD-2981 v0.2 D7 amendment (category-does-not-map override for DT-05 / DT-08) — ratify.
39. RF-03 wording softening (DT-01..DT-07 + DT-09) — ratify.
40. Backlog-ticket template adoption as canonical creation-seam mechanism — ratify.

### 5.2 Synchronous walkthrough agenda (2 hours)

| Timebox | Agenda item | Lead |
|---|---|---|
| 0:00–0:10 | Framing + AC reminder + process-gate summary | PM |
| 0:10–0:35 | Section A — Framework integrity. Resolve Disagree / Needs-discussion items | PM + Mobile Product Lead |
| 0:35–0:55 | Section B — Rationale register. Focus on RF-03 family resolution | PM + Compliance Advisor + Clinical-Ops Lead |
| 0:55–1:15 | Section C — Feature audit. Focus on 5 new-exclusions candidates | PM + Customer-Support Lead + Design Lead |
| 1:15–1:35 | Section D — Propagation. Focus on anchor-gap closures + template adoption | PM + Engineering Lead + Design Lead |
| 1:35–1:55 | Section E — Decision gates. Vote per-item (Q33..Q40) | All signers |
| 1:55–2:00 | Amendment register summary + next-steps + sign-off memo walkthrough | PM |

**Walkthrough discipline.** Each Disagree / Needs-discussion item is timeboxed at 3 minutes for the opener + 2 minutes per signer for a round. If unresolved after 10 minutes, PM escalates to Phase 4 amendment (deferred decision) and moves on.

---

## 6. Decision gates (aggregated)

8 ratification decisions, inherited from PD-2980 §13.3, PD-2977 §12, and PD-2978 comment. Each has a default, an alternate, and a reject option. Phase 3 Section E vote determines outcome.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-1 | 6 new PD-2967 entries (AP-10, HS-11, AP-11, AP-12, DT-09, AP-13) | Ratify all 6 as Exclude-permanent | Ratify a subset; defer the rest pending rework | Reject; entries stay in backlog as unratified proposals |
| DG-2 | 5 new PD-2968 SY-cluster entries | Ratify all 5 | Ratify a subset | Reject; P-01 / P-02 / P-11 retain anchor gaps |
| DG-3 | P-15 end-user support | Ratify as T2 (v1.x) | Scope-override to T1 (v1) | Reject as not-a-use-case |
| DG-4 | P-16 trusted-contact permission | Ratify as T2 | Scope-override to T1 (if T=5 identity-defining judgement applies) | Reject |
| DG-5 | P-17 travel export | Ratify as T2 | Scope-override to T1 (if Continuity-defining judgement applies) | Reject |
| DG-6 | PD-2981 v0.2 D7 amendment (category-does-not-map override) | Ratify; schedule PD-2981 v0.2 authoring | Amend further before adopting | Reject; DT-05 / DT-08 remain under current framing |
| DG-7 | RF-03 wording softening (DT-01..DT-07 + DT-09) | Ratify | Soften further / tighten | Reject; PD-2967 v0.2 §6.3.1 reverts |
| DG-8 | Backlog-ticket template adoption | Ratify as canonical creation-seam mechanism | Adopt as recommended (not required) | Reject; keep free-form tickets |

### 6.1 Expected-outcome analysis (pre-meeting)

- **DG-1.** High probability of ratify-all; NX-01 (HS-11) may prompt the longest discussion. If Partner-relations Lead (advisory) flags partner pressure for clinician views, expect a clarifying sub-debate about the *user-half-here / clinician-half-there* kernel.
- **DG-2.** High probability of ratify-all. Anchor-gap closure is low-risk.
- **DG-3.** Expect ratify-as-T2 (default). P-15 addresses an unclaimed adjacency; v1.x timing is sufficient.
- **DG-4.** **Highest-risk gate.** P-16 has T=5 + M=5 which could trigger scope-override-to-T1. Engineering-feasibility (B=1 means no dependency blockers, but the flow itself is non-trivial) may push back. **Outcome likely split.**
- **DG-5.** Expect ratify-as-T2 (default). CON-03 is convenience-adjacent to v1 P-12 PDF share.
- **DG-6.** Expect ratify. D7 amendment is low-risk conceptual addition.
- **DG-7.** Expect ratify. Wording-softening is documentation-only.
- **DG-8.** Expect ratify-as-canonical. Customer-Support Lead may request a simpler template variant for support-surface tickets (not a blocker).

### 6.2 Non-gate items (informational)

- **Watch-list cadence (quarterly)** — stakeholder confirms cadence at Phase 3 informally; no formal vote.
- **PD-2968 v0.3 folding of WL-02 / WL-03 as ratified use cases** — follows downstream of DG-4 / DG-5 ratification.
- **PD-2977 v0.2 full-backlog scan** — recommended cadence for 60 days post-ratification; no formal gate.

---

## 7. End-user cohort — explicit skip (design decision)

PD-2972 (mobile use-case validation) included a 5–7 user paper-prototype arm. PD-2979 **deliberately omits** an end-user cohort for three reasons:

1. **Subject-matter mismatch.** Exclusion decisions are *not* user-experience decisions. Users cannot productively evaluate *“should clinician-facing views be folded into the user-held app?”* — that is a kernel-identity question answered by product + clinical + compliance leads.
2. **Testability mismatch.** Paper-prototypes validate affirmative surfaces (what the app *does*). There is no paper prototype of *“what the app does not do”* that would elicit meaningful user signal.
3. **Precedent.** PD-2966 (positioning validation) made the same decision — positioning statements are stakeholder-doctrine, not user-research targets.

**Counter-scenario.** If PD-2979 ratification identifies a *specific affirmative surface* (P-15 / P-16 / P-17) that ratifies to T1 via scope-override, the end-user cohort is then engaged downstream via PD-2972 v0.2 or a dedicated new user-research ticket — not within PD-2979.

---

## 8. Amendment register template

Populated in Phase 3 / 4. Each row captures one amendment produced by the walkthrough.

| # | Source gate (DG-N) | Amendment | Target artefact | Owner | Due date | Status |
|---|---|---|---|---|---|---|
| (example) | DG-4 | Scope-override P-16 to T1; ship in v1 | PD-2974 v0.3 §5.5 + PD-2975 v0.3 §3 / §9 | PM | Phase 4 close | Pending |

Initial rows are populated in Phase 3 real time; late-arriving rows from 24-hour re-circulation in Phase 4 are appended.

### 8.1 Amendment classification

- **Material amendments.** Change a verdict, add / remove a PD-2967 entry, restructure PD-2981 rubric, or move a priority item between tiers. Require 24-hour async re-confirmation.
- **Editorial amendments.** Wording clarifications, cross-reference fixes, typo corrections. Do not require re-confirmation.

### 8.2 Default handling

- **Ratify (no amendment).** Target artefact is updated from v0.2 to v0.3 with a *ratified* flag; no content change.
- **Ratify with editorial.** Target artefact is updated v0.2 → v0.3 with the editorial applied; no re-confirmation.
- **Ratify with material.** Target artefact is updated v0.2 → v0.3 with the material change applied; 24-hour re-confirmation runs.
- **Defer.** Target artefact stays at v0.2 pending a follow-up ticket. Follow-up ticket is opened by PM in Phase 4.
- **Reject.** Target artefact is reverted to v0.1 for the rejected delta; PM documents the rejection rationale in the memo.

---

## 9. Failure modes + escalation

### 9.1 Mandatory-signer non-response (Phase 2)

- **Symptom.** A mandatory signer does not complete the async questionnaire by the Phase 2 deadline.
- **Escalation.** PM escalates to the signer’s line manager after 24-hour grace. If still non-responsive, PM extends Phase 2 by 2 business days. If still non-responsive, PM reschedules the entire workflow (Phase 1 restart) with a new async window. **No substitute signer is permitted** — mandatory roles are structural.

### 9.2 Material-amendment cascade (Phase 3)

- **Symptom.** A Phase 3 amendment cascades to multiple upstream artefacts (e.g. a DG-1 reject cascades to PD-2977 audit re-scoring).
- **Escalation.** PM documents cascade scope in the amendment register. If cascade exceeds 2 artefacts, PM extends Phase 4 by 3 business days. If cascade exceeds 4 artefacts, PM escalates to Mobile Product Lead to decide whether to split into a PD-2976 v0.2 (full re-run) or accept the cascade as v0.3 work.

### 9.3 Quorum failure (Phase 3)

- **Symptom.** Fewer than 5 of 7 mandatory signers present at the synchronous walkthrough.
- **Escalation.** PM reschedules Phase 3 within 5 business days. Async feedback from Phase 2 is carried forward without re-circulation. If rescheduled session still fails quorum, PM escalates to Program Manager to adjust mandatory-signer roster (e.g. replace Engineering Lead with Engineering Director).

### 9.4 Signer veto on a single gate (Phase 3)

- **Symptom.** A mandatory signer with veto authority blocks a specific gate (e.g. Compliance Advisor vetoes AP-12 framing).
- **Escalation.** PM documents the veto in the amendment register as a *Reject* outcome. The specific gate is rejected; other gates proceed. PM opens a follow-up ticket to re-author the rejected delta with a revised proposal. PD-2976 closes with the veto documented (one reject does not block the bundle).

### 9.5 Cross-signer disagreement (Phase 3)

- **Symptom.** Two mandatory signers hold opposing positions (e.g. Mobile Product Lead wants P-16 scope-override to T1; Engineering Lead says it is not feasible for v1).
- **Escalation.** PM timeboxes the debate at 15 minutes. If unresolved, PM escalates to the Program Manager, who brokers a defer-vs-decide decision. Default resolution: defer to a follow-up ticket; PD-2979 closes with the item deferred.

### 9.6 New blocker discovered (any phase)

- **Symptom.** A reviewer surfaces a blocker not previously identified (e.g. a regulatory concern on a previously-accepted verdict).
- **Escalation.** PM pauses the phase. If blocker is material, PM escalates to Compliance Advisor + Legal Advisor (engaging the latter as-needed). Resolution: either (a) address in amendment register (material amendment), or (b) pause PD-2979 pending blocker resolution (reopen PD-2979 after blocker closes).

---

## 10. Sign-off memo template

Populated in Phase 4 / 5.

### 10.1 Memo front matter

- **PD-2979 ratification memo.** v0.1.
- **Ratification date.** _______
- **Bundle version.** v0.2 (from PD-2978 shipped 2026-04-22).
- **Ratified-to version.** v0.3 (doctrine lock).
- **PD-2976 status at memo close.** Done (pending this memo’s sign-off).

### 10.2 Gate outcomes

| Gate | Outcome | Signer-level notes |
|---|---|---|
| DG-1 6 new PD-2967 entries | _______ | _______ |
| DG-2 5 new PD-2968 SY entries | _______ | _______ |
| DG-3 P-15 end-user support | _______ | _______ |
| DG-4 P-16 trusted-contact permission | _______ | _______ |
| DG-5 P-17 travel export | _______ | _______ |
| DG-6 PD-2981 v0.2 D7 amendment | _______ | _______ |
| DG-7 RF-03 wording softening | _______ | _______ |
| DG-8 Backlog-ticket template adoption | _______ | _______ |

### 10.3 Per-signer sign-off

| Signer role | Name | Decision | Date |
|---|---|---|---|
| Mobile Product Lead | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Clinical-Ops Lead | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Compliance Advisor | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Engineering Lead | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Design Lead | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Customer-Support Lead | _______ | Sign / Sign-with-reservation / Decline | _______ |
| Program Manager | _______ | Sign / Sign-with-reservation / Decline | _______ |

### 10.4 Advisory input summary

| Advisor | Input summary |
|---|---|
| Clinical Advisor | _______ |
| Partner-relations Lead | _______ |
| Legal Advisor | _______ |

### 10.5 Closure

- **Bundle ratified.** Y / N.
- **PD-2976 closed.** Y / N + date.
- **Follow-up tickets opened.** Listed below.

| Follow-up ticket | Purpose | Owner | Due |
|---|---|---|---|
| _______ | _______ | _______ | _______ |

---

## 11. Self-acceptance gate

10-item self-check. PM must confirm all ✓ before distributing the bundle in Phase 1.

1. Workflow is 5 phases with explicit durations and gates. ✓
2. Stakeholder register identifies 7 mandatory + 3 advisory roles with review scopes. ✓
3. Circulation bundle lists 9 artefacts with reading-time estimates. ✓
4. Recommended reading order is provided. ✓
5. Per-signer reading assignment maps every mandatory role to specific artefacts. ✓
6. Async questionnaire has 40 points across 5 sections covering every ratification gate. ✓
7. Synchronous walkthrough agenda fits 2 hours with timeboxes per section. ✓
8. Decision gates number 8 and each has default / alternate / reject options. ✓
9. 6 failure modes each carry an explicit escalation path. ✓
10. Sign-off memo template captures gate outcomes, per-signer decisions, advisory input, and follow-up tickets. ✓

All 10 checked. Playbook is executable.

---

## 12. Known limitations

1. **Framework v0.1 lock-in risk.** If PD-2979 ratifies and Stakeholders later identify a structural framework flaw (e.g. missing dimension beyond D7), re-opening PD-2981 requires a new PD-subtask. This playbook does not anticipate v0.3 amendment pathways beyond D7.
2. **No automated enforcement of template usage.** §5 DG-8 ratification adopts the backlog-ticket template as canonical, but enforcement depends on ticket-triage discipline rather than automation. Follow-up ticket recommended to add template-linting (e.g. a Jira automation rule that flags mobile-feature tickets without PD-2981 scoring).
3. **Advisory input is not veto-grade.** Partner-relations Lead may surface commercial pressure for clinician views (NX-01); the playbook treats this as informational. If commercial pressure escalates to a strategic decision, that is a separate roadmap conversation outside PD-2979.
4. **Sync walkthrough quorum is set at 5 of 7.** 5 is a productive quorum but permits a non-attending signer to miss a substantive debate. Mitigated by mandatory async feedback in Phase 2 (non-attending signers still cast positions via Q33..Q40).
5. **End-user cohort omission is deliberate** (§7). If stakeholders feel strongly that a specific gate requires user signal, that is a defer to a follow-up ticket, not a re-design of this playbook.
6. **Cascading amendments.** §9.2 caps cascade tolerance at 4 artefacts; beyond that, the playbook assumes a PD-2976 v0.2 re-run is the correct response. This is a coarse heuristic; Program Manager discretion may adjust.
7. **Single-facilitator model.** The PM is the sole facilitator across all phases. A co-facilitator would reduce single-point-of-failure risk but doubles coordination overhead. Kept single-facilitator for v0.1.
8. **Rationale for *no rescoring*.** The playbook does not re-score any PD-2980 / PD-2977 entries; it ratifies the existing scoring. If a signer proposes a re-score, it is treated as a material amendment requiring re-circulation.

---

## 13. Handoff on closure

### 13.1 What PD-2979 produces

- **Signed §10 memo** in the shared workspace.
- **Amendment register** populated in §8 and cross-referenced to follow-up tickets.
- **v0.3 artefacts** for every ratified / amended document, with the ratification flag in the changelog.
- **PD-2976 parent roll-up comment** summarising the ratified bundle.

### 13.2 What downstream consumers receive

- **Engineers.** Ratified v0.3 bundle as doctrine. Grooming tickets now reference PD-2967 v0.3 and use the PD-2978 template.
- **PMs.** New mobile-feature tickets follow the PD-2978 template (DG-8 ratification permitting).
- **Designers.** PD-2969 v0.3 treatment-pair register serves as the mobile-vs-web contrast reference.
- **Partners / advisory.** Partner-relations Lead communicates ratified exclusions to external parties in their standard cadence.

### 13.3 Follow-up tickets typically opened at Phase 4

- **PD-2981 v0.2 authoring** if DG-6 ratifies D7.
- **PD-2977 v0.2 full-backlog scan** (60-day cadence).
- **PD-2967 v0.3 editorial amendments** (from §5 responses).
- **Backlog-ticket template rollout** (Jira automation + PM training).
- **Per-ticket sub-items** per scope-override if DG-3 / DG-4 / DG-5 land as T1.

---

## 14. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2979 | 2026-04-22 | Initial playbook. 5-phase workflow (§2) with durations + gates (~11 business days end-to-end). Stakeholder register (§3): 7 mandatory + 3 advisory. Circulation bundle (§4): 9 artefacts, ~3h 45m full reading / ~2h delta reading. Review questionnaires (§5): 40-point async + 2-hour sync agenda. 8 decision gates (§6) with default / alternate / reject + expected-outcome pre-meeting analysis. §7 explicit end-user-cohort skip with rationale. §8 amendment register template + classification. 6 failure modes + escalation paths (§9). §10 sign-off memo template. §11 10-item self-acceptance gate (all ✓). 8 known limitations (§12). Handoff specification (§13). Pending PD-2976 parent roll-up on ratification. |
