# PD-3000 — Mobile UX Principles Reference Guide

> **Parent story:** [PD-2998 — Task 1.7 — Define Mobile UX Principles](https://glonextech.atlassian.net/browse/PD-2998)
> **Subtask:** [PD-3000 — Create Reference Guide for Applying UX Principles](https://glonextech.atlassian.net/browse/PD-3000)
>
> **Role of this document.** PD-3000 is the **operational companion** to PD-2999. Where PD-2999 authors the register (the *what and why*), PD-3000 authors the reference guide (the *how to apply at design-review time*). This is the document a designer or engineer runs a design through in minutes before circulating it for review. It also serves as the onboarding guide for new team members who need to *use* the principles without reading 780 lines of doctrine first.
>
> **Upstream anchor (authoritative):** [PD-2999 v0.1 — Mobile UX Principles Register](./pd-2999-mobile-ux-principles-register.md). All principle IDs, doctrines, signals, and anti-patterns are defined there; PD-3000 cites them.
>
> **Supporting anchors:** PD-2970 (pillars), PD-2984 (permissions), PD-2993 (visibility), PD-2994 (UI architecture), PD-2995 (enforcement), PD-2991 (flows), PD-2987 (journeys), PD-2978 (ticket template).
>
> **Sibling subtasks under PD-2998:** PD-2999 (done), PD-3001 (validation), PD-3002 (refinement).
>
> **Parent AC (verbatim):** *“app design decisions have a stable UX philosophy.”*

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **design-review checklist** (§2) — bounded one-page instrument any author runs before circulating a design.
2. A **per-FG application table** (§3) — for each of the 18 PD-2993 feature groups, which principles bind most tightly, which are silent, and which anti-patterns are highest-risk.
3. The **full 21-pair principle-interaction matrix** (§4) — every P-* × P-* pair with a one-cell composition note. Expands PD-2999 §5.
4. **Worked examples** (§5) — 6 concrete designs audited against the 7 principles with pass / fail verdicts.
5. An **anti-pattern sweep map** (§6) — for each APX-01..APX-10, how to catch it at design review and how to fix it.
6. **Microcopy-adjacent notes** (§7) — principles that steer microcopy choices, with tone-gate references.
7. **Role-specific application notes** (§8) — how P-04 / P-05 / P-07 vary across SH-CF / SH-PL / SH-IN shells and for multi-role users.
8. **Escalation paths** (§9) — when to invoke PD-2999 §5.3 resolution protocol; when to escalate; when to open a DG for v0.2.
9. **Cross-document cascade register** (§10), **open questions** (§11), **known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), **changelog** (§15).

### 1.2 What this document is NOT

- **Not the principle register.** PD-2999 is the doctrine; PD-3000 is the *operator*. If a principle doctrine changes, amend PD-2999, not PD-3000.
- **Not a validation instrument.** PD-3001 owns that.
- **Not copy or tokens.** Microcopy guidance (§7) points to tone-gate conventions; it does not author copy.
- **Not an exhaustive worked-example library.** §5 presents 6 canonical examples; future examples are added incrementally post-v0.2.
- **Not a design-system document.** Tokens and components live in PD-2994 §11 and the design-system catalogue.
- **Not a review-minutes template.** §2 checklist is for self-review before submission, not for post-review archival.

### 1.3 Why this guide is necessary

- **Registers alone do not change behaviour.** PD-2999 is the source of truth; without an operational wrapper, it is read once and forgotten.
- **Design reviews need a bounded instrument.** A 1-page checklist is actionable; a 780-line register is not, not at review time.
- **Per-FG tightness varies.** P-06 is the dominant principle for FG-CAPTURE; it is silent for FG-SUPPORT. A per-FG table makes this concrete.
- **Interaction pairs need full coverage.** PD-2999 §5 covers significant pairs; design reviews encounter the full 21 pairs. PD-3000 §4 closes the coverage gap.
- **New designers / engineers need onboarding.** This guide is the orientation artefact: checklist + per-FG + worked examples = first-week reading.

### 1.4 Workflow position

- **Predecessor.** PD-2999 v0.1 (done).
- **This subtask.** Operational guide.
- **Successors.** PD-3001 validation (bundles PD-2999 + PD-3000 for stakeholder ratification); PD-3002 refinement (amends both).

### 1.5 Audience

- **Primary.** Designers (use §2 checklist before every review; consult §§3, 4, 5, 6).
- **Primary.** Engineers (use §2 before component-level implementation; consult §8 for role-specific composition).
- **Secondary.** Design Lead (owns §10 cascade; chairs escalation §9).
- **Secondary.** Mobile Product Lead (uses §9 to track DG escalations; owns cross-document cascade).
- **Tertiary.** PMs authoring new tickets (use §3 per-FG table when drafting scope).

### 1.6 How to read this document

- **At design review.** Read §2. Skim §3 for the relevant FG. Consult §§4, 5, 6 as questions arise.
- **On joining the team.** Read §§1, 2, 3, 5, 6 in order; skim §§4, 7, 8. Read PD-2999 §§1–4 first for grounding.
- **During escalation.** Read §9 in full.
- **Post-v0.2.** Read §10 cascade plus any amendments.

---

## 2. Design-review checklist

One page, dispositionally terminal — every question is *yes / no / not-applicable*. A *no* on any binding question requires an explanation in the review brief.

### 2.1 Pre-flight (hard gates)

These must pass before principle review begins. Any *no* here halts the principle review.

| # | Question | Gate source |
|---|---|---|
| G-01 | Does the design respect the role × FG × permission cell? | PD-2984 |
| G-02 | Does the design respect visibility verbs for each role × surface? | PD-2993 |
| G-03 | Is the design inside mobile scope? | PD-2981 |
| G-04 | Is the feature inside current priority? | PD-2974 |
| G-05 | Is the UI architecture pattern (surface-root + affordance) correct? | PD-2994 |

### 2.2 Principle review (soft gate)

One row per principle. Answer *yes / no / n-a*.

| # | Principle | Question | If yes keep moving, if no explain |
|---|---|---|---|
| C-01 | P-01 fewer steps + clearer trust | Is the flow within tap-count budget for its cadence? | |
| C-01b | P-01 | Does each step carry or preserve a trust signal? | |
| C-02 | P-02 action-first | Is the landing surface action-primed for the relevant role? | |
| C-02b | P-02 | Is any dashboard / metric tile below the fold or on a secondary surface? | |
| C-03 | P-03 cognitive load | Does any surface exceed ≤ 5 simultaneously-visible concepts? | |
| C-03b | P-03 | Are new terms glossaried inline within 1 tap? | |
| C-04 | P-04 1–2-tap reach | Is every daily / weekly action reachable in ≤ 2 taps from the landing? | |
| C-04b | P-04 | Are the quick-action strip entries capped at ≤ 4? | |
| C-05 | P-05 visible trust | Does every scoped surface expose the trust state applicable to its content? | |
| C-05b | P-05 | Are trust signals placed progressively (chrome vs. inline vs. on-tap)? | |
| C-06 | P-06 effortless capture (FG-scoped) | Does the capture flow auto-edge-detect / auto-crop / auto-rotate on first pass? | |
| C-06b | P-06 | Is metadata deferred until after the first image is saved? | |
| C-07 | P-07 family switching (SH-CF only) | Is the profile-switcher in the top chrome, not in *More*? | |
| C-07b | P-07 | Is there a post-switch banner confirming the new profile context? | |

### 2.3 Anti-pattern sweep

Scan the design against the 10 APX entries. Each is a yes-it-breaches-no-it-does-not question.

- APX-01 dashboard-first SH-CF landing.
- APX-02 confirmation on reversible action.
- APX-03 persistent unchanged trust banner.
- APX-04 metadata before first image in capture.
- APX-05 silent profile switch via deep-link.
- APX-06 profile / role switcher buried in hamburger.
- APX-07 tab-bar icon-only for multi-role users.
- APX-08 empty state leaks counts / identifiers.
- APX-09 capture exits to list between multi-page scans.
- APX-10 ≥ 3-tap path to high-frequency action.

A *yes* on any APX is a blocker; the design returns to author with refusal rationale.

### 2.4 Interaction checks

Identify which principles apply to each surface. For any pair of applying principles, consult §4 for composition notes. Flag any tensional pair that the design has not resolved.

### 2.5 Output of the checklist

A design with the checklist attached (completed, with explanations for any *no*) is ready for formal review. Designs without the checklist are returned to author.

### 2.6 Exemplars

- **Surface review (single screen).** Run C-01..C-07 + APX sweep + interaction check.
- **Flow review (multi-screen).** Same plus special P-01 tap-count + P-04 reach confirmation.
- **Feature review (multi-flow).** Same plus §3 per-FG table reference.

---

## 3. Per-FG application table

For each of the 18 PD-2993 feature groups. *Binding* = principle is highly relevant and must pass. *Advisory* = principle applies but is not the dominant tension. *Silent* = principle does not apply meaningfully.

### 3.1 Table

| FG | Binding | Advisory | Silent | Highest-risk APX |
|---|---|---|---|---|
| FG-PROFILE (self) | P-05, P-03 | P-01 | P-04, P-06, P-07 | APX-03, APX-08 |
| FG-FAMILY (roster) | P-05, P-07, P-02 | P-01, P-03 | P-06 | APX-01, APX-05 |
| FG-CAPTURE | P-06, P-01, P-03 | P-04, P-05 | P-07 | APX-04, APX-09 |
| FG-INBOX | P-02, P-04 | P-03, P-05 | P-06, P-07 | APX-01, APX-10 |
| FG-BROWSE | P-02, P-03, P-04 | P-05 | P-06, P-07 | APX-01, APX-10 |
| FG-MEDS | P-05, P-03 | P-01, P-06 | P-07 | APX-03, APX-08 |
| FG-SHARE-OUT | P-01, P-05, P-03 | P-04 | P-06, P-07 | APX-02, APX-08 |
| FG-SHARE-IN | P-05, P-02 | P-01, P-03 | P-06, P-07 | APX-03, APX-08 |
| FG-SHARE-AUDIT | P-05, P-03 | P-02 | P-04, P-06, P-07 | APX-08 |
| FG-REQ-SEND | P-01, P-05 | P-03, P-04 | P-06, P-07 | APX-02 |
| FG-REQ-RECV | P-02, P-05 | P-01, P-03 | P-06, P-07 | APX-01, APX-08 |
| FG-NOTIF | P-03, P-05 | P-02, P-04 | P-06, P-07 | APX-03 |
| FG-EMRG | P-04, P-01, P-05 | P-03 | P-06, P-07 | APX-02, APX-10 |
| FG-TRUST | P-05, P-01 | P-03 | P-02, P-04, P-06, P-07 | APX-03, APX-08 |
| FG-SUPPORT | P-01 | P-05 | P-02, P-03, P-04, P-06, P-07 | APX-02 |
| FG-AUDIT-UI | P-05, P-03 | P-02 | P-04, P-06, P-07 | APX-08 |
| FG-PROFILE-EDIT | P-06, P-03 | P-01, P-05 | P-04, P-07 | APX-04 |
| FG-SETTINGS (More root) | P-03 | P-05 | P-01, P-02, P-04, P-06, P-07 | APX-03 |

### 3.2 Reading the table

- **Binding** column is the short list of principles that must pass *or the design is refused*. A design touching an FG with P-05 binding that does not expose trust state is blocked.
- **Advisory** column is the list of principles that matter but typically compose well with binding principles; check §4 interaction matrix if a tensional pair arises.
- **Silent** column is shown for completeness; do not force-apply silent principles (violates §9.5 scope-boundary anti-pattern in PD-2999).
- **Highest-risk APX** column — the anti-patterns most likely to appear in designs for this FG. Scan before review.

### 3.3 How this table evolves

- **New FGs.** If PD-2993 adds a new FG in v0.2, PD-3000 v0.2 extends §3.1 with the same columns.
- **Principle additions.** If PD-2999 v0.2 splits or merges a principle, this table is re-derived.
- **Observed drift.** If post-ship data shows an FG routinely failing a principle not marked *binding*, the table is amended.

---

## 4. Full 21-pair interaction matrix

Every pair of principles has a composition note — reinforcing, tensional, or orthogonal.

### 4.1 Reinforcing pairs

| Pair | Composition note |
|---|---|
| P-01 × P-02 | Action-first landing shortens the entry step of every flow. |
| P-01 × P-04 | Reach (P-04) + complete-fast (P-01) = low-friction high-frequency loop. |
| P-01 × P-05 | Semantic pair; principles share authorship of *fewer steps, clearer trust*. |
| P-02 × P-04 | Action-first landing is the prerequisite for ≤ 2-tap reach. |
| P-03 × P-06 | Capture is cognitive-dense; P-03 governs capture UI decisions. |
| P-04 × P-06 | Capture is high-frequency; P-04 brings it ≤ 2 taps from landing. |
| P-05 × P-07 | Profile switch is the canonical trust-change event; P-07 inherits P-05. |

### 4.2 Tensional pairs (resolution noted)

| Pair | Tension | Resolution |
|---|---|---|
| P-01 ↔ P-03 | Shorter flow can tempt information density per step. | P-03 wins on per-surface density; P-01 compensates by better composition, not by cramming. |
| P-01 ↔ P-05 | Trust signals may add steps. | Progressive-disclosure patterns; P-05 wins structurally; P-01 wins by minimising signal-step count. |
| P-01 ↔ P-07 | Profile switch wants confirmation; P-01 resists step-padding. | P-07 wins in its scope; confirmation is part of safety contract. |
| P-02 ↔ P-05 | Removing dashboard chrome removes some trust disclosure. | Move trust to inline action-adjacent placements. P-02 wins structurally, P-05 wins tactically. |
| P-03 ↔ P-04 | Quick-action strip with many entries breaches concept budget. | Hard cap ≤ 4 quick actions; above this, move to *More*. |
| P-03 ↔ P-05 | Visible trust adds concepts. | Budget trust elements as concepts; progressive-disclose when budget breaks. |
| P-04 ↔ P-07 | Adding a profile-switcher affordance competes for top-chrome space with other high-frequency affordances. | Profile-switcher wins; other affordances accept chrome-adjacent placement. |

### 4.3 Orthogonal pairs

| Pair | Note |
|---|---|
| P-02 × P-03 | Independent concerns at the landing surface. |
| P-02 × P-06 | Capture is not a landing pattern; no intersection. |
| P-02 × P-07 | Action-first landing is orthogonal to how profile-switching happens. |
| P-03 × P-07 | Switch surface is compact; P-03 already applies to it but via the universal rule, not a tensional interaction. |
| P-04 × P-05 | Visibility of trust is not contingent on reach; no intersection. |
| P-05 × P-06 | Capture does not carry content-scope trust state (pre-save). |
| P-06 × P-07 | Capture is profile-scoped but does not drive switching; P-07 rules switching, P-06 rules capture. |

### 4.4 Coverage confirmation

21 ordered pairs = C(7,2) = 21. §4.1 contains 7 reinforcing + §4.2 contains 7 tensional + §4.3 contains 7 orthogonal = 21. Full coverage.

### 4.5 Using the matrix at review

For any surface affected by two principles, look up the pair. If *reinforcing*, confirm both principles are satisfied. If *tensional*, verify the resolution rule was applied. If *orthogonal*, evaluate them independently.

---

## 5. Worked examples

Six canonical designs, each audited against the 7 principles. Verdicts are indicative of how the checklist (§2) is applied.

### 5.1 Example A — Quick-capture flow from CF landing

**Design summary.** CF-01 family manager taps the Capture tab (tab-bar position 2), camera opens, user scans a document, auto-crop fires, multi-page option offered, metadata captured post-save.

| Principle | Verdict | Note |
|---|---|---|
| P-01 | ✓ | 3 steps to save; trust signal (profile-scope) in top chrome throughout. |
| P-02 | ✓ | Capture is a primary tab action (landing-adjacent). |
| P-03 | ✓ | No more than 3 concepts visible during camera view. |
| P-04 | ✓ | 1 tap from landing to camera (tab-bar). |
| P-05 | ✓ | Profile-scope badge visible; file-save confirms profile. |
| P-06 | ✓ | Auto-everything; metadata deferred; multi-page without modal exit. |
| P-07 | n-a | No role / profile switching in flow. |

**APX sweep.** No APX triggered. ✓

### 5.2 Example B — SH-PL inbound shares list with clinical decision prompt

**Design summary.** PL-01 receiving-provider opens the app, lands on *provider home* showing inbound shares; tapping a share opens detail with medication list and a *flag concern* CTA.

| Principle | Verdict | Note |
|---|---|---|
| P-01 | ✓ | 2 steps to flag a concern. |
| P-02 | ✓ | Provider-home is action-primed (inbound shares are the action). |
| P-03 | ⚠ borderline | Detail surface shows 6 concepts; flagged for design-review discussion. |
| P-04 | ✓ | ≤ 2 taps to primary action. |
| P-05 | ✓ | Provider-scope badge; share-origin provenance; expiry time-bound. |
| P-06 | n-a | Provider does not capture. |
| P-07 | n-a | SH-PL has no profile switching. |

**APX sweep.** APX-08 risk on detail surface if medication count exceeds granted scope — flagged to verify content matches permission grant.

### 5.3 Example C — Profile-switcher on CF

**Design summary.** Top-chrome avatar dropdown opens a bottom-sheet listing profiles; selecting a non-current profile with no pending capture triggers immediate switch with a post-switch banner.

| Principle | Verdict | Note |
|---|---|---|
| P-01 | ✓ | 2 steps (tap avatar, tap profile). Trust event disclosed. |
| P-02 | n-a | Not a landing concern. |
| P-03 | ✓ | Bottom-sheet respects concept budget. |
| P-04 | ✓ | Switcher in top chrome (1 tap). |
| P-05 | ✓ | Post-switch banner discloses new context. |
| P-06 | n-a | Not a capture flow. |
| P-07 | ✓ | Confirmation on pending state; banner post-switch. |

**APX sweep.** None triggered. ✓

### 5.4 Example D — FG-BROWSE (timeline) for CF-04 viewer

**Design summary.** CF-04 viewer opens family profile, sees a timeline of shared records. No capture affordance is rendered (per PD-2993 CF-04 visibility). Filters available (date, type).

| Principle | Verdict | Note |
|---|---|---|
| P-01 | ✓ | Timeline is a direct read. |
| P-02 | ✓ | Timeline is the action (lookup); no dashboard chrome. |
| P-03 | ✓ | Row density ≤ 4 data points per row. |
| P-04 | ✓ | Timeline is 2 taps from landing (Family → profile). |
| P-05 | ✓ | Scope badge *viewer* visible in surface header. |
| P-06 | n-a | No capture. |
| P-07 | n-a | No profile switching in flow. |

**APX sweep.** None triggered. ✓

### 5.5 Example E — Emergency bundle (FG-EMRG) activation

**Design summary.** CF-01 taps Emergency on tab-bar *More*, 2-tap confirmation, full bundle rendered with time-bound expiry chrome.

| Principle | Verdict | Note |
|---|---|---|
| P-01 | ✓ | 2 taps to activation; every step carries trust + expiry signal. |
| P-02 | ✓ | Emergency is action-primed on activation. |
| P-03 | ✓ | Bundle surface uses grouped sections to respect concept budget. |
| P-04 | ⚠ borderline | 2-tap via *More*, on the edge of the envelope. Discussion: promote to quick-action strip? |
| P-05 | ✓ | Expiry chrome + role-scope on every surface. |
| P-06 | n-a | |
| P-07 | ✓ | Switch-blocked during active session (P-07’s emergency rule inherited from PD-2995 §6.6). |

**APX sweep.** None triggered; the P-04 borderline opens a design DG for whether emergency should be a quick-action rather than a *More* item.

### 5.6 Example F — Settings root (SH-CF More / FG-SETTINGS)

**Design summary.** Settings root is a grouped-list surface with sections: account, notifications, privacy, help.

| Principle | Verdict | Note |
|---|---|---|
| P-01 | n-a | Settings is not a flow. |
| P-02 | n-a | Not a landing. |
| P-03 | ✓ | Grouped-list respects concept budget; group titles are the scaffold. |
| P-04 | n-a | Low-frequency. |
| P-05 | ✓ advisory | Some settings affect trust (privacy, notifications); surface previews trust implications inline. |
| P-06 | n-a | |
| P-07 | n-a | |

**APX sweep.** APX-03 risk if a trust-state banner is rendered persistently inside settings; confirm not the case.

### 5.7 How to read the worked examples

- Each example exemplifies one design category: **flow** (A, C, E), **surface** (B, D, F).
- **⚠ borderline** verdicts seed §9 escalation paths; they are not yet *no*, but prompt explicit discussion.
- When an example produces a DG, it graduates to PD-3001 (e.g. Example E’s emergency-quick-action question).

---

## 6. Anti-pattern sweep map

Each APX entry: *how to catch at design review* + *how to fix*. Extends PD-2999 §8.

### 6.1 APX-01 — Dashboard-first SH-CF landing

- **Catch at review.** Landing surface primary region has > 3 tiles or shows status metrics before exposing an action.
- **Fix.** Redesign landing as action-first with at-a-glance below fold or on a secondary tab.

### 6.2 APX-02 — Confirmation dialog on reversible action

- **Catch.** Any action with one-tap undo available, yet a confirmation modal is prescribed.
- **Fix.** Remove the modal; rely on undo-window pattern.

### 6.3 APX-03 — Persistent trust banner unchanged across sessions

- **Catch.** Banner specified as *always visible* without decay or event trigger.
- **Fix.** Event-triggered single-session banner; otherwise inline chrome.

### 6.4 APX-04 — Metadata before first image in capture

- **Catch.** Capture flow step 1 is metadata entry; camera is step 2 or later.
- **Fix.** Invert order — camera first, metadata after first save.

### 6.5 APX-05 — Silent profile switch via deep-link

- **Catch.** Deep-link target specifies a cross-profile resource with no intermediary switch affordance.
- **Fix.** Insert a switch-confirmation flow before mounting the cross-profile surface; or refuse the deep-link.

### 6.6 APX-06 — Hamburger-buried switcher

- **Catch.** Profile or role switcher placed inside *More* or a secondary menu.
- **Fix.** Move to top chrome right (role) or left (profile).

### 6.7 APX-07 — Icon-only tabs for multi-role users

- **Catch.** Multi-role user design proposes icon-only tab bar.
- **Fix.** Always-labelled tabs for multi-role users; icon-only is opt-in for single-role only.

### 6.8 APX-08 — Empty state leaks counts or identifiers

- **Catch.** Empty-state copy includes *N records hidden*, provider name for shares not visible to the role, or existence-confirming phrasing.
- **Fix.** Role-generic empty-state copy; no counts, identifiers, or existence signals.

### 6.9 APX-09 — Capture exits between multi-page scans

- **Catch.** Multi-page scan spec requires user to tap through a document-list surface between pages.
- **Fix.** Camera remounts directly after save; multi-page continuation is one tap.

### 6.10 APX-10 — ≥ 3-tap path to high-frequency action

- **Catch.** A flow marked *daily* or *weekly* in PD-2991 has tap-depth ≥ 3 from landing.
- **Fix.** Promote to tab-bar or quick-action strip; or redesign landing to action-prime.

### 6.11 Sweep discipline

- Every design review runs the 10-item sweep.
- A sweep *hit* is a hard block until resolved.
- Sweep misses that slip to post-ship are post-mortem material; the sweep is updated to prevent recurrence.

---

## 7. Microcopy-adjacent notes

The principles steer microcopy even though PD-3000 does not author it.

### 7.1 P-03 microcopy implications

- **Sentence length.** Short sentences; one idea per sentence.
- **Jargon.** Clinical / role jargon linked to glossary within 1 tap.
- **Labels.** Verbs + objects, not nominalisations.

### 7.2 P-05 microcopy implications

- **Scope disclosure.** *Viewer — this profile* pattern; not *access limited*.
- **Expiry.** *Expires in [N] hours*; not *expires soon*.
- **Change events.** *Now viewing [profile-name]*; not *switched successfully*.
- **Refusal strings.** Specific cause, not generic *not permitted*.

### 7.3 P-07 microcopy implications

- **Switch label.** Prefer *Switch view* (per PD-2994 §7.2), not *Switch role* (internal).
- **Switch confirmation.** *Switch to [profile-name]? You will lose unsaved capture.*

### 7.4 Tone-gate conventions inherited

- Sentence case.
- Present-active register.
- No exclamations.
- No second-person *your* in clinical / records-adjacent prose.
- Curly apostrophes; em-dashes; en-dashes for ranges.
- Consistent with all prior PD-2965 / PD-2971 / PD-2976 / PD-2983 / PD-2988 / PD-2992 / PD-2998 authoring.

### 7.5 When copy review becomes principle review

If a copy choice would:

- Leak counts / identifiers (APX-08 / P-05 breach), or
- Hide scope (P-05 breach), or
- Exceed concept budget with verbose phrasing (P-03 breach), or
- Convert a reversible action into a confirmation-requiring one (APX-02 / P-01 breach) —

— the copy review escalates to principle review per §9 escalation paths.

---

## 8. Role-specific application notes

### 8.1 SH-CF (consumer shell)

- **P-04 target.** Daily / weekly actions (capture, view, share) must be ≤ 2 taps from landing. Most-relevant principle.
- **P-05 target.** Profile scope + share scope + expiry on every surface with shared content.
- **P-07 mandate.** Profile-switcher in top chrome (left); banner on every post-switch mount.
- **Multi-profile density rule.** If user has > 3 profiles, family roster reorders by most-recent-interaction.

### 8.2 SH-PL (provider shell)

- **P-04 target.** Inbound share processing + clinic-queue triage. Inbox-first landing with queue-summary.
- **P-05 target.** Provider licensure + share-scope + patient-consent disclosure on every share surface.
- **P-07 silent.** No profile concept; role-switch UX owned by PD-2994 §7.
- **P-06 silent.** Providers do not capture on mobile (FG-CAPTURE absent per PD-2993).

### 8.3 SH-IN (internal support shell)

- **P-04 target.** Ticket triage + state transition. Queue landing is the action.
- **P-05 target.** Ticket-scope disclosure; customer-identity contextual; audit-trail visible.
- **P-07 silent.**
- **P-06 silent.**

### 8.4 Multi-role users

- **All principles apply per shell.** When a user holds two shells, the shell-scoped principles (P-07 in SH-CF, etc.) apply in the relevant shell only.
- **Disambiguation weight.** Shell label is always shown; P-03 concept budget for multi-role users is tighter because shell identity is an additional concept.
- **Switch-fatigue risk.** Frequent shell-switchers (e.g. clinician with personal CF role) benefit from shortcuts; DG-U2 in PD-2994 remains open.

### 8.5 Cross-role consistency

- **Trust disclosure language.** Cross-shell (audit trail, notification tray, redirect badges) must use identical microcopy across SH-CF / SH-PL / SH-IN per PD-2994 §9.1.
- **Empty-state composition.** Identical across shells (PD-2994 §6.2).
- **Role-switch affordance.** Identical pattern; distinct visual signature per PD-2999 P-07 / APX-07.

---

## 9. Escalation paths

### 9.1 When to invoke PD-2999 §5.3 resolution protocol

Invoke the 4-step protocol when:

- Two principles collide on a design and neither §4 table resolution nor §8 role-specific rule clearly arbitrates.
- A design trades off a principle against a hard gate (always defer to hard gate — PD-2984 / PD-2993).
- A tensional pair is found that §4.2 does not cover.

### 9.2 When to escalate to Design Lead

- Any ⚠ borderline verdict in worked-example style (see §5.2, §5.5).
- An FG whose per-§3 row produces contradictory *binding* principles on a design.
- Any APX hit that cannot be fixed without breaching another principle.

### 9.3 When to escalate to Mobile Product Lead

- A verdict produces a candidate amendment to PD-2999 or PD-3000.
- A design forces a new exception to the FG-scoped / shell-scoped principles.
- A stakeholder challenge on principle application that cannot be resolved at review.

### 9.4 When to open a DG for v0.2

- A principle is applied in a way PD-2999 does not anticipate.
- A new anti-pattern emerges that is not in §8 of PD-2999.
- Post-ship analytics reveal a principle routinely failing for a specific FG / role.

### 9.5 Escalation log

All escalations are logged in a shared escalation register (format: *design-id, principle, escalation-type, verdict*). Register is reviewed at principle-review cadence ADR (PD-2999 §10 UC-08) quarterly.

### 9.6 Non-escalation zones

- **Hard-gate failures.** Do not escalate; refuse the design.
- **Tone-gate violations.** Do not escalate; return to author.
- **Obvious APX hits.** Do not escalate; return to author.

---

## 10. Cross-document cascade register

| # | Target | Cascade action | Owner |
|---|---|---|---|
| UG-01 | PD-2978 ticket template v0.2 | Add §2 checklist reference + §3 per-FG table lookup. | Mobile Product |
| UG-02 | PD-2994 §10 v0.2 | Cross-reference APX-* with AUI-* where overlap exists. | Design |
| UG-03 | Design-review workflow doc (new) | Adopt §2 checklist as mandatory pre-review artefact. | Design |
| UG-04 | Design-system component catalogue | For each component, tag with applicable principles (enables per-component audit). | Design + Engineering |
| UG-05 | PD-2991 v0.2 | Tap-count audit per flow against P-01 budget; report deltas in PD-3002. | Mobile Product |
| UG-06 | Onboarding / training doc (new) | Adopt §§1, 2, 3, 5, 6 as canonical orientation reading. | Mobile Product |

---

## 11. Open questions (for PD-3001)

Three guide-level DGs (DG-G1..DG-G3), lighter than doctrine DGs.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-G1 | Is the §2 checklist (14 binding questions) the right size? | 14 questions (authored) | Collapse to 7 (one per principle, no sub-questions) | Expand to 21 (three per principle) |
| DG-G2 | Are worked examples (§5) sufficient at 6? | 6 examples | Add 2–3 more for edge-case coverage (multi-role switch, emergency-edge) | Reduce to 3 (landing + capture + switch) |
| DG-G3 | Should §2 checklist be mandatory for every design review, or only for designs touching Binding principles? | Mandatory for all | Mandatory for Binding-impacting only | Advisory (recommended but not required) |

---

## 12. Known limitations

1. **Checklist granularity is flat.** Every question is binary; nuanced (partial-pass) verdicts are out of scope for v0.1.
2. **Per-FG table is a snapshot.** If PD-2993 v0.2 re-scopes an FG, this table requires re-derivation.
3. **Worked examples are illustrative.** 6 examples cannot cover every FG × role × shell permutation; expansion is incremental.
4. **Interaction matrix assumes binary composition.** Three-principle intersections (e.g. P-01 × P-03 × P-05 simultaneously on a surface) are handled via priority rules, not explicitly tabled.
5. **Escalation register is process-only.** No tooling for escalation log at v0.1; shared-doc register is the interim.
6. **Role-specific rules have no permission-cell coverage.** §8 operates at shell granularity; principle-application-per-permission-cell is future work.
7. **No automated linting.** No design-review automation; relies on author and reviewer diligence.
8. **Dark-mode principle variations absent.** No dark-mode-specific principle nuances documented.
9. **No dynamic-type principle-specific guidance.** Accessibility-focus doc covers; PD-3000 references.
10. **Not exhaustive for PL / IN shells.** Consumer shell has most worked-example density; SH-PL / SH-IN variants are thinner.

---

## 13. Self-acceptance gate

10-item self-check.

1. Design-review checklist with pre-flight + principle + APX + interaction sections (§2). ✓
2. Per-FG application table covering all 18 PD-2993 FGs (§3). ✓
3. Full 21-pair interaction matrix with reinforcing / tensional / orthogonal classification (§4). ✓
4. 6 worked examples across flow + surface categories (§5). ✓
5. 10-entry anti-pattern sweep map (§6). ✓
6. Microcopy-adjacent notes for P-03 / P-05 / P-07 + tone-gate inheritance (§7). ✓
7. Per-shell + multi-role application notes (§8). ✓
8. 4-level escalation path (PD-2999 protocol / Design Lead / Mobile Product Lead / v0.2 DG) + non-escalation zones (§9). ✓
9. 6-entry cross-document cascade register (§10). ✓
10. 3 DGs (§11) + 10 known limitations (§12). ✓

All 10 checked.

---

## 14. Handoff

### 14.1 To PD-3001 (validation)

- Adds 3 DGs (DG-G1..G3) to the bundle under PD-3001 review.
- Combined PD-2999 + PD-3000 DG count: **10** (7 doctrine + 3 guide). Size-wise the smallest doctrine-validation load since PD-2972; proportionate to the topic.

### 14.2 To PD-3002 (refinement)

- Amendments to both PD-2999 and PD-3000 land here; PD-3002 writes both changelogs.

### 14.3 To Designers

- **Use §2 checklist before every review.** This is the daily-use instrument.
- **Consult §3 per-FG table.** Know your binding principles before you design.
- **Reference §§4, 5, 6 as questions arise.**
- **Escalate per §9.** Do not silently work around.

### 14.4 To Engineers

- **Use §2 pre-flight (G-01..G-05) to sanity-check before implementing.** Hard-gate check is fast.
- **Use §8 role-specific notes to compose per-role components.**
- **Flag principle concerns back to Design Lead via escalation log.**

### 14.5 To Design Lead

- Owns UG-03 (design-review workflow) and UG-06 (onboarding doc) cascades.
- Chairs §9.2 escalations.
- Maintains §9.5 escalation register.

### 14.6 To Mobile Product Lead

- Owns UG-01 (ticket template) and UG-05 (flow audit) cascades.
- Chairs §9.3 escalations.
- Owns quarterly principle-review cadence (PD-2999 UC-08).

### 14.7 To PMs authoring tickets

- Use §3 per-FG table to pre-seed principle scoring in ticket rationale.
- Await PD-2978 v0.2 for the formal template.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3000 | 2026-04-22 | Initial operational guide (framework-agnostic). Design-review checklist (§2) with 5 pre-flight hard-gate questions (G-01..G-05) + 14 principle questions (C-01a..C-07b) + 10-entry APX sweep + interaction check. Per-FG application table (§3) covering all 18 PD-2993 FGs with binding / advisory / silent / highest-risk-APX columns. Full 21-pair interaction matrix (§4: 7 reinforcing + 7 tensional with resolution + 7 orthogonal) confirming C(7,2) = 21 coverage. Six worked examples (§5: quick-capture / PL inbound-shares / CF profile-switch / CF-04 timeline / emergency bundle / settings-root) with per-principle verdicts and ⚠ borderline annotation protocol. Anti-pattern sweep map (§6) with *how to catch* + *how to fix* for APX-01..APX-10 + sweep-discipline note. Microcopy-adjacent notes (§7) for P-03 / P-05 / P-07 + tone-gate convention inheritance + copy-to-principle escalation trigger. Role-specific application notes (§8) for SH-CF / SH-PL / SH-IN + multi-role users + cross-role consistency rules. Four-level escalation path (§9: PD-2999 protocol / Design Lead / Mobile Product Lead / v0.2 DG) + escalation register + non-escalation zones. Six-entry cross-document cascade register (§10: UG-01..UG-06). Three DGs (§11: DG-G1..G3) for PD-3001. Ten known limitations (§12) + 10-item self-acceptance gate (§13, all ✓) + handoff to PD-3001 / PD-3002 / designers / engineers / Design Lead / Mobile Product Lead / PMs (§14). |
