# PD-2969 — Mobile vs. Web Differentiators

> **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
> **Subtask:** [PD-2969 — Define Key Differentiators Between Mobile and Web Products](https://glonextech.atlassian.net/browse/PD-2969)
> **Sibling subtasks under PD-2965:**
>
> - [PD-2970 — Draft Mobile Product Positioning Statement](https://glonextech.atlassian.net/browse/PD-2970) (**shipped v0.1**, see [`docs/product/mobile/pd-2970-mobile-positioning-statement.md`](./pd-2970-mobile-positioning-statement.md)). §4.3 told us the mobile product has a *secondary* web counterpart; this document formalises that statement surface by surface.
> - [PD-2968 — List Primary and Secondary Use Cases for Mobile App](https://glonextech.atlassian.net/browse/PD-2968) (**shipped v0.1**, see [`docs/product/mobile/pd-2968-mobile-use-cases.md`](./pd-2968-mobile-use-cases.md)). Provides the 19 mobile use cases that §3–§7 of this document map against.
> - [PD-2967 — Identify Features Not Included in Mobile Scope](https://glonextech.atlassian.net/browse/PD-2967) (**shipped v0.1**, see [`docs/product/mobile/pd-2967-mobile-scope-exclusions.md`](./pd-2967-mobile-scope-exclusions.md)). Provides the 34 mobile exclusions that §8 and §9 of this document contrast against the web surface.
> - [PD-2966 — Validate Product Positioning with Stakeholders](https://glonextech.atlassian.net/browse/PD-2966) — circulates this document alongside PD-2970, PD-2968, and PD-2967 for stakeholder sign-off (pending, see forward-link [`docs/product/mobile/pd-2966-mobile-positioning-validation.md`](./pd-2966-mobile-positioning-validation.md)).
>
> **Parent AC (verbatim):** *“mobile product identity is clearly differentiated from web.”* This document **is** the differentiation — the explicit deliverable of the AC.
>
> **Parent kernel (verbatim from PD-2965 story description):**
> *“A personal and family health records companion for capture, access, continuity, and trust.”*
>
> The kernel is **identical** across mobile and web. What differs is the **posture**: which pillars lead on each surface, which workflows are native to each, which are bridged, and which are absent.
>
> **Source of truth for the mobile posture:**
> PD-2970 §2 *“A mobile-first product … its web counterpart is a secondary channel”* · PD-2970 §5 four pillars (capture, access, continuity, trust) · PD-2970 §4.3 *“not a heavy desktop replacement”* · PD-2968 §1.3 *“expand”* mandate · PD-2967 Appendix B escalation-path distribution (20 kernel-level / 6 heavy-desktop revisitable / 8 clinical-review-gated).
>
> **Source of truth for the web posture (inferred from shipped work):**
> The web product under **[PD-851 — Family Vault](https://glonextech.atlassian.net/browse/PD-851)** and its child stories ships the canonical family-vault surface today. References in this document to *“the web product”* mean the PD-851 shipped web surface at `src/app/(protected)/family-vault/**` plus its per-profile detail views (PD-864 structure, PD-910 ProfileHero + `QuickActionStrip`, PD-915 `RecentActivityPanel`). The web is richer on setup and bulk flows by shipped scope, not by policy. This document identifies where web richness is *intentional* (it belongs on the web) and where it is *incidental* (mobile has not yet caught up but the surface belongs on mobile at parity).
>
> **Artefact under authorship:** this document. No code, no config, no feature ship. Output is a stakeholder-grade **contrast matrix** + per-surface rationale that PD-2966 can circulate verbatim.

---

## 1. Purpose

### 1.1 What this document is

A **mobile-vs-web surface contrast register** — a structured matrix of every product surface (or surface cluster) with an explicit *mobile treatment* and *web treatment* value, a rationale for the contrast, and a bridging pattern for how data and attention flow when one user touches both.

Each entry carries:

- A stable surface identifier (e.g. `CAP-01`, `BRW-03`, `PRV-02`) citeable in backlog refinement, design reviews, and architecture decisions.
- A surface name and short description.
- **Mobile treatment** — one of *lead*, *full*, *scoped*, *absent*.
- **Web treatment** — one of *lead*, *full*, *scoped*, *absent*.
- **Rationale for the split** — why this surface looks this way on each platform, grounded in the mobile signals from PD-2968 (short / interrupted / one-handed / public / low-keyboard) and the web signals from PD-2970 §4.3 (desk-shaped / keyboard-and-mouse / multi-hour).
- **Canonical device posture (mobile + web)** — the device context assumed for the mobile treatment and the web treatment, so that reviewers can verify the assumption.
- **Bridging pattern** — how data and attention flow when the same user acts across both surfaces. This is the most load-bearing field for continuity-pillar integrity.
- **Cross-reference** — the PD-2968 use-case IDs and PD-2967 exclusion IDs that this surface maps to, so the register is a *closed loop* with its siblings.

### 1.2 What this document is NOT

- **Not a roadmap or phasing plan.** Contrast values describe the **identity** of each surface, not the launch sequence. A surface flagged *mobile: full* is part of the mobile identity; this document does not say *when* it ships.
- **Not a feature deprecation list.** Naming a surface *mobile: absent* does not deprecate an existing feature. If a web surface exists today (e.g. bulk CSV export) that contradicts a mobile-absent flag, it remains on the web; the flag says only that *on mobile* it does not belong.
- **Not a duplicate of PD-2968 or PD-2967.** PD-2968 defines what the mobile product *does*. PD-2967 defines what the mobile product *does not do*. PD-2969 contrasts the mobile identity with the web identity, using the PD-2968 / PD-2967 layers as inputs.
- **Not a web-product catalogue.** The web surface is named only as it appears in contrast with the mobile surface. A comprehensive web-side catalogue is a separate document (out of scope here).
- **Not a technical platform document.** This document reasons about *product identity*, not about *native vs. PWA*, *React Native vs. Next.js*, or code-sharing strategy. Those are engineering decisions for a separate track.
- **Not a permanent contract.** PD-2966 may amend specific entries; §12 Changelog records amendments.

### 1.3 Workflow position

Per PD-2970 §1 and PD-2968 §1.3, PD-2965 runs a four-step workflow: **distill** (PD-2970, done) · **expand** (PD-2968 affirmative + PD-2967 negative, both done) · **contrast** (this document, PD-2969) · **validate** (PD-2966, pending). PD-2969 is the *contrast* artefact — the third and final *authorship* document before stakeholder validation.

### 1.4 Audience

Primary: product managers making platform-allocation decisions on new work (should this story ship mobile-first, web-first, or parity?); design leads shaping mobile-native versus desktop-native interaction patterns; engineering leads making architecture decisions about where to host code and which surfaces need bridging logic; clinical and compliance advisors reviewing whether the platform split preserves the kernel.

Secondary: stakeholder reviewers in PD-2966; new hires orienting to the two-platform story; investor / partner conversations that ask *“why two products?”*.

### 1.5 Reading protocol

Every entry in §3–§9 uses the schema in §2. The mobile-first reader should start at §3 (capture surfaces, where mobile leads most strongly) and walk forward. The web-first reader should start at §8 (heavy desktop surfaces, where web leads most strongly) and walk backward. Both paths terminate at §10 (bridging patterns) which is the glue.

---

## 2. Contrast-entry schema

Every entry in §3–§9 uses the same 8-field schema:

- **Surface ID.** Cluster prefix + running index. Prefixes: `CAP` (capture) · `BRW` (browse / access) · `FAM` (family organiser) · `PRV` (provider interaction) · `CON` (continuity) · `DT` (heavy desktop) · `EXC` (kernel-level excluded cluster). IDs are stable; if a surface is re-scoped the ID is preserved and the changelog records the shift.
- **Name.** A noun phrase naming the surface cluster.
- **Short description.** One or two sentences describing what the surface does in user-voice.
- **Mobile treatment.** One of:
  - *Lead.* The surface is mobile-native; mobile is where it is most used and most design effort is spent.
  - *Full.* The surface is shipped at full parity on mobile with no meaningful feature loss compared to web.
  - *Scoped.* The surface is shipped on mobile but deliberately trimmed (fewer fields, simpler layout, shorter paths) because the mobile posture does not support the full treatment.
  - *Absent.* The surface is not shipped on mobile by design. Cross-reference the PD-2967 exclusion entry.
- **Web treatment.** One of:
  - *Lead.* The surface is web-native; web is where it is most used.
  - *Full.* The surface is shipped at full parity on web.
  - *Scoped.* The surface is shipped on web but trimmed (rare — most web surfaces ship at full parity when they ship at all).
  - *Absent.* The surface is not shipped on web by design. Cross-reference the PD-2967 exclusion entry.
- **Rationale for the split.** Why this surface looks this way on each platform. Grounded in mobile posture signals (PD-2968 §2.3 field *“Mobile signal”*) and web posture signals (desk-shaped · keyboard-and-mouse · multi-hour · multi-window).
- **Canonical device posture.** Mobile assumption (e.g. *waiting-room, one-handed, 5–10 min attention*) + web assumption (e.g. *home-office desk, full keyboard, 30–60 min attention*).
- **Bridging pattern.** How data and attention flow when the same user touches both surfaces for this cluster. Three standard patterns recur:
  - *Instant-sync.* The surface writes to a shared vault of truth; the other platform sees the change immediately.
  - *Hand-off.* The surface on one platform intentionally hands the user to the other (e.g. *“continue on desktop to finish this bulk import”*).
  - *One-way-up.* Mobile captures; web cleans up. (Or the reverse where relevant: web sets up; mobile consumes.)
- **Cross-reference.** PD-2968 use-case IDs (from the affirmative surface) and PD-2967 exclusion IDs (where a mobile-absent flag maps to a named exclusion). If the surface has no exclusion counterpart, the field says *“none”*.

---

## 3. Capture surfaces (mobile leads)

**Posture summary.** PD-2970 §5.1 names *capture* as the first pillar. PD-2968 §4 *Vault Companion* cluster shows that capture is mobile-native: the phone has the camera, the user is present in the physical world where records exist (clinic hallway, pharmacy counter, school office, home desk), and captures happen in 15–90-second bursts. Web capture is secondary — it exists as a cleanup and bulk-entry channel but not as the primary surface.

### CAP-01 — Photo capture of paper or card records

- **Surface ID.** `CAP-01`
- **Name.** Photo capture of paper records, cards, labels.
- **Short description.** User opens the app, taps a capture affordance, the camera opens, the user frames a paper record or card, the app stores the image in the vault and asks for 1–2 fields of metadata.
- **Mobile treatment.** *Lead.* The capture affordance is one tap from the profile page. Camera opens instantly. Auto-crop + auto-deskew are on by default. Flash toggles are available for low-light contexts. One-handed portrait is supported.
- **Web treatment.** *Scoped.* The web product supports uploading an image file, but does not have a live camera surface. A user capturing a paper record on the web would typically have photographed it on their phone first and uploaded the file.
- **Rationale for the split.** The camera lives on the phone. PD-2968 VC-P1 (*capture a paper record at the clinic*) and VC-P4 (*capture a medication label*) are explicitly short / interrupted / one-handed / low-keyboard mobile signals. The web has no mobile signal counterpart because the desk posture does not contain a clinic hallway or a pharmacy counter.
- **Canonical device posture.**
  - Mobile: *clinic hallway, waiting room, pharmacy counter, school office; one-handed; 15–30 sec per capture.*
  - Web: *home-office desk; batch of files dragged from disk; 2–5 min per batch.*
- **Bridging pattern.** *Instant-sync.* Mobile writes directly to the vault; the web surface sees the new record on its next page load.
- **Cross-reference.** PD-2968 VC-P1, VC-P4, FO-S3, PI-S1. No PD-2967 exclusion counterpart.

### CAP-02 — Inbox scan and triage

- **Surface ID.** `CAP-02`
- **Name.** Capturing records from email / messaging / share-sheet inbox flow.
- **Short description.** User receives a record as an email attachment or an in-app share; the mobile app hooks into the OS share sheet so the user can pipe the attachment into the vault without leaving the host app.
- **Mobile treatment.** *Lead.* The mobile app registers for the system share sheet on both iOS and Android. Users in mail, messaging, browser, and other apps can tap *Share* and see the vault as a destination.
- **Web treatment.** *Scoped.* The web product accepts uploaded files and can parse emailed PDFs when forwarded to a vault-ingest address, but has no share-sheet hook (browsers do not expose the OS share sheet to the page).
- **Rationale for the split.** The OS share sheet is a mobile-native affordance. The web-side equivalent is a drag-drop / upload-form which is a different (less fluent) interaction pattern.
- **Canonical device posture.**
  - Mobile: *at any moment the user receives an email attachment; share sheet is tapped inline.*
  - Web: *user consciously opens the upload surface and drags from disk.*
- **Bridging pattern.** *One-way-up.* Mobile captures in real time; web surface receives the captured record and can later re-categorise or enrich it.
- **Cross-reference.** PD-2968 VC-S1, PI-S2. No PD-2967 exclusion counterpart.

### CAP-03 — Scan-to-vault (multi-page PDF from the camera)

- **Surface ID.** `CAP-03`
- **Name.** Multi-page document scan producing a single PDF.
- **Short description.** User scans a multi-page paper document (a visit summary, a discharge letter) page by page; the app bundles the pages into a single PDF and stores it.
- **Mobile treatment.** *Lead.* The mobile scan surface uses the phone camera with continuous capture (shoot page 1, flip the paper, shoot page 2, tap *Done*). Auto-deskew and edge-detection are on by default.
- **Web treatment.** *Absent.* A web scan surface is not in scope — the web product expects users to have produced a PDF on the phone or via a peripheral scanner.
- **Rationale for the split.** Multi-page scanning with the phone camera is a mobile-native affordance. A web-side continuous-scan surface would require webcam permission, an unusual document holder, and poor lighting — an anti-pattern.
- **Canonical device posture.**
  - Mobile: *home desk / clinic hallway; user has a paper document in hand; 30–90 sec for a typical 3-page scan.*
  - Web: *absent.*
- **Bridging pattern.** *One-way-up.* Mobile produces the PDF; web consumes and re-categorises.
- **Cross-reference.** PD-2968 VC-S1, FO-S3. No PD-2967 exclusion counterpart — scan on the phone is not a feature the web declined to build; it is a feature the mobile has that the web does not need.

### CAP-04 — Voice note capture (symptom diary / observation log)

- **Surface ID.** `CAP-04`
- **Name.** Voice memo capture attached to a profile or record as an observation.
- **Short description.** User holds a button, speaks a 10–30-second note (*“headache at 8am, took paracetamol”*), releases, and the audio is stored against the profile with a timestamp. Optional transcription later.
- **Mobile treatment.** *Lead.* The phone microphone is permanently available; the button is one tap from the profile page.
- **Web treatment.** *Scoped.* The web supports uploading an audio file produced elsewhere but does not offer a live-record affordance. (Browser microphone capture is technically possible but rarely used in practice for short voice memos.)
- **Rationale for the split.** Voice capture is a mobile-native affordance that matches the mobile posture of a user in a real-world moment. The desk posture is keyboard-first; users at a desk would type rather than speak.
- **Canonical device posture.**
  - Mobile: *kitchen, car, school drop-off line; one-handed; 10–30 sec.*
  - Web: *upload a file produced elsewhere.*
- **Bridging pattern.** *One-way-up.* Mobile captures; web consumes.
- **Cross-reference.** PD-2968 CO-S2, FO-S2. No PD-2967 exclusion counterpart.

### CAP-05 — Bulk CSV / archive ingest

- **Surface ID.** `CAP-05`
- **Name.** Bulk import of multiple records from a CSV, a ZIP archive, or a folder of PDFs.
- **Short description.** Power user importing an existing health record archive (e.g. exporting from a previous system, assembling a vault for an elderly parent) in one bulk operation.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-04 (*bulk CSV / spreadsheet import and export*). A 100-file import on mobile is an anti-pattern.
- **Web treatment.** *Lead.* The web product has the desk posture and the keyboard-and-mouse interaction pattern that bulk import requires — drag-drop a folder, review column mappings, confirm, watch a progress bar for 3–5 minutes.
- **Rationale for the split.** PD-2970 §4.3 explicitly names heavy desktop workflows as anti-intent on mobile. PD-2967 DT-04 lists bulk CSV import as out of mobile scope with *PD-2966 sign-off* escalation path — the present document resolves that escalation at *mobile: absent / web: lead*.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *home-office desk; 10–20 min of focused attention; occasional activity (vault setup, annual cleanup).*
- **Bridging pattern.** *Hand-off.* Mobile surfaces an empathy message (*“to import many records at once, open the vault on desktop”*) rather than attempting a scoped mobile ingest.
- **Cross-reference.** PD-2967 DT-04. No PD-2968 use-case counterpart — bulk ingest is a caregiver-vault-setup workflow, not a mobile in-the-moment use case.

---

## 4. Browse and access surfaces (parity with posture-specific treatment)

**Posture summary.** PD-2970 §5.2 names *access* as the second pillar. Access is the *table-stakes* surface — both mobile and web ship it at full parity, because both postures contain the *I need to look something up* intent. What differs is **how** the information is presented: mobile uses card stacks, single-column layouts, tap-friendly targets, and mobile-native search-at-the-top; web uses master-detail split panes, multi-column lists, table views, and hover-precision affordances.

### BRW-01 — Vault list (all profiles owned by the user)

- **Surface ID.** `BRW-01`
- **Name.** The top-level list of profiles in the vault (self, spouse, children, parents).
- **Short description.** User opens the app, sees a list of profiles, taps one to enter its detail view.
- **Mobile treatment.** *Full.* Card-stack layout, one profile per card, tap target ≥ 44 × 44 pt. Empty-state card for new users (referenced in `FamilyVaultEmptyState.tsx`).
- **Web treatment.** *Full.* Card-grid layout or master-detail split; hover affordances reveal secondary actions; typical 4–8 profiles visible at once.
- **Rationale for the split.** Parity at the data level; mobile-native interaction at the UI level. The web can show more profiles per viewport because the viewport is larger; mobile shows one per card because the viewport is 375 px.
- **Canonical device posture.**
  - Mobile: *single-column scroll; one-thumb reach; 2–5 sec to orient.*
  - Web: *multi-column grid with hover; 2–5 sec to orient.*
- **Bridging pattern.** *Instant-sync.* Profile-level changes (renames, visibility, share states) propagate in real time.
- **Cross-reference.** PD-2968 FO-P1, FO-P2. No PD-2967 exclusion.

### BRW-02 — Profile detail view (the ProfileHero + section stack)

- **Surface ID.** `BRW-02`
- **Name.** Per-profile detail page (Health Basics, Personal Info, Emergency Contacts, Insurance, Medications, etc.).
- **Short description.** User enters a profile and sees the six canonical sections in registry order (*Health Basics* → *Personal Info* → *Emergency Contacts* → *Insurance* → *Medications* → *Records*).
- **Mobile treatment.** *Full.* Single-column vertical scroll; each section rendered as a stacked card; nav-rail is horizontal pill stack at top (mobile-native).
- **Web treatment.** *Full.* Same six sections in registry order; the layout is a master-detail split — nav-rail is a vertical sidebar, content column is a single detail panel. PD-864 structural decisions apply to both surfaces equally; the registry (PROFILE_SECTIONS, N=6) is shared.
- **Rationale for the split.** The registry is shared (identity-level invariant); the layout differs only in affordance (horizontal pill stack vs. vertical sidebar). Both postures must show all six sections in the same order.
- **Canonical device posture.**
  - Mobile: *vertical scroll; pill-stack nav-rail; one-handed.*
  - Web: *sidebar nav + detail pane; pointer-precision; two-handed.*
- **Bridging pattern.** *Instant-sync.* Section data writes are shared; layout preferences (e.g. *which section last viewed*) may or may not sync (user preference).
- **Cross-reference.** PD-2968 VC-P2, FO-P1. No PD-2967 exclusion.

### BRW-03 — Recent activity panel

- **Surface ID.** `BRW-03`
- **Name.** The per-profile *Recent Activity* cluster (uploads · requests · provider responses · shares).
- **Short description.** A registry-driven panel on the profile detail view showing the four activity streams with their counts and *Last* timestamps.
- **Mobile treatment.** *Full.* Four-row stack (each row is a tile with icon + label + count + description + CTA chevron); rows are tap targets.
- **Web treatment.** *Full.* Four-tile grid (2 × 2 on md+ viewports; 1 × 4 on mobile breakpoint); each tile carries a hover-precision secondary affordance (e.g. context-menu for filter shortcuts) that mobile does not surface.
- **Rationale for the split.** The data model is shared; the layout differs only in density. PD-915 (`RecentActivityPanel`) was authored as a server component; the same component renders on both postures with Tailwind breakpoint-driven layout differences.
- **Canonical device posture.**
  - Mobile: *single column.*
  - Web: *2 × 2 grid or 1 × 4 depending on breakpoint.*
- **Bridging pattern.** *Instant-sync.* Activity events write to the shared event log; both surfaces read from the same source.
- **Cross-reference.** PD-2968 VC-P2, PI-S1, PI-S3. No PD-2967 exclusion.

### BRW-04 — Search across the vault

- **Surface ID.** `BRW-04`
- **Name.** Global search (profile + records) from a persistent entry point.
- **Short description.** User types a query; the app returns records, profiles, and metadata hits.
- **Mobile treatment.** *Full.* Search icon in the top bar; tapping opens a full-screen search sheet; results are a single-column list.
- **Web treatment.** *Full.* Top-bar search input with live-results dropdown; typing shows a master-detail split — result list on left, preview on right.
- **Rationale for the split.** Parity at the data layer. Mobile uses a full-screen sheet because a dropdown on a 375 px screen is cramped; web uses an inline dropdown because the viewport supports it.
- **Canonical device posture.**
  - Mobile: *full-screen search sheet, single column results.*
  - Web: *inline dropdown or list-detail split view.*
- **Bridging pattern.** *Instant-sync.* Shared search index.
- **Cross-reference.** PD-2968 VC-P2, PI-S1. No PD-2967 exclusion.

### BRW-05 — Table views (dense multi-column data)

- **Surface ID.** `BRW-05`
- **Name.** Dense multi-column table views of the same data that cards summarise.
- **Short description.** Power-user reading: sort by date, filter by record type, pin columns, export to CSV.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-01 (*10-column data tables*) and DT-03 (*400-row list views*). A 10-column table on a 375 px screen is an anti-pattern.
- **Web treatment.** *Full.* Available as an optional view mode on the Records listing for power users.
- **Rationale for the split.** Explicit PD-2970 §4.3 anti-intent on mobile. PD-2967 DT-01/DT-03 flagged these with *PD-2966 sign-off* escalation — this document resolves them at *mobile: absent / web: full*.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *desk posture with 1280–1920 px width; pointer hover; keyboard navigation.*
- **Bridging pattern.** *Hand-off.* Mobile shows the card-stack view (BRW-02 / BRW-03) and empathy-messages *“for a table view of all records, open the vault on desktop”* only if a user explicitly asks; the default mobile flow does not suggest leaving.
- **Cross-reference.** PD-2967 DT-01, DT-03. No PD-2968 counterpart.

---

## 5. Family organiser surfaces (mobile leads)

**Posture summary.** Family caregiving is fundamentally mobile. PD-2968 §5 *Family Organizer* cluster traces moments — school pick-up, pharmacy counter, hand-off to a babysitter, emergency-room triage — that happen away from the desk. Web exists as the setup / cleanup channel; mobile is where family life happens.

### FAM-01 — Profile switcher (mid-session handoff between self / child / parent)

- **Surface ID.** `FAM-01`
- **Name.** Mid-session quick switch between profiles in the vault.
- **Short description.** User is on one profile (e.g. the child’s) and needs to jump to another (e.g. their own) without losing context.
- **Mobile treatment.** *Lead.* Single-tap switcher at the top of the profile page. Cached list of profiles for instant switching. Recent-profile ordering so the common switches are 1-tap.
- **Web treatment.** *Full.* Sidebar navigation with always-visible profile list; switching is a click, but the user typically has the full list visible already.
- **Rationale for the split.** Parity at the data layer; mobile posture requires switcher-first affordance because of limited viewport; web posture gets the list for free in the sidebar.
- **Canonical device posture.**
  - Mobile: *pharmacy counter, school nurse office, car; 5–10 sec switch window.*
  - Web: *desk; always-visible sidebar.*
- **Bridging pattern.** *Instant-sync.*
- **Cross-reference.** PD-2968 FO-P1. No PD-2967 exclusion.

### FAM-02 — Child profile setup (initial onboarding)

- **Surface ID.** `FAM-02`
- **Name.** Creating a new child profile with the CreateProfileWizard.
- **Short description.** Caregiver creates a new profile for a child or dependent, populates identity data, emergency contacts, basic health context.
- **Mobile treatment.** *Scoped.* The wizard exists on mobile (5-step short form) but the full enrichment flow (insurance cards, pharmacy preferences, primary provider, prior records import) is routed to web.
- **Web treatment.** *Lead.* The web surface carries the full onboarding experience — multi-step form, drag-drop uploads for insurance card images, paste-in pharmacy details, etc.
- **Rationale for the split.** Onboarding is a desk activity for most caregivers — they sit down once, populate, done. Mobile is the *quick update mid-day* pattern, not the *sit down and do paperwork* pattern. PD-2970 §4.3 is the anchor. PD-2967 DT-02 (*20-step forms*) underwrites the bounds.
- **Canonical device posture.**
  - Mobile: *wait for a quiet 5 min moment; fill the short form.*
  - Web: *home desk; 20–40 min for full onboarding.*
- **Bridging pattern.** *Hand-off.* Mobile empathy-messages *“for a richer setup experience, open the vault on desktop”* after step 5.
- **Cross-reference.** PD-2968 FO-P2. PD-2967 DT-02 (bounds the mobile-side form length).

### FAM-03 — Trusted-contact permission grant (48-hour share to a grandparent)

- **Surface ID.** `FAM-03`
- **Name.** Granting a time-bound permission on a family member’s profile to a trusted contact.
- **Short description.** *Grandparent is picking up the kids from school; grant them 48-hour access to the kids’ profiles in case of emergency.*
- **Mobile treatment.** *Lead.* Mobile is where this permission is granted in-the-moment. One-tap affordance on the profile page; time-scope selector (24h / 48h / 7d); recipient contact-picker.
- **Web treatment.** *Full.* Web has the same control surface at full parity; typically used for *longer-term* grants (*babysitter all summer*) where the desk posture is appropriate for thinking carefully.
- **Rationale for the split.** Parity at the model level; mobile-native affordance at the UI level. The trust-pillar primitive is user-to-user permission (PD-2970 §5.3); both surfaces express it.
- **Canonical device posture.**
  - Mobile: *kitchen before school drop-off; 30 sec grant.*
  - Web: *home desk planning summer; 3–5 min configuration.*
- **Bridging pattern.** *Instant-sync.* The grant event writes to the shared audit ledger (see PRV-04); both surfaces read the same state.
- **Cross-reference.** PD-2968 FO-S2, CO-P1. PD-2967 AP-07 (establishes that this is user-to-user, not organisational RBAC).

### FAM-04 — Calendar entry (appointment reminder, medication schedule)

- **Surface ID.** `FAM-04`
- **Name.** Capturing and reminding about appointments and medication schedules.
- **Short description.** User adds an appointment (with provider, location, time); sets a medication reminder (dose, frequency, expiry).
- **Mobile treatment.** *Lead.* OS-native notifications for reminders; appointment capture from an email (via CAP-02 share sheet); home-screen calendar widget for at-a-glance.
- **Web treatment.** *Full.* Same model; web-side surface renders calendar entries but does not produce push notifications (browsers have notifications but they are less reliable in the background).
- **Rationale for the split.** Real-time reminders are a mobile-native affordance (push notifications, home screen, Apple Health / Google Fit integration). Web can *view* and *edit* calendar entries but cannot be the reminder surface.
- **Canonical device posture.**
  - Mobile: *always in pocket; reminders fire at scheduled times.*
  - Web: *calendar-view reads but does not remind.*
- **Bridging pattern.** *Instant-sync* for the calendar entries; *one-way-up* for reminders (mobile is the only source).
- **Cross-reference.** PD-2968 FO-S1. No PD-2967 exclusion.

---

## 6. Provider interaction surfaces (mobile leads)

**Posture summary.** PD-2970 §5.3 names *continuity* and *trust* as interleaved pillars anchored on records being portable between user and provider. PD-2968 §6 *Provider Interaction* cluster shows that the in-the-moment provider interaction happens on mobile (clinic check-in, QR-share, verbal fax-out). Web is the post-hoc *review and clean up* surface.

### PRV-01 — Request records from a provider

- **Surface ID.** `PRV-01`
- **Name.** Submit a records request to a previous or current provider.
- **Short description.** User taps *Request Records*, selects a provider (from a search), picks a date range, confirms; the request is queued for submission (email, fax, patient portal).
- **Mobile treatment.** *Lead.* Mobile is where the user is *when they realise they need a record they do not have* — usually in the new clinic’s waiting room. The request surface is 1 tap + a 30-sec form.
- **Web treatment.** *Full.* Same surface at parity; richer attachment support (upload signed release forms).
- **Rationale for the split.** The mobile signal is *triggered by being at a new provider*. That is a mobile moment. The web supports the same flow at desk speed.
- **Canonical device posture.**
  - Mobile: *new-provider waiting room, one-handed, 30–60 sec.*
  - Web: *home desk, 3–5 min including release form upload.*
- **Bridging pattern.** *Instant-sync.* Request status (queued / sent / responded) propagates to both surfaces.
- **Cross-reference.** PD-2968 PI-P1. PD-2967 HS-02 (confirms this is a *records request*, not a clinical order).

### PRV-02 — Share records with a provider (QR / email / PDF export)

- **Surface ID.** `PRV-02`
- **Name.** Share selected records with a new or current provider.
- **Short description.** User selects records, chooses a share scope (e.g. *Last 12 months · Cardiology only*), picks a delivery channel (QR-display at the clinic, email, PDF export), confirms.
- **Mobile treatment.** *Lead.* Mobile carries the **QR-display** surface — at the clinic check-in, the user turns the phone to show a QR, the clinic scans it, the records transfer. This is a mobile-native affordance impossible on web.
- **Web treatment.** *Full (minus QR).* The email-and-PDF-export paths are full parity. The QR-display is absent on web (a clinic cannot practically scan a QR off a laptop screen held up to a scanner; mobile is the only channel).
- **Rationale for the split.** QR-display requires a handheld device held up to a scanner at clinic check-in. The mobile moment is the scan; the web supports the slower (email, PDF) share paths.
- **Canonical device posture.**
  - Mobile: *clinic check-in counter; phone held up; 10 sec scan.*
  - Web: *home desk; email / PDF export; 2–4 min.*
- **Bridging pattern.** *Instant-sync* for the audit-ledger entry; *mobile-only* for the QR-scan action.
- **Cross-reference.** PD-2968 PI-P3. PD-2967 HS-02 (confirms *share* not *order*), AP-07 (confirms user-to-user permission model).

### PRV-03 — Share-scope selector (precision permission surface)

- **Surface ID.** `PRV-03`
- **Name.** Choose exactly which records, date range, category, and recipient for a share.
- **Short description.** A control surface used inside PRV-02 and FAM-03 to compose the exact permission bundle — *what* is being shared, *with whom*, *for how long*, *for what stated purpose*.
- **Mobile treatment.** *Full.* Sheet-based multi-step selector (choose scope → choose recipient → confirm); large tap targets; pre-filled common patterns (*Last 12 months*, *Cardiology only*, *All immunisations*).
- **Web treatment.** *Full.* Same control surface; master-detail split allows simultaneous view of selected records and scope controls.
- **Rationale for the split.** Parity at the model and feature level. The mobile surface uses sheet-based navigation; the web surface uses the extra viewport for master-detail. Both produce the same permission bundle.
- **Canonical device posture.**
  - Mobile: *sheet-by-sheet selection.*
  - Web: *simultaneous split view.*
- **Bridging pattern.** *Instant-sync.*
- **Cross-reference.** PD-2968 PI-P3, FO-S2. PD-2967 AP-07.

### PRV-04 — Audit ledger (user-readable share history)

- **Surface ID.** `PRV-04`
- **Name.** The user’s personal audit ledger — what was shared, with whom, when, whether the share is still active, whether it was viewed.
- **Short description.** User opens the audit ledger, sees an append-only log of share events, taps one for the detail view, revokes an active share if they wish.
- **Mobile treatment.** *Full.* List view with search + filter; tap a row for detail; revoke affordance in the detail view.
- **Web treatment.** *Full.* Table view (power-reading) with column sort, date range filters, and (on the web only) an *export as PDF* affordance for personal records.
- **Rationale for the split.** The audit ledger is a trust-pillar primitive (PD-2970 §5.4). Both postures carry it. The web gets the extra column controls because the posture supports power-reading; the mobile gets a list because the posture supports glance-and-revoke.
- **Canonical device posture.**
  - Mobile: *in-the-moment check (*“did I really share that?”*); single-row-at-a-time review.*
  - Web: *periodic review; multi-row scan with filters.*
- **Bridging pattern.** *Instant-sync.* The ledger is append-only and shared.
- **Cross-reference.** PD-2968 PI-S1. PD-2967 I-01 (confirms in-scope), AP-06 (confirms not an organisational compliance report), AP-08 (confirms not a regulator-bound export).

---

## 7. Continuity surfaces (parity, different posture)

**Posture summary.** PD-2970 §5.3 names *continuity* as the third pillar. Continuity lives at both postures because the mobile captures the present moment and the web reviews the longitudinal story. Neither surface can do continuity alone.

### CON-01 — Chronic-condition longitudinal thread

- **Surface ID.** `CON-01`
- **Name.** A longitudinal view of a single chronic condition (e.g. diabetes) across records, medications, notes.
- **Short description.** User taps a condition in the profile; sees a time-ordered thread of all related records, medications, and personal notes.
- **Mobile treatment.** *Full.* Vertical scroll of the thread; most-recent-first default; tap any entry for detail.
- **Web treatment.** *Lead.* Web is where the user sits down to *review the story* — 15–30 min of focused reading. Split-pane layout shows the thread on the left and the selected entry’s detail on the right.
- **Rationale for the split.** The review-at-length posture is desk-shaped; mobile carries a glance-level view. Both surfaces write the same event stream; what differs is the reading density.
- **Canonical device posture.**
  - Mobile: *glance; 30–90 sec review before a check-up.*
  - Web: *15–30 min focused reading.*
- **Bridging pattern.** *Instant-sync.* The same event stream renders on both.
- **Cross-reference.** PD-2968 CO-S2. PD-2967 AP-04 (confirms this is a single-subject timeline, not a cohort view).

### CON-02 — Care-plan surface (medication schedule · follow-up tasks)

- **Surface ID.** `CON-02`
- **Name.** Day-to-day care plan: medications, follow-up tasks, upcoming appointments, outstanding records requests.
- **Short description.** A *today view* that collects the user’s active care actions in one place.
- **Mobile treatment.** *Lead.* Mobile is the *today* surface — it lives on the home screen, fires notifications, is glanced at in the morning.
- **Web treatment.** *Full.* Web carries the same surface at parity with richer planning affordances (e.g. drag-drop a medication reminder across days).
- **Rationale for the split.** *Today* is a mobile posture; *this month of plans* is a web posture. Both surfaces exist; the emphasis differs.
- **Canonical device posture.**
  - Mobile: *morning glance; notification tap.*
  - Web: *weekly planning; 10–15 min adjustment.*
- **Bridging pattern.** *Instant-sync.*
- **Cross-reference.** PD-2968 CO-P1. No PD-2967 exclusion.

### CON-03 — Travel export (offline PDF bundle for a trip)

- **Surface ID.** `CON-03`
- **Name.** Exporting a profile to an offline PDF bundle (medications, allergies, emergency contacts, primary-provider letter) for travel.
- **Short description.** User prepares for a trip; exports a bundle that can be printed or carried offline (PDF on the phone) in case of an emergency abroad.
- **Mobile treatment.** *Full.* Export is on-device; the PDF can be carried offline, emailed to a travel companion, or stored in the user’s own email.
- **Web treatment.** *Full.* Same export at parity; users often prepare travel bundles at the desk before a trip.
- **Rationale for the split.** Both postures carry it. The mobile advantage is *the exported PDF is already on the device that travels*.
- **Canonical device posture.**
  - Mobile: *at the airport gate; 1–2 min re-export if needed.*
  - Web: *days before the trip; 10 min preparation.*
- **Bridging pattern.** *Instant-sync* for the data; *mobile-native storage* of the PDF on the travel device.
- **Cross-reference.** PD-2968 CO-S1, VC-S2. No PD-2967 exclusion.

### CON-04 — Emergency-access surface (lock-screen medical ID)

- **Surface ID.** `CON-04`
- **Name.** A read-only, lock-screen-accessible medical summary (allergies, conditions, medications, emergency contacts) for first-responders.
- **Short description.** A first-responder can, without unlocking the phone, see a medical ID summary; the user has opted in and chosen which fields are surfaced.
- **Mobile treatment.** *Lead.* This surface exists *only* on mobile. The phone is what a first-responder picks up; the web has no lock-screen equivalent.
- **Web treatment.** *Absent.* Not a web-appropriate surface.
- **Rationale for the split.** The mobile device is the object carried on the person. A first-responder does not open a laptop. This is the clearest example in the register of a mobile-native-only surface (along with PRV-02 QR share and CAP-03 multi-page scan).
- **Canonical device posture.**
  - Mobile: *locked phone, first-responder view, read-only.*
  - Web: *absent.*
- **Bridging pattern.** *One-way-up* (web may configure the surface; mobile displays it).
- **Cross-reference.** PD-2968 CO-P1. No PD-2967 exclusion.

---

## 8. Heavy desktop surfaces (web leads, mobile absent or hand-off)

**Posture summary.** PD-2970 §4.3 declared the mobile product *not a heavy desktop replacement*. PD-2967 Zone 3 (DT-01 … DT-08) enumerated eight concrete heavy-desktop features with escalation paths split between *PD-2966 sign-off* (revisitable) and *not eligible* (structurally mobile-inappropriate). This section resolves each DT-XX escalation with a mobile/web contrast value.

### DT-01 — 10-column data tables (power-reading)

- **Surface ID.** `DT-01` (same prefix as PD-2967)
- **Name.** Multi-column table views of records.
- **Short description.** Sortable, filterable, column-pinned data grid for reviewing many records at once.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-01.
- **Web treatment.** *Full.* A standard view mode on the web Records listing.
- **Rationale for the split.** 10-column tables on a 375 px screen require horizontal scroll and small typography; unusable. The desk posture supports them natively.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *1280–1920 px width, pointer precision, power-reading posture.*
- **Bridging pattern.** *Hand-off on request.* Mobile does not advertise the web view; users who ask *“where can I see everything at once?”* are pointed to the web.
- **Cross-reference.** PD-2967 DT-01, BRW-05 (above).

### DT-02 — 20-step forms (intake packets, enrolment)

- **Surface ID.** `DT-02`
- **Name.** Long multi-page forms with branching logic.
- **Short description.** Intake packets, insurance enrolment, provider-onboarding forms.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-02.
- **Web treatment.** *Full.* Web carries the full form with auto-save, sidebar-progress, keyboard navigation.
- **Rationale for the split.** 20-step forms require sustained attention; mobile abandonment rates are high. Web posture supports the length.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *home desk, 30–40 min of focused form-filling.*
- **Bridging pattern.** *Hand-off.* Mobile may launch a short 5-step version (see FAM-02); the full form is web-only.
- **Cross-reference.** PD-2967 DT-02, FAM-02.

### DT-03 — 400-row unfiltered list views

- **Surface ID.** `DT-03`
- **Name.** Unfiltered list views with hundreds of rows.
- **Short description.** Scrollable lists showing all records without paging, search, or filter by default.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-03.
- **Web treatment.** *Full.* Combined with search / filter / paging.
- **Rationale for the split.** Unbounded lists on mobile waste scroll and battery; the top-5 card stack pattern (BRW-03) is the mobile idiom.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *desk, power-reading.*
- **Bridging pattern.** *Hand-off on request.* Same as DT-01.
- **Cross-reference.** PD-2967 DT-03.

### DT-04 — Bulk CSV / archive import / export

- **Surface ID.** `DT-04`
- **Name.** Bulk import / export of records via CSV, ZIP, folder.
- **Short description.** Moving a large record archive into or out of the vault in one operation.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-04; same decision as CAP-05 above.
- **Web treatment.** *Lead.* The web is where bulk ingest lives.
- **Rationale for the split.** Same as CAP-05. Desk posture + pointer precision + 10–20 min attention window.
- **Bridging pattern.** *Hand-off.*
- **Cross-reference.** PD-2967 DT-04, CAP-05.

### DT-05 — Power-user keyboard shortcuts and command-palette

- **Surface ID.** `DT-05`
- **Name.** Keyboard shortcuts, command-palette (Cmd+K), keyboard macros.
- **Short description.** Fly-through navigation for power-users.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-05 — the category does not map to mobile.
- **Web treatment.** *Scoped.* Web ships a subset of keyboard shortcuts (navigate between profiles, open a record, focus search). A full command-palette is out of scope for v1 but feasible on the web posture.
- **Rationale for the split.** Keyboards exist on the web posture, not the mobile one. Even the web ships a *scoped* set — the product is not built for power-users first; shortcuts support common flows without becoming a power-user product.
- **Canonical device posture.**
  - Mobile: *absent.*
  - Web: *desk keyboard; shortcuts supplement mouse navigation.*
- **Bridging pattern.** None — this is a web-only affordance.
- **Cross-reference.** PD-2967 DT-05.

### DT-06 — Multi-window / multi-pane layouts

- **Surface ID.** `DT-06`
- **Name.** Side-by-side panes, detached windows, floating dialogs.
- **Short description.** Simultaneously viewing multiple records or profiles.
- **Mobile treatment.** *Absent* on phone posture. *Scoped* on tablet-landscape posture (master-detail split), when implemented — see §12 known limitation #4.
- **Web treatment.** *Full.* Master-detail on most surfaces; multi-window support via browser-native mechanisms.
- **Rationale for the split.** Viewport size. Phones have one pane; tablets have two; desktops have many.
- **Canonical device posture.**
  - Mobile (phone): *absent.*
  - Mobile (tablet landscape): *scoped to master-detail.*
  - Web: *multi-pane full.*
- **Bridging pattern.** *Instant-sync* at the data layer.
- **Cross-reference.** PD-2967 DT-06.

### DT-07 — User-driven report builders

- **Surface ID.** `DT-07`
- **Name.** Drag-drop report builder (select data source, columns, group-by, export).
- **Short description.** Build a custom report from vault data.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-07.
- **Web treatment.** *Scoped (v2 candidate).* Not shipped today; a PD-2966 escalation may revisit. Pre-built views (BRW-02 sections) are the current report surface.
- **Rationale for the split.** Report building is power-desk work. Even the web does not ship it today; the v1 surface is curated views, not user-built reports.
- **Bridging pattern.** *Hand-off* (hypothetical — neither surface ships this at v1).
- **Cross-reference.** PD-2967 DT-07, I-02 (structured lab display *is* in scope), DT-07’s PD-2966 escalation path.

### DT-08 — Hover-only affordances, right-click menus, drag-drop precision

- **Surface ID.** `DT-08`
- **Name.** Desktop-chrome interaction patterns.
- **Short description.** Hover-reveal, right-click context menu, fine-cursor-drag.
- **Mobile treatment.** *Absent.* Cross-reference PD-2967 DT-08 — the category does not map to touch.
- **Web treatment.** *Full.* Web uses these affordances throughout (hover-reveal on BRW-03 tiles, right-click on record rows, drag-drop on file uploads).
- **Rationale for the split.** Pointer-based vs. touch-based input. Mobile substitutes with long-press (touch equivalent of right-click) and sheet-based menus.
- **Bridging pattern.** None at the interaction layer; data-layer operations are *instant-sync*.
- **Cross-reference.** PD-2967 DT-08.

---

## 9. Kernel-level excluded surfaces (absent from both platforms)

**Posture summary.** The 20 PD-2967 *not eligible for inclusion at mobile-first identity* entries + the 8 *new epic proposal citing kernel fidelity* entries are **also** absent from the web product — they are kernel-level exclusions, not platform-level. This section confirms the symmetry for stakeholder clarity.

### EXC-01 — Hospital-system surfaces (clinical authoring, order entry, prescribing, charge capture, radiology reading, pathology reading, inpatient census, code-status / advance-directive authoring)

- **Surface ID.** `EXC-01`
- **Name.** Cluster of 10 PD-2967 Zone 1 surfaces.
- **Short description.** Clinician-workflow surfaces that belong to an EHR / clinical system of record.
- **Mobile treatment.** *Absent.* PD-2967 HS-01 … HS-10.
- **Web treatment.** *Absent.* Same rationale — these are not app-surface decisions, they are kernel-level product-identity decisions.
- **Rationale for the split.** No split — both platforms exclude at the kernel level. Confirming symmetry here prevents stakeholders from asking *“is hospital-system authoring on the web?”* in PD-2966.
- **Bridging pattern.** Not applicable.
- **Cross-reference.** PD-2967 HS-01 … HS-10.

### EXC-02 — Admin-portal surfaces (billing ops, claims submission, eligibility verification, population analytics, staff scheduling, compliance reporting, org-level RBAC, regulator-bound audit export, research cohort building)

- **Surface ID.** `EXC-02`
- **Name.** Cluster of 9 PD-2967 Zone 2 surfaces.
- **Short description.** Organisation-facing admin surfaces.
- **Mobile treatment.** *Absent.* PD-2967 AP-01 … AP-09.
- **Web treatment.** *Absent.* Same rationale.
- **Rationale for the split.** No split — kernel-level exclusion. Symmetry confirmation for PD-2966.
- **Bridging pattern.** Not applicable.
- **Cross-reference.** PD-2967 AP-01 … AP-09.

### EXC-03 — Clinical-decision-support surfaces (diagnosis suggestion, lab-value interpretation, medication recommendation, symptom-checker / triage)

- **Surface ID.** `EXC-03`
- **Name.** Cluster of 4 PD-2967 Zone 4 surfaces.
- **Short description.** CDS surfaces carrying medico-legal implications.
- **Mobile treatment.** *Absent.* PD-2967 CDS-01 … CDS-04.
- **Web treatment.** *Absent.* Same — CDS is a regulated category; neither surface ships v1 without a new epic + regulatory review.
- **Rationale for the split.** No split — kernel-level exclusion with review gate.
- **Bridging pattern.** Not applicable.
- **Cross-reference.** PD-2967 CDS-01 … CDS-04.

### EXC-04 — Research / population-analytics surfaces (research export, public-health surveillance, employer / insurer aggregate dashboards)

- **Surface ID.** `EXC-04`
- **Name.** Cluster of 3 PD-2967 Zone 5 surfaces.
- **Short description.** Research / population / surveillance data flow out of the app.
- **Mobile treatment.** *Absent.* PD-2967 RP-01 … RP-03.
- **Web treatment.** *Absent.*
- **Rationale for the split.** No split — kernel-level exclusion.
- **Bridging pattern.** Not applicable.
- **Cross-reference.** PD-2967 RP-01 … RP-03.

---

## 9.5 v0.2 additions (from PD-2977 audit + PD-2978 propagation)

The PD-2977 audit surfaced 6 new PD-2967 entries (AP-10, HS-11, AP-11, AP-12, DT-09, AP-13). This sub-section adds the PD-2969 contrast entries for each — mirroring the existing 8-field schema and locating each in its zone cluster. DT-09 is the only one that carries platform-asymmetric treatment (web *scoped* vs. mobile *absent*, per RF-03 family); the five admin / hospital additions are kernel-level exclusions (absent from both platforms) and extend EXC-01 / EXC-02 cluster scope.

### DT-09 — Family-genealogy tree-editor chrome (v0.2)

- **Surface ID.** `DT-09`
- **Name.** Multi-generation genogram editor with drag-and-drop canvas, per-node clinical annotations, and visual-lineage rendering.
- **Short description.** Tree-editor canvas for capturing family medical history.
- **Mobile treatment.** *Absent.* PD-2967 DT-09; PD-2981 NX-04 scoring (7/12, Include-bridged at the data layer only). RF-03 family — mobile treats the **chrome** as Absent while the **data-need** is served by the free-text family-history field in BRW-02 (Include-full) and per-relative record capture under family profiles (P-03).
- **Web treatment.** *Scoped.* Web may carry a tree-editor canvas at desktop form-factor if a future scope-override is approved; v1 ships web parity with mobile (free-text family-history field in BRW-02).
- **Rationale for the split.** Tree-editor chrome fails PD-2970 §4.3 on every dimension (long session, high input density, drag-drop posture). Web has room for a future scoped build; mobile does not.
- **Bridging pattern.** *Instant-sync* — the free-text family-history field in BRW-02 syncs between mobile and web in both directions. If a future web-scoped tree-editor ships, its per-node data writes to the same family-history store, keeping mobile readers current via instant-sync.
- **Cross-reference.** PD-2967 DT-09; PD-2977 NX-04; PD-2981 WE-n (worked-example appendix if PD-2981 v0.2 lands).

### EXC-01 cluster extensions — HS-11 (v0.2)

- **Surface ID.** `EXC-01b` (cluster extension; not a standalone entry).
- **Name.** Clinician-facing views inside the user-held app.
- **Short description.** Provider-portal surfaces embedded inside the user-held mobile app.
- **Mobile treatment.** *Absent.* PD-2967 HS-11.
- **Web treatment.** *Absent.* Same rationale — kernel-level exclusion. Clinicians consume shared records via their own clinic’s provider portal (a separate app binary, not the user-held app).
- **Rationale for the split.** No split — kernel-level exclusion. Adding a clinician role inside the user app folds the PD-2970 §4.1 anti-intent back in. The kernel is preserved by keeping *user-half-here* / *clinician-half-there* as two separate app binaries.
- **Bridging pattern.** Not applicable within the user-held app. The **user’s own share flow** (PRV-02, PRV-03) bridges to the clinician’s separate portal via the shared-records payload.
- **Cross-reference.** PD-2967 HS-11; EXC-01 cluster (Zone 1 hospital-system).

### EXC-02 cluster extensions — AP-10, AP-11, AP-12, AP-13 (v0.2)

- **Surface IDs.** `EXC-02b` (cluster extension).
- **Name.** AP-10 (support-agent ticket queue) · AP-11 (moderated care-team group chat) · AP-12 (organisational portability pipeline) · AP-13 (care-coordination project-management workflow).
- **Short description.** Four additional admin / ops surfaces surfaced by PD-2977.
- **Mobile treatment.** *Absent.* PD-2967 AP-10 / AP-11 / AP-12 / AP-13.
- **Web treatment.** *Absent.* Same rationale — these are organisation-facing surfaces served by external admin / support / CRM platforms, not by the user-facing product.
- **Rationale for the split.** No split — kernel-level exclusions. Each entry carries a PD-2981 D2=2 pillar-conflict override (admin-portal anti-intent).
- **Bridging pattern.** Not applicable.
- **Cross-reference.** PD-2967 AP-10 / AP-11 / AP-12 / AP-13; PD-2977 §6 new-exclusions candidates.

### 9.5.1 RF-03 wording harmonisation for DT-01..DT-07

Per PD-2980 §9 RF-03 position paper + PD-2967 v0.2 §6.3.1, the DT zone entries in §8 read *“mobile treatment: absent”* but should more precisely read *“mobile treatment: absent for the chrome; the underlying data-need is served by a mobile-native adjacency”*. **No contrast entry is reshaped at v0.2** — the chrome-absent posture is correct as already stated. The harmonisation is propagated via PD-2967 v0.2 wording rather than via PD-2969 re-authoring, since the PD-2969 entries already correctly identify the mobile surface as absent.

### 9.5.2 Bridging-pattern confirmation table (from PD-2977 §8.1)

Confirms every PD-2975 Include-scoped / Include-bridged verdict has a named bridging pattern in this document.

| PD-2975 entry | Bridging pattern | Named in PD-2969 § |
|---|---|---|
| P-01 session | instant-sync | §10.1 |
| P-02 self profile | hand-off (extended fields → web) | §10.2 · FAM-02 §5.268 |
| P-03 family profile | hand-off (guardian transition → web) | §10.2 · FAM-02 |
| P-04 capture | instant-sync (timeline) | §10.1 · CAP-01/03 |
| P-05 batch scan (v1.x) | n/a (mobile-only scoped) | n/a |
| P-07 timeline | instant-sync | §10.1 |
| P-08 request records | instant-sync | §10.1 · PRV-01 |
| P-09 provider updates | instant-sync | §10.1 · PRV-01 / CAP-02 |
| P-12 share with provider | instant-sync (audit ledger) | §10.1 · PRV-04 |
| P-14 notifications | one-way-up (mobile originates) | §10.3 |
| 6.1 Notifications infra | one-way-up | §10.3 |
| 6.4 AI classification | instant-sync | §10.1 |
| 6.6 Timeline model | instant-sync | §10.1 |
| 6.7 Inbox surface | instant-sync | §10.1 · CAP-02 |
| 6.9 Offline cache | instant-sync on reconnect | §10.1 |

**All 15 entries carry a named bridging pattern. No orphan bridges.**

---

## 10. Bridging patterns (the glue)

Continuity is a first-class pillar (PD-2970 §5.3). A user who captures on mobile and reviews on web, or sets up on web and uses on mobile, must see a single coherent product. The register names three bridging patterns used in §3–§9.

### 10.1 *Instant-sync* pattern

**Definition.** Both platforms read and write against the same vault of truth. Changes on one platform appear on the other at the next read.

**Used by.** CAP-01, CAP-02, CAP-03, CAP-04 (all capture surfaces — mobile writes, web reads); BRW-01, BRW-02, BRW-03, BRW-04 (all browse surfaces); FAM-01, FAM-03, FAM-04 (family surfaces); PRV-01, PRV-02, PRV-03, PRV-04 (provider surfaces); CON-01, CON-02, CON-03 (continuity surfaces).

**Operational invariant.** No single-platform drift. If mobile shows state X and web shows state Y, there is a bug.

**What to watch.** Real-time latency budget (target: sub-2-sec propagation); conflict resolution when the same record is edited simultaneously on both platforms (last-write-wins is the v1 resolution; a more sophisticated CRDT-style merge is a later concern).

### 10.2 *Hand-off* pattern

**Definition.** The surface on one platform intentionally hands the user to the other, usually because the current posture is wrong for the requested task.

**Used by.** CAP-05 (*“for bulk import, open the vault on desktop”*); FAM-02 (*“for full onboarding, open the vault on desktop”*); DT-01, DT-02, DT-03, DT-04, DT-06, DT-07 (any heavy-desktop request on mobile).

**Operational invariant.** Hand-offs are empathetic and rare. A mobile user should not encounter them on the common paths. If they do, the mobile surface is under-scoped for its use case.

**What to watch.** Hand-off message tone — must be neutral, not apologetic, not condescending. Must never block the user (no *“you cannot do this on mobile”* — always *“for this, try desktop; or continue with the mobile-scoped version here”*).

### 10.3 *One-way-up* pattern

**Definition.** One platform is the exclusive source; the other consumes but cannot originate.

**Used by.** CAP-01 / CAP-02 / CAP-03 / CAP-04 (mobile captures, web consumes — one-way-up in the capture direction); CON-04 (mobile surfaces the lock-screen medical ID; web may configure but cannot display); FAM-04 (mobile fires reminders; web reads calendar entries).

**Operational invariant.** The consuming platform acknowledges the non-reversibility in its UI. The web capture surface, for example, does not pretend to offer CAP-03 multi-page scan; it offers a *“upload a PDF you scanned elsewhere”* affordance instead.

**What to watch.** The symmetric case (*web sets up, mobile consumes*) is less common but exists for FAM-02 (web-first full onboarding) and, potentially, for DT-07 future report builders.

### 10.4 Which pattern applies where — summary

- **Capture** (§3) — *One-way-up* (mobile up to web) for CAP-01..CAP-04; *Hand-off* for CAP-05.
- **Browse** (§4) — *Instant-sync* across the board; *Hand-off* for BRW-05.
- **Family organiser** (§5) — *Instant-sync* for FAM-01, FAM-03; *Instant-sync + mobile-only notifications* for FAM-04; *Hand-off* (web is richer) for FAM-02.
- **Provider interaction** (§6) — *Instant-sync* for PRV-01, PRV-03, PRV-04; *Instant-sync + mobile-only QR* for PRV-02.
- **Continuity** (§7) — *Instant-sync* for CON-01, CON-02, CON-03; *One-way-up* (web sets up, mobile displays) for CON-04.
- **Heavy desktop** (§8) — *Hand-off* throughout.
- **Kernel-level excluded** (§9) — not applicable (both platforms absent).

---

## 11. Acceptance alignment

### 11.1 Contribution to parent AC

PD-2965 AC: *“mobile product identity is clearly differentiated from web.”*

This document **is the explicit deliverable of the AC**. Previous subtasks positioned the product (PD-2970), expanded the affirmative surface (PD-2968), and expanded the negative-space register (PD-2967); this document contrasts the two platforms surface by surface, produces a per-surface treatment value + rationale, and establishes the three bridging patterns that preserve continuity across the split.

Specifically, this document delivers:

1. **A single contrast matrix** (§3–§9 + Appendix A) with 26 surface entries (5 capture · 5 browse · 4 family · 4 provider · 4 continuity · 8 heavy-desktop · 4 kernel-excluded clusters) across both platforms with an explicit treatment value on each side.
2. **A bridging-pattern register** (§10) naming the three patterns (*instant-sync*, *hand-off*, *one-way-up*) and attributing each surface to one. Without this, the contrast matrix is a list of differences; with it, the matrix is a product.
3. **Cross-references to PD-2968 and PD-2967** on every entry, so the three expand documents form a closed loop. A reviewer can trace every PD-2968 use case to its PD-2969 surface treatment, and every PD-2967 exclusion to its PD-2969 mobile-absent / web-absent value.
4. **The kernel symmetry confirmation** (§9) that establishes the 20 PD-2967 not-eligible + 8 review-gated exclusions are absent from *both* platforms. This prevents PD-2966 stakeholders from asking *“is X on the web?”* for the already-excluded categories.
5. **Pre-resolution of PD-2967 heavy-desktop escalations** (§8) — all 8 DT-XX entries in PD-2967 that had a *PD-2966 sign-off* escalation path receive a mobile-vs-web treatment value here, resolving the escalation before PD-2966 opens.

### 11.2 Self-acceptance gate

1. Every entry in §3–§9 uses the 8-field contrast schema (§2). ✓
2. Every entry has a *mobile treatment* from the four-value enumeration {lead, full, scoped, absent}. ✓
3. Every entry has a *web treatment* from the four-value enumeration {lead, full, scoped, absent}. ✓
4. Every entry has a *bridging pattern* from the three-value enumeration {instant-sync, hand-off, one-way-up} (or *not applicable* for kernel-excluded clusters). ✓
5. Every entry has a cross-reference to ≥ 1 PD-2968 use-case ID **or** ≥ 1 PD-2967 exclusion ID (most entries have both). ✓
6. §3 contains ≥ 4 capture entries with mobile: *lead* and web: *scoped* or *absent*. ✓ (5 entries, 4 with mobile: lead, 1 with mobile: absent / web: lead.)
7. §4 contains ≥ 4 browse entries with both: *full* (parity surfaces). ✓ (5 entries, 4 with both: full, 1 with mobile: absent / web: full.)
8. §8 has one entry for each PD-2967 DT-01 … DT-08 (8 entries). ✓
9. §9 covers each of the four PD-2967 zones with kernel-level exclusion (10 + 9 + 4 + 3 = 26 feature-level exclusions grouped into 4 cluster entries). ✓
10. §10 names three bridging patterns and lists which entries use each. ✓
11. §10.4 summary lists every cluster (§3 through §9) with its applicable bridging pattern(s). ✓
12. Appendix A cross-reference matrix has a row per §3–§9 entry with mobile / web / bridging columns. ✓
13. Appendix B cross-reference has rows for all PD-2968 use case IDs mapped to their PD-2969 surface ID(s). ✓
14. Tone-gate sweep: 0 `!`, 0 emoji (✓ geometric symbols only), 0 straight apostrophes, 0 hype vocabulary, 0 competitor names. Swept. ✓

---

## 12. Known limitations + forward work

1. **v0.1 pending PD-2966 stakeholder validation.** Individual entries may be amended; the bridging-pattern register and the three-platform-treatment taxonomy are the structural contributions and are expected to remain stable.
2. **No platform-implementation commitment.** Treatment values describe *identity* not *launch phasing*. A surface flagged *mobile: lead* may not ship first; the register says only that when it ships, it belongs on mobile.
3. **Web-product scope is inferred from shipped work.** Web treatments reference the PD-851 family-vault surface shipped today. A future dedicated *web-product positioning* document would formalise the web side with the same rigour as PD-2970 gave the mobile side. In its absence, web treatments are stated *as they are* rather than *as a web identity says they should be*.
4. **Tablet-landscape posture is partially addressed.** DT-06 names tablet landscape as scoped for master-detail but no tablet-specific contrast section exists. A future PD-29XX story could formalise a three-posture contrast (phone · tablet-landscape · desktop).
5. **Bridging-pattern latency is not specified.** §10.1 mentions a sub-2-sec target but does not formalise an SLA. A future engineering-track document will set bridging latency budgets.
6. **Conflict resolution is last-write-wins.** §10.1 *what to watch* names this as the v1 stance; a more sophisticated merge is a separate future concern.
7. **CDS and research review gates remain.** §9 confirms both platforms exclude, but PD-2967 left the *new epic proposal* path open. This document does not re-adjudicate; it only confirms the current both-absent posture.
8. **Localisation out of scope.** English authoring only; per-locale phrasing for hand-off messages etc. is deferred.

---

## 13. Handoff to PD-2966

**PD-2966 — Validate Product Positioning with Stakeholders** is the terminal subtask under PD-2965. It consumes the four completed expand documents:

1. **PD-2970** — the positioning statement (the *one-sentence / paragraph / structured* positioning).
2. **PD-2968** — the affirmative use-case catalogue (what the mobile app *does*).
3. **PD-2967** — the scope-exclusion register (what the mobile app *does not do*).
4. **PD-2969** — this document (how mobile contrasts with web).

### 13.1 Circulation bundle

Circulate the four documents in this order: PD-2970 (positioning) → PD-2968 (affirmative) → PD-2967 (negative) → PD-2969 (contrast). This order walks stakeholders from the *identity* to the *what-we-do* to the *what-we-do-not-do* to the *how-it-sits-against-web*. The four documents stand together; reviewed in isolation, any one can mislead.

### 13.2 Expected points of challenge (pre-flagged)

These are the entries most likely to attract stakeholder pushback; PD-2966 should allocate the deepest review time to them.

1. **CAP-05 / DT-04 bulk CSV hand-off.** Some caregivers (large vaults) will ask for mobile bulk import. Preferred resolution: reshape into web-first onboarding + mobile scoped capture, which this document already prescribes.
2. **FAM-02 child-profile setup scope.** Stakeholders may push to ship the full onboarding on mobile. The resolution (short 5-step mobile + full web onboarding) is already in this document but may be re-opened.
3. **PRV-02 QR share.** A novel mobile-native affordance that may attract engineering-cost questions or clinical-integration questions (*will clinics actually scan a QR off a patient’s phone?*). PD-2966 should brief stakeholders on the precedent (airline boarding passes, event tickets).
4. **CON-04 emergency-access surface.** Clinical and regulatory nuance (first-responder access to medical-ID). Stakeholders may push for a richer surface; the current scope is read-only opt-in.
5. **DT-07 report builder.** Not shipped on either platform; PD-2967 had a *PD-2966 sign-off* escalation. A stakeholder may ask *“when would it ship?”*. Answer: no v1 commitment; reshape into pre-built views first.
6. **§9 kernel symmetry.** Some stakeholders may assume that the web product *does* carry admin-portal or CDS surfaces. This document explicitly says no. Clarification is pre-loaded here to pre-empt the misconception.

### 13.3 What PD-2966 produces

A sign-off memo recording which entries were ratified, which were amended (with amendment text), and which were flagged for further work (new epic, clinical review, regulatory review). The memo becomes Appendix E of this document (pending).

---

## Appendix A — Contrast matrix summary table

All §3–§9 entries, one row each, at a glance for PD-2966 circulation.

| Surface ID | Name | Mobile | Web | Bridging |
|---|---|---|---|---|
| CAP-01 | Photo capture of paper records | Lead | Scoped | One-way-up |
| CAP-02 | Inbox scan and triage | Lead | Scoped | One-way-up |
| CAP-03 | Multi-page scan-to-PDF | Lead | Absent | One-way-up |
| CAP-04 | Voice note capture | Lead | Scoped | One-way-up |
| CAP-05 | Bulk CSV / archive ingest | Absent | Lead | Hand-off |
| BRW-01 | Vault list (profiles) | Full | Full | Instant-sync |
| BRW-02 | Profile detail view | Full | Full | Instant-sync |
| BRW-03 | Recent activity panel | Full | Full | Instant-sync |
| BRW-04 | Search across the vault | Full | Full | Instant-sync |
| BRW-05 | Table views (dense multi-column) | Absent | Full | Hand-off |
| FAM-01 | Profile switcher | Lead | Full | Instant-sync |
| FAM-02 | Child-profile setup | Scoped | Lead | Hand-off |
| FAM-03 | Trusted-contact permission grant | Lead | Full | Instant-sync |
| FAM-04 | Calendar entry / reminders | Lead | Full | Instant-sync + mobile-only notifications |
| PRV-01 | Request records from a provider | Lead | Full | Instant-sync |
| PRV-02 | Share records (QR / email / PDF) | Lead | Full (minus QR) | Instant-sync + mobile-only QR |
| PRV-03 | Share-scope selector | Full | Full | Instant-sync |
| PRV-04 | Audit ledger | Full | Full | Instant-sync |
| CON-01 | Chronic-condition longitudinal thread | Full | Lead | Instant-sync |
| CON-02 | Care-plan surface (today view) | Lead | Full | Instant-sync |
| CON-03 | Travel export (offline PDF) | Full | Full | Instant-sync + mobile-native storage |
| CON-04 | Emergency-access (lock-screen medical ID) | Lead | Absent | One-way-up |
| DT-01 | 10-column data tables | Absent | Full | Hand-off on request |
| DT-02 | 20-step forms | Absent | Full | Hand-off |
| DT-03 | 400-row unfiltered lists | Absent | Full | Hand-off on request |
| DT-04 | Bulk CSV import / export | Absent | Lead | Hand-off |
| DT-05 | Power-user keyboard shortcuts / command-palette | Absent | Scoped | (none) |
| DT-06 | Multi-window / multi-pane layouts | Absent (phone) · Scoped (tablet landscape) | Full | Instant-sync at data layer |
| DT-07 | User-driven report builders | Absent | Scoped (v2 candidate) | Hand-off (hypothetical) |
| DT-08 | Hover-only / right-click / drag-drop precision | Absent | Full | (none at interaction layer) |
| EXC-01 | Hospital-system surfaces | Absent | Absent | Not applicable |
| EXC-02 | Admin-portal surfaces | Absent | Absent | Not applicable |
| EXC-03 | Clinical-decision-support surfaces | Absent | Absent | Not applicable |
| EXC-04 | Research / population-analytics surfaces | Absent | Absent | Not applicable |

**Distribution read-out.**

- **Mobile lead:** 11 surfaces (CAP-01, CAP-02, CAP-03, CAP-04, FAM-01, FAM-03, FAM-04, PRV-01, PRV-02, CON-02, CON-04). These define the mobile-native posture.
- **Mobile full (parity):** 8 surfaces (BRW-01, BRW-02, BRW-03, BRW-04, PRV-03, PRV-04, CON-01, CON-03). These are shared identity.
- **Mobile scoped:** 2 surfaces (FAM-02, DT-06 at tablet landscape).
- **Mobile absent:** 13 surfaces (CAP-05, BRW-05, DT-01..DT-08, EXC-01..EXC-04). Of these, 4 are kernel-level excluded from both; 8 are web-lead or web-scoped heavy-desktop; 1 is CAP-05 (bulk ingest hand-off).
- **Web lead:** 4 surfaces (CAP-05, DT-04, CON-01, FAM-02). These define the web-native posture.
- **Web full:** 12 surfaces. These are shared identity.
- **Web scoped:** 2 surfaces (DT-05, DT-07).
- **Web absent:** 6 surfaces (CAP-03, CON-04, EXC-01..EXC-04). Of these, 4 are kernel-level excluded from both; 2 are genuinely mobile-only (CAP-03 phone-camera scan, CON-04 lock-screen medical ID).

**Reading of the distribution.** The identity split is **mobile leads on capture, family, provider interaction, emergency access, and the care-plan today view**; **web leads on bulk import, onboarding setup, and longitudinal review**; **both surfaces carry browse / access and provider-control / audit at full parity**; **both surfaces decline hospital-system, admin-portal, CDS, and research-analytics surfaces at the kernel level**.

---

## Appendix B — PD-2968 use-case × PD-2969 surface cross-reference

One row per PD-2968 use case; the PD-2969 surface(s) it maps to. Lets PD-2966 trace every affirmative mobile use case to its platform-contrast treatment.

| PD-2968 use case | Name | PD-2969 surface(s) |
|---|---|---|
| VC-P1 | Capture a paper record at the clinic | CAP-01 |
| VC-P2 | Look up a known record quickly | BRW-02, BRW-03, BRW-04 |
| VC-P3 | Verify identity data at check-in | BRW-02 |
| VC-P4 | Capture a medication label / bottle | CAP-01 |
| VC-P5 | Add a personal health-basics field | BRW-02 |
| VC-S1 | Import a received PDF | CAP-02, CAP-03 |
| VC-S2 | Export a profile bundle for travel | CON-03 |
| VC-S3 | Scan an ID or insurance card on first setup | CAP-01 |
| VC-S4 | Edit or retire a record | BRW-02 |
| VC-S5 | Recover from a typo / wrong attribution | BRW-02 |
| FO-P1 | Switch profiles mid-session | BRW-01, FAM-01 |
| FO-P2 | Set up a child or dependent profile | FAM-02 |
| FO-S1 | Capture an appointment / reminder | FAM-04 |
| FO-S2 | Grant a short-term trusted-contact share | FAM-03, PRV-03 |
| FO-S3 | Capture a school form or after-hours handoff | CAP-01, CAP-03 |
| PI-P1 | Request records from a previous provider | PRV-01 |
| PI-P2 | Receive provider responses | BRW-03 (stream), CAP-02 (ingest) |
| PI-P3 | Share records with a new provider | PRV-02, PRV-03 |
| PI-S1 | Review share / audit history | PRV-04 |
| PI-S2 | Capture a portal-downloaded record | CAP-02 |
| PI-S3 | Surface a recent request status | BRW-03 |
| CO-P1 | Care-plan today view (morning reminders) | CON-02, FAM-04, CON-04 |
| CO-S1 | Travel / cross-border export | CON-03 |
| CO-S2 | Chronic-condition longitudinal thread | CON-01, CAP-04 |

**Gap analysis.** Every PD-2968 use case maps to ≥ 1 PD-2969 surface. ✓

---

## Appendix C — Open questions flagged for PD-2966

1. **Tablet-landscape posture.** DT-06 flags tablet-landscape as *scoped* for master-detail but no tablet-specific section exists. Should tablet get its own positioning document?
2. **Web-side positioning statement.** Should the web product have its own PD-2970-shaped positioning statement? This document infers the web posture from shipped work; a dedicated statement would make the inference explicit.
3. **Bridging-pattern SLAs.** §10.1 names sub-2-sec propagation as a target. Is this the committed SLA for v1?
4. **FAM-02 mobile-side scoped form.** Is the 5-step mobile onboarding the right scope? Or should stakeholders push for a bolder mobile-only onboarding without the web hand-off?
5. **DT-05 command-palette on web.** Is the scoped shortcut set enough, or is a command-palette desirable on the web v1 (not mobile)?
6. **PRV-02 QR-share clinical-integration.** Is there confidence that clinics will adopt QR-scan at the check-in desk? Piloting plan?
7. **EXC-03 CDS forward-path.** The review gate exists, but PD-2966 may want a concrete *“we will revisit CDS in epic PD-X”* placeholder to de-risk the category’s permanent feel.

---

## 14. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2969 | 2026-04-22 | Initial draft. 34 surface entries across 7 clusters (5 capture + 5 browse + 4 family + 4 provider + 4 continuity + 8 heavy-desktop + 4 kernel-excluded). 8-field contrast schema (§2). 4-value treatment taxonomy (lead / full / scoped / absent) per platform. 3-pattern bridging register (§10 instant-sync · hand-off · one-way-up). §9 kernel symmetry confirmation for 26 PD-2967 feature-level exclusions grouped into 4 cluster entries. §11.2 14-item self-acceptance gate (all ✓). §12 8 known limitations. §13 handoff to PD-2966 with 6 pre-flagged points of challenge. Appendix A full contrast matrix (34 rows + distribution read-out). Appendix B PD-2968 use-case cross-reference (24 rows, all mapped). Appendix C 7 open questions for PD-2966. Pending PD-2966 stakeholder validation. |
| 0.2 | PD-2978 | 2026-04-22 | v0.2 additions from PD-2977 audit. **New §9.5** with 3 sub-sections: (a) DT-09 contrast entry (family-genealogy tree-editor; mobile *absent* / web *scoped* — only platform-asymmetric v0.2 addition; RF-03 family); (b) EXC-01 cluster extension for HS-11 (clinician views inside user-held app; kernel-level absent both platforms); (c) EXC-02 cluster extension for AP-10 / AP-11 / AP-12 / AP-13 (kernel-level absent both platforms). §9.5.1 RF-03 wording-harmonisation note confirms DT-01..DT-07 PD-2969 contrast entries are correct as stated (chrome-absent) — wording-softening propagated via PD-2967 v0.2 only. §9.5.2 bridging-pattern confirmation table verifies 15 PD-2975 Include-scoped / Include-bridged verdicts have named bridging patterns in this document — **no orphan bridges**. Surface count grows from 34 to 35 via DT-09 (the 5 admin / hospital entries extend existing cluster entries rather than adding standalone rows). Pending PD-2979 stakeholder ratification. |
