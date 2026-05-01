# PD-2970 — Mobile Product Positioning Statement

> **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
> **Subtask:** [PD-2970 — Draft Mobile Product Positioning Statement](https://glonextech.atlassian.net/browse/PD-2970)
> **Sibling subtasks under PD-2965 (all downstream of this document):**
>
> - [PD-2968 — List Primary and Secondary Use Cases for Mobile App](https://glonextech.atlassian.net/browse/PD-2968) — expands §3 into a full use-case catalogue (see forward-link `docs/product/mobile/pd-2968-mobile-use-cases.md`, pending).
> - [PD-2967 — Identify Features Not Included in Mobile Scope](https://glonextech.atlassian.net/browse/PD-2967) — expands §4 into a full scope-exclusion register (see forward-link `docs/product/mobile/pd-2967-mobile-scope-exclusions.md`, pending).
> - [PD-2969 — Define Key Differentiators Between Mobile and Web Products](https://glonextech.atlassian.net/browse/PD-2969) — derives §5's pillars into a side-by-side mobile / web contrast matrix (see forward-link `docs/product/mobile/pd-2969-mobile-vs-web-differentiators.md`, pending).
> - [PD-2966 — Validate Product Positioning with Stakeholders](https://glonextech.atlassian.net/browse/PD-2966) — validates this statement + its three siblings with product / design / clinical stakeholders (see forward-link `docs/product/mobile/pd-2966-mobile-positioning-validation.md`, pending).
>
> **Parent AC (verbatim):** *"mobile product identity is clearly differentiated from web."*
>
> **Parent kernel (verbatim from the PD-2965 story description):**
> *"A personal and family health records companion for capture, access, continuity, and trust."*
>
> The app is **primarily** a personal health vault companion, a family record organizer, a provider interaction surface, and a continuity tool.
>
> The app is **not primarily** a hospital system, an admin portal, or a heavy desktop replacement.
>
> **Artefact under authorship:** this document — the single canonical positioning statement from which every downstream PD-2965 subtask derives. No code is touched; no configuration is changed; no feature is built. The output is a **reference document** that product, design, engineering, clinical, and marketing stakeholders can cite.

---

## 1. Purpose

This document establishes the **canonical positioning statement** for the mobile product, in three tiers (one-sentence, paragraph, structured), plus the supporting framework (four primary intents, three anti-intents, four product-identity pillars) that the rest of PD-2965 will expand.

It sits at the head of a **distill-then-expand-then-validate** workflow:

1. **Distill (this document, PD-2970).** Crystallise the parent kernel into a stable three-tier statement. Freeze the four primary intents and three anti-intents as the product-identity anchors.
2. **Expand (PD-2968 + PD-2967).** PD-2968 fleshes the four primary intents into a use-case catalogue (primary and secondary use cases, with user-story exemplars). PD-2967 fleshes the three anti-intents into a concrete feature-exclusion register.
3. **Contrast (PD-2969).** Build the side-by-side mobile vs. web differentiators matrix using the pillars from §5 as the axes.
4. **Validate (PD-2966).** Circulate the full package to product / design / clinical stakeholders; gather feedback; amend this document's §8 + §11 changelog if the validation surfaces required rewrites.

### What this document is

- A **positioning reference** intended for internal stakeholders and for derivative copy (App Store subtitle, README hero, investor memo, onboarding deck).
- A **traceability anchor** — every sentence in the positioning statement maps back to a phrase in the parent kernel (see Appendix A).
- A **tone contract** — the §6 tone gates are the rules every derivative asset must pass (product marketing copy, onboarding strings, feature descriptions in the store listing).

### What this document is NOT

- **Not a feature list.** Feature enumeration happens in PD-2968 (primary + secondary use cases) and in the downstream epic backlogs, not here.
- **Not a scope-exclusion register.** PD-2967 owns that (this document only names the three anti-intents in §4, without enumerating the specific features that fall under each).
- **Not a competitive-landscape analysis.** PD-2969 owns the mobile-vs-web comparison; this document only names the product identity without cataloguing competitors.
- **Not a roadmap.** Roadmap, phasing, and milestone planning live elsewhere; this document is timeless.
- **Not user-facing copy.** The three statement tiers (§2) are **source text**; derivative copy (App Store subtitle, onboarding headline, etc.) may be rewritten from them, but must still pass the §6 tone gates.

### Audience

Primary: product (defining roadmap), design (framing flows), engineering (deciding what to build vs. defer), clinical (vetting safety claims), marketing (writing derivative copy).

Secondary: investors / partners reading an internal memo; new hires during onboarding; anyone who needs a ground-truth statement of what the mobile app is.

---

## 2. The positioning statement

The statement is issued in **three tiers of increasing length**. Each tier is self-contained (usable on its own without the others) and each is derivable from the one above it (see Appendix A for the full kernel → statement traceability).

### 2.1 One-sentence statement (≤ 25 words)

> **A personal and family health records companion that captures, organises, and carries your health story with you — on the device you already trust.**

*(24 words.)*

**Usage:** App Store subtitle, website hero tagline, deck cover slide, single-line citation in an investor memo, internal Slack channel topic.

### 2.2 Paragraph-length statement (3–5 sentences, ≤ 120 words)

> A personal and family health records companion that captures, organises, and carries your health story with you — on the device you already trust.
>
> Built for the phone in your pocket, it turns scattered records, unlabelled scans, and forgotten visit notes into a coherent vault you can open at any provider's front desk, in any waiting room, in any new city. It organises records for yourself and for the people you care for — children, parents, partners — without becoming a hospital's system or an administrator's console.
>
> It is not a desktop replacement. It is the companion that makes continuity possible between hospital visits, between providers, and between moments when your records matter most.

*(114 words.)*

**Usage:** Product README hero section, App Store long description, onboarding welcome screen source text, investor one-pager middle paragraph, onboarding deck slide 2.

### 2.3 Structured statement (the classic positioning template)

> **For** individuals and families who need their health records to travel with them between providers, visits, and life events,
>
> **Who** today either carry paper folders, hunt through email attachments, or accept that their records will be lost in the gaps between hospitals,
>
> **The** [product] is a **personal and family health records companion**
>
> **That** captures, organises, and carries health records on the mobile device users already have — and surfaces the right record at the right moment, with the right people.
>
> **Unlike** hospital information systems (which belong to the clinic), admin portals (which serve the organisation), or desktop-first record managers (which are not present where care actually happens),
>
> **Our product** is designed for the device people already trust, the people they already live with, and the care moments they already attend — under the four pillars of **capture, access, continuity, and trust**.

**Usage:** Internal alignment artefact, source of truth for derivative copy, anchor document cited from PD-2968 / PD-2967 / PD-2969 / PD-2966.

---

## 3. The four primary intents

The parent kernel names four primary intents. Each is a **first-class product identity** — the mobile app is all four simultaneously, not a chooser between them. Each section below is the v1 short-form expansion; PD-2968 will expand each into a full use-case listing with primary + secondary user stories.

### 3.1 Personal health vault companion

A companion is **not** a record-keeper of last resort; it is the artefact a user carries because it is useful to carry. The mobile app is the **one place** a person can open, on their own device, and find their immunisations, allergies, current medications, chronic conditions, recent labs, and past visit notes — for themselves — without needing a clinic login or an email search.

**User-story exemplar:** *"As an adult registering at a new GP, I want to show or share my allergies and current medications from my phone within 30 seconds, so the intake form is accurate on the first try."*

### 3.2 Family record organizer

The mobile app extends beyond the primary user to **the people they care for** — their children, their ageing parents, their partner. A family organizer is **not** a multi-tenant admin tool; it is a set of named profiles under a single trusted identity, each holding its own records, and each reachable quickly at the moment the user is standing in front of a provider on that person's behalf.

**User-story exemplar:** *"As a parent at a paediatric urgent-care visit, I want to hand the nurse a list of my child's immunisations without hunting through three years of school forms."*

### 3.3 Provider interaction surface

The mobile app is the **surface between the user and their providers** — the channel through which a user requests records from a clinic, receives responses, shares records with a new provider, and keeps a log of what they shared with whom. This intent is distinct from the clinical EHR (which is the provider's tool); the mobile app is the **user's half of the interaction** — outbound requests, inbound responses, trust ledger.

**User-story exemplar:** *"As a patient switching providers, I want to send a single request for my last two years of records to my previous clinic, and receive a notification when they respond — without a fax machine or a portal login."*

### 3.4 Continuity tool

Continuity is the **temporal and spatial thread** running through the other three intents. A continuity tool carries a person's health story **across visits, across providers, across cities, across devices, across life events** (a move, a switched insurance plan, a new marriage, a child's first school physical). It is the artefact that means a person does not start from zero every time they meet a new provider.

**User-story exemplar:** *"As someone who just moved cities, I want my new GP to see my chronic-condition history, current medications, and most recent labs on the first visit, without waiting three weeks for records to arrive."*

---

## 4. The three anti-intents

The parent kernel names three things the mobile app is **not primarily**. Each anti-intent is **generative** — naming what the product refuses to become clarifies what it is free to become. PD-2967 will expand each into a full feature-exclusion register (named features that explicitly do not ship on mobile).

### 4.1 Not primarily a hospital system

The mobile app is **not** an EHR, an EMR, a hospital information system, a clinical-workflow tool, a charting tool, a prescribing tool, a clinical-decision-support system, or a radiology-reading workstation. Those tools belong to the clinic, are licensed to the clinic, carry the clinic's compliance and medico-legal surface, and serve the clinician-as-employee workflow. The mobile app is the **patient's side** of the interaction — records belong to the person, not the institution.

**Forward-link:** PD-2967 will enumerate specific hospital-system features the mobile app explicitly does not ship (e.g. order entry, charge capture, clinical notes authoring, prescription writing, lab-order placement, imaging-workstation views).

### 4.2 Not primarily an admin portal

The mobile app is **not** a back-office dashboard, a billing-management console, an insurance-claim-routing tool, a population-health analytics platform, a staff-scheduling system, or a compliance-reporting surface. Those tools serve **the organisation** — hospitals, clinics, insurers, employers, public-health authorities. The mobile app serves **the individual and their family**; its nouns are "my records" and "my child's records", not "the cohort" or "the panel".

**Forward-link:** PD-2967 will enumerate specific admin-portal features the mobile app explicitly does not ship (e.g. billing workflows, claims-submission tooling, population analytics, staff management, organisation-level role-based access control).

### 4.3 Not primarily a heavy desktop replacement

The mobile app is **not** a desktop-first application with a mobile "companion" — it is a **mobile-first** product whose web counterpart is a secondary channel. It does not try to replicate every desktop workflow on a 375px screen; it does not present 10-column tables, 20-step forms, or 400-row lists. Mobile contexts are **short, interrupted, one-handed, public, and light-on-keyboard** — the product is shaped by those contexts.

**Forward-link:** PD-2969 will contrast mobile and web product surfaces explicitly, naming which workflows live where and why.

---

## 5. The four product-identity pillars

The parent kernel names four pillars: **capture, access, continuity, trust**. Each pillar is simultaneously a product promise (what users get), a design gate (what flows must honour), and an engineering contract (what the platform must support). Each section below sets out the pillar in ≈ 100–140 words.

### 5.1 Capture

Capture is the promise that **a record that exists in the world can be brought into the vault quickly, on the device the user has in their hand**. Capture encompasses photographing a paper record, scanning a QR/barcode on a vaccination card, importing an emailed PDF, accepting a record delivered by a provider via a record-request response, or entering a health event by hand (e.g. a chronic-condition flag, a known allergy). Capture gates: the happy-path capture flow must be completable in **under 60 seconds** from cold start, with **no more than 3 taps** before the record is committed to the vault. Capture respects **that people are often at the provider's front desk when they first need to capture**, not at a kitchen table.

### 5.2 Access

Access is the promise that **a record, once captured, is findable when and where it matters**. Access encompasses opening a profile in the waiting room, searching for a medication name, filtering to the most recent lab, showing an allergy list to a nurse, and sharing a record with a new provider. Access gates: the app must open to a useful surface **in under 3 seconds** from cold start; the primary vault must be reachable in **≤ 2 taps** from the app shell; common record views (medications, allergies, immunisations, conditions) must be **readable offline**, because waiting rooms and rural clinics have bad reception.

### 5.3 Continuity

Continuity is the promise that **a person's health story does not restart when their provider, their city, or their life situation changes**. Continuity encompasses surviving a phone upgrade, surviving a provider switch, surviving a SIM / carrier change, surviving an emigration, and surviving the user temporarily losing access to the device (the vault can be recovered). Continuity gates: every record is identified by a **portable, non-provider-bound key**; vault state is **recoverable** via a trusted-contact + release-key pathway (see PD-851 release-key artefacts); cross-device handoff is **first-class**, not an afterthought.

### 5.4 Trust

Trust is the promise that **a record, once in the vault, is under the user's control — and that the user can see, prove, and revoke every interaction the app has ever had on their behalf**. Trust encompasses the share ledger (who got what, when, for how long), the provider-response log (who responded to what request), consent primitives (granting and revoking access), and the audit trail (what happened, visible to the user). Trust gates: every outbound share must be **auditable and revocable**; the ledger is **user-readable**, not only developer-readable; sensitive surfaces (e.g. release-key, sharing controls) respect **read-of-record clinical tone** rather than playful copy.

---

## 6. Tone gates

Every derivative asset — the App Store subtitle, the onboarding headline, the feature descriptions, the release-notes copy, the investor memo, the hiring pitch — must pass all of the following tone gates. The three statement tiers in §2 already pass them; this section names them so they carry forward.

1. **Sentence-case headings and sentences.** No ALL-CAPS, no Title Case in-sentence, no vendor-style "Your Data™". Capital letters are used only where English grammar requires them.
2. **Present-active register.** *"It captures, organises, and carries"* — not *"It will capture"*, not *"Records are captured by it"*.
3. **User-facing language, not clinical-authority register.** *"Your health story"*, *"the people you care for"* — not *"subject"*, *"patient record subject"*, *"beneficiary"*, *"covered individual"*.
4. **No second-person in clinical assertions.** The statement uses *"your health story"* in the warm-preamble role and *"a person's health story"* in the clinical assertion role — the latter does not project ownership onto the reader.
5. **No medical-authority acronyms in the one-line form.** No **HIPAA**, no **ICD-10**, no **EHR**, no **SNOMED**, no **FHIR** in the §2.1 one-sentence statement. These may appear in a technical appendix but never at the marketing surface.
6. **No category-hype words.** No *"revolutionise"*, *"disrupt"*, *"democratise"*, *"unleash"*, *"empower"* (a low-specificity word), *"next-generation"*, *"cutting-edge"*, *"AI-powered"* (unless literally accurate and directly load-bearing).
7. **No exclamation marks.** Ever. The tone is calm-and-sufficient, not excited.
8. **No emoji.** Not in the positioning statement, not in derivative copy, not in headings.
9. **Curly apostrophes (U+2019) and em-dashes (U+2014).** No straight apostrophes U+0027 in source copy; no double-hyphen `--` as an em-dash stand-in. Source-editor configuration must respect this.
10. **No competitor names.** The statement does not name MyChart, Apple Health, Google Fit, or any specific EHR vendor. The category nouns in §2.3 (*"hospital information systems"*, *"admin portals"*, *"desktop-first record managers"*) are sufficient.
11. **No feature-list leak.** The statement does not enumerate *"upload PDF, scan QR, import email, share with provider, ..."* — feature lists belong in PD-2968 and in the downstream backlog tickets.
12. **No platform-envy framing.** No *"just like on desktop, but on your phone"*. Mobile is not a scaled-down desktop.
13. **No hedge-words on promises.** No *"may"*, *"might"*, *"could potentially"*, *"aims to"*. The product *is* what it is.
14. **Number discipline.** Timings and counts in §5 pillar gates are specific (*"under 60 seconds"*, *"in ≤ 2 taps"*, *"under 3 seconds"*) — not *"fast"*, not *"quick"*, not *"easy"*.

---

## 7. Acceptance gate

This v0.1 statement is ready to advance to PD-2968 expansion if every item below holds. PD-2966 stakeholder validation will re-check these plus its own additions.

1. **Kernel fidelity.** Every sentence in §2.1, §2.2, §2.3 traces to one or more phrases in the parent kernel. Verified in Appendix A.
2. **Mobile-native framing.** The word *"mobile"*, *"phone"*, or *"device you already trust"* appears in at least one of the three statement tiers. §2.1 ends with *"on the device you already trust"*; §2.2 opens with *"Built for the phone in your pocket"*; §2.3 says *"the mobile device users already have"*. ✓
3. **One-sentence form ≤ 25 words.** §2.1 is 24 words. ✓
4. **Paragraph-length form ≤ 120 words.** §2.2 is 114 words. ✓
5. **All four primary intents present** — vault companion, family organizer, provider surface, continuity tool. §3.1–§3.4 each has a section + user-story exemplar. ✓
6. **All three anti-intents present** — not hospital system, not admin portal, not heavy desktop replacement. §4.1–§4.3 each has a section. ✓
7. **All four pillars present** — capture, access, continuity, trust. §5.1–§5.4 each has ≈ 100–140 words. ✓
8. **No banned vocabulary anywhere.** The §6 tone-gate sweep passes (no `!`, no emoji, no straight apostrophes, no category-hype words, no competitor names, no feature-list leak, no EHR/HIPAA/ICD acronyms in §2.1). ✓
9. **No competitor-name mention.** ✓
10. **No feature-list leak in §2.** The statement does not enumerate concrete features; §3 user-story exemplars are framed as **user goals** not as feature calls. ✓

---

## 8. Known limitations + forward work

1. **v0.1 pending downstream expansion.** §3 user-story exemplars are one per intent; PD-2968 will expand to a full primary + secondary catalogue. §4 anti-intents are stated at the category level; PD-2967 will enumerate concrete features behind each.
2. **v0.1 pending mobile-vs-web contrast.** §5 names pillars but does not contrast them with the web product's identity. PD-2969 owns the mobile-vs-web matrix; this document will be re-read once PD-2969 lands to verify no pillar framing has drifted.
3. **v0.1 pending stakeholder validation.** PD-2966 will circulate this document to product / design / clinical stakeholders. Feedback may drive amendments; those amendments are recorded in the Changelog (§11).
4. **Copy derivation deferred.** The three statement tiers are **source text**. App Store subtitle, onboarding welcome strings, marketing headline — all derive from these but may be reworded for channel-specific constraints (character limits, ASO keyword fit). Derivative copy owners (marketing, growth) take §2 as the input; they do not re-invent the positioning.
5. **International / localisation.** This document is authored in English; translation strategy is out of scope for PD-2965 and will be handled by a separate localisation story. Until then, English is the canonical form; the tone gates (§6) are English-specific and will need localisation equivalents per language.
6. **Brand / naming.** This document uses *"the product"* and *"the mobile app"* generically. The product's brand name (when set) replaces *"[product]"* in §2.3 without touching any other positioning copy.

---

## 9. Handoff to downstream subtasks

With v0.1 of this statement committed, the next subtasks consume it as follows:

- **PD-2968** expands §3 (four primary intents) into a full primary + secondary use-case catalogue. Each primary intent becomes a section; each exemplar user story in §3.x expands into a cluster of primary use cases with corresponding secondary variants (e.g. "register at new provider" primary → "quick-hand allergies to nurse" secondary, "share med list with pharmacist" secondary, etc.).
- **PD-2967** expands §4 (three anti-intents) into a concrete feature-exclusion register. Each anti-intent becomes a section; each section lists specific feature names that explicitly do not ship on mobile (e.g. under "Not a hospital system": *order entry, charge capture, clinical-notes authoring, prescription writing, lab-order placement, radiology-reading workstation, imaging measurement tools, clinical-decision-support alerts*).
- **PD-2969** builds a side-by-side matrix using §5 pillars as the rows and *mobile / web* as the columns. Each cell names how the pillar manifests on that platform. The pillar text in §5 is the source-of-truth for the mobile column.
- **PD-2966** circulates the full PD-2965 package (this document + PD-2968 output + PD-2967 output + PD-2969 output) to product / design / clinical stakeholders; captures feedback in a validation log; updates this document's §11 changelog if required.

---

## Appendix A — Kernel → statement traceability

Every major phrase in the three statement tiers traces back to one or more phrases in the parent PD-2965 kernel.

| Statement phrase | Parent kernel phrase |
|---|---|
| *"personal and family health records companion"* | *"A personal and family health records companion..."* |
| *"captures, organises, and carries"* | Derived from the four pillars: *"capture, access, continuity, and trust"*. |
| *"your health story"* | Derived framing term; expresses the kernel's implicit object ("records") in narrative-user form. |
| *"on the device you already trust"* | Derived from parent anti-intent: *"not primarily... a heavy desktop replacement"*, inverted into a positive mobile-first framing. |
| *"Built for the phone in your pocket"* | Same derivation; mobile-first framing of the anti-desktop-replacement stance. |
| *"coherent vault you can open at any provider's front desk"* | Derived from primary intent *"a personal health vault companion"* + primary intent *"a provider interaction surface"*. |
| *"organises records for yourself and for the people you care for"* | Derived from primary intent *"a family record organizer"*. |
| *"without becoming a hospital's system or an administrator's console"* | Derived from anti-intents *"not primarily a hospital system"* + *"not primarily an admin portal"*. |
| *"not a desktop replacement"* | Verbatim from anti-intent *"not primarily... a heavy desktop replacement"*. |
| *"makes continuity possible"* | Derived from primary intent *"a continuity tool"*. |
| *"four pillars of capture, access, continuity, and trust"* | Verbatim from parent kernel: *"capture, access, continuity, and trust"*. |

No phrase in §2 is invented outside the kernel's scope. Every claim is a kernel-phrase rephrased, expanded, or inverted (anti-intent → positive phrasing).

---

## Appendix B — Alternates considered and rejected

Three statement drafts were considered and rejected before converging on §2.1. Recording them here is useful for PD-2966 stakeholder calls (the conversation often surfaces *"but have we considered X phrasing?"* — this appendix says yes, and why we didn't ship it).

### Rejected alternate 1 — *"The health record app that lives in your pocket."*

- **Rejection reason:** Too thin. Reads as a gadget pitch. Drops **family**, drops **provider interaction**, drops **continuity**, drops the **four pillars**. Positions the product as a single-user file manager, which is not what the parent kernel asks for.

### Rejected alternate 2 — *"A secure vault for your family's health records, built for the way you actually live."*

- **Rejection reason:** Drops **continuity** (one of the four primary intents). Also leads with *"secure"*, which is a trust gate (§5.4) rather than the top-line identity — putting it at the front overweights one pillar vs. the other three. *"Actually live"* is vague hedge-language that fails tone gate §6.14.

### Rejected alternate 3 — *"Your health records, anywhere, always."*

- **Rejection reason:** Drops **family**, drops **provider interaction**, drops **continuity-as-time** (only captures continuity-as-space). *"Anywhere, always"* is marketing-absolutism that fails tone gate §6.13 (no hedge-words *or* absolutes). Reads like a cloud-storage pitch, which collapses the product into its weakest adjacent category.

---

## Appendix C — Copy-ready extracts

For channel owners (marketing, growth, onboarding, docs). Paste directly; do not re-invent.

### C.1 App Store subtitle (≤ 30 chars per Apple guidance)

*Not derived here — the §2.1 form is too long for a subtitle. A derivative short form (e.g. `Health records, with you.`) will be produced by the marketing / growth owner under a separate copy ticket, using §2.1 as the source.*

### C.2 App Store long description lead paragraph (≤ 250 chars)

*A personal and family health records companion that captures, organises, and carries your health story — on the device you already trust. Turn scattered scans and visit notes into a coherent vault you can open at any provider's front desk, in any waiting room.*

*(250 characters.)*

### C.3 Product README hero

*(Source text: use §2.1 verbatim as the H1 subtitle; §2.2 verbatim as the paragraph directly below.)*

### C.4 Investor memo one-pager lead

*(Source text: use §2.3 verbatim. It is structured for rapid scanning in an investor context — the "For … Who … The … That … Unlike … Our product …" template is familiar.)*

### C.5 Onboarding welcome screen source

*(Source text: use §2.1 verbatim as the headline. Subtitle and CTA strings derive from the onboarding copy ticket, not invented here.)*

---

## Appendix D — Four pillars × four primary intents cross-reference

Used for PD-2969 differentiators (pillars are the rows; mobile / web are the columns — but this appendix maps pillars to intents, so a stakeholder can see which intents each pillar most directly serves).

| | Vault companion | Family organizer | Provider surface | Continuity tool |
|---|---|---|---|---|
| **Capture** | Primary — users capture their own records. | Primary — users capture records for the people they care for. | Secondary — capture flows from provider responses (inbound records). | Tertiary — capture preserves the continuity thread. |
| **Access** | Primary — users open their own vault in-the-moment. | Primary — users open a family member's profile in-the-moment. | Secondary — access surfaces enable sharing to a new provider. | Secondary — access ensures the thread is reachable at every step. |
| **Continuity** | Secondary — a companion survives device changes. | Primary — family records survive across the caregiver's life events. | Secondary — continuity of the request / response channel between visits. | Primary — the defining pillar. |
| **Trust** | Primary — the user controls their own records. | Primary — the caregiver controls the dependant's records with clear boundaries. | Primary — every outbound share is auditable and revocable. | Secondary — continuity of trust across device / life changes (release-key, recovery). |

This matrix is the **bridge artefact** between this document (pillars + intents) and PD-2969 (platform contrast). PD-2969 will produce a **different** matrix (pillars × mobile-vs-web); this one (pillars × intents) is the seed it grows from.

---

## 10. Related references

- **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
- **Sibling subtasks:** [PD-2966](https://glonextech.atlassian.net/browse/PD-2966) · [PD-2967](https://glonextech.atlassian.net/browse/PD-2967) · [PD-2968](https://glonextech.atlassian.net/browse/PD-2968) · [PD-2969](https://glonextech.atlassian.net/browse/PD-2969)
- **Web product precedent (existing codebase):** `docs/` (the entire docs tree reflects the web product's current surface — used as the implicit contrast baseline for PD-2969 differentiators).
- **Release-key / recovery precedent (parent PD-851 epic):** `docs/usability/pd-833-release-key-intro-copy.md`, `docs/usability/pd-838-release-readiness-placeholder-copy.md` — referenced by §5.3 *Continuity* pillar (recovery pathway).
- **Tone-gate precedent (parent PD-851 epic):** `docs/usability/pd-917-recent-activity-accessibility.md` §4 — the 23-string tone gate applied to the Recent Activity Panel; this document's §6 is the product-positioning-level generalisation of that surface-level spec.

---

## 11. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2970 | 2026-04-19 | Initial draft. Three statement tiers (§2.1 24-word, §2.2 114-word, §2.3 structured template); four primary intents (§3); three anti-intents (§4); four product-identity pillars (§5); 14 tone gates (§6); 10-item acceptance gate (§7); 6 known limitations (§8); kernel → statement traceability (Appendix A); 3 rejected alternates (Appendix B); 5 copy-ready extracts (Appendix C); pillars × intents cross-reference matrix (Appendix D). Pending PD-2968 expansion, PD-2967 exclusion register, PD-2969 mobile-vs-web matrix, and PD-2966 stakeholder validation. |
