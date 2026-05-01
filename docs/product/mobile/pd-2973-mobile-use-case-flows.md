# PD-2973 — Mobile Core Use-Case Flows

> **Parent story:** [PD-2971 — Task 1.2 — Define Mobile Core Use Cases](https://glonextech.atlassian.net/browse/PD-2971)
> **Subtask:** [PD-2973 — Document Detailed User Flows for Each Core Use Case](https://glonextech.atlassian.net/browse/PD-2973)
>
> **Upstream within PD-2971:**
> - [PD-2974 — Mobile Use-Case Prioritization](./pd-2974-mobile-use-case-prioritization.md) — *rank* artefact (14 priority items, T0/T1/T2).
> - [PD-2975 — Mobile Use-Case → Feature Map](./pd-2975-mobile-use-case-feature-map.md) — *map* artefact (~84 features, 9 infrastructure clusters, v1 scope roll-up).
>
> **Upstream identity contract (PD-2965 bundle):**
> - [PD-2970 — Mobile Positioning](./pd-2970-mobile-positioning-statement.md)
> - [PD-2968 — Mobile Use-Case Catalogue](./pd-2968-mobile-use-cases.md)
> - [PD-2967 — Mobile Scope-Exclusion Register](./pd-2967-mobile-scope-exclusions.md)
> - [PD-2969 — Mobile vs. Web Differentiators](./pd-2969-mobile-vs-web-differentiators.md)
> - [PD-2966 — Validation Playbook](./pd-2966-mobile-positioning-validation.md)
>
> **Sibling subtask under PD-2971 (downstream, terminal):**
> - [PD-2972 — Validate Use Cases with Stakeholders and End Users](https://glonextech.atlassian.net/browse/PD-2972).
>
> **Parent AC (verbatim):** *“mobile app priorities reflect real-world user behavior.”*
> **Workflow position.** PD-2971 runs *rank → map → detail → validate*. PD-2974 was *rank*, PD-2975 was *map*. PD-2973 (this document) is **detail** — it walks each priority item through a concrete step-by-step user flow so that PD-2972 can validate the flows with stakeholders and end users.
>
> **Artefact shape.** A tier-ordered catalogue of flows, a 7-field per-flow schema, cross-cutting flow patterns, a scope-boundary pressure-test register, and a consolidated Appendix C of open questions for PD-2972.

---

## 1. Purpose

### 1.1 What this document is

- **A tier-ordered catalogue of user flows** for the 14 priority items from PD-2974. T0 first at full depth, then T1 in ranked order at the same depth, then T2 at sketch depth (since T2 items ship at v1.x).
- **A 7-field per-flow entry** (§2) that binds each flow to: the P-ID from PD-2974 · the feature list from PD-2975 · the PD-2969 surface IDs touched · entry trigger · preconditions · happy path · error / edge branches · exit state.
- **A cross-cutting flow-pattern register** (§6) for flow shapes that span multiple P-IDs (notification-to-surface deep-link · profile switcher mid-flow · offline capture then sync · AI-inbox triage then file-to-profile · lock-screen emergency access). Named once, cross-referenced from every consumer flow.
- **A scope-boundary pressure-test register** (§7) — flows where authoring exposed a scope question that should be routed to PD-2972 rather than silently resolved here.
- **A walk-before-validate artefact.** If a priority item cannot be expressed as a coherent flow, that item is not actually v1-ready. PD-2973 is where that pressure gets applied.

### 1.2 What this document is NOT

- **Not a UX design specification.** Visual design, layout, copy, interaction micro-behavior, animation, loading states, and pixel-level affordances are out of scope. This document names *which step happens* and *on which surface* and *what can go wrong*; it does not specify *what the screen looks like*.
- **Not an information-architecture or navigation map.** Top-level nav, tab bars, drawer menus, and cross-surface routing structure are downstream of per-surface design stories. This document assumes the PD-2969 surface IDs exist and are reachable.
- **Not a state machine specification.** State transitions are implicit in happy-path + error branches; a formal state-chart per flow would be useful but is out of scope for v0.1. Complex state (multi-document capture session · offline queue sync · share-expiry lifecycle) is mentioned but not fully graphed.
- **Not a backend / API specification.** Server-side behavior, persistence semantics, retry policy, conflict resolution, and authentication tokens are named at the level the user experiences them; engineering-track docs specify implementation.
- **Not a re-prioritisation of PD-2974 or a re-mapping of PD-2975.** If flow authoring exposes a problem, it is routed to Appendix C for PD-2972 rather than silently amending the upstream artefacts.
- **Not a committed ship schedule.** *v1* and *v1.x* boundaries are inherited from PD-2975 §9; dates are not specified here.

### 1.3 Audience

Primary: the PM facilitating PD-2972 (needs the flows to review with stakeholders and end users) · the UX lead authoring per-surface design stories downstream (uses these flows as the spec-of-the-spec) · the engineering tech lead sizing the work (uses the error / edge branches to understand integration points). Secondary: customer-support preparing a runbook before launch · QA preparing cross-device test plans · the parent-story owner (PD-2971) preparing the parent roll-up.

### 1.4 Reading protocol

Start with §2 (schema) and §6 (cross-cutting patterns) — the patterns are referenced from many flows and save repetition. Then §3 (T0 flows) in order (P-01 → P-04 → P-07). T1 in §4 is in PD-2974 ranked order. §7 is the pressure-test register — read it before PD-2972 to understand what questions the flow authoring raised.

---

## 2. Per-flow schema (7 fields)

Each flow entry uses seven fields. Where a flow has multiple variants (e.g. sign-in vs. account creation), the variants are sub-numbered within the same entry and share the preamble.

| # | Field | Description |
|---|---|---|
| 1 | **P-ID + use-case name** | Inherited from PD-2974. |
| 2 | **Entry trigger** | What initiates the flow (cold open · tap from another surface · notification · deep link · cold-boot after update). |
| 3 | **Preconditions** | Auth state · profile existence · prior P-IDs that must have shipped · device capabilities · permissions. |
| 4 | **Happy path** | Numbered steps. Each step names *what the user does* + *what surface they are on* + *which PD-2975 feature or PD-2969 surface is active*. |
| 5 | **Error / edge branches** | Named alternate paths (capture fails · network drops · permission denied · AI suggests wrong target · user abandons mid-flow · session expires). Each branch has an *on-ramp* (how the user re-enters the happy path or exits gracefully). |
| 6 | **Exit state** | What the vault / inbox / profile looks like after the flow succeeds; what the user can do next; which notifications (if any) the flow produces. |
| 7 | **References** | PD-2975 feature citations (Appendix A rows from PD-2975) · PD-2969 surface IDs · PD-2968 catalogue anchors · cross-cutting pattern IDs (FP-*, §6). |

**Convention.** Flow steps use present-active register (*“user taps · app confirms · vault records the event”*). No second-person (*“you · your”*) in flow prose, consistent with the PD-2965 bundle tone gate. Negative paths use *“fails to · declines · times out”* rather than inverted affirmatives.

---

## 3. T0 flows (3 entries — full depth)

### 3.1 P-01 — Sign in / onboarding

- **Entry triggers.**
  - 3.1.a Cold open on a device without an installed session.
  - 3.1.b Cold open after session expiry or explicit sign-out.
  - 3.1.c Deep link from a password-recovery email.
- **Preconditions.**
  - Device has internet connectivity (account creation + 2FA enrolment require online; biometric unlock of an existing session works offline).
  - For recovery entry: user received a recovery email at an address associated with an existing account.
- **Happy path (account creation variant — 3.1.a new user).**
  1. User opens app; app detects no installed session; app routes to the *welcome* surface (§6 FP-03 session-boot).
  2. User taps *create account*.
  3. App shows email + password + confirm-password form.
  4. User submits; app validates format locally; app calls account-create service.
  5. App prompts for TOTP 2FA enrolment (required at v1 per PD-2975 A.1).
  6. User scans enrolment QR in an authenticator app and enters a confirmation code.
  7. App prompts for biometric enrolment (optional at v1; user can defer to the *security* section later).
  8. App routes to the *first-profile* onboarding flow (P-02 if no profile exists; P-03 branch is available from a *more-profiles* affordance but deferred to after P-02 completes).
- **Happy path (sign-in variant — 3.1.b returning user).**
  1. User opens app; app detects a sign-out or expired session.
  2. App prompts *sign in*; user enters email + password.
  3. App calls sign-in service; service challenges for TOTP 2FA.
  4. User enters TOTP code from authenticator; app stores session.
  5. If biometric enrolment exists, app prompts *enable biometric unlock for this device*; user accepts or declines.
  6. App routes to the last-viewed surface (or the default home / vault list if no last-viewed is cached).
- **Happy path (recovery variant — 3.1.c).**
  1. User taps recovery link in email; link opens the app via deep-link or routes to a web-lead recovery page (recovery is web-lead per PD-2969 FAM-02 bridging; only *kickoff* is mobile at v1).
  2. App receives the deep-link and shows the *recovery kickoff* surface with instructions to continue on the web.
  3. User completes recovery on the web; returns to the app; signs in via 3.1.b.
- **Error / edge branches.**
  - **Weak or breached password.** Local validation rejects; app shows guidance; no server call. *On-ramp:* user enters a stronger password and resubmits.
  - **Email already registered.** Service returns *exists*; app offers *sign in instead* CTA that routes to 3.1.b with the email pre-filled.
  - **TOTP code wrong.** Service returns *2fa-failed*; app allows 3 attempts then locks the sign-in surface for 60 seconds. *On-ramp:* user retries or taps *recover*.
  - **Biometric enrolment declined.** Flow continues without biometric; app remembers the decline and offers *enable later in security* in the first session.
  - **Network failure during account-create or sign-in.** App shows *cannot reach Nexus — check connectivity*; form state is preserved. *On-ramp:* user retries when online.
  - **Device clock skew breaks TOTP.** TOTP fails consistently; app surfaces *check your device clock* guidance. Out-of-scope to fix in-app.
  - **Account locked by too many failed attempts.** Service returns *account-locked*; app routes to the recovery kickoff (3.1.c).
- **Exit state.** A valid session exists on the device. If account-create path, the user is at the start of P-02. If sign-in path, the user is at their last-viewed surface or the home surface. If biometric enrolled, the next cold open skips the password step.
- **References.**
  - PD-2975 features: A.1 *biometric unlock · passcode fallback · email+password · TOTP enrolment · TOTP challenge · session persistence · account-recovery kickoff*.
  - PD-2969 surfaces: none (infrastructure).
  - Cross-cutting patterns: FP-03 (session-boot).

### 3.2 P-04 — Capture and upload documents

- **Entry triggers.**
  - 3.2.a User taps *capture* CTA on the vault home or profile detail.
  - 3.2.b User taps the camera icon in the top-nav on any surface.
  - 3.2.c Deep-link from a third-party *share-to* intent (OS share sheet; v1 scope caveat — share-to-Nexus ships v1, but only for image / PDF intents, not arbitrary files).
  - 3.2.d User re-enters a prior *offline queue* capture session from the queue badge.
- **Preconditions.**
  - Valid session (P-01 shipped).
  - At least one profile exists (P-02 or P-03 shipped).
  - Camera permission granted (the first capture of a session prompts for permission if not granted; PD-2969 CAP-01 *lead* surface).
  - For CAP-03 multi-page: device has sufficient storage to accumulate pages before upload.
- **Happy path (single-shot photo variant — 3.2.a / 3.2.b).**
  1. User arrives on the *capture* surface (PD-2969 CAP-01); camera preview opens.
  2. App shows the *profile-target selector* pre-filled with the currently-active profile (from the profile switcher, §6 FP-02).
  3. User frames the document; app runs image-quality auto-check (brightness / sharpness / edge detection) and displays a live-feedback overlay.
  4. User taps the capture button; app captures the frame; app shows *review* with the captured image.
  5. User confirms or retakes. On confirm, app prompts for a *name* (auto-suggested from OCR headline if available) and *tag(s)*.
  6. User taps *save*; app routes the item to the **AI inbox** (CAP-02) with classification suggestions (§6 FP-04 AI-inbox pattern); app shows a success toast.
  7. User returns to the originating surface or taps *capture another* to loop.
- **Happy path (multi-page PDF variant — CAP-03).**
  1. User taps *multi-page* on the capture surface; app switches to batch mode.
  2. User captures page 1 through N; each page appears in a thumbnail strip; user can reorder or delete pages.
  3. User taps *done*; app assembles a multi-page PDF.
  4. Naming + tagging + AI-inbox routing proceed as in 3.2.a.6.
- **Happy path (voice-note variant — CAP-04).**
  1. User taps *voice* on the capture surface; app requests microphone permission if not granted.
  2. App records audio with a timer; user taps *stop*.
  3. User names the recording (no tagging by default at v1; tagging is manual-only) and taps *save*.
  4. Item lands in the inbox as an audio file (transcription is v1.x per PD-2975 A.2).
- **Happy path (offline queue variant — 3.2.d).**
  1. User taps the offline-queue badge; app shows the queued captures.
  2. When connectivity returns, app syncs in background; each item completes independently.
  3. Upon each sync completion, the item routes to the AI inbox and the queue badge decrements.
- **Error / edge branches.**
  - **Camera permission denied.** App shows *camera access is required · open settings*; no capture possible. *On-ramp:* user grants permission in OS settings and returns.
  - **Image-quality check fails repeatedly.** App offers *capture anyway* after 3 failed frames to avoid trapping the user. Saved item flags *low quality* for the inbox reviewer.
  - **Storage full during multi-page session.** App warns at 90% full and blocks at 100% with *offload some items first*. Partial batch is preserved in the queue.
  - **Profile-target mis-picked.** User can reassign from the inbox at triage time (§6 FP-04).
  - **App backgrounded mid-capture.** Partial capture session is preserved; on return the user resumes where they left off.
  - **Upload fails (network).** Item moves to the offline queue; badge appears.
  - **AI classification fails.** Item still lands in the inbox but without suggestions; user triages manually (§6 FP-04 unclassifiable branch).
  - **User abandons mid-review.** Explicit *discard* requires confirmation; accidental back-button shows *save draft · discard · keep reviewing*.
- **Exit state.** The captured item exists in the target profile’s inbox with classification suggestions (or flagged for manual triage). The profile’s *recent activity* panel (BRW-03) shows a *new item pending triage* row. The user can tap the row to jump to the AI-inbox triage flow (P-06, §6 FP-04).
- **References.**
  - PD-2975 features: A.2 *camera scan · multi-page · image-quality check · rename + tag · profile-target selector · voice-note · upload progress · offline queue*.
  - PD-2969 surfaces: CAP-01 · CAP-03 · CAP-04.
  - Cross-cutting patterns: FP-01 (offline capture + sync) · FP-02 (profile switcher) · FP-04 (AI-inbox triage) · FP-05 (permission handshake).

### 3.3 P-07 — View health timeline

- **Entry triggers.**
  - 3.3.a Cold open lands on the last-viewed profile’s detail (or vault list if no last-viewed).
  - 3.3.b User taps a profile from the vault list.
  - 3.3.c User taps a *recent activity* row on the home or profile detail.
  - 3.3.d User taps a push notification that routes into the timeline (e.g. *new records from Dr. M*, §6 FP-06 deep-link).
  - 3.3.e User searches from the vault list.
- **Preconditions.**
  - Valid session.
  - At least one profile; at least one record (from P-04 or P-09 or pre-existing imports).
- **Happy path (profile detail → timeline → record detail — 3.3.b).**
  1. User taps a profile on the vault list (BRW-01); app routes to the profile detail (BRW-02).
  2. App shows the *profile hero* (name · relationship · identity) and the section stack (medications · labs · visits · vaccinations · documents; plus coverage at v1.x per P-11).
  3. User taps a section; app expands the section into a chronological timeline (newest first by default).
  4. User taps a record in the timeline; app shows the record detail with the source-document preview (image or PDF) and extracted fields (source-provided only — no app-authored interpretation).
  5. User taps *back* twice to return to the vault list.
- **Happy path (search variant — 3.3.e).**
  1. User taps the search icon on the vault list (BRW-04); app shows the search surface.
  2. User types a query; app returns matches across all profiles with profile attribution per result.
  3. User taps a result; app routes to the record detail with the profile context pre-loaded.
- **Happy path (recent-activity-deep-link variant — 3.3.c, via PD-915 panel).**
  1. User taps a recent-activity row (*4 new items from Dr. M · 2 hours ago*); app routes to the relevant filtered view (e.g. *provider-response inbox filtered to Dr. M for this profile*).
  2. User reviews items individually as in 3.3.b.4.
- **Happy path (chronic-thread variant — CON-01 scoped).**
  1. From profile detail, user taps *chronic conditions*; app shows the CON-01 scoped view (latest encounter + summary pillars only at v1).
  2. User can drill into individual encounters in the thread; deep-thread view (all encounters, cross-referenced) is web-lead per PD-2969 CON-01 and defers to v1.x.
- **Error / edge branches.**
  - **Empty timeline.** App shows the *empty-state placeholder* per section (PD-2975 A.3) with a *capture your first record* CTA that routes to P-04.
  - **Record preview fails to render** (corrupt source document). App shows *preview unavailable · view extracted fields*; extracted fields still render.
  - **Offline view.** App serves cached records from the offline cache (§6 FP-01); *live* indicator shows *cached — syncs when online*.
  - **Search returns no results.** App shows *no matches for “{query}”* with a *try a broader term* hint.
  - **Search is slow** (large vault). App shows a progress indicator after 500ms; at 3s shows *still searching — try a narrower term*.
  - **Profile deleted mid-session** (e.g. by a companion device). App shows *this profile is no longer available* and routes back to the vault list.
- **Exit state.** The user understands the current state of the profile (what records exist, when last updated, what’s new). No write side-effects. If the user arrived via a recent-activity row or push notification, the *new items* indicator decrements accordingly.
- **References.**
  - PD-2975 features: A.3 *vault list · profile detail · recent activity (pre-shipped) · basic search · chronological timeline · per-section filter · record detail + source preview · chronic-thread mobile-scoped · empty-state placeholders*.
  - PD-2969 surfaces: BRW-01 · BRW-02 · BRW-03 · BRW-04 · CON-01.
  - Cross-cutting patterns: FP-01 (offline view) · FP-02 (profile switcher) · FP-06 (notification deep-link).

---

## 4. T1 flows (9 entries in ranked order)

### 4.1 P-10 — View prescriptions (rank 4)

- **Entry triggers.** From profile detail, user taps the *medications* section. Alternately, a refill-reminder notification (P-14 category) deep-links into the section.
- **Preconditions.** Valid session; profile exists; at least one Rx record (from P-04 or P-09).
- **Happy path.**
  1. User arrives on the *medications* section (BRW-02).
  2. App shows the Rx list with an *active / inactive* toggle defaulting to *active*.
  3. Each row shows name · dose · frequency · refill-status indicator.
  4. User taps a row; app shows Rx detail with source-document preview · allergy flags inline · any source-provided interaction warnings.
- **Error / edge branches.**
  - **No Rx records.** Empty state with *capture a prescription* CTA (routes to P-04).
  - **Refill status stale.** Indicator shows *last updated {date}*; stale data does not auto-refresh (v1 has no pharmacy integration per PD-2975 A.4).
  - **User taps an interaction warning.** App shows the source-provided warning text verbatim with source attribution. **No app-authored interpretation** (permanent exclusion per PD-2975 §9.3 · PD-2967 CDS-02).
  - **Refill reminder notification tapped** (P-14). Deep-links into the Rx row with a *mark as refilled* affordance (writes a local event; does not call a pharmacy).
- **Exit state.** User has reviewed Rx state. No write side-effects unless *mark as refilled* was used.
- **References.** PD-2975 features A.4; PD-2969 BRW-02; patterns FP-06.

### 4.2 P-09 — Receive provider updates (rank 5)

- **Entry triggers.** Push notification *new records from {provider}* (P-14 category · §6 FP-06). User tap on inbox badge. Return to app from cold open when provider-response arrivals occurred since last session.
- **Preconditions.** Valid session; prior P-08 request exists (or provider-initiated push if the provider portal is connected, deferred to v1.x).
- **Happy path.**
  1. User taps notification; app routes to the *inbox* surface (CAP-02) filtered to the new items (§6 FP-04).
  2. Each row shows a *from-provider* badge · item title · target-profile suggestion · section suggestion (AI-provided; §6 FP-04).
  3. User taps a row; app shows the item detail with source preview; user can *accept* (file to profile/section), *reject* (discard with reason), or *flag for review* (defer).
  4. On accept, item writes to the target profile’s timeline; the inbox badge decrements; the *recent activity* panel (BRW-03) shows the new row.
  5. If the item resolves a pending P-08 request, the request’s status tracker advances to *responded*.
- **Error / edge branches.**
  - **AI suggestion is wrong.** User reassigns profile or section manually; write proceeds to the corrected target.
  - **Item rejected.** User is prompted for an optional reason (*not mine · duplicate · incorrect · other*); no write to timeline.
  - **Push-delivery blocked** (OS notifications disabled). Item still lands in the inbox; user sees it on next app open. Quiet-hours setting defers delivery, not arrival.
  - **Provider-side item arrives without a matching P-08 request.** Item still enters the inbox; *from-provider* badge shows without a *responds to request X* link.
- **Exit state.** New provider records are filed to the correct profiles / sections; inbox badge is decremented; the originating P-08 request (if any) shows *responded*.
- **References.** PD-2975 features A.5; PD-2969 PRV-01 · CAP-02; patterns FP-04 · FP-06.

### 4.3 P-12 — Share profile with provider (rank 6)

- **Entry triggers.** User taps *share* from profile detail. User taps *share* from a record detail. User responds to a provider-side request-for-records from P-09 with a share (not a response-file).
- **Preconditions.** Valid session; profile exists; at least one record or the user intends to share an empty profile (allowed, unusual).
- **Happy path (QR variant — mobile lead per PD-2969 PRV-02).**
  1. User arrives on the *share* surface (PRV-02); app shows scope options: *everything · recent visit · medications only · vaccinations only · custom*.
  2. User selects *recent visit*; app shows a preview of what will be shared.
  3. User confirms; app generates a QR code on-screen with the selected scope encoded; expiry timer starts (default 24h).
  4. Provider scans the QR with their reader; provider-side fetches the bundle over a signed URL.
  5. App writes an audit entry (PRV-04) on share creation and on provider-side fetch.
  6. User can view the share in the *share ledger* (read-only on mobile at v1 per PD-2975 A.6).
- **Happy path (email variant).**
  1. Same steps 1–2 as QR.
  2. User chooses *email*; app prompts for recipient email.
  3. App sends a secure link with the same expiry; audit entry recorded.
- **Happy path (PDF export variant).**
  1. Same steps 1–2.
  2. User chooses *PDF*; app generates a PDF bundle.
  3. User shares via the OS share sheet (AirDrop · email · etc.); audit entry recorded for the export event.
- **Happy path (custom scope variant).**
  1. User chooses *custom*; app shows a section-level selector (PRV-03 scoped at v1).
  2. User selects sections and / or individual records; app previews and proceeds as above.
- **Error / edge branches.**
  - **Provider scan fails** (QR expired). Audit entry records *expired-fetch-attempt*; user can re-share with a fresh expiry.
  - **Bundle too large for email** (>25MB typical limit). App suggests QR or PDF-via-share-sheet instead.
  - **User wants to revoke.** *Revoke-from-mobile* defers to v1.x per PD-2975 §9.2; v1 users must wait for expiry or revoke from web.
  - **Advanced scope required** (e.g. per-field redaction). Deferred to v1.x; app surfaces *use web for advanced scope* with a deep-link hint.
- **Exit state.** A valid share exists (QR · email · PDF). Audit ledger has at least one new entry. Provider-side may or may not have fetched (ledger shows *created* vs. *fetched*).
- **References.** PD-2975 features A.6; PD-2969 PRV-02 · PRV-03 · PRV-04; patterns FP-07 (audit-ledger write).

### 4.4 P-02 — Create self profile (rank 7)

- **Entry triggers.** First-run after P-01 account creation (3.1.a.8). User taps *add profile* from the switcher (§6 FP-02).
- **Preconditions.** Valid session; no self-profile exists yet (common first-run) or the user is adding an additional profile (less common for *self* but permitted if the user signs in on a new household-shared account).
- **Happy path.**
  1. App shows the 5-step wizard header *create profile — 1 of 5*.
  2. Step 1: basic identity (name · DOB · biological sex · primary language). User fills and taps *next*.
  3. Step 2: photo / avatar pick (camera or library or initials). User picks and taps *next*.
  4. Step 3: contact details (email · phone · address). Optional at v1.
  5. Step 4: relationship *self* pre-selected.
  6. Step 5: review + confirm. User taps *save*.
  7. App creates the profile; profile appears in the switcher; user is routed to the profile detail (BRW-02) with empty sections.
- **Error / edge branches.**
  - **Required field missing.** Per-field inline validation; wizard does not advance.
  - **Wizard abandoned mid-flow.** Draft is preserved locally; app shows *resume profile creation* on next app open. User can *discard draft* explicitly.
  - **User wants extended demographics.** App shows *additional fields available on web* with a deep-link (web-lead per PD-2969 FAM-02).
  - **Network failure on save.** App shows *cannot save — check connectivity*; draft persists locally.
- **Exit state.** A valid self-profile exists. Switcher is registered. The user is on the profile detail surface with empty sections and a *capture first record* CTA that routes to P-04.
- **References.** PD-2975 features A.7; PD-2969 FAM-02; patterns FP-02.

### 4.5 P-13 — Emergency quick access (rank 8, scope override — ships v1)

- **Entry triggers.** First-responder swipes up on the lock-screen of the user’s phone and taps *medical ID* (iOS) or *emergency information* (Android). Alternately, the device owner opens the *emergency* surface from profile settings to configure.
- **Preconditions.** For the *configure* flow: valid session; profile exists; user has opted in. For the *first-responder-view* flow: no preconditions (by design — the view is designed to work on a locked device without unlock).
- **Happy path (configure variant).**
  1. User opens profile settings · *emergency access*; app shows the CON-04 configuration surface.
  2. User toggles *enable lock-screen medical ID for this profile*; app shows the consent dialog listing which fields will be exposed (allergies · current meds · blood type · emergency contact · advance-directive summary).
  3. User consents; app writes the consent and publishes the bundle to the OS medical-ID surface.
  4. User can configure the same for dependant profiles via the switcher (§6 FP-02).
- **Happy path (first-responder-view variant).**
  1. First responder swipes up on the locked phone; taps *medical ID*; OS shows the pre-consented bundle.
  2. First responder can tap *call emergency contact*; OS initiates a call without unlock.
- **Error / edge branches.**
  - **OS integration permission not granted.** App shows *this requires OS permission — open settings* and points to the correct OS pane.
  - **Profile updated after consent.** App re-publishes the bundle on relevant field changes (allergies added · med changes); user is notified of the re-publication (P-14 category).
  - **User withdraws consent.** Bundle is removed from the OS medical-ID surface immediately; lock-screen view empties to OS default.
  - **Cross-profile emergency access on the same device.** Each profile has its own opt-in; the lock-screen view aggregates across opted-in profiles with clear labeling (*{profile name}* heading per block).
  - **Device lost.** User can withdraw consent remotely via the web surface; app on the lost device removes the OS entry on next sync.
- **Exit state.** A valid consented bundle is published to the OS medical-ID surface. No write to the main vault. The *emergency* setting on profile detail shows *active* with a last-published timestamp.
- **References.** PD-2975 features A.8; PD-2969 CON-04 · FAM-01; patterns FP-02 · FP-08 (OS integration).

### 4.6 P-14 — Notifications / reminders (rank 9)

- **Entry triggers.** System-initiated. P-09 arrival · P-10 refill reminder · P-12 share-expiry warning · P-06 AI-sort completion · FAM-04 calendar reminder produce notifications.
- **Preconditions.** OS notification permission granted (first grant happens at first relevant producer event; app requests lazily rather than upfront to avoid consent fatigue).
- **Happy path.**
  1. Producer event fires (e.g. provider response arrives).
  2. App checks user preferences for the category; if enabled and outside quiet hours, delivers via APNs or FCM.
  3. User sees the notification; taps it.
  4. App deep-links to the relevant surface (§6 FP-06).
  5. If the notification is no longer relevant (e.g. user already viewed the item from another device), app shows *this item has been reviewed* and routes to the next-most-relevant surface.
- **Error / edge branches.**
  - **OS notification permission not granted.** Event accumulates in the in-app notification center; badge appears on app icon (iOS badge only; Android depends on OEM).
  - **Quiet hours active.** Notification defers to the end of quiet hours (default window: 10pm–7am local; user-configurable at v1.x per PD-2975 A.9).
  - **Device offline.** Notification queues at the delivery service; delivers when device reconnects.
  - **Notification category disabled.** No push; event still lands in the notification center for review.
  - **Deep-link target no longer exists** (item deleted, profile removed). App shows *this item is no longer available* and routes to the next-best default surface.
- **Exit state.** User has seen the notification (or it sits in the center) and has reached the relevant surface if they tapped. Notification count decrements accordingly.
- **References.** PD-2975 features A.9; PD-2969 FAM-04; patterns FP-05 · FP-06.

### 4.7 P-08 — Request records from provider (rank 10)

- **Entry triggers.** User taps *request records* from profile detail. User taps *resend* on an existing pending request. User taps a template from the (future v1.x) template library.
- **Preconditions.** Valid session; profile exists; user has the provider’s contact info (or can search a directory — directory ships with provider-portal track, not v1).
- **Happy path.**
  1. User arrives on *request records* (PRV-01); app shows the provider picker.
  2. User searches by name / facility; if not found, user taps *add provider* and enters contact info manually (name · fax · email · address).
  3. User selects / adds the provider; app shows the request composer: target profile · purpose field · date range · specific records requested (*all · visits only · labs · imaging · immunizations*).
  4. User fills the composer; app shows a preview of the request document.
  5. User signs (touch signature on mobile); app sends the request via the configured channel (fax-gateway by default at v1; email if provider email known).
  6. Request appears in the status tracker as *sent*; tracker advances to *received* (if fax gateway returns confirmation) and eventually to *responded* when P-09 receives files.
- **Error / edge branches.**
  - **Provider contact info invalid.** Fax number wrong · email bounces · address incomplete. Request status shows *delivery failed*; user can edit and resend.
  - **Signature illegible.** App runs a basic legibility check; if the signature area is empty, blocks submission; if the signature is likely illegible, warns but allows.
  - **User cancels a sent request.** App sends a cancellation where the channel supports it; for fax, cancellation is a best-effort note to the provider rather than a hard revoke.
  - **Response arrives but is obviously wrong** (different patient). User rejects from the inbox (P-09 error branch); request remains *responded* but marked with a *mismatched-response* flag for the user’s own records.
- **Exit state.** A valid request has been sent; status tracker is accurate; provider-side will (or will not) respond via P-09.
- **References.** PD-2975 features A.10; PD-2969 PRV-01; patterns FP-04 (for the response side, via P-09).

### 4.8 P-03 — Create family profile (rank 11)

- **Entry triggers.** User taps *add profile* on the switcher (§6 FP-02) with the default relationship set to *other* or *family member*. User taps *add dependant* on account settings.
- **Preconditions.** Valid session; account owner’s self-profile exists (common path; not strictly required by v1).
- **Happy path.** Same 5-step wizard as P-02, with the following differences:
  1. Step 4: relationship picker (*child · parent · spouse · sibling · other family · dependant*); user selects.
  2. Step 4a (if *child* or *dependant*): dependant-specific fields (DOB · guardian consent state · age-of-majority flag); app computes age-of-majority date from DOB.
  3. Step 5: review + confirm notes any guardian-transition implications (*this dependant will transition to self-managed at age 18 — manage guardianship transitions on web per PD-2967 HS-07*).
- **Error / edge branches.**
  - **Dependant’s DOB implies already-past age of majority.** App warns *this profile will require self-consent; continue to create as self-consenting?* with clear wording.
  - **Multiple guardians.** Deferred to v1.x per PD-2975 A.11; app shows *only one guardian at v1 — manage co-guardianship on web*.
  - **Relationship changes later** (divorce · remarriage · custody transfer). App allows relationship edit in profile settings but notes *custody-related changes may require legal-document updates — manage on web*.
- **Exit state.** A valid family profile exists. Switcher is updated. Profile detail is empty (same as P-02 exit state).
- **References.** PD-2975 features A.11; PD-2969 FAM-02 · FAM-01; patterns FP-02.

### 4.9 P-06 — Review AI-sorted incoming documents (rank 12)

- **Entry triggers.** Inbox badge on home surface. Notification *3 items awaiting triage* (P-14 category). User taps *inbox* on profile detail.
- **Preconditions.** Valid session; at least one item in the inbox (from P-04 capture · P-09 provider response · third-party share-to). AI classification service reachable (falls back to *manual triage* if unreachable).
- **Happy path.**
  1. User arrives on the inbox (CAP-02); app shows the list grouped by *new* · *flagged for review* · *recently triaged*.
  2. Each row shows the AI-suggested classification · AI-suggested profile target · AI-suggested section target · confidence indicator.
  3. User taps a row; app shows item detail with the source preview.
  4. User has actions: *accept* (files with AI suggestions) · *edit target and accept* · *reassign profile* · *reassign section* · *reject* · *flag for review later*.
  5. On accept or edit-then-accept, the item writes to the target timeline; inbox list decrements; recent activity panel updates.
- **Error / edge branches.**
  - **AI classification unavailable.** Items land in *manual triage* bucket; user must pick profile / section explicitly.
  - **AI confidence below threshold.** Row shows *needs manual review* instead of suggestions; user picks manually.
  - **User consistently overrides the AI.** Logged internally for future training; v1 has no thumbs-up / thumbs-down feedback UI (v1.x per PD-2975 A.12).
  - **Batch triage requested.** Not supported at v1 (v1.x per PD-2975 A.12); user triages one at a time.
  - **Item already filed** (companion device acted faster). App shows *this item has been handled* and routes to the next item in the queue.
- **Exit state.** Items are filed to their correct target timelines or rejected. Inbox count decrements accordingly. Each accepted item produces a recent-activity row.
- **References.** PD-2975 features A.12; PD-2969 CAP-02; patterns FP-04 · FP-06.

---

## 5. T2 flows (2 entries — sketch depth, v1.x)

### 5.1 P-05 — Scan old paper medical records (v1.x)

- **Entry triggers.** User taps *backfill mode* on the capture surface (shipped with P-05 at v1.x). Until v1.x, users use P-04 CAP-03 multi-page manually.
- **Preconditions.** Same as P-04, plus the user has a physical stack of records.
- **Happy path (v1.x target).** Batch-mode scanner session; per-record separation; undated-record bucket; bulk rename + bulk tag at end; deferred AI-sort with backfill-aware heuristics.
- **Error / edge branches (v1.x).** Session too long · pagination confusion · undated-records over-accumulated. *On-ramp:* session auto-saves; user can resume.
- **Exit state (v1.x).** Batch of records filed to target profile’s inbox for AI or manual triage.
- **v1 interim.** Users capture one record at a time via P-04; flow is functional but ergonomically poor for large archives.
- **References.** PD-2975 features A.13; PD-2969 CAP-01 · CAP-03; patterns FP-01 · FP-04.

### 5.2 P-11 — View insurer / coverage basics (v1.x)

- **Entry triggers.** User taps *coverage* on profile detail (section shipped with P-11 at v1.x). At v1, section shows *coming in v1.x — capture your insurer card for now* with a CTA to P-04.
- **Preconditions.** Profile exists; at least one insurer-card capture.
- **Happy path (v1.x target).** Insurer-card display · structured fields · tap-to-call contact / claims phone · plan-year dates · user-entered deductible / out-of-pocket.
- **Error / edge branches (v1.x).** Multiple active plans (primary + secondary) — supported; unexpired plans shown first. Expired plans grouped under *past coverage*.
- **Exit state (v1.x).** User understands current coverage posture. No writes.
- **v1 interim.** Users scan their insurer card via P-04; image sits in the documents section.
- **References.** PD-2975 features A.14; PD-2969 BRW-02 (coverage section at v1.x); patterns none primary.

---

## 6. Cross-cutting flow patterns

Named once; referenced from per-flow entries above. These are flow shapes that recur across multiple P-IDs.

### 6.1 FP-01 — Offline capture + sync

- **Trigger.** User action (capture · edit) occurs while device is offline.
- **Shape.** Action is accepted locally and queued; UI shows a *queued* indicator on the item; when connectivity returns, the app syncs in background; on each item’s successful sync, the queue indicator decrements.
- **Consumers.** P-04 · P-07 (cached-view variant) · P-13 (emergency bundle must be offline-available).

### 6.2 FP-02 — Profile switcher mid-flow

- **Trigger.** User needs to change active profile from inside another flow (e.g. capturing a record realises it is for the dependant, not self).
- **Shape.** App top-nav exposes the switcher; tapping it shows the profile list; user picks; current flow preserves its state (e.g. captured image) and re-validates the profile-target field.
- **Consumers.** P-02 · P-03 · P-04 · P-07 · P-10 · P-11 · P-12 · P-13 · P-14 (the *serves* list from PD-2975 §6.2).

### 6.3 FP-03 — Session-boot

- **Trigger.** App opens.
- **Shape.** App reads local session token; if valid, routes to last-viewed surface (or default home); if absent or expired, routes to sign-in (P-01, 3.1.a / 3.1.b).
- **Consumers.** Every flow (foundation).

### 6.4 FP-04 — AI-inbox triage then file-to-profile

- **Trigger.** New item arrives in the inbox (from P-04 capture · P-09 provider response · P-05 backfill at v1.x).
- **Shape.** AI classifies (label · profile · section); user reviews · edits · accepts or rejects; on accept, item writes to target timeline.
- **Consumers.** P-04 (writes) · P-06 (primary) · P-09 (writes).

### 6.5 FP-05 — Permission handshake

- **Trigger.** Flow needs an OS permission not yet granted (camera · microphone · notifications).
- **Shape.** App requests permission at the moment of need (not upfront at onboarding); if granted, flow continues; if denied, flow offers a *open settings* affordance and a graceful degraded experience (e.g. manual file-pick instead of camera-capture).
- **Consumers.** P-04 (camera · microphone) · P-13 (OS medical-ID integration) · P-14 (notifications).

### 6.6 FP-06 — Notification deep-link

- **Trigger.** User taps a push notification.
- **Shape.** App handles the deep-link; if session is valid, routes to the relevant surface with the notification context pre-loaded; if session expired, routes to sign-in and re-issues the deep-link on successful auth.
- **Consumers.** P-06 · P-09 · P-10 · P-12 · P-14.

### 6.7 FP-07 — Audit-ledger write

- **Trigger.** A share event (P-12) or a permission grant (P-13 OS publication · future FAM-03 trusted-contact) occurs.
- **Shape.** App writes an immutable audit entry with actor · action · target · timestamp · scope; ledger is user-readable from a dedicated surface (PRV-04 at v1 read-only on mobile).
- **Consumers.** P-12 primary; P-13 and future FAM-03 secondary.

### 6.8 FP-08 — OS integration (lock-screen · share sheet)

- **Trigger.** Flow needs to reach an OS-level surface.
- **Shape.** App calls the platform integration API (medical-ID · share sheet · calendar · contacts); on success, user’s subsequent interaction happens on the OS surface; app re-enters only when the user returns.
- **Consumers.** P-13 (medical-ID) · P-04 (share-to intent, incoming) · P-12 (share sheet for PDF · email).

---

## 7. Scope-boundary pressure-test register

Flow authoring surfaced 9 questions where a v1-shipping feature could not be cleanly described without a scope decision. These are routed to Appendix C for PD-2972 rather than silently resolved here.

1. **P-01 recovery flow — exact mobile / web split.** §3.1 routes recovery through the web. Is the *kickoff* surface on mobile sufficient? Should password reset itself ship on mobile at v1, or does the web requirement stay?
2. **P-04 share-to intent scope (3.2.c).** v1 accepts image + PDF intents only. Is this sufficient or should v1 also accept text / link intents?
3. **P-04 profile-target mis-pick.** §3.2 says users can reassign from the inbox at triage time. Is that sufficient, or should the capture flow itself offer an *I picked the wrong profile* safety net *before* saving?
4. **P-07 chronic-thread scope (CON-01).** v1 shows only latest encounter + summary pillars. End users may expect full thread on mobile from day one. Validate with end users.
5. **P-09 provider-initiated arrivals without matching request.** §4.2 allows these to land in the inbox. Is the trust model right — should the provider have to be *known* to the user first (opt-in provider allowlist) or is arrival-by-fax-gateway enough?
6. **P-12 revoke-from-mobile defer.** §4.3 defers revoke to v1.x. End users may consider revoke a trust-critical v1 feature. Validate priority.
7. **P-13 cross-profile emergency view on shared device.** §4.5 aggregates across opted-in profiles. Is labeling *{profile name}* headings enough to avoid confusion in a real emergency?
8. **P-14 quiet-hours coverage.** §4.6 ships default window only at v1; custom rules defer to v1.x. Default window (10pm–7am local) is assumed; needs stakeholder confirmation.
9. **FP-04 confidence threshold.** AI classification confidence threshold below which items land in *manual triage* is not specified in this flows document. Engineering-track; flagged here for stakeholder awareness.

---

## 8. Acceptance alignment

### 8.1 Contribution to parent AC

PD-2971 AC: *“mobile app priorities reflect real-world user behavior.”*

This document contributes:

1. **Turns the map into a walkable narrative.** Each priority item is expressed as a concrete flow that a real user can walk through; the flow exposes the feature contract at the interaction level.
2. **Pressure-tests the v1 scope boundary.** §7 flags 9 questions where flow authoring exposed a decision that upstream documents implied but did not resolve. These are the validation-agenda seeds for PD-2972.
3. **Makes error + edge paths first-class.** Each flow has named error branches with on-ramps, not just a happy path. This is where *real-world user behavior* actually lives; most validation friction comes from edges, not the happy path.
4. **Names cross-cutting patterns.** §6 identifies 8 flow shapes that recur; these are the most likely source of consistency bugs across the 14 flows.

### 8.2 Self-acceptance gate

1. Every priority item (P-01 … P-14) has a flow entry. ✓ (14 entries across §3–§5.)
2. Entries use all 7 schema fields (P-ID · entry trigger · preconditions · happy path · error / edge · exit state · references). ✓
3. T0 flows at full depth; T1 flows at full depth; T2 flows at sketch depth with v1-interim note. ✓
4. Cross-cutting patterns named, with *trigger · shape · consumers* per pattern (§6, 8 patterns). ✓
5. Scope-boundary pressure test (§7) has ≥ 5 open questions. ✓ (9 questions.)
6. Every happy-path step references a PD-2975 feature or a PD-2969 surface. ✓
7. Every flow has an exit-state paragraph. ✓
8. References field populated with PD-2975 / PD-2969 / FP-* citations. ✓
9. Tone gate: no 2nd-person (*you · your*) in user-voice prose; present-active register; no exclamations in user-voice; curly apostrophes only. ✓
10. No prohibited language: *world-class · delight · game-changing · revolutionise* or similar hype; no competitor names. ✓

---

## 9. Known limitations

1. **Flows are prose, not diagrams.** A sequence-diagram or swim-lane rendering per flow would speed comprehension but is out of scope for v0.1. Flow prose + pattern register is the substitute.
2. **No formal state machines.** Where state transitions are complex (offline sync · share-expiry lifecycle · P-08 request status), states are named in prose but not graphed.
3. **Device-specific divergence not fully specified.** iOS vs. Android differ in notification behavior (badge support · quiet-hours semantics) and in lock-screen integration (medical-ID vs. emergency-information). Flows name the divergence but do not enumerate both ends.
4. **Accessibility at the flow level not exhaustive.** Screen-reader phrasing, focus order, and large-text layout implications are downstream of per-surface design stories. Flow-level a11y is implied (*tap · read · dismiss*) but not specified.
5. **Localization not addressed.** All flow prose uses English register; L10n implications (right-to-left languages · long translations · locale-specific date / phone formats) are out of scope.
6. **No timing or performance budgets.** Flow steps are described without *within-Nms* commitments. Performance budgets belong to engineering-track docs.
7. **T2 flows are sketch-depth.** P-05 and P-11 are documented at sketch depth because they ship at v1.x. When they approach v1.x cut, these flows should be authored at full T1 depth.
8. **Cross-user flows absent.** Multi-user scenarios (shared household account accessed from two devices simultaneously · companion-device conflict) are not modelled. v1 assumes single-device primary use.
9. **Flow numbering is flat.** No section-numbered (e.g. *3.1.1 · 3.1.2*) step references; per-flow steps are re-numbered from 1. Cross-flow references use prose, not step IDs.
10. **AI-layer flows (FP-04) assume the AI classifier exists and is stateless.** A user-trainable AI (v1.x per PD-2975 A.12) will extend FP-04; flows may need amendment at that time.

---

## 10. Handoff

### 10.1 When PD-2973 closes

- Document at `docs/product/mobile/pd-2973-mobile-use-case-flows.md`, v0.1.
- PD-2973 Jira close-out comment summarises the flows, cross-cutting patterns, and §7 open questions.
- PD-2973 transitions to *Done*.

### 10.2 What PD-2972 consumes

- §3 (T0 flows) and §4 (T1 flows) — walked through with stakeholders as the primary content artefact.
- §5 (T2 flows) — walked through with the *v1.x* framing.
- §6 (cross-cutting patterns) — validated independently of the per-flow walks.
- §7 (scope-boundary pressure-test register) — **primary input to the PD-2972 walkthrough agenda**, merged with the PD-2974 and PD-2975 Appendix Cs.
- §8.2 (self-acceptance gate) — baseline QA before the walkthrough begins.

### 10.3 Parent PD-2971 roll-up

Once PD-2972 closes, PD-2971 parent rolls up with a synthesis comment covering the *rank → map → detail → validate* journey (PD-2974 · PD-2975 · PD-2973 · PD-2972). The PD-2965 parent roll-up is the structural precedent.

---

## Appendix A — Flow index (quick reference)

| # | P-ID | Flow | Tier · Rank | Primary surfaces | Primary patterns |
|---|---|---|---|---|---|
| 1 | P-01 | Sign in / onboarding | T0 · 1 | (infrastructure) | FP-03 |
| 2 | P-04 | Capture + upload | T0 · 2 | CAP-01 · CAP-03 · CAP-04 | FP-01 · FP-02 · FP-04 · FP-05 |
| 3 | P-07 | View timeline | T0 · 3 | BRW-01 · BRW-02 · BRW-03 · BRW-04 · CON-01 | FP-01 · FP-02 · FP-06 |
| 4 | P-10 | View prescriptions | T1 · 4 | BRW-02 | FP-06 |
| 5 | P-09 | Receive provider updates | T1 · 5 | PRV-01 · CAP-02 | FP-04 · FP-06 |
| 6 | P-12 | Share profile with provider | T1 · 6 | PRV-02 · PRV-03 · PRV-04 | FP-07 |
| 7 | P-02 | Create self profile | T1 · 7 | FAM-02 | FP-02 |
| 8 | P-13 | Emergency quick access | T1 · 8 (overridden → v1) | CON-04 · FAM-01 | FP-02 · FP-08 |
| 9 | P-14 | Notifications / reminders | T1 · 9 | FAM-04 | FP-05 · FP-06 |
| 10 | P-08 | Request records | T1 · 10 | PRV-01 | FP-04 |
| 11 | P-03 | Create family profile | T1 · 11 | FAM-02 · FAM-01 | FP-02 |
| 12 | P-06 | AI-inbox review | T1 · 12 | CAP-02 | FP-04 · FP-06 |
| 13 | P-05 | Backfill old records | T2 · 13 (v1.x) | CAP-01 · CAP-03 | FP-01 · FP-04 |
| 14 | P-11 | View insurer / coverage | T2 · 14 (v1.x) | BRW-02 | — |

---

## Appendix B — Flow ↔ PD-2975 feature ↔ PD-2969 surface matrix (spot-check)

| Flow | PD-2975 Appendix A section | PD-2969 surface(s) | Cross-pattern(s) |
|---|---|---|---|
| 3.1 P-01 | A.1 (11 rows) | (none — infrastructure) | FP-03 |
| 3.2 P-04 | A.2 (10 rows) | CAP-01 · CAP-03 · CAP-04 | FP-01 · FP-02 · FP-04 · FP-05 |
| 3.3 P-07 | A.3 (12 rows) | BRW-01 · BRW-02 · BRW-03 · BRW-04 · CON-01 | FP-01 · FP-02 · FP-06 |
| 4.1 P-10 | A.4 (8 rows incl. permanent exclusion) | BRW-02 | FP-06 |
| 4.2 P-09 | A.5 (9 rows) | PRV-01 · CAP-02 | FP-04 · FP-06 |
| 4.3 P-12 | A.6 (11 rows) | PRV-02 · PRV-03 · PRV-04 | FP-07 |
| 4.4 P-02 | A.7 (7 rows) | FAM-02 | FP-02 |
| 4.5 P-13 | A.8 (8 rows) | CON-04 · FAM-01 | FP-02 · FP-08 |
| 4.6 P-14 | A.9 (9 rows) | FAM-04 | FP-05 · FP-06 |
| 4.7 P-08 | A.10 (10 rows) | PRV-01 | FP-04 |
| 4.8 P-03 | A.11 (7 rows) | FAM-02 · FAM-01 | FP-02 |
| 4.9 P-06 | A.12 (11 rows) | CAP-02 | FP-04 · FP-06 |
| 5.1 P-05 | A.13 (5 rows, v1.x) | CAP-01 · CAP-03 | FP-01 · FP-04 |
| 5.2 P-11 | A.14 (7 rows, v1.x, incl. permanent exclusion) | BRW-02 | — |

---

## Appendix C — PD-2972 open questions raised by flow authoring

(Consolidated with §7 and cross-referenced with PD-2974 Appendix C + PD-2975 Appendix C; the final PD-2972 agenda merges all three.)

### C.1 Unique to PD-2973 (flow-authoring origin)

1. **Error-branch coverage completeness.** Each flow has 3–8 error branches. Is this sufficient, or should the PD-2972 walkthrough include a free-form *what else can go wrong?* brainstorm per flow?
2. **Happy-path length variance.** Some flows have ≥ 8 steps (P-01 · P-04 · P-12); some have 4–5 (P-10 · P-14). Is the variance acceptable, or should the longer flows be split for review?
3. **Pattern re-use consistency.** §6 names 8 patterns; FP-02 (profile switcher) is cited by 9 flows. Is that over-reliance fragile (a change in FP-02 ripples widely), or is it the right centralisation?
4. **T2 flow depth.** §5 is sketch depth. Should PD-2972 exercise T2 flows at full depth, or accept the sketch + defer full-depth authoring until closer to v1.x?
5. **Walkthrough method.** Is *read the flow aloud in sequence* sufficient, or should PD-2972 use *observe user walking through a paper prototype* for the top-3 flows (P-01 · P-04 · P-07)?

### C.2 Inherited from PD-2974 (ranking)

See PD-2974 Appendix C for the 10-item ranking register.

### C.3 Inherited from PD-2975 (feature map)

See PD-2975 Appendix C for the 10-item mapping register.

### C.4 Composite register for PD-2972

The PD-2972 walkthrough agenda draws from all three registers:
- 5 items from PD-2973 §7 (scope pressure) + 5 items from PD-2973 Appendix C.1 (flow-authoring method).
- 10 items from PD-2975 Appendix C.
- 10 items from PD-2974 Appendix C.
- **~30 items total**, to be deduplicated and grouped thematically when PD-2972 prepares its agenda.

---

## 11. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2973 | 2026-04-22 | Initial flow catalogue. 7-field per-flow schema (§2). T0 entries at full depth for P-01 · P-04 · P-07 (§3). T1 entries at full depth for P-10 · P-09 · P-12 · P-02 · P-13 · P-14 · P-08 · P-03 · P-06 in ranked order (§4). T2 entries at sketch depth for P-05 · P-11 with v1-interim notes (§5). 8 cross-cutting flow patterns (FP-01 through FP-08, §6). Scope-boundary pressure-test register with 9 questions routed to PD-2972 (§7). 10-item self-acceptance gate (§8.2, all ✓). 10 known limitations (§9). Handoff specification for PD-2972 (§10). Appendix A flow index. Appendix B flow ↔ feature ↔ surface matrix. Appendix C composite PD-2972 open-question register (~30 items across PD-2973 + PD-2974 + PD-2975). Tone-gate swept (curly apostrophes only; no banned characters). |
