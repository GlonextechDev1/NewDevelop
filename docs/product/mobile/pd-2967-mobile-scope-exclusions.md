# PD-2967 — Mobile Scope-Exclusion Register

> **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
> **Subtask:** [PD-2967 — Identify Features Not Included in Mobile Scope](https://glonextech.atlassian.net/browse/PD-2967)
> **Sibling subtasks under PD-2965:**
>
> - [PD-2970 — Draft Mobile Product Positioning Statement](https://glonextech.atlassian.net/browse/PD-2970) (**shipped v0.1** — anchor document, see [`docs/product/mobile/pd-2970-mobile-positioning-statement.md`](./pd-2970-mobile-positioning-statement.md)). §4 of that document names the three anti-intents; this document enumerates the concrete features that fall under each.
> - [PD-2968 — List Primary and Secondary Use Cases for Mobile App](https://glonextech.atlassian.net/browse/PD-2968) (**shipped v0.1** — affirmative surface, see [`docs/product/mobile/pd-2968-mobile-use-cases.md`](./pd-2968-mobile-use-cases.md)). §8 of that document pointed into five zones that this register enumerates.
> - [PD-2969 — Define Key Differentiators Between Mobile and Web Products](https://glonextech.atlassian.net/browse/PD-2969) — consumes this register to build the mobile-vs-web contrast matrix (pending, see forward-link [`docs/product/mobile/pd-2969-mobile-vs-web-differentiators.md`](./pd-2969-mobile-vs-web-differentiators.md)).
> - [PD-2966 — Validate Product Positioning with Stakeholders](https://glonextech.atlassian.net/browse/PD-2966) — circulates this register with PD-2970 / PD-2968 / PD-2969 for stakeholder sign-off (pending, see forward-link [`docs/product/mobile/pd-2966-mobile-positioning-validation.md`](./pd-2966-mobile-positioning-validation.md)).
>
> **Parent AC (verbatim):** *“mobile product identity is clearly differentiated from web.”*
>
> **Parent kernel (verbatim from PD-2965 story description):**
> *“A personal and family health records companion for capture, access, continuity, and trust.”*
>
> The app is **primarily** a personal health vault companion, a family record organizer, a provider interaction surface, and a continuity tool.
> The app is **not primarily** a hospital system, an admin portal, or a heavy desktop replacement.
>
> **Source of truth for exclusion framing:** PD-2970 §4 names the three anti-intents with forward-links into this document for feature-level enumeration. PD-2968 §8 adds two zones derived from the anti-intents (clinical-decision-support / diagnostic interpretation; research / population analytics / public-health feeds) that are worth their own register sections for medico-legal and governance clarity. This document is the second of the three **expand** artefacts in the PD-2965 *distill → expand → contrast → validate* workflow (PD-2970 §1) — paired with PD-2968 as the negative-space complement to the affirmative surface.
>
> **Artefact under authorship:** this document. No code is touched; no configuration is changed; no feature is shipped. The output is **stakeholder-grade source text** that engineering, product, design, and clinical can cite when a proposed feature needs to be tested against scope, when a backlog item needs to be challenged, or when a stakeholder asks *“why are we not shipping X?”*.

---

## 1. Purpose

### 1.1 What this document is

A **scope-exclusion register** — a structured enumeration of the named features and capability clusters that the mobile product deliberately does not ship at the mobile-first identity level. Each entry carries:

- A stable identifier (e.g. `HS-01`, `AP-03`) that engineering can cite in backlog refinements, design reviews, and architecture decisions.
- A short, honest description of the excluded feature.
- The rationale for exclusion, grounded in PD-2970 §4 anti-intents and PD-2968 §8 non–use-case pointers.
- An **adjacent-what-is-included** note that names nearby features that **are** in scope, to prevent over-exclusion during review.
- An escalation path naming who owns the decision if a stakeholder proposes including the feature.

### 1.2 What this document is NOT

- **Not a feature-list of included scope.** Features the mobile app **does** ship are catalogued by PD-2968 (at use-case level) and by downstream backlog epics (at implementation level). This document names only the deliberate exclusions.
- **Not a competitive comparison.** The document does not name competitors or their feature sets. Exclusion rationales cite PD-2970 anti-intents, not *“because competitor X has it and we do not”*.
- **Not a roadmap or phasing document.** Exclusions are **structural** — they reflect product identity, not launch phasing. A feature flagged excluded here is excluded at the identity level; it may still be added later if a future epic changes the identity contract (see §8 Escalation).
- **Not a permanent ban list.** The v0.1 register is the current scope contract. PD-2966 stakeholder review may tighten or loosen individual entries; §8 names the path.
- **Not a mobile-vs-web contrast.** Some excluded features on mobile are explicitly included on the web product (e.g. heavy data tables, admin workflows). This document does not split mobile vs. web per feature — that is PD-2969’s job. This document only names what mobile does not do.

### 1.3 Workflow position

Per PD-2970 §1 and PD-2968 §1.3, PD-2965 runs a four-step workflow: **distill** (PD-2970), **expand** (PD-2968 affirmative + PD-2967 negative + PD-2969 contrast), **contrast** (folded into PD-2969), **validate** (PD-2966). This document is the **negative-space** expansion — the companion artefact to PD-2968.

### 1.4 Audience

Primary: product managers scoping backlog items and challenging over-reach; design leads filtering proposed flows; engineering leads making architecture decisions (do we need a full data-grid component? a report builder? a permission model for organisational roles?); clinical advisors verifying that the exclusions are medico-legally coherent.

Secondary: stakeholder reviewers in the PD-2966 validation round; new hires onboarding; investors / partners asking *“what is NOT in this product?”*.

### 1.5 How to read this document

Every entry in §3–§6 uses the schema in §2. When you find an entry, ask three questions in order:

1. Does this entry capture the feature you were wondering about? If yes, read the rationale.
2. Does the adjacent-what-is-included note clarify a nearby feature you may be conflating with the excluded one? (This is often the source of confusion — the user-readable audit ledger is **in** scope; the organisational compliance report is **out** of scope.)
3. If you want to propose including an excluded feature, follow the escalation path in §8.

---

## 2. Exclusion-entry schema

Every exclusion entry in §3–§6 uses the same 7-field schema:

- **ID.** Zone prefix + running index (e.g. `HS-01`, `AP-03`, `DT-05`, `CDS-02`, `RP-01`).
- **Name.** A noun phrase naming the excluded feature, readable as a table-of-contents entry.
- **Zone.** One of *Hospital system* / *Admin portal* / *Heavy desktop replacement* / *Clinical decision support* / *Research and population analytics*.
- **Short description.** One or two sentences describing what the feature would do if it existed in the mobile product.
- **Why excluded.** The rationale, citing the relevant PD-2970 §4 anti-intent and / or PD-2968 §8 pointer. One sentence if the rationale is obvious; two or three if it is subtle.
- **Adjacent what IS included.** A contrasting note naming a nearby feature that **is** inside mobile scope — prevents a stakeholder reading the entry and concluding *“therefore the whole area is off limits”*. If no adjacent included feature exists, this field says *“None directly adjacent.”*.
- **Escalation path.** Who owns the decision if a stakeholder wants to include the feature. Values: *PD-2966 stakeholder sign-off*, *new epic proposal citing kernel fidelity*, or *not eligible for inclusion at mobile-first identity* (for the structural exclusions that would violate the kernel).

---

## 3. Zone 1 — Not primarily a hospital system

**Anti-intent source (PD-2970 §4.1, verbatim):** *“The mobile app is not an EHR, an EMR, a hospital information system, a clinical-workflow tool, a charting tool, a prescribing tool, a clinical-decision-support system, or a radiology-reading workstation. Those tools belong to the clinic … The mobile app is the patient’s side of the interaction — records belong to the person, not the institution.”*

PD-2968 §8 pointer: *“Clinician-side workflows — writing clinical notes, placing lab / imaging orders, prescribing, e-signing consents as a clinician, reviewing a chart in provider role.”*

### HS-01 — Clinical-notes authoring

- **ID.** `HS-01`
- **Name.** Authoring structured clinical notes (SOAP notes, progress notes, consultation letters) as a clinician.
- **Zone.** Hospital system.
- **Short description.** A clinician-facing editor for composing, signing, and filing a structured clinical note against a patient encounter.
- **Why excluded.** Clinical-notes authoring is a clinician workflow owned by the provider’s EHR; the mobile app serves the user as the record-subject, not the clinician-as-author. Authoring here would create a duplicate source of clinical truth and introduce medico-legal ambiguity about the note of record.
- **Adjacent what IS included.** Users may **import** a clinician-authored note (e.g. a visit summary emailed by the clinic) into their vault as a captured record (see PD-2968 PI-S2); users may add **personal notes** to their own profile (e.g. *“allergic reaction felt itchy”*) as user-authored, user-labelled annotations — these are not clinical records.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-02 — Order entry (laboratory / imaging / consult)

- **ID.** `HS-02`
- **Name.** Placing clinical orders (lab panels, imaging studies, consultation referrals) from the app.
- **Zone.** Hospital system.
- **Short description.** A clinician-facing ordering surface that writes orders into a clinic’s order-entry system or equivalent integration.
- **Why excluded.** Order entry is a clinician workflow with licensure, credentialing, and medico-legal implications. The mobile app user is the record-subject; they may request records and share records but they do not place clinical orders.
- **Adjacent what IS included.** Users may **request records** from a provider (PI-P1) — this is a records request, not a clinical order. Users may also **share** existing records with a new provider (PI-P3) so that the provider can decide what to order.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-03 — Prescription writing / e-prescribing

- **ID.** `HS-03`
- **Name.** Writing or renewing prescriptions from the app.
- **Zone.** Hospital system.
- **Short description.** A clinician-facing prescribing surface that issues or renews a prescription to a pharmacy.
- **Why excluded.** Prescribing is a clinician workflow under medico-legal, licensure, and controlled-substance regulatory framing. The app is the user’s record companion, not a prescribing tool.
- **Adjacent what IS included.** Users track their **current medications** as part of the vault (VC-P1); users may request a prescription-history record from a previous provider (PI-P1); users may share a medications list with a new provider so that provider can prescribe.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-04 — Charge capture and clinical billing

- **ID.** `HS-04`
- **Name.** Capturing charges, coding encounters for billing, generating claim-ready encounter summaries.
- **Zone.** Hospital system.
- **Short description.** A billing-facing surface used by clinicians or coders to attribute procedure codes, diagnosis codes, and charges to a patient encounter.
- **Why excluded.** Charge capture serves the clinic’s revenue cycle; the app serves the user. The workflow has no user-facing primitive on mobile — users do not code their own encounters.
- **Adjacent what IS included.** Users may view and **store** billing statements they receive from a provider (e.g. an emailed explanation-of-benefits PDF) as captured documents. Interpretation, dispute management, or coding analysis is not provided.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-05 — Clinical-decision-support alerts

- **ID.** `HS-05`
- **Name.** Real-time clinical-decision-support alerts (drug-drug interaction warnings, dose-range checks, allergy-based contraindication alerts) presented with authoritative tone.
- **Zone.** Hospital system.
- **Short description.** A computed, real-time surface that reads the user’s medications / allergies / conditions and surfaces clinical warnings (e.g. *“X interacts with Y”*) with wording that a reader might interpret as clinical advice.
- **Why excluded.** Clinical-decision-support is a clinician-workflow surface with regulatory implications in many jurisdictions. Surfacing computed clinical warnings with authoritative tone to a lay user risks the app being read as *giving medical advice*. PD-2970 §4.1 names clinical-decision-support explicitly as a hospital-system feature; §6.1 of this document keeps it as its own sub-zone for stakeholder clarity.
- **Adjacent what IS included.** Users may see their **own recorded** allergies and current medications side-by-side (VC-P1). The app presents the records; it does not compute clinical warnings against them.
- **Escalation path.** *New epic proposal citing kernel fidelity* — any future work would require a separate product-identity decision, a medical-device / regulatory pathway review, and an explicit stakeholder sign-off.

### HS-06 — Radiology-reading workstation

- **ID.** `HS-06`
- **Name.** A DICOM-grade radiology-reading workstation for diagnostic interpretation (window / level controls, multi-planar reconstruction, measurement tooling, comparison views for diagnosis).
- **Zone.** Hospital system.
- **Short description.** A clinician-facing imaging surface used to **read** and **report** imaging studies for clinical diagnosis.
- **Why excluded.** Radiology reading requires calibrated displays, clinician workflow context, and regulatory clearance as a diagnostic device in many jurisdictions. The mobile device is not a radiology reading workstation.
- **Adjacent what IS included.** Users may **store and view** their own imaging records (a DICOM viewer suitable for patient review of their own scan is in scope as a later capability; it is not a diagnostic-grade reader). The app is a records companion, not a diagnostic device.
- **Escalation path.** *New epic proposal citing kernel fidelity.*

### HS-07 — Imaging measurement and annotation tools (clinical)

- **ID.** `HS-07`
- **Name.** Clinical-grade measurement (mm, mL, HU) and annotation tools on imaging — the measurement outputs of which might be read as diagnostic data.
- **Zone.** Hospital system.
- **Short description.** Ruler, ROI, region-of-interest density-measurement, and annotation tools intended for clinical report.
- **Why excluded.** Measurements on imaging are clinical data with diagnostic weight; producing them in the app would cross the patient-companion / diagnostic-device line. HS-06 explains the broader rationale.
- **Adjacent what IS included.** User-level **labels** on an imaging record (e.g. *“chest CT — December 2024, Dr Lee”*) are metadata, not measurements — those remain in scope.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-08 — Pathology slide annotation (clinical)

- **ID.** `HS-08`
- **Name.** Digital-pathology slide review and annotation at clinical grade (whole-slide imaging, annotation for clinical report).
- **Zone.** Hospital system.
- **Short description.** A pathologist-facing surface used to review digital slides and annotate findings for a pathology report.
- **Why excluded.** Same rationale as HS-06 — pathology reading is a clinician diagnostic workflow; the mobile app is not a clinical diagnostic surface.
- **Adjacent what IS included.** Users may **receive and store** a pathology report as a captured record; they may **read** it at a patient-comprehension level.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-09 — Inpatient census, bed management, and admission-discharge-transfer workflow

- **ID.** `HS-09`
- **Name.** Inpatient bed-board, census views, ADT workflows.
- **Zone.** Hospital system.
- **Short description.** Clinic-facing operational surfaces for managing admitted patients, beds, and discharges.
- **Why excluded.** These are clinic operational workflows; the app user does not run a hospital.
- **Adjacent what IS included.** Users may **capture and store** their own discharge summaries after an admission (an inbound record via PI-P2 or a user-side upload via VC-S1).
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-10 — Code-status / advance-directive clinical authoring

- **ID.** `HS-10`
- **Name.** Clinician-authored code-status orders, POLST / MOLST forms, advance-directive clinical instructions that are legally actionable by a care team.
- **Zone.** Hospital system.
- **Short description.** A clinician workflow for filing legally actionable orders about resuscitation status and end-of-life preferences.
- **Why excluded.** These forms are jurisdictionally governed legal instruments; they live in the clinical system of record. The mobile app may **store a copy** of the user’s signed directive but does not author the legally operative document.
- **Adjacent what IS included.** Users may **capture and store** a copy of their own signed advance directive or POLST as a record (VC-S1). The stored copy is a reference; the legally operative document lives in the clinical system of record.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

---

## 4. Zone 2 — Not primarily an admin portal

**Anti-intent source (PD-2970 §4.2, verbatim):** *“The mobile app is not a back-office dashboard, a billing-management console, an insurance-claim-routing tool, a population-health analytics platform, a staff-scheduling system, or a compliance-reporting surface. Those tools serve the organisation — hospitals, clinics, insurers, employers, public-health authorities. The mobile app serves the individual and their family; its nouns are ‘my records’ and ‘my child’s records’, not ‘the cohort’ or ‘the panel’.”*

PD-2968 §8 pointer: *“Back-office administration — billing workflows, claims submission, insurance-eligibility checks, staff scheduling, population-health analytics, compliance reporting.”*

### AP-01 — Billing workflows and revenue-cycle management

- **ID.** `AP-01`
- **Name.** Billing queues, accounts-receivable management, revenue-cycle analytics.
- **Zone.** Admin portal.
- **Short description.** Organisation-facing surfaces for running billing operations across a patient population.
- **Why excluded.** Billing operations serve the organisation; the user is not the billing office.
- **Adjacent what IS included.** Users may view and **store** their own billing statements and explanation-of-benefits documents as captured records. The app does not manage receivables.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-02 — Insurance-claim submission and routing

- **ID.** `AP-02`
- **Name.** Submitting or routing insurance claims through the app.
- **Zone.** Admin portal.
- **Short description.** A tool that formats and submits an insurance claim (primary / secondary / tertiary payer) on behalf of a provider or a user.
- **Why excluded.** Claims submission is a payer-facing transactional workflow with formatting, payer-specific codes, and legal submission implications. The app serves the user as record-subject and record-keeper, not as a claim clearinghouse.
- **Adjacent what IS included.** Users may **attach** a provider’s itemised receipt to a record for later reference, and may **share** records out to their own insurance as part of the user-driven share flow (PI-P3 pattern) — the target is still *share the records*, not *submit a formatted claim*.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-03 — Insurance-eligibility verification

- **ID.** `AP-03`
- **Name.** Verifying patient insurance eligibility against a payer in real time.
- **Zone.** Admin portal.
- **Short description.** A front-desk-style surface that pings a payer to confirm active coverage for a specified member.
- **Why excluded.** Eligibility verification is a provider-facing front-desk operational tool; the app does not operate the provider’s front desk.
- **Adjacent what IS included.** Users may **store** their own insurance card (photo or digital) as a captured record. The stored card is a reference the user can show; the app does not verify its active status.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-04 — Population-health analytics and cohort views

- **ID.** `AP-04`
- **Name.** Population-level cohort views (e.g. *“all diabetics with A1C > 8 in the last 90 days”*), risk-stratification dashboards, care-gap analytics.
- **Zone.** Admin portal.
- **Short description.** Dashboards and analytics that operate over a population of users, not over a single user’s vault.
- **Why excluded.** The app’s nouns are *“my records”* and *“my child’s records”*, not *“the cohort”*. Population-level analytics is a fundamentally different product whose implementation would violate the user-as-subject kernel.
- **Adjacent what IS included.** The app may show **longitudinal views** of a single user’s own condition (PD-2968 CO-S2 — chronic-condition thread). That is a single-subject timeline, not a cohort.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-05 — Staff scheduling and provider rostering

- **ID.** `AP-05`
- **Name.** Staff shift scheduling, provider on-call rostering, clinic capacity planning.
- **Zone.** Admin portal.
- **Short description.** Operational tools for running a provider organisation’s staffing.
- **Why excluded.** The app user is not a clinic administrator; they do not schedule staff.
- **Adjacent what IS included.** Users may **see and capture** their own upcoming appointment (an invite emailed by the clinic; a calendar entry they create for themselves). Appointment-booking as a clinic workflow is not in scope at mobile-first identity.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-06 — Compliance reporting and regulator-bound exports

- **ID.** `AP-06`
- **Name.** Compliance reports (HIPAA audit trails, accreditation reports, payer-facing quality measures) in organisation-level format.
- **Zone.** Admin portal.
- **Short description.** Organisation-facing reports formatted for regulators, auditors, or accreditors.
- **Why excluded.** These reports serve organisations; users are the record-subjects, not the reporting entity.
- **Adjacent what IS included.** Users have a **user-readable audit ledger** (PD-2970 §5.4 Trust pillar) of what was shared, when, with whom — but this is the user’s own audit surface, not an organisation-level report. The distinction is: individual user-facing audit (in scope) vs. organisational compliance report (out of scope).
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-07 — Organisation-level role-based access control

- **ID.** `AP-07`
- **Name.** Organisational RBAC — multi-level user roles (admin, billing, front-desk, nurse, physician, etc.), organisational hierarchy, seat management.
- **Zone.** Admin portal.
- **Short description.** A permission model designed for an organisation with staff in differentiated roles.
- **Why excluded.** The app is individual and family scoped. Permission primitives are user-to-trusted-contact (e.g. share a profile with a grandparent for 48 hours, PD-2968 FO-S2) — they are not organisational role hierarchies.
- **Adjacent what IS included.** The **share-scope selector** (PD-2968 PI-P3) and the **trusted-contact recovery pathway** (PD-2970 §5.3, referenced in PD-2968 CO-P1) use user-to-user permissions. These are trust primitives scoped to individuals, not seat management.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-08 — Audit-log export for external regulators

- **ID.** `AP-08`
- **Name.** Exporting the organisation’s audit logs to an external regulator or auditor.
- **Zone.** Admin portal.
- **Short description.** A surface for pushing audit data into an external review body’s ingestion pipeline.
- **Why excluded.** The app does not run an organisation; there is no organisational audit log to export.
- **Adjacent what IS included.** Users may **view and download** their own personal audit ledger (AP-06 adjacent note) — for personal review, not regulator submission.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-09 — Cohort-building for research

- **ID.** `AP-09`
- **Name.** Building a research cohort (inclusion / exclusion criteria across users, de-identified export for research).
- **Zone.** Admin portal.
- **Short description.** A tool that assembles a research population from the app’s user base, with cohort-building criteria and de-identified data export.
- **Why excluded.** Research cohort assembly violates the user-as-subject kernel and introduces consent / IRB / de-identification governance that is out of scope for a personal-companion product.
- **Adjacent what IS included.** None directly adjacent.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

---

## 5. Zone 3 — Not primarily a heavy desktop replacement

**Anti-intent source (PD-2970 §4.3, verbatim):** *“The mobile app is not a desktop-first application with a mobile ‘companion’ — it is a mobile-first product whose web counterpart is a secondary channel. It does not try to replicate every desktop workflow on a 375px screen; it does not present 10-column tables, 20-step forms, or 400-row lists. Mobile contexts are short, interrupted, one-handed, public, and light-on-keyboard — the product is shaped by those contexts.”*

PD-2968 §8 pointer: *“Heavy desktop data entry — 20-step forms, 10-column grids, 400-row tables, bulk imports, CSV exports, power-user keyboard-centric flows.”*

Note: PD-2969 will contrast mobile and web surface-by-surface; this zone names features that are excluded from **mobile** scope. Some of these features are explicitly **included** on the web product (where a desktop form-factor makes them appropriate). PD-2969 will carry the full split.

### DT-01 — 10-column data tables

- **ID.** `DT-01`
- **Name.** Dense multi-column data tables designed for side-by-side comparison across many attributes (10+ columns).
- **Zone.** Heavy desktop replacement.
- **Short description.** Information-dense tabular views that require horizontal scroll, column pinning, and fine typography to be legible.
- **Why excluded.** 10-column tables are unreadable on a 375px mobile viewport; the mobile surface prefers card stacks, single-column lists, and per-item detail drill-down.
- **Adjacent what IS included.** **Card-stack views** and **per-item detail pages** present the same data in a mobile-native shape (e.g. the Recent Activity panel at PD-915 shows one row per stream with a tap-through, not a 4-column grid). **Web may carry table views** of the same data.
- **Escalation path.** *PD-2966 stakeholder sign-off* if a specific workflow needs a mobile table view — preferred resolution is to reshape the workflow rather than adopt the table.

### DT-02 — 20-step forms

- **ID.** `DT-02`
- **Name.** Long multi-page forms with more than ~8 screens, requiring sustained keyboard-and-mouse attention.
- **Zone.** Heavy desktop replacement.
- **Short description.** Forms with many sequential pages, branching logic, and bulk entry expectations — typically intake packets, admission paperwork, or insurance enrolment forms.
- **Why excluded.** Mobile users in clinic-adjacent contexts (PD-2968 §7.1) have 5–10 attention minutes, not 30. Long forms on mobile produce abandonment, data loss, and frustration.
- **Adjacent what IS included.** **Short mobile flows** (the Create Profile wizard in the existing codebase, mobile onboarding) have ~5 steps and short per-step copy. A form with > 8 steps is either re-shaped (split into separate flows) or routed to the web product.
- **Escalation path.** *PD-2966 stakeholder sign-off* — preferred resolution is to reshape the form.

### DT-03 — 400-row list views

- **ID.** `DT-03`
- **Name.** Single-scroll list views containing hundreds of rows without meaningful virtualisation, search, or filter.
- **Zone.** Heavy desktop replacement.
- **Short description.** Large unfiltered lists that assume a user will scan linearly.
- **Why excluded.** Users on mobile in clinic-adjacent contexts scan top-5 items; unbounded linear lists waste scroll, waste battery, and lose the user.
- **Adjacent what IS included.** **Recent activity panel** (PD-915) shows the top-4 items per stream and routes to a filtered view for more. **Lists with search + filter + reverse-chronological default** remain in scope; unbounded linear lists do not.
- **Escalation path.** *PD-2966 stakeholder sign-off* for any legitimate mobile view that must show many items — expect the resolution to be pagination or search.

### DT-04 — Bulk CSV / spreadsheet import and export

- **ID.** `DT-04`
- **Name.** Bulk import / export via CSV or other tabular format, especially across many records at once.
- **Zone.** Heavy desktop replacement.
- **Short description.** Data-in / data-out at tabular scale — typical for desktop power users transferring between systems.
- **Why excluded.** Mobile is a single-record-at-a-time capture and view channel; bulk CSV on a 375px screen is a UX anti-pattern.
- **Adjacent what IS included.** **Single-record capture** (photo, scan, PDF-import one at a time) is the mobile capture primitive (PD-2968 VC-S1, FO-S3). **Web may offer bulk imports** for onboarding large vaults. Individual-record export (share a single PDF or card) is in scope.
- **Escalation path.** *PD-2966 stakeholder sign-off.*

### DT-05 — Power-user keyboard shortcuts and command-palette

- **ID.** `DT-05`
- **Name.** Fly-through keyboard shortcuts, command-palette-driven navigation (Cmd+K-style), keyboard macro recording.
- **Zone.** Heavy desktop replacement.
- **Short description.** Workflows optimised for keyboard-first power users who want to move between contexts in ≤ 2 keystrokes.
- **Why excluded.** Mobile has no keyboard in most contexts; the power-user-keyboard archetype does not exist on the mobile surface.
- **Adjacent what IS included.** **Accessibility-first keyboard support** (screen readers, switch control, bluetooth keyboard for accessibility) is in scope at the accessibility layer. That is a different concern from command-palette power-user tooling.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity* — the category does not map to mobile.

### DT-06 — Multi-window / multi-pane layouts

- **ID.** `DT-06`
- **Name.** Side-by-side panes, floating windows, detached modals that allow comparing multiple records simultaneously.
- **Zone.** Heavy desktop replacement.
- **Short description.** Layouts that assume the user has multiple viewports available at once.
- **Why excluded.** Phones have one viewport at a time; attempts to split-pane a 375px screen produce two unusable halves.
- **Adjacent what IS included.** **Tablet landscape** (PD-2968 §7 lists iPad landscape 1194×834) may benefit from a master-detail split in future; that is a *tablet layout*, not a general desktop-multi-pane model. **Modal / sheet transitions** for inline detail are in scope.
- **Escalation path.** *PD-2966 stakeholder sign-off* for any tablet-landscape-specific split-pane proposal.

### DT-07 — Complex report builders

- **ID.** `DT-07`
- **Name.** User-driven report builders — select a data source, drag-and-drop columns, apply group-by / pivot, export to PDF or CSV.
- **Zone.** Heavy desktop replacement.
- **Short description.** A surface that lets a user assemble a customised report from a data set.
- **Why excluded.** Report building is a power-desk workflow. Mobile users do not build reports on 375px.
- **Adjacent what IS included.** **Pre-built views** (health basics, personal info, recent activity) are in scope — they are curated, not user-built. **Share-to-export** (tap *Share* → generate a PDF of a pre-built view) is in scope. The line is between curated views (in) and user-built reports (out).
- **Escalation path.** *PD-2966 stakeholder sign-off.*

### DT-08 — Desktop-chrome affordances (hover-only interactions, right-click menus, drag-and-drop between areas)

- **ID.** `DT-08`
- **Name.** Hover-only affordances, right-click context menus, drag-and-drop targets that require cursor precision.
- **Zone.** Heavy desktop replacement.
- **Short description.** Interaction patterns that assume pointer-based input.
- **Why excluded.** Mobile is touch-based; there is no hover, no right-click, and no fine-cursor-precision. Interaction patterns must be tap-and-sheet, not hover-and-context-menu.
- **Adjacent what IS included.** **Long-press** (touch equivalent of right-click) is a valid mobile idiom for secondary actions and remains in scope where appropriate. **Sheet-based menus** replace right-click menus.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity* — the category does not map to mobile.

---

## 6. Additional zones derived from PD-2968 §8

Two zones that are sub-concerns of §3 (*Not a hospital system*) or §4 (*Not an admin portal*) but are worth first-class sections for medico-legal and governance clarity. PD-2968 §8 pointers #4 and #5 requested enumeration here.

### 6.1 Zone 4 — Clinical decision support and diagnostic interpretation

**PD-2968 §8 pointer:** *“Clinical-decision-support and diagnostic interpretation — suggesting diagnoses, interpreting lab values as ‘abnormal / critical’ in a medico-legal sense, recommending medications. The app is a record companion, not a clinical assistant.”*

#### CDS-01 — Automated diagnosis suggestion

- **ID.** `CDS-01`
- **Name.** Suggesting possible diagnoses to the user from their symptoms, history, or records.
- **Zone.** Clinical decision support.
- **Short description.** A computed surface that takes user-entered symptoms or existing records and proposes diagnoses.
- **Why excluded.** Diagnosis-suggestion to a lay user risks being read as medical advice and would likely trigger medical-device regulation in many jurisdictions. PD-2970 §4.1 names clinical decision support as hospital-system territory.
- **Adjacent what IS included.** The app **stores** diagnoses that a clinician has already made (captured from a visit summary, a referral, or a user’s own record entry). The app displays; it does not propose.
- **Escalation path.** *New epic proposal citing kernel fidelity + regulatory review.*

#### CDS-02 — Lab-value interpretation (*“abnormal”*, *“critical”*)

- **ID.** `CDS-02`
- **Name.** Interpreting a lab value as *abnormal*, *critical*, *out of range*, or *trending* with authoritative clinical tone.
- **Zone.** Clinical decision support.
- **Short description.** A surface that takes a stored lab result and labels it in a way that might be read as a clinical interpretation.
- **Why excluded.** Interpreting lab values as *abnormal* / *critical* is a clinical read-out-of-record; the app is a record companion, not a clinical interpreter. The user can see the lab value and the reference range that the lab itself provides; the app does not overlay its own interpretation.
- **Adjacent what IS included.** Users may see the **reference range** provided by the issuing lab on the record itself (the lab’s report shows it); the app presents the record as-is. Display of the lab’s own flag (e.g. the letter *H* the lab printed) is a faithful display of the source document, not an app-authored interpretation.
- **Escalation path.** *New epic proposal citing kernel fidelity + clinical review.*

#### CDS-03 — Medication recommendation or dosing guidance

- **ID.** `CDS-03`
- **Name.** Recommending a medication or a dose to the user, whether prescriptive (*“take X”*) or advisory (*“you may need Y”*).
- **Zone.** Clinical decision support.
- **Short description.** A surface that produces user-facing medication recommendations.
- **Why excluded.** Medication recommendation is a prescriber workflow (HS-03) and a decision-support workflow (HS-05); combining the two in the user-facing app is the explicit anti-intent.
- **Adjacent what IS included.** Users may store their own **medication list** and see it side-by-side with allergies (VC-P1). The app presents existing medications; it does not recommend new ones.
- **Escalation path.** *New epic proposal citing kernel fidelity + regulatory review.*

#### CDS-04 — Symptom-checker and triage guidance

- **ID.** `CDS-04`
- **Name.** A symptom-checker that takes user-entered symptoms and produces triage guidance (*“seek urgent care”*, *“see a GP soon”*, *“self-care is fine”*).
- **Zone.** Clinical decision support.
- **Short description.** A computed triage surface producing acuity-level guidance.
- **Why excluded.** Symptom-checker / triage is a clinical decision-support workflow with regulatory implications. The app is a records companion, not a triage tool.
- **Adjacent what IS included.** Users may **capture a symptom event** as a free-text note on their own timeline (*“headache this morning, 8am”*). The app captures; it does not triage.
- **Escalation path.** *New epic proposal citing kernel fidelity + regulatory review.*

### 6.2 Zone 5 — Research and population analytics and public-health feeds

**PD-2968 §8 pointer:** *“Research / population analytics / public-health feeds — cohort building, data export for research, public-health surveillance submission.”*

#### RP-01 — Data export for research (identified or de-identified)

- **ID.** `RP-01`
- **Name.** Exporting app data — identified or de-identified — into a research pipeline.
- **Zone.** Research and population analytics.
- **Short description.** A pipeline that pushes user records into a research database for cohort assembly or analysis.
- **Why excluded.** Research export requires IRB / ethics oversight, consent primitives, and de-identification governance that is far beyond the companion scope.
- **Adjacent what IS included.** **Individual users** may share their own records with a specific provider or caregiver (PI-P3, FO-S2) under user control. That is a user-driven share to a named recipient, not a research pipeline.
- **Escalation path.** *New epic proposal citing kernel fidelity + IRB / legal review.*

#### RP-02 — Public-health surveillance submission

- **ID.** `RP-02`
- **Name.** Submitting user data into a public-health surveillance feed (communicable-disease reporting, immunisation registry submission from the user side, etc.).
- **Zone.** Research and population analytics.
- **Short description.** A feed that pushes user records into a public-health authority’s ingestion pipeline.
- **Why excluded.** Public-health surveillance submission is a provider-side legal obligation in most jurisdictions, governed by clinic-level reporting workflows, not user-driven submission from a companion app.
- **Adjacent what IS included.** Users may **store** their own immunisation records in the vault and **share** them out on request (e.g. a travel visa form per VC-S2). That is user-driven share to a named recipient, not surveillance submission.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

#### RP-03 — Employer or insurer population dashboards sourced from user data

- **ID.** `RP-03`
- **Name.** Surfaces that let an employer, insurer, or population-health vendor view aggregated user data.
- **Zone.** Research and population analytics.
- **Short description.** Aggregate dashboards sourced from the app’s user base, viewed by third parties.
- **Why excluded.** The app is user-held; third parties do not view aggregated user data by default or by admin grant. Appearing in an employer or insurer dashboard would violate the user-as-subject kernel.
- **Adjacent what IS included.** None directly adjacent.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

---

## 6.3 Additions from the PD-2977 audit (v0.2)

The PD-2977 mobile feature audit surfaced five new exclusions that belong in this register alongside the original 34. All five were surfaced from backlog proposals, partner conversations, or common misreadings of the original register. Plus one exclusion (AP-10) was surfaced by PD-2981 exclusion-rationale work (PD-2980 §6) — support-agent ticket queue.

Total additions in v0.2: **6 new exclusions** bringing the register to **40 entries**. Each uses the same 7-field schema as the original 34. All six are pending PD-2979 stakeholder ratification.

### AP-10 — Support-agent ticket queue (back-office support ops)

- **ID.** `AP-10`
- **Name.** Support-agent ticket queue — the back-office support-operations workflow where support staff triage, claim, and resolve user tickets.
- **Zone.** Admin portal.
- **Short description.** A support-agent console for queue triage, ticket assignment, SLA tracking, and cross-ticket moderation.
- **Why excluded.** Agent-facing support-operations tooling is an admin workflow, not a user workflow. The user-held app is the *user’s half* of the support interaction; the agent-side half lives in the organisation’s support platform.
- **Adjacent what IS included.** End-users may **open a support ticket**, **view their own ticket history**, and **read responses** from support staff — that user-facing half is adjacent-in-scope and recommended for promotion to a P-15 candidate in PD-2974 v0.2 per PD-2977 §9.1.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### HS-11 — Clinician-facing views inside the user-held app

- **ID.** `HS-11`
- **Name.** Clinician-facing views — provider-portal surfaces embedded inside the user-held mobile app, where a clinician signs in and reads or acts on records within the same app binary.
- **Zone.** Hospital system.
- **Short description.** A clinician role inside the user-held app with a different navigation surface, different permissions, and a different workflow framing than the user role.
- **Why excluded.** The user-held app is the user’s half of the interaction. Clinicians consume shared records via their own clinic’s provider portal, not via a role-switch in the user app. Embedding a clinician view inside the user app folds hospital-system surface into the user-identity product — the PD-2970 §4.1 anti-intent.
- **Adjacent what IS included.** The **user’s own share flow** (P-12 PRV-02 / PRV-03) populates the provider’s separate portal with the shared records. The split is *user-half-here* vs. *clinician-half-there*. That is the kernel.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-11 — Moderated care-team group chat

- **ID.** `AP-11`
- **Name.** Moderated group chat — multi-party threaded messaging where a clinic or care-coordination staff member moderates conversations between one user and multiple providers (or one provider and multiple users).
- **Zone.** Admin portal.
- **Short description.** A many-to-many group chat with moderator roles, SLA tracking, and thread-management tooling.
- **Why excluded.** Moderated group-chat is a support / operations workflow that serves the organisation’s communication stack. It is distinct from **bilateral provider messaging** (the Include-scoped user-to-provider reply thread linked to a P-08 request / P-09 response pair, deferred to v1.x).
- **Adjacent what IS included.** **Bilateral provider messaging** as a reply thread linked to a P-08 / P-09 pair is planned for v1.x (PD-2975 §4.2 defer). A user may ask a specific provider a follow-up question; they do not post into a moderated multi-party queue.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### AP-12 — Organisational HIPAA-portability export pipeline

- **ID.** `AP-12`
- **Name.** Organisational portability pipeline — a batch export flow where a receiving organisation ingests many user accounts at once (e.g. a clinic migrates its patient panel into the app; an insurer moves a policy cohort; a health-system consolidation transfers patient records).
- **Zone.** Admin portal.
- **Short description.** A batch admin pipeline for organisation-to-organisation or organisation-to-app bulk user-account transfer.
- **Why excluded.** Organisational portability pipelines are organisation-initiated bulk flows with governance, legal, and data-validation surfaces that sit squarely in the admin-portal zone. Mirrors AP-04 *cohort vs. individual* split.
- **Adjacent what IS included.** **User-driven individual export** — a single user exporting their own records for portability (PI-P3, PD-2968 PI-S1) — is Include-full on mobile and web. The exclusion bites only when the axis is *organisation exports many users*.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### DT-09 — Family-genealogy / genogram tree-editor chrome

- **ID.** `DT-09`
- **Name.** Family-genealogy tree-editor — a visual drag-and-drop canvas where a user builds a multi-generation genogram (family tree) with per-node clinical annotations (genetic conditions, shared diagnoses, lineage).
- **Zone.** Heavy desktop replacement.
- **Short description.** A tree-editor canvas with drag-drop node placement, per-node form inlays, and visual-lineage rendering.
- **Why excluded.** The **tree-editor chrome** (drag-drop canvas, pan / zoom, per-node inline form, multi-node selection) is desk-native; the data surface fails PD-2970 §4.3 on every dimension (long session, high input density, drag-drop posture).
- **Adjacent what IS included.** The **data-need** (*record the user’s family medical history*) is served via a **free-text family-history field** in the profile-detail page (BRW-02) and via **per-relative record capture** under family profiles (P-03). Reading of the RF-03 family per PD-2980 §9: the chrome is Absent on mobile; the underlying data is Include-full.
- **Escalation path.** *PD-2966 stakeholder sign-off* for any tablet-landscape-specific tree-editor proposal.

### AP-13 — Care-coordination workflow (project-management surface)

- **ID.** `AP-13`
- **Name.** Care-coordination workflow — a project-management surface that assigns clinical tasks across care-team members, tracks completion, enforces SLAs, and escalates blockers.
- **Zone.** Admin portal.
- **Short description.** A cross-user care-coordination console with task assignment, status tracking, and workflow enforcement.
- **Why excluded.** Care-coordination-as-project-management is an organisational workflow serving the care team, not the patient. Distinct from **personal reminders** (P-14 notifications for the user’s own care steps) and **family-organiser tasks** (FAM-04 calendar entries for family coordination).
- **Adjacent what IS included.** **Personal reminders** (P-14, user-owned reminders) and **family-organiser tasks** (FAM-04 calendar entries, inside a single user’s family-organiser scope) are Include-full on mobile. The exclusion is of the *cross-user project-management* axis, not the individual-task axis.
- **Escalation path.** *Not eligible for inclusion at mobile-first identity.*

### 6.3.1 RF-03 wording-softening note (DT-01..DT-07, DT-09)

Per PD-2980 §9 RF-03 position paper, the original DT entries read *“feature X is excluded”* when the underlying data-need is served by a mobile-native adjacency. The v0.2 wording-softening applies to the **adjacent-included** field of each affected entry to make the data-availability contract explicit — there is **no shipping behaviour change**.

| ID | Original framing | v0.2 wording emphasis |
|---|---|---|
| DT-01 10-column tables | Excluded on mobile | Data is available via card stacks + per-item detail; **table chrome is Absent** on mobile, data is Include-full. |
| DT-02 20-step forms | Excluded on mobile | Data is captured via short mobile wizards (≤ 5 steps) or routed to web; **long-form chrome is Absent** on mobile, capture is Include-full. |
| DT-03 400-row lists | Excluded on mobile | Data is browseable via top-N + search + filter + pagination; **unbounded list chrome is Absent** on mobile, browse is Include-full. |
| DT-04 bulk CSV import | Excluded on mobile | Data is captureable via single-record capture; **bulk-import chrome is Absent** on mobile, individual capture is Include-full. |
| DT-06 multi-pane layouts | Excluded on mobile | Data is navigable via modal / sheet transitions; **multi-pane chrome is Absent** on mobile, navigation is Include-full. |
| DT-07 report builders | Excluded on mobile | Data is presentable via curated pre-built views + share-to-export; **builder chrome is Absent** on mobile, curated views + share are Include-full. |
| DT-09 family-genealogy editor | (new v0.2 — see above) | Data is captureable via family-history free-text + per-relative records; **tree-editor chrome is Absent** on mobile. |

### 6.3.2 Rubric-limit discrepancy note (DT-05, DT-08)

Per PD-2980 §9 discussion, DT-05 (keyboard shortcuts / command-palette) and DT-08 (hover / right-click / drag-drop-between-areas) are *category-does-not-map-to-mobile* cases. They are correctly excluded but the original exclusion reasoning undersells the structural nature of the mismatch. PD-2981 v0.2 is proposed to add a **D7 category-does-not-map-to-mobile** override dimension that cleanly catches DT-05 and DT-08; PD-2979 ratification pending. No wording change to the PD-2967 entries themselves until PD-2981 v0.2 is ratified.

---

## 7. Deliberately included (adjacent but in-scope)

A common risk in reading a scope-exclusion register is over-exclusion — a stakeholder reads *“no clinical decision support”* and concludes *“therefore no structured lab display at all”*, or reads *“no admin portal”* and concludes *“therefore no audit ledger”*. This section names five capabilities that live near the exclusion boundary but are **in** scope, to prevent over-reading.

### I-01 — User-readable audit ledger (trust-pillar-adjacent to AP-06)

The user has a **personal, user-readable ledger** of what was shared, with whom, when, and whether it is still active (PD-2970 §5.4 Trust pillar; PD-2968 PI-S1). This is the user’s own audit surface, not a compliance report. It is in scope.

### I-02 — Structured display of lab records and reference ranges (display-adjacent to CDS-02)

The app may display a stored lab record with the reference range the lab itself provided — and the lab’s own abnormal flag if the lab printed one. This is faithful display of the source document. It is in scope. What is out of scope is the app authoring its own *“abnormal”* or *“critical”* interpretation.

### I-03 — Medication-list side-by-side display (display-adjacent to HS-05 / CDS-03)

The app may show the user’s current medications and allergies side-by-side, so the user (or a clinician they hand the phone to) can read them together. What is out of scope is the app computing clinical warnings (drug-drug, allergy-contraindication) and surfacing them with authoritative tone.

### I-04 — Share-scope selector and trusted-contact recovery (permissions-adjacent to AP-07)

The share-scope selector (PD-2968 PI-P3) and the trusted-contact recovery pathway (PD-2970 §5.3; PD-2968 CO-P1) are **user-to-user permission primitives** — they are in scope as expressions of the Trust pillar. What is out of scope is an organisational RBAC with multi-seat roles.

### I-05 — User-authored personal notes (notes-adjacent to HS-01)

The user may add free-text personal notes to their own profile or to a record (*“allergic reaction felt itchy”*, *“took this medication for six months then switched”*). These are clearly user-authored, clearly not clinical notes, and are in scope. What is out of scope is the app authoring clinical-grade notes in clinician voice.

### I-06 — Basic PDF / image viewing of received records (viewing-adjacent to HS-06 / HS-07)

The app may view stored PDFs and images of records for **patient-level** comprehension (reading a visit summary, looking at a photo of a paper record). What is out of scope is diagnostic-grade imaging (radiology reading workstation, clinical measurement tools on images).

---

## 8. Escalation contract

If a stakeholder proposes including a feature that appears in §3–§6, the following path applies.

1. **Check the adjacent-what-is-included note.** Often the proposed feature is a miscategorisation — the stakeholder is actually asking for an included adjacent feature. Resolve at §7 first.
2. **If the proposed feature is actually excluded, read the escalation path on the entry.** There are three possible paths:
   - *PD-2966 stakeholder sign-off.* Reserved for **heavy-desktop-zone** entries where the exclusion is structural-mobile-specific and could be revisited in the web product or at a later mobile-design round. PD-2966 is the venue.
   - *New epic proposal citing kernel fidelity.* Reserved for entries where inclusion would require re-deriving the product identity at the PD-2970 level. A new epic must demonstrate kernel compatibility (*“this does not turn the app into a hospital system because …”*) and must secure the sign-off of product, design, and clinical before it reaches implementation.
   - *Not eligible for inclusion at mobile-first identity.* Reserved for entries that would fundamentally violate the kernel (e.g. AP-04 population analytics, AP-09 research cohort, RP-01 research export). These require a rewrite of PD-2970 itself — a very high bar.
3. **Document the outcome in this register.** If an exclusion is amended, reversed, or re-affirmed, the §12 changelog records the decision with the date and the approving venue.

---

## 9. Acceptance alignment

### 9.1 Contribution to parent AC

PD-2965 AC: *“mobile product identity is clearly differentiated from web.”*

This document contributes:

1. **The negative-space surface** — 34 named exclusions across 5 zones, each with identifier, description, rationale, adjacent-included note, and escalation path.
2. **The anti-intent feature-level expansion** — every PD-2970 §4 anti-intent receives ≥ 8 named features (Zone 1 = 10; Zone 2 = 9; Zone 3 = 8; Zone 4 = 4; Zone 5 = 3). PD-2966 stakeholders can walk the list and challenge each item.
3. **The adjacent-what-is-included protection** — §7 prevents stakeholders from reading this register as a blanket ban on nearby capabilities. The in-scope / out-of-scope line is drawn feature by feature.
4. **The escalation contract (§8)** — gives stakeholders a path to propose inclusion without ambiguity.

Coupled with PD-2968 (affirmative surface) and the pending PD-2969 (mobile-vs-web contrast), the parent AC closes at PD-2966 stakeholder sign-off.

### 9.2 Self-acceptance gate

1. Every entry uses the 7-field schema (§2). ✓
2. Every entry has a zone from the 5-zone taxonomy. ✓
3. Every entry cites a PD-2970 §4 anti-intent or a PD-2968 §8 pointer as its rationale source. ✓
4. Every entry has an adjacent-what-is-included note (or *“None directly adjacent.”* if truly none). ✓
5. Every entry has an escalation-path value from the 3-value enumeration. ✓
6. Every PD-2970 §4 anti-intent has ≥ 8 entries in the corresponding zone. ✓ (Zone 1 = 10; Zone 2 = 9; Zone 3 = 8.)
7. PD-2968 §8 additional pointers (#4 clinical decision support; #5 research / population analytics) are expanded into first-class sub-zones (§6.1 with 4 entries; §6.2 with 3 entries). ✓
8. §7 *Deliberately included* contains ≥ 5 adjacent-but-in-scope items to prevent over-reading. ✓ (6 items.)
9. §8 escalation contract enumerates exactly 3 paths. ✓
10. No feature-enumeration drift into the *included* surface (no §X entry says *“we do X”* — this is a negative-space register only). ✓
11. No banned vocabulary (PD-2970 §6 tone gates — no `!`, no emoji, no straight apostrophes, no hype vocabulary, no competitor names). Swept. ✓
12. No mobile-vs-web contrast in this document (that is PD-2969’s job). Zone 3 notes acknowledge that some mobile-excluded features are web-included, but do not enumerate the split. ✓

---

## 10. Known limitations + forward work

1. **v0.1 pending PD-2969 contrast.** Zone 3 entries flag that certain features are in web scope but out of mobile scope, without enumerating the web-side counterpart. PD-2969 will build the surface-by-surface split.
2. **v0.1 pending PD-2966 stakeholder validation.** PD-2966 will circulate this register; feedback may drive amendments. The Appendix C open questions pre-flag six items most likely to surface.
3. **Structural vs. temporal exclusions.** This register does not distinguish between features excluded *forever* at kernel level (e.g. AP-04 population analytics) and features excluded *at mobile-first identity* that could be appropriate in a future tablet or web surface (e.g. DT-01 10-column tables). The escalation-path field encodes the distinction, but a future v0.2 could add an explicit column.
4. **Regulatory landscape varies.** Some exclusions (HS-03 prescribing, HS-05 clinical decision support, CDS-01 diagnosis suggestion) carry regulatory implications that vary by jurisdiction. A future localisation story may require per-jurisdiction amendments.
5. **Clinical-decision-support nuance.** The §6.1 entries are the most likely to attract stakeholder challenge — *“can we not just show drug-drug interactions as an information display?”*. The line between information display and clinical decision support is regulatory, not intuitive. Clinical review in PD-2966 is critical.
6. **No quantitative weighting.** This register does not say *“Zone 3 exclusions have lower stakes than Zone 1 exclusions”*. All exclusions are stated as scope exclusions, not severity-ranked. If a priority ordering is needed, PD-2966 can add it.
7. **Localisation out of scope.** The register is authored in English; translation is deferred to a separate story. Exclusion names and rationales may need per-locale phrasing when localised.

---

## 11. Handoff to downstream subtasks

- **PD-2969** consumes this register surface by surface. Zone 1, Zone 2, Zone 4, and Zone 5 exclusions generally apply on **both** mobile and web (the kernel-level exclusions) — PD-2969 will flag those as *mobile: out / web: out*. Zone 3 exclusions are mobile-specific — PD-2969 will mark them as *mobile: out / web: in* where appropriate (some of the heavy-desktop features, e.g. bulk CSV import, genuinely belong in the web product).
- **PD-2966** consumes this register as a stakeholder review target. Each entry is a discussable item; Appendix C pre-flags six high-risk entries for the agenda.

---

## Appendix A — Verbatim PD-2970 §4 anti-intents and PD-2968 §8 pointers

Reproduced here so this document is **self-sufficient** — reviewers do not need to open PD-2970 or PD-2968 to verify the source of any rationale.

### A.1 PD-2970 §4.1 (Not primarily a hospital system)

*“The mobile app is not an EHR, an EMR, a hospital information system, a clinical-workflow tool, a charting tool, a prescribing tool, a clinical-decision-support system, or a radiology-reading workstation. Those tools belong to the clinic, are licensed to the clinic, carry the clinic’s compliance and medico-legal surface, and serve the clinician-as-employee workflow. The mobile app is the patient’s side of the interaction — records belong to the person, not the institution.”*

### A.2 PD-2970 §4.2 (Not primarily an admin portal)

*“The mobile app is not a back-office dashboard, a billing-management console, an insurance-claim-routing tool, a population-health analytics platform, a staff-scheduling system, or a compliance-reporting surface. Those tools serve the organisation — hospitals, clinics, insurers, employers, public-health authorities. The mobile app serves the individual and their family; its nouns are ‘my records’ and ‘my child’s records’, not ‘the cohort’ or ‘the panel’.”*

### A.3 PD-2970 §4.3 (Not primarily a heavy desktop replacement)

*“The mobile app is not a desktop-first application with a mobile ‘companion’ — it is a mobile-first product whose web counterpart is a secondary channel. It does not try to replicate every desktop workflow on a 375px screen; it does not present 10-column tables, 20-step forms, or 400-row lists. Mobile contexts are short, interrupted, one-handed, public, and light-on-keyboard — the product is shaped by those contexts.”*

### A.4 PD-2968 §8 pointers (verbatim)

1. *“Clinician-side workflows — writing clinical notes, placing lab / imaging orders, prescribing, e-signing consents as a clinician, reviewing a chart in provider role.”*
2. *“Back-office administration — billing workflows, claims submission, insurance-eligibility checks, staff scheduling, population-health analytics, compliance reporting.”*
3. *“Heavy desktop data entry — 20-step forms, 10-column grids, 400-row tables, bulk imports, CSV exports, power-user keyboard-centric flows.”*
4. *“Clinical-decision-support and diagnostic interpretation — suggesting diagnoses, interpreting lab values as ‘abnormal / critical’ in a medico-legal sense, recommending medications.”*
5. *“Research / population analytics / public-health feeds — cohort building, data export for research, public-health surveillance submission.”*

---

## Appendix B — Exclusion × zone × escalation-path cross-reference

Used by PD-2969 when building the mobile-vs-web contrast matrix; used by PD-2966 when pacing stakeholder review across the zones.

| ID | Zone | Escalation path |
|---|---|---|
| HS-01 | Hospital system | Not eligible |
| HS-02 | Hospital system | Not eligible |
| HS-03 | Hospital system | Not eligible |
| HS-04 | Hospital system | Not eligible |
| HS-05 | Hospital system | New epic + regulatory review |
| HS-06 | Hospital system | New epic |
| HS-07 | Hospital system | Not eligible |
| HS-08 | Hospital system | Not eligible |
| HS-09 | Hospital system | Not eligible |
| HS-10 | Hospital system | Not eligible |
| AP-01 | Admin portal | Not eligible |
| AP-02 | Admin portal | Not eligible |
| AP-03 | Admin portal | Not eligible |
| AP-04 | Admin portal | Not eligible |
| AP-05 | Admin portal | Not eligible |
| AP-06 | Admin portal | Not eligible |
| AP-07 | Admin portal | Not eligible |
| AP-08 | Admin portal | Not eligible |
| AP-09 | Admin portal | Not eligible |
| AP-10 | Admin portal | Not eligible | *(v0.2)* |
| AP-11 | Admin portal | Not eligible | *(v0.2)* |
| AP-12 | Admin portal | Not eligible | *(v0.2)* |
| AP-13 | Admin portal | Not eligible | *(v0.2)* |
| HS-11 | Hospital system | Not eligible | *(v0.2)* |
| DT-09 | Heavy desktop | PD-2966 sign-off | *(v0.2)* |
| DT-01 | Heavy desktop | PD-2966 sign-off |
| DT-02 | Heavy desktop | PD-2966 sign-off |
| DT-03 | Heavy desktop | PD-2966 sign-off |
| DT-04 | Heavy desktop | PD-2966 sign-off |
| DT-05 | Heavy desktop | Not eligible |
| DT-06 | Heavy desktop | PD-2966 sign-off |
| DT-07 | Heavy desktop | PD-2966 sign-off |
| DT-08 | Heavy desktop | Not eligible |
| CDS-01 | Clinical decision support | New epic + regulatory review |
| CDS-02 | Clinical decision support | New epic + clinical review |
| CDS-03 | Clinical decision support | New epic + regulatory review |
| CDS-04 | Clinical decision support | New epic + regulatory review |
| RP-01 | Research and population analytics | New epic + IRB / legal review |
| RP-02 | Research and population analytics | Not eligible |
| RP-03 | Research and population analytics | Not eligible |

**Escalation-path distribution (v0.2, 40 entries):**

- *Not eligible for inclusion at mobile-first identity:* 25 entries (kernel-level structural exclusions; +5 from v0.1 via AP-10 / AP-11 / AP-12 / AP-13 / HS-11).
- *PD-2966 stakeholder sign-off:* 7 entries (heavy-desktop-zone, revisitable; +1 from v0.1 via DT-09).
- *New epic proposal citing kernel fidelity (+ review layer):* 8 entries (clinical / research, each with an additional review gate).

**Reading of the distribution:** most exclusions (25 / 40) are kernel-level structural; the heavy-desktop zone (7 / 40) is the most flexible; the clinical and research zones (8 / 40) are flexible in principle but gated by regulatory / clinical / IRB review.

---

## Appendix C — Open questions flagged for PD-2966

1. **CDS-02 lab-value interpretation.** Some stakeholders will challenge that *“just showing an abnormal flag”* is not decision support. The boundary is regulatory. Clinical review in PD-2966 is critical; expect this entry to receive the most discussion.
2. **HS-05 clinical decision support alerts.** Similarly subject to the *“just information display”* challenge. The adjacent-included note (I-03 medication-list side-by-side display) is the intended line; PD-2966 must confirm.
3. **DT-02 20-step forms.** Some workflows (insurance onboarding, clinic pre-registration) may be proposed as legitimate long-form mobile surfaces. Preferred resolution is to reshape into shorter flows; PD-2966 may still surface specific exceptions.
4. **DT-04 bulk CSV import / export.** Caregivers managing large vaults (e.g. an adult child with four elderly parents worth of records) may ask for a bulk import on mobile. Preferred resolution is to route bulk flows to the web product; PD-2966 may push back.
5. **CDS-04 symptom-checker / triage guidance.** A frequent stakeholder request (particularly from investors who have seen the category succeed commercially). Clinical / regulatory review gate applies; PD-2966 should call this out specifically.
6. **I-02 structured lab display vs. CDS-02 interpretation.** The line here (display the lab’s own flag vs. compute the app’s own) is subtle and easy to conflate. PD-2966 must ratify the line explicitly so downstream design does not drift.

---

## 12. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2967 | 2026-04-21 | Initial draft. 34 exclusions across 5 zones (Hospital system HS-01 … HS-10 = 10 · Admin portal AP-01 … AP-09 = 9 · Heavy desktop DT-01 … DT-08 = 8 · Clinical decision support CDS-01 … CDS-04 = 4 · Research and population analytics RP-01 … RP-03 = 3). 7-field exclusion schema (§2). 6 adjacent-but-in-scope entries (§7 I-01 … I-06) to prevent over-reading. 3-path escalation contract (§8). 12-item self-acceptance gate (§9.2, all ✓). 7 known limitations (§10). Explicit handoff to PD-2969 / PD-2966 (§11). Appendices: A (verbatim PD-2970 §4 + PD-2968 §8 for standalone citation), B (ID × zone × escalation-path table with escalation-path distribution 20 / 6 / 8), C (6 pre-flagged open questions for PD-2966). Pending PD-2969 mobile-vs-web contrast and PD-2966 stakeholder validation. |
| 0.2 | PD-2978 | 2026-04-22 | v0.2 additions from PD-2977 audit + PD-2980 rationale. **6 new exclusions** folded into §6.3: AP-10 (support-agent ticket queue), HS-11 (clinician-facing views inside user-held app), AP-11 (moderated care-team group chat), AP-12 (organisational portability pipeline), DT-09 (family-genealogy tree-editor chrome), AP-13 (care-coordination project-management workflow). Register grows from 34 to **40 entries**. §6.3.1 RF-03 wording-softening note: DT-01 / DT-02 / DT-03 / DT-04 / DT-06 / DT-07 / DT-09 emphasis shifts from *“feature X is excluded”* to *“chrome is Absent on mobile; data is Include-full via mobile-native adjacency”* — **no shipping behaviour change**. §6.3.2 rubric-limit note: DT-05 / DT-08 pending PD-2981 v0.2 D7 *category-does-not-map-to-mobile* override ratification. Appendix B distribution updated to 25 / 7 / 8. All 6 new entries pending PD-2979 stakeholder ratification. |
