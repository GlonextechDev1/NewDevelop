# PD-2978 — Mobile Feature Ticket Template

> **Parent story:** [PD-2976 — Task 1.3 — Define What Should NOT Be Mobile-Heavy](https://glonextech.atlassian.net/browse/PD-2976)
> **Authoring subtask:** [PD-2978 — Update Mobile Product Documentation to Reflect Exclusions](https://glonextech.atlassian.net/browse/PD-2978)
>
> **Purpose.** This template is the Jira / backlog-ticket boilerplate for every mobile-feature proposal. It operationalises PD-2981 v0.1 exclusion criteria at the **ticket-creation seam** (not just at the review seam), so that scope protection happens *before* a feature enters grooming.
>
> **When to use.**
>
> - Creating a new mobile-feature Jira ticket (Story, Task, Epic).
> - Adding a new backlog item during refinement.
> - Proposing a change that adds surface area to the mobile app.
>
> **When NOT to use.**
>
> - Bug fixes to shipping features — use the bug template.
> - Platform-engineering stories (performance, observability, build) — use the platform template.
> - Server-only / backend stories that do not touch a mobile surface — use the backend template.
>
> **Authorship mechanics.** Copy this template into the Jira *Description* field. Fill in every section. A ticket with empty PD-2981 scoring sits in the backlog-triage lane and does not progress into grooming.

---

## 1. Feature proposal

**Name.** *(one-line name, sentence case.)*

**Short description.** *(2–4 sentences. What does the user do? What is the value?)*

**Proposer + date.**

**Motivation / source.** *(user-research cite, partner request, internal observation, existing-item defer, etc.)*

---

## 2. PD-2981 v0.1 exclusion-criteria scoring

**Framework citation:** [PD-2981 — Mobile Exclusion Criteria Framework, v0.1](./pd-2981-mobile-exclusion-criteria.md) (see Appendix B of that document for the quick-reference scoring sheet).

**6-dimension scoring rubric.** Fill in a score 0 / 1 / 2 for each dimension with a one-line rationale.

- **D1 Regulatory.** 0 = user-authored / informational · 1 = brushes regulated territory (records-request, portability, consent) · 2 = invokes regulated action (prescribing, CDS, diagnosis, clinical-grade messaging) → **auto-override to Exclude-permanent**.
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**
- **D2 Identity-pillar.** 0 = strengthens a PD-2970 §5 pillar · 1 = neutral / mixed · 2 = conflicts with a PD-2970 §4 anti-intent (hospital-system / admin-portal / heavy-desktop) → **auto-override to Exclude-permanent**.
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**
- **D3 Audience.** 0 = care-participant (user + caregiver) · 1 = mixed audience (user + provider interaction at a single surface) · 2 = non-care-participant primary audience (clinician / admin / agent / organisation).
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**
- **D4 Posture.** 0 = touch-first, one-handed, mobile-native · 1 = mixed (single-column but input-heavy) · 2 = desk-native (drag-drop, multi-pane, cursor-precision).
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**
- **D5 Session-length.** 0 = < 3 min typical · 1 = 3–10 min · 2 = ≥ 10 min typical.
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**
- **D6 Input density.** 0 = ≤ 5 fields / no form · 1 = 6–15 fields · 2 = ≥ 16 fields / dense-table chrome.
  - **Score.** *(0 · 1 · 2)*
  - **Rationale.**

**Override fired?** *(D1=2 → yes · D2=2 → yes · none → no.)*

**Total (D1+…+D6).** *(0–12.)*

**Verdict (per PD-2981 §5).**

- [ ] **Include-full** — 0–2, no override. Ships full-feature on mobile.
- [ ] **Include-scoped** — 3–5, no override. Ships with explicit scope boundary (name the boundary below).
- [ ] **Include-bridged** — 6–8, no override. Ships with bridging pattern to web (name the pattern below).
- [ ] **Exclude-v.next-revisit** — 9–12, no override. Does not ship v1; revisit at v1.x / v2.
- [ ] **Exclude-permanent** — override fired, or 9–12 with structural conflict. Does not ship; fold into PD-2967.

**Scope boundary or bridging pattern.** *(Required if Include-scoped or Include-bridged.)*

---

## 3. PD-2968 / PD-2969 / PD-2975 anchoring

- **PD-2968 use-case anchor(s).** *(e.g. VC-P1, FO-P2, SY-S3. If none, state: “candidate for PD-2968 v0.3”.)*
- **PD-2969 surface ID(s).** *(e.g. BRW-02, PRV-02, CON-04. If the proposal introduces a new surface, propose an ID here and justify the cluster.)*
- **PD-2975 P-ID consumer.** *(Which priority item consumes this feature? Or is it a cross-cutting infrastructure cluster?)*
- **PD-2974 score.** *(If this is a new priority-item candidate, fill in the 5-dimension F/C/M/T/B scoring per PD-2974 §2. Otherwise, reference the parent P-ID’s existing score.)*

---

## 4. v1 scope boundary

- **What ships in v1 (if anything).**
- **What defers to v1.x / v2 (if anything).**
- **Permanently out of scope (if anything).** *(Reference the PD-2967 ID that owns the exclusion.)*

---

## 5. Upstream dependencies

- **P-ID dependencies.** *(Which other priority items must ship first?)*
- **Infrastructure dependencies.** *(§6 infrastructure clusters from PD-2975: notifications, profile switcher, session / auth, AI classification, camera API, timeline model, inbox surface, lock-screen integration, offline cache. Or propose a new one.)*
- **External / vendor dependencies.** *(OS-level integration, third-party SDK, partner API, etc.)*

---

## 6. Drift-risk assessment

For any Include-full or Include-scoped verdict: list scenarios where the feature could drift toward an Exclude zone if requirements grow.

- **CDS-drift risk.** *(Does the feature risk evolving into decision-support territory? If yes, name the guardrail.)*
- **Admin-portal drift risk.** *(Does the feature risk evolving into admin / ops / support-agent territory? If yes, name the guardrail.)*
- **Hospital-system drift risk.** *(Does the feature risk evolving into clinician-side workflow? If yes, name the guardrail.)*
- **Heavy-desktop drift risk.** *(Does the feature risk evolving into multi-pane / dense-table / 20-step-form territory? If yes, name the guardrail.)*

---

## 7. Watch-list flag (contested features)

If the total score lands in the 5–7 ± 1 band (or if any dimension shifts by 1 in either direction would change the verdict), flag the feature for **quarterly re-evaluation** with a cadence of the next grooming cycle.

- [ ] **Add to watch-list.** *(Cadence: quarterly.)*

---

## 8. Acceptance criteria (feature-level)

Scope these against the verdict above. For Include-scoped verdicts, the scope boundary must appear in the AC explicitly.

- [ ] AC-1 …
- [ ] AC-2 …
- [ ] AC-N …

---

## 9. Review gate

**Mandatory signers before entering grooming.**

- [ ] Mobile Product Lead (verdict sanity check).
- [ ] Clinical-Ops Lead (if D1 ≥ 1 or the feature touches clinical display).
- [ ] Compliance Advisor (if D1 = 2 or regulatory brush is claimed).
- [ ] Customer-Support Lead (if the feature touches support / ticketing / messaging).

**PD-2979 precedent.** When this template was adopted, PD-2979 ratified the PD-2981 framework; verdicts produced by this template carry the ratified-framework authority. If the framework moves to v0.2 (e.g. D7 addition), tickets completed under v0.1 are grandfathered; tickets in the backlog are re-scored at refinement.

---

## Appendix — Worked example (illustrative)

**Feature proposal.** *Telemedicine video call from the app.*

- **D1.** 2 (synchronous-clinical-advice regulation) → **auto-override fires.**
- **Verdict.** Exclude-permanent.
- **Recommended action.** Do not grow the mobile surface to include this; if partner demand is strong, propose a separate app / a partnership with an established telemed vendor.

**Feature proposal.** *Travel export (offline PDF bundle).*

- **D1.** 0 · **D2.** 0 · **D3.** 0 · **D4.** 0 · **D5.** 0 · **D6.** 0. **Total.** 0 / 12. **Verdict.** Include-full.
- **Scope boundary.** v1.x (P-17 candidate per PD-2974 v0.2).
- **PD-2968 anchor.** SY-S4. **PD-2969 surface.** CON-03.

**Feature proposal.** *Appointment booking (user self-service).*

- **D1.** 1 · **D2.** 1 · **D3.** 1 · **D4.** 0 · **D5.** 0 · **D6.** 1. **Total.** 4 / 12. **Verdict.** Include-scoped.
- **Scope boundary.** *self-service book / cancel only; NO clinic-calendar management* (D2 guardrail).
- **Watch-list.** Yes — add to quarterly re-evaluation.

---

## Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2978 | 2026-04-22 | Initial template. Operationalises PD-2981 v0.1 scoring at the backlog-creation seam. §2 6-dimension rubric + verdict. §3 anchor discipline. §4 scope boundary. §5 dependency graph. §6 drift-risk audit (4 zones). §7 watch-list flag. §9 review-gate signers. Appendix worked examples. Ratification pending PD-2979. |
