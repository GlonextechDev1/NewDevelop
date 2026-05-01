# PD-3002 — Mobile UX Principles Refinement Protocol

> **Parent story:** [PD-2998 — Task 1.7 — Define Mobile UX Principles](https://glonextech.atlassian.net/browse/PD-2998)
> **Subtask:** [PD-3002 — Review and Refine Principles Based on Feedback](https://glonextech.atlassian.net/browse/PD-3002)
>
> **Role of this document.** PD-3002 is the *refinement protocol* for the PD-2998 soft-gate bundle. Where PD-3001 is the *graduation ceremony* (one-shot, v0.1 → v0.2), PD-3002 is the *recurring workflow* (v0.2 → v0.3 → v0.N) that consumes feedback from diverse sources and lands it as principled amendments to PD-2999 (register) and PD-3000 (guide).
>
> **Upstream anchors (authoritative):**
> - [PD-2999 v0.1 — Mobile UX Principles Register](./pd-2999-mobile-ux-principles-register.md) — 7 principles + 8 APX entries.
> - [PD-3000 v0.1 — Mobile UX Principles Reference Guide](./pd-3000-mobile-ux-principles-guide.md) — operational companion + 10 APX entries.
> - [PD-3001 v0.1 — Mobile UX Principles Validation Playbook](./pd-3001-mobile-ux-principles-validation.md) — graduation workflow + amendment register.
>
> **Supporting anchors:** PD-2970 (pillars), PD-2972 / PD-2979 / PD-2985 / PD-2990 / PD-2996 (prior refinement-adjacent precedents), PD-2978 (ticket template), PD-2991 (flows), PD-2994 (UI architecture), PD-2984 (permissions), PD-2993 (visibility).
>
> **Sibling subtasks under PD-2998:** PD-2999, PD-3000, PD-3001 — all done. PD-3002 is the terminal subtask; completion triggers PD-2998 parent rollup.
>
> **Parent AC (verbatim):** *“app design decisions have a stable UX philosophy.”* Stability requires not only ratification (PD-3001) but also managed evolution (PD-3002).

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **triage framework** (§2) for classifying any incoming feedback item.
2. A **5-state amendment lifecycle** (§3) that carries items from capture to application.
3. A **two-track cadence model** (§4) — graduation cycle (PD-3001 one-shot) vs quarterly cycle (UC-08 recurring).
4. **Versioning rules** (§5) for PD-2999 / PD-3000 (semver-style for doctrine, inherited changelog conventions).
5. A **principle-retirement protocol** (§6) — closes PD-3001 limitation #10.
6. A **principle-addition protocol** (§7) — symmetrical with §6.
7. A **feedback-source taxonomy** (§8) — enumerates the channels through which amendments enter.
8. **Roles and responsibilities** (§9) — who owns each state, who is consulted per triage class.
9. An **amendment register** (§10) — append-only, shared between PD-3001 (initial cycle) and PD-3002 (subsequent).
10. **Failure modes** (§11) — drift, scope-creep, versioning collision, orphaned amendments.
11. **Cross-document cascade register** (§12).
12. **Open questions** (§13), **known limitations** (§14), **self-acceptance gate** (§15), **handoff** (§16), **changelog** (§17).

### 1.2 What this document is NOT

- **Not a rewrite of PD-2999 or PD-3000.** It never authors principle doctrine; it authors *the process by which doctrine changes*.
- **Not a one-time artefact.** It is the long-lived governance spine for the principle corpus.
- **Not PD-3001’s sign-off memo.** PD-3001 ratifies v0.1 → v0.2; PD-3002 handles every cycle after.
- **Not a replacement for UC-08 quarterly cadence.** UC-08 (PD-2999 §10) is the *cadence driver*; PD-3002 is the *protocol* UC-08 executes.
- **Not a QA / test plan.** Testable signals (PD-2999 §6; PD-3000 §2) are owned elsewhere; this document references them.

### 1.3 Why refinement needs a dedicated protocol

- **Feedback enters from multiple channels.** Without a single protocol, PD-3001 amendments, UC-08 quarterly reviews, design-escalation log entries, post-ship analytics, and ad-hoc stakeholder submissions land inconsistently.
- **Doctrine drift is a real risk.** Principles that never change become ritual; principles that change unilaterally become unstable. PD-3002 balances both failure modes.
- **Versioning hygiene matters downstream.** PD-2994 / PD-2991 / PD-2978 all cite PD-2999 / PD-3000 by version; without defined semver, downstream citations cannot be audited.
- **Principle retirement and addition have no current protocol.** PD-3001 limitation #10 flagged retirement explicitly; addition was implicit in X-01 responses. PD-3002 authors both.

### 1.4 Workflow position

- **Predecessors.** PD-2999 v0.1 (done). PD-3000 v0.1 (done). PD-3001 v0.1 (done).
- **This subtask.** Refinement protocol authored; authoring is the deliverable.
- **Successors.**
  - **Immediate.** PD-2998 parent rollup to *Done* (all four subtasks complete).
  - **Recurring.** Each UC-08 cycle consumes this protocol.

### 1.5 Audience

- **Primary.** Mobile Product Lead (owns §§3–10 execution).
- **Primary.** Design Lead (co-owns; shares triage and amendment drafting).
- **Secondary.** Engineering / QA / Privacy / Accessibility Leads (consulted per triage class per §9).
- **Secondary.** Product-ops / ticket triage (consumes version bumps for cited tickets).
- **Tertiary.** Future Mobile Product Leads (this document is the onboarding artefact for governance of the principle corpus).

### 1.6 How to read this document

- **First-time read.** Read §§1–4 to understand the governance spine; skim §§5–8 for specifics; reference §§9–12 as needed.
- **At quarterly cycle start.** Read §4.2 (quarterly track) + §3 (lifecycle) + §10 (register).
- **When a new principle is proposed.** Read §7.
- **When a principle is under pressure to retire.** Read §6.

---

## 2. Triage framework

Every incoming feedback item is classified before it enters the amendment lifecycle. Classification determines who is consulted (§9), which instruments apply, and the versioning implication (§5).

### 2.1 Classes

| Class | Definition | Example |
|---|---|---|
| T-01 **Editorial** | Typo, wording refinement, grammar, punctuation, tone-gate fix. No meaning change. | *“signal” → “indicator” in one P-05 testable-signal line.* |
| T-02 **Structural** | Section reordering, schema column addition, new sub-section, reorganisation that clarifies existing doctrine. | *Move §7 APX register earlier in PD-2999; add a “scope-exemplar” column to the per-FG table.* |
| T-03 **Doctrinal** | Principle doctrine change, new principle, retired principle, APX addition / removal, testable-signal change that tightens or loosens measurement. | *Tighten P-03 concept budget from ≤ 5 to ≤ 4 on compact surfaces; retire P-07 as a principle and demote to operational guide rule.* |
| T-04 **Cross-doc** | Amendment whose scope exceeds PD-2999 + PD-3000; triggers changes in cited docs (PD-2994 / PD-2978 / PD-2991 / etc.). | *New P-08 *offline-tolerant* requires PD-2994 offline-affordance patterns + PD-2984 offline-permission column.* |

### 2.2 Default triage heuristic

- **Tone-gate fixes, curly-apostrophe corrections, typos** → T-01.
- **Adding a column, renaming a heading, splitting a section** → T-02.
- **Changing *what the principle says*** → T-03.
- **Adding a column to PD-2984 / rewriting a PD-2991 flow step / introducing a new empty-state pattern in PD-2994** → T-04.

### 2.3 Triage ambiguity

- When a proposal could be T-02 or T-03, escalate up (T-03). Under-classification is the greater risk.
- When a proposal could be T-03 or T-04, escalate up (T-04). Cross-doc blast-radius must be identified early.
- Escalations are recorded in the amendment register (§10) *Triage* field with a note.

### 2.4 Triage exit

- A triaged item carries: class, affected section(s), author, date, source (§8), and a proposal statement.
- Triage is a one-person decision by Mobile Product Lead or Design Lead; contested triage goes to §11.FM-02 escalation.

### 2.5 Anti-pattern triage decisions

- **Do not merge multiple items into a single amendment** unless they share a surface and a class.
- **Do not promote a T-01 editorial sweep into a T-03 doctrinal amendment** — they travel separately even if both touch the same section.
- **Do not defer triage** beyond 7 calendar days of capture.

---

## 3. Amendment lifecycle — 5 states

Every amendment moves through five states. Backward transitions are allowed only under defined conditions.

### 3.1 State: *captured*

- **Entry.** Feedback item enters from any §8 channel.
- **Owner.** Whoever records it.
- **Instrument.** Append row to §10 amendment register with minimum fields (source, description, date).
- **Exit.** Triaged per §2.
- **Backward.** N/A (captured is the first state).

### 3.2 State: *triaged*

- **Entry.** §2 classification assigned.
- **Owner.** Mobile Product Lead or Design Lead.
- **Instrument.** §10 register row updated with class + affected sections.
- **Exit.** Assigned a cycle slot (graduation cycle for PD-3001 items; quarterly cycle for UC-08 items; see §4).
- **Backward.** Re-triage allowed if class is challenged (logged in register).

### 3.3 State: *drafted*

- **Entry.** Author assigned; proposal text drafted for the amendment.
- **Owner.** Assigned author (typically a signer whose domain aligns with the class).
- **Instrument.** Draft stored in a v0.N-candidate branch; §10 register row updated with *Draft* link + author.
- **Exit.** Draft ready for circulation to the relevant consultation circle (§9).
- **Backward.** If draft reveals unanticipated cross-doc scope, re-triage to T-04 and restart drafting.

### 3.4 State: *circulated*

- **Entry.** Draft shared with consultation circle.
- **Owner.** Mobile Product Lead (drives consensus).
- **Instrument.** Async review window (24–72 hours by class, see §4.4 cadence); lazy-consensus or explicit-consent depending on class.
- **Exit.** Consultation circle verdict: *accepted* / *accepted-with-revision* / *rejected* / *deferred*.
- **Backward.** *accepted-with-revision* returns to *drafted* with noted changes.

### 3.5 State: *applied*

- **Entry.** Verdict *accepted* or *accepted-with-revision* post-revision.
- **Owner.** Author (writes the final edit); Mobile Product Lead (reviews and merges).
- **Instrument.** Merge to main branch; changelog row added to PD-2999 and/or PD-3000 with AM-ID; version bumped per §5.
- **Exit.** Amendment marks *applied* in §10 register with commit link.
- **Backward.** Post-merge reversals require a new amendment (reversal-as-amendment) and fresh lifecycle run. Never silent-revert.

### 3.6 Lifecycle invariants

- Every §10 register row advances strictly left-to-right except where §§3.2 / 3.3 explicitly allow re-entry.
- **Captured → applied elapsed time** SLAs:
  - T-01 editorial: ≤ 14 days.
  - T-02 structural: ≤ 30 days (typically batched with next cycle).
  - T-03 doctrinal: ≤ 90 days (one quarterly cycle).
  - T-04 cross-doc: ≤ 180 days (multi-doc coordination).
- Items exceeding SLA are escalated to Mobile Product Lead per §11.FM-04.

---

## 4. Two-track cadence model

### 4.1 Graduation track

- **Trigger.** PD-3001 v0.1 execution.
- **Cycle.** Single occurrence.
- **Input.** PD-3001 §8.3 amendment register (populated during Phases 2–3) + §8.4 residual reservations.
- **Output.** PD-2999 v0.2 + PD-3000 v0.2.
- **Owner.** PD-3001 co-chairs.
- **Handoff.** Post-sign-off, graduation-track items in any state transitioned to *applied* land in PD-3002’s §10 register (seeded via PD-3001 §10 C-05). Items in *captured* or *triaged* at graduation end are carried over into the first quarterly cycle.

### 4.2 Quarterly track (UC-08)

- **Trigger.** PD-2999 §10 UC-08 calendar hold (quarterly).
- **Cycle.** Every ~90 days; 4 cycles per year.
- **Input.**
  - §10 register items not yet *applied*.
  - New items entered via §8 channels since last cycle.
  - Post-ship analytics report (seeded by UG-05 PD-2991 tap-count audit + supplementary sources).
  - Design-review escalation log (PD-3000 §9.5).
- **Output.** Minor version bump (PD-2999 v0.N.(M+1), PD-3000 v0.N.(M+1)) — doctrinal change may trigger major bump per §5.
- **Owner.** Mobile Product Lead + Design Lead.
- **Handoff.** Post-cycle sign-off memo (lighter variant of PD-3001 §8.4) committed at `pd-uc-08-cycle-[yyyy-qn]-signoff.md`.

### 4.3 Phase structure of quarterly cycle

Mirrors PD-3001 §2 but compressed to ~5 days:

1. **Phase Q-1 — prep (day 0).** Mobile Product Lead compiles register + analytics + escalation log.
2. **Phase Q-2 — triage + draft (days 1–2).** §§2–3 run in fast-forward; all unresolved items triaged, drafts assigned.
3. **Phase Q-3 — circulation (days 2–4).** §3.4 state engaged; 48-hour async window for T-01 / T-02, 72-hour for T-03 / T-04.
4. **Phase Q-4 — apply + publish (day 5).** §3.5 state run for all consented items; version bump; lighter sign-off memo.

### 4.4 Consultation window by class

- **T-01 editorial.** 24 hours, lazy-consensus.
- **T-02 structural.** 48 hours, lazy-consensus.
- **T-03 doctrinal.** 72 hours, explicit consent from at least Design Lead + Mobile Product Lead + Engineering Lead + whoever owns the affected DG (PD-3001 §3 slice).
- **T-04 cross-doc.** 72 hours for principle-side amendment + parallel cascade PRs to affected docs (each PR carries its own review protocol).

### 4.5 Emergency track (out-of-cycle)

- **Trigger.** Critical defect in doctrine surfaced during design review (e.g. a principle causes a privacy / accessibility blocker).
- **Cycle.** Ad hoc; run within 72 hours.
- **Process.** Compressed T-03 or T-04 lifecycle; requires explicit consent from Design Lead + Mobile Product Lead + the domain lead whose concern triggered the emergency.
- **Post-cycle.** Emergency amendment joins the next quarterly cycle retrospective for lessons-learned.

### 4.6 Non-cycle items

- **Principle-retirement proposals.** See §6; never applied within a quarterly cycle without explicit graduation to the next major version.
- **Principle-addition proposals.** See §7; same graduation rule.

---

## 5. Versioning rules

### 5.1 Semver-style convention

- **`vMAJOR.MINOR`** applied to both PD-2999 and PD-3000 (tracked in lockstep until §5.4 de-linking is proposed).
- **MAJOR bump** (v0 → v1, v1 → v2, etc.): principle added, principle retired, principle doctrine rewritten, APX register restructured, per-FG table schema changed.
- **MINOR bump** (v0.1 → v0.2): doctrinal tightening that does not change principle identity, APX entries added / reworded, testable-signal additions, new worked examples, new section, triage-process amendment in PD-3002 itself.
- **No PATCH series at v0.x**; editorial T-01 fixes are batched into the next MINOR bump to avoid version churn.
- **Once v1.0 is reached** (post first principle-retirement or principle-addition), a PATCH series is introduced for editorial drift.

### 5.2 Lockstep requirement

- **PD-2999 and PD-3000 are versioned in lockstep** through v0.x.
- **Rationale.** The guide operationalises the register; a misalignment of versions breaks the citation contract used by downstream docs.

### 5.3 Changelog conventions

- **Per-doc changelog** at the end of PD-2999 / PD-3000 / this document; inherits the format used in PD-2999 v0.1 entry: `| Version | Author | Date | Change |`.
- **Change description** must:
  - Reference AM-ID(s) from §10 register.
  - Summarise the what in present-active register, sentence case.
  - List affected section numbers.
  - Note downstream cascade implications (e.g. *triggers PD-2994 §10 review*).

### 5.4 De-linking trigger

- **Condition.** PD-3000 needs an amendment that does not affect PD-2999 (e.g. adding a new worked example).
- **Current rule.** Bump PD-3000 MINOR without bumping PD-2999. This is a permitted *one-way drift* for the guide only.
- **Reverse direction.** PD-2999 MINOR bumps always bump PD-3000 MINOR — operationalisation must stay aligned.

### 5.5 Downstream citation discipline

- **Every downstream doc that cites PD-2999 / PD-3000 must include the version at citation time.** E.g. *PD-2999 v0.2 P-03*.
- **On version bump**, Mobile Product Lead runs a citation audit (§12 cascade C-04) to verify no stale references linger.

### 5.6 Tagging + commit hygiene

- **Each version bump is a single commit** with a descriptive message (format: `PD-2999 v0.N.M: [AM-IDs]`).
- **Tags.** Repo tags `pd-2999-v0.2`, `pd-3000-v0.2` applied at release.
- **Parallel work.** Never bump a version mid-draft; all amendments for the bump land first.

---

## 6. Principle-retirement protocol

### 6.1 Trigger conditions

Any of the following may propose retirement:

- **Empirical.** Post-ship analytics (UG-05 tap-count audit; other telemetry) show the principle is not binding any actual design.
- **Redundancy.** Review cycle concludes the principle is a restatement of another principle (e.g. P-01 and P-04 merged).
- **Scope drift.** The principle is found to apply only to a narrow surface set and should be demoted to a per-FG rule in PD-3000 §3 instead of living as a top-level principle.
- **Conflict.** The principle has become un-operationalisable due to evolving hard gates (PD-2984 / PD-2993 / PD-2995).

### 6.2 Proposal format

- **File.** Drafted as a memo at `docs/product/mobile/pd-3002-retirement-proposal-[principle-id].md`.
- **Required content.**
  - Principle being retired (ID + doctrine).
  - Evidence basis (with citations).
  - Migration plan for dependent artefacts (APX entries depending on the principle, testable signals, per-FG bindings, PD-3000 §§3 + 5 + 6 entries).
  - Alternative: is the doctrine absorbed into another principle, or permanently removed?
  - Downstream cascade (PD-2994 / PD-2978 / PD-2991).

### 6.3 Review circle

- **Required consent.** Design Lead + Mobile Product Lead + all 4 other mandatory signers (Engineering / QA / Privacy / Accessibility).
- **Advisory input.** Clinical Advisor + Customer Support Lead invited; advisory.
- **Review window.** 10 days (longer than quarterly cycle T-03; retirement is non-reversible without another retirement-class process).

### 6.4 Application

- **On approval.** Major version bump (v0.N → v(N+1).0). Principle moved to a *retired* section at the end of PD-2999 (never deleted; retained with retirement date + reason).
- **APX entries.** Those solely dependent on the retired principle are demoted: reclassified under the nearest surviving principle, or moved to a general APX register in PD-3000 §6.
- **Testable signals.** Same treatment.
- **Per-FG bindings.** PD-3000 §3 table is re-derived; the retired principle is removed from Binding / Advisory / Silent columns.
- **Downstream cascade.** All T-04 cascades (§12) for the bumped version.

### 6.5 Post-retirement audit

- **After 2 quarterly cycles**, Mobile Product Lead audits whether retirement caused design drift (principles previously guiding designs are now absent).
- **If drift observed**, propose either (a) re-instatement under a new principle ID, or (b) stronger codification in the absorbing principle.

### 6.6 Anti-pattern retirements

- **Do not retire a principle because it is currently unused.** Unused may mean not-yet-tested-in-practice. Minimum 2 cycles of empirical non-binding required.
- **Do not retire silently.** Every retirement is a MAJOR bump with announcement per §4 cadence.
- **Do not retire simultaneously with a new-principle addition** without a deliberate review (PD-2998 implicit assumption was 7 principles; shifting multiple in one cycle destabilises the corpus).

---

## 7. Principle-addition protocol

Symmetrical to §6, framed positively.

### 7.1 Trigger conditions

- **X-01 response in PD-3001 Phase-2.** A mandatory signer identifies a missing principle.
- **Quarterly cycle pattern detection.** An anti-pattern recurs across designs that the current 7 principles cannot classify cleanly.
- **Cross-doc emergence.** A concept repeatedly appearing in PD-2994 / PD-2991 / PD-2978 (e.g. *offline-tolerant*) requires principle-level expression.

### 7.2 Proposal format

- **File.** Drafted as a memo at `docs/product/mobile/pd-3002-addition-proposal-[proposed-id].md`.
- **Required content.**
  - Proposed principle: ID, name, doctrine sentence, full 9-field schema per PD-2999 §3.
  - Rationale for inclusion (missing-gap argument with citations).
  - Proposed scope (universal / shell-scoped / FG-scoped).
  - Operational levers (design-side + microcopy-side + engineering-side).
  - Testable signals (minimum 3).
  - Proposed anti-patterns (minimum 2 APX entries).
  - Interaction matrix update (how the new principle interacts with the existing 7 — reinforcing / tensional / orthogonal per pair; PD-2999 §5 + PD-3000 §4).
  - Per-FG binding proposal for PD-3000 §3.
  - Downstream cascade.

### 7.3 Review circle

- **Required consent.** Same as §6.3 (all 6 mandatory signers).
- **Advisory input.** Clinical Advisor + Customer Support Lead invited.
- **Review window.** 10 days.

### 7.4 Application

- **On approval.** Major version bump. New principle added to PD-2999 §4 in canonical order. All register structures updated: §5 interaction matrix, §6 signals catalogue, §7 pillar crosswalk, §8 APX register. PD-3000 §§2 (checklist adds two new questions), 3 (per-FG table gains a column), 4 (interaction matrix gains 7 new pairs), 6 (APX sweep map gains new entries), 8 (role-specific notes considered).
- **Worked examples.** PD-3000 §5 worked examples must be re-audited against the new principle; at minimum, the 6 existing examples should be re-evaluated with the new principle added, and any borderline findings captured as DGs for the next cycle.

### 7.5 Post-addition audit

- **After 2 quarterly cycles**, Mobile Product Lead audits whether the new principle is (a) binding real designs, (b) generating testable-signal data, (c) surfacing anti-patterns.
- **Null result.** If the principle is inert across 2 cycles, it becomes a retirement candidate per §6.

### 7.6 Anti-pattern additions

- **Do not add a principle that restates an existing principle with different phrasing.** Merge proposals upstream during drafting.
- **Do not add a principle for a single FG or single role.** If scope is narrow, codify in PD-3000 §§3 or 8 instead.
- **Do not propose more than one addition per cycle** without an explicit bundled-addition case in the review circle.

---

## 8. Feedback-source taxonomy

Canonical list of channels through which amendments enter §10 register.

### 8.1 FS-01 — PD-3001 amendment register (graduation cycle)

- **Entered by.** PD-3001 co-chairs during Phases 2–3.
- **Format.** Direct row-transfer into §10 with AM-ID preserved.
- **Typical class.** T-01 / T-02 / T-03 (rarely T-04, since PD-3001 scope is internal).

### 8.2 FS-02 — UC-08 quarterly review

- **Entered by.** Mobile Product Lead during Phase Q-1.
- **Format.** Batch transfer.
- **Typical class.** Mixed; includes retrospective items from previous cycle.

### 8.3 FS-03 — Post-ship analytics

- **Entered by.** UG-05 tap-count audit + mobile-analytics dashboard maintainer + any team running principle-related telemetry.
- **Format.** Quarterly report attached; summary items transcribed into §10.
- **Typical class.** T-03 (doctrinal tightening based on evidence) or T-02 (schema enhancement).

### 8.4 FS-04 — Design-review escalation log

- **Entered by.** Design Lead curating PD-3000 §9.5 register.
- **Format.** Escalation entries whose *verdict* was *amendment candidate for v0.N* are transcribed to §10.
- **Typical class.** Mostly T-03.

### 8.5 FS-05 — Ad-hoc stakeholder submissions

- **Entered by.** Any signer (M-* or A-*) at any time.
- **Format.** Free-text submission via validation channel or direct append to §10 register (append-only).
- **Typical class.** Any; triage assigns.

### 8.6 FS-06 — Cross-doc cascade triggers

- **Entered by.** Authors of downstream docs (PD-2994, PD-2978, PD-2991, etc.) when their work surfaces a principle-level gap.
- **Format.** Cross-reference in the downstream doc plus amendment row in §10.
- **Typical class.** T-04.

### 8.7 FS-07 — End-user testing signal (indirect)

- **Entered by.** Product-research team if user-testing of *designs* reveals principle-level findings.
- **Format.** Research report citation in §10.
- **Typical class.** T-03 (rare, high-weight).
- **Note.** End-user *principle* testing remains skipped per PD-3001 §7; what is captured here is *design testing that transitively informs principles*.

### 8.8 FS-08 — Meta: PD-3002 self-amendment

- **Entered by.** Anyone observing a gap in the refinement protocol itself.
- **Format.** Amendment targeting this document.
- **Typical class.** T-02 (most common) or T-01.
- **Rationale.** The refinement protocol is itself subject to refinement; eating its own dog food.

### 8.9 Channel discipline

- **Every amendment has exactly one FS.** Mixed-source items are split into per-source rows.
- **FS is recorded in the §10 register** so provenance is never lost.
- **Channels are not hierarchical.** FS-03 analytics are not more authoritative than FS-05 stakeholder submissions; both are triaged on merit.

---

## 9. Roles and responsibilities

### 9.1 Mobile Product Lead (owner)

- Owns §§3 lifecycle execution, §4 cadence scheduling, §10 register maintenance, §5 versioning decisions.
- Chairs quarterly cycle.
- Final arbiter of triage class when contested.
- Signs off on every MINOR bump.

### 9.2 Design Lead (co-owner)

- Co-owns §2 triage.
- Leads drafting for T-03 amendments affecting principle doctrine and APX entries.
- Chairs design-review escalation log curation (FS-04).
- Signs off on every MINOR bump.

### 9.3 Engineering Lead

- Consulted on T-03 amendments affecting P-01 / P-04 / P-06 (implementation feasibility) and all T-04 amendments with engineering blast-radius.
- Signs off on MAJOR bumps.

### 9.4 QA Lead

- Consulted on T-03 amendments changing testable signals (PD-2999 §6).
- Drives post-cycle signal-reconciliation audit (confirms signals remain measurable after amendment).
- Signs off on MAJOR bumps.

### 9.5 Privacy / Compliance Lead

- Consulted on every amendment touching P-05, P-07, APX-03, APX-05, APX-08.
- Signs off on MAJOR bumps.

### 9.6 Accessibility Lead

- Consulted on every amendment touching P-03, APX-06, APX-07.
- Signs off on MAJOR bumps.

### 9.7 Clinical Advisor (advisory)

- Reviews T-03 amendments touching FG-MEDS / FG-EMRG bindings, P-05 trust-signal phrasing in clinical surfaces, P-07 family-switching where clinical context matters.
- Non-binding input.

### 9.8 Customer Support Lead (advisory)

- Reviews T-03 / T-04 amendments touching SH-IN shell, APX-08 empty-state phrasing, FG-SUPPORT bindings.
- Non-binding input.

### 9.9 Amendment author

- Writes the amendment draft.
- Defaults to the signer whose domain aligns with the triage class.
- Rotates across signers to avoid single-author drift; Mobile Product Lead tracks author rotation.

### 9.10 Role changes

- **Replacement.** If a role-holder changes, the outgoing person briefs the incoming person using this document §§1–4 as orientation.
- **Gap.** If a role is vacant, the co-owners (Mobile Product Lead + Design Lead) cover in the interim.

---

## 10. Amendment register

### 10.1 Schema

| Field | Description |
|---|---|
| AM-ID | `AM-` + zero-padded index, globally unique across all cycles. |
| Captured | ISO date. |
| Source (FS) | From §8 taxonomy. |
| Source stakeholder | Name / role. |
| Description | One-line proposal statement. |
| Affected sections | PD-2999 / PD-3000 section IDs. |
| Triage class | T-01 / T-02 / T-03 / T-04. |
| Cycle | *graduation* / *quarterly-[yyyy-qn]* / *emergency*. |
| State | *captured* / *triaged* / *drafted* / *circulated* / *applied*. |
| Author | Drafter. |
| Verdict | *accepted* / *accepted-with-revision* / *rejected* / *deferred*. |
| Applied-in | Version + commit link. |
| Notes | Free-text. |

### 10.2 Storage

- **Location.** `docs/product/mobile/pd-3002-amendment-register.md` (future file — seeded on first amendment; not created in v0.1 since register is empty).
- **Append-only.** Rows are never edited beyond their own state-transition fields; reversal amendments are new rows.
- **Indexing.** AM-IDs are globally monotonic across cycles.

### 10.3 Register hygiene

- **Monthly audit.** Mobile Product Lead scans for items in *captured* or *triaged* longer than SLA (§3.6); escalates per §11.FM-04.
- **Per-cycle close.** End of each cycle, open items are carried over with their state preserved; state does not regress at cycle boundaries.

### 10.4 Privacy

- **Stakeholder names** in *Source stakeholder* and *Author* fields are internal-only; do not publish register outside the team.

### 10.5 Register presentation

- **Default view.** Table sorted by AM-ID descending (newest first).
- **Derived views.** Mobile Product Lead generates per-cycle views + per-class views on demand.

---

## 11. Failure modes

### 11.1 FM-01 — Drift (amendments accumulate but never ship)

- **Signal.** Register has > 10 items in *captured* or *triaged* for > 30 days.
- **Cause.** Quarterly cycle skipped or under-scoped.
- **Mitigation.** Reschedule next cycle; reprioritise items; escalate cycle ownership gap to Head of Product if systematic.

### 11.2 FM-02 — Scope-creep (refinement becomes re-authoring)

- **Signal.** A single-cycle intake > 20 amendments, or draft rewrites ≥ 25 % of a section.
- **Cause.** Under-triage (T-02 items mis-classed, accumulating into a de-facto re-authoring).
- **Mitigation.** Split cycle into two; or recall the affected item-batch to separate review.

### 11.3 FM-03 — Versioning collision (parallel amendment streams conflict)

- **Signal.** Two amendments target the same section with incompatible proposals.
- **Cause.** Independent captures not joined in triage.
- **Mitigation.** Co-chairs merge the amendments into a single reconciled proposal; if irreconcilable, defer both and open a dedicated meeting.

### 11.4 FM-04 — SLA breach

- **Signal.** §3.6 SLA exceeded for any item.
- **Cause.** Owner unavailable, cycle skipped, item parked.
- **Mitigation.** Escalate to Mobile Product Lead; optionally re-assign; worst case, defer to next cycle with explicit SLA-breach flag in register *Notes*.

### 11.5 FM-05 — Orphaned amendments (applied without cascade)

- **Signal.** PD-2999 or PD-3000 bumped but downstream citations (PD-2994 etc.) still at old version > 30 days post-bump.
- **Cause.** Cascade step missed in §12.
- **Mitigation.** Mobile Product Lead runs a citation audit; updates stale references; if engineering blast-radius, open a dedicated ticket.

### 11.6 FM-06 — Emergency fatigue

- **Signal.** Emergency track (§4.5) invoked > 3 times per quarter.
- **Cause.** Doctrine instability; possibly too many T-03 amendments shipped too fast.
- **Mitigation.** Pause quarterly doctrinal amendments for one cycle; run a stability retrospective; focus on T-01 / T-02 only until doctrine settles.

### 11.7 Non-escalation

- **Single-item missed SLA.** Not an escalation; triggers §11.FM-04 mitigation.
- **Single emergency invocation.** Not FM-06 yet.
- **Single cross-doc cascade delay.** Chased within-team before FM-05 classification.

---

## 12. Cross-document cascade register

| # | Target | Cascade action | Trigger | Owner |
|---|---|---|---|---|
| R-01 | PD-2999 | Version bump per §5; changelog entry; commit + tag. | Every applied amendment. | Mobile Product Lead. |
| R-02 | PD-3000 | Version bump per §5 (lockstep); changelog entry. | Every applied amendment affecting PD-3000. | Design Lead. |
| R-03 | PD-2994 | Citation audit; update references to new version. | MINOR or MAJOR bump. | Design Lead. |
| R-04 | PD-2978 | Ticket template citation audit; update default-scoring principle references. | MINOR or MAJOR bump. | Mobile Product Lead. |
| R-05 | PD-2991 | Flow tap-count audit re-run against new P-01 budget (if P-01 amended). | P-01-touching amendment. | Mobile Product Lead. |
| R-06 | Design-system component catalogue | Re-tag components with updated principle IDs (if any renamed or added / retired). | MAJOR bump. | Design + Engineering. |
| R-07 | Onboarding doc | Update references; re-publish orientation summary if principle count changes. | MAJOR bump. | Mobile Product Lead. |

---

## 13. Open questions for future UC-08 cycles

Guide-level DGs (no blocking weight in v0.1).

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-R1 | Is the 5-day quarterly cycle (§4.3) enough for T-03 load at scale? | 5 days | 8 days (match PD-3001 graduation length) | Flexible — tune cycle duration per intake volume. |
| DG-R2 | Should an emergency-track maximum be codified (e.g. ≤ 3 per quarter, else FM-06 auto-triggers)? | Informal FM-06 signal | Formal cap of 3 | No cap; FM-06 decides case-by-case. |
| DG-R3 | Should PD-3000 versioning de-link from PD-2999 permanently, or only one-way (§5.4)? | One-way (current) | Bi-directional de-link | Full lockstep (rejected baseline). |
| DG-R4 | Is FS-07 (end-user testing signal) the right channel name, or should it be split into FS-07a (qualitative) and FS-07b (analytics)? | Single FS-07 | Split | Merge into FS-03 analytics. |

---

## 14. Known limitations

1. **No tooling for register.** §10 register is a markdown table; future versions may migrate to a structured store (Notion / Airtable / Jira custom fields).
2. **SLA-breach enforcement is manual.** §3.6 + §11.FM-04 depend on Mobile Product Lead’s monthly audit.
3. **Principle-interaction-matrix re-derivation on addition is heavy.** §7.4 requires updating 7 pairs per new principle; no tooling support at v0.1.
4. **Downstream citation audit is manual.** §5.5 + R-03..R-07; future automation (CI-time citation-linter) is an open request.
5. **No formal delta-report artefact.** Each quarterly cycle publishes a sign-off memo; there is no distilled *delta-report* that summarises the behavioural changes for designers / engineers beyond the changelog.
6. **Emergency track has no retrospective template.** §4.5 says lessons-learned enter next cycle; no structured template yet.
7. **Advisory stakeholder weighting is informal.** Clinical / Support input is *advisory*; if an advisory input contradicts a mandatory signer’s accept, arbitration is ad hoc.
8. **PD-3002 is itself un-versioned in v0.1.** This document’s own MINOR bumps begin with v0.2 when first amended (FS-08 self-amendment).
9. **No cross-product principle alignment protocol.** If a web or desktop doctrine diverges from mobile, PD-3002 does not address reconciliation.
10. **Carry-over from graduation cycle is bulk-transfer.** No per-item provenance preserved when graduation register’s items land in PD-3002 §10; treated as re-captured with graduation-cycle note.

---

## 15. Self-acceptance gate

1. 4-class triage framework + heuristics + ambiguity rules (§2). ✓
2. 5-state amendment lifecycle with owners, instruments, backward-transition rules, SLAs (§3). ✓
3. Two-track cadence model (graduation + quarterly) + compressed phase structure + emergency track (§4). ✓
4. Semver versioning rules with lockstep + de-linking trigger + citation discipline (§5). ✓
5. Principle-retirement protocol with evidence requirements + MAJOR-bump rule + post-retirement audit (§6). ✓
6. Principle-addition protocol with 9-field schema requirement + interaction-matrix update + post-addition audit (§7). ✓
7. 8-channel feedback-source taxonomy with provenance discipline (§8). ✓
8. Role register (6 mandatory + 2 advisory + author rotation) with consultation rules per triage class (§9). ✓
9. Amendment register schema + storage + hygiene rules (§10). ✓
10. 6 failure modes with signals + causes + mitigations + non-escalation conditions (§11). ✓
11. 7-entry cross-document cascade register (§12). ✓
12. 4 open DGs (§13) + 10 known limitations (§14). ✓

All 12 checked.

---

## 16. Handoff

### 16.1 To PD-2998 parent

- PD-3002 completion closes the final subtask.
- PD-2998 rollup comment should reference:
  - PD-2999 v0.1 (doctrine register).
  - PD-3000 v0.1 (operational guide).
  - PD-3001 v0.1 (validation playbook).
  - PD-3002 v0.1 (refinement protocol).
- Parent AC met once PD-3001 execution + first quarterly cycle complete; parent can transition to *Done* on subtask closure.

### 16.2 To Mobile Product Lead

- Primary owner of PD-3002 going forward.
- First action post-approval: run PD-3001 (graduation track).
- Second action: schedule UC-08 calendar holds for the next 12 months.

### 16.3 To Design Lead

- Co-owner; curates FS-04 escalation log continuously.
- Co-chairs every quarterly cycle.

### 16.4 To other signers

- Consult on amendments per §9 role allocation.
- Propose items via FS-05 as they arise; do not hoard.

### 16.5 To downstream-doc authors

- Follow §5.5 citation discipline: always cite PD-2999 / PD-3000 with version.
- Trigger FS-06 cascade proposals when their work surfaces a principle-level gap.

### 16.6 To future Mobile Product Leads

- §§1–4 are the orientation. §§5–12 are the operational layer. §§13–16 are the reflexive layer.
- PD-3002 is designed to outlive its authors; do not let drift (FM-01) or emergency-fatigue (FM-06) accumulate silently.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3002 | 2026-04-22 | Initial refinement protocol (framework-agnostic). Four-class triage framework (§2: T-01 editorial / T-02 structural / T-03 doctrinal / T-04 cross-doc) with default heuristics, ambiguity escalation rules, and anti-pattern triage decisions. Five-state amendment lifecycle (§3: captured / triaged / drafted / circulated / applied) with per-state owners, instruments, exit criteria, backward-transition rules, and class-indexed SLAs (14 / 30 / 90 / 180 days). Two-track cadence model (§4: graduation + quarterly) with ~5-day quarterly phase structure, class-indexed consultation windows, emergency track, non-cycle items. Semver versioning rules (§5) with MAJOR / MINOR definitions, lockstep requirement through v0.x, one-way de-linking, changelog conventions, downstream citation discipline, tagging + commit hygiene. Principle-retirement protocol (§6) with 4 trigger conditions, proposal format, 6-signer review circle + advisory input, 10-day window, MAJOR-bump application, 2-cycle post-retirement audit, 3 anti-pattern retirements. Principle-addition protocol (§7) symmetric to §6 with full 9-field schema requirement, interaction-matrix re-derivation, worked-example re-audit, 2-cycle post-addition audit, 3 anti-pattern additions. Eight-channel feedback-source taxonomy (§8: FS-01..FS-08 graduation / quarterly / analytics / design-review-escalation / ad-hoc / cross-doc-cascade / end-user-indirect / self-amendment) with channel discipline. Roles and responsibilities (§9) for 6 mandatory signers + 2 advisory + amendment author with rotation. Amendment register (§10) schema, storage, append-only discipline, monthly hygiene audit. Six failure modes (§11: drift / scope-creep / versioning collision / SLA breach / orphaned amendments / emergency fatigue) with signals, causes, mitigations, non-escalation conditions. Seven-entry cross-document cascade register (§12: R-01..R-07 PD-2999 / PD-3000 / PD-2994 / PD-2978 / PD-2991 / design-system / onboarding). Four DGs (§13: DG-R1..R4 cycle duration / emergency cap / de-linking / FS-07 split) + 10 known limitations (§14) + 12-item self-acceptance gate (§15, all ✓) + handoff to PD-2998 parent / Mobile Product Lead / Design Lead / other signers / downstream-doc authors / future Mobile Product Leads (§16). |
