# PD-2966 — Mobile Positioning Stakeholder Validation Playbook

> **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
> **Subtask:** [PD-2966 — Validate Product Positioning with Stakeholders](https://glonextech.atlassian.net/browse/PD-2966)
> **Sibling subtasks under PD-2965 (all shipped v0.1):**
>
> - [PD-2970 — Draft Mobile Product Positioning Statement](https://glonextech.atlassian.net/browse/PD-2970) — [`docs/product/mobile/pd-2970-mobile-positioning-statement.md`](./pd-2970-mobile-positioning-statement.md). The *distill* artefact — one-sentence / paragraph / structured positioning, four pillars, three anti-intents, six tone gates.
> - [PD-2968 — List Primary and Secondary Use Cases for Mobile App](https://glonextech.atlassian.net/browse/PD-2968) — [`docs/product/mobile/pd-2968-mobile-use-cases.md`](./pd-2968-mobile-use-cases.md). The *expand (affirmative)* artefact — 19 use cases across 4 clusters.
> - [PD-2967 — Identify Features Not Included in Mobile Scope](https://glonextech.atlassian.net/browse/PD-2967) — [`docs/product/mobile/pd-2967-mobile-scope-exclusions.md`](./pd-2967-mobile-scope-exclusions.md). The *expand (negative)* artefact — 34 exclusions across 5 zones.
> - [PD-2969 — Define Key Differentiators Between Mobile and Web Products](https://glonextech.atlassian.net/browse/PD-2969) — [`docs/product/mobile/pd-2969-mobile-vs-web-differentiators.md`](./pd-2969-mobile-vs-web-differentiators.md). The *contrast* artefact — 34-surface mobile-vs-web contrast matrix + 3-pattern bridging register.
>
> **Parent AC (verbatim):** *“mobile product identity is clearly differentiated from web.”*
>
> **Parent kernel (verbatim from PD-2965 story description):**
> *“A personal and family health records companion for capture, access, continuity, and trust.”*
>
> **Workflow position.** PD-2965 runs the four-step *distill → expand → contrast → validate* workflow (established in PD-2970 §1). PD-2970 is distill; PD-2968 + PD-2967 are expand; PD-2969 is contrast; **PD-2966 is the terminal validate step.** It is the step at which the parent AC registers as met.
>
> **Artefact under authorship:** this document — a **stakeholder validation playbook**. Unlike the four upstream documents, which carry positioning *content*, PD-2966 defines the *process* by which stakeholders review and ratify that content.

---

## 1. Purpose

### 1.1 What this document is

A **validation playbook + sign-off artefact template**. It defines:

- **The workflow** (§2) by which stakeholders review the four upstream documents — a five-phase sequence that combines asynchronous reading, structured questionnaire returns, a synchronous walkthrough, and a resolution round.
- **The stakeholder register** (§3) naming who reviews, in what role, against which of the four upstream documents.
- **The circulation bundle** (§4) — the exact reading order and reading-time budget, so stakeholders can plan.
- **The review questionnaire** (§5) — a structured per-document return form.
- **The pre-flagged points of challenge** (§6), aggregated from PD-2968, PD-2967, and PD-2969 appendices and open-question sections, with pre-prepared framing for each.
- **The synchronous walkthrough agenda** (§7) — a 90-minute session that closes the discussion points.
- **The amendment register** (§8) — a structured template for stakeholder-driven edits to the upstream documents.
- **The sign-off memo template** (§9) — the ratification artefact that becomes Appendix E of each sibling document once signed.
- **Failure modes + escalation** (§10) — what happens if sign-off cannot be achieved, or if a stakeholder disputes the kernel itself.

### 1.2 What this document is NOT

- **Not a re-authoring of positioning content.** The mobile identity is defined by PD-2970 / PD-2968 / PD-2967 / PD-2969. This document does not re-litigate those documents; it validates them. Anything a stakeholder wants to change flows through the §8 amendment register, which writes back to the appropriate source document.
- **Not a stakeholder approval dashboard.** Sign-off is captured in the §9 memo (a document), not in a tracking dashboard. A dashboard is out of scope.
- **Not a pre-commitment to every stakeholder recommendation.** The §5 questionnaire and §7 walkthrough collect input; the amendment round (§2 phase d) adjudicates. Not every suggestion is ratified.
- **Not a perpetual review.** The workflow (§2) has a defined end: sign-off memo or explicit conditional close with follow-up ticket. The validation is time-bounded.
- **Not a governance document for future positioning work.** Subsequent positioning updates (v0.2, v1.0, v2.0) may reuse the playbook pattern, but this document is scoped to the v0.1 validation round. A future meta-doc could formalise the pattern; that is out of scope here.
- **Not a replacement for domain-specific governance.** Clinical, regulatory, legal, and compliance review processes owned by other functions operate on their own cadence. This document names those dependencies (§3) but does not substitute for them.

### 1.3 Workflow position

PD-2970 was the *distill*; PD-2968 + PD-2967 were the *expand (affirmative + negative)*; PD-2969 was the *contrast*. **PD-2966 is the *validate*** — the fourth and final step of the workflow. When PD-2966 closes, the parent AC is met and PD-2965 can transition to *Done*.

### 1.4 Audience

Primary: the facilitator of the validation round (typically the product manager owning PD-2965) — this document is their operating playbook. Stakeholders named in §3 — as readers whose role, reading order, and reading-time budget are defined here.

Secondary: future PMs running subsequent validation rounds (v0.2+); leadership auditing the validation approach; compliance / clinical reviewers seeing the playbook for the first time.

### 1.5 Reading protocol

Section-by-section, top to bottom. §6 (points of challenge) is the longest reading; the facilitator should review it before circulation. Stakeholders themselves read only §1, §4 (circulation bundle), and §5 (questionnaire) — the rest is facilitator-facing.

---

## 2. Validation workflow

The validation runs in **five phases**, end-to-end in approximately **10–15 business days** depending on stakeholder availability.

### 2.1 Phase a — Pre-circulation preparation (facilitator, 1 business day)

**Goal:** the four source documents are ready to circulate and the stakeholder register (§3) is confirmed.

**Checklist:**

1. Verify that PD-2970 / PD-2968 / PD-2967 / PD-2969 are all shipped v0.1 and that close-out comments are present on each Jira ticket.
2. Confirm each stakeholder named in §3 is available for the review window (email or Slack check).
3. Send the circulation email (template in Appendix A) with the four source-document paths, the questionnaire link (§5), and the asynchronous review deadline.
4. Schedule the synchronous walkthrough (§7) for Phase c — target 5 business days after circulation email to allow the asynchronous review to complete first.
5. Announce the validation round in whatever organisational channel is appropriate (Slack, internal mailing list, etc.).

**Exit criterion:** circulation email is sent, walkthrough is on calendars, stakeholders have acknowledged receipt.

### 2.2 Phase b — Asynchronous review window (stakeholders, 5 business days)

**Goal:** each stakeholder reads the four source documents at their own pace and returns the §5 questionnaire.

**Process:**

1. Stakeholders read the four documents in the order specified in §4 (PD-2970 → PD-2968 → PD-2967 → PD-2969).
2. Stakeholders return the §5 questionnaire per document. For each major section they tick one of three values: *yes-ratify* (accept as written) · *amend-with-text* (propose a specific textual change) · *flag-for-discussion* (want to discuss synchronously without a pre-proposed change).
3. Stakeholders may also raise an out-of-bound concern — a concern that does not map to any §5 row. These are collected in a free-text section at the end of the questionnaire.
4. Facilitator collects returns as they arrive and collates into a pre-walkthrough brief.

**Exit criterion:** all stakeholders have returned the questionnaire, or the deadline has passed and outstanding stakeholders have been escalated / excused.

### 2.3 Phase c — Synchronous walkthrough (90 min, stakeholders + facilitator)

**Goal:** discuss points that were flagged for discussion, reach consensus or named disagreement on each, and decide on amendments.

**Process:** run the §7 agenda. The walkthrough is not a reading session — stakeholders arrive having read the documents. It is a discussion session that resolves ambiguity and names decisions.

**Exit criterion:** every *flag-for-discussion* item from Phase b has one of three outcomes: (i) resolved in favour of the existing text (no amendment); (ii) resolved with a specific amendment; (iii) escalated (new epic, clinical review, regulatory review — tracked as a distinct follow-up ticket, not blocking sign-off here).

### 2.4 Phase d — Resolution and amendment round (facilitator, 2 business days)

**Goal:** apply the ratified amendments to the source documents and post amendment-record comments on the corresponding Jira tickets.

**Process:**

1. For each amendment ratified in Phase c, edit the relevant source document (PD-2970 / PD-2968 / PD-2967 / PD-2969). Each amendment carries an ID in the §8 amendment register.
2. Post a comment on the Jira ticket whose source document was amended, listing the amendments with IDs and rationale, and citing *PD-2966 Phase c walkthrough* as the origin.
3. Update the changelog table in each amended document (v0.1.1 or similar), citing the PD-2966 round.
4. If any amendment is contested post-walkthrough (a stakeholder retroactively disputes a Phase c decision), the facilitator reopens the item with the objecting stakeholder only; if unresolved in 1 business day, the item escalates to leadership.

**Exit criterion:** all ratified amendments are applied; all escalations are logged as follow-up tickets; the four source documents are at their post-Phase-d state.

### 2.5 Phase e — Sign-off (1 business day)

**Goal:** stakeholders sign the §9 memo; the memo becomes Appendix E of each source document; PD-2966 closes; PD-2965 parent rolls up.

**Process:**

1. Facilitator populates the §9 memo template with the Phase c decisions + Phase d amendments.
2. Facilitator circulates the populated memo to each stakeholder for final sign-off (async, one business day window).
3. Upon receiving all sign-offs, facilitator appends the memo as Appendix E of PD-2970 / PD-2968 / PD-2967 / PD-2969 (or in a central location cross-linked from each, per §13).
4. Facilitator posts the sign-off summary comment on PD-2966 Jira and transitions PD-2966 → *Done*.
5. Facilitator posts the parent roll-up comment on PD-2965 Jira and transitions PD-2965 → *Done*.

**Exit criterion:** PD-2966 and PD-2965 are both transitioned to *Done*; the signed memo is accessible from each of the four source documents.

### 2.6 Total elapsed time

- Phase a: 1 business day.
- Phase b: 5 business days (asynchronous review window).
- Phase c: 90 minutes (but within a week of Phase b close).
- Phase d: 2 business days.
- Phase e: 1 business day.
- **Total: 9–10 business days end-to-end** assuming stakeholder availability.

Allow 15 business days for a realistic calendar including clinical / compliance stakeholders whose review cadence may not fit a 5-business-day async window (see §12 known limitation #2).

---

## 3. Stakeholder register

The validation round involves **six stakeholder roles**. Each role has a primary review scope (which of the four source documents it pays closest attention to) and a full-bundle reading obligation (every stakeholder reads all four — the scope notation describes where their judgment is load-bearing, not where they read).

### 3.1 Product leadership

- **Role.** Head of Product or delegated product executive.
- **Primary review scope.** PD-2970 (positioning) — does the one-sentence positioning land? Are the four pillars the right pillars? Are the three anti-intents the right anti-intents?
- **Load-bearing judgment.** Strategic alignment — does this positioning fit the broader product portfolio? Is it consistent with leadership messaging externally?
- **Expected questionnaire focus.** PD-2970 §2 one-sentence · PD-2970 §3 paragraph · PD-2970 §5 pillars · PD-2970 §4 anti-intents.

### 3.2 Product management (owning product manager)

- **Role.** PM owning PD-2965 (typically the facilitator; if the PM is the facilitator, a second PM from an adjacent track fills this stakeholder seat for independent review).
- **Primary review scope.** Cross-document integrity — do PD-2968 / PD-2967 / PD-2969 consistently express the PD-2970 positioning? Are there internal contradictions?
- **Load-bearing judgment.** Backlog-readiness — can the team cite these documents in refinement and design review without ambiguity?
- **Expected questionnaire focus.** PD-2968 §6 use-case schema · PD-2968 §7 context coverage · PD-2967 §7 deliberately-included adjacencies · PD-2969 §10 bridging patterns.

### 3.3 Design leadership

- **Role.** Head of Design or delegated design lead.
- **Primary review scope.** PD-2968 (affirmative use cases) and PD-2969 (platform contrast) — do the use cases and the contrast matrix shape a coherent design surface?
- **Load-bearing judgment.** Mobile-native affordances — are the mobile signals (short / interrupted / one-handed / public / low-keyboard) honoured? Do the platform contrasts respect design principles?
- **Expected questionnaire focus.** PD-2968 use-case cluster coverage · PD-2969 §3–§7 per-cluster treatment values · PD-2969 §10 bridging patterns (especially *hand-off* tone).

### 3.4 Engineering leadership

- **Role.** Engineering tech lead for the mobile track (or delegated staff engineer).
- **Primary review scope.** PD-2969 (platform contrast) — are the treatment values and bridging patterns technically feasible? PD-2967 (exclusions) — are the *not eligible* vs. *new epic* distinctions technically defensible?
- **Load-bearing judgment.** Feasibility, architecture, build-vs-bridge decisions, platform-capability assumptions (share sheet, lock-screen medical ID, QR display).
- **Expected questionnaire focus.** PD-2969 §3 capture surfaces (platform APIs) · PD-2969 §10 bridging patterns (sync / conflict / latency) · PD-2967 escalation paths.

### 3.5 Clinical advisor

- **Role.** Named clinical advisor (physician, nurse practitioner, pharmacist, or clinical informatician).
- **Primary review scope.** PD-2967 §3 (hospital-system exclusions) and §6.1 (clinical-decision-support exclusions); PD-2969 §9 EXC-01 + EXC-03 (kernel symmetry confirmation).
- **Load-bearing judgment.** Medico-legal boundary between *patient companion* and *clinical tool*; clinical-decision-support line (where does *display* become *interpretation*?); regulatory category positioning.
- **Expected questionnaire focus.** PD-2967 HS-01 … HS-10 · PD-2967 CDS-01 … CDS-04 · PD-2969 §9 EXC-01 + EXC-03 · PD-2969 §6 PRV-02 (QR-share clinical integration).

### 3.6 Compliance / legal advisor

- **Role.** Named compliance or legal representative.
- **Primary review scope.** PD-2967 §4 (admin-portal exclusions) and §6.2 (research / population-analytics exclusions); PD-2969 §9 EXC-02 + EXC-04.
- **Load-bearing judgment.** Privacy / consent / audit positioning (HIPAA, GDPR, POPIA equivalents); the user-readable audit ledger (PRV-04 / I-01) vs. organisational compliance report (AP-06) distinction; research-data governance.
- **Expected questionnaire focus.** PD-2967 AP-01 … AP-09 · PD-2967 RP-01 … RP-03 · PD-2969 §9 EXC-02 + EXC-04 · PD-2969 §6 PRV-04 audit ledger.

### 3.7 Optional stakeholders (invited but not mandatory)

- Investor / partner liaison (if the positioning is expected to circulate externally).
- Marketing lead (if the positioning will anchor external messaging).
- Customer advocacy / support lead (if the positioning will anchor customer-facing copy).

Optional stakeholders receive the circulation email and may return questionnaires but their absence does not block sign-off.

---

## 4. Circulation bundle

Stakeholders read the four documents in **the order specified**, because the order walks from identity to affirmative to negative to contrast — every subsequent document depends on the previous one for framing.

### 4.1 Reading order and time budget

| # | Document | Lines | Reading time | Primary reading focus |
|---|---|---|---|---|
| 1 | PD-2970 — Mobile Positioning Statement | ~330 | 25 min | One-sentence (§2), paragraph (§3), anti-intents (§4), pillars (§5), tone gates (§6). |
| 2 | PD-2968 — Mobile Use-Case Catalogue | ~496 | 40 min | 19 use cases across 4 clusters (§3–§6), context map (§7), non–use-case pointers (§8). |
| 3 | PD-2967 — Mobile Scope-Exclusion Register | ~646 | 50 min | 34 exclusions across 5 zones (§3–§6), deliberately-included (§7), escalation contract (§8), cross-reference matrix (Appendix B). |
| 4 | PD-2969 — Mobile vs. Web Differentiators | ~827 | 60 min | Schema (§2), 34-surface contrast matrix (§3–§9), bridging patterns (§10), summary table (Appendix A). |

**Total asynchronous reading budget: ~175 minutes (~2 hr 55 min)** across the five-business-day window (35 min / day).

### 4.2 Role-specific reading focus

Each role is asked to pay the deepest attention to the sections listed in §3 under their role. The role-focus is a **guidance**, not an exclusion — every stakeholder reads all four documents end to end.

### 4.3 Pre-walkthrough preparation

The last 30 minutes before the synchronous walkthrough (§7) should be spent reviewing the facilitator’s pre-walkthrough brief (collated from §5 returns), which lists every *flag-for-discussion* item grouped by source document. This lets the walkthrough jump straight into discussion without re-reading.

---

## 5. Review questionnaire

Each stakeholder returns one questionnaire per source document. The questionnaire is short and structured — the goal is ratification, not re-authoring.

### 5.1 Per-section response values

For every major section of the source document, stakeholders tick exactly one of three values:

- **Yes-ratify.** The section reads well. No change requested.
- **Amend-with-text.** The section should change; the stakeholder proposes specific new or replacement text.
- **Flag-for-discussion.** The section should change but the stakeholder prefers to discuss synchronously rather than pre-propose text. Discussion happens in Phase c (§7).

### 5.2 Questionnaire structure per document

#### 5.2.1 PD-2970 questionnaire

- §2 One-sentence positioning — *yes-ratify / amend / flag*.
- §3 Paragraph elaboration — *yes-ratify / amend / flag*.
- §4.1 Anti-intent: not a hospital system — *yes-ratify / amend / flag*.
- §4.2 Anti-intent: not an admin portal — *yes-ratify / amend / flag*.
- §4.3 Anti-intent: not a heavy desktop replacement — *yes-ratify / amend / flag*.
- §5.1 Pillar: capture — *yes-ratify / amend / flag*.
- §5.2 Pillar: access — *yes-ratify / amend / flag*.
- §5.3 Pillar: continuity — *yes-ratify / amend / flag*.
- §5.4 Pillar: trust — *yes-ratify / amend / flag*.
- §6 Tone gates — *yes-ratify / amend / flag*.
- Out-of-bound concerns — free text.

#### 5.2.2 PD-2968 questionnaire

- §2 Use-case schema (9 fields) — *yes-ratify / amend / flag*.
- §3 Vault Companion cluster (VC-P1 … VC-S5) — *yes-ratify / amend / flag*.
- §4 Family Organizer cluster (FO-P1 … FO-S3) — *yes-ratify / amend / flag*.
- §5 Provider Interaction cluster (PI-P1 … PI-S3) — *yes-ratify / amend / flag*.
- §6 Continuity Tool cluster (CO-P1 … CO-S2) — *yes-ratify / amend / flag*.
- §7 Context map (11 × 6) — *yes-ratify / amend / flag*.
- §8 Non–use-case pointers — *yes-ratify / amend / flag*.
- Out-of-bound concerns — free text.

#### 5.2.3 PD-2967 questionnaire

- §2 Exclusion-entry schema (7 fields) — *yes-ratify / amend / flag*.
- §3 Zone 1: hospital system (HS-01 … HS-10) — *yes-ratify / amend / flag*.
- §4 Zone 2: admin portal (AP-01 … AP-09) — *yes-ratify / amend / flag*.
- §5 Zone 3: heavy desktop (DT-01 … DT-08) — *yes-ratify / amend / flag*.
- §6.1 Zone 4: clinical decision support (CDS-01 … CDS-04) — *yes-ratify / amend / flag*.
- §6.2 Zone 5: research and population analytics (RP-01 … RP-03) — *yes-ratify / amend / flag*.
- §7 Deliberately included (I-01 … I-06) — *yes-ratify / amend / flag*.
- §8 Escalation contract — *yes-ratify / amend / flag*.
- Out-of-bound concerns — free text.

#### 5.2.4 PD-2969 questionnaire

- §2 Contrast-entry schema (8 fields) — *yes-ratify / amend / flag*.
- §3 Capture surfaces (CAP-01 … CAP-05) — *yes-ratify / amend / flag*.
- §4 Browse surfaces (BRW-01 … BRW-05) — *yes-ratify / amend / flag*.
- §5 Family surfaces (FAM-01 … FAM-04) — *yes-ratify / amend / flag*.
- §6 Provider surfaces (PRV-01 … PRV-04) — *yes-ratify / amend / flag*.
- §7 Continuity surfaces (CON-01 … CON-04) — *yes-ratify / amend / flag*.
- §8 Heavy desktop (DT-01 … DT-08) — *yes-ratify / amend / flag*.
- §9 Kernel-excluded clusters (EXC-01 … EXC-04) — *yes-ratify / amend / flag*.
- §10 Bridging patterns — *yes-ratify / amend / flag*.
- Out-of-bound concerns — free text.

### 5.3 Questionnaire return format

Stakeholders return the questionnaire as a short markdown file, an email reply, or a shared-document comment — whichever matches organisational norms. The format is not prescribed; the structure is.

---

## 6. Pre-flagged points of challenge

The following 19 points have been pre-flagged by the source documents themselves (PD-2967 Appendix C: 6 items; PD-2969 §13.2: 6 items overlapping but with contrast framing; PD-2969 Appendix C: 7 items). They are the most likely sources of stakeholder challenge; the facilitator should have pre-prepared framing for each, so that Phase c discussion does not stall on *“what does this entry mean?”*.

### 6.1 Kernel and positioning

1. **Is the kernel wording exactly right?** *“A personal and family health records companion for capture, access, continuity, and trust.”* Stakeholders may propose alternate framings (*“personal health record”* vs. *“health records companion”*, *“vault”* vs. *“companion”*). Pre-prepared framing: the kernel was chosen over *“PHR”* because the latter implies a regulatory classification; *“companion”* is deliberately softer.
2. **Are the four pillars exhaustive?** Some stakeholders may argue for a fifth pillar (*insight* / *wellness* / *support* / *education*). Pre-prepared framing: the four pillars were chosen as the load-bearing minimum; the anti-intents (§4) explicitly exclude pillars that would expand the identity (e.g. *clinical insight*). A fifth pillar requires re-deriving the kernel.

### 6.2 Clinical-decision-support boundary (highest-risk)

3. **CDS-02 lab-value interpretation.** The line between *showing the lab’s reference range the lab itself provided* (in-scope, I-02) and *interpreting a lab value as abnormal* (out-of-scope, CDS-02) is regulatory, not intuitive. Clinical advisor review is the authoritative voice. Pre-prepared framing: the in-scope line is *faithful display of the source document*; the out-of-scope line is *app-authored interpretation layered on top of the display*.
4. **HS-05 clinical-decision-support alerts.** Similar challenge: *“just showing drug-drug interaction information”* versus *computing warnings with authoritative tone*. Pre-prepared framing: same as #3 — information display vs. computed authoritative clinical warning. The difference is regulatory.
5. **CDS-04 symptom-checker / triage guidance.** Frequent stakeholder request, particularly from investor / partner angles. Pre-prepared framing: symptom-checker is a regulated category; inclusion would require a new epic + regulatory review. Not a v1 decision.

### 6.3 Heavy-desktop boundary (revisitable)

6. **DT-02 20-step forms.** Specific workflows (insurance onboarding, clinic pre-registration) may be proposed as mobile long-forms. Pre-prepared framing: the preferred resolution is to reshape workflows into shorter mobile flows + full web onboarding (see PD-2969 FAM-02). Exception cases can be surfaced as follow-up tickets.
7. **DT-04 bulk CSV import / export.** Caregivers with large vaults may ask for mobile bulk import. Pre-prepared framing: the preferred resolution is web-first bulk ingest + mobile scoped single-record capture (PD-2969 CAP-01 / CAP-05). This is the clearest *hand-off* pattern (PD-2969 §10.2).
8. **FAM-02 mobile-scoped onboarding.** Stakeholders may push for full onboarding on mobile. Pre-prepared framing: the current scope is a 5-step mobile wizard + full web onboarding. Length-to-abandonment ratio is the load-bearing constraint.

### 6.4 Novel mobile-native affordances (feasibility)

9. **PRV-02 QR-share clinical integration.** Engineering and clinical may question whether clinics will adopt QR scans at check-in. Pre-prepared framing: the precedent (airline boarding passes, event tickets) is well-established; the clinical integration may require pilots with early-adopter clinics before general release. Not a blocker for the positioning.
10. **CON-04 emergency-access lock-screen medical ID.** Clinical advisor may push for richer first-responder surface. Pre-prepared framing: the current scope is read-only opt-in; expanding it requires a new epic with clinical + regulatory review.

### 6.5 Scope and future-work framing

11. **DT-07 user-driven report builders.** Not shipped on either platform; stakeholders may ask *“when will this ship?”*. Pre-prepared framing: no v1 commitment; pre-built views (PD-2969 BRW-02 sections) are the current report surface; a user-built report tool requires stakeholder sign-off + a dedicated epic.
12. **EXC-03 CDS forward-path placeholder.** Some stakeholders may want concrete *“we will revisit CDS in epic PD-X”* commitment. Pre-prepared framing: the review gate exists (*new epic proposal citing kernel fidelity + regulatory review*); a named future epic is premature until regulatory pathway is scoped.
13. **DT-05 command-palette on web.** Stakeholders may ask if a full command-palette is v1 on the web. Pre-prepared framing: the current scope is *scoped* (common shortcuts only); a full command-palette is deferred.

### 6.6 Platform-posture questions

14. **Tablet-landscape posture.** PD-2969 DT-06 flags *scoped for master-detail* but no tablet-specific section exists. Stakeholders may ask about tablet identity. Pre-prepared framing: tablet is currently folded into mobile-with-larger-viewport; a dedicated tablet positioning document is out of scope for v0.1.
15. **Web-side positioning statement.** PD-2969 §12 limitation #3 flags that web posture is inferred, not asserted. Stakeholders may push for a parallel web-positioning document. Pre-prepared framing: agreed as future work; tracked as follow-up ticket if sign-off demands it.

### 6.7 Continuity and bridging

16. **Bridging-pattern SLAs.** PD-2969 §10.1 names sub-2-sec target but does not formalise an SLA. Engineering may ask. Pre-prepared framing: target is captured as a design expectation; a hard SLA belongs in a separate engineering-track document.
17. **§9 kernel symmetry — is the web really absent of X?** Stakeholders may assume web carries admin-portal or CDS surfaces. Pre-prepared framing: PD-2969 §9 explicitly confirms web-absent on the 26 PD-2967 feature-level kernel exclusions. This is a **clarification**, not a question for discussion.

### 6.8 Cross-product concerns

18. **Does this positioning fit the broader product portfolio?** Leadership may ask how the mobile identity sits against future products (a dedicated care-coordination surface, an enterprise-family-vault surface). Pre-prepared framing: the kernel (*personal and family health records companion*) is the stable anchor; future products need separate positioning.
19. **Is this positioning ready for external messaging?** Marketing / communications may ask. Pre-prepared framing: v0.1 is internal-facing; external messaging requires a separate copy-review round that consumes the positioning but adds audience-appropriate framing.

---

## 7. Synchronous walkthrough (90-minute agenda)

Run after Phase b asynchronous review closes. Attendees: facilitator + all mandatory stakeholders from §3.

### 7.1 Agenda

| Time | Duration | Segment |
|---|---|---|
| 0:00 | 5 min | Opening — facilitator restates the kernel and the workflow; confirms all stakeholders have read the bundle. |
| 0:05 | 10 min | Asynchronous-round summary — facilitator presents §5 questionnaire returns at a glance (count of *yes-ratify* / *amend-with-text* / *flag-for-discussion* per document per section). |
| 0:15 | 10 min | PD-2970 discussion — any §6.1 points (kernel, pillars) raised. |
| 0:25 | 15 min | PD-2968 discussion — any use-case cluster concerns. |
| 0:40 | 20 min | PD-2967 discussion — clinical / compliance anchors (§6.2 points). |
| 1:00 | 20 min | PD-2969 discussion — heavy-desktop (§6.3), novel affordances (§6.4), future-work framing (§6.5). |
| 1:20 | 5 min | Amendment summary — facilitator reads back the list of Phase d amendments to be applied. |
| 1:25 | 5 min | Close — sign-off timeline restated, memo preview. |

### 7.2 Facilitation protocol

- **Time-box each segment.** If a segment runs long, park the residual to a follow-up meeting or an async thread; do not cascade delay into the next segment.
- **Record decisions in real time.** The facilitator (or a designated note-taker) writes each decision into the §8 amendment register as it is made. End-of-meeting, the register is complete.
- **Name disagreements explicitly.** If consensus cannot be reached on an item, record it as a *named disagreement* — the entry is kept as written and the disagreement is noted in the §9 memo. This is better than pretending consensus.
- **Escalate decisively.** If an item requires clinical / regulatory / IRB review to resolve, move it to a follow-up ticket immediately and proceed. Do not try to resolve it in the walkthrough.

---

## 8. Amendment register (template)

The facilitator fills in this table during Phase c. Each row records one amendment that will be applied in Phase d.

| Amendment ID | Source document | Source section / entry | Proposed text change | Rationale | Approver(s) | Date |
|---|---|---|---|---|---|---|
| A-001 | *e.g. PD-2970* | *e.g. §4.1 anti-intent 1* | *e.g. reword X to Y* | *e.g. clinical-advisor concern about clinician-facing language* | *e.g. clinical advisor + product leadership* | *e.g. 2026-04-25* |
| A-002 | … | … | … | … | … | … |

**Categorisation.** Amendments fall into three types:

- **Text amendment.** A wording change inside an existing section.
- **Additive amendment.** A new row or entry (e.g. a new exclusion, a new use case). Requires the new entry to receive a stable ID and cross-references to be updated.
- **Removal amendment.** Removing an existing entry. Rare. Requires explicit reasoning in the §9 memo.

**Escalation amendments** (items that cannot be resolved here and need a follow-up ticket) are recorded in a separate escalation register (§10.2) rather than as amendments.

---

## 9. Sign-off memo template

Once Phase d is complete, the facilitator populates this memo, circulates for final async sign-off (Phase e), and appends the signed memo to each of the four source documents.

---

### Sign-off memo — Mobile Positioning v0.1 (template)

**Memo date:** *YYYY-MM-DD*
**Validation round:** PD-2966
**Parent story:** PD-2965
**Source documents:**
- PD-2970 — Mobile Positioning Statement v0.1 (post-amendment: v0.1.1 if amended; otherwise v0.1).
- PD-2968 — Mobile Use-Case Catalogue v0.1 (post-amendment: v0.1.1 if amended).
- PD-2967 — Mobile Scope-Exclusion Register v0.1 (post-amendment: v0.1.1 if amended).
- PD-2969 — Mobile vs. Web Differentiators v0.1 (post-amendment: v0.1.1 if amended).

#### 1. Summary decision

*[One sentence.]* The mobile product positioning as expressed in the four source documents is **ratified** / **ratified with named amendments** / **conditionally ratified with open follow-ups** / **not ratified** (tick one).

#### 2. Ratified as written

List every major section that received *yes-ratify* from all stakeholders.

- *PD-2970 §2 one-sentence positioning — ratified.*
- *PD-2970 §3 paragraph elaboration — ratified.*
- *…*

#### 3. Ratified with amendments

List every amendment applied in Phase d, citing the §8 amendment register.

- *A-001: PD-2970 §4.1 — [amendment text] — approved by [stakeholders] on [date].*
- *A-002: …*

#### 4. Named disagreements (items kept as written despite a stakeholder objection)

List any items where consensus was not achieved but the text was retained. Each entry names the objecting stakeholder and their stated reason.

- *Section: PD-2967 CDS-02 — retained as written. Clinical advisor noted ongoing concern about the information-display / interpretation boundary; proposed revisiting post-regulatory-pathway review.*

#### 5. Follow-up tickets (escalations)

List any items that could not be resolved here and have been spawned as follow-up tickets.

- *Follow-up #1: regulatory pathway review for CDS category — PD-XXXX.*
- *Follow-up #2: tablet-landscape positioning — PD-XXXX.*
- *Follow-up #3: web-side positioning statement — PD-XXXX.*

#### 6. Stakeholder sign-offs

Each stakeholder signs their name + role + date below, confirming acceptance of sections 1–5 above.

- *[Name], Product Leadership: signed on [date].*
- *[Name], Product Management: signed on [date].*
- *[Name], Design Leadership: signed on [date].*
- *[Name], Engineering Leadership: signed on [date].*
- *[Name], Clinical Advisor: signed on [date].*
- *[Name], Compliance / Legal Advisor: signed on [date].*

#### 7. Effect

Upon all sign-offs being obtained:

- The four source documents are promoted from *v0.1* to *v0.1-signed* (or *v0.1.1-signed* if amended).
- PD-2966 transitions to *Done*.
- PD-2965 parent rolls up and transitions to *Done*.
- The sign-off memo is appended as Appendix E of each source document and linked from the PD-2965 close-out comment.

---

## 10. Failure modes and escalation

### 10.1 Stakeholder non-response

If one of the six mandatory stakeholders does not return the §5 questionnaire or cannot attend the §7 walkthrough:

1. Facilitator sends a second reminder 2 business days before the Phase b deadline.
2. If still non-responsive, facilitator proposes an asynchronous substitute (recorded walkthrough + written questionnaire return after the fact).
3. If still non-responsive, facilitator escalates to the stakeholder’s reporting line. Sign-off cannot proceed without mandatory stakeholders; the round is *paused* until resolved.

### 10.2 Escalation register (follow-up tickets)

Items that require review by a function outside PD-2965’s scope (regulatory pathway, IRB, deep clinical validation) are logged as **follow-up tickets** and tracked here. Each follow-up is a separate Jira story, cross-linked to PD-2966 but not blocking its close.

| Follow-up ID | Origin entry | Description | Owning function | Status |
|---|---|---|---|---|
| *(populated during round)* | | | | |

### 10.3 Kernel-level dispute

If a stakeholder disputes the kernel itself (*“the product should not be a records companion; it should be …”*) the round **stops**. This is not an amendment — it is a redefinition of the product identity. The facilitator:

1. Escalates to product leadership immediately.
2. Proposes a dedicated kernel-review epic distinct from PD-2965.
3. Pauses PD-2966 until leadership direction is received.

This has never been observed in the drafting phase; the documentation of the escalation is precautionary.

### 10.4 Partial sign-off

If 4 or 5 of the 6 stakeholders sign off and the remaining 1–2 are unreachable, the facilitator may propose a *conditional close* — PD-2966 transitions to *Done* with an explicit note in the sign-off memo (§9 row 1 value: *conditionally ratified with open follow-ups*) and a follow-up ticket tracking the outstanding sign-off. This option is reserved for genuine stakeholder-availability gaps, not for skipping dissent.

### 10.5 Post-sign-off amendment

If after sign-off a stakeholder requests a further amendment (e.g. because regulatory guidance shifted, or a new use case was discovered), the amendment is **not** handled as a PD-2966 reopen. It is handled as:

1. A new ticket (PD-XXXX) for the specific amendment.
2. A v0.2 round of the validation playbook if the amendment is substantial.

This protects PD-2966 from becoming a perpetual-review ticket.

---

## 11. Acceptance alignment

### 11.1 Contribution to parent AC

PD-2965 AC: *“mobile product identity is clearly differentiated from web.”*

This document contributes:

1. **The validation workflow** (§2) that causes the AC to *register as met* — without sign-off, the AC is drafted but not ratified. PD-2966 is the step at which ratification occurs.
2. **The stakeholder register** (§3) naming the six roles whose judgment together constitutes ratification.
3. **The sign-off memo template** (§9) which becomes the **artefact of the AC** — the signed document is the evidence that the mobile identity is ratified.
4. **The escalation register** (§10.2) which protects the AC from being falsely marked met when unresolved items exist — a follow-up ticket is spawned rather than the item being silently dropped.

Coupled with PD-2970 (positioning) + PD-2968 (affirmative) + PD-2967 (negative) + PD-2969 (contrast), the parent AC is **complete** at the moment the §9 memo is fully signed.

### 11.2 Self-acceptance gate

1. Every phase of the workflow (§2.1 … §2.5) has a defined goal, process, and exit criterion. ✓
2. The stakeholder register (§3) names 6 mandatory roles + 3 optional roles, each with a primary review scope and load-bearing judgment. ✓
3. The circulation bundle (§4) specifies the reading order, the time budget per document, and a total asynchronous reading budget (175 min). ✓
4. The review questionnaire (§5) defines 3 response values and covers every major section of all four source documents. ✓ (10 + 8 + 9 + 10 = 37 questionnaire rows across the 4 documents, one per major section.)
5. §6 pre-flagged points aggregate **at least 15** items from the upstream documents (target: cover PD-2967 Appendix C 6 items + PD-2969 §13.2 6 items + PD-2969 Appendix C 7 items with deduplication). ✓ (19 items.)
6. §7 walkthrough agenda fits 90 minutes with 8 segments, each time-boxed. ✓
7. §8 amendment register defines 3 amendment categories (text / additive / removal) and names the escalation-amendment distinction. ✓
8. §9 sign-off memo template has 7 sections matching the structure of a stakeholder decision record. ✓
9. §10 failure-mode coverage includes 5 explicit modes (non-response · follow-up register · kernel dispute · partial sign-off · post-sign-off amendment). ✓
10. Tone-gate sweep: 0 straight apostrophes, 0 user-voice `!`, 0 emoji, 0 hype vocabulary, 0 competitor names. ✓

---

## 12. Known limitations

1. **v0.1 playbook.** The playbook is scoped to the v0.1 validation round. Subsequent rounds (v0.2, v1.0, v2.0) may reuse the structure but may need adjustments (e.g. a larger stakeholder register, a different cadence).
2. **Clinical / compliance review cadence.** Clinical and compliance stakeholders often have multi-week review cadences that may not fit the 5-business-day asynchronous window. The workflow accommodates this by allowing extended Phase b for specific stakeholders, but the overall round may extend to 15 business days in practice.
3. **Stakeholder availability is a hard dependency.** The workflow assumes all six mandatory stakeholders are available during the round. If a stakeholder is on extended leave, the round must be scheduled around them.
4. **No automated sign-off tracking.** Sign-off is captured in the §9 memo, not in a dashboard. Status is inferred from the filled-in memo. A future process-improvement story could introduce a tracking surface.
5. **Amendments are applied manually.** Phase d amendments are textual edits to the source documents, performed by the facilitator. There is no automation. Rigorous use of the §8 amendment register is essential to avoid drift.
6. **External / marketing validation is out of scope.** Marketing-copy review and external-messaging validation are separate tracks that consume this document’s output.
7. **Localisation not addressed.** The playbook is English-only. Multi-locale validation would require additional stakeholders (native-speaker reviewers, locale-specific clinical / compliance advisors) and is out of scope here.
8. **The playbook is internal-only.** It is not intended for external (investor / partner / customer-advocacy-board) use. External validation would follow a different pattern.

---

## 13. Handoff

### 13.1 When PD-2966 closes

- The §9 sign-off memo is fully signed.
- PD-2970 / PD-2968 / PD-2967 / PD-2969 are each at their post-Phase-d version (v0.1 or v0.1.1 as applicable).
- The sign-off memo is appended as Appendix E of **each** source document, so that a reviewer opening any of the four documents sees the ratification evidence inline. (Alternatively, the memo lives in a single file — `docs/product/mobile/pd-2966-signoff-memo.md` — and each source document’s Appendix E is a back-reference. The facilitator decides which convention matches the organisational norm; the playbook is agnostic.)
- PD-2966 Jira ticket carries a close-out comment summarising the round (stakeholders, amendments applied, follow-up tickets spawned, sign-off date).
- PD-2966 transitions to *Done*.

### 13.2 Parent roll-up (PD-2965)

Once PD-2966 is *Done*, the PD-2965 parent roll-up proceeds:

1. Facilitator reviews all five subtasks (PD-2970 + PD-2968 + PD-2967 + PD-2969 + PD-2966) to confirm all are *Done*.
2. Facilitator posts a parent roll-up comment on PD-2965 Jira, synthesising the full *distill → expand → contrast → validate* journey, citing every subtask, and confirming the parent AC (*“mobile product identity is clearly differentiated from web”*) is met.
3. PD-2965 transitions to *Done*.
4. Any follow-up tickets spawned during PD-2966 (§10.2 escalation register) are handed off to their owning functions with cross-links to PD-2965 as context.

### 13.3 Next-level handoffs (outside PD-2965)

- Engineering consumes the four ratified documents as the canonical mobile identity contract; subsequent mobile-track stories cite entry IDs from PD-2968 / PD-2967 / PD-2969 in backlog refinement.
- Design consumes the four documents to build the mobile-native design system and specific surface designs.
- Product consumes the four documents to shape the mobile roadmap.
- Marketing / external-communications consumes the ratified PD-2970 as the anchor for any external positioning copy, with its own copy-review round downstream.

---

## Appendix A — Stakeholder invitation email (template)

---

**Subject:** Mobile Positioning v0.1 — request for review + sign-off (PD-2965)

Hi [stakeholder first name],

We have completed v0.1 of the mobile product positioning (PD-2965). Before we ship the positioning as the canonical mobile identity, we want your review and sign-off as [stakeholder role].

**What we are asking for.** Read the four source documents in the order below, and return the per-document questionnaire (details inline in each document) by [deadline, 5 business days from today]. You will then attend a 90-minute walkthrough on [date / time] to discuss any items you flagged for discussion.

**The four documents, in order:**

1. [PD-2970 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) — ~25 min.
2. [PD-2968 — Mobile Use-Case Catalogue](./pd-2968-mobile-use-cases.md) — ~40 min.
3. [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md) — ~50 min.
4. [PD-2969 — Mobile vs. Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) — ~60 min.

**Total reading time: ~175 minutes across 5 business days.**

**Your load-bearing focus (as [stakeholder role]):** [see §3 of the playbook for the role-specific focus — insert the relevant bullet].

**How to return feedback.** Per the questionnaire structure, tick *yes-ratify* / *amend-with-text* / *flag-for-discussion* for each major section of each document. Reply to this email with your return, or share via [preferred organisational channel].

**What happens next.**

- [Deadline] — all questionnaire returns due.
- [Walkthrough date] — 90-minute synchronous walkthrough.
- [Amendment round] — facilitator applies ratified amendments.
- [Sign-off date] — sign-off memo circulated for final signature.

If you are unable to participate in the window, please let us know by [early-warning date] so we can schedule around you.

Thank you — this positioning work shapes the mobile track for the coming year.

— [facilitator name]

---

## Appendix B — Sign-off memo blank template (for file use)

Copy the §9 template into a dedicated file `docs/product/mobile/pd-2966-signoff-memo.md` at round start. Populate progressively through Phases a–e.

---

## Appendix C — Escalation decision tree

```
Stakeholder raises a concern during Phase b or Phase c
  │
  ├── Is it a wording / clarity concern? → Phase c discussion → amendment (§8) or named disagreement (§9 §4)
  │
  ├── Is it an additional use case / exclusion / surface? → Phase c discussion → additive amendment (§8) or follow-up ticket if out of scope
  │
  ├── Does it require clinical / regulatory / IRB / legal review beyond the advisor in the round? → Escalation (§10.2 register) → follow-up ticket; PD-2966 close not blocked
  │
  ├── Does it dispute the kernel itself? → Halt (§10.3) → leadership escalation → dedicated kernel-review epic
  │
  └── Is it an external-messaging / marketing concern? → Out of scope for v0.1 → follow-up ticket for marketing-copy review track
```

---

## 14. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2966 | 2026-04-22 | Initial draft. 5-phase validation workflow (§2). 6-role stakeholder register + 3 optional roles (§3). 4-document circulation bundle with reading-time budget (§4). Per-document 3-value questionnaire structure (§5, 37 rows across 4 documents). 19-item pre-flagged points-of-challenge register aggregated from PD-2967 / PD-2969 open questions (§6). 90-min walkthrough agenda (§7). Amendment register template with 3 amendment categories (§8). Sign-off memo template with 7 sections (§9). 5 failure modes + escalation decision tree (§10 + Appendix C). 10-item self-acceptance gate (§11.2, all ✓). 8 known limitations (§12). Handoff specification for PD-2966 close + PD-2965 parent roll-up (§13). Appendix A invitation email template; Appendix B blank memo pointer; Appendix C escalation decision tree. Pending stakeholder round execution. |
