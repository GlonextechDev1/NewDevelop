# PD-2993 — Mobile Role Visibility Map

> **Parent story:** [PD-2992 — Task 1.6 — Define Role Visibility Differences](https://glonextech.atlassian.net/browse/PD-2992)
> **Subtask:** [PD-2993 — Map Role Visibility to Mobile App Features](https://glonextech.atlassian.net/browse/PD-2993)
>
> **Upstream anchors (direct):**
>
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md) — 13 roles + 8 transitions.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — 18 feature groups (FG-*), 5-verb permission taxonomy, 5-value cell taxonomy.
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md) — 14 journeys; §7 role-switch UX.
> - [PD-2989 v0.1 — Intent Register + Intent-Scoped Permissions](./pd-2989-mobile-role-intent-scopes.md) — 18 intents.
> - [PD-2991 v0.1 — Intent-Indexed Mobile User Flows](./pd-2991-mobile-intent-flows.md) — 18 flows + pivot matrix.
>
> **Upstream anchors (supporting):**
>
> - [PD-2970 v0.1 — Positioning Statement](./pd-2970-mobile-positioning-statement.md) — 4 pillars.
> - [PD-2967 v0.2 — Mobile Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — visibility-exclusion anchors.
>
> **Sibling subtasks under PD-2992:**
>
> - PD-2995 — Technical requirements for role-based visibility.
> - PD-2994 — Role-based mobile UI architecture spec.
> - PD-2996 — Stakeholder validation (terminal).
>
> **Parent AC (verbatim):** *“mobile permissions begin influencing UX architecture from day one.”*
>
> **Role of this document.** PD-2993 is the foundational visibility artefact: it defines the **visibility-verb taxonomy**, the **visibility-layer taxonomy**, and the **role × feature-group × visibility-verb matrix** that binds PD-2984 permissions to on-device visibility decisions. It is the input that PD-2995 enforces technically and PD-2994 realises at the UI-architecture layer.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **visibility-verb taxonomy** (§2) — six verbs the product uses to describe whether a role sees something.
2. A **visibility-layer taxonomy** (§3) — five layers at which visibility is resolved.
3. The **role × feature-group × visibility-verb matrix** (§4) — 13 roles × 18 feature groups; each cell is one visibility verb.
4. **App-shell visibility variants** (§5) — 3 shells (consumer / provider / internal), with morphology rules.
5. **Surface-presence rules** (§6) — per-FG presence decisions anchored to PD-2987 journey entry points.
6. **Empty-state-vs-hidden decision tree** (§7) — when to show an empty state vs. suppress the surface entirely.
7. **Role-switch visibility transitions** (§8) — visual behaviour across PD-2987 §7 role-switch flows.
8. **Anti-pattern visibility register** (§9) — six patterns the product refuses.
9. **Cross-document cascade register** (§10) — amendments triggered by PD-2993.
10. **Open-question register** (§11) — 7 DGs for PD-2996.
11. **Known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), **changelog** (§15).

### 1.2 What this document is NOT

- **Not a permission register.** PD-2984 is single source of truth for *can a role do X*. PD-2993 answers the distinct question *what does a role see* — which is orthogonal (a role may be permitted but should not see; a role may be unpermitted but the affordance may still render disabled).
- **Not a screen specification.** No layout, no wireframes, no copy. PD-2994 owns UI architecture.
- **Not a runtime specification.** How visibility is *enforced* in code is PD-2995’s scope.
- **Not a journey catalogue.** PD-2987 narrates role-indexed session behaviour; PD-2993 is static.
- **Not an intent catalogue.** PD-2989 names the 18 intents; PD-2993 references intent anchors but does not re-define them.
- **Not a validation instrument.** PD-2996 owns validation.

### 1.3 Why a visibility map is necessary

- **Permission ≠ visibility.** PD-2984 cell value *DENY* does not tell the design whether the affordance should be *hidden* (render-tree omitted), *absent* (schema omitted), *disabled* (rendered, non-interactive), *conditional* (visible only when a prerequisite is met), *redirected* (tap-to-view gated by role-switch or web-redirect), or *deny-with-reason* (explanatory surface shown). These choices carry different privacy, affordance-visibility, and discoverability consequences. PD-2993 makes the choice explicit per cell.
- **Privacy leaks via visibility.** Rendering a surface that shows *this role cannot view X* may inadvertently confirm the existence of X. PD-2984 DG-7 *internal-access visibility default* is a precedent; PD-2993 generalises the pattern to all roles.
- **Provider/consumer shell divergence is a day-one architecture decision.** Per PD-2970 P4 *complement-not-clone*, provider presence on mobile is a distinct shell. The shell-variant decision must be codified before Design Production begins.
- **Role-switch UX hinges on visibility continuity.** PD-2987 §7 named the switch UX; PD-2993 §8 specifies the *visibility transitions* of the switch (what stays visible, what flashes, what re-hydrates).
- **Parent AC is a visibility statement.** *Mobile permissions begin influencing UX architecture from day one* is specifically about visibility driving architecture — not just about permission checks at API boundaries.

### 1.4 Workflow position

- **Predecessors.** PD-2984 permissions + PD-2986 roles + PD-2987 journeys + PD-2989 intents + PD-2991 flows.
- **This subtask (PD-2993).** Authors the visibility map as the doctrine layer.
- **Successors.** PD-2995 (technical enforcement) + PD-2994 (UI architecture) + PD-2996 (validation).

### 1.5 Audience

- **Primary.** Design Lead (UI architecture owner), Engineering Lead (enforcement owner).
- **Secondary.** Mobile Product Lead (cascade coordinator), Privacy + Compliance Lead (visibility-leak auditor).
- **Tertiary.** Accessibility Lead (disabled-vs-absent affordance implications).

### 1.6 How to read this document

- **Design Lead.** Read §§2–3 (taxonomies), §§5–7 (shell + surface + empty-state rules), §9 (anti-patterns).
- **Engineering Lead.** Read §2 + §4 (the matrix) + §8 (role-switch transitions).
- **Privacy + Compliance Lead.** Read §§7–9 (where visibility leaks live).
- **PD-2996 reviewer.** Read §1 + §11.

---

## 2. Visibility-verb taxonomy

Six verbs. Each cell in the §4 matrix resolves to exactly one verb. Verbs are ordered from *most-present* to *most-absent*.

### 2.1 Visible

- **Definition.** Affordance is rendered, interactive, and behaves per the PD-2984 permission cell.
- **Intent-shape.** *I can see and use this.*
- **Privacy posture.** Presence is disclosed; interaction is permitted.
- **Engineering hook.** Standard rendering; PD-2984 permission check gates the action (post-tap).

### 2.2 Disabled

- **Definition.** Affordance is rendered, non-interactive, with visible disabled affordance (greyed-out, aria-disabled). A short reason-string may be attached.
- **Intent-shape.** *I can see this but cannot use it right now; I know why.*
- **Privacy posture.** Presence disclosed; interaction refused; reason communicable.
- **When chosen over hidden.** When the role is expected to be aware that the action *exists for someone*, and hiding would create confusion (e.g. CF-04 viewer sees *share* disabled with reason *you have view-only access*).
- **When not chosen.** When disabled state would leak the existence of data the role must not know about.

### 2.3 Hidden

- **Definition.** Affordance is absent from the rendered surface; the surface itself still exists, and the role knows the surface exists, but this specific affordance is not present.
- **Intent-shape.** *Nothing I can see on this surface pertains to that action.*
- **Privacy posture.** Presence of the affordance is not disclosed; presence of the enclosing surface is disclosed.
- **When chosen over disabled.** When the affordance would confuse more than it would inform, and its absence does not leak data (e.g. PL-03 provider sees a patient bundle without *delete record* — the action exists for patients, is irrelevant to providers; hide, do not disable).

### 2.4 Absent

- **Definition.** The entire surface / route is omitted from the role’s app shell. The navigation system has no entry for it; deep-linking to it returns a scoped redirect (see *redirect* verb) or a generic not-found.
- **Intent-shape.** *Not something this role’s mobile does.*
- **Privacy posture.** Surface existence is not disclosed.
- **When chosen.** When the surface is structurally irrelevant to the role (e.g. CF-* roles do not see provider clinic-queue surfaces; PL-* roles do not see family-vault surfaces).

### 2.5 Conditional

- **Definition.** Affordance / surface exists in the role’s shell but is only rendered when a state predicate is true (e.g. *has-at-least-one-dependant-profile*, *has-active-shared-bundle*, *has-active-emergency-trusted-contact*). When the predicate is false, the affordance is hidden (not disabled).
- **Intent-shape.** *I see this when it is useful; I do not see it when it is empty of meaning.*
- **Privacy posture.** Predicate must not itself leak data to unauthorised roles. For user-scoped predicates (own-state), this is always safe; for cross-scope predicates, caution required.
- **Engineering hook.** A named predicate function resolved at surface-render time.

### 2.6 Redirect

- **Definition.** Affordance / surface exists in the role’s shell as a tappable entry but, on tap, the user is redirected to a role-switch, a web-only surface, or a scoped fallback.
- **Intent-shape.** *I can reach this, but not from this role / on this device.*
- **Privacy posture.** Surface reachability is disclosed; native rendering is refused.
- **When chosen.** When a multi-role user may expect the surface and the product prefers a role-switch over hiding; OR when a surface is explicitly web-only per PD-2967.
- **Engineering hook.** A tap handler that fires a role-switch or a web-redirect intent.

### 2.7 Verb-pairing rules

Two composite rules govern pairing:

- **Hidden-vs-absent distinction.** *Hidden* applies to affordances *within* a surface that the role does see; *absent* applies to the surface itself. A surface is never *hidden* (it is either *absent* or *present*); an affordance is never *absent* (it is either *hidden* or rendered with some verb).
- **Disabled-only-with-reason.** If an affordance is disabled, a reason string must exist. Reason may be role-derived (*view-only access*), state-derived (*no active bundle*), or policy-derived (*awaiting licensure verification*). Disabled-without-reason is an anti-pattern (AP-02, §9).

---

## 3. Visibility-layer taxonomy

Visibility decisions resolve at five layers, ordered from outermost to innermost.

| Layer | Scope | Applicable verbs | Primary decider |
|---|---|---|---|
| L1 app-shell | Which of the three shells the role enters (§5) | absent | Role identity at session-start |
| L2 navigation | Which top-level tabs / nav entries are present in the shell | absent, conditional | Role × shell × feature-group |
| L3 surface-root | Which surfaces within a navigated tab are reachable | absent, conditional, redirect | Role × feature-group × state |
| L4 surface-affordance | Which affordances (buttons, sections, rows) render within a surface | visible, hidden, disabled, conditional | Role × feature-group × cell × state |
| L5 micro-interaction | Whether a specific micro-interaction (swipe-to-delete, long-press, etc.) is attached | visible, disabled, hidden | Role × micro-action × state |

### 3.1 Layer precedence

If a decision at an outer layer is *absent / absent-via-redirect*, no inner-layer decision is evaluated. This is an enforcement-efficiency rule (PD-2995 will codify it).

### 3.2 Layer coherence

A surface cannot be *visible at L3* while an inner affordance is *disabled at L4* if the disabled state is the only thing the surface would render. In that degenerate case, the surface resolves to *hidden-with-empty-state* (§7) at L3 instead.

### 3.3 Layer-cascade rule

If a role has zero L4-visible affordances on a surface, the surface’s L3 resolution escalates: it becomes *conditional* on non-empty affordance set, or *absent* if the predicate never holds for the role.

---

## 4. Role × feature-group × visibility-verb matrix

13 roles (PD-2986) × 18 feature groups (PD-2984 FG-01..FG-18). Cell values use the §2 verbs. Cell subscripts cite PD-2984 permission cells where relevant.

### 4.1 Role legend (from PD-2986)

- **Consumer / Family:** CF-01 account-owner, CF-02 co-owner, CF-03 caregiver, CF-04 viewer, CF-05 young-adult, CF-06 trusted-contact.
- **Provider-light:** PL-01 GP, PL-02 specialist, PL-03 allied, PL-04 locum, PL-05 clinic-admin.
- **Internal-light:** role IN-01 support, role IN-02 (v0.2) operational.

### 4.2 Feature-group legend (from PD-2984)

FG-AUTH, FG-PROFILE, FG-FAMILY, FG-CAPTURE, FG-INBOX, FG-BROWSE, FG-MEDS, FG-SHARE-OUT, FG-SHARE-IN, FG-SHARE-AUDIT, FG-REQ-SEND, FG-REQ-RECV, FG-NOTIF, FG-EMRG, FG-TRUST, FG-SUPPORT, FG-AUDIT-UI, FG-TRAVEL (v0.2).

### 4.3 Consumer / Family roles — visibility matrix

| FG \ Role | CF-01 | CF-02 | CF-03 | CF-04 | CF-05 | CF-06 |
|---|---|---|---|---|---|---|
| FG-AUTH | visible | visible | visible | visible | visible | visible |
| FG-PROFILE (self) | visible | visible | visible | visible | visible | conditional (trusted-contact has no profile; only emergency bundle) |
| FG-FAMILY (roster + invites) | visible | visible | hidden (affordances: invite/delete) | hidden (all write) | conditional (post-transition only) | absent |
| FG-CAPTURE | visible | visible | visible (scoped) | hidden | visible | absent |
| FG-INBOX | visible | visible | visible (scoped) | hidden | visible | absent |
| FG-BROWSE | visible | visible | visible (scoped) | visible (read-only affordances) | visible | conditional (emergency bundle only) |
| FG-MEDS | visible | visible | visible (scoped) | visible (read-only) | visible | conditional (emergency slice only) |
| FG-SHARE-OUT | visible | visible | conditional (scope-lim) | disabled (reason: view-only) | visible | absent |
| FG-SHARE-IN | visible | visible | visible (scoped) | visible | visible | absent |
| FG-SHARE-AUDIT | visible | visible | visible (own actions only) | visible (own read-events only) | visible | visible (own access events only) |
| FG-REQ-SEND | visible | visible | hidden | hidden | visible | absent |
| FG-REQ-RECV | absent | absent | absent | absent | absent | absent |
| FG-NOTIF | visible | visible | visible (scoped) | visible (scoped) | visible | visible (scoped) |
| FG-EMRG | visible | visible | hidden | hidden | conditional (post-transition) | conditional (48h window only) |
| FG-TRUST (issue trusted-contact grants) | visible | visible | hidden | hidden | visible | absent (grantee side; issuance is CF-01/02) |
| FG-SUPPORT (CF-side ticket) | redirect (web; per PD-2984 DG-6) | redirect | redirect | redirect | redirect | redirect |
| FG-AUDIT-UI | visible | visible | visible (own actions) | visible (own events) | visible | visible (own events) |
| FG-TRAVEL (v0.2) | conditional (v0.2) | conditional | hidden | hidden | conditional | absent |

### 4.4 Provider-light roles — visibility matrix

| FG \ Role | PL-01 | PL-02 | PL-03 | PL-04 | PL-05 |
|---|---|---|---|---|---|
| FG-AUTH | visible | visible | visible | visible | visible |
| FG-PROFILE (provider-side; patient bundle) | conditional (on active shared bundle) | conditional | conditional | conditional (locum; license-gated) | visible (admin surfaces) |
| FG-FAMILY | absent | absent | absent | absent | absent |
| FG-CAPTURE (provider-upload) | conditional (v0.2; PL-01 / PL-02 only on shared bundle; PL-03 disabled-v1) | conditional (v0.2) | disabled (v1; v0.2 conditional) | absent | absent |
| FG-INBOX | absent | absent | absent | absent | conditional (clinic request-queue) |
| FG-BROWSE (scoped) | visible (shared bundle only) | visible (shared bundle only) | visible (shared bundle only) | visible (shared bundle only) | hidden |
| FG-MEDS | visible (read, shared bundle) | visible (read, shared bundle) | visible (read, shared bundle) | visible (read, shared bundle) | hidden |
| FG-SHARE-OUT | absent | absent | absent | absent | absent |
| FG-SHARE-IN | visible | visible | visible | visible | absent |
| FG-SHARE-AUDIT | visible (own access events) | visible | visible | visible | visible (clinic-scope) |
| FG-REQ-SEND (from provider to patient) | visible | visible | visible | disabled (reason: locum session) | absent |
| FG-REQ-RECV | visible | visible | visible | visible | visible (primary workqueue) |
| FG-NOTIF | visible (provider-scope) | visible | visible | visible | visible |
| FG-EMRG | absent | absent | absent | absent | absent |
| FG-TRUST | absent | absent | absent | absent | absent |
| FG-SUPPORT (provider ticket) | redirect (web) | redirect | redirect | redirect | redirect |
| FG-AUDIT-UI | visible (own actions only; no patient audit-UI) | visible | visible | visible | visible (clinic workflow audit only) |
| FG-TRAVEL | absent | absent | absent | absent | absent |

### 4.5 Internal-light roles — visibility matrix

| FG \ Role | IN-01 support | IN-02 (v0.2) operational |
|---|---|---|
| FG-AUTH | visible | visible |
| FG-PROFILE (user record slice) | conditional (on active consent ticket) | absent |
| FG-FAMILY | absent | absent |
| FG-CAPTURE | absent | absent |
| FG-INBOX | absent | absent |
| FG-BROWSE (scoped slice) | conditional (on consent slice only) | absent |
| FG-MEDS | hidden (within scoped slice if present) | absent |
| FG-SHARE-OUT | absent | absent |
| FG-SHARE-IN | absent | absent |
| FG-SHARE-AUDIT | visible (internal-access events written with user-visible tag) | absent |
| FG-REQ-SEND / FG-REQ-RECV | absent | absent |
| FG-NOTIF | visible (ticket queue) | visible (aggregate alerts only) |
| FG-EMRG / FG-TRUST | absent | absent |
| FG-SUPPORT (internal ticket view) | visible (primary surface) | absent |
| FG-AUDIT-UI | visible (internal-scope; own actions) | absent |
| FG-AGGREGATE (v0.2 candidate) | absent | conditional (v0.2) |

### 4.6 Matrix notes

- **CF-04 viewer — disabled vs. hidden decisions.** Write-side affordances default to *hidden* (reduced decision surface) except *share*, which is *disabled-with-reason* because the viewer is likely to expect it (receives shares, so may think they can issue). Reason string: *your role is view-only; ask [account owner] to share on your behalf.*
- **PL-03 allied CAPTURE — disabled v1.** PD-2984 DG-1 default routes PL-03 upload to v0.2. PD-2993 renders the affordance *disabled* (not *hidden*) with reason *not available for your provider role in v1*, anchoring PL-03 to the policy and letting UI research later decide if *hidden* is preferable.
- **PL-04 locum REQ-SEND — disabled with reason.** Locum sessions are short-lived (PD-2986 G4 expiry); REQ-SEND write-back is suppressed with visible reason rather than hidden, preserving discoverability.
- **IN-01 support BROWSE — conditional on consent-slice.** Surface appears only on active PD-2991 F-10/F-16 consent scope; no consent = surface is *absent* from the nav for the role at that moment.
- **Trusted-contact CF-06.** Only the emergency bundle surface is ever visible. Everything else is *absent*.

---

## 5. App-shell visibility variants

### 5.1 Three shells

- **SH-CF consumer shell.** CF-01..CF-06 roles.
- **SH-PL provider shell.** PL-01..PL-05 roles.
- **SH-IN internal shell.** IN-01, IN-02 (v0.2) roles.

### 5.2 Per-shell morphology

| Shell | Default landing (v1) | Tab bar (v1) | Role switcher visible? |
|---|---|---|---|
| SH-CF | Family home (FG-BROWSE) | Home · Capture · Family · Audit · More | Yes, when user holds multi-shell roles |
| SH-PL | Provider home (NC-01 inbound shares + workqueue summary) | Home · Queue · Audit · More | Yes, when user holds multi-shell roles |
| SH-IN | Internal home (ticket queue) | Home · Tickets · Audit · More | Yes, when user holds multi-shell roles |

### 5.3 Shell selection

- **Single-role users.** Shell auto-selects at session-start; no switcher.
- **Multi-role users.** Shell auto-selects to last-used; switcher visible at top-level (per PD-2987 §7).
- **Shell-switch re-hydrates.** Data caches are scoped per-shell; switching issues a fresh shell load.

### 5.4 Anti-morph rule

A role cannot occupy two shells simultaneously. Shells are mutually exclusive at session-active time. This is a visibility coherence rule: cross-shell affordances never appear within a shell (e.g. no *view as provider* preview inside SH-CF).

### 5.5 Tab-bar conventions

- **Tab count.** ≤ 5 tabs per shell, consistent with platform convention.
- **Conditional tabs.** *Audit* may be hidden for CF-06 trusted-contact (single-purpose short-lived role) and for PL-04 locum in extreme-brief sessions; decision deferred to DG-V3.
- **More-menu.** Catch-all for lower-frequency surfaces; contents vary per role per matrix.

---

## 6. Surface-presence rules

### 6.1 Four presence modes

- **Always-present.** The surface is always reachable in the role’s shell (e.g. FG-AUTH, FG-AUDIT-UI for any role).
- **Role-conditional.** The surface is present only for certain roles (e.g. FG-EMRG only for CF-01 / CF-02 / CF-05).
- **Feature-flag-gated.** The surface is present only when a feature flag is enabled (e.g. FG-TRAVEL v0.2).
- **State-conditional.** The surface is present only when a state predicate holds (e.g. FG-TRUST issuance surface appears only when at least one grantee has been issued OR the user taps *invite emergency contact*).

### 6.2 Presence anchor per FG

| FG | CF shell presence | PL shell presence | IN shell presence |
|---|---|---|---|
| FG-AUTH | Always-present | Always-present | Always-present |
| FG-PROFILE | Always-present | State-conditional (on shared bundle) | State-conditional (on consent) |
| FG-FAMILY | Role-conditional (CF-01/02/05) | Absent | Absent |
| FG-CAPTURE | Role-conditional (CF-01/02/03/05) | Flag-gated (v0.2 for PL-01/02) | Absent |
| FG-INBOX | Role-conditional (CF-01/02/03/05) | Role-conditional (PL-05 only) | Absent |
| FG-BROWSE | Always-present (CF-*) | State-conditional (shared bundle) | State-conditional (consent slice) |
| FG-MEDS | Always-present (CF-*) | State-conditional (shared bundle) | Absent |
| FG-SHARE-OUT | Role-conditional (CF-01/02/03/05) | Absent | Absent |
| FG-SHARE-IN | Role-conditional (CF-01..05) | Always-present (PL-01..04) | Absent |
| FG-SHARE-AUDIT | Always-present (CF-*) | Always-present (PL-*) | Always-present (IN-01) |
| FG-REQ-SEND | Role-conditional (CF-01/02/05) | Role-conditional (PL-01/02/03) | Absent |
| FG-REQ-RECV | Absent | Role-conditional (PL-05) | Absent |
| FG-NOTIF | Always-present | Always-present | Always-present |
| FG-EMRG | Role-conditional (CF-01/02/05; CF-06 conditional) | Absent | Absent |
| FG-TRUST | Role-conditional (CF-01/02/05) | Absent | Absent |
| FG-SUPPORT | Redirect (web) | Redirect | Always-present (IN-01) |
| FG-AUDIT-UI | Always-present | Always-present | Always-present (IN-01) |
| FG-TRAVEL | Flag-gated (v0.2; CF-01/02) | Absent | Absent |

### 6.3 Presence ≠ reachability

A *state-conditional* surface is absent from navigation when its predicate is false, but it may be reachable via a deep link (handled by the *redirect* verb at L3). The redirect target is either the active predicate satisfaction prompt (e.g. *tap to invite a caregiver* before FG-FAMILY affordance can be used) or a scoped fallback.

---

## 7. Empty-state-vs-hidden decision tree

A long-standing design question: when a surface has no data, do we render an empty-state or hide the surface entirely?

### 7.1 Decision inputs

- **Is the surface instructive when empty?** (Would an empty state teach the user what the surface is for?)
- **Does emptiness leak privacy-sensitive information?** (Does *empty* itself communicate something about other roles or about state the role should not know?)
- **Does the role have permission to *make* it non-empty?** (If not, empty state is useless.)
- **Is the role’s cadence expectation for this surface *frequent* or *rare*?** (Frequent + empty suggests a different user need; rare + empty is normal.)

### 7.2 Decision tree

```
1. Is the surface absent per §4 / §6 for this role? →  absent (render-tree omitted)

2. Is the surface role-conditional AND the role does not hold it? →  absent

3. Is the surface state-conditional AND the predicate false AND the role CAN satisfy the predicate? →  show empty state WITH a satisfying CTA

4. Is the surface state-conditional AND the predicate false AND the role CANNOT satisfy the predicate? →  hide surface at L3 (do not show empty state — no CTA is available and empty would mislead)

5. Is the surface always-present AND empty AND satisfying action is possible? →  show empty state WITH a satisfying CTA + microcopy teaching the surface’s purpose

6. Is the surface always-present AND empty AND no satisfying action is available (rare)? →  show empty state WITHOUT a CTA, microcopy only
```

### 7.3 Applied examples

- **FG-FAMILY empty for CF-01 fresh account.** Step 5: empty state with *create your first dependant profile* CTA.
- **FG-SHARE-IN empty for PL-01 provider.** Step 5: empty state with *shares will appear here when your patients send them* microcopy; CTA absent (provider cannot initiate inbound shares).
- **FG-TRUST surface for CF-04 viewer attempting deep link.** Step 2: surface is absent; deep link → redirect to permission-error with reason.
- **FG-REQ-RECV for CF-01.** Step 1: absent; not their role-family.
- **FG-EMRG for CF-06 outside 48h window.** Step 4: surface hidden; CF-06 cannot extend the window.

### 7.4 Privacy-sensitive empty states

Where empty might leak existence (e.g. *no records shared with you from this provider* could confirm the provider has records), the empty state must use role-generic copy: *you have no records in this folder*, not *no records from [provider]*.

---

## 8. Role-switch visibility transitions

### 8.1 Switch anchors

Per PD-2987 §7, role-switch applies to users holding multi-shell roles. PD-2993 specifies the *visibility* transition, not the UX transition.

### 8.2 Visibility rules during switch

- **L1 shell rebuild.** Full shell re-hydration on switch. No residual affordances from the prior shell remain.
- **Cache scoping.** Each shell has scoped in-memory and on-disk caches. Cross-shell reads never occur.
- **Transient flash-prevention.** The switch must not briefly render the target shell with the prior role’s data. If the target shell requires a network fetch, render a skeleton (generic, role-agnostic), never the prior shell’s data.
- **Audit-continuity token.** The switch writes an audit entry per PD-2984 DG-7; the user-visible audit trail spans both shells for the user’s own events.
- **Notification-tray scoping.** Notification tray is per-shell; switching hides prior-shell notifications but they persist in the role-specific inbox.

### 8.3 Failure paths

- **Switch while shell has unsaved state.** Prompt user before switching (lose unsaved state). Applies to FG-CAPTURE mid-capture, FG-SHARE-OUT mid-scope-build.
- **Switch to a shell the user does not hold.** Refuse with explanation; write audit event (potential impersonation attempt).
- **Switch during an active emergency share (F-05 fire path).** Delay switch until after PD-2987 J-08 / J-09 terminal state; emergency sessions hold the shell.

### 8.4 Role-switch and PD-2987 §7 reconciliation

PD-2987 §7 specified the UX animation + user consent; PD-2993 §8 specifies the visibility semantics. Together they define the full behaviour.

---

## 9. Anti-pattern visibility register

Six patterns the product refuses. Each is enforced at three layers: schema (no cell produces it), UX (no surface surfaces it), audit (logged if attempted).

### 9.1 AP-01 — Disable-with-no-explanation

- **What.** An affordance rendered disabled without a reason string.
- **Why refused.** Disabled + no reason = user cannot learn what role or action is missing; breeds distrust.
- **Refusal shape.** §2.2 disabled-only-with-reason rule.

### 9.2 AP-02 — Reveal-then-deny-on-tap

- **What.** An affordance rendered as *visible* but on-tap returns a permission-denied error.
- **Why refused.** Breaks user expectation; discloses the existence of something the role cannot use; privacy-leaky.
- **Refusal shape.** PD-2984 permission cell must match the visibility verb. Visible + DENY is not allowed; visibility downgrades to *disabled* (with reason) or *hidden*.

### 9.3 AP-03 — Visibility-leaks-existence-of-records

- **What.** An empty state or affordance counts a hidden record set (e.g. *3 records you do not have access to*).
- **Why refused.** Leaks existence; violates PD-2970 P3 trust-by-default.
- **Refusal shape.** Empty states never enumerate privileged content. Per §7.4 privacy-sensitive empty states.

### 9.4 AP-04 — Cross-shell leak

- **What.** A SH-CF affordance rendered briefly when switching to SH-PL, or vice versa.
- **Why refused.** Breaches shell mutual exclusion; confuses the role model; risks cross-shell data leaks.
- **Refusal shape.** §8.2 transient-flash-prevention rule.

### 9.5 AP-05 — Permanent-disable-instead-of-hidden

- **What.** An affordance that is *permanently* disabled for a role (never enabled under any state) rendered as disabled rather than hidden.
- **Why refused.** Permanent disabled affordances are visual noise that train users to ignore disabled states (numbing the signal). Should be hidden.
- **Refusal shape.** §2.2/2.3 disabled-vs-hidden rule. Disabled is for *temporarily denied* states; hidden is for *permanently inapplicable* states.

### 9.6 AP-06 — Redirect-without-disclosure

- **What.** A surface that *redirects* to a web flow or a role-switch on tap without any visual disclosure that a redirect will occur.
- **Why refused.** Surprise redirects break trust; user should know in advance.
- **Refusal shape.** *Redirect*-verb affordances render with a visual badge (open-external-icon for web, role-switch-icon for switch) and, on first-tap, a one-time confirmation dialog.

---

## 10. Cross-document cascade register

Cascades triggered by PD-2993 decisions. Each is a conditional amendment pending PD-2996 ratification.

| # | Target document | Cascade | Trigger |
|---|---|---|---|
| VC-01 | PD-2984 v0.2 | Add *visibility addendum* column listing the verb applied for each cell, for cells where visibility differs from the straight permission readout. | Most PD-2984 cells. |
| VC-02 | PD-2987 v0.2 §7 | Amend role-switch spec with PD-2993 §8 visibility-transition rules. | Direct consequence of §8. |
| VC-03 | PD-2967 v0.2 | Confirm redirects to web (FG-SUPPORT, select v0.2 features) align with the exclusion register. | §4 redirect verbs for FG-SUPPORT. |
| VC-04 | PD-2991 v0.2 | Confirm intent-flow pivot points do not cross shells; flag AP-04 as a pivot-spec constraint. | §8.2 cross-shell rule. |
| VC-05 | PD-2989 v0.2 | Confirm intent-to-permission mapping aligns with intent-to-visibility mapping; no new conflicts expected at v0.1 verification. | §4 matrix coherence check. |
| VC-06 | PD-2986 v0.2 | Cross-reference §5 shell morphology to role family rows; no text change expected. | §5 shell rules. |
| VC-07 | PD-2993 v0.2 | Post-PD-2996, fold in DG outcomes (§11) as amendments in-place. | PD-2996 outcome. |

---

## 11. Open-question register (for PD-2996)

Seven decision gates (DG-V1..V7) for PD-2996 validation.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-V1 | Is the 6-verb taxonomy (§2) complete and non-overlapping? | Yes | Add *suppressed* verb (fully absent with no redirect) as 7th | Collapse to 4 verbs (drop *conditional*, *redirect*) |
| DG-V2 | Is the 5-layer taxonomy (§3) the right granularity? | Yes | Add *L6 micro-copy* layer | Collapse to 3 layers |
| DG-V3 | *Audit* tab visibility for CF-06 trusted-contact and PL-04 locum — hidden or visible? | Visible (simpler; discoverable) | Hidden for CF-06; visible for PL-04 | Hidden for both |
| DG-V4 | CF-04 viewer *share* affordance — disabled or hidden? | Disabled with reason (reduces surprise) | Hidden (reduces decision surface) | Visible-then-redirect |
| DG-V5 | PL-03 allied CAPTURE — disabled or hidden at v1? | Disabled with reason (maintains discoverability; advertises v0.2) | Hidden (cleaner for v1) | Visible-then-deny |
| DG-V6 | Role-switch behaviour during active emergency share (§8.3) — delay-until-terminal or allow-with-warning? | Delay-until-terminal (safer) | Allow-with-prompt | Block entirely |
| DG-V7 | Empty-state privacy rule (§7.4) — default-generic or role-generic-opt-in? | Default-generic (always role-generic copy) | Opt-in: allow role-specific copy where privacy-safe | Keep role-specific |

**Projected PD-2996 validation load.** PD-2993 (7 DGs) + PD-2995 (expected ~7 DGs) + PD-2994 (expected ~6 DGs) = ~20 DGs combined. Close to PD-2985 envelope; 2.5-hour sync slot likely.

---

## 12. Known limitations

1. **Matrix resolution is at FG level, not at per-affordance level.** Per-affordance visibility decisions within an FG are left to Design Lead + PD-2994 UI spec.
2. **Conditional predicates are named, not enumerated.** Each conditional cell references a predicate by intent (*on-active-shared-bundle*); PD-2995 will formalise the predicate catalogue.
3. **No screen mockups.** Intentional — mockups are PD-2994 / Design Production downstream.
4. **No copy register.** Disabled-reason strings, empty-state microcopy, redirect-disclosure strings are all named but not authored; copy is a downstream Design Production output.
5. **IN-02 operational role is v0.2-conditional.** §4.5 defaults are speculative; PD-2996 may refine.
6. **Feature-flag FG-TRAVEL is v0.2-conditional.** PD-2993 treats it tentatively per PD-2984 precedent.
7. **Cross-role composite sessions not addressed.** A user who holds both CF and PL roles has two separate shells; PD-2993 does not explore multi-shell-simultaneous UX because §5.4 prohibits it.
8. **Accessibility layer not separately specified.** Disabled affordances must be aria-disabled with accessible reason strings; this is an accessibility contract that PD-2995 must codify.
9. **Third-party surfaces (OS share-sheets, OS Medical ID).** PD-2993 does not specify visibility for OS-mediated surfaces beyond noting FG-EMRG lock-screen-first-responder path is OS-rendered per PD-2991 F-05.
10. **No analytics visibility layer.** Telemetry events are emitted irrespective of visibility; PD-2993 does not gate emission. (Privacy-sensitive telemetry events are gated at PD-2984 emission rules; orthogonal to visibility.)

---

## 13. Self-acceptance gate

10-item self-check.

1. 6-verb taxonomy (§2). ✓
2. 5-layer taxonomy (§3). ✓
3. Role × FG matrix complete (§4: 13 roles × 18 FGs). ✓
4. Shell morphology rules (§5: 3 shells + switcher). ✓
5. Surface-presence rules (§6: 4 modes). ✓
6. Empty-state decision tree (§7: 6-step). ✓
7. Role-switch visibility spec (§8). ✓
8. Anti-pattern register (§9: AP-01..AP-06). ✓
9. Cascade register (§10: VC-01..VC-07). ✓
10. Open-question register (§11: DG-V1..V7). ✓

All 10 checked. Ready for PD-2995 and PD-2994.

---

## 14. Handoff

### 14.1 To PD-2995 (technical requirements)

- **Verb taxonomy (§2).** Engineering must translate each verb into a runtime resolver (render-tree decision + permission-check + reason-string provision).
- **Layer taxonomy (§3).** Layer precedence (§3.1) is an enforcement-efficiency rule PD-2995 must codify.
- **Matrix (§4).** The source-of-truth table for the runtime visibility resolver.
- **Predicates (§6, §7).** PD-2995 must formalise the predicate catalogue used by *conditional* cells.

### 14.2 To PD-2994 (UI architecture)

- **Shell morphology (§5).** Three shells + switcher + tab-bar conventions.
- **Surface-presence rules (§6).** Inputs for per-surface architecture.
- **Empty-state decision tree (§7).** Authoritative rule for empty-state-vs-hidden decisions.
- **Anti-pattern register (§9).** Refused visibility patterns.

### 14.3 To PD-2996 (validation)

- **7 DGs (§11).** Added to PD-2996 questionnaire.
- **Cascade register (§10).** Inform stakeholders of downstream amendment scope.

### 14.4 To Design Lead

- **Before mockup work begins.** §5 shells + §6 presence + §7 empty-states are the architecture lens. Mockups should not explore shell variations outside §5.
- **Anti-patterns (§9).** Refuse-by-shape register.

### 14.5 To Engineering Lead

- **Before implementation begins.** §2 verbs + §3 layers + §8 switch spec are the enforcement seams. No cell in §4 may be enforced without an explicit verb.

### 14.6 To Privacy + Compliance Lead

- **§7.4 privacy-sensitive empty states.** Policy anchor.
- **§9 AP-03 visibility-leaks-existence.** Direct audit surface.

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2993 | 2026-04-22 | Initial visibility map. 6-verb taxonomy (§2: visible / disabled / hidden / absent / conditional / redirect). 5-layer taxonomy (§3: L1 shell / L2 nav / L3 surface-root / L4 affordance / L5 micro-interaction). 13-role × 18-FG matrix (§4) with cell values citing PD-2984 permissions. 3-shell morphology (§5: SH-CF, SH-PL, SH-IN). Surface-presence rules with 4 modes (§6). 6-step empty-state-vs-hidden decision tree (§7). Role-switch visibility transition spec (§8) reconciling with PD-2987 §7. 6-entry anti-pattern register (§9: AP-01..AP-06). 7-entry cascade register (§10: VC-01..VC-07) naming PD-2984 visibility addendum, PD-2987 §7 amendment, PD-2967 verification, PD-2991 pivot-constraint, PD-2989 alignment, PD-2986 cross-ref, self-v0.2 amendment. 7 DGs (§11: DG-V1..V7) for PD-2996. 10 known limitations (§12). 10-item self-acceptance gate (§13, all ✓). Handoff to PD-2995, PD-2994, PD-2996, Design Lead, Engineering Lead, Privacy + Compliance Lead (§14). |
