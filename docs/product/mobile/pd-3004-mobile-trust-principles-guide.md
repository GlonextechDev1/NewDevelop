# PD-3004 — Mobile Trust Principles Reference Guide

> **Parent story:** [PD-3003 — Task 1.8 — Define Mobile Trust Principles](https://glonextech.atlassian.net/browse/PD-3003)
> **Subtask:** [PD-3004 — Create Reference Guide for Applying Mobile Trust Principles](https://glonextech.atlassian.net/browse/PD-3004)
>
> **Role of this document.** PD-3004 is the operational companion to the PD-3005 trust principles register. It translates the 7 trust principles (T-01..T-07) and 16 anti-patterns (TPX-01..TPX-16) into day-to-day artefacts: a design-review checklist, a per-feature-group (FG) application table, worked examples, a TPX sweep map, microcopy-adjacent notes, role-specific application notes, escalation paths, a cascade register, and 3 guide-level DGs (DG-G1..DG-G3) for PD-3007 validation.
>
> **Upstream anchors.**
> - [PD-3005 — Mobile Trust Principles Register (v0.1)](./pd-3005-mobile-trust-principles-register.md) — principle doctrine, anti-patterns, signals.
> - [PD-2999 — Mobile UX Principles Register (v0.1)](./pd-2999-mobile-ux-principles-register.md) — soft-gate register, P-01..P-07, APX-01..APX-10.
> - [PD-3000 — Mobile UX Principles Guide (v0.1)](./pd-3000-mobile-ux-principles-guide.md) — operational companion for UX principles; this guide follows the same shape.
> - Hard gates: PD-2984 permissions, PD-2993 visibility, PD-2995 enforcement.
> - Product strategy: PD-2970 pillars, PD-2976 exclusions, PD-2983 roles, PD-2988 intents, PD-2991 flows, PD-2994 UI architecture.
>
> **Sibling subtasks under PD-3003:** PD-3005 (register — Done), PD-3007 (validation — pending), PD-3006 (refinement — pending).

---

## 1. Purpose + scope

### 1.1 What this guide is

1. A **design-review checklist** operators use to refuse or accept candidate mobile surfaces on trust grounds.
2. A **per-FG application table** binding each of the 18 mobile FGs to the trust principles that apply and the primary TPX risks to watch for.
3. **Six worked examples** showing end-to-end application of PD-3005 across representative flows.
4. A **TPX sweep map** that enumerates TPX-01..TPX-16 against surface classes and signals authors use to detect them.
5. **Microcopy-adjacent notes** — string-shape templates per principle (defers exact copy to tone-gate conventions; specifies semantic shape).
6. **Role-specific application notes** across CF-01..CF-04 (PD-2983) and PL / IN roles.
7. **Escalation paths** for refusals and cross-register collisions.
8. A **cross-document cascade register** keyed to PD-3005 and PD-2999 version bumps.
9. **Three DGs (DG-G1..DG-G3)** for PD-3007 validation of this guide.

### 1.2 What this guide is NOT

- **Not a restatement of PD-3005.** Doctrine, rationale, and testable signals live upstream; this guide references by ID.
- **Not a microcopy catalogue.** Exact strings live in tone-gate convention docs; this guide specifies semantic shape only.
- **Not a visual design system spec.** Component structure, tokens, and chrome live in PD-2994 and the design-system catalogue.
- **Not a ticket backlog.** Cascade items are listed here; ticket creation is owned by PMs using the PD-2978 ticket template.
- **Not a validation playbook.** Stakeholder validation lives in PD-3007.

### 1.3 How to use this guide

- **Design review (day-to-day).** §§2–3 are the primary artefacts. §2 is the 1-page checklist; §3 is the per-FG lookup table.
- **Worked review of a new surface.** §4 worked examples cover the six recurring surface classes; use the nearest analogue.
- **When something smells wrong.** §5 TPX sweep map tells you which anti-pattern is being tripped and the refusal rationale.
- **Copy review.** §6 microcopy-adjacent notes give the string-shape; hand final strings to tone-gate authors.
- **Role-nuanced flows.** §7 role-specific application notes cover CF / PL / IN role differences.
- **When a review is contested.** §8 escalation paths define arbitration.

### 1.4 Audience

- **Primary.** Designers + design reviewers, mobile engineers doing UI reviews.
- **Primary.** PMs scoring new tickets against trust principles (PD-2978 template).
- **Secondary.** QA authoring test plans against §5 signals.
- **Secondary.** Accessibility Lead auditing trust-rendering for non-visual cues.
- **Tertiary.** Clinical Advisor spot-reviewing medical-content flows.

### 1.5 Conventions inherited

- **Tone-gate.** Sentence case, present-active, no exclamations, curly apostrophes, em-dashes, no second-person in clinical prose.
- **Schema.** 9-field per-principle schema (PD-3005 §3) and identical citation shape (P-NN / T-NN / TPX-NN / APX-NN / DG-*).
- **Trust-wins-in-scope** (PD-3005 §9) is assumed at every checklist item.

---

## 2. Design-review checklist — 1 page

Run this checklist on every mobile surface before approval. A single failure is a refusal.

### 2.1 Hard-gate gates (5)

- **HG-1.** Permission authority: every action the surface exposes is allowed by PD-2984 for the active role.
- **HG-2.** Visibility verb: every affordance renders as *shown* / *hidden* / *disabled with rationale* per PD-2993; no unlabelled greyed state.
- **HG-3.** Enforcement fidelity: every client-side render is backed by a server-side enforcement per PD-2995.
- **HG-4.** Refuse-on-null: record-render refuses rather than displays *unknown* for permission / visibility fields.
- **HG-5.** Deep-link safety: any cross-profile or cross-scope deep-link entry goes through disclosure (T-01, TPX-05).

### 2.2 Trust-principle gates (7)

- **T-01.** Active profile indicator visible on every SH-CF surface; post-switch banner on profile change.
- **T-02.** Every rendered record declares owner (profile + creator + custodian as applicable); no null-owner renders.
- **T-03.** Any medical artefact renders a state label (draft / final / superseded) within 2 seconds of view; label is multi-cue (colour + icon + text), not colour-only.
- **T-04.** Every record on a scope-relevant surface carries a scope badge (private / shared / visible); scope is inline, above the fold.
- **T-05.** Every destructive action is reversible (undo-toast) or confirmed (consequence preview); no one-tap irreversible destruction.
- **T-06.** Every record detail surface exposes inline provenance; audit-trail reachable in ≤ 2 taps.
- **T-07.** Every time-bounded grant renders an expiry clock + revoke affordance; decay colour at T-24h and T-1h.

### 2.3 TPX sweep (16)

Quick scan — see §5 for the full sweep map. Any TPX hit = refusal.

- **Indicators + profile.** TPX-01 (profile only in *More*), TPX-02 (icon-only profile), TPX-05 (silent profile switch via deep-link).
- **Ownership.** TPX-03 (null owner), TPX-04 (truncated owner).
- **Medical state.** TPX-06 (colour-only draft/final), TPX-07 (state label in accordion), TPX-08 (final without provenance).
- **Scope.** TPX-09 (scope hidden in tab or below fold), TPX-10 (private / shared badge identical).
- **Destructive.** TPX-11 (swipe delete without undo), TPX-12 (confirm without consequence preview).
- **Provenance.** TPX-13 (provenance on long-press only), TPX-14 (truncated provenance, no expand).
- **Expiry.** TPX-15 (expiry inside provenance expansion), TPX-16 (time-bounded rendered as permanent).

### 2.4 Cross-register composition check (5)

- **CRC-1.** If the surface is in-scope for any trust principle, **trust wins** in the event of UX-principle tension (PD-3005 §9).
- **CRC-2.** If trust concept density pressures P-03 (cognitive load), apply progressive disclosure (inline ≤ 2 provenance fields + 1-tap audit-trail).
- **CRC-3.** If T-05 safety pressures P-01 (fewer steps), prefer reversible (undo-toast) over confirmed (modal) wherever server contract permits.
- **CRC-4.** If the surface binds a UX APX-03 / APX-05 / APX-08 case, the TPX cross-link in §5.6 replaces ad-hoc refusal text.
- **CRC-5.** If ambiguous after applying §§CRC-1..CRC-4, escalate per §8.

### 2.5 Checklist footer — refusal or accept

- **Refuse** on any HG-*, T-*, or TPX-* failure. Refusal rationale cites the gate ID and PD-3005 / PD-2999 anchor.
- **Accept** once all HG-*, T-*, TPX-*, and CRC-* items pass. Record reviewer + date + cited artefact in the review log.

---

## 3. Per-FG application table

Eighteen mobile FGs from PD-2994 / PD-2988 / PD-2991. For each FG: binding trust principles, primary TPX risks, composition notes.

| FG | Shell | Binding trust principles | Primary TPX risks | Composition notes |
|---|---|---|---|---|
| FG-VAULT (profile root) | SH-CF | T-01, T-02 | TPX-01, TPX-02, TPX-03 | Profile chrome persistent; owner on every card. |
| FG-PROFILE (profile detail) | SH-CF | T-01, T-02, T-06 | TPX-01, TPX-03, TPX-13 | Provenance inline; audit-trail ≤ 2 taps. |
| FG-CAPTURE (add record) | SH-CF | T-01, T-02, T-04 | TPX-01, TPX-09, TPX-10 | Scope preview before commit; active-profile confirmation. |
| FG-MEDS (medications) | SH-CF | T-01, T-02, T-03, T-04, T-06 | TPX-06, TPX-07, TPX-08, TPX-13 | Draft chrome persistent; state + provenance always visible. |
| FG-CLINICAL (clinical records) | SH-CF | T-01, T-02, T-03, T-04, T-06 | TPX-06, TPX-07, TPX-08, TPX-13 | Draft/final state authoritative; medical artefact render refuses without state. |
| FG-BROWSE (record browse) | SH-CF | T-01, T-02, T-03 (medical subset), T-04 | TPX-03, TPX-09, TPX-10 | List surfaces: owner + scope in primary row slot. |
| FG-INBOX (inbound records) | SH-CF | T-02, T-03 (medical subset), T-04, T-06, T-07 | TPX-03, TPX-08, TPX-15, TPX-16 | Source provenance + expiry if time-bounded. |
| FG-SHARE-OUT (outgoing share) | SH-CF | T-01, T-02, T-04, T-06, T-07 | TPX-09, TPX-10, TPX-15, TPX-16 | Scope preview pre-commit; expiry picker visible; revocation affordance post-share. |
| FG-SHARE-IN (inbound share) | SH-CF | T-02, T-04, T-06, T-07 | TPX-15, TPX-16, TPX-13 | Origin consent + expiry inline; audit-trail ≤ 2 taps. |
| FG-SHARE-AUDIT (share audit) | SH-CF | T-04, T-06, T-07 | TPX-13, TPX-14, TPX-15 | Full-fidelity provenance; expiry + revocation affordance per entry. |
| FG-EMRG (emergency bundle) | SH-CF | T-01, T-04, T-07 | TPX-15, TPX-16, TPX-09 | Expiry clock mandatory + decay colour; revocation ≤ 1 tap (trust-tightened). |
| FG-AUDIT-UI (audit trail) | SH-CF | T-06, T-07 | TPX-13, TPX-14 | Chronological + filterable; full provenance per entry. |
| FG-SETTINGS (preferences) | SH-CF | T-01, T-05 | TPX-11, TPX-12 | Destructive actions (delete profile, unpair device) require confirmation + preview. |
| FG-PROVIDER-LIST (PL) | SH-PL | T-02, T-06 | TPX-03, TPX-13 | Provider-side; no profile chrome (SH-PL). |
| FG-PROVIDER-DETAIL (PL) | SH-PL | T-02, T-03, T-06 | TPX-06, TPX-08, TPX-13 | Clinical detail surface; full provenance mandatory. |
| FG-PROVIDER-ACTIONS (PL) | SH-PL | T-03, T-05, T-06 | TPX-08, TPX-11, TPX-12 | Draft/final state authoritative; destructive actions confirmed. |
| FG-INST-LIST (IN) | SH-IN | T-02, T-06 | TPX-03, TPX-13 | Institutional operator; no profile chrome (SH-IN). |
| FG-INST-AUDIT (IN) | SH-IN | T-06, T-07 | TPX-13, TPX-14 | Full-fidelity provenance + audit trail mandatory. |

### 3.1 Coverage notes

- 18 FGs covered; each FG binds ≥ 2 trust principles.
- T-02 (ownership) and T-06 (provenance) are the two most widely binding principles (universal + near-universal), as expected from §10 of PD-3005.
- T-05 (destructive safety) binds wherever destructive actions exist (FG-SETTINGS, FG-PROVIDER-ACTIONS, plus any FG that exposes delete / archive / revoke).

---

## 4. Worked examples

Each example: context → surfaces → binding principles → walk-through → verdict.

### 4.1 Example A — Capture a medication record (FG-CAPTURE + FG-MEDS)

- **Context.** CF-01 adds a medication to a child profile.
- **Binding principles.** T-01 (active profile), T-02 (ownership), T-03 (draft state at capture), T-04 (scope preview), T-05 (cancel is destructive of draft).
- **Walk-through.**
  - Capture surface: profile chrome *Now viewing [child-name]* persistent (T-01).
  - Record fields include *Owner: [child-name]* pre-filled + *Captured by [CF-01]* provenance (T-02, T-06 substrate).
  - State chrome: *Draft — not clinically released* (T-03); finalisation flow separate and explicit.
  - Scope preview before commit: *Private to this profile. Shared with: none.* (T-04).
  - Cancel: soft-cancel with undo-toast (*Draft discarded — undo*) for 5 seconds; hard-confirm only after undo window (T-05).
- **TPX sweep.** TPX-01/02 avoided (profile chrome visible). TPX-03 avoided (owner pre-filled). TPX-06/07 avoided (state multi-cue + inline). TPX-09/10 avoided (scope preview). TPX-11 avoided (undo-toast on cancel).
- **Verdict.** Accept.

### 4.2 Example B — Share a record to a provider (FG-SHARE-OUT)

- **Context.** CF-01 shares a lab result with a provider for 7 days.
- **Binding principles.** T-01, T-02, T-04, T-06, T-07.
- **Walk-through.**
  - Share sheet opens with profile chrome (T-01) and record owner reminder *Belongs to [profile-name]* (T-02).
  - Scope preview: *Shared with [provider-name] — 1 record — 7 days* (T-04).
  - Expiry picker visible + default sensible (T-07).
  - On commit: audit entry *Shared by [CF-01] on [date] with [provider] until [date+7d]* (T-06).
  - Post-share surface: revocation affordance *Revoke share* ≤ 1 tap; expiry clock visible; decay colour at T-24h (T-07).
- **TPX sweep.** TPX-09/10 avoided. TPX-15/16 avoided (expiry inline). TPX-12 absent (no over-confirmation; the commit itself is the confirmation).
- **Verdict.** Accept.

### 4.3 Example C — Inbound medical record from provider (FG-INBOX + FG-SHARE-IN)

- **Context.** CF-01 receives a prescription from a provider.
- **Binding principles.** T-02, T-03 (medical), T-04, T-06, T-07.
- **Walk-through.**
  - Inbox row: *From [provider-name] — Prescription — [profile-name]* (T-02 owner + T-06 source).
  - On tap → detail surface with state chrome: *Draft — pending clinical release* or *Final — released [date] by [provider]* (T-03).
  - Scope badge: *Shared by [provider] with this profile — visible to CF-01..CF-02 — read-only* (T-04).
  - Provenance row visible inline (T-06); audit-trail ≤ 2 taps.
  - Expiry: if time-bounded (rare for prescriptions), T-07 binds; otherwise absent.
- **TPX sweep.** TPX-03/08/09/13/15/16 avoided.
- **Verdict.** Accept.

### 4.4 Example D — Destructive action with undo (FG-SETTINGS unpair device)

- **Context.** CF-01 unpairs a device.
- **Binding principles.** T-05 (central), T-06 (provenance of the unpair event).
- **Walk-through.**
  - Settings row → tap *Unpair device* → consequence preview modal: *This stops sync from [device-name]. Records remain on the server. You can re-pair later.* (T-05 consequence preview).
  - Confirm → action executes. Undo-toast *Unpaired — undo* 5-second window (T-05 reversible preferred).
  - Audit entry logged (T-06).
- **TPX sweep.** TPX-11/12 avoided.
- **Verdict.** Accept.

### 4.5 Example E — Emergency bundle (FG-EMRG)

- **Context.** CF-01 enables an emergency access bundle for 24 hours.
- **Binding principles.** T-01, T-04, T-07 (central).
- **Walk-through.**
  - Enable surface: profile chrome visible (T-01); scope preview *Emergency bundle — visible via QR + short code for 24 hours* (T-04).
  - Expiry picker visible; default 24h; max 72h per policy (T-07).
  - On commit: post-commit surface shows expiry clock prominently; decay colour amber at T-24h start (already amber since 24h default) and red at T-1h.
  - Revocation *Revoke emergency bundle* ≤ 1 tap (trust-tightened per DG-T6 default; T-07 revoke affordance).
- **TPX sweep.** TPX-15/16 avoided.
- **Verdict.** Accept.

### 4.6 Example F — Role-switch mid-flow (FG-PROFILE → FG-VAULT → FG-CAPTURE)

- **Context.** CF-01 is mid-capture on profile A; a deep-link opens profile B.
- **Binding principles.** T-01 (central, disclosure), T-02 (ownership before and after), PD-2999 P-07 (safe switching).
- **Walk-through.**
  - Mid-capture state: draft saved as *Draft in [profile-A]*.
  - Deep-link handler: intermediary modal *Switch to [profile-B]? Your draft in [profile-A] is saved.* (T-01 + P-07).
  - Confirm → profile switch + banner *Now viewing [profile-B]* on mount.
  - Return path: *[profile-A]* chip in post-switch surface; draft recoverable.
- **TPX sweep.** TPX-05 avoided (no silent switch). TPX-01 avoided.
- **Verdict.** Accept.

### 4.7 Cross-example synthesis

- **Common trust pattern.** Scope preview pre-commit + audit entry post-commit + provenance inline + expiry for time-bounded grants.
- **Common refusal.** TPX-11 (no undo on destructive) and TPX-15/16 (expiry invisible or absent).
- **Common composition.** T-01 × T-02 × T-04 at capture; T-04 × T-06 × T-07 at share.

---

## 5. TPX sweep map

For every TPX-01..TPX-16: surface classes where it arises + detection signals + refusal rationale.

### 5.1 Identity + profile anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-01 profile only in *More* | SH-CF nav polish; bottom-tab redesigns | Screenshot audit: profile indicator absent from header / top-chrome on any SH-CF surface. | Active profile must be persistently visible per T-01. |
| TPX-02 icon-only indicator | Compact header designs on narrow screens | Screenshot audit: profile chrome has avatar, no name, for a multi-profile user. | Ambiguity risk with multi-profile users per T-01; icon alone is not disambiguating. |
| TPX-05 silent profile switch via deep-link | Deep-link handlers, notification routing, share-receive handlers | Code review of deep-link router: no disclosure modal; post-switch banner absent. | T-01 mandates disclosure on cross-profile transitions; also PD-2999 APX-05. |

### 5.2 Ownership anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-03 null owner render | Legacy / migrated records, inbox handlers | CI unit test: record-render path tolerates null owner; field renders as *—* / *unknown*. | T-02 mandates refuse-on-null owner; render must refuse rather than display unknown. |
| TPX-04 truncated owner no expand | Fixed-width layouts, long profile names | Screenshot audit: owner string visually truncated with no tooltip, no expand. | T-02 mandates ownership be fully reachable; truncation without expansion breaks the contract. |

### 5.3 Medical state anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-06 colour-only draft/final | Visual polish passes | Accessibility audit: state distinction conveyed only via colour; fails greyscale test. | T-03 mandates multi-cue distinction; colour-only fails a11y and ambiguity tests. |
| TPX-07 state label in accordion | Dense clinical surfaces | UX audit: state label not visible in default-collapsed view; requires disclosure. | T-03 mandates state label visible within 2 seconds of surface view. |
| TPX-08 final without provenance | Finalisation flows that strip provenance at state change | CI unit test: final-state render path does not include release provenance. | T-03 × T-06 composition: final medical artefacts must include release provenance. |

### 5.4 Scope anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-09 scope hidden | Dense list surfaces, secondary-tab patterns | UX audit: scope visible only on tab change or below-fold scroll. | T-04 mandates scope inline above the fold on every record-rendering surface. |
| TPX-10 identical badges | Design-system placeholder badges | Visual audit: private and shared records render with identical badges distinguished only by text. | T-04 mandates visually distinct scope states; text-only differentiation fails glance-readability and a11y. |

### 5.5 Destructive-action anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-11 swipe-delete no undo | Mobile-idiomatic gesture libraries | Code review: swipe-to-delete handler has no undo-toast wiring. | T-05 mandates reversible destructive actions or explicit confirmation; swipe + no undo violates both. |
| TPX-12 confirm without preview | Generic confirmation dialog libraries | UX audit: confirmation dialog reads *Are you sure?* with no consequence text. | T-05 mandates consequence preview on confirmation; generic prompts do not communicate intent. |

### 5.6 Provenance anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-13 provenance on long-press | Dense list surfaces pushing provenance to secondary gestures | UX audit: provenance inaccessible in default render; requires long-press / secondary menu. | T-06 mandates inline provenance; long-press-only hides it behind an undiscoverable gesture. |
| TPX-14 truncated provenance no expand | Fixed-width layouts | Screenshot audit: *by …* truncation visible with no expand affordance. | T-06 mandates reachability; truncation without expansion breaks the contract. |

### 5.7 Expiry anti-patterns

| TPX | Arises in | Detection signals | Refusal rationale |
|---|---|---|---|
| TPX-15 expiry in expansion only | Over-consolidated provenance panels | UX audit: expiry clock not in default render; only visible on audit-trail open. | T-07 mandates inline expiry on time-bounded grants. |
| TPX-16 time-bounded as permanent | State mapping bugs, default template shortcuts | CI unit test: grant with expiry field renders without expiry chrome. | T-07 mandates expiry rendering; rendering as permanent is a safety contract violation. |

### 5.8 Cross-links to PD-2999 APX

- **TPX-01..TPX-02 × APX-03** (persistent unchanged trust banner in PD-2999): APX-03 covers the inverse — a banner that persists and goes unnoticed; TPX-01/02 cover the banner being missing or ambiguous. Both patterns are refused.
- **TPX-05 × APX-05** (silent profile switch): same pattern; PD-2999 APX-05 remains in the UX register as the universal form; TPX-05 is the trust-specific citation. Refusal cites both.
- **TPX-09 / TPX-15 × APX-08** (empty state leaks counts / identifiers): related in that both concern a surface hiding trust-relevant information; refusal cites the most specific TPX / APX.

### 5.9 Detection tooling

- **CI-enforceable TPX-* (3).** TPX-03, TPX-11, TPX-16 have unit-testable shapes. QA owns.
- **Design-review TPX-* (10).** TPX-01, TPX-02, TPX-04, TPX-06, TPX-07, TPX-09, TPX-10, TPX-12, TPX-13, TPX-14, TPX-15. Covered by §2.3 checklist.
- **Clinical-advisor TPX-* (3).** TPX-06, TPX-07, TPX-08. Advisor spot-checks during validation cycles.

---

## 6. Microcopy-adjacent notes

String-shape templates. Final copy is a tone-gate author concern; this section specifies semantic shape only.

### 6.1 Identity + profile

- *Now viewing [profile-name]* — present-active, scope-bound. Never *switched successfully* / *you are now viewing …*.
- *Switch to [profile-name]? Your draft in [current-profile] is saved.* — intermediary modal on deep-link switches.

### 6.2 Ownership

- *Belongs to [profile-name]* — first ownership field.
- *Created by [user-name] on [date]* — creator provenance.
- *Held by [custodian-name]* — custodian-different-from-owner case.

### 6.3 Medical state

- *Draft — not clinically released* — draft state banner.
- *Final — released [date] by [provider]* — final state banner with provenance.
- *Superseded by version [n] on [date]* — superseded state (history).

### 6.4 Scope

- *Private to this profile* — private.
- *Shared with [N] provider(s) — tap to see* — shared-with-provider count (protects identifiers per PD-2999 APX-08).
- *Shared with family, read-only* — family read-only.
- *Visible via emergency bundle — [N] hours remaining* — emergency-visibility tie-in with T-07.

### 6.5 Destructive actions

- *Deleted — undo* — undo-toast.
- *Remove [record] permanently? This cannot be undone.* — irreversible confirmation modal.
- *Revoke share with [provider]? They will lose access immediately.* — revocation confirmation.

### 6.6 Provenance

- *Shared by [user] on [date] with [scope] until [expiry]* — complete share provenance (T-06 × T-07).
- *Captured by [user] on [date] from [source]* — capture provenance.
- *See full history* — audit-trail affordance label.

### 6.7 Expiry

- *Expires in [N] hours* — short-horizon grants.
- *Expires [absolute date + time]* — long-horizon grants.
- Dual-display permitted for long-horizon grants nearing expiry (both relative + absolute).

### 6.8 Tone-gate notes

- All strings present-active, sentence case.
- Curly apostrophes + em-dashes.
- No exclamations.
- *“Your”* avoided in clinical prose (e.g. *“your record”* → *“this record”*).

---

## 7. Role-specific application notes

Roles from PD-2983 / PD-2988. Trust principles apply equally; operational levers differ per role-visibility + capability.

### 7.1 CF roles (SH-CF consumer family)

- **CF-01 primary.** Full write + share authority. All 7 trust principles apply unattenuated. Revocation + destructive paths reachable.
- **CF-02 secondary.** Write to shared-scope records; no account-level destructive. T-05 applies to content-level actions only.
- **CF-03 read-only family.** No write; trust surfaces render in read-only variants (e.g. share button absent, not disabled-grey per PD-2993). T-05 not user-facing for this role.
- **CF-04 viewer.** Read-only on explicitly-shared records. T-04 scope badges are especially important (viewer needs to know scope of every record they can see). T-02 ownership always visible.

### 7.2 PL roles (SH-PL provider)

- **PL-01 provider.** Write to clinical artefacts within their scope; T-03 draft/final authority lives here. Finalisation flows have additional provenance (T-06) requirements.
- **PL-02 provider-staff.** Write within scope but T-03 finalisation typically escalated to PL-01.
- **PL-03 read-only collaborator.** Read-only; trust surfaces render in read-only variants.

### 7.3 IN roles (SH-IN institution)

- **IN-01 institutional admin.** Audit authority; FG-INST-AUDIT primary. T-06 × T-07 primary; T-01/T-02/T-03 secondary (institutional view is aggregate, not profile-level).
- **IN-02 institutional auditor.** Read-only on institutional audit. T-06 × T-07 primary.

### 7.4 Role composition

- Trust rendering must adapt to role view but not weaken. A viewer who sees a shared record must still see full scope + ownership + provenance; the difference is that write-affordances are absent.
- Never use role-visibility as a reason to suppress trust principles. Scope + ownership + provenance are substrate, not chrome.

---

## 8. Escalation paths

### 8.1 Design-review refusal

- **Refusal.** Reviewer cites failed gate (HG-*, T-*, TPX-*, or CRC-*) + PD-3005 / PD-2999 anchor. Author revises.
- **Contested refusal.** Author requests arbitration. Reviewer + author bring artefact to Design Lead. Decision logged in design-review escalation log.

### 8.2 Cross-register collision

- **Routine tension** (§6.1 of PD-3005). Apply resolution rules inline; no escalation needed.
- **Novel tension.** Not previously documented. Reviewer + author draft a short resolution memo + open a DG for the next PD-3007 / PD-3006 cycle.
- **Trust vs UX deadlock.** Design Lead + Privacy / Compliance Lead arbitrate. Default per PD-3005 §9: trust wins in-scope.

### 8.3 Clinical-safety escalation

- **Trigger.** Any medical artefact rendering failure (T-03, TPX-06/07/08).
- **Path.** Reviewer flags to Clinical Advisor + Privacy / Compliance Lead within the same review cycle. If unresolved, decision escalates to Mobile Product Lead + Clinical Advisor within 48 hours.

### 8.4 Amendment proposals from review

- **If refusal pattern recurs** across ≥ 3 reviews, reviewer files a proposed amendment for the next PD-3006 cycle (principle clarification, new TPX entry, per-FG binding update).

---

## 9. Cross-document cascade register

Guide-level cascades (separate from PD-3005 §11).

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CG-01 | PD-3005 | Report back TPX additions / refinements from recurring design-review patterns. | Every PD-3006 cycle. |
| CG-02 | PD-2999 / PD-3000 | Keep APX ↔ TPX cross-links current in §5.6. | Every MINOR of either register. |
| CG-03 | PD-2994 | Propose AUI trust-rendering components (ownership row, draft chrome, scope badge, expiry chrome, provenance expansion). | v0.2. |
| CG-04 | PD-2978 ticket template | Incorporate §2 checklist into the ticket-template self-scoring section. | First use post-PD-3007 graduation. |
| CG-05 | QA test-plan catalogue | Convert §5 CI-enforceable TPX-* into automated test shapes. | Post-PD-3007 graduation. |
| CG-06 | Clinical-advisor review SOP | Incorporate §5.9 clinical-advisor TPX-* subset into advisor spot-check SOP. | Post-PD-3007 graduation. |

---

## 10. Open questions — DGs for PD-3007 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-G1 | Is the §2 design-review checklist (5 HG + 7 T + 16 TPX + 5 CRC = 33 items) the right length? | 33 items (as authored) | Consolidate CRC into T-* cues (28 items) | Expand to include 3 additional HG gates from PD-2995 enforcement |
| DG-G2 | Is the per-FG table (§3) exhaustive, or are there FGs missing? | 18 FGs | Add FG-NOTIF, FG-ONBOARD (2 more) | Tighten to 16 by merging similar FGs (e.g. FG-PROVIDER-LIST / FG-PROVIDER-DETAIL) |
| DG-G3 | Should role-specific application notes (§7) be more prescriptive, e.g. per-role trust-rendering checklists? | Advisory notes as authored | Add per-role checklist (CF-01, CF-04, PL-01, PL-03) | Remove §7 entirely, rely on per-FG table |

---

## 11. Known limitations

1. **No component-level specs.** This guide describes rendering shape abstractly; pixel-level specs live in PD-2994 + design-system catalogue.
2. **Worked examples are synthetic.** §4 examples are engineered from canonical flows, not captured from actual design artefacts; validation against real design candidates is a PD-3007 activity.
3. **TPX CI coverage is partial.** Only 3 of 16 TPX are CI-enforceable today; design-review discipline covers the remainder.
4. **Role-specific section is advisory.** DG-G3 gates whether per-role trust checklists graduate into the guide.
5. **Institutional (SH-IN) coverage is thin.** FG-INST-LIST and FG-INST-AUDIT are present but the role matrix assumes aggregate-level trust rendering; per-institution nuances deferred.
6. **Offline-mode rendering not covered.** Degraded provenance / expiry behaviours in offline mode are a PD-3005 limitation inherited here.
7. **No cross-platform alignment.** Mobile-only; web / desktop / partner trust-rendering is not scoped.
8. **Microcopy templates (§6) are semantic-shape only.** Exact strings require tone-gate author pass.
9. **Escalation-log structure not prescribed.** §8 references a design-review escalation log; structure is owned by Design Lead.

---

## 12. Self-acceptance gate

1. Purpose + scope (§1). ✓
2. Design-review checklist with HG / T / TPX / CRC gates (§2). ✓
3. Per-FG application table covering 18 FGs (§3). ✓
4. Six worked examples spanning capture, share, inbound, destructive, emergency, role-switch (§4). ✓
5. TPX sweep map for TPX-01..TPX-16 with surface-class, detection signals, refusal rationale (§5). ✓
6. Cross-links to PD-2999 APX-03 / APX-05 / APX-08 (§5.8). ✓
7. Microcopy-adjacent notes (§6). ✓
8. Role-specific application notes for CF / PL / IN (§7). ✓
9. Escalation paths (§8). ✓
10. Cross-document cascade register (§9). ✓
11. 3 DGs for PD-3007 (§10). ✓
12. Known limitations (§11). ✓

All 12 checked.

---

## 13. Handoff

### 13.1 To PD-3007 (validation playbook)

- Circulate PD-3005 + PD-3004 as the soft-gate bundle.
- Run PD-3005 §12 DGs (DG-T1..T7) and PD-3004 §10 DGs (DG-G1..G3) through structured async + sync review.
- Clinical-advisor is mandatory (inherited from PD-3005).

### 13.2 To PD-3006 (refinement protocol)

- Trust-principle refinement cycles update PD-3005 § cascade register and PD-3004 §9 cascade register in lockstep.
- Register recurring refusal patterns per §8.4 into amendment proposals.

### 13.3 To design + engineering reviewers

- §2 is the day-to-day artefact. Print it or pin it in the review tool.
- §3 is the per-FG lookup.
- §5 is the TPX sweep reference.

### 13.4 To PMs authoring tickets

- Use §2 checklist as the self-scoring section of the PD-2978 ticket template.
- Cite binding trust principles from §3 in every new mobile-surface ticket.

### 13.5 To QA

- §5.9 CI-enforceable TPX-* list is the automated-test starter set.
- §4 worked examples provide scenario shapes for integration-test plans.

### 13.6 To Clinical Advisor + Privacy / Compliance Lead

- §5.9 clinical-advisor TPX-* subset + §7.3 institutional role notes are your primary review surfaces.

### 13.7 To Accessibility Lead

- §5 TPX entries that cite a11y risk: TPX-06 (colour-only), TPX-10 (identical badges). Confirm detection tooling.

### 13.8 To onboarding / future authors

- §§1, 2, 4 are the canonical orientation.
- Schema parity with PD-3000 (UX principles guide): design-review checklist → per-FG table → worked examples → anti-pattern sweep → microcopy notes → role notes → escalation → cascade → DGs.

---

## 14. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3004 | 2026-04-22 | Initial operational guide for mobile trust principles. §§1–2 purpose + 1-page design-review checklist (5 HG + 7 T + 16 TPX + 5 CRC = 33 gates). §3 per-FG application table (18 FGs: FG-VAULT, FG-PROFILE, FG-CAPTURE, FG-MEDS, FG-CLINICAL, FG-BROWSE, FG-INBOX, FG-SHARE-OUT, FG-SHARE-IN, FG-SHARE-AUDIT, FG-EMRG, FG-AUDIT-UI, FG-SETTINGS, FG-PROVIDER-LIST, FG-PROVIDER-DETAIL, FG-PROVIDER-ACTIONS, FG-INST-LIST, FG-INST-AUDIT) with binding trust principles + TPX risks + composition notes. §4 six worked examples (A capture medication, B share to provider, C inbound medical, D destructive with undo, E emergency bundle, F role-switch mid-flow). §5 TPX sweep map for TPX-01..TPX-16 with surface-class, detection signals, refusal rationale; §5.8 cross-links to PD-2999 APX-03 / APX-05 / APX-08; §5.9 detection tooling (3 CI-enforceable, 10 design-review, 3 clinical-advisor). §6 microcopy-adjacent notes: string-shape templates per principle (identity, ownership, state, scope, destructive, provenance, expiry). §7 role-specific application notes (CF-01..CF-04, PL-01..PL-03, IN-01..IN-02). §8 escalation paths (design-review refusal, cross-register collision, clinical-safety escalation, amendment proposals from review). §9 6-entry cross-document cascade register. §10 3 DGs (DG-G1..G3) for PD-3007. §11 9 known limitations. §12 self-acceptance (12 ✓). §13 handoff to PD-3007 / PD-3006 / design + engineering / PMs / QA / Clinical Advisor / Privacy Lead / Accessibility Lead / onboarding. |
