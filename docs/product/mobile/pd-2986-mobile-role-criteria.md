# PD-2986 — Mobile Role Register + Assignment / Transition Criteria

> **Parent story:** [PD-2983 — Task 1.4 — Define Primary Mobile User Roles](https://glonextech.atlassian.net/browse/PD-2983)
> **Subtask:** [PD-2986 — Establish Criteria for Assigning and Transitioning Roles](https://glonextech.atlassian.net/browse/PD-2986)
>
> **Sibling subtasks under PD-2983 (downstream consumers):**
>
> - [PD-2984 — Map User Roles to Mobile App Features and Permissions](https://glonextech.atlassian.net/browse/PD-2984) — will use the §3 role register as rows in its feature × role × permission matrix.
> - [PD-2987 — Define Role-Specific Mobile User Journeys](https://glonextech.atlassian.net/browse/PD-2987) — will use the §3 register + §6 transition model as journey anchors.
> - [PD-2985 — Validate User Roles and Behaviours with Stakeholders](https://glonextech.atlassian.net/browse/PD-2985) — terminal validation.
>
> **Upstream anchors:**
>
> - [PD-2970 v0.1 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) — four identity pillars (capture, access, continuity, trust) and four primary intents (vault companion, family organizer, provider interaction, continuity tool).
> - [PD-2968 v0.2 — Mobile Use Cases](./pd-2968-mobile-use-cases.md) — *Actor* field in every use case names the role in prose; this document formalises those actors into a canonical register.
> - [PD-2981 v0.1 — Exclusion Criteria Framework](./pd-2981-mobile-exclusion-criteria.md) — D3 audience dimension is the primary audience-fit guardrail and is inherited here.
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — AP-06, AP-10..13, HS-11 each constrain role-specific surfaces; §9 records the role-asymmetry consequences.
> - [PD-2969 v0.2 — Mobile-vs-Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) — §9 role-asymmetry table cross-references platform treatments.
>
> **Parent AC (verbatim):** *“role behaviour is planned before screen production.”*
>
> **Role of this document.** PD-2986 is the **foundational schema** for PD-2983. It authors the canonical **role register** (§3), the **assignment criteria** (§5), the **transition model** (§6), the **co-existence rules** (§7), and the **revocation / expiry contract** (§8). The downstream subtasks consume these artefacts.

---

## 1. Purpose

### 1.1 What this document is

A **role-schema document**. It establishes:

1. A canonical **role register** of 12 v1 roles + 1 v0.2 candidate, each with a stable ID, family membership, 8-field schema entry, and PD-2970 pillar alignment.
2. A **5-gate assignment model** (identity verification, consent, organisational affiliation, scope / permission, audit-trail) with 0 / 1 / 2 severity scoring per role.
3. A **transition model** of 8 canonical transitions between roles with triggers, preconditions, reversibility flags, and audit-event names.
4. **Co-existence rules** describing which roles may accumulate on a single account, which are mutually exclusive, and how permissions combine.
5. A **revocation + expiry contract** — especially for time-boxed roles (trusted-contact 48h, scoped export bundles).
6. A **mobile-vs-web role-asymmetry** table (§9) cross-referencing PD-2969.
7. **Worked examples** (§10) — 4 realistic role-journey narratives.
8. **Open-question register** for PD-2985 validation.

### 1.2 What this document is NOT

- **Not a features × roles matrix.** That is PD-2984. This document only defines role identity and lifecycle; feature-permission mapping comes next.
- **Not a journey document.** That is PD-2987. This document references journeys only as *preconditions* for transitions.
- **Not a UI-authentication spec.** Screen-level sign-in flows are not authored here; the assignment criteria describe *what gates must be satisfied*, not *what screens look like*.
- **Not a web-side role doctrine.** The web product has a broader role set (admin portal, moderator, analyst, etc.). §9 names web-only roles by reference; their lifecycle is out of scope for this subtask.
- **Not a RBAC engineering spec.** Engineering will derive the technical permission model from PD-2984; this document sets the product contract.

### 1.3 Workflow position

PD-2983 runs a four-step workflow: **criteria (this document, PD-2986) → features/permissions (PD-2984) → journeys (PD-2987) → validate (PD-2985)**. This document is step 1 — *criteria*. On PD-2985 close, PD-2983 closes.

### 1.4 Audience

- **Primary.** Engineering Lead + Mobile Product Lead who will consume §3 register + §6 transition model for PD-2984 authoring.
- **Secondary.** Design Lead who will consume §3 register + §6 transitions for PD-2987 role-specific journeys.
- **Tertiary.** Compliance Advisor + Clinical-Ops Lead reviewing regulatory / clinical posture of provider-light roles and internal roles at PD-2985.

### 1.5 How to read this document

- **If you are authoring PD-2984.** Read §3 (register) + §4 (family rationale) + §7 (co-existence). That is sufficient input for the features × roles matrix.
- **If you are authoring PD-2987.** Read §3 (register) + §6 (transitions) + §8 (revocation) + §10 (worked examples).
- **If you are the Compliance Advisor.** Read §5 (assignment gates, especially G1 identity verification + G3 org-affiliation), §8 (revocation), and §11 (open questions) for the regulatory posture.
- **If you are the Clinical-Ops Lead.** Read §3.3 (Provider-light family) + §9 (role asymmetry) + HS-11 cross-reference in §11.

---

## 2. Role-register schema

Every entry in §3 follows this 8-field schema.

| Field | Description |
|---|---|
| **Role ID** | Stable identifier (e.g. `CF-01`, `PL-03`, `IN-02`). Family prefix + two-digit suffix. Never renumbered. |
| **Name** | Canonical display name used in PD-2968 Actor prose and in PD-2984 / PD-2987 downstream. |
| **Family** | One of `CF` Consumer / Family, `PL` Provider-light, `IN` Internal-light. |
| **Short description** | One-sentence definition; what this role *is* on the mobile product. |
| **PD-2968 actor mapping** | Which PD-2968 actor phrases resolve to this role (enables canonical crosswalk). |
| **Pillar alignment** | PD-2970 §5 pillars this role primarily serves (Capture / Access / Continuity / Trust) with primary / secondary weights. |
| **Mobile surface posture** | One of `Full mobile` / `Read-mostly mobile` / `Scoped mobile` / `Web-only (no mobile surface)`. Names the v1 surface depth for this role. |
| **v1 status** | `Ratified v1` / `v0.2 candidate` / `v2+ deferred`. Tracks which roles ship at v1. |

### 2.1 Family prefixes

- **`CF`** — Consumer / Family. User-held account holders and their delegates.
- **`PL`** — Provider-light. Healthcare provider roles with a **read-mostly** mobile-light mode. Their *primary* surface remains the web portal (see PD-2969 §9.4).
- **`IN`** — Internal-light. Internal staff roles with **very limited** mobile surface (usually read-only monitoring or escalation only).

### 2.2 Schema invariants

1. **Every Role ID is unique** and never re-used even after deprecation (stable long-term contract for PD-2984 permission rows).
2. **Every role has exactly one family.** Dual-family roles are split into two entries.
3. **Every role declares at least one PD-2970 pillar alignment.** No role is pillar-agnostic.
4. **Every role declares a mobile-surface posture.** Web-only roles (e.g. admin portal) are noted in §9 but not enrolled as PD-2986 entries.
5. **Every role declares a v1 status.** Only `Ratified v1` roles enter PD-2984 v1 scope; `v0.2 candidate` roles go to PD-2985 for ratification.

---

## 3. Role register

### 3.1 Summary table

| Role ID | Name | Family | Surface posture | v1 status | Pillars |
|---|---|---|---|---|---|
| CF-01 | Account owner | CF | Full mobile | Ratified v1 | Capture / Access / Continuity / Trust (all primary) |
| CF-02 | Family manager | CF | Full mobile | Ratified v1 | Capture (primary) / Access (primary) / Trust (secondary) |
| CF-03 | Caregiver (primary) | CF | Full mobile | Ratified v1 | Capture (primary) / Access (primary) / Continuity (secondary) |
| CF-04 | Delegated viewer (scoped) | CF | Read-mostly mobile | Ratified v1 | Access (primary) / Trust (secondary) |
| CF-05 | Adult-transitioned profile holder | CF | Full mobile | Ratified v1 | Continuity (primary) / Trust (primary) / Access (secondary) |
| CF-06 | Trusted contact (48h) | CF | Scoped mobile | v0.2 candidate | Trust (primary) / Access (primary) |
| PL-01 | Doctor (mobile-light) | PL | Read-mostly mobile | Ratified v1 | Access (primary) / Trust (secondary) |
| PL-02 | Nurse (mobile-light) | PL | Read-mostly mobile | Ratified v1 | Access (primary) / Capture (secondary) |
| PL-03 | Therapist (mobile-light) | PL | Read-mostly mobile | Ratified v1 | Access (primary) / Continuity (secondary) |
| PL-04 | Pharmacist (mobile-light) | PL | Scoped mobile | Ratified v1 | Access (primary) / Trust (secondary) |
| PL-05 | Admin-support provider user | PL | Scoped mobile | Ratified v1 | Access (primary) |
| IN-01 | Support reviewer | IN | Scoped mobile | Ratified v1 | Trust (primary) — on behalf of users |
| IN-02 | Executive monitoring | IN | Scoped mobile | v0.2 candidate | (internal-operations only) |

**Count.** 13 entries: 11 ratified v1 + 2 v0.2 candidates (CF-06, IN-02). Parent description lists 12; the v0.2 addition (CF-06) follows the PD-2968 v0.2 SY-S3 / PD-2977 WL-02 trusted-contact use case.

### 3.2 Cluster CF — Consumer / Family

#### CF-01 — Account owner

- **Family.** CF.
- **Short description.** The primary human identity attached to the account. Holds root entitlement, pays the bill, owns self-profile records, and is the only role that can grant or revoke CF-02..CF-06.
- **PD-2968 actor mapping.** *adult user*, *account owner on first install* (SY-S1), *adult user registering as a new patient* (VC-P1), *adult user auditing their share history* (PI-S1), *adult user setting up the app on a new physical device* (CO-P1).
- **Pillar alignment.** Capture (primary), Access (primary), Continuity (primary — survives device change per CO-P1), Trust (primary — is the trust root).
- **Mobile surface posture.** Full mobile.
- **v1 status.** Ratified v1.

#### CF-02 — Family manager

- **Family.** CF.
- **Short description.** An account owner who additionally manages one or more dependant profiles (children, minors, older parents under their care). Same human identity as CF-01; the *family-manager* label names the added surface set (family-vault navigation, per-dependant profile management).
- **PD-2968 actor mapping.** *parent caregiver* (FO-P1, FO-S1, FO-S2), *adult-child caregiver* (FO-P2, FO-S3, CO-S1).
- **Pillar alignment.** Capture (primary — captures records for dependants), Access (primary — surfaces dependant data at provider visits), Trust (secondary — manages consent on dependants’ behalf).
- **Mobile surface posture.** Full mobile.
- **v1 status.** Ratified v1.

#### CF-03 — Caregiver (primary)

- **Family.** CF.
- **Short description.** A trusted adult who has been granted *full manage-and-capture* access to a specific dependant profile by the account owner. Unlike CF-02 (same human as CF-01), CF-03 is a **distinct human** from the account owner, invited in.
- **PD-2968 actor mapping.** *partner caregiver*, *adult caregiver transferring responsibility* (CO-S1 initial state), *primary caregiver* (SY-S3 Actor alternate).
- **Pillar alignment.** Capture (primary), Access (primary), Continuity (secondary).
- **Mobile surface posture.** Full mobile (scoped to the dependant profiles they are invited to).
- **v1 status.** Ratified v1.

#### CF-04 — Delegated viewer (scoped)

- **Family.** CF.
- **Short description.** A distinct human granted **read-only** access to a defined subset of profiles or record bundles. Typical use: a school nurse, a temporary caregiver, an insurer caseworker invited for one interaction.
- **PD-2968 actor mapping.** Downstream of *hand a single dependant’s profile to a temporary caregiver* (FO-S2).
- **Pillar alignment.** Access (primary), Trust (secondary — revocation must be provably clean).
- **Mobile surface posture.** Read-mostly mobile. They see records, they do not capture; they cannot further delegate.
- **v1 status.** Ratified v1.

#### CF-05 — Adult-transitioned profile holder

- **Family.** CF.
- **Short description.** A dependant profile whose subject has reached the age of majority (jurisdiction-specific; default 18) and has been converted into a standalone account. Carries forward their pre-transition record history under a new user-held identity.
- **PD-2968 actor mapping.** Terminal state of *preserve the thread for a dependant* (CO-S1) when the dependant is not merely handed-over but becomes self-owning.
- **Pillar alignment.** Continuity (primary — the transition-survives-identity-change scenario), Trust (primary — consent transfers to the new adult), Access (secondary).
- **Mobile surface posture.** Full mobile (once transition completes, behaves as CF-01).
- **v1 status.** Ratified v1.

#### CF-06 — Trusted contact (48h)

- **Family.** CF.
- **Short description.** A named non-user or user granted a **time-boxed 48-hour read-only view** of a specific record subset (e.g. emergency contact for a hospital admission).
- **PD-2968 actor mapping.** Actor of SY-S3 *grant a trusted contact a 48-hour read-only view* (PD-2968 v0.2).
- **Pillar alignment.** Trust (primary), Access (primary).
- **Mobile surface posture.** Scoped mobile (48-hour session; no login required, short-lived magic link or signed URL).
- **v1 status.** v0.2 candidate — pending PD-2985 DG-CF06 ratification and PD-2979 upstream-identified tier override.

### 3.3 Cluster PL — Provider-light

Provider-light roles are healthcare professionals whose **primary surface is the web portal**. The mobile app gives them a **read-mostly, at-bedside** companion surface, not a full replacement. See PD-2969 §9 for the mobile-vs-web contrast.

#### PL-01 — Doctor (mobile-light)

- **Family.** PL.
- **Short description.** A licensed physician who has been granted access by a patient (through a share ledger or a record request). On mobile, they see the shared record bundle at the bedside or during a consult.
- **PD-2968 actor mapping.** Downstream receiver of PI-P3 *share a targeted record bundle with a new provider* and PI-P2 *provider’s response to a record request*.
- **Pillar alignment.** Access (primary), Trust (secondary — audit of what they viewed and when).
- **Mobile surface posture.** Read-mostly mobile. They can view the bundle and acknowledge receipt; record-authoring happens in their EHR / web portal.
- **v1 status.** Ratified v1.

#### PL-02 — Nurse (mobile-light)

- **Family.** PL.
- **Short description.** A licensed nurse operating in the same bedside / clinic-floor context as PL-01. Common at triage or intake.
- **PD-2968 actor mapping.** Downstream receiver of VC-P1 *show allergies and current medications at a new-provider intake*.
- **Pillar alignment.** Access (primary), Capture (secondary — nurses often capture intake data; in v1 they capture on the web portal, not mobile).
- **Mobile surface posture.** Read-mostly mobile.
- **v1 status.** Ratified v1.

#### PL-03 — Therapist (mobile-light)

- **Family.** PL.
- **Short description.** Licensed therapist (physiotherapist, occupational therapist, psychologist, speech-language therapist). Review-only mobile mode supports between-session lookup and visit-continuity review.
- **PD-2968 actor mapping.** Downstream receiver of CO-S2 *keep a visit-to-visit thread of a chronic condition*.
- **Pillar alignment.** Access (primary), Continuity (secondary).
- **Mobile surface posture.** Read-mostly mobile.
- **v1 status.** Ratified v1.

#### PL-04 — Pharmacist (mobile-light)

- **Family.** PL.
- **Short description.** Licensed pharmacist verifying a prescription or a patient medication list at the counter.
- **PD-2968 actor mapping.** Downstream receiver of VC-P1 *show allergies and current medications* (pharmacist-subtype).
- **Pillar alignment.** Access (primary), Trust (secondary — verification audit).
- **Mobile surface posture.** Scoped mobile (medication-list + allergies only).
- **v1 status.** Ratified v1.

#### PL-05 — Admin-support provider user

- **Family.** PL.
- **Short description.** Clinic-side administrative staff who manage shared-bundle acknowledgement, appointment intake, and record-request routing on behalf of a provider.
- **PD-2968 actor mapping.** Upstream counter-party of PI-P1 *send a record request to a previous provider* and PI-P2 *provider’s response*.
- **Pillar alignment.** Access (primary).
- **Mobile surface posture.** Scoped mobile. In-clinic workflows happen on the web portal; mobile is an on-the-go view of pending requests.
- **v1 status.** Ratified v1.

### 3.4 Cluster IN — Internal-light

#### IN-01 — Support reviewer

- **Family.** IN.
- **Short description.** Internal support staff authorised to view a minimum-necessary slice of a specific account **with that account holder’s explicit consent** for a specific support-ticket investigation. No moderation, no chat, no resolution workflow on mobile (those are explicitly out of scope per PD-2967 AP-06 / AP-10).
- **PD-2968 actor mapping.** Not a direct PD-2968 actor. Boundary counter-party for PD-2967 AP-06.
- **Pillar alignment.** Trust (primary — on behalf of users, via bounded consent).
- **Mobile surface posture.** Scoped mobile. Read-only access to a named ticket’s consented scope; nothing else.
- **v1 status.** Ratified v1.

#### IN-02 — Executive monitoring

- **Family.** IN.
- **Short description.** Internal executive surfacing of aggregate operational metrics (not user-identifiable content). On mobile, read-only dashboards at the roll-up level only. No drill-down into individual accounts.
- **PD-2968 actor mapping.** None (internal operations).
- **Pillar alignment.** None from PD-2970 pillars (this role is not a user-facing identity).
- **Mobile surface posture.** Scoped mobile (aggregate-read-only).
- **v1 status.** v0.2 candidate — PD-2985 DG-IN02 decides whether executive monitoring ships mobile at v1 or is deferred to v2+.

---

## 4. Family taxonomy rationale

### 4.1 Why three families, not one flat list

1. **Lifecycle semantics differ by family.** CF roles are user-initiated and account-holder-managed; PL roles are clinic-initiated and identity-verified externally; IN roles are internal-operations, authorised through an org-role system.
2. **PD-2970 pillar alignment differs by family.** CF roles map to all four pillars; PL roles map mostly to Access; IN roles are pillar-external (internal-operations only).
3. **Mobile-surface posture differs by family.** CF is mostly *Full mobile*; PL is mostly *Read-mostly mobile*; IN is mostly *Scoped mobile*. See §9 for the surface-posture contrast.
4. **Compliance gates differ by family.** PL roles require G3 organisational-affiliation verification (licensure check); CF roles do not; IN roles require a separate internal-staff-badge gate.
5. **Assignment velocity differs by family.** CF role grants are self-service and fast (seconds to minutes); PL role onboarding is operator-assisted and slower (days for verification); IN role grants are HR-system-mediated.

### 4.2 What this taxonomy is not

- **Not a permissions hierarchy.** CF is not *higher* or *lower* than PL. Each family has its own scope and its own guardrails.
- **Not a trust hierarchy.** A licensed PL-01 doctor is not more trusted than a CF-01 account owner; they are trusted for different scopes.
- **Not a billing hierarchy.** Billing attaches to the account (CF-01), not to the family taxonomy.

### 4.3 Why we do not enrol web-only roles

The web product supports additional roles (full provider admin, moderator, researcher, full analyst). PD-2986 catalogues only roles with a mobile surface posture. §9 names web-only roles **by reference** so downstream subtasks can cite them without ambiguity; their lifecycle is owned by the web-side role doctrine, not this document.

---

## 5. Assignment criteria — 5-gate model

Every role assignment is validated through **five parallel gates**. Each gate is scored per role on a 0 / 1 / 2 severity scale:

- **0** — gate not applicable for this role.
- **1** — gate applies; single-factor evidence acceptable.
- **2** — gate applies; multi-factor evidence required.

### 5.1 G1 — Identity verification

Does the system need to confirm *who this human is*?

- **G1=0.** Not applicable (e.g. IN-02 executive monitoring is scoped to staff badge, not to user identity per se).
- **G1=1.** Single-factor. Verified via an authenticated session and a confirmed email / SMS (e.g. CF-04 delegated viewer accepting an invitation via a signed link).
- **G1=2.** Multi-factor. Requires biometric unlock + a second channel, or a licensure check (PL family) + issuing-authority verification, or a government-ID attestation (CF-05 adult-transition).

### 5.2 G2 — Consent

Is the affected user’s explicit consent required for this role to act?

- **G2=0.** Not applicable.
- **G2=1.** Inherited consent (e.g. CF-01 accepts ToS at sign-up; does not need additional consent to act on own account).
- **G2=2.** Explicit grantor consent with a documented scope (e.g. CF-03 requires CF-01 to explicitly invite and name the dependant profiles; PL-01 requires the patient to initiate a share, not the doctor).

### 5.3 G3 — Organisational affiliation

Does this role require the human to be affiliated with an external organisation verified at the org level?

- **G3=0.** Not applicable (all CF roles).
- **G3=1.** Soft affiliation (organisational email, single-channel confirmation).
- **G3=2.** Hard affiliation (licensure-body verification for PL; internal staff-badge + HR record for IN).

### 5.4 G4 — Scope / permission

What slice of data does this role see?

- **G4=1.** Entire account scope (CF-01 / CF-02 on their own family vault).
- **G4=2.** Bounded subset (CF-04 delegated viewer, CF-06 trusted contact, PL-* shared bundle, IN-01 consented ticket scope).

G4=0 is not used; every role has some scope, even if it is *all of own account*.

### 5.5 G5 — Audit trail

Does this role’s actions require an append-only audit record?

- **G5=1.** User-visible audit (CF-01 can see their own action log).
- **G5=2.** User-visible + org-visible + retention-anchored audit (PL-* viewing a shared bundle; IN-* accessing consented slice).

G5=0 is not used; every action is audited.

### 5.6 Per-role gate scoring

| Role | G1 | G2 | G3 | G4 | G5 | Assignment velocity |
|---|---|---|---|---|---|---|
| CF-01 Account owner | 2 | 1 | 0 | 1 | 1 | Seconds (sign-up) |
| CF-02 Family manager | 2 | 1 | 0 | 1 | 1 | Seconds (activation of family surface by CF-01) |
| CF-03 Caregiver | 2 | 2 | 0 | 2 | 1 | Minutes (invitation accepted + biometric enrolment) |
| CF-04 Delegated viewer | 1 | 2 | 0 | 2 | 1 | Seconds (signed link) |
| CF-05 Adult-transitioned | 2 | 2 | 0 | 1 | 1 | Days (government-ID attestation + transition flow) |
| CF-06 Trusted contact | 1 | 2 | 0 | 2 | 1 | Seconds (48h signed link) |
| PL-01 Doctor | 2 | 2 | 2 | 2 | 2 | Days–weeks (licensure + patient-initiated share) |
| PL-02 Nurse | 2 | 2 | 2 | 2 | 2 | Days–weeks |
| PL-03 Therapist | 2 | 2 | 2 | 2 | 2 | Days–weeks |
| PL-04 Pharmacist | 2 | 2 | 2 | 2 | 2 | Days |
| PL-05 Admin-support provider | 1 | 2 | 2 | 2 | 2 | Days |
| IN-01 Support reviewer | 2 | 2 | 2 | 2 | 2 | Per-ticket (explicit user consent) |
| IN-02 Executive monitoring | 1 | 0 | 2 | 2 | 2 | On role assignment by HR |

### 5.7 Gate-failure outcomes

- **Any G1 = 2 unmet.** Role assignment blocked; user receives a clear message naming the missing factor.
- **G2 = 2 unmet.** Invitation expired or never issued; no assignment occurs.
- **G3 = 2 unmet.** Org-affiliation missing; PL / IN assignment blocked pending licensure or HR verification.
- **G4 ambiguous.** Assignment blocked; grantor must explicitly name the scope.
- **G5 unavailable.** Hard-fail — no role assignment is ever permitted without an audit seam.

---

## 6. Transition model

A **transition** is any directed move from one role state to another for a given human identity on a given account scope. This section names 8 canonical transitions.

### 6.1 Transition schema

| Field | Description |
|---|---|
| **Transition ID** | `TR-##`. |
| **From → To** | Source and destination role IDs. |
| **Trigger** | What event initiates the transition. |
| **Preconditions** | What must be true before the transition is valid. |
| **Reversibility** | One of `Reversible`, `One-way`, `Timeboxed`. |
| **Audit events** | Names of audit-log entries the transition writes. |

### 6.2 TR-01 — Account onboarding (null → CF-01)

- **From → To.** null → CF-01.
- **Trigger.** New install + first sign-up.
- **Preconditions.** Email / phone verified (G1=1 seed); ToS accepted (G2=1); biometric enrolment prompted but optional at seed.
- **Reversibility.** Reversible via account deletion; account deletion is a separate flow.
- **Audit events.** `account.created`, `role.cf01.granted`.

### 6.3 TR-02 — Family surface activation (CF-01 → CF-01 + CF-02)

- **From → To.** CF-01 → CF-01 + CF-02 (same human; CF-02 label adds the family-vault surface set).
- **Trigger.** CF-01 adds a dependant profile.
- **Preconditions.** CF-01 has confirmed biometric (G1=2 satisfied for the add-dependant action); dependant profile created.
- **Reversibility.** Reversible — removing all dependants does not remove CF-02 label but the surface becomes dormant.
- **Audit events.** `dependant.created`, `role.cf02.granted`.

### 6.4 TR-03 — Caregiver invitation accepted (null → CF-03)

- **From → To.** null → CF-03.
- **Trigger.** CF-01 or CF-02 sends a caregiver invitation for a named dependant profile; invitee accepts.
- **Preconditions.** Invitee authenticates (G1=2 satisfied); invitation signed link valid and unexpired; dependant scope named.
- **Reversibility.** Reversible — grantor can revoke at any time (§8.2).
- **Audit events.** `caregiver.invited`, `caregiver.accepted`, `role.cf03.granted`.

### 6.5 TR-04 — Delegated-viewer invitation accepted (null → CF-04)

- **From → To.** null → CF-04.
- **Trigger.** CF-01 / CF-02 sends a scoped read-only invitation (e.g. school nurse, temporary caregiver).
- **Preconditions.** Invitee opens signed link; G1=1 satisfied; scope pre-defined by grantor.
- **Reversibility.** Reversible by grantor at any time. Auto-expires on the scoped event window (e.g. end of school term).
- **Audit events.** `viewer.invited`, `viewer.accepted`, `role.cf04.granted`.

### 6.6 TR-05 — Caregiver → delegated viewer on scope reduction (CF-03 → CF-04)

- **From → To.** CF-03 → CF-04.
- **Trigger.** Grantor reduces the caregiver’s scope from full capture-and-manage to read-only.
- **Preconditions.** Grantor consent (G2=2 satisfied); audit seam active.
- **Reversibility.** Reversible — can re-escalate to CF-03 by grantor action.
- **Audit events.** `role.cf03.revoked`, `role.cf04.granted`, `transition.cf03_to_cf04`.

### 6.7 TR-06 — Minor → adult-transitioned (dependant-profile-under-CF-02 → CF-05)

- **From → To.** Dependant profile under CF-02 → CF-05 standalone account.
- **Trigger.** Dependant reaches age of majority + dependant themselves initiates the transition on their own device with government-ID attestation.
- **Preconditions.** Age verified (jurisdiction-specific); government-ID attestation completed (G1=2, G2=2); consent granted by both the prior account holder and the transitioning adult.
- **Reversibility.** One-way. A CF-05 account, once established, is independent of the prior family vault. The prior CF-01 / CF-02 no longer sees CF-05’s records unless CF-05 explicitly re-grants access.
- **Audit events.** `adult_transition.initiated`, `records.migrated`, `dependant.archived`, `role.cf05.granted`.

### 6.8 TR-07 — Trusted contact activation (null → CF-06, 48h)

- **From → To.** null → CF-06 (time-boxed, 48 hours).
- **Trigger.** CF-01 initiates a 48-hour grant to a named contact (PD-2968 SY-S3).
- **Preconditions.** Named contact identified; grant scope named; signed link issued to contact.
- **Reversibility.** Timeboxed. Automatically revoked at 48 hours from grant. Grantor can revoke earlier.
- **Audit events.** `trusted_contact.granted`, `trusted_contact.accessed` (each view), `trusted_contact.revoked` (automatic at T+48h or manual).

### 6.9 TR-08 — Role revocation (any role → null)

- **From → To.** Any role → null (role-revoked).
- **Trigger.** Grantor revokes the role; or timeboxed-expiry fires; or internal-operations revokes (IN-* via HR change, PL-* via licensure lapse).
- **Preconditions.** Revocation event validated (grantor identity confirmed; or time-expiry verified; or org-system change confirmed).
- **Reversibility.** One-way for the specific grant; re-invitation creates a fresh grant with a new audit chain.
- **Audit events.** `role.{id}.revoked`, `session.{id}.terminated`, `cache.{id}.purged`.

### 6.10 Non-transitions (explicitly)

- **CF-01 → CF-03.** The account owner is not a caregiver on their own account. CF-03 is by definition a *distinct human*. CF-01 always retains their own authority.
- **PL-* → CF-*.** A provider seeing a patient’s bundle does not become a family member. These roles are orthogonal.
- **CF-06 → CF-04.** A trusted contact cannot be auto-upgraded to a persistent delegated viewer; a fresh CF-04 invitation is required, with full G1..G5 gates.

---

## 7. Co-existence rules

### 7.1 Which roles may accumulate on one human identity

Roles are **per-(human-identity, account-scope)**. A single human can hold multiple roles across different account scopes:

| Combination | Permitted? | Notes |
|---|---|---|
| CF-01 on own account + CF-03 on someone-else’s account | Yes | The same person can be their own account owner and a caregiver on a parent’s or partner’s account. |
| CF-01 + CF-02 on same account | Yes — CF-02 is a surface-label overlay on CF-01 | See TR-02. |
| CF-03 + CF-04 on the same account’s different dependants | Yes | Scope is per-dependant. |
| PL-01 + PL-02 | No | Mutually exclusive per licensure. A human is a doctor *or* a nurse, not both simultaneously. |
| PL-* + IN-* | Not at v1 | Mobile-light provider roles and internal roles are separated by posture. See §11 DG-7. |
| CF-* + PL-* on same identity | Yes, cross-account | A practising doctor can have their own family account (CF-01) and a licensed doctor-role on patient accounts (PL-01). Different scopes, different sessions. |
| CF-* + IN-* | Not at v1 | Internal staff accessing a user account via IN-01 must not simultaneously hold a CF-* grant on that account (conflict of interest). |

### 7.2 Permission combination rules

When a human identity has multiple roles on the **same** account scope:

- **Union of G4 scopes.** The effective scope is the union of every granted role’s G4 scope.
- **Max of G5 audit.** The strictest audit seam applies. If any role requires org-visible audit, org-visible audit applies to all actions.
- **Intersection of G1 verification.** The highest-severity G1 applies. If any role requires G1=2, all actions by this human on this scope require G1=2.

### 7.3 Session implications

- **One role-context per session.** Even if a human holds multiple roles on one scope, the mobile UI presents a single active role context per session. Role-switching creates a fresh session with fresh audit.
- **No covert role escalation.** A CF-04 delegated viewer cannot programmatically escalate to CF-03 within a session; they must exit, accept a fresh CF-03 invitation, and start a new session.

---

## 8. Revocation + expiry contract

### 8.1 Revocation semantics

Revocation of any role is:

1. **Immediate at the grant layer.** The grant record is written as `revoked` with a timestamp.
2. **Near-immediate at the session layer.** Active sessions for the revoked role terminate within a bounded window (target: 60 seconds for CF-*; instant for CF-06 time-boxed).
3. **Near-immediate at the cache layer.** Any cached record bundles accessible only via the revoked role are purged from the device within a bounded window (target: on next app-open for CF-*; instant for CF-06).
4. **Fully audit-recorded.** Revocation writes `role.{id}.revoked` with the revoking actor, reason code, and target role.

### 8.2 Grantor-initiated revocation

Any CF-01 or CF-02 may revoke any CF-03 / CF-04 / CF-06 grant they issued on their own account at any time. UI affordance: a single *revoke access* action in the account-management surface (PD-2984 will define the surface placement).

### 8.3 Time-boxed expiry

- **CF-06 trusted contact.** Auto-revokes at T + 48 hours from grant. No extension permitted at v1; grantor re-issues if needed (fresh audit chain).
- **CF-04 delegated viewer (optionally time-boxed).** Grantor can attach an optional expiry window at grant time. If no expiry, the grant persists until explicit revocation.
- **PL-* share acknowledgement.** Shared bundles expire per the share contract (typically 30–90 days; PD-2967 PI-P3 context). Role itself is not revoked; the specific bundle expires.

### 8.4 Cross-family revocation

- **PL-* licensure lapse.** Triggers automatic role revocation via the org-affiliation gate. Patient accounts that had shared records with the now-unlicensed provider are notified.
- **IN-* HR departure.** Triggers automatic role revocation via internal staff system. All IN-* sessions terminated.
- **CF-01 account deletion.** Triggers cascade revocation of every CF-03 / CF-04 / CF-06 grant tied to that account, and terminates every PL-* / IN-* session accessing that account.

### 8.5 Audit-trail retention

Revocation and expiry events are retained per the audit-retention policy (minimum 7 years for healthcare-adjacent events; compliance-specific). Audit retention is **independent** of role state — a revoked role’s action history remains auditable.

---

## 9. Mobile-vs-web role asymmetry

### 9.1 Role × platform posture

| Role | Mobile posture | Web posture | Bridging pattern (PD-2969) |
|---|---|---|---|
| CF-01 Account owner | Full | Full | Instant-sync |
| CF-02 Family manager | Full | Full | Instant-sync |
| CF-03 Caregiver | Full | Full | Instant-sync |
| CF-04 Delegated viewer | Read-mostly | Read-mostly | Instant-sync |
| CF-05 Adult-transitioned | Full | Full | Instant-sync |
| CF-06 Trusted contact (48h) | Scoped | Scoped | One-way-up |
| PL-01 Doctor | Read-mostly | Full | Hand-off |
| PL-02 Nurse | Read-mostly | Full | Hand-off |
| PL-03 Therapist | Read-mostly | Full | Hand-off |
| PL-04 Pharmacist | Scoped | Full | Hand-off |
| PL-05 Admin-support provider | Scoped | Full | Hand-off |
| IN-01 Support reviewer | Scoped | Full | Hand-off |
| IN-02 Executive monitoring | Scoped (roll-up only) | Full (with drill-down) | Hand-off |

### 9.2 Web-only roles (named by reference, not enrolled)

The following web-only roles are documented in the web-side role doctrine; PD-2986 catalogues them by reference only:

- `WEB-01` Provider admin (full clinic admin console).
- `WEB-02` Moderator (care-team chat moderation; corresponds to AP-11 exclusion).
- `WEB-03` Researcher / population analyst (corresponds to CDS / RP zone exclusions).
- `WEB-04` Internal full-admin (beyond IN-* scope).

These have **no mobile surface posture at v1 or at any foreseeable horizon**.

### 9.3 Cross-cutting asymmetry principles

1. **Mobile is never more-permissioned than web for any role.** A role’s mobile scope is a subset of (or equal to) its web scope.
2. **Mobile never introduces a role not present on web.** Every PD-2986 role has a web analogue, even if web behaviour is broader.
3. **Role escalation never happens on mobile.** Transitions that change scope class (e.g. CF-04 → CF-03) are completable on mobile, but licensure / internal-staff-badge role grants (PL-*, IN-*) require web / internal-system seams.

---

## 10. Worked examples

### 10.1 Parent adds a new caregiver for a child (TR-03)

*Starting state.* Erin is CF-01 on her own account; CF-02 on her family vault (two children); biometric unlock enrolled.

*Goal.* Grant her partner Sam caregiver access to her daughter Anna’s profile.

*Steps.*
1. Erin opens the family-vault surface, selects Anna’s profile, taps *invite caregiver*.
2. Erin enters Sam’s email and confirms biometric unlock (G1=2 satisfied).
3. System sends Sam a signed-link invitation with a stated scope: *primary caregiver for Anna, full manage-and-capture*.
4. Sam opens the link on his device, creates his own account (TR-01 fires; Sam becomes CF-01 on his own account), and accepts (TR-03 fires; Sam becomes CF-03 on Erin’s account for Anna’s scope).
5. Audit events: `account.created` (Sam), `role.cf01.granted` (Sam, self), `caregiver.invited` (Erin → Sam), `caregiver.accepted` (Sam), `role.cf03.granted` (Sam, scope: Anna).

*Post-state.* Erin is CF-01 / CF-02 on her account; Sam is CF-01 on his own account and CF-03 on Erin’s account (Anna scope). If Erin later revokes (§8.2), Sam’s CF-03 grant terminates but his CF-01 persists.

### 10.2 Minor transitions to adult (TR-06)

*Starting state.* Anna is a dependant profile under Erin’s CF-02 family vault. Anna’s 18th birthday has just passed.

*Goal.* Anna converts her dependant profile into her own standalone CF-05 account, carrying record history forward.

*Steps.*
1. On Anna’s own device, she initiates *I’m taking over my own records*.
2. System prompts government-ID attestation (G1=2).
3. Anna completes attestation; system cross-validates date of birth against the dependant profile.
4. System requests explicit consent from Erin (G2=2 on Erin’s side) and from Anna (G2=2 on Anna’s side).
5. Anna confirms; Erin confirms from her own device.
6. Records migrate from dependant profile to Anna’s new CF-05 account. Dependant profile archived (not deleted — historic reference).
7. Audit events: `adult_transition.initiated`, `records.migrated`, `dependant.archived`, `role.cf05.granted`.

*Post-state.* Anna holds CF-05 on her new account (full mobile surface). Erin’s CF-02 family vault now shows Anna’s profile as archived / transitioned. Erin cannot see Anna’s records unless Anna explicitly re-grants a share.

### 10.3 Patient shares records with a new doctor (TR-trigger for PL-01)

*Starting state.* Dave is CF-01 with a fully-captured vault. New specialist visit next week.

*Goal.* Share a targeted bundle with Dr. Osei (PL-01) so Dr. Osei can review before the visit.

*Steps.*
1. Dave opens the sharing surface and selects a bundle (e.g. recent labs, cardiology notes, current medications).
2. Dave enters Dr. Osei’s provider identifier.
3. System looks up Dr. Osei in the provider registry. Dr. Osei’s PL-01 role is pre-assigned via licensure verification (G3=2 previously satisfied at her onboarding).
4. System issues a time-boxed share contract (e.g. 60 days) with Dr. Osei’s PL-01 session.
5. Dr. Osei receives a notification; opens the mobile-light bundle view at bedside; acknowledges receipt.
6. Audit events: `share.created` (Dave), `share.viewed` (Dr. Osei), `share.acknowledged` (Dr. Osei).

*Post-state.* Dave’s bundle is accessible to Dr. Osei’s PL-01 role for 60 days. At expiry, bundle access revokes automatically (§8.3). Dr. Osei’s PL-01 role persists; only the specific bundle expires.

### 10.4 48-hour trusted contact for an ER admission (TR-07)

*Starting state.* Erin is CF-01 / CF-02. She is going to the ER for a suspected appendicitis.

*Goal.* Pre-authorise her sister Yara as a 48-hour trusted contact to access Erin’s vault in case Erin cannot operate her phone during the ER visit.

*Steps.*
1. Erin opens the trusted-contact surface, selects Yara from her contacts, confirms biometric unlock.
2. Erin sets the 48-hour window starting now; names the scope (allergies, medications, recent visits).
3. System sends Yara a signed-link with a 48h expiry.
4. Yara opens the link (no full app install required); sees the scoped records; cannot modify.
5. At T + 48h, system auto-revokes. Yara’s access is gone; audit event `trusted_contact.revoked` fires.

*Post-state.* Erin’s vault is un-affected. Yara is not a persistent CF-04. If Erin needs a longer grant, she issues a fresh CF-06 or invites Yara as a CF-04 (scoped persistent).

---

## 11. Open questions for PD-2985

Each question is a decision gate for stakeholder ratification at PD-2985. Outcomes drive §3 or §6 amendments.

| # | Question | Default | Stakeholder |
|---|---|---|---|
| DG-1 | Does CF-06 trusted contact (48h) ship at v1 or is it deferred to v0.2-ratify-later? | Ship as v0.2 candidate; ratify at PD-2985 | Mobile Product Lead |
| DG-2 | Does IN-02 executive monitoring ship a mobile surface at v1, or is it deferred to v2+? | Defer to v2+ | Mobile Product Lead + Engineering Lead |
| DG-3 | Is the TR-06 adult-transition age configurable by jurisdiction, or is a single default (18) used at v1? | Single default at v1; jurisdiction override at v2 | Compliance Advisor |
| DG-4 | Does TR-05 (caregiver → delegated viewer) fire on explicit grantor action only, or can it auto-fire on prolonged inactivity (e.g. 90 days)? | Explicit only at v1 | Design Lead + Compliance Advisor |
| DG-5 | Does CF-04 require a separate one-time consent at grant, or does the signed-link acceptance imply consent? | Signed-link implies consent; one-time prompt at first view for clarity | Compliance Advisor |
| DG-6 | Are PL-02 nurse and PL-03 therapist scope-equivalent, or does each get a bespoke v1 scope? | Scope-equivalent at v1 (both *Read-mostly mobile*); bespoke scoping deferred to v2 | Clinical-Ops Lead |
| DG-7 | Can a single human hold both PL-* and IN-* roles simultaneously (conflict-of-interest question)? | Not at v1 | Compliance Advisor |
| DG-8 | Does CF-05 adult-transition carry dependant-of-dependant profiles (e.g. grandchildren under the transitioning adult)? | No — each human transitions for themselves only | Mobile Product Lead |
| DG-9 | Is revocation cache-purge window (§8.1) acceptable at 60 s for CF-*? | Acceptable at v1; PD-2984 confirms engineering feasibility | Engineering Lead |
| DG-10 | Should IN-01 support reviewer audit include provider-visible flag (so providers know when internal support looked at a shared bundle they acknowledged)? | Yes | Compliance Advisor + Customer-Support Lead |

---

## 12. Known limitations

1. **Seed roles only.** v0.1 enumerates the 12 parent-description roles + 1 v0.2 candidate. Roles will accrete as new use cases surface (e.g. a *school-nurse-specific* PL variant, or a *shared-custody* CF variant for divorced parents). Future additions follow the §2 schema and receive new Role IDs.
2. **Jurisdictional variation under-modelled.** §5 G3 org-affiliation assumes a single licensure regime per PL role. Real-world licensure varies by country / state / province. v1 ships a single-jurisdiction model; multi-jurisdiction deferred.
3. **Adult-transition complexity.** TR-06 names a single pathway. Real-world edge cases (emancipated minors under 18; court-ordered guardianship; incapacitated-adult reversion) are out of scope at v1.
4. **Delegated-viewer scope definition.** §3 CF-04 names the role but does not prescribe the exact scope granularity (per-profile vs. per-record-bundle vs. per-category). PD-2984 will decide the granularity for v1.
5. **Role-switch UX not specified.** §7.3 names the *one role-context per session* invariant but does not specify how a human holding multiple roles chooses which to activate. PD-2987 owns that flow.
6. **Cache-purge SLO is indicative.** §8.1 names 60s as a target; engineering feasibility is confirmed at PD-2984 / DG-9.
7. **IN-* surface is deliberately thin.** Internal roles exist mostly on web. IN-01 mobile is intentionally minimal (per-ticket consented scope only). Deepening IN-01 mobile is a separate v2+ conversation.
8. **No inter-account role mappings.** §7.1 names cross-account role holding but does not define an *all-my-roles* aggregated UI (e.g. *show me every account I’m a caregiver on*). That is a PD-2984 UI question.
9. **Consent is modelled as atomic.** §5 G2 assumes consent is granted and revoked atomically. Granular consent (time-bounded, scope-bounded, provider-bounded) is not fully modelled at v1.
10. **No role-based notification rules.** PD-2986 does not prescribe which roles receive which notifications. PD-2984 owns notification scope.

---

## 13. Self-acceptance gate

10-item self-check.

1. 13 roles enrolled (§3); parent-description 12 roles all covered; CF-06 added as v0.2 candidate per PD-2968 SY-S3. ✓
2. Every role uses the 8-field §2 schema. ✓
3. Every role has at least one PD-2970 pillar alignment (except IN-02 by design). ✓
4. Every role has a mobile-surface posture declared. ✓
5. 5-gate assignment model (§5) scored per role in the §5.6 table. ✓
6. 8 canonical transitions (§6) each with schema-complete entries. ✓
7. Co-existence rules (§7) cover CF × CF, CF × PL, CF × IN, PL × IN combinations. ✓
8. Revocation contract (§8) covers immediate / time-boxed / cross-family / cascade cases. ✓
9. Mobile-vs-web role-asymmetry table (§9) maps every role to a PD-2969 bridging pattern. ✓
10. 10 open questions (§11) flagged for PD-2985 validation with defaults and stakeholder assignment. ✓

All 10 checked. Document is ready for PD-2984 consumption.

---

## 14. Handoff

### 14.1 What PD-2986 delivers to downstream subtasks

- **To PD-2984 (features × roles matrix).** §3 register supplies the matrix rows. §5.6 gate scores inform which rows are permission-sensitive. §7 co-existence rules inform permission-combination logic. §9 platform asymmetry informs mobile-only vs. web-also features.
- **To PD-2987 (role-specific journeys).** §3 register supplies the journey actors. §6 transitions supply the journey-boundary events. §10 worked examples are starter journey outlines.
- **To PD-2985 (stakeholder validation).** §11 open-questions register is the initial validation agenda.

### 14.2 Open loops for subsequent work

- **Notification scope per role.** Deferred to PD-2984.
- **Role-switch UX.** Deferred to PD-2987.
- **Granular consent model.** Deferred to a future PD epic (not in PD-2983).
- **Multi-jurisdiction licensure.** Deferred to v2+.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2986 | 2026-04-22 | Initial role schema. 13 roles enrolled across 3 families (§3): CF-01..CF-06 (CF-06 v0.2 candidate), PL-01..PL-05, IN-01..IN-02 (IN-02 v0.2 candidate). 8-field role schema (§2). 3-family taxonomy rationale (§4). 5-gate assignment model (§5) with 0 / 1 / 2 severity scoring and per-role table (§5.6). 8 canonical transitions (§6) each with schema entry. Co-existence rules (§7): 8 combinations named. Revocation + expiry contract (§8) covering immediate / time-boxed / cross-family / cascade. Mobile-vs-web role asymmetry (§9) with per-role bridging-pattern mapping; 4 web-only roles named by reference. 4 worked examples (§10). 10 open questions (§11) for PD-2985. 10 known limitations (§12). 10-item self-acceptance gate (§13, all ✓). Handoff specification (§14). Pending PD-2984 consumption. |
