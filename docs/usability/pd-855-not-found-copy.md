# PD-855 — Profile Detail Not-Found State: Microcopy & Guidance

> **Parent story:** [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851).
> **This subtask:** [PD-855 — Write Microcopy and Guidance for Profile Detail Page](https://glonextech.atlassian.net/browse/PD-855). This document covers the **not-found state** — one surface inside the page-chrome scope PD-855 owns. Sibling scoped docs under PD-855 cover error (§C), loading (§D), section stub + registry (§E), and the consolidated guide (§F).
>
> **Upstream context:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** that landed the not-found state (ADR-4 — framework-native `not-found.tsx`; §6 — *provisional* copy ratified inline pending this spec; §7 — reserved QA test ID `not-found-test` that triggers this state). PD-864 §6 explicitly names PD-855 as the ticket that retires its provisional copy table; that retirement lands with this document.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the `getProfileById` → `notFound()` call path that triggers this screen; owns the QA hook behaviour of the `not-found-test` reserved ID.
> - [`src/app/(protected)/family-vault/[profileId]/not-found.tsx`](../../src/app/(protected)/family-vault/%5BprofileId%5D/not-found.tsx) — the **shipped component**. Its `NOT_FOUND_COPY` module-level constant currently matches PD-864 §6 verbatim and will be ratified as-is by §3 below.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 — the **tone gates** inherited verbatim. No exclamation marks, no emojis, sentence case, present-active register.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) · [`pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) · [`pd-883-personal-info-section-copy.md`](./pd-883-personal-info-section-copy.md) — the **per-surface** microcopy specs that cover the happy-path page. PD-855 page-chrome specs (this doc + siblings) sit alongside them; the consolidated PD-855 guide (§F) will index all four.

---

## Status

| Scope | Status | Owning ticket | Coverage |
|---|---|---|---|
| Not-found microcopy spec (this doc) | Shipped | PD-855 §B | §1–§7 below |
| Not-found implementation | Shipped pre-spec, ratified here | PD-865 (component landed); strings match PD-864 §6 verbatim | Appendix A — verbatim copy table |
| Not-found cross-device QA | Will consume this doc | [PD-856](https://glonextech.atlassian.net/browse/PD-856) | §7 — Acceptance gate · Appendix A — verbatim copy table |
| Error state microcopy (`error.tsx`) | Scoped next | PD-855 §C | — |
| Loading state microcopy (`loading.tsx`) | Scoped next | PD-855 §D | — |
| Section stub + registry microcopy | Scoped next | PD-855 §E | — |
| Consolidated page-chrome guide | Scoped last | PD-855 §F | — |

**Retirement notice.** PD-864 §6's provisional rows `notFound.h1`, `notFound.subline`, `notFound.cta` are **retired** and superseded by §3 of this document. The strings themselves are unchanged (this doc ratifies them verbatim) but authority moves from PD-864 to PD-855. Future edits happen here.

---

## §1 — What the screen is

The **profile not-found screen** renders when the profile-detail route is asked for an ID that doesn't resolve. In v1 this happens for exactly one ID: the reserved `not-found-test` sentinel (PD-864 §7; PD-867 mock resolver behaviour). Under PD-866 it will extend to every unknown ID once the real backend lookup lands and returns `null` for anything unseeded.

### 1.1 Trigger path

```
/family-vault/<profileId>
       │
       ▼
page.tsx → getProfileById(profileId)         (PD-867 data path)
       │
       ▼
if (!dto) notFound();                        (next/navigation)
       │
       ▼
Next.js App Router                           (framework behaviour)
       │
       ▼
src/app/(protected)/family-vault/[profileId]/not-found.tsx
```

The trigger is **server-side**. The screen renders as the final server response (200 OK with a soft-404 body; the actual HTTP status is controlled by Next.js's convention — 404 on the `notFound()` path).

### 1.2 When users reach this screen (real-world sources)

| Source | Example | Recovery path |
|---|---|---|
| Bookmarked stale link | User bookmarked `/family-vault/grandma-pat`; the profile was later removed | Back to Family Vault → create or pick another profile |
| Shared stale link | Family member shared a URL that was valid at time of send but the profile was later removed | Back to Family Vault → the shared-access history may surface the removal |
| Typed / pasted incorrect ID | User edited the URL manually | Back to Family Vault |
| Outdated index crawl | Search engine or browser history preview hits a removed profile | Back to Family Vault |
| QA exercise | Visit `/family-vault/not-found-test` under `NEXT_PUBLIC_USE_MOCK_API=true` | QA-only |

The screen is **defensive**, not aspirational. It should read as a clean acknowledgment of "that link doesn't work right now", hand the user back to the Family Vault, and get out of the way.

### 1.3 What the screen is *not*

- Not an error boundary (that's `error.tsx`; different failure mode — unexpected throw vs. null lookup; covered by §C).
- Not a stub (the route itself exists and works; only this specific ID doesn't).
- Not a recovery flow (no "Request access", no "Restore profile", no form fields).

---

## §2 — Surface shape

The screen uses the same canonical **page-chrome state shape** that §C (error) will mirror. The shape is:

```
<main>
  <nav aria-label="Breadcrumb">
    Family Vault › Profile not found
  </nav>

  <Card>
    <CardContent>
      <h1>Profile not found</h1>
      <p>We couldn't find a profile with that ID. …</p>
      <Button primary>Back to Family Vault</Button>
    </CardContent>
  </Card>
</main>
```

### 2.1 Why this shape

| Property | Reasoning |
|---|---|
| `<main>` at the top | Only landmark on the screen. The protected-layout topnav is outside this tree; this screen owns the `<main>` for landmark parity with the happy-path `ProfileDetailShell`. |
| Breadcrumb first | Same chrome as the happy path (users arriving via back-button from a broken link see the navigation context they expect). The terminal crumb labels the state (`Profile not found`) rather than the profile (which doesn't exist). |
| Single `<Card>` | Matches the rest of the profile-detail page's container rhythm. Not borderless — that would read as a system-error screen. |
| Max-width narrower than `ProfileDetailShell` | Happy-path shell uses `max-w-6xl`; this screen uses `max-w-2xl`. Narrower frame signals "incident screen" without shouting. |
| Single primary CTA | One action the user can always take. No secondary CTAs at v1 (no `Retry` button — not-found isn't retryable; no `Go back` — browsers already provide that). §C's error screen is the only chrome state with a dual-CTA pattern because retry **is** meaningful there. |
| No avatar, no skeleton, no illustration | Nothing to identify. An illustration would read as decoration; microcopy alone is more honest. |

### 2.2 Placement in the protected layout

This screen renders **inside** the `(protected)` layout group. That means:

- The protected topnav (sign-out, profile switcher) stays rendered above.
- The protected layout's background treatment still applies.
- Users are **not** logged out by the not-found state; it's a route-level miss, not an auth failure.

If the miss ever coincides with an auth issue (e.g. a profile the user lost access to, not one that doesn't exist), that becomes an error-boundary case — §C — not a not-found case.

---

## §3 — Per-string spec

Five strings render on this screen. Each is the **single source of truth** for the `NOT_FOUND_COPY` constant in `not-found.tsx`.

### §3.1 `heading` (`<h1>`)

| Property | Value |
|---|---|
| **Verbatim text** | `Profile not found` |
| **Element** | `<h1>` |
| **Semantic role** | Page heading — the only `<h1>` on this route (the happy-path `<h1>` inside `ProfileHero.tsx` is replaced by this one; there's never both) |
| **Tone** | Declarative, three words, no terminal punctuation, sentence case |
| **Status** | Ratified from PD-864 §6 `notFound.h1` |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `We couldn't find that profile` | Too conversational for an `<h1>`; better as a subline tone (and it already is — see §3.2). Using the same register twice is redundant. |
| `404 — Profile not found` | HTTP-error tone leaks implementation detail; the user experiences a missing profile, not an HTTP status. |
| `Not found` | Too generic; gives no context about *what* wasn't found. |
| `No such profile` | Archaic register; doesn't match the product's present-active voice. |
| `Profile missing` / `Profile removed` | Implies knowledge we don't have. The profile might have been removed, never existed, or the ID might be mistyped — we genuinely don't know. |

### §3.2 `subline` (`<p>`)

| Property | Value |
|---|---|
| **Verbatim text** | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` |
| **Element** | `<p>` directly under the `<h1>` |
| **Semantic role** | Explanatory supporting text; not a landmark |
| **Tone** | Two sentences: first names the problem, second offers two possible causes without claiming to know which. No blame, no exclamation. |
| **Punctuation** | **Curly apostrophe** (`U+2019`) in `couldn't`. Source file must encode as `\u2019` or the raw character; straight apostrophe `'` is a drift and PD-856 will flag it. |
| **Status** | Ratified from PD-864 §6 `notFound.subline` |

**Why two sentences, not one:**

A single-sentence version (`We couldn't find a profile with that ID — it may have been removed, or the link may be incorrect.`) reads as a blame offered in the same breath as the problem statement; the two-sentence split lets the first sentence land before the second explains. On mobile widths the `<p>` wraps to two lines either way, so the split does not cost vertical space.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `This profile doesn't exist.` | Implies stronger knowledge than we have — we don't know if it never existed or was removed. |
| `That profile couldn't be found. Please check the URL and try again.` | `Please` + imperative `try again` is scolding register; asks the user to do debugging. |
| `We couldn't find a profile with that ID. Head back to the Family Vault to pick one.` | Collapses explanation into instruction; duplicates the CTA-below. |
| `The profile you're looking for doesn't exist or was removed.` | `was removed` is definite when we're not sure; `or` binding to `doesn't exist` reads awkwardly. |

### §3.3 `ctaLabel` (primary button)

| Property | Value |
|---|---|
| **Verbatim text** | `Back to Family Vault` |
| **Element** | `<Button variant="primary">` wrapping a Next.js `<Link href={ROUTES.familyVault}>` |
| **Tone** | Destination-first imperative. `Family Vault` capitalised as a proper-noun product surface (carve-out from the sentence-case rule, same as elsewhere in the product — the wizard's navigation, the topnav label, the breadcrumb). |
| **Status** | Ratified from PD-864 §6 `notFound.cta` |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Go back` | Ambiguous destination — the browser back-button does that; a labelled CTA should name its destination. |
| `Return to Family Vault` | `Return to` is slightly heavier register; `Back to` is more direct and matches the breadcrumb's implicit direction. |
| `Family Vault` | Too terse; looks like a label, not an action. |
| `View all profiles` | Renames the destination, breaking the product vocabulary. |
| `Back to family vault` | Sentence-case would retire the proper-noun carve-out; inconsistent with the breadcrumb above it and the topnav navigation item. |

### §3.4 `breadcrumbVault` (first breadcrumb item, linked)

| Property | Value |
|---|---|
| **Verbatim text** | `Family Vault` |
| **Element** | `<a href={ROUTES.familyVault}>` inside a `<nav aria-label="Breadcrumb">` |
| **Tone** | Proper noun. Mirrors the happy-path breadcrumb (`page.tsx`) — consistency is intentional so users recognise the context. |
| **Status** | Ratified — this is the same string as the happy-path breadcrumb (PD-864 §6 `breadcrumb.familyVault`). |

### §3.5 `breadcrumbCurrent` (terminal breadcrumb item, no link)

| Property | Value |
|---|---|
| **Verbatim text** | `Profile not found` |
| **Element** | `<span aria-current="page">` |
| **Tone** | Heading-echo. Matches §3.1 exactly so breadcrumb-navigating users and heading-navigating screen-reader users encounter identical wording. |
| **Status** | **New in this spec** — PD-864 §6 did not ratify a breadcrumb for the not-found state. Authored here. |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Not found` | Too generic — breadcrumb should carry the state's framing (`Profile not found`) so users who came from `Family Vault › Sophia Williams` and landed on this screen see the transition clearly. |
| `Profile` | Matches the happy-path terminal breadcrumb, but lies about the state. |
| `404` | HTTP-error tone leak (same argument as §3.1). |
| `Missing profile` | Heading wording differs (`Profile not found`) — screen-reader users hearing the breadcrumb would hear a different phrase than the `<h1>`. Heading-echo is cleaner. |

**The heading-echo rule** is carried through §C (error state) and will be documented as a page-chrome convention in §F (consolidated guide).

---

## §4 — Tone gates

Inherited verbatim from [PD-833 §5](./pd-833-release-key-intro-copy.md) and [PD-864 §6](../architecture/pd-864-profile-detail-page-structure.md) banned list. Called out explicitly here because state screens are high-risk for tonal drift.

### §4.1 Banned in this screen

| Rule | Why it would drift the tone |
|---|---|
| No exclamation marks (anywhere — headings, sublines, ARIA labels) | The screen is defensive; excitement / apology reads as panic |
| No emojis (even ⚠️ / 🚫 / 🔍) | Decorative glyphs don't honour the AC of "clean and readable" on a defensive screen |
| No `Coming soon` / `coming soon` | Not-found isn't a future-feature stub; it's a live defensive state |
| No `Oops`, `Oh no`, `Sorry` openers | Apology-first tone infantilises the user |
| No `Please` + imperative (`Please check the URL`, `Please try again`) | Scolds the user about a likely product problem |
| No `TODO`, `TBD`, `FIXME` | Authoring-debt leak (banned product-wide) |
| No `Profile #<id>` as heading | The `<h1>` is state-descriptive, never a numeric ID (matches PD-864 §6) |
| No HTTP status wording (`404`, `Error 404`, `Not Found` with capital N on `Found`) | Implementation-detail leak (matches §3.1 and §3.5 rationale) |
| No `Loading…` with terminal ellipsis | Not applicable here but banned page-wide (matches PD-864 §6) |

### §4.2 Required on this screen

- **Sentence case** for all user-facing text, with the **`Family Vault` proper-noun carve-out** wherever the product surface is named (heading, subline, CTA, breadcrumb).
- **Curly apostrophes** (`U+2019`) in contractions (`couldn't`).
- **Present-active register** — no passive-voice ("Profile could not be found"), no conditional ("If the profile had existed…").
- **Single source of truth** — all strings live in the `NOT_FOUND_COPY` module-level `as const` object in `not-found.tsx`. No inline string literals in JSX.

---

## §5 — Interaction contract

### §5.1 Primary CTA behaviour

The **Back to Family Vault** button is a `<Button asChild><Link href={ROUTES.familyVault}>`. Tap triggers a client-side navigation back to `/family-vault`. No middleware, no confirm dialog, no telemetry at v1.

### §5.2 Breadcrumb behaviour

| Crumb | Behaviour |
|---|---|
| `Family Vault` (first) | Plain `<a href={ROUTES.familyVault}>` (full page navigation; intentional — breadcrumb is a fallback navigation path in case the primary CTA fails to hydrate) |
| `Profile not found` (terminal) | Non-interactive `<span aria-current="page">`; not focusable; does not receive tab |

### §5.3 Telemetry at v1

**None.** The screen fires zero telemetry events. Reasoning:

- Not-found is a **defensive** state, not a user action. A user didn't *choose* to land here; they followed a link that turned out to be stale.
- The analytics signal we *would* want from this screen is *"how often do users hit stale links?"* — a server-side metric, better captured at the route resolver level than in the screen component.
- v1 scope follows the precedent from `error.tsx` (also zero telemetry at v1).
- **Deferred** to a future observability pass (candidate ticket: PD-866's backend-integration work, or a dedicated product-observability story). That ticket will add server-side logging at the `notFound()` call site in `page.tsx`, not client-side telemetry in this screen.

### §5.4 Reset / retry

**Not applicable.** Not-found is not a transient state; re-rendering the same URL would trigger the same `notFound()` call. The user's only recovery path is to leave this URL (primary CTA) or use browser history (back button). The screen does not render a `Try again` button (that's §C's error-screen pattern, where retry is meaningful because the failure mode is transient).

---

## §6 — Accessibility

### §6.1 Landmarks

| Role | Element | Label | Why |
|---|---|---|---|
| `main` | `<main>` | (implicit) | Primary landmark; exactly one per screen; screen-reader users land here first after the topnav |
| `navigation` | `<nav aria-label="Breadcrumb">` | `Breadcrumb` | Standard convention; matches happy-path shell |

### §6.2 Heading hierarchy

- **`<h1>`**: `Profile not found` (this screen's only heading; replaces the happy-path hero `<h1>`)
- No `<h2>` or below — there's no body content that warrants one; the subline is a `<p>`.

### §6.3 Focus order

Tab order: `Family Vault` breadcrumb link → primary CTA button → (browser chrome). The terminal breadcrumb (`aria-current="page"`) is **not** focusable.

### §6.4 Announcements

- The `<h1>` and `<p>` are static content, not live regions — screen readers announce them on page load as part of the normal route-change announcement.
- The breadcrumb's `aria-current="page"` tells assistive tech that the terminal crumb represents the current location (so it's not announced as a link).
- No `role="status"` or `role="alert"` anywhere on this screen — those are reserved for dynamic announcements, not page-load content. (Compare with `loading.tsx`, §D, which **does** carry `role="status"`.)

### §6.5 Keyboard recovery

Every interactive element on the screen is keyboard-reachable. There is no keyboard trap. Pressing Escape does nothing special (no modal to dismiss). Pressing Enter while the primary CTA is focused fires the navigation — standard button behaviour.

### §6.6 Touch target sizes

The primary CTA inherits `<Button size="md">` which renders at ≥ 44 px tall (WCAG 2.5.5 AAA). The breadcrumb link is smaller (it's typography, not a primary affordance) — acceptable because tapping the breadcrumb is a fallback path; the primary CTA is the intended target.

---

## §7 — Acceptance gate

PD-856 (cross-device QA) will verify the following when scoring this screen. These are the minimum must-pass checks.

| # | Scope | Must hold | How to verify |
|---|---|---|---|
| G1 | **Trigger path** | Visiting `/family-vault/not-found-test` renders this screen (PD-864 §7 reserved ID). | Visit the URL; confirm the `<h1>` reads `Profile not found`. |
| G2 | **Verbatim copy** | All five strings (§3.1–§3.5) render exactly as ratified. | Diff the rendered DOM against Appendix A; no character deltas including the curly apostrophe. |
| G3 | **Heading-echo rule** | The `<h1>` text and the terminal breadcrumb text are identical. | Compare the two strings in DOM. Both must read `Profile not found`. |
| G4 | **Single `<h1>`** | The screen renders exactly one `<h1>`. No hero `<h1>` leaks from the happy path. | `document.querySelectorAll('h1').length === 1`. |
| G5 | **Primary CTA navigation** | Tapping **Back to Family Vault** navigates to `/family-vault`. | Visit the URL; click the CTA; confirm the destination URL. |
| G6 | **Breadcrumb navigation** | Tapping **Family Vault** navigates to `/family-vault`. | Same as G5 via the breadcrumb link. |
| G7 | **No telemetry fires** | No `[hero-action]` console breadcrumbs emitted on render or CTA tap. | DevTools → Console. Load and tap. Zero new lines. |
| G8 | **No banned strings present** | None of the §4.1 banned strings/punctuation appear in the rendered DOM. | Grep DOM text for each banned token; all matches must be zero. |
| G9 | **Curly apostrophe preserved** | `couldn't` renders with `U+2019` (`'`), not `U+0027` (`'`). | Inspect the `<p>`'s text content; character-code check. |
| G10 | **Tone — sentence case** | Only `Family Vault` is Title Case in user-visible text; all other words follow sentence case. | Visual inspection of the five strings. |
| G11 | **Keyboard-only recovery** | The primary CTA is reachable via Tab and activatable via Enter; no keyboard trap. | Tab from page load; confirm focus lands on the breadcrumb link, then the CTA. Press Enter; confirm navigation. |
| G12 | **Accessibility — `aria-current`** | The terminal breadcrumb carries `aria-current="page"`. | Inspect `<span>`; attribute must be present. |
| G13 | **Accessibility — no `role="alert"`/`role="status"`** | Screen carries neither. The `<h1>` and `<p>` are static content. | Inspect the DOM; confirm absent. |
| G14 | **Layout — max-width narrower than shell** | Content column renders at `max-w-2xl` (narrower than the happy-path shell's `max-w-6xl`). | Inspect `<main>`'s class list. |
| G15 | **Layout — no skeleton, no avatar, no illustration** | The card contains only `<h1>`, `<p>`, and the primary CTA. | Visual inspection + DOM-node count. |

PD-856 may add scenarios (device matrix, screen-reader announcement walk-through, RTL if it lands in a future i18n pass, etc.); the gates above are the minimum contract.

---

## Appendix A — Verbatim copy table

The canonical source. The `NOT_FOUND_COPY` constant in `src/app/(protected)/family-vault/[profileId]/not-found.tsx` must match this table exactly. Drift is the PD-856 G2 regression target.

| Key | Verbatim text | Encoding notes |
|---|---|---|
| `heading` | `Profile not found` | Plain ASCII |
| `subline` | `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.` | **Curly apostrophe** `U+2019` in `couldn't`; escape as `\u2019` or paste the raw character — never `'` (U+0027) |
| `ctaLabel` | `Back to Family Vault` | Plain ASCII; proper-noun carve-out on `Family Vault` |
| `breadcrumbVault` | `Family Vault` | Plain ASCII; proper-noun carve-out |
| `breadcrumbCurrent` | `Profile not found` | Plain ASCII; must match `heading` exactly (heading-echo rule) |

---

## Appendix B — Retirement note (PD-864 §6 supersession)

The following PD-864 §6 rows are **retired** by this document:

| PD-864 §6 row | PD-855 §B successor | Status |
|---|---|---|
| `notFound.h1` | §3.1 (this doc) | Retired; text unchanged |
| `notFound.subline` | §3.2 (this doc) | Retired; text unchanged |
| `notFound.cta` | §3.3 (this doc) | Retired; text unchanged |

PD-864 §6 also ratified `breadcrumb.familyVault` (`Family Vault`) and `breadcrumb.profile` (`Profile`); those rows are **not** superseded by this document (they describe the *happy-path* breadcrumb; this doc's §3.4 describes the *not-found* breadcrumb, which shares only the first crumb). The consolidated guide (§F) will re-unify breadcrumb ownership across states.

When PD-864 §6's table is formally retired by the consolidated guide, both `notFound.*` rows and all `breadcrumb.*` rows move to the §F guide's Appendix. This document is a placeholder ownership transfer; §F is the permanent home.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-855 §B | Initial publication. Ratified PD-864 §6's three provisional strings (`Profile not found`, `We couldn't find a profile with that ID. It may have been removed, or the link may be incorrect.`, `Back to Family Vault`) verbatim with rationale (§3.1–§3.3); authored one new string for the terminal breadcrumb (`Profile not found`, heading-echo rule, §3.5); ratified the shared `Family Vault` breadcrumb (§3.4). Published tone gates (§4 — banned strings + required patterns with proper-noun carve-out for `Family Vault`), interaction contract (§5 — single CTA, zero telemetry at v1 with rationale, no reset/retry because not-found is non-transient), accessibility scaffolding (§6 — landmarks, heading hierarchy, focus order, announcement strategy, keyboard recovery, touch-target sizes), and fifteen-point acceptance gate (§7 — trigger path, verbatim copy, heading-echo, single-h1, primary and breadcrumb navigation, no telemetry, banned-strings absence, apostrophe encoding, sentence case with proper-noun carve-out, keyboard recovery, `aria-current`, no live-region roles, max-width parity with shell carve-out, minimal content). Appendix A is the verbatim copy table PD-856 will consume as the drift-catcher. Appendix B formally retires PD-864 §6's `notFound.*` rows; breadcrumb rows stay dual-owned pending §F's consolidation. |
