# PD-2985 — Validate User Roles and Behaviours with Stakeholders

> **Parent story:** [PD-2983 — Task 1.4 — Define Primary Mobile User Roles](https://glonextech.atlassian.net/browse/PD-2983)
> **Subtask:** [PD-2985 — Validate User Roles and Behaviours with Stakeholders](https://glonextech.atlassian.net/browse/PD-2985)
>
> **Upstream anchors (validation bundle):**
>
> - [PD-2986 v0.1 — Role Register + Assignment / Transition Criteria](./pd-2986-mobile-role-criteria.md) — 10 DGs.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — 9 DGs.
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md) — 6 DGs.
>
> **Upstream anchors (context bundle):**
>
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — exclusion register inherited into the matrix.
> - [PD-2968 v0.2 — Mobile Use Cases](./pd-2968-mobile-use-cases.md) — use-case anchors for journey cross-references.
> - [PD-2970 v0.1 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) — product-identity pillars that role gravity defers to.
> - [PD-2975 v0.2 — Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — feature inventory condensed into matrix columns.
> - [PD-2981 v0.1 — Mobile Exclusion Criteria Framework](./pd-2981-mobile-exclusion-criteria.md) — D3 audience dimension that role definitions respond to.
>
> **Sibling subtasks under PD-2983:**
>
> - [PD-2986](./pd-2986-mobile-role-criteria.md) — done.
> - [PD-2984](./pd-2984-mobile-role-feature-permission-matrix.md) — done.
> - [PD-2987](./pd-2987-mobile-role-journeys.md) — done.
>
> **Parent AC (verbatim):** *“role behaviour is planned before screen production.”*
>
> **Role of this document.** PD-2985 is the **terminal** subtask of the PD-2983 story. It defines the *process* by which stakeholders review and ratify the mobile role bundle (PD-2986 + PD-2984 + PD-2987) so that design production can proceed with a ratified v0.2 doctrine. This document is a **validation playbook + sign-off memo template**, not content; it does not decide any DG on stakeholders’ behalf.

---

## 1. Purpose

### 1.1 What this document is

A stakeholder-facing **validation playbook** that turns the PD-2983 bundle into a ratified v0.2 doctrine. It authors:

1. A **5-phase workflow** (§4) from bundle circulation to sign-off.
2. A **stakeholder register** (§5) — 7 mandatory + 3 advisory roles.
3. A **circulation bundle specification** (§6) — 8 artefacts with reading-time estimates.
4. **Review instruments** (§7) — async questionnaire + sync agenda + triage rules.
5. A **consolidated DG-25 decision register** (§8) — the full merge of PD-2986 (10) + PD-2984 (9) + PD-2987 (6) with default / alternate / reject per gate.
6. An **end-user cohort skip** (§9) with explicit rationale.
7. **Amendment register + sign-off memo** templates (§§10–11).
8. **Failure modes + escalation paths** (§12).
9. **Known limitations** (§13), **self-acceptance gate** (§14), **handoff** (§15), and **changelog** (§16).

### 1.2 What this document is NOT

- **Not content.** PD-2985 does not ratify or reject any DG on its own; it defines the *instrument* through which stakeholders ratify.
- **Not a redo of PD-2979 or PD-2972.** It inherits their shape (5-phase, mandatory / advisory split, async + sync review) but retargets the payload to the role bundle.
- **Not a design-production pre-read.** Design-production begins *after* PD-2985 completes sign-off; this document does not prescribe the design handover format.
- **Not an engineering scoping document.** RBAC implementation scoping is engineering-downstream of the ratified matrix.
- **Not an end-user validation.** §9 explicitly skips end-user cohort validation at v1 with rationale; end-user exposure to role semantics happens through designed screens, not through the role register itself.

### 1.3 Why this workflow is necessary (rationale)

- **Role bundles have high lateral blast radius.** A mis-ratified role permission cell could silently over-expose a dependant’s records, under-expose a caregiver’s view, or mis-grant a provider. Ratification needs compliance + security + legal + support together in one room, in writing.
- **DG-25 is a large validation load.** Synchronous ratification of 25 DGs would blow the time-budget without prior async triage. The async → sync structure concentrates sync time on the subset that could not be resolved in writing.
- **The bundle defines 3 overlapping contracts.** Role schema (PD-2986), permission matrix (PD-2984), and journey catalogue (PD-2987) are not independent; a DG resolution in one may cascade into the others. The playbook enforces cascade-tracking in the amendment register (§10).
- **Precedent pattern is load-tested.** PD-2972 (use-case validation) and PD-2979 (exclusion validation) used the same 5-phase shape successfully. Reusing it reduces stakeholder ramp-up and keeps the validation cost per doctrine bundle roughly constant.

### 1.4 Workflow position

- **Predecessors (all done).** PD-2986 / PD-2984 / PD-2987 have been authored at v0.1 with full DG sets and bundled for circulation.
- **This subtask (PD-2985).** Runs the validation playbook to v0.2 ratification.
- **Successors.** On sign-off: PD-2983 parent rolls up to *Done*; design production begins; engineering RBAC derivation begins; audit-event implementation begins.

### 1.5 Audience

- **Primary.** Mobile Product Lead (convenor / PM triage of async results).
- **Secondary.** All stakeholders in §5.
- **Tertiary.** Engineering Lead and Design Lead as downstream consumers who need visibility into what was ratified and what was deferred.

### 1.6 How to read this document

- **Convenor (Mobile PM Lead).** Read §§2–12 in full. Own §4 phase timing, §7 questionnaire distribution, §10 amendment register, §11 sign-off.
- **Mandatory signer.** Read §1 (purpose) + §5 (your role) + §6 (bundle) + §7.1 (async questionnaire) + §8 (DG-25 register).
- **Advisory reviewer.** Read §1 + §5 + §7.1 (filtered to your lane) + the specific DGs that touch your domain.
- **Engineering Lead / Design Lead (non-signer during validation).** Read §15 handoff for what unlocks after sign-off.

---

## 2. Scope

### 2.1 In scope

- Stakeholder review of PD-2986 / PD-2984 / PD-2987 as one bundle.
- Resolution of all 25 DGs to one of: ratify-default, ratify-alternate, reject, defer-to-v0.2.
- Amendment instructions for each of the three documents, versioned to v0.2.
- Sign-off memo attaching the ratified bundle version.
- Failure mode identification + escalation paths.

### 2.2 Out of scope

- Ratifying any upstream document (PD-2967 / PD-2968 / PD-2970 / PD-2975 / PD-2981). These are prior-ratified doctrine.
- Screen-level design review. Design production begins *after* PD-2985.
- RBAC implementation sign-off. Implementation is a separate engineering gate, post-PD-2985.
- Legal contract authoring (EULA, provider-onboarding MSA). Legal review in this workflow is limited to *role definitions align with legal framework*.
- Clinical-outcome validation. This workflow validates that role gravity and permission envelope are *clinically safe and defensible*, not that they produce clinical-outcome improvement.

### 2.3 Non-goals

- Not a pen-test of the permission matrix. Security review confirms the matrix is *internally consistent and aligned with security posture*, not that the runtime enforces it correctly.
- Not a user-research instrument. See §9 for end-user skip rationale.
- Not a release-planning session. Release slotting of v1 vs v0.2 tier assignments is post-PD-2985.

---

## 3. Success criteria

PD-2985 is complete when **all** of the following are true:

1. All 25 DGs in §8 are resolved to ratify-default / ratify-alternate / reject / defer-to-v0.2.
2. Amendment instructions (§10) are drafted for every ratify-alternate / reject / defer outcome.
3. PD-2986 / PD-2984 / PD-2987 are versioned to v0.2 reflecting the amendments.
4. A sign-off memo (§11) is completed with all 7 mandatory signatures.
5. No blocking veto is outstanding from Compliance, Security, or Legal.
6. A cascade-check (§10.3) has been performed: every DG resolution has been audited for cascade into the other two documents in the bundle.
7. Failure-mode + escalation paths (§12) are documented (even if unused).
8. PD-2983 parent story has a roll-up comment summarising the ratified doctrine and opened follow-ups.

---

## 4. Five-phase workflow

### 4.1 Phase P1 — Circulate (Day 0)

**Who.** Convenor (Mobile PM Lead).

**What.** Distribute the §6 circulation bundle to all §5 stakeholders. Attach the async questionnaire (§7.1). Book the sync session (§4.4) for Day 7.

**Artefacts.** Email / Slack broadcast with the bundle, questionnaire link, calendar invite, reading-time estimate.

**Exit condition.** All §5 mandatory stakeholders have acknowledged receipt.

### 4.2 Phase P2 — Async review (Days 1–4)

**Who.** All §5 stakeholders (mandatory + advisory).

**What.** Each stakeholder reads the bundle (§6) and completes the async questionnaire (§7.1) on the DGs that touch their lane. Advisory reviewers filter to their lane; mandatory signers complete the full questionnaire.

**Deadline.** End of Day 4. Late responses are allowed but do not delay phase P3 (PM triages whatever has arrived).

**Exit condition.** Questionnaire closed; PM has a DG-by-DG response matrix.

### 4.3 Phase P3 — Amendment drafting + triage (Days 5–6)

**Who.** Convenor + Document owner (PD-2987 author by default).

**What.**

1. Convenor consolidates the async responses (§7.2 triage rules) and classifies each DG into one of four buckets:
   - **G-RATIFIED.** All responses align on the same verdict (default or consistent alternate). No sync discussion needed.
   - **G-SYNC.** Responses diverge. Requires sync discussion.
   - **G-BLOCKED.** A blocking veto was raised by Compliance / Security / Legal. Requires pre-sync 1:1 resolution attempt before sync.
   - **G-DEFER.** Consensus to defer the DG to v0.2. Recorded in amendment register.
2. Document owner drafts amendment text for all G-RATIFIED items with ratify-alternate outcomes.
3. Convenor writes the sync agenda, which includes only G-SYNC + G-BLOCKED items.

**Exit condition.** Sync agenda published to all mandatory signers by end of Day 6; amendment drafts attached.

### 4.4 Phase P4 — Sync review (Day 7)

**Who.** All 7 mandatory signers (attendance required); advisory reviewers optional.

**What.** 2-hour synchronous session. Agenda in §7.3.

**Output.**

- Every G-SYNC item resolved to a final verdict.
- Every G-BLOCKED item either resolved or escalated per §12.
- Updated amendment register (§10).

**Exit condition.** All 25 DGs have a final verdict. If any item remains unresolved, §12 escalation fires.

### 4.5 Phase P5 — Sign-off (Days 8–10)

**Who.** Document owner + all 7 mandatory signers.

**What.**

1. Document owner applies all amendments to PD-2986 / PD-2984 / PD-2987, versioning each to v0.2. Adds DG-resolution tables to each document.
2. Cascade-check performed (§10.3). Any cascade issues surfaced trigger a 1:1 resolution (not a second sync).
3. Sign-off memo (§11) circulated with the amended v0.2 bundle attached.
4. Each mandatory signer signs off; signatures recorded in §11.
5. Convenor posts roll-up comment on PD-2983 parent; transitions PD-2985 then PD-2983 to *Done*.

**Exit condition.** All 7 signatures recorded; PD-2983 at *Done*; doctrine is ratified.

### 4.6 Total elapsed time

- **~10 business days** end-to-end. Same cadence as PD-2972 / PD-2979.
- **Phase compression** possible if all responses arrive early and no G-BLOCKED items surface; target floor is ~6 business days.
- **Phase extension** possible if §12 failure modes fire; cap is ~15 business days before story-level escalation.

---

## 5. Stakeholder register

### 5.1 Mandatory signers (7 roles)

| # | Role | Lane | Responsibility |
|---|---|---|---|
| 1 | Mobile Product Lead | Convenor / PM | Run the workflow; triage async; own amendment register; sign-off memo authoring. |
| 2 | Design Lead | Design | Ratify that the role schema + permission envelope + journeys are coherent enough to begin screen design. Flag any gap that would block design production. |
| 3 | Engineering Lead | Engineering | Ratify that the permission matrix is implementable on the current RBAC stack; flag any cell requiring infrastructure investment; ratify the audit-event set. |
| 4 | Compliance Advisor | Regulatory + HIPAA + POPIA + data-portability | Ratify that no role grants exceed what the regulatory framework permits; no role assignment gate is weaker than required. Blocking-veto capable. |
| 5 | Security Engineering | Runtime + threat model | Ratify that the role-switch UX, biometric gates, revocation cadence, and session-scoping are threat-model-sound. Blocking-veto capable. |
| 6 | Customer-Support Lead | Support operations | Ratify that FG-SUPPORT + J-13 / J-14 + IN-01 role are runnable by the support org at v1. Flag gaps that would starve the support seam. |
| 7 | Legal-Product | Contract + consent law | Ratify that consent-event language in PD-2986 TR-01..TR-08 is enforceable; that share contracts and trusted-contact grants (J-08) are legally sound. Blocking-veto capable. |

### 5.2 Advisory reviewers (3 roles)

| # | Role | Lane | Responsibility |
|---|---|---|---|
| 1 | Clinical Partnerships Lead | Provider-side realities | Advise on PL-01..PL-05 practicality; whether J-03 bedside review matches clinician workflow; whether J-11 PL-05 admin-support is plausible. Non-blocking. |
| 2 | Pediatric Specialist | CF-02 dependant + J-10 adult-transition | Advise on TR-06 age-of-majority handling; on J-04 dependant creation; on jurisdictional variance. Non-blocking. |
| 3 | Accessibility Specialist | A11y + inclusive design | Advise on J-01 biometric opt-in accessibility (DG-J1); on role-switch UX friction (DG-J3); on any role-flow that might exclude assistive-tech users. Non-blocking. |

### 5.3 Blocking-veto contract

- **Compliance, Security, Legal** may issue a blocking veto on any single DG. A blocking veto halts ratification for that DG until resolved.
- Blocking vetos must be *reasoned in writing* in the async questionnaire response, not raised first at sync.
- Resolution options: amend the DG default, carve out a scoped exception, defer to v0.2, or escalate to product-leadership per §12.

### 5.4 Quorum rules

- **Async phase quorum.** ≥5 of 7 mandatory signers must submit responses by end of Day 4.
- **Sync phase quorum.** ≥5 of 7 mandatory signers must attend. If quorum fails, §12 FM-1 fires.
- **Sign-off quorum.** All 7 mandatory signers must sign. Partial sign-off is not a ratification.

### 5.5 Absence handling

- If a mandatory signer is unavailable in the ~10-day window, they nominate a delegate *in writing* with equivalent authority on their lane.
- Delegates have full blocking-veto authority on behalf of the role they represent.

---

## 6. Circulation bundle

### 6.1 Artefact list

| # | Artefact | Purpose | Reading time (full) | Reading time (delta-only, if already familiar) |
|---|---|---|---|---|
| 1 | PD-2986 v0.1 — role criteria | Core schema | ~45 min | ~15 min |
| 2 | PD-2984 v0.1 — permission matrix | Permission envelope | ~60 min | ~20 min |
| 3 | PD-2987 v0.1 — role journeys | Behaviour narrative | ~55 min | ~20 min |
| 4 | PD-2967 v0.2 — exclusion register | Inherited exclusions | ~20 min | ~5 min |
| 5 | PD-2968 v0.2 — use cases | Use-case anchors | ~25 min | ~5 min |
| 6 | PD-2970 v0.1 — positioning | Product-identity pillars | ~15 min | ~5 min |
| 7 | PD-2975 v0.2 — feature map | Feature inventory | ~30 min | ~5 min |
| 8 | PD-2981 v0.1 — exclusion criteria | D3 audience framework | ~20 min | ~5 min |

**Totals.** ~4h 30m full read / ~1h 20m delta-read.

### 6.2 Delta-read assumption

Stakeholders who attended PD-2972 (use-case validation) and PD-2979 (exclusion validation) are assumed familiar with artefacts 4–8 and may delta-read. New signers (e.g. Pediatric Specialist) should full-read.

### 6.3 Bundle format

- Single PDF export is optional for offline reading.
- Live links preferred for cross-reference jumps.
- Each document is versioned at the top; v0.1 tag confirmed.
- PM attaches a 1-page *reader’s guide* (from this §1.6) to orient new signers.

### 6.4 Circulation timing

- Bundle circulated on Day 0 (Phase P1). No pre-release.
- Any amendments made mid-phase (e.g. typo corrections by document owner) must be re-circulated with a change-log note. Substantive amendments require re-circulation *and* a quorum re-confirm.

---

## 7. Review instruments

### 7.1 Async questionnaire

**Format.** Single form (Google Forms / JIRA / Notion — PM’s choice) with one question per DG.

**Structure per DG.**

- DG identifier (e.g. *DG-J3*).
- DG prompt (verbatim from §8).
- Default / alternate / reject options.
- Free-text field: *rationale or concern*.
- Blocking-veto checkbox (available only to Compliance, Security, Legal signers).
- Lane filter: advisory reviewers see only DGs tagged to their lane (§7.1.1).

#### 7.1.1 Lane filters for advisory reviewers

| Advisor | DGs tagged to their lane |
|---|---|
| Clinical Partnerships | PD-2986 DG-1, DG-2, DG-5, DG-7, DG-8; PD-2984 DG-2, DG-3, DG-5, DG-7; PD-2987 DG-J2, DG-J6 |
| Pediatric Specialist | PD-2986 DG-3, DG-6, DG-9; PD-2984 DG-1; PD-2987 DG-J4 |
| Accessibility Specialist | PD-2986 DG-10; PD-2984 DG-8; PD-2987 DG-J1, DG-J3 |

Mandatory signers see all 25 DGs.

#### 7.1.2 Response ratings

For each DG, respondents select:

- **D.** Ratify default.
- **A.** Ratify alternate (select which alternate).
- **R.** Reject. (Free-text explanation required.)
- **F.** Defer to v0.2.
- **X.** No opinion on this DG (lane does not apply).

Blocking-veto is a separate checkbox that can accompany any of R / F; D and A cannot carry a blocking-veto.

### 7.2 Triage rules

Convenor applies these rules in Phase P3:

- **If all non-X responses are D.** → G-RATIFIED default. No sync discussion.
- **If all non-X responses are consistent A (same alternate).** → G-RATIFIED alternate. Amendment drafted.
- **If responses mix D and A or raise R.** → G-SYNC. Sync discussion required.
- **If any response carries a blocking-veto.** → G-BLOCKED. Pre-sync 1:1 with the blocker first; only if unresolved, bring to sync.
- **If a majority (≥5 of respondents) select F.** → G-DEFER. Recorded in amendment register.

### 7.3 Sync agenda (2 hours)

| Block | Duration | Owner | Content |
|---|---|---|---|
| 1. Roll-call + G-BLOCKED resolution | 20 min | Convenor | Walk through G-BLOCKED items; blocker explains veto; explore amend / carve-out / defer options. |
| 2. G-SYNC resolution, high-severity | 45 min | Convenor | Work through G-SYNC items tagged PD-2986 gates G4 / G5 (consent / biometric), PD-2984 cells (share / delegate), PD-2987 role-switch. |
| 3. G-SYNC resolution, normal | 35 min | Convenor | Work through remaining G-SYNC items. |
| 4. Cascade-check walkthrough | 10 min | Document owner | Identify any DG resolution that cascades into another document in the bundle. |
| 5. Sign-off scheduling + amendment plan | 10 min | Convenor | Confirm Phase P5 timeline; assign amendment authoring. |

### 7.4 Sync facilitation rules

- Time-boxed per item (≤5 min default; ≤10 min for G-BLOCKED items).
- Disagreements time-out to **defer-to-v0.2** rather than extend the session.
- Convenor has final call on time-outs; calls are recorded in the amendment register.
- Session is recorded (audio only) and summarised in writing within 24 hours.

### 7.5 Sign-off instrument (§11)

Separate from the questionnaire. See §11 for the memo template.

---

## 8. Consolidated DG-25 decision register

Lists all 25 DGs with their prompt, default, alternate, reject option, and source document.

### 8.1 PD-2986 DGs (10 items)

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-1 | Is the 13-role register complete for v1? | Yes, 13 roles (11 v1 + 2 v0.2 candidates) | Add roles for specific clinical specialties at v1 | Reduce to ≤10 roles |
| DG-2 | Is IN-02 (executive dashboard user) mobile-eligible at v1? | v0.2 candidate | v1 mobile-eligible | Never mobile |
| DG-3 | Is the age-of-majority threshold a single global value? | Single global (DG-J4 anchors to this) | Per-jurisdiction variance at v1 | Age gating deferred to v0.2 |
| DG-4 | Is TR-05 (caregiver → viewer scope reduction) grantor-only? | Yes, grantor-only | Also invitee-initiated | Transition not supported at v1 |
| DG-5 | Is PL-* + IN-* coexistence blocked at v1? | Yes, blocked | Allowed with consent-gate | No restriction |
| DG-6 | Is CF-06 (trusted contact) a 48h-max role? | Yes, 48h max | Configurable 24–72h | Not a role; inline share only |
| DG-7 | Is G3 licensure verification required at sign-up for PL-*? | Yes, required | Provisional PL- status + post-hoc verify | Deferred to v0.2 |
| DG-8 | Is PL-05 (admin-support) a mobile-light role? | Yes, mostly view-only on mobile | Full mobile parity | Web-only |
| DG-9 | Is CF-05 (adult-transition) an automatic role grant? | Automatic on TR-06 pair-consent | Manual assignment post-transition | Not modelled as a role |
| DG-10 | Are provider-visible consent-event audits the user default? | Yes, visible to user | Hidden by default | Never user-visible |

### 8.2 PD-2984 DGs (9 items)

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-1 | Is CF-04 scope *per-profile + per-category*? | Yes, both dimensions | Per-profile only | Per-category only |
| DG-2 | Is PL-02 (nurse) FG-CAPTURE = Own only? | Yes, Own-only | Shared-scope capture | None |
| DG-3 | Are FG-SHARE-AUDIT provider-side viewings visible to CF-01? | Yes, visible | Aggregate count only | Hidden |
| DG-4 | Is CF-04 FG-NOTIF filtered to in-scope events only? | Yes, filtered | All notifications | No notifications |
| DG-5 | Is PL-03 (therapist) included at v1? | Yes | Deferred v0.2 | Never |
| DG-6 | Is CF-side *support ticket authoring* deferred to v1.x? | Yes, v1.x | Ship v1 | Web-only permanently |
| DG-7 | Is IN-01 (support) audit trail provider-visible to the patient? | Yes, visible | Internal-only | Admin-only |
| DG-8 | Is the cache-purge SLO *next-foreground* at v1? | Yes, next-foreground | 60s polling | Session-end only |
| DG-9 | Is FG-SUPPORT CF-side scope *view-only* at v1? | Yes, view-only | View + basic edit | Not accessible |

### 8.3 PD-2987 DGs (6 items)

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-J1 | Is biometric enrolment opt-in at J-01? | Yes, opt-in | Required | Neither required nor prompted |
| DG-J2 | Does J-03 show masked or full DOB at open? | Masked; reveal on tap | Full at open | Always masked |
| DG-J3 | Is biometric re-prompt required on every role-switch (§7)? | Yes, every switch | User-preference opt-out | Skippable at v1 |
| DG-J4 | Does J-10 require dual biometric? | Dual biometric | One-sided + 7-day cooling-off | One-sided immediate |
| DG-J5 | Is J-13 CF-side ticket authoring deferred to v1.x? | Yes, v1.x | Ship v1 | Never (web-only) |
| DG-J6 | Does NC-08 emergency-access-used interrupt with full-screen? | Yes, full-screen | Heads-up banner | Silent audit-only |

### 8.4 Total count confirmation

- PD-2986: 10.
- PD-2984: 9.
- PD-2987: 6.
- **Total: 25.** ✓

### 8.5 Cross-document cascade candidates (pre-flag)

Identified during authoring; stakeholders may amend:

- **DG-3 (PD-2986) ↔ DG-J4 (PD-2987).** Age-of-majority and adult-transition dual-biometric are coupled; resolving one changes the other’s risk profile.
- **DG-5 (PD-2986) ↔ §7 role-switch (PD-2987).** PL-* + IN-* coexistence block depends on role-switch friction being acceptable.
- **DG-6 (PD-2986) ↔ J-08 (PD-2987).** Trusted-contact role modelling decides how J-08 exists at all.
- **DG-6 (PD-2984) ↔ DG-J5 (PD-2987).** Ticket-authoring deferral is mirrored; should resolve together.
- **DG-10 (PD-2986) ↔ DG-7 (PD-2984) ↔ DG-J6 (PD-2987).** Audit-visibility defaults are lined up; resolve as a triple.

---

## 9. End-user cohort skip

### 9.1 Decision

**Skip.** End-user cohort validation is not conducted at PD-2985.

### 9.2 Rationale

- Role schemas are **not end-user-validatable pre-screen**. Users cannot meaningfully react to a role register or permission matrix without a UI surface to interact with.
- End-user exposure to role semantics happens via **journey surfacing through designed screens**, not through the documents.
- Running a cohort now would produce **premature signals** on role vocabulary (e.g. *is “CF-04” the right label?*) that design production will recast anyway.
- PD-2979 used the same skip with the same rationale for exclusions; the precedent is load-tested.

### 9.3 When end-user validation fires

- **Design production** (post-PD-2985) produces screen flows and copy. At that point, end-user cohort review is appropriate on the *labels and journey framing*, not the role schema itself.
- **J-01 onboarding** and **J-07 share-out** (the two most user-facing journeys) are likely cohort priorities during design production, not here.

### 9.4 Risks of the skip

- Role-vocabulary dissonance may surface late. Mitigation: design production owns vocabulary, not this document.
- Journey friction may surface late. Mitigation: PD-2987 §8 cross-cutting patterns are conservative; severe friction should be caught in design review.

---

## 10. Amendment register template

### 10.1 Register structure

One row per DG. Fields:

| Field | Description |
|---|---|
| DG ID | e.g. *DG-J3* |
| Source doc | PD-2986 / PD-2984 / PD-2987 |
| Async outcome | D / A / R / F majority + any blocking-veto |
| Sync outcome | (if G-SYNC) final verdict |
| Amendment text | Exact text to write into the document (quote the section + new wording) |
| Cascade impact | List of other DGs / documents affected |
| Version target | v0.2 of the source doc |
| Author | Amendment author |
| Status | drafted / applied / signed-off |

### 10.2 Amendment text conventions

- Quote the original text verbatim.
- Show the replacement verbatim.
- Include a brief rationale (≤2 sentences) summarising the stakeholder discussion.
- For defer-to-v0.2 outcomes, add a v0.2-backlog anchor line (e.g. *TODO v0.2: ratify DG-J3 user-preference opt-out*).

### 10.3 Cascade-check procedure (Phase P5)

1. For each amended DG, inspect the §8.5 cascade candidates for coupling.
2. For each coupled DG, confirm the amendment is **consistent** (does not create contradiction).
3. If inconsistent, flag for 1:1 resolution between the document owner and the relevant mandatory signer.
4. Record the cascade-check result in the register (*clean / amended / deferred*).

### 10.4 Rejected amendments

If a ratify-alternate verdict is later rejected at cascade-check, the amendment is **withdrawn** and the DG is moved to defer-to-v0.2 with a note.

---

## 11. Sign-off memo template

```
PD-2985 — Mobile User Roles and Behaviours — Ratification Memo
Bundle version: v0.2 (PD-2986 v0.2 + PD-2984 v0.2 + PD-2987 v0.2)
Ratification date: [DATE]
Convenor: [NAME], Mobile Product Lead

Summary of ratified doctrine:
- 13 mobile roles across 3 families (PD-2986).
- 18 × 5 × 13 permission matrix with inherited exclusions (PD-2984).
- 14 role-indexed journeys with §7 role-switch UX + §8 cross-cutting patterns (PD-2987).

Summary of DG resolutions:
- Ratify-default: [N]
- Ratify-alternate: [N]
- Reject: [N]
- Defer-to-v0.2: [N]
Total: 25.

Amendments applied: see §10 amendment register attached.
Cascade-checks: [all clean | N items amended | N items deferred]
Open follow-ups: [bulleted list of v0.2 items]

Sign-offs:
[  ] Mobile Product Lead — [NAME] — [DATE]
[  ] Design Lead — [NAME] — [DATE]
[  ] Engineering Lead — [NAME] — [DATE]
[  ] Compliance Advisor — [NAME] — [DATE]
[  ] Security Engineering — [NAME] — [DATE]
[  ] Customer-Support Lead — [NAME] — [DATE]
[  ] Legal-Product — [NAME] — [DATE]

Advisory acknowledgements (non-blocking):
[  ] Clinical Partnerships Lead — [NAME] — [DATE]
[  ] Pediatric Specialist — [NAME] — [DATE]
[  ] Accessibility Specialist — [NAME] — [DATE]

On full sign-off:
- PD-2983 parent story transitions to Done.
- Design production is unblocked.
- Engineering RBAC derivation begins.
- Audit-event implementation (PD-2987 §10) begins.
```

### 11.1 Sign-off conventions

- Signatures may be digital (JIRA comment, Slack reaction on a pinned memo, or e-signature tool) per org policy.
- All 7 signatures are required; partial sign-off holds the ratification.
- Advisory acknowledgements are optional but recommended.
- The signed memo is attached to the PD-2983 parent as the canonical ratification artefact.

---

## 12. Failure modes + escalation paths

### 12.1 FM-1 — Sync quorum failure

**Trigger.** Fewer than 5 mandatory signers attend Phase P4.

**Response.**

1. Reschedule sync within 3 business days.
2. If reschedule fails again, convert sync to a 1:1 round-robin with each signer.
3. Escalate to product leadership if 1:1 round-robin cannot close the DG set within 7 business days.

### 12.2 FM-2 — Blocking veto from Compliance / Security / Legal

**Trigger.** A mandatory signer from one of these three roles issues a blocking veto that cannot be resolved at sync.

**Response.**

1. Pre-sync 1:1 between the blocker and the document owner (Phase P3).
2. If unresolved at sync, carve-out (scoped exception) attempt.
3. If carve-out fails, defer the DG to v0.2 and hold the bundle for a targeted re-circulation.
4. Escalate to product leadership if the veto is on a gate that cannot be deferred without breaking the bundle.

### 12.3 FM-3 — Cascade-break discovered late

**Trigger.** Phase P5 cascade-check finds that a ratified DG in one document contradicts a ratified DG in another.

**Response.**

1. 1:1 resolution between the two relevant signers.
2. Withdraw one amendment to restore consistency; record which was withdrawn and why.
3. Re-sign the affected document.
4. Escalate to product leadership if neither amendment can be withdrawn without cascading further.

### 12.4 FM-4 — Schedule slip beyond 15 business days

**Trigger.** Phase P5 sign-off has not completed by day 15.

**Response.**

1. Convenor publishes a status memo to product leadership identifying the bottleneck.
2. Leadership may authorise partial ratification (subset of DGs) to unblock design production.
3. Remaining DGs move to a follow-up PD-2985.v2 validation.

### 12.5 FM-5 — Discovery of a missing role

**Trigger.** Async or sync review reveals a role that is needed but not in PD-2986.

**Response.**

1. Convenor pauses the sync agenda and logs the missing role as a discovery.
2. Document owner drafts a minimal role entry (8-field PD-2986 schema) for async re-circulation.
3. Quorum re-confirm on the new role before proceeding to sign-off.
4. If the new role is scope-breaking, defer to PD-2985.v2.

### 12.6 FM-6 — Discovery of a missing permission cell

**Trigger.** Async or sync review reveals a feature × role × verb combination not in PD-2984.

**Response.**

1. Document owner drafts the missing cell using PD-2984 taxonomy.
2. Treat as an amendment; route through §10 amendment register and §10.3 cascade-check.
3. If the missing cell implies a new feature group, escalate to PD-2975 owner (out of scope of PD-2985 but tracked).

### 12.7 Escalation path

Unresolved FM items escalate in this order:

1. Convenor + document owner — 1:1 resolution attempt.
2. Mobile Product Lead + blocking-veto signer — 1:1 resolution attempt.
3. Product Leadership — scope call (defer / partial ratification / FM-4 memo).
4. Executive sponsor — binary call (ratify / reject the bundle).

---

## 13. Known limitations

1. **Playbook inherits PD-2972 / PD-2979 shape.** If those playbooks had unsurfaced failure patterns, those patterns transfer here. PD-2985 retrospective should audit.
2. **25 DG load is the upper end of what a 2-hour sync can process.** If async triage produces >20 G-SYNC items, the sync will run over; escalate to FM-4 early.
3. **Lane-filtered advisories may miss cross-lane issues.** Mandatory signers still see all 25 DGs; advisors lane-filter is by design but may miss cross-domain concerns.
4. **Blocking-veto is coarse.** Compliance / Security / Legal vetos are binary at the DG level. Granular (*clause-level*) vetos are not supported; we rely on discussion to refine.
5. **End-user skip at v1 is a rationalised risk.** §9 accepts the risk; design production must absorb it.
6. **Cascade-check is manual at v1.** §10.3 relies on the document owner to catch cascades. A tool-assisted cascade-check would reduce risk.
7. **Jurisdictional variance is not systematically validated.** DG-3 (age-of-majority) is single-global at default; multi-jurisdiction is deferred.
8. **Delegates carry equivalent authority but no accountability.** If a delegate signs off and a decision is later revisited, accountability traces to the delegating signer; this is informal and may be contested.
9. **No separate validation of PD-2987 §9 multi-role composites.** JC-01 and JC-02 ride on the underlying journey ratifications; if composites surface new concerns they must be raised as new DGs.
10. **Audit-retention (PD-2986 §8.5 7-year minimum) is inherited, not re-ratified.** The ratification assumes the upstream audit policy is already accepted.

---

## 14. Self-acceptance gate

10-item self-check.

1. 5-phase workflow defined (§4). ✓
2. 7 mandatory + 3 advisory stakeholders defined (§5). ✓
3. Circulation bundle with 8 artefacts + reading-time estimates (§6). ✓
4. Async questionnaire + lane filters + triage rules (§7.1–§7.2). ✓
5. Sync agenda with 2-hour structure (§7.3). ✓
6. Full DG-25 consolidated register (§8: 10 + 9 + 6 = 25). ✓
7. End-user skip with rationale (§9). ✓
8. Amendment register + sign-off memo templates (§§10–11). ✓
9. 6 failure modes + escalation path (§12). ✓
10. Known limitations + self-acceptance gate (§§13–14). ✓

All 10 checked. Playbook is runnable.

---

## 15. Handoff

### 15.1 What PD-2985 delivers

- **To the PD-2983 story.** Terminal subtask. On sign-off, PD-2983 can transition to *Done* with the ratified v0.2 bundle attached as the canonical doctrine.
- **To design production.** A ratified PD-2986 / PD-2984 / PD-2987 v0.2 bundle that unblocks screen design. Design Lead has the canonical per-role journey narrative (PD-2987 §§4–6) and the permission envelope (PD-2984) as design constraints.
- **To engineering.** A ratified permission matrix (PD-2984) that unblocks RBAC derivation. A ratified audit-event set (PD-2987 §10) that unblocks audit-pipeline implementation.
- **To support operations.** A ratified FG-SUPPORT contract (PD-2984 DG-6 / DG-9, PD-2987 J-13 / J-14) that unblocks support-seam tooling.
- **To the v0.2 backlog.** All defer-to-v0.2 outcomes are queued for a PD-2985.v2 (or next-cycle) validation cycle.

### 15.2 What PD-2985 does NOT deliver

- Screen designs.
- RBAC runtime code.
- End-user validation.
- Release-slot assignment. (v1 / v0.2 tier labels in PD-2987 are authoring-tier, not release-slot.)

### 15.3 PD-2983 parent roll-up

On PD-2985 sign-off, the convenor posts a parent-story comment with:

1. Ratified v0.2 bundle link.
2. DG resolution summary counts.
3. Deferred-to-v0.2 backlog items.
4. Unblocked downstream streams (design, engineering, support).
5. Transition PD-2983 to *Done*.

### 15.4 Followups (if any)

- If FM-4 schedule slip fires, a PD-2985.v2 may be needed for the unratified subset.
- If FM-5 missing-role fires, PD-2986 v0.3 may be authored as a targeted amendment (not a new subtask).
- If FM-6 missing-cell fires, PD-2984 v0.3 may be authored similarly.
- If end-user validation during design production surfaces role-vocabulary concerns, PD-2986 v0.3 terminology pass may be triggered.

---

## 16. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2985 | 2026-04-22 | Initial playbook. 5-phase workflow (§4: Circulate / Async / Amend + Triage / Sync / Sign-off; ~10 business days). 7 mandatory signers (Mobile PM Lead, Design Lead, Engineering Lead, Compliance Advisor, Security Engineering, Customer-Support Lead, Legal-Product) + 3 advisory (Clinical Partnerships Lead, Pediatric Specialist, Accessibility Specialist). 8-artefact circulation bundle with full-read (~4h 30m) + delta-read (~1h 20m) estimates. Async questionnaire with lane filters for advisors. Triage rules (G-RATIFIED / G-SYNC / G-BLOCKED / G-DEFER). 2-hour sync agenda with G-BLOCKED-first ordering. Consolidated DG-25 register (§8: PD-2986 DG-1..10, PD-2984 DG-1..9, PD-2987 DG-J1..J6). 5 cross-document cascade candidates pre-flagged (§8.5). End-user cohort skip with rationale (§9). Amendment register + cascade-check procedure (§10). Sign-off memo template (§11). 6 failure modes + 4-step escalation (§12). 10 known limitations (§13). 10-item self-acceptance gate (§14, all ✓). Handoff to PD-2983 parent roll-up (§15). Ready to run. |
