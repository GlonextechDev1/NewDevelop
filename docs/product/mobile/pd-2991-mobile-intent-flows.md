# PD-2991 — Intent-Indexed Mobile User Flows

> **Parent story:** [PD-2988 — Task 1.5 — Define Role-Based Mobile Intent](https://glonextech.atlassian.net/browse/PD-2988)
> **Subtask:** [PD-2991 — Draft Role-Based Mobile User Flows](https://glonextech.atlassian.net/browse/PD-2991)
>
> **Upstream anchors (direct):**
>
> - [PD-2989 v0.1 — Intent Register + Intent-Scoped Permissions](./pd-2989-mobile-role-intent-scopes.md) — 18 intents (IN-01..IN-18), anti-intents, pillar crosswalk.
> - [PD-2987 v0.1 — Role-Specific Mobile User Journeys](./pd-2987-mobile-role-journeys.md) — 14 role-indexed journeys (J-01..J-14).
>
> **Upstream anchors (supporting):**
>
> - [PD-2986 v0.1 — Role Register + Lifecycle](./pd-2986-mobile-role-criteria.md) — 13 roles + 8 transitions.
> - [PD-2984 v0.1 — Role × Feature × Permission Matrix](./pd-2984-mobile-role-feature-permission-matrix.md) — permission envelope.
> - [PD-2970 v0.1 — Positioning + Pillars](./pd-2970-mobile-positioning-statement.md) — 4 pillars.
> - [PD-2968 v0.2 — Mobile Use Cases](./pd-2968-mobile-use-cases.md) — use-case anchors.
> - [PD-2975 v0.2 — Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — feature inventory.
> - [PD-2967 v0.2 — Scope Exclusions](./pd-2967-mobile-scope-exclusions.md) — limitation anchors.
>
> **Sibling subtasks under PD-2988:**
>
> - [PD-2989](./pd-2989-mobile-role-intent-scopes.md) — done.
> - [PD-2990 — Validate Role-Based Intents and Flows with Stakeholders](https://glonextech.atlassian.net/browse/PD-2990) — terminal.
>
> **Parent AC (verbatim):** *“mobile experience is designed around actual user intent.”*
>
> **Role of this document.** PD-2991 turns the PD-2989 intent register into a **flow catalogue** — one flow per intent — that cites PD-2987 journeys where per-role behaviour is already authored, and authors only the *intent-level* narrative that does not exist upstream. It also defines **cross-intent pivots** (how a single session traverses multiple intents), **intent cadence** (when each intent activates), and **anti-pattern flows** (what we explicitly do not build).

---

## 1. Purpose

### 1.1 What this document is

1. An **intent-indexed flow catalogue** — one flow per PD-2989 intent, using a 7-field schema (§2).
2. A **cross-intent pivot specification** (§6) — how sessions chain multiple intents.
3. An **intent cadence classification** (§7) — *first-run / daily / episodic / emergency / one-off* grouping.
4. An **intent-vs-journey mapping table** (§8) — which PD-2987 journeys realise which intents, and where gaps exist.
5. **Multi-intent composite flows** (§9) — 3 composites that exercise multi-role intents.
6. An **anti-pattern flow register** (§10) — 6 flows the mobile product refuses.
7. An **open-question register** (§11) — 6 DGs for PD-2990.
8. **Known limitations** (§12), **self-acceptance gate** (§13), **handoff** (§14), **changelog** (§15).

### 1.2 What this document is NOT

- **Not a re-authoring of PD-2987 journeys.** Where a journey already narrates per-role steps for an intent, the flow cites the journey rather than re-stating. PD-2991 authors only the *intent-level connective tissue* that PD-2987 does not.
- **Not a redefinition of intents.** PD-2989 is single source of truth for the intent register.
- **Not a permission register.** PD-2984 remains the permission envelope; flows cite cells only.
- **Not a screen specification.** No wireframes, no layout, no copy. Flows are step-level prose.
- **Not a journey catalogue.** PD-2987 is role-indexed; this document is *intent-indexed*. The two are complementary projections.
- **Not a validation instrument.** PD-2990 owns validation.

### 1.3 Why an intent-indexed flow catalogue is necessary

- **Role-indexed and intent-indexed are both needed for design production.** PD-2987 lets Design Lead ask *what does CF-01 do across a session?* PD-2991 lets Design Lead ask *what does this mobile product do for a given intent, across all roles that hold it?*
- **Multi-role intents are flow-first, not role-first.** IN-05 *be-reachable-in-an-emergency* spans CF-01 grantor + CF-06 grantee + PL-* receive-side; a role-indexed journey cannot show it in one place.
- **Session-level coherence requires intent chaining.** Real sessions pivot: *capture → triage → share-to-provider* crosses IN-02 → IN-01 → IN-03. Without explicit pivot authoring, design production treats each intent as an island.
- **Cadence classification is a release-planning input.** First-run intents (IN-01, IN-02 first-time) are v1-day-one; emergency intents (IN-05 fire) must be bulletproof; episodic intents (IN-07 travel) can ship v0.2. PD-2991 makes this explicit.
- **Anti-pattern flows harden the scope-refusal register.** PD-2989 §7 names the anti-intents; PD-2991 §10 shows concretely how they would look as flows — which is what design production needs to *refuse by shape*.

### 1.4 Workflow position

- **Predecessors (done).** PD-2989 intent register is the canonical input.
- **This subtask (PD-2991).** Authors intent-indexed flows.
- **Successor.** PD-2990 ratifies the combined PD-2989 + PD-2991 bundle (~14 total DGs expected).

### 1.5 Audience

- **Primary.** Design Lead — flow catalogue is the intent-shaped design-production input.
- **Secondary.** Mobile Product Lead — cadence classification is a release-planning input.
- **Tertiary.** Engineering Lead — cross-intent pivots surface session-state-preservation requirements.

### 1.6 How to read this document

- **Design Lead.** Read §§2–9 in full. Start with §3 cadence-ordered inventory.
- **Mobile PM Lead.** Read §7 cadence + §8 gap map + §11 DGs.
- **Engineering Lead.** Read §6 pivot spec + §9 composites for session-state-preservation hints.
- **PD-2990 reviewer.** Read §1 + §3 + §11.

---

## 2. Flow schema

Every flow entry uses this 7-field schema.

| Field | Description |
|---|---|
| **Flow ID** | `F-##` stable identifier. |
| **Intent ID anchor** | PD-2989 intent this flow realises. |
| **Participating role(s)** | PD-2986 role IDs whose journeys compose this flow. Multi-role where the intent is multi-role. |
| **Entry posture** | The stance the user is in when the flow begins (*cold-open / follow-from-notification / mid-session-pivot / invited-via-link / mid-visit / emergency-trigger*). |
| **Step narrative** | 3–7 intent-level steps. Where a step is already narrated in a PD-2987 journey, cite the journey step (e.g. *proceeds per J-07 steps 2–6*) instead of re-stating. |
| **Cross-intent pivots** | Named intents the flow can pivot to at specific steps. |
| **Success + abort states** | What success looks like (user-visible); how the flow aborts (error, revocation, user-cancel, expiry). |

Each entry additionally cites:

- **PD-2987 journey ref(s).**
- **PD-2984 envelope (touched FG).**
- **PD-2970 pillar anchor(s).**
- **Cadence class** (§7).

---

## 3. Flow inventory (cadence-ordered)

18 flows, one per PD-2989 intent. Ordered by cadence class (§7) to mirror how Design Lead will prioritise.

### 3.1 Cadence groups

| Cadence | Flows | Intent IDs |
|---|---|---|
| **First-run** | F-01, F-15 | IN-01, IN-15 |
| **Daily** | F-02, F-08, F-18 | IN-02, IN-08, IN-18 |
| **Episodic (weekly/monthly)** | F-03, F-04, F-09, F-11, F-12, F-13, F-14, F-16 | IN-03, IN-04, IN-09, IN-11, IN-12, IN-13, IN-14, IN-16 |
| **Rare (yearly or event-driven)** | F-05, F-06, F-07 | IN-05, IN-06, IN-07 |
| **One-off + internal** | F-10, F-17 | IN-10, IN-17 |

### 3.2 Inventory table

| F-ID | Intent anchor | Flow name | Cadence | PD-2987 journey refs |
|---|---|---|---|---|
| F-01 | IN-01 | Safeguard the family vault | First-run + daily background | J-01, J-04 |
| F-02 | IN-02 | Capture in the moment | Daily | J-02 |
| F-03 | IN-03 | Prove a fact to a provider | Episodic | J-07 |
| F-04 | IN-04 | Delegate care, bounded and revocable | Episodic | J-05, J-06 |
| F-05 | IN-05 | Be reachable in an emergency | Rare (config) / emergency-triggered (live) | J-08, J-09 |
| F-06 | IN-06 | Transition a child to adult ownership | Rare | J-10 |
| F-07 | IN-07 | Travel with continuity | Rare | — (PD-2987 J-12) |
| F-08 | IN-08 | Understand care at a glance | Daily | — (cross-cut into J-02, J-03) |
| F-09 | IN-09 | Hand off a record request | Episodic | J-07, J-11 |
| F-10 | IN-10 | Get help without giving up privacy | One-off | J-13 |
| F-11 | IN-11 | Bundle in 90 seconds (provider) | Episodic (per-visit) | J-03 |
| F-12 | IN-12 | Acknowledge without documentation duty | Episodic | J-03 |
| F-13 | IN-13 | Escalate to clinic admin | Episodic | J-03 E3, J-11 |
| F-14 | IN-14 | Process inbound records-requests | Episodic | J-11 |
| F-15 | IN-15 | Provider presence on mobile | First-run (per provider) | — (candidate J-15) |
| F-16 | IN-16 | Resolve consented support slice (internal) | Episodic | J-14 |
| F-17 | IN-17 | Observe operational aggregates (v0.2) | One-off (operational rhythm) | — (v0.2 candidate) |
| F-18 | IN-18 | Protect the platform audit seam | Daily (background) | — (infrastructure-layer) |

---

## 4. First-run flows

### 4.1 F-01 — Safeguard the family vault (IN-01)

- **Flow ID.** F-01.
- **Intent anchor.** IN-01 safeguard-my-family-records.
- **Participating role(s).** CF-01, CF-02.
- **Entry posture.** Cold-open (fresh install, first five sessions).

**Step narrative.**

1. User completes account creation and biometric enrolment as per J-01.
2. User creates self-profile as per J-01 step 5; system primes the offline cache.
3. User is offered to create their first dependant profile as per J-04 (or defer).
4. User captures the first records as per J-02 (optional in first session; strongly suggested).
5. Over the next few sessions, the vault gradually fills; IN-01 is no longer a foreground intent but a background property of the product.

**Cross-intent pivots.**

- Step 3 can pivot to *F-04 delegate care* if the user immediately wants to invite a caregiver.
- Step 4 is itself F-02 executing for the first time.

**Success state.** Vault exists with at least one profile and at least one record; offline cache primed.

**Abort states.** User abandons onboarding (account partially created; recoverable via J-01 E3); user declines biometric enrolment (proceeds with password-only; FG-EMRG unavailable per J-01 E2).

**PD-2984 envelope.** FG-AUTH, FG-PROFILE, FG-FAMILY.

**PD-2970 pillars.** P1 keeper-of-truth, P3 trust-by-default.

**Cadence.** First-run + daily background.

---

### 4.2 F-15 — Provider presence on mobile (IN-15)

- **Flow ID.** F-15.
- **Intent anchor.** IN-15 serve-as-provider-presence-on-mobile.
- **Participating role(s).** PL-01 / PL-02 / PL-03 / PL-05.
- **Entry posture.** Invited-via-partner-onboarding (clinic admin invites the provider to the platform; provider installs mobile app).

**Step narrative.**

1. Provider opens the app; sees a provider-specific onboarding variant (not J-01 — CF onboarding is for consumers).
2. Provider authenticates via their institution-issued credential set; system checks G3 licensure gate as per PD-2986 §5.
3. Provider enrols biometric for mobile session re-auth (mandatory for PL-*; G1=2 for provider session).
4. Provider is shown *what mobile does for you* — a tier-one set of intent descriptions (IN-11, IN-12, IN-13) and a reminder that mobile is explicitly not a full clinical desktop (AI-01, AI-02).
5. Provider lands on a provider-home that shows pending shared bundles (if any) or a polite empty state.

**Cross-intent pivots.** Can pivot to F-11 *bundle-90s* the moment any NC-01 share-received arrives.

**Success state.** Provider session active; identity verified; mobile posture understood.

**Abort states.** Licensure verification fails (provider cannot proceed; web-side escalation); biometric enrolment declined (provider blocked from mobile; web still available per PD-2969 §9.3).

**PD-2984 envelope.** FG-AUTH, FG-PROFILE (provider identity).

**PD-2970 pillars.** P4 complement-not-clone, P3 trust-by-default.

**Cadence.** First-run per provider; no re-execution unless re-enrollment.

---

## 5. Daily + episodic + rare flows

### 5.1 F-02 — Capture in the moment (IN-02)

- **Flow ID.** F-02.
- **Participating role(s).** CF-01, CF-02, CF-03 (own-scope).
- **Entry posture.** Cold-open (user just finished a real-world event) or mid-session-pivot from F-08 browse.

**Step narrative.**

1. User invokes capture per J-02 step 1.
2. Profile is inferred or selected per J-02 steps 2–3.
3. User captures (photo / multi-page / voice-note) per J-02 step 4.
4. AI pre-classifies per J-02 step 6; user accepts / corrects per J-02 step 7.
5. Confirmation nudges the user toward the triage inbox (FG-INBOX) or away from the app — deliberately short-loop.

**Cross-intent pivots.** Can immediately pivot to F-03 *prove-a-fact* if the user captured specifically to share (e.g. vaccination for a school).

**Success.** Record filed to timeline.

**Abort.** Offline queue (J-02 E2); user discards (J-02 E3).

**PD-2984 envelope.** FG-CAPTURE, FG-INBOX, FG-BROWSE.

**Pillars.** P1 keeper-of-truth, P2 present-when-needed.

**Cadence.** Daily (for active users; weekly for passive users).

---

### 5.2 F-03 — Prove a fact to a provider (IN-03)

- **Participating role(s).** CF-01 / CF-02 issues; PL-* receives on F-11.
- **Entry posture.** Pre-visit (user opens the app before an appointment) or mid-visit (provider asks *are you allergic to anything?*).

**Step narrative.**

1. User invokes *share-records* per J-07 step 1 (or accesses the emergency-bundle preview if mid-visit urgency is extreme).
2. Scope selector + destination + expiry per J-07 steps 2–5.
3. Biometric re-prompt per J-07 step 6.
4. Share contract issued; QR or direct notification per J-07 step 7.
5. On provider side, F-11 executes.

**Cross-intent pivots.** On provider side, pivots to F-11 (*bundle-90s*) and, if the provider needs more, F-13 (*escalate*).

**Success.** Share contract active; provider receives bundle.

**Abort.** Provider not in registry (J-07 E1); scope-builder mismatch (J-07 E2); user cancels at biometric step.

**PD-2984 envelope.** FG-SHARE-OUT, FG-SHARE-AUDIT.

**Pillars.** P1, P2, P3.

**Cadence.** Episodic (per visit).

---

### 5.3 F-04 — Delegate care, bounded and revocable (IN-04)

- **Participating role(s).** Grantor (CF-01 / CF-02); invitee (CF-03 caregiver or CF-04 viewer).
- **Entry posture.** Cold-open (grantor opens settings to invite) or mid-session-pivot from F-01 (during family setup).

**Step narrative.**

1. Grantor opens *family + caregivers* surface; selects *invite caregiver* or *invite viewer*.
2. Grantor enters invitee contact + scope per the per-role invite modal.
3. System issues a signed link; invitee is notified.
4. Invitee executes J-05 (caregiver) or J-06 (viewer) on their device.
5. Grantor sees *[invitee] accepted* notification; grant is active.

**Cross-intent pivots.** Grantor may subsequently initiate F-05 *emergency-ready* or F-08 *at-a-glance* on the shared profile.

**Success.** CF-03 or CF-04 granted on specified scope; audit row written.

**Abort.** Invitee declines (J-05 E3); invitation expires (J-05 E1 / J-06 E3); grantor revokes pre-acceptance (J-05 E2).

**PD-2984 envelope.** FG-FAMILY, FG-PROFILE, FG-NOTIF, FG-SHARE-AUDIT.

**Pillars.** P1, P3.

**Cadence.** Episodic.

---

### 5.4 F-05 — Be reachable in an emergency (IN-05)

- **Participating role(s).** CF-01 / CF-02 grantor; CF-06 trusted-contact grantee; PL-* receive-side at live fire.
- **Entry posture.** *Pre-emergency config* (cold-open from settings) or *emergency fire* (NC-08 trigger / lock-screen Medical ID access).

**Step narrative (config path).**

1. Grantor configures emergency bundle per J-09 steps 1–6.
2. Grantor optionally issues a 48h trusted-contact grant per J-08 (one-off, re-executable).
3. System writes to OS Medical ID / Android Emergency Information per J-09 step 5.
4. Grantor verifies using *preview as first responder* (J-09 E2).

**Step narrative (fire path).**

1. First responder accesses lock-screen Medical ID (OS-mediated; no app flow).
2. OR: trusted contact opens the 48h link and sees the scoped bundle per J-08 happy path.
3. Grantor receives NC-09 *[contact] viewed* each time.
4. On trusted-contact expiry (T+48h), auto-revocation fires; audit event written.

**Cross-intent pivots.** From config path, can pivot to F-04 (if the user realises they want a standing caregiver in addition to an emergency trusted-contact).

**Success.** Emergency bundle visible to first responders; trusted contact has scoped access for 48h; grantor audit-visible throughout.

**Abort.** OS permission denied (J-09 E1); trusted contact opens expired link (J-08 E1); grantor revokes early (J-08 E2).

**PD-2984 envelope.** FG-EMRG, FG-TRUST, FG-NOTIF.

**Pillars.** P1, P2, P3.

**Cadence.** Rare (config) / emergency-triggered (fire).

---

### 5.5 F-06 — Transition a child to adult ownership (IN-06)

- **Participating role(s).** Prior grantor (CF-02) + new owner (CF-05, newly granted).
- **Entry posture.** Invited-via-link (system prompts dependant on age-of-majority trigger) or cold-open (dependant initiates).

**Step narrative.**

1. Dependant (now young adult) initiates per J-10 step 1.
2. Government-ID attestation + DOB cross-check per J-10 steps 2–3.
3. Dual-consent biometric (dependant + prior grantor) per J-10 step 4 (DG-J4 default).
4. Record migration in background per J-10 steps 5–6.
5. New CF-05 account lands on a home with all migrated records; prior dependant profile archived.

**Cross-intent pivots.** Post-transition, the new CF-05 naturally pivots into F-01 (safeguard) on their new account.

**Success.** CF-05 owns a full-records account; prior grantor sees archived profile.

**Abort.** Prior grantor declines (J-10 E1); DOB mismatch (J-10 E2); migration incomplete (J-10 E3 — not a fatal abort; background-completes).

**PD-2984 envelope.** FG-PROFILE, FG-FAMILY, FG-AUTH, FG-SHARE-AUDIT.

**Pillars.** P1, P3.

**Cadence.** Rare (once per dependant).

---

### 5.6 F-07 — Travel with continuity (IN-07)

- **Participating role(s).** CF-01 / CF-02.
- **Entry posture.** Cold-open (user opens settings pre-trip).

**Step narrative.**

1. User taps *travel export* per J-12 step 1.
2. Multi-profile + category selection per J-12 steps 2–3.
3. Format + PIN chooser per J-12 steps 4–5.
4. Bundle built and accessible offline per J-12 step 6.
5. Post-trip cleanup prompt per J-12 E3.

**Cross-intent pivots.** Flow may nest F-08 *at-a-glance* (user spot-checks bundle before travel).

**Success.** Offline bundle on-device; accessible without network.

**Abort.** Bundle too large (J-12 E1); user cancels PIN entry; insufficient device space.

**PD-2984 envelope.** FG-TRAVEL (v0.2).

**Pillars.** P1, P2, P4.

**Cadence.** Rare (per trip, event-driven).

---

### 5.7 F-08 — Understand care at a glance (IN-08)

- **Participating role(s).** CF-01 / CF-02 / CF-03 (scoped) / CF-04 (read-only).
- **Entry posture.** Cold-open (app foreground) — this is the *most frequent* cold-open for active users.

**Step narrative.**

1. User foregrounds the app; session re-auth per JP-06 (biometric if beyond JP-02 window).
2. Home surface resolves within 3 seconds showing 5–7 decision-relevant facts (active meds, allergies, recent visits, upcoming appointments) per PD-2989 IN-08 goal-sentence.
3. User scans the surface; optionally taps into a timeline entry for detail.
4. User either closes the app (goal met: *I know the status*) or pivots to a capture / share action.

**Cross-intent pivots.** This is the *most-pivot-rich* flow: can pivot to F-02 (capture), F-03 (share), F-04 (delegate), F-05 (emergency-ready config), F-09 (request-handoff).

**Success.** User leaves with accurate situational awareness within 10 seconds of cold-open.

**Abort.** Session re-auth fails (forces user to re-enter); surface data stale due to offline sync lag (show *updating* affordance).

**PD-2984 envelope.** FG-BROWSE, FG-MEDS.

**Pillars.** P1, P2, P4.

**Cadence.** Daily (often the most-executed flow per active user).

---

### 5.8 F-09 — Hand off a record request (IN-09)

- **Participating role(s).** CF-01 / CF-02 issues; PL-05 processes on F-14.
- **Entry posture.** Cold-open (user prepares for new-provider visit) or mid-session-pivot from F-08.

**Step narrative.**

1. User invokes *request records from a provider* per P-08 P-ID.
2. Provider selector + record scope chooser.
3. System submits the request; audit row written.
4. On clinic side, F-14 (PL-05) executes per J-11.
5. Response arrives; user receives NC-04; response surfaces in inbox.

**Cross-intent pivots.** On response, can pivot to F-01 (filing the response to the timeline) or F-03 (re-sharing to another provider).

**Success.** Response received and filed.

**Abort.** Request rejected by clinic (J-11 E1); identity-verify fails (J-11 E2); clinic duplicate-detect rejects (J-11 E3).

**PD-2984 envelope.** FG-REQ-SEND, FG-SHARE-AUDIT.

**Pillars.** P2, P3, P4.

**Cadence.** Episodic.

---

### 5.9 F-10 — Get help without giving up privacy (IN-10)

- **Participating role(s).** CF-01 / CF-02 (user); role IN-01 internal support (recipient).
- **Entry posture.** Cold-open (user hits a problem and opens the help surface).

**Step narrative.**

1. User opens support; at v1 the ticket is authored on web (PD-2984 DG-6 deferral) so mobile merely points the user there.
2. Once support requests a diagnostic bundle, user receives the consent request per J-13 step 2.
3. User reviews scope and biometric-confirms per J-13 step 3.
4. Scope becomes IN-01-accessible for a bounded window; F-16 executes on IN side.
5. User sees *support accessed [slice] for ticket #[ID]* in their share-audit per J-13 step 6.

**Cross-intent pivots.** On ticket resolution, no pivot — user returns to F-08 *at-a-glance*.

**Success.** Ticket resolved; consent auto-revokes.

**Abort.** User declines consent (J-13 E1); scope-creep attempted (J-13 E2); bundle expires mid-review (J-13 E3).

**PD-2984 envelope.** FG-SUPPORT, FG-SHARE-AUDIT.

**Pillars.** P3, P4.

**Cadence.** One-off (per issue).

---

### 5.10 F-11 — Bundle in 90 seconds (IN-11)

- **Participating role(s).** PL-01 / PL-02 / PL-03.
- **Entry posture.** Follow-from-notification (NC-01 share-received).

**Step narrative.**

1. Provider taps NC-01 per J-03 step 1.
2. Bundle view opens within ≤ 2 seconds on session-cache; ≤ 5 seconds on cold-fetch per J-03 step 2.
3. Provider scans 5–7 decision-relevant facts.
4. Provider closes the bundle or acks (pivots to F-12) or escalates (pivots to F-13).

**Cross-intent pivots.** F-12 *ack*, F-13 *escalate*.

**Success.** Provider leaves with the decision-relevant slice in ≤ 90 seconds total.

**Abort.** Share expired (J-03 E1); licensure mismatch (J-03 E2); scope insufficient (J-03 E3 — triggers F-13).

**PD-2984 envelope.** FG-BROWSE (scoped), FG-SHARE-IN.

**Pillars.** P2, P3, P4.

**Cadence.** Episodic (per visit).

---

### 5.11 F-12 — Acknowledge without documentation duty (IN-12)

- **Participating role(s).** PL-01 / PL-02 / PL-03.
- **Entry posture.** Mid-session-pivot from F-11.

**Step narrative.**

1. Provider, having completed F-11, taps *acknowledge receipt* per J-03 step 4.
2. System writes FG-SHARE-AUDIT entry; no documentation duty triggered.
3. Provider exits.

**Cross-intent pivots.** None (F-12 is a terminal intent; the session may continue on another bundle, which triggers F-11 again).

**Success.** Ack written; audit row on both sides.

**Abort.** User cancels ack (no audit row; no adverse consequence).

**PD-2984 envelope.** FG-SHARE-AUDIT.

**Pillars.** P2, P3, P4.

**Cadence.** Episodic.

---

### 5.12 F-13 — Escalate to clinic admin (IN-13)

- **Participating role(s).** Provider PL-01..03 initiates; PL-05 processes on F-14.
- **Entry posture.** Mid-session-pivot from F-11 (provider realises scope is insufficient).

**Step narrative.**

1. Provider taps *request additional records* per J-03 E3.
2. Provider selects a request template; system routes to the clinic’s PL-05 queue.
3. F-14 executes on PL-05 side.
4. Provider gets a polite completion toast; returns to F-11 if there are more bundles.

**Cross-intent pivots.** On response arrival, may pivot back to F-11 if the provider wants to re-review.

**Success.** Request routed; clinic-side flow begins.

**Abort.** Queue full / clinic policy blocks submission (exceptional at v1).

**PD-2984 envelope.** FG-REQ-RECV (PL-01..03 side), FG-NOTIF.

**Pillars.** P4.

**Cadence.** Episodic (per provider per visit).

---

### 5.13 F-14 — Process inbound records-requests (IN-14)

- **Participating role(s).** PL-05.
- **Entry posture.** Follow-from-notification (new request arrives in queue) OR cold-open (PL-05 starts their shift).

**Step narrative.**

1. PL-05 opens their queue per J-11 step 1.
2. PL-05 opens a request; reviews per J-11 step 2.
3. Clinic-side response workflow (mostly web; PL-05 mobile is view-only for upload per PD-2984 DG-9).
4. PL-05 acknowledges completion in mobile per J-11 step 5.
5. Patient receives NC-04 (F-09 continues on CF side).

**Cross-intent pivots.** None on PL-05 side (this is a workqueue flow).

**Success.** Request resolved; response delivered.

**Abort.** Not-on-file rejection (J-11 E1); identity-verify fails (J-11 E2); duplicate (J-11 E3).

**PD-2984 envelope.** FG-REQ-RECV (PL-05), FG-NOTIF, FG-SHARE-AUDIT.

**Pillars.** P4.

**Cadence.** Episodic (routine workqueue).

---

### 5.14 F-16 — Resolve consented support slice (IN-16)

- **Participating role(s).** role IN-01 internal support.
- **Entry posture.** Follow-from-ticket (CF-side F-10 grants consent; IN side picks up).

**Step narrative.**

1. IN-01 opens the ticket per J-14 step 1.
2. Scoped slice renders; IN-01 reviews per J-14 step 2.
3. IN-01 writes internal notes on the ticket (mobile or web — mostly web at v1).
4. IN-01 resolves; consent auto-revokes.
5. Audit entry visible to the user per PD-2984 DG-7 default.

**Cross-intent pivots.** If scope insufficient, IN-01 requests fresh consent — re-triggers F-10 on CF side.

**Success.** Ticket resolved; consent terminated.

**Abort.** Scope creep attempted (permission-violation-blocked per J-14 E2); consent revoked mid-review (J-14 E3).

**PD-2984 envelope.** FG-SUPPORT (IN-01), FG-BROWSE (ticket slice).

**Pillars.** P3.

**Cadence.** Episodic.

---

### 5.15 F-17 — Observe operational aggregates (IN-17, v0.2)

- **Participating role(s).** role IN-02 (v0.2 candidate).
- **Entry posture.** Cold-open (operational review).

**Step narrative.**

1. IN-02 opens the aggregate dashboard (v0.2 surface; not in PD-2984 v0.1).
2. Selects time window + dashboard lane.
3. Reviews aggregates; no patient-record access under any path.
4. Exits session.

**Cross-intent pivots.** None (aggregates are isolated from patient data).

**Success.** Operational visibility without privacy breach.

**Abort.** Aggregate service offline (degrade to cached).

**PD-2984 envelope.** (v0.2 FG-AGGREGATE, per PD-2989 CC-1 cascade).

**Pillars.** P3.

**Cadence.** One-off (operational rhythm).

**Status.** v0.2-conditional on PD-2986 DG-2 + PD-2989 DG-I2.

---

### 5.16 F-18 — Protect the platform audit seam (IN-18)

- **Participating role(s).** Infrastructure layer; realised across all roles.
- **Entry posture.** Background (never directly user-initiated).

**Step narrative.**

1. Every role action writes an audit event (per PD-2987 §10 integration).
2. User can open their audit-trail view at any time; recent events rendered top-down.
3. Every internal-access event (IN-01 / IN-02) is user-visible per PD-2984 DG-7 default.
4. NC-08 non-silenceable fires for emergency-access events.

**Cross-intent pivots.** F-18 underpins every other flow; it has no explicit pivots, but any F-xx writes an F-18 entry.

**Success.** Audit trail complete + user-accessible.

**Abort.** Audit pipeline failure (engineering P0 — out of scope).

**PD-2984 envelope.** I-05 consent audit, I-06 audit-UI, FG-SHARE-AUDIT.

**Pillars.** P3.

**Cadence.** Daily (always-on).

---

## 6. Cross-intent pivot specification

### 6.1 Pivot principle

A *pivot* is an intent boundary crossed within a single session. Pivots preserve session state and audit continuity; they do not require re-authentication unless the pivoted-to intent has a JP-02 biometric gate.

### 6.2 Pivot matrix (sample — most-common 8 of ~20)

| From | To | Trigger | Session state preserved |
|---|---|---|---|
| F-08 at-a-glance | F-02 capture | User taps *add record* | Profile context, scroll position |
| F-02 capture | F-03 prove-a-fact | User taps *share this now* on post-capture confirmation | Captured record ID, profile context |
| F-02 capture | F-01 safeguard | Background (implicit) | Vault counter increments |
| F-08 at-a-glance | F-03 prove-a-fact | User taps *share record bundle* | Profile context |
| F-08 at-a-glance | F-05 emergency config | User taps *emergency* from settings | Profile context |
| F-11 bundle-90s (PL) | F-12 ack | User taps *acknowledge* | Bundle ID, audit row |
| F-11 bundle-90s (PL) | F-13 escalate | User taps *request more* | Bundle ID, provider identity |
| F-01 safeguard | F-04 delegate | User taps *invite a caregiver* during first-run | Profile context, account state |

### 6.3 Non-pivots (explicit)

- **F-17 aggregates ↔ any patient-record flow.** Never pivot. IN-17 anti-intent boundary enforces isolation.
- **F-07 travel ↔ F-02 capture mid-trip.** No direct pivot; capture flow operates independently of the travel bundle (captures sync on network return).
- **F-15 provider presence ↔ CF flows.** Role-switch required per PD-2987 §7; not a pivot.

### 6.4 Session-state preservation

Engineering consequence: pivots require a per-session state register that preserves:

- Profile context (which profile is active).
- Record-in-progress (captured but not filed).
- Draft-share (scope selected but not issued).
- Audit-continuity token (so pivoted flows chain in the audit).

PD-2987 §8.6 JP-06 *background-return recovery* is the runtime precedent.

---

## 7. Intent cadence classification

### 7.1 Cadence definitions

- **First-run.** Executes within the first ~5 sessions; rarely re-executed.
- **Daily.** Executes in most active-user sessions.
- **Episodic.** Executes weekly or monthly.
- **Rare.** Executes yearly or event-driven (travel, emergency fire, adult-transition).
- **One-off + internal.** Executes per-issue or per-operational-rhythm; internal-role flows.

### 7.2 Cadence table (from §3.1)

| Cadence | Flows |
|---|---|
| First-run | F-01, F-15 |
| Daily | F-02, F-08, F-18 |
| Episodic | F-03, F-04, F-09, F-11, F-12, F-13, F-14, F-16 |
| Rare | F-05, F-06, F-07 |
| One-off + internal | F-10, F-17 |

### 7.3 Release-planning implications

- **First-run and daily (5 flows) are v1-day-one must-ships.** F-01, F-02, F-08, F-15, F-18. These are the backbone of the active-user session.
- **Episodic (8 flows) are v1 full-scope.** Each corresponds to a PD-2987 journey already authored.
- **Rare (3 flows) are v1 full-scope but with tolerated lower polish.** F-05 emergency must be bulletproof; F-06 adult-transition and F-07 travel tolerate v0.2 polish iterations.
- **One-off + internal (2 flows) split.** F-10 support is v1 (even if ticket-authoring is deferred per DG-6); F-17 aggregates is v0.2.

### 7.4 Emergency-readiness caveat

F-05 is tagged *rare* on cadence but *bulletproof* on reliability. Design production should not use cadence as a priority proxy for emergency flows.

---

## 8. Intent-vs-journey mapping + gap map

Which PD-2987 journeys realise which intents, and where gaps exist.

### 8.1 Coverage table

| Intent | PD-2987 journey(s) | Coverage | Gap notes |
|---|---|---|---|
| IN-01 | J-01, J-04 | Full | — |
| IN-02 | J-02 | Full | Voice-note transcription gap (PD-2987 J-02 E4) |
| IN-03 | J-07 | Full | — |
| IN-04 | J-05, J-06 | Full | — |
| IN-05 | J-08, J-09 | Full | Live-fire path (first-responder lock-screen) is OS-mediated, not an app journey |
| IN-06 | J-10 | Full | — |
| IN-07 | J-12 | Full | PD-2987 tags J-12 at T2 cadence consistent with F-07 rare |
| IN-08 | — | **Gap — no dedicated journey** | PD-2987 handles *glance* as part of J-02 / J-03 home surfaces. Design production may elect to author a J-15 candidate. |
| IN-09 | J-07, J-11 | Full | — |
| IN-10 | J-13 | Full | CF-side ticket authoring deferred (DG-6) |
| IN-11 | J-03 | Full | — |
| IN-12 | J-03 (step 4) | Full | — |
| IN-13 | J-03 E3 + J-11 | Partial | *Escalate* step isn’t a full journey; PD-2991 authors it as F-13 connective tissue |
| IN-14 | J-11 | Full | — |
| IN-15 | — | **Gap — no dedicated journey** | PD-2989 CC-9 flagged a v0.2 J-15 candidate; PD-2991 authors it as F-15 |
| IN-16 | J-14 | Full | — |
| IN-17 | — | **Gap — v0.2-conditional** | PD-2989 CC-1 pre-flagged; no v1 journey expected |
| IN-18 | Infrastructure | Full (runs across all journeys) | — |

### 8.2 Gap summary

- **3 gaps.** IN-08 (author J-15 candidate during design production), IN-15 (PD-2989 CC-9 v0.2 candidate; F-15 in this doc is the interim narrative), IN-17 (v0.2-conditional).
- **0 hard misalignments.** Every coverage-full intent has a PD-2987 journey that fully narrates it.

### 8.3 Recommendations to PD-2987 v0.2

- **J-15 provider-first-use-presence** — promote from CC-9 candidate to ratified journey post-PD-2990.
- **J-16 at-a-glance surface** — consider authoring to close the IN-08 gap. Priority because F-08 is *daily* cadence and the highest-pivot intent.

---

## 9. Multi-intent composite flows

Three composites built from multi-role, multi-intent pathways.

### 9.1 MC-01 — Visit-day composite (CF-01 + PL-01)

**Composite flow.**

- Pre-visit: CF-01 executes F-08 (glance) → F-03 (prove-a-fact) → F-09 (request-records if needed).
- At visit: PL-01 executes F-11 (bundle-90s) → F-12 (ack) OR F-13 (escalate → clinic F-14).
- Post-visit: CF-01 executes F-02 (capture of any new records from visit) → F-01 (implicit background safeguard).

**Intent chain.** IN-08 → IN-03 → IN-09 → IN-11 → IN-12/IN-13 → IN-02 → IN-01.

**Session-state preservation.** Captured visit notes ride the F-02 → F-01 pivot.

### 9.2 MC-02 — Emergency composite (CF-01 + CF-06 + PL-*)

**Composite flow.**

- Pre-emergency: CF-01 executes F-01 (first-run / daily) → F-05 config path → F-04 (optional: invite emergency caregiver).
- Emergency fire: trusted-contact opens the 48h link (F-05 fire path) or first responder accesses lock-screen Medical ID (OS-mediated); PL-* (if receiving a hospital share) executes F-11.
- Post-emergency: CF-01 receives NC-09 audit; at T+48h, auto-revocation fires (F-18 background).

**Intent chain.** IN-01 → IN-04 → IN-05 → (fire) IN-05 continued → IN-18.

### 9.3 MC-03 — Support incident composite (CF-01 + role IN-01)

**Composite flow.**

- CF-01 hits a problem; executes F-10 consent path.
- role IN-01 executes F-16 to resolve.
- Audit continuity: F-18 keeps both sides audit-visible.

**Intent chain.** IN-10 → IN-16 → IN-18.

### 9.4 Composite shape rule

Composites are *illustrative narratives*, not additional flows. They demonstrate how the atomic flows in §§4–5 chain; they do not add new intents or new permission requirements.

---

## 10. Anti-pattern flow register

6 flows the mobile product explicitly refuses (concrete manifestations of PD-2989 §7 anti-intents).

### 10.1 Register

| # | Anti-flow | Refuses | Why refused |
|---|---|---|---|
| AF-01 | *Provider opens mobile app, writes a SOAP note, and charts the billable encounter.* | IN-11 extended into IN-?? clinical-documentation | PD-2989 AI-01; PD-2970 anti-intent #1; PD-2967 HS-11 |
| AF-02 | *Care team chats within the mobile app about a patient in real time.* | Group-messaging substrate | PD-2989 AI-04; PD-2967 AP-11 |
| AF-03 | *CF-01 scrolls a family-genealogy tree editor in the family vault.* | Chrome-only feature | PD-2989 AI-03; PD-2967 DT-09 |
| AF-04 | *Support agent opens CF-01’s records without a consent event.* | Scope creep; AI-10 hide-internal-access | PD-2989 AI-10; PD-2984 DG-7 / PD-2986 DG-10 defaults |
| AF-05 | *CF-01 broadcasts records to an unverified email list.* | Unsolicited broadcast | PD-2989 AI-08; PD-2967 DT-08 |
| AF-06 | *IN-02 operational dashboard lets the viewer drill from aggregates into an individual user profile.* | Derivation of individual behaviour from aggregates | PD-2989 AI-09; P4 pillar breach; PD-2989 IN-17 anti-intent boundary |

### 10.2 Refusal shape

Anti-flows are refused at three layers:

1. **Schema.** No PD-2984 matrix cell supports the flow (permission envelope refusal).
2. **UX.** No affordance surfaces the flow (experiential refusal).
3. **Audit.** If the flow is attempted via API, audit writes a `permission.violation.blocked` event.

### 10.3 Why anti-flows are explicit

Without explicit anti-flow entries, design production may unintentionally drift into them (the *chart-in-mobile* temptation on the provider side is particularly strong). The register is a *refuse-by-shape* reference.

---

## 11. Open-question register (for PD-2990)

6 decision gates.

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-F1 | Is the 18-flow inventory complete for v1? | Yes — 18 flows | Add intent-specific flows for provider specialty | Reduce to ≤ 14 |
| DG-F2 | Should F-08 *at-a-glance* be promoted to a dedicated PD-2987 journey (J-16)? | Yes at v0.2 | Yes at v1 | No |
| DG-F3 | Should F-15 *provider presence* be promoted to PD-2987 journey J-15 at v1 or v0.2? | v0.2 (matches CC-9) | v1 | Never |
| DG-F4 | Is the 3-composite set (MC-01..03) sufficient coverage of multi-intent sessions? | Yes | Add a CF-05 post-transition composite | Remove composites |
| DG-F5 | Is the 6-entry anti-flow register sufficient? | Yes | Add 2–4 entries (e.g. AF-07 *one-tap-full-EHR-download*) | Remove anti-flow register |
| DG-F6 | Does the §6 pivot matrix need formalisation as a PD-2987 §8 cross-cutting pattern (JP-09 *intent pivot*)? | Yes at v0.2 | Yes at v1 | No |

**Combined PD-2990 validation load.** PD-2989 (8 DGs) + PD-2991 (6 DGs) = **14 DGs**. Fits a 2-hour sync envelope comfortably.

---

## 12. Known limitations

1. **Flows cite PD-2987 journey steps rather than re-stating.** This reduces duplication but means a reader unfamiliar with PD-2987 must cross-read.
2. **F-08 at-a-glance is under-narrated** because no PD-2987 journey fully covers it; the F-08 narrative is thin but design production is expected to elaborate.
3. **F-15 provider-presence is speculative** — depends on PD-2990 ratifying CC-9.
4. **F-17 aggregates is v0.2-conditional** and will not ship v1 unless PD-2986 DG-2 and PD-2989 DG-I2 both ratify IN-02 / IN-17.
5. **Pivot matrix is partial.** §6.2 samples 8 of ~20 common pivots; full enumeration would be busywork until design production.
6. **Anti-flow register is not exhaustive.** 6 entries cover the load-bearing refusals; more may surface in design review.
7. **Cadence classification is opinionated.** *Episodic* is a wide band (weekly to monthly); stakeholders may refine during PD-2990.
8. **Session-state preservation (§6.4) is named, not specified.** Engineering downstream owns the runtime spec.
9. **No a11y-specific flows.** Accessibility is cross-cutting and owned at the design-production + engineering layers; not intent-indexed.
10. **IN-18 audit-seam is an infrastructure intent.** F-18 is present for completeness but has no direct user-facing surface.

---

## 13. Self-acceptance gate

10-item self-check.

1. 7-field flow schema (§2). ✓
2. 18 flows enumerated (§3.2: F-01..F-18). ✓
3. Cadence classification applied to every flow (§§3.1, 7.2). ✓
4. Every flow cites PD-2987 journeys where applicable (§8). ✓
5. Every flow cites PD-2984 envelope (§§4–5). ✓
6. Every flow anchors to ≥ 1 PD-2970 pillar (§§4–5). ✓
7. §6 pivot spec includes ≥ 8 pivots (8 in §6.2) and explicit non-pivots (§6.3). ✓
8. §9 multi-intent composites: 3 (MC-01..03). ✓
9. §10 anti-flow register: 6 entries. ✓
10. §11 open questions: 6 DGs for PD-2990. ✓

All 10 checked. Bundle ready for PD-2990.

---

## 14. Handoff

### 14.1 What PD-2991 delivers to PD-2990

- **6 decision gates (§11).** Added to the PD-2990 async questionnaire, producing a combined ~14-DG load.
- **Cadence classification (§7).** PD-2990 reviewers use this as release-planning sanity check.
- **Gap map (§8).** PD-2990 reviewers can ratify whether IN-08 J-16 and IN-15 J-15 are v1 or v0.2.
- **Anti-flow register (§10).** PD-2990 reviewers can challenge or extend.

### 14.2 What PD-2991 delivers to Design Lead

- **Intent-indexed flow catalogue (§§4–5).** The *how-this-intent-appears-in-a-session* reference. Complements PD-2987’s *how-this-role-moves-through-time*.
- **Pivot specification (§6).** Informs navigation architecture — what affordances must stay reachable across intent pivots.
- **Cadence classification (§7).** Informs what is *permanently available* (F-18), *frontpage* (F-08), *one-tap-away* (F-02), *settings-buried* (F-05 config).
- **Anti-flow register (§10).** Informs what must not be surfaced.

### 14.3 What PD-2991 delivers to Engineering Lead

- **Session-state preservation requirement (§6.4).** Defines the per-session state register infrastructure needs to carry across pivots.
- **Gap-implications.** IN-08 requires a fast-resolve home-surface (≤ 3s); IN-11 requires 90s bundle-open budget; engineering constraints.
- **F-18 infrastructure.** Confirms audit-emission is cross-cutting; no per-flow engineering hookup.

### 14.4 PD-2988 story-level closure

On PD-2990 sign-off, the PD-2988 bundle (PD-2989 + PD-2991) ratifies to v0.2 doctrine. PD-2988 parent transitions to *Done*. Design production for intent-indexed flows can begin.

### 14.5 Followups (to v0.2)

- J-15 provider-presence journey (DG-F3).
- J-16 at-a-glance journey (DG-F2).
- JP-09 intent-pivot pattern in PD-2987 (DG-F6).
- F-17 aggregate-dashboard flow (DG-I2 conditional).

---

## 15. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2991 | 2026-04-22 | Initial catalogue. 18 intent-indexed flows (§3): F-01..F-18, one per PD-2989 intent. 7-field flow schema (§2). Cadence classification (§7) — first-run / daily / episodic / rare / one-off. Cross-intent pivot specification (§6) with ≥ 8 sampled pivots and explicit non-pivots. 3 multi-intent composites (§9). 6-entry anti-flow register (§10) refusing AF-01..06. 3 gaps named in the intent-vs-journey mapping (§8: IN-08 J-16 candidate, IN-15 J-15 candidate, IN-17 v0.2-conditional). 6 DGs (§11: DG-F1..F6) for PD-2990; combined PD-2990 load = 14 DGs (8 PD-2989 + 6 PD-2991). 10 known limitations (§12). 10-item self-acceptance gate (§13, all ✓). Handoff to PD-2990 + Design Lead + Engineering Lead (§14). |
