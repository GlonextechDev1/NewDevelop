# PD-2975 — Mobile Use-Case → Feature Map

> **Parent story:** [PD-2971 — Task 1.2 — Define Mobile Core Use Cases](https://glonextech.atlassian.net/browse/PD-2971)
> **Subtask:** [PD-2975 — Map Use Cases to Mobile App Features](https://glonextech.atlassian.net/browse/PD-2975)
>
> **Upstream within PD-2971:**
> - [PD-2974 — Mobile Use-Case Prioritization](./pd-2974-mobile-use-case-prioritization.md) — the *rank* artefact; 14 priority items across T0/T1/T2 with score-band rubric.
>
> **Upstream identity contract (PD-2965 bundle):**
> - [PD-2970 — Mobile Positioning](./pd-2970-mobile-positioning-statement.md)
> - [PD-2968 — Mobile Use-Case Catalogue](./pd-2968-mobile-use-cases.md) (19 entries in 4 clusters)
> - [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md) (34 exclusions in 5 zones)
> - [PD-2969 — Mobile vs. Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) (34 surfaces with 4-value treatment taxonomy)
> - [PD-2966 — Validation Playbook](./pd-2966-mobile-positioning-validation.md)
>
> **Sibling subtasks under PD-2971 (downstream):**
> - [PD-2973 — Document Detailed User Flows](https://glonextech.atlassian.net/browse/PD-2973) — consumes this map.
> - [PD-2972 — Validate Use Cases with Stakeholders and End Users](https://glonextech.atlassian.net/browse/PD-2972) — terminal validation.
>
> **Parent AC (verbatim):** *“mobile app priorities reflect real-world user behavior.”*
> **Workflow position.** PD-2971 runs *rank → map → detail → validate*. PD-2974 was *rank*. PD-2975 (this document) is **map** — it takes the 14 priority items from PD-2974 and assigns each one to concrete mobile app features, surfaces, and modules. PD-2973 consumes this mapping to author flows; PD-2972 validates the whole bundle.
>
> **Artefact shape.** A tier-ordered feature map with an 8-field per-item schema, a cross-cutting infrastructure register, a PD-2969 surface-to-use-case inversion table, and an explicit v1 scope roll-up.

---

## 1. Purpose

### 1.1 What this document is

- **A tier-ordered feature map** for the 14 priority items from PD-2974 §5.5. T0 items first, then T1 in ranked order, then T2.
- **An 8-field per-item entry** (§2) that binds each use case to: PD-2968 catalogue anchors · PD-2969 mobile surface IDs · concrete feature names · explicit v1 scope boundary · upstream dependencies on other P-IDs.
- **A cross-cutting infrastructure register** (§6) for features that serve multiple P-IDs (notifications, profile switcher, camera access, offline cache, session / auth). Named once, cross-referenced from each consumer.
- **A PD-2969 surface ↔ P-ID inversion table** (§7) — a sanity check that every mobile-in-scope PD-2969 surface either has a P-ID consumer or is explicitly listed as unmapped-and-why.
- **A v1 scope roll-up** (§9) — a single consolidated list of what ships in v1 across all 14 priority items, extracted from the per-item §3–§5 boundary fields.

### 1.2 What this document is NOT

- **Not a build estimate.** Engineering effort, team assignment, and sequencing within a tier are out of scope here. Capacity planning consumes this document but adds team and estimate data.
- **Not a UX flow specification.** Step-by-step flows per item are the job of PD-2973 (*detail*). This document names *what features exist* and *which surface they live on*; it does not specify *how a user walks through them*.
- **Not a new positioning claim.** The identity contract is locked in the PD-2965 bundle. This document consumes PD-2969 surface IDs; it does not redefine them.
- **Not a feature-detail specification.** Visual design, copy, accessibility, and interaction-level behavior are downstream of PD-2973 and of per-feature Jira stories. This document names features, not their internals.
- **Not a reprioritization of PD-2974.** The ranking and tier assignments are inherited as-is. If this mapping exposes a feature-level problem that casts doubt on a ranking, it is flagged as an Appendix C open question for PD-2972 rather than silently re-ranking.
- **Not a committed quarter-by-quarter roadmap.** The v1 / v1.x distinction is a *scope boundary*, not a *ship date*. Ship dates belong to capacity-based quarterly planning.

### 1.3 Audience

Primary: the engineering tech lead preparing backlog refinement against this map; the design lead shaping surface ownership; the PM owning PD-2971. Secondary: the PD-2973 flow author (consumes §3–§5 + §6 to know what to write flows for); the PD-2972 validation facilitator (consumes §3–§5 + §7 + §9 + Appendix C).

### 1.4 Reading protocol

Start with §2 (schema) and §9 (v1 scope roll-up) for the shape-of-the-whole. Then §3 (T0) for the must-ship-v1 triad. Then §4 (T1) in ranked order. §5 (T2) is the defer-to-v1.x bucket. §6 cross-cutting infrastructure is where most features that serve multiple items live; read it after any 2 per-item entries that cite the same infrastructure cluster.

---

## 2. Mapping schema (8 fields per entry)

Each priority item is expressed as an 8-field entry. The fields are intentionally short — this document maps, it does not specify.

| # | Field | Description |
|---|---|---|
| 1 | **P-ID** | The P-ID from PD-2974 ranking (P-01 through P-14). |
| 2 | **Tier · Rank · Score** | Inherited from PD-2974 §5.5 (e.g. *T0 · rank 1 · 45*). |
| 3 | **Use-case name** | The PD-2971 priority item (verbatim). |
| 4 | **PD-2968 anchors** | Catalogue entry IDs (VC-P1 … CO-S2) or *(none — new entry)*. |
| 5 | **PD-2969 surface IDs** | Mobile-in-scope surface IDs (CAP-*, BRW-*, FAM-*, PRV-*, CON-*) or *(none — infrastructure)*. |
| 6 | **Mobile features (v1)** | Concrete named features that ship in v1 for this item. Named, not described. |
| 7 | **v1 scope boundary** | What ships in v1 vs. what defers to v1.x or later. Two sub-points: *In v1* and *Defers*. |
| 8 | **Upstream dependencies (P-IDs)** | Which other priority items’ features this one relies on (e.g. P-07 *view timeline* depends on P-04 *capture* producing records to view). |

Tier banding, rank order, and score inheritance come from [PD-2974 §5.5](./pd-2974-mobile-use-case-prioritization.md). PD-2969 surface IDs and treatment values come from [PD-2969 §3–§9](./pd-2969-mobile-vs-web-differentiators.md).

---

## 3. T0 feature map (3 items — must ship v1)

### 3.1 P-01 — Sign in / onboarding

- **Tier · Rank · Score.** T0 · rank 1 · 45.
- **Use-case name.** Sign in / onboarding.
- **PD-2968 anchors.** *(none — new entry; candidate for PD-2968 v0.2 amendment per PD-2974 §3.3.)*
- **PD-2969 surface IDs.** *(none — infrastructure, not a content surface.)*
- **Mobile features (v1).** Biometric unlock (fingerprint / face) · passcode fallback · email-and-passcode account creation · second-factor (TOTP) enrolment and challenge · session persistence · sign-out · account-recovery kickoff (email-based; full recovery flow is web-lead per PD-2969 FAM-02 bridging).
- **v1 scope boundary.**
  - *In v1:* biometric + passcode + email/password + TOTP 2FA + session persistence + account-recovery kickoff.
  - *Defers:* hardware-key (WebAuthn platform authenticators beyond the OS-default) · OAuth social sign-in · passkeys (passwordless) — all v1.x or later.
- **Upstream dependencies.** None (foundation). Every other P-ID depends on P-01 being shipped.

### 3.2 P-04 — Capture and upload documents

- **Tier · Rank · Score.** T0 · rank 2 · 42.
- **Use-case name.** Capture and upload documents.
- **PD-2968 anchors.** VC-S1 · FO-S3 · PI-S2.
- **PD-2969 surface IDs.** CAP-01 (photo capture) · CAP-03 (multi-page scan-to-vault) · CAP-04 (voice note).
- **Mobile features (v1).** Camera-scan photo capture (single-shot) · multi-page PDF scanner (CAP-03) · image quality auto-check (brightness / sharpness / edge detection) · rename and tag on capture · profile-target selector (which profile this record belongs to) · voice-note capture (CAP-04) with device-side transcription target (v1 scope caveat below) · upload progress and retry · offline-capture queue (records captured offline sync when connectivity returns).
- **v1 scope boundary.**
  - *In v1:* CAP-01 single-shot · CAP-03 multi-page · profile-target selector · offline queue · manual rename + tag.
  - *Defers:* CAP-04 voice-note transcription (capture ships v1 as audio file; transcription ships v1.x) · inbox auto-pre-fill (depends on P-06 AI layer, see §4.9) · bulk import (that is CAP-05 / P-05 / PD-2969 web-lead).
- **Upstream dependencies.** P-01 (auth gate) · infrastructure: camera API, offline cache, profile switcher (see §6.1 / §6.2 / §6.5).

### 3.3 P-07 — View health timeline

- **Tier · Rank · Score.** T0 · rank 3 · 40.
- **Use-case name.** View health timeline.
- **PD-2968 anchors.** VC-P2 · CO-S2.
- **PD-2969 surface IDs.** BRW-01 (vault list) · BRW-02 (profile detail) · BRW-03 (recent activity panel) · BRW-04 (search) · CON-01 (chronic-condition longitudinal thread, *scoped* on mobile).
- **Mobile features (v1).** Vault list (BRW-01) · profile detail view with section stack (BRW-02) · recent activity panel (BRW-03 — already shipped via PD-915) · cross-vault search (BRW-04) · chronological timeline per profile · per-section filter (medications · labs · visits · vaccinations · documents) · record detail view with source-document preview · chronic-thread mobile-scoped view (CON-01, subset of web’s deep thread surface) · empty-state placeholders per section.
- **v1 scope boundary.**
  - *In v1:* BRW-01 · BRW-02 · BRW-03 · BRW-04 (basic full-text) · CON-01 scoped (latest encounter + summary pillars) · timeline chronology with section filter.
  - *Defers:* BRW-04 faceted / advanced search (v1.x) · CON-01 deep-thread view with all encounters (web-lead; mobile scoped v1.x expansion) · custom timeline views / saved filters (v2+).
- **Upstream dependencies.** P-01 (auth) · P-04 (records to display) · P-09 (provider-originated records arrive via P-09) · infrastructure: profile switcher, timeline data model (§6.5 / §6.6).

---

## 4. T1 feature map (9 items — should ship v1, in ranked order)

### 4.1 P-10 — View prescriptions (rank 4 · 37)

- **PD-2968 anchors.** VC-P1 (partial — Rx-specific sub-view).
- **PD-2969 surface IDs.** BRW-02 (profile detail · medications section) · CON-02 (care-plan surface, partial).
- **Mobile features (v1).** Medications section within profile detail · active vs. inactive Rx toggle · dose and frequency display · refill status indicator (from source document / user-entered, *not* live pharmacy integration) · allergy flags inline (from VC-P1 source data) · drug-drug interaction display **limited to source-document-provided warnings** (PD-2967 CDS-02 / HS-05 exclusion — no app-authored clinical interpretation).
- **v1 scope boundary.**
  - *In v1:* Rx list · active/inactive filter · dose display · source-provided allergy and interaction display.
  - *Defers:* live pharmacy-system integration · app-authored interaction warnings (out of scope per PD-2967 CDS-02, permanent) · refill reminders (part of P-14 notifications v1 scope).
- **Upstream dependencies.** P-01 · P-04 (Rx records arrive via capture or P-09) · P-09.

### 4.2 P-09 — Receive provider updates (rank 5 · 36)

- **PD-2968 anchors.** PI-P2.
- **PD-2969 surface IDs.** PRV-01 (provider request and response flow) · CAP-02 (inbox scan and triage — receive side).
- **Mobile features (v1).** Provider-response inbox surface · push-notification trigger on arrival · *from-provider* badge on inbox row · open-to-review pattern (tap notification → inbox → record detail) · file-to-profile routing (user picks which profile) · accept / reject / flag-for-review actions · request-response linkage (ties response to the originating P-08 request).
- **v1 scope boundary.**
  - *In v1:* notification · inbox row · routing · basic linkage.
  - *Defers:* AI auto-sort into correct section (that is P-06 AI layer) · provider-side acknowledgement · secure-messaging reply thread (v1.x, likely requires provider-portal track).
- **Upstream dependencies.** P-01 · P-08 (upstream request) · P-14 (notifications infrastructure) · infrastructure: inbox, notifications (§6.1 / §6.7).

### 4.3 P-12 — Share profile with provider (rank 6 · 36)

- **PD-2968 anchors.** PI-P3.
- **PD-2969 surface IDs.** PRV-02 (QR / email / PDF share — **mobile-native lead surface**) · PRV-03 (share-scope selector) · PRV-04 (audit ledger, *read-only* on mobile).
- **Mobile features (v1).** QR-code generation for on-screen scan at provider reception (PRV-02 lead) · email-export fallback · PDF export for offline hand-off · share-scope selector with preset bundles (e.g. *everything* · *recent visit* · *medications only* · *vaccinations*) · custom per-section selector (PRV-03, scoped) · post-share audit entry (writes to PRV-04) · mobile-read view of the share ledger · share expiry (default 24h · configurable to 7d / 30d / none).
- **v1 scope boundary.**
  - *In v1:* QR · email · PDF · preset bundles · basic custom selector · audit entry on share · mobile-read of audit ledger.
  - *Defers:* advanced PRV-03 scope builder (web-lead per PD-2969 PRV-03; mobile scoped v1.x) · revoke-share from mobile (v1.x; mobile-read-only for ledger at v1) · provider-side receipt confirmation (requires provider-portal track).
- **Upstream dependencies.** P-01 · P-02 / P-03 (profile exists) · P-04 (records to share).

### 4.4 P-02 — Create self profile (rank 7 · 35)

- **PD-2968 anchors.** *(none — new entry, candidate for PD-2968 v0.2 amendment.)*
- **PD-2969 surface IDs.** FAM-02 *(adapted for self — mobile-scoped onboarding posture).*
- **Mobile features (v1).** 5-step mobile-scoped onboarding wizard · basic identity fields (name · DOB · biological sex · primary language) · photo / avatar pick · contact details · relationship to account owner (self) · completion gate that unlocks P-04 / P-07 flows.
- **v1 scope boundary.**
  - *In v1:* 5-step wizard · basic fields · avatar · completion gate.
  - *Defers:* extended demographics (ethnicity · marital status · occupation · advance-directive fields) — **full onboarding is web-lead per PD-2969 FAM-02**; mobile ships the scoped subset at v1; user is pointed to web for the extended fields.
- **Upstream dependencies.** P-01 (auth — created-during-signup or created-post-signup).

### 4.5 P-13 — Emergency quick access (rank 8 · 34 · T1* scope override per PD-2974 §7.1 — ships v1)

- **PD-2968 anchors.** FO-P2 (extended).
- **PD-2969 surface IDs.** CON-04 (lock-screen medical ID — **mobile-only surface**) · FAM-01 (profile switcher — cross-profile emergency access).
- **Mobile features (v1).** Lock-screen medical-ID surface (OS-native integration) · pre-consented read-only bundle per profile (allergies · current medications · blood type · emergency contact · advance-directive summary if captured) · opt-in toggle per profile · first-responder view (no unlock required) · cross-profile access (*own* + dependants) via opt-in per profile.
- **v1 scope boundary.**
  - *In v1:* CON-04 lock-screen surface · pre-consented bundle · opt-in per profile · first-responder read-only view.
  - *Defers:* geo-aware escalation (auto-reveal based on emergency-services contact) · wearable-device surface (Apple Watch · Wear OS) — v1.x · proactive emergency-contact notification (v2+).
- **Upstream dependencies.** P-01 · P-02 / P-03 (profile exists) · P-04 (allergies · medications captured) · infrastructure: lock-screen / OS-biometric integration (§6.8).

### 4.6 P-14 — Notifications / reminders (rank 9 · 34)

- **PD-2968 anchors.** VC-S3 (partial — system-initiated push variant).
- **PD-2969 surface IDs.** FAM-04 (calendar entries — reminders source) · infrastructure (§6.1 notifications).
- **Mobile features (v1).** Push notification delivery · notification center surface (unread · read · dismissed) · per-category preferences (provider responses P-09 · refill reminders P-10 · share expiry P-12 · AI-sort completions P-06 · appointment reminders FAM-04) · OS-level permission handshake · deep-link from notification to relevant surface · quiet hours (scoped: default window only at v1).
- **v1 scope boundary.**
  - *In v1:* push · notification center · 5 category preferences · deep-linking · default-window quiet hours.
  - *Defers:* custom per-notification quiet rules · smart-batching (bundle multiple notifications) · email-digest fallback for disabled push (v1.x).
- **Upstream dependencies.** P-01 · P-09 / P-10 / P-12 / P-06 (produce notification events) · infrastructure: notifications (§6.1).

### 4.7 P-08 — Request records from provider (rank 10 · 33)

- **PD-2968 anchors.** PI-P1.
- **PD-2969 surface IDs.** PRV-01 (request-and-response flow).
- **Mobile features (v1).** Provider-picker (search · manual add) · request composer with purpose field · target profile selector · electronic signature capture (touch signature on mobile) · request status tracker (*sent · received · responded · declined*) · resend / cancel affordances · upload of supporting-document images if the provider requires them.
- **v1 scope boundary.**
  - *In v1:* provider picker · composer · signature · status tracker · resend.
  - *Defers:* directory of connected providers (provider-portal track) · fax-gateway integration (backend feature; mobile UX unchanged) · request-template library (v1.x).
- **Upstream dependencies.** P-01 · P-02 / P-03.

### 4.8 P-03 — Create child/family profile (rank 11 · 32)

- **PD-2968 anchors.** FO-S1 (extended to any family member, not only child).
- **PD-2969 surface IDs.** FAM-02 (child-profile onboarding, mobile-scoped) · FAM-01 (profile switcher — newly-created profile appears in the switcher).
- **Mobile features (v1).** 5-step mobile-scoped wizard (same shape as P-02) · relationship picker (*child · parent · spouse · sibling · other family · dependant*) · dependant-specific fields (DOB · guardian consent state · age of majority flag) · guardian-transition UX placeholder (points to web for the full transition flow — PD-2967 heavy-desktop escalation zone) · profile switcher registration.
- **v1 scope boundary.**
  - *In v1:* wizard · relationship picker · dependant fields · switcher integration.
  - *Defers:* guardian transition (age of majority) full flow (web-lead) · multi-guardian consent · legal-document attachment for custody / adoption records (v1.x).
- **Upstream dependencies.** P-01 · P-02 (account owner’s self profile usually created first; creating family profile before self is permitted but not the common path).

### 4.9 P-06 — Review AI-sorted incoming documents (rank 12 · 32)

- **PD-2968 anchors.** PI-P2 (AI-sort layer).
- **PD-2969 surface IDs.** CAP-02 (inbox scan and triage).
- **Mobile features (v1).** Inbox list of incoming documents (from CAP-01 · CAP-03 · P-09 provider responses) · AI-suggested classification label per item (*lab · visit note · Rx · vaccination · imaging · insurance · other*) · AI-suggested profile target (self · dependant · unknown) · AI-suggested section target · user-confirm / user-override / user-reassign actions · send-to-profile action · unclassifiable fallback (*needs manual triage*) · triage counter badge.
- **v1 scope boundary.**
  - *In v1:* inbox list · AI classification + target + section suggestions · user override / confirm / reassign · manual-triage fallback · badge.
  - *Defers:* multi-document batch classification · user-trainable AI (thumbs-up/down feedback loop into the model) · OCR-extracted structured data (med names · dosages · dates) — v1.x as separate *extraction* layer.
- **Upstream dependencies.** P-01 · P-04 (source of captured items) · P-09 (source of provider items) · infrastructure: AI service (§6.4).

---

## 5. T2 feature map (2 items — defer to v1.x)

### 5.1 P-05 — Scan old paper medical records (rank 13 · 30)

- **PD-2968 anchors.** VC-S1 (backfill variant).
- **PD-2969 surface IDs.** CAP-01 · CAP-03 (same capture surfaces as P-04).
- **Mobile features (v1.x).** Dedicated batch-scan mode (multi-record session with per-record separation) · undated-record handling (prompt for date range · allow *unknown date* bucket) · progress tracker for a batch session · bulk-rename + bulk-tag · deferred AI sort with backfill-aware heuristics (older document layouts).
- **v1 scope boundary.**
  - *In v1:* Users with paper archives can still capture one record at a time via P-04 CAP-01 / CAP-03; backfill is ergonomically poor but functionally possible.
  - *v1.x (P-05):* dedicated batch-mode UX ships.
- **Upstream dependencies.** P-01 · P-04.

### 5.2 P-11 — View insurer / coverage basics (rank 14 · 25)

- **PD-2968 anchors.** *(none — new entry, candidate for PD-2968 v0.2 amendment.)*
- **PD-2969 surface IDs.** BRW-02 (new *coverage* section within profile detail).
- **Mobile features (v1.x).** Insurer card display (card image from camera scan via P-04) · plan name · member ID · group ID · contact-phone and claims-phone tap-to-call · plan-year dates · high-level deductible / out-of-pocket snapshot (**user-entered or source-document-provided only** — no insurer-system integration per PD-2967 AP-02) · coverage-section placeholder in profile detail in v1 with *coming in v1.x* copy.
- **v1 scope boundary.**
  - *In v1:* Users can scan their insurer card via P-04 CAP-01; the image lives in the documents section. A dedicated coverage view does not ship.
  - *v1.x (P-11):* dedicated coverage section within BRW-02 ships with structured fields and tap-to-call.
- **Upstream dependencies.** P-01 · P-04.

---

## 6. Cross-cutting infrastructure features

These are features that serve multiple P-IDs. Named once, cross-referenced. They are *not* priority items in their own right — they exist to enable the priority items. Engineering should treat them as load-bearing horizontal layers.

### 6.1 Notifications infrastructure

- **Serves:** P-06 · P-09 · P-10 (refill reminders) · P-12 (share expiry) · P-14 (primary consumer) · FAM-04 (calendar-driven reminders).
- **Shape.** Push delivery (APNs / FCM) · in-app notification center · per-category preferences · deep-linking · OS permission handshake.
- **v1 scope.** Ships with P-14 at v1. Categories wire up as their producers ship (P-09 category at v1; P-06 category at v1; P-10 refill category at v1; P-12 expiry category at v1).

### 6.2 Profile switcher (FAM-01)

- **Serves:** P-02 · P-03 · P-04 (capture targets a profile) · P-07 (view one profile at a time) · P-10 (view Rx for one profile) · P-11 · P-12 · P-13 (cross-profile emergency) · P-14 (per-profile preferences).
- **Shape.** Top-level mid-session handoff between profiles (PD-2969 FAM-01 surface) · profile avatar + name list · *switch active* action.
- **v1 scope.** Ships with P-02 / P-03 at v1; usable by every consumer P-ID.

### 6.3 Session / auth (P-01 infrastructure)

- **Serves:** every P-ID. P-01 is both a use case and the infrastructure layer.
- **Shape.** Session token lifecycle · biometric unlock wiring · TOTP enrolment / challenge · recovery kickoff.
- **v1 scope.** All features listed under P-01 §3.1.

### 6.4 AI classification service

- **Serves:** P-06 (primary) · P-09 (auto-route provider responses to profile / section, if AI confidence high) · P-04 (inbox pre-classification at capture time).
- **Shape.** Server-side classification service (label + profile + section suggestion) · confidence score per suggestion · fallback to *manual triage* below confidence threshold.
- **v1 scope.** Ships with P-06 at v1. P-09 and P-04 integrate as consumers of the service.

### 6.5 Camera API / capture hardware integration

- **Serves:** P-04 · P-05 (same hardware, different UX) · P-11 (insurer-card scan via P-04 at v1).
- **Shape.** Camera permission handshake · multi-page scan primitive · edge detection · image quality feedback · voice-note recording.
- **v1 scope.** Ships with P-04 at v1.

### 6.6 Timeline data model

- **Serves:** P-04 (writes) · P-07 (reads) · P-09 (writes via provider response ingest) · P-10 (filters on medications section) · P-11 (filters on documents / coverage section at v1.x).
- **Shape.** Per-profile event log with *section* field (medications · labs · visits · vaccinations · documents · insurance) · source attribution (user-capture · provider-response · insurer-import) · dated and un-dated event handling · sorting / filtering primitives.
- **v1 scope.** Ships with P-04 / P-07 at v1.

### 6.7 Inbox surface

- **Serves:** P-06 (primary) · P-09 (provider responses land here) · P-04 (freshly captured items land here for AI-pre-classification).
- **Shape.** Unified list of *pending* items requiring user triage · item-detail drawer · accept / reject / reassign / file-to-profile actions.
- **v1 scope.** Ships with P-06 at v1.

### 6.8 Lock-screen / OS-biometric integration (P-13)

- **Serves:** P-13 (primary). Infrastructure is specific enough to this case that cross-cutting re-use is not expected at v1; noted as a cluster for clarity.
- **Shape.** iOS Medical ID integration · Android Emergency SOS / Emergency Information integration · opt-in per profile · first-responder read-only view without device unlock.
- **v1 scope.** Ships with P-13 at v1.

### 6.9 Offline cache

- **Serves:** P-04 (capture while offline) · P-07 (view while offline) · P-13 (emergency-access bundle must be offline-available).
- **Shape.** On-device cache of profile metadata + recent records + emergency bundle · sync protocol on reconnect · conflict-resolution for simultaneous edits (rare for v1 single-device case).
- **v1 scope.** Ships with P-04 / P-07 / P-13 at v1.

---

## 7. PD-2969 mobile-surface ↔ P-ID inversion table

Sanity check: every mobile-in-scope PD-2969 surface either has a P-ID consumer or is explicitly unmapped-and-why.

| PD-2969 surface | Treatment (mobile) | Consumer P-ID(s) | Notes |
|---|---|---|---|
| CAP-01 photo capture | Lead | P-04 · P-05 · P-11 (insurer card at v1) | Core capture. |
| CAP-02 inbox scan and triage | Full | P-06 · P-09 · P-04 | Served by the inbox infrastructure (§6.7). |
| CAP-03 multi-page scan-to-vault | Lead | P-04 · P-05 | PDF scanner. |
| CAP-04 voice note capture | Full | P-04 | Audio at v1; transcription v1.x. |
| CAP-05 bulk CSV / archive ingest | **Absent on mobile** | — | Web-lead per PD-2969; mobile-absent. Not a priority-14 item. Not mapped. |
| BRW-01 vault list | Full | P-07 | Primary browse entry. |
| BRW-02 profile detail | Full | P-07 · P-10 · P-11 · P-13 (profile detail is the entry to emergency-bundle configuration) | Core profile surface. |
| BRW-03 recent activity panel | Full | P-07 (already shipped via PD-915) | Pre-shipped. |
| BRW-04 search across the vault | Scoped | P-07 | Basic full-text at v1; advanced v1.x. |
| BRW-05 table views (dense multi-column) | **Scoped / web-lead** | — | Web-lead per PD-2969. Not priority-14. Not mapped. |
| FAM-01 profile switcher | Lead | P-02 · P-03 · P-04 · P-07 · P-10 · P-11 · P-12 · P-13 · P-14 (9 consumers) | Cross-cutting (§6.2). |
| FAM-02 child profile setup | Scoped | P-02 · P-03 | Mobile-scoped 5-step wizard at v1. |
| FAM-03 trusted-contact permission grant (48-hour share) | Full | **Unmapped** — *adjacent to P-12 but not on the priority-14 list. Candidate for v1.x priority addition.* | Open question — Appendix C #3. |
| FAM-04 calendar entry (appointment · medication) | Full | P-14 (as reminder source) | Calendar surface exists at v1 via P-14; deeper calendar features v1.x. |
| PRV-01 request records from provider | Full | P-08 · P-09 | Request + response flow. |
| PRV-02 share records (QR / email / PDF) | Lead | P-12 | QR is mobile-native. |
| PRV-03 share-scope selector | Scoped | P-12 | Basic selector v1; advanced v1.x. |
| PRV-04 audit ledger | Full (read-only on mobile at v1) | P-12 | Ledger-write is mobile; ledger-manage is web-lead at v1. |
| CON-01 chronic-condition thread | Scoped | P-07 | Scoped subset at v1; deep thread v1.x. |
| CON-02 care-plan surface | Full | P-10 (medication schedule) · P-14 (follow-up tasks as reminders) | Partial v1; deeper care-plan authoring v1.x. |
| CON-03 travel export (offline PDF bundle) | Full | **Unmapped** — *not on priority-14. Candidate for v1.x priority addition.* | Open question — Appendix C #4. |
| CON-04 emergency-access surface | Lead | P-13 | Mobile-only surface. |

### 7.1 Unmapped mobile-in-scope PD-2969 surfaces (summary)

Three mobile-in-scope PD-2969 surfaces do not have a priority-14 consumer:

- **FAM-03 trusted-contact permission grant** — a 48-hour share to a grandparent or similar. Adjacent to P-12 share-profile but caregiver-facing rather than provider-facing. Not on PD-2971’s priority list. **Appendix C open question #3.**
- **CON-03 travel export** — offline PDF bundle for a trip. Not on PD-2971’s priority list. **Appendix C open question #4.**
- **CAP-05 bulk CSV ingest** — web-lead per PD-2969. Correctly unmapped on mobile.
- **BRW-05 table views** — web-lead / scoped per PD-2969. Correctly unmapped on mobile.

### 7.2 PD-2969 heavy-desktop and excluded clusters

Correctly unmapped and out of scope per the PD-2965 bundle:

- **DT-01 … DT-08** (heavy desktop) — PD-2969 §8. Mobile *absent*. No P-ID consumer expected; out of scope for this document.
- **EXC-01 … EXC-04** (kernel-excluded) — PD-2969 §9. Both platforms *absent*. No P-ID consumer possible; out of scope for this document and for the product.

---

## 8. Feature inventory (Appendix A)

See Appendix A for the consolidated feature inventory. High-level count:

- **T0 features:** ~24 (across P-01 / P-04 / P-07).
- **T1 features:** ~60 (across P-02 / P-03 / P-06 / P-08 / P-09 / P-10 / P-12 / P-13 / P-14).
- **T2 features (v1.x):** ~12 (across P-05 / P-11).
- **Cross-cutting infrastructure clusters:** 9 (§6).
- **Total feature lines shipped in v1:** ~84 user-facing features + 9 infrastructure clusters.

(Exact count per feature depends on how tightly the inventory is split — see Appendix A for the itemised list.)

---

## 9. v1 scope roll-up

### 9.1 What ships in v1 (consolidated)

- **Auth + account.** P-01 sign-in + onboarding (all T0 features).
- **Profile creation.** P-02 self + P-03 family (mobile-scoped onboarding; extended fields web-lead).
- **Capture.** P-04 single-shot + multi-page + voice (transcription v1.x) + offline queue.
- **Browse.** P-07 vault list + profile detail + recent activity (pre-shipped) + basic search + mobile-scoped chronic thread.
- **Provider flow.** P-08 request + P-09 receive + P-12 share (QR lead · PDF export · email · basic scope selector · mobile-read audit ledger).
- **Health-data views.** P-10 prescriptions (section of profile detail · source-provided interaction display only).
- **AI layer.** P-06 inbox classification + user override + manual triage.
- **Notifications.** P-14 push + center + 5 category preferences + deep-link.
- **Emergency.** P-13 lock-screen medical ID · pre-consented bundle · cross-profile opt-in.
- **Infrastructure.** Notifications · profile switcher · session / auth · AI classification · camera API · timeline data model · inbox surface · lock-screen integration · offline cache (9 clusters from §6).

### 9.2 What defers from v1 (all tiers)

- **P-02 · P-03 extended onboarding fields** → web-lead, mobile-scoped at v1 (correct by PD-2969 FAM-02; not a defer per se).
- **P-04 voice-note transcription** → v1.x.
- **P-04 bulk import** → web-lead (CAP-05 · DT-04); correct.
- **P-06 user-trainable AI feedback loop** → v1.x.
- **P-06 OCR structured extraction** → v1.x.
- **P-07 faceted search** → v1.x.
- **P-07 deep chronic thread** → web-lead / mobile-scoped v1.x.
- **P-08 request-template library** → v1.x.
- **P-09 secure-messaging reply thread** → v1.x (requires provider-portal track).
- **P-10 live pharmacy integration** → not v1; requires separate track.
- **P-10 app-authored drug-interaction warnings** → **permanent exclusion** (PD-2967 CDS-02 · HS-05).
- **P-12 advanced scope builder** → v1.x (PRV-03 web-lead).
- **P-12 revoke-share from mobile** → v1.x.
- **P-13 wearable surface** → v1.x.
- **P-13 geo-aware escalation** → v1.x.
- **P-14 smart-batching · custom quiet rules · email-digest fallback** → v1.x.
- **P-05 dedicated backfill UX** → v1.x (T2).
- **P-11 dedicated coverage section** → v1.x (T2).

### 9.3 Permanent exclusions affecting priority items

Two priority items sit adjacent to PD-2967 exclusions. Neither is a v1 / v1.x defer — both are **permanent out-of-scope** boundaries:

- **P-10 view prescriptions — app-authored interaction warnings.** PD-2967 CDS-02 (lab-value interpretation) and HS-05 (clinical-decision-support alerts) permanently exclude app-authored clinical interpretation. P-10 v1 displays source-document-provided warnings only.
- **P-11 view insurer / coverage basics — organisational billing admin.** PD-2967 AP-02 permanently excludes organisational-billing integration. P-11 v1.x displays user-self-captured or source-document-provided data only.

These are not *future-work* items; they are boundaries that remain in force across every future v.x of the product.

---

## 10. Acceptance alignment

### 10.1 Contribution to parent AC

PD-2971 AC: *“mobile app priorities reflect real-world user behavior.”*

This document contributes:

1. **Operationalises the priorities into buildable features.** The PD-2974 ranking is a claim; this document turns the claim into a backlog-ready artefact that engineering can cite — feature names, surface IDs, scope boundaries, dependency pointers.
2. **Draws the v1 scope boundary transparently.** §9 consolidates the what-ships / what-defers split from §3–§5 per-item boundaries. No *coming soon* language; either *in v1* or *deferred to v1.x* or *permanent exclusion*.
3. **Exposes priority-14 gaps.** §7 inversion table identifies FAM-03 and CON-03 as PD-2969 surfaces without priority-14 consumers — candidates for a priority-list amendment at PD-2972.
4. **Surfaces the infrastructure load-bearing layer.** §6 names 9 cross-cutting clusters that engineering must treat as horizontal; this prevents the 14-item feature list from being (mis)read as 14 independent tracks.

### 10.2 Self-acceptance gate

1. Every priority item (P-01 … P-14) has an entry with all 8 schema fields populated. ✓ (14 entries across §3–§5.)
2. PD-2969 surface IDs cited where applicable; *(none — infrastructure)* where no surface fits. ✓
3. PD-2968 anchors cited where applicable; *(none — new entry)* where absent, with v0.2 amendment flag. ✓ (3 new entries: P-01, P-02, P-11.)
4. v1 scope boundary is explicit for every item (*in v1* + *defers*). ✓
5. Dependency pointers list upstream P-IDs or *none (foundation)*. ✓
6. Cross-cutting infrastructure (§6) has 9 named clusters, each with its *serves* list and v1 scope note. ✓
7. PD-2969 surface inversion table (§7) covers all 22 mobile-in-scope PD-2969 surfaces. Unmapped surfaces are named with *why* (FAM-03 · CON-03 · CAP-05 · BRW-05). ✓
8. v1 scope roll-up (§9) consolidates all 14 per-item *in-v1* + *defers* rows. ✓ (§9.1 · §9.2.)
9. Permanent exclusions (§9.3) cite PD-2967 entries (CDS-02 / HS-05 / AP-02). ✓
10. Tone-gate sweep — 0 straight apostrophes · 0 user-voice `!` · 0 emoji · 0 hype · 0 competitor names. ✓

---

## 11. Known limitations

1. **Feature names are labels, not specifications.** Each named feature is a shorthand; the detailed behavior lives in PD-2973 (flows) and in per-feature Jira stories downstream of this document.
2. **Scope boundaries are judgements.** *In v1* vs. *v1.x* for T1 items was drawn by best-judgment against capacity constraints; a capacity-bound planning round could narrow v1 further. PD-2972 open question #5 (Appendix C) asks whether specific v1.x defers should move into v1.
3. **Infrastructure clusters (§6) are named but not specified.** The 9 clusters describe *what serves what*, not *how they are built*. Engineering-track documents will specify architecture, APIs, and platform SDKs.
4. **FAM-03 and CON-03 are unmapped priorities.** Two PD-2969 mobile-in-scope surfaces have no priority-14 consumer. Either the priority list is incomplete or the surfaces should not have priority-14 status. PD-2972 open questions #3 and #4 raise this for stakeholder review.
5. **No explicit dependency graph.** Per-item *Upstream dependencies* fields name upstream P-IDs but do not visualise the full graph. Appendix B is a text-table rendering; a visual graph would be useful but is out of scope for v0.1 (consider for v0.2 if useful).
6. **Treatment of CAP-02 inbox triage.** CAP-02 appears as a PD-2969 surface and is served by P-06, but P-04 and P-09 also feed into the inbox. The three-consumer pattern is handled via §6.7 (inbox infrastructure cluster), but could be misread as CAP-02 being *owned* by any one of them. Named here to prevent the misread.
7. **The 8-field schema is a flat structure.** Nested fields (e.g. per-feature scope boundary within a feature list) are expressed inline within the *v1 scope boundary* field rather than as a separate structure. This keeps the schema flat but means *which feature defers* sometimes needs inference from the surrounding prose.
8. **v1.x items (P-05 · P-11) are lightly specified.** Since they defer, per-item detail is shallower than for T0 / T1 items. A future round could deepen them closer to their scheduled ship.
9. **Browser / mobile-web not addressed.** This map is native-mobile-app-only. Mobile-web (browser on phone) is treated as a degraded web experience; no priority-14 features target it specifically.
10. **No team-assignment or engineering-track grouping.** §6 clusters are thematic; how they map to internal engineering teams / tracks is out of scope. That grouping happens in a separate capacity-planning document.

---

## 12. Handoff

### 12.1 When PD-2975 closes

- Document at `docs/product/mobile/pd-2975-mobile-use-case-feature-map.md`, v0.1.
- PD-2975 Jira close-out comment summarises the feature map, v1 scope roll-up, and open questions.
- PD-2975 transitions to *Done*.

### 12.2 What PD-2973 consumes next (detail / flows)

- **Authoring order.** T0 items first (P-01 · P-04 · P-07), then T1 in ranked order (P-10 · P-09 · P-12 · P-02 · P-13 · P-14 · P-08 · P-03 · P-06), then T2 (P-05 · P-11).
- **Per-item anchors.** The §3–§5 entries name every feature the flow should cover and every PD-2969 surface the flow lives on.
- **Cross-cutting clusters (§6).** Flows that touch multiple P-IDs (e.g. profile-switcher mid-flow, notification-to-surface deep-linking) should cite §6 cluster names rather than re-specifying.
- **v1 scope discipline.** Flows author against *in-v1* features only; *defers* appear as *out-of-scope for v1* notes rather than as unwritten flow branches.

### 12.3 What PD-2972 consumes last (validate)

- §3–§5 per-item entries are the scope-validation artefact.
- §7 inversion table is the coverage-validation artefact.
- §9 v1 scope roll-up is the ship-decision artefact.
- Appendix C open questions feed into the PD-2972 walkthrough agenda (likely merged with the PD-2974 Appendix C questions as a single PD-2971-level agenda).

### 12.4 Parent PD-2971 roll-up

Once PD-2973 and PD-2972 close, PD-2971 parent rolls up with a synthesis comment covering the *rank → map → detail → validate* journey. The PD-2965 parent roll-up is the structural precedent.

---

## Appendix A — Consolidated feature inventory

One row per feature. Grouped by P-ID. *v1* vs *v1.x* column indicates the scope boundary from the per-item entry.

### A.1 P-01 sign in / onboarding (T0)

| Feature | v1 / v1.x |
|---|---|
| Biometric unlock (fingerprint / face) | v1 |
| Passcode fallback | v1 |
| Email + password account creation | v1 |
| TOTP 2FA enrolment | v1 |
| TOTP 2FA challenge | v1 |
| Session persistence | v1 |
| Sign-out | v1 |
| Account-recovery kickoff (email) | v1 |
| Hardware key / WebAuthn platform authenticators | v1.x |
| OAuth social sign-in | v1.x |
| Passkeys (passwordless) | v1.x |

### A.2 P-04 capture and upload documents (T0)

| Feature | v1 / v1.x |
|---|---|
| Camera-scan single-shot (CAP-01) | v1 |
| Multi-page PDF scanner (CAP-03) | v1 |
| Image-quality auto-check | v1 |
| Rename + tag on capture | v1 |
| Profile-target selector | v1 |
| Voice-note capture (audio file) (CAP-04) | v1 |
| Upload progress + retry | v1 |
| Offline-capture queue + sync | v1 |
| Voice-note transcription | v1.x |
| Inbox auto-pre-fill (via P-06 AI) | v1 (joint with P-06) |

### A.3 P-07 view health timeline (T0)

| Feature | v1 / v1.x |
|---|---|
| Vault list (BRW-01) | v1 |
| Profile detail + section stack (BRW-02) | v1 |
| Recent activity panel (BRW-03) | v1 (pre-shipped PD-915) |
| Basic cross-vault search (BRW-04) | v1 |
| Chronological timeline per profile | v1 |
| Per-section filter | v1 |
| Record detail + source-document preview | v1 |
| Chronic-thread mobile-scoped view (CON-01) | v1 |
| Empty-state placeholders | v1 |
| Faceted / advanced search | v1.x |
| Deep chronic-thread view | v1.x |
| Saved filters / custom views | v2+ |

### A.4 P-10 view prescriptions (T1)

| Feature | v1 / v1.x |
|---|---|
| Medications section (BRW-02) | v1 |
| Active / inactive Rx toggle | v1 |
| Dose and frequency display | v1 |
| Refill status (source-provided) | v1 |
| Allergy flags inline | v1 |
| Source-provided interaction display | v1 |
| Live pharmacy integration | out of v1 (separate track) |
| App-authored interaction warnings | **permanent exclusion** (PD-2967 CDS-02 · HS-05) |

### A.5 P-09 receive provider updates (T1)

| Feature | v1 / v1.x |
|---|---|
| Provider-response inbox surface | v1 |
| Push-notification trigger | v1 |
| *From-provider* badge | v1 |
| File-to-profile routing | v1 |
| Accept / reject / flag actions | v1 |
| Request-response linkage | v1 |
| AI auto-sort into correct section | v1 (via P-06) |
| Provider-side acknowledgement | v1.x |
| Secure-messaging reply thread | v1.x |

### A.6 P-12 share profile with provider (T1)

| Feature | v1 / v1.x |
|---|---|
| QR-code on-screen share (PRV-02 lead) | v1 |
| Email-export fallback | v1 |
| PDF export | v1 |
| Preset scope bundles | v1 |
| Basic custom scope selector | v1 |
| Post-share audit entry write | v1 |
| Mobile-read audit ledger view | v1 |
| Configurable share expiry | v1 |
| Advanced PRV-03 scope builder | v1.x (web-lead) |
| Revoke-share from mobile | v1.x |
| Provider-side receipt confirmation | v1.x |

### A.7 P-02 create self profile (T1)

| Feature | v1 / v1.x |
|---|---|
| 5-step mobile-scoped wizard | v1 |
| Basic identity fields | v1 |
| Photo / avatar pick | v1 |
| Contact details | v1 |
| Completion gate | v1 |
| Extended demographics (ethnicity · marital · occupation) | web-lead |
| Advance-directive fields | web-lead |

### A.8 P-13 emergency quick access (T1, ships v1 per override)

| Feature | v1 / v1.x |
|---|---|
| Lock-screen medical ID (CON-04) | v1 |
| Pre-consented read-only bundle | v1 |
| Opt-in toggle per profile | v1 |
| First-responder read-only view | v1 |
| Cross-profile access via opt-in | v1 |
| Geo-aware escalation | v1.x |
| Wearable surface (Apple Watch · Wear OS) | v1.x |
| Proactive emergency-contact notification | v2+ |

### A.9 P-14 notifications / reminders (T1)

| Feature | v1 / v1.x |
|---|---|
| Push delivery (APNs / FCM) | v1 |
| Notification center | v1 |
| Per-category preferences (5 categories) | v1 |
| OS permission handshake | v1 |
| Deep-link from notification | v1 |
| Default-window quiet hours | v1 |
| Custom per-notification quiet rules | v1.x |
| Smart-batching | v1.x |
| Email-digest fallback | v1.x |

### A.10 P-08 request records from provider (T1)

| Feature | v1 / v1.x |
|---|---|
| Provider-picker (search + manual add) | v1 |
| Request composer with purpose field | v1 |
| Target-profile selector | v1 |
| Electronic signature capture | v1 |
| Status tracker | v1 |
| Resend / cancel | v1 |
| Supporting-document upload | v1 |
| Directory of connected providers | out of v1 (provider-portal track) |
| Fax-gateway integration | out of v1 (backend track) |
| Request-template library | v1.x |

### A.11 P-03 create child/family profile (T1)

| Feature | v1 / v1.x |
|---|---|
| 5-step mobile-scoped wizard | v1 |
| Relationship picker | v1 |
| Dependant-specific fields | v1 |
| Switcher integration | v1 |
| Guardian-transition full flow | web-lead |
| Multi-guardian consent | v1.x |
| Legal-document attachment | v1.x |

### A.12 P-06 review AI-sorted incoming documents (T1)

| Feature | v1 / v1.x |
|---|---|
| Inbox list (CAP-02) | v1 |
| AI classification label suggestion | v1 |
| AI profile-target suggestion | v1 |
| AI section-target suggestion | v1 |
| User confirm / override / reassign | v1 |
| Send-to-profile action | v1 |
| Manual-triage fallback | v1 |
| Triage counter badge | v1 |
| Multi-document batch classification | v1.x |
| User-trainable feedback loop | v1.x |
| OCR structured extraction | v1.x |

### A.13 P-05 scan old paper medical records (T2 / v1.x)

| Feature | v1 / v1.x |
|---|---|
| Dedicated batch-scan mode | v1.x |
| Undated-record handling | v1.x |
| Batch progress tracker | v1.x |
| Bulk rename + bulk tag | v1.x |
| Backfill-aware AI heuristics | v1.x |

### A.14 P-11 view insurer / coverage basics (T2 / v1.x)

| Feature | v1 / v1.x |
|---|---|
| Dedicated coverage section (BRW-02) | v1.x |
| Insurer-card image display | v1.x |
| Structured plan fields | v1.x |
| Tap-to-call contact + claims phone | v1.x |
| Plan-year dates | v1.x |
| High-level deductible / out-of-pocket (user-entered) | v1.x |
| Insurer-system integration | **permanent exclusion** (PD-2967 AP-02) |

### A.15 Infrastructure clusters (§6)

| Cluster | Serves | Ships |
|---|---|---|
| §6.1 Notifications | P-06 · P-09 · P-10 · P-12 · P-14 · FAM-04 | v1 (with P-14) |
| §6.2 Profile switcher (FAM-01) | P-02 · P-03 · P-04 · P-07 · P-10 · P-11 · P-12 · P-13 · P-14 | v1 (with P-02 / P-03) |
| §6.3 Session / auth | every P-ID | v1 (P-01) |
| §6.4 AI classification service | P-06 · P-09 · P-04 | v1 (with P-06) |
| §6.5 Camera API | P-04 · P-05 · P-11 | v1 (with P-04) |
| §6.6 Timeline data model | P-04 · P-07 · P-09 · P-10 · P-11 | v1 (with P-04 / P-07) |
| §6.7 Inbox surface | P-06 · P-09 · P-04 | v1 (with P-06) |
| §6.8 Lock-screen / OS-biometric | P-13 | v1 (with P-13) |
| §6.9 Offline cache | P-04 · P-07 · P-13 | v1 |

---

## Appendix B — Dependency graph (text rendering)

Arrows read *A → B* as *A depends on B being shipped first*.

- P-01 ← (no deps; foundation for everything)
- P-02 → P-01
- P-03 → P-01, P-02 (common path)
- P-04 → P-01, P-02 or P-03 (profile target required)
- P-05 → P-01, P-04 (shares surfaces)
- P-06 → P-01, P-04, P-09 (inbox sources)
- P-07 → P-01, P-04 (records to display), P-09
- P-08 → P-01, P-02 or P-03
- P-09 → P-01, P-08 (upstream request), P-14 (notification delivery)
- P-10 → P-01, P-04 (Rx records), P-09
- P-11 → P-01, P-04 (insurer-card image)
- P-12 → P-01, P-02 or P-03, P-04
- P-13 → P-01, P-02 or P-03, P-04 (allergies + meds captured)
- P-14 → P-01, producers (P-06 · P-09 · P-10 · P-12)

Terminal-rank items (depend on nothing except the foundations): P-01.

Depth-1 (depend only on P-01 + profile): P-02, P-03, P-08.

Depth-2 (depend on P-01 + P-02/P-03 + P-04): P-05, P-11, P-12, P-13.

Depth-3+ (depend on multiple earlier items + infrastructure): P-06, P-07, P-09, P-10, P-14.

---

## Appendix C — PD-2972 open questions raised by the mapping

These questions are specific to the feature map; they complement the PD-2974 Appendix C open questions (which concern the ranking) and together form the PD-2972 validation agenda.

1. **Is the v1 scope boundary right on T1 items?** Specifically: should *advanced PRV-03 scope builder* (currently P-12 v1.x) ship at v1 to support provider-selective sharing at launch? Alternative: is *basic custom selector + preset bundles* sufficient?
2. **Is P-09 provider-response inbox sufficient without secure-messaging reply thread at v1?** Current v1: one-way receive. Alternative: bidirectional messaging at v1 (requires provider-portal track; escalates scope).
3. **Should FAM-03 trusted-contact permission grant be added to the priority-14 list?** Currently unmapped. Family-product identity may require it at v1.
4. **Should CON-03 travel export be added to the priority-14 list?** Currently unmapped. Continuity-tool pillar may require it.
5. **Are there v1.x items that should move into v1?** Candidates: P-06 OCR structured extraction (deepens the AI layer at v1); P-14 smart-batching (improves notification fatigue at launch); P-12 revoke-share from mobile (trust-critical).
6. **Is P-11 view insurer correctly deferred to v1.x?** The rubric says T2; §9.3 §7.7 in PD-2974 flags this as a point-of-care urgency question. End-user interviews during PD-2972 should test.
7. **Is the §6 infrastructure list complete?** 9 clusters are named; are there others (analytics · feature-flagging · A/B testing · crash reporting) that should be named explicitly?
8. **Does the AI classification service (§6.4) need a confidence-threshold policy at v1?** Current v1: *below threshold → manual triage*. Threshold value is not specified here. Engineering-track doc will set; stakeholders may want to review.
9. **Lock-screen medical ID (CON-04 / P-13) needs OS-integration approval cycles.** Do both iOS and Android integrations ship at v1, or does one precede the other? Out of product-scope but flagged here because it affects the P-13 ship boundary.
10. **Mobile-web (browser on phone) at v1?** This document does not address it. Is the expected posture *fully supported*, *degraded*, or *not supported*? Needs explicit statement.

---

## 12b. v0.2 candidate additions (from PD-2977 audit + PD-2974 v0.2)

PD-2977 §4, §6, and §9 surfaced three candidate priority items (P-15 / P-16 / P-17) and six new exclusions (AP-10, HS-11, AP-11, AP-12, DT-09, AP-13). This sub-section folds them into the feature-map scope without disturbing the ratified T0 / T1 / T2 entries.

### 12b.1 P-15 — End-user support self-service (candidate T2)

- **Tier · Rank · Score.** T2 · candidate rank 15 · 28.
- **Use-case name.** End-user support (contact-support / open-ticket / view-history / read-responses).
- **PD-2968 anchors.** *(none at v0.2 — candidate for PD-2968 v0.3.)*
- **PD-2969 surface IDs.** *(none — new surface cluster candidate; see below.)*
- **Mobile features (v1.x).** *Open support ticket* (category picker + short-form composer + attachment from in-app context) · *view ticket history* · *read agent response inline* · *mark resolved / reopen* · *push notification on agent response* (consumes §6.1 infrastructure).
- **v1 scope boundary.**
  - *v1:* the user has no in-app support surface; they contact support via external email / website.
  - *v1.x:* the in-app support surface ships.
- **Upstream dependencies.** P-01 · §6.1 notifications.

### 12b.2 P-16 — Trusted-contact 48h permission grant (candidate T2 with scope-override potential to T1)

- **Tier · Rank · Score.** T2 · candidate rank 15 · 30 · *(scope-override to T1 plausible per PD-2974 §4b.2)*.
- **Use-case name.** Trusted-contact permission grant (48h default; configurable).
- **PD-2968 anchors.** SY-S3 (v0.2).
- **PD-2969 surface IDs.** FAM-03 (trusted-contact permission grant — mobile-in-scope; previously unmapped).
- **Mobile features (v1.x or v1 per scope override).** *Grant access* (recipient picker + profile picker + window picker) · QR / magic-link delivery · *ledger entry* (writes to PRV-04) · *revoke before expiry* · *automatic expiry* · *recipient-side read-only view* (limited profile scope).
- **v1 scope boundary.**
  - *Default v1.x:* ships v1.x.
  - *Scope-override v1:* could ship v1 if T=5 identity-defining judgement applies (as with P-13).
- **Upstream dependencies.** P-01 · P-02 / P-03 (profile to share) · §6.1 notifications (for expiry / grant reminders).

### 12b.3 P-17 — Travel export (candidate T2)

- **Tier · Rank · Score.** T2 · candidate rank 15 · 28.
- **Use-case name.** Offline travel PDF bundle.
- **PD-2968 anchors.** SY-S4 (v0.2).
- **PD-2969 surface IDs.** CON-03 (travel export — mobile-in-scope; previously unmapped).
- **Mobile features (v1.x).** *Trip prep* (trip name + dates + destination optional) · *section picker* (allergies · meds · vaccinations · recent visits · custom) · *PDF generation on device* · *saved to on-device files* · *accessible even when offline* · *QR / email share from PDF*.
- **v1 scope boundary.**
  - *v1:* users can manually share individual records (P-12 PDF export) which provides a workaround for trip prep.
  - *v1.x:* dedicated travel-export flow ships.
- **Upstream dependencies.** P-01 · P-04 (records exist) · §6.9 offline cache.

### 12b.4 Inversion table amendments

PD-2975 §7 already notes FAM-03 and CON-03 as unmapped-but-in-scope. v0.2 amendment: **FAM-03 now maps to P-16 candidate; CON-03 now maps to P-17 candidate.** Column update:

| PD-2969 surface | Treatment (mobile) | Consumer P-ID(s) | Notes (v0.2) |
|---|---|---|---|
| FAM-03 trusted-contact permission grant | Full | **P-16 candidate** | Pending PD-2979 ratification; v1.x default · T1 override possible. |
| CON-03 travel export (offline PDF bundle) | Full | **P-17 candidate** | Pending PD-2979 ratification; v1.x default. |

The remaining unmapped entries in §7 (CAP-05 bulk CSV, BRW-05 table views) are correctly unmapped per PD-2969 web-lead posture — no v0.2 change.

### 12b.5 Permanent-exclusion additions (from PD-2977 §6 + PD-2967 v0.2 §6.3)

Six new PD-2967 entries at v0.2. For completeness, list them in this feature map as permanent exclusions so the map is self-sufficient.

| PD-2967 ID | Zone | Permanent-exclusion notes |
|---|---|---|
| AP-10 | Admin portal | Agent-side support ticket queue. User-side adjacent is P-15 candidate. |
| AP-11 | Admin portal | Moderated care-team group chat. Bilateral provider-messaging v1.x scoped Include. |
| AP-12 | Admin portal | Organisational portability pipeline. User-driven individual export is Include-full (PI-P3). |
| AP-13 | Admin portal | Care-coordination project-management workflow. Personal reminders (P-14) and family tasks (FAM-04) are Include-full. |
| HS-11 | Hospital system | Clinician-facing views inside user-held app. Share-to-provider (P-12) is the kernel-compliant path. |
| DT-09 | Heavy desktop | Family-genealogy tree-editor chrome (RF-03 family). Data-need served via free-text family-history field in BRW-02 + per-relative record capture under P-03. |

### 12b.6 v1 scope roll-up — no change

None of the v0.2 additions move into v1 by default. v1 T0 / T1 scope remains exactly as ratified in v0.1 §9. The v0.2 additions expand the *candidate backlog* without shifting v1 shipping boundaries.

---

## 13. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2975 | 2026-04-22 | Initial feature map. 8-field schema (§2). T0 entries for P-01 / P-04 / P-07 (§3). T1 entries for P-10 / P-09 / P-12 / P-02 / P-13 / P-14 / P-08 / P-03 / P-06 in ranked order (§4). T2 entries for P-05 / P-11 (§5). 9 cross-cutting infrastructure clusters (§6). PD-2969 mobile-surface inversion table (§7) covering all 22 mobile-in-scope surfaces; 2 unmapped (FAM-03 · CON-03). v1 scope roll-up (§9) with what-ships / what-defers / permanent-exclusions split. 10-item self-acceptance gate (§10.2, all ✓). 10 known limitations (§11). Handoff specification for PD-2973 / PD-2972 / PD-2971 roll-up (§12). Appendix A feature inventory (~84 user-facing features + 9 infrastructure clusters). Appendix B dependency graph. Appendix C 10 PD-2972 open questions raised by the map. Tone-gate swept (curly apostrophes only; no banned characters). |
| 0.2 | PD-2978 | 2026-04-22 | v0.2 candidate additions from PD-2977 audit + PD-2974 v0.2 + PD-2967 v0.2. **New §12b** folds 3 candidate priority items (P-15 end-user support · P-16 trusted-contact permission · P-17 travel export) into the feature map without disturbing ratified v1 scope. §12b.4 amends the inversion table to map FAM-03 → P-16 and CON-03 → P-17 (both previously unmapped). §12b.5 lists 6 new PD-2967 v0.2 permanent-exclusion entries (AP-10 / AP-11 / AP-12 / AP-13 / HS-11 / DT-09) for self-sufficiency. §12b.6 confirms **v1 scope roll-up unchanged** — all v0.2 additions are v1.x candidates by default; P-16 has scope-override potential to v1. Pending PD-2979 ratification. |
