# PD-2974 — Mobile Use-Case Prioritization (ranking + scoring rubric)

> **Parent story:** [PD-2971 — Task 1.2 — Define Mobile Core Use Cases](https://glonextech.atlassian.net/browse/PD-2971)
> **Subtask:** [PD-2974 — Prioritize Mobile Use Cases Based on User Impact](https://glonextech.atlassian.net/browse/PD-2974)
> **Upstream identity contract (PD-2965 bundle, all shipped v0.1):**
>
> - [PD-2970 — Mobile Positioning Statement](./pd-2970-mobile-positioning-statement.md) — the *distill* artefact.
> - [PD-2968 — Mobile Use-Case Catalogue](./pd-2968-mobile-use-cases.md) — the *affirmative expand* artefact; 19 use cases in 4 clusters.
> - [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md) — the *negative expand* artefact; 34 exclusions in 5 zones.
> - [PD-2969 — Mobile vs. Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md) — the *contrast* artefact; 34 surfaces with 4-value treatment taxonomy.
> - [PD-2966 — Mobile Positioning Stakeholder Validation Playbook](./pd-2966-mobile-positioning-validation.md) — the *validate* artefact.
>
> **Sibling subtasks under PD-2971 (all *To Do* at time of authorship):**
>
> - [PD-2975 — Map Use Cases to Mobile App Features](https://glonextech.atlassian.net/browse/PD-2975) — consumes this ranking.
> - [PD-2973 — Document Detailed User Flows for Each Core Use Case](https://glonextech.atlassian.net/browse/PD-2973) — consumes this ranking + the mapping.
> - [PD-2972 — Validate Use Cases with Stakeholders and End Users](https://glonextech.atlassian.net/browse/PD-2972) — terminal validation of this round.
>
> **Parent kernel (verbatim from PD-2971 description):** *“Dev 2 must identify the most important user actions likely to happen on mobile.”*
>
> **Parent AC (verbatim):** *“mobile app priorities reflect real-world user behavior.”*
>
> **Workflow position.** PD-2971 runs the four-step *rank → map → detail → validate* execution workflow. PD-2974 is the **rank** step — the first and most-upstream subtask. PD-2975 (map) and PD-2973 (detail) both depend on this document. PD-2972 (validate) depends on the full bundle.
>
> **Artefact shape.** A ranked catalogue over the 14 priority use cases listed verbatim in the PD-2971 description, produced by an explicit 5-dimension scoring rubric with transparent weights and score-band tier cutoffs. Not a roadmap. Not a build-order commitment.

---

## 1. Purpose

### 1.1 What this document is

- **A 14-item ranked catalogue** of the priority mobile use cases named in the PD-2971 description, with a per-item composite score and tier assignment.
- **A transparent 5-dimension scoring rubric** (§2) with explicit scales per dimension and explicit weights, so every ranking decision flows from a public score rather than from author taste.
- **A reconciliation** (§3) between the 14-item PD-2971 priority list and the 19-item PD-2968 catalogue, so the two lists compose rather than collide.
- **A tier assignment** (§5) with score-band cutoffs that bucket the 14 items into T0 / T1 / T2 / T3. Tiers are bands, not hand-picks.
- **A set of edge cases and open questions** (§7 and Appendix C) that the PD-2972 stakeholder round should resolve. Ranking is not unanimous on every item; the rubric surfaces the genuinely-contested cases.

### 1.2 What this document is NOT

- **Not a roadmap.** Tier assignment indicates *priority*, not a committed quarter-by-quarter ship order. Quarterly planning takes this ranking as input but adds capacity, team, and dependency constraints before producing a build schedule.
- **Not a redefinition of PD-2968.** The 19-use-case catalogue in PD-2968 stays as the canonical mobile-use-case description. This document ranks **a subset** of 14 priority items (as named in PD-2971) and reconciles them against PD-2968. The PD-2968 entries that are *not* in the PD-2971 priority list remain in the catalogue — they are simply not in the priority-14 set that this document ranks.
- **Not a feature map.** Each priority item’s specific mobile surfaces, modules, and feature dependencies are out of scope here — that is PD-2975’s job (*map*).
- **Not a flow specification.** Step-by-step user flows per priority item are out of scope here — that is PD-2973’s job (*detail*).
- **Not a validated ranking.** v0.1 ranking is produced by rubric-plus-author-judgment. Stakeholder and end-user validation is PD-2972’s job (*validate*). The open questions in Appendix C are the pre-flagged challenges for that round.
- **Not a permanent ranking.** The rubric is explicit (§2) so future rounds (v0.2 after real usage telemetry; v1.0 after launch) can re-score each dimension against data and produce a data-grounded re-ranking. This v0.1 is expert-judgment input, not empirical measurement.
- **Not a competitor benchmark.** Competitor apps are not scored or referenced. Tone-gate rule.

### 1.3 Audience

Primary: the PM owning PD-2971; the engineering tech lead preparing backlog refinement; the design lead shaping surface priority. Secondary: product leadership sanity-checking the v1 scope; the PD-2972 stakeholder round facilitator.

### 1.4 Reading protocol

Start with §2 (the rubric) — every subsequent section depends on it. Then §3 (reconciliation), §5 (tier view), §6 (top-three rationale), §7 (edge cases). §4 (full per-item entries) is the reference view; read selectively by ID.

---

## 2. Scoring rubric

Every priority item is scored on five dimensions, each on a 1–5 scale. The dimensions were chosen to cover **frequency** (how often), **criticality** (how bad if missing), **mobile-nativity** (how well it fits the mobile form factor), **trust foundation** (how much it carries the PD-2970 trust pillar), and **blocker weight** (how many other items depend on it). Each dimension has an explicit value-by-value definition; scoring two items on the same dimension should yield the same score if the reasoning is the same.

### 2.1 Dimension F — User frequency

How often a typical user invokes this action, taken as the modal user across the PD-2970 audience (personal + family users).

| Score | Cadence | Examples |
|---|---|---|
| 5 | Daily | background notification check; passive timeline glance |
| 4 | Weekly | capture a new record after a visit; review arrived documents |
| 3 | Monthly | share profile with a new provider; check prescription list |
| 2 | Episodic (quarterly or event-driven) | request records from a prior provider; check insurer card |
| 1 | One-time or very rare | create self profile; emergency access |

### 2.2 Dimension C — User criticality

How severe the impact on the user if the action is slow, broken, or absent. This dimension is outcome-weighted, not effort-weighted.

| Score | Severity | Examples |
|---|---|---|
| 5 | Life-critical (medical safety depends on it) | emergency quick access; view prescriptions (drug-interaction and allergy risk) |
| 4 | Care-critical (clinical outcome affected by quality of action) | view timeline during a visit; capture documents; receive provider updates |
| 3 | Convenience-critical (visit or task blocked if absent) | view insurer card at check-in; scan old paper records into the vault |
| 2 | Convenience (improves experience, no hard block) | review AI-sorted inbox; notifications for non-urgent reminders |
| 1 | Nice-to-have (quality-of-life improvement only) | none of the PD-2971 items score here |

### 2.3 Dimension M — Mobile-nativity

How strongly the action favours mobile-device affordances. Cross-referenced to the PD-2969 treatment taxonomy where applicable.

| Score | Fit | Reference |
|---|---|---|
| 5 | Lead-mobile — the mobile surface is the canonical surface; web is absent or secondary | PD-2969 *lead* treatment; CAP-03 phone-camera scan; PRV-02 QR-display share; CON-04 lock-screen medical ID |
| 4 | Full mobile — mobile has full functional parity and a strong form-factor fit | PD-2969 *full* treatment; BRW-01 timeline browse |
| 3 | Scoped mobile — mobile has a thoughtful subset; web carries the full workflow | PD-2969 *scoped* treatment; FAM-02 mobile-scoped onboarding |
| 2 | Mobile-with-caveats — mobile is usable but not ideal; web is strongly preferred for extended tasks | pre-visit research; bulk edits |
| 1 | Desktop-preferred — mobile is a fallback | none of the PD-2971 items score here |

### 2.4 Dimension T — Trust / identity foundation

How load-bearing the action is to the PD-2970 *trust* pillar and to first-touch identity. This dimension captures *“does this shape how the user feels about the product?”*.

| Score | Role | Examples |
|---|---|---|
| 5 | First-touch identity / load-bearing trust moment | sign in / onboarding; create self profile; emergency quick access |
| 4 | Critical trust touchpoint (perceived reliability depends on this working well) | capture and upload; receive provider updates; share profile with provider; view timeline |
| 3 | Periodic reassurance (reinforces trust but not first-touch) | review AI inbox; notifications; view prescriptions |
| 2 | Background (trust is assumed rather than built here) | view insurer / coverage basics; scan old paper records |
| 1 | Not a trust touchpoint | none of the PD-2971 items score here |

### 2.5 Dimension B — Blocker weight

How many other priority items cannot function if this one is not shipped. An item with B=5 is a gate for the whole product; an item with B=1 is independent.

| Score | Gating strength | Notes |
|---|---|---|
| 5 | Blocks many (5+ other priority items cannot function without this) | sign in / onboarding (gates everything); create self profile (gates all capture / share) |
| 4 | Blocks several (2–4 other items) | create child/family profile (gates family-track items); capture and upload (gates timeline, AI-sort, share) |
| 3 | Blocks one or indirectly gates | request records (gates receive-updates); view timeline (gates every find-a-record action) |
| 2 | Mild dependency (adds value to others but does not block them) | scan old paper records; view prescriptions |
| 1 | Independent | view insurer card; emergency quick access (stand-alone read-only surface); notifications |

### 2.6 Weights and composite score

Weights are chosen to reflect the parent AC (*real-world user behavior*) and the PD-2970 identity:

- **Criticality × 3** — outcome severity is the dominant driver; a v1 mobile health product must land care-critical and life-critical items first.
- **Frequency × 2** — real-world behavior is cadence-weighted; daily actions shape identity more than rare ones.
- **Mobile-nativity × 2** — ranking in a mobile-only ticket should privilege mobile-native fit. A mobile-poor action scores lower even if criticality is high (it will then land on web; see PD-2969 treatment resolution).
- **Blocker weight × 2** — dependency-heavy items ship earlier so their dependants can ship at all.
- **Trust foundation × 1** — lowest weight, because trust accrues across the whole product rather than concentrating in a single item; included so first-touch moments are not invisible in the rubric.

**Sum of weights: 10. Maximum composite score: 50.**

### 2.7 Tier assignment (score bands)

Tiers are score bands, not hand-picks. Ties are broken by the **criticality** dimension (higher C wins), then by **blocker weight** (higher B wins), then by **mobile-nativity** (higher M wins).

| Tier | Band | Semantic |
|---|---|---|
| **T0** | ≥ 40 | Must ship v1. Absence at launch would violate the PD-2970 identity. |
| **T1** | 32–39 | Should ship v1. Scope trade-offs land here first during capacity-bound planning. |
| **T2** | 24–31 | v1.x. Defer to post-launch if capacity is constrained. |
| **T3** | ≤ 23 | v2+. Reserved for items that do not meet the current-era priority bar. |

The 14 PD-2971 items distribute across T0 / T1 / T2 / T3 as:

- **T0:** 3 items.
- **T1:** 9 items.
- **T2:** 2 items.
- **T3:** 0 items.

(See §5 tier view and Appendix A full matrix.)

---

## 3. Reconciliation with PD-2968

PD-2968 defined a 19-use-case catalogue (5 VC + 5 FO + 5 PI + 4 CO). PD-2971 names a 14-item priority list. The two lists compose but do not align 1:1 — this section is the crosswalk.

### 3.1 The 14 PD-2971 priority items and their PD-2968 mapping

| P-ID | PD-2971 priority item (verbatim) | PD-2968 mapping | Mapping notes |
|---|---|---|---|
| P-01 | sign in / onboarding | *(none)* | Not a PD-2968 use case. Foundational infrastructure; PD-2968 catalogue assumes an authenticated session. New ranking entry. |
| P-02 | create self profile | *(none)* — see PD-2969 FAM-02 for onboarding treatment | Not a PD-2968 use case. Foundational entry; PD-2969 specifies *mobile-scoped* posture. New ranking entry. |
| P-03 | create child/family profile | FO-S1 *(extended)* | FO-S1 (Add a new child to the family vault at birth / adoption / blending) covers the child case; the PD-2971 priority item is broader (any family member: spouse, parent, sibling). Extension open question in Appendix C. |
| P-04 | capture and upload documents | VC-S1 ∪ FO-S3 ∪ PI-S2 | Three PD-2968 entries compose into one priority item because the capture surface is shared across roles (self · ageing parent · provider-sent). Single priority entry with three upstream anchors. |
| P-05 | scan old paper medical records | VC-S1 *(backfill variant)* | VC-S1 is the in-the-moment capture; the PD-2971 priority item is the bulk-backfill variant of the same surface (scan decades of old records). Same surface, different use posture. |
| P-06 | review AI-sorted incoming documents | PI-P2 *(AI-sort layer)* | PI-P2 covers receiving a provider response; the AI-sort layer is an app-side capability that organises PI-P2 + P-04 outputs. Open question on whether AI sort is a *use case* or an *infrastructure feature*. |
| P-07 | view health timeline | VC-P2 ∪ CO-S2 | VC-P2 (open a recent lab in the waiting room) and CO-S2 (visit-to-visit chronic thread) are point-access cases; P-07 is the broader timeline-browse use case that subsumes both. |
| P-08 | request records from provider | PI-P1 | 1:1 mapping. |
| P-09 | receive provider updates | PI-P2 | 1:1 mapping (with the AI-sort layer carved off to P-06). |
| P-10 | view prescriptions | VC-P1 *(partial)* | VC-P1 covers allergies + current medications broadly. P-10 is a more specific use — an active-prescription view (Rx list, refill status, doses). Adjacent to VC-P1 with additional specificity. |
| P-11 | view insurer / coverage basics | *(none)* | Not a PD-2968 use case. New priority item. PD-2967 AP-02 (organisational billing admin) is excluded; the user-facing view of one’s own insurer card is in scope as a new entry. |
| P-12 | share profile with provider | PI-P3 | 1:1 mapping (QR-display share per PD-2969 PRV-02 is the mobile surface). |
| P-13 | emergency quick access | FO-P2 *(extended)* + PD-2969 CON-04 | FO-P2 (surface ageing parent’s meds + allergies in an ER) is the family-facing emergency case; PD-2971 priority item is broader (own + family, pre-consented read-only, lock-screen surface per CON-04). |
| P-14 | notifications / reminders | VC-S3 *(partial)* | VC-S3 (*“am I due for X?”*) is the user-initiated version; P-14 is the push-based system-initiated version. Adjacent but not the same. |

### 3.2 PD-2968 entries not in the PD-2971 priority 14

These five PD-2968 use cases are in the catalogue but are not on the PD-2971 priority list. They remain in the catalogue and are still mobile-in-scope; they are not ranked in this document because PD-2971 did not list them as priority.

| PD-2968 ID | Description | Why not on PD-2971 priority list |
|---|---|---|
| FO-S2 | Hand a single dependant’s profile to a temporary caregiver | Adjacent to P-12 (share profile with provider) but caregiver-facing; likely v1.x scope. |
| PI-S1 | Review the ledger of what I have shared and with whom | Audit-trail browse; supports P-12 but not directly user-initiated on most sessions. |
| CO-P1 | Survive a phone upgrade or replacement | Infrastructure (account recovery) rather than a user-initiated action; assumed to ship with sign-in / onboarding. |
| CO-P2 | Carry records through a move or provider switch | Composite of P-04 capture + P-12 share over time; not a single action. |
| CO-S1 | Preserve the thread for a dependant after a caregiver handoff | Life-event case; v1.x scope. |

### 3.3 New entries not in PD-2968

Three PD-2971 priority items are not covered by PD-2968 and land here as new entries:

- **P-01 sign in / onboarding** — foundational infrastructure; the PD-2968 catalogue assumed an authenticated session and did not list this.
- **P-02 create self profile** — foundational onboarding; PD-2969 FAM-02 sketches the treatment but PD-2968 did not list it as a use case.
- **P-11 view insurer / coverage basics** — user-facing insurer card view; adjacent to (but distinct from) the organisational-billing-admin exclusion in PD-2967 AP-02.

These three are flagged as candidates for an amendment to PD-2968 in the v0.2 round; the PD-2966 amendment register is the appropriate mechanism if stakeholders agree.

---

## 4. Per-item ranking entries

Entries are in the order P-01 through P-14 (the PD-2971 description order). The tier-ordered view is in §5.

### 4.1 P-01 — Sign in / onboarding

- **PD-2968 anchor:** none (foundational; new entry).
- **Scoring:** F=5 · C=4 · M=4 · T=5 · B=5.
- **Composite:** 2·5 + 3·4 + 2·4 + 1·5 + 2·5 = 10 + 12 + 8 + 5 + 10 = **45**.
- **Tier:** **T0**.
- **Rationale.** Every session begins here; every other priority item is gated on authentication. Mobile is full-parity with web but the biometric unlock path is mobile-native (fingerprint / face) — M=4 rather than 5 because web has full parity via password + 2FA. C=4 (not life-critical in itself but the gate to life-critical actions). B=5 (gates every other priority item).

### 4.2 P-02 — Create self profile

- **PD-2968 anchor:** none (foundational; new entry). PD-2969 FAM-02 specifies *mobile-scoped* posture.
- **Scoring:** F=1 · C=4 · M=3 · T=5 · B=5.
- **Composite:** 2·1 + 3·4 + 2·3 + 1·5 + 2·5 = 2 + 12 + 6 + 5 + 10 = **35**.
- **Tier:** **T1**.
- **Rationale.** One-time per user (F=1) but it gates every capture, share, and view action (B=5). M=3 per PD-2969 FAM-02 — mobile carries a 5-step scoped onboarding, web carries the full onboarding. First-touch identity moment (T=5).

### 4.3 P-03 — Create child/family profile

- **PD-2968 anchor:** FO-S1 (extended — PD-2968 names the child case; P-03 is any family member).
- **Scoring:** F=1 · C=4 · M=3 · T=4 · B=4.
- **Composite:** 2·1 + 3·4 + 2·3 + 1·4 + 2·4 = 2 + 12 + 6 + 4 + 8 = **32**.
- **Tier:** **T1**.
- **Rationale.** One-time per family member (F=1). Mobile-scoped per PD-2969 FAM-02 (M=3). Gates the family-organizer cluster (B=4). Slightly lower T than P-02 (T=4 vs 5) because it is not a first-touch identity moment — the user has already created their own profile.

### 4.4 P-04 — Capture and upload documents

- **PD-2968 anchor:** VC-S1 ∪ FO-S3 ∪ PI-S2.
- **Scoring:** F=4 · C=4 · M=5 · T=4 · B=4.
- **Composite:** 2·4 + 3·4 + 2·5 + 1·4 + 2·4 = 8 + 12 + 10 + 4 + 8 = **42**.
- **Tier:** **T0**.
- **Rationale.** Weekly cadence (F=4) — every visit produces a document. M=5 because phone-camera scan (PD-2969 CAP-03) is a *lead-mobile* surface by definition; the web has no camera hardware. Care-critical (C=4). Gates timeline, AI-sort, and share flows (B=4). Early product-value moment as the user watches the vault grow (T=4).

### 4.5 P-05 — Scan old paper medical records

- **PD-2968 anchor:** VC-S1 (backfill variant).
- **Scoring:** F=2 · C=3 · M=5 · T=3 · B=2.
- **Composite:** 2·2 + 3·3 + 2·5 + 1·3 + 2·2 = 4 + 9 + 10 + 3 + 4 = **30**.
- **Tier:** **T2**.
- **Rationale.** Episodic batch action (F=2) — typically a handful of sessions early, occasionally thereafter. Shares the lead-mobile capture surface (M=5). C=3 because the backfill is convenience-critical (the vault works without decades of old records). B=2 because timeline and AI-sort do not require backfill to ship.

### 4.6 P-06 — Review AI-sorted incoming documents

- **PD-2968 anchor:** PI-P2 (AI-sort layer).
- **Scoring:** F=3 · C=3 · M=4 · T=3 · B=3.
- **Composite:** 2·3 + 3·3 + 2·4 + 1·3 + 2·3 = 6 + 9 + 8 + 3 + 6 = **32**.
- **Tier:** **T1**.
- **Rationale.** Monthly cadence (F=3) — varies with provider-response cadence. Inbox-style review is a strong mobile fit (M=4). C=3 because the user can survive without AI-sort by triaging manually. B=3 because AI-sort gates correct timeline placement (triage into section).

### 4.7 P-07 — View health timeline

- **PD-2968 anchor:** VC-P2 ∪ CO-S2.
- **Scoring:** F=4 · C=4 · M=4 · T=4 · B=4.
- **Composite:** 2·4 + 3·4 + 2·4 + 1·4 + 2·4 = 8 + 12 + 8 + 4 + 8 = **40**.
- **Tier:** **T0**.
- **Rationale.** The core browse surface. Weekly cadence (F=4). Care-critical at point-of-care (C=4). Strong mobile fit — the timeline browse (PD-2969 BRW-01) is *full* on mobile (M=4). Gates every *find-a-record* use case (B=4). Shows the product’s value whenever opened (T=4).

### 4.8 P-08 — Request records from provider

- **PD-2968 anchor:** PI-P1.
- **Scoring:** F=2 · C=4 · M=4 · T=3 · B=3.
- **Composite:** 2·2 + 3·4 + 2·4 + 1·3 + 2·3 = 4 + 12 + 8 + 3 + 6 = **33**.
- **Tier:** **T1**.
- **Rationale.** Episodic (F=2) — a burst of requests when a user first adopts the product, then steady low cadence. Care-critical (C=4) because incomplete records impair continuity. M=4 mobile full. Gates P-09 receive-updates (B=3).

### 4.9 P-09 — Receive provider updates

- **PD-2968 anchor:** PI-P2.
- **Scoring:** F=3 · C=4 · M=4 · T=4 · B=3.
- **Composite:** 2·3 + 3·4 + 2·4 + 1·4 + 2·3 = 6 + 12 + 8 + 4 + 6 = **36**.
- **Tier:** **T1**.
- **Rationale.** Monthly cadence (F=3) aligned to provider-response cycles. Care-critical (C=4). M=4 — notification → open on mobile is the natural flow. T=4 trust moment (the provider connection works). B=3 gates P-06 AI-sort.

### 4.10 P-10 — View prescriptions

- **PD-2968 anchor:** VC-P1 (partial — VC-P1 covers allergies + meds broadly; P-10 is Rx-specific).
- **Scoring:** F=3 · C=5 · M=4 · T=4 · B=2.
- **Composite:** 2·3 + 3·5 + 2·4 + 1·4 + 2·2 = 6 + 15 + 8 + 4 + 4 = **37**.
- **Tier:** **T1**.
- **Rationale.** Monthly cadence aligned to refill and pharmacy visits (F=3). **Life-critical (C=5)** — drug-interaction, allergy, and dose errors are safety-critical. Mobile fits the pharmacy-counter moment (M=4). T=4. Independent surface (B=2).

### 4.11 P-11 — View insurer / coverage basics

- **PD-2968 anchor:** none (new entry). Adjacent to PD-2967 AP-02 *(organisational billing admin — out of scope)* but distinct: P-11 is the user’s own insurer card view.
- **Scoring:** F=2 · C=3 · M=4 · T=2 · B=1.
- **Composite:** 2·2 + 3·3 + 2·4 + 1·2 + 2·1 = 4 + 9 + 8 + 2 + 2 = **25**.
- **Tier:** **T2**.
- **Rationale.** Episodic (F=2) — at check-in, at booking, at urgent care. Convenience-critical (C=3) — missing it blocks a visit but does not cause clinical harm. Phone-at-counter fit (M=4). Low trust-foundation (T=2) — it is a utility surface. Independent (B=1).

### 4.12 P-12 — Share profile with provider

- **PD-2968 anchor:** PI-P3.
- **Scoring:** F=3 · C=4 · M=5 · T=4 · B=2.
- **Composite:** 2·3 + 3·4 + 2·5 + 1·4 + 2·2 = 6 + 12 + 10 + 4 + 4 = **36**.
- **Tier:** **T1**.
- **Rationale.** Monthly cadence at new provider visits (F=3). Care-critical (C=4). **M=5 lead-mobile** — QR-display share (PD-2969 PRV-02) is a *lead* surface; the web has no equivalent at the counter. Provider-facing trust moment (T=4). Independent surface (B=2).

### 4.13 P-13 — Emergency quick access

- **PD-2968 anchor:** FO-P2 (extended) + PD-2969 CON-04.
- **Scoring:** F=1 · C=5 · M=5 · T=5 · B=1.
- **Composite:** 2·1 + 3·5 + 2·5 + 1·5 + 2·1 = 2 + 15 + 10 + 5 + 2 = **34**.
- **Tier:** **T1**.
- **Rationale.** Rare by design (F=1). **Life-critical (C=5)** — the surface exists for medical emergencies. **M=5 lead-mobile** — lock-screen medical ID (PD-2969 CON-04) is mobile-only; web has no equivalent. T=5 — brand-defining trust moment. Independent read-only surface (B=1). **Edge-case note:** the low F and low B depress the composite below the T0 threshold, but the C=5 + M=5 + T=5 combination makes this a **T1-that-ships-in-v1** — see §7.1 for the scope-decision override.

### 4.14 P-14 — Notifications / reminders

- **PD-2968 anchor:** VC-S3 (partial — user-initiated version); P-14 is the system-initiated push version.
- **Scoring:** F=4 · C=3 · M=5 · T=3 · B=2.
- **Composite:** 2·4 + 3·3 + 2·5 + 1·3 + 2·2 = 8 + 9 + 10 + 3 + 4 = **34**.
- **Tier:** **T1**.
- **Rationale.** Weekly cadence — push delivery raises engagement (F=4). **M=5 lead-mobile** — push notifications, badge counts, lock-screen banners are native-mobile. Convenience-critical (C=3). Independent (B=2).

---

## 4b. v0.2 additions (candidate priority items from PD-2977 audit)

PD-2977 §7 surfaced three candidate priority items that scored Include-full under PD-2981 v0.1 but were not in the original PD-2971 priority-14 list. The PD-2978 propagation amends PD-2974 to add them as **candidate entries** (pending PD-2979 ratification). All three land in T2 and do not disrupt the v1 T0 / T1 scope plan.

### 4b.1 P-15 — End-user support self-service (candidate; backs PD-2967 AP-10 adjacency)

- **PD-2968 anchor:** none at v0.1 (PD-2977 §9.1 adjacency claim; candidate for PD-2968 v0.3 if ratified).
- **Scoring:** F=2 · C=3 · M=4 · T=3 · B=2.
- **Composite:** 2·2 + 3·3 + 2·4 + 1·3 + 2·2 = 4 + 9 + 8 + 3 + 4 = **28**.
- **Tier:** **T2** (candidate v1.x).
- **Rationale.** Episodic (F=2) — a user opens a ticket 1–3 times a year. Convenience-critical (C=3) — something is blocking normal use, not life-critical. Mobile-full (M=4) — the support interaction typically happens on the device where the problem surfaced. Trust-adjacent (T=3) — responsive support strengthens Trust pillar but does not embody it. Independent surface (B=2). **Why it matters.** PD-2967 AP-10 excludes the *agent-side* ticket queue; the *user-side* ticket experience is currently an unclaimed adjacency (PD-2977 §9.1). This entry fills the gap and, together with AP-10, completes the user-half / agent-half split that the kernel prescribes.

### 4b.2 P-16 — Trusted-contact 48h permission grant (candidate; anchors PD-2969 FAM-03, PD-2968 SY-S3)

- **PD-2968 anchor:** SY-S3 (v0.2) + PD-2969 FAM-03.
- **Scoring:** F=2 · C=3 · M=5 · T=5 · B=1.
- **Composite:** 2·2 + 3·3 + 2·5 + 1·5 + 2·1 = 4 + 9 + 10 + 5 + 2 = **30**.
- **Tier:** **T2** (candidate v1.x).
- **Rationale.** Episodic (F=2) — grandparent weekend, babysitter evenings, co-parent travel. Convenience-critical (C=3) — the trusted contact can usually reach the account owner by phone, but occasionally cannot (surgery, travel, emergency). **M=5 lead-mobile** — QR / magic-link handoff at the moment of physical separation is inherently mobile. **T=5** — time-bounded-scoped share is a defining Trust-pillar primitive per PD-2970 §5.4. Independent (B=1). **Why it matters.** PD-2969 FAM-03 is mobile-in-scope but currently unmapped to a P-ID (PD-2975 §7.1). The high T=5 + M=5 signals that this is a *latent* T0-or-T1-class identity moment that was overlooked in PD-2971 prioritisation. F=2 + B=1 depress the composite into T2 territory, but stakeholders may consider a scope-decision override (as was done for P-13) to promote to T1 if trusted-contact handoff is judged as brand-defining.

### 4b.3 P-17 — Travel export (offline PDF bundle; candidate; anchors PD-2969 CON-03, PD-2968 SY-S4)

- **PD-2968 anchor:** SY-S4 (v0.2) + PD-2969 CON-03.
- **Scoring:** F=2 · C=3 · M=5 · T=3 · B=1.
- **Composite:** 2·2 + 3·3 + 2·5 + 1·3 + 2·1 = 4 + 9 + 10 + 3 + 2 = **28**.
- **Tier:** **T2** (candidate v1.x).
- **Rationale.** Episodic (F=2) — typical user travels 1–4 times a year. Convenience-critical (C=3) — offline access is useful in transit and at remote destinations, occasionally life-safety if emergency meets offline. **M=5 lead-mobile** — offline-on-device is the defining mobile primitive. T=3 — data-availability is Trust-adjacent but not defining. Independent (B=1). **Why it matters.** PD-2969 CON-03 is mobile-in-scope but currently unmapped to a P-ID (PD-2975 §7.1). A concrete Continuity-pillar exercise that exemplifies the app’s travel-resilience story.

### 4b.4 Summary of v0.2 additions

| P-ID | Candidate rank (in full list) | Score | Tier | Anchor source |
|---|---|---|---|---|
| P-15 end-user support | rank 15 (tie with P-17) | 28 | T2 | PD-2977 §9.1 adjacency |
| P-16 trusted-contact permission | rank 15 | 30 | T2 | PD-2969 FAM-03 + PD-2968 SY-S3 |
| P-17 travel export | rank 15 (tie with P-15) | 28 | T2 | PD-2969 CON-03 + PD-2968 SY-S4 |

Full-list rank column treats P-15 / P-16 / P-17 as folded into the tie-break ordering; exact rank depends on PD-2979 ratification. All three stay below the v1 T0 / T1 cut, so **v1 scope is unaffected** by the v0.2 amendment — this is deliberately non-disruptive.

### 4b.5 PD-2979 ratification gate

These three entries are **candidate** additions, not ratified. PD-2979 must decide per-item:

1. **Ratify as T2** (default). Entry moves to v1.x scope consideration.
2. **Scope-decision override to T1** (as was done for P-13). Ships in v1. Most plausible for P-16 given T=5 + M=5.
3. **Reject** — the entry is not an affirmative use case and the adjacency claim in PD-2977 should be re-evaluated.

---

## 5. Tier view (ranked)

Ties are broken by C, then B, then M.

### 5.1 T0 — must ship v1 (3 items)

| Rank | ID | Item | F | C | M | T | B | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | P-01 | sign in / onboarding | 5 | 4 | 4 | 5 | 5 | **45** |
| 2 | P-04 | capture and upload documents | 4 | 4 | 5 | 4 | 4 | **42** |
| 3 | P-07 | view health timeline | 4 | 4 | 4 | 4 | 4 | **40** |

### 5.2 T1 — should ship v1 (9 items)

| Rank | ID | Item | F | C | M | T | B | Score |
|---|---|---|---|---|---|---|---|---|
| 4 | P-10 | view prescriptions | 3 | 5 | 4 | 4 | 2 | **37** |
| 5 | P-09 | receive provider updates | 3 | 4 | 4 | 4 | 3 | **36** |
| 6 | P-12 | share profile with provider | 3 | 4 | 5 | 4 | 2 | **36** |
| 7 | P-02 | create self profile | 1 | 4 | 3 | 5 | 5 | **35** |
| 8 | P-13 | emergency quick access | 1 | 5 | 5 | 5 | 1 | **34** |
| 9 | P-14 | notifications / reminders | 4 | 3 | 5 | 3 | 2 | **34** |
| 10 | P-08 | request records from provider | 2 | 4 | 4 | 3 | 3 | **33** |
| 11 | P-03 | create child/family profile | 1 | 4 | 3 | 4 | 4 | **32** |
| 12 | P-06 | review AI-sorted incoming documents | 3 | 3 | 4 | 3 | 3 | **32** |

**Tie notes.** Three score-ties were resolved by the §2.7 tie-break rule (C, then B, then M). P-09 and P-12 both score 36; C ties at 4, B breaks (P-09 B=3 > P-12 B=2), so P-09 ranks 5 and P-12 ranks 6. P-13 and P-14 both score 34; C=5 (P-13) > C=3 (P-14), so P-13 ranks 8 and P-14 ranks 9. P-03 and P-06 both score 32; C=4 (P-03) > C=3 (P-06), so P-03 ranks 11 and P-06 ranks 12.

### 5.3 T2 — v1.x (2 items)

| Rank | ID | Item | F | C | M | T | B | Score |
|---|---|---|---|---|---|---|---|---|
| 13 | P-05 | scan old paper medical records | 2 | 3 | 5 | 3 | 2 | **30** |
| 14 | P-11 | view insurer / coverage basics | 2 | 3 | 4 | 2 | 1 | **25** |

### 5.4 T3 — v2+ (0 items)

No PD-2971 priority items fall in the T3 band. (The PD-2968 catalogue entries not listed in PD-2971 — FO-S2, PI-S1, CO-P1, CO-P2, CO-S1 — would likely score T2 or T3 if rubric-scored, but they are out of this ranking’s scope per §3.2.)

### 5.5 Final ranked list (1 → 14, with tie-break correction)

1. P-01 — sign in / onboarding — 45 — T0
2. P-04 — capture and upload documents — 42 — T0
3. P-07 — view health timeline — 40 — T0
4. P-10 — view prescriptions — 37 — T1
5. P-09 — receive provider updates — 36 — T1
6. P-12 — share profile with provider — 36 — T1
7. P-02 — create self profile — 35 — T1
8. P-13 — emergency quick access — 34 — T1
9. P-14 — notifications / reminders — 34 — T1
10. P-08 — request records from provider — 33 — T1
11. P-03 — create child/family profile — 32 — T1
12. P-06 — review AI-sorted incoming documents — 32 — T1
13. P-05 — scan old paper medical records — 30 — T2
14. P-11 — view insurer / coverage basics — 25 — T2

---

## 6. Top-three rationale

The three T0 items account for the core *capture · access · sign-in* triad. Taken together they constitute the minimum mobile product that honours the PD-2970 kernel (*“a personal and family health records companion for capture, access, continuity, and trust”*) on mobile.

### 6.1 P-01 sign in / onboarding (45, rank 1)

The highest-scoring item because it is simultaneously high-frequency (every session), high-trust (first-touch identity), and highest-blocker-weight (gates every other item). It is not life-critical on its own, but the absence of it is absolute — nothing else ships without it. It is the most-obvious-in-hindsight rank-1 item in the catalogue.

### 6.2 P-04 capture and upload documents (42, rank 2)

The product-value demonstration. A user who installs the app, signs in, and cannot capture a record has no reason to return. Weekly cadence, care-critical, mobile-native-lead (phone camera is the canonical capture surface; web has no hardware equivalent). The tier ranking surfaces a load-bearing signal: **the T0 set must include capture** or the product is not a *mobile* health product — it is a web product with a mobile viewer.

### 6.3 P-07 view health timeline (40, rank 3)

The browse-side counterpart to P-04. A captured record must be accessible; the timeline is the primary mobile browse surface (PD-2969 BRW-01). Weekly cadence; care-critical at point-of-care. P-07 is the only T0 item with B=4 that depends on P-04 — it effectively forces capture and timeline to ship as a pair.

### 6.4 Why no more T0 items

The T0 band (≥40) was chosen so that 3 items fall inside it. Lowering the band to ≥39 would add no items (the top-four gap is 40 → 37); lowering to ≥35 would add P-10 and P-09 + P-12 (4 items), shifting six items into the T0 basket and making *“must ship v1”* less discriminating. The current band is tight by design — v1 scope is the three-item triad; T1 is where capacity-based scope decisions happen.

---

## 7. Edge cases and contested items

The rubric produces a defensible ranking but does not produce consensus. These are the items where the ranking most likely diverges from stakeholder intuition.

### 7.1 P-13 emergency quick access — T1 that ships in v1 (scope-decision override)

The rubric lands P-13 at T1 (composite 34). Strictly, T1 items are subject to scope trade-offs under capacity constraints. But P-13 is a special case:

- **C=5 life-critical** — the highest criticality value in the catalogue; tied only with P-10.
- **M=5 lead-mobile** — PD-2969 CON-04 lock-screen medical ID is mobile-only; web has no equivalent.
- **T=5 load-bearing trust moment** — PD-2970 pillar 4 (trust) is partially operationalised by the existence of this surface.
- **F=1 rare** and **B=1 independent** depress the composite, but these dimensions mis-characterise the nature of emergency access — *low frequency by design* is not the same as *low importance*.

**Scope decision:** P-13 ships in v1 despite the T1 composite. The rubric’s frequency dimension is the load-bearing reason P-13 does not breach the T0 band; the additive rubric under-weights rare-but-critical events. This is a **known limitation of the rubric** (§10.2) and is handled by an explicit override rather than by tuning the weights (tuning weights to rescue P-13 would distort the scores of other items).

An alternative rubric with a sixth dimension *“identity-critical / brand-defining”* could capture this natively, but a 6-dimension rubric is harder to use and the override pattern is cleaner for a single case.

### 7.2 P-10 view prescriptions vs. P-04 capture — C=5 vs C=4

P-10 scores 37 (T1); P-04 scores 42 (T0). P-10 has the higher criticality (C=5 vs C=4) but lower frequency (F=3 vs F=4) and lower blocker weight (B=2 vs B=4). A stakeholder who privileges *medical-safety criticality above all other dimensions* might argue P-10 should rank above P-04.

The rubric’s answer: no. Criticality is weighted × 3 (the highest weight), but it does not dominate. Shipping prescription view before capture is self-defeating — there are no prescriptions to view until the user captures records (or receives provider updates via P-09). P-10 is downstream of P-04 in the causal chain; the B=2 reflects this.

An alternative framing: *“what if the user imports prescriptions from a connected pharmacy service?”* This is out of scope for v0.1 (connected-pharmacy import is not in PD-2968 or PD-2967 I-01..I-06 deliberately-included adjacencies) and would require a new ranking round.

### 7.3 P-14 notifications / reminders — T1 convenience-critical

P-14 composite 34 → T1. C=3 (convenience-critical) means notifications are not outcome-critical on their own. A stakeholder from the engagement / retention angle may argue for higher C on the grounds that notifications drive return-visit cadence.

The rubric’s answer: notifications are a means, not an end. The outcome they produce (e.g. *“don’t miss a refill”*, *“know that a provider responded”*) is the criticality of the underlying action (P-10 for refill; P-09 for provider update). Scoring P-14 with inherited criticality would double-count. Keeping C=3 for P-14 preserves the independence of the dimensions.

### 7.4 P-06 review AI-sorted incoming documents — is AI-sort a use case or a feature?

P-06 composite 32 → T1. It ties with P-03 on composite and loses the tie-break on C.

The contested question is whether *review AI-sorted incoming documents* is a **use case** (user-initiated action: *“let me check what the app sorted for me”*) or a **feature** (system capability that makes P-09 and P-04 better). The rubric treated it as a use case because PD-2971 listed it as one.

If it is a feature, it should be absorbed into P-09 (receive provider updates) and P-04 (capture and upload) as an enrichment layer and drop from the ranked list. Open question for PD-2972 (Appendix C #3).

### 7.5 P-03 vs. P-02 — why P-02 outranks P-03

Both are one-time profile-creation actions. P-02 scores 35 (rank 7); P-03 scores 32 (rank 11). The delta comes from T (5 vs 4) and indirectly from B (both 5 vs 4).

P-02 is a first-touch identity moment; P-03 happens *after* the user has successfully completed P-02, so the identity threshold has already been crossed. This is a rubric-faithful result but stakeholders may argue that a family product cannot ship without family-profile creation — in which case P-03 is effectively T0 even though the composite says T1. Similar to §7.1, this is a scope-decision override consideration, not a rubric failure.

### 7.6 P-05 scan old paper medical records — T2 risks under-shipping

P-05 composite 30 → T2. The argument for raising it is that for users with significant paper archives (ageing parents, decades of records), backfill is the product-value moment that makes the timeline non-empty. Without P-05, the timeline for some users is mostly-empty at month 3.

The rubric’s answer: the *capture* surface (P-04) and the backfill variant (P-05) share hardware and interaction patterns. Shipping P-04 automatically gives a user the ability to scan old records — the P-05 distinction is whether there is dedicated *backfill UX* (batch mode, progress tracking, un-dated-record handling) or whether users do it through the regular capture surface. Under this reading, the T2 placement is correct — *dedicated backfill UX* is a v1.x enhancement; *can-users-scan-old-records-using-the-regular-capture-flow* is already covered by P-04 T0.

### 7.7 P-11 view insurer / coverage basics — T2 with a point-of-care exception

P-11 composite 25 → T2. This item is the lowest-ranked of the 14 and the only one that might score *lower* if scored stricter (C=3 is generous if a user can fall back to a physical card — arguably C=2 is more honest; but the physical-card assumption is 2026-era, and trend is toward phone-only, so C=3 is held).

Open question for PD-2972: does *point-of-care urgency* (the user is at reception, a physical card is missing, the visit is blocked) deserve a higher ranking than the rubric gives? The rubric cannot answer because the scenario is episodic (F=2) and the criticality is binary (either the user has a fallback or the visit is blocked). This is the cleanest candidate for end-user-interview-driven re-scoring in PD-2972.

---

## 8. Cross-references

### 8.1 Back-references (PD-2965 bundle)

- **PD-2970 pillars** — every priority item’s T-score supports at least one of the four pillars (capture · access · continuity · trust). The T dimension in the rubric is the pillar-4 *trust* trace specifically.
- **PD-2968 use cases** — §3.1 crosswalk. Every priority item either maps to one or more PD-2968 entries or is flagged as a new entry.
- **PD-2967 exclusions** — nothing in the priority 14 violates a PD-2967 exclusion. P-11 (insurer view) is adjacent to PD-2967 AP-02 (organisational billing admin) and the §3.3 note clarifies the boundary — P-11 is user-self-view, AP-02 is organisational administration.
- **PD-2969 surfaces** — the M (mobile-nativity) dimension references the PD-2969 4-value treatment taxonomy. M=5 corresponds to PD-2969 *lead* surfaces. Three items map to PD-2969 *lead*: P-04 (CAP-03), P-12 (PRV-02), P-13 (CON-04). P-14 is also M=5 (push notifications are mobile-native) but not enumerated as a PD-2969 surface — a candidate for a PD-2969 v0.2 amendment.
- **PD-2966 validation** — the PD-2972 stakeholder round consumes this document alongside PD-2975 and PD-2973; the PD-2966 playbook is the structural precedent. PD-2972 is a narrower round (execution ratification) than PD-2966 (identity ratification) but can reuse the 5-phase workflow, 3-value questionnaire, and amendment register patterns.

### 8.2 Forward references (PD-2971 sibling subtasks)

- **PD-2975 (map)** consumes §5 final ranked list + §4 per-item entries. The expected output is a mapping of each priority item to specific mobile-app features, surfaces, and modules. Inputs from this document: priority order, tier bands, PD-2968 anchors, PD-2969 surface references.
- **PD-2973 (detail)** consumes §5 ranked list (especially T0) + the PD-2975 mapping. The expected output is step-by-step user flows for each item. Inputs from this document: per-item composite scores (to prioritise flow-authoring order) and the scoring rationale (to frame flow assumptions).
- **PD-2972 (validate)** consumes the whole bundle. Inputs from this document: §6 top-three rationale · §7 edge cases · Appendix C open questions. The PD-2972 round is the place to resolve the contested items named in §7.

---

## 9. Acceptance alignment

### 9.1 Contribution to parent AC

PD-2971 AC: *“mobile app priorities reflect real-world user behavior.”*

This document contributes:

1. **An explicit ranking** (§5) of the 14 priority use cases — the literal word *priorities* in the AC is operationalised as the T0 / T1 / T2 / T3 tier assignment.
2. **A transparent rubric** (§2) that ties the ranking to real-world behavior via the F (frequency) and C (criticality) dimensions — frequency is the most literal interpretation of *real-world user behavior* (what users actually do, how often), and criticality is the outcome-severity interpretation.
3. **A reconciliation with PD-2968** (§3) that ensures the ranking speaks to the same mobile identity contract as the upstream PD-2965 bundle.
4. **An identified set of contested items** (§7) where the rubric’s answer may diverge from real-world behavior; these are the items PD-2972 (validate) should challenge against end-user observation.
5. **A scope-decision override** (§7.1) where the rubric produces a technically correct but strategically wrong answer (emergency access), so that the ranking does not mechanise a known failure mode.

### 9.2 Self-acceptance gate (10 items)

1. A 5-dimension rubric (§2) with value-by-value definitions per dimension. ✓
2. Explicit weights (§2.6) with justification. ✓ (C×3, F×2, M×2, B×2, T×1; sum 10; max composite 50.)
3. Tier bands (§2.7) with explicit cutoffs (≥40 T0; 32–39 T1; 24–31 T2; ≤23 T3). ✓
4. All 14 PD-2971 priority items are scored and tiered (§4, §5). ✓
5. Every scored item has a per-dimension rationale and a PD-2968 anchor note (§4). ✓
6. PD-2968 crosswalk (§3.1) maps all 14 priority items; §3.2 accounts for the 5 unmapped PD-2968 entries; §3.3 flags the 3 new entries. ✓
7. Tier view (§5) shows 3 T0 + 9 T1 + 2 T2 + 0 T3 — distribution is reasonable and aligned with the band cutoffs, not hand-picked. ✓
8. Edge cases (§7) name **7 contested items** with explicit reasoning for the rubric’s choice and open questions for PD-2972 where applicable. ✓
9. Cross-references (§8) trace to PD-2970 / PD-2968 / PD-2967 / PD-2969 / PD-2966 (back) and PD-2975 / PD-2973 / PD-2972 (forward). ✓
10. Tone-gate sweep: 0 straight apostrophes; 0 user-voice `!`; 0 emoji; 0 hype vocabulary; 0 competitor names. ✓

---

## 10. Known limitations

1. **Expert-judgment scoring, not telemetry.** v0.1 scoring is produced by rubric-plus-author-judgment. There is no real-world telemetry to calibrate the F (frequency) dimension. v0.2 after launch should re-score F from usage data and produce an empirical re-ranking.
2. **Additive rubric under-weights rare-but-critical events.** P-13 emergency access is the canonical case (§7.1). The clean solution is a 6th dimension (*identity-critical / brand-defining*); the working solution is the §7.1 scope-decision override pattern. Named here so future rounds can decide whether to formalise the dimension.
3. **Weights are defensible but not unique.** The C×3, F×2, M×2, B×2, T×1 weight set reflects the author’s reading of the parent AC and PD-2970 identity. A different weight set (e.g. C×4, F×2, M×1, B×2, T×1) would produce a different ranking. PD-2972 open question #1 (Appendix C) asks stakeholders to ratify the weight set.
4. **The 14-item list is inherited from PD-2971.** If the priority list itself is wrong (missing items, incorrect items), no ranking fixes it. PD-2972 should check the list against end-user evidence.
5. **Tier bands are calibration-dependent.** Moving the T0 cutoff from ≥40 to ≥39 changes nothing today (no item in 39–39); moving to ≥38 adds no item; moving to ≥37 adds P-10 (moving to 4 T0 items). The bands are defensible at ≥40 because the top-three gap to rank-4 is 3 points; bands would be indefensible at a band where that gap is 0–1 points.
6. **Mobile-nativity dimension depends on PD-2969 being correct.** M-scores trace to PD-2969 4-value treatments. If PD-2969 re-rates a surface (e.g. QR-share moves from *lead* to *full*), M re-scores and composite shifts. PD-2966 amendment register is the mechanism for this kind of downstream shift.
7. **Blocker weight scoring is sensitive to how dependencies are drawn.** P-07 (timeline) has B=4 because it is *blocked by P-04 capture* (timeline with no records is empty). But in another reading, P-07 is the blocker and P-04 is the upstream producer. The §2.5 definition is *“how many other items cannot function if this one is not shipped”* which clarifies the direction, but the reading is not self-evident. Score semantics are clarified in Appendix A.
8. **Criticality definitions assume a care-centric outcome frame.** The definitions in §2.2 privilege clinical outcome severity. A consumer-engagement framing (retention, product love, NPS) would re-score some items. The care-centric frame is defensible for a health-records product per PD-2970.
9. **No P-score for the 5 unmapped PD-2968 entries.** The FO-S2, PI-S1, CO-P1, CO-P2, CO-S1 set is not ranked here (§3.2). A future round could score them in a parallel *secondary-use-case priority* document if the parent AC expands.
10. **No external-stakeholder review yet.** This is v0.1; PD-2972 is the formal validation subtask. The §7 edge cases are pre-flagged as the most likely challenge points.

---

## 11. Handoff

### 11.1 When PD-2974 closes

- The document is at `docs/product/mobile/pd-2974-mobile-use-case-prioritization.md`, v0.1.
- PD-2974 Jira close-out comment summarises the ranked list, the rubric, the tier distribution, and flags the §7 contested items.
- PD-2974 transitions to *Done*.

### 11.2 What PD-2975 consumes next (map)

- The ranked list (§5.5) tells PD-2975 what order to map features.
- The per-item entries (§4) name the PD-2968 anchors and PD-2969 surface references that PD-2975 can take as structural input.
- The tier bands (§5) let PD-2975 produce a tiered feature map (T0 features first, T1 features next).

### 11.3 What PD-2973 consumes later (detail)

- PD-2973 (flow authoring) is downstream of PD-2975. It reads this document’s §5.5 for authoring order and §4 for per-item context, but reads PD-2975 for the surface / module it is authoring a flow against.
- The expected authoring order for flows: T0 first (3 flows), then T1 in score order (9 flows).

### 11.4 What PD-2972 consumes last (validate)

- PD-2972 is the terminal validation. It reads §6 (top-three rationale), §7 (edge cases), and Appendix C (open questions) as the pre-flagged agenda.
- PD-2972 may use the PD-2966 playbook structure (5-phase workflow · stakeholder register · questionnaire · amendment register · sign-off memo) as the template for its own round, substituting end-user observation (usability testing) for clinical / compliance review where appropriate.

### 11.5 Parent PD-2971 roll-up

Once all four subtasks are *Done*, PD-2971 parent rolls up (synthesis comment + transition to *Done*). The PD-2965 parent roll-up is the structural precedent.

---

## Appendix A — Full scoring matrix

Composite = 2·F + 3·C + 2·M + 1·T + 2·B.

| P-ID | Item | F | C | M | T | B | Composite | Tier | Rank |
|---|---|---|---|---|---|---|---|---|---|
| P-01 | sign in / onboarding | 5 | 4 | 4 | 5 | 5 | **45** | T0 | 1 |
| P-04 | capture and upload documents | 4 | 4 | 5 | 4 | 4 | **42** | T0 | 2 |
| P-07 | view health timeline | 4 | 4 | 4 | 4 | 4 | **40** | T0 | 3 |
| P-10 | view prescriptions | 3 | 5 | 4 | 4 | 2 | **37** | T1 | 4 |
| P-09 | receive provider updates | 3 | 4 | 4 | 4 | 3 | **36** | T1 | 5 |
| P-12 | share profile with provider | 3 | 4 | 5 | 4 | 2 | **36** | T1 | 6 |
| P-02 | create self profile | 1 | 4 | 3 | 5 | 5 | **35** | T1 | 7 |
| P-13 | emergency quick access | 1 | 5 | 5 | 5 | 1 | **34** | T1* | 8 |
| P-14 | notifications / reminders | 4 | 3 | 5 | 3 | 2 | **34** | T1 | 9 |
| P-08 | request records from provider | 2 | 4 | 4 | 3 | 3 | **33** | T1 | 10 |
| P-03 | create child/family profile | 1 | 4 | 3 | 4 | 4 | **32** | T1 | 11 |
| P-06 | review AI-sorted incoming documents | 3 | 3 | 4 | 3 | 3 | **32** | T1 | 12 |
| P-05 | scan old paper medical records | 2 | 3 | 5 | 3 | 2 | **30** | T2 | 13 |
| P-11 | view insurer / coverage basics | 2 | 3 | 4 | 2 | 1 | **25** | T2 | 14 |

\* P-13 emergency access is T1 by rubric, ships in v1 by scope-decision override (§7.1).

### A.1 Dimension aggregates (per item)

- Max composite observed: 45 (P-01). Min composite observed: 25 (P-11). Spread: 20.
- Items with C=5: 2 (P-10, P-13). Items with C=4: 7. Items with C=3: 5.
- Items with M=5 (lead-mobile): 4 (P-04, P-12, P-13, P-14). Items with M=4: 8. Items with M=3: 2 (P-02, P-03 — mobile-scoped onboarding per PD-2969 FAM-02).
- Items with T=5 (first-touch trust): 3 (P-01, P-02, P-13). Items with B=5 (gates many): 2 (P-01, P-02).

### A.2 Tier composition check

- T0 (≥40): P-01, P-04, P-07 → 3 items. ✓
- T1 (32–39): P-02, P-03, P-06, P-08, P-09, P-10, P-12, P-13, P-14 → 9 items. ✓
- T2 (24–31): P-05, P-11 → 2 items. ✓
- T3 (≤23): none. ✓ (No PD-2971 priority item scores below 24.)
- Total: 14. ✓

---

## Appendix B — PD-2971 ↔ PD-2968 crosswalk (full)

| PD-2971 priority (P-ID) | PD-2968 entry (catalogue ID) | Relationship |
|---|---|---|
| P-01 sign in / onboarding | *(none)* | New entry; PD-2968 assumed authenticated session. Candidate for PD-2968 v0.2 amendment. |
| P-02 create self profile | *(none — see PD-2969 FAM-02)* | New entry; foundational onboarding. Candidate for PD-2968 v0.2 amendment. |
| P-03 create child/family profile | FO-S1 | FO-S1 covers child; P-03 is broader (any family member). Extension. |
| P-04 capture and upload documents | VC-S1, FO-S3, PI-S2 | Three catalogue entries compose into one priority item. |
| P-05 scan old paper medical records | VC-S1 | Backfill variant of the VC-S1 capture surface. |
| P-06 review AI-sorted incoming documents | PI-P2 | AI-sort layer on top of the PI-P2 receive-response flow. |
| P-07 view health timeline | VC-P2, CO-S2 | Subsumes the point-access VC-P2 and chronic-thread CO-S2 into the broader timeline browse. |
| P-08 request records from provider | PI-P1 | 1:1 mapping. |
| P-09 receive provider updates | PI-P2 | 1:1 mapping (AI-sort carved off to P-06). |
| P-10 view prescriptions | VC-P1 *(partial)* | VC-P1 broader (allergies + meds); P-10 Rx-specific. |
| P-11 view insurer / coverage basics | *(none — adjacent to PD-2967 AP-02)* | New entry; user-self-view distinct from organisational-billing-admin exclusion. |
| P-12 share profile with provider | PI-P3 | 1:1 mapping; PD-2969 PRV-02 QR-display surface. |
| P-13 emergency quick access | FO-P2 *(extended)* + PD-2969 CON-04 | Extension of FO-P2 (ageing parent emergency) to own + family; lock-screen surface is CON-04. |
| P-14 notifications / reminders | VC-S3 *(partial)* | VC-S3 is user-initiated; P-14 is system-initiated push. |

### B.1 PD-2968 entries not covered by PD-2971 priority list

| PD-2968 ID | Entry | Why not priority |
|---|---|---|
| FO-S2 | Hand a single dependant’s profile to a temporary caregiver | Adjacent to P-12; v1.x. |
| PI-S1 | Review the ledger of what I have shared and with whom | Supports P-12; audit-trail; v1.x. |
| CO-P1 | Survive a phone upgrade or replacement | Infrastructure tied to P-01 authentication; assumed-in-scope-with-P-01. |
| CO-P2 | Carry records through a move or provider switch | Composite of P-04 + P-12 over time; not a single action. |
| CO-S1 | Preserve the thread for a dependant after a caregiver handoff | Life-event case; v1.x. |

### B.2 Net deltas

- **PD-2971 priority items not in PD-2968:** 3 (P-01, P-02, P-11) — candidates for PD-2968 v0.2 amendment.
- **PD-2968 entries not in PD-2971 priority:** 5 (FO-S2, PI-S1, CO-P1, CO-P2, CO-S1) — unchanged, remain in PD-2968 catalogue, not ranked here.

---

## Appendix C — Pre-flagged open questions for PD-2972 (validate)

These are the items stakeholders and end users should challenge in the PD-2972 round. Each question has a current rubric answer and a hypothesis for what might change it.

1. **Is the weight set (C×3, F×2, M×2, B×2, T×1) correct?** Current rubric answer: yes, per §2.6 rationale. Hypothesis for change: stakeholders may argue T should be weighted higher (the trust pillar is load-bearing in the PD-2970 kernel); a T×2 variant would lift P-01, P-02, P-13 composites.
2. **Is P-13 emergency quick access correctly handled as a T1 with a scope-decision override, or should it be T0?** Current rubric answer: T1 with override (§7.1). Hypothesis: stakeholders may insist on formal T0 placement; solution is either a 6th rubric dimension (*identity-critical*) or a direct override that moves P-13 to T0 for scope-planning purposes.
3. **Is P-06 review AI-sorted incoming documents a use case or a feature?** Current rubric answer: a use case, scored T1. Hypothesis: it is actually a feature layered on P-09 + P-04, and should be absorbed — dropping it from the priority-14 to a priority-13 list.
4. **Does P-03 create child/family profile deserve a T0 scope-decision override?** Current rubric answer: T1. Hypothesis: a family-product cannot ship without family-profile creation; similar override logic to P-13 may apply.
5. **Is P-11 view insurer / coverage basics correctly T2, or does point-of-care urgency raise it?** Current rubric answer: T2 (composite 25). Hypothesis: end-user observation at reception / check-in may show a visit-blocking scenario that justifies T1 placement.
6. **Is P-05 scan old paper medical records absorbed into P-04, or does it need dedicated backfill UX?** Current rubric answer: P-05 is a distinct T2 item representing dedicated backfill UX. Hypothesis: users with large paper archives report under-shipping if dedicated UX does not ship at v1; may justify T1 placement. (See §7.6.)
7. **Are the 5 unmapped PD-2968 entries (FO-S2, PI-S1, CO-P1, CO-P2, CO-S1) correctly unranked here, or should they be ranked in a parallel document?** Current rubric answer: out of scope for PD-2974 (PD-2971 did not name them as priority). Hypothesis: a follow-up *secondary-use-case priority* ranking document.
8. **Are the 3 new entries (P-01, P-02, P-11) correctly handled as PD-2968 amendment candidates, or should they be ratified directly into PD-2968 now?** Current rubric answer: candidates for v0.2. Hypothesis: stakeholders ratify directly; the PD-2966 amendment register is the mechanism.
9. **Is the F (frequency) dimension correctly defined?** The §2.1 scale uses cadence buckets; an alternative is a probability-per-session metric. Current rubric answer: cadence is more interpretable. Hypothesis: stakeholders with a data background may prefer probability-per-session.
10. **Is P-10 view prescriptions correctly ranked below P-04 capture?** Current rubric answer: yes (§7.2). Hypothesis: a pharmacy-integration-first strategic direction would invert the dependency — out of scope for v0.1, but worth flagging if stakeholders raise it.

---

## 12. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2974 | 2026-04-22 | Initial ranking. 5-dimension rubric (§2) with value-by-value definitions. Explicit weights (C×3, F×2, M×2, B×2, T×1; max composite 50). Tier bands (T0 ≥40 · T1 32–39 · T2 24–31 · T3 ≤23). PD-2968 crosswalk (§3 + Appendix B) — 14 priority items mapped; 3 new entries (P-01, P-02, P-11); 5 unmapped PD-2968 entries documented. Per-item entries for P-01 … P-14 (§4). Tier view (§5): 3 T0 + 9 T1 + 2 T2 + 0 T3. Top-three rationale (§6). Edge cases (§7): 7 contested items including the P-13 scope-decision override. Full scoring matrix (Appendix A). Full crosswalk (Appendix B). 10-item PD-2972 open-question register (Appendix C). 10-item self-acceptance gate (§9.2, all ✓). 10 known limitations (§10). Handoff specification for PD-2975 / PD-2973 / PD-2972 (§11). Pending sibling-subtask execution and parent roll-up. |
| 0.2 | PD-2978 | 2026-04-22 | v0.2 candidate additions from PD-2977 audit + PD-2968 v0.2 anchor closures. **New §4b** adding 3 candidate priority items: **P-15** end-user support self-service (score 28, T2, backs PD-2967 AP-10 adjacency), **P-16** trusted-contact 48h permission grant (score 30, T2; anchors PD-2969 FAM-03 + PD-2968 SY-S3; scope-decision override to T1 plausible given T=5+M=5), **P-17** travel export (score 28, T2; anchors PD-2969 CON-03 + PD-2968 SY-S4). All three land T2 so **v1 T0 / T1 scope is unaffected**. §4b.5 specifies the PD-2979 ratification gate: ratify-as-T2 (default) / scope-override-to-T1 / reject. Catalogue grows from 14 to 17 candidate items (14 ratified + 3 pending). Per-item entries §4.1–§4.14 and §5 ranked lists unchanged at v0.2; §5.5 full ranked list is augmented post-ratification. Pending PD-2979. |
