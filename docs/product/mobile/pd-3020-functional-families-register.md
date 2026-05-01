# PD-3020 — Mobile Functional Families Register + Architecture Diagram

> **Parent story:** [PD-3017 — Task 2.1 — Group the App into Functional Families](https://glonextech.atlassian.net/browse/PD-3017)
> **Subtask:** [PD-3020 — Update App Architecture Diagram to Reflect Functional Families](https://glonextech.atlassian.net/browse/PD-3020)
>
> **Role of this document.** PD-3020 is the canonical register of mobile functional families (FF-01..FF-10) and their architecture diagram. It establishes the grouping of the mobile app by *human mental model* (parent AC), maps each family to PD-2988 intents and PD-2994 feature groups (FGs), declares shell + role scope, and binds trust-principle surfaces. It is upstream of PD-3019 (cross-family navigation) and PD-3018 (stakeholder validation).
>
> **Upstream anchors.**
> - **Strategic base.** PD-2970 pillars; PD-2976 / PD-2981 exclusions; PD-2983 roles; PD-2988 intents; PD-2991 flows; PD-2994 UI architecture (18 FGs + 3 shells).
> - **Soft-gate doctrine.** PD-2999 UX principles; PD-3005 trust principles.
> - **Hard gates.** PD-2984 permissions; PD-2993 visibility; PD-2995 enforcement.
>
> **Sibling subtasks under PD-3017:** PD-3020 (register + diagram — this doc), PD-3019 (cross-family navigation — pending), PD-3018 (validation — pending).
>
> **Parent AC (verbatim):** *“app architecture is grouped by human mental model, not database model.”*

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **register of 10 functional families (FF-01..FF-10)**, each defined on a 9-field schema consistent with prior mobile-strategy registers.
2. A **mental-model → architecture mapping rationale** with explicit counter-examples of database-model grouping that was rejected.
3. An **FG coverage matrix** — every 1 of the 18 PD-2994 FGs maps to exactly one family (no orphans, no double-mappings).
4. An **intent coverage matrix** — every PD-2988 primary intent is addressed by at least one family.
5. An **architecture diagram** (mermaid + ASCII) showing families, primary intra-family flows, and cross-family handoff points (full cross-family navigation deferred to PD-3019).
6. A **shell × family matrix** (which families render in SH-CF / SH-PL / SH-IN).
7. A **role × family matrix** (which CF / PL / IN roles touch which family).
8. A **trust-principle × family binding matrix** (which FFs carry which T-NN surfaces).
9. A **cross-document cascade register** keyed to PD-3020 version bumps.
10. **Six DGs (DG-F1..DG-F6)** for PD-3018 stakeholder validation.
11. **Known limitations**, **self-acceptance gate**, **handoff**, **changelog**.

### 1.2 What this document is NOT

- **Not a route / URL map.** Route structure is an engineering concern downstream; family names are not URL path segments per se.
- **Not a component catalogue.** Components live under FGs in PD-2994; families aggregate FGs without re-defining components.
- **Not a backend / data-model diagram.** Deliberately orthogonal to the database; parent AC specifically rejects database-model grouping.
- **Not a cross-family navigation spec.** That is PD-3019. §8 sketches handoff points only.
- **Not a release-scope plan.** Sequencing of which family ships when is a release-planning concern; all 10 families are in the mobile product.

### 1.3 Why functional families, not feature groups

- **Feature groups (PD-2994, 18 FGs)** are the UI-architecture unit — they have surfaces, patterns, a11y behaviours, and trust rendering. They are optimised for designers + engineers.
- **Functional families (this document)** are the *mental-model* unit — they describe how users think about the app. A family is a coherent territory of intent; an FG is a coherent territory of interaction.
- **Relationship.** Each family composes ≥ 1 FG. FGs are the building blocks; families are the rooms users walk into.
- **Why both exist.** FGs are too fine-grained for nav + top-level structure (18 tabs is a non-starter); a single-tier grouping beyond FGs is needed for product-level communication, navigation design, and release planning.

### 1.4 Audience

- **Primary.** Mobile Product Lead, Design Lead, Mobile Engineering Lead, PMs scoping new features.
- **Primary.** PD-3019 author (cross-family navigation) and PD-3018 validator (stakeholder panel).
- **Secondary.** PD-2994 maintainers (cascade updates), PD-2978 ticket template author, QA Lead.
- **Tertiary.** Future authors of related mobile-strategy documents (e.g. onboarding flows, release-scoping).

### 1.5 How to read this document

- **First-time read.** §§1–2 → §4 (the 10 families) → §8 (diagram).
- **Cascade work.** §§3 schema + §6–7 coverage matrices + §10 cascade register.
- **Validation prep (PD-3018).** §§4, 5, 11 open questions, 12 known limitations.
- **Cross-family navigation (PD-3019).** §§4 (families + primary flows inside each), §8 (handoff pointers).

### 1.6 Conventions inherited

- **Tone-gate.** Sentence case, present-active, no exclamations, curly apostrophes, em-dashes, no second-person in clinical prose.
- **Schema shape.** 9-field per-family schema modelled on PD-2999 §3 / PD-3005 §3.
- **Hard gates win; trust wins in-scope; UX wins out-of-scope.** No family definition may contradict PD-2984 / PD-2993 / PD-2995.

---

## 2. Anchoring — relationship to surrounding doctrine

### 2.1 Families vs PD-2988 intents

- **Intents (PD-2988).** Atomic user goals (e.g. *capture a medication*, *share a record with a provider*).
- **Families.** Aggregate containers for clusters of intents around a common mental model (e.g. *Prescriptions* hosts all medication intents).
- **Mapping.** §7 intent-coverage matrix.

### 2.2 Families vs PD-2994 FGs

- **FGs.** UI-architecture units (18 of them), each owning surfaces + patterns + trust-rendering.
- **Families.** Aggregate ≥ 1 FGs into a mental-model grouping.
- **Mapping.** §6 FG-coverage matrix.

### 2.3 Families vs PD-2991 flows

- **Flows (PD-2991).** Ordered sequences of surfaces fulfilling an intent.
- **Families.** Host flows but do not equal them; a single flow may span ≥ 2 families (e.g. share-out starts in FF-03 Records, ends in FF-04 Requests & Shares). Cross-family flow handling is PD-3019’s concern.

### 2.4 Families vs shells (SH-CF / SH-PL / SH-IN)

- **Shells (PD-2993 / PD-2994).** Top-level app identity per user type.
- **Families.** Live inside a shell; some families are SH-CF-only, some render in ≥ 1 shell.
- **Mapping.** §9 shell × family matrix.

### 2.5 Families vs roles (PD-2983)

- **Roles.** Per-shell user roles (CF-01..CF-04 for SH-CF, PL-01..PL-03 for SH-PL, IN-01..IN-02 for SH-IN).
- **Families.** Visible to role subsets; visibility enforced by PD-2993.
- **Mapping.** §9 role × family matrix.

### 2.6 Families vs trust + UX principles

- **Trust principles (PD-3005) + UX principles (PD-2999).** Cross-cutting doctrine applied inside every family.
- **Families.** Do not replicate doctrine; they cite which T-NN / P-NN principles are most load-bearing per family in §11 binding matrix.

### 2.7 Mental-model grounding

- **Source of mental-model claims.** User-research precedent from PD-2971 (core use cases), PD-2976 (exclusions), PD-2988 (intents), plus analogues in comparable consumer-family-health products.
- **AC-critical discipline.** Every family name in §4 uses users’ own language or its nearest idiomatic equivalent. Database-facing terms (e.g. *entities*, *records-table*) are never surfaced to users.

---

## 3. Per-family schema — 9 fields

| Field | Description |
|---|---|
| ID | `FF-NN` zero-padded. |
| Name | Short noun phrase (sentence case, user-language). |
| Mental-model statement | One sentence: what mental territory this family covers for the user. |
| Intent anchors | PD-2988 intent IDs primarily hosted by this family. |
| FG composition | PD-2994 FG IDs + names composing this family. |
| Shell scope | SH-CF / SH-PL / SH-IN bindings. |
| Role scope | Primary roles that touch this family. |
| Trust-principle + UX-principle bindings | T-NN + P-NN principles most load-bearing within this family. |
| Cross-doc anchors | PD-* citations upstream + downstream. |

### 3.1 Schema discipline

- **Every family carries all 9 fields.** A family missing any field is not register-ready.
- **IDs are stable across versions.** Renumbering requires a MAJOR version bump (PD-3017 refinement protocol, if / when authored).
- **Mental-model statement is the load-bearing field.** It is the sentence stakeholders, marketing, and engineers all cite; it must be simple, concrete, user-oriented.

---

## 4. The 10 functional families

### 4.1 FF-01 — Home / Overview

- **Mental-model statement.** The first place users land to see what matters now across the whole family.
- **Intent anchors.** Summary scan, re-entry after absence, notification triage, jump-to-last-activity.
- **FG composition.** FG-HOME (new primary landing surface, composes excerpts from FG-VAULT, FG-INBOX, FG-AUDIT-UI).
- **Shell scope.** SH-CF primary; SH-PL has an analogue *caseload home* (not this family, but parallel); SH-IN has *institutional overview* (also parallel, not this family).
- **Role scope.** CF-01..CF-04; viewer-appropriate excerpting.
- **Trust + UX bindings.** P-01 fewer steps + clearer trust (home is where trust-summary lives); T-01 active profile disclosure (profile chrome resident); T-04 private/shared/visible scope roll-up.
- **Cross-doc anchors.** PD-2988 overview intent; PD-2994 to be updated to add FG-HOME in v0.2 cascade.

### 4.2 FF-02 — Family Vault

- **Mental-model statement.** The place where every family member’s profile lives.
- **Intent anchors.** Create profile, open profile, switch profile, delete profile.
- **FG composition.** FG-VAULT (profile list), FG-PROFILE (profile detail), FG-CAPTURE (add record, in profile-context).
- **Shell scope.** SH-CF only.
- **Role scope.** CF-01 create + delete; CF-02 add records; CF-03 / CF-04 view with scope enforcement.
- **Trust + UX bindings.** T-01 active profile disclosure (central); T-02 ownership (profile owner); P-07 safe family switching.
- **Cross-doc anchors.** PD-2994 FG-VAULT / FG-PROFILE; PD-2992 role visibility; PD-3005 T-01 / T-02.

### 4.3 FF-03 — Records / Documents

- **Mental-model statement.** Everything the family has captured or received — photos of prescriptions, lab results, notes, attachments.
- **Intent anchors.** Browse, capture, search, open detail, delete, restore.
- **FG composition.** FG-BROWSE, FG-CAPTURE (record-focused), FG-CLINICAL (medical records).
- **Shell scope.** SH-CF primary; SH-PL has FG-PROVIDER-DETAIL analogue (belongs to FF-07 Providers from the provider’s view).
- **Role scope.** CF-01 full; CF-02 write-to-shared; CF-03 / CF-04 scope-respecting read.
- **Trust + UX bindings.** T-02 ownership; T-03 draft/final for medical artefacts; T-04 scope; T-06 provenance.
- **Cross-doc anchors.** PD-2994 FG-BROWSE / FG-CAPTURE / FG-CLINICAL; PD-3005 T-02/T-03/T-04/T-06.

### 4.4 FF-04 — Requests & Shares

- **Mental-model statement.** The mailbox for sending records to providers + family and receiving them back.
- **Intent anchors.** Share out, receive share, accept, revoke, audit-who-saw-what.
- **FG composition.** FG-SHARE-OUT, FG-SHARE-IN, FG-INBOX, FG-SHARE-AUDIT.
- **Shell scope.** SH-CF primary; SH-PL receives via its own *inbox* analogue (which is still FF-04 in SH-PL).
- **Role scope.** CF-01 share + revoke; CF-02 share within shared scope; CF-04 read-only receive; PL-01..PL-03 receive.
- **Trust + UX bindings.** T-04 scope (central); T-06 provenance; T-07 expiry + consent (central); P-05 visible trust.
- **Cross-doc anchors.** PD-2994 FG-SHARE-OUT/IN/AUDIT; PD-3005 T-04/T-06/T-07; PD-2991 share-out + share-in flows.

### 4.5 FF-05 — Prescriptions

- **Mental-model statement.** Medications — what the family is taking, who prescribed it, when it expires.
- **Intent anchors.** View medications, check expiry, refill reminder, add manual medication, receive prescription from provider.
- **FG composition.** FG-MEDS (primary); FF-05 may compose surfaces from FG-CLINICAL (clinical prescription artefacts).
- **Shell scope.** SH-CF primary; SH-PL views via FF-07 Providers + FG-PROVIDER-DETAIL.
- **Role scope.** CF-01 full; CF-02 add / mark-taken within scope; CF-03 / CF-04 read.
- **Trust + UX bindings.** T-03 draft/final (central — prescriptions are medical outputs); T-06 provenance; T-04 scope.
- **Cross-doc anchors.** PD-2994 FG-MEDS; PD-3005 T-03 / T-06; PD-2988 prescription intents.

### 4.6 FF-06 — Insurance

- **Mental-model statement.** Proof-of-cover documents, policy numbers, claim artefacts the family keeps handy.
- **Intent anchors.** Upload policy document, retrieve for clinic visit, share with provider for verification.
- **FG composition.** FG-INSURANCE (new FG, to be added in PD-2994 v0.2 cascade).
- **Shell scope.** SH-CF only (in v1; provider-side insurance view is a future consideration).
- **Role scope.** CF-01 full; CF-02 upload within scope; CF-04 view when shared.
- **Trust + UX bindings.** T-02 ownership; T-04 scope (especially *shared with provider*); T-06 provenance of upload.
- **Cross-doc anchors.** PD-2994 cascade to add FG-INSURANCE; PD-2988 insurance intents.

### 4.7 FF-07 — Providers

- **Mental-model statement.** The clinicians + institutions the family deals with — their contact, their shared records, their visit history.
- **Intent anchors.** View provider list, open provider detail, share record with provider, see what provider shared back.
- **FG composition.** FG-PROVIDER-LIST, FG-PROVIDER-DETAIL, FG-PROVIDER-ACTIONS (provider-side for SH-PL shell).
- **Shell scope.** SH-CF (consumer view of providers); SH-PL (provider-side — providers navigating their own profile + caseload).
- **Role scope.** CF-01..CF-04 consumer-side view; PL-01..PL-03 provider-side full.
- **Trust + UX bindings.** T-02 ownership; T-03 draft/final for clinical outputs sent from providers; T-06 provenance.
- **Cross-doc anchors.** PD-2994 FG-PROVIDER-*; PD-3005 T-03 / T-06.

### 4.8 FF-08 — Notifications

- **Mental-model statement.** The signal-to-action queue — what needs attention and in what order.
- **Intent anchors.** See what is new, triage, open the underlying record / share / prescription, mark read.
- **FG composition.** FG-NOTIF (new FG, to be added in PD-2994 v0.2 cascade; DG-F3 gates whether to keep separate from FG-INBOX or merge).
- **Shell scope.** SH-CF (primary), SH-PL (provider notifications), SH-IN (institutional notifications).
- **Role scope.** CF-01..CF-04, PL-01..PL-03, IN-01..IN-02 — all notify in their scope.
- **Trust + UX bindings.** P-05 visible trust (notification items carry scope + state + expiry summary); T-04 / T-07 in share-related notifications.
- **Cross-doc anchors.** PD-2994 cascade to add FG-NOTIF; PD-3005 P-05 + T-04 / T-07.

### 4.9 FF-09 — Profile / Settings

- **Mental-model statement.** Who you are on this app, how it behaves for you, and how you control sync + privacy.
- **Intent anchors.** Edit personal profile, manage preferences, control notifications, pair / unpair devices, manage privacy + sharing defaults, log out.
- **FG composition.** FG-SETTINGS, FG-PROFILE (self-profile for the primary user, distinct from family profiles in FF-02), FG-DEVICES (new FG, DG-F5 gates promotion to standalone FG vs subsection of FG-SETTINGS).
- **Shell scope.** SH-CF / SH-PL / SH-IN all have a self-profile + settings surface.
- **Role scope.** Every role has a settings-for-self surface; admin-level settings (family + institutional) live inside.
- **Trust + UX bindings.** T-05 destructive safety (unpair, delete, log out); P-07 safe family switching defaults.
- **Cross-doc anchors.** PD-2994 FG-SETTINGS; PD-3005 T-05.

### 4.10 FF-10 — Emergency / Quick Access

- **Mental-model statement.** The *in-case-of-emergency* surface — accessible fast, shows only what first-responders or emergency contacts need.
- **Intent anchors.** Reveal emergency bundle (lock-screen or near-top-chrome), share emergency bundle, revoke emergency access.
- **FG composition.** FG-EMRG (primary).
- **Shell scope.** SH-CF only in v1.
- **Role scope.** CF-01 create + revoke; other CF roles read-only on own profile; emergency-bundle recipients are by-QR / short-code (not authenticated CF users).
- **Trust + UX bindings.** T-07 expiry + consent (central); T-04 scope (central); P-05 visible trust; T-01 active profile disclosure.
- **Cross-doc anchors.** PD-2994 FG-EMRG; PD-3005 T-07 / T-04 / T-01.

---

## 5. Mental-model → architecture mapping rationale

### 5.1 Why 10 families (and not 12 or 6)

- **Upper bound.** User-facing top-level navigation tolerates ~5–7 direct-access slots on mobile; beyond that, discoverability erodes. A family count of 10 is the *conceptual* family count, not the *navigation* tab count — most families are reached via home / search / deep-link rather than primary nav.
- **Lower bound.** Collapsing to 6 (e.g. merging Prescriptions into Records, Insurance into Records, Notifications into Home) erases meaningful mental-model distinctions users hold intuitively (medications are a *different thing* from random photos; insurance documents are a *different thing* from lab results).
- **Precedent.** The ten families match the parent-story candidate list exactly, with no additions or deletions in v0.1.

### 5.2 Mental-model wins over database-model

- **Database-model grouping that was rejected.**
  - *By record type* (photos / PDFs / structured-data): would collapse Prescriptions + Insurance + Lab-results into one *Records* bucket because they are all attachments at the data layer. Users do not think this way.
  - *By table relationship* (user → profile → record → share): would place Profile, Vault, Records, Shares on a single chain, losing the *Requests & Shares* mental-model entirely.
  - *By service ownership* (auth / storage / notifications / provider-integration): would surface backend team structure as UI structure. Classic organisation-mirror anti-pattern.
- **Why mental-model wins.** The AC is explicit. Families are also resilient to backend refactoring — a database-model grouping breaks whenever the schema changes; a mental-model grouping is schema-independent.

### 5.3 Family-naming discipline

- **User language, not team language.** *Family Vault* rather than *profiles service*; *Requests & Shares* rather than *sharing-engine surfaces*; *Emergency / Quick Access* rather than *time-bounded-grant module*.
- **Sentence case.** *Family Vault* → *Family vault* in running prose; proper-noun-like family names may retain title case when cited standalone (e.g. in navigation labels) — final decision gated on DG-F1.
- **No abbreviations in user-facing surfaces.** *Emergency / Quick Access* remains spelt out; FF-10 is an internal ID only.

### 5.4 Family granularity

- **Families are not screens.** A family hosts multiple screens; conversely, a single screen may show elements from ≥ 2 families (especially on Home).
- **Families are not tabs.** Some families are tabs (FF-01 Home, FF-02 Vault); some are sub-navigations (FF-05 Prescriptions inside Vault profile); some are contextual entry points (FF-10 Emergency on lock-screen + widget). PD-3019 details which family maps to which navigation mechanism.

### 5.5 Coverage discipline

- **Every user intent (PD-2988) must be coverable by ≥ 1 family.** §7 coverage matrix confirms.
- **Every FG (PD-2994) must belong to exactly one family.** §6 coverage matrix confirms; no orphans, no double-owners.
- **No family exists without ≥ 1 FG.** Families without a concrete FG backing are theoretical, not architectural.

---

## 6. FG-to-family coverage matrix

18 FGs from PD-2994 (+ new FGs this register proposes) mapped to exactly one FF.

### 6.1 Existing PD-2994 FGs (18)

| FG | FF owner | Note |
|---|---|---|
| FG-VAULT | FF-02 | Profile list. |
| FG-PROFILE | FF-02 | Family profile detail. |
| FG-CAPTURE | FF-03 | Record capture — flow starts in FF-03 even when launched from FF-02 context. |
| FG-MEDS | FF-05 | Medications. |
| FG-CLINICAL | FF-03 | Clinical records live in FF-03; prescription subset surfaces in FF-05 via composition. |
| FG-BROWSE | FF-03 | Record browse. |
| FG-INBOX | FF-04 | Share-inbox. |
| FG-SHARE-OUT | FF-04 | Outgoing share. |
| FG-SHARE-IN | FF-04 | Inbound share detail. |
| FG-SHARE-AUDIT | FF-04 | Share audit. |
| FG-EMRG | FF-10 | Emergency bundle. |
| FG-AUDIT-UI | FF-09 | Audit-trail surface lives in Settings (privacy + compliance surface for the user). |
| FG-SETTINGS | FF-09 | Settings. |
| FG-PROVIDER-LIST | FF-07 | Providers. |
| FG-PROVIDER-DETAIL | FF-07 | Provider detail. |
| FG-PROVIDER-ACTIONS | FF-07 | Provider-side actions. |
| FG-INST-LIST | FF-07 | Institution list (same conceptual family: *who we deal with*). |
| FG-INST-AUDIT | FF-09 | Institutional audit surface lives in provider-facing settings. |

**Orphan check.** 0 FGs without FF owner. ✓
**Double-owner check.** 0 FGs mapped to ≥ 2 FFs. ✓

### 6.2 New FGs proposed by this register (3)

| FG (new) | FF owner | Note |
|---|---|---|
| FG-HOME | FF-01 | Overview / landing surface; new FG added to PD-2994 v0.2 cascade. |
| FG-INSURANCE | FF-06 | Insurance documents; new FG added to PD-2994 v0.2. |
| FG-NOTIF | FF-08 | Notification inbox; new FG added to PD-2994 v0.2. DG-F3 gates whether it folds into FG-INBOX instead. |

- **FG-DEVICES** (considered, DG-F5 gated): not yet a standalone FG; currently a subsection of FG-SETTINGS.

### 6.3 Post-v0.2 FG count

- PD-2994 v0.1: 18 FGs. PD-2994 v0.2 (after PD-3020 cascade): 21 FGs (adding FG-HOME, FG-INSURANCE, FG-NOTIF).

---

## 7. Intent-to-family coverage matrix

### 7.1 Coverage summary

Every primary PD-2988 intent is addressed by ≥ 1 family. Some intents legitimately span ≥ 2 families (noted below).

| Intent (paraphrased) | Primary FF | Secondary FF | Note |
|---|---|---|---|
| Capture a record | FF-03 | FF-02 (entry point) | Flow owned by FF-03. |
| Find a record | FF-03 | FF-01 (home search) | Search lives in FF-03 primarily; home has a search shortcut. |
| View a family member’s profile | FF-02 | — | — |
| Switch profile | FF-02 | — | Also reachable from profile chrome globally. |
| Share a record | FF-04 | FF-03 (launch from record) | Cross-family flow; PD-3019 details. |
| Receive an inbound share | FF-04 | FF-08 (notification first) | Cross-family flow. |
| Revoke a share | FF-04 | — | — |
| Audit what has been shared | FF-04 | FF-09 (deep audit in settings) | Light audit in FF-04; deep in FF-09. |
| View medications | FF-05 | — | — |
| Add a manual medication | FF-05 | FF-03 (capture flow) | Flow traverses FF-03 → FF-05. |
| Upload insurance document | FF-06 | FF-03 (capture flow) | Flow traverses FF-03 → FF-06. |
| Retrieve insurance for provider | FF-06 | FF-04 (share-out) | Cross-family. |
| See providers list | FF-07 | — | — |
| Contact / view provider | FF-07 | — | — |
| Triage notifications | FF-08 | FF-01 (home badge) | — |
| Edit self profile | FF-09 | — | Distinct from FF-02 (family profile). |
| Pair / unpair device | FF-09 | — | — |
| Manage privacy defaults | FF-09 | — | — |
| Reveal emergency bundle | FF-10 | FF-09 (settings toggle) | — |
| Share emergency bundle | FF-10 | — | — |
| Revoke emergency access | FF-10 | FF-04 (share-audit view) | Cross-family. |

### 7.2 Uncovered intents

- None in v0.1. Any emergent intent from future PD-2988 iterations must map to ≥ 1 FF or trigger a family-addition DG.

### 7.3 Cross-family intents

- 7 intents span ≥ 2 families (marked above). Each is a handoff point detailed in §8 and expanded by PD-3019.

---

## 8. Architecture diagram

### 8.1 Mermaid diagram — top-level families and primary handoffs

```mermaid
flowchart TD
  subgraph Mobile app
    FF01[FF-01 Home / Overview]
    FF02[FF-02 Family Vault]
    FF03[FF-03 Records / Documents]
    FF04[FF-04 Requests & Shares]
    FF05[FF-05 Prescriptions]
    FF06[FF-06 Insurance]
    FF07[FF-07 Providers]
    FF08[FF-08 Notifications]
    FF09[FF-09 Profile / Settings]
    FF10[FF-10 Emergency / Quick Access]
  end

  FF01 -.summary excerpts.-> FF02
  FF01 -.summary excerpts.-> FF03
  FF01 -.summary excerpts.-> FF04
  FF01 -.summary excerpts.-> FF08

  FF02 -->|open profile| FF03
  FF02 -->|open profile| FF05

  FF03 -->|share record| FF04
  FF03 -->|capture medication| FF05
  FF03 -->|capture insurance doc| FF06

  FF04 -->|inbound share triage| FF08
  FF04 -->|receive from provider| FF07
  FF04 -.deep audit.-> FF09

  FF05 -->|prescription from provider| FF07
  FF06 -->|share with provider| FF04

  FF07 -->|shared record| FF04

  FF08 -->|open share| FF04
  FF08 -->|open prescription| FF05
  FF08 -->|open record| FF03

  FF09 -->|settings destructive action| FF02
  FF09 -.audit surface.-> FF04

  FF10 -.revoke emergency.-> FF04
```

### 8.2 ASCII summary

```
+---------------------+------------------------+------------------------+
|       FF-01         |        FF-02           |       FF-03            |
|  Home / Overview    |     Family Vault       |  Records / Documents   |
|  (summary excerpts) |  (profile list +       |  (capture + browse +   |
|                     |   profile detail)      |   clinical records)    |
+---------------------+------------------------+------------------------+
|       FF-04         |        FF-05           |       FF-06            |
|  Requests & Shares  |    Prescriptions       |      Insurance         |
|  (in/out/audit)     |  (medications +        |  (policy docs +        |
|                     |   refill reminders)    |   proof-of-cover)      |
+---------------------+------------------------+------------------------+
|       FF-07         |        FF-08           |       FF-09            |
|     Providers       |    Notifications       |  Profile / Settings    |
|  (clinician +       |  (signal-to-action     |  (self profile +       |
|   institution list) |   queue)               |   preferences +        |
|                     |                        |   privacy + devices)   |
+---------------------+------------------------+------------------------+
|                     |        FF-10           |                        |
|                     |  Emergency / Quick     |                        |
|                     |       Access           |                        |
+---------------------+------------------------+------------------------+
```

### 8.3 What the diagram does + does not show

- **Shows.** Ten families + primary intra- and cross-family handoff directions.
- **Does not show.** Full per-flow traversal (owned by PD-3019); shell differentiation (§9 matrix); role-visible subsets (PD-2993).
- **Legend.**
  - Solid arrows: primary navigation or flow entry.
  - Dotted arrows: summary / excerpt / audit-window references (the target family is consumed, not navigated into).

---

## 9. Shell × family + role × family matrices

### 9.1 Shell × family

| Family | SH-CF (consumer family) | SH-PL (provider) | SH-IN (institution) |
|---|---|---|---|
| FF-01 Home / Overview | yes | parallel surface (*caseload home*; not this FF) | parallel surface (*institutional overview*; not this FF) |
| FF-02 Family Vault | yes | — | — |
| FF-03 Records / Documents | yes | partial (provider sees records shared to them via FF-07 → FF-03 composition) | — |
| FF-04 Requests & Shares | yes | yes | partial |
| FF-05 Prescriptions | yes | authored from provider side via FF-07 / FG-PROVIDER-ACTIONS | — |
| FF-06 Insurance | yes | — (future) | — |
| FF-07 Providers | yes (consumer view of providers) | yes (provider-side profile + caseload) | yes (institutional view) |
| FF-08 Notifications | yes | yes | yes |
| FF-09 Profile / Settings | yes (family + self) | yes (self + practice) | yes (self + institutional admin) |
| FF-10 Emergency / Quick Access | yes | — | — |

### 9.2 Role × family

| Family | CF-01 | CF-02 | CF-03 | CF-04 | PL-01 | PL-02 | PL-03 | IN-01 | IN-02 |
|---|---|---|---|---|---|---|---|---|---|
| FF-01 | full | full | full | scope-limited | — | — | — | — | — |
| FF-02 | full | add-records | read | read (scope) | — | — | — | — | — |
| FF-03 | full | write-shared | read | read (scope) | read (shared-in) | read (shared-in) | read (shared-in) | — | — |
| FF-04 | full | share-shared-scope | read | accept/view (scope) | receive + respond | receive + respond | receive | — | read-only |
| FF-05 | full | mark-taken-shared | read | read | author-clinical | author-within-scope | — | — | — |
| FF-06 | full | upload-shared | read | read-when-shared | — | — | — | — | — |
| FF-07 (consumer side) | full | full | full | scope-limited | — | — | — | — | — |
| FF-07 (provider side) | — | — | — | — | full | full | read | — | — |
| FF-07 (institutional) | — | — | — | — | — | — | — | full-admin | read-audit |
| FF-08 | full | full | full | scope-limited | full | full | full | full | full |
| FF-09 | full (family + self) | self + shared prefs | self | self | self + practice | self | self | self + institutional admin | self |
| FF-10 | full | read-own | read-own | read-own | — | — | — | — | — |

### 9.3 Matrix-based observations

- **FF-08 Notifications is the only family visible to every role across every shell.** This makes it a platform-wide concern with its own trust + visibility subtleties (e.g. notifications must never leak cross-scope content).
- **FF-04 Requests & Shares is the widest cross-shell family.** Visible in all three shells with different capabilities.
- **FF-02 Family Vault, FF-05 Prescriptions (consumer view), FF-06 Insurance, FF-10 Emergency are SH-CF-only.** Consumer-family-centric family cluster.
- **FF-07 Providers is the most shell-split family.** Consumer + provider-side + institutional-side all co-exist; the family name works because it describes the mental model, but the rendered surfaces differ materially across shells.

---

## 10. Trust- + UX-principle × family binding matrix

### 10.1 Primary bindings per family

| Family | Trust principles | UX principles |
|---|---|---|
| FF-01 Home / Overview | T-01 active profile; T-04 scope roll-up | P-01 fewer steps + clearer trust; P-02 action-first |
| FF-02 Family Vault | T-01 active profile; T-02 ownership | P-07 safe family switching |
| FF-03 Records / Documents | T-02 ownership; T-03 draft/final; T-04 scope; T-06 provenance | P-06 effortless capture; P-04 1–2-tap reach |
| FF-04 Requests & Shares | T-04 scope; T-06 provenance; T-07 expiry | P-05 visible trust |
| FF-05 Prescriptions | T-03 draft/final; T-06 provenance | P-05 visible trust |
| FF-06 Insurance | T-02 ownership; T-04 scope | P-06 effortless capture |
| FF-07 Providers | T-02 ownership; T-03 draft/final; T-06 provenance | — |
| FF-08 Notifications | T-04 scope; T-07 expiry | P-05 visible trust; P-03 cognitive load |
| FF-09 Profile / Settings | T-05 destructive safety | P-01 fewer steps + clearer trust |
| FF-10 Emergency / Quick Access | T-07 expiry; T-04 scope; T-01 active profile | P-05 visible trust |

### 10.2 Interpretation

- **T-01 active profile** binds to FF-01, FF-02, FF-10 — the families where profile-context ambiguity is most dangerous.
- **T-03 draft/final** binds to FF-03, FF-05, FF-07 — the three families that render medical artefacts.
- **T-04 scope** binds to FF-03, FF-04, FF-06, FF-08, FF-10 — every family that surfaces sharable content.
- **T-05 destructive safety** binds primarily to FF-09 (where the bulk of account-level destructive actions live); it also binds universally per PD-3005 §10 wherever destructive actions occur.
- **T-07 expiry** binds to FF-04, FF-08, FF-10 — the three families that surface time-bounded grants.

---

## 11. Cross-document cascade register

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CF-01 | PD-2994 | Add FG-HOME, FG-INSURANCE, FG-NOTIF to UI-architecture register; update 18-FG count to 21; add FF-ID column to FG rows. | Mandatory for PD-2994 v0.2. |
| CF-02 | PD-3019 | Deliver full cross-family navigation (per §8 handoff pointers expanded); PD-3020 §4 family definitions are inputs. | Immediate (next subtask under PD-3017). |
| CF-03 | PD-3018 | Validate this register + diagram with stakeholders; resolve DG-F1..DG-F6. | Follows PD-3019. |
| CF-04 | PD-2988 | Confirm every primary intent maps to a family; any new intent triggers a family-coverage review. | Every PD-2988 version bump. |
| CF-05 | PD-2991 | Annotate each flow with family traversal (which families the flow enters / exits). | v0.2 of flows register. |
| CF-06 | PD-2994 v0.2 | Update per-FG table with FF-ID column. | Lockstep with CF-01. |
| CF-07 | PD-2978 ticket template | Tickets declare FF target(s). | First use post-PD-3018 ratification. |
| CF-08 | PD-3005 / PD-3004 | Per-family trust-principle bindings cross-referenced in PD-3004 §3 per-FG table (add FF column). | Next MINOR of PD-3004. |

---

## 12. Open questions — DGs for PD-3018 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-F1 | Are FF-01..FF-10 the right 10 families? | 10 as authored | 11 (split FF-09 into *Profile* + *Settings*) | 8 (merge FF-05 into FF-03; merge FF-06 into FF-03) |
| DG-F2 | Is FF-08 Notifications a family or a cross-cutting surface? | Treat as a family | Treat as a cross-cutting surface that lives inside every family | Hybrid: family with opt-in roll-up in other families |
| DG-F3 | Should FG-NOTIF be a new FG or fold into FG-INBOX? | New FG (separate surface) | Fold into FG-INBOX (single inbox + notification merged) | Keep separate but co-locate UI |
| DG-F4 | FF-07 Providers spans SH-CF + SH-PL + SH-IN; is one family right, or should each shell have its own FF-07 variant? | One family, shell-varied surfaces | Split into FF-07a consumer / FF-07b provider / FF-07c institution | Consumer only; SH-PL and SH-IN use independent non-FF-named architecture |
| DG-F5 | Should FG-DEVICES be a standalone FG in FF-09? | Subsection of FG-SETTINGS | Promote to standalone FG | Remove device management entirely from mobile (web-only) |
| DG-F6 | Is the mental-model naming adequate for all 10 families? | All names as authored | Rename FF-04 to *Inbox & Outbox*; FF-10 to *Emergency Access* | Use more clinical language (*Share management*, *Emergency preparedness*) |

---

## 13. Known limitations

1. **Family count is a strategic call, not an empirical one.** The 10-family count is inherited from the parent-story candidate list; PD-3018 may adjust per DG-F1.
2. **Navigation mechanics absent.** Which families get primary tabs vs are accessed via home / search / deep-link is PD-3019’s concern.
3. **No visual branding guidance.** Family colour / iconography / illustration is downstream (design-system catalogue).
4. **Flow-level family traversal not yet annotated in PD-2991.** Cascade CF-05 captures this.
5. **FG-HOME / FG-INSURANCE / FG-NOTIF are proposed, not yet ratified in PD-2994.** Their surface patterns are placeholders until PD-2994 v0.2 lands.
6. **Provider-side families are thin.** FF-07 provider-side coverage exists but PD-2994 provider-side FGs are not yet exhaustively inventoried; possible divergence when they are.
7. **Institutional (SH-IN) family coverage is thinnest.** Only FF-04, FF-07, FF-08, FF-09 visibly touch SH-IN in the matrix.
8. **No empirical user-research validation in v0.1.** Mental-model claims rest on precedent + inference from PD-2971 + PD-2988; PD-3018 may invoke a lightweight card-sort or tree-test as a validation aid (not required).
9. **Deep-linking rules absent.** How a cross-family deep-link preserves active-profile + trust context is a PD-3019 concern.

---

## 14. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring relative to intents, FGs, flows, shells, roles, trust + UX principles (§2). ✓
3. Per-family 9-field schema (§3). ✓
4. Ten families fully authored on schema (§4). ✓
5. Mental-model → architecture mapping rationale with counter-examples (§5). ✓
6. FG-to-family coverage matrix: 0 orphans + 0 double-owners (§6). ✓
7. Intent-to-family coverage matrix with cross-family intent enumeration (§7). ✓
8. Architecture diagram in mermaid + ASCII (§8). ✓
9. Shell × family + role × family matrices (§9). ✓
10. Trust + UX principle × family binding matrix (§10). ✓
11. Eight-entry cross-document cascade register (§11). ✓
12. Six DGs for PD-3018 (§12). ✓
13. Nine known limitations (§13). ✓

All 13 checked.

---

## 15. Handoff

### 15.1 To PD-3019 (cross-family navigation + interactions)

- §8 diagram lists primary handoff points; PD-3019 operationalises each into flows, deep-link semantics, back-stack behaviour, breadcrumb rules, and trust-state preservation across family boundaries.
- §7 cross-family intents (7 such) are the primary starter set.

### 15.2 To PD-3018 (stakeholder validation)

- Circulate this register + the 6 DGs (DG-F1..F6).
- Mandatory stakeholders: Mobile Product Lead, Design Lead, Mobile Engineering Lead, PD-2994 author (cascade dependency), PD-2988 author (intent-coverage dependency), Clinical Advisor (medical-family boundaries), Privacy / Compliance Lead (FF-04 / FF-06 / FF-10 scope implications).

### 15.3 To PD-2994 maintainers

- Add FG-HOME, FG-INSURANCE, FG-NOTIF (cascade CF-01) in v0.2.
- Add FF-ID column to the per-FG table (cascade CF-06).

### 15.4 To PD-2988 maintainers

- Confirm intent-coverage (§7). Flag any uncovered intents as candidate for a new family or for re-assignment.

### 15.5 To PD-2991 flow authors

- Annotate each flow with its family traversal path (cascade CF-05).

### 15.6 To PD-2978 ticket template author

- Add *target FF* field to the template (cascade CF-07).

### 15.7 To onboarding

- §§1, 4, 5, 8 are the canonical orientation reading for new authors joining mobile-strategy work.

---

## 16. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3020 | 2026-04-22 | Initial functional-families register + architecture diagram. §§1–2 purpose + scope + anchoring (intents, FGs, flows, shells, roles, trust + UX principles). §3 per-family 9-field schema. §4 ten families fully authored: FF-01 Home / Overview, FF-02 Family Vault, FF-03 Records / Documents, FF-04 Requests & Shares, FF-05 Prescriptions, FF-06 Insurance, FF-07 Providers, FF-08 Notifications, FF-09 Profile / Settings, FF-10 Emergency / Quick Access. §5 mental-model → architecture rationale with 3 database-model anti-patterns explicitly rejected. §6 FG-to-family coverage matrix — 18 PD-2994 FGs + 3 new proposed FGs (FG-HOME, FG-INSURANCE, FG-NOTIF) — 0 orphans + 0 double-owners. §7 intent-to-family coverage matrix with 7 cross-family intents enumerated. §8 architecture diagram in mermaid + ASCII with primary and summary-excerpt handoffs. §9 shell × family matrix + role × family matrix (CF-01..CF-04, PL-01..PL-03, IN-01..IN-02). §10 trust + UX principle × family binding matrix. §11 8-entry cross-document cascade register (PD-2994 v0.2, PD-3019, PD-3018, PD-2988, PD-2991, PD-2994 v0.2 lockstep, PD-2978, PD-3005 / PD-3004). §12 6 DGs (DG-F1..F6) for PD-3018. §13 9 known limitations. §14 self-acceptance (13 ✓). §15 handoff to PD-3019 / PD-3018 / PD-2994 / PD-2988 / PD-2991 / PD-2978 / onboarding. |
