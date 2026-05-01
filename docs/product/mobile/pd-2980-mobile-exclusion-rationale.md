# PD-2980 — Mobile Exclusion Rationale Register

> **Parent story:** [PD-2976 — Task 1.3 — Define What Should NOT Be Mobile-Heavy](https://glonextech.atlassian.net/browse/PD-2976)
> **Subtask:** [PD-2980 — Document Rationale for Exclusions](https://glonextech.atlassian.net/browse/PD-2980)
> **Sibling subtasks under PD-2976:**
>
> - [PD-2981 — Define Criteria for Excluding Features from Mobile](./pd-2981-mobile-exclusion-criteria.md) (**shipped v0.1** — anchor framework; this document applies its rubric to each PD-2967 entry).
> - [PD-2977 — Review Existing and Planned Features Against Exclusion Criteria](https://glonextech.atlassian.net/browse/PD-2977) — pending; will consume this register plus the backlog to produce the audit.
> - [PD-2978 — Update Mobile Product Documentation to Reflect Exclusions](https://glonextech.atlassian.net/browse/PD-2978) — pending; will propagate corrections into PD-2967 and downstream artefacts.
> - [PD-2979 — Validate Exclusion List with Stakeholders](https://glonextech.atlassian.net/browse/PD-2979) — terminal; will ratify the rationale, resolve flagged discrepancies, and close out the bundle.
>
> **Parent AC (verbatim):** *“mobile scope is protected from web bloat.”*
>
> **Upstream anchors:**
>
> - [PD-2981 v0.1](./pd-2981-mobile-exclusion-criteria.md) — supplies the 6-dimension rubric (D1 Regulatory · D2 Pillar · D3 Audience · D4 Posture · D5 Session · D6 Input density), the 5-verdict taxonomy, and the override rules on D1 = 2 and D2 = 2.
> - [PD-2967 v0.1](./pd-2967-mobile-scope-exclusions.md) — the 34-entry exclusion register that this rationale annotates.
> - [PD-2970 v0.1](./pd-2970-mobile-positioning-statement.md) — §3 pillars, §4 anti-intents.
> - [PD-2969 v0.1](./pd-2969-mobile-vs-web-differentiators.md) — treatment taxonomy (Lead / Full / Scoped / Absent) and bridging patterns.
>
> **Artefact under authorship:** this document. No code is touched; no feature is shipped; no existing exclusion is altered. The output is a **per-item justification register** — one scored entry for every PD-2967 exclusion plus one proposed new stub (AP-10) surfaced by PD-2981 WE-04. Discrepancies between framework verdict and PD-2967 verdict are flagged honestly, not buried.

---

## 1. Purpose

### 1.1 What this document is

A **per-item rationale register** applying the PD-2981 rubric to each of the 34 shipped PD-2967 exclusions plus one proposed new entry (AP-10 — support-agent ticket queue, surfaced by PD-2981 WE-04). Each entry records:

- The six D1–D6 rubric scores with a one-line per-dimension justification.
- The override trigger (if any) and the score total.
- The **dominant rejection reason** (the single highest-scoring dimension).
- The verdict under the PD-2981 taxonomy.
- The PD-2969 treatment pair and bridging pattern (if applicable).
- The canonical home (PD-2967 zone and entry ID).
- The *adjacent-what-is-included* note, pulled forward from PD-2967 for quick stakeholder reference.
- A **framework-vs-register** agreement flag: *Agreement* (framework verdict matches PD-2967) or *Discrepancy* (framework verdict diverges from PD-2967, with a proposed resolution).
- **Flags for PD-2979** — any stakeholder-debate points this entry raises.

### 1.2 What this document is NOT

- **Not a new exclusion list.** PD-2967 remains the source of truth for the list itself. This document adds scored justifications on top of the existing list; it does not replace it.
- **Not a roadmap.** No scope change is being proposed unilaterally. Discrepancy resolutions are **recommendations** to PD-2979, not decisions.
- **Not a framework amendment.** PD-2981 v0.1 is applied as-is. Any rubric changes (e.g. adding a *category-doesn’t-map-to-mobile* override) are deferred to PD-2981 v0.2 after PD-2979 ratification.
- **Not an audit of included scope.** PD-2977 owns that pass; this document scores only the exclusion side.
- **Not closed.** v0.1 is the current rationale; stakeholder debate at PD-2979 will produce v0.2 with amendments.

### 1.3 Workflow position

PD-2976 runs a five-step workflow: **criteria → rationale → audit → propagate → validate**. This document is step 2 — *rationale*. It consumes PD-2981 (step 1) and produces a structured input for PD-2977 (step 3 — audit) and PD-2978 (step 4 — propagate).

### 1.4 How to read this document

- **Looking up a specific exclusion.** Jump directly to the entry by ID — §4 covers HS-01..HS-10, §5 covers AP-01..AP-10, §6 covers DT-01..DT-08, §7 covers CDS-01..CDS-04, §8 covers RP-01..RP-03.
- **Scanning for discrepancies.** Read §9 (RF-03 discrepancy-family position paper) and §10 (override-trigger frequency analysis); they concentrate the debate-worthy findings.
- **Preparing for PD-2979.** Read §12 flags-for-stakeholder-validation and §13 handoff — those are the load-bearing items for the ratification forum.
- **Building the PD-2977 audit.** Start at §13 (handoff); the discrepancy-family finding and the override-trigger distribution both feed the audit corpus.

---

## 2. Per-entry schema

Every entry in §4–§8 uses this compact schema. Field ordering is stable so the register can be read linearly or scanned by column.

- **Scores.** Six values D1..D6 with a one-line per-dimension rationale. Each value is 0 / 1 / 2 per PD-2981 §3.
- **Override.** *D1 = 2* or *D2 = 2* if an override fires; *none* otherwise.
- **Total.** Sum of D1..D6 (0–12).
- **Dominant reason.** The single highest-scoring dimension; ties broken in order D1 > D2 > D3 > D4 > D5 > D6 per PD-2981 §4 step 9.
- **Verdict.** One of *Include-full · Include-scoped · Include-bridged · Exclude-v.next-revisit · Exclude-permanent* per PD-2981 §5.
- **Treatment pair.** PD-2969 *Lead / Full / Scoped / Absent* per mobile and web.
- **Bridging.** PD-2969 *instant-sync / hand-off / one-way-up* where applicable; *n/a* otherwise.
- **Canonical home.** PD-2967 zone and entry ID.
- **Adjacent-included.** Pulled forward from PD-2967.
- **Framework-vs-register.** *Agreement* or *Discrepancy* (with recommended resolution).
- **Flags for PD-2979.** *None* or a short list.

Framework citation: every entry is scored under **PD-2981 v0.1**.

---

## 3. Summary tables

### 3.1 Verdict distribution (before discrepancy resolution)

| Verdict | Count | Share |
|---|---|---|
| Exclude-permanent (framework agrees with PD-2967) | 27 | 77.1 % |
| Exclude-permanent via override disagreement (not applicable; no override-triggered items disagree) | 0 | 0.0 % |
| Include-bridged (framework, Exclude per PD-2967 — discrepancy family) | 6 | 17.1 % |
| Include-scoped (framework, Exclude per PD-2967 — category-doesn’t-map cases) | 2 | 5.7 % |
| **Total** | **35** | **100 %** |

*Counts include all 34 PD-2967 entries plus AP-10 (newly proposed).*

### 3.2 Override-trigger frequency

| Trigger | Entries |
|---|---|
| D1 = 2 (regulated action) | HS-01, HS-02, HS-03, HS-05, HS-06, HS-07, HS-08, HS-10, CDS-01, CDS-02, CDS-03, CDS-04 |
| D2 = 2 (pillar / anti-intent conflict) | HS-04, HS-09, AP-01, AP-02, AP-03, AP-04, AP-05, AP-06, AP-07, AP-08, AP-09, AP-10, RP-01, RP-02, RP-03 |
| Both overrides fire | None |
| No override (score-band driven) | DT-01..DT-08 (8 entries) |

**Reading.** All 27 clinical / admin / CDS / research exclusions fire an override; the 8 desktop-replacement entries are the only zone where the score-band mechanic alone determines the verdict. The override mechanism is doing exactly the work it was designed to do — protecting identity and safety against sprint-planning pressure — while the score-band mechanic is exposed where it matters most for stakeholder debate (DT zone).

### 3.3 Dominant rejection reasons

| Dimension | Dominant for |
|---|---|
| D1 (regulatory) | 12 entries (all HS clinical-authoring + all CDS) |
| D2 (pillar) | 15 entries (all AP + HS-04 + HS-09 + all RP) |
| D4 (posture) | 5 entries (DT-01, DT-02, DT-03, DT-07, DT-05 tied with D6) |
| D6 (input density) | 3 entries (DT-04, DT-06, DT-08) |

**Reading.** Identity and safety dominate; posture and input density matter only in the DT zone. This is the pattern PD-2970 would predict — anti-intents do most of the exclusion work; posture-fit is a secondary filter.

### 3.4 Discrepancy-family summary

Six DT entries produce framework verdicts that diverge from PD-2967. Two DT entries (DT-05, DT-08) expose a rubric limitation (*category-doesn’t-map-to-mobile*) that PD-2981 did not anticipate cleanly. §9 is the position paper for PD-2979.

---

## 4. Zone 1 — Hospital system (HS-01..HS-10)

### HS-01 — Clinical-notes authoring

- **Scores.** D1 = 2 (authoring a clinical note of record is a regulated action with medico-legal implications) · D2 = 2 (hospital-system anti-intent, PD-2970 §4.1) · D3 = 2 (clinician audience) · D4 = 1 · D5 = 2 (long focused session) · D6 = 2 (structured multi-field authoring).
- **Override.** D1 = 2 (D2 = 2 also fires).
- **Total.** 11/12.
- **Dominant reason.** D1 — regulated clinical-record authoring.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent. **Bridging:** n/a.
- **Canonical home.** PD-2967 HS-01.
- **Adjacent-included.** User-side import of clinician-authored notes (PI-S2); user-authored personal annotations.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-02 — Order entry (laboratory / imaging / consult)

- **Scores.** D1 = 2 (placing a clinical order is a regulated action under licensure) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (clinician audience) · D4 = 1 · D5 = 1 · D6 = 2.
- **Override.** D1 = 2.
- **Total.** 10/12.
- **Dominant reason.** D1 — regulated clinical order.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-02.
- **Adjacent-included.** Records-request flow (PI-P1); user-driven share to provider (PI-P3).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-03 — Prescription writing / e-prescribing

- **Scores.** D1 = 2 (prescribing is a regulated action, controlled-substance framing in many jurisdictions) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (clinician audience) · D4 = 1 · D5 = 1 · D6 = 1.
- **Override.** D1 = 2.
- **Total.** 9/12.
- **Dominant reason.** D1 — prescribing is regulated.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-03.
- **Adjacent-included.** Medications display (VC-P1); prescription-history request (PI-P1); share-to-new-provider (PI-P3).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-04 — Charge capture and clinical billing

- **Scores.** D1 = 1 (billing codes brush regulated coding schemas but do not initiate clinical action) · D2 = 2 (admin-portal anti-intent; revenue-cycle is organisation-inside work) · D3 = 2 (billing / coder audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-04.
- **Adjacent-included.** User-side capture of billing statements (EOB PDFs, itemised receipts) as stored records.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-05 — Clinical-decision-support alerts

- **Scores.** D1 = 2 (CDS alerts are regulated as clinical-advice surfaces in many jurisdictions) · D2 = 2 (hospital-system / CDS anti-intent) · D3 = 1 (delivered to user but authored by clinical logic) · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** D1 = 2.
- **Total.** 5/12 (overridden).
- **Dominant reason.** D1 — regulated CDS surface.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-05.
- **Adjacent-included.** Side-by-side display of user-recorded allergies and current medications (VC-P1) — the app presents; it does not warn.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** Total-vs-override asymmetry noted — this entry would score low on score-bands alone (5/12 Include-scoped) but the D1 override correctly catches it. Illustrates the load-bearing role of the override mechanism.

### HS-06 — Radiology-reading workstation

- **Scores.** D1 = 2 (diagnostic-device regulatory pathway) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (radiologist audience) · D4 = 2 (requires calibrated display, precision hover / zoom) · D5 = 2 · D6 = 2.
- **Override.** D1 = 2.
- **Total.** 12/12 (maximum).
- **Dominant reason.** D1 — diagnostic-device regulation.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-06.
- **Adjacent-included.** Patient-review-grade DICOM display as a later capability; record storage and metadata labelling are in scope.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-07 — Imaging measurement and annotation tools (clinical)

- **Scores.** D1 = 2 (measurements are diagnostic data with regulatory weight) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (clinician audience) · D4 = 2 · D5 = 1 · D6 = 1.
- **Override.** D1 = 2.
- **Total.** 10/12.
- **Dominant reason.** D1 — diagnostic measurements.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-07.
- **Adjacent-included.** User-level labels (metadata) on imaging records.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-08 — Pathology slide annotation (clinical)

- **Scores.** D1 = 2 (pathology reading is a clinical diagnostic act) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (pathologist audience) · D4 = 2 (whole-slide imaging requires precision) · D5 = 2 · D6 = 2.
- **Override.** D1 = 2.
- **Total.** 12/12 (maximum).
- **Dominant reason.** D1 — diagnostic pathology.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-08.
- **Adjacent-included.** Capture and patient-comprehension display of pathology reports.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-09 — Inpatient census, bed management, ADT workflow

- **Scores.** D1 = 1 (ADT workflows brush regulated surfaces but do not initiate clinical action) · D2 = 2 (clinic operations, admin-portal anti-intent) · D3 = 2 (clinic ops audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — clinic operations.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-09.
- **Adjacent-included.** User-side capture of discharge summaries (PI-P2, VC-S1).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### HS-10 — Code-status / advance-directive clinical authoring

- **Scores.** D1 = 2 (legally actionable clinical authoring; jurisdictional governance) · D2 = 2 (hospital-system anti-intent) · D3 = 2 (clinician audience) · D4 = 1 · D5 = 1 · D6 = 1.
- **Override.** D1 = 2.
- **Total.** 9/12.
- **Dominant reason.** D1 — legally actionable clinical order.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 HS-10.
- **Adjacent-included.** User-side capture of signed advance directive as a stored reference (VC-S1).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

---

## 5. Zone 2 — Admin portal (AP-01..AP-10)

### AP-01 — Billing workflows and revenue-cycle management

- **Scores.** D1 = 0 · D2 = 2 (admin-portal anti-intent; revenue-cycle is organisation-inside work) · D3 = 2 (billing ops audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 10/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-01.
- **Adjacent-included.** User-side capture of billing statements and EOBs as stored records.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-02 — Insurance-claim submission and routing

- **Scores.** D1 = 1 (claims brush payer-adjudication regulation) · D2 = 2 (admin-portal anti-intent) · D3 = 2 (payer / biller audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-02.
- **Adjacent-included.** Attach provider receipts to records; user-driven record share (PI-P3 pattern).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-03 — Insurance-eligibility verification

- **Scores.** D1 = 1 · D2 = 2 (admin-portal anti-intent; provider-front-desk operational tool) · D3 = 2 (front-desk audience) · D4 = 1 · D5 = 0 · D6 = 1.
- **Override.** D2 = 2.
- **Total.** 7/12 (overridden).
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-03.
- **Adjacent-included.** User-side storage of insurance card (photo or digital) as a captured reference.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-04 — Population-health analytics and cohort views

- **Scores.** D1 = 0 · D2 = 2 (admin-portal + research-analytics anti-intents; user-as-subject kernel conflict) · D3 = 2 (population-health audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 10/12.
- **Dominant reason.** D2 — admin-portal / research anti-intents.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-04.
- **Adjacent-included.** Single-user longitudinal views (CO-S2 chronic-condition thread) — axis is time, not cohort.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-05 — Staff scheduling and provider rostering

- **Scores.** D1 = 0 · D2 = 2 (clinic-operations; admin-portal anti-intent) · D3 = 2 (clinic admin audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 10/12.
- **Dominant reason.** D2 — clinic-operations.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-05.
- **Adjacent-included.** User-side view and capture of their own appointments (clinic invite; user-created calendar entry).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None. *Appointment-booking* as a clinic-workflow is flagged in PD-2967 AP-05 adjacent note as out-of-scope at mobile-first identity; PD-2981 WE-07 scored *user-side appointment booking* as Include-scoped (total 4). Different features, no contradiction.

### AP-06 — Compliance reporting and regulator-bound exports

- **Scores.** D1 = 1 · D2 = 2 (admin-portal anti-intent; regulator-bound exports are organisational-purpose) · D3 = 2 (compliance-officer audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-06.
- **Adjacent-included.** User-readable audit ledger (PD-2970 §5.4 Trust pillar) — user-facing trust surface, not organisational compliance report.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None. Illustrates the same-area-split pattern — AP-06 excludes the regulator-bound export while the adjacent user-readable audit ledger is Include-full.

### AP-07 — Organisation-level role-based access control

- **Scores.** D1 = 1 (RBAC touches regulated surfaces indirectly; licensure scope etc.) · D2 = 2 (admin-portal anti-intent; organisational hierarchy) · D3 = 2 (org-admin audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-07.
- **Adjacent-included.** Share-scope selector (PI-P3); trusted-contact recovery pathway (CO-P1). Permission primitives are user-to-individual, not seat management.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-08 — Audit-log export for external regulators

- **Scores.** D1 = 1 · D2 = 2 (admin-portal anti-intent; organisation-to-regulator flow) · D3 = 2 (compliance officer / regulator audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-08.
- **Adjacent-included.** User-side view and download of personal audit ledger (for personal review, not regulator submission).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-09 — Cohort-building for research

- **Scores.** D1 = 1 (research has IRB / consent regulation) · D2 = 2 (admin-portal + research anti-intents; user-as-subject kernel conflict) · D3 = 2 (researcher audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin-portal / research anti-intents.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 AP-09.
- **Adjacent-included.** None directly adjacent.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### AP-10 — Support-agent ticket queue and SLA dashboards *(proposed new entry, surfaced by PD-2981 WE-04)*

- **Scores.** D1 = 0 · D2 = 2 (admin-portal anti-intent; agent-side workflow) · D3 = 2 (support-agent audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 10/12.
- **Dominant reason.** D2 — admin-portal anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** *Proposed* PD-2967 AP-10 (for PD-2978 to fold in).
- **Adjacent-included.** End-user side of support — *contact support* button, *open a ticket* form, *view my ticket history* — is Include-scoped on mobile (user-facing; D2 = 0, D3 = 0, D4 = 0, D5 = 0, D6 = 1 → total 1, Include-full).
- **Framework-vs-register.** New entry; not previously in PD-2967.
- **Flags for PD-2979.** **New entry** — requires stakeholder acceptance of the AP-10 label and adjacent-included split. Customer-Support Lead (added as mandatory signer at PD-2972) should own ratification. Question 9 in PD-2981 §10.2 (*is WE-04 genuinely permanent-exclude, or is there a light-agent-view that could be Include-scoped?*) is the primary debate axis.

---

## 6. Zone 3 — Heavy desktop replacement (DT-01..DT-08)

*The DT zone is where framework and register diverge. Six of the eight entries produce Include-bridged verdicts from the rubric while PD-2967 codes them as Exclude. §9 is the position paper on the discrepancy family.*

### DT-01 — 10-column data tables

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; mobile-native alternative exists in card-stack) · D3 = 0 · D4 = 2 (desk-posture required) · D5 = 1 · D6 = 2 (high input / viewport density).
- **Override.** None.
- **Total.** 6/12.
- **Dominant reason.** D4 — desk-posture required; D6 — input-density high (tied; D4 takes precedence per tie-break).
- **Verdict (framework).** Include-bridged. Mobile treatment = *Absent* for the table itself but *Full* for the underlying records surfaced as a card-stack; web treatment = *Lead*. Bridging = *instant-sync* (same data, two renderings).
- **Canonical home.** PD-2967 DT-01.
- **Adjacent-included.** Card-stack views; per-item detail pages; Recent Activity panel pattern (PD-915).
- **Framework-vs-register.** **Discrepancy (RF-03 family).** PD-2967 codes DT-01 as Exclude; framework surfaces that the *data need* can be served mobile-natively via card-stack, so mobile should be Include-bridged with the table chrome absent. This is not a new-scope proposal — the card-stack pattern is already shipped — but PD-2967 wording suggests the table feature is hard-excluded, not that the data-need is re-shaped. **Recommended resolution.** Soften PD-2967 DT-01 to: *the 10-column table chrome is Absent on mobile; the underlying records are served Include-full via card-stack per PD-2969 BRW-02 / BRW-03.* The exclusion is of the *chrome pattern*, not the *data need*. PD-2978 to carry the amendment.
- **Flags for PD-2979.** PD-2981 §10.2 Q4 (RF-03 discrepancy resolution) — this is the lead case.

### DT-02 — 20-step forms

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; mobile-native alternative exists in short-form wizards) · D3 = 0 · D4 = 2 (sustained keyboard attention) · D5 = 2 (long focused session) · D6 = 2 (many fields).
- **Override.** None.
- **Total.** 7/12.
- **Dominant reason.** D4 / D5 / D6 all = 2 (tied; D4 takes precedence per tie-break).
- **Verdict (framework).** Include-bridged. Mobile treatment = *Absent* for the 20-step form monolith; *Scoped* for the common-path wizard (≤ 5 steps); web treatment = *Lead* for the full form. Bridging = *hand-off* (mobile starts, web completes enrichment).
- **Canonical home.** PD-2967 DT-02.
- **Adjacent-included.** Short mobile flows (Create Profile wizard; ~5 steps); PD-2969 FAM-02 (child-profile setup scoped on mobile, full on web).
- **Framework-vs-register.** **Discrepancy (RF-03 family).** Same pattern as DT-01 — PD-2967 hard-excludes the feature; framework surfaces the re-shaping path. **Recommended resolution.** Soften PD-2967 DT-02 to: *20-step forms as a monolithic pattern are Absent on mobile; the same capability is served via short-wizard + web-hand-off per PD-2969 FAM-02.* PD-2978 to carry the amendment.
- **Flags for PD-2979.** Part of RF-03 family debate.

### DT-03 — 400-row list views

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; mobile-native alternative exists in filtered / paginated lists) · D3 = 0 · D4 = 2 (viewport-hostile) · D5 = 1 · D6 = 1.
- **Override.** None.
- **Total.** 5/12.
- **Dominant reason.** D4 — viewport-hostile.
- **Verdict (framework).** Include-scoped. Mobile treatment = *Scoped* (top-N + search + filter + pagination); web treatment = *Full* (denser list with same affordances). Bridging = *instant-sync*.
- **Canonical home.** PD-2967 DT-03.
- **Adjacent-included.** Recent Activity panel (PD-915; top-4 per stream); PD-2969 BRW-03.
- **Framework-vs-register.** **Discrepancy (RF-03 family).** PD-2967 codes the *unfiltered 400-row list* as Exclude; framework says the list pattern is OK if bounded and filterable. **Recommended resolution.** PD-2967 DT-03 wording already anticipates this (adjacent note says *“Lists with search + filter + reverse-chronological default remain in scope”*). PD-2978 to update the Verdict field to *Include-scoped* rather than *Exclude* to match intent. No scope change; doc-consistency fix.
- **Flags for PD-2979.** Low-stakes terminology alignment.

### DT-04 — Bulk CSV / spreadsheet import and export

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag) · D3 = 1 (mixed — power user vs. single user) · D4 = 2 (drag-drop folder; column-mapping UI) · D5 = 2 (minutes-long session) · D6 = 2 (tabular input).
- **Override.** None.
- **Total.** 8/12.
- **Dominant reason.** D4 / D5 / D6 all = 2 (tie; D4 takes precedence).
- **Verdict (framework).** Include-bridged. Mobile treatment = *Absent* for bulk import / export; *Full* for single-record capture (VC-S1, FO-S3); web treatment = *Lead* for bulk. Bridging = *hand-off* (mobile for incremental capture; web for bulk ingest).
- **Canonical home.** PD-2967 DT-04.
- **Adjacent-included.** Single-record capture (VC-S1, FO-S3); per-record export (PI-P3).
- **Framework-vs-register.** **Discrepancy (RF-03 family).** PD-2967 Exclude is correct *for the bulk feature*; framework says the data-need (move-in migration, large-vault bootstrap) is satisfied by the web-leads + mobile-incremental split. **Recommended resolution.** Soften PD-2967 DT-04 to explicitly state the web/mobile bridging. PD-2978 to carry the amendment.
- **Flags for PD-2979.** Part of RF-03 family debate.

### DT-05 — Power-user keyboard shortcuts and command-palette

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag) · D3 = 0 · D4 = 2 (keyboard-first posture) · D5 = 0 · D6 = 2 (keyboard-dense).
- **Override.** None.
- **Total.** 5/12.
- **Dominant reason.** D4 — keyboard-first posture.
- **Verdict (framework).** Include-scoped.
- **Canonical home.** PD-2967 DT-05.
- **Adjacent-included.** Accessibility keyboard support (screen readers, switch control, bluetooth keyboard for accessibility).
- **Framework-vs-register.** **Discrepancy (rubric-limit case).** PD-2967 codes DT-05 as *not eligible for inclusion at mobile-first identity* because the feature *category* has no mobile analog — there are no mobile keyboards at scale. The framework’s score-band produces Include-scoped, which is wrong on the merits (there is nothing coherent to *scope* — a trimmed command-palette on a 375 px screen is not a feature; it is a bug). **Recommended resolution.** Add a new override in PD-2981 v0.2 — *D7 category-does-not-map*, scored 0 (category maps) or 2 (category presupposes non-mobile input / non-mobile posture with no mobile analog). D7 = 2 would auto-Exclude-permanent independently of the other dimensions. DT-05 and DT-08 would both fire D7 = 2. Until D7 lands, PD-2980 treats DT-05 as Exclude-permanent with a flag.
- **Flags for PD-2979.** Rubric limitation — proposal to add D7 override in PD-2981 v0.2 (PD-2981 §10.2 Q2-adjacent).

### DT-06 — Multi-window / multi-pane layouts

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; tablet master-detail is a mobile-native alternative) · D3 = 0 · D4 = 2 (assumes multi-viewport) · D5 = 1 · D6 = 2.
- **Override.** None.
- **Total.** 6/12.
- **Dominant reason.** D4 — multi-viewport assumption.
- **Verdict (framework).** Include-bridged. Mobile treatment = *Absent* on phone; *Scoped* on tablet landscape (master-detail); web treatment = *Lead* for true multi-window. Bridging = *instant-sync* at the data layer.
- **Canonical home.** PD-2967 DT-06.
- **Adjacent-included.** Tablet master-detail (iPad landscape 1194×834); sheet / modal transitions for inline detail.
- **Framework-vs-register.** **Discrepancy (RF-03 family).** PD-2967 wording already contemplates the tablet exception (escalation = *PD-2966 stakeholder sign-off for any tablet-landscape-specific split-pane proposal*); framework codifies that path as *Include-bridged on tablet*. **Recommended resolution.** Soften PD-2967 DT-06 to match. PD-2978 amendment.
- **Flags for PD-2979.** Part of RF-03 family debate; low-stakes if tablet is not in v1 scope (which it currently is not).

### DT-07 — Complex report builders

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; curated-view alternative exists) · D3 = 1 (mixed — power user vs. personal user) · D4 = 2 (drag-drop + multi-pane preview) · D5 = 2 · D6 = 2.
- **Override.** None.
- **Total.** 8/12.
- **Dominant reason.** D4 / D5 / D6 tied at 2; D4 precedence.
- **Verdict (framework).** Include-bridged. Mobile treatment = *Absent* for builder; *Full* for pre-built / curated views (health basics, personal info, recent activity); web treatment = *Lead* for builder. Bridging = *one-way-up* (web-generated report can be viewed on mobile as an artefact).
- **Canonical home.** PD-2967 DT-07.
- **Adjacent-included.** Curated pre-built views (PD-2975 user-facing features); share-to-export of pre-built views.
- **Framework-vs-register.** **Discrepancy (RF-03 family).** PD-2967 Exclude is correct for the builder; framework codifies the curated-view bridge. **Recommended resolution.** Soften PD-2967 DT-07 to name the bridging. PD-2978 amendment.
- **Flags for PD-2979.** Part of RF-03 family debate.

### DT-08 — Desktop-chrome affordances (hover, right-click, drag-drop between areas)

- **Scores.** D1 = 0 · D2 = 1 (heavy-desk anti-intent drag; touch idioms exist but cover different territory) · D3 = 0 · D4 = 2 (pointer-based input) · D5 = 0 · D6 = 2.
- **Override.** None.
- **Total.** 5/12.
- **Dominant reason.** D4 — pointer-based input.
- **Verdict (framework).** Include-scoped.
- **Canonical home.** PD-2967 DT-08.
- **Adjacent-included.** Long-press (touch equivalent of right-click); sheet-based menus.
- **Framework-vs-register.** **Discrepancy (rubric-limit case).** Same pattern as DT-05 — the feature category presupposes pointer input with no touch analog. Long-press is an *adjacent* idiom, not a scoped version of desktop chrome. Framework’s Include-scoped verdict is wrong on the merits. **Recommended resolution.** Same as DT-05 — PD-2981 v0.2 adds D7 *category-does-not-map* override; DT-08 fires D7 = 2 and exits Exclude-permanent. Until D7 lands, PD-2980 treats DT-08 as Exclude-permanent with a flag.
- **Flags for PD-2979.** Rubric limitation — D7 proposal covers both DT-05 and DT-08.

---

## 7. Zone 4 — Clinical decision support (CDS-01..CDS-04)

### CDS-01 — Automated diagnosis suggestion

- **Scores.** D1 = 2 (suggesting diagnoses = regulated medical-device territory in many jurisdictions) · D2 = 2 (hospital-system / CDS anti-intent) · D3 = 1 · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** D1 = 2.
- **Total.** 5/12 (overridden).
- **Dominant reason.** D1 — regulated diagnostic aid.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 CDS-01.
- **Adjacent-included.** Storage and display of clinician-made diagnoses (captured from visit summaries, referrals, user entries).
- **Framework-vs-register.** Agreement. Illustrates the override role — the feature would score *Include-full* on score-band alone (5/12), which would be unsafe. D1 override correctly catches it.
- **Flags for PD-2979.** None; illustrates override-vs-total asymmetry.

### CDS-02 — Lab-value interpretation (*abnormal*, *critical*)

- **Scores.** D1 = 2 (interpreting lab values with authoritative tone is a regulated clinical read-out) · D2 = 2 (CDS anti-intent) · D3 = 1 · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** D1 = 2.
- **Total.** 5/12 (overridden).
- **Dominant reason.** D1 — regulated lab interpretation.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 CDS-02.
- **Adjacent-included.** Reference-range display from the lab’s own report (faithful display of the source document, not app-authored interpretation).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### CDS-03 — Medication recommendation or dosing guidance

- **Scores.** D1 = 2 (medication recommendation combines prescribing + CDS regulatory framings) · D2 = 2 · D3 = 1 · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** D1 = 2.
- **Total.** 5/12 (overridden).
- **Dominant reason.** D1 — regulated medication recommendation.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 CDS-03.
- **Adjacent-included.** User-recorded medications list with allergies (VC-P1) — display, not recommendation.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### CDS-04 — Symptom-checker and triage guidance

- **Scores.** D1 = 2 (triage tool invokes CDS regulation in many jurisdictions) · D2 = 2 · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 1.
- **Override.** D1 = 2.
- **Total.** 5/12 (overridden).
- **Dominant reason.** D1 — regulated triage surface.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 CDS-04.
- **Adjacent-included.** User-captured symptom event as a free-text timeline note (capture, not triage).
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

---

## 8. Zone 5 — Research and population analytics (RP-01..RP-03)

### RP-01 — Data export for research (identified or de-identified)

- **Scores.** D1 = 1 (IRB / consent / de-identification regulation) · D2 = 2 (research anti-intent; user-as-subject kernel conflict) · D3 = 2 (researcher audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — research anti-intent.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 RP-01.
- **Adjacent-included.** User-driven share to named recipient (PI-P3, FO-S2) — not a research pipeline.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### RP-02 — Public-health surveillance submission

- **Scores.** D1 = 1 · D2 = 2 (research / admin anti-intents; provider-side reporting obligation) · D3 = 2 (public-health-authority audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 11/12.
- **Dominant reason.** D2 — admin / research anti-intents.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 RP-02.
- **Adjacent-included.** User-side storage of immunisation records and user-driven share (e.g. travel visa form) — not surveillance submission.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

### RP-03 — Employer or insurer population dashboards sourced from user data

- **Scores.** D1 = 0 · D2 = 2 (third-party population view violates user-held kernel) · D3 = 2 (employer / insurer audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2.
- **Total.** 10/12.
- **Dominant reason.** D2 — research / admin anti-intents.
- **Verdict.** Exclude-permanent.
- **Treatment pair.** mobile: Absent / web: Absent.
- **Canonical home.** PD-2967 RP-03.
- **Adjacent-included.** None directly adjacent.
- **Framework-vs-register.** Agreement.
- **Flags for PD-2979.** None.

---

## 9. RF-03 discrepancy-family position paper

The DT zone produces a systematic divergence between framework verdict and PD-2967 verdict. This section consolidates the finding and recommends a resolution for PD-2979.

### 9.1 The finding

Six DT entries (DT-01, DT-02, DT-03, DT-04, DT-06, DT-07) score in the 5–8 range under the rubric and produce verdicts of *Include-bridged* or *Include-scoped* — not *Exclude*. PD-2967 codes all of them as Exclude. Two further entries (DT-05, DT-08) expose a rubric limitation: the feature *category* has no coherent mobile analog, and the rubric’s score-band mechanic does not capture that cleanly.

### 9.2 Why the divergence is structural, not a bug

The rubric separates *feature-name* from *data-need*. A 10-column table is a feature-name; *surfacing the underlying record field-by-field* is the data-need. For most DT entries, the feature-name does not ship on mobile but the data-need is served by a mobile-native alternative (card-stack, short wizard, paginated list, curated view). PD-2967 was written before this distinction was formalised, so its *Exclude* verdict applies to the feature-name and implicitly assumes the data-need is served elsewhere. The framework exposes the implicit part.

### 9.3 Why the divergence matters

Three downstream risks if unresolved:

1. **Doc inconsistency.** A reader of PD-2967 who has not read PD-2969 BRW-* entries could conclude that the *data need* is excluded, not just the *feature pattern*. That risks over-exclusion in backlog refinement.
2. **PD-2977 audit ambiguity.** When the audit asks *“does feature X land in DT-01 or not?”*, the answer depends on whether DT-01 is the table chrome or the data-need. The framework’s verdict-explicitness forces the resolution.
3. **Rubric drift.** DT-05 and DT-08 expose a genuine rubric gap (*category-doesn’t-map*). Without an override for this case, future framework users could issue wrong verdicts for similar features.

### 9.4 Recommended resolution for PD-2979

Two linked changes.

1. **PD-2967 amendment (PD-2978 to carry).** Reword DT-01 / DT-02 / DT-04 / DT-06 / DT-07 Verdict wording from *Exclude* to *the feature pattern is Absent on mobile; the underlying data-need is served by [alternative], per [PD-2969 entry]*. DT-03 already anticipates this wording in its adjacent note; update the Verdict field for consistency. No scope change is implied — current shipping behaviour is unchanged.
2. **PD-2981 v0.2 amendment.** Add a seventh dimension, **D7 category-does-not-map-to-mobile**, scored 0 (mobile analog exists) or 2 (category presupposes non-mobile input / posture with no touch-first analog). D7 = 2 becomes an auto-Exclude-permanent override. DT-05 and DT-08 both fire D7 = 2 and exit cleanly. PD-2980 v0.2 would re-score DT-05 and DT-08 under the new rubric.

### 9.5 Stakeholder debate axis

The PD-2979 debate is not *should we re-include these features* — the shipping behaviour is agreed. The debate is *does PD-2967 wording match shipping behaviour accurately enough*. This is a documentation-hygiene discussion, not a scope debate. Severity: medium — unresolved, it causes confusion; resolved, it tightens the docs bundle significantly.

---

## 10. Override-trigger frequency analysis

The override mechanism on D1 and D2 is the framework’s primary anti-bloat protection. This section tests whether it is doing meaningful work.

### 10.1 Override coverage

- **27 of 35 scored entries (77.1 %) fire an override.** The override mechanism is the dominant exclusion driver.
- **12 entries fire D1 = 2 (regulated action).** All HS clinical-authoring entries plus all CDS entries.
- **15 entries fire D2 = 2 (pillar / anti-intent conflict).** All AP entries (including the new AP-10) plus HS-04 (charge capture is admin-portal-leaning) plus HS-09 (clinic ops) plus all RP entries.
- **0 entries fire both overrides.** They have overlapping rationale in practice (HS-05 CDS alert is both regulated and pillar-conflicting) but D1 = 2 is recorded as the dominant dimension for HS and CDS entries; D2 = 2 is dominant for AP and RP.

### 10.2 Load-bearing asymmetry — total-vs-override

Several override-triggered entries score low on the total alone:

- HS-05 CDS alerts: total 5/12 without override.
- CDS-01..CDS-04: all total 5/12 without override.
- AP-03 eligibility verification: total 7/12 without override.

If the framework relied on totals alone, these features would land in Include-scoped or Include-bridged, which would be unsafe (CDS) or identity-bloating (AP-03). The override mechanism is not redundant; it is the primary load-bearing mechanic for identity and safety protection. PD-2979 should not weaken it under pressure to *“let low-total high-pressure features through on a case-by-case basis”*.

### 10.3 DT zone has no overrides by design

The 8 DT entries are the only entries where the score-band alone drives the verdict. This is consistent with the rubric’s design — D2 = 2 would overfire if desktop-replacement drag were elevated to a full identity violation. D2 = 1 correctly records the anti-intent drag without overriding the score-band logic. §9 proposes adding D7 to catch the two category-doesn’t-map cases without re-defining D2.

---

## 11. Adjacent-what-is-included audit — same-area-split cases

Several entries show the *same feature area* split across include and exclude boundaries. This pattern is a source of stakeholder confusion (*“is telemedicine in scope or not?”*) and also a source of scope integrity (*“the user-facing side is included; the organisational side is excluded”*). The audit below concentrates the splits for PD-2979 reference.

| PD-2967 entry | Excluded | Adjacent-included |
|---|---|---|
| HS-01 clinical-notes authoring | Clinician writes structured clinical note | User imports clinician-authored note; user-authored personal annotations |
| HS-02 order entry | Clinician places lab / imaging / consult orders | User requests records; user shares records to new provider |
| HS-03 prescription writing | Clinician writes / renews prescriptions | User tracks own medications (VC-P1); user requests prescription history; user shares medications list |
| HS-04 charge capture | Billing / coder writes charges | User stores own billing statements / EOBs |
| HS-05 CDS alerts | Computed clinical warnings with authoritative tone | Side-by-side display of user-recorded allergies / medications (VC-P1) |
| HS-06 radiology workstation | Diagnostic-grade radiology reading | Patient-review-grade DICOM display (later capability); record storage |
| HS-07 imaging measurement | Clinical measurements on imaging | User-level metadata labels |
| HS-08 pathology slides | Pathologist reads whole-slide imaging | User captures pathology report; user-reads at patient-comprehension level |
| HS-09 inpatient census / ADT | Clinic runs inpatient operations | User captures own discharge summaries (PI-P2, VC-S1) |
| HS-10 code-status authoring | Clinician authors legally actionable directives | User stores signed directive copy as reference (VC-S1) |
| AP-01 billing workflows | Organisation runs revenue cycle | User stores own billing statements / EOBs |
| AP-02 claims submission | Provider / biller submits claims | User attaches receipts to records; user-driven share (PI-P3) |
| AP-03 eligibility verification | Front-desk verifies insurance | User stores insurance card (photo / digital) |
| AP-04 population analytics | Dashboard across users | Single-user longitudinal timeline (CO-S2) |
| AP-05 staff scheduling | Clinic schedules staff / on-call | User views / captures own appointments |
| AP-06 compliance reporting | Organisation exports to regulators | User-readable audit ledger (PD-2970 §5.4 Trust pillar) |
| AP-07 organisational RBAC | Multi-level org roles / seats | User-to-individual share-scope selector (PI-P3); trusted-contact recovery (CO-P1) |
| AP-08 regulator audit export | Organisation-to-regulator audit data | User views / downloads own personal audit ledger |
| AP-09 cohort-building for research | Researcher assembles cohort | None directly adjacent |
| AP-10 (new) support-agent queue | Support-agent manages tickets | End-user *contact support* / *open ticket* / *view my ticket history* (Include-full) |
| DT-01 10-column tables | Desktop table pattern | Card-stack / per-item detail / Recent Activity panel |
| DT-02 20-step forms | Monolithic long form | Short wizard (≤ 5 steps) + web hand-off for enrichment |
| DT-03 400-row lists | Unbounded linear list | Top-N + search + filter + pagination |
| DT-04 bulk CSV | Bulk tabular import / export | Single-record capture (VC-S1, FO-S3); per-record export (PI-P3) |
| DT-05 keyboard shortcuts | Command-palette / keyboard-first flows | Accessibility keyboard support (screen reader, switch control, a11y-bluetooth) |
| DT-06 multi-pane layouts | Phone split-pane | Tablet master-detail (landscape 1194×834); sheet / modal transitions |
| DT-07 report builders | Drag-drop report builder | Curated pre-built views; share-to-export of pre-built views |
| DT-08 desktop chrome (hover / right-click) | Pointer-based idioms | Long-press (touch right-click analog); sheet-based menus |
| CDS-01 diagnosis suggestion | Computed diagnosis from symptoms / records | Storage and display of clinician-made diagnoses |
| CDS-02 lab interpretation | App-authored *abnormal* / *critical* | Lab-provided reference ranges (faithful source display) |
| CDS-03 medication recommendation | App recommends medication | User-recorded medications list (VC-P1); display, not recommendation |
| CDS-04 symptom-checker / triage | Computed triage-level advice | User-captured symptom event as timeline note |
| RP-01 research export | Research pipeline for cohort assembly | User-driven share to named recipient (PI-P3, FO-S2) |
| RP-02 public-health surveillance | Provider-side reporting obligation | User-side storage + user-driven share (e.g. travel visa) |
| RP-03 employer / insurer dashboards | Aggregated third-party view | None directly adjacent |

**Pattern observation.** 32 of 35 entries (91.4 %) have at least one adjacent-included capability. Only 3 entries (AP-09 cohort research, RP-03 third-party dashboards) sit entirely outside the user-facing lane with no adjacent-included surface. This is the shape of the kernel: most *organisational / clinical* exclusions have a user-facing analog that serves the *individual* side of the same data need.

---

## 12. Known limitations + flags for stakeholder validation

### 12.1 Limitations (7)

1. **Scoring is judgment-based, not empirically calibrated.** Each entry has one scorer; a second scorer could produce different scores, particularly in the DT zone where D2 = 1 vs. D2 = 2 is contested.
2. **The rubric v0.1 does not gracefully handle category-doesn’t-map cases.** DT-05 and DT-08 expose the gap; §9 proposes the D7 amendment.
3. **The rationale is current-state only.** It does not consider whether a feature was debated before, or whether past-cycle stakeholder pressure has shifted. PD-2977 audit should add historical context.
4. **Treatment pairs (mobile: Absent / web: Absent) are same-for-all for Exclude-permanent entries.** The table fields are present for completeness but carry little information for HS / CDS / RP entries. They matter for the DT and AP-10 entries.
5. **AP-10 is a proposal, not a ratified entry.** Its inclusion in this register assumes PD-2979 accepts the WE-04 split between agent-side (exclude) and end-user-side (include).
6. **§11 adjacent-included audit is structural; it does not enforce adjacency quality.** A future version should score whether each adjacent-included capability is *actually shipped* or still *planned*. PD-2977 audit is the natural place for that.
7. **Framework version lock-in.** Entries are scored under PD-2981 v0.1. If PD-2979 ratifies D7 or other amendments, this register must be re-scored; the changelog will record the re-score pass.

### 12.2 Flags for PD-2979 (10)

1. **RF-03 discrepancy family — DT-01 / DT-02 / DT-03 / DT-04 / DT-06 / DT-07.** Recommend PD-2967 wording softening per §9.4 step 1. *Doc-hygiene; no shipping behaviour change.*
2. **Rubric D7 proposal — DT-05 / DT-08.** Recommend PD-2981 v0.2 adds D7 *category-doesn’t-map* override. *Framework amendment.*
3. **AP-10 new-entry acceptance.** Recommend PD-2967 folds in AP-10 (support-agent queue) per PD-2981 WE-04. Customer-Support Lead to co-sign.
4. **AP-10 adjacent-included boundary.** Recommend PD-2979 ratifies the *end-user contact-support / open-ticket / view-history* side as Include-full on mobile. Low-stakes but needs explicit call-out.
5. **HS-04 and HS-09 override attribution.** Both score D1 = 1 and D2 = 2; the register attributes the override to D2. Some reviewers may argue D1 is dominant for HS-04 (billing is regulated-coding-adjacent). PD-2979 to confirm attribution convention.
6. **CDS total-vs-override asymmetry.** All four CDS entries would score 5/12 without override and land in Include-scoped — an unsafe band for regulated CDS. PD-2979 to ratify the override mechanism as non-weakenable.
7. **Appointment booking is NOT a PD-2967 entry.** AP-05 adjacent note excludes clinic-side scheduling; PD-2981 WE-07 scored user-side appointment booking as Include-scoped (total 4). Consider adding a new affirmative-side entry in PD-2968 or PD-2975 to close the loop. Not a scope decision — a doc-coverage decision.
8. **DT-03 verdict-field wording mismatch.** PD-2967 adjacent note already allows bounded filtered lists; the Verdict field reads *Exclude*. Recommend PD-2978 aligns the Verdict field to *Include-scoped* for consistency.
9. **Adjacent-included currency audit.** PD-2977 should check whether each §11 adjacent-included capability is shipped or still planned. Gaps become new open questions.
10. **Framework re-score cadence.** If PD-2981 v0.2 lands, PD-2980 must re-score affected entries. Recommend PD-2979 decides the re-score cadence (event-driven vs. quarterly).

---

## 13. Handoff to downstream subtasks

### 13.1 Handoff to PD-2977 — Audit Existing and Planned Features

- **Input.** This register + PD-2981 v0.1 + PD-2968 use-case catalogue + PD-2975 feature map + open backlog tickets tagged `mobile`.
- **Output.** An audit register that scores **every** shipped and planned feature — not only the exclusions — against the rubric. Produces:
  - An *inclusion side* (Include-full / Include-scoped / Include-bridged) for accepted scope; reconciles with PD-2975 feature list.
  - A *new-exclusions side* for features PD-2967 missed. AP-10 is already surfaced; PD-2977 should look for more.
  - A *watch-list* of contested features scoring 5–7 ± 1 for quarterly re-evaluation.
- **Starting points for PD-2977.**
  - Run every PD-2975 feature through the rubric and record verdicts.
  - Cross-check PD-2969 surface inversion table (§11 there) for features that score as Include-bridged here but are not yet bridged in PD-2969.
  - Identify new-exclusions candidates (analogous to AP-10) by scanning recent backlog proposals for D2 = 2 drag.

### 13.2 Handoff to PD-2978 — Update Product Documentation

- **Input.** This register + PD-2977 audit + PD-2981 v0.1.
- **Output.** Coordinated amendments across:
  - **PD-2967.** Reword DT-01 / DT-02 / DT-04 / DT-06 / DT-07 Verdict wording per §9.4 step 1. Add AP-10 (support-agent queue) as a new entry. Align DT-03 Verdict field wording to match its adjacent note.
  - **PD-2969.** Add treatment-pair entries for the DT re-shapings where PD-2980 flags the bridging pattern explicitly (card-stack for DT-01; short-wizard hand-off for DT-02; etc.).
  - **PD-2975.** Confirm the v.next list is consistent with PD-2980 discrepancy findings.
  - **Backlog-ticket template.** Add a framework citation block and an Appendix-B scoring stub for feature-proposal tickets.
  - **Onboarding / new-hire materials.** Cite PD-2981, PD-2980, PD-2967 as the scope-protection bundle.
- **Dependencies.** PD-2978 requires PD-2979 ratification of RF-03 resolution and D7 amendment before final propagation.

### 13.3 Handoff to PD-2979 — Stakeholder Validation

- **Input.** PD-2981 + PD-2980 + PD-2977 + PD-2978 drafts.
- **Priority agenda items for PD-2979.**
  1. §9 RF-03 discrepancy family — recommended resolution (reword, no scope change).
  2. §9.4 step 2 — D7 *category-doesn’t-map* amendment to PD-2981 v0.2.
  3. AP-10 (support-agent queue) acceptance as a new PD-2967 entry.
  4. §12.2 flags — 10-item debate list.
  5. Override-mechanism non-weakening commitment (§10.2).
- **Signer set.** Mirrors PD-2972 (7 mandatory + 3 advisory): product lead, design lead, engineering lead, clinical-ops advisor, compliance advisor, customer-support lead, user-research lead (mandatory); CEO / founder, investor stakeholder, external clinical advisor (advisory).

---

## 14. Changelog

- **v0.1 — 2026-04-19.** Initial rationale register. All 34 PD-2967 entries scored under PD-2981 v0.1 rubric; 1 new entry (AP-10 support-agent queue) proposed. 27 agreement entries, 6 RF-03 discrepancy-family entries (DT-01 / DT-02 / DT-03 / DT-04 / DT-06 / DT-07), 2 rubric-limit entries (DT-05, DT-08). 10 flags raised for PD-2979. Full adjacent-included audit (§11) produced. Override-trigger frequency analysis (§10) and discrepancy position paper (§9) complete.

---

## Appendix A — Per-entry scoring summary (one-line-per-entry)

| ID | D1 | D2 | D3 | D4 | D5 | D6 | Total | Override | Verdict | Agreement |
|---|---|---|---|---|---|---|---|---|---|---|
| HS-01 | 2 | 2 | 2 | 1 | 2 | 2 | 11 | D1 | Exclude-permanent | Agreement |
| HS-02 | 2 | 2 | 2 | 1 | 1 | 2 | 10 | D1 | Exclude-permanent | Agreement |
| HS-03 | 2 | 2 | 2 | 1 | 1 | 1 | 9 | D1 | Exclude-permanent | Agreement |
| HS-04 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| HS-05 | 2 | 2 | 1 | 0 | 0 | 0 | 5 | D1 | Exclude-permanent | Agreement |
| HS-06 | 2 | 2 | 2 | 2 | 2 | 2 | 12 | D1 | Exclude-permanent | Agreement |
| HS-07 | 2 | 2 | 2 | 2 | 1 | 1 | 10 | D1 | Exclude-permanent | Agreement |
| HS-08 | 2 | 2 | 2 | 2 | 2 | 2 | 12 | D1 | Exclude-permanent | Agreement |
| HS-09 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| HS-10 | 2 | 2 | 2 | 1 | 1 | 1 | 9 | D1 | Exclude-permanent | Agreement |
| AP-01 | 0 | 2 | 2 | 2 | 2 | 2 | 10 | D2 | Exclude-permanent | Agreement |
| AP-02 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| AP-03 | 1 | 2 | 2 | 1 | 0 | 1 | 7 | D2 | Exclude-permanent | Agreement |
| AP-04 | 0 | 2 | 2 | 2 | 2 | 2 | 10 | D2 | Exclude-permanent | Agreement |
| AP-05 | 0 | 2 | 2 | 2 | 2 | 2 | 10 | D2 | Exclude-permanent | Agreement |
| AP-06 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| AP-07 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| AP-08 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| AP-09 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| AP-10 *(new)* | 0 | 2 | 2 | 2 | 2 | 2 | 10 | D2 | Exclude-permanent | New entry |
| DT-01 | 0 | 1 | 0 | 2 | 1 | 2 | 6 | none | Include-bridged | **Discrepancy** |
| DT-02 | 0 | 1 | 0 | 2 | 2 | 2 | 7 | none | Include-bridged | **Discrepancy** |
| DT-03 | 0 | 1 | 0 | 2 | 1 | 1 | 5 | none | Include-scoped | **Discrepancy** |
| DT-04 | 0 | 1 | 1 | 2 | 2 | 2 | 8 | none | Include-bridged | **Discrepancy** |
| DT-05 | 0 | 1 | 0 | 2 | 0 | 2 | 5 | none | Include-scoped (rubric-limit) | **Discrepancy (D7)** |
| DT-06 | 0 | 1 | 0 | 2 | 1 | 2 | 6 | none | Include-bridged | **Discrepancy** |
| DT-07 | 0 | 1 | 1 | 2 | 2 | 2 | 8 | none | Include-bridged | **Discrepancy** |
| DT-08 | 0 | 1 | 0 | 2 | 0 | 2 | 5 | none | Include-scoped (rubric-limit) | **Discrepancy (D7)** |
| CDS-01 | 2 | 2 | 1 | 0 | 0 | 0 | 5 | D1 | Exclude-permanent | Agreement |
| CDS-02 | 2 | 2 | 1 | 0 | 0 | 0 | 5 | D1 | Exclude-permanent | Agreement |
| CDS-03 | 2 | 2 | 1 | 0 | 0 | 0 | 5 | D1 | Exclude-permanent | Agreement |
| CDS-04 | 2 | 2 | 0 | 0 | 0 | 1 | 5 | D1 | Exclude-permanent | Agreement |
| RP-01 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| RP-02 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | D2 | Exclude-permanent | Agreement |
| RP-03 | 0 | 2 | 2 | 2 | 2 | 2 | 10 | D2 | Exclude-permanent | Agreement |

**Summary counts.** 27 Agreement · 6 Discrepancy (RF-03 family) · 2 Discrepancy (rubric-limit / D7 family).

---

## Appendix B — Framework citation block for reuse

Every entry in this register was scored under the citation block below. PD-2978 should propagate this block into the backlog-ticket template.

```
Rubric:   PD-2981 v0.1 (Mobile Feature-Exclusion Criteria Framework)
Zones:    PD-2967 v0.1 (Mobile Scope-Exclusion Register)
Identity: PD-2970 v0.1 §3 pillars + §4 anti-intents
Contrast: PD-2969 v0.1 §2 treatment taxonomy + §10 bridging patterns
Schema:   PD-2981 Appendix B (per-feature scoring template)
```

---

*End of document — v0.1, 2026-04-19.*
