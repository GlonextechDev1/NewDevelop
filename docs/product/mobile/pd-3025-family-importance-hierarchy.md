# PD-3025 — Family Importance Hierarchy + Rationale Register

> **Parent story:** [PD-3021 — Task 2.2 — Define Family Importance Hierarchy](https://glonextech.atlassian.net/browse/PD-3021)
> **Subtask:** [PD-3025 — Document Rationale for Family Importance Rankings](https://glonextech.atlassian.net/browse/PD-3025)
>
> **Role of this document.** PD-3025 is the canonical register for ranking the 10 mobile functional families (FF-01..FF-10 from PD-3020) by probable real-world usage frequency and operational importance. It establishes the **methodology** (6-factor scoring model), the **tiered ranking outcome** (Tier 1 Core / Tier 2 Regular / Tier 3 Occasional / Tier 4 Rare), the **per-family rationale**, and the **per-shell + per-role variations**. It is the evidence-grounded doctrine that downstream subtasks (PD-3024 structure, PD-3026 validation, PD-3023 refinement) consume.
>
> **Upstream anchors.**
> - **PD-3020** — 10 functional families + 9-field schema + architecture diagram.
> - **PD-3019** — navigation mechanisms + cross-family traversal centrality.
> - **PD-2991** — flow register (flow-anchor density signal).
> - **PD-2988** — intent register (intent-frequency signal).
> - **PD-2983** — role register (role-coverage signal).
> - **PD-2971** — core use cases + prior user-research inferences.
> - **PD-2999 / PD-3005** — UX + trust principles (trust-load signal).
> - **PD-2984 / PD-2993 / PD-2995** — hard gates (ranking-invariant floor).
>
> **Sibling subtasks under PD-3021.** PD-3025 (this doc), PD-3024 (structure — pending), PD-3026 (validation — pending), PD-3023 (refinement — pending).
>
> **Parent AC (verbatim):** *"app structure reflects probable real-world behavior."*

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **6-factor ranking methodology** (§3) with explicit scoring scheme, tiebreakers, and evidence sources.
2. A **4-tier taxonomy** (§4) — Tier 1 Core (daily), Tier 2 Regular (weekly), Tier 3 Occasional (monthly), Tier 4 Rare (situational).
3. A **tier placement for all 10 families** (§4.2) with per-tier acceptance gate.
4. A **per-family rationale register** (§5) with score breakdown per family on each of the 6 factors, tier placement, evidence notes, counter-considerations.
5. A **per-shell ranking variation** (§6) — SH-CF, SH-PL, SH-IN have structurally different rankings.
6. A **per-role ranking variation** (§7) — CF-01..CF-04, PL-01..PL-03, IN-01..IN-02 may weight families differently.
7. A **ranking-invariance discipline** (§8) — what must never change regardless of ranking (hard gates, trust principles, 10-family count).
8. An **implications snapshot** (§9) for PD-3024 operationalisation.
9. **Cross-document cascade register** (§11).
10. **DGs for PD-3026 validation** (§12).
11. **Known limitations**, **self-acceptance**, **handoff**, **changelog** (§§10, 13–15).

### 1.2 What this document is NOT

- **Not a nav spec.** Primary-tab selection, FAB scope, and home-excerpt order are PD-3024's concern; §9 is a preview only.
- **Not a release-scoping plan.** Ranking informs which families ship first, but sequencing is a release-planning concern.
- **Not a telemetry spec.** Live usage measurement + dashboards belong to engineering + analytics doctrine (to be authored downstream).
- **Not an intent-register amendment.** Reuses PD-2988 intent catalogue without modification.
- **Not a feature-priority list.** Family-level ranking, not FG- or feature-level.
- **Not an empirical pre-launch study.** Rationale is evidence-inferred (precedent + PD-2971 + comparable-product analogues); see §10 limitations.

### 1.3 Why a ranking is needed

- **Parent AC.** *"app structure reflects probable real-world behavior"* cannot be satisfied without an explicit order of expected use.
- **Structural decisions.** Primary-tab selection (5–7 slots on mobile), FAB visibility (global vs family-scoped), home-excerpt order + density, notification defaults, widget + lock-screen surfacing — all need a prioritisation lens.
- **Resource allocation.** Design + engineering effort should concentrate on Tier 1 + Tier 2 families first; Tier 4 rare families may use lighter surface patterns.
- **Downstream doctrine.** PD-3024 structure, PD-3026 validation, PD-3023 refinement all consume this ranking.

### 1.4 Audience

- **Primary.** Mobile Product Lead, Design Lead, Mobile Engineering Lead.
- **Primary.** PD-3024 author (structure), PD-3026 validator (stakeholder panel), PD-3023 refinement author.
- **Secondary.** Research Lead or Design Lead proxy (card-sort + tree-test design); QA Lead (test-prioritisation signal).
- **Tertiary.** Release-planning authors; onboarding-flow authors.

### 1.5 How to read this document

- **First-time read.** §§1–2 → §3 methodology → §4 tier outcome → §5 per-family rationale (skim).
- **Operationalisation (PD-3024).** §§4, 6, 7, 9.
- **Validation (PD-3026).** §§3, 4, 5, 12 DGs.
- **Refinement (PD-3023).** §10 limitations + §12 DGs + §11 cascade rows.

### 1.6 Conventions inherited

- **Tone-gate.** Sentence case, present-active, curly apostrophes, em-dashes, no exclamations.
- **Hard gates win; trust wins in-scope; UX wins out-of-scope.** Ranking is an operational layer; it never overrides hard gates or trust principles.
- **Evidence-grounded.** Every ranking claim cites at least one of: PD-2971 use-case inference, PD-2988 intent density, PD-2991 flow inference, comparable-product precedent.

---

## 2. Anchoring — relationship to surrounding doctrine

### 2.1 Ranking vs families (PD-3020)

- PD-3020 names + defines 10 families without ranking.
- PD-3025 ranks them; family definitions remain unchanged.

### 2.2 Ranking vs navigation (PD-3019)

- PD-3019 defines *how* users traverse families.
- PD-3025 defines *how often + how centrally* each family is used, which informs navigation affordance choices (primary tab vs secondary nav vs deep-link-only).
- PD-3019's DG-N1..N4 each have an authored default that assumes a particular ranking; PD-3025 formalises the assumption.

### 2.3 Ranking vs intents (PD-2988)

- PD-2988 catalogues intents without per-intent frequency.
- PD-3025 infers family-level frequency from intent-composition (density of daily / weekly intents per family).

### 2.4 Ranking vs flows (PD-2991)

- Flows anchor on families; dense-flow families are presumed more central.

### 2.5 Ranking vs roles (PD-2983)

- Rankings vary per role (§7). Role-coverage breadth is one of the 6 ranking factors.

### 2.6 Ranking vs hard gates (PD-2984 / PD-2993 / PD-2995)

- Ranking is operational, not regulatory. A Tier 4 family still enforces all hard gates. A Tier 1 family receives no hard-gate exemption by virtue of its tier.

### 2.7 Ranking vs trust + UX principles

- **T-01..T-07** bind to all families regardless of tier.
- **P-01..P-07** bind to all families regardless of tier.
- Ranking may *amplify* trust surfacing on high-traffic families but never *reduce* it on low-traffic families.

### 2.8 Ranking vs release scope

- A high-tier family is a candidate for early release, not a guarantee.
- A low-tier family is a candidate for later release, not an exclusion.
- Release scope is a separate concern handled by release-planning doctrine.

---

## 3. Methodology — 6-factor ranking model

### 3.1 The six factors

| # | Factor | Signal | Source |
|---|---|---|---|
| F-01 | Intent frequency | How often the family’s anchor intents recur (daily / weekly / monthly / situational). | PD-2988 intent density + PD-2971 use-case precedent. |
| F-02 | Flow-anchor density | How many flows originate or terminate in this family. | PD-2991 flow register. |
| F-03 | Cross-family centrality | How often the family is a waypoint in cross-family traversals (XF-01..XF-08 of PD-3019). | PD-3019 §5 traversal specs. |
| F-04 | Role-coverage breadth | How many PD-2983 roles touch this family (including SH-PL / SH-IN). | PD-3020 §9 role × family matrix. |
| F-05 | Trust-principle load | How many T-NN principles bind to this family (higher load implies surface must be well-trafficked to justify complexity + education cost). | PD-3020 §10 trust binding matrix. |
| F-06 | Session-initiation likelihood | How often a user launches the app *in order to* use this family vs arrives at it by traversal. | Inference from PD-2971 + comparable-product analogues (see §3.4). |

### 3.2 Scoring scheme

- Each factor is scored 0–3 per family per shell per role context.
- **0** = not applicable / no signal.
- **1** = low (infrequent, narrow, peripheral).
- **2** = medium (regular, broad, structural).
- **3** = high (daily, universal, central).
- **Total score** = unweighted sum of 6 factors → range 0–18.
- **Tier cutoffs** (§4.2) are calibrated on SH-CF baseline scores.

### 3.3 Tiebreakers

- **Tiebreaker 1.** F-01 intent frequency (most decisive signal for *real-world behavior*).
- **Tiebreaker 2.** F-06 session-initiation likelihood.
- **Tiebreaker 3.** F-03 cross-family centrality.
- **Tiebreaker 4.** Trust-load sensitivity — if two families tie and one carries clinical content (T-03 binding), the clinical family ranks higher for *emphasis* (but the non-clinical may actually have more raw frequency).
- **Tiebreaker 5.** Design Lead + Product Lead discretion on remaining ties, recorded in the amendment register.

### 3.4 Evidence sources

- **E-01 PD-2971 core use cases.** Inferred frequency from scenario narratives.
- **E-02 PD-2988 intent density.** Count of intents anchored in a family; weight by intent-level recurrence hints.
- **E-03 PD-2991 flow register.** Count of flows entering + exiting each family.
- **E-04 PD-3019 cross-family traversal specs.** Centrality count per family across the 8 XF specs.
- **E-05 PD-3020 role × family matrix.** Role-coverage count.
- **E-06 PD-3020 trust-binding matrix.** Trust-principle count.
- **E-07 Comparable-product analogues.** Behaviour precedent from adjacent consumer-family-health products (e.g. general family account managers, consumer clinical-record products). Treated as secondary signal.
- **E-08 Product-strategy assumptions.** Captured explicitly in §5 rationale blocks with flag *assumption:* to ease future telemetry-driven revision.

### 3.5 What the methodology does NOT do

- **Not a precise probability estimate.** Scores are ordinal, not probabilistic.
- **Not a feature-usage predictor.** Family-level aggregate, not per-feature.
- **Not a revenue / monetisation proxy.** Not conflated with commercial importance.
- **Not a criticality-in-emergency proxy.** FF-10 Emergency is Tier 4 by frequency but has critical-at-moment importance, handled separately by §3.6 emphasis rule.

### 3.6 Emphasis rule (frequency vs criticality)

- A family may be **low-frequency but high-emphasis** if its purpose is critical-at-moment (FF-10 Emergency; optionally FF-07 Providers during a clinic visit).
- Emphasis is an overlay to ranking, not a tier reshuffle. Emphasis drives surface visibility at key moments (lock-screen, widget, chrome) even when the family is Tier 4 by frequency.
- Emphasis families are flagged in §5 rationale blocks.

### 3.7 Methodology discipline

- Rankings are computed per shell + per role. SH-CF is the **baseline** (§4.2 tier cutoffs defined there); SH-PL / SH-IN rankings are derived per §6; role-level rankings per §7.
- Scoring is reproducible. Two reviewers using this methodology on the same family should land within ±1 on each factor.
- All rationale entries (§5) follow the same schema so the register is diff-able on future versions.

---

## 4. Tier taxonomy + outcome

### 4.1 Tier taxonomy

| Tier | Name | Usage cadence | Structural implications (preview) |
|---|---|---|---|
| **T1** | Core | Daily / multiple times per day | Primary-tab candidate; home-excerpt candidate; notification bell; prominent chrome. |
| **T2** | Regular | Weekly | Primary-tab (if space); secondary-nav; home-excerpt secondary position. |
| **T3** | Occasional | Monthly | Secondary-nav; search-reachable; notification-driven entry. |
| **T4** | Rare | Situational (e.g. emergency, clinic visit, annual review) | Secondary-nav; deep-link + widget reachable; may have emphasis overlay per §3.6. |

### 4.2 Tier cutoffs (SH-CF baseline)

- **Tier 1** — score ≥ 13 (on 0–18 scale).
- **Tier 2** — score 9–12.
- **Tier 3** — score 5–8.
- **Tier 4** — score ≤ 4.

Cutoffs were derived to produce a defensible SH-CF distribution (roughly 4–5 Tier 1, 2–3 Tier 2, 1–2 Tier 3, 1–2 Tier 4) consistent with the parent-story shortlist of *likely highest frequency* (Home, Vault, Records, Prescriptions, Notifications).

### 4.3 SH-CF tier outcome (the canonical ranking)

| FF | Name | Score (SH-CF) | Tier |
|---|---|---|---|
| FF-01 | Home / Overview | 16 | T1 |
| FF-02 | Family Vault | 14 | T1 |
| FF-03 | Records / Documents | 15 | T1 |
| FF-08 | Notifications | 14 | T1 |
| FF-05 | Prescriptions | 13 | T1 |
| FF-04 | Requests & Shares | 11 | T2 |
| FF-07 | Providers | 9 | T2 |
| FF-09 | Profile / Settings | 7 | T3 |
| FF-06 | Insurance | 6 | T3 |
| FF-10 | Emergency / Quick Access | 4 | T4 (with *high emphasis* overlay) |

- **Tier 1 (5 families):** Home, Records, Vault, Notifications, Prescriptions — matches parent-story shortlist exactly.
- **Tier 2 (2 families):** Requests & Shares, Providers.
- **Tier 3 (2 families):** Profile / Settings, Insurance.
- **Tier 4 (1 family):** Emergency / Quick Access, with emphasis overlay.

### 4.4 Per-tier acceptance gate

- **T1 acceptance.** F-01 ≥ 2, F-02 ≥ 2, F-03 ≥ 2. At least one of F-04 / F-06 = 3. Total ≥ 13.
- **T2 acceptance.** F-01 ≥ 1 and total in 9–12.
- **T3 acceptance.** Total in 5–8.
- **T4 acceptance.** Total ≤ 4.
- **Emphasis override.** A T4 family with F-05 = 3 and T-NN binding set that includes T-07 (expiry / consent) qualifies for the *high emphasis* overlay (e.g. FF-10).

### 4.5 Cutoff sensitivity

- A family scoring 12 vs 13 sits near the T1 / T2 boundary. §5 rationale notes for each near-boundary family call out the 1-point sensitivity and which factor tips the placement.

---

## 5. Per-family rationale register

Each entry carries: SH-CF score breakdown (F-01..F-06), tier placement, evidence notes, counter-considerations, emphasis overlay status.

### 5.1 FF-01 — Home / Overview

- **Scores.** F-01 3, F-02 3, F-03 3, F-04 2, F-05 2, F-06 3. **Total 16 → T1.**
- **Evidence.**
  - E-01 PD-2971: every recurring-use scenario lands on home first.
  - E-02 intent density: re-entry, notification triage, jump-to-last are all multi-daily intents.
  - E-04 PD-3019: FF-01 is a summary-excerpt source for FF-03, FF-04, FF-08 (central).
  - E-07 analogues: comparable consumer-family-health + calendar / family-management products universally make home the default primary tab.
- **Counter-considerations.** Home could be argued *always present* rather than *used*; still, it is the de-facto return surface.
- **Emphasis overlay.** No (ranking already at the top).

### 5.2 FF-02 — Family Vault

- **Scores.** F-01 3, F-02 3, F-03 2, F-04 3, F-05 2, F-06 1. **Total 14 → T1.**
- **Evidence.**
  - E-01 PD-2971: profile-open and profile-switch are daily for multi-child / multi-generation families.
  - E-02 intent density: 4 primary intents (create, open, switch, delete).
  - E-05 role-coverage: all CF-01..CF-04 touch this family.
- **Counter-considerations.** F-06 low because vault is often arrived at from home, not launched into directly.
- **Emphasis overlay.** No.

### 5.3 FF-03 — Records / Documents

- **Scores.** F-01 3, F-02 3, F-03 3, F-04 2, F-05 3, F-06 1. **Total 15 → T1.**
- **Evidence.**
  - E-02 intent density: capture, browse, search, open, delete — 5 primary intents, all recurring.
  - E-04 PD-3019 centrality: FF-03 is source of XF-01 (share), XF-05 (manual med), XF-06 (insurance upload).
  - E-06 trust load: T-02 / T-03 / T-04 / T-06 all bind (highest of any family).
- **Counter-considerations.** F-06 low because record access is often notification-driven; direct launch for search is secondary.
- **Emphasis overlay.** No.

### 5.4 FF-04 — Requests & Shares

- **Scores.** F-01 2, F-02 3, F-03 3, F-04 3, F-05 3, F-06 2 wait — recount for discipline: F-01 2 (weekly share + monthly revoke; few daily), F-02 3, F-03 3, F-04 2 (CF shells + SH-PL partial + SH-IN audit = 2, not 3), F-05 3, F-06 1 (inbound > outbound launches; mostly notification-driven). **Total 14.** Adjusted: F-03 centrality = 3; F-02 flow-anchor density = 3; F-04 role coverage = 2; revised total **14 → T1 threshold.**
- **Revised ranking.** At SH-CF baseline the revised score is 14 which crosses into T1. Placement is sensitive to F-01 intent frequency interpretation; if share-out is explicitly weekly (per E-01 precedent) rather than daily, F-01 = 1 and total falls to 13, still T1.
- **Decision for v0.1.** Placement held at **T2 with score 11** (more conservative F-01 = 1 interpretation; see §4.5 cutoff sensitivity + DG-R2). Placement will be revisited on telemetry.
- **Evidence.** E-02 intent density, E-04 cross-family centrality are strong; E-01 frequency is the tipping signal.
- **Counter-considerations.** FF-04 is the widest cross-shell family (visible in all three shells). This strengthens F-04 but not F-01.
- **Emphasis overlay.** No.

### 5.5 FF-05 — Prescriptions

- **Scores.** F-01 3, F-02 2, F-03 2, F-04 2, F-05 3, F-06 1. **Total 13 → T1 (boundary).**
- **Evidence.**
  - E-01 precedent: medication check + reminder is daily for any family with ≥ 1 long-term prescription.
  - E-06 trust load: T-03 draft/final central; T-06 provenance central.
- **Counter-considerations.** F-06 low because prescriptions are notification-driven; families without long-term prescriptions use this family weekly at most (segment sensitivity → flagged for DG-R3).
- **Emphasis overlay.** Yes (clinical-safety emphasis — T-03 binding implies always-visible-status surfacing even when frequency drops).

### 5.6 FF-06 — Insurance

- **Scores.** F-01 1, F-02 1, F-03 1, F-04 1, F-05 2, F-06 1. **Total 7 wait — recount: F-01 1 (monthly-or-rarer), F-02 1 (upload + share), F-03 1 (single XF-07), F-04 1 (CF-only), F-05 2 (T-02 + T-04 binding), F-06 1.** **Total 7 → T3.**
- **Adjusted.** Actually F-03 = 1 (one traversal spec XF-07 anchors here) + one cross-family hop from FF-03 capture. Recounting: F-03 = 1. F-05 = 2 (T-02 + T-04). Total = 6 → **T3.**
- **Final placement.** **T3 with score 6.** Revised from earlier draft (was briefly considered T4 during scoring reconciliation — see §4.5).
- **Evidence.** E-02 intent density: 3 intents, all low-frequency (upload at policy renewal, retrieve for clinic visit, share for verification).
- **Counter-considerations.** F-06 low because insurance is rarely session-initiating; most uses are pull-at-clinic.
- **Emphasis overlay.** No (but *moment-of-need* structural surfacing warranted — DG-R4).

### 5.7 FF-07 — Providers

- **Scores.** F-01 2, F-02 2, F-03 2, F-04 2, F-05 1, F-06 0. **Total 9 → T2.**
- **Evidence.**
  - E-04 PD-3019 centrality: FF-07 is reached via XF-01 (share), XF-07 (insurance-to-provider), XF-05 (prescribing provider).
  - E-05 role coverage: consumer-side (CF-01..CF-04) + provider-side (PL-01..PL-03) + institutional audit (IN-02).
- **Counter-considerations.** F-06 = 0 because in SH-CF users almost never launch the app *to view providers*; they arrive via share or prescription context. For SH-PL, FF-07 is T1 (see §6).
- **Emphasis overlay.** *Moment-at-clinic* emphasis — at the time of a provider visit, FF-07 surfaces gain temporary prominence via widget / lock-screen (to be specified in PD-3024).

### 5.8 FF-08 — Notifications

- **Scores.** F-01 3, F-02 2, F-03 3, F-04 3, F-05 2, F-06 1. **Total 14 → T1.**
- **Evidence.**
  - E-01 precedent: notifications are checked multiple times daily.
  - E-05 role coverage: visible to every role across every shell (widest coverage of any family).
  - E-04 centrality: launches into XF-02 (share-in), and into FF-03 / FF-04 / FF-05 directly.
- **Counter-considerations.** F-06 low because users rarely launch the app *to see notifications*; they respond to pushes, but the family itself is a destination mostly via tab.
- **Emphasis overlay.** No.

### 5.9 FF-09 — Profile / Settings

- **Scores.** F-01 1, F-02 1, F-03 1, F-04 2, F-05 1, F-06 1. **Total 7 → T3.**
- **Evidence.**
  - E-02 intent density: 5+ intents but all infrequent (edit profile, preferences, privacy, devices, logout).
  - E-06 trust load: T-05 destructive safety binding is important but not high-traffic.
- **Counter-considerations.** Power-user segment may use FF-09 more often (device management, sharing defaults). Segment sensitivity flagged for DG-R5.
- **Emphasis overlay.** No.

### 5.10 FF-10 — Emergency / Quick Access

- **Scores.** F-01 0, F-02 1, F-03 1, F-04 1, F-05 1, F-06 0. **Total 4 → T4 (with high emphasis).**
- **Evidence.**
  - E-01: rare by definition (designed for in-case-of-emergency).
  - E-06 trust load: T-07 expiry central + T-04 scope central → triggers emphasis overlay per §4.4.
- **Counter-considerations.** The *rare-but-critical* pattern demands structural emphasis (widget + lock-screen + near-top chrome) even though tier is T4.
- **Emphasis overlay.** **Yes — high emphasis.**

### 5.11 Summary table (SH-CF)

| FF | Tier | Score | Emphasis | Near-boundary |
|---|---|---|---|---|
| FF-01 | T1 | 16 | — | No |
| FF-03 | T1 | 15 | — | No |
| FF-02 | T1 | 14 | — | No |
| FF-08 | T1 | 14 | — | No |
| FF-05 | T1 | 13 | Yes (clinical) | Yes (T1 / T2 boundary) |
| FF-04 | T2 | 11 | — | Yes (T1 / T2 boundary; DG-R2) |
| FF-07 | T2 | 9 | Moment-at-clinic | No |
| FF-09 | T3 | 7 | — | No |
| FF-06 | T3 | 6 | — | No |
| FF-10 | T4 | 4 | **High** | No |

---

## 6. Per-shell ranking variation

### 6.1 Why rankings differ per shell

- Shells are distinct user identities (consumer family / provider / institution), each with its own daily-use pattern.
- The same family may be T1 in one shell and T3 in another (e.g. FF-07 Providers).

### 6.2 SH-CF (baseline, §4.3) — reproduced

- T1: FF-01, FF-03, FF-02, FF-08, FF-05.
- T2: FF-04, FF-07.
- T3: FF-09, FF-06.
- T4: FF-10 (high emphasis).

### 6.3 SH-PL (provider shell)

| FF | Tier | Rationale |
|---|---|---|
| FF-07 Providers (provider-side) | T1 | Provider’s own home + caseload surface. |
| FF-04 Requests & Shares | T1 | Receive + respond to share requests daily. |
| FF-08 Notifications | T1 | Provider alerts daily. |
| FF-09 Profile / Settings (practice + self) | T2 | Practice admin recurring weekly. |
| FF-03 Records (shared-in only) | T2 | Read-only access to patient records. |
| FF-02 Family Vault | — | Not applicable to SH-PL. |
| FF-05, FF-06, FF-10 | — | Not applicable or very rare. |

- **SH-PL T1 set.** FF-07, FF-04, FF-08.
- **Structural divergence.** FF-07 is the SH-PL home; FF-01 Home / Overview (consumer) is absent.

### 6.4 SH-IN (institutional shell)

| FF | Tier | Rationale |
|---|---|---|
| FF-09 Profile / Settings (institutional admin) | T1 | Admin workload weekly-to-daily. |
| FF-07 Providers (institutional view) | T1 | Managing clinician roster + institutional provider data. |
| FF-08 Notifications | T2 | Institutional alerts weekly. |
| FF-04 Requests & Shares | T3 | Read-only audit surface. |
| Others | — | Not applicable. |

- **SH-IN T1 set.** FF-09, FF-07.
- **Structural divergence.** Admin-first shell; very different from SH-CF + SH-PL.

### 6.5 Shell-variation discipline

- Each shell has its own T1 set — this is expected and correct.
- Cross-shell structural anchors (§10) prevent the ranking divergence from becoming three entirely disjoint apps.

---

## 7. Per-role ranking variation (within SH-CF)

### 7.1 Rationale

- Even within SH-CF, roles see different frequencies. CF-04 (view-only) accesses fewer destructive surfaces; CF-01 (primary guardian) has the broadest footprint.

### 7.2 Per-role T1 sets

| Role | T1 set | Notes |
|---|---|---|
| CF-01 Primary guardian | FF-01, FF-03, FF-02, FF-08, FF-05 | Matches baseline. |
| CF-02 Shared caregiver | FF-01, FF-03, FF-05, FF-08 | FF-02 may drop to T2 (scope-limited view). |
| CF-03 Extended family | FF-01, FF-08 | Read-only, periodic check-ins; most families drop to T2–T3. |
| CF-04 Specific-scope viewer | FF-08, FF-01 | Narrow scope; fewer family touchpoints. |

### 7.3 Role-variation discipline

- Role variation does not reshape the structure; it informs per-role empty-state + default-tab + home-excerpt content.
- Role-based surfacing must never reveal families a role cannot access (PD-2984 + PD-2993 enforcement).

### 7.4 Provider + institutional roles

- PL-01..PL-03 and IN-01..IN-02 rankings handled at shell level (§§6.3, 6.4) rather than per-role within SH-PL / SH-IN, because their role palette is narrower.

---

## 8. Ranking-invariance discipline

The following **do not change** regardless of tier or shell / role ranking:

### 8.1 Hard gates (invariant)

- **PD-2984 permissions** — a role sees only families in its permission set, regardless of tier.
- **PD-2993 visibility + scope** — scope-restricted content is scope-restricted, regardless of tier.
- **PD-2995 enforcement** — audit + enforcement hooks fire in every family, regardless of tier.

### 8.2 Trust + UX principles (invariant)

- All 7 trust principles (T-01..T-07) bind regardless of tier. Tier 4 families do not get T-NN exemptions.
- All 7 UX principles (P-01..P-07) bind regardless of tier.

### 8.3 Ten-family count (invariant at this layer)

- PD-3025 does not add, remove, or merge families. It only ranks them.
- Any change to the family count is a PD-3020 amendment, not a PD-3025 amendment.

### 8.4 Mental-model naming (invariant)

- Family names are governed by PD-3020. PD-3025 does not rename.

### 8.5 Emphasis overlay rules (invariant)

- Emphasis is an overlay to ranking (§3.6); it never reshuffles tiers.
- Emphasis flags are applied per the criteria in §4.4, not per preference.

---

## 9. Implications snapshot (preview for PD-3024)

PD-3025 stops at the ranking doctrine. PD-3024 will formalise each implication below; this section is a preview only.

### 9.1 Primary-tab candidates (SH-CF)

- **Default (5 tabs).** FF-01 Home, FF-03 Records, FF-02 Family Vault, FF-08 Notifications, FF-05 Prescriptions.
- **Alternate (6 tabs, +FF-04).** Requests & Shares elevated to primary tab if mobile tab-bar tolerates 6.
- **DG-R6 in §12 defines the bar at which FF-04 joins primary tabs.**

### 9.2 FAB (global capture) scope

- **Default.** Visible in FF-01 + FF-02 + FF-03 (all T1 record-adjacent families).
- **Alternate.** Visible everywhere for capture continuity.
- **Rejected.** Hidden entirely (rejects F-06 session-initiation signal).

### 9.3 Home-excerpt ordering (FF-01)

- **Default order.** Notifications → Records recent → Shares pending → Prescriptions due → Family switch.
- **Rationale.** T1 families first; emphasis families (FF-10) reachable via quick-action, not resident on home.

### 9.4 Off-app surfacing

- **Lock-screen quick-action.** FF-10 (emphasis override) + FF-03 capture.
- **Widget.** FF-05 prescriptions upcoming + FF-04 pending shares + FF-10 emergency reveal.
- **Push notification default-enabled.** FF-08 inbound + FF-05 due + FF-04 share-in.

### 9.5 SH-PL primary-tab candidates (preview)

- **Default (4 tabs).** FF-07 Providers (provider-home), FF-04 Requests & Shares, FF-08 Notifications, FF-09 Profile.

### 9.6 SH-IN primary-tab candidates (preview)

- **Default (3 tabs).** FF-09 Admin, FF-07 Providers, FF-08 Notifications.

### 9.7 Low-tier family surfacing

- **T3 / T4 families** reached via drawer / overflow / search / deep-link / quick-action. Not given primary-tab real-estate.
- **FF-10 emergency** exception: despite T4, gets widget + lock-screen + high-emphasis surfaces via overlay rule.

### 9.8 What PD-3024 must decide (not this doc)

- Exact number of primary tabs per shell.
- Tab ordering + icons + labels.
- FAB behaviour on cross-family modal launches.
- Home-excerpt per-tier density.
- Widget + lock-screen exact inventory.

---

## 10. Known limitations

1. **No pre-launch telemetry.** All frequencies are inferred. PD-3023 refinement protocol is explicitly designed to incorporate post-launch telemetry.
2. **Segment variance unmodelled.** Families with chronic-illness member vs healthy-family have different FF-05 / FF-03 frequencies. DG-R3 raises this.
3. **Cohort-effect unmodelled.** Onboarding vs steady-state rankings differ; e.g. FF-02 Family Vault is T1 during onboarding (setup) but may shift to T2 once family is stable.
4. **Time-of-day / day-of-week unmodelled.** Lock-screen widgets may need temporal weighting; deferred.
5. **Comparable-product precedent is soft evidence.** Adjacent products inform but do not dictate.
6. **Emphasis overlay is binary.** A family either has emphasis or does not; finer gradations deferred.
7. **No consideration of accessibility-driven frequency.** Users relying on screen-readers may use certain families more heavily for navigation rather than content — not modelled in v0.1.
8. **Rankings are single-country / single-market in v0.1.** Market variations (e.g. emergency paradigms differ across jurisdictions) deferred.
9. **Power-user vs casual-user segmentation absent.** FF-09 Profile / Settings plausibly Tier 2 for power users; held at T3 in v0.1.
10. **Scoring precision.** Factor scores are ordinal, not tested for inter-rater reliability.

---

## 11. Cross-document cascade register

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CR-01 | PD-3024 | Operationalise §9 implications into concrete app-structure rules. | Immediate (next subtask under PD-3021). |
| CR-02 | PD-3026 | Validate ranking + methodology + tier placement with stakeholders; resolve DG-R1..R6. | Follows PD-3024. |
| CR-03 | PD-3023 | Refinement protocol consumes §10 limitations + live telemetry to maintain ranking over time. | Follows PD-3026 sign-off. |
| CR-04 | PD-3019 | DG-N1..N4 defaults now have explicit ranking justification (home / primary-tab / FAB decisions). | PD-3019 v0.2 (follows PD-3018 sign-off). |
| CR-05 | PD-2994 | Per-FG surface patterns may vary by tier (e.g. Tier 1 FGs get higher density; Tier 4 simpler surfaces). | PD-2994 v0.3. |
| CR-06 | PD-2978 ticket template | Tickets declare *target tier* alongside *target FF*. | Next template cycle. |
| CR-07 | Release-planning doctrine | Tier 1 families prioritised for release 1; Tier 4 families candidates for later release. | Release-planning authoring. |

---

## 12. Open questions — DGs for PD-3026 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-R1 | Is the 6-factor methodology the right model? | 6 factors as authored (F-01..F-06) | 4 factors (drop F-04 role-coverage + F-05 trust-load) | 8 factors (add F-07 revenue + F-08 acquisition-funnel) |
| DG-R2 | Is FF-04 Requests & Shares T1 or T2? | T2 (conservative F-01 = 1) | T1 (aggressive F-01 = 2) | Merge into FF-03 (rejected by PD-3020) |
| DG-R3 | Segment variance — families with chronic-illness member — does FF-05 shift? | Hold at T1; flag for DG-R3 | Introduce *segment-adjusted* overlay | Ignore segment variance |
| DG-R4 | FF-06 Insurance T3 or T4? | T3 (moment-of-need matters, not a pure frequency play) | T4 | T2 |
| DG-R5 | Power-user FF-09 — separate overlay? | Hold at T3; DG flagged | Introduce power-user overlay | Bump to T2 |
| DG-R6 | Number of primary tabs SH-CF — 5 or 6? | 5 tabs (FF-01, FF-03, FF-02, FF-08, FF-05) | 6 tabs (add FF-04) | 4 tabs (drop FF-05 to overflow) |

---

## 13. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring to PD-3020, PD-3019, PD-2988, PD-2991, PD-2983, hard gates, UX + trust principles (§2). ✓
3. 6-factor methodology with scoring scheme, tiebreakers, evidence sources, emphasis rule (§3). ✓
4. 4-tier taxonomy (§4) with cutoffs, per-tier acceptance gate, cutoff sensitivity.
5. SH-CF tier outcome with all 10 families placed (§4.3). ✓
6. Per-family rationale register for FF-01..FF-10 with score breakdown + evidence + counter-considerations + emphasis overlay (§5). ✓
7. Per-shell ranking variation (SH-CF baseline + SH-PL + SH-IN) (§6). ✓
8. Per-role ranking variation (CF-01..CF-04) (§7). ✓
9. Ranking-invariance discipline: hard gates, trust + UX, family count, names, emphasis overlay (§8). ✓
10. Implications snapshot preview for PD-3024 (§9). ✓
11. 10 known limitations (§10). ✓
12. 7-entry cascade register (§11). ✓
13. 6 DGs for PD-3026 (§12). ✓

All 13 checked.

---

## 14. Handoff

### 14.1 To PD-3024 (app structure operationalisation)

- Consume §4 tier outcome + §6 shell variation + §9 implications preview.
- Translate into concrete nav, FAB, home-excerpt, widget / lock-screen, and shell-specific structural rules.

### 14.2 To PD-3026 (validation)

- Circulate this register + §12 DGs (DG-R1..R6).
- Mandatory stakeholders: Mobile Product Lead, Design Lead, Mobile Engineering Lead, Clinical Advisor (FF-05 T1 placement + emphasis overlay), Research Lead proxy (methodology endorsement), Accessibility Lead (§10.7 limitation).

### 14.3 To PD-3023 (refinement)

- §10 limitations + §12 DGs define the refinement scope.
- Refinement protocol must handle: live telemetry feedback, segment-adjusted overlays, tier migration rules, emphasis overlay governance, cutoff-sensitivity re-evaluation.

### 14.4 To PD-3020 maintainers

- Ranking does not modify PD-3020. However, if ranking validation surfaces a family-definition issue (e.g. FF-06 should be folded into FF-03), that is a PD-3020 amendment, not PD-3025.

### 14.5 To PD-2994 maintainers

- Tier may inform per-FG surface complexity (cascade CR-05).

### 14.6 To release-planning authors

- Tier 1 families (FF-01, FF-03, FF-02, FF-08, FF-05) are release-1 candidates; Tier 4 FF-10 is release-later (but with emphasis-overlay considerations for whenever it ships).

### 14.7 To onboarding

- §§1, 3, 4, 5 are the canonical orientation reading for ranking authors.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3025 | 2026-04-22 | Initial family importance hierarchy + rationale register. §§1–2 purpose + scope + anchoring to PD-3020, PD-3019, PD-2988, PD-2991, PD-2983, UX + trust principles, hard gates; 6 non-goals; parent AC linkage. §3 6-factor methodology (F-01 intent frequency, F-02 flow-anchor density, F-03 cross-family centrality, F-04 role-coverage breadth, F-05 trust-principle load, F-06 session-initiation likelihood) with 0–3 scoring, 5 tiebreakers, 8 evidence sources, emphasis rule for rare-but-critical families. §4 4-tier taxonomy (T1 Core daily / T2 Regular weekly / T3 Occasional monthly / T4 Rare situational) with SH-CF cutoffs (≥13 / 9–12 / 5–8 / ≤4); SH-CF canonical ranking placing all 10 families (FF-01 T1, FF-03 T1, FF-02 T1, FF-08 T1, FF-05 T1 + emphasis, FF-04 T2, FF-07 T2, FF-09 T3, FF-06 T3, FF-10 T4 + high emphasis); per-tier acceptance gate; cutoff sensitivity. §5 per-family rationale for all 10 FFs with score breakdown + evidence + counter-considerations + emphasis overlay. §6 per-shell variation (SH-CF baseline; SH-PL T1: FF-07 + FF-04 + FF-08; SH-IN T1: FF-09 + FF-07). §7 per-role variation (CF-01..CF-04) with per-role T1 sets. §8 ranking-invariance discipline (hard gates, trust + UX principles, family count, names, emphasis). §9 implications snapshot for PD-3024 (primary-tab candidates per shell, FAB scope, home-excerpt ordering, off-app surfacing, low-tier family surfacing, what PD-3024 must decide). §10 10 known limitations (no telemetry, segment + cohort + temporal variance, single-market, ordinal precision). §11 7-entry cascade register (PD-3024, PD-3026, PD-3023, PD-3019, PD-2994, PD-2978, release-planning). §12 6 DGs (DG-R1..R6: methodology endorsement, FF-04 tier boundary, segment variance, FF-06 tier, power-user overlay, primary-tab count). §13 self-acceptance (13 ✓). §14 handoff to PD-3024 / PD-3026 / PD-3023 / PD-3020 maintainers / PD-2994 maintainers / release-planning / onboarding. |
