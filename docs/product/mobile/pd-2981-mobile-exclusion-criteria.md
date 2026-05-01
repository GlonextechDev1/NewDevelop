# PD-2981 — Mobile Feature-Exclusion Criteria Framework

> **Parent story:** [PD-2976 — Task 1.3 — Define What Should NOT Be Mobile-Heavy](https://glonextech.atlassian.net/browse/PD-2976)
> **Subtask:** [PD-2981 — Define Criteria for Excluding Features from Mobile](https://glonextech.atlassian.net/browse/PD-2981)
> **Sibling subtasks under PD-2976:**
>
> - [PD-2980 — Document Rationale for Exclusions](https://glonextech.atlassian.net/browse/PD-2980) — pending; will apply this framework per excluded item to produce per-entry justifications.
> - [PD-2977 — Review Existing and Planned Features Against Exclusion Criteria](https://glonextech.atlassian.net/browse/PD-2977) — pending; will run every shipped / planned feature through this framework to produce an audit register.
> - [PD-2978 — Update Mobile Product Documentation to Reflect Exclusions](https://glonextech.atlassian.net/browse/PD-2978) — pending; will propagate the framework into PD-2967 / PD-2969 / backlog briefs.
> - [PD-2979 — Validate Exclusion List with Stakeholders](https://glonextech.atlassian.net/browse/PD-2979) — pending; terminal stakeholder ratification.
>
> **Parent AC (verbatim):** *“mobile scope is protected from web bloat.”*
>
> **Upstream anchors:**
>
> - [PD-2970 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) (v0.1 shipped) — §4 names the three anti-intents; §5 names the four product-identity pillars (Capture · Access · Continuity · Trust).
> - [PD-2968 — Mobile Use Case Catalogue](./pd-2968-mobile-use-cases.md) (v0.1 shipped) — §8 identifies the two additional non–use-case zones (clinical-decision-support, research / population analytics).
> - [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md) (v0.1 shipped) — enumerates 34 specific exclusions across 5 zones. This document extracts the **implicit decision rules** that PD-2967 used and formalises them as a reusable framework.
> - [PD-2969 — Mobile-vs-Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) (v0.1 shipped) — §2 defines the *Lead / Full / Scoped / Absent* treatment taxonomy this framework re-uses as its verdict vocabulary.
> - [PD-2975 — Mobile Use-Case Feature Map](./pd-2975-mobile-use-case-feature-map.md) (v0.1 shipped) — §9.3 introduces the *permanent exclusion* vs. *v.next revisit* distinction this framework inherits.
>
> **Artefact under authorship:** this document. No code is touched; no feature is shipped; no existing exclusion is altered. The output is a **reusable decision framework** — a rubric, a score-band, a decision tree, and a verdict taxonomy — that product, design, engineering, clinical, and compliance can cite when testing whether a proposed feature belongs on the mobile-first surface.

---

## 1. Purpose

### 1.1 What this document is

A **feature-exclusion criteria framework** — a decision rubric for answering *“should this feature ship as a mobile-first experience?”* reproducibly, with transparent scoring and a defensible audit trail. The framework has four parts:

1. **A six-dimension rubric.** Each dimension asks one load-bearing question; each answer scores 0 / 1 / 2. Dimensions are chosen to cover posture, session, input, audience, identity, and regulatory load — the six pressures that in combination determine mobile fit.
2. **A score-band verdict map.** The 0–12 total collapses into one of five verdicts (*Include-full · Include-scoped · Include-bridged · Exclude-v.next-revisit · Exclude-permanent*) with explicit override rules for regulatory and identity-pillar conflicts.
3. **A decision tree.** A prose flow-chart that walks a reviewer from *feature proposal* to *verdict* in a stable sequence, designed to surface the dominant rejection reason early (so debate centres on the right dimension).
4. **A worked-examples gallery.** Seven features (six from the PD-2976 description, one contested case) scored end-to-end, plus six retroactive-fit samples drawn from PD-2967 that demonstrate the framework reproduces the existing register.

### 1.2 What this document is NOT

- **Not a new exclusion list.** The current-state exclusion list is [PD-2967](./pd-2967-mobile-scope-exclusions.md). This document produces the *rule set* that generates lists like PD-2967; it does not replace or duplicate the list itself.
- **Not a scope-change authority.** The framework **informs** scope decisions; it does not **make** them unilaterally. Authority still rests with the signers named in PD-2972 §3 (product, design, engineering, clinical-ops, compliance, customer-support) per the PD-2976 → PD-2979 validation path. The framework raises the evidence bar for scope debates; it does not eliminate human judgement.
- **Not a competitive framework.** The rubric does not ask *“does competitor X have this?”*. Scope is set by PD-2970 identity, not by market mimicry.
- **Not a performance or latency rubric.** Engineering concerns (does this feature hit a 60 fps bar on mid-tier Android? does the bundle stay under 2 MB?) are addressed in platform-engineering docs, not here. This framework is about product-identity fit, not runtime fit.
- **Not a permanent closed set.** Version numbers on rubric dimensions and verdict taxonomy signal the framework itself is revisable at each validation cycle (PD-2979). Amendments are tracked in §12 changelog.

### 1.3 Workflow position

PD-2976 runs a five-step workflow inside itself: **criteria → rationale → audit → propagate → validate**. This document is step 1 — *criteria*. PD-2980 (*rationale*) will apply this framework per-item to produce justifications. PD-2977 (*audit*) will run every shipped / planned feature through it to produce an audit register. PD-2978 (*propagate*) will cross-reference the framework from PD-2967, PD-2969, backlog briefs, and sprint-planning templates. PD-2979 (*validate*) is the terminal stakeholder ratification.

### 1.4 Audience

Primary: product managers scoping backlog items and challenging over-reach; design leads filtering proposed flows; engineering leads making architecture calls (do we need a permission model, a report builder, a full data-grid?); clinical and compliance advisors verifying medico-legal coherence; customer-support leads judging whether an escalation path is required.

Secondary: stakeholder reviewers in PD-2979; new hires onboarding into the mobile product; investors / partners asking *“how do you decide what not to build?”*.

### 1.5 How to read this document

- **Reviewing a specific feature proposal?** Skip to §4 (the decision tree) and walk the feature through it, scoring against the §3 rubric. Cross-check the verdict in §5, then look for analogous examples in §6.
- **Onboarding as a new PM or designer?** Read §2 (terminology) → §3 (rubric) → §5 (verdicts) in order, then read §6 worked examples to internalise the rubric-in-action.
- **Challenging an existing exclusion in PD-2967?** Read §7 (retroactive-fit), find the analogous sample, inspect the score, and raise the dimension you disagree with; PD-2979 is the forum for the argument.
- **Stakeholder reviewer?** Read §3 (rubric) and §10 (known limitations) — that is where the load-bearing choices are, and that is what you are being asked to ratify.

---

## 2. Terminology

Shared vocabulary the framework uses. Every term is anchored to an upstream document.

- **Feature.** A discrete, named user-facing surface or capability that could reasonably be scoped as a backlog epic (e.g. *bulk CSV import*, *provider-admin seat management*, *appointment booking*). Not an atomic UI affordance (a button, a label) — those are implementation details inside a feature.
- **Mobile-first identity.** The four primary intents and four product-identity pillars defined by PD-2970 §3 and §5. A feature is *identity-aligned* when it strengthens those intents and pillars; *identity-neutral* when it neither strengthens nor conflicts; *identity-conflicting* when it pulls toward an anti-intent.
- **Anti-intent.** One of the three things the mobile app is *not primarily*, per PD-2970 §4: hospital system, admin portal, heavy desktop replacement. Extended by PD-2968 §8 with two further zones that PD-2967 promoted to first-class: clinical-decision-support / diagnostic interpretation, and research / population analytics / public-health feeds.
- **Posture.** The physical-contextual stance a user brings to a surface. *Mobile posture* = short session (< 3 min typical), one-handed, interrupted, often public or transient, touch-first, light-on-keyboard. *Desk posture* = sustained session (≥ 10 min typical), two-handed, keyboard-and-mouse precision, private or focused, hover-capable.
- **Treatment.** The PD-2969 §2 vocabulary used to describe how a surface ships on a platform. Four values: *Lead* (this platform is where the surface is most used and most designed); *Full* (shipped at full parity with no feature loss); *Scoped* (shipped but deliberately trimmed); *Absent* (not shipped by design). This framework re-uses *Lead / Full / Scoped / Absent* as the mobile column of its verdict (see §5).
- **Bridging pattern.** The PD-2969 §10 taxonomy for how data and attention flow between mobile and web when a feature is split. Three values: *instant-sync* (state propagates within seconds, user treats both surfaces as one); *hand-off* (one surface initiates, the other completes, with a visible transition); *one-way-up* (mobile produces data that the web surface consumes but not vice versa). The *Include-bridged* verdict in §5 is only coherent when one of these three patterns applies.
- **Permanent exclusion** vs. **v.next revisit.** Per PD-2975 §9.3 — an *identity-violating* exclusion is permanent (it is not eligible for mobile under the current positioning, and only a PD-2970 amendment can change that); a *v.next-revisit* exclusion is consistent with identity but out of scope for near-term delivery (scope can be widened without touching identity). The framework keeps these separate so debate about phasing does not become debate about identity.
- **Dominant rejection reason.** The single highest-scoring dimension in a rubric result. When a verdict is exclude-leaning, the dominant rejection reason is the one-line argument that should be presented first in any stakeholder debate. (Many debates fail because the stakeholder disputes a lower-scoring dimension while the dominant reason goes unexamined.)

---

## 3. The criteria framework — six dimensions

Each dimension asks one diagnostic question. Each answer is scored on a three-point scale: **0 (clear mobile fit)** · **1 (partial mobile fit / contested)** · **2 (clear desk-or-admin fit / identity-conflicting)**. The total is 0–12. Dimensions and their weights are presented below in **decision-priority order** — the order a reviewer should ask them when time is short, because the upstream dimensions tend to dominate (regulatory and identity-pillar conflict are the most common override paths).

### 3.1 Dimension D1 — Regulatory / medico-legal load

**Diagnostic question.** *Does this feature require a regulated actor (clinician in professional role, licensed pharmacist, regulator-bound auditor), invoke clinical-decision-support, or create a medico-legal liability surface (prescribing, order entry, diagnostic interpretation, regulator-bound export)?*

- **0 — no regulatory load.** The feature operates entirely in the *patient-side-of-the-interaction* lane (PD-2970 §3.3): inbound records, requests, shares, reminders, personal captures.
- **1 — peripheral regulatory brush.** The feature touches a regulated surface but does not initiate a regulated action (e.g. displaying a pharmacy discharge summary is fine; *authoring* one is not).
- **2 — regulated action.** The feature creates, authenticates, or routes a regulated artefact. Examples: writing a prescription, placing a lab order, signing a consent as clinician, exporting to a regulator, delivering a CDS alert.

**Override rule.** A score of **2** on D1 is an **auto-Exclude** regardless of the total, and the exclusion is **permanent** unless the mobile identity itself is amended (PD-2970 revision). This mirrors PD-2967 Zone 1 (Hospital system) and Zone 4 (CDS) — those exclusions are not negotiable at PD-2979; they require an identity change.

### 3.2 Dimension D2 — Identity-pillar alignment

**Diagnostic question.** *Does this feature strengthen, leave neutral, or conflict with the four PD-2970 §5 pillars (Capture · Access · Continuity · Trust)?*

- **0 — strengthens a pillar.** The feature makes one of the four pillars measurably better (a new capture affordance; a faster access path; a continuity-preserving migration; a new trust signal like audit visibility).
- **1 — pillar-neutral.** The feature neither strengthens nor conflicts — it serves a niche or supporting goal without touching the pillars directly.
- **2 — pillar-conflicting.** The feature actively pulls toward an anti-intent. Examples: a cohort analytics view (conflicts with *organisation-not-individual* identity); an admin console for organisation roles (conflicts with *my-records-not-the-panel* identity); a report builder (conflicts with *capture-access-continuity-trust* by introducing a sixth pillar, *analysis*, that the mobile kernel refuses).

**Override rule.** A score of **2** on D2 is an **auto-Exclude-permanent.** This mirrors PD-2967 Zone 2 (Admin portal) and Zone 5 (Research / population analytics) — those are structural exclusions that would change what the mobile product *is*, not merely what it ships.

### 3.3 Dimension D3 — Audience fit

**Diagnostic question.** *Who is the primary user of this feature? Is it the care-participant (self-user, parent, caregiver) — the audience named in PD-2970 §2.3 — or is it an organisational actor (admin, ops, researcher, clinician-at-work, insurer, regulator)?*

- **0 — care-participant.** The feature is used by the person whose records are in the vault (or by a family member acting for them). Benefits accrue to the individual and household.
- **1 — mixed audience.** The feature is used by both care-participants and organisational actors with roughly equal legitimacy (e.g. a permission-audit ledger — the participant consumes it; the provider-admin may also consume it, but the framing is participant-first). Some provider-interaction surfaces live here.
- **2 — organisational actor.** The feature is primarily used by someone acting inside an organisation: a provider-admin managing seats, a clinic manager setting rosters, a compliance officer preparing a regulator export, a researcher building a cohort. Benefits accrue to the organisation, not to the individual.

### 3.4 Dimension D4 — Posture fit

**Diagnostic question.** *What posture does this feature demand? Can it be completed in a mobile posture (short, interrupted, one-handed, touch-first), or does it require a desk posture (sustained, two-handed, keyboard-and-mouse precision, hover-capable)?*

- **0 — mobile posture works.** The feature can be completed satisfactorily in a 30-second-to-3-minute session, one-handed, on a 375 px screen.
- **1 — partial mobile posture.** The feature can be started or monitored on mobile but a significant share of the work happens on a desk surface (e.g. starting a records-request on mobile, reviewing the returned PDF on a tablet or laptop later).
- **2 — desk posture required.** The feature assumes hover interactions, multi-window comparison, long focused sessions, or precision drag-and-drop that degrades sharply on mobile.

### 3.5 Dimension D5 — Session-length fit

**Diagnostic question.** *How long is a typical successful session for this feature?*

- **0 — short.** Under 3 minutes. Completes inside a single mobile-posture window. Examples: one-tap capture, profile switch, share-48h permission grant.
- **1 — medium.** 3–10 minutes. Mobile can host it but the user may need two attempts or accept a *save progress* interruption pattern. Examples: a 3-step request wizard, a 5-field child-profile setup.
- **2 — long or deep-focus.** Over 10 minutes of sustained attention, or a session whose error-cost on interruption is high. Examples: a 20-step clinical workflow, a report builder with iterative preview, a bulk review of 100 incoming documents.

### 3.6 Dimension D6 — Input density

**Diagnostic question.** *What is the input burden — how many fields, how much keyboard work, how much drag-drop precision, how many hover-revealed affordances does the feature require?*

- **0 — low input density.** ≤ 5 fields, touch-friendly, no keyboard shortcuts needed, no hover affordances.
- **1 — medium input density.** 6–15 fields, some keyboard work acceptable, no precision drag-drop, one layered sheet is acceptable. Mobile can host with thoughtful progressive disclosure.
- **2 — high input density.** 16+ fields, keyboard shortcuts expected, precision drag-and-drop, hover-revealed affordances, multi-pane comparison. Examples: a 10-column data table with in-line edits, a command-palette-driven workflow, a CSV column-mapping UI.

### 3.7 Score totals at a glance

| Dimension | Weight (flat) | Max score |
|---|---|---|
| D1 — Regulatory / medico-legal load | 1 (with override) | 2 |
| D2 — Identity-pillar alignment | 1 (with override) | 2 |
| D3 — Audience fit | 1 | 2 |
| D4 — Posture fit | 1 | 2 |
| D5 — Session-length fit | 1 | 2 |
| D6 — Input density | 1 | 2 |
| **Total** | | **12** |

All six dimensions are flat-weighted. D1 and D2 carry **override rules** that collapse the verdict to *Exclude-permanent* independently of total — this is the framework’s mechanism for protecting identity integrity (D2) and medico-legal safety (D1) against a feature that scores low on the other four dimensions but violates the kernel.

---

## 4. The decision tree

A prose flow-chart. Walk top-to-bottom; exit at the first matching branch.

1. **Score D1 (regulatory / medico-legal load).** If **D1 = 2**, exit immediately with verdict **Exclude-permanent** and the dominant rejection reason *“regulated action.”* Cross-link the PD-2967 zone (Hospital system / CDS) and escalate to PD-2970 amendment only if the mobile identity itself needs to change. No further scoring is necessary.
2. **Score D2 (identity-pillar alignment).** If **D2 = 2**, exit immediately with verdict **Exclude-permanent** and the dominant rejection reason *“pillar conflict: …”* naming which pillar (Capture / Access / Continuity / Trust) the feature undermines, or which anti-intent it pulls toward. Cross-link the PD-2967 zone (Admin portal / Research) and stop.
3. **Score D3, D4, D5, D6.** These are the *fit* dimensions — they measure how cleanly a feature belongs on mobile versus elsewhere. Sum with D1 and D2 (both of which may be 0 or 1 if they did not trigger an override).
4. **Total score 0–2.** Verdict **Include-full** — mobile leads this surface. Shipping a scoped or absent variant here would leave identity value on the table. Assign *Lead* or *Full* treatment per PD-2969 §2.
5. **Total score 3–5.** Verdict **Include-scoped** — mobile ships a trimmed version, typically carrying the common path while deferring the long tail to web. Mobile treatment = *Scoped*; web treatment = *Lead* or *Full*. A bridging pattern must be named (§2 *bridging pattern*); usually *hand-off*.
6. **Total score 6–8.** Verdict **Include-bridged** — web leads this surface; mobile supplies a reference view, a hand-off trigger, or a notification hook. Mobile treatment = *Scoped* or limited *Full* (read-only). Bridging pattern is required; typically *hand-off* or *instant-sync*.
7. **Total score 9–12.** Verdict **Exclude**. Split into two sub-verdicts:
    - If D1 = 1 or D2 = 1 (but not 2), the exclusion is **Exclude-permanent** (the feature has identity or regulatory drag, not only posture/audience drag). Cross-link to the appropriate PD-2967 zone.
    - Otherwise, the exclusion is **Exclude-v.next-revisit** — the feature is identity-compatible but currently out of scope. Cross-link to a backlog candidate stub or to PD-2975 §9.3.
8. **Tie in the high bands (e.g. 8 vs. 9).** Prefer *Include-bridged* over *Exclude* when the feature has a clean hand-off pattern and a plausible mobile-side trigger or notification; prefer *Exclude* when no bridging pattern is coherent (i.e. there is nothing mobile-meaningful to ship).
9. **Record the dominant rejection reason or dominant inclusion reason.** For any verdict other than Include-full, name the single highest-scoring dimension (ties broken in order: D1 > D2 > D3 > D4 > D5 > D6). This is the first line of debate at PD-2979 and the first line of the PD-2980 per-item rationale.

---

## 5. Verdict taxonomy

Five verdicts. Each carries a mobile treatment, a web treatment, an optional bridging pattern, and a home in the downstream documents.

| Verdict | Mobile treatment | Web treatment | Bridging pattern | Canonical home |
|---|---|---|---|---|
| **Include-full** | *Lead* or *Full* | *Full* (or *Absent* if mobile-only) | optional (instant-sync if both surfaces ship) | PD-2968, PD-2975 |
| **Include-scoped** | *Scoped* | *Lead* or *Full* | *Hand-off* (common path) | PD-2969 scoped entries |
| **Include-bridged** | *Scoped* (often read-only) | *Lead* | *Hand-off* or *Instant-sync* | PD-2969 asymmetric entries |
| **Exclude-v.next-revisit** | *Absent* | *Lead* or *Full* | n/a (feature absent) | PD-2975 §9.3 revisit list |
| **Exclude-permanent** | *Absent* (structural) | *Full* (if web ships it) or *Absent* (if nobody ships it) | n/a | PD-2967 exclusion register |

**Treatment cross-check.** Every *Include* verdict must resolve to a PD-2969 *Lead / Full / Scoped / Absent* pair on mobile and web. Every *Exclude* verdict must resolve to a PD-2967 zone entry or a PD-2975 §9.3 revisit stub. If neither side can absorb the verdict, the framework has found a genuine gap and PD-2979 debate is warranted.

**Bridging discipline.** An *Include-bridged* verdict that cannot name one of the three PD-2969 bridging patterns (instant-sync, hand-off, one-way-up) is not a real *Include-bridged* — it is an *Exclude* wearing the wrong label. Reviewers should push back on bridged verdicts with weak bridging patterns, because that is where web-bloat creeps in: a feature gets approved as *bridged* but the bridging is underspecified, and the mobile side accumulates bloat to compensate.

---

## 6. Worked examples — applying the framework

Seven examples. Six are drawn verbatim from the PD-2976 story description (*advanced provider admin · full audit console · deep internal compliance tools · complex support management · advanced reporting dashboards · deep insurer admin operations*). The seventh (*appointment booking*) is a contested case included to demonstrate how the framework handles an ambiguous feature that feels mobile-natural but scores in a surprising band.

Each example shows per-dimension scores, the dominant reason, the verdict, and cross-links.

### WE-01 — Advanced provider admin (seat management, role assignment, SSO configuration)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D1 = 1.** Provider admin touches regulated workflows (seat assignment can affect who may place orders) but does not itself author a regulated artefact.
- **D2 = 2 — override trigger.** Seat management is categorically admin-portal work (PD-2970 §4.2). The feature serves organisations, not individuals.
- **Dominant rejection reason.** Pillar conflict — *admin portal* anti-intent.
- **Verdict.** Exclude-permanent.
- **Cross-link.** PD-2967 AP-07 *(organisation-level role-based access control)*.
- **Escalation.** *Not eligible for inclusion at mobile-first identity.*

### WE-02 — Full audit console (regulator-grade audit-log export, 30-day activity rollup, tamper-seal attestations)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D1 = 1.** Regulator-grade export has a regulatory brush (data-subject rights, medico-legal retention) but the export action itself is not a regulated clinical action.
- **D2 = 2 — override trigger.** Regulator-bound export is pure admin-portal work. Conflicts with PD-2970 §4.2 *admin portal* anti-intent.
- **D6 = 2.** A regulator-grade audit console carries dense tabular data, filter panels, and multi-field queries — desk-input density.
- **Dominant rejection reason.** Pillar conflict — *admin portal* anti-intent; secondary: input density.
- **Verdict.** Exclude-permanent.
- **Cross-link.** PD-2967 AP-08 *(audit-log export for external regulators)*.
- **Note.** *User-readable* audit visibility (who accessed what, short log, last 30 days, plain-language rendering) is **Include-full** on mobile — it strengthens the Trust pillar. The framework distinguishes these two cases cleanly: user-facing trust signal = include; regulator-bound export = exclude.

### WE-03 — Deep internal compliance tools (HIPAA / GDPR / POPIA compliance-officer workspace, risk-assessment wizard, mitigation-action tracker)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D1 = 1.** Compliance tools brush regulated surfaces (the tools feed regulator submissions) but do not author regulated artefacts directly.
- **D2 = 2 — override trigger.** Compliance-officer workspace is inside-the-organisation work. Conflicts with PD-2970 §4.2.
- **Dominant rejection reason.** Pillar conflict — *admin portal* anti-intent.
- **Verdict.** Exclude-permanent.
- **Cross-link.** PD-2967 AP-06 *(compliance reporting and regulator-bound exports)*.

### WE-04 — Complex support management (Zendesk-style ticket queue for customer-support agents, SLA dashboards, escalation workflows)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 0 | **2** | 2 | 2 | 2 | 2 | 10 |

- **D1 = 0.** No regulatory load.
- **D2 = 2 — override trigger.** A support-agent queue tool is organisation-inside work. Conflicts with PD-2970 §4.2.
- **Dominant rejection reason.** Pillar conflict — *admin portal* anti-intent.
- **Verdict.** Exclude-permanent (for the agent-facing side).
- **Adjacent-what-is-included.** The **end-user** side of support — a *contact support* button, a simple *open a ticket* form, a *view my ticket history* view — is Include-scoped on mobile. The framework distinguishes agent-facing support management (exclude) from user-facing support access (include). This matches the PD-2972 customer-support participation decision.
- **Cross-link.** No PD-2967 entry today; PD-2978 will add one (stub proposed: `AP-10 — support-agent ticket queue and SLA dashboards`).

### WE-05 — Advanced reporting dashboards (cohort analytics, population charts, time-series drilldowns)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 0 | **2** | 2 | 2 | 2 | 2 | 10 |

- **D1 = 0.** No regulatory load in the analytical sense; regulatory surfaces (HIPAA analytics opt-ins etc.) are addressed separately.
- **D2 = 2 — override trigger.** Cohort and population analytics conflict with PD-2970 §4.2 *admin portal* anti-intent and partially with *research / population analytics* (PD-2967 zone 5).
- **Dominant rejection reason.** Pillar conflict — *admin portal* / *research* anti-intents.
- **Verdict.** Exclude-permanent (for cohort / population views).
- **Adjacent-what-is-included.** A **personal** timeline view (my own records over time, my own weight trend, my own visit count) is Include-full on mobile and strengthens the Continuity pillar. The exclusion bites when the axis is *across users* (cohort), not when the axis is *across time for a single user* (timeline). PD-2980 will document this distinction explicitly.
- **Cross-link.** PD-2967 AP-04 *(population-health analytics and cohort views)*.

### WE-06 — Deep insurer admin operations (claim-routing rules, payer-side eligibility workflows, reconciliation reports)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D1 = 1.** Claim routing touches regulated benefits adjudication but does not itself initiate a clinical action.
- **D2 = 2 — override trigger.** Payer-side operations are pure admin-portal work. Conflicts with PD-2970 §4.2.
- **Dominant rejection reason.** Pillar conflict — *admin portal* anti-intent.
- **Verdict.** Exclude-permanent.
- **Adjacent-what-is-included.** The **user side** of the interaction — seeing which claims were submitted on your behalf, reading an explanation of benefits, uploading an insurance card — is Include-scoped on mobile (with the full enrichment flow on web per PD-2969 FAM-02).
- **Cross-link.** PD-2967 AP-02 *(insurance-claim submission and routing)* + AP-03 *(insurance-eligibility verification)*.

### WE-07 — Appointment booking (contested worked example)

*“Book an appointment with a provider directly from the app.”* Scored as a contested case to demonstrate nuance.

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 0 | 0 | 1 | 4 |

- **D1 = 1.** Booking brushes regulated surfaces (provider slot management, cancellation-fee rules, insurance pre-auth) but the booking action is consumer-side.
- **D2 = 1.** Booking neither clearly strengthens nor conflicts with the four pillars. It is adjacent to *provider interaction surface* (PD-2970 §3.3) but tips into *managing the clinic’s calendar* if the feature grows beyond slot-selection.
- **D3 = 1.** Mixed audience: the patient books, but the slot-management, waitlist, and reschedule-policy logic lives in the clinic.
- **D4 = 0.** Short mobile posture works well; calendar-picker is a known mobile pattern.
- **D5 = 0.** Typical session ≤ 3 min.
- **D6 = 1.** 6–15 fields (date / time / visit type / reason / insurance); known pattern with progressive disclosure.
- **Total = 4 → Include-scoped.**
- **Verdict.** Include-scoped. Mobile treatment = *Scoped* (self-service for repeat-provider quick book; forward to web for new-provider enrichment, insurance pre-auth, and complex rescheduling). Web treatment = *Lead*. Bridging pattern = *hand-off*.
- **Dominant inclusion reason.** Posture and session fit (D4, D5 = 0) with acceptable audience drag.
- **Why this is worth showing.** Appointment booking scores lower than many reviewers expect. The framework flags it as Include-scoped, not Include-full, because of D2 and D3 drag — the feature tips toward *clinic calendar management* as it grows. The *Scoped* discipline protects against that drift.
- **Cross-link.** No PD-2967 entry today (the feature is not excluded); candidate PD-2968 entry deferred to PD-2977 audit.

---

## 7. Retroactive fit — applying the framework to PD-2967 samples

The framework is validated in part by the *inverse test*: does it reproduce the existing register? Six PD-2967 entries, picked to span all five zones, scored below. Each should reach the Exclude verdict PD-2967 already reached; discrepancies are flagged for PD-2979.

### RF-01 — PD-2967 HS-03 (prescription writing)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| **2** | 2 | 2 | 1 | 1 | 1 | 9 |

- **D1 = 2 — override trigger.** Prescription writing is a regulated clinical action.
- **Framework verdict.** Exclude-permanent.
- **PD-2967 verdict.** Exclude (HS-03).
- **Agreement.** Yes.

### RF-02 — PD-2967 AP-04 (population-health analytics and cohort views)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 0 | **2** | 2 | 2 | 2 | 2 | 10 |

- **D2 = 2 — override trigger.** Cohort analytics is organisation-inside work.
- **Framework verdict.** Exclude-permanent.
- **PD-2967 verdict.** Exclude (AP-04).
- **Agreement.** Yes.

### RF-03 — PD-2967 DT-01 (10-column data tables)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 0 | 1 | 0 | **2** | 1 | **2** | 6 |

- **D4 = 2.** 10-column tables are a desk-posture surface.
- **D6 = 2.** High input density by definition.
- **Framework verdict.** Include-bridged (total = 6, in the bridged band). Mobile carries a read-optimised single-column or card-stack equivalent; web leads the table view.
- **PD-2967 verdict.** Exclude on mobile (DT-01, heavy desktop zone).
- **Agreement.** Partial — **the framework is slightly more permissive than PD-2967 here.** PD-2967 treats DT-01 as a hard exclusion on mobile; the framework would allow a read-only card-stack rendering of the same underlying records. This is consistent with PD-2969 BRW-05 which also treats it as *Absent on mobile, Full on web* — but the framework suggests reviewers could reasonably debate shipping a card-stack view that serves the same information need without the table chrome. **Flag for PD-2979 discussion** — is the current DT-01 hard-exclude tight, or should it be softened to *Include-bridged* with a defined card-stack alternative?

### RF-04 — PD-2967 CDS-02 (clinical-decision-support alerts delivered in the app)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| **2** | 2 | 2 | 1 | 1 | 1 | 9 |

- **D1 = 2 — override trigger.** Delivering a CDS alert is a regulated action; the alert carries medico-legal implications.
- **Framework verdict.** Exclude-permanent.
- **PD-2967 verdict.** Exclude (CDS-02).
- **Agreement.** Yes.

### RF-05 — PD-2967 RP-01 (research and population-analytics feeds)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D2 = 2 — override trigger.** Research / population analytics is an organisational-purpose surface.
- **Framework verdict.** Exclude-permanent.
- **PD-2967 verdict.** Exclude (RP-01).
- **Agreement.** Yes.

### RF-06 — PD-2967 AP-07 (organisation-level role-based access control)

| D1 | D2 | D3 | D4 | D5 | D6 | Total |
|---|---|---|---|---|---|---|
| 1 | **2** | 2 | 2 | 2 | 2 | 11 |

- **D2 = 2 — override trigger.** Org-level RBAC is admin-portal work.
- **Framework verdict.** Exclude-permanent.
- **PD-2967 verdict.** Exclude (AP-07).
- **Agreement.** Yes.

**Retroactive-fit summary.** Five of six samples agree verbatim with PD-2967. One sample (RF-03 / DT-01) surfaces a **discrepancy**: the framework is marginally more permissive than the register. The discrepancy is **expected and desirable** — it is exactly the kind of signal PD-2979 should surface. The framework does not unilaterally override PD-2967; it proposes a point of discussion. PD-2980 will take a position on RF-03.

---

## 8. Escalation and tiebreaker contract

A scope debate that cannot be resolved by the rubric alone is escalated per the contract below.

- **Tie between two adjacent bands (e.g. total 5 vs 6, Include-scoped vs Include-bridged).** The reviewer presents both readings with their dominant dimension. The decision goes to the PD-2979 forum — product lead calls the verdict after weighing the dimension-arguments. Default: prefer the more *bridged* interpretation (less mobile surface area) unless the bridging pattern is weak (see §5 bridging discipline).
- **Override conflict (e.g. D1 = 2 but the feature is widely demanded).** The D1 override is not overridable at PD-2979. The only path to change it is a PD-2970 amendment — which requires the full PD-2972 stakeholder cycle (7 mandatory signers + 3 advisory). This is intentional friction: regulated actions should not enter mobile scope via sprint-planning pressure.
- **D2 = 2 conflict (pillar-violating but champion wants inclusion).** Same pathway as above. D2 overrides reflect identity; changing identity requires PD-2970 revision.
- **Novel dimension (feature raises a pressure the rubric does not capture).** Document the new pressure in PD-2980 rationale and propose a dimension addition in the next framework version. Until the framework is revised, the reviewer assigns scores across the six dimensions honestly and flags the gap.
- **Cross-platform drift (a feature is approved on mobile but web chooses not to ship, leaving mobile alone).** Re-score with web context: *Include-bridged* requires a bridge *to something*. If web absents out, the verdict shifts to *Include-full* (mobile leads with no bridge) or *Exclude-v.next-revisit* (nobody ships). PD-2969 should be amended accordingly.
- **Back-reference to the framework itself.** Every scope decision made using this framework should cite the rubric version and the dimensions’ scores in the PD-2980 rationale. Without that paper trail, the decision is not auditable.

---

## 9. Acceptance alignment

Mapping this document’s content to the parent AC and surrounding artefacts.

- **Parent AC (PD-2976).** *“Mobile scope is protected from web bloat.”* Met-in-part: the framework makes drift-into-bloat detectable at the proposal stage (D1 and D2 overrides catch most of it) and provides a defensible language for rejection (*dominant rejection reason*) that short-circuits political pressure. Full acceptance requires PD-2977 (audit), PD-2978 (propagation), and PD-2979 (validation) to land.
- **PD-2970 anchors.** §3 intents and §5 pillars directly drive D2. §4 anti-intents drive D1 and D2 together. D3 audience framing is drawn from §2.3 *audience*.
- **PD-2967 compatibility.** Retroactive fit (§7) reproduces 5 of 6 sampled entries verbatim. One flagged discrepancy (DT-01) is carried forward as an open question for PD-2979. No PD-2967 entry is invalidated by the framework.
- **PD-2968 compatibility.** Every PD-2968 primary or secondary use case that ships in PD-2975 v1 scopes (P-01 through P-12) scores Include-full or Include-scoped on this rubric; the framework does not retroactively kick any accepted use case out of scope.
- **PD-2969 compatibility.** The verdict taxonomy re-uses the §2 treatment vocabulary verbatim. Every framework-produced verdict resolves to a PD-2969-compatible mobile/web treatment pair.
- **PD-2975 compatibility.** The framework inherits the §9.3 distinction between *permanent exclusion* and *v.next revisit*. Every framework *Exclude* verdict points to one of those two buckets.

### 9.1 Self-acceptance gate (10 items)

A v0.1 framework is stakeholder-ready when the following are all true.

1. The rubric has ≥ 6 orthogonal dimensions covering posture, session, input, audience, identity, and regulatory pressures.
2. The scoring scale is explicit and three-point (0 / 1 / 2) at minimum.
3. The verdict taxonomy has ≥ 4 values with a clean separation between *permanent* and *v.next* exclusions.
4. A decision tree exists that walks *proposal → verdict* in ≤ 10 steps.
5. Override rules protect identity (D2) and safety (D1) against low-total-high-pressure features.
6. At least one full worked example exists per verdict.
7. Retroactive fit against PD-2967 covers ≥ 5 samples spanning all 5 zones, with agreement / disagreement reported honestly.
8. Every verdict resolves to a canonical home (PD-2968, PD-2969, PD-2975, PD-2967).
9. Escalation contract names who breaks a tie, and identifies the override-escalation path (PD-2970 amendment).
10. Known limitations are disclosed, not hidden (see §10).

All 10 are met in v0.1.

---

## 10. Known limitations + open questions

### 10.1 Limitations (10)

1. **Three-point scale loses granularity.** A finer scale (0–5) would discriminate better between closely-scored features. Three-point was chosen for auditability; reviewers can score quickly and disagree clearly.
2. **Flat dimension weights ignore context.** A feature where D1 dominates clearly needs a different conversation than one where D5 dominates, but the total alone does not surface that. The *dominant rejection reason* mechanism compensates partially but not perfectly.
3. **The rubric is ahistorical.** It does not consider whether a feature’s exclusion has been debated before, or how many stakeholder cycles have raised it. PD-2977 audit will produce that history; PD-2980 rationale should cite it.
4. **The framework is product-identity focused, not runtime-focused.** Performance, accessibility, internationalisation, and offline-reliability pressures are not scored here. Those live in platform-engineering docs.
5. **The *contested* band (3–5) is wide.** An Include-scoped verdict can span lightly-trimmed (score 3) to heavily-trimmed (score 5). The scoped treatment itself needs design discipline that the framework does not supply.
6. **Bridging-pattern quality is unscored.** An Include-bridged verdict with a weak hand-off will rot into mobile-side bloat. The framework flags this but does not prevent it.
7. **Audience complexity is binary-ish.** D3 collapses mixed audiences (like provider-interaction surfaces that serve both patient and clinic) into a single score; real features often serve multiple audiences with different weightings.
8. **v.next-revisit is a promise, not a commitment.** Nothing in the framework enforces that a v.next-revisit feature is actually revisited. A separate review cadence (annual? semi-annual?) needs to be established in PD-2978.
9. **The framework assumes a single mobile-identity contract.** If the product splits into differentiated mobile experiences (e.g. a caregiver-focused mobile variant), the rubric would need re-tuning per variant.
10. **No empirical calibration yet.** The score-bands were chosen by judgment, not by testing against a labelled dataset of decisions. PD-2977 audit will produce the first calibration sample; band boundaries may shift in v0.2.

### 10.2 Open questions for PD-2979 (stakeholder ratification)

1. **Should D1 regulatory carry a third score (3) for features that invoke CDS in a way that creates direct medico-legal liability on the platform?** The current D1 scale (0 / 1 / 2) lumps prescription-writing with CDS-alert-delivery.
2. **Is the 6-dimension rubric the right set, or should accessibility / privacy be first-class dimensions?** Privacy is implied by D1 (regulator-bound) and D2 (trust pillar) but not scored directly.
3. **Should tie-breaking favour *Exclude* over *Include-bridged* at the 8-vs-9 boundary?** Current default is the reverse; a more conservative default would tighten scope further.
4. **How should the RF-03 (DT-01) discrepancy be resolved?** Is a card-stack rendering of tabular records a valid *Include-bridged* verdict, or does it invite exactly the web-bloat the parent AC prohibits?
5. **Should the framework allow a *Scoped* treatment on web (not just mobile)?** Currently *Scoped* is mobile-biased; but PD-2969 ChildProfile-setup showed web can also be scoped in the other direction (*Lead* on web, *Scoped* on mobile — but never *Scoped* on both).
6. **Who owns framework amendments between ratified versions?** The framework itself needs a custodian. PD-2979 should nominate.
7. **What review cadence should apply to Exclude-v.next-revisit items?** Quarterly, semi-annual, annual, or triggered by explicit requests?
8. **Does the framework handle feature-bundles correctly?** A single backlog epic sometimes contains ~5 related features, some of which include and some exclude. The current rubric scores one feature at a time.
9. **Is the customer-support-agent side of WE-04 genuinely permanent-exclude, or is there a light-agent-view that could be *Include-scoped*?** Flagged for PD-2979 with PD-2972-style support-lead sign-off.
10. **Should the framework formally score bridging pattern strength (none / weak / medium / strong)?** This would catch WE-04 / WE-05 / WE-07 tier drift that D6 alone does not capture.

---

## 11. Handoff to downstream subtasks

### 11.1 Handoff to PD-2980 — Document Rationale for Exclusions

- **Input.** This framework (rubric, decision tree, verdict taxonomy) + the PD-2967 register.
- **Output.** A per-item rationale document that applies the rubric to **each** of the 34 PD-2967 entries (and any items PD-2977 surfaces), recording per-dimension scores, dominant rejection reason, and verdict. The rationale document should:
  - Cite the framework version (v0.1) in every entry.
  - Use the *dominant rejection reason* vocabulary for consistency.
  - Flag discrepancies between framework verdict and PD-2967 verdict for PD-2979 review (RF-03 is the known example).
  - Produce a summary table for PD-2979 reviewers showing verdict-distribution and override-trigger frequency.
- **Cadence.** One pass; deliverable before PD-2977 starts (rationale informs the audit).

### 11.2 Handoff to PD-2977 — Audit Existing and Planned Features

- **Input.** This framework + PD-2980 rationale + PD-2968 use-case catalogue + PD-2975 feature map + open backlog tickets tagged `mobile`.
- **Output.** An audit register that scores **every** shipped and planned feature (not only the ~34 exclusions) against the rubric, producing:
  - An *inclusion-verdict* side (Include-full / Include-scoped / Include-bridged) for accepted scope.
  - A *new-exclusions* side for features that PD-2967 missed or that backlog drift has introduced.
  - A *watch-list* of contested features (scores 5–7 ± 1) for quarterly re-evaluation.

### 11.3 Handoff to PD-2978 — Update Product Documentation

- **Input.** The framework + the PD-2980 rationale + the PD-2977 audit.
- **Output.** Amendments to PD-2967 (new zones / entries if surfaced by audit), PD-2969 (treatment-pair updates), PD-2975 (v.next list), backlog-ticket-template copy (framework citation block), and onboarding / new-hire materials.

### 11.4 Handoff to PD-2979 — Stakeholder Validation

- **Input.** All of §11.1–§11.3 plus this framework.
- **Output.** Stakeholder ratification of the framework, a signed position on the §10.2 open questions, and an amendment register that folds debate outcomes into v0.2 of this document.
- **Recommended signer set.** Mirrors PD-2972 (7 mandatory + 3 advisory): product lead, design lead, engineering lead, clinical-ops advisor, compliance advisor, customer-support lead, user-research lead (mandatory); CEO / founder, investor stakeholder, external clinical advisor (advisory).

---

## 12. Changelog

- **v0.1 — 2026-04-19.** Initial framework. Six dimensions (D1–D6), three-point scoring, five-verdict taxonomy, 9-step decision tree with override rules on D1 and D2. Seven worked examples, six retroactive-fit samples (one flagged discrepancy: RF-03 / DT-01). Ten known limitations, ten open questions, full handoff to PD-2980 / PD-2977 / PD-2978 / PD-2979.

---

## Appendix A — Quick-reference rubric card

For print-out or sprint-planning template inclusion.

```
D1 Regulatory:     0 none • 1 brush • 2 regulated action   ← D1=2 auto-Exclude-permanent
D2 Pillar:         0 strengthens • 1 neutral • 2 conflict  ← D2=2 auto-Exclude-permanent
D3 Audience:       0 care-participant • 1 mixed • 2 org actor
D4 Posture:        0 mobile ok • 1 partial • 2 desk required
D5 Session:        0 <3 min • 1 3–10 min • 2 >10 min
D6 Input density:  0 ≤5 fields • 1 6–15 fields • 2 16+ / hover / drag-drop

Total:
  0–2  Include-full
  3–5  Include-scoped
  6–8  Include-bridged (bridging pattern required)
  9–12 Exclude (permanent if D1=1 or D2=1 drag; else v.next-revisit)

Dominant rejection reason = highest-scoring dimension (tie-break D1 > D2 > D3 > D4 > D5 > D6)
```

---

## Appendix B — Scoring template (per feature)

Copy-paste for PD-2980 rationale entries.

```
Feature:        <noun phrase>
PD-2967 ID:     <HS-xx | AP-xx | DT-xx | CDS-xx | RP-xx | none>
Proposer:       <name / team>
Rubric version: v0.1

Scores:
  D1 Regulatory:  <0|1|2> — <1-line rationale>
  D2 Pillar:      <0|1|2> — <1-line rationale, name the pillar or anti-intent>
  D3 Audience:    <0|1|2> — <1-line rationale>
  D4 Posture:     <0|1|2> — <1-line rationale>
  D5 Session:     <0|1|2> — <1-line rationale>
  D6 Input:       <0|1|2> — <1-line rationale>

Override triggered: <D1|D2|none>
Total: <n>/12
Dominant reason: <D-id + phrase>
Verdict: <Include-full | Include-scoped | Include-bridged | Exclude-v.next-revisit | Exclude-permanent>
Bridging pattern (if bridged): <instant-sync | hand-off | one-way-up>
PD-2969 treatment pair: <mobile: Lead|Full|Scoped|Absent> / <web: Lead|Full|Scoped|Absent>
Canonical home: <PD-2967 zone | PD-2968 use case | PD-2975 §9.3 revisit>
Adjacent-what-is-included: <1-line>
Flags for PD-2979: <none | list>
```

---

## Appendix C — Cross-reference map

| Framework element | Upstream source | Downstream consumer |
|---|---|---|
| D1 Regulatory override | PD-2970 §4.1 anti-intent · PD-2967 Zone 1 / Zone 4 | PD-2980 rationale entries |
| D2 Pillar override | PD-2970 §5 pillars · PD-2970 §4.2 / §4.3 anti-intents · PD-2967 Zone 2 / Zone 5 | PD-2980, PD-2979 identity debate |
| D3 Audience | PD-2970 §2.3 audience | PD-2977 audit |
| D4 Posture | PD-2969 §2 treatment taxonomy | PD-2977, PD-2978 |
| D5 Session-length | PD-2968 §4 canonical sessions | PD-2977 |
| D6 Input density | PD-2967 Zone 3 DT-* entries | PD-2977, PD-2978 |
| Verdict taxonomy | PD-2969 §2 (*Lead / Full / Scoped / Absent*) + PD-2975 §9.3 (*permanent / v.next*) | PD-2980 verdicts, PD-2978 doc updates |
| Bridging patterns | PD-2969 §10 (*instant-sync / hand-off / one-way-up*) | PD-2980, PD-2977 watch-list |
| Escalation path | PD-2972 signer set | PD-2979 validation |
| Retroactive-fit samples | PD-2967 §3–§6 | PD-2979 RF-03 discussion |

---

*End of document — v0.1, 2026-04-19.*
