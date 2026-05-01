# PD-2996 — Mobile Role Visibility Validation Playbook

> **Parent story:** [PD-2992 — Task 1.6 — Define Role Visibility Differences](https://glonextech.atlassian.net/browse/PD-2992)
> **Subtask:** [PD-2996 — Validate Role Visibility Differences with Stakeholders](https://glonextech.atlassian.net/browse/PD-2996)
>
> **Role of this document.** PD-2996 is the **terminal subtask** for PD-2992. It defines the *process* by which stakeholders review and ratify the combined role-visibility bundle — PD-2993 (doctrine), PD-2995 (enforcement contract), PD-2994 (UI architecture) — producing v0.2 visibility doctrine. Once this playbook has been executed and the sign-off memo (§10) is signed, the three source documents graduate from v0.1 to v0.2, the PD-2992 parent rolls up to Done, and Design Production + Engineering Implementation Planning may begin.
>
> **Inputs (combined bundle under review):**
>
> - [PD-2993 v0.1 — Mobile Role Visibility Map](./pd-2993-mobile-role-visibility-map.md) — 6-verb taxonomy, 5-layer taxonomy, 13×18 matrix, 3-shell morphology, empty-state decision tree, 6-entry anti-pattern register. Carries **7 DGs** (DG-V1..V7).
> - [PD-2995 v0.1 — Visibility Technical Requirements](./pd-2995-mobile-visibility-technical-requirements.md) — resolver architecture, verb behaviours, 10-predicate catalogue, defense-in-depth, shell mechanics, change propagation, performance / a11y / telemetry / testing contracts. Carries **7 DGs** (DG-T1..T7).
> - [PD-2994 v0.1 — Role UI Architecture](./pd-2994-mobile-role-ui-architecture.md) — 3-shell skeletons, navigation architecture, 6 surface-root patterns, affordance rendering, 4 empty-state patterns, role-switch UX, a11y patterns, cross-shell consistency, 8-entry anti-pattern UI register, design-system scope. Carries **6 DGs** (DG-U1..U6).
>
> **Combined DG load.** 7 + 7 + 6 = **20 DGs**.
>
> **Upstream anchors (for context during review; not under ratification):**
>
> - [PD-2984 v0.1 — Role × FG × Permission](./pd-2984-mobile-role-feature-permission-matrix.md).
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md).
> - [PD-2987 v0.1 — Role Journeys](./pd-2987-mobile-role-journeys.md).
> - [PD-2989 v0.1 — Intent Register](./pd-2989-mobile-role-intent-scopes.md).
> - [PD-2991 v0.1 — Intent-Indexed Flows](./pd-2991-mobile-intent-flows.md).
>
> **Sibling subtasks (all Done).** PD-2993, PD-2995, PD-2994.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **5-phase workflow** (§2) bounded at ~10 business days end-to-end, sized to the combined 20-DG load.
2. A **stakeholder register** (§3) — 8 mandatory + 3 advisory roles.
3. A **circulation bundle** (§4) — 9 artefacts with reading-order and time-budget guidance.
4. **Async review instruments** (§5) — per-DG questionnaire with default / alternate / reject triads indexed against DG-V1..V7 + DG-T1..T7 + DG-U1..U6.
5. A **sync workshop agenda** (§6) — ~2.5-hour envelope for sync triage of flagged DGs.
6. An **explicit end-user cohort skip** (§7) — rationale consistent with prior doctrine-level playbooks (PD-2966, PD-2972, PD-2979, PD-2985, PD-2990).
7. An **amendment register template + 3-path amendment workflow** (§8).
8. A **consolidated DG-20 register** (§9) — verbatim copies of DGs from PD-2993 §12, PD-2995 §14, PD-2994 §13 with sign-off columns.
9. A **sign-off memo template** (§10) — ratifies v0.2 across all three source documents.
10. A **failure-mode register + escalation paths** (§11) — 6 failure classes.
11. A **post-sign-off cascade checklist** (§12) — operationalises the 7 + 7 + 7 cascade entries from source documents.

### 1.2 What this document is NOT

- **Not a decision.** PD-2996 runs the process; decisions are made by stakeholders via this instrument.
- **Not a re-authoring of PD-2993 / PD-2995 / PD-2994.** Amendments travel back to their source documents; PD-2996 does not mutate doctrine directly.
- **Not an end-user usability test.** §7 documents the deliberate skip.
- **Not an engineering design review.** DG-T* include engineering-coupled gates but the instrument is product-ratification, not code-review.
- **Not a security audit.** Security Lead participates as mandatory stakeholder (§3) but formal security audit is a separate workstream.
- **Not a compliance sign-off for regulated jurisdictions.** Privacy + Compliance Lead represents regulatory posture; formal regulatory sign-off may require additional workstreams post-v0.2.
- **Not evergreen.** v0.1 of this playbook covers one validation cycle; subsequent visibility changes (v0.3+) may require a lighter re-validation, scoped separately.

### 1.3 Why validation is necessary

- **Cross-functional binding.** Visibility decisions bind product / design / engineering / accessibility / privacy / security / support. Unilateral v0.1 authorship needs multi-function ratification.
- **Permission-architecture is load-bearing.** Role-visibility drives the entire mobile UX; a wrong default cascades into every downstream ticket.
- **20 DGs carry real optionality.** ~60–70% default-accept is expected; the ~30–40% with live alternates must be resolved with stakeholder input.
- **Cascade discipline.** Post-ratification, 21+ cascade entries fan out into PD-2984, PD-2987, PD-2991, design-system ADRs, engineering tickets. Without this playbook, cascade drift is near-certain.
- **Audit trail.** A signed memo + amendment register is the only artefact that externally justifies the mobile product’s visibility posture to regulators / auditors / incoming engineers.

### 1.4 Workflow position

- **Predecessors.** PD-2993, PD-2995, PD-2994 — all Done, all at v0.1.
- **This subtask (PD-2996).** Executes the playbook, ratifies doctrine.
- **Successor.** PD-2992 parent rolls up to Done. Downstream design-production + engineering-implementation planning is unblocked.

### 1.5 Audience

- **Primary.** Mobile Product Lead (playbook owner + chair of Phase 3 workshop).
- **Stakeholders.** 8 mandatory + 3 advisory (§3).
- **Secondary.** Programme Manager (Phase scheduling + memo publication); Doc Ops (v0.2 promotion + cascade tracker).
- **Tertiary.** Any future engineer / designer joining the mobile product — the signed memo and amendment register are the authoritative record of why visibility decisions are what they are.

### 1.6 How to read this document

- **Mobile Product Lead.** Read end-to-end; own §§2, 6, 8, 10.
- **Programme Manager.** Read §§2, 4, 6, 10, 12.
- **Stakeholders.** Read §§1, 4, 5, 9 before Phase 2 async review begins; skim §§3, 8.
- **Auditors / joiners.** Read §§9, 10 — the DG register + signed memo is the authoritative posture.

---

## 2. Five-phase workflow

End-to-end target: **~10 business days** (2 working weeks). The phases are serialised; a phase cannot begin until the prior phase is closed.

### 2.1 Phase 1 — Circulation (Day 1)

**Goal.** Distribute the circulation bundle (§4) to all mandatory + advisory stakeholders and open the async review window.

- **Activities.**
  - Programme Manager publishes the bundle links (§4).
  - Mobile Product Lead publishes the DG-20 questionnaire (§5) with a review deadline at end of Day 4.
  - Invites the Day 5 sync workshop (§6) for all mandatory stakeholders.
- **Exit criteria.** All mandatory stakeholders have acknowledged receipt; workshop is calendarised.
- **Duration.** 1 business day.

### 2.2 Phase 2 — Async review (Days 2–4)

**Goal.** Each stakeholder reviews the bundle and responds to all 20 DGs via the questionnaire, plus flags any out-of-gate concerns.

- **Activities.**
  - Per-stakeholder independent review (~4–6 hours load; see §4.3 time budgets).
  - Submissions go to a shared collation doc owned by Programme Manager.
  - Any stakeholder may raise an **out-of-gate concern** (OOG) for issues not covered by the 20 DGs.
- **Exit criteria.**
  - All mandatory stakeholders have responded to all 20 DGs.
  - OOG list is captured; Mobile Product Lead triages OOGs into (a) must-discuss-at-workshop, (b) defer to amendment workflow, (c) defer to v0.3.
- **Duration.** 3 business days.
- **Failure path.** If ≥ 2 mandatory stakeholders have not responded by end of Day 4, Phase 3 is postponed (§11 failure F1).

### 2.3 Phase 3 — Sync workshop (Day 5)

**Goal.** ~2.5-hour live workshop resolving all DGs with live alternates, all rejected defaults, and all must-discuss OOGs.

- **Activities** (per §6 agenda).
  - §6.1 Opening (10 min).
  - §6.2 Walkthrough of async responses (20 min).
  - §6.3 DG triage — DG-V1..V7, DG-T1..T7, DG-U1..U6 (60 min; ~3 min per live gate on average).
  - §6.4 OOG triage (20 min).
  - §6.5 Amendment slotting (20 min).
  - §6.6 Closing + next-phase assignments (10 min).
- **Exit criteria.**
  - Every DG has a **verdict**: *accept-default*, *adopt-alternate*, *reject*, or *defer-to-v0.3*.
  - Every must-discuss OOG has a verdict.
  - Amendment register (§8) is populated with all non-accept-default verdicts.
  - Per-amendment owner + deadline is assigned.
- **Duration.** 1 business day (workshop ~2.5 hours + prep).

### 2.4 Phase 4 — Amendments (Days 6–8)

**Goal.** Execute all amendments identified in Phase 3 against the source documents.

- **Activities.**
  - Each amendment owner edits the relevant source document (PD-2993, PD-2995, or PD-2994) per the 3-path workflow (§8.3).
  - Each amendment is tracked in the amendment register (§8.2) with status: *open* → *in-review* → *closed*.
  - Cross-amendment consistency checks: Programme Manager verifies that an amendment to PD-2993 propagates into PD-2995 / PD-2994 where cited.
- **Exit criteria.**
  - All amendments closed.
  - A **re-circulation delta** is produced — a short diff doc summarising all edits, sent to all stakeholders.
- **Duration.** 3 business days.
- **Failure path.** An amendment that stakeholders dispute on re-circulation re-enters Phase 3 for a lightweight 30-min sync (§11 failure F4).

### 2.5 Phase 5 — Sign-off + cascade (Days 9–10)

**Goal.** Ratify v0.2 via signed memo (§10), bump source document versions, trigger cascade checklist (§12).

- **Activities.**
  - Mobile Product Lead drafts sign-off memo (§10) citing all DG verdicts + amendment register summary.
  - All mandatory stakeholders sign (async).
  - Once all signatures collected:
    - Source documents bumped: PD-2993 v0.1 → v0.2; PD-2995 v0.1 → v0.2; PD-2994 v0.1 → v0.2.
    - Each source document’s changelog appended with amendment summary and sign-off reference.
    - Cascade checklist (§12) is opened; each item assigned to downstream owner with deadline.
  - PD-2996 closed; PD-2992 parent rolled up to Done.
- **Exit criteria.**
  - Signed memo published and archived.
  - Source documents at v0.2.
  - Cascade checklist live.
- **Duration.** 2 business days.
- **Failure path.** Any mandatory stakeholder refusing signature triggers §11 failure F5.

### 2.6 Overall envelope

| Phase | Days | Effort |
|---|---|---|
| P1 Circulation | 1 | 1h PgM |
| P2 Async review | 3 | 4–6h per stakeholder |
| P3 Sync workshop | 1 | 2.5h × 11 stakeholders + 2h prep |
| P4 Amendments | 3 | variable; ~4–8h per amendment owner |
| P5 Sign-off + cascade | 2 | 2h PM + signature round |
| **Total** | **10** | ~1 FTE-day per mandatory stakeholder |

---

## 3. Stakeholder register

### 3.1 Mandatory stakeholders (8)

| Role | Primary concerns | Bundle focus | DG ownership |
|---|---|---|---|
| Mobile Product Lead | Product coherence; doctrine integrity; cascade coordination | All three docs | DG-V1, V4; DG-U1, U4; chairs sync |
| Clinical Lead | Clinical workflow viability (provider shell); emergency contract | PD-2993 §§3–5, 8; PD-2995 §6.6; PD-2994 §7.6 | DG-V5, V7 |
| Privacy + Compliance Lead | Empty-state privacy; leakage refusal; regulatory posture | PD-2993 §7; PD-2995 §9.5; PD-2994 §6.5 + §10 | DG-V7; DG-T3; DG-U3 |
| Security Lead | Defense-in-depth; server authoritative; bypass prevention | PD-2995 §§3, 5, 11 | DG-T1, T2 |
| Design Lead | UI architecture; shell consistency; pattern taxonomy; design-system scope | PD-2994 end-to-end | DG-U1, U2, U4, U5 |
| Engineering Lead | Resolver architecture; predicate catalogue; performance budgets; component tooling | PD-2995 §§2, 4, 8; PD-2994 §11 | DG-T4, T5, T6 |
| Accessibility Lead | Aria-disclosure; focus handling; empty-state live-region; contrast + dynamic type | PD-2995 §9; PD-2994 §8 | DG-V6; DG-T7; DG-U5 |
| Support Lead | Redirect-to-web contracts; first-tap confirmation UX; tickets UX on SH-IN | PD-2993 FG-SUPPORT; PD-2994 §§3, 7 | DG-V4; DG-U2 |

### 3.2 Advisory stakeholders (3)

Participate in async review; may attend workshop as observers.

| Role | Advisory angle |
|---|---|
| Data Lead | Telemetry event design (PD-2995 §10); privacy-respecting sampling |
| QA Lead | Testing contract (PD-2995 §11); matrix-driven test strategy |
| Legal counsel | Sign-off memo formality; regulatory phrasing; audit-trail requirements |

### 3.3 Role dependencies

- **Mobile Product Lead** chairs the workshop and has final-call if a DG vote deadlocks.
- **Security Lead** has **veto** on DG-T1 and DG-T2; defense-in-depth is non-negotiable in v0.2.
- **Privacy + Compliance Lead** has **veto** on §6.5 / §9.5 (empty-state privacy) realisations.
- **Accessibility Lead** has **veto** on DG-T7 and the §8 a11y patterns as a set.

### 3.4 Absentee rule

A mandatory stakeholder absent at Phase 3 must have submitted Phase 2 responses in full; their async responses serve as their workshop vote. An absent stakeholder with incomplete async responses blocks Phase 3.

---

## 4. Circulation bundle

### 4.1 Nine artefacts

| # | Artefact | Mandatory reading | Reading time |
|---|---|---|---|
| 1 | PD-2993 v0.1 Visibility Map | Full | 90 min |
| 2 | PD-2995 v0.1 Technical Requirements | Full | 90 min |
| 3 | PD-2994 v0.1 UI Architecture | Full | 60 min |
| 4 | PD-2984 v0.1 Role × FG × Permission (context anchor) | §§3–5, matrices | 30 min |
| 5 | PD-2986 v0.1 Role Register (context anchor) | §§4–6 | 20 min |
| 6 | PD-2987 v0.1 Role Journeys (context anchor) | §7 role-switch | 15 min |
| 7 | PD-2991 v0.1 Intent-Indexed Flows (context anchor) | §§4–6 for selected flows | 15 min |
| 8 | PD-2989 v0.1 Intent Register (context anchor) | §5 intent scope table | 10 min |
| 9 | This playbook (PD-2996 v0.1) with the §5 questionnaire + §9 consolidated DG register | Full | 30 min |

### 4.2 Reading order

Prescribed: **3 → 2 → 1 → 9 (questionnaire) → 4/5/6/7/8 as context when needed.**

Rationale: UI architecture (PD-2994) is most concrete and fastest to absorb; technical requirements (PD-2995) translate UI into enforcement; visibility map (PD-2993) is the most abstract doctrine — reading it last makes the abstractions land on concrete mental models.

### 4.3 Time budgets per stakeholder role

- Mobile Product Lead, Design Lead, Engineering Lead: **4–6 hours**.
- Clinical Lead, Privacy + Compliance Lead, Security Lead, Accessibility Lead, Support Lead: **3–4 hours** (focus on §3.1 bundle focus column).
- Advisory stakeholders: **2 hours**.

### 4.4 Delivery mechanism

- Bundle links published in a shared workspace.
- Each stakeholder receives a personalised questionnaire doc (§5) pre-populated with their DG ownership (§3.1) highlighted.
- A Q&A thread is opened for bundle-level clarifications; Mobile Product Lead responds within 4 business hours.

---

## 5. Async review questionnaire

### 5.1 Instrument structure

For each of the 20 DGs, the questionnaire asks three questions:

1. **Verdict choice.** One of: *accept-default*, *adopt-alternate* (choose which), *reject* (provide rationale), *defer-to-v0.3* (provide rationale).
2. **Confidence.** One of: *high*, *medium*, *low*.
3. **Additional comment.** Free text; optional.

### 5.2 Stakeholder-specific highlights

Each stakeholder’s questionnaire highlights their **DG ownership** (§3.1) in bold and adds a secondary question: *do you believe any of the other 14–16 DGs should be escalated to your ownership?*

### 5.3 Out-of-gate (OOG) concern capture

End of the questionnaire has a free-text section: *are there concerns not covered by the 20 DGs that must be discussed in Phase 3?* OOGs captured here feed §6.4 workshop agenda.

### 5.4 Response collation

Programme Manager collates all questionnaires into a matrix view:

- Rows: 20 DGs + OOGs.
- Columns: 11 stakeholders (8 mandatory + 3 advisory).
- Cells: verdict + confidence.

Collated matrix is shared with all stakeholders on the morning of Phase 3 (Day 5 pre-workshop).

### 5.5 Definition of a *live* DG

A DG is **live** (i.e. must be discussed at workshop) if any of:

- ≥ 2 mandatory stakeholders chose *adopt-alternate* or *reject* or *defer*.
- A vetoing stakeholder (§3.3) chose anything other than *accept-default*.
- Mandatory-stakeholder verdicts are split (not all the same).

A DG is **silent** (i.e. can be batch-confirmed at workshop without per-DG discussion) if all mandatory stakeholders chose *accept-default* with ≥ medium confidence.

---

## 6. Sync workshop agenda

### 6.1 Opening (10 min)

- Mobile Product Lead frames the scope (combined bundle, 20 DGs, 2.5-hour envelope).
- Programme Manager presents the async response matrix (§5.4).
- Roll call; confirm vetoing stakeholders present.

### 6.2 Walkthrough of async responses (20 min)

- Scan the matrix for *silent* DGs (§5.5). Batch-confirm silent DGs as *accept-default*.
- List the *live* DGs + must-discuss OOGs; set order.

### 6.3 DG triage (60 min)

- Target: **≤ 3 minutes per live DG** on average.
- For each live DG:
  1. Owner (per §3.1) states the default and its rationale (~30s).
  2. Dissenters state their preferred alternate + reason (~60s).
  3. Open discussion (~60s).
  4. Verdict called by chair:
     - If vetoing stakeholder has chosen a non-default, their choice is binding.
     - Otherwise, simple majority of present mandatory stakeholders, with chair as tie-break.
- Verdict recorded in amendment register (§8).

### 6.4 OOG triage (20 min)

- For each must-discuss OOG:
  - Classify as: *amendment to existing DG*, *new DG for v0.2*, *new DG deferred to v0.3*, or *out-of-scope*.
  - Assign to amendment register if amendment.

### 6.5 Amendment slotting (20 min)

- Each non-accept-default DG verdict + classified OOG gets slotted into the amendment register (§8) with owner + deadline.
- Owner assignment is deliberate; prefer the DG owner from §3.1 unless the verdict re-assigns ownership.

### 6.6 Closing + next-phase assignments (10 min)

- Chair summarises: silent-DG count, live-DG verdicts, amendment count.
- Confirms Phase 4 deadlines.
- Confirms Phase 5 sign-off target.
- Formal close; workshop output archived.

### 6.7 Workshop artefacts

- Live meeting notes published within 4 business hours.
- Amendment register v0 (owners + deadlines) published within 1 business day.
- Programme Manager owns publication.

---

## 7. End-user cohort skip

### 7.1 Decision

**This validation cycle skips end-user cohort usability testing.**

### 7.2 Rationale

- **Consistent with precedent.** PD-2966 (positioning), PD-2972 (use cases), PD-2979 (exclusions), PD-2985 (roles), PD-2990 (intents + flows) all skipped end-user cohort at this layer of doctrine.
- **Doctrine validation vs. UX validation.** PD-2993 + PD-2995 + PD-2994 define *what the mobile product is*, not *how a specific surface feels*. End-user testing is orthogonal — it happens in design-production cycles after mockups exist, not at the UI-architecture level.
- **Internal audience sufficiency.** The 8 mandatory stakeholders collectively represent the perspectives an end-user would surface (clinical, privacy, accessibility, support) and can reason about them at doctrine level.
- **Testable artefact not yet available.** Without mockups (Design Production) or a shipped surface, there is nothing tangible to test with end users.

### 7.3 Post-v0.2 end-user touchpoints

Once Design Production produces first-cut mockups against PD-2994 §11 tokens + components, a **separate end-user cohort playbook** (not owned by PD-2996) will:

- Validate the four empty-state patterns (PD-2994 §6) with real users in three role contexts.
- Validate the role-switch bottom-sheet pattern (PD-2994 §7) with multi-role users.
- Validate redirect-disclosure badge comprehension (PD-2994 §5.4) across literacy cohorts.

PD-2996 v0.1 **references** that future playbook but does not execute it.

### 7.4 Skip is revisitable

If Phase 3 workshop flags that any DG is meaningfully unresolvable without end-user data, the DG may be *deferred-to-v0.3* and an end-user touchpoint scheduled ad hoc. This is a safety valve; the default is skip.

---

## 8. Amendment register + workflow

### 8.1 Purpose

The amendment register is the authoritative ledger of every edit to PD-2993 / PD-2995 / PD-2994 that is made as a result of the validation cycle. It is the primary downstream artefact for auditors and incoming engineers.

### 8.2 Register schema

| Field | Description |
|---|---|
| Amendment ID | A-001, A-002, … |
| Source | DG-V* / DG-T* / DG-U* / OOG-* |
| Target document | PD-2993 / PD-2995 / PD-2994 / multiple |
| Target section | §§ references |
| Workshop verdict | accept-default / adopt-alternate-[X] / reject / defer-to-v0.3 |
| Amendment path | p1 / p2 / p3 (see §8.3) |
| Summary | 1–2 sentences |
| Owner | stakeholder role |
| Deadline | ≤ end of Phase 4 (Day 8) |
| Status | open / in-review / closed |
| Cross-doc impact | list of cascaded edits |
| Sign-off | owner + chair |

### 8.3 Three amendment paths

- **Path 1 — accept-default.** No edit required. Register entry is created for audit only; status auto-closed. Most DGs will be path 1.
- **Path 2 — adopt-alternate.** Source document’s §§ is edited to implement the alternate; changelog appended. If alternate affects another source document (e.g. a PD-2993 alternate that changes a predicate PD-2995 enumerates), a cross-document amendment entry is opened.
- **Path 3 — reject + re-author.** Default and alternates are both rejected; the owner drafts new text for the section; re-drafted text is re-circulated among all mandatory stakeholders for a 48-hour async ack window before being closed.

### 8.4 Cross-document consistency

Programme Manager runs a cross-document consistency check at end of Phase 4:

- Every amendment to PD-2993 is traced through PD-2995 + PD-2994 for required propagation.
- Every amendment to PD-2995 is traced through PD-2994 for required propagation.
- Every amendment to PD-2994 is traced through PD-2993 + PD-2995 for required propagation.

Any inconsistency opens a new amendment entry (*cross-doc consistency amendment*).

### 8.5 Re-circulation delta

End of Phase 4 produces a **re-circulation delta** — a 1-page summary:

- Count of path-1 / path-2 / path-3 amendments.
- List of sections changed per document.
- Any ownership re-assignments.
- Pointers to full diffs.

Stakeholders have ≤ 24 hours to flag any amendment for re-discussion; if none flag, Phase 5 proceeds.

### 8.6 Amendment register template

```markdown
### A-NNN

- Source: DG-V1 | DG-T3 | DG-U4 | OOG-1 ...
- Target document: PD-2993 | PD-2995 | PD-2994 | multiple
- Target section: §X.Y
- Workshop verdict: accept-default | adopt-alternate-[alternate-name] | reject | defer-to-v0.3
- Amendment path: p1 | p2 | p3
- Summary: ...
- Owner: Mobile Product Lead | Design Lead | ...
- Deadline: Day N
- Status: open | in-review | closed
- Cross-doc impact: ...
- Sign-off: ... / ...
```

---

## 9. Consolidated DG-20 register

Verbatim from source documents. Each row carries a sign-off column to be completed during Phase 3 + Phase 5.

### 9.1 PD-2993 DGs (DG-V1..V7)

| # | Gate | Default | Alternate | Reject | Workshop verdict | Owner | Signed |
|---|---|---|---|---|---|---|---|
| DG-V1 | Is the 6-verb taxonomy (§3.1) complete? | Yes | Add verb *degraded* (for partial-function states); expand matrix accordingly | Reduce to 4 verbs | — | Mobile Product | — |
| DG-V2 | Is the 5-layer taxonomy (§3.2) complete? | Yes | Add Layer F *deep-link* layer | Collapse to 3 layers | — | Design | — |
| DG-V3 | Should FG-AUDIT-UI visibility be *always-visible* or conditional-per-role? | Always visible (doctrine) | Conditional hidden for CF-06 and PL-04 | Conditional hidden broadly | — | Clinical / Support | — |
| DG-V4 | Redirect-to-web vs. redirect-via-role-switch: should FG-SUPPORT use *first-tap confirmation*? | First-tap confirmation (AP-06 refusal) | Silent redirect (no confirmation) | Surface in-app ticket creation | — | Support | — |
| DG-V5 | Empty-state-vs-hidden decision tree (§7): is 6-step tree correct? | 6-step (as authored) | Add Step 7 *privacy-scoped check for partner providers* | Collapse to 4 steps | — | Clinical | — |
| DG-V6 | Role-switch stays in-app vs. logout-between-shells? | In-app switch (§8) | Logout-between for SH-IN only | Logout-between universally | — | Accessibility | — |
| DG-V7 | AP-07 cross-profile leakage: banned universally vs. caregiver exception? | Banned universally | Caregiver exception for CF-03 shared bundles | Banned with opt-in unlock | — | Privacy + Compliance | — |

### 9.2 PD-2995 DGs (DG-T1..T7)

| # | Gate | Default | Alternate | Reject | Workshop verdict | Owner | Signed |
|---|---|---|---|---|---|---|---|
| DG-T1 | Three-layer defense-in-depth: server authoritative vs. client-only? | Server authoritative (§5) | Client-only with server audit | Client-only | — | Security | — |
| DG-T2 | Visibility cache TTL: 60s default or shorter? | 60s (§2.4) | 30s (more responsive) | 300s (performance priority) | — | Security / Engineering | — |
| DG-T3 | Visibility-change propagation: server-push primary vs. client-poll primary? | Server-push primary (§7) | Client-poll primary (simpler infra) | Client-poll only | — | Privacy + Compliance | — |
| DG-T4 | Predicate P-03 (isEmergencyWindowOpen): 90-min default vs. role-configurable? | 90-min (§4.3) | Role-configurable 60/90/120 | No time cap | — | Engineering | — |
| DG-T5 | Shell-switch performance budget: ≤ 1.5s P95 vs. ≤ 2.5s? | ≤ 1.5s (§6.5) | ≤ 2.5s (relaxed for older devices) | ≤ 1.0s (aggressive) | — | Engineering | — |
| DG-T6 | Emergency session hard-block on role-switch vs. disabled-with-reason? | Hard-block disabled-with-reason (§6.6) | Soft-block warning | Allow | — | Engineering / Clinical | — |
| DG-T7 | Aria-describedby disclosure pattern (§9.1) vs. aria-live? | aria-describedby (§9.1) | aria-live polite | Visible text only | — | Accessibility | — |

### 9.3 PD-2994 DGs (DG-U1..U6)

| # | Gate | Default | Alternate | Reject | Workshop verdict | Owner | Signed |
|---|---|---|---|---|---|---|---|
| DG-U1 | Is the 6-pattern surface taxonomy (§4.1) complete? | Yes | Add *dashboard* pattern for FG-AGGREGATE (v0.2) | Reduce to 4 patterns | — | Mobile Product / Design | — |
| DG-U2 | Role-switch affordance location — top-chrome right vs. tab-bar centre? | Top-chrome right (§2.6) | Tab-bar centre for multi-role frequent switchers | Menu-buried | — | Design / Support | — |
| DG-U3 | *Switch view* label vs. *Switch role*? | *Switch view* | *Switch role* (doctrine-accurate) | *Change profile* | — | Privacy + Compliance | — |
| DG-U4 | SH-CF tab bar 5 vs. 4? | 5 tabs (capture as dedicated tab) | 4 tabs (capture in More) | 3 tabs | — | Mobile Product / Design | — |
| DG-U5 | Disabled reason-string placement — per-category vs. universal? | Per-category default | Inline helper universally | Aria-only universally | — | Accessibility / Design | — |
| DG-U6 | Emergency-session role-switch — disabled vs. hidden? | Disabled with reason | Hidden | Allow-with-warning | — | Clinical / Design | — |

### 9.4 Aggregate counters (populated post-workshop)

| Metric | Count |
|---|---|
| Total DGs | 20 |
| Silent (batch accept-default) | — |
| Live (discussed) | — |
| accept-default verdicts | — |
| adopt-alternate verdicts | — |
| reject verdicts | — |
| defer-to-v0.3 verdicts | — |
| OOGs raised | — |
| OOGs escalated to amendment | — |

---

## 10. Sign-off memo template

```markdown
# Mobile Role Visibility Doctrine — v0.2 Sign-Off Memo

## Status

v0.2 ratified on [DATE].

## Scope of ratification

This memo ratifies v0.2 of the combined mobile role-visibility bundle:

- [PD-2993 v0.2 — Mobile Role Visibility Map](../pd-2993-mobile-role-visibility-map.md)
- [PD-2995 v0.2 — Mobile Visibility Technical Requirements](../pd-2995-mobile-visibility-technical-requirements.md)
- [PD-2994 v0.2 — Mobile Role UI Architecture](../pd-2994-mobile-role-ui-architecture.md)

All three documents graduate from v0.1 (draft) to v0.2 (ratified doctrine) as of this signature.

## Workshop summary

- Workshop date: [DATE]
- Participants: [LIST]
- Silent DGs (batch accept-default): [N]
- Live DGs (discussed): [N]
- Amendments executed: [N]
- OOGs captured + resolved: [N] / [N]
- End-user cohort: skipped (per §7 rationale)

## DG-20 verdict ledger

[Pasted from §9.4 populated aggregate table plus per-DG verdicts from §§9.1–9.3]

## Amendment register

[Pasted summary of amendment register §8.2, linked to full register]

## Cascade triggers

Per §12 of this playbook, the following downstream actions are triggered:

- [LIST]

## Doctrine guarantees

By signing, the undersigned affirm:

- The 6-verb visibility taxonomy is complete for v0.2 scope.
- The three-layer defense-in-depth enforcement is binding.
- The 3-shell morphology (SH-CF / SH-PL / SH-IN) is the authoritative mobile architecture.
- The 8 UI anti-patterns (PD-2994 §10) are refused at architecture, runtime, and testing layers.
- Any future visibility change must trigger a lighter re-validation cycle (PD-2996 v0.2 playbook, authored post-ship).
- The empty-state privacy rule (PD-2993 §7.4, PD-2995 §9.5, PD-2994 §6.5) is binding: no empty state may leak counts, identifiers, or existence signals for records the role cannot access.

## Signatures

- Mobile Product Lead: ___________________________
- Clinical Lead: ___________________________
- Privacy + Compliance Lead: ___________________________
- Security Lead: ___________________________
- Design Lead: ___________________________
- Engineering Lead: ___________________________
- Accessibility Lead: ___________________________
- Support Lead: ___________________________

## Advisory acknowledgements

- Data Lead: ___________________________
- QA Lead: ___________________________
- Legal counsel: ___________________________

## Amendment history

[Future updates appended here.]
```

---

## 11. Failure modes + escalation paths

Six failure classes.

### 11.1 F1 — Incomplete Phase 2 async review

- **Symptom.** By end of Day 4, ≥ 2 mandatory stakeholders have not submitted questionnaires.
- **Impact.** Phase 3 cannot proceed.
- **Escalation.** Mobile Product Lead + Programme Manager contact absentees directly; 24-hour extension granted. Beyond 24 hours, Phase 3 is postponed by ≥ 2 business days.
- **Prevention.** Phase 1 circulation includes explicit deadline acknowledgements.

### 11.2 F2 — Vetoing stakeholder absent at Phase 3

- **Symptom.** Vetoing stakeholder (Security / Privacy + Compliance / Accessibility, per §3.3) absent at workshop without submitting Phase 2 async responses.
- **Impact.** Their vetoing DGs cannot be resolved.
- **Escalation.** Workshop proceeds for non-vetoed DGs; vetoed DGs are held open, resolved via async consultation post-workshop within 3 business days.
- **Prevention.** §3.1 calendarisation confirms vetoing stakeholders Day 1; mid-Phase 2 check-in reminds them of critical DGs.

### 11.3 F3 — Workshop overrun

- **Symptom.** 2.5-hour envelope exhausted with ≥ 3 live DGs unresolved.
- **Impact.** Resolution slips into amendment phase as async discussions.
- **Escalation.** Chair calls for async follow-up on the un-resolved DGs; amendment register captures with *pending-async* status. A 30-min async-sync consultation is scheduled.
- **Prevention.** §6.3 target of 3 min / DG; pre-workshop silent-DG batching (§5.5) reduces load.

### 11.4 F4 — Amendment disputed on re-circulation

- **Symptom.** Stakeholder flags an amendment on re-circulation delta (§8.5) as incorrectly executed.
- **Impact.** Amendment cannot close.
- **Escalation.** Lightweight 30-min re-sync (subset of stakeholders); amendment re-opened, re-drafted, re-circulated.
- **Prevention.** Cross-document consistency check (§8.4) at end of Phase 4.

### 11.5 F5 — Mandatory stakeholder refuses signature

- **Symptom.** At Phase 5, a mandatory stakeholder declines to sign the memo.
- **Impact.** v0.2 cannot be ratified.
- **Escalation.** Mobile Product Lead convenes a focused 30-min discussion with the refusing stakeholder + vetoing stakeholders; root cause identified; either an additional amendment cycle is opened, or the refusing stakeholder formally abstains (noted in memo).
- **Prevention.** Phase 3 workshop must close with explicit signature-willingness confirmation from every mandatory stakeholder.

### 11.6 F6 — Post-v0.2 visibility decision without re-validation

- **Symptom.** A downstream ticket or ADR mutates visibility rules without referencing PD-2996.
- **Impact.** Doctrine drift; audit trail broken.
- **Escalation.** Mobile Product Lead halts the ticket; requires a formal amendment against the ratified v0.2 bundle or a lighter PD-2996 v0.2 cycle.
- **Prevention.** Every ticket template (PD-2978) references PD-2996 as the visibility authority; code review gates include a visibility-doctrine check for ADRs touching visibility.

---

## 12. Post-sign-off cascade checklist

Once the memo is signed and source documents are at v0.2, the following cascades open. Each item has an owner, a target document / artefact, and a deadline (default ≤ 10 business days post-sign-off unless otherwise noted).

### 12.1 From PD-2993 cascade register

| # | Action | Target | Owner | Notes |
|---|---|---|---|---|
| C-1 | Update PD-2984 matrix cells flagged by PD-2993 §11 | PD-2984 v0.2 | Mobile Product | Only if DG-V* verdicts touched permissions |
| C-2 | Update PD-2987 §7 role-switch UX | PD-2987 v0.2 | Mobile Product | Align with PD-2994 §7 affordance |
| C-3 | Update PD-2991 §6 cross-intent pivots | PD-2991 v0.2 | Mobile Product | Reconcile pivot predicates with §7 tree |
| C-4 | Publish 3-shell morphology as canonical architecture | new shell-morphology ADR | Engineering | |
| C-5 | Run anti-pattern regression design against §9 AP list | PD-2994 §10 | Design | Already in scope |
| C-6 | File watch items for DG-V3 (FG-AUDIT-UI for CF-06 / PL-04) | backlog ticket | Support / Clinical | |
| C-7 | Update ticket template (PD-2978) with visibility-gate reference | PD-2978 v0.2 | Mobile Product | |

### 12.2 From PD-2995 cascade register

| # | Action | Target | Owner | Notes |
|---|---|---|---|---|
| C-8 | Codify visibility resolver architecture | engineering tech spec | Engineering | |
| C-9 | Implement predicate catalogue (P-01..P-10) | engineering tickets | Engineering | Each predicate = separate ticket |
| C-10 | Build matrix-driven visibility test suite | QA work plan | QA | Per §11 testing contract |
| C-11 | Build anti-pattern regression tests | QA work plan | QA | AP-01..AP-06 + AUI-01..AUI-08 |
| C-12 | Telemetry event schema | Data engineering spec | Data | 13 events per §10 |
| C-13 | Performance budget monitoring | SRE + Data | Engineering | Latency / cache-hit-rate dashboards |
| C-14 | Document bypass-prevention test cases | Security audit doc | Security | |

### 12.3 From PD-2994 cascade register

| # | Action | Target | Owner | Notes |
|---|---|---|---|---|
| C-15 | Implement §11 design-system tokens | design-system v-next | Design | Pre-production blocker |
| C-16 | Implement §11 components | design-system v-next | Design + Engineering | Pre-production blocker |
| C-17 | Produce first-cut mockups against §§2–4 patterns | Design Production | Design | Post-v0.2 production-kickoff |
| C-18 | Schedule end-user cohort touchpoint | Design Production | Design | Per §7.3 |
| C-19 | Storybook 6-verb matrix | component catalogue | Engineering | Per §11.4 |
| C-20 | Accessibility review against §8 | Accessibility audit doc | Accessibility | |
| C-21 | First-switch educational dialog copy authoring | Design Production | Design | Per §7.3 |

### 12.4 Aggregate cascade items

**21 items** open at v0.2 sign-off. Programme Manager maintains the cascade tracker in a shared workspace; monthly status review until all items close.

### 12.5 Cascade closure

The PD-2992 parent ticket is rolled up to *Done* after memo signature. Cascade items are tracked independently; closure of individual cascade items is not a precondition for PD-2992 rollup but is required for production-readiness.

---

## 13. Known limitations

1. **10-day envelope is a target, not a guarantee.** F1–F5 failures may extend the cycle to ~15 business days.
2. **End-user cohort deferred.** See §7; production-level UX validation is a separate workstream.
3. **Regulatory sign-off deferred.** Legal counsel participates as advisory; formal regulatory audit is outside scope.
4. **Security audit is co-incident but distinct.** Security Lead signature in §10 is product-level; formal penetration testing is out of scope.
5. **No tooling for the questionnaire.** §5 questionnaire is manual (shared doc); a Jira-form / survey-tool version is v0.2 of this playbook.
6. **Single validation cycle.** v0.3+ visibility changes require re-running a lighter version; v0.2 of this playbook would author that lighter process.
7. **Advisory stakeholders have no vote.** Data / QA / Legal can flag OOGs but not cast DG verdicts. This is deliberate but risks omitting edge cases.
8. **Amendment path-3 (reject + re-author) is open-ended.** Re-drafted text re-circulation is 48 hours; if multiple stakeholders contest re-drafts, a secondary sync is required.
9. **Cross-document consistency check (§8.4) is manual.** No tooling; Programme Manager’s diligence is the only safety.
10. **OOGs lack a taxonomy.** Free-text capture at §5.3 is intentionally open but risks OOG-classification disputes at §6.4.

---

## 14. Self-acceptance gate

10-item self-check.

1. 5-phase workflow with ~10-day envelope (§2). ✓
2. Stakeholder register 8 mandatory + 3 advisory with veto model (§3). ✓
3. 9-artefact circulation bundle with reading-order (§4). ✓
4. Async questionnaire with 20-DG coverage + OOG capture (§5). ✓
5. Sync workshop agenda with 3-min-per-DG target (§6). ✓
6. Explicit end-user cohort skip + revisitable safety valve (§7). ✓
7. Amendment register template + 3-path workflow (§8). ✓
8. Consolidated DG-20 register with sign-off columns (§9). ✓
9. Sign-off memo template (§10) + 6 failure modes (§11). ✓
10. 21-item post-sign-off cascade checklist (§12) with 10 known limitations (§13). ✓

All 10 checked.

---

## 15. Handoff

### 15.1 To PD-2992 parent

- After Phase 5 sign-off, PD-2996 is marked Done, and the PD-2992 parent is transitioned to Done.
- Parent-level roll-up comment: the v0.2 bundle is the canonical mobile role-visibility doctrine.

### 15.2 To downstream subtask owners (via cascade items)

- **Mobile Product Lead.** Owns C-1, C-2, C-3, C-7, C-19.
- **Engineering Lead.** Owns C-4, C-8, C-9, C-13, C-16, C-19.
- **Design Lead.** Owns C-5, C-15, C-16, C-17, C-18, C-21.
- **Accessibility Lead.** Owns C-20.
- **Security Lead.** Owns C-14.
- **QA Lead.** Owns C-10, C-11.
- **Data Lead.** Owns C-12.
- **Support Lead.** Owns part of C-6.
- **Clinical Lead.** Owns part of C-6.

### 15.3 To future validation cycles

- A **lighter PD-2996 v0.2 playbook** is authored post-ship to cover incremental visibility changes. That document inherits:
  - The 6-verb taxonomy (PD-2993).
  - The 3-layer enforcement (PD-2995).
  - The 6-pattern surface taxonomy (PD-2994).
- Incremental visibility change = scoped questionnaire + 1-day workshop + 3-day amendment cycle, not a full 10-day cycle.

### 15.4 To auditors / joiners

- The signed memo (§10) + amendment register (§8) + DG-20 ledger (§9) are the authoritative record.
- Every visibility decision in the mobile product has an anchor: either a v0.1 default, an amended v0.2 default, or a later-ticket amendment against v0.2.
- No visibility decision in production has a *missing rationale*.

---

## 16. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2996 | 2026-04-22 | Initial playbook (framework- and agent-agnostic). 5-phase workflow (§2: Circulation / Async review / Sync workshop / Amendments / Sign-off + cascade) with ~10-day target envelope. Stakeholder register (§3) with 8 mandatory + 3 advisory roles, veto model (Security / Privacy + Compliance / Accessibility on scoped DGs), absentee rule. Circulation bundle (§4) with 9 artefacts, prescribed reading order (PD-2994 → PD-2995 → PD-2993 → questionnaire → context), time budgets per stakeholder. Async review questionnaire (§5) with 3-question-per-DG instrument (verdict / confidence / comment), stakeholder-specific highlights, OOG capture, collation matrix, silent-vs-live DG definition. Sync workshop agenda (§6) with 2.5-hour envelope, 10-20-60-20-20-10 timing, 3-min-per-DG target, veto-binding and chair-tie-break resolution. End-user cohort skip (§7) with precedent rationale (PD-2966 / PD-2972 / PD-2979 / PD-2985 / PD-2990), post-v0.2 touchpoints outlined, skip revisitable safety valve. Amendment register schema (§8) with 3-path workflow (accept-default / adopt-alternate / reject-and-re-author), cross-document consistency check, re-circulation delta, amendment template. Consolidated DG-20 register (§9) with verbatim DG-V1..V7 + DG-T1..T7 + DG-U1..U6 from source documents, plus sign-off columns, plus aggregate counter schema. Sign-off memo template (§10) ratifying v0.2 across PD-2993 / PD-2995 / PD-2994 with 6 doctrine guarantees + signature block for 8 mandatory + 3 advisory stakeholders. Failure modes (§11) — 6 classes (F1 incomplete async / F2 veto absence / F3 workshop overrun / F4 amendment disputed / F5 signature refusal / F6 post-v0.2 drift) with escalation and prevention paths. 21-item post-sign-off cascade checklist (§12) operationalising 7 + 7 + 7 source-document cascades across 9 owners. Ten known limitations (§13) + 10-item self-acceptance gate (§14, all ✓) + handoff to PD-2992 parent / downstream subtask owners / future validation cycles / auditors (§15). |
