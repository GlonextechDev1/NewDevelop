# PD-855 — Profile Detail Page Microcopy & Tone Guide (Capstone)

> **Canonical entry point** for profile-detail page-chrome microcopy.
>
> **Parent story:** [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851).
> **This subtask:** [PD-855 — Write Microcopy and Guidance for Profile Detail Page](https://glonextech.atlassian.net/browse/PD-855). §F is the **consolidation capstone** for PD-855. §B/§C/§D/§E are the scoped specs; this document is the single-page index + cross-cutting-rules authority.
>
> **Do not re-read §B/§C/§D/§E when searching for a rule.** Use this guide's §3–§8 (master rule tables), §9 (verbatim copy index), and §10 (retirement accounting). Sibling specs are the authority for per-surface rationale and rejected alternatives; this guide is the authority for everything that spans more than one surface.
>
> **Sibling scoped specs:**
>
> - [§B — `not-found.tsx` microcopy](./pd-855-not-found-copy.md) — single-CTA chrome failure state.
> - [§C — `error.tsx` microcopy](./pd-855-error-copy.md) — dual-CTA error-boundary state with `reset()` contract.
> - [§D — `loading.tsx` microcopy](./pd-855-loading-copy.md) — skeleton-based suspending state; owns the only live region.
> - [§E — Section registry + `SectionStub` microcopy](./pd-855-section-registry-copy.md) — happy-path section stack; owns the 8 registry strings + `STUB_NOTE`.
>
> **Upstream context retired by this document:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) §6 — provisional copy table. Fully retired by §10 below.
>
> **Happy-path microcopy (owned outside PD-855 but indexed here for reviewers):**
>
> - [PD-870 — Profile hero copy](./pd-870-profile-hero-copy.md) — owns the `<h1>` inside `ProfileHero`, quick-action labels, identity badges.
> - [PD-876 — Profile context summary copy](./pd-876-profile-context-summary-copy.md) — owns the summary-card microcopy above the section stack.
> - [PD-883 — Personal Information section copy](./pd-883-personal-info-section-copy.md) — owns the body of the first graduated section.

---

## §1 — Purpose and scope

### 1.1 What this document is

- The **single entry point** for reviewers, QA engineers, and authors making changes to the profile-detail page-chrome.
- The **canonical ratification** of cross-cutting rules (rules that span §B, §C, §D, and §E).
- The **master index** of every user-facing string owned by PD-855, linking back to its scoped spec.
- The **retirement accounting** for PD-864 §6's provisional copy table.

### 1.2 What this document is NOT

- **Not a new source of truth for any individual string.** Every string rendered on the page-chrome is ratified in exactly one scoped spec's Appendix A (§B/§C/§D/§E). This guide cites those tables; it does not duplicate them.
- **Not a rationale store.** Rejected-alternatives tables, tone-of-voice analyses, and per-string decisions live in their scoped specs. This guide links; it does not copy.
- **Not an implementation reference.** Source-file layouts, component boundaries, and ADRs live in the architecture-docs (PD-864, PD-867, PD-884). This guide is strictly about user-facing copy.
- **Not a replacement for the siblings.** If a rule appears only in one scoped spec (e.g. §C's `reset()` behaviour invariants, §D's `prefers-reduced-motion` contract), this guide notes it as scope-local and defers.

### 1.3 Consumers

| Ticket / Audience | How they consume this guide |
|---|---|
| **PD-856 (cross-device QA)** | Primary consumer. §4 banned-strings list → grep target; §9 verbatim copy index → drift-catcher; §11 reviewer checklist → test-plan spine. |
| **Code reviewers touching `(protected)/family-vault/[profileId]/*`** | §11 reviewer checklist; §3 tone rules; §9 verbatim index. |
| **Future PD-879 authors** (section graduations) | §2 cross-state matrix row "stub-to-real graduation"; §E §2.3 anti-churn rule; §9 verbatim row 9. |
| **PD-893 authors** (tab nav) | §2 matrix row "telemetry policy"; §E §2.4 registry dual-render note; §8 registry-length-parity invariant. |
| **Future chrome-state authors** (new states under PD-866 backend integration, etc.) | §5 breadcrumb-echo decision tree; §6 live-region policy; §11 author-time checklist. |
| **Product reviewers / designers** | §3 tone rules; §4 banned list; §5 breadcrumb-echo rule; §10 retirement table. |

### 1.4 How to use this document

- **Searching for a single string?** Go to §9 → click through to the scoped spec's Appendix A.
- **Adding a new string?** Run through §11 (author-time checklist) before drafting.
- **Reviewing a PR?** Run through §12 (reviewer checklist).
- **Debating a tone choice?** Check §3 (rules) and §4 (bans); if your case isn't covered, file an amendment against PD-855 §F, not against the scoped spec.
- **Tracing a PD-864 §6 row?** Go to §10 (retirement accounting).

---

## §2 — Master cross-state chrome matrix

This is the canonical 24-dimension matrix across the four page-chrome surfaces. It is the single source of truth for how the surfaces compare. Row ordering is thematic: component kind → layout → text → behaviour → a11y → process.

| # | Dimension | §B Not-found | §C Error | §D Loading | §E Section stack |
|---|---|---|---|---|---|
| 1 | Component kind | Server | Client (`"use client"`) | Server | Mixed (page = server; `SectionStub` = server; `PersonalInformationSection` = client) |
| 2 | Trigger | `notFound()` called by `page.tsx` on null lookup | Thrown `Error` / `ApiError` / `ZodError` inside `page.tsx` or a child server component | `page.tsx` is suspending (awaiting data) | Happy-path render — no special trigger |
| 3 | Root element | `<main>` | `<main>` | `<div>` (avoids landmark duplication during transition) | `<section>` × 4 (inside shell's `<main>`) |
| 4 | Max-width | `max-w-2xl` (narrow incident) | `max-w-2xl` (narrow incident) | `max-w-6xl` (shape mirror) | Inherits shell's `max-w-6xl` |
| 5 | User-visible text? | Yes | Yes | No | Yes (9 strings) |
| 6 | AT-only text? | No | No | Yes (`aria-label="Loading profile"`) | No |
| 7 | Breadcrumb present? | Yes (2 crumbs) | Yes (2 crumbs) | Skeleton only (no text) | n/a (owned by shell, above the stack) |
| 8 | Heading | `<h1>` `Profile not found` | `<h1>` `We couldn't load this profile` | — (no heading) | `<h2>` × 4; `<h1>` is owned by hero |
| 9 | Terminal breadcrumb text | `Profile not found` | `Profile error` | n/a | n/a |
| 10 | Breadcrumb-echo rule | Verbatim-echo | Compressed-echo (`Profile <state>`) | n/a | n/a |
| 11 | CTA count | 1 primary (vault) | 2 (retry primary + vault outline) | 0 | 0 (headings are not CTAs) |
| 12 | Live-region role | None | None | `role="status"` (exclusive) | None |
| 13 | Dev observability | None | `console.error("[profile-detail] segment error", error)` in `useEffect` | None | None |
| 14 | User-facing telemetry | Zero | Zero | Zero | Zero at v1 (PD-893 nav telemetry deferred) |
| 15 | Sentence-case rule | Yes (`Family Vault` carve-out) | Yes (`Family Vault` carve-out) | Yes (`Loading profile`) | Yes (no carve-outs — no proper nouns in v1 labels) |
| 16 | Curly-apostrophe strings | Yes (`couldn't` in subline) | Yes (`couldn't` in heading) | None | None |
| 17 | `Loading…` ban | Yes (banned in DOM) | Yes (banned in DOM) | Yes (banned; **no `sr-only` carve-out**) | Yes (banned) |
| 18 | `Coming soon`-family ban | Yes | Yes | Yes | Yes (called out explicitly — stub copy is highest drift risk) |
| 19 | Ticket-IDs-in-DOM ban | Implicit | Implicit | Implicit | **Explicit** — codified by §E §3.9; `STUB_NOTE` patched |
| 20 | Reduced-motion behaviour | Static (no animation) | Static (no animation) | Skeletons static when `prefers-reduced-motion: reduce` | Static (no motion on any element) |
| 21 | Typical lifetime | Persistent until navigation | Persistent until retry or navigation | Transient (< 500 ms target) | Persistent until navigation |
| 22 | Description-below-heading pattern | No (subline inside card) | No (subline inside card) | n/a (no heading) | **Yes** — canonical pattern established |
| 23 | Stub-to-real graduation rule | n/a | n/a | n/a | **Yes** — heading and description stay verbatim; only registry `Component` pointer changes |
| 24 | Source-file patches shipped by PD-855 | None (ratification only) | None (ratification only) | None (ratification only) | **`STUB_NOTE` literal update** in `SectionStub.tsx` |

### 2.1 Matrix ratification

This matrix is **authoritative**. If any future chrome-state (or any future section) is added, it must map cleanly to one of the columns above, or PR review requires a matrix amendment filed against this document.

### 2.2 Structural siblings

Note from the matrix rows 3–4: §B and §C share a **"narrow incident card"** shape (both `<main>` + `max-w-2xl`); §D is a **"shape-mirror skeleton"** (wide + `<div>` root); §E is the happy-path content scaffold. These three shape classes are the full chrome-surface taxonomy. Any new chrome surface must choose one of them (or argue for a fourth in §F's amendment process).

---

## §3 — Master tone rules

Rules that apply to **every** user-facing string owned by PD-855. Derived from §B §4, §C §4, §D §4, §E §4. Each rule cites its originating spec for rationale depth.

### 3.1 Casing rules

| Rule | Applies to | Carve-outs | Originating spec |
|---|---|---|---|
| Sentence case for headings, sublines, CTAs, breadcrumbs, labels, descriptions | All page-chrome strings | **`Family Vault`** stays Title Case when referring to the product surface (breadcrumb, CTA, subline mention in §B/§C) | §B §4.2 · §C §4.3 |
| Sentence case for section labels | All 4 section labels in `PROFILE_SECTIONS` | None in v1 (no labels contain proper nouns) | §E §4.2 |
| No all-caps, no small-caps, no shouty casing | Every string | None | §B §4.1 (inherited from PD-833) |

**One-rule summary**: *sentence case everywhere; `Family Vault` stays Title Case.*

### 3.2 Punctuation rules

| Rule | Applies to | Originating spec |
|---|---|---|
| **Curly apostrophe `U+2019`** in contractions | Every contraction in DOM | §B §3.2 · §C §3.1 |
| No straight apostrophe `U+0027` in contractions | Every contraction in DOM | §B §3.2 · §C §3.1 |
| Terminal period required on sublines, descriptions | Sublines (§B §3.2, §C §3.2), section descriptions (§E §3.2–§3.8), `STUB_NOTE` (§E §3.9) | §E §4.2 |
| No terminal period on headings, labels, button labels, breadcrumbs | `<h1>` / `<h2>` / `<Button>` / breadcrumb crumbs across all states | §B §3.1 · §C §3.1 · §E §3.1 |
| No exclamation marks anywhere | Every string (including `aria-label`) | §B §4.1 (inherited from PD-833) |
| No ellipsis `U+2026` or `...` in visible DOM or attributes | Every string including `aria-label` on loading | §D §4.3 (`sr-only` carve-out retracted) |

### 3.3 Voice and register rules

| Rule | Applies to | Originating spec |
|---|---|---|
| Present-active register | Every user-visible string | §B §4.2 · §C §4.3 |
| No passive voice ("could not be loaded", "was removed") | Sublines, error messages, stub notes | §B §3.2 · §C §3.1 |
| No conditional register ("if the profile had existed") | Sublines | §B §3.2 · §C §3.1 |
| **"On our side" blame ownership retained** (§C subline) | Error subline only | §C §3.2 — not propagated to other surfaces |
| No first-person product voice in labels or descriptions (`Your`, `We've`, `Our`) | Section labels + descriptions | §E §4.2 |
| No possessive `your` in descriptions | Section descriptions (profiles are co-owned) | §E §4.2 |

### 3.4 Length rules

| Rule | Applies to | Originating spec |
|---|---|---|
| Section labels ≤ 3 words | `PROFILE_SECTIONS[].label` | §E §4.2 — calibrated for PD-893 tab-strip dual-render |
| Section descriptions ≤ 80 chars | `PROFILE_SECTIONS[].description` | §E §4.2 — mobile-width wrap target |
| Breadcrumb crumbs ≤ ~20 chars | Terminal breadcrumbs; rule-driven to §5's compressed-echo switch | §C §3.6 |
| Sublines ≤ 2 sentences | §B subline, §C subline | §B §3.2 (two-sentence split rationale) |

### 3.5 Source-of-truth rules

| Rule | Applies to | Originating spec |
|---|---|---|
| Single source of truth per string via `as const` constant or registry entry | All page-chrome strings | §B §4.3 · §C §4.3 · §D §4.4 · §E §4.3 |
| No inline string literals in JSX | All page-chrome components | §B §4.3 · §C §4.3 · §E §4.3 |
| Label + description stay verbatim across stub → real graduation | Section registry | §E §2.3 |
| Happy-path copy for a section and its stub use the exact same `<h2>` / `<p>` | Section registry ↔ section body components | §E §2.3 |

### 3.6 No-leak rules

| Rule | Applies to | Originating spec |
|---|---|---|
| **No ticket IDs in user-visible DOM** (regex `/PD-\d+/` is banned) | Every string | §E §3.9 (codification); implicit elsewhere |
| No implementation-detail leak (HTTP status, backend service names, stack traces) | Error screens especially; applies everywhere | §C §4.2 |
| No stringified `Error` objects, no `error.digest` exposure | Error screens | §C §4.2 |
| No `console.*` calls with user-facing strings | Runtime code | §C §4.4 (dev-observability breadcrumb carve-out for §C only) |

### 3.7 Scope-local rules (cross-referenced but not ratified here)

| Rule | Owning spec | Why it's scope-local |
|---|---|---|
| React error-boundary `reset()` contract | §C §5.1 | Applies only to error state; not a page-chrome-wide rule |
| `role="status"` exclusivity on loading | §D §6.1 | Reified in §6 below as a cross-cutting *policy*, but its behavioural invariants (implicit `aria-live="polite"`, `aria-atomic="true"`) live in §D |
| `prefers-reduced-motion` skeleton handling | §D §6.6 | Applies only to skeleton-animation elements |
| Auto-focus strategy for error CTA | §C §6.4 | Per-surface; not page-wide |

---

## §4 — Master banned-strings list

Greppable master list, compiled from §B §4.1/§4.2, §C §4.1/§4.2, §D §4.1/§4.2/§4.3, §E §4.1/§4.2. **PD-856's banned-strings grep target is this list, not the individual specs' lists.**

Format: each row has a concrete token pattern (literal, regex, or character), its scope, and the originating spec.

### 4.1 Banned in every user-visible DOM text

| # | Banned token | Notes | Originating spec |
|---|---|---|---|
| 1 | `!` (exclamation mark) | Including inside `aria-label` | §B §4.1 |
| 2 | Any emoji (U+1F000–U+1FAFF, U+2600–U+27BF) | Including ⚠️ / 🚫 / 🔍 / 😢 | §B §4.1 |
| 3 | `Coming soon` / `coming soon` | Case-insensitive | §B §4.1 · §E §4.2 |
| 4 | `Check back soon` / `check back soon` | Case-insensitive | §E §4.2 |
| 5 | `On the way` / `on the way` (as a promise) | Case-insensitive | §E §4.2 |
| 6 | `Building this now` / `building this now` | Case-insensitive | §E §4.2 |
| 7 | `Coming in a later release` / `in a later release` | Case-insensitive | §E §4.2 |
| 8 | `TODO` / `TBD` / `FIXME` | Case-insensitive | §B §4.1 |
| 9 | `Oops` / `Oh no` / `Uh oh` / `Yikes` / `Whoops` | Case-insensitive | §C §4.2 |
| 10 | `Sorry` / `sorry` | Case-insensitive (as an opener — "we're sorry") | §C §4.2 |
| 11 | `Please ` + imperative verb (`Please check`, `Please try`, `Please contact`) | Case-insensitive prefix | §B §4.1 · §C §4.2 |
| 12 | `404`, `500`, `502`, `503` (as standalone numbers) | HTTP status leak | §B §4.1 · §C §4.2 |
| 13 | `Internal Server Error` / `Bad Gateway` / `Service Unavailable` | HTTP status wording | §C §4.2 |
| 14 | `Not Found` (capital N on `Found`) | HTTP-phrase form | §B §4.1 |
| 15 | Stack-trace patterns (regex `at .+:\d+:\d+`) | Error leak | §C §4.2 |
| 16 | `Stringified Error` object markers (`Error: `, `TypeError: `, `ZodError:`) | Error leak | §C §4.2 |
| 17 | `Please contact support` / `Contact support` / `Reach out to the team` | No support channel at v1 | §C §4.2 |
| 18 | `Check your internet` / `Check your connection` | Can't distinguish cause | §C §4.2 |
| 19 | `Retrying in N…` / `Almost there` / countdown patterns | Auto-retry UX not in v1 | §C §4.2 |
| 20 | `Loading…` / `Loading ...` (three dots) / `Loading .` (any ellipsis form) | Including in `aria-label` | §D §4.3 (`sr-only` carve-out retracted) |
| 21 | Cute loading phrases (`Polishing the vault`, `Fetching your family`, `Just a moment`, `Hold on tight`) | Register ban | §D §4.2 |
| 22 | `Please wait` | Infantilising | §D §3.1 |
| 23 | `Fetching` / `Retrieving` (as user-facing verbs) | Technical register leak | §D §3.1 |
| 24 | `Profile #<id>` as heading text | Id-as-heading ban | §B §4.1 |
| 25 | `/PD-\d+/` (any Jira ticket reference) | Regex target | §E §3.9 |
| 26 | `your` in a possessive sense within section descriptions | Profiles are co-owned | §E §4.2 |
| 27 | `Your` / `We` / `Our` at the start of section labels | First-person product voice ban | §E §4.2 |
| 28 | `Loaded` / past-tense in `aria-label` on live region | Loading is in-progress | §D §3.1 |

### 4.2 Scope carve-outs

These tokens are **allowed in specific contexts**, with explicit justification:

| Token | Allowed where | Rationale | Not allowed elsewhere |
|---|---|---|---|
| `Family Vault` (Title Case) | Breadcrumb root, CTA labels, subline mentions, hero context | Proper-noun product surface | Everywhere else defaults to sentence case |
| `on our side` | §C subline only | Deliberate blame-ownership gesture (§C §3.2) | Not propagated to §B, §D, or §E |
| `console.error("[profile-detail] segment error", error)` | §C `useEffect` only | Dev-observability breadcrumb (not user-facing) | Would be user-facing in any rendered DOM context |
| `—` em-dash (U+2014) | Sublines, section descriptions (as punctuation), inline notes | Standard typography | Not in ticket-like suffixes (`— owned by PD-879` retired) |
| `couldn't` / `can't` / `don't` (curly-apostrophe form) | Sublines, headings where natural | §3.2 curly-apostrophe rule | Never with straight apostrophe |

### 4.3 Retired carve-outs

These were **formerly** discussed as possible carve-outs and are now explicitly **not permitted**:

| Former carve-out proposal | Current status | Retirement source |
|---|---|---|
| `Loading…` in `sr-only` live-region text | **Retracted** — `aria-label="Loading profile"` is the only permitted loading announcement, ellipsis-free | §D §4.3 |
| `— owned by PD-879.` in `STUB_NOTE` | **Retired** — Jira ticket references banned from DOM | §E §3.9 |
| Exclamation marks in "celebratory" contexts | Never allowed — the product has no chrome-level celebrations | §B §4.1 |

---

## §5 — Master breadcrumb-echo rule

Decision tree for authoring any future page-chrome breadcrumb terminal crumb.

```
Is the page-chrome state a failure state (not-found, error, etc.)?
  │
  ├─ No  → Use the content subject as the terminal crumb
  │         (e.g. happy-path: profile name)
  │         This is owned by PD-867 shell, not PD-855.
  │
  └─ Yes → Count the words in the state's <h1> conversational form:
            │
            ├─ ≤ 3 words  → Use <h1> text VERBATIM as breadcrumb
            │                 ("Profile not found" → "Profile not found")  §B §3.5
            │
            └─ > 3 words  → Use compressed label of form "Profile <state>"
                             ("We couldn't load this profile" → "Profile error")  §C §3.6
                             where <state> is a ≤ 2-word state label
                             (e.g. "error", "unavailable", "restricted")

Additional invariants:
  • Breadcrumb text should be ≤ ~20 characters for uppercase typography
  • Breadcrumb must carry aria-current="page"; non-focusable
  • Heading-echo means the user hears the same state label in both
    the breadcrumb-navigation announcement and the <h1> announcement
```

### 5.1 Examples applied

| State | `<h1>` text | Word count | Rule | Breadcrumb terminal |
|---|---|---|---|---|
| Not-found (§B) | `Profile not found` | 3 | Verbatim-echo | `Profile not found` |
| Error (§C) | `We couldn't load this profile` | 5 | Compressed-echo | `Profile error` |
| Loading (§D) | — | — | n/a (no heading, no visible breadcrumb text) | — |
| Hypothetical future: "access revoked" | `You no longer have access to this profile` | 8 | Compressed-echo | `Access revoked` |
| Hypothetical future: "maintenance mode" | `We're performing maintenance` | 3 | Verbatim-echo → `We're performing maintenance` (19 chars — within 20-char ceiling) | `We're performing maintenance` |

### 5.2 Why two rules

Short headings can be compressed *and* be informative as-is (e.g. `Profile not found` is both the conversational form and the state label). Long headings must compress because they exceed the breadcrumb's typographic budget (~20 chars of uppercase tracking). Forcing one rule across all cases would either bloat the breadcrumb (verbatim-only) or strip context from the short states (compressed-only).

---

## §6 — Master live-region role policy

**`role="status"`** is the **only live-region role** rendered anywhere on the profile-detail page. It is **exclusive to the loading state** (§D). Reiterated:

| Surface | Live-region role | Why |
|---|---|---|
| §B not-found | None | Static route-render content — the `<h1>` is announced via normal route-change behaviour; adding `role="alert"` would cause AT to re-announce on every re-render |
| §C error | None | Same as §B; the error "happens" through the route, not as a dynamic update inside an existing page |
| §D loading | **`role="status"`** | The only transient announcement — AT queues the `aria-label="Loading profile"` and the region unmounts cleanly when the shell mounts |
| §E section stack | None | Static content; headings carry implicit section naming |

### 6.1 `role="alert"` is banned page-wide

No chrome state uses `role="alert"`. If a future feature introduces a live alert (e.g. "session expiring in 2 minutes"), that feature owns a new microcopy spec and must justify `role="alert"` against this policy.

### 6.2 Implicit ARIA attributes

From WAI-ARIA 1.2, `role="status"` implies `aria-live="polite"` and `aria-atomic="true"`. Explicit declaration is allowed but redundant. §D leaves them implicit, which is the ratified pattern.

### 6.3 One live region at a time

`document.querySelectorAll('[role="status"], [role="alert"]').length` must equal:

- `1` during the loading state
- `0` during every other state

This is PD-856 gate L3 + a cross-cutting invariant.

---

## §7 — Master telemetry policy on chrome

**Zero user-facing telemetry on any page-chrome state.** This is a cross-cutting rule.

| Surface | User-facing telemetry | Dev observability |
|---|---|---|
| §B not-found | None | None |
| §C error | None | `console.error("[profile-detail] segment error", error)` in `useEffect` — dev-only breadcrumb |
| §D loading | None | None |
| §E section stack | None | None |

### 7.1 Rationale (consolidated)

- Chrome states are **defensive surfaces** (failure states) or **structural scaffolds** (headings + descriptions + stubs). Users don't *choose* to land on them; measuring them as actions is category-error.
- The signals we *would* want (how often do profile lookups fail? how long do backend reads take?) belong at the **server-side throw site** (inside `getProfileById`, the API client, or the route resolver), not at the client-side render.
- Keeping chrome analytics-quiet keeps happy-path telemetry audits clean. `[hero-action]` and its sibling action-ID namespaces stay free of chrome-state noise.

### 7.2 Future telemetry (deferred, not ratified here)

- **Server-side error observability** — a future ticket (candidate PD-903 or dedicated observability story) may log at the throw site. Client-side chrome telemetry remains out of scope.
- **PD-893 tab-navigation telemetry** — when Block C lands, tab clicks will fire events. That is **not** a chrome-state telemetry; it is section-navigation telemetry and is governed by PD-893's own microcopy + telemetry spec (out of scope for PD-855).
- **Loading-duration percentiles** — may emerge from server-side timing, never from `loading.tsx` render hooks.

### 7.3 The dev-observability carve-out (§C only)

`error.tsx` carries one `console.error` on mount. This is:

- **Not user-facing** — browser console only
- **Not a telemetry replacement** — a breadcrumb, not a durable event
- **A bridging measure** — superseded when server-side error observability lands
- **Explicitly out of scope for the banned-strings grep** — §4 applies to rendered DOM text, not console output

No other chrome state carries this pattern. `not-found.tsx`, `loading.tsx`, and `section-registry.ts` have no equivalent breadcrumb (and should not gain one without a microcopy amendment).

---

## §8 — Master registry-length-parity invariant

`SECTION_REGISTRY.length` (canonically `PROFILE_SECTIONS.length` in `section-registry.ts`) controls multiple downstream counts. They must all stay in sync. Drift is a maintenance bug; PD-856 has gates for each.

### 8.1 The invariant

```
PROFILE_SECTIONS.length
  === loading.tsx's section-skeleton count (Array.from({ length: N }))
  === page.tsx's rendered <section> count
  === page.tsx's rendered <h2> count
  === (future) PD-893's tab-nav item count
```

### 8.2 At v1

All counts = `4`.

### 8.3 When to update

When any ticket adds or removes a section:

1. Update `PROFILE_SECTIONS` in `section-registry.ts` (authoritative source).
2. Update the `Array.from({ length: N })` literal in `loading.tsx` to match.
3. Verify `page.tsx` iterates the registry (no hardcoded section count). PD-867 already does this correctly.
4. File a §E Appendix A amendment adding the new label + description rows.
5. (Future) Update PD-893's tab-nav contract.
6. PD-856's matching gates re-run: §E G5/G6/G7/G17, §D L7/L20.

### 8.4 QA gates covering this invariant

| Gate | Spec | Scope |
|---|---|---|
| §D L7 | Loading | Exactly 4 section skeletons rendered |
| §D L20 | Loading | `SECTION_REGISTRY.length === Array.from.length` |
| §E G5 | Sections | Exactly 4 `<section>` inside `<main>` |
| §E G6 | Sections | Exactly 4 `<h2>` in registry order |
| §E G17 | Sections | Cross-link to §D L7/L20 |

---

## §9 — Master per-surface verbatim copy index

All user-facing strings owned by PD-855. For rationale, always follow the per-spec link.

| Surface | Key | Verbatim text | Owner spec | Appendix A row |
|---|---|---|---|---|
| §B not-found | `heading` | `Profile not found` | [§B](./pd-855-not-found-copy.md#appendix-a--verbatim-copy-table) | 1 |
| §B not-found | `subline` | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` | [§B](./pd-855-not-found-copy.md#appendix-a--verbatim-copy-table) | 2 |
| §B not-found | `ctaLabel` | `Back to Family Vault` | [§B](./pd-855-not-found-copy.md#appendix-a--verbatim-copy-table) | 3 |
| §B not-found | `breadcrumbVault` | `Family Vault` | [§B](./pd-855-not-found-copy.md#appendix-a--verbatim-copy-table) | 4 |
| §B not-found | `breadcrumbCurrent` | `Profile not found` | [§B](./pd-855-not-found-copy.md#appendix-a--verbatim-copy-table) | 5 |
| §C error | `heading` | `We couldn't load this profile` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 1 |
| §C error | `subline` | `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 2 |
| §C error | `retryLabel` | `Try again` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 3 |
| §C error | `vaultLabel` | `Back to Family Vault` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 4 |
| §C error | `breadcrumbVault` | `Family Vault` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 5 |
| §C error | `breadcrumbCurrent` | `Profile error` | [§C](./pd-855-error-copy.md#appendix-a--verbatim-copy-table) | 6 |
| §D loading | `aria-label` | `Loading profile` | [§D](./pd-855-loading-copy.md#appendix-a--verbatim-copy-table) | 1 |
| §E sections | `personal-information.label` | `Personal information` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 1 |
| §E sections | `personal-information.description` | `Identity, contact details, and demographic information.` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 2 |
| §E sections | `medical-records.label` | `Medical records` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 3 |
| §E sections | `medical-records.description` | `Uploaded clinical documents, sorted by date and category.` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 4 |
| §E sections | `health-timeline.label` | `Health timeline` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 5 |
| §E sections | `health-timeline.description` | `Chronological view of medical events, appointments, and milestones.` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 6 |
| §E sections | `shared-access.label` | `Shared access` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 7 |
| §E sections | `shared-access.description` | `Caregivers, providers, and family members with access to this profile.` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 8 |
| §E sections | `STUB_NOTE` | `Section not yet implemented.` | [§E](./pd-855-section-registry-copy.md#appendix-a--verbatim-copy-table) | 9 |

### 9.1 Index totals

- **Total PD-855-owned user-facing strings:** 21
- §B not-found: 5 strings
- §C error: 6 strings
- §D loading: 1 string (AT-only)
- §E section stack: 9 strings (8 registry + 1 stub)

### 9.2 Not owned by PD-855

For completeness, the page renders **other** microcopy owned by sibling tickets (out of PD-855 scope):

| Surface | Owner ticket |
|---|---|
| `ProfileHero` `<h1>` and content | PD-870 |
| `ProfileHeroQuickActions` labels and tap-stubs | PD-870 |
| `ProfileSummaryCards` labels and tap-stubs | PD-876 |
| `PersonalInformationSection` body (field labels, tap-stubs) | PD-883 |
| Happy-path breadcrumb terminal crumb (profile name) | PD-870 (via hero ownership of the profile name) |

If a cross-device QA scenario grep matches something not in §9's table, the hit is owned by one of the five tickets in §9.2 and should be traced against that ticket's Appendix A — not against this guide.

---

## §10 — PD-864 §6 retirement accounting

Complete ledger of every row PD-864 §6's provisional copy table originally ratified, where it now lives, and whether the text changed during retirement.

| PD-864 §6 row / key | Successor spec | Successor row | Text change during retirement? |
|---|---|---|---|
| `notFound.h1` | §B | 1 | No |
| `notFound.subline` | §B | 2 | No |
| `notFound.cta` | §B | 3 | No |
| `error.h1` | §C | 1 | No |
| `error.subline` | §C | 2 | No |
| `error.retry` | §C | 3 | No |
| `error.vault` | §C | 4 | No |
| `loading.label` | §D | 1 | No |
| `stub.note` | §E | 9 | **Yes** — from `Section not yet implemented — owned by PD-879.` to `Section not yet implemented.` |
| `breadcrumb.familyVault` | §B §3.4 + §C §3.5 (dual-owned) | — | No (text unchanged; ownership consolidated here) |
| `breadcrumb.profile` (happy-path) | PD-870 (hero ownership of profile name) | n/a | Not PD-855 scope |
| `sections.personal-information.label` (implicit) | §E | 1 | No |
| `sections.personal-information.description` (implicit) | §E | 2 | No |
| `sections.medical-records.label` (implicit) | §E | 3 | No |
| `sections.medical-records.description` (implicit) | §E | 4 | No |
| `sections.health-timeline.label` (implicit) | §E | 5 | No |
| `sections.health-timeline.description` (implicit) | §E | 6 | No |
| `sections.shared-access.label` (implicit) | §E | 7 | No |
| `sections.shared-access.description` (implicit) | §E | 8 | No |

### 10.1 Retirement summary

- **Every row in PD-864 §6 is accounted for.**
- **Only one row's text changed**: `stub.note` (retirement of the `— owned by PD-879.` clause; §E §3.9 rationale).
- **One row (`breadcrumb.familyVault`) is dual-owned** between §B and §C — intentional; both states use the same shared root crumb. §F leaves this dual ownership in place (rather than forcibly consolidating here) because both specs genuinely render it.
- **One row (`breadcrumb.profile`) is out of PD-855 scope**: the happy-path terminal crumb is the profile name, owned by PD-870 via `ProfileHero`.

### 10.2 PD-864 §6 reduction

After this guide publishes, PD-864 §6 transitions to a **purely-structural** ADR section. Reviewers reading PD-864 §6 should find:

- A pointer to this guide as the microcopy authority.
- Structural rules (where strings live in the DOM, ownership of headings, etc.) — kept.
- The copy table itself — **removed** (or kept as a historical reference with a "retired by PD-855 §F" banner).

§G (consistency sweep) will decide whether to patch PD-864 §6 in the same turn. Not blocking §F publication.

---

## §11 — Author-time checklist

Use this before authoring or editing any profile-detail page-chrome string.

- [ ] **Identify the surface** — is this §B / §C / §D / §E? If none, you are out of PD-855 scope; file against the correct ticket.
- [ ] **Find the owning spec** — §B / §C / §D / §E — and read its §3 (per-string spec) and §4 (tone gates).
- [ ] **Apply §3 (master tone rules)** — sentence case, curly apostrophes, present-active register, terminal-period rules per surface type.
- [ ] **Grep §4 (master banned list)** — every banned token, including emojis and exclamation marks.
- [ ] **Apply §5 (breadcrumb-echo)** if editing a breadcrumb — decide verbatim vs compressed per the decision tree.
- [ ] **Check §6 (live-region policy)** — does your change introduce a new `role="status"` / `role="alert"`? That requires an amendment, not a drive-by edit.
- [ ] **Check §7 (telemetry policy)** — does your change introduce a new client-side analytics event on a chrome state? That is banned; amendment required.
- [ ] **Check §8 (registry-length parity)** — if adding/removing a section, propagate counts per §8.3.
- [ ] **Update §9 verbatim index** — add the new string row with a pointer to its scoped spec's Appendix A.
- [ ] **Update the scoped spec's Appendix A** — the drift-catcher must match.
- [ ] **Update the scoped spec's §7 (acceptance gate)** if the new string adds a verification target.
- [ ] **File a change-log entry** on the scoped spec.
- [ ] **Coordinate with PD-856** if the change rewrites a verbatim string PD-856 greps for.

---

## §12 — Reviewer checklist

Use this when reviewing a PR that touches the profile-detail chrome.

### 12.1 Automated checks (Grep-level)

- [ ] Grep DOM-rendered text for §4.1 banned tokens — all match counts must be `0`.
- [ ] Grep for `/PD-\d+/` in DOM — count must be `0`.
- [ ] Grep for straight apostrophes in visible text / aria-labels where contractions appear — all hits must be curly (`U+2019`).
- [ ] Grep for `Loading` in visible text — should appear only in `aria-label="Loading profile"`, nowhere else.
- [ ] Grep for `…` (U+2026) and `...` in DOM including attribute values — count must be `0`.

### 12.2 Structural checks

- [ ] `document.querySelectorAll('main section').length === PROFILE_SECTIONS.length` on the profile-detail happy path.
- [ ] `document.querySelectorAll('h2').length === PROFILE_SECTIONS.length` in happy-path.
- [ ] Exactly one `<h1>` on each route state.
- [ ] Exactly zero or one `[role="status"]` elements depending on state.
- [ ] Zero `[role="alert"]` elements in any state.

### 12.3 Drift checks

- [ ] For every string rendered, find its row in §9 — values match?
- [ ] `STUB_NOTE` literal in `SectionStub.tsx` matches §9 row 21 (`Section not yet implemented.`) — no Jira ticket reference.
- [ ] `aria-label` on the `role="status"` div in `loading.tsx` is exactly `Loading profile` — no ellipsis, no article.
- [ ] Breadcrumb terminal crumb follows §5's echo rule for the state being rendered.
- [ ] Labels are sentence case; `Family Vault` is the only Title Case carve-out.

### 12.4 Process checks

- [ ] If a new string landed, §9 was updated in the same PR.
- [ ] If the registry changed, §8's invariants were propagated.
- [ ] If tone rules changed, an amendment was filed here, not in a scoped spec only.
- [ ] If a new chrome state was added (new file in the `[profileId]` segment), it was matrixed into §2 and given its own scoped spec.

---

## Appendix A — Complete verbatim master copy table

See §9 for the full table. Duplicated here only by intentional cross-reference; the canonical single source is §9.

---

## Appendix B — Complete PD-864 §6 retirement accounting

See §10 for the full table. Duplicated here only by intentional cross-reference; the canonical single source is §10.

---

## Appendix C — Outbound reference map

For reverse-navigation: if you are reading a scoped spec (§B/§C/§D/§E) and want to find where its rule consolidates into §F, use this table.

| Cross-cutting concept | Scoped spec authorities | §F consolidation section |
|---|---|---|
| Sentence case + Family Vault carve-out | §B §4.2 · §C §4.3 · §D §4.4 · §E §4.3 | §3.1 |
| Curly apostrophe requirement | §B §3.2 · §C §3.1 | §3.2 |
| Terminal-period rule | §B §3.2 · §C §3.2 · §E §3.1–§3.9 | §3.2 |
| No exclamation marks | §B §4.1 (inherited from PD-833 §5) | §3.2, §4.1 row 1 |
| Curly-apostrophe in contractions | §B §3.2 · §C §3.1 | §3.2 |
| Present-active register | §B §4.2 · §C §4.3 · §E §4.3 | §3.3 |
| `on our side` blame ownership | §C §3.2 | §3.3 (scope-local note) |
| No first-person product voice | §E §4.2 | §3.3 |
| No possessive `your` | §E §4.2 | §3.3 |
| Label ≤ 3 words · Description ≤ 80 chars | §E §4.2 | §3.4 |
| Single source of truth via `as const` | §B §4.3 · §C §4.3 · §D §4.4 · §E §4.3 | §3.5 |
| Stub-to-real graduation anti-churn | §E §2.3 | §3.5, §2 row 23 |
| No ticket IDs in DOM | §E §3.9 (codification) | §3.6, §4.1 row 25 |
| No stack-trace leak | §C §4.2 | §3.6 |
| `reset()` contract | §C §5.1 | §3.7 (scope-local defer) |
| `role="status"` exclusivity | §D §6.1 | §6 |
| `role="alert"` ban | §B §6.4 · §C §6.5 | §6.1 |
| `prefers-reduced-motion` handling | §D §6.6 | §3.7 (scope-local defer) |
| Error-screen `console.error` breadcrumb | §C §4.4, §5.5 | §7.3 |
| Zero user-facing telemetry | §B §5.3 · §C §5.5 · §D §5.4 · §E §5.3 | §7 |
| Loading-ban across all chrome | §B §4.1 · §C §4.1 · §D §4.3 · §E §4.1 | §4.1 row 20 |
| Coming-soon family ban | §B §4.1 · §C §4.1 · §D §4.1 · §E §4.2 | §4.1 rows 3–7 |
| Breadcrumb-echo rule (verbatim vs compressed) | §B §3.5 · §C §3.6 | §5 |
| Registry-length parity (skeleton ↔ sections) | §D L7/L20 · §E G17 | §8 |
| Compressed-echo invariant (≤ 20 char breadcrumb) | §C §3.6 | §5 |
| Shared `Family Vault` breadcrumb (dual-owned) | §B §3.4 · §C §3.5 | §10 row 10 |
| Shared `Back to Family Vault` CTA label | §B §3.3 · §C §3.4 | §9 rows 3 + 9 |

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-855 §F | Initial publication of the consolidated page-level microcopy and tone guide. Codified the 24-dimension master cross-state chrome matrix (§2) ratifying §B/§C/§D/§E as the complete chrome-surface taxonomy; any future chrome state must map into this matrix or file a §F amendment. Published **master tone rules** (§3) in seven grouped categories (casing, punctuation, voice/register, length, source-of-truth, no-leak, scope-local) cross-referencing each originating sibling spec for rationale depth. Published the **master banned-strings list** (§4) with 28 greppable tokens, five explicit scope carve-outs (`Family Vault` Title-Case, `on our side` blame ownership, dev-observability `console.error`, em-dash typography, curly-apostrophe contractions), and three retired carve-outs (`Loading…` in `sr-only` retracted, `— owned by PD-879.` retired, exclamation marks in "celebratory" contexts never allowed). Published the **master breadcrumb-echo decision tree** (§5) — verbatim-echo for ≤ 3-word headings, compressed-echo (`Profile <state>`) for longer — with worked examples across §B, §C, §D, and two hypothetical future states to validate the rule shape. Published the **master live-region role policy** (§6) ratifying `role="status"` exclusivity to §D, banning `role="alert"` page-wide, noting implicit WAI-ARIA 1.2 attributes, and asserting the one-live-region-at-a-time invariant. Published the **master telemetry policy** (§7) of zero user-facing telemetry on any chrome state with consolidated rationale, a future-telemetry deferral note (server-side error observability, PD-893 tab-nav, loading-duration percentiles), and an explicit dev-observability carve-out (§C's `console.error` — not user-facing, out of §4 grep scope). Published the **registry-length-parity invariant** (§8) tying `PROFILE_SECTIONS.length` to `loading.tsx`'s skeleton count, `page.tsx`'s `<section>` count, `<h2>` count, and (future) PD-893's tab-nav count; documented the five-step propagation procedure when sections are added or removed and cross-linked to PD-856 gates (§D L7/L20, §E G5/G6/G7/G17). Published the **master per-surface verbatim copy index** (§9 — 21 user-facing strings across §B/§C/§D/§E with direct links to each scoped spec's Appendix A), including a §9.2 explicit enumeration of out-of-scope strings owned by sibling tickets (PD-870 hero, PD-876 summary, PD-883 personal info). Published the **complete PD-864 §6 retirement accounting** (§10) — 18 rows mapped to their successor sibling specs; only one row's text changed (`stub.note`), one row is dual-owned (`breadcrumb.familyVault`), one row is out of PD-855 scope (`breadcrumb.profile` → PD-870). Published the **author-time checklist** (§11 — 11 steps for anyone adding or editing a page-chrome string) and the **reviewer checklist** (§12 — split into automated grep-level checks, structural checks, drift checks, and process checks) as the PR-review / PD-856-test-plan spine. Appendix C is the **outbound reference map** (27 cross-cutting concepts indexed from their scoped-spec authorities back to the relevant §F consolidation section) enabling reverse-navigation when readers land on a sibling spec first. No source-file changes in this turn — §F is pure synthesis over §B/§C/§D/§E and the already-patched `SectionStub.tsx` from §E. Ready for §G (consistency sweep + anomaly report) to validate against. |
