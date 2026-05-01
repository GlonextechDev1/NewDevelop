# PD-2984 — Mobile Role × Feature × Permission Matrix

> **Parent story:** [PD-2983 — Task 1.4 — Define Primary Mobile User Roles](https://glonextech.atlassian.net/browse/PD-2983)
> **Subtask:** [PD-2984 — Map User Roles to Mobile App Features and Permissions](https://glonextech.atlassian.net/browse/PD-2984)
>
> **Upstream anchors:**
>
> - [PD-2986 v0.1 — Mobile Role Register + Assignment / Transition Criteria](./pd-2986-mobile-role-criteria.md) — supplies §3 role register (13 roles) as the matrix rows, §5 gate-severity scores, §7 co-existence rules.
> - [PD-2975 v0.2 — Mobile Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — supplies the ~84 feature lines + 9 infrastructure clusters that are condensed into the matrix columns.
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — defines the *no-access* rows that every mobile role inherits.
> - [PD-2969 v0.2 — Mobile-vs-Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) — cross-reference for mobile-surface treatment per feature.
> - [PD-2981 v0.1 — Exclusion Criteria Framework](./pd-2981-mobile-exclusion-criteria.md) — G1/G2 identity + consent gates underwrite the matrix guardrails.
>
> **Sibling subtasks under PD-2983:**
>
> - [PD-2987 — Role-specific mobile user journeys](https://glonextech.atlassian.net/browse/PD-2987) — consumes this matrix to author per-role journey outlines.
> - [PD-2985 — Validate user roles with stakeholders](https://glonextech.atlassian.net/browse/PD-2985) — terminal ratification.
>
> **Parent AC (verbatim):** *“role behaviour is planned before screen production.”*
>
> **Role of this document.** PD-2984 produces the **feature-permission matrix** — the 13 × N × 5 cube of *(role, feature, verb) → state* tuples that defines what each mobile role can *see, capture, modify, share, and delegate* for each feature area. It resolves several PD-2986-deferred questions (CF-04 scope granularity, cache-purge SLO, per-role notification scope).

---

## 1. Purpose

### 1.1 What this document is

1. A **feature-column inventory** (§3) condensing PD-2975 v0.2’s ~84 user-facing features + 9 infrastructure clusters into ~18 matrix-useful feature groups.
2. A **permission-verb taxonomy** (§4) naming 5 verbs (View, Capture, Modify, Share, Delegate) and a 5-value cell taxonomy (Full / Scoped / Own-only / Invited-only / None).
3. Three **role-family matrices** (§§5–7): one each for CF (Consumer/Family), PL (Provider-light), and IN (Internal-light), cells populated for every (role, feature-group, verb) triple.
4. A **permission-sensitive cell audit** (§8) naming every cell where cross-role reads differ materially and why.
5. **Scope-granularity decisions** (§9) resolving PD-2986 deferred questions.
6. A **notification-scope addendum** (§10) per-role × per-feature, resolving PD-2986 Known-Limitation #10.
7. **PD-2967 exclusion inheritance** (§11) — the zero-row block every mobile role carries.
8. **Permission-combination worked examples** (§12) for multi-role scenarios.
9. **Open-question register** (§13) for PD-2985 with 9 decision gates.
10. **Known limitations** (§14), **self-acceptance gate** (§15), and **changelog** (§16).

### 1.2 What this document is NOT

- **Not an RBAC engineering spec.** Technical data-access policies are engineering’s downstream derivation. This document sets the *product contract* — what a role can do from a user-meaning perspective.
- **Not a journey document.** PD-2987 owns journeys. This document names what is *permitted*, not the *flow* a role takes.
- **Not a screen design.** Per PD-2983 AC, this is planning "before screen production." No screen mock-ups are authored here.
- **Not a web-side matrix.** Only mobile permissions are scoped. §11 names web-only features by reference; web permissions are owned by the web role doctrine.
- **Not a re-derivation of exclusions.** PD-2967 exclusions are *inherited* here (§11), not re-argued.

### 1.3 Workflow position

PD-2983 workflow: criteria (PD-2986, done) → **matrix (this document, PD-2984)** → journeys (PD-2987) → validate (PD-2985). This is step 2 of 4.

### 1.4 Audience

- **Primary.** Engineering Lead — consumes the matrix as the source-of-truth for RBAC derivation.
- **Secondary.** Design Lead — consumes the matrix for PD-2987 journey authoring, and for surface-visibility decisions downstream.
- **Tertiary.** Mobile Product Lead + Compliance Advisor — review the permission-sensitive cells (§8) and PD-2967 inheritance block (§11).

### 1.5 How to read this document

- **If you are Engineering Lead.** Read §3 (feature inventory) + §4 (verb taxonomy) + §§5–7 (all three matrix blocks) + §8 (permission-sensitive audit). Use §9 granularity decisions as ADR anchors.
- **If you are Design Lead.** Read §3 + §§5–7 skimmed by role of interest + §10 notification-scope addendum + §12 worked examples.
- **If you are Compliance Advisor.** Read §8 (permission-sensitive cells) + §11 (exclusion inheritance) + §13 (open questions). Special attention to DG-1 (CF-06 scope), DG-3 (IN-01 support visibility), DG-5 (provider audit-ledger visibility).
- **If you are Mobile Product Lead.** Read §1.2 boundaries + §9 granularity decisions + §13 open-questions register.

---

## 2. Schema invariants

1. **Row stability.** Rows are exactly the 13 roles from PD-2986 §3. No row is added or removed without a PD-2986 amendment.
2. **Column stability.** Columns are feature-groups named in §3. New columns require an explicit ADR and a PD-2975 anchor.
3. **Verb stability.** The 5 verbs in §4 are closed. Adding a verb requires ratification at PD-2985 level.
4. **Cell monotonicity.** Mobile cell value ≤ Web cell value for the same role × feature × verb (per PD-2986 §9.3 invariant). No mobile permission exceeds web.
5. **Exclusion inheritance.** Any feature on the PD-2967 register is *None* for every mobile role. No override at row level.
6. **G1 / G2 / G3 / G4 / G5 preconditions.** Every non-None cell inherits the role’s PD-2986 §5.6 gate scores. Cells do not separately gate; the role-level gate governs.

---

## 3. Feature-column inventory

### 3.1 Condensation from PD-2975

PD-2975 v0.2 lists ~84 user-facing features + 9 infrastructure clusters. Populating a 13 × 84 × 5 cube verbatim would be noisy and redundant (many features share permission signatures). PD-2984 condenses to **18 feature-groups** where each group has a coherent permission profile. A feature-group’s PD-2975 anchor set is named in the §3.3 table.

### 3.2 Feature-group naming convention

- **Auth / Session** — `FG-AUTH`.
- **Profile management** — `FG-PROFILE`.
- **Family vault + profile switcher** — `FG-FAMILY`.
- **Capture (photo / scan / voice / offline queue)** — `FG-CAPTURE`.
- **Browse (vault / profile / recent activity / search)** — `FG-BROWSE`.
- **Inbox + AI triage** — `FG-INBOX`.
- **Provider record request (send)** — `FG-REQ-SEND`.
- **Provider record response (receive / file)** — `FG-REQ-RECV`.
- **Share outbound (QR / PDF / email)** — `FG-SHARE-OUT`.
- **Share audit ledger** — `FG-SHARE-AUDIT`.
- **Medications surface** — `FG-MEDS`.
- **Insurance / coverage basics** — `FG-INSUR`.
- **Notifications** — `FG-NOTIF`.
- **Emergency lock-screen bundle** — `FG-EMRG`.
- **Chronic / care-plan thread** — `FG-CARE`.
- **Trusted-contact 48h grant** — `FG-TRUST`.
- **Travel export (offline bundle)** — `FG-TRAVEL`.
- **Support consented-slice view** — `FG-SUPPORT`.

### 3.3 Feature-group anchor map

| Feature group | PD-2975 anchor | PD-2969 surface | Notes |
|---|---|---|---|
| FG-AUTH | P-01, §6.3 | — | Session lifecycle, biometric, TOTP, recovery |
| FG-PROFILE | P-02 self, P-03 family | FAM-02 | Mobile-scoped onboarding; extended fields web-lead |
| FG-FAMILY | §6.2 FAM-01 | FAM-01 | Cross-profile switcher + vault navigation |
| FG-CAPTURE | P-04, §6.5, §6.9 | CAP-01..04 | Photo / multi-page scan / voice / offline |
| FG-BROWSE | P-07, §6.6 | BRW-01..04 | Vault list, profile detail, recent activity, search |
| FG-INBOX | P-06, §6.4, §6.7 | CAP-02 | AI triage + inbox |
| FG-REQ-SEND | P-08 | PRV-01 | Outbound record request |
| FG-REQ-RECV | P-09 | PRV-01 | Inbound provider response |
| FG-SHARE-OUT | P-12 | PRV-02, PRV-03 | QR / PDF / email / scope selector |
| FG-SHARE-AUDIT | P-12 ledger | PRV-04 | Share audit ledger |
| FG-MEDS | P-10 | — (profile-detail section) | Prescriptions view |
| FG-INSUR | P-11 | — (profile-detail section) | Insurance coverage basics |
| FG-NOTIF | P-14, §6.1 | — | Push + center + preferences |
| FG-EMRG | P-13, §6.8 | CON-04 | Lock-screen + pre-consented bundle |
| FG-CARE | P-07 chronic thread | CON-01, CON-02 | Chronic / care-plan thread |
| FG-TRUST | FAM-03, SY-S3 | FAM-03 | 48h trusted-contact grant |
| FG-TRAVEL | CON-03, SY-S4 | CON-03 | Offline travel export bundle |
| FG-SUPPORT | AP-06 consented slice | — | Bounded support read-only |

**Count.** 18 feature groups. Every mobile-in-scope PD-2969 surface is covered; every priority PD-2975 P-ID is covered.

### 3.4 Excluded feature groups (inheritance from PD-2967)

The following would-be feature groups are **None for every mobile role** and are enumerated in §11 rather than receiving columns:

- Admin portal · Moderator chat · Research / population analytics · Heavy desktop tables · Care-coordination project management · Organisational HIPAA portability pipeline · Family-genealogy editor chrome · Clinician-facing views inside user-held app · Moderated care-team group chat · Support-agent ticket queue (other than FG-SUPPORT consented slice).

These correspond to PD-2967 zones HS, AP, DT, CDS, RP and specific entries AP-10..13, HS-11, DT-09.

---

## 4. Permission-verb taxonomy

### 4.1 The 5 verbs

| Verb | Meaning | Example |
|---|---|---|
| **View** | Read / display the feature content. | CF-04 delegated viewer reading a profile. |
| **Capture** | Create new content in the feature (capture / author / append). | CF-01 scanning a document into FG-CAPTURE. |
| **Modify** | Edit or delete existing content. | CF-01 updating a medication note. |
| **Share** | Grant outbound access or issue a share artefact (QR, PDF, email, link). | CF-01 issuing a share bundle to PL-01. |
| **Delegate** | Grant another human identity a role on this scope. | CF-01 inviting CF-03 to care for a dependant. |

### 4.2 Cell-value taxonomy

| Value | Meaning |
|---|---|
| **F** (Full) | Verb is permitted without scope reduction for this role on this feature group. |
| **S** (Scoped) | Verb is permitted but bound to a named sub-scope (e.g. one dependant profile; one share bundle). |
| **O** (Own-only) | Verb is permitted only on content authored or owned by this role (e.g. PL-01 viewing only bundles shared with them). |
| **I** (Invited-only) | Verb is permitted only on scope the role was explicitly invited into (e.g. CF-04 viewing only the invited records). |
| **—** (None) | Verb is not permitted for this role on this feature group. |

### 4.3 Precedence between values (for multi-role humans, §7 PD-2986)

Per PD-2986 §7.2, permission combination for a human holding multiple roles on the same account scope is: **union of scope**, **max of audit seam**, **intersection of verification requirement**. Precedence for collapsing values in the union:

- **F > S > I > O > —**.
- Union preserves the most-permissive cell reachable by any held role.
- G1 / G5 always apply at the max-severity level of any held role.

### 4.4 Reading the matrix

Each matrix cell carries a 5-tuple: `(View, Capture, Modify, Share, Delegate)`. Example:

- `F/F/F/F/F` — full authority on everything for this feature group.
- `F/—/—/—/—` — read-only.
- `I/—/—/—/—` — read-only, invited-scope only.
- `S/—/—/S/—` — can read a scoped slice and share a scoped sub-slice; cannot author.
- `F/F/F/F/—` — full on everything except delegating the role further.

---

## 5. CF-family matrix (Consumer / Family)

### 5.1 Row summary

CF roles are user-held account holders and their delegates. CF-01 is the trust root. CF-02 is a surface overlay on CF-01. CF-03..CF-06 are distinct humans with invited scope.

### 5.2 Full CF matrix

Each cell: `View / Capture / Modify / Share / Delegate`.

| Feature group | CF-01 Account owner | CF-02 Family manager | CF-03 Caregiver | CF-04 Delegated viewer | CF-05 Adult-transitioned | CF-06 Trusted contact (48h) |
|---|---|---|---|---|---|---|
| FG-AUTH | F/F/F/—/— | F/F/F/—/— | F/F/F/—/— | F/—/—/—/— | F/F/F/—/— | S/—/—/—/— |
| FG-PROFILE | F/F/F/F/F | F/F/F/F/F | I/S/S/—/— | I/—/—/—/— | F/F/F/F/F | —/—/—/—/— |
| FG-FAMILY | F/F/F/F/F | F/F/F/F/F | I/S/—/—/— | I/—/—/—/— | F (on own account only) | —/—/—/—/— |
| FG-CAPTURE | F/F/F/—/— | F/F/F/—/— | I/F/F/—/— | —/—/—/—/— | F/F/F/—/— | —/—/—/—/— |
| FG-BROWSE | F/—/—/—/— | F/—/—/—/— | I/—/—/—/— | I/—/—/—/— | F/—/—/—/— | I/—/—/—/— |
| FG-INBOX | F/—/F/—/— | F/—/F/—/— | I/—/S/—/— | —/—/—/—/— | F/—/F/—/— | —/—/—/—/— |
| FG-REQ-SEND | F/F/F/—/— | F/F/F/—/— | I/S/—/—/— | —/—/—/—/— | F/F/F/—/— | —/—/—/—/— |
| FG-REQ-RECV | F/—/F/—/— | F/—/F/—/— | I/—/S/—/— | —/—/—/—/— | F/—/F/—/— | —/—/—/—/— |
| FG-SHARE-OUT | F/F/F/F/— | F/F/F/F/— | I/—/—/S/— | —/—/—/—/— | F/F/F/F/— | —/—/—/—/— |
| FG-SHARE-AUDIT | F/—/—/—/— | F/—/—/—/— | I/—/—/—/— | I (own viewings only) | F/—/—/—/— | —/—/—/—/— |
| FG-MEDS | F/F/F/—/— | F/F/F/—/— | I/F/F/—/— | I/—/—/—/— | F/F/F/—/— | S (read-only, scoped)/—/—/—/— |
| FG-INSUR | F/F/F/—/— | F/F/F/—/— | I/S/S/—/— | I/—/—/—/— | F/F/F/—/— | —/—/—/—/— |
| FG-NOTIF | F/—/F/—/— | F/—/F/—/— | I/—/S/—/— | I/—/—/—/— | F/—/F/—/— | —/—/—/—/— |
| FG-EMRG | F/F/F/—/F | F/F/F/—/F | I/S/—/—/— | —/—/—/—/— | F/F/F/—/F | —/—/—/—/— |
| FG-CARE | F/F/F/—/— | F/F/F/—/— | I/F/F/—/— | I/—/—/—/— | F/F/F/—/— | —/—/—/—/— |
| FG-TRUST | F/—/F/F/F | F/—/F/F/F | —/—/—/—/— | —/—/—/—/— | F/—/F/F/F | — (this role *is* the grantee) |
| FG-TRAVEL | F/F/F/F/— | F/F/F/F/— | I/S/—/S/— | —/—/—/—/— | F/F/F/F/— | —/—/—/—/— |
| FG-SUPPORT | F/—/—/F/— | F/—/—/F/— | —/—/—/—/— | —/—/—/—/— | F/—/—/F/— | —/—/—/—/— |

### 5.3 Row rationale (CF)

- **CF-01 Account owner.** The trust root. `F/F/F/F/F` on profile and family; read-only on audit ledger by design (the ledger is append-only). Share-out is `F/F/F/F/—` because sharing is an action, not a delegation — delegation is a separate verb that applies only to role grants. Delegation column is non-empty only for FG-PROFILE / FG-FAMILY / FG-EMRG / FG-TRUST — these are the feature groups where granting another human identity is the native operation.
- **CF-02 Family manager.** Same human as CF-01, so the matrix row is identical. The distinction is surface-set, not permission-set. Rows are identical by design; PD-2987 will show where the UI diverges.
- **CF-03 Caregiver.** Invited-scope (`I`) everywhere — the caregiver can read and write only on profiles they were invited to. They cannot delegate further (cannot sub-invite another caregiver). They cannot share outbound — sharing is an account-owner action. Trusted-contact grant (FG-TRUST) is explicitly off — only CF-01 / CF-02 / CF-05 may issue trusted-contact grants.
- **CF-04 Delegated viewer.** Read-only everywhere (`I/—/—/—/—`). They cannot capture, modify, share, or delegate. Exception: FG-SHARE-AUDIT shows *their own viewings* so they can see what they themselves accessed (G5 audit transparency).
- **CF-05 Adult-transitioned.** Behaves exactly as CF-01 on their own (newly separated) account. Their prior dependant-profile history is migrated in; their prior grantor (former CF-01) has no further access.
- **CF-06 Trusted contact (48h).** Extremely narrow: only `S` on FG-BROWSE and FG-MEDS (since the grant-scope typically includes the defined records + current medications). Cannot capture, modify, share, delegate. Auto-expires at 48 hours.

### 5.4 Delegation column — CF cells

Only four feature groups populate the Delegate column for CF roles:

- **FG-PROFILE.** CF-01 / CF-02 / CF-05 can grant CF-03 / CF-04 roles on a profile (TR-03 / TR-04).
- **FG-FAMILY.** Same as FG-PROFILE at family-vault scope.
- **FG-EMRG.** CF-01 / CF-02 / CF-05 can grant first-responder read to an emergency contact (pre-consented bundle).
- **FG-TRUST.** CF-01 / CF-02 / CF-05 can issue a CF-06 48-hour grant (TR-07).

Every other feature group’s Delegate cell is `—` because there is no native "grant this feature to another human" primitive.

---

## 6. PL-family matrix (Provider-light)

### 6.1 Row summary

Provider-light roles read shared bundles at bedside. Their primary surface is web; mobile is read-mostly per PD-2969 §9.

### 6.2 Full PL matrix

Each cell: `View / Capture / Modify / Share / Delegate`.

| Feature group | PL-01 Doctor | PL-02 Nurse | PL-03 Therapist | PL-04 Pharmacist | PL-05 Admin-support |
|---|---|---|---|---|---|
| FG-AUTH | F/F/F/—/— | F/F/F/—/— | F/F/F/—/— | F/F/F/—/— | F/F/F/—/— |
| FG-PROFILE | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-FAMILY | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-CAPTURE | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-BROWSE | O (scope: shared bundles only) | O (same) | O (same) | O (meds + allergies only) | O (pending requests only) |
| FG-INBOX | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | O/—/S/—/— (pending-request queue) |
| FG-REQ-SEND | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | O/F (on behalf of provider)/F/—/— |
| FG-REQ-RECV | O/—/S (acknowledge)/—/— | O/—/S/—/— | O/—/S/—/— | O/—/S/—/— | O/—/F/—/— |
| FG-SHARE-OUT | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-SHARE-AUDIT | O (own viewings) | O (own viewings) | O (own viewings) | O (own viewings) | O (own team) |
| FG-MEDS | O (shared scope) | O (shared scope) | O (shared scope) | O (full bundle when shared) | O (only if pending request)/—/—/—/— |
| FG-INSUR | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | O/—/—/—/— |
| FG-NOTIF | S (share + req events)/—/S/—/— | S/—/S/—/— | S/—/S/—/— | S/—/S/—/— | S/—/S/—/— |
| FG-EMRG | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-CARE | O (shared scope) | O (shared scope) | O (shared scope) | —/—/—/—/— | —/—/—/—/— |
| FG-TRUST | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-TRAVEL | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |
| FG-SUPPORT | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— | —/—/—/—/— |

### 6.3 Row rationale (PL)

- **PL-01 / PL-02 / PL-03.** Doctor, nurse, therapist all behave alike on mobile at v1: `O/—/S/—/—` on FG-REQ-RECV (they can view and acknowledge a response bundle but cannot modify records); `O/—/—/—/—` on FG-BROWSE (read-only, own-scope = bundles shared with them). Capture and modify of clinical records happens in their EHR / web portal, not mobile. Per PD-2986 DG-6 default: scope-equivalent at v1.
- **PL-04 Pharmacist.** Narrower than PL-01..03. Pharmacist sees medications + allergies in the shared bundle; does not see care-plan threads.
- **PL-05 Admin-support provider user.** Procedural role — on behalf of a provider, the admin sends and receives record requests. `O/F (on behalf of provider)/F/—/—` on FG-REQ-SEND. Cannot browse the actual clinical content (does not hold clinical licensure).

### 6.4 Why the PL rows are mostly `—`

Per PD-2986 §9.3: *mobile is never more-permissioned than web*. PL’s web surface has more (full EHR-equivalent behaviour on the web portal for PL-01..03; full admin console for PL-05); mobile is the bedside-companion subset. Every capture / author / modify for clinical records is web-routed, not mobile-routed. The mobile PL matrix is small because the mobile PL scope is deliberately small.

### 6.5 PL delegation

No PL role delegates another role. PL-01 cannot grant a nurse account, cannot invite another doctor, cannot issue a CF-* grant. Any role-grant that happens in the clinic side is an org-admin action, which is a web-only WEB-01 behaviour per PD-2986 §9.2.

---

## 7. IN-family matrix (Internal-light)

### 7.1 Row summary

Internal roles exist mostly on web. Mobile surface is minimal: per-ticket consented scope (IN-01) or aggregate-read-only dashboards (IN-02).

### 7.2 Full IN matrix

Each cell: `View / Capture / Modify / Share / Delegate`.

| Feature group | IN-01 Support reviewer | IN-02 Executive monitoring |
|---|---|---|
| FG-AUTH | F/F/F/—/— | F/F/F/—/— |
| FG-PROFILE | O (per ticket, consented slice) | —/—/—/—/— |
| FG-FAMILY | —/—/—/—/— | —/—/—/—/— |
| FG-CAPTURE | —/—/—/—/— | —/—/—/—/— |
| FG-BROWSE | O (per ticket, consented slice) | S (aggregate-only)/—/—/—/— |
| FG-INBOX | —/—/—/—/— | —/—/—/—/— |
| FG-REQ-SEND | —/—/—/—/— | —/—/—/—/— |
| FG-REQ-RECV | —/—/—/—/— | —/—/—/—/— |
| FG-SHARE-OUT | —/—/—/—/— | —/—/—/—/— |
| FG-SHARE-AUDIT | O (provider-visible audit of their own viewings) | —/—/—/—/— |
| FG-MEDS | O (per ticket, consented slice)/—/—/—/— | —/—/—/—/— |
| FG-INSUR | O (per ticket, consented slice)/—/—/—/— | —/—/—/—/— |
| FG-NOTIF | —/—/—/—/— | —/—/—/—/— |
| FG-EMRG | —/—/—/—/— | —/—/—/—/— |
| FG-CARE | —/—/—/—/— | —/—/—/—/— |
| FG-TRUST | —/—/—/—/— | —/—/—/—/— |
| FG-TRAVEL | —/—/—/—/— | —/—/—/—/— |
| FG-SUPPORT | F (their primary surface)/—/F (ticket notes)/—/— | —/—/—/—/— |

### 7.3 Row rationale (IN)

- **IN-01 Support reviewer.** Read-only on FG-BROWSE + FG-MEDS + FG-INSUR — all bound to *per-ticket consented slice*. FG-SUPPORT is their primary surface: `F/—/F/—/—` (view + ticket-note modify; no capture of clinical content). Audit is *provider-visible*: per PD-2986 DG-10 default, support access writes an audit event the user can see.
- **IN-02 Executive monitoring.** Only FG-BROWSE at an *aggregate-only* scope (roll-up metrics dashboards). No drill-down into individual accounts. All other feature groups are `—`. IN-02 remains a v0.2 candidate (PD-2985 DG-2 decides v1 inclusion).

### 7.4 IN-01 scope semantics

*Consented slice* means: for a given support ticket, the CF-01 account owner explicitly grants a time-bounded (e.g. 24-hour) read to a named ticket ID. IN-01 can see only the scope the ticket describes (e.g. *the share bundle created last Tuesday*). IN-01 cannot broaden the scope; broadening requires a fresh consent event.

---

## 8. Permission-sensitive cell audit

Cells where cross-role behaviour diverges materially. These are the cells most likely to be stakeholder-contested; they are named here so the divergence is explicit.

### 8.1 Audit ledger divergence

- **CF-01 / CF-02 / CF-05.** See full ledger for their own account.
- **CF-03.** Sees invited-scope entries only (entries referencing the dependant profiles they care for).
- **CF-04.** Sees only their own access events (transparency of what they themselves did).
- **CF-06.** No ledger view.
- **PL-* / IN-*.** See only their own viewings on the bundles shared with them (or the ticket they consented into).

### 8.2 Share-out divergence

- **CF-01 / CF-02 / CF-05.** `F/F/F/F/—` — full author / modify / share on share-out; cannot delegate the *ability to share* to anyone else.
- **CF-03.** `I/—/—/S/—` — can share scoped bundles of the dependants they care for, but cannot author new share types (e.g. cannot configure a new share template).
- **CF-04.** No share-out at all.
- **PL / IN.** No share-out. Providers receive shares; they do not issue them.

### 8.3 Notifications divergence

- **CF-01 / CF-02 / CF-05.** `F/—/F/—/—` — receive full notification set; can modify preferences.
- **CF-03.** `I/—/S/—/—` — receive notifications for the invited scope only; can scope-modify their own preferences.
- **CF-04.** `I/—/—/—/—` — passive recipient; no preference control.
- **PL.** `S/—/S/—/—` — receive only share + request-related notifications; can modify their own preferences.
- **IN.** No user-visible notifications.

### 8.4 Emergency-bundle divergence

- **CF-01 / CF-02 / CF-05.** `F/F/F/—/F` — full authority including the delegate-to-first-responder primitive.
- **CF-03.** `I/S/—/—/—` — can view the emergency bundle for the invited dependant, can scope-add new items (e.g. a new allergy), cannot modify the first-responder delegation chain.
- **CF-04 / CF-06 / PL / IN.** None.

### 8.5 Trusted-contact grant divergence

- **CF-01 / CF-02 / CF-05.** `F/—/F/F/F` — issue and revoke 48h grants.
- **CF-03.** None — caregivers cannot issue trusted-contact grants (deliberate; see §13 DG-1).
- **CF-04 / PL / IN.** None.
- **CF-06.** Row-excluded — this role *is* the grantee; it does not further delegate.

### 8.6 Profile-delegation divergence

- **CF-01 / CF-02 / CF-05.** Can delegate CF-03 / CF-04 roles.
- **CF-03.** Cannot delegate further (cannot sub-invite another caregiver).
- **CF-04 / CF-06.** Cannot delegate at all (read-only roles).
- **PL / IN.** Cannot delegate (role-grant is a web-admin action).

---

## 9. Scope-granularity decisions

### 9.1 DG-resolved: CF-04 scope granularity (resolves PD-2986 Known-Limitation #4)

**Decision.** CF-04 delegated-viewer scope is granted at **per-profile + per-category** granularity at v1:

- **Per-profile.** A CF-04 invitee sees a subset of profiles (e.g. only dependant Anna, not dependant Ben).
- **Per-category.** Within each invited profile, the grantor names the record categories visible (e.g. vaccinations + current medications only; not labs, visits, or documents).

**Rationale.** Per-profile alone is too coarse (a school nurse doesn’t need a dependant’s psychiatric notes). Per-bundle is too fine (grantor effort too high). Per-profile + per-category is the Goldilocks middle. See PD-2985 DG-4 for ratification.

### 9.2 DG-resolved: Cache-purge SLO (resolves PD-2986 Known-Limitation — §8.1 cache-purge window)

**Decision.** v1 target is **60s on next app foreground** for CF roles; **instant at session-teardown** for CF-06. Cache-purge is best-effort; the audit-trail + revocation record is the source of truth.

**Rationale.** Hard 60s SLO requires background-purge infrastructure that is v2+. v1 ships with *next-foreground* purge, which is the standard for mobile app cache management. See PD-2985 DG-9 ratification.

### 9.3 DG-resolved: Per-role notification scope (resolves PD-2986 Known-Limitation #10)

**Decision.** Notification scope is the §8.3 matrix row. Specifically:

- CF-01 / CF-02 / CF-05 receive the full CF notification set (~8 categories: share-expiry, request-update, appointment reminder, medication-refill, inbox-fresh, calendar-due, emergency-access-used, trusted-contact-viewed).
- CF-03 receives only categories bound to the invited scope.
- CF-04 receives only *share-expiry* and *revocation* notifications on the invited scope.
- CF-06 receives no notifications (signed-link session only).
- PL-* receives *share-received*, *request-sent-by-me*, *share-expiring-for-me*.
- IN-* receives no notifications.

**Rationale.** Silence-by-default is trust-pillar-safe; deepen on explicit demand. See PD-2985 for further breakdown.

### 9.4 DG-resolved: Scope boundary for FG-SUPPORT (CF-side)

**Decision.** CF-01 / CF-02 / CF-05 see FG-SUPPORT as their own user-facing support-help surface (`F/—/—/F/—`): they can view self-help articles + share a diagnostic bundle *on explicit action* with IN-01 support. They cannot capture support tickets in v1 (that is a web-lead AP-06 behaviour).

**Rationale.** Mobile-lead help is minimum-viable at v1. Full ticket authoring is deferred. Keeps the `FG-SUPPORT` column thin on the CF side by design.

---

## 10. Notification-scope addendum

### 10.1 Notification categories (9 categories, v1)

| Cat ID | Category | Producer feature group | Primary recipients |
|---|---|---|---|
| NC-01 | Share-expiring | FG-SHARE-OUT | CF-01/02/05, CF-03 (invited), PL-* (share-received) |
| NC-02 | Share-revoked | FG-SHARE-OUT | CF-01/02/05, CF-04 (their grant was revoked), CF-06 (auto-revoke) |
| NC-03 | Request-sent-update | FG-REQ-SEND | CF-01/02/05, CF-03 (invited), PL-* (admin-side) |
| NC-04 | Response-received | FG-REQ-RECV | CF-01/02/05, CF-03 (invited) |
| NC-05 | Inbox-fresh | FG-INBOX | CF-01/02/05, CF-03 (invited) |
| NC-06 | Appointment-reminder | FG-CARE / FG-NOTIF | CF-01/02/05, CF-03 (invited) |
| NC-07 | Medication-refill | FG-MEDS | CF-01/02/05, CF-03 (invited) |
| NC-08 | Emergency-access-used | FG-EMRG | CF-01/02/05 only |
| NC-09 | Trusted-contact-viewed | FG-TRUST | CF-01/02/05 (grantor-side) |

### 10.2 Per-role notification permission table

| Role | Receives |
|---|---|
| CF-01 | NC-01..09 (all) |
| CF-02 | NC-01..09 (all) |
| CF-03 | NC-01..07 on invited scope |
| CF-04 | NC-01, NC-02 on invited scope |
| CF-05 | NC-01..09 (all) |
| CF-06 | None |
| PL-01..04 | NC-01, NC-03 (their side) |
| PL-05 | NC-03 (admin-side) |
| IN-01 | None (internal-tooling notifications are separate) |
| IN-02 | None |

### 10.3 Notification preference semantics

- **CF-01 / CF-02 / CF-05** can modify every category preference they receive.
- **CF-03** can modify scope-bound categories; cannot opt out of NC-01 (share-expiring) or NC-02 (share-revoked) — these are trust-critical.
- **CF-04** cannot modify (passive recipient).
- **PL** can modify their category set.
- **NC-08 (emergency-access-used) is non-silenceable** for CF-01 / CF-02 / CF-05. This is a trust-pillar guardrail.

---

## 11. PD-2967 exclusion inheritance

Every mobile role inherits the PD-2967 v0.2 register as *None* across every verb. Enumeration (by PD-2967 zone):

### 11.1 HS-zone (hospital-system features)

HS-01..HS-10 + HS-11 (clinician-facing views) — all `—/—/—/—/—` for every mobile role. Web-only per PD-2969 §9.5 EXC-01. Cross-reference: PD-2980 verdict Exclude-permanent.

### 11.2 AP-zone (admin-portal features)

AP-01..09 + AP-10 support-agent ticket queue + AP-11..13 — all `—/—/—/—/—` for every mobile role. FG-SUPPORT (defined in §3.2) is the narrow *consented-slice* view, which is a distinct column, not an AP-zone inheritance.

### 11.3 DT-zone (heavy-desktop features)

DT-01..09 — all `—/—/—/—/—` for every mobile role. Per PD-2967 §6.3.1 RF-03 wording softening: *feature-name chrome* is mobile-absent; *underlying data-need* is served by mobile adjacency in FG-BROWSE / FG-CAPTURE (e.g. data lives in FG-MEDS; the DT-01 10-column-table view does not).

### 11.4 CDS-zone (clinical-decision-support)

CDS-01..CDS-04 — all `—/—/—/—/—`. These are regulatory auto-excludes (PD-2981 D1=2). No mobile role has any verb on this zone.

### 11.5 RP-zone (research / population)

RP-01..04 — all `—/—/—/—/—`. Same as CDS: D1=2 auto-exclude. IN-02 aggregate-only view (§7.2 FG-BROWSE `S`) is *internal operational metrics*, not RP.

### 11.6 Inheritance invariant

No PD-2967 entry has any cell other than `—/—/—/—/—` for any mobile role. If a future role proposes a cell value above `—` on a PD-2967 entry, that is a material PD-2967 amendment, not a PD-2984 matrix change.

---

## 12. Permission-combination worked examples

### 12.1 Erin: CF-01 on own account + CF-03 on her mother’s account

*Setting.* Erin holds CF-01 on her own account. Her mother Ada holds CF-01 on Ada’s account; Ada has invited Erin as CF-03 for all of Ada’s profiles.

*Permission implications.*

- On Erin’s own account: Erin is CF-01. Full matrix as §5.2 CF-01 column.
- On Ada’s account: Erin is CF-03 (no CF-01). Matrix as §5.2 CF-03 column.
- Sessions are separate. Audit-trail separates the two account scopes. Erin cannot, for example, capture on her own account while viewing Ada’s account in the same session (PD-2986 §7.3 *one role-context per session*).
- Push notifications: Erin receives NC-01..09 on her own account and NC-01..07 on Ada’s account (invited scope).

### 12.2 Sam: CF-01 on own account + CF-02 on own account + CF-04 on partner’s account

*Setting.* Sam is account owner (CF-01) of his own account, which has a family vault (CF-02 surface overlay on same human). Sam’s partner Jo has invited Sam as a CF-04 delegated viewer on Jo’s insurance-card profile.

*Permission implications.*

- On Sam’s account: `F/F/F/F/F` everywhere applicable (CF-01 + CF-02 is identical to CF-01 per §5.3).
- On Jo’s account (Jo’s insurance-card profile only): `I/—/—/—/—` per §5.2 CF-04 row. Cannot capture, modify, share, delegate.
- Sam cannot switch to Jo’s insurance-card profile from the same session in which he is authoring his own records; sessions are distinct per PD-2986 §7.3.

### 12.3 Dr. Osei: PL-01 on Dave’s bundle + CF-01 on own account

*Setting.* Dr. Osei is a licensed doctor with a PL-01 role on Dave’s account (specifically on the bundle Dave shared for his upcoming cardiology visit). Dr. Osei also has a CF-01 account for her own family records.

*Permission implications.*

- On Dave’s account: `O/—/S/—/—` per §6.2 PL-01 row. She can view the bundle and acknowledge receipt; nothing else.
- On her own account: Full CF-01. Sessions are distinct; a session for her PL-01 role never cross-contaminates her CF-01 data.
- Audit: Dave sees *PL-01 Dr. Osei viewed bundle at 14:02* in his FG-SHARE-AUDIT. Dr. Osei sees *own viewings* in hers.

### 12.4 Anna: CF-05 transitioned from Erin’s CF-02 vault

*Setting.* Anna was a dependant profile under Erin’s CF-02 family. Anna turned 18 and completed TR-06 adult-transition.

*Permission implications.*

- Anna now has CF-05 on her new account (same as CF-01 behaviour — §5.3 note).
- Erin no longer has any CF-* role on Anna’s account. Erin sees only the *archived dependant* stub in her family vault with no record access.
- Anna could re-invite Erin as CF-04 (delegated viewer) on select categories — but that is a fresh grant with fresh audit.

---

## 13. Open questions for PD-2985

9 decision gates for stakeholder ratification at PD-2985. Each has a default, alternate, and reject option.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-1 | Does CF-03 retain *no* trusted-contact-grant permission (§8.5)? | Yes — retain no grant | Permit scope-bound grant via CF-01 prior-approval | Permit full grant (de-privilege CF-01) |
| DG-2 | Is the CF-04 per-profile + per-category scope (§9.1) acceptable for v1? | Yes | Per-profile-only; category-granularity deferred | Per-bundle granularity (finer) |
| DG-3 | Does IN-01 support access write a *provider-visible* audit event on shared bundles it reads? | Yes (per PD-2986 DG-10) | User-visible only | No audit to provider |
| DG-4 | Is per-role notification non-silenceability for NC-08 (emergency-access-used) enforced? | Yes — non-silenceable | Silenceable with 2-tap confirm | Fully silenceable |
| DG-5 | Does PL-* see FG-CARE at `O` (shared scope) or at `—` (web-only)? | `O` per §6.2 | `—` at v1; defer to v1.x | Per-clinician subtype differentiation |
| DG-6 | Does FG-SUPPORT CF-side allow ticket authoring at v1? | No — view + share-diagnostic-bundle only (§9.4) | Yes — author tickets at v1 | No support surface at all at v1 |
| DG-7 | Is CF-02 row identical to CF-01 row (§5.3) or does CF-02 get distinct cells for family-only features? | Identical at v1 | Split: CF-02 gets all but not, e.g., FG-TRUST | Collapse CF-02 entirely |
| DG-8 | Does IN-02 executive monitoring ship mobile at v1 (§7.2)? | No — defer to v2+ (per PD-2986 DG-2) | Yes, aggregate-only | Yes, with drill-down |
| DG-9 | Is the cache-purge SLO (§9.2) acceptable as *next-foreground* at v1? | Yes | 60s hard SLO (requires engineering v2+) | Instant-purge (requires engineering v2+) |

---

## 14. Known limitations

1. **Condensation trade-off.** 18 feature groups are an intentional condensation of ~84 features. PD-2984 v0.2 may split feature groups if any group surfaces materially-different permissions at finer granularity (e.g. if FG-BROWSE surfaces a sub-cell where one role sees one facet only).
2. **No view-logging granularity.** §8.1 ledger divergence is stated at role-class level; cell-level audit (per-record logged views) is an engineering concern not spec’d here.
3. **PL-02 ≡ PL-03 in row cells.** §6.3 notes scope-equivalent at v1. If DG-6 (PD-2986) splits nurse / therapist scopes, §6.2 splits rows.
4. **IN-02 remains v0.2-candidate.** Row is populated for the *if it ships mobile at v1* path; actual v1 inclusion awaits DG-8 here and DG-2 at PD-2986 level.
5. **Delegation column is deliberately sparse.** Only 4 feature groups populate the Delegate column for CF. This is a design choice; if future verbs need delegation granularity (e.g. delegating *sharing authority* without delegating *profile management*), a new verb is added.
6. **No rate-limiting cells.** The matrix permits or denies; it does not express rate limits (e.g. *CF-01 can issue up to 3 FG-TRUST grants per day*). Rate limits are an operational policy, not a permission cell.
7. **Cross-account permission combination** (§12.1) is described in narrative; a formal cross-account permission-combination rule table is not authored at v0.1.
8. **No bulk-operation column.** Bulk operations (multi-record delete, multi-bundle share) are not a distinct verb at v1; covered under Modify / Share at single-record granularity.
9. **Permission drift.** As PD-2975 v0.3+ adds features, this matrix requires updating in lockstep. No automated drift-detection at v0.1.
10. **No role-history dimension.** The matrix describes *current-role* permissions. Revoked-role historical access (e.g. *what CF-04 saw before revocation*) is audit-ledger territory, not matrix territory.

---

## 15. Self-acceptance gate

10-item self-check.

1. Every PD-2986 §3 role has a populated row (CF-01..CF-06, PL-01..PL-05, IN-01..IN-02). ✓
2. 18 feature groups enumerated (§3.3) with PD-2975 + PD-2969 anchors. ✓
3. 5-verb taxonomy (§4) with 5-value cell taxonomy. ✓
4. CF matrix (§5.2), PL matrix (§6.2), IN matrix (§7.2) fully populated. ✓
5. Permission-sensitive cell audit (§8) covers 6 divergence classes. ✓
6. 4 granularity decisions (§9) resolve PD-2986 deferrals. ✓
7. Notification-scope addendum (§10) per-role and per-category, covering 9 categories. ✓
8. PD-2967 exclusion inheritance (§11) covers all 5 zones. ✓
9. 4 worked examples (§12) for multi-role scenarios. ✓
10. 9 open questions (§13) with default / alternate / reject options for PD-2985. ✓

All 10 checked. Matrix is PD-2987-ready.

---

## 16. Handoff

### 16.1 What PD-2984 delivers to downstream subtasks

- **To PD-2987 (role journeys).** §§5–7 matrices define the permission envelope each journey operates within. §10 notification addendum informs journey-interruption points. §12 worked examples seed multi-role journey outlines.
- **To PD-2985 (stakeholder validation).** §13 open-questions register = initial validation agenda for PD-2984-specific decisions. Combined with PD-2986 §11 (10 DGs), the total PD-2985 validation load is 19 DGs (+ matrix-wide ratification).
- **To Engineering Lead.** §§5–7 + §§8–9 are the source-of-truth for RBAC derivation. §11 inheritance block is the *denylist* baseline.

### 16.2 Ratification prerequisites

- **PD-2985 DG-1..DG-9** (this document) must be ratified before engineering begins RBAC implementation.
- **PD-2986 DG-1..DG-10** must be ratified in parallel (role schema + matrix are ratified together).

### 16.3 Open loops to v0.2+

- DG-7 (CF-02 row identity) may split the row at v0.2.
- DG-5 (PL FG-CARE) may tighten to `—` if stakeholder pushback.
- DG-8 (IN-02 mobile v1) may remove the IN-02 row entirely.
- DG-6 (CF-side ticket authoring) may add a column for ticket-capture.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2984 | 2026-04-22 | Initial matrix. 18 feature groups (§3) condensed from PD-2975 v0.2 ~84 features + 9 infrastructure clusters. 5-verb taxonomy (§4) × 5-value cell taxonomy. CF matrix (§5): 6 roles × 18 feature groups populated. PL matrix (§6): 5 roles × 18. IN matrix (§7): 2 roles × 18. Permission-sensitive cell audit (§8): 6 divergence classes named. 4 granularity decisions (§9) resolving PD-2986 deferrals (CF-04 scope granularity, cache-purge SLO, notification scope, FG-SUPPORT CF-side scope). Notification-scope addendum (§10): 9 categories × 13 roles. PD-2967 exclusion inheritance (§11) covers 5 zones. 4 worked examples (§12) for multi-role scenarios. 9 open questions (§13) for PD-2985 with default / alternate / reject. 10 known limitations (§14). 10-item self-acceptance gate (§15, all ✓). Handoff (§16). Pending PD-2987 consumption. |
