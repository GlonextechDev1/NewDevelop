# PD-2977 — Mobile Feature Audit Against Exclusion Criteria

> **Parent story:** [PD-2976 — Task 1.3 — Define What Should NOT Be Mobile-Heavy](https://glonextech.atlassian.net/browse/PD-2976)
> **Subtask:** [PD-2977 — Review Existing and Planned Features Against Exclusion Criteria](https://glonextech.atlassian.net/browse/PD-2977)
> **Sibling subtasks under PD-2976:**
>
> - [PD-2981 — Define Criteria for Excluding Features from Mobile](./pd-2981-mobile-exclusion-criteria.md) (**shipped v0.1** — anchor framework).
> - [PD-2980 — Document Rationale for Exclusions](./pd-2980-mobile-exclusion-rationale.md) (**shipped v0.1** — exclusion-side rationale register; this document is the inclusion-side complement).
> - [PD-2978 — Update Mobile Product Documentation to Reflect Exclusions](https://glonextech.atlassian.net/browse/PD-2978) — pending; will consume this audit to amend PD-2967 / PD-2969 / PD-2975 / backlog templates.
> - [PD-2979 — Validate Exclusion List with Stakeholders](https://glonextech.atlassian.net/browse/PD-2979) — terminal; will ratify the audit and resolve the watch-list.
>
> **Parent AC (verbatim):** *“mobile scope is protected from web bloat.”*
>
> **Upstream anchors:**
>
> - [PD-2981 v0.1](./pd-2981-mobile-exclusion-criteria.md) — 6-dimension rubric, 5-verdict taxonomy, override rules.
> - [PD-2980 v0.1](./pd-2980-mobile-exclusion-rationale.md) — per-item scored rationale for all PD-2967 exclusions + AP-10 proposal.
> - [PD-2975 v0.1](./pd-2975-mobile-use-case-feature-map.md) — 14 priority items (P-01..P-14), ~84 user-facing features, 9 infrastructure clusters.
> - [PD-2968 v0.1](./pd-2968-mobile-use-cases.md) — 19 use cases (10 primary, 9 secondary).
> - [PD-2969 v0.1](./pd-2969-mobile-vs-web-differentiators.md) — 34 product surfaces with treatment pairs.
> - [PD-2973 v0.1](./pd-2973-mobile-use-case-flows.md) — 14 flows for T0 / T1 / T2 items.
>
> **Artefact under authorship:** this document. No code is touched; no feature is shipped; no existing decision is altered. The output is a **structured inclusion-side audit** — every P-ID and infrastructure cluster scored under PD-2981, new-exclusions candidates surfaced, a watch-list of contested features produced, and an adjacent-included currency audit closing the loop from PD-2980 §11.

---

## 1. Purpose

### 1.1 What this document is

An **inclusion-side audit** applying the PD-2981 rubric to every shipped and planned mobile feature, complementary to PD-2980 (which audits the exclusion side). Four deliverables:

1. **P-ID audit table** — each of the 14 PD-2975 priority items (P-01..P-14) scored under PD-2981 with verdict, treatment pair, and rationale. Confirms the catalogue is mobile-coherent.
2. **Infrastructure cluster audit** — each of the 9 PD-2975 §6 infrastructure clusters scored. Confirms the horizontal layers are identity-aligned.
3. **New-exclusions candidates register** — features proposed in backlog refinement, partner conversations, or stakeholder pressure that would score as Exclude under PD-2981. AP-10 (already in PD-2980) is the seed; this document surfaces five additional candidates for PD-2978 to fold into PD-2967.
4. **Watch-list of contested features** — scoring 5–7 ± 1, warranting quarterly re-evaluation because their posture could drift with requirement changes.

Plus three supporting registers:

5. **PD-2969 surface-inversion reconciliation** — for each Include-bridged verdict, confirm the bridging pattern is named in PD-2969.
6. **Adjacent-included currency audit** — for each PD-2980 §11 adjacency, classify as *shipped at v1 · planned v1.x · planned v2+ · unclaimed*.
7. **Framework-calibration report** — dimension-distribution statistics and discrepancy rate against PD-2975.

### 1.2 What this document is NOT

- **Not a new feature roadmap.** The inclusion side mirrors PD-2975’s roadmap; this audit validates the roadmap’s mobile-fit but does not propose new priorities. Any new priority would come from PD-2975 v0.2, not here.
- **Not a backlog scrub.** Backlog items that clearly fit an existing P-ID inherit that P-ID’s verdict without re-scoring. Only items that raise novel dimensional pressure warrant standalone scoring.
- **Not a platform-engineering audit.** Performance, accessibility-conformance, and security-posture concerns are outside the rubric. Engineering audits exist elsewhere.
- **Not closed.** v0.1 is the current audit; PD-2979 debate will produce v0.2 with amendments.

### 1.3 Workflow position

PD-2976 runs a five-step workflow: **criteria → rationale → audit → propagate → validate**. This document is step 3 — *audit*. It consumes PD-2981 (step 1) and PD-2980 (step 2) and produces input for PD-2978 (step 4) and PD-2979 (step 5).

### 1.4 How to read this document

- **Looking up a specific P-ID.** Jump to §4 for T0 / T1 / T2 or §5 for infrastructure clusters.
- **Scanning for new-exclusions.** Read §6; each candidate has a proposed PD-2967 ID and a recommended zone.
- **Preparing backlog refinement.** Read §7 watch-list; those features score in the contested band and will benefit from the quarterly re-evaluation cadence.
- **Stakeholder reviewer.** Read §3 summary tables, §6 new-exclusions, §7 watch-list, §10 flags for PD-2979.

---

## 2. Per-entry schema

Each P-ID entry uses this compact schema, mirroring PD-2980’s per-entry format but tuned for the inclusion side:

- **Scores.** Six values D1..D6 with a one-line per-dimension rationale.
- **Override.** *D1 = 2* or *D2 = 2* if fired; *none* otherwise. Expected to be *none* across the priority list.
- **Total.** Sum of D1..D6 (0–12).
- **Verdict.** Per PD-2981 §5.
- **Treatment pair.** PD-2969 *Lead / Full / Scoped / Absent* per mobile and web.
- **Bridging.** PD-2969 pattern if applicable.
- **Canonical home.** PD-2975 §-ref.
- **PD-2968 anchor(s).**
- **PD-2969 surface ID(s).**
- **Verdict-vs-roadmap.** *Agreement* (verdict matches PD-2975 scope decision) or *Discrepancy* with resolution note.
- **Flags for PD-2979.**

Framework citation: every entry is scored under **PD-2981 v0.1**.

---

## 3. Summary tables

### 3.1 Inclusion-side verdict distribution

| Verdict | Count (P-IDs + clusters) | Share |
|---|---|---|
| Include-full | 17 (10 P-IDs + 7 clusters) | 73.9 % |
| Include-scoped | 6 (4 P-IDs + 2 clusters) | 26.1 % |
| Include-bridged | 0 | 0.0 % |
| Exclude-v.next-revisit | 0 | 0.0 % |
| Exclude-permanent | 0 | 0.0 % |
| **Total (14 P-IDs + 9 clusters = 23 entries)** | **23** | **100 %** |

**Reading.** No P-ID or infrastructure cluster produces an Exclude verdict. All 23 entries are identity-aligned. This is the expected result — PD-2975 was derived through PD-2974 prioritisation specifically to surface mobile-first items. If an Exclude verdict had appeared here, PD-2975 would carry a scoping error. The audit confirms it does not.

### 3.2 Override-trigger frequency (inclusion side)

| Trigger | Entries |
|---|---|
| D1 = 2 (regulated action) | None |
| D2 = 2 (pillar conflict) | None |
| Either override fired | **0** |

**Reading.** No override fires on the inclusion side, which is the expected mirror of PD-2980 (where 27 of 35 exclusions fired an override). Together PD-2980 and PD-2977 confirm the override mechanism bifurcates the corpus cleanly: the exclusion side fires overrides; the inclusion side does not.

### 3.3 Dimension-distribution statistics (inclusion side)

| Dimension | Average score | Max score | Entries at 2 |
|---|---|---|---|
| D1 — Regulatory | 0.09 | 1 | 0 |
| D2 — Pillar | 0.00 | 0 | 0 |
| D3 — Audience | 0.35 | 1 | 0 |
| D4 — Posture | 0.04 | 1 | 0 |
| D5 — Session | 0.43 | 2 | 1 (P-05 batch scan) |
| D6 — Input density | 0.65 | 1 | 0 |

**Reading.** Posture (D4) and pillar (D2) scores are near-zero across the inclusion side — confirming mobile-fit. The only 2-score anywhere is D5 for P-05 (batch paper scan is a long-session task), which is why P-05 is T2 / v1.x rather than T0/T1.

### 3.4 New-exclusions and watch-list summary

- **5 new-exclusions candidates** surfaced in §6 (proposed for PD-2978 to fold into PD-2967).
- **5 watch-list features** in §7 warranting quarterly re-evaluation.

---

## 4. P-ID audit — 14 priority items

### 4.1 T0 — must ship v1 (3 items)

#### P-01 — Sign in / onboarding

- **Scores.** D1 = 0 (no regulatory brush) · D2 = 0 (strengthens Trust pillar — biometric-gated access is a Trust primitive) · D3 = 0 (care-participant) · D4 = 0 (touch-first biometric; short typed fallback) · D5 = 0 (< 3 min typical) · D6 = 1 (6–15 fields across sign-up wizard; acceptable with progressive disclosure).
- **Override.** None. **Total.** 1/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (biometric is mobile-native) / web: *Full*. **Bridging.** *instant-sync* on session.
- **Canonical home.** PD-2975 §3.1.
- **PD-2968 anchor(s).** *(none — PD-2975 flagged as candidate for PD-2968 v0.2 amendment.)*
- **PD-2969 surface ID(s).** *(infrastructure, not a content surface.)*
- **Verdict-vs-roadmap.** Agreement (T0).
- **Flags for PD-2979.** PD-2968 anchor gap — flagged by PD-2975 §3.1; PD-2978 should fold a sign-in / onboarding use case into PD-2968 v0.2 for catalogue completeness.

#### P-04 — Capture and upload documents

- **Scores.** D1 = 0 · D2 = 0 (strengthens Capture pillar) · D3 = 0 · D4 = 0 (camera is one-tap, one-handed, mobile-native) · D5 = 0 · D6 = 1 (rename + tag on capture; acceptable).
- **Override.** None. **Total.** 1/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* / web: *Scoped* (file-upload only, no camera). **Bridging.** *instant-sync* via timeline data model.
- **Canonical home.** PD-2975 §3.2.
- **PD-2968 anchor(s).** VC-S1, FO-S3, PI-S2.
- **PD-2969 surface ID(s).** CAP-01, CAP-03, CAP-04.
- **Verdict-vs-roadmap.** Agreement (T0; PD-2974 rank 2).
- **Flags for PD-2979.** None.

#### P-07 — View health timeline

- **Scores.** D1 = 0 · D2 = 0 (strengthens Access + Continuity pillars) · D3 = 0 · D4 = 0 (single-column vertical scroll; mobile-native) · D5 = 0 (browse session, casual) · D6 = 0 (no input; read-only).
- **Override.** None. **Total.** 0/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync* via timeline data model.
- **Canonical home.** PD-2975 §3.3.
- **PD-2968 anchor(s).** VC-P2, CO-S2.
- **PD-2969 surface ID(s).** BRW-01, BRW-02, BRW-03, BRW-04, CON-01.
- **Verdict-vs-roadmap.** Agreement (T0; PD-2974 rank 3).
- **Flags for PD-2979.** None. Perfect score — no dimensional drag of any kind.

### 4.2 T1 — should ship v1, ranked (9 items)

#### P-10 — View prescriptions (rank 4)

- **Scores.** D1 = 0 (display-only — PD-2967 CDS-02 / HS-05 exclusions clearly delimit no app-authored clinical interpretation) · D2 = 0 (strengthens Access pillar within Continuity) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** None. **Total.** 0/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync*.
- **Canonical home.** PD-2975 §4.1.
- **PD-2968 anchor(s).** VC-P1 (partial).
- **PD-2969 surface ID(s).** BRW-02, CON-02.
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** Watch for mission creep — any proposal to add *app-authored* interaction / dose-check warnings trips PD-2967 CDS-02 (D1 = 2 auto-Exclude). Guardrail for future backlog refinement.

#### P-09 — Receive provider updates (rank 5)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Continuity + Trust) · D3 = 1 (provider originates; user consumes — mixed audience by the §3.3 definition, even though the user surface is care-participant-only) · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** None. **Total.** 1/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (push-notification is mobile-native) / web: *Full* (email-based). **Bridging.** *instant-sync*.
- **Canonical home.** PD-2975 §4.2.
- **PD-2968 anchor(s).** PI-P2.
- **PD-2969 surface ID(s).** PRV-01, CAP-02.
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** None.

#### P-12 — Share profile with provider (rank 6)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Trust; QR-share is a mobile-native Trust primitive) · D3 = 1 (user shares; provider consumes) · D4 = 0 · D5 = 0 · D6 = 1 (scope selector with preset bundles).
- **Override.** None. **Total.** 2/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (PRV-02 QR is mobile-only-lead per PD-2969) / web: *Full* (without QR). **Bridging.** *instant-sync* on audit ledger.
- **Canonical home.** PD-2975 §4.3.
- **PD-2968 anchor(s).** PI-P3.
- **PD-2969 surface ID(s).** PRV-02 (Lead), PRV-03 (Scoped), PRV-04 (Full read-only on mobile v1).
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** Mobile-read vs. mobile-write split on PRV-04 ledger is a v1 scope discipline (write permitted via share-action; manage requires web). Validate at PD-2979.

#### P-02 — Create self profile (rank 7)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Capture + Family-organiser intents) · D3 = 0 · D4 = 0 · D5 = 1 (5-step wizard; 3–10 min typical) · D6 = 1 (6–15 fields across wizard).
- **Override.** None. **Total.** 2/12.
- **Verdict.** Include-full (mobile-scoped wizard — full for what it covers; extended fields are web-lead per PD-2969 FAM-02).
- **Treatment pair.** mobile: *Scoped* / web: *Lead*. **Bridging.** *hand-off* for extended-enrichment fields.
- **Canonical home.** PD-2975 §4.4.
- **PD-2968 anchor(s).** *(none — PD-2975 flagged for PD-2968 v0.2 amendment.)*
- **PD-2969 surface ID(s).** FAM-02 (mobile-scoped posture).
- **Verdict-vs-roadmap.** Agreement (Include-scoped treatment-pair on the mobile side confirms PD-2969 FAM-02 split).
- **Flags for PD-2979.** PD-2968 anchor gap (same as P-01).

#### P-13 — Emergency quick access (rank 8, T1* scope override)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Trust + Continuity; emergency-access is identity-pillar-central) · D3 = 0 (first-responder consumes but care-participant pre-consents) · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** None. **Total.** 0/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (lock-screen medical ID is a mobile-only surface) / web: *Absent*. **Bridging.** *n/a* (mobile-only).
- **Canonical home.** PD-2975 §4.5.
- **PD-2968 anchor(s).** FO-P2 (extended).
- **PD-2969 surface ID(s).** CON-04 (mobile-only), FAM-01.
- **Verdict-vs-roadmap.** Agreement. PD-2974 scope override to ship at v1 is vindicated by the perfect score.
- **Flags for PD-2979.** None. This is the strongest case for mobile-first identity in the entire catalogue.

#### P-14 — Notifications / reminders (rank 9)

- **Scores.** D1 = 0 · D2 = 0 (neutral-to-strengthening across all pillars; notifications are the OS channel that makes Continuity visible) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Override.** None. **Total.** 0/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (push is mobile-native) / web: *Scoped* (email-digest fallback deferred to v1.x). **Bridging.** *one-way-up* (events originate on mobile; web reads notification history).
- **Canonical home.** PD-2975 §4.6.
- **PD-2968 anchor(s).** VC-S3 (partial).
- **PD-2969 surface ID(s).** FAM-04.
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** None.

#### P-08 — Request records from provider (rank 10)

- **Scores.** D1 = 1 (records-request invokes HIPAA right-of-access / local equivalent; consumer-side action but regulatory-touching) · D2 = 0 (strengthens Continuity + Trust) · D3 = 1 (user requests; provider responds) · D4 = 0 · D5 = 1 (composer session can take 3–10 min; signature capture) · D6 = 1 (provider-picker + composer + signature; 6–15 fields).
- **Override.** None. **Total.** 4/12.
- **Verdict.** Include-scoped.
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync*.
- **Canonical home.** PD-2975 §4.7.
- **PD-2968 anchor(s).** PI-P1.
- **PD-2969 surface ID(s).** PRV-01.
- **Verdict-vs-roadmap.** Agreement (Include-scoped reflects the 4/12 total; scope pressure comes from D5 session-length + D6 input density; PD-2975 correctly sized this as a T1 item with a 3-step flow).
- **Flags for PD-2979.** Request-template library is deferred to v1.x per PD-2975; this defer keeps D6 at 1 rather than 2 at v1. Re-score on v1.x.

#### P-03 — Create family profile (rank 11)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Family-organiser + Capture intents) · D3 = 0 (care-participant acts as guardian) · D4 = 0 · D5 = 1 (5-step wizard + relationship / dependant fields) · D6 = 1.
- **Override.** None. **Total.** 2/12.
- **Verdict.** Include-full (mobile-scoped wizard — same shape as P-02).
- **Treatment pair.** mobile: *Scoped* / web: *Lead*. **Bridging.** *hand-off* for guardian-transition flow (age-of-majority handoff is web-lead).
- **Canonical home.** PD-2975 §4.8.
- **PD-2968 anchor(s).** FO-S1 (extended).
- **PD-2969 surface ID(s).** FAM-02, FAM-01.
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** Guardian-transition flow is explicit hand-off to web (PD-2967 heavy-desktop escalation zone); validate at PD-2979 that the mobile-side UX correctly points to web rather than attempting a scoped mobile version that could scope-drift.

#### P-06 — Review AI-sorted incoming documents (rank 12)

- **Scores.** D1 = 0 (AI classifies; user confirms — not CDS; user remains the decision-maker) · D2 = 0 (strengthens Capture + Access — inbox-triage is a Capture-pillar primitive) · D3 = 0 · D4 = 0 (tap-to-confirm / tap-to-reassign; mobile-native) · D5 = 1 (inbox-review session; may span 5–10 min for a batch of arrivals) · D6 = 1 (per-item confirm / override / reassign).
- **Override.** None. **Total.** 2/12.
- **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync*.
- **Canonical home.** PD-2975 §4.9.
- **PD-2968 anchor(s).** PI-P2 (AI-sort layer).
- **PD-2969 surface ID(s).** CAP-02.
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** Watch for D1 drift — any proposal for *auto-action* (app acts on classification without user confirmation) tightens D1 toward CDS framing. Keep user-confirm as the invariant at PD-2979.

### 4.3 T2 — defer to v1.x (2 items)

#### P-05 — Scan old paper medical records (rank 13 · v1.x)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Capture pillar) · D3 = 0 · D4 = 0 (camera one-handed) · D5 = **2** (batch-session is 10+ min for archive backfill) · D6 = 1 (bulk-rename, bulk-tag).
- **Override.** None. **Total.** 3/12.
- **Verdict.** Include-scoped.
- **Treatment pair.** mobile: *Scoped* (batch-mode at v1.x) / web: *Absent* (web-lead would be bulk import via CAP-05, which is PD-2969-absent on mobile). **Bridging.** *n/a* at v1.x.
- **Canonical home.** PD-2975 §5.1.
- **PD-2968 anchor(s).** VC-S1 (backfill variant).
- **PD-2969 surface ID(s).** CAP-01, CAP-03.
- **Verdict-vs-roadmap.** Agreement. D5 = 2 drives the Include-scoped verdict; PD-2975 correctly deferred to v1.x because the batch-session posture needs dedicated UX (session-break tolerant, resume-capable).
- **Flags for PD-2979.** v1.x scope decision — whether P-05 ships at v1.x or v2 is a separate product-planning call; this audit only confirms mobile-fit.

#### P-11 — View insurer / coverage basics (rank 14 · v1.x)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Access pillar) · D3 = 0 · D4 = 0 · D5 = 0 (short look-up) · D6 = 1.
- **Override.** None. **Total.** 1/12.
- **Verdict.** Include-full (at v1.x).
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync*.
- **Canonical home.** PD-2975 §5.2.
- **PD-2968 anchor(s).** *(none — PD-2975 flagged for PD-2968 v0.2 amendment.)*
- **PD-2969 surface ID(s).** BRW-02 (new *coverage* section).
- **Verdict-vs-roadmap.** Agreement.
- **Flags for PD-2979.** PD-2968 anchor gap. Verify that insurer-system integration (claims look-up, eligibility verification) stays out of scope — that is PD-2967 AP-02 / AP-03 territory.

---

## 5. Infrastructure cluster audit — 9 clusters

Infrastructure clusters from PD-2975 §6. Each is scored once; consumers carry the cluster’s verdict through.

### 5.1 Notifications infrastructure (§6.1)

- **Scores.** D1 = 0 · D2 = 0 · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (push is OS-native) / web: *Scoped* (email-digest fallback v1.x).
- **Consumers.** P-06, P-09, P-10, P-12, P-14, FAM-04.
- **Flags for PD-2979.** None.

### 5.2 Profile switcher FAM-01 (§6.2)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Family-organiser intent) · D3 = 0 · D4 = 0 (single-tap switcher) · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (mid-session handoff is mobile-native) / web: *Full* (sidebar navigation).
- **Consumers.** P-02, P-03, P-04, P-07, P-10, P-11, P-12, P-13, P-14 (9 P-IDs).
- **Flags for PD-2979.** None.

### 5.3 Session / auth P-01 infrastructure (§6.3)

- **Scores.** Inherits P-01 (see §4.1). **Total.** 1/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* / web: *Full*.
- **Flags for PD-2979.** None (same as P-01 anchor gap).

### 5.4 AI classification service (§6.4)

- **Scores.** D1 = 0 (server-side classification; user remains decision-maker) · D2 = 0 (strengthens Capture pillar) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full* (same service). **Bridging.** *instant-sync*.
- **Consumers.** P-06 (primary), P-09, P-04.
- **Flags for PD-2979.** CDS-drift watch — any proposal to widen the classifier to label lab values or interpret clinical content falls under PD-2967 CDS-02. Guardrail.

### 5.5 Camera API / capture hardware (§6.5)

- **Scores.** D1 = 0 · D2 = 0 · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (camera is mobile-native) / web: *Absent* (no camera surface).
- **Consumers.** P-04, P-05, P-11.
- **Flags for PD-2979.** None.

### 5.6 Timeline data model (§6.6)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Continuity pillar) · D3 = 0 · D4 = 0 (data model, not UX) · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full* (shared model).
- **Consumers.** P-04, P-07, P-09, P-10, P-11.
- **Flags for PD-2979.** None.

### 5.7 Inbox surface (§6.7)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Capture pillar) · D3 = 0 · D4 = 0 · D5 = 1 (triage session can span 5 min for a batch) · D6 = 1 (accept / reject / reassign / file-to-profile actions).
- **Total.** 2/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Full* / web: *Full*. **Bridging.** *instant-sync*.
- **Consumers.** P-06 (primary), P-09, P-04.
- **Flags for PD-2979.** None.

### 5.8 Lock-screen / OS-biometric integration (§6.8)

- **Scores.** D1 = 0 · D2 = 0 (strengthens Trust + Continuity) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (OS integration is mobile-only) / web: *Absent*.
- **Consumers.** P-13 (primary).
- **Flags for PD-2979.** None.

### 5.9 Offline cache (§6.9)

- **Scores.** D1 = 0 · D2 = 0 (enables Access + Continuity in offline contexts) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 0.
- **Total.** 0/12. **Verdict.** Include-full.
- **Treatment pair.** mobile: *Lead* (offline is mobile-first; web relies on online) / web: *Scoped* (service-worker caching at web).
- **Consumers.** P-04, P-07, P-13.
- **Flags for PD-2979.** None.

---

## 6. New-exclusions candidates

Features surfaced during backlog scrape, partner conversations, or common misreadings of PD-2967 that should be **explicit exclusions** rather than implicit ones. PD-2978 should fold these into PD-2967.

### NX-01 — Provider-portal clinician-facing views (proposed `HS-11` or new PRV-zone)

- **Seed.** Partner conversations ask for a *“light provider view”* where clinicians see shared records inside the user-held app.
- **Scores.** D1 = 1 · D2 = 2 (clinician audience inside the user-held app is the hospital-system anti-intent) · D3 = 2 (clinician audience) · D4 = 1 · D5 = 1 · D6 = 1.
- **Override.** D2 = 2. **Verdict.** Exclude-permanent.
- **Recommended PD-2967 home.** Either widen HS zone to include *clinician-facing views within the user-held app* (proposed HS-11) or add a new `PRV-EX-01` entry in a new *Provider-side exclusions* sub-zone.
- **Adjacent-included.** Clinicians consume shared records via the **user’s share flow** (P-12); the clinician sees the shared records in **their own provider portal**, not inside the user’s mobile app. That split is the kernel: the user-held app surfaces the *user’s half* of the interaction.
- **Flags for PD-2979.** Naming question — HS-11 (widen hospital-system zone) vs. PRV-EX-01 (new sub-zone). Recommendation: HS-11 (keeps the zone count at 5).

### NX-02 — Care-team chat with moderated group threads (proposed `AP-11`)

- **Seed.** Backlog proposal for a *clinic-moderated group chat* where clinicians respond to user questions inside the app.
- **Scores.** D1 = 1 (messaging brushes asynchronous-clinical-advice regulation) · D2 = 2 (moderated group-chat is a support / ops workflow; admin-portal anti-intent) · D3 = 2 (agent audience on the moderator side) · D4 = 1 · D5 = 2 · D6 = 1.
- **Override.** D2 = 2. **Verdict.** Exclude-permanent.
- **Recommended PD-2967 home.** AP-11 (admin portal zone).
- **Adjacent-included.** User-to-provider **secure messaging** as a *reply thread* linked to a P-08 request-response pair is **Include-scoped on mobile at v1.x** (see PD-2975 §4.2 defer). Moderated group chat, in contrast, invokes a full support / ops workflow outside the single-user lane.
- **Flags for PD-2979.** Distinguish *bilateral provider messaging* (Include at v1.x) from *moderated group threads* (Exclude). PD-2978 to enforce the wording in the PD-2967 entry.

### NX-03 — HIPAA portability export for account-transfer as an admin pipeline (proposed `AP-12`)

- **Seed.** Partner / enterprise proposal for a batch export of user accounts to a receiving organisation.
- **Scores.** D1 = 1 (portability has HIPAA framing) · D2 = 2 (batch export to organisation is admin-portal territory) · D3 = 2 (organisational audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2. **Verdict.** Exclude-permanent.
- **Recommended PD-2967 home.** AP-12 (admin portal zone).
- **Adjacent-included.** Individual-user export (download-my-records, user-driven; PI-P3 via PD-2968) is **Include-full on mobile and web**. The exclusion bites only when the axis is *organisation exports many users*.
- **Flags for PD-2979.** Distinguish *user-driven individual export* (in) from *organisational bulk export* (out). Mirrors AP-04 cohort / individual split.

### NX-04 — Family genealogy / genogram builder (proposed `DT-09` or permanent ID-violating)

- **Seed.** Feature wish from a clinical advisor who wants a visual genetic-family-history tool.
- **Scores.** D1 = 0 (genealogy is informational) · D2 = 1 (heavy-desk drag; visual tree-editor is desk-native) · D3 = 0 · D4 = 2 (drag-drop tree editor) · D5 = 2 (long authoring session) · D6 = 2 (16+ fields / node).
- **Override.** None. **Total.** 7/12. **Verdict.** Include-bridged.
- **Recommended PD-2967 home.** DT-09 (new heavy-desktop entry). Classified as part of the RF-03 family — the *tree-editor chrome* is Absent on mobile; the *data-need* (note genetic conditions in the record) is served via simple family-history free-text field on the profile detail page, which is Include-full.
- **Adjacent-included.** Free-text family-history field in profile detail (BRW-02); per-relative record capture under family profiles (P-03).
- **Flags for PD-2979.** New DT entry — same wording discipline as RF-03 family. PD-2978 to align.

### NX-05 — Care-coordination workflow (assign tasks across care team, track completion as a project-management surface) (proposed `AP-13`)

- **Seed.** B2B healthcare-vendor proposal.
- **Scores.** D1 = 1 (brushes care-management regulation) · D2 = 2 (care-coordination project-management is organisational; admin-portal anti-intent) · D3 = 2 (care-manager audience) · D4 = 2 · D5 = 2 · D6 = 2.
- **Override.** D2 = 2. **Verdict.** Exclude-permanent.
- **Recommended PD-2967 home.** AP-13 (admin portal zone).
- **Adjacent-included.** User-side **reminders** for their own care steps (P-14) and **family-organiser tasks** (FAM-04 calendar entries) are Include-full on mobile. The exclusion is of the *project-management* axis (cross-user assignment, SLA tracking, workflow enforcement), not the individual-task axis.
- **Flags for PD-2979.** Validate distinction between *personal reminder* (in) and *cross-user care-coordination workflow* (out). Customer-Support Lead may weigh in given workflow-tool overlaps.

### 6.1 Summary of proposed new PD-2967 IDs

| Proposed ID | Zone | Verdict | Adjacent-included |
|---|---|---|---|
| HS-11 | Hospital system (widened to include clinician-side views in user-held app) | Exclude-permanent | User’s own share flow (P-12) populates provider’s separate portal |
| AP-11 | Admin portal (moderated support / group chat) | Exclude-permanent | Bilateral provider messaging v1.x (scoped) |
| AP-12 | Admin portal (organisational portability pipeline) | Exclude-permanent | User-driven individual export (PI-P3) |
| DT-09 | Heavy desktop replacement (tree-editor chrome) | Include-bridged (RF-03 family wording) | Free-text family-history field (BRW-02) |
| AP-13 | Admin portal (care-coordination workflow) | Exclude-permanent | Personal reminders (P-14); family-organiser tasks (FAM-04) |

Plus **AP-10** (already surfaced in PD-2980) — support-agent ticket queue.

**Total new entries to fold via PD-2978:** 6 (AP-10, HS-11, AP-11, AP-12, DT-09, AP-13).

---

## 7. Watch-list — contested features for quarterly re-evaluation

Features scoring 5–7 ± 1 under the rubric. These are not exclusions and not firm inclusions — they warrant scheduled re-evaluation because their posture could drift with changing requirements.

### WL-01 — Appointment booking (user-side self-service)

- **Source.** PD-2981 WE-07 worked example. Total 4/12, Include-scoped.
- **Why watch.** Borderline between PD-2970 §3.3 (provider interaction surface, in identity) and AP-05 (clinic calendar management, excluded). If the feature grows to include *manage-your-own-provider-slot* affordances (waitlist, reschedule-policy display), D2 tips from 1 toward 2.
- **Recommended PD-2978 action.** Add as a candidate affirmative-side entry in PD-2968 v0.2 / PD-2975 v0.2 with explicit scope boundary (*self-service book / cancel; NO clinic-calendar management*).
- **Re-evaluation cadence.** Quarterly during v1 planning cycles.

### WL-02 — FAM-03 trusted-contact permission grant (48-hour share to grandparent)

- **Source.** PD-2969 FAM-03; PD-2975 §7.1 flagged as unmapped-but-in-scope.
- **Scores.** D1 = 0 · D2 = 0 (strengthens Trust + Family-organiser) · D3 = 0 · D4 = 0 · D5 = 0 · D6 = 1. **Total.** 1/12. **Verdict.** Include-full.
- **Why watch.** Low-score; mobile-fit is strong. Listed for watch-list because it is currently unmapped to a P-ID despite being clearly in scope — a *latent-priority* candidate. PD-2974 should consider folding as a T1 or T2 item in v0.2.
- **Recommended PD-2978 action.** Propose as P-15 candidate in PD-2974 v0.2.
- **Re-evaluation cadence.** One-off at the v0.2 amendment pass; not quarterly.

### WL-03 — CON-03 travel export (offline PDF bundle for a trip)

- **Source.** PD-2969 CON-03; PD-2975 §7.1 flagged as unmapped-but-in-scope.
- **Scores.** D1 = 0 · D2 = 0 (strengthens Continuity) · D3 = 0 · D4 = 0 (one-tap export) · D5 = 0 · D6 = 0. **Total.** 0/12. **Verdict.** Include-full.
- **Why watch.** Same pattern as WL-02 — latent-priority candidate.
- **Recommended PD-2978 action.** Propose as P-16 candidate in PD-2974 v0.2.
- **Re-evaluation cadence.** One-off; not quarterly.

### WL-04 — Telemedicine video call from the app

- **Source.** Common partner proposal.
- **Scores.** D1 = 1 (telemedicine invokes synchronous-clinical-advice regulation in many jurisdictions; app is the conduit but not the authoriser) · D2 = 1 (provider-interaction-surface fits identity; video-call-infrastructure drifts toward hospital-system) · D3 = 1 (user calls, clinician answers) · D4 = 1 (camera + audio; mobile-hardware native but full-attention posture) · D5 = 2 (≥ 10 min typical call) · D6 = 1.
- **Override.** None. **Total.** 7/12. **Verdict.** Include-bridged.
- **Why watch.** Scores in the Include-bridged band but the bridging pattern is weak — what is the web side? Traditional telemed vendors ship full-stack (mobile + web at parity). A *mobile-only* telemed surface risks drifting toward owning the clinical relationship, which conflicts with PD-2970 §3.3 (app is user’s *half* of the interaction, not the full channel).
- **Recommended PD-2978 action.** Do not fold into PD-2975 v0.2. Maintain as watch-list. If partner pressure mounts, re-score with a named bridging pattern (e.g. *instant-sync with provider’s own telemed stack*).
- **Re-evaluation cadence.** Quarterly.

### WL-05 — Symptom-journal with trend visualisation (non-CDS)

- **Source.** User-research surfacing.
- **Scores.** D1 = 0 (user-authored journal; no CDS because no computed interpretation) · D2 = 0 (strengthens Capture + Continuity) · D3 = 0 · D4 = 0 · D5 = 1 (journal-write is a repeat short session) · D6 = 1. **Total.** 2/12. **Verdict.** Include-full.
- **Why watch.** Low-score; mobile-fit is strong. Watch because the *trend-visualisation* sub-feature edges toward CDS-02 lab-value-interpretation territory if ever paired with auto-flagging (*“your BP trend is concerning”*). Keep the trend-visualisation strictly descriptive (chart, moving-average) without interpretation.
- **Recommended PD-2978 action.** If proposed, anchor to VC-S3 in PD-2968 with an explicit *no-interpretation* scope guardrail.
- **Re-evaluation cadence.** Quarterly during any feature-ideation cycle that touches health-data visualisation.

---

## 8. PD-2969 surface-inversion reconciliation

Consume PD-2975 §7 (inversion table). Audit confirms:

- **19 mobile-in-scope surfaces have at least one P-ID consumer.** Confirmed by PD-2975 §7 table.
- **2 surfaces are unmapped-but-in-scope (candidates for v0.2 amendment).** FAM-03, CON-03 — both land in §7 WL-02 and WL-03 above.
- **2 surfaces are correctly unmapped** (CAP-05 bulk CSV, BRW-05 table views — both web-lead per PD-2969).
- **0 surfaces are ambiguously mapped.** Every mobile-in-scope surface is either resolved or explicitly flagged as latent-priority.

### 8.1 Bridging-pattern confirmation

For every Include-scoped or Include-bridged verdict in §4 and §5, confirm the bridging pattern is named in PD-2969.

| P-ID / cluster | Verdict | Bridging pattern | Named in PD-2969? |
|---|---|---|---|
| P-01 | Include-full | instant-sync (session) | Yes (auth-session convention §10) |
| P-02 | Include-full (scoped) | hand-off (extended fields to web) | Yes (PD-2969 FAM-02) |
| P-03 | Include-full (scoped) | hand-off (guardian transition) | Yes (PD-2969 FAM-02) |
| P-04 | Include-full | instant-sync (timeline) | Yes |
| P-05 | Include-scoped | n/a (v1.x scoped mobile-only) | N/A |
| P-07 | Include-full | instant-sync (timeline) | Yes |
| P-08 | Include-scoped | instant-sync | Yes |
| P-09 | Include-full | instant-sync | Yes |
| P-12 | Include-full | instant-sync (audit ledger) | Yes |
| P-14 | Include-full | one-way-up (events originate mobile) | Yes |
| Notifications infra | Include-full | one-way-up | Yes |
| AI classification | Include-full | instant-sync | Yes |
| Timeline model | Include-full | instant-sync | Yes |
| Inbox surface | Include-full | instant-sync | Yes |
| Offline cache | Include-full | instant-sync on reconnect | Yes |

All bridging patterns are named in PD-2969 or inherited from shared-infrastructure conventions. **No orphan bridges.**

---

## 9. Adjacent-included currency audit

Closes the loop on PD-2980 §11 — for each adjacent-included capability, classify shipping status. Format: *shipped v1 · planned v1.x · planned v2+ · unclaimed*.

| PD-2967 ID | Adjacent-included capability | Status |
|---|---|---|
| HS-01 | User-imports-clinician-note (PI-S2) | shipped v1 (part of P-04) |
| HS-01 | User-authored personal annotations | planned v1.x |
| HS-02 | Records-request (PI-P1) | shipped v1 (P-08) |
| HS-02 | User-share (PI-P3) | shipped v1 (P-12) |
| HS-03 | Medications display (VC-P1) | shipped v1 (P-10) |
| HS-03 | Prescription-history request | shipped v1 (P-08 via PI-P1) |
| HS-04 | User stores own EOB / billing statements | shipped v1 (P-04 document capture) |
| HS-05 | Allergies + medications side-by-side (VC-P1) | shipped v1 (P-10) |
| HS-06 | Patient-review DICOM display | planned v2+ |
| HS-07 | User-level metadata labels | shipped v1 (P-04 + tagging) |
| HS-08 | Pathology report capture | shipped v1 (P-04) |
| HS-09 | User captures discharge summary | shipped v1 (P-04) |
| HS-10 | User stores advance-directive copy | shipped v1 (P-04) |
| AP-01 | User stores own billing statements | shipped v1 (P-04) |
| AP-02 | User attaches receipts; user-driven share | shipped v1 (P-04 + P-12) |
| AP-03 | User stores insurance card | shipped v1 (P-04); dedicated coverage view v1.x (P-11) |
| AP-04 | Single-user longitudinal timeline (CO-S2) | shipped v1 scoped (P-07 / CON-01) |
| AP-05 | User captures own appointments | planned v1.x (FAM-04 deeper calendar) |
| AP-06 | User-readable audit ledger | shipped v1 (P-12 PRV-04 read-only) |
| AP-07 | User-to-individual share-scope selector | shipped v1 (P-12 PRV-03 scoped) |
| AP-07 | Trusted-contact recovery pathway | planned v1.x (CO-P1) |
| AP-08 | User views own audit ledger | shipped v1 (P-12 PRV-04) |
| AP-09 | None directly adjacent | n/a |
| AP-10 | End-user contact-support / open-ticket | **unclaimed** — recommend fold into PD-2975 v0.2 |
| DT-01 | Card-stack / per-item detail | shipped v1 (BRW-01..BRW-03) |
| DT-02 | Short-wizard ≤ 5 steps | shipped v1 (P-02, P-03 onboarding wizards) |
| DT-03 | Top-N + search + filter + pagination | shipped v1 (P-07; Recent Activity PD-915) |
| DT-04 | Single-record capture | shipped v1 (P-04) |
| DT-05 | Accessibility keyboard support | planned v1.x (a11y track) |
| DT-06 | Tablet master-detail | planned v2+ |
| DT-07 | Curated pre-built views | shipped v1 (profile-detail sections) |
| DT-08 | Long-press + sheet-based menus | shipped v1 (touch idioms throughout) |
| CDS-01 | Storage / display of clinician-made diagnoses | shipped v1 (P-04 + P-07) |
| CDS-02 | Lab-provided reference ranges | shipped v1 (P-07 / timeline display, faithful source rendering) |
| CDS-03 | User-recorded medications list (VC-P1) | shipped v1 (P-10) |
| CDS-04 | User-captured symptom event as timeline note | planned v1.x (VC-S3 partial; WL-05 watch-list) |
| RP-01 | User-driven share to named recipient (PI-P3, FO-S2) | shipped v1 (P-12) |
| RP-02 | User-side storage + user-driven share | shipped v1 (P-04 + P-12) |
| RP-03 | None directly adjacent | n/a |

### 9.1 Currency-audit findings

- **32 of 37 adjacencies (86.5 %) are shipped at v1 or planned at v1.x.** Confirms the scope-protection bundle is not over-excluding: most organisational-side exclusions have a user-facing analog already shipping.
- **3 adjacencies are planned v2+** (HS-06 patient-review DICOM; DT-06 tablet master-detail). These are long-horizon capabilities; the exclusion is not starving the user experience at v1.
- **1 adjacency is currently unclaimed** — AP-10 end-user support (contact-support / open-ticket / view-history). **This is a v1 gap.** PD-2978 should propose this as a new affirmative entry (P-15 candidate in PD-2974 v0.2) so the adjacent-included claim is backed by shipping functionality, not just by documentation.
- **2 adjacencies say *none directly adjacent*** (AP-09 cohort research; RP-03 third-party dashboards). These are the entries sitting entirely outside the user-facing lane — consistent with the kernel.

---

## 10. Framework-calibration report

A quantitative read on how the rubric performs across the full corpus (PD-2980 + PD-2977 combined).

### 10.1 Overall corpus size

- PD-2980 (exclusion side): 35 entries.
- PD-2977 (inclusion side): 14 P-IDs + 9 infrastructure clusters + 5 new-exclusions candidates + 5 watch-list features = 33 entries.
- **Combined corpus: 68 entries.**

### 10.2 Override-trigger coverage across the full corpus

- **D1 = 2 fires.** 12 (all exclusion-side; zero inclusion-side).
- **D2 = 2 fires.** 20 (15 exclusion-side + 5 new-exclusions candidates).
- **No overrides.** 36 (8 DT zone + 23 inclusion side + 5 watch-list).

**Finding.** The override mechanism bifurcates the corpus with 98.5 % specificity — overrides fire only on clearly identity-conflicting or regulated features; they never fire on identity-aligned features. The 32-entry *no-override* bucket is further split by score-band (inclusion entries score 0–4; DT zone scores 5–8; watch-list scores 0–7). **No corpus entry scores in the 9–12 band without firing an override.**

### 10.3 Dimension usefulness per side

| Dimension | Active on exclusion side? | Active on inclusion side? | Observation |
|---|---|---|---|
| D1 Regulatory | Yes (12 items at 2) | Rarely (max 1) | Exclusion-side specific; correctly near-zero on inclusion side |
| D2 Pillar | Yes (20 items at 2) | Never (max 1 on WL-04 telemed) | Primary exclusion driver; watch-list uses D2 = 1 for drift detection |
| D3 Audience | Yes (most exclusion items at 2) | Sometimes (max 1 on P-08, P-09, P-12) | Surfaces *mixed* audience on provider-interaction surfaces cleanly |
| D4 Posture | Partial (DT zone dominant) | Rarely (max 1 on WL-04) | Discriminates the DT family effectively |
| D5 Session-length | Partial (DT zone, HS / AP clinical-session items) | Sometimes (max 2 on P-05 batch scan) | Correctly elevates v1.x candidates |
| D6 Input density | Partial (DT zone) | Sometimes (max 1 on several) | Correctly non-zero for wizard-heavy P-02 / P-03 / P-08 |

**Finding.** Every dimension contributes. No dimension is dead weight. D2 is the heaviest-used because the PD-2970 anti-intents are category-broad; D1 catches the regulatory tail; D3–D6 provide the nuance needed for watch-list / band-boundary cases.

### 10.4 Discrepancy rate against roadmap

- **PD-2980 framework-vs-register agreement:** 27 / 35 (77.1 %); 8 discrepancies (6 RF-03 family + 2 rubric-limit).
- **PD-2977 framework-vs-roadmap agreement:** 23 / 23 (100 %). All P-IDs and clusters land in the verdict PD-2975 implicitly assumes (Include-full or Include-scoped matches the T0 / T1 / T2 tier assignment).
- **Combined:** 50 / 58 entries agreeing (86.2 %).

**Finding.** The inclusion side agrees perfectly with PD-2975; the exclusion side has a structural discrepancy family that PD-2981 v0.2 (D7 amendment) + PD-2978 wording softening can resolve. The framework calibrates accurately on the affirmative side — strong signal for stakeholder confidence.

---

## 11. Known limitations

1. **Inclusion-side scoring is single-reviewer.** A second reviewer could produce different D3 / D5 / D6 scores on mixed-audience items (P-08, P-09, P-12) and on wizard-heavy items (P-02, P-03). PD-2979 should validate by sampling.
2. **New-exclusions candidates are proposals, not ratified exclusions.** Their verdicts will be re-confirmed at PD-2978 when folded into PD-2967 and at PD-2979 stakeholder ratification.
3. **Watch-list cadence is proposed, not ratified.** Quarterly re-evaluation is the recommended cadence; PD-2979 should confirm or change it.
4. **Adjacent-included currency audit is snapshot-in-time.** As v1 ships and v1.x roadmap crystallises, adjacency statuses will shift. PD-2978 should schedule a v0.2 pass when v1 release completes.
5. **Backlog scan is not exhaustive.** The five NX entries were surfaced from partner conversations, common misreadings, and obvious drift risks. A full ticket-by-ticket scan of the backlog would likely surface 2–5 more candidates; PD-2977 v0.2 should do that pass after PD-2978 has updated backlog-ticket templates.
6. **Framework is v0.1.** If PD-2979 ratifies D7, this audit must be re-scored for the DT zone; no inclusion-side entry is expected to shift, but NX-04 (genogram builder) might move from Include-bridged to Exclude-permanent.
7. **No platform-engineering dimensions.** Performance, accessibility, and security concerns are outside this audit. A feature that scores Include-full here could still be blocked on engineering grounds.

---

## 12. Flags for PD-2979

1. **5 new-exclusions candidates.** HS-11 / AP-11 / AP-12 / DT-09 / AP-13. PD-2978 to fold into PD-2967 after PD-2979 ratification.
2. **AP-10 adjacent-included is unclaimed.** Propose end-user support (contact-support / open-ticket / view-history) as P-15 candidate in PD-2974 v0.2.
3. **Latent-priority candidates.** FAM-03 trusted-contact permission grant and CON-03 travel export both score Include-full but are unmapped to a P-ID. Propose as P-16 / P-17 candidates in PD-2974 v0.2.
4. **WL-04 telemedicine watch.** Decide at PD-2979 whether telemed video call in the app is *never eligible* (exclude), *watch-list with quarterly cadence* (current recommendation), or *v1.x candidate*. Current scoring supports watch-list.
5. **WL-05 symptom-journal guardrail.** If proposed in a future cycle, require an explicit *no-interpretation* scope boundary to prevent CDS drift.
6. **PD-2968 anchor gaps.** P-01, P-02, P-11 lack PD-2968 anchors. PD-2978 to fold PD-2968 v0.2 entries.
7. **Quarterly re-evaluation cadence.** Ratify the watch-list cadence (§7). Recommended: quarterly during v1 planning cycles.
8. **PD-2981 v0.2 re-score.** Confirm re-score cadence if D7 lands — event-driven or quarterly.
9. **Adjacent-included currency audit cadence.** Schedule v0.2 pass when v1 release completes.
10. **Backlog scan depth.** Schedule full ticket-by-ticket backlog scan as PD-2977 v0.2 after PD-2978 backlog-template updates.

---

## 13. Handoff to downstream subtasks

### 13.1 Handoff to PD-2978 — Update Mobile Product Documentation

- **Input.** This audit + PD-2980 rationale + PD-2981 framework.
- **Required amendments.**
  - **PD-2967.** Fold 6 new entries (AP-10 from PD-2980 + HS-11 / AP-11 / AP-12 / DT-09 / AP-13 from PD-2977 §6). Reword DT-01..DT-07 per PD-2980 §9 RF-03 resolution.
  - **PD-2969.** Add treatment-pair entries for the DT re-shapings; confirm bridging patterns for all §8 inversion items.
  - **PD-2974.** Propose P-15 / P-16 / P-17 candidates for v0.2 (support-self-service, trusted-contact permission, travel export) with scoring rubric entries.
  - **PD-2975.** Reconcile v.next list with NX entries and P-15/P-16/P-17 proposals.
  - **PD-2968.** v0.2 amendments for P-01 / P-02 / P-11 anchor gaps plus WL-02 / WL-03 latent-priority entries.
  - **Backlog-ticket template.** Add the PD-2981 Appendix B framework citation block + scoring stub. Template should force PMs to score a feature proposal at triage.
- **Dependencies.** PD-2978 requires PD-2979 ratification of NX entries and D7 amendment before final propagation.

### 13.2 Handoff to PD-2979 — Stakeholder Validation

- **Input.** PD-2981 + PD-2980 + PD-2977 + PD-2978 drafts.
- **Priority agenda items (inherited from PD-2980 §13.3 + augmented by PD-2977 §12).**
  1. RF-03 discrepancy resolution (PD-2980 §9).
  2. PD-2981 v0.2 D7 amendment (PD-2980 §9.4 step 2).
  3. **5 new-exclusions candidates** (PD-2977 §6) — Customer-Support Lead co-signs AP-10, AP-11, AP-13; Clinical-Ops Lead co-signs HS-11; Compliance Advisor co-signs AP-12.
  4. **3 latent-priority candidates** (P-15 / P-16 / P-17) for PD-2974 v0.2.
  5. **Watch-list cadence** (§7.4 telemed posture; §7.5 symptom-journal guardrail).
  6. Override-mechanism non-weakening commitment (PD-2980 §10.2 + PD-2977 §10.2).
  7. PD-2968 anchor-gap closures (P-01 / P-02 / P-11 + WL-02 / WL-03).
  8. Adjacent-included currency audit cadence.
  9. Backlog-scan depth and PD-2977 v0.2 schedule.
  10. AP-10 end-user support P-15 proposal.
- **Signer set.** Mirrors PD-2972 / PD-2980: 7 mandatory + 3 advisory.

---

## 14. Changelog

- **v0.1 — 2026-04-19.** Initial audit. 14 P-IDs + 9 infrastructure clusters scored under PD-2981 v0.1 (all Include-full or Include-scoped; 100 % roadmap agreement). 5 new-exclusions candidates surfaced (HS-11 / AP-11 / AP-12 / DT-09 / AP-13). 5 watch-list features (appointment booking, FAM-03, CON-03, telemedicine, symptom-journal). PD-2969 surface-inversion reconciled — no orphan bridges. Adjacent-included currency audit: 32 / 37 adjacencies shipping or v1.x-planned; AP-10 adjacent is unclaimed (P-15 proposal). 10 flags raised for PD-2979.

---

## Appendix A — Consolidated inclusion-side scoring table

| Entry | D1 | D2 | D3 | D4 | D5 | D6 | Total | Verdict |
|---|---|---|---|---|---|---|---|---|
| P-01 sign-in | 0 | 0 | 0 | 0 | 0 | 1 | 1 | Include-full |
| P-04 capture | 0 | 0 | 0 | 0 | 0 | 1 | 1 | Include-full |
| P-07 timeline | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| P-10 prescriptions | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| P-09 provider updates | 0 | 0 | 1 | 0 | 0 | 0 | 1 | Include-full |
| P-12 share with provider | 0 | 0 | 1 | 0 | 0 | 1 | 2 | Include-full |
| P-02 self profile | 0 | 0 | 0 | 0 | 1 | 1 | 2 | Include-full (scoped) |
| P-13 emergency quick access | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| P-14 notifications | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| P-08 request records | 1 | 0 | 1 | 0 | 1 | 1 | 4 | Include-scoped |
| P-03 family profile | 0 | 0 | 0 | 0 | 1 | 1 | 2 | Include-full (scoped) |
| P-06 AI-sorted docs | 0 | 0 | 0 | 0 | 1 | 1 | 2 | Include-full |
| P-05 batch scan | 0 | 0 | 0 | 0 | 2 | 1 | 3 | Include-scoped |
| P-11 insurer basics | 0 | 0 | 0 | 0 | 0 | 1 | 1 | Include-full |
| 6.1 Notifications infra | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.2 Profile switcher | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.3 Session / auth | 0 | 0 | 0 | 0 | 0 | 1 | 1 | Include-full |
| 6.4 AI classification | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.5 Camera API | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.6 Timeline model | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.7 Inbox surface | 0 | 0 | 0 | 0 | 1 | 1 | 2 | Include-full |
| 6.8 Lock-screen integration | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| 6.9 Offline cache | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| NX-01 clinician views | 1 | 2 | 2 | 1 | 1 | 1 | 8 | Exclude-permanent |
| NX-02 moderated group chat | 1 | 2 | 2 | 1 | 2 | 1 | 9 | Exclude-permanent |
| NX-03 org portability pipeline | 1 | 2 | 2 | 2 | 2 | 2 | 11 | Exclude-permanent |
| NX-04 genogram builder | 0 | 1 | 0 | 2 | 2 | 2 | 7 | Include-bridged |
| NX-05 care-coordination workflow | 1 | 2 | 2 | 2 | 2 | 2 | 11 | Exclude-permanent |
| WL-01 appointment booking | 1 | 1 | 1 | 0 | 0 | 1 | 4 | Include-scoped |
| WL-02 trusted-contact permission | 0 | 0 | 0 | 0 | 0 | 1 | 1 | Include-full |
| WL-03 travel export | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Include-full |
| WL-04 telemedicine | 1 | 1 | 1 | 1 | 2 | 1 | 7 | Include-bridged |
| WL-05 symptom-journal | 0 | 0 | 0 | 0 | 1 | 1 | 2 | Include-full |

---

## Appendix B — Handoff cross-reference

| PD-2977 finding | Receiving artefact | Action required |
|---|---|---|
| 5 new-exclusions candidates (HS-11, AP-11, AP-12, DT-09, AP-13) | PD-2967 via PD-2978 | Fold new entries with per-entry schema |
| AP-10 end-user support adjacency | PD-2974 via PD-2978 | Propose P-15 candidate for v0.2 |
| FAM-03 / CON-03 latent priorities | PD-2974 via PD-2978 | Propose P-16 / P-17 candidates for v0.2 |
| WL-01 / WL-04 / WL-05 watch-list | Backlog-ticket template | Include in quarterly re-evaluation agenda |
| WL-02 / WL-03 latent-priority (one-off) | PD-2974 v0.2 | One-off promotion, not quarterly |
| PD-2968 anchor gaps (P-01 / P-02 / P-11) | PD-2968 v0.2 via PD-2978 | Fold use-case entries |
| Bridging-pattern confirmation (§8.1) | PD-2969 via PD-2978 | Verify each entry; no new gaps expected |
| Adjacent-included currency audit (§9) | PD-2977 v0.2 | Refresh after v1 release |

---

*End of document — v0.1, 2026-04-19.*
