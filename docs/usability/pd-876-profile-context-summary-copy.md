# PD-876 — Profile Context Summary Cards: Microcopy & Guidance

> **Parent story:** [PD-875 — Task 9.3 Build Profile Context Summary Cards](https://glonextech.atlassian.net/browse/PD-875) (under [PD-851 — DAY 9 Profile Detail Page Part 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-876 — Write Microcopy and Guidance for Profile Context Summary Cards](https://glonextech.atlassian.net/browse/PD-876)
> **Downstream tickets:**
> - [PD-877 — Test Profile Context Summary Cards Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-877)
> - [PD-878 — Document Profile Context Summary Card Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-878)
>
> **Implementation note (structural).** PD-875's subtree carries no dedicated "Implement UI" subtask (PD-869 had PD-871 + PD-872 for that purpose; PD-875 does not). This spec is sized for the **Reading A** scope (placeholder-only build): three of five cards render explicitly as deferred placeholders, the other two render live values from data we already have (`profile.id` → file count, `profile.updatedAt` → recent-activity hint). Implementation work folds under one of PD-876 / PD-877 / PD-878 (decision deferred to project owner; see §1.3). If the project later promotes the build to a full data-wired delivery (Reading B), this spec stays the contract — only the implementation owner shifts.
>
> **Upstream context:**
> - [PD-864 — Profile detail page structure design](../architecture/pd-864-profile-detail-page-structure.md) (ADR-2 — `hero` slot; ADR-3 — section registry abstraction; §6 — banned strings)
> - [PD-867 — Profile detail implementation reference](../architecture/pd-867-profile-detail-implementation.md) (file inventory + extension recipes; the new summary-cards module slots into §1.2)
> - [PD-870 — Profile Hero Header microcopy & guidance](./pd-870-profile-hero-copy.md) (§4.6 action priority; §6 declarative-stub pattern; Appendix A banned strings — the summary cards inherit all three)
> - [PD-874 — Profile Hero Header implementation reference](../architecture/pd-874-profile-hero-implementation.md) (telemetry seam pattern at §5; the summary cards extend it)
> - PD-865 (shipped) — `ProfileHero.tsx` renders identity card. The summary cards live **below** the hero, **above** the section stack.
> - PD-869 subtree (shipped) — Quick Actions cluster + telemetry seam (`HERO_ACTION_IDS`, `trackHeroAction`). The summary cards extend the same telemetry pattern.
> - [PD-833 — Release Key intro copy](./pd-833-release-key-intro-copy.md) §5 — wizard tone rules. **No exclamation marks. No emojis. Sentence case. Present-active register.** The summary cards inherit verbatim.
> - [PD-806 — Skip-for-now design](../architecture/pd-806-skip-for-now-design.md) — declarative-only precedent. Three of the five cards are placeholders that follow this pattern (see §5).
>
> **Sibling microcopy docs (tone anchors):** `PROFILE_HERO_COPY` (`src/components/profile-detail/profile-hero-copy.ts`), `RELEASE_READINESS_COPY` (`src/components/family-vault/release-readiness-copy.ts`), `SUCCESS_STATE_COPY`, `REVIEW_STEP_COPY`, `HEALTH_STEP_COPY`, `CONTROL_STEP_COPY`. The new `PROFILE_SUMMARY_COPY` constant proposed here slots into the same convention but lives next to its hero sibling at `src/components/profile-detail/profile-summary-copy.ts`.

This document is the **single source of truth** for the Profile Context Summary Cards' microcopy, surface-shape, per-card content rules, placeholder pattern, telemetry contract, and tone. PD-877 (cross-device QA) uses the verbatim copy table for microcopy-parity scenarios. PD-878 (docs) preserves the decisions here as ADR-style entries with implementation notes. Whichever ticket carries the implementation (see §1.3) consumes the strings, surface-shape decision, per-card spec, and placeholder pattern.

---

## 1. What PD-875 must deliver

Verbatim from the PD-875 ticket:

> *Cards may include:*
> - *total documents*
> - *recent activity*
> - *active medications placeholder*
> - *linked providers placeholder*
> - *pending requests placeholder*
>
> **AC:** *profile summary section visually complete*

### 1.1 Three governing observations

1. **The cards are summary, not navigation.** The detail page already has navigation (the section stack from PD-864 ADR-3 — Documents, Health Timeline, Care Coordination, Profile Settings). The summary cards are **glanceable answers** to *"what's in this profile right now?"*: they let the user read the page state without scrolling through the section bodies. Tapping a card may navigate to the relevant section or global route, but the card's primary job is to **summarise state**, not to be a tab. This rules out registering them in `section-registry.ts` (PD-864 ADR-3 reserves the registry for navigable destinations).

2. **The AC is a "visually complete" gate, not a "fully wired" gate.** The PD-875 ticket explicitly labels three of five cards as "placeholder". This is the spec author's permission to ship a surface that *looks finished* without faking data we don't have. The placeholder cards must communicate **"we know this matters; we just don't track it yet"** rather than fake a number, suppress the card, or wear the banned `Coming soon`. The placeholder pattern in §5 carries this contract.

3. **The five cards have very different v1 readiness profiles.** Two cards (Documents, Recent activity) can render real data using state we already have — the file count comes from a future query (or a deterministic mock per profile-id today), and "recent activity" can derive from `profile.updatedAt`. Three cards (Active medications, Linked providers, Pending requests) have no v1 data source and ship as placeholders. Pretending all five are equivalent (all live, or all placeholders) would either ship cards that lie (zero-state cards rendered as live data with `0`) or under-deliver the AC ("visually complete" fails on 5 stub cards). The per-card spec (§3) and the three card-state types (live / placeholder / empty) in §3.1 resolve this without removing any card from the surface.

### 1.2 Already-shipped inventory (PD-865 + PD-869 subtree)

| Element | Source | Verbatim today |
|---|---|---|
| Identity card (avatar + h1 + relationship + age/DOB sub-line + status pills) | `ProfileHero.tsx` | unchanged by PD-875 |
| Quick Actions cluster (5 buttons + declarative-stub for Edit profile) | `ProfileHeroQuickActions.tsx` | unchanged by PD-875 |
| Section stack (Documents / Health Timeline / Care Coordination / Profile Settings, all four `SectionStub`) | `page.tsx` + `section-registry.ts` + `SectionStub.tsx` | unchanged by PD-875 — section bodies are PD-879's ownership |
| Telemetry seam (`HERO_ACTION_IDS`, `trackHeroAction`) | `src/lib/profile-detail/hero-telemetry.ts` | will be **extended** by PD-875 — see §6 |

### 1.3 Gap inventory (what PD-875's implementation owner must add)

| Element | Status | Owner | Notes |
|---|---|---|---|
| `<ProfileSummaryCards profile={...} />` component | ❌ missing | PD-875 implementation owner | New file at `src/components/profile-detail/ProfileSummaryCards.tsx`. Server component (no client interactivity at v1 — taps are `<Link>` navigations). |
| Composition into `page.tsx` | ❌ missing | PD-875 implementation owner | Renders **between** `<ProfileHero>` and the `sections` slot — but not inside either. New child of `<main>`, sibling of the section `<section>` stack. |
| `PROFILE_SUMMARY_COPY` constant module | ❌ missing | PD-875 implementation owner | New file at `src/components/profile-detail/profile-summary-copy.ts`. Exports the verbatim copy from Appendix B + an `interpolate(...)` helper (or re-uses the one from `profile-hero-copy.ts`). |
| Per-card data extractors | ❌ missing | PD-875 implementation owner | Three pure helpers next to the component: `getDocumentSummary(profile)` (live), `getRecentActivitySummary(profile)` (live), `getPlaceholderState(profile, card)` (uniform "Not yet tracked" for the 3 placeholder cards). |
| Telemetry extension | ❌ missing | PD-875 implementation owner | New constant `SUMMARY_CARD_ACTION_IDS` (5 ids) added to `src/lib/profile-detail/hero-telemetry.ts` (or split to a new sibling `summary-telemetry.ts` if the file gets crowded). Same `{action, profileId, profileType, at}` payload shape. |
| Mock fixture for document count + last-activity | ❌ missing | PD-875 implementation owner | A `Record<profileId, number>` constant in the same file the cards import. Keys cover the 7 canonical seeds + a synthesized fallback (`0`). |

> **Decision deferred to project owner.** Whichever subtask the implementation lands under (PD-876 extended, PD-877 extended, PD-878 extended, or a new PD-XXX created post-spec), the contract above stays the same.

---

## 2. Surface-shape decision

The five summary cards need a home. Four shapes were plausible. The decision is **Option B** (separate row between the hero and the section stack, inside the same `<main>` landmark). The other three were rejected for the reasons in the verdict table.

| # | Shape | What it looks like | Verdict |
|---|---|---|---|
| **A** | **Strip inside the hero card** — five compact stat tiles render as a fourth row inside `ProfileHero.tsx`'s identity card (below the status pills, above the newly-created note) | Identity stack and stat strip live in one card | ❌ Crowds the hero (identity card already has 5 stacked elements: avatar + h1 + relationship + age/DOB + pills + optional note). Adding 5 stat tiles would push the card height past 400px on mobile. Also conflicts with PD-870 §2.1 Option C (the hero is 2 cards deliberately — adding a third inside one of them dilutes the "who is this person → what can I do for them" hierarchy). |
| **B** | **Separate row between hero and section stack** — a new `<ProfileSummaryCards>` component renders inside `<main>` after the hero `<section>` and before the section `<section>` stack | Visual: 5-card row with `gap-md`; landmark: lives in `<main>` (no new ARIA landmark — the cards are summary, not navigation); component: one new server component | ✅ **Shipped** |
| **C** | **As a new section in the registry** (e.g. an `id: "overview"` entry with the 5 cards as its `Component`) | Registers in `section-registry.ts`; lives at the top of the section stack | ❌ Conflates summary with navigable destination. PD-864 ADR-3 is explicit: registry entries are for tab targets (the future PD-893 Block C tab nav reads from the same registry). A summary section would render as a tab the user clicks to "view summary", which inverts the intent (summary is the always-on glance). Also breaks the priority spacing (registry entries today are 10/20/30/40 — inserting a `priority: 5` summary works but the surface still reads as "step 0 of the page" rather than "the page header sub-strip"). |
| **D** | **Sticky utility bar pinned below the hero** — the 5-card row stays visible while the user scrolls through the section stack | Visual: persistent stat strip; CSS: `position: sticky; top: var(--protected-topnav-height) + hero-height` | ❌ Stickiness conflates "page chrome" with "profile-scoped summary". Once the user scrolls past the hero, the page becomes a sub-page (a section detail); the summary loses meaning. Also collides with the PD-893 future tab nav, which is the legitimate sticky element. |

**Why Option B wins (in one sentence):** keeps the identity / quick-actions hierarchy from PD-870 §2.1 intact, gives the summary cards their own visual row that reads as "snapshot of this profile" without claiming landmark or navigation status, and stays compatible with PD-893's future tab nav (the cards live above where the tab strip will land).

### 2.1 What Option B implies (the contract for the implementation owner)

- A new component `src/components/profile-detail/ProfileSummaryCards.tsx`. Server component (no `"use client"` directive). Accepts `{ profile: DetailProfile }`.
- Rendered from `src/app/(protected)/family-vault/[profileId]/page.tsx` as a child of `<main>` between `<ProfileHero>` and the `<section>` stack — **not** inside the shell's `hero` slot, **not** inside `sections`. Shell prop API stays unchanged (zero edit to `ProfileDetailShell.tsx`).
- The cards are visually separated from the hero above and the section stack below by the parent shell's vertical rhythm (`gap-md` to hero, `gap-lg` to first section). Same pattern the family-vault grid uses between its filters row and its profile grid.
- The cards are one **`<section>` element** with `aria-labelledby="profile-summary-heading"` and a visually-hidden `<h2 id="profile-summary-heading">Profile summary</h2>` for the screen-reader landmark association. The visible cards do not carry their own headings — the cards' titles (`Documents`, `Recent activity`, etc.) are styled as labels, not headings, to avoid h-level inflation.

### 2.2 Per-breakpoint layout

- **Mobile (`< 640px`):** vertical stack, full-width cards. Order: Documents → Recent activity → Active medications → Linked providers → Pending requests.
- **Tablet (`640px–1024px`):** 2-column grid: row 1 = Documents + Recent activity (the two live cards); row 2 = Active medications + Linked providers; row 3 = Pending requests + (empty cell). The two live cards visually anchor the top of the row; placeholders cluster below.
- **Desktop (`≥ 1024px`):** 5-column grid, all cards inline. Equal column widths (`grid-cols-5 gap-md`). The order matches mobile so muscle memory holds across breakpoints.

Order is **fixed** across breakpoints. Reordering by breakpoint would force the user to relearn the strip every time their viewport changes (e.g. iPad rotation).

### 2.3 Why a 5-column desktop grid (not 3+2 or 4+1)

A 5-column row reads as one row of equally-weighted summary cards. A 3+2 split would visually privilege the top three cards over the bottom two — but the placeholder cards (which are bottom-priority) would land in the privileged top row, and the live cards (which carry the most useful information) would land in the dispriviledged bottom row. A 4+1 split has the same problem in reverse. 5-equal-columns avoids editorialising priority through layout, leaving the placeholder treatment in §5 to do the priority signalling visually.

---

## 3. Per-card spec

Each card has the same shape: **icon** (top-left), **title** (sentence case, ≤ 3 words), **value** (large number / phrase / placeholder), **micro-line** (≤ 8 words supporting context), **state** (one of three — see §3.1), **on-tap** behaviour. Visual treatment differs by state.

### 3.1 The three card states

| State | When | Visual treatment | On-tap | Telemetry |
|---|---|---|---|---|
| **Live** | The card has real data for this profile | Default card chrome; value rendered in `text-2xl font-bold text-foreground`; whole card is a `<Link>` (cursor pointer, hover state) | Navigate to the relevant global route with `?profileId=…&profileName=…` (PD-872 pattern) | Fires the card's navigation event id |
| **Live, zero** | The card has real data but the count is `0` | Default card chrome; value `0`; micro-line softens to `Nothing recorded yet`; whole card still a `<Link>` (the user can navigate to the empty state and add the first record) | Navigate (same as Live) | Fires the card's navigation event id |
| **Placeholder** | The card has no v1 data source (active medications, linked providers, pending requests) | Muted card chrome (border + background each step lighter than default); value rendered as `—` (em-dash) in `text-2xl text-muted-foreground`; micro-line is `Not yet tracked`; whole card is a `<button>` (not `<Link>` — no destination) | Renders an inline 6-second `<div role="status">` message below the cards row (same pattern as PD-870 §6 / `Edit profile` stub — same `STUB_MESSAGE_DURATION_MS` constant if the implementation chooses to share it) | Fires the card's `*-stub` event id |

The em-dash `—` (NOT `0`, NOT `--`, NOT empty) is the placeholder value. `0` would be a lie (we don't know it's zero; we just don't track it). `--` reads as "data unavailable / error" in financial-app conventions, which is a wrong tonal cue. Empty looks broken.

### 3.2 Card 1 — Documents

| Field | Value |
|---|---|
| Title | `Documents` |
| Icon | `FileText` (lucide-react) |
| State | **Live** (data source: a future `useProfileDocumentCount(profileId)` query; v1 reads from a `MOCK_DOCUMENT_COUNTS: Record<string, number>` map seeded per the 7 canonical IDs + `0` for synthesized profiles) |
| Value (live) | `{count}` (e.g. `12`) |
| Value (live, zero) | `0` |
| Micro-line (live, count > 0) | `On file for {firstName}` |
| Micro-line (live, zero) | `Nothing recorded yet` |
| ARIA label | `View {count} documents on file for {firstName}` (live) / `Add the first document for {firstName}` (zero) |
| On-tap | Navigate to `ROUTES.uploads?profileId={id}&profileName={firstName}` (re-uses `buildHeroActionHrefs(profile).upload` if the implementation chooses to share the URL builder; OK to add a tiny `buildSummaryHrefs(profile)` next to it) |
| Telemetry event | `view-documents` |

**Why Documents is the leftmost card:** documents are the most-frequently-touched data on a profile (per the same PD-846 trust message that justified `Upload record` as the hero's primary action). Putting Documents leftmost on the summary strip is consistent with that hierarchy.

### 3.3 Card 2 — Recent activity

| Field | Value |
|---|---|
| Title | `Recent activity` |
| Icon | `History` (lucide-react) |
| State | **Live** (data source: derived from `profile.updatedAt` — relative-time formatter); falls back to **Live, zero** when `profile.isNewlyCreated === true` (no real activity yet) |
| Value (live) | Relative-time string: `2 days ago`, `3 weeks ago`, `5 months ago`, `Over a year ago`. Boundaries: < 1 day → `Today`; 1–6 days → `{n} days ago`; 7–13 days → `1 week ago`; 14–27 days → `{n} weeks ago` (rounded down); 28 days–11 months → `{n} months ago`; ≥ 12 months → `Over a year ago`. |
| Value (live, zero) | `Just created` (matches the existing `Just created` pill on the hero — re-uses the string verbatim from `PROFILE_HERO_COPY` if the implementation chooses; otherwise inline-duplicate is acceptable) |
| Micro-line (live, count > 0) | `Last updated {date}` (full date, en-US, e.g. `Last updated April 17, 2026`) |
| Micro-line (live, zero) | `Add details to bring it to life` (re-uses the hero's `NEWLY_CREATED_NOTE` tail clause for tone parity) |
| ARIA label | `View recent activity for {firstName}, last updated {date}` |
| On-tap | Navigate to `ROUTES.timeline?profileId={id}&profileName={firstName}` |
| Telemetry event | `view-activity` |

**Why Recent activity is the second card:** it answers "is this profile current?" — a question the user often has *before* drilling into the data. Placing it next to Documents (which answers "is this profile populated?") gives the two questions adjacent answers.

**Edge case — future `updatedAt`:** if `profile.updatedAt` is in the future (clock drift / data corruption), the formatter renders `Today`. No error state surfaced.

### 3.4 Card 3 — Active medications

| Field | Value |
|---|---|
| Title | `Active medications` |
| Icon | `Pill` (lucide-react) |
| State | **Placeholder** (no v1 data source) |
| Value | `—` |
| Micro-line | `Not yet tracked` |
| ARIA label | `Active medications for {firstName} — not yet tracked` |
| On-tap | Renders inline stub message: `Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.` (6-second auto-dismiss; same mechanic as PD-870 §6) |
| Telemetry event | `view-medications-stub` |

**Why a placeholder, not a hidden card:** the parent ticket lists this card explicitly. Hiding it would silently drop a documented capability and change the desktop layout from 5 cards to 4 (or break the visual rhythm). The placeholder communicates *"we know this matters; the data plumbing is in progress"* honestly.

### 3.5 Card 4 — Linked providers

| Field | Value |
|---|---|
| Title | `Linked providers` |
| Icon | `Stethoscope` (lucide-react) |
| State | **Placeholder** (no v1 data source) |
| Value | `—` |
| Micro-line | `Not yet tracked` |
| ARIA label | `Linked providers for {firstName} — not yet tracked` |
| On-tap | Renders inline stub message: `Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.` |
| Telemetry event | `view-providers-stub` |

**Why "Linked providers", not "Healthcare providers":** the link relationship (this provider is associated with this profile) is the noun the future feature will hang off. "Healthcare providers" reads as a directory; "Linked providers" reads as a per-profile list. The latter is more accurate to the v2 destination intent.

### 3.6 Card 5 — Pending requests

| Field | Value |
|---|---|
| Title | `Pending requests` |
| Icon | `Inbox` (lucide-react) |
| State | **Placeholder** (no v1 data source — the requests page exists but doesn't expose a per-profile pending count yet) |
| Value | `—` |
| Micro-line | `Not yet tracked` |
| ARIA label | `Pending requests for {firstName} — not yet tracked` |
| On-tap | Navigates to `ROUTES.requests?profileId={id}&profileName={firstName}` (the destination exists as a global route; the requests page can show all-profile or filtered-by-profileId per its own roadmap). Note: this is the **only placeholder card that navigates** — because the destination route is real even though the count isn't. The card still wears the placeholder visual treatment (em-dash, muted chrome) because the *count* is what's placeholder; the destination is fine. |
| Telemetry event | `view-requests` (note: navigates, so uses the live-style event id pattern, not `*-stub`) |

**Why "Pending requests" navigates while "Active medications" / "Linked providers" don't:** the requests destination route exists. Pretending it doesn't (by treating this card as a stub) would deny the user a real workflow they could complete today. The em-dash + "Not yet tracked" treatment is honest about the *count* being unknown; the navigating tap is honest about the *destination* being available.

### 3.7 Per-card summary table

| # | Card | State | Value (v1) | On-tap | Telemetry |
|---|---|---|---|---|---|
| 1 | Documents | Live (or Live-zero) | `{count}` or `0` | Navigate `/uploads?profileId=…` | `view-documents` |
| 2 | Recent activity | Live (or Live-zero) | relative-time string or `Just created` | Navigate `/timeline?profileId=…` | `view-activity` |
| 3 | Active medications | Placeholder | `—` | Inline 6-s stub message | `view-medications-stub` |
| 4 | Linked providers | Placeholder | `—` | Inline 6-s stub message | `view-providers-stub` |
| 5 | Pending requests | Placeholder | `—` | Navigate `/requests?profileId=…` | `view-requests` |

---

## 4. Tone & language rules

### 4.1 Inherited (PD-833 §5 + PD-870 §5.1)

These rules apply unchanged to the summary cards:

- **No exclamation marks.** Anywhere. Including ARIA labels and stub messages.
- **No emojis.** Anywhere.
- **Sentence case for titles, micro-lines, and stub messages.** `Documents`, not `DOCUMENTS`. `Active medications`, not `Active Medications`.
- **Present-active register.** `Add the first document for Sophia` (verb-first, present-active), not `A first document can be added` (passive) or `Adding the first document` (gerund).

### 4.2 Summary-card-specific additions

- **Card titles are 1–2 words max.** Single-noun titles (`Documents`, `Notes`) read as section labels; two-word titles (`Recent activity`, `Active medications`, `Linked providers`, `Pending requests`) carry the necessary qualifier without crowding the card. Three-word titles are reserved for cases where the qualifier is essential to disambiguate (none today).
- **Micro-lines are ≤ 8 words.** Longer micro-lines wrap to 2 lines on tablet, breaking the visual rhythm. The shipped strings (`On file for {firstName}`, `Last updated {date}`, `Not yet tracked`, `Nothing recorded yet`, `Add details to bring it to life`) are 4-7 words each.
- **Values are bare strings.** `12` not `12 docs`; `2 days ago` not `Last activity 2 days ago`. The card title + the value compose the meaning ("Documents → 12"); doubling the noun in the value crowds the card.
- **The placeholder value is exactly `—` (em-dash, U+2014).** Not `--`, not `…`, not `?`, not `N/A`. Em-dash reads as "intentionally absent" in editorial convention (used in tables for "no data available" without implying error). The ASCII double-hyphen `--` reads as "input pending" or "to be filled". `…` reads as "thinking / loading". `?` reads as "I don't know what to render here". `N/A` reads as "not applicable" which is wrong (the data *is* applicable; we just don't have it).
- **Stub messages use the second-person / referential pattern from PD-870 §6.** Not `This feature is on the way` (impersonal). Use either `{X} is on the way` or `You'll see {Y} here once available` (referential to the user). The verbatim strings in §3.4 / §3.5 follow this.
- **Stub messages always reference the profile by `{firstName}`.** This grounds the stub in the current page context (so the user knows the deferral applies to *their current task*, not a generic system message).
- **`Not yet tracked` is the canonical placeholder micro-line.** Not "Coming soon" (banned), not "Tracking coming soon" (variant), not "Available later" (vague), not "Not available" (reads as error). `Not yet tracked` is the temporally-honest version: it's not tracked *yet*, implying the design intent that it will be.

### 4.3 ARIA-label conventions

- **Live cards:** `View {value} {pluralised noun} on file for {firstName}` (Documents) or `View recent activity for {firstName}, last updated {date}` (Recent activity).
- **Live-zero cards:** `Add the first {noun} for {firstName}` — the ARIA label re-purposes from "view N" to "add the first" because the screen-reader user's most-likely intent on tapping a zero card is to start populating it.
- **Placeholder cards:** `{Title} for {firstName} — not yet tracked` — explicit about the not-yet-tracked state so the screen-reader user understands the tap won't navigate.
- **All ARIA labels include `{firstName}`** for the same reason as PD-870 §5.2 (page context that the page-level h1 would otherwise have to provide via association).

---

## 5. Placeholder pattern (extends PD-806 + PD-870 §6)

This section governs the v1 behaviour of the three placeholder cards (Active medications, Linked providers, Pending requests's count portion) and any future summary card whose v1 data source doesn't exist.

### 5.1 The pattern

Four constraints — three from PD-870 §6 / PD-806, one new for summary-card context:

1. **The card still renders.** The AC requires "visually complete" — five cards. Hiding placeholders would change the cards-row from 5-up to 2-up and silently drop documented capabilities.
2. **The value never lies.** The em-dash `—` is the explicit "not tracked yet" sentinel. The card never renders `0` for an untracked value — `0` is reserved for known-zero counts (Live-zero state, §3.1), and using it for unknown counts would be deceptive.
3. **The tap has a deterministic outcome.** Either inline stub message (medications, providers) or real navigation (pending requests). A tap that does nothing is the worst possible UX — see PD-870 §6.1 constraint 3.
4. **(New for summary cards.)** **The placeholder visual treatment is consistent across all three placeholder cards.** Same border, same background, same value typography, same micro-line. Variation by card would force the user to learn three different visual codes for the same conceptual state ("not tracked yet"); uniformity makes the pattern legible at a glance.

### 5.2 Inline stub message mechanics (medications + providers)

**On tap of a stub-only card:**

1. The card's onClick handler fires `trackHeroAction(<event>, telemetryContext)` with the card's `*-stub` event id (one call before the visual response, like PD-872's `share-profile-blocked` instrumentation).
2. A non-blocking inline message appears below the cards row:

   ```
   {Card-specific stub message verbatim from §3.4 / §3.5}
   ```

3. The message persists for 6 seconds, then unmounts. Only one stub message renders at a time (re-tapping any stub card resets the timer; tapping a different stub card replaces the message).
4. The message uses the same `<div role="status">` chrome as PD-870 §6.2 — soft border, muted background, body-copy text, no close button (auto-dismiss is the contract).

### 5.3 Why one shared message slot, not per-card slots

If each card had its own message slot, simultaneously-tapped cards would render simultaneously-visible stub messages, which would push the section stack downward by an unpredictable amount. Sharing one slot at the cluster level keeps the page geometry stable: at most one `<div role="status">` is ever in flight, and its height is bounded by the longest stub message string.

### 5.4 Why the navigating placeholder (Pending requests) doesn't render a stub message

`Pending requests` navigates to a real destination on tap. Adding a stub message *as well as* navigating would be redundant — the user has already left the page; the stub message would render as the page unmounts (visually, a flash). Navigating cards never render stubs. The em-dash + "Not yet tracked" wears the placeholder visual treatment for the *value*, but the *behaviour* is full-navigate.

### 5.5 Future scope for placeholder cards

When the medications / providers data sources land (post-PART-1), the only changes are to the per-card extractors in `ProfileSummaryCards.tsx`'s data layer:

```ts
// Before:
const medications = { state: "placeholder" as const };

// After:
const medications = { state: "live" as const, value: data.activeMedications.length };
```

The card chrome, the `PROFILE_SUMMARY_COPY` strings, the stub message, the ARIA label all stay; the state branch flips and the new live-state strings render. The stub message and the `*-stub` telemetry event become obsolete the moment the state flips — no other code in this file changes.

---

## 6. Telemetry contract

The summary cards extend the PD-872 / PD-874 telemetry seam pattern. Same payload shape, same dispatch mechanism (`console.info` v1 sink, pluggable to a real provider per PD-874 §3 Recipe E), same `HeroActionContext` (`{profileId, profileType}`).

### 6.1 New event ids (5)

Added to `src/lib/profile-detail/hero-telemetry.ts` as a new closed enum (one of two acceptable shapes — see §6.3 for the choice rationale):

```ts
export const SUMMARY_CARD_ACTION_IDS = [
  "view-documents",
  "view-activity",
  "view-medications-stub",
  "view-providers-stub",
  "view-requests",
] as const;
export type SummaryCardActionId = (typeof SUMMARY_CARD_ACTION_IDS)[number];
```

### 6.2 Event-trigger contract

| Event id | Fires when | Payload |
|---|---|---|
| `view-documents` | User taps Documents card (live or live-zero) | `{action, profileId, profileType, at}` |
| `view-activity` | User taps Recent activity card (live or live-zero) | same |
| `view-medications-stub` | User taps Active medications card | same |
| `view-providers-stub` | User taps Linked providers card | same |
| `view-requests` | User taps Pending requests card | same |

The telemetry helper (`trackHeroAction(...)` from `hero-telemetry.ts`) is reused as-is. Its signature already accepts any `HeroActionId | SummaryCardActionId` if the implementation widens the type — see §6.3.

### 6.3 Two acceptable shapes for the implementation

The implementation owner picks one of two shapes:

- **Shape A — One enum, one helper, one file.** Widen `HERO_ACTION_IDS` to include the 5 new ids (so it becomes 11 total). Rename the helper to `trackProfileDetailAction(...)`. Rename `HeroActionId` to `ProfileDetailActionId`. Compatibility shim: re-export `HeroActionId` and `trackHeroAction` as aliases. Pros: one telemetry surface, one analytics dashboard schema. Cons: rename-everywhere churn.

- **Shape B — Two enums, one helper, two files.** Add `SUMMARY_CARD_ACTION_IDS` as a sibling export in `hero-telemetry.ts` (or a new `summary-telemetry.ts`). Widen the helper signature to `(action: HeroActionId | SummaryCardActionId, context: HeroActionContext) => void`. Pros: zero rename churn; PD-874 docs stay valid; new module is self-contained. Cons: two enums for one analytics consumer to import.

**Recommendation: Shape B.** Lower blast radius, no PD-874 doc-update cost. The analytics consumer can import both arrays and concatenate at the dashboard layer if needed. PD-878 (this card surface's docs) ratifies whichever shape the implementation chooses.

### 6.4 What PD-877 must verify

PD-877 (cross-device QA) writes scenarios that:
- Open DevTools → Console.
- Tap each of the 5 cards in order on a seeded canonical profile.
- Assert the 5 expected breadcrumbs appear with `[hero-action] {action: '<id>', profileId: '...', profileType: '...', at: '<iso>'}` shape.
- Verify breadcrumbs fire **before** any navigation (the synchronous-handler contract from PD-872).
- Verify the placeholder cards' `*-stub` events fire even when the card has no destination.
- Verify the navigating placeholder (Pending requests) fires `view-requests` (not `view-requests-stub`) since it navigates.

---

## 7. Acceptance gate

PD-877 / PD-878 / the implementation owner must verify against this checklist before transitioning to Done. The checklist mirrors the parity gate established in PD-870 §7.

### 7.1 Implementation owner parity gate

- [ ] `src/components/profile-detail/ProfileSummaryCards.tsx` exists as a server component.
- [ ] `src/components/profile-detail/profile-summary-copy.ts` exists with `PROFILE_SUMMARY_COPY` matching Appendix B verbatim.
- [ ] `src/lib/profile-detail/hero-telemetry.ts` extended per §6 (Shape A or B).
- [ ] `page.tsx` composes `<ProfileSummaryCards profile={profile} />` between the hero `<section>` and the section `<section>` stack.
- [ ] `ProfileDetailShell.tsx` is **not** edited (the cards are not a slot; they are a child of `<main>` rendered by `page.tsx`).
- [ ] `<section>` wrapper for the cards has `aria-labelledby="profile-summary-heading"` and a visually-hidden `<h2 id="profile-summary-heading">Profile summary</h2>`.
- [ ] All 5 cards render across all 7 canonical seeds + the synthesized fallback (8 fixture shapes) without runtime errors.
- [ ] Documents card renders `0` for synthesized profiles (mock count map returns `0` for any non-seeded id).
- [ ] Recent activity card renders `Just created` when `profile.isNewlyCreated === true` (matches the existing pill on the hero).
- [ ] All 3 placeholder cards render `—` (em-dash, U+2014) and the muted card chrome.
- [ ] Stub-card tap renders `<div role="status">` with the verbatim message from §3.4 / §3.5; auto-dismisses at 6s; re-tap resets the timer.
- [ ] Pending requests card navigates to `/requests?profileId=…&profileName=…` (with URL-encoded `profileName`).
- [ ] Per-breakpoint layout matches §2.2 (1-col / 2-col / 5-col).
- [ ] Card titles match Appendix B verbatim.
- [ ] Card micro-lines match Appendix B verbatim.
- [ ] Card ARIA labels match Appendix B verbatim, with `{firstName}` interpolated from the prop.
- [ ] All telemetry events fire with the correct id per §6.2.

### 7.2 PD-877 (cross-device QA plan) parity gate

- [ ] Microcopy-parity scenario lists every string from Appendix B verbatim and tests for any deviation.
- [ ] Banned-strings sweep extends Appendix A.
- [ ] Placeholder visual scenario verifies the muted chrome + em-dash + "Not yet tracked" treatment is consistent across the 3 placeholder cards.
- [ ] Stub-message scenario covers the 6-second visible window + auto-dismiss + re-tap-reset cycle (with a reduced-motion variant that disables the fade if one exists).
- [ ] Documents-card live-zero scenario covers the synthesized profile path (count = 0 → "Nothing recorded yet" + "Add the first document for {firstName}" ARIA).
- [ ] Recent-activity scenario covers the relative-time formatter at 5 boundaries (Today / 1-6 days / 1 week / N weeks / N months / Over a year ago) + the `Just created` fallback.
- [ ] Per-breakpoint layout scenario verifies 1-col / 2-col / 5-col grids across mobile / tablet / desktop.
- [ ] Telemetry scenario verifies 5 distinct events fire with correct payloads + timing (synchronous, before navigation).
- [ ] Navigating-placeholder scenario verifies Pending requests fires `view-requests` (not `view-requests-stub`) and navigates correctly with `?profileId=…&profileName=…`.
- [ ] A11y scenario verifies the `<h2>` is screen-reader-readable but visually hidden, the `<section>` landmark is announced, and tap targets meet WCAG 2.5.5 (≥ 44×44px).

### 7.3 PD-878 (documentation) parity gate

- [ ] Documents the `PROFILE_SUMMARY_COPY` constant location, shape, and consumer list.
- [ ] Documents the three-card-state pattern (live / live-zero / placeholder) with state branch tables.
- [ ] Documents the placeholder pattern as an extension recipe (mirrors PD-874 Recipe B's stub-retirement structure for when medications / providers data lands).
- [ ] Documents the telemetry-extension shape choice (Shape A vs Shape B from §6.3) with rationale.
- [ ] Documents the relative-time formatter rules from §3.3 with an extension recipe for tuning the boundaries.
- [ ] Cross-links to this doc, PD-867, PD-870, PD-874.

---

## Appendix A — Banned strings (extends PD-864 §6, PD-870 Appendix A)

In addition to the strings already banned by PD-864 §6 + PD-870 Appendix A:

- `Coming soon`, `Coming in v2`, `Coming in version 2`, `Future release`, `Soon`, `Coming up` — variants of the temporal-deferral family. `Not yet tracked` is the only acceptable substitute for placeholder cards (per §4.2).
- `Loading…` as a card value. v1 cards are server-rendered; there is no loading state. If the future wires real data with client-side loading, the loading-state copy must be specified in a follow-up spec.
- `0 documents` as a card value. Use bare `0` per §4.2.
- `12 docs`, `12 files` as card values. Use bare `12` per §4.2.
- `Today!`, `Just now!` as recent-activity values. No exclamations per §4.1; `Today` and `Just now` (without the exclamation) are acceptable but the boundaries in §3.3 use `Today` only.
- `--` (ASCII double-hyphen), `?`, `N/A`, `null`, `undefined`, empty-string as placeholder card values. The em-dash `—` (U+2014) is the only acceptable placeholder value per §4.2.
- Title-case variants of the card titles: `Documents` (already lowercase-first by accident — keep it), `Recent Activity`, `Active Medications`, `Linked Providers`, `Pending Requests`. The shipped titles are sentence case per §4.1.
- `Manage` as the first word of any card title or micro-line. Banned per PD-870 §5.2 and inherited here.
- `Click to view`, `Tap to view`, `Click here for more` — gesture-instructional copy. The card's affordance is the tap; the title + value compose the meaning.

---

## Appendix B — Verbatim copy table (ready for `PROFILE_SUMMARY_COPY`)

This is the canonical string table. The implementation owner should copy it into `src/components/profile-detail/profile-summary-copy.ts` (separate module for the same reasons as PD-870 Appendix B — keeps the docs / QA import graph clean).

```typescript
export const PROFILE_SUMMARY_COPY = {
  landmark: {
    heading: "Profile summary",
  },
  cards: {
    documents: {
      title: "Documents",
      microLineLive: "On file for {firstName}",
      microLineZero: "Nothing recorded yet",
      ariaTemplateLive: "View {count} documents on file for {firstName}",
      ariaTemplateZero: "Add the first document for {firstName}",
    },
    recentActivity: {
      title: "Recent activity",
      microLineLive: "Last updated {date}",
      microLineZero: "Add details to bring it to life",
      valueZero: "Just created",
      ariaTemplateLive:
        "View recent activity for {firstName}, last updated {date}",
      ariaTemplateZero: "Add details for {firstName}",
    },
    activeMedications: {
      title: "Active medications",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Active medications for {firstName} — not yet tracked",
      stubMessage:
        "Medication tracking is on the way. We'll surface active prescriptions for {firstName} here once available.",
    },
    linkedProviders: {
      title: "Linked providers",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Linked providers for {firstName} — not yet tracked",
      stubMessage:
        "Provider linking is on the way. You'll see {firstName}'s connected doctors and clinics here once available.",
    },
    pendingRequests: {
      title: "Pending requests",
      microLine: "Not yet tracked",
      placeholderValue: "—",
      ariaTemplate: "Pending requests for {firstName} — not yet tracked",
      // Pending requests navigates; no stubMessage. Telemetry id is
      // `view-requests`, not `view-requests-stub`.
    },
  },
  recentActivity: {
    today: "Today",
    daysAgo: "{n} days ago",
    oneWeekAgo: "1 week ago",
    weeksAgo: "{n} weeks ago",
    monthsAgo: "{n} months ago",
    overAYearAgo: "Over a year ago",
  },
} as const;

export type ProfileSummaryCopy = typeof PROFILE_SUMMARY_COPY;
```

### Appendix B notes

- **B.1** — `ariaTemplate*` strings use the literal tokens `{firstName}`, `{count}`, `{date}` for interpolation. The implementation owner can re-use the `interpolate(template, vars)` helper already exported from `profile-hero-copy.ts` (re-export it from this module, or import directly — both are acceptable).
- **B.2** — `placeholderValue` is the em-dash character `—` (U+2014). It is **not** stored as `&mdash;` HTML entity (the constant is plain text; React renders it directly). If the file is opened in an editor that mangles non-ASCII characters, fall back to `String.fromCharCode(0x2014)` — but the source-of-truth is the literal character.
- **B.3** — `microLineZero` for `documents` and `recentActivity` cards softens the tone when the card has zero data. `microLine` for placeholder cards stays uniform across all three (`Not yet tracked`).
- **B.4** — Stub messages are full sentences (start with capital, end with period). Card titles, micro-lines, and zero-value strings are noun-phrases (no terminal punctuation). Same convention as PD-870 Appendix B B.3.
- **B.5** — The `recentActivity.*` keys are the relative-time format strings, separate from `cards.recentActivity.*` (which are the card's structural strings). The `{n}` token in `daysAgo`, `weeksAgo`, `monthsAgo` is interpolated by the same helper as `{firstName}`.
- **B.6** — `today` is rendered exactly as `Today` (not `Today!`, not `today`). Sentence case applies — first word of a value is capitalised even when the value is one word.
- **B.7** — Card-state → behaviour mapping (live / live-zero / placeholder routing to navigate / stub) is computed in `ProfileSummaryCards.tsx`, not in this constant. Constant stays presentation-only; behaviour stays in the component (same convention as PD-870 Appendix B B.5).
- **B.8** — The `landmark.heading` string `Profile summary` is the visually-hidden `<h2>` per §2.1. Implementation can apply the existing `sr-only` Tailwind class (or the project's equivalent visually-hidden utility) to the `<h2>` element.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-876 | Initial draft. Surface-shape decision (Option B — separate row between hero and section stack, inside `<main>`, not registered in `section-registry.ts`). Five card specs with three card states (live / live-zero / placeholder). Per-card content rules including the em-dash placeholder convention, the relative-time formatter for Recent activity, and the navigating-placeholder exception for Pending requests. Placeholder pattern extending PD-870 §6 (declarative-stub) with one-shared-message-slot rule and `*-stub` telemetry. Telemetry contract extending PD-872's `HERO_ACTION_IDS` seam with 5 new ids and Shape A vs Shape B implementation guidance. Banned-strings extension covering placeholder-value variants, gesture-instructional copy, title-case variants, and temporal-deferral language. Verbatim copy table for `PROFILE_SUMMARY_COPY`. Acceptance gates for implementation owner, PD-877 (QA), and PD-878 (docs). |
