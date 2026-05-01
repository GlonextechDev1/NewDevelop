# PD-3019 — Cross-Family Navigation + Interactions

> **Parent story:** [PD-3017 — Task 2.1 — Group the App into Functional Families](https://glonextech.atlassian.net/browse/PD-3017)
> **Subtask:** [PD-3019 — Identify Cross-Family Navigation and Interactions](https://glonextech.atlassian.net/browse/PD-3019)
>
> **Role of this document.** PD-3019 operationalises PD-3020 (the functional-families register + architecture diagram) into concrete navigation rules. It enumerates how users move between families (FF-01..FF-10), what survives the transition (active profile, scope, trust state), and what the handoff contract between families looks like. It is the final content input before stakeholder validation in PD-3018.
>
> **Upstream anchors.**
> - **PD-3020** — 10 functional families + architecture diagram + 7 cross-family intents.
> - **PD-2994** — 18 FGs + 3 shells + surface patterns.
> - **PD-2991** — flow register (flows consume family transitions).
> - **PD-2988** — intent register.
> - **PD-2993** — visibility + scope enforcement.
> - **PD-2984** — permissions hard gate.
> - **PD-2995** — enforcement hard gate.
> - **PD-2999** — UX principles (especially P-07 safe family switching, P-05 visible trust).
> - **PD-3005** — trust principles (especially T-01 active profile, T-04 scope).
>
> **Sibling subtasks under PD-3017.** PD-3020 (done), PD-3019 (this doc), PD-3018 (validation, pending).

---

## 1. Purpose + scope

### 1.1 What this document is

1. A **navigation-mechanism taxonomy** (§3) of 8 navigation mechanisms used to move between families.
2. A **per-family navigation profile** (§4) stating, for each FF-01..FF-10, which mechanisms expose entry into + exit from that family.
3. **Per-flow cross-family traversal specs** (§5) for each of the 7 cross-family intents enumerated in PD-3020 §7 (+ 1 additional diagnosed during authoring).
4. **Deep-link + back-stack rules** (§6).
5. **Trust-state preservation contract** (§7) — what must survive any family transition.
6. **Breadcrumb + affordance rules** (§8).
7. **Shell × cross-family-nav matrix** (§9) — which cross-family traversals are available in SH-CF / SH-PL / SH-IN.
8. **Anti-pattern register** (§10) — XNV-01..XNV-14 cross-family-navigation anti-patterns.
9. **Worked examples** (§11) — 4 end-to-end cross-family flows traced through the rules.
10. **Cross-document cascade register** (§12).
11. **Seven DGs (DG-N1..DG-N7)** for PD-3018 validation (§13).
12. **Known limitations**, **self-acceptance gate**, **handoff**, **changelog** (§§14–17).

### 1.2 What this document is NOT

- **Not a route / URL map.** Route structure is downstream engineering.
- **Not a surface pattern catalogue.** Surface-level patterns live in PD-2994.
- **Not a component library.** Components live under FGs in PD-2994.
- **Not an intra-family navigation spec.** Intra-family navigation lives under each FG’s surface patterns in PD-2994.
- **Not a visual design.** No colour, type, icon, or layout specifics.
- **Not a routing-library recommendation.** Framework-agnostic.

### 1.3 Audience

- **Primary.** Mobile Design Lead, Mobile Engineering Lead, PD-3018 validator panel.
- **Primary.** PD-2991 flow-register maintainer (PD-3019 annotates flows with family traversal).
- **Secondary.** QA Lead (cross-family nav test charter), Accessibility Lead (focus-order and back-stack a11y).
- **Tertiary.** Future authors of release-scoping + onboarding-flow documents.

### 1.4 How to read this document

- **First-time read.** §§1–2 → §3 taxonomy → §7 preservation contract → §11 worked examples.
- **Flow authoring.** §§4–5 + §8 breadcrumb rules.
- **Anti-pattern review.** §10.
- **Validation prep (PD-3018).** §§5, 7, 10, 13 DGs, §14 limitations.

### 1.5 Conventions inherited

- **Tone-gate.** Sentence case, present-active, curly apostrophes, em-dashes.
- **Hard gates win; trust wins in-scope; UX wins out-of-scope.**
- **Active-profile chrome is global.** Never dropped on transition (T-01 binding).

---

## 2. Anchoring — where PD-3019 sits

### 2.1 Relative to PD-3020

- PD-3020 named the 10 families and diagrammed 14 primary handoff arrows. PD-3019 turns each arrow into a rule: *entry mechanism*, *back-stack behaviour*, *breadcrumb state*, *trust-state preservation*, *failure mode*.

### 2.2 Relative to PD-2991 (flow register)

- Flows (PD-2991) are ordered surface sequences. PD-3019 annotates each flow with a family-traversal path: *which families the flow enters + exits*, *where the family-transition boundary is*, *what preserves across*.

### 2.3 Relative to PD-2994 (UI architecture + FGs)

- PD-2994 governs intra-FG navigation. PD-3019 governs FG-to-FG and FF-to-FF navigation.

### 2.4 Relative to hard gates

- **PD-2984 permissions.** A cross-family handoff is blocked at the gate if the destination FF is not in the active role’s permission set.
- **PD-2993 visibility + scope.** A record passed across families must retain its scope metadata; no scope-downgrade via traversal.
- **PD-2995 enforcement.** Cross-family state transitions (e.g. *share from FF-03 → land in FF-04*) log via audit hooks in the destination FF.

### 2.5 Relative to soft-gate doctrine

- **P-07 safe family switching** (PD-2999) is the soft gate most directly exercised by cross-family navigation.
- **T-01 active profile disclosure** (PD-3005) is the trust principle most at risk in family transitions.
- **T-04 scope + T-07 expiry** come into play whenever the cross-family hop carries sharable artefacts.

---

## 3. Navigation-mechanism taxonomy

Eight mechanisms are recognised. A cross-family traversal uses exactly one mechanism per hop.

### 3.1 M-01 — Primary tab switch

- **Definition.** User taps a top-level navigation tab, landing on a family’s home surface.
- **Back-stack behaviour.** Primary tab switch preserves per-tab back-stack (restoring last surface in that family’s tab); it does not push a new entry onto the global back-stack.
- **Trust-state.** Active-profile chrome + scope context preserved.
- **Used for.** Entry into FF-01 Home, FF-02 Family Vault, FF-03 Records, FF-04 Requests & Shares, FF-07 Providers (where these are primary tabs per shell) — exact tab selection gated by DG-N1.

### 3.2 M-02 — Secondary navigation (drawer / overflow)

- **Definition.** User enters a family via a secondary menu (drawer, overflow, settings-root).
- **Back-stack.** Pushes a new back-stack entry; back returns to launching surface.
- **Trust-state.** Active-profile preserved.
- **Used for.** FF-09 Profile / Settings, FF-06 Insurance (where not a primary tab), FF-08 Notifications (where not a primary tab).

### 3.3 M-03 — Deep-link (inbound)

- **Definition.** External URL (email, SMS, notification payload, QR code) opens directly into a family’s surface.
- **Back-stack.** Deep-link anchor: back from the landing surface goes to family home first (not the app home); back again exits the app (per platform deep-link convention).
- **Trust-state.** Active-profile resolved from deep-link payload + authenticated user; never from app memory.
- **Used for.** FF-04 share-in, FF-08 notification, FF-10 emergency recipient landing.

### 3.4 M-04 — Handoff-in-flow

- **Definition.** An in-progress flow (PD-2991) crosses a family boundary. The user experiences this as a forward step in the flow, not a family-switch.
- **Back-stack.** Back within a handoff returns to the previous flow step in the previous family; flow state is preserved.
- **Trust-state.** All context (active profile, scope, draft flag) travels with the flow.
- **Used for.** Share record FF-03 → FF-04, capture medication FF-03 → FF-05, upload insurance FF-03 → FF-06.

### 3.5 M-05 — Cross-family handoff via summary excerpt

- **Definition.** User taps a summary excerpt on FF-01 Home that opens the detail in another family.
- **Back-stack.** Back returns to FF-01 Home, not the deep family home.
- **Trust-state.** Active-profile + scope preserved.
- **Used for.** FF-01 → FF-03 record detail, FF-01 → FF-04 share detail, FF-01 → FF-08 notification list.

### 3.6 M-06 — Modal overlay

- **Definition.** A family surface is presented as a modal over another family; back-stack is isolated.
- **Back-stack.** Dismissing the modal returns to the launching family at the exact surface; global back-stack unchanged.
- **Trust-state.** Active-profile preserved; scope of the modal artefact is visible on the modal chrome.
- **Used for.** Share-out composer (FF-04) invoked from FF-03 record detail; device-pairing (FF-09) invoked from share-out.

### 3.7 M-07 — Breadcrumb back-trace

- **Definition.** User collapses a cross-family chain via breadcrumb tap, jumping up ≥ 1 family level at once.
- **Back-stack.** Pops all intermediate entries at once; trust-state of target surface re-hydrates cleanly.
- **Trust-state.** Active-profile preserved; if the target is a different profile context, confirmation prompt fires (P-07).
- **Used for.** FF-08 → FF-04 share detail → FF-03 record → tap-on-family-name to jump back to FF-03 Records root.

### 3.8 M-08 — Quick-action / intent-invocation

- **Definition.** User launches a cross-family action from a global surface (fab, long-press, voice) that targets another family.
- **Back-stack.** Push + dismiss equivalent to modal (M-06) unless the action is committed, in which case destination family owns the result surface.
- **Trust-state.** Active-profile confirmed before launch (P-07 safe switching).
- **Used for.** Global capture fab (launches FF-03 capture flow from any family); emergency reveal (launches FF-10 from lock-screen).

### 3.9 Mechanism usage discipline

- A cross-family traversal uses **exactly one mechanism per hop**. Chains of hops concatenate mechanisms (e.g. M-02 drawer → M-04 handoff → M-06 modal).
- **Mechanism choice is deterministic** — a given cross-family intent always uses the same mechanism in the same context. Inconsistency triggers XNV-02 anti-pattern.

---

## 4. Per-family navigation profile

For each FF, *entry mechanisms* and *exit mechanisms* are listed. Entry = how users arrive; exit = how users leave toward another family.

### 4.1 FF-01 — Home / Overview

- **Entry.** M-01 primary tab (default landing), M-03 deep-link (cold-start deep-link resolves via home when payload is unroutable).
- **Exit.** M-05 summary-excerpt handoff (to FF-03, FF-04, FF-08); M-02 secondary nav to FF-09; M-08 global fab to FF-03 capture.

### 4.2 FF-02 — Family Vault

- **Entry.** M-01 primary tab; M-07 breadcrumb back-trace from FF-03 (*open profile’s parent vault*).
- **Exit.** M-04 handoff-in-flow to FF-03 (open profile → open record), M-04 handoff to FF-05 (open profile → medications), M-04 handoff to FF-10 emergency-toggle on profile.

### 4.3 FF-03 — Records / Documents

- **Entry.** M-01 primary tab, M-04 handoff-in-flow from FF-02, M-05 summary-excerpt from FF-01, M-03 deep-link (shared-record URL), M-08 global-fab capture.
- **Exit.** M-04 handoff to FF-04 (share-out composer), M-04 handoff to FF-05 (medication-subset surface), M-04 handoff to FF-06 (insurance-subset surface), M-06 modal to FF-07 provider-picker when sharing with a provider.

### 4.4 FF-04 — Requests & Shares

- **Entry.** M-01 primary tab, M-05 summary-excerpt from FF-01, M-03 deep-link (share-invite URL), M-04 handoff from FF-03 / FF-05 / FF-06 / FF-10 (share-out flows), M-04 handoff from FF-08 (notification-launch).
- **Exit.** M-04 handoff to FF-03 (open underlying record), M-04 handoff to FF-07 (view recipient / sender provider profile), M-04 handoff to FF-09 audit surface.

### 4.5 FF-05 — Prescriptions

- **Entry.** M-02 secondary nav within FF-02 profile, M-04 handoff from FF-03 (capture → medication detail), M-05 summary-excerpt from FF-01, M-03 deep-link (prescription URL), M-04 handoff from FF-08.
- **Exit.** M-04 handoff to FF-04 (share prescription), M-04 handoff to FF-07 (view prescribing provider).

### 4.6 FF-06 — Insurance

- **Entry.** M-02 secondary nav (not a primary tab in v1), M-04 handoff from FF-03 (capture → insurance-doc detail), M-03 deep-link, M-04 handoff from FF-08.
- **Exit.** M-04 handoff to FF-04 (share with provider), M-04 handoff to FF-07.

### 4.7 FF-07 — Providers

- **Entry.** M-01 primary tab (in SH-CF + SH-PL), M-04 handoff from FF-04 (recipient / sender detail), M-04 handoff from FF-05 (prescribing provider), M-04 handoff from FF-06 (insurance recipient).
- **Exit.** M-04 handoff to FF-04 (share with this provider), M-04 handoff to FF-03 (view records this provider has access to).

### 4.8 FF-08 — Notifications

- **Entry.** M-01 primary tab (where exposed), M-02 secondary nav, M-03 deep-link (push-notification tap), M-05 summary-excerpt from FF-01.
- **Exit.** M-04 handoff to any FF (notification items are family-targeted launchers).

### 4.9 FF-09 — Profile / Settings

- **Entry.** M-02 secondary nav (drawer / overflow / avatar-tap), M-04 handoff from FF-04 audit link.
- **Exit.** M-04 handoff to FF-02 (family-admin action), M-06 modal to FF-10 (emergency-bundle setup) — DG-N3 gates whether FF-10 setup is modal or tab.

### 4.10 FF-10 — Emergency / Quick Access

- **Entry.** M-08 quick-action from lock-screen + widget + long-press, M-04 handoff from FF-02 profile, M-02 secondary nav from FF-09.
- **Exit.** M-04 handoff to FF-04 (revoke emergency access), M-04 handoff to FF-02 (return to profile after bundle-setup).

---

## 5. Cross-family traversal specs

Each of the 7 intents enumerated in PD-3020 §7 is specified here + 1 additional cross-family traversal diagnosed during authoring (XF-08 *audit-trail drill-down*). Each spec contains: source → destination, mechanism chain, back-stack, trust-state preservation, failure mode.

### 5.1 XF-01 — Share a record

- **Intent.** User shares a record with a provider or family member.
- **Traversal.** FF-03 Records → FF-04 Requests & Shares.
- **Mechanism.** M-04 handoff-in-flow.
- **Flow steps.** (1) record detail in FF-03 → tap *share*. (2) Share-out composer opens in FF-04. (3) Recipient picker may open M-06 modal to FF-07. (4) Confirm → success in FF-04 share-detail surface. (5) Back ≡ step 4 → step 3 → step 2 → step 1 (original record).
- **Back-stack.** Preserve full 5-step chain; collapsible via M-07 breadcrumb back to FF-03 root.
- **Trust-state.** Active-profile preserved; record’s scope + draft flag carry into composer; composer displays scope banner (T-04, P-05).
- **Failure mode.** If recipient picker cannot resolve provider, surface inline error in composer; do not drop back-stack.

### 5.2 XF-02 — Receive an inbound share

- **Intent.** User is notified of an inbound share and opens it.
- **Traversal.** FF-08 Notifications → FF-04 share-in → (optional) FF-03 underlying record.
- **Mechanism chain.** M-03 deep-link (if from push) **or** M-05 summary-excerpt (if from FF-01 home) → M-04 handoff.
- **Back-stack.** Deep-link anchor rule (§6.3) applies. If via home excerpt, back returns to home.
- **Trust-state.** Active-profile resolved before opening share-in detail; scope banner on share-in; if accepted, the record’s scope in FF-03 reflects the grant.
- **Failure mode.** If deep-link profile does not match active profile, P-07 safe-switch prompt fires before revealing content.

### 5.3 XF-03 — Revoke a share

- **Intent.** User revokes a previously granted share.
- **Traversal.** FF-04 share-audit → revoke action (intra-FF-04) → notification to recipient (FF-08 for recipient, not sender).
- **Mechanism.** Intra-FF-04 for sender’s side. No cross-family hop in the revoke action itself; cross-family effect manifests in recipient’s FF-08.
- **Back-stack.** Sender’s back-stack intact.
- **Trust-state.** Sender: audit row updates in FF-04. Recipient: FF-08 gets a revocation notification; any lingering deep-links to the revoked share resolve to a *no longer available* surface on FF-04 (not a blank screen).
- **Failure mode.** Orphan deep-link (XNV-09 — access-dropped-but-link-works). Mitigation: deep-link resolver checks revocation at resolve-time.

### 5.4 XF-04 — Audit what has been shared

- **Intent.** User reviews share activity.
- **Traversal.** FF-04 share-audit (light audit) → FF-09 audit surface (deep audit, cross-profile + time-series).
- **Mechanism chain.** M-04 handoff (follow *see deeper audit* affordance in FF-04).
- **Back-stack.** Back returns to FF-04 audit root.
- **Trust-state.** Audit view preserves per-record scope metadata and redacts cross-scope rows per PD-2993.
- **Failure mode.** Audit row leaking cross-scope metadata (XNV-12 — audit leak). Mitigation: audit view enforces scope-redaction at read-time, not write-time.

### 5.5 XF-05 — Add a manual medication

- **Intent.** User manually adds a medication from outside the prescriptions surface.
- **Traversal.** FF-03 capture → FF-05 medication detail.
- **Mechanism.** M-04 handoff-in-flow.
- **Flow steps.** (1) FF-03 capture entry. (2) Capture form with *mark as medication* option. (3) On save → land on FF-05 medication detail.
- **Back-stack.** Back from FF-05 detail → FF-03 capture summary → FF-03 records root.
- **Trust-state.** Active-profile preserved throughout; draft/final flag set to final on save (T-03).
- **Failure mode.** Landing on FF-05 root instead of medication detail (XNV-04 — wrong-landing). Mitigation: save handler always deep-links to the created record’s detail.

### 5.6 XF-06 — Upload insurance document

- **Intent.** User uploads an insurance policy document.
- **Traversal.** FF-03 capture → FF-06 insurance detail.
- **Mechanism.** M-04 handoff-in-flow.
- **Trust-state.** Ownership + scope set on upload (T-02, T-04); visible on FF-06 detail chrome.
- **Failure mode.** Insurance doc classified as generic record and not reachable from FF-06. Mitigation: capture form’s *insurance* classification is a first-class option.

### 5.7 XF-07 — Retrieve insurance for a provider

- **Intent.** User shares an insurance doc with a provider at clinic check-in.
- **Traversal.** FF-06 insurance detail → FF-04 share-out → (optional FF-07 provider picker).
- **Mechanism chain.** M-04 handoff → M-06 modal (provider-picker, if needed).
- **Back-stack.** Preserved; back from share-out → insurance detail → FF-06 root.
- **Trust-state.** Scope default = *shared with provider* (T-04); expiry default = short (T-07); confirmed on composer; both shown on share-detail.
- **Failure mode.** Insurance doc accidentally shared with wrong provider (XNV-11 — wrong-recipient). Mitigation: confirm-step surfaces provider name + scope + expiry prominently.

### 5.8 XF-08 — Emergency bundle revoke (additional)

- **Intent.** User revokes emergency access previously granted.
- **Traversal.** FF-10 emergency root → FF-04 share-audit.
- **Mechanism.** M-04 handoff-in-flow.
- **Back-stack.** Back from share-audit → FF-10 emergency root.
- **Trust-state.** Scope + expiry of the emergency bundle surfaced; revocation confirmation dialog (T-05 destructive-safety) before commit.
- **Failure mode.** Lingering QR / short-code (XNV-10 — revocation-race). Mitigation: revocation invalidates at server-level before confirmation closes.

---

## 6. Deep-link + back-stack rules

### 6.1 Deep-link resolution sequence

1. Validate the authenticated user can resolve the link’s profile + scope.
2. Resolve the target FF + target surface.
3. If target profile ≠ active profile, fire P-07 safe-switch prompt before revealing content.
4. If target FF is not in active role’s permission set (PD-2984), route to a generic *not available to this role* surface in FF-09 — never to a family the user cannot see.
5. If target artefact is revoked / expired (PD-2993 / T-07), route to a generic *no longer available* surface in FF-04 with explanation.

### 6.2 Back-stack anchor rule

- **Deep-link anchor.** When app is cold-started via deep-link, synthesise a virtual back-stack: `[family-home of target FF, deep-link target]`. Back once → family home; back twice → exit app.
- **Warm-start deep-link.** Append the target to the existing back-stack rather than reset.

### 6.3 Back-stack preservation discipline

- Family transitions **never drop the back-stack** except for:
  - destructive-action completion that explicitly unwinds (e.g. account logout).
  - deep-link cold-start (synthesised virtual stack, per §6.2).
- Dropping the back-stack is XNV-05 anti-pattern.

### 6.4 Back-stack maximum depth

- **Warning threshold.** At depth 8, log a telemetry event (*deep-stack-reached*) for future UX review.
- **Hard cap.** At depth 15, collapse the oldest 5 entries into a breadcrumb-summary marker.

### 6.5 Back-stack preservation across profile switch

- If user initiates a profile switch via FF-02 or profile-chrome, the back-stack is **preserved but labelled with the prior profile**. On back, the app re-confirms the prior profile context (P-07).

---

## 7. Trust-state preservation contract

The following state elements **must survive any family transition** — without exception, unless explicitly destructive.

### 7.1 Preservation set

1. **Active-profile chrome (T-01).** Always visible. Any family transition that renders without active-profile chrome is XNV-01 anti-pattern.
2. **Scope banner (T-04).** When the current artefact is scope-bound (shared / private / visible), the scope banner is present on every surface rendering that artefact.
3. **Draft/final badge (T-03).** When the current artefact is a medical output, the badge is present on every surface rendering that artefact (FF-03, FF-05, FF-07).
4. **Expiry banner (T-07).** When the current artefact is time-bounded, expiry banner is present on every surface rendering that artefact (FF-04, FF-08, FF-10).
5. **Ownership chip (T-02).** When the current artefact has an owner distinct from the current profile, ownership chip is present.
6. **Provenance chip (T-06).** When the current artefact carries critical provenance (clinician-authored, device-captured, imported), provenance chip is present.
7. **Active-role indicator (shell chrome).** Shell-level role indicator (CF / PL / IN + sub-role) is always visible.
8. **Breadcrumb trail** (§8).

### 7.2 Preservation across mechanism

| Mechanism | Preserves |
|---|---|
| M-01 primary tab | active-profile, active-role, scope, breadcrumb-per-tab |
| M-02 secondary nav | active-profile, active-role, scope, breadcrumb |
| M-03 deep-link | active-profile (verified), active-role, scope (verified), **fresh breadcrumb** |
| M-04 handoff-in-flow | **all 8 fields** |
| M-05 summary excerpt | active-profile, active-role, scope, breadcrumb |
| M-06 modal | all 8 fields |
| M-07 breadcrumb back-trace | active-profile (confirmed), active-role, re-hydrated trust-state at target |
| M-08 quick-action | active-profile (confirmed), fresh flow with preserved trust context |

### 7.3 Preservation audit

- Every cross-family flow in §5 is verified against the preservation set in §7.1. Any field dropped triggers an anti-pattern (§10) and fails PD-3018 gate.

---

## 8. Breadcrumb + affordance rules

### 8.1 Breadcrumb structure

- **Form.** `{family}` › `{sub-section}` › `{artefact}` (max 3 levels visible; collapse with "…" beyond 3).
- **Family level** is always the first segment.
- **Breadcrumb is not a back-button substitute.** Back = previous surface; breadcrumb-tap = jump to the tapped segment (M-07).

### 8.2 Breadcrumb visibility

- **Home (FF-01).** No breadcrumb (home is its own root).
- **All other families.** Breadcrumb present from the family-root onward.
- **Modals (M-06).** Breadcrumb suppressed on modal; modal chrome shows family + artefact only.

### 8.3 Affordance labelling

- **Exit affordance** (a link / button that takes user out of the current family) is always labelled with the target family or target action, never with generic *see more*.
- **Handoff affordance** (M-04) is labelled as an action verb (*share*, *refill*, *see provider*), not as navigation verb (*go to*, *open*).
- **Deep-link affordance** in a notification or email: preview includes target-family label.

### 8.4 Affordance anti-patterns

- Generic *see more* linking cross-family → XNV-06.
- Cross-family exit without destination label → XNV-06.
- Modal over modal (more than 1 level of modal) → XNV-07.

---

## 9. Shell × cross-family-nav matrix

### 9.1 Which traversals apply per shell

| Traversal | SH-CF | SH-PL | SH-IN |
|---|---|---|---|
| XF-01 share record | yes (full) | yes (provider-side: *share back* is a parallel flow via FF-04) | — |
| XF-02 receive inbound share | yes | yes | — |
| XF-03 revoke share | yes | yes (revoking one of provider’s own grants) | — |
| XF-04 audit shares | yes | yes (limited to own grants) | limited (institutional audit only) |
| XF-05 add manual medication | yes | yes (provider authoring) | — |
| XF-06 upload insurance doc | yes | — | — |
| XF-07 retrieve insurance for provider | yes | — | — |
| XF-08 emergency bundle revoke | yes | — | — |

### 9.2 Shell-specific nuances

- **SH-PL provider flows** are structurally similar to SH-CF but with a *caseload* lens; primary tabs differ (FF-07 is provider home, not consumer FF-01).
- **SH-IN institutional flows** are thinnest; mainly audit and read; most cross-family traversals not applicable in v1.
- **Cross-shell deep-link prohibition.** A deep-link from an SH-CF context never resolves into an SH-PL surface, and vice versa. If payload is ambiguous, resolver routes to shell-picker surface (DG-N6 gates whether shell-picker is a feature in v1).

### 9.3 Shell-switch is out-of-scope

- Users operating in ≥ 2 shell contexts (e.g. a nurse who is also a parent) switch *app instance / profile*, not family. Shell switching is account-level (covered by onboarding + login).

---

## 10. Cross-family-navigation anti-pattern register (XNV-01..XNV-14)

| ID | Anti-pattern | Detection | Doctrinal binding |
|---|---|---|---|
| XNV-01 | Active-profile chrome dropped on transition | design-review | T-01 |
| XNV-02 | Inconsistent mechanism choice for same intent | design-review | P-05 |
| XNV-03 | Scope banner dropped when artefact is scope-bound | design-review, CI (scope-banner lint) | T-04 |
| XNV-04 | Wrong-landing surface (e.g. family root instead of artefact detail) | QA test | P-01 |
| XNV-05 | Back-stack dropped across family boundary | design-review, instrumented telemetry | P-07 |
| XNV-06 | Generic *see more* / unlabelled cross-family exit | design-review, content-lint | P-05 |
| XNV-07 | Modal-over-modal | design-review, CI (modal-depth lint) | P-03 |
| XNV-08 | Deep-link resolves without profile verification | design-review, QA | T-01 |
| XNV-09 | Dead deep-link (revoked artefact resolves to blank) | QA | T-07 |
| XNV-10 | Revocation race (lingering QR / short-code) | QA, penetration-test | T-04 / T-07 |
| XNV-11 | Wrong-recipient share (confirm step weak) | design-review | T-04 |
| XNV-12 | Audit row leaks cross-scope metadata | QA, clinical-advisor review | T-04 |
| XNV-13 | Destructive-action on cross-family hop without confirm | design-review | T-05 |
| XNV-14 | Family-transition re-authenticates unnecessarily | design-review, UX-metrics | P-01 |

### 10.1 Detection coverage summary

- **CI-enforceable** (3 anti-patterns): XNV-03 scope-banner lint, XNV-07 modal-depth lint, XNV-05 back-stack-drop telemetry.
- **Design-review gates** (10 anti-patterns): XNV-01, XNV-02, XNV-05 (pre-telemetry), XNV-06, XNV-08, XNV-11, XNV-13, XNV-14 (plus CI fall-throughs).
- **QA + clinical-advisor gates** (4 anti-patterns): XNV-04, XNV-09, XNV-10, XNV-12.

---

## 11. Worked examples

### 11.1 Example 1 — Share a lab result with the GP

- **Scenario.** User CF-01 opens a lab-result photo in FF-03, shares it with GP in FF-07, expires in 7 days.
- **Traversal.** FF-03 record detail → tap *share* (M-04) → FF-04 share-out composer → tap *choose provider* (M-06 modal) → FF-07 provider-picker → select GP → confirm expiry 7 days → commit → FF-04 share-detail.
- **Trust-state.** Active-profile chrome persists; scope set to *shared with provider*; expiry banner shows *expires in 7 days*; provenance shows *captured by photo*; draft/final badge = *final*.
- **Back-stack after commit.** `[FF-03 records root, FF-03 record detail, FF-04 composer, FF-04 share-detail]`; back 3x returns to record detail.
- **Failure modes exercised.** XNV-11 wrong-recipient mitigation = composer shows provider name prominently on confirm.

### 11.2 Example 2 — Receive a medication refill notification

- **Scenario.** Parent receives push *refill due*, taps through.
- **Traversal.** FF-08 push-notification (M-03 deep-link cold-start) → FF-05 medication detail with refill CTA.
- **Virtual back-stack.** `[FF-05 medications root, FF-05 medication detail]`; back 1x → FF-05 root; back 2x → exit app.
- **Trust-state.** Active-profile verified from deep-link payload; scope = *shared with caregiver*; draft/final = *final*.
- **Failure modes exercised.** XNV-08 deep-link-without-profile-verification mitigation = profile resolved before rendering.

### 11.3 Example 3 — Upload + share insurance at clinic

- **Scenario.** User at reception desk uploads insurance doc + shares with clinic’s admin contact.
- **Traversal.** Global-fab (M-08) → FF-03 capture → pick *insurance* classification → save → FF-06 insurance detail → *share with provider* (M-04) → FF-04 share-out → provider-picker (M-06 modal) → confirm → FF-04 share-detail.
- **Back-stack after commit.** `[FF-03 capture, FF-06 insurance detail, FF-04 composer, FF-04 share-detail]`; back 1x = composer; back 2x = FF-06 detail; back 3x = capture.
- **Trust-state.** Ownership chip = *you*; scope = *shared with provider*; expiry = short-default (1 day, say); provenance = *photo-captured*.
- **Cross-family mechanisms.** M-08 → M-04 → M-04 → M-06 → M-04. Full preservation set maintained.

### 11.4 Example 4 — Revoke emergency bundle after hospital visit

- **Scenario.** After a hospital stay, user revokes the emergency bundle they activated on the way to the ER.
- **Traversal.** FF-10 emergency root → *see who has access* → FF-04 share-audit (M-04) → select active emergency grant → tap *revoke* → destructive-confirm (T-05) → commit → back to share-audit showing revoked state.
- **Trust-state.** Expiry banner = *revoked now*; destructive-confirm enforces T-05; provenance preserved.
- **Failure modes exercised.** XNV-10 revocation-race mitigation = server-side invalidation before dialog closes; lingering QR resolves to *no longer available* surface on FF-04.

---

## 12. Cross-document cascade register

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CN-01 | PD-3020 | Add navigation-profile excerpt per FF in PD-3020 §4 (optional), or cross-reference §4 of this doc. | PD-3020 v0.2 (after PD-3018). |
| CN-02 | PD-2991 flow register | Annotate each flow with family traversal + mechanism chain (rows from §5). | PD-2991 next MINOR. |
| CN-03 | PD-2994 | Add cross-family navigation affordance conventions to FG surface patterns (labelling per §8.3). | PD-2994 v0.3. |
| CN-04 | PD-3018 | Validate DGs DG-N1..DG-N7 with stakeholder panel. | Next subtask. |
| CN-05 | PD-2978 ticket template | Add *cross-family traversal* checklist item for tickets crossing FF boundaries. | First use post-PD-3018. |
| CN-06 | PD-3005 | Add XNV-01..XNV-14 to PD-3005 trust anti-pattern map (or cite inline). | PD-3005 next MINOR. |
| CN-07 | PD-3004 | Add breadcrumb + back-stack checklist to trust-principles design-review gate. | PD-3004 next MINOR. |

---

## 13. Open questions — DGs for PD-3018 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-N1 | Which families are primary tabs per shell? | FF-01, FF-02, FF-03, FF-04 for SH-CF; FF-07, FF-04, FF-08 for SH-PL; FF-07, FF-08, FF-09 for SH-IN | Differ per role within a shell | Fixed across shells (no per-shell variation) |
| DG-N2 | Is FF-08 Notifications a primary tab or an overlay bell? | Primary tab in SH-CF + SH-PL; bell in SH-IN | Always a bell (never a tab) | Always a tab |
| DG-N3 | Is FF-10 emergency-bundle setup a tab, a modal from FF-09, or a dedicated flow from FF-02? | Modal from FF-09 (today); dedicated flow from FF-02 (alt) | Dedicated tab | Settings-only entry with no emergency tab |
| DG-N4 | Should the global capture fab be visible in every family, or only FF-01 + FF-02 + FF-03? | Visible in FF-01 + FF-02 + FF-03 | Visible everywhere | Hidden always (capture via menu only) |
| DG-N5 | Back-stack behaviour after profile switch — preserved, re-labelled, cleared, confirmed? | Preserved + re-labelled + confirm on back | Cleared | Preserved silently |
| DG-N6 | Ambiguous-shell deep-link — route to shell-picker, or reject? | Reject (v1); shell-picker in v2 | Shell-picker in v1 | Default to SH-CF silently |
| DG-N7 | Which cross-family flows should have a dedicated breadcrumb skin vs default? | All share-out + emergency | Only emergency | None (use default breadcrumb everywhere) |

---

## 14. Known limitations

1. **Navigation mechanism taxonomy is not exhaustive.** 8 mechanisms cover v1; voice-launch + contextual-action-share-sheet are future extensions.
2. **Deep-link payload schema is not defined here.** Belongs to engineering spec downstream.
3. **Offline behaviour is not fully specified.** Cross-family transitions during offline state may surface partial trust-state; DG-able in a follow-up.
4. **Accessibility-specific transition rules are thin.** Focus-order and announcements on family transition warrant a dedicated section (or a11y-playbook appendix) in v0.2.
5. **Performance budgets are absent.** Transition latency + LCP per family-hop belong to a separate performance spec.
6. **Shell-switch is out-of-scope.** Treated as account-level, not family-level. Future users with multi-shell roles may require a spec amendment.
7. **No empirical user-research validation in v0.1.** Mental-model claims about navigation rest on precedent + PD-2988 + PD-3020; PD-3018 may invoke lightweight task-based testing as a validation aid (not required).
8. **Provider-side FF-07 nav is thin.** PD-2994 provider-side FGs not yet fully inventoried; PD-3019 v0.2 should revisit once PD-2994 v0.2 lands.
9. **No release-sequencing in here.** Which cross-family traversals ship in which release is a release-planning concern, not a doctrine concern.

---

## 15. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring to PD-3020, PD-2991, PD-2994, hard gates, soft gates (§2). ✓
3. 8-mechanism navigation taxonomy (§3). ✓
4. Per-family navigation profile for all 10 FFs (§4). ✓
5. Cross-family traversal specs for 8 cross-family intents (§5). ✓
6. Deep-link + back-stack rules (§6). ✓
7. Trust-state preservation contract — 8 fields × 8 mechanisms matrix (§7). ✓
8. Breadcrumb + affordance rules (§8). ✓
9. Shell × cross-family-nav matrix (§9). ✓
10. 14-entry anti-pattern register XNV-01..XNV-14 with detection coverage (§10). ✓
11. 4 worked examples end-to-end (§11). ✓
12. 7-entry cross-document cascade register (§12). ✓
13. 7 DGs (DG-N1..DG-N7) for PD-3018 (§13). ✓
14. 9 known limitations (§14). ✓

All 14 checked.

---

## 16. Handoff

### 16.1 To PD-3018 (stakeholder validation)

- Validate the register + the diagram (PD-3020) + cross-family navigation (this doc) as a bundle.
- Circulate §5 worked traversals + §13 DGs.
- Mandatory stakeholders: Mobile Product Lead, Design Lead, Mobile Engineering Lead, QA Lead, Accessibility Lead, Clinical Advisor (XF-01, XF-02, XF-05, XF-08 traversals carry medical artefact), Privacy / Compliance Lead (audit + revocation traversals).

### 16.2 To PD-2991 flow-register maintainer

- Annotate each flow with family-traversal (cascade CN-02). Use §5 traversal specs as reference.

### 16.3 To PD-2994 FG maintainers

- Adopt cross-family labelling + breadcrumb + back-stack rules from §§7–8 into FG surface patterns (cascade CN-03).

### 16.4 To QA Lead

- Derive cross-family nav test charter from §5 traversals + §10 anti-pattern register. Prioritise CI-enforceable (XNV-03, XNV-05, XNV-07) and QA-gates (XNV-04, XNV-09, XNV-10, XNV-12).

### 16.5 To Accessibility Lead

- §7 preservation contract implies focus-order + screen-reader announcement requirements per transition. PD-3019 v0.2 should formalise these.

### 16.6 To PD-3005 / PD-3004 maintainers

- Cross-reference XNV-01..XNV-14 in PD-3005 trust-anti-pattern map (cascade CN-06); add breadcrumb + back-stack checklist to PD-3004 design-review gate (cascade CN-07).

### 16.7 To onboarding

- §§1, 3, 5, 7, 11 are canonical orientation reading for cross-family navigation authors.

---

## 17. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3019 | 2026-04-22 | Initial cross-family navigation + interactions doctrine. §§1–2 purpose + scope + anchoring to PD-3020, PD-2991, PD-2994, hard gates, soft gates. §3 8-mechanism navigation taxonomy (M-01..M-08). §4 per-family navigation profile (entry + exit) for all 10 FFs. §5 cross-family traversal specs for 8 cross-family intents (XF-01..XF-08 — adding XF-08 emergency-revoke during authoring): source, mechanism chain, back-stack, trust-state, failure mode. §6 deep-link + back-stack rules with 5-step resolution sequence, anchor rule, preservation discipline, depth warn / cap, profile-switch behaviour. §7 8-field trust-state preservation contract × 8 mechanisms. §8 breadcrumb + affordance rules (form, visibility, labelling, anti-patterns). §9 shell × cross-family-nav matrix with per-shell nuances + cross-shell deep-link prohibition. §10 14-entry XNV anti-pattern register with detection coverage split (3 CI, 10 design-review, 4 QA / clinical-advisor). §11 4 worked examples end-to-end (share lab result, receive refill push, clinic insurance upload + share, emergency-bundle revoke). §12 7-entry cross-document cascade register (PD-3020, PD-2991, PD-2994, PD-3018, PD-2978, PD-3005, PD-3004). §13 7 DGs (DG-N1..DG-N7) for PD-3018. §14 9 known limitations. §15 self-acceptance (14 ✓). §16 handoff to PD-3018 / PD-2991 / PD-2994 / QA Lead / Accessibility Lead / PD-3005 / PD-3004 / onboarding. |
