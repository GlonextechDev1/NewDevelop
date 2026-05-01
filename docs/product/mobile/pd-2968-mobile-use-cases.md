# PD-2968 — Mobile Use-Case Catalogue (Primary + Secondary)

> **Parent story:** [PD-2965 — Task 1.1 — Write the Mobile Product Positioning](https://glonextech.atlassian.net/browse/PD-2965)
> **Subtask:** [PD-2968 — List Primary and Secondary Use Cases for Mobile App](https://glonextech.atlassian.net/browse/PD-2968)
> **Sibling subtasks under PD-2965:**
>
> - [PD-2970 — Draft Mobile Product Positioning Statement](https://glonextech.atlassian.net/browse/PD-2970) (**shipped v0.1** — anchor document, see [`docs/product/mobile/pd-2970-mobile-positioning-statement.md`](./pd-2970-mobile-positioning-statement.md)).
> - [PD-2967 — Identify Features Not Included in Mobile Scope](https://glonextech.atlassian.net/browse/PD-2967) — the paired negative-space artefact; this document hands off §8 *"Non–use cases"* pointers into its scope-exclusion register (see forward-link [`docs/product/mobile/pd-2967-mobile-scope-exclusions.md`](./pd-2967-mobile-scope-exclusions.md), pending).
> - [PD-2969 — Define Key Differentiators Between Mobile and Web Products](https://glonextech.atlassian.net/browse/PD-2969) — consumes this document’s *Mobile signal* column (per use case) and §7 *Mobile-first context map* directly into its pillars × platforms matrix (see forward-link [`docs/product/mobile/pd-2969-mobile-vs-web-differentiators.md`](./pd-2969-mobile-vs-web-differentiators.md), pending).
> - [PD-2966 — Validate Product Positioning with Stakeholders](https://glonextech.atlassian.net/browse/PD-2966) — circulates this document together with PD-2970 / PD-2967 / PD-2969 for stakeholder sign-off; Appendix D *Open questions* seeds the agenda (see forward-link [`docs/product/mobile/pd-2966-mobile-positioning-validation.md`](./pd-2966-mobile-positioning-validation.md), pending).
>
> **Parent AC (verbatim):** *"mobile product identity is clearly differentiated from web."*
>
> **Parent kernel (verbatim from PD-2965 story description):**
> *"A personal and family health records companion for capture, access, continuity, and trust."*
>
> The app is **primarily** a personal health vault companion, a family record organizer, a provider interaction surface, and a continuity tool.
> The app is **not primarily** a hospital system, an admin portal, or a heavy desktop replacement.
>
> **Source of truth for identity framing:** PD-2970 §3 names the four primary intents; PD-2970 §5 names the four product-identity pillars (capture, access, continuity, trust); PD-2970 Appendix D maps pillars × intents. This document expands PD-2970 §3 into a full primary + secondary use-case catalogue — it is the first of the three **expand** artefacts in the PD-2965 *distill → expand → contrast → validate* workflow (PD-2970 §1).
>
> **Artefact under authorship:** this document. No code is touched; no configuration is changed; no feature is shipped. The output is **stakeholder-grade source text** that engineering, product, design, and clinical can cite when framing flows, writing specs, crafting acceptance criteria, or challenging scope.

---

## 1. Purpose

### 1.1 What this document is

A **catalogue of use cases** — one hierarchical listing of the concrete, named scenarios that the mobile app must support. The catalogue has three levels:

- **Clusters.** Four top-level clusters, one per primary intent from PD-2970 §3 (Vault companion, Family organizer, Provider interaction surface, Continuity tool).
- **Primary use cases** (IDs prefixed *-P1, -P2, …). The use cases that define the app’s reason-to-exist inside that cluster — the ones a stakeholder should be able to name without prompting as *"what the app is for"*.
- **Secondary use cases** (IDs prefixed *-S1, -S2, …). The surrounding scenarios that the app should support well enough that users can complete them on mobile, but that do not define the app’s identity. Secondary does not mean *"low priority"* — it means *"derivative of the primary intent"*. PD-2965’s AC is met by the primary use cases; the secondary use cases extend the surface.

Every use case uses the same schema (§2.3) so the catalogue is machine-scannable and easy to cross-reference.

### 1.2 What this document is NOT

- **Not a feature list.** Features are the implementation shape that satisfies a use case. This catalogue names the scenarios the user is in; it does not prescribe the UI components, data models, or API shapes that will satisfy them. Feature enumeration happens in downstream backlog stories, not here.
- **Not a scope-exclusion register.** This document names what the app **does**; PD-2967 names what it **does not**. §8 *Non–use cases* here is a set of pointers into PD-2967, not a register in itself.
- **Not a mobile-vs-web contrast matrix.** Every use case in this catalogue carries a *Mobile signal* row that answers *"why is this a mobile use case specifically?"*, but the full platform-by-platform contrast is PD-2969’s job; this document supplies the raw material.
- **Not a priority-ranked product roadmap.** The catalogue is timeless — it does not say *"ship VC-P1 first, then VC-P2"*. Roadmap / phasing / milestone planning live elsewhere.
- **Not a persona / JTBD document.** The actors named in each use case (e.g. *"a parent at a paediatric urgent-care visit"*) are illustrative, not personas. A formal persona pack is a separate artefact if stakeholders want one.

### 1.3 Workflow position

Per PD-2970 §1, PD-2965 runs a four-step workflow:

1. **Distill** (PD-2970, shipped). The positioning statement and identity scaffolding.
2. **Expand** (PD-2968 = *this doc*, PD-2967, PD-2969). Three complementary expansion artefacts: use cases (affirmative surface), scope exclusions (negative space), mobile-vs-web contrast (platform contrast).
3. **Contrast** — folded into step 2 above; PD-2969 is the contrast step.
4. **Validate** (PD-2966). Stakeholder circulation + feedback + amendment.

This document is the **affirmative surface** expansion — it says what the mobile app is **for**, in the users’ own moments.

### 1.4 Audience

Primary: product managers framing scope for individual backlog tickets; design leads shaping flows; engineering leads making trade-offs between surfaces; clinical advisors verifying the use cases are medically reasonable.

Secondary: new hires onboarding; investors / partners reading a capability brief; stakeholder reviewers in the PD-2966 validation round.

---

## 2. Use-case taxonomy

### 2.1 The four clusters (one per primary intent)

| Cluster | ID prefix | Source (PD-2970) | One-line framing |
|---|---|---|---|
| Vault companion | **VC** | §3.1 | The user’s own health records, on the user’s own device, usable at any moment. |
| Family organizer | **FO** | §3.2 | The user’s dependants’ health records, held under the user’s trusted identity, reachable at any caregiving moment. |
| Provider interaction surface | **PI** | §3.3 | The channel through which the user requests, receives, shares, and logs records with providers — the user’s half of the exchange. |
| Continuity tool | **CO** | §3.4 | The thread that carries the user’s health story across visits, providers, cities, devices, and life events. |

### 2.2 Primary vs. secondary — the distinction

A use case is **primary** if it meets **both** tests:

1. It is nameable without prompting by a stakeholder as *"something the app is for"*.
2. Removing support for it would collapse the relevant cluster (e.g. removing *"open my vault at a provider’s front desk"* collapses the Vault companion cluster).

A use case is **secondary** if it meets **both** tests:

1. It is a derivative, companion, or extension of a primary use case in the same cluster.
2. Removing support for it would be a regression, but the cluster would still make sense.

§2.3 is the shared schema; §3–§6 are the cluster-by-cluster catalogues.

### 2.3 Use-case schema (every entry uses this shape)

Every primary and secondary use case uses the same 9-field schema:

- **ID.** Cluster prefix + P/S + running index (e.g. `VC-P1`, `FO-S2`).
- **Name.** A noun phrase naming the scenario, readable as a table-of-contents entry.
- **Actor.** The specific user profile in this scenario. Uses nouns like *"adult user"*, *"parent caregiver"*, *"partner caregiver"*, *"adult-child caregiver"*, *"new-city user"*. Not a formal persona.
- **Trigger.** The real-world event that begins the scenario (e.g. *"front-desk nurse hands the user an intake clipboard"*). This is the moment the app must be ready.
- **Context (when / where).** Specific physical / situational context — waiting room, ER intake desk, specialist’s office, school pick-up line, home at night, airport queue. Shapes the mobile signal (§2.3 next field).
- **User goal.** What the user wants to achieve from this session, in one sentence, user-voice. Parallel to the user-story exemplar in PD-2970 §3.
- **Mobile signal.** Why this scenario specifically demands the mobile device — short, interrupted, one-handed, public, low-light, low-keyboard. (This is the column PD-2969 pulls from to build its mobile-vs-web matrix.)
- **Canonical session.** A 30–90-second scenario sketch — what the user does tap-by-tap, in plain language. Not a spec; an illustrative sequence.
- **Supporting surfaces.** Existing product surfaces (already shipped in the web product under PD-851) that correspond to or support this use case — used as the orientation bridge between this catalogue and the codebase. *"Pending"* where no surface yet exists.
- **Pillars served.** Which PD-2970 §5 pillars (capture / access / continuity / trust) this use case most directly serves, with a short *primary / secondary / tertiary* weight.

---

## 3. Cluster VC — Vault companion

**Intent source:** PD-2970 §3.1. *"A companion is not a record-keeper of last resort; it is the artefact a user carries because it is useful to carry. The mobile app is the one place a person can open, on their own device, and find their immunisations, allergies, current medications, chronic conditions, recent labs, and past visit notes — for themselves — without needing a clinic login or an email search."*

This cluster covers the app’s role for the **primary user as the subject of their own records**. The user is both the actor and the record-subject.

### VC-P1 — Show allergies and current medications at a new-provider intake

- **ID.** `VC-P1`
- **Name.** Hand a new provider my allergy list and current medications, from my phone, at the front desk.
- **Actor.** Adult user registering as a new patient at a primary-care or specialist clinic they have not visited before.
- **Trigger.** Front-desk staff asks the user to complete an intake form that includes *"current medications"* and *"known allergies"*, or a nurse in the exam room asks the question verbally.
- **Context.** Clinic front desk or exam room. Standing or seated at a narrow counter. One hand may be holding a bag, a coat, or a child. Under mild time pressure (staff waiting). Poor connectivity is likely (clinic interiors; clinic Wi-Fi is often staff-only).
- **User goal.** *"I want to read off or show my allergies and current medications from my phone within 30 seconds, so the intake form is accurate on the first try and nobody asks me to spell a drug name from memory."*
- **Mobile signal.** The user is not at a desk. The moment happens **where the provider is**, not where the user has access to a desktop. The allergy list and medications must be readable one-handed, offline, and in under 3 seconds of cold-start (PD-2970 §5.2 access gate).
- **Canonical session.** User pulls phone out of a pocket → opens the app → taps a prominent *"My health"* or profile tile → reads the allergy list aloud to the nurse while the nurse types, or hands the phone across the counter for the nurse to read directly. Total: 20–45 seconds.
- **Supporting surfaces.** Profile detail page → Personal info section (shipped in PD-2882-class); Profile detail page → Health basics section (shipped under PD-706-class — allergies + chronic conditions + current medications).
- **Pillars served.** **Access** (primary) — the record is readable in the moment. **Trust** (primary) — the user presents a first-party record, not an unverified recollection. **Capture** (tertiary). **Continuity** (tertiary).

### VC-P2 — Open a recent lab or visit note in the waiting room

- **ID.** `VC-P2`
- **Name.** Open my most recent lab results or visit note in a waiting room, before my follow-up appointment.
- **Actor.** Adult user waiting for a follow-up visit with a specialist or a GP.
- **Trigger.** The user is called to check in, or is seated in a waiting room, and wants to refresh on what was discussed or tested at the most recent visit before the new consultation starts.
- **Context.** Waiting room. Seated. Phone in hand. Time between 3 and 25 minutes. Noisy and distracting. Connectivity variable.
- **User goal.** *"I want to reread my most recent blood-test result or the notes from my last visit in this clinic’s thread, so I walk into the consultation with the right context and I can ask better questions."*
- **Mobile signal.** The moment is in the waiting room, not at the user’s desk. The record must be reachable in ≤ 2 taps from the app shell (PD-2970 §5.2 access gate) and readable offline.
- **Canonical session.** Open app → profile detail page for self → Recent activity panel (shipped under PD-915) → tap the "Uploads" stream or the most recent visit-note tile → read the PDF / text view. Total: 20–60 seconds.
- **Supporting surfaces.** Profile detail page → Recent activity panel (PD-915-shipped); Profile detail page → Health basics section (PD-706-class); eventual per-visit detail page (pending).
- **Pillars served.** **Access** (primary). **Continuity** (primary — bridging visit-to-visit context). **Capture** (secondary — the record being read was captured earlier). **Trust** (tertiary).

### VC-S1 — Capture a paper record handed to me at checkout

- **ID.** `VC-S1`
- **Name.** Photograph a paper record a clinic hands me at checkout, so it joins my vault before I lose it.
- **Actor.** Adult user leaving an appointment with a printed visit summary, a discharge instructions sheet, a prescription, or a referral letter.
- **Trigger.** The clinic hands the user a physical piece of paper as they leave; the user knows from prior experience that paper is easy to lose between the clinic and home.
- **Context.** Clinic exit; parking lot; public transport stop. Standing or walking. One hand; bag open. Good connectivity typically once out of the building.
- **User goal.** *"I want to capture this paper into my vault in the next 60 seconds, not tomorrow, because tomorrow I will have lost it."*
- **Mobile signal.** The capture opportunity is at the moment of receipt — the camera on the device is the native capture channel; no desktop scanner is reachable in time.
- **Canonical session.** Open app → tap a prominent *"Upload"* or Quick Action Strip *"Upload document"* action (PD-911-shipped) → camera opens → user takes one or more photos of the paper → reviews → names or classifies → commits. Total: 30–90 seconds (PD-2970 §5.1 capture gate).
- **Supporting surfaces.** Quick Action Strip → "Upload document" (PD-911-shipped); future in-app document capture flow (pending).
- **Pillars served.** **Capture** (primary). **Continuity** (secondary — the record joins the thread). **Access** (tertiary — will be retrieved later). **Trust** (tertiary).

### VC-S2 — Pull up vaccination history for a travel or school form

- **ID.** `VC-S2`
- **Name.** Pull up my own vaccination history for a travel visa, a school form, or a workplace health form.
- **Actor.** Adult user filling in a form that requires a statement or scan of immunisation records.
- **Trigger.** A form asks *"list all vaccinations received in the last 10 years"* or *"attach a copy of your immunisation record"*.
- **Context.** At home, at an office desk, or queuing at a consulate / school administration window. Variable time pressure.
- **User goal.** *"I want to read or share my immunisation list without digging through an old email chain or requesting a new copy from a clinic I no longer visit."*
- **Mobile signal.** Variable — the mobile app is especially strong when the form is presented at a counter or embassy window, less unique when the user is at home with a laptop. The use case is still mobile-first because the records live on the device and the share flow is optimised for it.
- **Canonical session.** Open app → profile detail → Health basics (immunisations subsection) → either copy the list into the form or tap *"Share"* to send a read-only snapshot to a provided email / portal. Total: 1–3 minutes.
- **Supporting surfaces.** Profile detail → Health basics section (PD-706-class, subsection: immunisations); eventual share flow (pending, partly scaffolded by PD-911 Quick Action Strip *"Share records"*).
- **Pillars served.** **Access** (primary). **Trust** (primary — the user controls what is shared). **Capture** (tertiary). **Continuity** (secondary).

### VC-S3 — Quickly check *"am I due for X?"*

- **ID.** `VC-S3`
- **Name.** Quickly check whether I am due for a recurring check, shot, or screening.
- **Actor.** Adult user with at least one recurring health item (e.g. annual flu shot, biennial dental cleaning, quarterly chronic-condition review).
- **Trigger.** A pharmacy advertises flu shots; a friend mentions their cervical screening; a reminder nudges the user; seasonal context prompts the question.
- **Context.** In-home (evening, couch); outside a pharmacy; riding public transport. Low urgency, high opportunistic-use value.
- **User goal.** *"I want to see when I last got my flu shot / dental cleaning / eye exam, in 10 seconds, so I can decide whether to walk into this pharmacy right now."*
- **Mobile signal.** Strongly mobile — this is an opportunistic, out-of-home, in-the-moment question. The user is not near a desktop and has 10 seconds, not 10 minutes.
- **Canonical session.** Open app → profile detail → Health basics (immunisations or recent visits) → scroll to the recurring item → read the *last-done* date. Total: 5–15 seconds.
- **Supporting surfaces.** Profile detail → Health basics section (PD-706-class); Recent activity panel (PD-915-shipped, *"Uploads"* or future *"Visits"* stream).
- **Pillars served.** **Access** (primary). **Continuity** (primary — the question is inherently temporal). **Capture** (tertiary). **Trust** (tertiary).

---

## 4. Cluster FO — Family organizer

**Intent source:** PD-2970 §3.2. *"The mobile app extends beyond the primary user to the people they care for — their children, their ageing parents, their partner. A family organizer is not a multi-tenant admin tool; it is a set of named profiles under a single trusted identity, each holding its own records, and each reachable quickly at the moment the user is standing in front of a provider on that person’s behalf."*

This cluster covers the app’s role for the **primary user as caregiver** — acting on behalf of a dependant (child, parent, partner) whose records live under the user’s trusted identity.

### FO-P1 — Show a child’s immunisation record at a paediatric visit

- **ID.** `FO-P1`
- **Name.** Hand a nurse my child’s immunisations at a paediatric visit, on the phone I already have in my hand.
- **Actor.** Parent caregiver at a paediatric well-child visit, urgent-care visit, or school-physical appointment.
- **Trigger.** A nurse asks *"what immunisations has X had?"* or a school form asks for a complete record.
- **Context.** Paediatric exam room. Parent is often also holding a child, a diaper bag, a snack, a sibling. One-handed operation likely. Under mild time pressure.
- **User goal.** *"I want to show my child’s complete, up-to-date immunisation list to the nurse without hunting through three years of school forms or calling the previous paediatrician."*
- **Mobile signal.** The moment is at the clinic. Paper school forms are often left at home, in a filing cabinet, or lost. The phone is the one artefact the parent has. One-handed operation is essential — the parent has a child in the other arm.
- **Canonical session.** Open app → family vault list (shipped under PD-864-class) → tap the child’s profile → profile detail → Health basics → Immunisations subsection → hand the phone across the counter. Total: 20–45 seconds.
- **Supporting surfaces.** Family vault index page (PD-864-class); Profile detail page scoped to a dependant (PD-864-shipped, same shell as adult profile detail).
- **Pillars served.** **Access** (primary). **Trust** (primary — first-party record, not a retyped fragment). **Capture** (tertiary). **Continuity** (secondary).

### FO-P2 — Surface an ageing parent’s medications and allergies in an ER

- **ID.** `FO-P2`
- **Name.** Show an ER triage nurse my parent’s medications and allergies when my parent cannot answer the question themselves.
- **Actor.** Adult-child caregiver arriving at a hospital emergency department with an older parent.
- **Trigger.** Triage nurse asks *"what is she on?"* and the parent is confused, in pain, or non-verbal.
- **Context.** ER triage. Extreme time pressure and high stakes. Loud, bright, crowded. The adult-child is stressed. One-handed.
- **User goal.** *"I want the ER team to know my mother’s medications, doses, and allergies inside the first minute of triage, because she cannot tell them and because drug interactions in an ER are a real risk."*
- **Mobile signal.** This is a mobile emergency. The caregiver did not plan to be in the ER; they did not bring a printout. The device in the pocket is the only available source.
- **Canonical session.** Open app → family vault → tap parent’s profile → profile detail → Health basics (medications + allergies) → hand the phone to the triage nurse, or read aloud. Total: 20–40 seconds.
- **Supporting surfaces.** Family vault (PD-864-class); Profile detail → Health basics (PD-706-class scoped to dependant).
- **Pillars served.** **Access** (primary). **Trust** (primary — potentially life-safety-relevant accuracy). **Continuity** (primary — the parent’s condition history is longitudinal). **Capture** (tertiary).

### FO-S1 — Add a new child to the family vault at birth / adoption / blending

- **ID.** `FO-S1`
- **Name.** Add a new child to the family vault when the family composition changes.
- **Actor.** Parent caregiver immediately after a birth, an adoption finalisation, a step-family formation, or a foster placement.
- **Trigger.** A new dependant enters the caregiver’s responsibility; the caregiver wants a vault slot to exist before the first paediatric visit.
- **Context.** At home; hospital post-partum ward; legal office; variable urgency.
- **User goal.** *"I want to create a new profile for this child in my family vault, with name, date of birth, and an initial immunisation entry (hospital-administered vitamin K, hepatitis B, etc.), so the profile is ready for the first paediatric visit."*
- **Mobile signal.** The birth / adoption moment is often in a hospital room, not at a desk. The app-on-phone lets the caregiver seed the profile at the moment of arrival, without waiting until home.
- **Canonical session.** Open app → family vault → tap *"Create profile"* (PD-864-class wizard) → walk through the 5-step wizard → the new profile appears in the vault list. Total: 3–8 minutes (wizard has multiple steps).
- **Supporting surfaces.** Family vault index → *"Create profile"* CTA; Create profile wizard (existing `CreateProfileWizard.tsx`).
- **Pillars served.** **Capture** (primary — the profile itself is the first captured artefact). **Continuity** (primary — the profile must survive the first visit and every visit after). **Trust** (secondary). **Access** (secondary).

### FO-S2 — Hand a single dependant’s profile to a temporary caregiver

- **ID.** `FO-S2`
- **Name.** Share one dependant’s profile read-only with a grandparent, babysitter, or school nurse for a defined window.
- **Actor.** Parent caregiver preparing for a short-term absence (weekend away, after-school care, a school-trip medical form).
- **Trigger.** A trusted adult will be responsible for the child briefly; the parent wants that adult to have read-only access to the child’s health basics for the window of responsibility.
- **Context.** At home, before handoff. Planning mode (not urgent).
- **User goal.** *"I want to give my mother, or my child’s teacher, a read-only link to my child’s allergies and medications for 48 hours, without giving them my whole app account."*
- **Mobile signal.** Moderate — this is not exclusive to mobile, but the share flow is optimised for mobile (tap → share sheet → QR or link). The caregiver starts the share on their phone because the caregiver is on the go.
- **Canonical session.** Open app → family vault → child’s profile → Quick Action Strip *"Share records"* (PD-911-shipped) → pick a duration → pick the scope (e.g. allergies + meds only) → generate link / QR → hand over. Total: 1–3 minutes.
- **Supporting surfaces.** Quick Action Strip *"Share records"* action (PD-911-shipped); eventual share-management screen (pending).
- **Pillars served.** **Trust** (primary — auditable + revocable share). **Access** (secondary — the receiving party gets access). **Continuity** (secondary). **Capture** (tertiary).

### FO-S3 — Capture records for an ageing parent while handling their appointment

- **ID.** `FO-S3`
- **Name.** Photograph a paper record a geriatric clinic hands me during my parent’s appointment, into my parent’s profile, not mine.
- **Actor.** Adult-child caregiver attending a parent’s geriatric or specialist appointment.
- **Trigger.** The clinic hands over a printed test result, a referral, a medication change note.
- **Context.** Clinic exit; hospital hallway; car park. One hand; parent mobility-limited.
- **User goal.** *"I want to capture this paper into my mother’s profile — not my own — before we lose it, and I want to be sure it is filed under her vault, not mine."*
- **Mobile signal.** Same as VC-S1 (capture-at-receipt) but with an added **profile-scoping** challenge: the capture flow must make it obvious which profile the record attaches to, because mis-filing an ageing parent’s lab under the caregiver’s own profile is a real regression risk.
- **Canonical session.** Open app → family vault → parent’s profile → *"Upload document"* (from the parent’s profile context, not from the app root) → camera → photo → commit. Total: 30–90 seconds.
- **Supporting surfaces.** Profile detail → Quick Action Strip *"Upload document"* scoped to the current profile (PD-911-shipped URL builder carries `profileId`); future capture UI (pending).
- **Pillars served.** **Capture** (primary). **Trust** (primary — correct-profile routing is a trust concern). **Continuity** (secondary). **Access** (tertiary).

---

## 5. Cluster PI — Provider interaction surface

**Intent source:** PD-2970 §3.3. *"The mobile app is the surface between the user and their providers — the channel through which a user requests records from a clinic, receives responses, shares records with a new provider, and keeps a log of what they shared with whom. This intent is distinct from the clinical EHR (which is the provider’s tool); the mobile app is the user’s half of the interaction — outbound requests, inbound responses, trust ledger."*

This cluster covers the app’s role as the **user’s half of the patient-provider record exchange** — not the clinic’s side.

### PI-P1 — Send a record request to a previous provider

- **ID.** `PI-P1`
- **Name.** Send a single record request to a previous provider’s records office, from my phone, in under three minutes.
- **Actor.** Adult user who has moved, switched providers, or realised they need records from a clinic they do not currently attend.
- **Trigger.** A new provider asks for a record that the user does not hold; the user remembers which clinic has it but does not want to phone or fax.
- **Context.** Often **between** appointments — in the car after leaving the new clinic, on public transport on the way home, at a café between errands. Not at a desk.
- **User goal.** *"I want to send a formal request to my previous clinic for the last two years of records, and I want a clean log of the request so I can follow up if they do not respond."*
- **Mobile signal.** This is a between-moments task — users put off record requests when they require a desktop, a fax, or a phone call during business hours. Mobile-first makes the request completable in the gap between the new appointment and home.
- **Canonical session.** Open app → Quick Action Strip *"Request provider records"* (PD-911-shipped) → choose or type the provider → choose the scope and date range → submit → receive a confirmation entry in the requests log. Total: 2–4 minutes.
- **Supporting surfaces.** Quick Action Strip *"Request provider records"* (PD-911-shipped); Recent activity panel *"Requests"* stream (PD-915-shipped, forward-links to `/requests`); destination `/requests` page (pending filter support per PD-916 §9 limitation #3).
- **Pillars served.** **Trust** (primary — the ledger of what was asked, when, to whom). **Continuity** (primary — bridging the old-provider / new-provider gap). **Capture** (secondary — responses will become inbound captures). **Access** (secondary).

### PI-P2 — Receive, review, and file a provider’s response to a record request

- **ID.** `PI-P2`
- **Name.** Receive a provider’s response to a record request, review it, and let the app file it under the right profile.
- **Actor.** The same user who sent a PI-P1 request, days to weeks later.
- **Trigger.** The app notifies the user that a provider has responded; or the user returns to the app and checks the Requests stream out of habit.
- **Context.** Anywhere — lunch break, commuting, at home in the evening. Not time-sensitive in the minute-scale but sensitive in the day-scale (users lose track of pending responses).
- **User goal.** *"I want to know when a response has come in, open it on my phone, and be confident it lands under the right profile with the right date stamp — without me needing to rename files or manually re-upload."*
- **Mobile signal.** Notifications land on the device. The reply-review moment fits a waiting-room / commute / evening-couch gap, not a desk session.
- **Canonical session.** Notification arrives → tap → app opens to the Requests stream → tap the responding entry → review the attached documents → confirm filing. Total: 1–3 minutes.
- **Supporting surfaces.** Recent activity panel *"Provider responses"* stream (PD-915-shipped, `filter=responses` query); destination `/requests` page (pending filter support); future notification channel (pending).
- **Pillars served.** **Capture** (primary — the inbound records enter the vault). **Trust** (primary — the log records who responded with what). **Access** (secondary). **Continuity** (secondary).

### PI-P3 — Share a targeted record bundle with a new provider

- **ID.** `PI-P3`
- **Name.** Share a targeted bundle of records (e.g. last year’s labs + current medications + problem list) with a new provider.
- **Actor.** Adult user who has just started with a new GP or specialist and wants the new provider to have the relevant subset of their history.
- **Trigger.** The new clinic hands the user a portal invite or an email address for records submission; alternatively, the user proactively shares at the start of the visit.
- **Context.** At the clinic front desk, in the waiting room, or from home the night before.
- **User goal.** *"I want the new provider to have exactly the slice of my records that is relevant to this visit — not my whole 10-year history, not nothing — and I want a log that shows what I shared, with whom, and until when."*
- **Mobile signal.** The share moment is often at the clinic, not at home. The user wants the share primitive to be one-tap, with a clear scope and expiry.
- **Canonical session.** Open app → Quick Action Strip *"Share records"* (PD-911-shipped, `mode=records`) → pick scope (labs, meds, allergies) → pick recipient (email, portal link, QR for in-person scan) → pick expiry → send → receive ledger entry. Total: 2–5 minutes.
- **Supporting surfaces.** Quick Action Strip *"Share records"* (PD-911-shipped); Recent activity *"Shares"* stream (PD-915-shipped); destination `/shares` page (pending); future share-scope selector (pending).
- **Pillars served.** **Trust** (primary — auditable + revocable). **Access** (primary — the recipient can now access). **Continuity** (secondary). **Capture** (tertiary).

### PI-S1 — Review the ledger of what I have shared and with whom

- **ID.** `PI-S1`
- **Name.** Review the ledger of records shared out, filter by who received them, revoke a past share.
- **Actor.** Adult user auditing their share history — typically prompted by a privacy concern, an expired-clinic relationship, or curiosity.
- **Trigger.** The user wonders *"who still has access to my labs?"*, or a friend asks a similar question.
- **Context.** At home (evening review session); on public transport; during a dentist’s wait. Low urgency, moderate privacy load.
- **User goal.** *"I want to see everyone I have ever shared records with, what I shared, when it expires, and revoke any share I do not still want active."*
- **Mobile signal.** Moderate — this scenario also works on web. The mobile signal is that it is most often triggered by a reminder or an impulse, which happens on the phone.
- **Canonical session.** Open app → Recent activity *"Shares"* stream → tap through to the full shares list → filter by recipient → tap a share → revoke. Total: 2–4 minutes.
- **Supporting surfaces.** Recent activity *"Shares"* stream (PD-915-shipped); destination `/shares` page (pending; partial contract at query-string layer).
- **Pillars served.** **Trust** (primary). **Access** (secondary). **Continuity** (secondary). **Capture** (tertiary).

### PI-S2 — Capture a provider-sent message or summary that arrived via email

- **ID.** `PI-S2`
- **Name.** Forward or import a provider-sent message or summary (e.g. an emailed visit summary, a referral letter PDF) into the vault.
- **Actor.** Adult user who receives a provider communication on a channel **outside** the app — their email, their phone as SMS / WhatsApp, a paper printout.
- **Trigger.** The user sees the inbound provider artefact and wants to keep it in a more durable, searchable place than email.
- **Context.** At home at the laptop, on the commute, anywhere email is checked.
- **User goal.** *"I want to import this emailed PDF into my vault without retyping anything or losing it in my inbox."*
- **Mobile signal.** Moderate — works on web too. Mobile signal: the share-sheet import flow on iOS / Android is the fastest path (*"Share → NexusApp"*).
- **Canonical session.** In email app → tap attachment → Share sheet → NexusApp → pick profile → pick classification → commit. Total: 45–90 seconds.
- **Supporting surfaces.** Future share-sheet import integration (pending); Quick Action Strip *"Upload document"* (PD-911-shipped, alternative path for paper / photo).
- **Pillars served.** **Capture** (primary). **Continuity** (secondary). **Access** (tertiary). **Trust** (tertiary).

---

## 6. Cluster CO — Continuity tool

**Intent source:** PD-2970 §3.4. *"Continuity is the temporal and spatial thread running through the other three intents. A continuity tool carries a person’s health story across visits, across providers, across cities, across devices, across life events."*

This cluster covers the app’s role as the **thread** — the scenarios where the specific moment is less important than the fact that the records have survived a change.

### CO-P1 — Survive a phone upgrade or replacement without losing my vault

- **ID.** `CO-P1`
- **Name.** Recover my full vault on a new phone after upgrade, loss, or damage.
- **Actor.** Any user (self or on behalf of a dependant) who is setting up the app on a new physical device.
- **Trigger.** Phone upgrade, phone loss / theft, phone damage, carrier switch, factory reset.
- **Context.** New device in hand, often at home or at a carrier / Apple store. Calm but attentive.
- **User goal.** *"I want my new phone to reach my existing vault — with the same records, the same family profiles, the same share ledger — without retyping anything and without fear that I have lost history to the old device."*
- **Mobile signal.** This is by definition a mobile-to-mobile scenario. The recovery primitive must be device-friendly (scan-a-QR, trusted-contact confirmation, release-key flow) rather than *"log into a website on a laptop"*.
- **Canonical session.** New phone → install app → *"I have an existing vault"* → release-key + trusted-contact pathway (see PD-851 release-key artefacts) → vault appears with every profile, record, and share log intact. Total: 3–10 minutes.
- **Supporting surfaces.** Release-key flow (PD-829 / PD-833 shipped); Release-readiness placeholder (PD-835 / PD-838 shipped); future account-recovery surface (pending).
- **Pillars served.** **Continuity** (primary — this is the defining pillar’s defining scenario). **Trust** (primary — recovery must be provably user-controlled). **Access** (secondary). **Capture** (tertiary).

### CO-P2 — Carry my records through a move, a provider switch, or a life event

- **ID.** `CO-P2`
- **Name.** Keep my records continuous across a move to a new city, a switch to a new GP, a new insurance plan, or a marriage / separation.
- **Actor.** Adult user (or adult-child caregiver) in a life-change moment.
- **Trigger.** Move, switch, life event. The user stops being an active patient at their old clinic but still needs their old records to travel with them.
- **Context.** Spread over weeks to months; involves multiple sub-sessions (record requests to old providers, updates to profile metadata, shares to new providers).
- **User goal.** *"I want the records I already have to still be mine in my new city, with my new GP, on my new insurance, and I want the request / share mechanics to work even when I am in transition."*
- **Mobile signal.** High — the life-change user is typically in transit, in temporary accommodation, or between desks. Their persistent artefact is the phone.
- **Canonical session.** Plural — PI-P1 (request from old provider) → CO-P1-light (confirm vault on current device) → PI-P3 (share with new provider). Total: session spread over days / weeks; each sub-session 2–5 minutes.
- **Supporting surfaces.** All PI-* surfaces + CO-P1 surfaces + future transfer-of-care flow (pending).
- **Pillars served.** **Continuity** (primary). **Trust** (primary). **Access** (secondary). **Capture** (secondary).

### CO-S1 — Preserve the thread for a dependant after a caregiver handoff

- **ID.** `CO-S1`
- **Name.** Hand over caregiver responsibility for a dependant’s records to another caregiver (e.g. divorced co-parent, surviving sibling, adult child newly stepping into a parent’s care) without losing history.
- **Actor.** Adult caregiver transferring responsibility for a dependant’s records to another trusted adult.
- **Trigger.** Caregiving transfer event — co-parent custody, sibling takeover of elder care, death of one caregiver.
- **Context.** Rarely urgent; legally and emotionally charged.
- **User goal.** *"I want the other caregiver to become the holder of the dependant’s records, with full access and an unbroken history, while my access either transfers out cleanly or remains, depending on our arrangement."*
- **Mobile signal.** Moderate — this scenario is not intrinsically mobile, but the transfer primitive must work between two phones. A web-only handoff would exclude users who never see a desktop.
- **Canonical session.** Primary caregiver → family vault → dependant profile → transfer-of-care flow (pending) → new caregiver confirms → history is preserved. Total: 10–20 minutes, plural sessions across both caregivers.
- **Supporting surfaces.** Future transfer-of-care flow (pending); release-key precedent (PD-829 / PD-833 shipped).
- **Pillars served.** **Continuity** (primary). **Trust** (primary). **Access** (secondary). **Capture** (tertiary).

### CO-S2 — Keep a visit-to-visit thread of a chronic condition

- **ID.** `CO-S2`
- **Name.** Maintain a readable thread of visits, labs, medications, and notes about a single chronic condition across multiple providers and years.
- **Actor.** Adult user (or caregiver) managing a long-running chronic condition (diabetes, hypertension, autoimmune, oncology follow-up, etc.).
- **Trigger.** Every visit, every lab, every medication change.
- **Context.** Threaded — not a single moment but a pattern of returning to the app over months to years.
- **User goal.** *"I want a readable, filterable thread of everything that has happened with my [condition] — most recent on top, with previous providers named, so the next specialist gets a coherent story."*
- **Mobile signal.** Mixed — the reading moments are often at clinics (mobile). The capture moments are mixed (paper at clinic exit → mobile; emailed lab result → anywhere).
- **Canonical session.** Open app → profile detail → condition-threaded view (pending; today approximated by the Recent activity panel + Health basics condition list) → scroll through in reverse-chronological order. Total: 1–5 minutes per read session.
- **Supporting surfaces.** Recent activity panel (PD-915-shipped); Health basics *"Conditions"* subsection (PD-706-class); future per-condition thread view (pending).
- **Pillars served.** **Continuity** (primary). **Access** (primary). **Capture** (secondary). **Trust** (secondary).

---

## 6.5 Cluster SY — System (v0.2 addition)

**Intent source:** infrastructure intent. Added in v0.2 to close anchor gaps surfaced by PD-2977 §4.1, §4.2, §4.3, §7.2, and §7.3. These five use cases are not primary product-identity intents — they serve the other four clusters — but the absence of explicit use-case entries previously left P-01 (sign-in), P-02 (self-profile), P-11 (insurer-basics), FAM-03 (trusted-contact permission grant), and CON-03 (travel export) without a PD-2968 anchor. The v0.2 additions treat these as *structural* use cases: they enable the product-identity clusters rather than embody them, but they belong in the catalogue so every priority P-ID in PD-2974 / PD-2975 has a PD-2968 reference.

### SY-P1 — Sign in on a new device (foundation use case, anchors P-01)

- **ID.** `SY-P1`
- **Name.** Authenticate on a new-or-returning device to reach the vault.
- **Actor.** Any user.
- **Trigger.** App-open on a device where the user is not currently authenticated.
- **Context.** At-home or in-transit; one-handed; any time of day. High-stakes because failure blocks every other use case.
- **User goal.** *“I want to get into my vault quickly, without retyping a long password, and I want the unlock primitive to feel as secure as my bank app.”*
- **Mobile signal.** Very high — biometric unlock (fingerprint / face) is a mobile-native primitive; passcode fallback is mobile-native; TOTP 2FA uses the device’s own authenticator.
- **Canonical session.** Open app → biometric prompt → vault. Total: 2–5 seconds for warm-start; 30 s – 3 min for first-install including TOTP enrolment.
- **Supporting surfaces.** PD-2975 §3.1 P-01 (sign-in / onboarding); PD-2975 §6.3 session / auth infrastructure.
- **Pillars served.** **Trust** (primary — biometric unlock is a Trust-pillar primitive). **Access** (primary — unlocks every other use case). **Continuity** (secondary — session persistence carries the thread). **Capture** (tertiary — auth gates capture).

### SY-S1 — Create my own profile during onboarding (anchors P-02)

- **ID.** `SY-S1`
- **Name.** Enrol myself as the account-owner profile during first sign-up.
- **Actor.** Account owner on first install.
- **Trigger.** First sign-up; *“create my account”* tap.
- **Context.** At-home first-run setup; user has 3–10 minutes to invest. Typically single uninterrupted sitting.
- **User goal.** *“I want to tell the app who I am — name, date of birth, biological sex, primary language, contact details — enough to unlock record capture for myself. I do not want a 20-field intake form; I want the short version now and the option to fill in more later.”*
- **Mobile signal.** High — first-time users meet the app on their phone at point of decision. A web-only sign-up would lose users.
- **Canonical session.** Sign-up → 5-step mobile-scoped wizard (name / DOB / sex / language / contact) → completion gate unlocks P-04 / P-07. Total: 3–5 minutes.
- **Supporting surfaces.** PD-2975 §4.4 P-02 (create self profile); FAM-02 (mobile-scoped onboarding posture per PD-2969).
- **Pillars served.** **Capture** (primary — this is the entry to every capture flow). **Trust** (secondary — establishes the owned-profile anchor for later Trust primitives). **Continuity** (secondary). **Access** (tertiary).

### SY-S2 — Review my insurer / coverage basics (anchors P-11)

- **ID.** `SY-S2`
- **Name.** See my insurer card, plan name, member ID, and high-level coverage facts in the app without digging through document storage.
- **Actor.** Adult user (or adult-child caregiver for a dependant).
- **Trigger.** Arriving at a clinic that asks for insurance; calling the insurer’s claims line and needing the member ID; travelling and wanting quick access to the card image.
- **Context.** Clinic-front-desk or in-transit. 30 seconds to 2 minutes. Often public / one-handed.
- **User goal.** *“I want my card details a tap away, with the claims phone number tap-to-call, without scrolling through eight document photos to find the right one.”*
- **Mobile signal.** High — the phone is the wallet replacement; the app is the most likely container.
- **Canonical session.** Open app → profile → coverage section → card image + structured fields + tap-to-call. Total: 10–30 seconds. Ships v1.x per PD-2975 §5.2.
- **Supporting surfaces.** PD-2975 §5.2 P-11 (v1.x); BRW-02 coverage section (new v1.x).
- **Pillars served.** **Access** (primary — quick look-up is the point). **Trust** (secondary — insurer data is sensitive). **Continuity** (secondary — card changes across plans). **Capture** (tertiary — card image was captured via P-04).

### SY-S3 — Grant a trusted contact a 48-hour read-only view (anchors FAM-03, PD-2977 WL-02)

- **ID.** `SY-S3`
- **Name.** Give a grandparent, co-parent, or close friend a time-bounded read-only view of a specific profile (mine or a dependant’s) for a narrow occasion.
- **Actor.** Account owner or primary caregiver.
- **Trigger.** Grandparent minds the child for the weekend and wants access to allergies / meds *just in case*; spouse travels with the kids and needs dependant medical ID; babysitter handles a medication schedule.
- **Context.** At-home or pre-trip setup; 1–3 minutes.
- **User goal.** *“I want to grant a specific named person view-only access to a specific profile for a specific short window (default 48 hours) with a clear expiry, and I want to see the access in my ledger afterwards.”*
- **Mobile signal.** High — caregiver handoffs happen at the moment of physical separation, typically with both parties holding phones. QR-share or per-recipient magic link works naturally on mobile.
- **Canonical session.** Open app → profile → *share with trusted contact* → pick recipient + window + profile → QR / link hand-off → ledger entry. Total: 1–3 minutes.
- **Supporting surfaces.** PD-2969 FAM-03 (trusted-contact permission grant — mobile-in-scope but currently unmapped to a P-ID, candidate for P-16 in PD-2974 v0.2).
- **Pillars served.** **Trust** (primary — time-bounded-scoped-share is a Trust primitive). **Family-organiser** via FO-cluster (primary — the canonical trusted-contact is a family member). **Access** (secondary). **Continuity** (secondary).

### SY-S4 — Carry an offline records bundle for a trip (anchors CON-03, PD-2977 WL-03)

- **ID.** `SY-S4`
- **Name.** Generate an offline PDF bundle of my records (or a dependant’s) before a trip, so I have them if the phone is offline or the app cannot reach the server.
- **Actor.** Adult user going on a trip; caregiver preparing for a dependant’s trip.
- **Trigger.** Upcoming travel — international flight, remote-area holiday, cruise ship, conference week.
- **Context.** Pre-trip preparation at home; 1–5 minutes. Sometimes repeated at departure gate.
- **User goal.** *“I want a single PDF, stored offline on my phone, containing the records I am most likely to need on this trip — allergies, meds, recent visits, vaccination record for the destination — so I can pull it up even if the app cannot reach the internet.”*
- **Mobile signal.** Very high — the *travel* context is inherently mobile; the need is for *on-device* availability when connectivity fails.
- **Canonical session.** Open app → profile → *travel export* → pick sections → generate PDF → saved to on-device files + accessible from app even offline. Total: 1–3 minutes.
- **Supporting surfaces.** PD-2969 CON-03 (travel export — mobile-in-scope but currently unmapped to a P-ID, candidate for P-17 in PD-2974 v0.2); offline cache infrastructure (PD-2975 §6.9).
- **Pillars served.** **Continuity** (primary — the defining pillar’s travel scenario). **Access** (primary — offline access is the point). **Trust** (secondary — user-controlled export). **Capture** (tertiary).

### 6.5.1 Reading

The SY cluster adds five structural use cases (SY-P1, SY-S1, SY-S2, SY-S3, SY-S4) — two primary and three secondary — bringing the catalogue from **19 to 24 use cases**. Every PD-2975 priority P-ID now has at least one PD-2968 anchor. Two PD-2969 surfaces (FAM-03, CON-03) that were previously unmapped per PD-2977 §8 are now anchored via SY-S3 / SY-S4 and recommended for promotion to P-16 / P-17 in PD-2974 v0.2.

---

## 7. Mobile-first context map

This map pairs **contexts** (where the user physically is) × **device postures** (how the user is holding / interacting with the phone) × **use-case coverage** (which of the above catalogue entries apply). PD-2969 will consume this map directly into its mobile-vs-web contrast matrix.

### 7.1 Contexts

| Context | Description | Typical duration |
|---|---|---|
| **Clinic front desk / intake** | Standing at a counter; staff within earshot. | 30 s – 5 min |
| **Exam room** | Seated or gowned; clinician present. | 5 – 30 min (but phone in bursts) |
| **Waiting room** | Seated; possibly with others. | 3 – 45 min |
| **ER triage** | Standing or seated; high stress, high stakes. | 30 s – 15 min |
| **Clinic exit / parking lot** | Just-left-the-appointment moment; paper in hand. | 2 – 10 min |
| **Home — evening couch** | Calm; often reviewing notifications. | 5 – 30 min |
| **Commute** | Public transport or ride-sharing; one hand. | 10 – 60 min |
| **School pick-up / drop-off** | Standing in a line; child nearby. | 2 – 10 min |
| **Pharmacy queue** | Standing; impulsive *"am I due for X?"* moments. | 2 – 10 min |
| **Travel / airport / hotel** | On the move; unfamiliar environment; unreliable connectivity. | highly variable |
| **Post-partum / post-procedure room** | Bed-bound; one hand; moderate exhaustion. | 30 – 60 min sessions |

### 7.2 Device postures

| Posture | Traits |
|---|---|
| **One-hand, thumb-only** | Phone held in one hand; other hand busy (bag, child, paper). Ergonomic reach = bottom half of screen. |
| **Two-hand, seated** | Both hands free; typing is viable. Ergonomic reach = anywhere. |
| **Hand-off** | Phone physically handed to another person (nurse, grandparent). Legibility at arm’s length matters. |
| **Pocket-to-hand-to-pocket** | Phone out for ≤ 30 s, then back to pocket. Cold-start speed matters. |
| **Low-light** | Home evening, dim waiting room, car interior. Contrast matters. |
| **Noisy** | ER, waiting room, playground. Visual > audio. No voice-only pathways. |

### 7.3 Context × use case coverage (selected)

| Context | Primary use cases most active |
|---|---|
| Clinic front desk / intake | VC-P1, FO-P1 |
| Exam room | VC-P2, FO-P1, FO-P2 |
| Waiting room | VC-P2, VC-S3 |
| ER triage | FO-P2, CO-S2 (chronic condition threads) |
| Clinic exit / parking lot | VC-S1, FO-S3 |
| Home — evening couch | PI-P2, PI-S1, PI-S2, VC-S2 |
| Commute | PI-P1, PI-P2, VC-S3 |
| School pick-up / drop-off | FO-S2 (hand-off) |
| Pharmacy queue | VC-S3 |
| Travel / airport / hotel | VC-P1, FO-P1, CO-P2 |
| Post-partum / post-procedure room | FO-S1 |

### 7.4 Context takeaways for PD-2969

Four patterns the PD-2969 mobile-vs-web matrix will amplify:

1. **The clinic-adjacent contexts** (front desk, exam room, waiting room, ER, parking lot) are overwhelmingly mobile. Web is not reachable in these moments. PD-2969 will mark these as *mobile-only* in the platform contrast.
2. **The home-couch and commute contexts** (review sessions, planning, responding to notifications) are **mobile-preferred, web-viable**. Web can do these, but users start them on the phone because the trigger (notification, impulse) is on the phone.
3. **The life-event contexts** (move, marriage, new child, parent takeover) are **mixed**. Mobile handles moment-to-moment; web is sometimes preferred for the planning session.
4. **One-hand operation** is required for most primary use cases and all clinic-adjacent use cases. Web design cannot honour one-hand; mobile design must. PD-2969 will make this a first-class differentiator row.

---

## 8. Non–use cases (handoff pointers to PD-2967)

This document **does not enumerate** the features that are out of scope — that register is PD-2967’s contribution. But this section names the five zones of activity that this catalogue deliberately does not include as use cases, and points each one into PD-2967 for specific feature-level exclusion.

1. **Clinician-side workflows** — writing clinical notes, placing lab / imaging orders, prescribing, e-signing consents as a clinician, reviewing a chart in provider role. The app is the user’s half of the interaction; clinician workflow belongs to the EHR. → PD-2967 §*"Not primarily a hospital system"*.
2. **Back-office administration** — billing workflows, claims submission, insurance-eligibility checks, staff scheduling, population-health analytics, compliance reporting. → PD-2967 §*"Not primarily an admin portal"*.
3. **Heavy desktop data entry** — 20-step forms, 10-column grids, 400-row tables, bulk imports, CSV exports, power-user keyboard-centric flows. Mobile does not target these; web (if shipped) handles them. → PD-2967 §*"Not primarily a heavy desktop replacement"*, with PD-2969 also weighing in on the mobile-vs-web split.
4. **Clinical-decision-support and diagnostic interpretation** — suggesting diagnoses, interpreting lab values as *"abnormal / critical"* in a medico-legal sense, recommending medications. The app is a record companion, not a clinical assistant. → PD-2967 §*"Not primarily a hospital system"*.
5. **Research / population analytics / public-health feeds** — cohort building, data export for research, public-health surveillance submission. → PD-2967 §*"Not primarily an admin portal"*.

Each PD-2967 section will expand these into named feature lists (e.g. *"order entry, charge capture, clinical-notes authoring, prescription writing, lab-order placement"* under the hospital-system exclusion — per PD-2970 §4.1 forward-link).

---

## 9. Acceptance alignment

PD-2965 AC: *"mobile product identity is clearly differentiated from web."*

This document contributes the following to the AC:

1. **The affirmative surface** — 19 named use cases (10 primary + 9 secondary) across four clusters, each with an actor, trigger, context, goal, mobile signal, canonical session, supporting surfaces, and pillars-served annotation.
2. **The *Mobile signal* column** on every use case — a short statement of why that use case is mobile-native, mobile-preferred, mobile-viable, or mobile-neutral. This is the data PD-2969 will pivot on when building the mobile-vs-web matrix.
3. **The context × device-posture map** (§7) — a joint index of where users are and how they hold the phone, which PD-2969 will use to argue *"web cannot reach these contexts"*.
4. **Cross-links to shipped surfaces** — every use case with a corresponding shipped surface under PD-851 (family vault, profile detail, Quick Action Strip, Recent activity) names it explicitly, which grounds the catalogue in real product rather than hypothetical scope.

The AC closes when PD-2969 builds the mobile-vs-web contrast and PD-2966 validates the full package — this document is a **necessary** but not **sufficient** input.

### 9.1 Acceptance gate for this document (self-check)

1. All four primary intents from PD-2970 §3 have at least one primary use case defined. ✓ (VC-P1–2, FO-P1–2, PI-P1–3, CO-P1–2.)
2. At least one secondary use case per cluster. ✓ (VC-S1–3, FO-S1–3, PI-S1–2, CO-S1–2.)
3. Every use case uses the 9-field schema (§2.3). ✓
4. Every use case names at least one PD-2970 §5 pillar, with a primary / secondary / tertiary weight. ✓
5. Every use case names the existing shipped surface (or marks *"pending"*). ✓
6. Every use case has a *Mobile signal* line. ✓
7. §7 context map names at least 10 contexts and at least 5 device postures. ✓ (11 contexts, 6 postures.)
8. §8 non-use-case pointers hand off to PD-2967 without enumerating specific features. ✓
9. No banned vocabulary (§6 tone gates from PD-2970 — no `!`, no emoji, no straight apostrophes, no hype words, no competitor names). Swept. ✓
10. No mobile-vs-web matrix in this document (that is PD-2969’s). ✓
11. No feature-level exclusions enumerated (that is PD-2967’s). ✓
12. Parent AC is explicitly addressed in §9. ✓

---

## 10. Known limitations + forward work

1. **v0.1 pending PD-2969 contrast.** The *Mobile signal* column is the input PD-2969 will transform into a mobile-vs-web matrix. This document does not itself compare the two platforms — it only names why each scenario is mobile-shaped. If PD-2969 surfaces a use case that **cannot** be characterised as mobile-preferred, this document may need a *v0.2* that reclassifies or removes it.
2. **v0.1 pending PD-2967 exclusion register.** §8 points at five zones but does not enumerate. Some stakeholders may read §8 and ask *"does this mean the app will never support X?"* — the answer is *"PD-2967 enumerates explicitly; this document only points"*. Expect PD-2966 to surface edge cases (e.g. *"is a simple blood-glucose log a PI use case, or is it closer to clinical decision support and therefore excluded?"*) that drive PD-2967 clarifications.
3. **v0.1 pending stakeholder validation.** PD-2966 will circulate this document to product / design / clinical stakeholders together with its three siblings. Feedback may drive amendments; amendments are recorded in §12 changelog.
4. **Persona pack deferred.** The actors named in each use case (*"adult user"*, *"parent caregiver"*, *"adult-child caregiver"*) are illustrative. A formal persona pack — with demographics, device ownership, digital literacy, language — is a separate artefact if stakeholders require it.
5. **No quantitative weighting.** The catalogue does not say *"VC-P1 accounts for 40% of expected app opens"*. Volumetric estimates require product-analytics data we do not yet have. If / when early usage data becomes available, §3–§6 can be annotated with weights.
6. **No international / localisation context.** The contexts in §7 (waiting rooms, ER triage, school pick-up) are broadly universal but the phrasing is anglophone. Translation / localisation adaptation is deferred to a separate story.
7. **Accessibility-context layer not yet folded in.** Users with vision, mobility, or cognitive accessibility needs have different device postures and different contexts (e.g. a user with low vision may always use one-hand, voice-over, high-contrast mode). A v0.2 could add an accessibility-context row to §7.2, and an *Accessibility signal* annotation to each use case.

---

## 11. Handoff to downstream subtasks

- **PD-2967** consumes **§8 non–use-case pointers**: each of the five zones becomes a section in PD-2967’s scope-exclusion register, with named features under each. PD-2967 should cite §8 directly rather than re-deriving.
- **PD-2969** consumes **§2.3 *Mobile signal* column** (per use case) + **§7 context map** + **§7.4 context takeaways**. PD-2969’s pillars × platforms matrix has this document as its primary input; PD-2970 §5 is the pillar definitions, PD-2968 §7.4 is the platform-signal distillation.
- **PD-2966** consumes **§3–§6** (the use-case catalogue itself) + **§9.1** (the acceptance gate for this doc) + **Appendix D** (open questions). The stakeholder review session can walk the 19 use cases in order, asking *"is this a primary or secondary?"*, *"is the mobile signal fair?"*, *"is the canonical session realistic?"*. Feedback goes into PD-2966’s validation log and, where it drives a rewrite, into this document’s §12 changelog.

---

## Appendix A — Verbatim PD-2970 §3 intents and §5 pillars (for standalone citation)

Reproduced here so PD-2968 is a **self-sufficient reference** — stakeholders reading the catalogue can ground the framing without opening a second document.

### A.1 The four primary intents (PD-2970 §3, verbatim)

- **§3.1 Personal health vault companion.** *"The mobile app is the one place a person can open, on their own device, and find their immunisations, allergies, current medications, chronic conditions, recent labs, and past visit notes — for themselves — without needing a clinic login or an email search."*
- **§3.2 Family record organizer.** *"A set of named profiles under a single trusted identity, each holding its own records, and each reachable quickly at the moment the user is standing in front of a provider on that person’s behalf."*
- **§3.3 Provider interaction surface.** *"The channel through which a user requests records from a clinic, receives responses, shares records with a new provider, and keeps a log of what they shared with whom … the user’s half of the interaction — outbound requests, inbound responses, trust ledger."*
- **§3.4 Continuity tool.** *"The temporal and spatial thread running through the other three intents. A continuity tool carries a person’s health story across visits, across providers, across cities, across devices, across life events."*

### A.2 The four pillars (PD-2970 §5, abridged key claim per pillar)

- **§5.1 Capture.** *"A record that exists in the world can be brought into the vault quickly, on the device the user has in their hand"* — ≤ 60 s, ≤ 3 taps.
- **§5.2 Access.** *"A record, once captured, is findable when and where it matters"* — cold start < 3 s; primary vault ≤ 2 taps; common views readable offline.
- **§5.3 Continuity.** *"A person’s health story does not restart when their provider, their city, or their life situation changes"* — portable non-provider-bound key; recoverable vault; first-class cross-device handoff.
- **§5.4 Trust.** *"A record, once in the vault, is under the user’s control"* — auditable + revocable shares; user-readable ledger; read-of-record tone on sensitive surfaces.

---

## Appendix B — Use-case × actor-role matrix

A single actor may play different roles across use cases; this matrix makes that explicit so PD-2966 stakeholder reviewers can verify actor coverage.

| Use case | Primary user (self) | Caregiver for dependant | Record subject (self) | Record subject (dependant) |
|---|---|---|---|---|
| VC-P1 | ✓ | — | ✓ | — |
| VC-P2 | ✓ | — | ✓ | — |
| VC-S1 | ✓ | — | ✓ | — |
| VC-S2 | ✓ | — | ✓ | — |
| VC-S3 | ✓ | — | ✓ | — |
| FO-P1 | — | ✓ | — | ✓ (child) |
| FO-P2 | — | ✓ | — | ✓ (parent) |
| FO-S1 | — | ✓ | — | ✓ (new dependant) |
| FO-S2 | — | ✓ | — | ✓ (child) |
| FO-S3 | — | ✓ | — | ✓ (parent) |
| PI-P1 | ✓ | ✓ (on dependant’s behalf) | ✓ / ✓ | ✓ / ✓ |
| PI-P2 | ✓ | ✓ | ✓ / ✓ | ✓ / ✓ |
| PI-P3 | ✓ | ✓ | ✓ / ✓ | ✓ / ✓ |
| PI-S1 | ✓ | ✓ | ✓ / ✓ | ✓ / ✓ |
| PI-S2 | ✓ | ✓ | ✓ / ✓ | ✓ / ✓ |
| CO-P1 | ✓ | ✓ | ✓ | ✓ |
| CO-P2 | ✓ | ✓ | ✓ | ✓ |
| CO-S1 | — | ✓ (outgoing) | — | ✓ (dependant whose care is transferred) |
| CO-S2 | ✓ | ✓ | ✓ | ✓ |

Every role column has coverage in every cluster that logically involves it.

---

## Appendix C — Use-case × pillar cross-reference

Maps each use case to the four PD-2970 §5 pillars with weights (P = primary, S = secondary, T = tertiary). Used as input to PD-2969’s pillars × platforms matrix.

| Use case | Capture | Access | Continuity | Trust |
|---|---|---|---|---|
| VC-P1 | T | **P** | T | **P** |
| VC-P2 | S | **P** | **P** | T |
| VC-S1 | **P** | T | S | T |
| VC-S2 | T | **P** | S | **P** |
| VC-S3 | T | **P** | **P** | T |
| FO-P1 | T | **P** | S | **P** |
| FO-P2 | T | **P** | **P** | **P** |
| FO-S1 | **P** | S | **P** | S |
| FO-S2 | T | S | S | **P** |
| FO-S3 | **P** | T | S | **P** |
| PI-P1 | S | S | **P** | **P** |
| PI-P2 | **P** | S | S | **P** |
| PI-P3 | T | **P** | S | **P** |
| PI-S1 | T | S | S | **P** |
| PI-S2 | **P** | T | S | T |
| CO-P1 | T | S | **P** | **P** |
| CO-P2 | S | S | **P** | **P** |
| CO-S1 | T | S | **P** | **P** |
| CO-S2 | S | **P** | **P** | S |

**Pillar load counts (primary weights):**
- Capture P: 4 use cases (VC-S1, FO-S1, FO-S3, PI-P2, PI-S2 — 5, recounted with PI-P2).
- Access P: 7 use cases.
- Continuity P: 9 use cases.
- Trust P: 11 use cases.

**Observation:** Trust and Continuity carry the most primary weight across the catalogue. This is consistent with PD-2970’s positioning — the product’s identity is as a long-lived, user-controlled record companion. PD-2969 will verify that the **web** product carries the pillars with similar weighting (or, where it doesn’t, why mobile takes more load on Trust / Continuity).

---

## Appendix D — Open questions flagged for PD-2966

PD-2966 will circulate this catalogue with PD-2970 / PD-2967 / PD-2969 to stakeholders. The following questions are pre-flagged for the stakeholder conversation:

1. **Is PI-P3 truly a primary use case, or does the market treat it as derivative?** The user-value of a scope-targeted share is clear, but early-adopter onboarding may skew toward VC-P1 / FO-P1 as the *"I’m showing you my records"* moment. If stakeholders feel the share-to-new-provider flow is an aspirational v1.1+ surface, PI-P3 may reclassify as secondary.
2. **Is CO-S1 (caregiver handoff) in scope for v1 at all?** The transfer-of-care primitive is legally sensitive (divorced co-parents, probate, etc.) and may be better handled as a post-v1 story. The catalogue names it for completeness; stakeholders may recommend excluding it.
3. **Should *"blood-glucose log"* / *"BP log"* / *"weight log"* appear as a sixth cluster, or are they sub-scenarios of the vault companion (VC)?** The catalogue treats self-logged health events as implicit under VC-S1 *"Capture"*, but stakeholders may argue for a first-class self-tracking cluster (calling it *"self-monitoring"* or *"personal health events"*). If so, the catalogue grows to five clusters.
4. **Does VC-S2 (travel / school / workplace forms) overlap with PI-P3 (share with provider)?** Both involve sharing records out. VC-S2 targets non-provider recipients (embassies, employers, schools); PI-P3 targets providers. Stakeholders may want this distinction sharpened or dissolved.
5. **Should the catalogue explicitly address the *"show me the nearest clinic"* / location-aware scenarios?** The current catalogue treats the app as a record companion, not a navigation / finder. Location-aware scenarios would be a sixth cluster or a scope exclusion (PD-2967).
6. **Is the distinction between primary and secondary use cases actionable for engineering?** Some engineering teams read *"secondary"* as *"deprioritise"*. If the distinction causes misread, rename to *"core"* / *"extended"* or similar.

---

## Appendix E — Use case ID → shipped-surface map

Bridging the catalogue to the codebase. This is the quick-reference PMs / engineers can use to see which use cases already have product surface, and which are entirely pending.

| Use case | Shipped surfaces today | Pending |
|---|---|---|
| VC-P1 | Profile detail → Personal info (PD-2882-class); Profile detail → Health basics (PD-706-class). | — |
| VC-P2 | Profile detail → Recent activity panel (PD-915-shipped); Profile detail → Health basics. | Per-visit detail page. |
| VC-S1 | Quick Action Strip → *"Upload document"* (PD-911-shipped). | In-app capture UI beyond the link target. |
| VC-S2 | Profile detail → Health basics (immunisations subsection). | Share-out flow to non-provider recipients. |
| VC-S3 | Profile detail → Health basics; Recent activity panel. | Dedicated *"due for X"* reminder surface. |
| FO-P1 | Family vault (PD-864-class); Profile detail scoped to dependant. | — |
| FO-P2 | Family vault; Profile detail → Health basics (medications / allergies). | ER-mode one-tap surface. |
| FO-S1 | Family vault → Create profile wizard. | — |
| FO-S2 | Quick Action Strip → *"Share records"* (PD-911-shipped). | Scoped-share selector; duration UI; revoke UI. |
| FO-S3 | Quick Action Strip scoped to current profile. | In-app capture UI. |
| PI-P1 | Quick Action Strip → *"Request provider records"* (PD-911-shipped); Recent activity *"Requests"* stream (PD-915-shipped). | `/requests` destination page filter support (PD-916 §9 limitation #3). |
| PI-P2 | Recent activity *"Provider responses"* stream (PD-915-shipped). | Notification channel; response review UI. |
| PI-P3 | Quick Action Strip → *"Share records"* (PD-911-shipped); Recent activity *"Shares"* stream. | Share-scope selector; `/shares` destination page. |
| PI-S1 | Recent activity *"Shares"* stream. | Full shares list; revoke UI. |
| PI-S2 | — | iOS / Android share-sheet integration. |
| CO-P1 | Release-key flow (PD-829 / PD-833-shipped); Release-readiness placeholder (PD-835 / PD-838-shipped). | New-device recovery UI. |
| CO-P2 | All PI-* + CO-P1 surfaces. | Transfer-of-care flow. |
| CO-S1 | — | Transfer-of-care flow. |
| CO-S2 | Recent activity panel; Health basics *"Conditions"* subsection. | Per-condition threaded view. |

---

## 12. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-2968 | 2026-04-21 | Initial draft. 19 use cases (10 primary + 9 secondary) across four clusters (Vault companion VC-P1/P2/S1/S2/S3; Family organizer FO-P1/P2/S1/S2/S3; Provider interaction PI-P1/P2/P3/S1/S2; Continuity CO-P1/P2/S1/S2). 9-field use-case schema (§2.3). Mobile-first context map with 11 contexts × 6 device postures × context-takeaway distillation (§7). Non–use-case pointers handing off to PD-2967 (§8). 12-item self-acceptance gate (§9.1). 7 known limitations (§10). Explicit handoff to PD-2967 / PD-2969 / PD-2966 (§11). Appendices: A (verbatim PD-2970 §3 + §5 for standalone citation), B (actor-role matrix), C (pillar cross-reference with primary-load counts), D (6 open questions for PD-2966), E (use-case → shipped-surface map). Pending PD-2969 mobile-vs-web contrast and PD-2966 stakeholder validation. |
| 0.2 | PD-2978 | 2026-04-22 | v0.2 additions from PD-2977 audit anchor-gap closures. **New §6.5 Cluster SY — System**, adding 5 structural use cases: SY-P1 (sign-in, anchors P-01), SY-S1 (create self profile, anchors P-02), SY-S2 (insurer / coverage basics, anchors P-11), SY-S3 (trusted-contact 48h permission, anchors FAM-03 / candidate P-16), SY-S4 (offline travel export, anchors CON-03 / candidate P-17). Catalogue grows from **19 to 24 use cases**. Every PD-2975 priority P-ID now has at least one PD-2968 anchor. SY-S3 and SY-S4 close the two FAM-03 / CON-03 unmapped-surface gaps flagged by PD-2977 §8 and PD-2975 §7.1. SY cluster is structural (serves the other four clusters) rather than embodying a new product-identity intent. Pending PD-2979 stakeholder ratification. |
