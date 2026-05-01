# PD-2995 — Technical Requirements for Role-Based Visibility

> **Parent story:** [PD-2992 — Task 1.6 — Define Role Visibility Differences](https://glonextech.atlassian.net/browse/PD-2992)
> **Subtask:** [PD-2995 — Define Technical Requirements for Role-Based Visibility](https://glonextech.atlassian.net/browse/PD-2995)
>
> **Upstream anchors (direct):**
>
> - [PD-2993 v0.1 — Mobile Role Visibility Map](./pd-2993-mobile-role-visibility-map.md) — 6-verb taxonomy, 5-layer taxonomy, 13×18 matrix, shell morphology, empty-state decision tree, anti-pattern register.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — permission envelope.
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md) — role identity, transitions, revocation.
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md) — §7 role-switch UX.
>
> **Upstream anchors (supporting):**
>
> - [PD-2991 v0.1 — Intent-Indexed Mobile User Flows](./pd-2991-mobile-intent-flows.md) — §6.4 session-state preservation.
> - [PD-2989 v0.1 — Intent Register](./pd-2989-mobile-role-intent-scopes.md).
>
> **Sibling subtasks under PD-2992:**
>
> - [PD-2993 — Role Visibility Map](./pd-2993-mobile-role-visibility-map.md) — done.
> - [PD-2994 — Role-Based Mobile UI Architecture](https://glonextech.atlassian.net/browse/PD-2994) — next.
> - [PD-2996 — Validate Role Visibility with Stakeholders](https://glonextech.atlassian.net/browse/PD-2996) — terminal.
>
> **Parent AC (verbatim):** *“mobile permissions begin influencing UX architecture from day one.”*
>
> **Role of this document.** PD-2995 translates the PD-2993 visibility doctrine into a concrete **technical requirements contract** that Engineering can implement against: runtime resolver architecture, verb → behaviour mapping, predicate catalogue, defense-in-depth layering, shell switch mechanics, visibility-change propagation, performance budgets, accessibility contract, telemetry contract, and testing contract. It is the input PD-2994 UI architecture relies upon.

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **runtime visibility resolver architecture** (§2) — request/response contract, deterministic resolution, caching.
2. A **verb → runtime behaviour mapping** (§3) — all six PD-2993 verbs translated into concrete render-tree + API-gating + telemetry + a11y behaviour.
3. A **predicate catalogue** (§4) — named predicate functions for *conditional* cells, with inputs, caching, and staleness rules.
4. A **defense-in-depth architecture** (§5) — three enforcement layers (client-render / client-mutate-gate / server-authoritative), each with contract.
5. **Shell-selection + shell-switch technical rules** (§6) — session bootstrap, cache partitioning, flash-prevention.
6. **Visibility-change propagation** (§7) — mid-session permission changes; push vs. poll; re-render triggers.
7. **Performance budgets** (§8) — latency budgets per layer, cache hit-rate targets.
8. **Accessibility contract** (§9) — aria-disabled + reason-string requirements; hidden-vs-absent screen-reader behaviour.
9. **Telemetry contract** (§10) — visibility-resolution events, privacy-sensitive-field rules.
10. **Testing contract** (§11) — matrix-driven test generation + anti-pattern detection.
11. **Cross-document cascade register** (§12), **open questions** (§13), **known limitations** (§14), **self-acceptance gate** (§15), **handoff** (§16), **changelog** (§17).

### 1.2 What this document is NOT

- **Not an implementation.** No code. Contracts only.
- **Not a re-authoring of PD-2993.** The visibility doctrine is settled; PD-2995 enforces it.
- **Not a permission register.** PD-2984 remains single source of truth.
- **Not a UI spec.** PD-2994 owns UI architecture.
- **Not a full technical design.** Low-level implementation choices (language, framework, library selection) are Engineering discretion; PD-2995 defines *contracts*.
- **Not a security-threat-model.** Security Lead owns threat modelling; PD-2995 names the seams a threat model would exercise.

### 1.3 Why these technical requirements are necessary

- **PD-2993 doctrine is not mechanically enforceable without a resolver.** A 13×18 matrix must be evaluated per-render; without a codified resolver + cache, engineers will interpret cells ad-hoc.
- **Verb behaviour must be deterministic and globally consistent.** If one screen renders *disabled* when another renders *hidden* for the same cell, visibility coherence breaks.
- **Defense-in-depth is a privacy requirement.** Client-side hiding is not authoritative; server-side checks must always also refuse. This separation must be codified to prevent client-only enforcement.
- **Performance matters.** Visibility resolution runs on every render and every route change. Without a latency budget, UX degradation is inevitable.
- **Mid-session permission changes are not rare.** Revoked shares, expired trust windows, role demotions, and session renewals all change visibility mid-session. Without propagation rules, the app shows stale affordances.
- **Accessibility contract.** Disabled affordances must be a11y-legible; hidden affordances must be absent from tab-order. These are contract-level decisions, not implementation preferences.
- **Testing contract avoids drift.** Without matrix-driven test generation, visibility decisions drift silently over time.

### 1.4 Workflow position

- **Predecessor.** PD-2993 (doctrine).
- **This subtask (PD-2995).** Authors the enforcement contract.
- **Successors.** PD-2994 (UI architecture); PD-2996 (validation).

### 1.5 Audience

- **Primary.** Engineering Lead (contract owner).
- **Secondary.** Design Lead (reads §3 verb behaviour to align UI architecture).
- **Tertiary.** Security Lead (reads §5 defense-in-depth); Privacy + Compliance Lead (reads §§5, 7, 10); Accessibility Lead (reads §9); QA Lead (reads §11).
- **Quaternary.** PD-2996 reviewer.

### 1.6 How to read this document

- **Engineering Lead.** Read §§2–7 in full; skim §§8–11.
- **Design Lead.** Read §§3, 6, 7, 9.
- **Security Lead.** Read §§5, 7, 10.
- **Privacy + Compliance Lead.** Read §§5, 7, 10.
- **QA Lead.** Read §11 in full; skim §§3, 4.
- **PD-2996 reviewer.** Read §1 + §13.

---

## 2. Runtime visibility resolver architecture

### 2.1 Resolver contract

A single **visibility resolver** service is the authoritative decider for every visibility decision on the client. It exposes one primary method.

```
resolve(role, featureGroup, layer, state) → VisibilityVerdict
```

- **Inputs.**
  - `role` — PD-2986 role ID active in the current session.
  - `featureGroup` — PD-2984 FG-* identifier.
  - `layer` — PD-2993 §3 layer (L1..L5).
  - `state` — scoped state object (profile context, bundle context, consent context, etc.).
- **Output.** `VisibilityVerdict` — tuple of `{ verb, reason?, predicate?, redirectTarget? }` where `verb` is one of PD-2993 §2 values.

### 2.2 Determinism guarantees

1. **Pure function.** Given identical inputs, the resolver returns identical outputs. No ambient state beyond inputs.
2. **No I/O inside resolve.** All data dependencies (role identity, permission matrix, predicate values) must be in-memory by the time `resolve` is called.
3. **Idempotent.** Repeated calls produce identical results; caching is therefore safe.

### 2.3 Resolution order

The resolver evaluates in this order. The first step that returns a non-*pass* result wins.

```
1. Shell gate (L1).       role’s shell includes this FG? → if no, verb = absent.
2. Navigation gate (L2).  FG exposed in active shell’s nav? → if no, verb = absent at L2.
3. Predicate gate (L3).   FG has a presence predicate? → evaluate; if false, verb = hidden or conditional-empty per §7 rules (delegates to empty-state resolver).
4. Permission gate (L4).  PD-2984 cell value for (role, FG) → determines permission envelope.
5. Verb translation (L4). Apply PD-2993 §4 matrix verb for this cell.
6. State refinement (L5). State-specific micro-adjustment (e.g. locum session trim; short-lived token suppression).
```

### 2.4 Caching semantics

- **Cache key.** `(role, featureGroup, layer, stateFingerprint)`.
- **Cache scope.** Per-session, per-shell. Cross-shell reads are never served from cache.
- **Cache TTL.** Default 30 seconds for deterministic cells; 5 seconds for predicate-backed cells; 0 (uncached) for emergency flows (FG-EMRG).
- **Invalidation triggers.** Role switch, session refresh, server-push permission-change (§7), manual refresh (user pull-to-refresh), explicit revocation event.
- **Cache size cap.** ≤ 512 entries per session (13 roles × 18 FGs × 5 layers = 1 170 theoretical; empirical working set is much smaller).

### 2.5 Failure modes

- **Cache miss at critical path.** Fall back to synchronous resolve; budget allowance §8.3.
- **Predicate unresolvable (e.g. network unavailable).** Apply *fail-closed* default: treat predicate as false; render as hidden. Log telemetry `resolve.predicate.unresolvable`.
- **Permission matrix stale (client cache older than 24h).** Force shell-refresh on next navigation; do not serve visibility decisions from stale matrix.
- **Unknown role.** Return `verb = absent` at L1; write audit event `resolve.role.unknown`.

### 2.6 Resolver-as-library

The resolver is implemented as a self-contained library consumed by every surface. No surface may implement its own visibility logic; bypassing the resolver is an anti-pattern (see §11.4).

---

## 3. Verb → runtime behaviour mapping

Each PD-2993 §2 verb produces concrete runtime behaviour on four axes.

### 3.1 Visible

- **Render-tree.** Affordance rendered, interactive.
- **API-gating.** PD-2984 permission check passes; action proceeds.
- **Telemetry.** Standard interaction events; no visibility-specific event.
- **A11y.** Standard accessible interactive element; no aria-disabled.

### 3.2 Disabled

- **Render-tree.** Affordance rendered, non-interactive. Reason string must be present; attached as tooltip/long-press/inline-help per platform convention.
- **API-gating.** Tap captures the intent but refuses mutation client-side; logs `visibility.disabled.tapped` telemetry for frequency analysis.
- **Telemetry.** `visibility.disabled.resolved` emitted once per surface render for rate analysis; `visibility.disabled.tapped` emitted on tap.
- **A11y.** `aria-disabled=true`; accessible reason-string via `aria-describedby`. Tab-order includes the element (so screen-reader users know it exists and why).

### 3.3 Hidden

- **Render-tree.** Element omitted from render output.
- **API-gating.** N/A (element not rendered); server-side permission refuses regardless.
- **Telemetry.** `visibility.hidden.resolved` emitted once per surface render. No per-user-presence telemetry.
- **A11y.** Not in tab-order; not announced. Screen-reader users do not encounter it.

### 3.4 Absent

- **Render-tree.** The entire surface is not mounted. Routes are not registered for the role.
- **API-gating.** Route-level 403 on direct deep-link; redirect to role home with explanatory toast.
- **Telemetry.** `visibility.absent.route-attempt` emitted if a deep-link attempt is intercepted (potential impersonation probe).
- **A11y.** The surface simply does not exist for the role.

### 3.5 Conditional

- **Render-tree.** Predicate evaluated; if true → verb resolves to *visible* (with normal behaviour); if false → one of *hidden* or *empty-state* per §7.
- **API-gating.** Per resolved verb.
- **Telemetry.** `visibility.conditional.resolved` with predicate name + outcome. No predicate-input leakage (see §10.3).
- **A11y.** Per resolved verb.

### 3.6 Redirect

- **Render-tree.** Affordance rendered with a *redirect disclosure badge* (open-external-icon for web redirect, role-switch-icon for role redirect).
- **API-gating.** Tap triggers redirect intent; first-tap per-session shows a one-time confirmation dialog.
- **Telemetry.** `visibility.redirect.tapped` with target type (web / role-switch / fallback).
- **A11y.** Announced as *opens in browser* or *switches role* via `aria-label` augmentation; first-tap confirmation is a focus-trapping dialog.

### 3.7 Verb invariants

- Every verb emits exactly one `visibility.*.resolved` telemetry event per surface render.
- No verb may produce side-effects (e.g. a prefetch) based on the presence/absence decision alone.
- No verb may be composed with another verb (*disabled-hidden* is not a state).
- A single cell cannot be rendered with two verbs across two surfaces within the same shell.

---

## 4. Predicate catalogue

The *conditional* verb relies on named predicate functions. PD-2995 catalogues these for v1.

### 4.1 Catalogue shape

Each predicate has a 5-field schema:

| Field | Description |
|---|---|
| **Name** | `camelCase` function name. |
| **Inputs** | Explicit input parameters. No ambient inputs. |
| **Evaluation site** | *client-only*, *client-cached-server-refresh*, or *server-only*. |
| **Staleness tolerance** | Maximum age (seconds) of the value used in a decision. |
| **Fail-closed default** | Value applied if unresolvable. |

### 4.2 v1 predicate catalogue

| # | Name | Inputs | Evaluation site | Staleness | Fail-closed |
|---|---|---|---|---|---|
| P-01 | `hasDependantProfile` | `userId` | client-cached-server-refresh | 60s | false |
| P-02 | `hasActiveSharedBundle` | `role`, `patientId` | client-cached-server-refresh | 30s | false |
| P-03 | `isEmergencyWindowOpen` | `granteeId` | client-cached-server-refresh | 10s | false |
| P-04 | `hasActiveConsentTicket` | `supportRoleId`, `userId` | client-cached-server-refresh | 15s | false |
| P-05 | `hasIssuedTrustedContactGrant` | `userId` | client-cached-server-refresh | 60s | false |
| P-06 | `isLicensureVerified` | `providerId` | server-only | 60s | false |
| P-07 | `isLocumSessionActive` | `sessionId` | client-only | 1s | false |
| P-08 | `hasIncompleteProfileMigration` | `dependantId` | client-cached-server-refresh | 60s | false |
| P-09 | `hasPendingClinicRequests` | `clinicAdminId` | client-cached-server-refresh | 30s | false |
| P-10 | `hasOfflineTravelBundle` (v0.2) | `userId`, `tripId` | client-only | no-expire | false |

### 4.3 Predicate contract

1. **Every predicate is pure.** Given inputs, returns deterministic boolean.
2. **No user-specific data beyond inputs.** No ambient user object reads.
3. **No cross-role predicate calls.** A predicate for CF-01 may not inspect CF-04 state.
4. **Fail-closed always.** If a predicate cannot resolve, the visibility decision is the restrictive one (hidden / empty-state with CTA disabled).
5. **Predicate-value telemetry is never raw.** §10.3 privacy rule applies.

### 4.4 Predicate addition rule

Adding a new predicate is a PD-2993 amendment event. New predicates must be added to PD-2993 §4 (matrix conditional cells) and PD-2995 §4.2 simultaneously.

---

## 5. Defense-in-depth architecture

Visibility enforcement is distributed across three layers. No single layer is authoritative; all three must agree for an action to proceed.

### 5.1 Layer A — Client render

- **Responsibility.** Hide, disable, or reveal surfaces and affordances per §2 resolver decisions.
- **Authority.** None. Client-side hiding is cosmetic from a security standpoint.
- **Why present.** Privacy (avoid leaking existence), UX coherence, discoverability management.

### 5.2 Layer B — Client mutation gate

- **Responsibility.** Before issuing a mutation (any non-GET API call), re-check the PD-2984 permission envelope for (role, FG, action). If the check fails, refuse the mutation and log `visibility.client-gate.refused`.
- **Authority.** Advisory. A compromised client could bypass this; but it reduces wasted server requests and catches most bugs.
- **Why present.** Catches in-session permission revocation (§7) before an obsolete mutation reaches the server.

### 5.3 Layer C — Server authoritative

- **Responsibility.** Every action, every read, every mutation is permission-checked server-side against the canonical PD-2984 matrix stored in the backend identity system.
- **Authority.** **Sole source of truth.** A server-denied action is a hard denial, even if Layers A and B passed.
- **Why present.** Security. Layer C is the only one that matters from a threat-model perspective.

### 5.4 Invariant

**If Layer C denies, Layer A must also hide or disable for the same role/FG.** Disagreement between A and C is a bug: the user sees an affordance they cannot use, triggering AP-02 *reveal-then-deny-on-tap*. §11 includes a regression test that cross-checks Layer A and Layer C outputs.

### 5.5 Cross-layer failure mode

- **Layer C denies, Layer A shows *visible*.** Hard failure — fix immediately. Tracked as P0.
- **Layer A hides, Layer C allows.** Soft failure — the user is over-restricted, but there is no data leak. Tracked as P2.
- **Layer A disabled, Layer C allows.** Soft failure — user cannot perform an action they should be able to. Tracked as P2.

### 5.6 Client compromise assumption

The product assumes the client *can* be compromised (jailbroken device, modified binary). Every visibility decision therefore has a corresponding server-side permission check. No visibility decision gives a client-side-only privilege.

---

## 6. Shell-selection + shell-switch technical rules

### 6.1 Shell bootstrap

On session start:

1. Server returns the set of roles held by the user.
2. Client determines the user’s default shell via:
   - If last-used shell known and role still held → select.
   - Else → select by priority: CF > PL > IN.
3. Shell loaded; visibility resolver initialised with the selected role and shell context.
4. No visibility resolution occurs until the shell is fully initialised.

### 6.2 Shell cache partitioning

- Each shell has a scoped in-memory cache keyed by shell ID.
- Disk caches are also per-shell (app group isolation where supported; otherwise scoped by prefix).
- Cross-shell reads are technically impossible via the resolver API.

### 6.3 Shell-switch mechanics

When a multi-shell user switches shell:

1. **Stage 1 — confirm.** If shell has unsaved state, prompt user (lose unsaved work).
2. **Stage 2 — unmount.** Destroy current shell’s render tree; purge in-memory cache for old shell.
3. **Stage 3 — skeleton.** Render a role-agnostic skeleton immediately (no data from either shell).
4. **Stage 4 — resolver reset.** Re-initialise the visibility resolver with the new role.
5. **Stage 5 — hydrate.** Fetch new shell’s initial data; permission matrix refreshed if > 24h stale.
6. **Stage 6 — mount.** Render new shell’s default landing surface.

Total switch latency budget: **≤ 800ms on warm cache, ≤ 2500ms on cold fetch.** See §8.

### 6.4 Flash-prevention

Between Stage 2 unmount and Stage 6 mount, the skeleton is the only thing rendered. No surface from either shell may leak through.

### 6.5 Audit continuity

Role switches emit an audit event `session.shell.switch` with `{ from, to, timestamp, sessionId }`. PD-2984 DG-7 default (user-visible internal-access events) extends to cross-shell transitions: the user’s audit trail reflects switches for their own account.

### 6.6 Switch during active emergency (PD-2993 §8.3)

When FG-EMRG is actively serving a time-bounded bundle (e.g. F-05 fire path via J-08), shell-switch is **blocked**. The user must exit the emergency context (either bundle expiry or explicit close) before a switch is allowed. Attempted switch writes `session.shell.switch.blocked` with reason `active-emergency`.

---

## 7. Visibility-change propagation

### 7.1 Change events

Mid-session, any of the following events may change visibility for a role:

- **VE-01 share revoked.** Provider loses read on a bundle.
- **VE-02 trust window expired.** CF-06 loses FG-EMRG access at T+48h.
- **VE-03 role demoted.** User loses a role (e.g. CF-02 co-owner → CF-04 viewer).
- **VE-04 role elevated.** User gains a role (e.g. CF-05 newly granted).
- **VE-05 licensure updated.** PL-* licensure change (suspension / restoration).
- **VE-06 consent ticket resolved.** IN-01 loses FG-BROWSE slice access.
- **VE-07 session renewed.** Token refresh triggers permission-matrix refresh.
- **VE-08 emergency-window opened.** FG-EMRG becomes visible for CF-06.

### 7.2 Propagation mechanism

- **Primary: server push.** Server emits a `permission.change` event over the persistent session channel (WebSocket / long-poll / platform push). Event includes role + affected FG(s).
- **Fallback: client poll.** If push channel is unavailable, client polls the permission-matrix endpoint every 60 seconds. Cold sessions rebuild matrix on foreground.
- **On change event.** Client invalidates matching cache entries, re-runs resolver for currently-mounted surfaces, re-renders affected affordances.

### 7.3 Re-render triggers

- **Global triggers (re-render entire shell):** role demotion / elevation, session renewal.
- **Scoped triggers (re-render surface that depends on FG):** share revoked, trust expired, licensure change, consent resolved.
- **Surface-local triggers:** predicate-backed state change (e.g. trusted-contact grant issued while FG-TRUST is mounted).

### 7.4 Propagation guarantees

- **Latency.** Push delivery → cache invalidation → re-render ≤ **3 seconds** at P99 on healthy network.
- **Atomicity.** If a user is mid-mutation when a revocation arrives, Layer B re-checks immediately before the mutation fires; if Layer B refuses, the mutation is aborted with a user-visible message (*permission changed; try again*).
- **Idempotency.** Duplicate `permission.change` events produce no extra re-render.
- **Ordering.** Events are processed in server-timestamp order.

### 7.5 User-visible disclosure

- **Immediate changes (revocations).** User sees a brief toast: *a permission changed in your session*; affected surface re-renders.
- **Non-immediate changes (elevations).** No toast; the elevation simply appears on next navigation.
- **Emergency-window openings.** Immediately announced via FG-EMRG NC-08 non-silenceable.

---

## 8. Performance budgets

### 8.1 Resolver latency (per `resolve` call)

| Percentile | Warm cache | Cold cache |
|---|---|---|
| P50 | ≤ 2ms | ≤ 30ms |
| P95 | ≤ 8ms | ≤ 80ms |
| P99 | ≤ 16ms | ≤ 150ms |

### 8.2 Surface mount latency (first render)

| Shell | Warm | Cold |
|---|---|---|
| SH-CF default landing | ≤ 300ms | ≤ 1200ms |
| SH-PL default landing | ≤ 300ms | ≤ 1200ms |
| SH-IN default landing | ≤ 500ms | ≤ 1500ms |

### 8.3 Shell-switch latency

- Warm: ≤ 800ms from tap to fully-hydrated target shell.
- Cold: ≤ 2500ms.

### 8.4 Cache hit-rate targets

- Resolver cache hit rate in active session: ≥ **90%** after first 30 seconds.
- Permission-matrix cache hit rate: ≥ **95%** (matrix changes rarely).

### 8.5 Propagation latency

Per §7.4: push-to-re-render ≤ 3 seconds at P99.

### 8.6 Budget violation response

- **Resolver call exceeds P99 budget.** Telemetry event `visibility.resolve.slow` with inputs hash (no PII). If > 1% of calls sustained, P1 bug.
- **Shell-switch exceeds budget.** Telemetry event `shell.switch.slow`. P1 bug if sustained.

---

## 9. Accessibility contract

### 9.1 Disabled affordance contract

Every *disabled* affordance MUST:

1. Set `aria-disabled=true`.
2. Provide an accessible reason-string via `aria-describedby` linked to a hidden-visible element with the reason text.
3. Remain in the tab-order (keyboard-focusable), so screen-reader users can discover it.
4. Announce its disabled state + reason via screen-reader on focus.

### 9.2 Hidden affordance contract

Every *hidden* affordance MUST:

1. Be absent from the render tree (not `display:none` with preserved DOM — the element must not exist).
2. Not appear in tab-order.
3. Not be announced to screen-readers.

### 9.3 Absent surface contract

Every *absent* surface MUST:

1. Not register its route for the role (route table is role-conditional).
2. If reached via deep-link, show a generic *not available for your role* message, not a 404 that might confuse.

### 9.4 Redirect affordance contract

Every *redirect* affordance MUST:

1. Have an `aria-label` augmentation indicating the redirect destination (*opens in browser*, *switches to [role]*).
2. On focus, announce the redirect intent before activation.
3. First-tap confirmation dialog must be focus-trapping and screen-reader-accessible.

### 9.5 Empty-state contract

Every empty state MUST:

1. Announce the empty state as a live region if it appears after interaction.
2. Include a heading identifying the surface purpose.
3. Never use role-specific copy that could leak privileged content (§10.3 privacy rule).

### 9.6 Role-switch a11y

- Shell-switch must preserve focus contextually (new shell lands on default landing surface, which takes initial focus).
- Screen readers must announce the new shell identity (*consumer view*, *provider view*, etc.).

### 9.7 Contrast + affordance visibility

- Disabled affordances must meet AA contrast for the disabled state (3:1 minimum against background).
- Disabled affordances must remain visually distinguishable from enabled affordances — not merely recolored.

---

## 10. Telemetry contract

### 10.1 Emitted events

| Event | When | Fields (non-PII) |
|---|---|---|
| `visibility.visible.resolved` | Verb resolved to visible | role, FG, layer, shell, cache-hit |
| `visibility.disabled.resolved` | Verb resolved to disabled | role, FG, layer, shell, cache-hit, reason-code |
| `visibility.disabled.tapped` | User tapped a disabled affordance | role, FG, reason-code |
| `visibility.hidden.resolved` | Verb resolved to hidden | role, FG, layer, shell |
| `visibility.absent.route-attempt` | Deep-link to absent route | role, attempted-FG |
| `visibility.conditional.resolved` | Conditional predicate resolved | role, FG, predicate-name, outcome |
| `visibility.redirect.tapped` | Redirect affordance tapped | role, FG, redirect-target-type |
| `visibility.client-gate.refused` | Layer B refused mutation | role, FG, action |
| `visibility.resolve.slow` | Resolve exceeded P99 budget | role, FG, observed-ms |
| `session.shell.switch` | Shell switched | from-shell, to-shell, duration-ms |
| `session.shell.switch.blocked` | Switch blocked mid-emergency | from-shell, reason |
| `resolve.role.unknown` | Unknown role queried | attempted-role |
| `resolve.predicate.unresolvable` | Predicate failed to resolve | predicate-name, fail-reason-code |

### 10.2 Sampling

- Render-time events (`visible.resolved`, `hidden.resolved`, `conditional.resolved`) sampled at 1% by default to control volume.
- Interaction events (`disabled.tapped`, `redirect.tapped`) emitted 100%.
- Anomaly events (`resolve.slow`, `route-attempt`, `role.unknown`) emitted 100%.

### 10.3 Privacy-sensitive fields

- **Never emit.** User identifiers (uid, email, phone), record identifiers, profile identifiers, patient identifiers, predicate *input values* (only predicate *names* and *outcomes*), reason *text* (only reason-codes — text is copy-layer concern).
- **Sanitise.** Stack traces, URL paths (scrub IDs).
- **Aggregate-safe.** All fields must be safe for aggregate dashboards without derivation-to-individual risk (per PD-2970 P3 trust-by-default + PD-2989 AI-09).

### 10.4 Telemetry kill-switch

Users may disable telemetry in settings. If disabled, only security-critical events (`visibility.absent.route-attempt` on an actively denied role) continue for audit purposes; all other telemetry is suppressed.

---

## 11. Testing contract

### 11.1 Matrix-driven test generation

The test suite MUST include one test per visibility matrix cell that is non-trivial (i.e. verb is not *absent* at L1).

- **Cell coverage target.** ≥ 95% of non-*absent* cells exercised.
- **Test shape.** Set up a user with role R, mount shell for that role, assert the verb resolved at layer L matches PD-2993 §4.
- **Generation.** Tests auto-generate from the PD-2993 matrix; drift between PD-2993 and test outcomes fails the build.

### 11.2 Anti-pattern regression tests

Each PD-2993 §9 anti-pattern has a dedicated regression test.

| AP | Test |
|---|---|
| AP-01 disable-without-reason | Assert every disabled affordance in a full-shell mount has an `aria-describedby` reason. |
| AP-02 reveal-then-deny | Assert Layer A visible + Layer C deny is never true for any cell (auto-cross-check). |
| AP-03 visibility-leaks-existence | Assert empty states never include role-specific counts / identifiers. |
| AP-04 cross-shell leak | Assert shell-switch never renders a surface from the prior shell after Stage 2 unmount. |
| AP-05 permanent-disable-instead-of-hidden | Flag any cell whose verb is *disabled* but whose predicate is unconditionally false for the role. |
| AP-06 redirect-without-disclosure | Assert every *redirect* affordance has a redirect-disclosure badge + first-tap confirmation. |

### 11.3 Performance regression tests

- Resolver P99 latency in CI: fail build if > 16ms (§8.1) on fixture matrix.
- Shell-switch P99 latency in CI: fail build if > 800ms warm (§8.3).

### 11.4 Defense-in-depth cross-layer tests

- **Layer A ↔ Layer C consistency.** For every PD-2984 cell, server-side deny must imply client-side verb ∈ {hidden, absent, disabled, redirect}. Never *visible*.
- **Layer B ↔ Layer C consistency.** If Layer C allows, Layer B must allow (else we are blocking permitted actions). If Layer C denies, Layer B may deny or defer to server.

### 11.5 Predicate test contract

Each predicate in §4.2 MUST have:

1. A pure-function unit test.
2. An integration test exercising the full resolver path with the predicate true and false.
3. A fail-closed test simulating predicate unresolvable.

### 11.6 Bypass-prevention test

No surface may implement its own visibility check. CI lint rule: flag direct permission-matrix reads outside the resolver library; fail build.

---

## 12. Cross-document cascade register

Amendments triggered by PD-2995 decisions.

| # | Target | Cascade | Trigger |
|---|---|---|---|
| TC-01 | PD-2993 v0.2 | Add predicate name column to §4 matrix for conditional cells, citing §4.2 names. | §4.2 catalogue. |
| TC-02 | PD-2984 v0.2 | Confirm matrix values align with Layer C deny defaults expected by §5. | §5.4 invariant. |
| TC-03 | PD-2986 v0.2 | Revocation / expiry events (G4/G5) must emit permission-change events per §7.1 VE-02/VE-05. | §7.1. |
| TC-04 | PD-2987 v0.2 §7 | Role-switch visibility rules from §6.3 supersede PD-2987 §7 UX spec at the technical layer; alignment note required. | §6 rules. |
| TC-05 | PD-2991 v0.2 §6.4 | Session-state preservation must compose with shell-switch Stage 1 confirmation. | §6.3. |
| TC-06 | Engineering runbook (new) | Visibility regression SLO; on-call rotation to triage visibility telemetry anomalies. | §10.1 + §11.3. |
| TC-07 | Security threat-model (new) | Threat model covering §5.6 client-compromise assumption; §7 propagation channel; §10 telemetry kill-switch. | §5 + §7 + §10. |

---

## 13. Open questions (for PD-2996)

Seven decision gates (DG-T1..T7).

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-T1 | Is the 5-field predicate catalogue schema (§4.1) sufficient? | Yes | Add *security tier* field | Reduce to 4 fields |
| DG-T2 | Default cache TTL for conditional cells (§2.4) — 5s vs. 10s vs. 30s? | 5s conditional, 30s deterministic | 10s conditional, 60s deterministic | No cache (always fresh) |
| DG-T3 | Propagation mechanism primary (§7.2) — server-push or client-poll? | Push with poll fallback | Poll only (simpler) | Push only (no fallback) |
| DG-T4 | Defense-in-depth — is Layer B (client mutation gate, §5.2) required or optional? | Required (catches in-session revocations) | Optional (server authoritative is sufficient) | Forbidden (only Layer A + Layer C) |
| DG-T5 | Accessibility — disabled affordance stays in tab-order (§9.1)? | Yes (screen-reader discoverability) | Optional per-affordance | No (skip in tab-order) |
| DG-T6 | Emergency-session shell-switch (§6.6) — hard-block or warn-and-allow? | Hard-block | Warn-and-allow (user consent) | Allow silently |
| DG-T7 | Telemetry sampling — 1% for render-time events (§10.2)? | Yes 1% | 10% | 100% |

---

## 14. Known limitations

1. **No runtime-implementation details.** Framework choices (React Native / Flutter / native) are Engineering discretion; contracts are framework-agnostic.
2. **Platform-specific a11y APIs not specified.** iOS UIAccessibility vs. Android TalkBack vs. Web ARIA; §9 uses ARIA as the canonical reference.
3. **Offline behaviour partially specified.** §4 predicate fail-closed default covers most cases; but offline-first flows (PD-2991 F-07 travel) may require bespoke predicate variants.
4. **No threat model.** §5.6 names the assumption; Security Lead owns the threat model (TC-07).
5. **Cache coordination across tabs / instances.** Mobile is single-instance so mostly moot, but web-companion interactions must be considered separately.
6. **IN-02 operational role is v0.2-speculative.** §4.2 does not include IN-02 predicates.
7. **Feature-flag gating mechanism not specified.** FG-TRAVEL v0.2 relies on a flag; flag infrastructure is Engineering discretion.
8. **No load-test envelope.** §8 budgets are per-call; sustained-load behaviour (100 resolves/sec?) is left to Engineering benchmarking.
9. **Internationalisation.** Reason-codes are language-neutral; reason-*text* is copy-layer; the resolver emits codes only. Translation is downstream.
10. **Privacy-sensitive predicate inputs.** §4.3 rule prevents cross-role snooping but does not formalise audit of predicate calls. Security may add a telemetry layer later.

---

## 15. Self-acceptance gate

10-item self-check.

1. Resolver architecture (§2). ✓
2. Verb-to-behaviour mapping for all six verbs (§3). ✓
3. Predicate catalogue with ≥ 10 entries (§4.2: P-01..P-10). ✓
4. Defense-in-depth with three layers (§5). ✓
5. Shell-switch mechanics (§6) with six stages. ✓
6. Visibility-change propagation (§7: VE-01..VE-08). ✓
7. Performance budgets (§8). ✓
8. Accessibility contract (§9) with 7 sub-contracts. ✓
9. Telemetry contract (§10) with 13 events + privacy rule. ✓
10. Testing contract (§11) with matrix generation + AP regression. ✓

All 10 checked.

---

## 16. Handoff

### 16.1 To PD-2994

- **Verb behaviours (§3).** UI architecture uses these as the behavioural contract.
- **Shell-switch mechanics (§6).** Six-stage switch is a UI-architecture input.
- **Accessibility contract (§9).** UI architecture must respect §9.1–9.7.

### 16.2 To PD-2996

- **7 DGs (§13).** Added to PD-2996 questionnaire, combining with PD-2993 (7) and PD-2994 (expected ~6) = ~20 DGs combined.
- **Cascade register (§12).** Amendments downstream.

### 16.3 To Engineering Lead

- **§2 resolver** as a library contract.
- **§4 predicate catalogue** as the conditional-cell backing.
- **§5 defense-in-depth** as the layering rule.
- **§§6–7** as the session-lifecycle + propagation rules.
- **§8 performance budgets** as SLOs.
- **§11 testing contract** as a CI input.

### 16.4 To Security Lead

- **§5 defense-in-depth + §5.6 client-compromise assumption.** Threat-model anchor.
- **§7 propagation channel.** Threat-model surface.
- **§10 telemetry kill-switch.** Privacy-surface.

### 16.5 To Privacy + Compliance Lead

- **§7.5 user-visible disclosure** for permission changes.
- **§10.3 privacy-sensitive fields** rule.

### 16.6 To Accessibility Lead

- **§9** contract in full.

### 16.7 To QA Lead

- **§11** testing contract.
- **§3 verb-to-behaviour mapping** as the assertion set.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2995 | 2026-04-22 | Initial technical requirements. Runtime visibility resolver architecture (§2) with pure-function contract, caching semantics, and failure modes. Verb-to-behaviour mapping (§3) across four axes (render-tree / API-gating / telemetry / a11y). Predicate catalogue (§4: P-01..P-10) with 5-field schema and fail-closed rule. Three-layer defense-in-depth (§5) with Layer A/B/C contracts and cross-layer invariants. Shell-switch 6-stage mechanics (§6) with 800ms/2500ms latency budgets and emergency-session hard-block (DG-T6). Visibility-change propagation (§7: VE-01..VE-08) with server-push-with-poll-fallback and ≤ 3s P99 latency. Performance budgets (§8) per layer. Accessibility contract (§9) with 7 sub-contracts. Telemetry contract (§10) with 13 events + 1% render-time sampling + privacy-sensitive-fields rule. Testing contract (§11) with matrix-driven generation, anti-pattern regression, and bypass-prevention. 7-entry cross-document cascade register (§12: TC-01..TC-07). 7 DGs (§13: DG-T1..T7) for PD-2996. 10 known limitations (§14). 10-item self-acceptance gate (§15, all ✓). Handoff to PD-2994, PD-2996, Engineering Lead, Security Lead, Privacy + Compliance Lead, Accessibility Lead, QA Lead (§16). |
