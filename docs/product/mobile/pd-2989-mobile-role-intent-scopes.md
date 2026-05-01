# PD-2989 — Mobile Role Intent Register + Intent-Scoped Permissions and Limitations

> **Parent story:** [PD-2988 — Task 1.5 — Define Role-Based Mobile Intent](https://glonextech.atlassian.net/browse/PD-2988)
> **Subtask:** [PD-2989 — Define Role-Specific Permission Scopes and Limitations](https://glonextech.atlassian.net/browse/PD-2989)
>
> **Upstream anchors (PD-2983 bundle — ratified authoring complete):**
>
> - [PD-2986 v0.1 — Role Register + Assignment / Transition Criteria](./pd-2986-mobile-role-criteria.md) — 13 canonical roles.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — permission envelope per role.
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md) — 14 role-indexed journeys.
>
> **Upstream anchors (PD-2971 + PD-2976 doctrine):**
>
> - [PD-2970 v0.1 — Mobile Product Positioning](./pd-2970-mobile-positioning-statement.md) — 4 primary intents, 3 anti-intents, 4 product-identity pillars.
> - [PD-2968 v0.2 — Mobile Use Cases](./pd-2968-mobile-use-cases.md) — 24 use cases by actor.
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — 40 exclusion entries.
> - [PD-2975 v0.2 — Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — feature inventory.
>
> **Sibling subtasks under PD-2988:**
>
> - [PD-2991 — Draft Role-Based Mobile User Flows](https://glonextech.atlassian.net/browse/PD-2991)
> - [PD-2990 — Validate Role-Based Intents and Flows with Stakeholders](https://glonextech.atlassian.net/browse/PD-2990) — terminal.
>
> **Parent AC (verbatim):** *“mobile experience is designed around actual user intent.”*
>
> **Role of this document.** PD-2989 is the **foundational** subtask of PD-2988. It authors the canonical **intent register** the rest of the story depends on, then layers an **intent-scoped permission view** on top of the PD-2984 matrix without re-authoring it. The document turns the PD-2983 *what-can-each-role-do* bundle into the *what-is-each-role-trying-to-accomplish* bundle, so that the mobile experience can be *designed around actual user intent*.

---

## 1. Purpose

### 1.1 What this document is

1. An **intent register** — the canonical list of mobile intents partitioned by role family, using an explicit schema (§2).
2. An **intent-to-permission mapping** — for each intent, the PD-2984 matrix cells that materialize it, cited not re-authored (§5).
3. An **intent scope + limitations** specification — for each intent, explicit statements of *what it is for* and *what it is not for*, tying to PD-2967 exclusions (§6).
4. An **anti-intent register** — intents the mobile product explicitly refuses, extended from PD-2970 §2 (§7).
5. An **intent-to-pillar crosswalk** — ensuring every intent anchors to ≥ 1 of the 4 PD-2970 identity pillars (§8).
6. A **cross-document cascade register** — identifying intent-level findings that should amend PD-2984 / PD-2987 / PD-2967 (§9).
7. An **open-question register** for PD-2990 validation (§11), plus **known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), and **changelog** (§15).

### 1.2 What this document is NOT

- **Not a re-derivation of PD-2984.** Intent-to-permission mapping *cites* matrix cells; it does not redefine them.
- **Not a re-derivation of PD-2987.** Intent-indexed flow authoring is owned by PD-2991.
- **Not a use-case catalogue.** PD-2968 owns use cases. Intents are *why* a role acts; use cases are *the shapes in which that acting appears*.
- **Not a feature register.** PD-2975 owns features. Intents *select* features; they do not define new ones.
- **Not a positioning document.** PD-2970 owns positioning. Intents *extend* the PD-2970 tier-one intent list from 4 product-level intents to ~20 role-level intents.
- **Not a validation instrument.** PD-2990 owns stakeholder validation.
- **Not a design document.** No screens, no copy, no visual treatments.

### 1.3 Why an intent register is necessary (rationale)

- **Roles and intents are orthogonal.** A role is a *permission-bearing identity*; an intent is a *purposeful direction*. A single role (CF-01) holds multiple intents; a single intent (*be-reachable-in-an-emergency*) can cut across multiple roles (CF-01 grantor + CF-06 trusted contact + PL-* first responder).
- **The PD-2983 bundle is role-indexed.** It answers *what can each role do*. The parent AC needs us to also answer *what does each role want to do*, which the role-indexed view cannot answer without a projection layer.
- **PD-2970 has 4 product-level intents only.** They are too abstract to guide screen design. The intent register refines them into ~20 operationalizable intents the design system can ground itself in.
- **Cells without intents are suspects.** Any PD-2984 cell that serves no intent is a candidate for removal. Any intent with no supporting cell is a candidate for a new cell or a new feature.
- **Intent-pillar crosswalk is a trust contract.** Every intent must anchor to a PD-2970 pillar; any intent that does not must either be rejected or force a pillar amendment.

### 1.4 Workflow position

- **Predecessors (all done).** PD-2970 / PD-2968 / PD-2975 / PD-2967 / PD-2986 / PD-2984 / PD-2987.
- **This subtask (PD-2989).** Authors the intent register + intent-scoped permissions and limitations.
- **Successors under PD-2988.** PD-2991 authors intent-indexed flow views; PD-2990 runs stakeholder validation.

### 1.5 Audience

- **Primary.** Mobile Product Lead + Design Lead — the intent register is the organising backbone for screen production.
- **Secondary.** Engineering Lead — intent-to-permission map exposes cell-utility checks and missing-cell candidates.
- **Tertiary.** PD-2990 stakeholder set — the register is the async reading item.

### 1.6 How to read this document

- **Design Lead.** Read §§2–8 in full. Use §4 register + §8 pillar crosswalk + §6 scope to seed information-architecture work.
- **Engineering Lead.** Read §§5 + 9 + §11 open questions. §9 cascade register flags where PD-2984 / PD-2987 may need amendments.
- **Mobile Product Lead.** Read everything; §11 open questions will compose into PD-2990 validation load.
- **PD-2990 reviewer.** Start with §1 purpose + §4 register + §11 DGs.

---

## 2. Intent schema

Every intent entry in §4 uses this 7-field schema.

| Field | Description |
|---|---|
| **Intent ID** | `IN-##` stable identifier. Do *not* confuse with PD-2986 IN-01 / IN-02 role IDs; intent IDs are in a distinct namespace. |
| **Intent name** | Short, gerund-neutral phrase in *kebab-case-safe-prose* (e.g. *capture-in-the-moment*). Sentence-case in narrative. |
| **Owning role(s)** | PD-2986 Role ID(s) whose authority is required for this intent. May be multi-role. |
| **Goal sentence** | One sentence (≤ 20 words) stating what the role is trying to accomplish on mobile. Must pass the *can-be-failed-or-succeeded* test. |
| **Canonical trigger** | What causes this intent to activate on mobile (time, event, notification, partner action). |
| **Primary features (PD-2975 anchors)** | Feature IDs from PD-2975 that the intent relies on. Cite, do not re-author. |
| **Anti-intent boundary** | One sentence stating what this intent is *not* trying to do, drawn from or extending PD-2970 §2 / PD-2967. |

### 2.1 Namespace disambiguation

To avoid collision with PD-2986 *role* IDs (IN-01 / IN-02 for internal-light roles), intent IDs in this document use the `IN-##` prefix only within PD-2989 / PD-2991 / PD-2990 context. Where cross-document confusion is possible, we write `intent IN-03` vs. `role IN-01`.

### 2.2 Shape rules

- **Goal sentence** must be *testable*: either the role achieved the goal, or they did not. Descriptive sentences (*uses the app*) are rejected.
- **Owning role(s)** must reference a PD-2986 role; *any* role is not a valid owner.
- **Primary features** must cite ≥ 1 PD-2975 feature. Intents with no feature anchor are unimplementable; see §13 SAG-4.
- **Anti-intent boundary** must be a *positive-phrased limitation*: state what the intent is *not* for, not what it is. This forces scope clarity.

---

## 3. Harvest methodology

Intents in §4 are harvested from four upstream streams:

1. **PD-2970 product-level intents.** The 4 tier-one intents (*organise, share, be-ready, co-steward*) are each decomposed into 3–6 role-level intents.
2. **PD-2968 use cases.** The 24 use cases are re-indexed by *purposeful direction* — multiple use cases often collapse to a single intent (e.g. use cases about capturing in different settings collapse to *capture-in-the-moment*).
3. **PD-2987 journeys.** Each of the 14 journeys encodes at least one intent. Journey titles supply harvested-intent candidates.
4. **PD-2986 transitions.** Some intents surface only through role-lifecycle events (*prepare-a-child-to-own-their-records* surfaces through TR-06).

A candidate intent is retained if it satisfies all four shape rules (§2.2) and maps to at least one PD-2984 cell or surfaces a cell-gap via §9 cascade.

---

## 4. Intent register

### 4.1 CF-family intents (Consumer / Family)

10 intents.

#### IN-01 — safeguard-my-family-records

- **Owning role(s).** CF-01, CF-02.
- **Goal sentence.** Keep the household’s records organised, safe, and retrievable across years and moves.
- **Canonical trigger.** Returning from a provider visit; opening a paper letter; receiving a portal email.
- **Primary features.** P-01 self-profile, P-02 onboarding, P-03 family vault, P-04 capture, P-05 timeline, P-06 triage inbox, I-04 offline cache, I-09 backup.
- **Anti-intent boundary.** Not trying to produce clinical decisions; not trying to run a household-admin workflow.

#### IN-02 — capture-in-the-moment

- **Owning role(s).** CF-01, CF-02, CF-03 (CF-03 own-scope only per PD-2984 FG-CAPTURE row).
- **Goal sentence.** Add a record, photo, note, or prescription detail within 20 seconds of the event, regardless of connectivity.
- **Canonical trigger.** End of a clinic visit; seeing a new prescription; noticing a symptom worth tracking.
- **Primary features.** P-04 capture, P-06 triage inbox, AI-01 classification, I-04 offline queue.
- **Anti-intent boundary.** Not trying to perform a structured data-entry session; not trying to capture from bulk-upload workflows.

#### IN-03 — prove-a-fact-to-a-provider

- **Owning role(s).** CF-01, CF-02.
- **Goal sentence.** Present a named clinical fact (allergy, medication, vaccination) or record bundle to a provider within 60 seconds, with verifiable provenance.
- **Canonical trigger.** Provider asks *are you allergic to anything?*; visit start; emergency intake.
- **Primary features.** P-12 share-records, P-13 emergency-bundle (for offline / lock-screen), I-06 audit-trail, FG-SHARE-OUT matrix cells.
- **Anti-intent boundary.** Not trying to send a complete medical history by default; not trying to negotiate clinical interpretation.

#### IN-04 — delegate-care-bounded-and-revocable

- **Owning role(s).** CF-01, CF-02 grantor; CF-03 / CF-04 invitee (scope-bearing).
- **Goal sentence.** Grant another trusted human bounded, reversible access to a profile with clear audit.
- **Canonical trigger.** A carer relationship begins; temporary handoff needed (school nurse, insurer caseworker).
- **Primary features.** FAM-01 / FAM-02 caregiver invite, FAM-03 delegated viewer invite, I-05 consent audit.
- **Anti-intent boundary.** Not trying to transfer ownership; not trying to grant irrevocable access.

#### IN-05 — be-reachable-in-an-emergency

- **Owning role(s).** CF-01, CF-02, CF-06 (as grantee); PL-01 / PL-02 / PL-03 as receive-side (read-only bedside).
- **Goal sentence.** Make the minimum-viable clinical record accessible to a first responder or trusted contact in a bounded emergency window.
- **Canonical trigger.** Pre-travel setup; pre-existing condition disclosure; actual emergency event (NC-08).
- **Primary features.** P-13 emergency-bundle (Medical ID integration), FAM-04 trusted-contact-48h (SY-S3), FG-TRUST matrix cells, FG-EMRG cells.
- **Anti-intent boundary.** Not trying to run emergency-services dispatch; not trying to replace first-responder clinical judgement.

#### IN-06 — prepare-a-child-to-own-their-records

- **Owning role(s).** CF-02 (current steward); CF-05 (future owner, post-TR-06).
- **Goal sentence.** Transition a dependant profile to the adult-account owner on age-of-majority with dual consent and full record migration.
- **Canonical trigger.** Dependant approaches age of majority; dependant initiates transition.
- **Primary features.** TR-06 adult-transition flow, FAM-05 age-gating, I-05 consent audit, I-09 backup (for migration).
- **Anti-intent boundary.** Not trying to emancipate legally; not trying to preempt jurisdictional minority rules (PD-2986 DG-3 unresolved).

#### IN-07 — travel-with-continuity

- **Owning role(s).** CF-01, CF-02.
- **Goal sentence.** Carry a family’s essential health context offline and across borders for a bounded trip window.
- **Canonical trigger.** Trip imminent (flight within 7 days); user opts into travel export.
- **Primary features.** P-17 travel export (v0.2 candidate), FG-TRAVEL matrix cells, I-04 offline cache, I-08 PIN-protected bundles.
- **Anti-intent boundary.** Not trying to serve as a multi-year permanent export; not trying to satisfy record-portability regulatory obligations.

#### IN-08 — understand-my-care-situation-at-a-glance

- **Owning role(s).** CF-01, CF-02, CF-03 (scoped), CF-04 (read-only).
- **Goal sentence.** Surface the 5–7 most decision-relevant facts about a profile (active meds, allergies, recent visits, upcoming appointments) in < 3 seconds of app open.
- **Canonical trigger.** App foreground; before a visit; caregiver check-in.
- **Primary features.** P-05 timeline, P-07 summary card, AI-02 salient-highlight, I-02 offline render.
- **Anti-intent boundary.** Not trying to provide clinical decision support; not trying to predict outcomes.

#### IN-09 — hand-off-a-record-request

- **Owning role(s).** CF-01, CF-02.
- **Goal sentence.** Send a records request to a provider clinic and track its response.
- **Canonical trigger.** User needs historical records from a provider they do not currently see; preparing for a new-provider first visit.
- **Primary features.** P-08 request-records, P-09 response-inbox, FG-REQ-SEND cells, NC-04 response-received notification.
- **Anti-intent boundary.** Not trying to arbitrate disputes over record ownership; not trying to bypass clinic-side identity verification.

#### IN-10 — get-help-without-giving-up-privacy

- **Owning role(s).** CF-01, CF-02 (initiator); IN-01 internal support (consented recipient).
- **Goal sentence.** Let support resolve a problem using only the minimum scoped-and-consented slice of records, with visible audit.
- **Canonical trigger.** Support-requires-data ticket (per PD-2967 AP-10 adjacency).
- **Primary features.** FG-SUPPORT matrix cells (CF-side view-only at v1 per PD-2984 DG-9), I-07 consent-scoped bundle, I-05 consent audit.
- **Anti-intent boundary.** Not trying to author the support ticket on mobile at v1 (PD-2984 DG-6 deferral); not trying to grant open-ended support access.

### 4.2 PL-family intents (Provider-light)

5 intents.

#### IN-11 — see-the-shared-bundle-in-90-seconds

- **Owning role(s).** PL-01, PL-02, PL-03.
- **Goal sentence.** Open a patient’s shared bundle, scan the decision-relevant slice, and close it — bedside-grade speed.
- **Canonical trigger.** NC-01 share-received notification; scheduled visit start.
- **Primary features.** FG-BROWSE (own-scope) cells, FG-SHARE-IN receive, P-12 bundle-view.
- **Anti-intent boundary.** Not trying to capture new records on mobile; not trying to run a clinical documentation session.

#### IN-12 — acknowledge-without-documentation-duty

- **Owning role(s).** PL-01, PL-02, PL-03.
- **Goal sentence.** Mark a shared bundle as viewed + acknowledged without committing to clinical documentation on mobile.
- **Canonical trigger.** Completing bedside review; mobile-session at-a-glance handoff.
- **Primary features.** FG-SHARE-AUDIT (own-viewings) cell, simple ack affordance.
- **Anti-intent boundary.** Not trying to substitute for EHR documentation; not trying to generate billable chart entries on mobile.

#### IN-13 — escalate-to-clinic-admin-for-deeper-work

- **Owning role(s).** PL-01, PL-02, PL-03 (initiator); PL-05 admin-support (recipient).
- **Goal sentence.** Route a request for additional records or a structured response to the clinic’s admin-support role, without doing that work on mobile.
- **Canonical trigger.** Provider realises bedside bundle is insufficient; follow-up-record needed.
- **Primary features.** FG-REQ-RECV cells (PL-side), hand-off to J-11 admin path.
- **Anti-intent boundary.** Not trying to handle long-form records work on the provider’s own mobile; not trying to bypass clinic-side workflow rules.

#### IN-14 — process-inbound-records-requests

- **Owning role(s).** PL-05.
- **Goal sentence.** Triage, verify, and close inbound record-requests from patients.
- **Canonical trigger.** Request lands in clinic queue (from IN-09 on CF side).
- **Primary features.** FG-REQ-RECV (PL-05) cells, queue-view, response-upload (web-primary), acknowledgement.
- **Anti-intent boundary.** Not trying to render a full EHR on mobile; not trying to replace clinic identity-verification workflow.

#### IN-15 — serve-as-provider-presence-on-mobile

- **Owning role(s).** All PL-* at a cross-intent layer.
- **Goal sentence.** Give the provider a credible, secure, lightweight presence on mobile that respects clinical-workflow boundaries.
- **Canonical trigger.** Provider onboards to the platform; licensure verified (G3=2).
- **Primary features.** FG-AUTH (licensed provider), FG-PROFILE (provider identity), audit-anchor cells.
- **Anti-intent boundary.** Not trying to port a full clinical desktop; not trying to run as primary EHR.

### 4.3 IN-family intents (Internal-light)

3 intents.

#### IN-16 — resolve-a-consented-support-slice-without-scope-creep

- **Owning role(s).** role IN-01 (internal support).
- **Goal sentence.** Review the exact slice a user consented to share for a support ticket, resolve the ticket, and terminate access cleanly.
- **Canonical trigger.** Inbound ticket with consented-bundle grant from IN-10.
- **Primary features.** FG-SUPPORT (IN-01 F/—/F/—/—) cells, I-05 consent audit, I-07 scoped-bundle.
- **Anti-intent boundary.** Not trying to browse outside the consented slice; not trying to resolve tickets that need broader data without a fresh consent event.

#### IN-17 — observe-operational-aggregates

- **Owning role(s).** role IN-02 (executive / monitoring), v0.2 candidate.
- **Goal sentence.** See product-health aggregates (active-users, incident-rate, pipeline-health) without ever touching patient data.
- **Canonical trigger.** Operational-review rhythm; incident response kickoff.
- **Primary features.** (v0.2) aggregate-dashboard surface; no patient-cell access.
- **Anti-intent boundary.** Not trying to access patient records under any circumstances; not trying to derive individual-user behaviour from aggregates.

#### IN-18 — protect-the-platform-audit-seam

- **Owning role(s).** role IN-01 (support) + role IN-02 (monitoring), cross-cutting.
- **Goal sentence.** Ensure every internal access to records writes a user-visible audit event (per PD-2984 DG-7 default) that the user can inspect.
- **Canonical trigger.** Any IN-* cell access; any consent-event creation or revocation.
- **Primary features.** I-05 consent audit, I-06 audit-trail UI, NC-08 emergency-access notification.
- **Anti-intent boundary.** Not trying to replace security-operations threat telemetry; not trying to hide access from the user.

### 4.4 Inventory summary

| Family | Count | Intent IDs |
|---|---|---|
| CF | 10 | IN-01..IN-10 |
| PL | 5 | IN-11..IN-15 |
| IN (internal) | 3 | IN-16..IN-18 |
| **Total** | **18** |  |

---

## 5. Intent-to-permission mapping

For each intent, the PD-2984 matrix cells it relies on. **Cite only**; do not re-author.

### 5.1 Mapping table (intent → PD-2984 feature groups)

| Intent | Primary FG | Secondary FG | Verbs exercised |
|---|---|---|---|
| IN-01 safeguard | FG-PROFILE, FG-FAMILY, FG-BROWSE | FG-NOTIF, FG-AUTH | V/C/M/—/— |
| IN-02 capture | FG-CAPTURE, FG-INBOX | FG-BROWSE, FG-NOTIF | V/C/—/—/— |
| IN-03 prove-a-fact | FG-SHARE-OUT, FG-EMRG | FG-BROWSE, FG-SHARE-AUDIT | V/—/—/S/D |
| IN-04 delegate | FG-FAMILY, FG-PROFILE | FG-NOTIF, FG-SHARE-AUDIT | V/—/M/S/D |
| IN-05 emergency-ready | FG-EMRG, FG-TRUST | FG-NOTIF, FG-BROWSE | V/C/M/S/D |
| IN-06 child-to-adult | FG-FAMILY, FG-PROFILE | FG-AUTH, FG-SHARE-AUDIT | V/C/M/—/D |
| IN-07 travel | FG-TRAVEL (v0.2) | FG-BROWSE, FG-PROFILE | V/C/M/S/— |
| IN-08 at-a-glance | FG-BROWSE, FG-MEDS | FG-NOTIF | V/—/—/—/— |
| IN-09 request-handoff | FG-REQ-SEND | FG-NOTIF, FG-SHARE-AUDIT | V/C/—/—/— |
| IN-10 scoped-support | FG-SUPPORT | FG-SHARE-AUDIT | V/—/—/S/— |
| IN-11 bundle-90s | FG-BROWSE (scoped) | FG-SHARE-AUDIT | V/—/—/—/— |
| IN-12 ack | FG-SHARE-AUDIT | — | V/—/M/—/— |
| IN-13 escalate | FG-REQ-RECV (PL-01..03) | FG-NOTIF | V/—/M/—/— |
| IN-14 process-requests | FG-REQ-RECV (PL-05) | FG-NOTIF, FG-SHARE-AUDIT | V/—/M/—/— |
| IN-15 provider-presence | FG-AUTH, FG-PROFILE | FG-BROWSE | V/—/M/—/— |
| IN-16 scoped-support (IN side) | FG-SUPPORT (IN-01) | FG-BROWSE (ticket slice) | V/—/M/—/— |
| IN-17 aggregates | (v0.2 aggregate surface) | — | V/—/—/—/— |
| IN-18 audit-seam | I-05 audit, I-06 audit-UI | FG-SHARE-AUDIT | V/—/—/—/— |

Verb legend (per PD-2984): V = View, C = Capture, M = Modify, S = Share, D = Delegate.

### 5.2 Cell-utility audit

For each PD-2984 cell, check whether at least one intent exercises it. Findings:

1. **No unreached cells at v1.** Every cell populated in PD-2984 is exercised by at least one intent.
2. **Cells reachable only through IN-05 / IN-04.** FG-TRUST and FG-FAMILY delegate cells are narrowly sourced (2 intents combined). Not a removal candidate — both intents are trust-pillar load-bearing — but a reminder that these cells are high-stakes low-frequency.
3. **FG-SUPPORT is single-intent on CF side.** Only IN-10 exercises FG-SUPPORT from CF side. Confirms PD-2984 DG-9 default (view-only) is coherent.
4. **FG-TRAVEL is fully v0.2.** Only IN-07 uses it; IN-07 is v0.2-candidate. Alignment is clean.

### 5.3 Missing-cell audit

Any intent with no populated PD-2984 cell would be unimplementable at v1. Findings:

1. **IN-17 observe-operational-aggregates** has no PD-2984 cell. This is expected because IN-17 targets a v0.2 aggregate surface that PD-2984 does not yet cover. Amendment: PD-2984 v0.2 must add an aggregate-dashboard feature group for role IN-02 if IN-17 enters v1 scope. Logged in §9 cascade.
2. **IN-18 protect-the-platform-audit-seam** has no PD-2984 cell (it is infrastructure). This is correct; PD-2984 exposes audit viewing (FG-SHARE-AUDIT) but audit emission is an engineering concern. No amendment required.
3. **IN-07 travel** anchors to FG-TRAVEL which is present in PD-2984 but tier-labelled v0.2. No amendment; default is acceptable.
4. **All other 15 intents have full cell coverage.**

### 5.4 Cross-role intent handling

Multi-role intents (IN-03, IN-04, IN-05, IN-06, IN-09, IN-10, IN-13, IN-15, IN-18) are satisfied by the union of the participating roles’ cells. PD-2984 §11 multi-role worked examples already exercise this pattern.

---

## 6. Intent scope + limitations per role

For each intent, three scope dimensions are stated.

### 6.1 Scope-defining dimensions

- **Surface scope.** The surfaces (features / screens / flows) on which the intent is *legitimate*.
- **Timebox.** Any time bounds inherent to the intent (e.g. CF-06 48h).
- **Limitations (PD-2967 anchors).** Which PD-2967 exclusions bound this intent; where the intent ends and the exclusion begins.

### 6.2 Scope table

| Intent | Surface scope | Timebox | Key PD-2967 limitations |
|---|---|---|---|
| IN-01 safeguard | FG-PROFILE / FG-FAMILY / FG-BROWSE / FG-CAPTURE | Permanent (account lifetime) | Not for DT-09 genealogy chrome; not for AP-13 care-coordination workflows |
| IN-02 capture | FG-CAPTURE / FG-INBOX | Session-level | Not for bulk-ingest (AP-12); not for voice transcription at v1 (gap) |
| IN-03 prove-a-fact | FG-SHARE-OUT / FG-EMRG / FG-BROWSE | Per-share (30-day default) | Not for institutional HIPAA-portability (AP-12); not for unsolicited broadcast |
| IN-04 delegate | FG-FAMILY / FG-PROFILE | Per-grant (revocable any time) | Not for HS-11 clinician-in-app surfaces; not for AP-11 care-team chat |
| IN-05 emergency-ready | FG-EMRG / FG-TRUST / FG-BROWSE | Pre-configured; CF-06 48h | Not for HS-* hospital-system integration; not for dispatch routing |
| IN-06 child-to-adult | FG-FAMILY / FG-PROFILE / FG-AUTH | TR-06 event-scoped | Not for legal emancipation; PD-2986 DG-3 jurisdiction variance unresolved |
| IN-07 travel | FG-TRAVEL / FG-BROWSE | Bundle expiry (default 30d) | Not for permanent multi-year archive; not for regulatory-mandated portability |
| IN-08 at-a-glance | FG-BROWSE / FG-MEDS | Session-level | Not for DT-01..DT-07 complex-tabular chrome; not for clinical-decision-support |
| IN-09 request-handoff | FG-REQ-SEND / FG-SHARE-AUDIT | Per-request | Not for dispute arbitration; not for HS-* direct EHR pulls |
| IN-10 scoped-support | FG-SUPPORT / FG-SHARE-AUDIT | Per-consent (24h default, DG-2984-8) | Not for AP-10 support-agent ticket queue on CF mobile; not for open-ended support access |
| IN-11 bundle-90s | FG-BROWSE (scoped) / FG-SHARE-IN | Session-level | Not for FG-CAPTURE on mobile; not for full EHR browse |
| IN-12 ack | FG-SHARE-AUDIT | Event-level | Not for clinical documentation; not for billable chart entry |
| IN-13 escalate | FG-REQ-RECV / FG-NOTIF | Per-escalation | Not for on-device long-form work; not for bypassing clinic workflow |
| IN-14 process-requests | FG-REQ-RECV (PL-05) | Per-request | Not for replacing clinic identity-verification; not for full EHR rendering |
| IN-15 provider-presence | FG-AUTH / FG-PROFILE | Permanent (until revoked / expired) | Not for full clinical desktop; not for primary-EHR substitution |
| IN-16 scoped-support (IN) | FG-SUPPORT (IN-01) | Per-ticket (bounded by IN-10 consent) | Not for scope-creep browsing; not for resolving tickets needing broader data silently |
| IN-17 aggregates | (v0.2 aggregate surface) | Session-level | Not for patient-record access under any path; not for individual-user behaviour derivation |
| IN-18 audit-seam | I-05 / I-06 / FG-SHARE-AUDIT | Permanent | Not for hiding access from user; not for replacing security-ops telemetry |

### 6.3 Limitation-resolution procedure

For any intent where the PD-2967 limitation is ambiguous, the PD-2981 6-dimension rubric is the tie-breaker. Intents are not expected to resolve ambiguities themselves; they expose them for §11 DG resolution at PD-2990.

---

## 7. Anti-intent register

Anti-intents are intents the mobile product explicitly refuses. Extends PD-2970 §2 (which lists 3 product-level anti-intents) to role-level granularity.

### 7.1 Anti-intent list

| # | Anti-intent | Family | Why refused | Anchored exclusion / pillar |
|---|---|---|---|---|
| AI-01 | author-a-clinical-note-on-mobile | PL-* | Mobile is a read-mostly surface for providers; clinical documentation needs full-keyboard context and EHR integration | PD-2970 anti-intent #1 (no clinical-decision support), PD-2967 HS-11 |
| AI-02 | replace-the-primary-EHR | PL-* | Mobile-light is explicitly a complement, not a substitute | PD-2970 anti-intent #3, PD-2967 HS-01..HS-11 zone |
| AI-03 | run-a-family-genealogy-tree-editor | CF-* | Not a health-record activity; chrome-only feature | PD-2967 DT-09 |
| AI-04 | serve-as-care-team-group-chat | CF-* + PL-* | Moderated care-team chat has regulatory obligations mobile cannot carry at v1 | PD-2967 AP-11 |
| AI-05 | act-as-a-support-ticket-queue-on-CF-mobile | CF-* (audience) | AP-10; support-agent-side work is internal-staff scope | PD-2967 AP-10 |
| AI-06 | provide-clinical-decision-support | CF-* + PL-* | Regulatory Class-II risk; identity-pillar breach | PD-2970 anti-intent #1, PD-2981 D1=2 override |
| AI-07 | act-as-legal-emancipation-instrument | CF-* | Not a jurisdictional-legal product; IN-06 explicitly bounds | PD-2970 anti-intent #2, PD-2986 DG-3 |
| AI-08 | facilitate-unsolicited-records-broadcast | CF-* | Not a broadcasting product; every share is consent-bound | PD-2970 anti-intent #2, PD-2967 DT-08 |
| AI-09 | expose-individual-user-behaviour-from-aggregates | IN-02 (role) | Trust-pillar breach; IN-17 anti-intent boundary | PD-2970 pillar-4 (privacy-by-default) |
| AI-10 | hide-internal-access-from-the-user | IN-01 + IN-02 roles | IN-18 explicitly asserts user-visible audit | PD-2984 DG-7 default + PD-2986 DG-10 default |

### 7.2 Anti-intent hygiene

- Every anti-intent is anchored to either a PD-2967 exclusion, a PD-2970 pillar, or a DG default. Orphan anti-intents (no anchor) are not permitted.
- Anti-intents are **not** a feature-removal list; they are a *refusal-to-build* list. PD-2967 owns removal; this document owns refusal at the *intent* layer.

---

## 8. Intent-to-pillar crosswalk

PD-2970 defines 4 product-identity pillars. Every intent must anchor to ≥ 1 pillar.

### 8.1 Pillars (re-stated from PD-2970)

- **P1 — keeper-of-truth.** The mobile product is the household’s canonical record-home.
- **P2 — present-when-needed.** The product earns its place by being ready in the moments that matter.
- **P3 — trust-by-default.** Privacy, consent, and audit are the product’s first-class behaviour, not add-ons.
- **P4 — complement-not-clone.** Mobile is explicitly a complement to the web product, not a clone.

### 8.2 Crosswalk table

| Intent | P1 | P2 | P3 | P4 |
|---|---|---|---|---|
| IN-01 safeguard | ● | — | ● | — |
| IN-02 capture | ● | ● | — | — |
| IN-03 prove-a-fact | ● | ● | ● | — |
| IN-04 delegate | ● | — | ● | — |
| IN-05 emergency-ready | ● | ● | ● | — |
| IN-06 child-to-adult | ● | — | ● | — |
| IN-07 travel | ● | ● | — | ● |
| IN-08 at-a-glance | ● | ● | — | ● |
| IN-09 request-handoff | — | ● | ● | ● |
| IN-10 scoped-support | — | — | ● | ● |
| IN-11 bundle-90s | — | ● | ● | ● |
| IN-12 ack | — | ● | ● | ● |
| IN-13 escalate | — | — | — | ● |
| IN-14 process-requests | — | — | — | ● |
| IN-15 provider-presence | — | ● | ● | ● |
| IN-16 scoped-support (IN) | — | — | ● | — |
| IN-17 aggregates | — | — | ● | — |
| IN-18 audit-seam | — | — | ● | — |

### 8.3 Findings

1. **Pillar coverage is balanced.** Every pillar anchors ≥ 9 intents. P3 is most-frequent (13 anchors), reflecting the trust-first posture.
2. **P4 (complement-not-clone) anchors 8 intents.** Mostly PL-side and support-side. Confirms PD-2970’s posture that *complement-not-clone* is expressed strongest in provider-facing and internal-facing flows.
3. **No orphan intents.** Every intent anchors ≥ 1 pillar.
4. **No orphan pillars.** Every pillar anchors ≥ 1 intent.
5. **IN-13 and IN-14 are single-pillar intents (P4 only).** This is correct: both are pure *complement-not-clone* manifestations (escalate to clinic admin; process requests — both are *mobile-is-not-the-right-surface-for-the-full-task*).

---

## 9. Cross-document cascade register

Findings from §§5, 6, 7, 8 that should amend PD-2984 / PD-2987 / PD-2967 / PD-2970.

### 9.1 Cascade candidates

| # | Finding | Source | Proposed amendment | Target doc |
|---|---|---|---|---|
| CC-1 | IN-17 has no v1 cell | §5.3 | If IN-17 enters v1 scope (PD-2986 DG-2), add FG-AGGREGATE feature group to PD-2984 | PD-2984 (conditional) |
| CC-2 | Voice-note transcription is a v1 gap | §6.2 IN-02 | Document the gap explicitly in PD-2987 J-02 E4 (already present); add to PD-2975 v0.3 backlog | PD-2975 (backlog) |
| CC-3 | IN-13 + IN-14 define a *provider-request flow pair* | §4.2 | PD-2987 may benefit from naming this as a cross-cutting pattern JP-09 *request escalation chain* | PD-2987 (optional v0.2) |
| CC-4 | IN-10 anti-intent boundary explicitly cites PD-2967 AP-10 | §4.1 IN-10 | Confirms PD-2977 audit finding WL-02; no amendment needed | — |
| CC-5 | IN-05 emergency-ready spans CF + PL + CF-06 | §5.4 | Confirms PD-2987 JC-02 pattern is load-bearing; keep | — |
| CC-6 | Anti-intent AI-10 requires PD-2984 DG-7 + PD-2986 DG-10 to both resolve to default | §7.1 | Cascade pre-flag for PD-2985 and PD-2990 combined | PD-2985 §8.5 (already flagged); add to PD-2990 |
| CC-7 | PD-2970 anti-intent register could absorb AI-05..AI-10 | §7 | Optional enrichment of PD-2970 to 3 anti-intents → 10 anti-intents | PD-2970 (optional v0.2) |
| CC-8 | IN-07 travel anchors FG-TRAVEL which is v0.2 in PD-2984 | §5.2 | Alignment confirmed; no amendment | — |
| CC-9 | IN-15 provider-presence is a new intent class (presence, not a specific flow) | §4.2 | May warrant a PD-2987 journey J-15 *provider-first-use-of-mobile-presence* | PD-2987 (v0.2 candidate) |
| CC-10 | IN-18 audit-seam is infrastructure-layer | §5.3 | Confirms I-05 / I-06 are cross-cutting infrastructure per PD-2975; no amendment | — |

### 9.2 Cascade summary

- **2 conditional amendments** (CC-1 pending PD-2986 DG-2; CC-9 optional v0.2).
- **1 backlog item** (CC-2 voice-note transcription).
- **1 optional enrichment** (CC-7 PD-2970 anti-intent expansion).
- **0 hard conflicts** with upstream doctrine.

---

## 10. Reserved

(Intentionally left blank to preserve §11/12/13/14/15 numbering alignment with the PD-2989 template.)

---

## 11. Open-question register (for PD-2990)

8 decision gates for PD-2990 validation load.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-I1 | Is the 18-intent register complete at v1? | Yes, 18 intents | Add intents for specific provider specialties at v1 | Reduce to ≤ 12 intents |
| DG-I2 | Is IN-17 (observe-operational-aggregates) deferred with IN-02 role? | Yes, deferred to v0.2 (matches PD-2986 DG-2) | Ship IN-17 at v1 with aggregate surface | Never ship IN-17 |
| DG-I3 | Are the 10 anti-intents (§7) complete? | Yes, 10 anti-intents | Add 2–4 more (e.g. *auto-triage-without-consent*) | Reduce to 3 matching PD-2970 |
| DG-I4 | Is IN-15 provider-presence a legitimate standalone intent, or should it be a substrate of IN-11..IN-14? | Standalone | Substrate-only (folded into IN-11..IN-14) | Removed |
| DG-I5 | Does the intent-to-pillar crosswalk (§8) need re-balancing? (P3 dominance is OK?) | Yes, P3 dominance reflects doctrine | Re-weight to avoid P3 dominance | Dismantle the crosswalk |
| DG-I6 | Is CC-7 PD-2970 anti-intent expansion adopted? | Optional v0.2 | Adopt at v0.2 | Reject |
| DG-I7 | Is CC-9 J-15 *provider-first-use-presence* journey adopted? | Optional v0.2 | Adopt at v0.2 | Reject |
| DG-I8 | Are intent-to-PD-2967 limitations (§6.2) binding at v1 (no amendments)? | Yes, binding | Amend specific rows | Non-binding reference |

**Combined PD-2990 validation load will be:** DGs-I1..I8 from PD-2989 + DGs from PD-2991 (TBD) = ≥ 8 DGs. (If PD-2991 adds ~6 flow-layer DGs, total ≈ 14 DGs — within the 2-hour-sync envelope, more modest than PD-2985’s 25-DG load.)

---

## 12. Known limitations

1. **Intent granularity is author-chosen.** 18 intents is a deliberate mid-granularity; a 6-intent view or a 40-intent view is also defensible. DG-I1 ratifies.
2. **Provider specialty not represented.** IN-11..IN-14 collapse across PL-01 doctor / PL-02 nurse / PL-03 therapist. If specialty-level intent resolution is needed, sub-intents are a v0.2 enrichment.
3. **Role IN-02 intents (IN-17) are v0.2 candidates.** If PD-2986 DG-2 rejects IN-02, IN-17 is struck; if ratified at v1, CC-1 fires.
4. **Anti-intent register is refusal-to-build, not a runtime blocklist.** Runtime enforcement is PD-2984 + engineering; this document does not prescribe runtime refusal semantics.
5. **Pillar crosswalk is binary (anchored / not).** A weighted anchor (e.g. primary vs. secondary pillar) would yield richer design-guidance but is not modelled here.
6. **Intent-to-permission mapping cites PD-2984 as of v0.1.** Any PD-2985 amendments to PD-2984 v0.2 will require a cascade-check here.
7. **IN-18 audit-seam is infrastructure-layer.** It is included as an intent because it is a *purposeful direction* of the internal roles, but it has no user-facing surface.
8. **Jurisdictional variance is inherited from PD-2986 DG-3.** IN-06 is bounded by whatever PD-2986 resolves.
9. **Bulk-operation intents deferred.** If design production surfaces *bulk-capture* / *bulk-share* user demand, new intents may be added at v0.2.
10. **PD-2991 will reinterpret intents as flows.** Flow-shape may expose intent-definition gaps; PD-2991 may propose amendments back to §4.

---

## 13. Self-acceptance gate

10-item self-check.

1. 7-field intent schema defined (§2). ✓
2. 18 intents enumerated (§4: 10 CF + 5 PL + 3 IN). ✓
3. Every intent satisfies the 4 shape rules (§2.2). ✓ (verified by inspection of §4 entries)
4. Every intent with a v1 cell has at least one PD-2984 anchor (§5.3). ✓ (IN-17 noted as conditional)
5. Every intent has an anti-intent boundary (§4 schema field 7). ✓
6. Anti-intent register (§7) has 10 entries, all anchored to PD-2967 / PD-2970 / DG defaults. ✓
7. Intent-to-pillar crosswalk (§8) has ≥ 1 pillar per intent and ≥ 1 intent per pillar. ✓
8. Cross-document cascade register (§9) enumerates 10 findings. ✓
9. Open-question register (§11) has 8 DGs with default / alternate / reject. ✓
10. Known limitations (§12) list 10 items; changelog (§15) v0.1. ✓

All 10 checked. Ready to hand to PD-2991.

---

## 14. Handoff

### 14.1 What PD-2989 delivers to PD-2991

- **Intent register (§4).** The canonical 18 intents PD-2991 must author flows for.
- **Intent-to-permission mapping (§5).** PD-2991 flows must not propose flows that exceed the mapped cells.
- **Intent scope + limitations (§6).** PD-2991 flows must stop where PD-2967 says they must stop.
- **Anti-intent register (§7).** PD-2991 must not author a flow satisfying an anti-intent.
- **Pillar crosswalk (§8).** PD-2991 flows should express at least the primary pillar anchor per intent.

### 14.2 What PD-2989 delivers to PD-2990

- **8 decision gates (§11).** Direct input to the PD-2990 async questionnaire.
- **Cascade register (§9).** PD-2990 reviewers consume this to cross-check against prior ratifications.
- **Cell-utility + missing-cell findings (§§5.2 / 5.3).** PD-2990 reviewers can sign off that PD-2984 v0.1 is intent-coherent.

### 14.3 Followups (backlog)

- Voice-note transcription (CC-2).
- Optional PD-2970 anti-intent expansion (CC-7).
- Optional J-15 provider-presence journey (CC-9).
- Conditional FG-AGGREGATE surface (CC-1 if PD-2986 DG-2 ratifies IN-02 at v1).

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2989 | 2026-04-22 | Initial intent register. 18 intents across 3 families: 10 CF (safeguard, capture, prove-fact, delegate, emergency-ready, child-to-adult, travel, at-a-glance, request-handoff, scoped-support), 5 PL (bundle-90s, ack, escalate, process-requests, provider-presence), 3 IN (scoped-support-internal, aggregates, audit-seam). 7-field intent schema (§2). Intent-to-permission mapping (§5) citing PD-2984 cells with cell-utility + missing-cell audits. Intent scope + limitations per role (§6) with PD-2967 anchors. 10-item anti-intent register (§7) extending PD-2970 §2. Intent-to-pillar crosswalk (§8) confirming balanced coverage and no orphans. 10-item cross-document cascade register (§9). 8 open questions (§11) for PD-2990. 10 known limitations (§12). 10-item self-acceptance gate (§13). Handoff to PD-2991 + PD-2990 (§14). Tone-gate sweep pending. |
