# PD-2987 — Role-Specific Mobile User Journeys

> **Parent story:** [PD-2983 — Task 1.4 — Define Primary Mobile User Roles](https://glonextech.atlassian.net/browse/PD-2983)
> **Subtask:** [PD-2987 — Define Role-Specific Mobile User Journeys](https://glonextech.atlassian.net/browse/PD-2987)
>
> **Upstream anchors:**
>
> - [PD-2986 v0.1 — Role Register + Criteria](./pd-2986-mobile-role-criteria.md) — supplies role identities, lifecycle transitions, assignment gates.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — supplies the permission envelope each journey operates within.
> - [PD-2973 v0.1 — Mobile Use-Case Flows](./pd-2973-mobile-use-case-flows.md) — precedent flow catalogue (14 P-ID flows). Journeys in this doc are *role-indexed*, not *use-case-indexed*; PD-2973 remains the primary use-case flow reference.
> - [PD-2975 v0.2 — Mobile Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — feature anchors.
> - [PD-2969 v0.2 — Mobile-vs-Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) — surface bridging patterns.
>
> **Sibling subtasks under PD-2983:**
>
> - [PD-2985 — Validate User Roles and Behaviours with Stakeholders](https://glonextech.atlassian.net/browse/PD-2985) — terminal.
>
> **Parent AC (verbatim):** *“role behaviour is planned before screen production.”*
>
> **Role of this document.** PD-2987 translates the PD-2986 role schema and PD-2984 permission matrix into **human-experienced journeys** — the canonical paths each role takes through the mobile app. It makes the first two artefacts *concrete as lived experience* without designing any screen.

---

## 1. Purpose

### 1.1 What this document is

A **role-indexed journey catalogue**. It authors:

1. A **7-field journey schema** (§2) that every journey uses.
2. A **14-journey inventory** (§3) tier-ordered T0 / T1 / T2, covering every PD-2986 role family and the key PD-2986 transitions.
3. Per-journey entries (§§4–6) with trigger, preconditions, happy path, error / edge branches, exit state, permission-envelope citation, audit events.
4. A **role-switch UX specification** (§7) resolving PD-2986 §12 Known-Limitation #5.
5. **Cross-cutting journey patterns** (§8) — session timeout, biometric re-prompt, revocation mid-session, notification-interrupt handling, share-expiry interrupt, background-return recovery.
6. **Multi-role journey composites** (§9) built from PD-2984 §12 worked examples.
7. **Audit-trail integration points** (§10) per-journey, cross-referenced to PD-2986 §6 transition audit events + PD-2984 §10 notifications.
8. **Open-question register** (§11) with 6 decision gates for PD-2985.
9. **Known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), and **changelog** (§15).

### 1.2 What this document is NOT

- **Not a screen-design document.** No wireframes, no mockups, no layout. Journeys are step-level-plain-language prose — *before screen production*.
- **Not a re-derivation of PD-2973 use-case flows.** PD-2973 is use-case-indexed (P-01..P-14). This document is *role-indexed* (CF-01 journeys, PL-01 journeys, etc.). The two are complementary projections of the same surface set; where a role journey maps to a PD-2973 flow, the flow is cited, not re-authored.
- **Not a permission re-derivation.** Every journey cites PD-2984 matrix cells by role × feature-group × verb; where a journey intends a permission, it quotes the matrix, it does not redefine.
- **Not an error-state catalogue.** Journeys name error branches at *narrative density*. Full error taxonomy is an engineering downstream.
- **Not a v1 release plan.** Tier ordering here is journey-importance, not release-slot. Release slotting is owned by the v1 roadmap.
- **Not journey-validation content.** PD-2985 owns stakeholder validation.

### 1.3 Workflow position

PD-2983: criteria (PD-2986, done) → matrix (PD-2984, done) → **journeys (this document, PD-2987)** → validate (PD-2985). This document closes the *authoring* half of PD-2983; validation closes the story.

### 1.4 Audience

- **Primary.** Design Lead — consumes §§4–6 journeys as the canonical per-role flow narrative for downstream screen design.
- **Secondary.** Engineering Lead — consumes §8 cross-cutting patterns + §10 audit-trail integration points as implementation anchors.
- **Tertiary.** Mobile Product Lead + Customer-Support Lead — review §9 multi-role composites and §11 open questions.

### 1.5 How to read this document

- **If you are Design Lead.** Read §2 schema + §3 inventory + §§4–6 journeys in full + §7 role-switch UX + §8 cross-cutting patterns.
- **If you are Engineering Lead.** Read §8 patterns + §10 audit integration + §9 composites; skim §§4–6 for per-journey audit-event names.
- **If you are Compliance Advisor.** Read §7 role-switch (auditability) + §8.3 revocation mid-session + §8.5 share-expiry + §10 audit integration.
- **If you are PM validating at PD-2985.** Read §11 DGs + §13 self-acceptance + §1 purpose.

---

## 2. Journey schema

Every journey entry in §§4–6 uses this 7-field schema.

| Field | Description |
|---|---|
| **Journey ID** | `J-##` stable identifier. |
| **Primary role(s)** | PD-2986 Role IDs that execute this journey. Composites (§9) list multiple. |
| **Trigger** | What initiates the journey (user action, lifecycle event, timebox expiry, notification, partner action). |
| **Preconditions** | What must be true before this journey is reachable (role granted, session active, gates satisfied). |
| **Happy path** | Numbered steps the role takes in the canonical success case. Plain-language prose; one decision per step. |
| **Error / edge branches** | Named forks off the happy path with their own numbered resolution steps. |
| **Exit state** | What the account, the role, the data, and any downstream notifications look like on journey completion. |

Each entry additionally cites:

- **PD-2984 permission envelope** — matrix cells touched.
- **Audit events** — named events the journey writes.
- **PD-2973 cross-reference** (where applicable) — the use-case flow the journey maps to.

---

## 3. Journey inventory

### 3.1 Tier definitions

- **T0 journeys** — v1-critical. Without these, the mobile app has no user-reachable value. 3 journeys.
- **T1 journeys** — v1 full-scope. Complete the core role set across CF + PL + a v1 IN surface. 8 journeys.
- **T2 journeys** — v1.x or scope-override-candidate. Complete the long tail and the explicit v0.2 candidates. 3 journeys.

Total: **14 journeys**.

### 3.2 Inventory table

| J-ID | Journey | Primary role(s) | Tier | PD-2973 cross-ref |
|---|---|---|---|---|
| J-01 | First-run onboarding (account creation + biometric enrolment + self-profile) | CF-01 | T0 | P-01, P-02 |
| J-02 | Daily capture and triage (capture → inbox → file to profile) | CF-01 | T0 | P-04, P-06 |
| J-03 | Bedside shared-bundle review (receive share notification → view at bedside → acknowledge) | PL-01, PL-02, PL-03 | T0 | — (PD-2987-authored) |
| J-04 | Family-vault setup (CF-01 adds first dependant profile, becomes CF-02 surface) | CF-02 (from CF-01) | T1 | P-03 |
| J-05 | Caregiver invitation acceptance (distinct human becomes CF-03 on a dependant) | CF-03 | T1 | — (PD-2987-authored; mirrors PD-2984 §12.1) |
| J-06 | Delegated-viewer invitation acceptance (school nurse or temporary caregiver) | CF-04 | T1 | — |
| J-07 | Share records to a new provider (QR + PDF + email) | CF-01 → PL-01 (handoff) | T1 | P-12 |
| J-08 | Issue a 48-hour trusted-contact grant (ER / incapacity pre-auth) | CF-01 → CF-06 (handoff) | T1 | — (PD-2968 SY-S3) |
| J-09 | Emergency-bundle configuration (lock-screen Medical ID) | CF-01 | T1 | P-13 |
| J-10 | Adult-transition completion (minor → CF-05 on separation) | CF-05 (from dependant under CF-02) | T1 | — (PD-2986 TR-06) |
| J-11 | Admin-support provider handles a pending record request | PL-05 | T1 | P-08, P-09 |
| J-12 | Travel export — offline records bundle | CF-01 | T2 | — (PD-2968 SY-S4) |
| J-13 | Support diagnostic-bundle share (user-initiated) | CF-01 → IN-01 | T2 | — (PD-2967 AP-06 adjacency) |
| J-14 | Consented-slice support review (IN-01 reads a ticket slice) | IN-01 | T2 | — |

### 3.3 Tier rationale

- **T0 chosen as 3 journeys** (J-01..J-03) because any smaller set leaves a role family unreachable: *onboarding* is the door; *daily loop* is the habit; *bedside review* is the only PL-family journey that proves read-mostly mobile value.
- **T1 chosen as 8 journeys** (J-04..J-11) to span CF-02..CF-05 (family, caregiver, delegated viewer, adult-transition) + a full share lifecycle (J-07 issue → J-08 trusted-contact → J-09 emergency) + the one structural PL-05 journey (J-11).
- **T2 chosen as 3 journeys** (J-12..J-14) covering the two PD-2968 v0.2 additions (J-12 travel, J-08 trusted-contact is T1 because it anchors SY-S3) and the support-surface completeness (J-13, J-14).

---

## 4. T0 journeys

### 4.1 J-01 — First-run onboarding (CF-01)

- **Journey ID.** J-01.
- **Primary role(s).** CF-01 (prospective).
- **Trigger.** App first-launch on a fresh install.
- **Preconditions.** User has a device that meets minimum OS + biometric capability. Network connectivity available.

**Happy path.**

1. User taps the app icon; onboarding surface opens with the product positioning (PD-2970 tier-one statement).
2. User taps *create account*; enters email + phone + sets password (G1 seed — email / SMS verification starts).
3. System sends email + SMS challenges; user confirms both (G1=1 satisfied).
4. System prompts biometric enrolment (*use Face ID / fingerprint for daily unlock?*); user opts in (G1=2 satisfied) OR opts out (fallback to password; G1=1 remains).
5. User is prompted to create their self-profile (SY-S1 anchor) with minimum-viable fields (name, date of birth, preferred pronouns, notification preferences at default).
6. System prompts for *who else lives here?* — an optional trigger into J-04 family-vault setup. User can defer.
7. System surfaces the home screen: self-profile card + *add records* entry point.
8. Background: system primes offline-cache, enrolls TOTP recovery key (PD-2981 anchor).

**Error / edge branches.**

- **E1 — Email / SMS verification fails.** System retries with explicit error message; after 3 failures, user is routed to *support diagnostic bundle* (J-13 entry point).
- **E2 — Biometric enrolment cancelled.** User is informed that the *emergency access* surface (FG-EMRG) is unavailable without biometric; user can re-enrol later from settings.
- **E3 — Network loss mid-onboarding.** System saves state and resumes on reconnect; the account is not created until verification completes.

**Exit state.**

- Account exists with CF-01 role on a self-profile.
- Biometric enrolled (or deferred).
- Audit: `account.created`, `role.cf01.granted`, `biometric.enrolled?`, `profile.self.created`.
- Next likely journey: J-02 (daily capture) or J-04 (family setup).

**PD-2984 envelope touched.** FG-AUTH (F/F/F/—/—), FG-PROFILE (F/F/F/F/F own self-profile), FG-NOTIF (preferences default).

---

### 4.2 J-02 — Daily capture and triage (CF-01)

- **Journey ID.** J-02.
- **Primary role(s).** CF-01 (or CF-02 on their own account).
- **Trigger.** User finishes a provider visit / opens a paper letter / wants to capture a new record.
- **Preconditions.** CF-01 authenticated; biometric session active (or password-backed).

**Happy path.**

1. User taps *capture* from the home surface.
2. System asks *which profile?* — single-profile accounts skip this; multi-profile accounts show the profile switcher (FAM-01).
3. User selects profile; system offers *scan photo* / *multi-page scan* / *voice note*.
4. User scans a multi-page document; edge detection + image-quality feedback fires during scan.
5. User confirms captured images; the record lands in the inbox (FG-INBOX) for AI pre-classification.
6. System runs AI classification: suggests label (*lab report*), section (*labs*), profile (already set).
7. User accepts, corrects label, or re-assigns to a different profile; record filed to the timeline.
8. System confirms with a brief *filed to [profile] > labs* affordance; user returns to home or captures another.

**Error / edge branches.**

- **E1 — AI confidence below threshold.** System shows *let us know where this belongs* — user manually labels and files. Audit: `ai.confidence.low`.
- **E2 — Offline at capture.** Record queues locally; user sees *offline* badge; record syncs on reconnect. Audit: `capture.offline.queued`.
- **E3 — User deletes before filing.** Discard prompt with explicit confirm. Audit: `capture.discarded`.
- **E4 — Voice-note transcription unavailable at v1.** Voice-note stored as audio + manual transcription deferred to v1.x. User sees *transcription coming soon* hint.

**Exit state.**

- Record filed on the profile timeline; inbox decremented.
- Audit: `capture.completed`, `inbox.triaged`, optional `ai.override`.
- Next likely journey: J-07 (share to provider) or return to home.

**PD-2984 envelope touched.** FG-CAPTURE (F/F/F/—/—), FG-INBOX (F/—/F/—/—), FG-BROWSE (F/—/—/—/—).

---

### 4.3 J-03 — Bedside shared-bundle review (PL-01 / PL-02 / PL-03)

- **Journey ID.** J-03.
- **Primary role(s).** PL-01 doctor / PL-02 nurse / PL-03 therapist.
- **Trigger.** Provider receives a notification that a patient has shared a record bundle (NC-01 from FG-SHARE-OUT on the CF-01 side).
- **Preconditions.** PL-* role is licensed and verified (G3=2 satisfied); provider authenticated on mobile; patient’s share contract active.

**Happy path.**

1. Provider sees the notification; taps to open.
2. Mobile-light bundle view opens: patient name + masked DOB + the shared record list (read-only).
3. Provider reviews the records (allergies, medications, recent labs, recent notes — whatever scope the patient shared).
4. Provider taps *acknowledge receipt* — a single-tap affordance that writes to FG-SHARE-AUDIT.
5. If the provider needs to add clinical notes, they open their EHR / web portal (hand-off bridging per PD-2969 §9.3).
6. Provider closes the bundle view; the mobile session remains active for further patient bundles.

**Error / edge branches.**

- **E1 — Share has expired.** Provider sees *this share has expired* with a *request extension* affordance that triggers a CF-01-side notification (NC-02).
- **E2 — Provider is not licensed in the required jurisdiction.** Bundle view is blocked; provider sees a clear explanation; audit: `share.blocked.jurisdiction`.
- **E3 — Provider needs finer access than the shared scope.** Provider taps *request additional records* which opens a request-template for PL-05 admin-support to process (triggers J-11).
- **E4 — Bundle contents require offline review mid-visit.** Bundle is cached for the session (scoped cache); on session end, cache is purged.

**Exit state.**

- Share marked as *viewed* with a timestamp.
- Patient receives a notification (NC-08 *emergency-access-used* analogue — share-viewed variant; or the standard acknowledge-read pattern, depending on share config).
- Audit: `share.viewed`, `share.acknowledged`.
- Provider session remains active for further patient bundles.

**PD-2984 envelope touched.** FG-BROWSE (O scope), FG-REQ-RECV (O/—/S/—/—), FG-SHARE-AUDIT (O own viewings), FG-NOTIF (S share + req events).

---

## 5. T1 journeys

### 5.1 J-04 — Family-vault setup (CF-01 → CF-02)

- **Journey ID.** J-04.
- **Primary role(s).** CF-01 (becomes CF-02 surface overlay on same human).
- **Trigger.** User taps *add family member* from home or from onboarding.
- **Preconditions.** CF-01 authenticated.

**Happy path.**

1. User taps *add family member*; system offers *child* / *adult partner* / *older parent in my care* (relationship chooser).
2. User selects *child*; enters name, date of birth, relationship.
3. System creates a dependant profile under the account; user is now CF-02 (surface activation via TR-02).
4. System prompts *would you like to capture the first records now?* — user can scan vaccination record or defer.
5. System adds the dependant to the profile switcher (FAM-01); home surface updates to show two profile cards.

**Error / edge branches.**

- **E1 — Age of majority detected.** If entered DOB shows the dependant is ≥ 18, system offers *invite as a full account* (J-05 caregiver path) instead of creating a dependant.
- **E2 — Duplicate dependant suspected.** System flags similar-name-and-DOB; user confirms or cancels.
- **E3 — Invalid DOB.** Explicit validation error; user corrects.

**Exit state.**

- Dependant profile exists under the account.
- CF-02 surface activated; FAM-01 switcher shows the new profile.
- Audit: `dependant.created`, `role.cf02.granted`.
- Next likely journey: J-02 (capture) or J-05 (invite a caregiver).

**PD-2984 envelope touched.** FG-PROFILE (F/F/F/F/F), FG-FAMILY (F/F/F/F/F).

---

### 5.2 J-05 — Caregiver invitation acceptance (null → CF-03)

- **Journey ID.** J-05.
- **Primary role(s).** CF-03 (invitee; separate human from CF-01 / CF-02).
- **Trigger.** CF-03 receives an invitation from CF-01 / CF-02 via email / SMS.
- **Preconditions.** Invitation signed link valid and unexpired; invitee device meets biometric-capability gate.

**Happy path.**

1. Invitee opens the signed-link.
2. System shows *[grantor] has invited you to care for [dependant]* with a plain-language explanation of what *caregiver* means (what they will see, what they can do, what audit is kept).
3. Invitee creates their own CF-01 account (J-01 fires if they are new to the app) or signs into an existing account.
4. Invitee confirms acceptance with biometric (G1=2); scope shown again before final confirm.
5. System grants CF-03 on the invited scope; invitee lands on a home that shows *you care for [dependant]* card + the invited profile.

**Error / edge branches.**

- **E1 — Invitation expired.** Clear expiry message; *request a new invitation* affordance triggers a CF-01-side notification.
- **E2 — Invitation revoked before acceptance.** Explicit message; no partial acceptance.
- **E3 — Invitee declines.** System writes `caregiver.declined`; grantor notified.

**Exit state.**

- CF-03 role granted on the specified scope.
- Audit: `caregiver.invited`, `caregiver.accepted`, `role.cf03.granted`.
- Grantor sees *[invitee] accepted* notification.

**PD-2984 envelope touched.** FG-AUTH (F/F/F/—/—), FG-PROFILE (I/S/S/—/—), FG-FAMILY (I/S/—/—/—).

---

### 5.3 J-06 — Delegated-viewer invitation acceptance (null → CF-04)

- **Journey ID.** J-06.
- **Primary role(s).** CF-04.
- **Trigger.** Grantor (CF-01 / CF-02) issues a scoped read-only invitation (e.g. school nurse, temporary caregiver, insurer caseworker).
- **Preconditions.** Scoped invitation link valid; invitee capable of signing in.

**Happy path.**

1. Invitee opens the link; system shows *[grantor] has invited you to view [scope] for [period]*.
2. System makes the read-only nature and the scope explicit: *you will be able to see [list of categories] for [list of profiles]. You will not be able to edit, share, or delegate.*
3. Invitee authenticates (G1=1 single-factor sufficient for CF-04 per PD-2986 §5.6).
4. System grants CF-04 on the invited scope; invitee lands on a read-only home.

**Error / edge branches.**

- **E1 — Invitee attempts to capture / share.** UI does not surface the affordance; error rendered only if API is hit directly. Audit: `permission.violation.attempted`.
- **E2 — Grantor reduces scope mid-session.** Invitee’s session refreshes on next foreground; new scope applied; notification surfaces (*scope updated*).
- **E3 — Invitee attempts to accept expired link.** Clear expiry; *request fresh link* affordance.

**Exit state.**

- CF-04 role granted on the per-profile + per-category scope (resolving PD-2984 §9.1).
- Audit: `viewer.invited`, `viewer.accepted`, `role.cf04.granted`.

**PD-2984 envelope touched.** FG-BROWSE (I/—/—/—/—), FG-MEDS (I/—/—/—/—), FG-SHARE-AUDIT (I own viewings).

---

### 5.4 J-07 — Share records to a new provider (CF-01 → PL-01 handoff)

- **Journey ID.** J-07.
- **Primary role(s).** CF-01 issues; PL-01 receives (§4.3 J-03 fires on the receive side).
- **Trigger.** CF-01 has an upcoming visit with a new provider.
- **Preconditions.** CF-01 authenticated; target provider in registry (or CF-01 enters free-text provider identifier).

**Happy path.**

1. CF-01 taps *share records* from a profile or from the home surface.
2. Scope selector opens: *which records?* — user selects categories + specific items (basic selector v1; advanced v1.x).
3. Destination chooser: *scan QR at the clinic* / *email to provider* / *PDF download* / *direct via provider registry*.
4. User selects *direct via registry*; enters provider identifier; system confirms provider exists in registry.
5. Expiry chooser: *how long?* — default 30 days; user can shorten or extend (up to 90).
6. User confirms; biometric re-prompt fires for the share-issuance (high-severity action).
7. System issues the share contract; generates QR for in-person presentation (still works if network is poor); the provider gets NC-01 / share-received notification.

**Error / edge branches.**

- **E1 — Provider not in registry.** User gets *email as PDF* fallback; manual provider onboarding is a separate stream.
- **E2 — Scope builder needed but user wants complex scope.** System says *advanced scope builder is coming soon; for now, share these categories* and completes with a simpler selector.
- **E3 — Share expires during active viewing.** Provider sees *share has expired* (J-03 E1).

**Exit state.**

- Share contract created; provider notified.
- Audit: `share.created`, `share.contract.issued`.
- FG-SHARE-AUDIT row populated on CF-01 side.

**PD-2984 envelope touched.** FG-SHARE-OUT (F/F/F/F/—), FG-SHARE-AUDIT (F/—/—/—/—).

**PD-2973 cross-reference.** P-12.

---

### 5.5 J-08 — Issue a 48-hour trusted-contact grant (CF-01 → CF-06)

- **Journey ID.** J-08.
- **Primary role(s).** CF-01 issues; CF-06 is the grantee (the CF-06 side is implicit — they receive a link, they do not go through J-06).
- **Trigger.** Pre-emergency or pre-travel scenario; CF-01 wants a named contact to be reachable for a bounded window (PD-2968 SY-S3).
- **Preconditions.** CF-01 authenticated.

**Happy path.**

1. CF-01 opens *trusted contact* from settings or emergency-bundle surface.
2. System asks *which contact?* — user selects from address book or enters details.
3. Scope chooser: *which records?* — defaults to the emergency-bundle slice (allergies, current medications, recent visits summary).
4. Window chooser: *48 hours starting now* (only v1 option; no extension).
5. User confirms with biometric (G1=2 required for issuance).
6. System sends the contact a signed 48h link; CF-01 sees *trusted contact active* on the surface with a countdown.

**Error / edge branches.**

- **E1 — Contact opens link after expiry.** Link is dead; audit: `trusted_contact.access.expired`.
- **E2 — CF-01 wants to revoke early.** *Revoke now* affordance fires; auto-revocation event.
- **E3 — CF-01 already has an active trusted-contact grant.** System asks whether to *replace* or *keep and add* (rate-limit v0.2 per §14.6).

**Exit state.**

- CF-06 role granted on scoped 48h window (TR-07).
- Audit: `trusted_contact.granted`, `trusted_contact.revoked` (auto at T+48h).
- CF-01 receives NC-09 each time the contact views.

**PD-2984 envelope touched.** FG-TRUST (F/—/F/F/F), FG-NOTIF (NC-09 receives).

---

### 5.6 J-09 — Emergency-bundle configuration (CF-01)

- **Journey ID.** J-09.
- **Primary role(s).** CF-01.
- **Trigger.** User wants lock-screen Medical ID + first-responder access configured.
- **Preconditions.** CF-01 authenticated; biometric enrolled; OS permission for Medical ID integration granted.

**Happy path.**

1. CF-01 opens *emergency* from settings.
2. System shows *what first responders will see* — a preview of the bundle.
3. User edits: allergies (from timeline or manual add), current medications (linked from FG-MEDS), emergency contact, blood type (optional), do-not-resuscitate flag (optional).
4. User chooses *make available without unlock* (OS Medical ID integration) or *require biometric* (user must unlock to show).
5. System writes to OS Medical ID / Android Emergency Information; confirmation shown.
6. User can opt-in other profiles (e.g. children) to the same bundle style.

**Error / edge branches.**

- **E1 — OS permission denied.** System shows how to grant permission in OS settings; bundle writes to app-internal only (still accessible if device unlocked).
- **E2 — User wants to test.** *Preview as first responder* affordance shows the lock-screen render.
- **E3 — Sensitive items (DNR).** System shows a clarifying note about legal standing (varies by jurisdiction).

**Exit state.**

- Emergency bundle written; lock-screen entry visible.
- Audit: `emergency.bundle.configured`.
- NC-08 non-silenceable is primed for future fire events.

**PD-2984 envelope touched.** FG-EMRG (F/F/F/—/F).

**PD-2973 cross-reference.** P-13.

---

### 5.7 J-10 — Adult-transition completion (TR-06)

- **Journey ID.** J-10.
- **Primary role(s).** CF-05 (new) + prior CF-02 / CF-01 (co-consenting).
- **Trigger.** Dependant reaches age of majority; dependant themselves initiates on their own device.
- **Preconditions.** Dependant age-verified; government-ID capable of attestation.

**Happy path.**

1. Dependant (now young adult) opens the app on their device; taps *I’m taking over my own records* (ideally prompted by an age-triggered notification on the grantor side).
2. System requests government-ID attestation (G1=2 for the transition).
3. System cross-validates the attested DOB against the dependant profile.
4. System sends consent requests to both the dependant (on their device) and the prior grantor (on theirs). Both must confirm with biometric.
5. Records migrate from the dependant profile to the new CF-05 account.
6. Dependant profile is archived (not deleted) on the prior account; CF-05 account lands on a home surface with all migrated records.

**Error / edge branches.**

- **E1 — Prior grantor declines consent.** Transition cannot complete; dependant can either retry later or escalate to support (J-13).
- **E2 — DOB mismatch (e.g. typo at onboarding).** Transition paused; support ticket opened.
- **E3 — Incomplete migration (large dataset).** System shows *migration in progress* and completes in background; dependant sees partial at first open.

**Exit state.**

- CF-05 exists on a new account; dependant profile archived on the prior.
- Audit: `adult_transition.initiated`, `adult_transition.consent.pair_confirmed`, `records.migrated`, `dependant.archived`, `role.cf05.granted`.

**PD-2984 envelope touched.** FG-PROFILE, FG-FAMILY, FG-BROWSE, FG-CAPTURE, FG-MEDS, FG-INSUR — transitions from dependant-under-CF-02 cells to own-account CF-05 cells.

**PD-2986 transition.** TR-06.

---

### 5.8 J-11 — Admin-support provider handles a pending record request (PL-05)

- **Journey ID.** J-11.
- **Primary role(s).** PL-05.
- **Trigger.** Inbound record request arrives in the clinic’s queue (originally sent by CF-01 at J-07 or P-08).
- **Preconditions.** PL-05 authenticated; licensed to act on behalf of the provider.

**Happy path.**

1. PL-05 opens their pending-requests surface on mobile (small queue view only).
2. PL-05 taps a request; sees *from [patient] requesting [records]*.
3. PL-05 verifies the patient’s identity + request legitimacy (on-clinic-side workflow); fetches the requested records in their EHR.
4. PL-05 uploads the records as a response bundle (upload itself happens on web portal — PL-05 mobile is mostly view-only for uploads).
5. PL-05 acknowledges the response sent in the mobile inbox (lightweight completion).
6. Patient receives NC-04 *response-received*; J-03 fires on their side (if they open the response on mobile) or the equivalent web journey fires.

**Error / edge branches.**

- **E1 — Requested records not in clinic’s system.** PL-05 marks *not-on-file*; patient gets a polite rejection with reason.
- **E2 — Identity-verify fails.** Request stays in queue until clinic-side identity re-check.
- **E3 — Patient has re-requested already.** Duplicate detected; PL-05 merges or rejects.

**Exit state.**

- Record request marked completed or rejected.
- Audit: `request.responded`, `request.rejected` (if applicable).
- NC-04 fires on patient side.

**PD-2984 envelope touched.** FG-REQ-SEND (O on-behalf-of), FG-REQ-RECV (O/—/F/—/—).

**PD-2973 cross-reference.** P-08, P-09.

---

## 6. T2 journeys

### 6.1 J-12 — Travel export (CF-01)

- **Journey ID.** J-12.
- **Primary role(s).** CF-01.
- **Trigger.** User is preparing for a trip; wants an offline bundle accessible without network.
- **Preconditions.** CF-01 authenticated; device has space for bundle.

**Happy path.**

1. CF-01 taps *travel export* (from settings or the share surface).
2. User selects which profiles to include (multi-select for family).
3. User selects categories; system estimates bundle size.
4. User chooses format — *encrypted on-device PDF* / *PIN-protected offline folder*.
5. User sets a bundle PIN; biometric re-prompt confirms issuance.
6. System builds the bundle; user sees *ready* + *view* / *share* / *delete* affordances.

**Error / edge branches.**

- **E1 — Bundle too large for device.** System suggests a reduced scope.
- **E2 — User wants to print at travel destination.** *Print-safe PDF* variant available.
- **E3 — User returns from trip.** System prompts *delete bundle?* after a configurable period.

**Exit state.**

- Bundle exists on-device; accessible offline until deletion.
- Audit: `travel_export.created`.
- PD-2968 SY-S4 anchor fulfilled.

**PD-2984 envelope touched.** FG-TRAVEL (F/F/F/F/—).

**Tier note.** T2 because PD-2968 SY-S4 is a v0.2 candidate (PD-2977 WL-03).

---

### 6.2 J-13 — Support diagnostic-bundle share (CF-01 → IN-01)

- **Journey ID.** J-13.
- **Primary role(s).** CF-01 initiates; IN-01 receives consented slice.
- **Trigger.** CF-01 hits a problem and wants support to help; support requests a diagnostic-bundle share.
- **Preconditions.** CF-01 authenticated; support ticket opened (via web at v1; CF-01 mobile authoring deferred per PD-2984 DG-6).

**Happy path.**

1. Support (IN-01 side) opens a ticket; requests a diagnostic-bundle with a scoped reason.
2. CF-01 receives a request *support needs to see [specific slice] for ticket #[ID]*.
3. CF-01 reviews the scope; confirms with biometric.
4. Slice becomes visible to IN-01 for a bounded window (typically 24 hours per PD-2984 §7.4).
5. IN-01 reviews; writes ticket notes; closes loop.
6. CF-01 sees *support accessed [slice] for ticket #[ID]* in their share-audit (user-visible per PD-2986 DG-10 default).

**Error / edge branches.**

- **E1 — CF-01 declines the share.** IN-01 cannot proceed with the consented-slice path; escalates to other support methods.
- **E2 — Scope creeps.** If IN-01 needs broader access, a fresh consent event is required (no silent broadening).
- **E3 — Bundle expires mid-review.** IN-01 must request a fresh consent.

**Exit state.**

- Ticket resolved or escalated; consented slice access terminates.
- Audit: `support.consent.granted`, `support.consent.revoked`, `support.slice.accessed`.

**PD-2984 envelope touched.** FG-SUPPORT (F/—/—/F/—), FG-SHARE-AUDIT (F/—/—/—/—).

**Tier note.** T2 because the CF-side ticket-authoring is a DG-6 deferral; v1 ships the share-diagnostic path only.

---

### 6.3 J-14 — Consented-slice support review (IN-01)

- **Journey ID.** J-14.
- **Primary role(s).** IN-01.
- **Trigger.** J-13 completes on the CF-01 side; IN-01 session is active.
- **Preconditions.** IN-01 authenticated on internal-staff system; ticket ID known; CF-01 consent granted.

**Happy path.**

1. IN-01 opens the ticket on their mobile surface (or web — mobile is mostly for on-call response).
2. IN-01 sees the scoped slice: *[items the user consented to]*.
3. IN-01 reviews; writes internal ticket notes (F on ticket notes per §7.2 FG-SUPPORT row).
4. IN-01 resolves the ticket; consent event auto-revokes.
5. Audit record shows IN-01 viewed [items] at [time] for ticket [ID].

**Error / edge branches.**

- **E1 — IN-01 needs broader scope.** Triggers a fresh J-13 request.
- **E2 — IN-01 accidentally accesses outside scope.** System blocks at permission-cell level; audit: `permission.violation.blocked`.
- **E3 — CF-01 revokes mid-review.** IN-01 session loses the slice immediately; audit event fires.

**Exit state.**

- Ticket resolved / escalated.
- Audit trail complete; provider-visible flag set per PD-2984 DG-3.

**PD-2984 envelope touched.** FG-SUPPORT (F/—/F/—/—), FG-BROWSE (O ticket slice), FG-SHARE-AUDIT (O provider-visible).

---

## 7. Role-switch UX specification

Resolves PD-2986 Known-Limitation #5.

### 7.1 When role-switch UX is needed

When a single human holds multiple roles **on the same account scope** (PD-2986 §7.1). At v1, this is rare because CF-01 / CF-02 on the same account is surface-overlay, not role-switch. The primary role-switch case is:

- Human holds CF-01 on their own account **and** CF-03 on someone-else’s account.
- Human holds CF-01 on their own account **and** CF-04 on someone-else’s account.
- Provider (PL-*) holds their own CF-01 + a PL-* role on a patient’s bundle.

These are **cross-account** role-switches, not intra-account role-switches.

### 7.2 Principle: one role-context per session (PD-2986 §7.3 invariant)

- Each session has exactly one active role-context.
- Switching role-context **ends the current session and starts a new one** (fresh audit chain).
- There is no *silent background role-switch*. Every switch is audit-recorded.

### 7.3 UX contract

1. **Account switcher affordance.** A persistent affordance in the app chrome (PD-2987 v0.1 does not prescribe the surface placement) labelled *switch account*.
2. **Switch shows scope.** Before confirming the switch, the user sees *you are about to switch to: [scope + role]*.
3. **Biometric re-prompt.** Every switch fires a biometric re-prompt (G1=2). This is a deliberate friction.
4. **Session teardown.** On switch, the prior session terminates; any unfinished captures (J-02 step 4–6) are preserved in a per-session staging area that the user can return to on switching back.
5. **Fresh notification context.** The notification surface refreshes to show only the new context’s events.

### 7.4 Non-supported patterns

- **Side-by-side role views.** Not supported at v1. One role-context, one session, one view.
- **Automatic role-switching on notification open.** If a notification is for a different role-context, the user is prompted to switch; the switch is never automatic.
- **Persisting drafted-share across role-switch.** Drafted shares are role-scoped; switching discards draft (with explicit warning).

### 7.5 DG-4 TR-05 UX implications (PD-2986)

TR-05 (caregiver → delegated viewer scope reduction) fires on grantor action only. The invitee experiences this as:

1. On next foreground, the invitee sees *scope changed* toast.
2. Session continues; the reduced scope is applied immediately.
3. Any in-progress action that exceeded the new scope is aborted with *no longer permitted in your reduced scope*.
4. Audit fires (`role.cf03.to.cf04.transition`).

No biometric re-prompt on scope reduction (the user did not initiate).

---

## 8. Cross-cutting journey patterns

### 8.1 JP-01 — Session timeout

- Sessions time out after 24 hours of no foreground activity (default; configurable per-role).
- CF-06 (48h trusted contact) sessions end at grant expiry regardless of foreground.
- PL-* sessions time out after 2 hours of no activity (shorter — clinical contexts).
- Timeout fires a silent re-auth prompt on next foreground (biometric only, no password required for CF-*).

### 8.2 JP-02 — Biometric re-prompt gate

Biometric re-prompt fires for:

- Any **share-out** action (J-07 / J-08).
- Any **delegation** action (J-04 / J-05 triggers / J-08 triggers).
- Any **transition** action (J-10 TR-06).
- Any **account-deletion** or **role-revocation** by CF-01 / CF-02.

Biometric re-prompt does **not** fire for:

- View-only browsing (FG-BROWSE reads).
- Capture actions (J-02 happy path; capture is routine).
- AI triage (J-02 step 6–7).

### 8.3 JP-03 — Revocation mid-session

- When a role is revoked mid-session, the session terminates on next foreground (or within 60s if the app is open).
- The affected user sees *your access to [scope] has been updated*.
- Any in-flight actions are aborted with a friendly error.
- Audit fires.

### 8.4 JP-04 — Notification-interrupt handling

- Notifications do not interrupt a capture-in-progress (J-02 steps 4–6). They land in the notification centre.
- Notifications can interrupt a share-in-progress (J-07) only if the interruption is a higher-severity event (e.g. revocation of the pre-condition role).
- **NC-08 emergency-access-used** interrupts any journey with a system-level prompt (non-silenceable).

### 8.5 JP-05 — Share-expiry interrupt

- When a share a user is viewing expires mid-view (J-03 E1), the view is replaced with *this share has expired*.
- The user can request extension; the grantor side receives an NC-01 variant.

### 8.6 JP-06 — Background-return recovery

- On foreground-return after background, the app verifies session validity (biometric if beyond JP-02 window) before rendering sensitive content.
- Staged captures (J-02 staging area) persist across background-return.

### 8.7 JP-07 — Offline-mode journey resilience

- J-02 capture works offline (queue-and-sync).
- J-07 share-out requires network (to issue share contract); fails cleanly with retry.
- J-03 bundle review requires network at first open; subsequent views within the session use session-cache.
- J-12 travel export is explicitly designed for offline post-export.

### 8.8 JP-08 — Error density

Journeys name error branches at narrative density (2–4 per T0 / T1 journey). Full error taxonomy is engineering-downstream; this pattern prevents over-narration in the document.

---

## 9. Multi-role journey composites

Built from PD-2984 §12 worked examples. These compose the atomic journeys into multi-role flows.

### 9.1 JC-01 — Erin: CF-01 + CF-03 cross-account composite

*Anchors.* PD-2984 §12.1.

*Composite.*

- Erin executes J-01 (onboard own account) → J-02 (captures own records) → J-05 elsewhere (accepts CF-03 invitation from her mother Ada).
- Erin then executes J-02 on Ada’s account as CF-03 (invited-scope capture).
- When Erin wants to switch, §7 role-switch UX fires.

*Audit integration.* Each leg writes an independent chain; there is no single *Erin* audit stream — there are *Erin on her account* and *Erin on Ada’s account* streams.

### 9.2 JC-02 — Dave + Dr. Osei + PL-05 admin composite

*Anchors.* PD-2984 §12.3.

*Composite.*

- Dave (CF-01) executes J-07 (share to Dr. Osei) → NC-01 fires on Dr. Osei side.
- Dr. Osei executes J-03 (bedside review) with PL-01 role on Dave’s shared bundle.
- Dr. Osei needs more; triggers a request; PL-05 at Dr. Osei’s clinic executes J-11 (admin-support processes request) → Dave receives NC-04.
- Dave returns to mobile, opens the response (J-03-analogue on his CF-01 side).

*Cross-role audit.* FG-SHARE-AUDIT carries the full chain from CF-01 side; PL-01 and PL-05 sides each see their own viewings.

---

## 10. Audit-trail integration points

### 10.1 Per-journey audit event summary

| Journey | Primary audit events |
|---|---|
| J-01 | `account.created`, `role.cf01.granted`, `biometric.enrolled`, `profile.self.created` |
| J-02 | `capture.started`, `capture.completed`, `inbox.triaged`, `ai.override` |
| J-03 | `share.viewed`, `share.acknowledged` |
| J-04 | `dependant.created`, `role.cf02.granted` |
| J-05 | `caregiver.invited`, `caregiver.accepted`, `role.cf03.granted` |
| J-06 | `viewer.invited`, `viewer.accepted`, `role.cf04.granted` |
| J-07 | `share.created`, `share.contract.issued`, `share.notification.sent` |
| J-08 | `trusted_contact.granted`, `trusted_contact.revoked` (auto at T+48h), `trusted_contact.accessed` (per-view) |
| J-09 | `emergency.bundle.configured`, `emergency.bundle.updated` |
| J-10 | `adult_transition.initiated`, `adult_transition.consent.pair_confirmed`, `records.migrated`, `dependant.archived`, `role.cf05.granted` |
| J-11 | `request.responded`, `request.rejected` |
| J-12 | `travel_export.created`, `travel_export.deleted` |
| J-13 | `support.consent.granted`, `support.consent.revoked`, `support.slice.accessed` |
| J-14 | `ticket.opened`, `ticket.closed`, `slice.accessed` |

### 10.2 Cross-cutting audit

- **JP-03 revocation** writes `role.{id}.revoked`, `session.{id}.terminated`, `cache.{id}.purged`.
- **§7 role-switch** writes `session.{from}.terminated`, `session.{to}.started`, `role_switch.audit`.
- **Permission violations** write `permission.violation.blocked` or `permission.violation.attempted`.

### 10.3 Audit retention

Per PD-2986 §8.5: minimum 7-year retention for healthcare-adjacent audit events. Journeys do not override; the retention policy is audit-system-side.

---

## 11. Open questions for PD-2985

6 decision gates for journey-layer ratification. Combined with PD-2986 (10 DGs) and PD-2984 (9 DGs), total PD-2985 validation load is **25 DGs**.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-J1 | Is the J-01 onboarding flow acceptable (biometric enrolment is opt-in, not required)? | Yes — opt-in (accessibility-sensitive) | Required (higher security) | Neither required nor prompted |
| DG-J2 | Does J-03 PL-01 show masked or full DOB on the bedside bundle view? | Masked at open; reveal on explicit tap | Full at open | Always masked |
| DG-J3 | Is the §7 role-switch biometric re-prompt (JP-02) friction acceptable? | Yes — biometric re-prompt on every switch | Optional (user preference) | Re-prompt skippable at v1 |
| DG-J4 | Does J-10 adult-transition require both dependant and grantor to confirm with biometric, or is one-sided attestation + 7-day cooling-off sufficient? | Dual biometric confirmation | One-sided + 7-day cooling-off | One-sided, immediate |
| DG-J5 | Is J-13 CF-side *ticket authoring* deferred to v1.x (per PD-2984 DG-6)? | Yes — v1.x | Ship at v1 | Never (web-only permanently) |
| DG-J6 | Does JP-04 NC-08 emergency-access-used interrupt with a full-screen prompt, or surface as a heads-up banner? | Full-screen prompt (trust-pillar gravity) | Heads-up banner | Silent audit-only |

---

## 12. Known limitations

1. **No screen-level choreography.** Per AC, journeys are described pre-screen. Real screen flows may fold / unfold steps differently; PD-2987 does not constrain the design-production fold.
2. **Error branches at narrative density.** 2–4 per journey is intentional; a complete error taxonomy is engineering-downstream.
3. **Jurisdictional variance out of scope.** J-10 TR-06 assumes a single age of majority (per PD-2986 DG-3). Multi-jurisdiction journeys deferred.
4. **Web-side journeys not authored.** Many journeys have a web-side analogue (e.g. J-11 PL-05 processing happens mostly on web). Web journeys are owned by the web-side journey doctrine.
5. **Voice-note transcription gap.** J-02 E4 names the v1 gap; no fallback journey authored for voice-note discovery.
6. **Bulk operations out of scope.** Journeys are single-record / single-share. Bulk journeys (multi-delete, multi-share) deferred to v0.2 if demand surfaces.
7. **No first-responder-facing journey.** FG-EMRG lock-screen view is OS-mediated; no app journey; J-09 authors the configuration side only.
8. **Role-switch surface placement not specified.** §7 names the UX contract but not where the affordance lives in the chrome; Design Lead owns placement.
9. **No partner-onboarding journey.** Partner registry (for provider licensure) is an org-side process; no user-facing journey.
10. **IN-02 executive journey not authored.** IN-02 is a v0.2 candidate; if it ships, a minimal *open aggregate dashboard* journey would be added.

---

## 13. Self-acceptance gate

10-item self-check.

1. 14 journeys enumerated in §3 inventory. ✓
2. Tier distribution: 3 T0 / 8 T1 / 3 T2 (§3.2). ✓
3. Every journey uses the 7-field §2 schema. ✓
4. Every journey cites PD-2984 permission envelope. ✓
5. Every journey names audit events. ✓
6. §7 role-switch UX specification resolves PD-2986 Known-Limitation #5. ✓
7. §8 cross-cutting journey patterns: 8 patterns named. ✓
8. §9 multi-role composites: 2 composites built from PD-2984 §12 worked examples. ✓
9. §10 audit-trail integration: per-journey events enumerated. ✓
10. §11 open-questions register: 6 DGs for PD-2985 with default / alternate / reject. ✓

All 10 checked. Bundle is PD-2985-ready.

---

## 14. Handoff

### 14.1 What PD-2987 delivers to downstream subtasks

- **To PD-2985 (stakeholder validation).** §11 DGs (6 items) form the journey-layer validation agenda. Combined with PD-2986 (10) + PD-2984 (9), PD-2985 convenes on **25 total DGs** across the PD-2983 bundle.
- **To Design Lead.** §§4–6 journeys + §7 role-switch + §8 patterns = the canonical per-role flow narrative for screen design. Design production is unblocked on PD-2985 ratification.
- **To Engineering Lead.** §10 audit-integration points + §8 cross-cutting patterns (especially JP-03 revocation, JP-07 offline resilience, JP-02 biometric gate) = implementation anchors.

### 14.2 PD-2983 story-level closure

On PD-2985 ratification:

- The complete PD-2983 bundle (role schema + permission matrix + journey catalogue) becomes v0.3 doctrine.
- Design production can begin for the ratified journey set.
- Engineering can begin RBAC derivation from PD-2984 + audit-event implementation from PD-2987 §10.

### 14.3 Open loops

- DG-J5 ticket-authoring may add a J-15 at v0.2.
- DG-J4 dual-biometric may amend J-10 happy path.
- PD-2986 DG-2 IN-02 v1 mobile ratification would add a J-15 executive journey.
- Voice-note transcription resolution would modify J-02 E4.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2987 | 2026-04-22 | Initial catalogue. 14 journeys (§3): 3 T0 (J-01 onboarding, J-02 capture, J-03 bedside review), 8 T1 (J-04 family, J-05 caregiver accept, J-06 delegated viewer accept, J-07 share-out, J-08 trusted-contact 48h, J-09 emergency bundle, J-10 adult transition, J-11 admin-support request), 3 T2 (J-12 travel export, J-13 support share, J-14 IN-01 consented-slice review). 7-field journey schema (§2). Role-switch UX (§7) resolving PD-2986 KL-5. 8 cross-cutting patterns (§8: session timeout, biometric re-prompt gate, revocation mid-session, notification interrupt, share expiry, background return, offline resilience, error density). 2 multi-role composites (§9). Per-journey audit integration (§10). 6 DGs (§11) for PD-2985. Combined PD-2985 load = 25 DGs. 10 known limitations (§12). 10-item self-acceptance gate (§13, all ✓). Handoff (§14). Pending PD-2985 ratification. |
