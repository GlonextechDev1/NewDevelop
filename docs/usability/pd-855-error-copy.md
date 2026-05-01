# PD-855 — Profile Detail Error State: Microcopy & Guidance

> **Parent story:** [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851).
> **This subtask:** [PD-855 — Write Microcopy and Guidance for Profile Detail Page](https://glonextech.atlassian.net/browse/PD-855). This document covers the **error boundary** — one surface inside the page-chrome scope PD-855 owns. Sibling scoped docs under PD-855 cover not-found (§B, [`pd-855-not-found-copy.md`](./pd-855-not-found-copy.md)), loading (§D), section stub + registry (§E), and the consolidated guide (§F).
>
> **Upstream context:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** that reserved the error-boundary slot (ADR-4 — framework-native `error.tsx`, deferred to PD-866 at landing; §6 — *provisional* copy ratified inline pending this spec). PD-864 §6 explicitly names PD-855 as the ticket that retires its provisional copy table; that retirement lands with this document.
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the server-throw paths (`ApiError` from `getProfileById` when the backend is unreachable; `ZodError` when the DTO contract drifts) that trigger this boundary.
> - [`src/app/(protected)/family-vault/[profileId]/error.tsx`](../../src/app/(protected)/family-vault/%5BprofileId%5D/error.tsx) — the **shipped component**. Its `ERROR_COPY` module-level constant currently matches PD-864 §6 verbatim and will be ratified as-is by §3 below.
> - [`docs/usability/pd-855-not-found-copy.md`](./pd-855-not-found-copy.md) — the **structural sibling**. This document inherits §B's page-chrome state shape, tone gates, and accessibility conventions, then documents three deliberate divergences (dual-CTA pattern, `reset()` contract, compressed-echo breadcrumb rule).
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) §5 — the **tone gates** inherited verbatim (no exclamation marks, no emojis, sentence case, present-active register).

---

## Status

| Scope | Status | Owning ticket | Coverage |
|---|---|---|---|
| Error microcopy spec (this doc) | Shipped | PD-855 §C | §1–§7 below |
| Error implementation | Shipped pre-spec (PD-866), ratified here | PD-866 (component landed); strings match PD-864 §6 verbatim | Appendix A — verbatim copy table |
| Error cross-device QA | Will consume this doc | [PD-856](https://glonextech.atlassian.net/browse/PD-856) | §7 — Acceptance gate · Appendix A — verbatim copy table |
| Not-found microcopy spec | Shipped | PD-855 §B | Structural sibling; shared conventions indexed below |
| Loading state microcopy | Scoped next | PD-855 §D | — |
| Section stub + registry microcopy | Scoped next | PD-855 §E | — |
| Consolidated page-chrome guide | Scoped last | PD-855 §F | — |

**Retirement notice.** PD-864 §6's provisional rows `error.h1`, `error.subline`, `error.retry`, `error.vault` are **retired** and superseded by §3 of this document. The strings themselves are unchanged (this doc ratifies them verbatim) but authority moves from PD-864 to PD-855. Future edits happen here.

---

## §1 — What the screen is

The **profile error boundary** renders when the profile-detail route or any of its server-rendered children throws synchronously. It is the framework-native React/Next error boundary, not a custom state — Next.js wires `error.tsx` in the same segment as `page.tsx` automatically.

### 1.1 Trigger paths

Three server-side throws land here in v1:

| Throw source | Example | Failure mode |
|---|---|---|
| `ApiError` from `getProfileById` | Backend unreachable (network blip, gateway 502, timeout); or non-2xx response (500, 503, 429) | Transient — retry may succeed |
| `ZodError` from `ProfileDtoSchema.parse()` | Backend returned a response shape the client's DTO doesn't accept | **Not** transient — retry returns the same shape drift |
| Any unhandled throw in a child server component | Future: a sibling server component of `page.tsx` throws | Depends on source |

The boundary does not distinguish between them at v1. All three render the same screen with the same dual-CTA contract. §5 explains why that's acceptable and what the future observability cut could differentiate.

### 1.2 Call path

```
/family-vault/<profileId>
       │
       ▼
page.tsx (async server component)
       │
       ▼ throws
React / Next.js App Router               (framework behaviour)
       │
       ▼ catches at nearest boundary
src/app/(protected)/family-vault/[profileId]/error.tsx   (client component, `"use client"`)
       │
       ▼ rendered with { error, reset } props
User-facing error screen (this doc's subject)
       │
       ├─ Tap `Try again` → reset() → re-mount segment → re-run server components
       └─ Tap `Back to Family Vault` → <Link> navigation to /family-vault
```

The boundary itself must be a **client component** (React contract: it receives a `reset` function as a prop). That's orthogonal to its content being static microcopy.

### 1.3 Distinction from not-found (§B)

| Property | Not-found (§B) | Error (this doc) |
|---|---|---|
| Trigger | `page.tsx` calls `notFound()` when lookup returns `null` | `page.tsx` (or a child server component) throws |
| Failure mode | Definitive (the profile isn't there) | Often transient (backend blip) |
| File | `not-found.tsx` | `error.tsx` |
| Component kind | Server component | Client component (`"use client"` required for `reset` prop) |
| CTA count | One (Back to Family Vault) | **Two** (Try again + Back to Family Vault) |
| Retry meaningful? | No — same URL yields the same null | **Yes** — many errors are transient |
| React / Next behaviour | Framework-native soft-404 | Framework-native error boundary with `reset` prop |
| Dev-time logging | None | `console.error("[profile-detail] segment error", error)` in `useEffect` |

The **dual-CTA pattern** is the single load-bearing divergence from §B. Every other structural rule (breadcrumb shape, single-`<h1>`, single-`<Card>` frame, max-width narrower than the happy-path shell, zero user-facing telemetry at v1) carries through unchanged.

### 1.4 What the screen is *not*

- Not a not-found state (that's `not-found.tsx`; different failure mode; see §1.3).
- Not a stub (the route exists and the errored segment *tried* to render real data).
- Not an auth failure (lost access, expired session — those are caught upstream by middleware or the `(protected)` layout, never by this boundary).
- Not a network-offline indicator (the browser renders its own offline chrome; we have no way to detect "you're offline" vs "the backend is down" from client-side React).

---

## §2 — Surface shape

Inherits §B §2's canonical page-chrome state shape with one divergence — the CTA row is **dual-CTA** instead of single.

```
<main>
  <nav aria-label="Breadcrumb">
    Family Vault › Profile error
  </nav>

  <Card>
    <CardContent>
      <h1>We couldn't load this profile</h1>
      <p>Something went wrong on our side. …</p>
      <div>  ← CTA row (horizontal, wrap-on-narrow)
        <Button primary onClick={reset}>Try again</Button>
        <Button outline asChild><Link>Back to Family Vault</Link></Button>
      </div>
    </CardContent>
  </Card>
</main>
```

### 2.1 Why dual-CTA

| Property | Reasoning |
|---|---|
| **Primary = Try again** | Most errors we catch here are transient (network blip, backend redeploy, rate-limit). Retry is the highest-value action: it can succeed. Placing retry as the primary signals "this might work the next time", matches the subline's invitation, and doesn't force the user to navigate away on a single bad request. |
| **Secondary = Back to Family Vault** | Escape hatch. If retry is failing repeatedly, users need a non-retry route out. Without this button, a user looking at a genuinely broken backend would be stuck on a failing screen. |
| **Retry as `variant="primary"`, vault as `variant="outline"`** | Visual weight follows recommended-action. Outline (not ghost) for the secondary keeps it tappable-looking without competing with the primary for attention. |
| **No third CTA** | No `Contact support` (no support channel at v1). No `Copy error details` (no clipboard API at v1; error `digest` is handed to server logs via `useEffect`, not surfaced to users). No `Refresh page` (retry supersedes it; and a full-page refresh is a worse UX than the framework's `reset()`). |
| **Wrap behaviour** | `flex flex-wrap` — on sub-360px widths the two buttons wrap to two rows with the primary on top; touch-target order is preserved. |

### 2.2 Why not a single `Try again` CTA

Considered and rejected. Arguments against:

- **The error isn't always transient.** A `ZodError` from a shape drift will recur forever; looping users through retry with no escape is hostile.
- **Retry requires trust.** After two failed retries, users need to see *some* way out. A single CTA would trap them.
- **The happy-path breadcrumb already implies "go back"**, but breadcrumbs are navigation, not affordances — keyboard and low-vision users expect a button, not an underlined text link, for recovery.

### 2.3 Why not a full-bleed "system error" page

Considered and rejected. A full-bleed illustrated error page (think `404.html` on a bare server) would:

- **Strip the protected-layout chrome**, making the user feel they've been logged out.
- **Imply catastrophic failure**, when the actual failure mode is usually a single endpoint being momentarily unavailable.
- **Break navigation context** — users coming from `/family-vault` would lose the sense of where they are.

The card-in-shell pattern (same as §B) keeps the user oriented: the topnav, the max-width, the card frame — all familiar. Only the content inside the card changes.

### 2.4 Placement in the protected layout

Same as §B §2.2: the boundary lives *inside* the `(protected)` layout group. The topnav stays rendered; the protected background treatment still applies; users are **not** logged out by an error state. Auth failures are caught upstream and never reach this boundary.

---

## §3 — Per-string spec

Six strings render on this screen. Each is the **single source of truth** for the `ERROR_COPY` constant in `error.tsx`.

### §3.1 `heading` (`<h1>`)

| Property | Value |
|---|---|
| **Verbatim text** | `We couldn't load this profile` |
| **Element** | `<h1>` |
| **Semantic role** | Page heading — the only `<h1>` on this route (replaces the happy-path hero `<h1>`; there's never both) |
| **Tone** | Conversational, past-tense action verb (`couldn't load`), no terminal punctuation, sentence case |
| **Punctuation** | **Curly apostrophe** (`U+2019`) in `couldn't`. Source file must encode as `\u2019` or the raw character. |
| **Status** | Ratified from PD-864 §6 `error.h1` |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Something went wrong` | Generic product-error phrase; doesn't name what was being attempted. The user is looking at a specific profile page — naming that context makes the error feel like it's about *their* action, not about a nameless system crash. |
| `Error loading profile` | Noun-start register is cold; mirrors a log message more than a human screen. |
| `Oops! Something broke` / `Uh oh, we ran into a problem` | Exclamation-leading register is banned (§4). `Oops` infantilises. |
| `Failed to load profile` | Passive/imperative hybrid; reads as a git CLI message. |
| `This profile couldn't be loaded` | Passive voice (`couldn't be loaded`) dodges responsibility — the subline already owns "on our side", so the active voice in the heading is preferable. |
| `404 — couldn't load profile` / `Error 500` | HTTP-status leaks (banned §4); and the boundary catches a mix of status codes, so any specific number would be a lie. |

### §3.2 `subline` (`<p>`)

| Property | Value |
|---|---|
| **Verbatim text** | `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.` |
| **Element** | `<p>` directly under the `<h1>` |
| **Semantic role** | Explanatory supporting text; not a landmark |
| **Tone** | Two sentences: first owns the blame (`on our side`); second offers two recovery paths mapped 1:1 to the two CTAs below (`Try again` → retry, `head back to the Family Vault` → vault navigation). |
| **Status** | Ratified from PD-864 §6 `error.subline` |

**Why "on our side" specifically:**

Three-word ownership. Without it, "Something went wrong" reads as ambient — could be the user's network, their browser, their input. Adding "on our side" is a small honesty gesture that tells the user it's not their fault and (crucially) not something they can fix on their end. This is the only place in the product's error copy where we take named responsibility; retain it.

**Why the subline maps to both CTAs:**

Users scan heading → subline → action. If the subline said only "Try again in a moment" and the UI had two buttons, the secondary button would feel orphaned. Naming both paths makes the whole card cohere.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Something went wrong. Please try again.` | `Please` + imperative is scolding (banned §4). Drops the vault escape. |
| `We're having trouble loading this profile right now. Please try again or contact support.` | No support channel at v1 — can't offer what doesn't exist. |
| `The backend didn't respond. Please check your connection.` | Blames the user's connection; we don't know. Implementation-detail leak (`backend`). |
| `An unexpected error occurred. Error code: <digest>.` | Terminal-log tone; exposes the error digest to users who can't action it; and not all errors have a useful digest. |
| `We'll be right back.` | Cute / product-marketing tone; implies we know when (we don't). |

### §3.3 `retryLabel` (primary button)

| Property | Value |
|---|---|
| **Verbatim text** | `Try again` |
| **Element** | `<Button variant="primary" onClick={reset}>` |
| **Tone** | Two-word imperative; present-active; no terminal punctuation |
| **Behaviour** | Calls the `reset` prop handed down by React's error boundary contract (re-mounts the segment, re-runs `page.tsx`'s server component) |
| **Status** | Ratified from PD-864 §6 `error.retry` |

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `Retry` | One word reads as a command line verb; less humane than `Try again`. Also breaks the tonal echo with the subline's `Try again in a moment`. |
| `Reload` | Implies a full browser reload; `reset` only re-runs the segment. Technical detail leak. |
| `Refresh` | Same objection as `Reload`. |
| `Try again now` / `Try one more time` | Over-specifies; `in a moment` in the subline is where the timing nudge belongs. |
| `Reload profile` | Renames the action; users don't have a mental model of "reloading" a specific profile — they expect to retry a failed load. |

### §3.4 `vaultLabel` (secondary button)

| Property | Value |
|---|---|
| **Verbatim text** | `Back to Family Vault` |
| **Element** | `<Button variant="outline" asChild><Link href={ROUTES.familyVault}>` |
| **Tone** | Destination-first imperative with `Family Vault` proper-noun carve-out |
| **Status** | Ratified — **identical string** to §B §3.3 (intentional repetition across chrome states) |

**Why the string is identical to §B's CTA:**

The navigation destination is the same and the framing is the same (escape hatch back to the profile list). Differentiating the two specs with different copy (e.g. `Go back` in error, `Return to Family Vault` in not-found, etc.) would create cross-screen drift and force users to parse two CTAs that do the same thing. The visual variant (`outline` here vs. `primary` in §B) is enough differentiation; the label stays identical.

### §3.5 `breadcrumbVault` (first breadcrumb item, linked)

| Property | Value |
|---|---|
| **Verbatim text** | `Family Vault` |
| **Element** | `<a href={ROUTES.familyVault}>` inside `<nav aria-label="Breadcrumb">` |
| **Status** | Ratified — identical to §B §3.4 and the happy-path breadcrumb (PD-864 §6 `breadcrumb.familyVault`). |

### §3.6 `breadcrumbCurrent` (terminal breadcrumb item, no link)

| Property | Value |
|---|---|
| **Verbatim text** | `Profile error` |
| **Element** | `<span aria-current="page">` |
| **Tone** | Heading-state-echo (compressed). The breadcrumb states the **state** compactly; the heading states the state **conversationally**. |
| **Status** | **New in this spec** — PD-864 §6 did not ratify a breadcrumb for the error state. Authored here. |

**Compressed-echo rule (introduced here, generalises §B's heading-echo rule):**

In §B the breadcrumb and heading could read identically (`Profile not found`) because "profile not found" is short enough to work as a breadcrumb crumb. `We couldn't load this profile` is too long (breadcrumbs are uppercase typography at 12px and anything longer than ~20 characters wraps awkwardly on mobile). So the rule becomes:

> **Page-chrome state breadcrumbs carry a compressed echo of the heading's *state label*, not its *conversational phrasing*.**
>
> - If the heading's state can be named in ≤ 3 words without losing meaning, the breadcrumb uses the heading verbatim (§B: `Profile not found` ↔ `Profile not found`).
> - Otherwise, the breadcrumb uses a compressed label of the form `Profile <state>` (§C: `We couldn't load this profile` → `Profile error`).
>
> §F will formalise this as a page-chrome convention.

**Alternatives considered (and rejected):**

| Alternative | Rejected because |
|---|---|
| `We couldn't load this profile` | Too long for breadcrumb typography; wraps on mobile; uppercase tracking would make it visually overwhelming. |
| `Error` | Too generic; strips the *what* context; could be misread as "there's an error somewhere in the product". |
| `Loading error` | Describes the failure mode rather than the state; awkwardly verb-ish in an uppercase label. |
| `Failed` | One word, uppercase — reads as a test-runner status; strips the profile context entirely. |
| `Profile failed` | Implies the profile itself failed (e.g. a profile-level rejection); the actual failure is a loading failure. |
| `Something went wrong` | Echoes the subline, not the heading. Breadcrumbs echo the heading. |

---

## §4 — Tone gates

Inherited from §B §4 with error-specific additions.

### §4.1 Inherited from §B (applies here verbatim)

- No exclamation marks (anywhere — headings, sublines, ARIA labels)
- No emojis (including ⚠️ / 🚫 / 🔍 / 😢)
- No `Coming soon` / `coming soon`
- No `TODO`, `TBD`, `FIXME`
- No `Profile #<id>` as heading
- No `Loading…` with terminal ellipsis (owned by §D)

### §4.2 Error-specific additions

| Rule | Why it would drift the tone |
|---|---|
| No `Oops`, `Oh no`, `Uh oh`, `Yikes`, `Whoops` | Apology-first infantilising opener (also banned in §B, called out explicitly here because error states are highest-risk for this drift) |
| No `Sorry` / `Sorry, something went wrong` | Apology as first word signals inexperience and product anxiety |
| No `Please` + imperative (`Please try again`, `Please contact support`) | Scolding register + offers support channels we don't have |
| No stack traces or stringified `Error` objects in the DOM | Developer-log leak; users can't action these. The error object goes to `console.error`, not the user. |
| No HTTP-status wording (`404`, `500`, `502`, `Internal Server Error`, `Bad Gateway`) | Implementation-detail leak; the boundary catches a mix of statuses so any specific number would be a lie |
| No `Please contact support` / `Reach out to the team` | No support channel exists at v1; offering one is a false promise |
| No `Check your internet` / `Check your connection` | We can't distinguish network failure from backend failure; blaming the user's network when the backend is down is actively misleading |
| No error-digest exposure (`Error: a1b2c3d4`) in user-visible text | The digest is in `error.digest` for server logs; surfacing it to users offers no value |
| No `(dev-only)` conditional copy | Error copy is identical across `NODE_ENV`; dev-only detail lives in `console.error`, not the DOM |
| No countdown / auto-retry ("Retrying in 3…") | Explicitly out of scope for v1 (§5.2); if introduced in future, its copy lands in a dedicated spec |

### §4.3 Required on this screen

- **Sentence case** for all user-facing text, with the `Family Vault` proper-noun carve-out
- **Curly apostrophes** (`U+2019`) in contractions (`couldn't`)
- **Present-active register** — no passive voice (`could not be loaded`), no conditional (`If the load had succeeded`)
- **Single source of truth** — all strings live in the `ERROR_COPY` module-level `as const` object in `error.tsx`. No inline string literals in JSX.
- **Named blame where applicable** — `on our side` in the subline stays; it's the product's deliberate honesty gesture.

### §4.4 Non-user-facing strings (excluded from tone gates)

- The `console.error("[profile-detail] segment error", error)` breadcrumb in the `useEffect` is a **dev-time observability breadcrumb**, not a user-facing string. It is out of scope for the tone gates. It is also out of scope for the banned-strings list PD-856 greps the rendered DOM for (the string never reaches the DOM).
- The `error.digest` prop is consumed by `console.error` only; never surfaced to the user.

---

## §5 — Interaction contract

### §5.1 Primary CTA — `Try again`

Calls the `reset()` prop. React's error boundary contract guarantees:

- `reset()` clears the boundary's error state and re-mounts the segment subtree.
- The server component re-runs (so a transient backend failure gets a fresh request).
- The user's place in the `(protected)` layout is preserved (no full-page reload).

Behaviour invariants:

| Case | Expected behaviour |
|---|---|
| Retry succeeds | Error screen unmounts; happy-path `ProfileDetailShell` renders |
| Retry throws the same error | Boundary re-catches; same error screen re-renders; user can retry again |
| Retry throws a different error | Boundary catches; same screen renders (v1 doesn't disambiguate error kinds) |
| User mashes the retry button | React's error-boundary reset is idempotent on a single click-burst (each press schedules a single re-mount) |

### §5.2 No auto-retry at v1

Explicitly out of scope. No exponential backoff, no silent background retry, no "Retrying in 3…" countdown. Reasoning:

- **Auto-retry hides failures.** Users whose backend is actually down should see that clearly, not watch a spinner loop.
- **User-initiated retry is a useful signal.** It tells us (via future telemetry) how many users experience a recoverable failure.
- **Auto-retry introduces its own microcopy surface** (countdown labels, "retrying"/"retry failed" states) that deserves its own spec.

Deferred candidate: a future observability ticket (likely PD-903 or a dedicated story) could add a retry-count cap, a countdown, and richer error-kind disambiguation.

### §5.3 Secondary CTA — `Back to Family Vault`

A `<Button variant="outline" asChild><Link href={ROUTES.familyVault}>`. Tap triggers a client-side navigation to `/family-vault`. No confirm dialog, no state preservation. If the user was mid-form or mid-edit, we'd need a leave-without-saving confirm — but this screen *is* the error state, there's no in-progress work to lose.

### §5.4 Breadcrumb behaviour

Identical to §B §5.2. The first crumb (`Family Vault`) is a plain `<a>` full-page navigation (fallback path if the outline CTA fails to hydrate). The terminal crumb (`Profile error`) is `<span aria-current="page">`, non-interactive, not focusable.

### §5.5 Telemetry at v1

**Zero user-facing telemetry.** The screen does not fire `[hero-action]` breadcrumbs; no `profile-detail.error.*` action IDs exist in `hero-telemetry.ts`; no analytics on retry taps, navigation taps, or render.

**Dev-time observability** (the existing `console.error("[profile-detail] segment error", error)` in `useEffect`) stays. It is:

- **Not user-facing.** Rendered to the browser console for dev/QA triage only.
- **Not a telemetry replacement.** It's a breadcrumb, not a durable event; it does not ship anywhere.
- **A bridging measure.** When a future observability pass lands (candidate PD-903 or dedicated story), this `console.error` becomes a real event emitter targeting server-side logging (because client-side telemetry for errors is lower-value than server-side logging at the throw site).

Rationale for zero user-facing telemetry at v1 (mirrors §B):

- Error screens are defensive states, not user actions. A user didn't *choose* to land here.
- The analytics signal we want — *"how often do backend requests for profile-detail throw?"* — is best captured at the server-side throw site (inside `getProfileById` or the API client), not at the boundary screen.
- Keeping the error screen analytics-quiet means it doesn't inflate action-ID grep counts during happy-path audits.

### §5.6 Error-kind differentiation (not yet)

At v1 the screen renders identically regardless of error kind. The error prop carries:

- `error.message` (stringified; never surfaced)
- `error.digest` (Next.js-minted short hash; never surfaced)
- `error.name` (`ApiError`, `ZodError`, etc.; never surfaced)

A future spec could differentiate: `ApiError` → "retryable" screen; `ZodError` → "shape drift; contact support" screen. Explicitly deferred.

---

## §6 — Accessibility

### §6.1 Landmarks

Same as §B §6.1:

| Role | Element | Label |
|---|---|---|
| `main` | `<main>` | (implicit) |
| `navigation` | `<nav aria-label="Breadcrumb">` | `Breadcrumb` |

### §6.2 Heading hierarchy

- **`<h1>`**: `We couldn't load this profile` (only heading on the screen)
- No `<h2>` or below.

### §6.3 Focus order (divergent from §B)

Tab order: breadcrumb `Family Vault` link → primary CTA (`Try again`) → secondary CTA (`Back to Family Vault`) → (browser chrome). The terminal breadcrumb (`aria-current="page"`) is not focusable.

### §6.4 Default focus

The primary CTA (`Try again`) is **not** auto-focused at v1.

Considered and deferred. Arguments against auto-focus at v1:

- Auto-focusing a button triggers a focus ring on mount, which reads as "the system wants you to click this" — closer to a dialog pattern than a page pattern.
- Screen reader behaviour on route-change focus-management is inconsistent across browsers/AT combos.
- Users benefit more from reading the heading + subline first; default Tab focus ring at the top of the content is sufficient.

Deferred — if usability testing shows retry-discovery is a problem, a future spec could add `autoFocus` to the primary CTA. Not blocking PD-856.

### §6.5 Announcement strategy

- `<h1>` and `<p>` are static route-render content — screen readers announce them as part of the normal route-change announcement.
- **No `role="alert"`**, despite this being an error state. Rationale:
  - `role="alert"` is for live-region announcements of *dynamic* errors (a form validation error appearing mid-interaction). Here the error *is* the page content; it's not announcing a change to something else.
  - WCAG 4.1.3 guidance: static error-page content is announced through normal route-change hooks (the `<h1>` is the first thing read). Adding `role="alert"` would cause AT to re-announce on every re-render.
- **No `role="status"`** (that's for live-region progress, owned by §D).
- Breadcrumb's `aria-current="page"` tells AT the terminal crumb is the current location.

### §6.6 Keyboard recovery

- Both CTAs keyboard-reachable and keyboard-activatable via Enter/Space.
- No keyboard trap; Escape does nothing special.
- The `reset()` call from `Try again` doesn't steal focus; on successful re-render the happy-path shell takes over; on re-thrown error the boundary re-mounts and Tab-focus starts over.

### §6.7 Touch target sizes

Both CTAs inherit `<Button size="md">` at ≥ 44 px tall (WCAG 2.5.5 AAA). Breadcrumb link is smaller (typography, not a primary affordance).

### §6.8 Colour/contrast

The outline variant on the secondary CTA must meet AA contrast against the card background (Card uses the Tailwind token `bg-card`; `outline` uses `text-foreground` with a `border-foreground` ring — both AA-compliant in the current theme). PD-856 will check with axe; the design tokens inherit their contrast from PD-873's verification.

---

## §7 — Acceptance gate

PD-856 (cross-device QA) will verify the following when scoring this screen. These are the minimum must-pass checks.

| # | Scope | Must hold | How to verify |
|---|---|---|---|
| E1 | **Trigger path — thrown server component** | When `page.tsx` throws synchronously, this screen renders. | Temporarily throw inside `getProfileById` with `NEXT_PUBLIC_USE_MOCK_API=true`; confirm the boundary catches and renders `We couldn't load this profile`. |
| E2 | **Verbatim copy** | All six strings (§3.1–§3.6) render exactly as ratified. | Diff the rendered DOM against Appendix A; no character deltas including the curly apostrophe. |
| E3 | **Compressed-echo rule** | `<h1>` = `We couldn't load this profile`; terminal breadcrumb = `Profile error`. The breadcrumb is not a verbatim echo (§B's rule) but the compressed state label. | Compare both strings; confirm divergence matches §3.6's rule. |
| E4 | **Single `<h1>`** | One `<h1>` on the screen; no hero leak from happy path. | `document.querySelectorAll('h1').length === 1`. |
| E5 | **Dual-CTA render** | Two `<button>` elements in the CTA row: primary `Try again` + secondary `Back to Family Vault`. | DOM inspection; verify button order, variants, and labels. |
| E6 | **Primary CTA — `reset()`** | Tapping `Try again` calls the `reset` prop (verified by re-mount of segment). | Inject a throw that resolves on second attempt (mock counter); tap `Try again`; confirm happy-path renders. |
| E7 | **Secondary CTA — navigation** | Tapping `Back to Family Vault` navigates to `/family-vault`. | Tap; confirm destination URL. |
| E8 | **Breadcrumb navigation** | Tapping `Family Vault` breadcrumb navigates to `/family-vault` (full-page `<a>` fallback). | Tap; confirm destination URL. |
| E9 | **No user-facing telemetry** | No `[hero-action]` console breadcrumbs emitted on render or CTA tap. | DevTools → Console. Load and tap both CTAs. Zero `[hero-action]` lines. |
| E10 | **Dev observability breadcrumb present** | On render, `console.error` emits `[profile-detail] segment error` with the error object. | DevTools → Console on mount; confirm the exact prefix is present. |
| E11 | **No banned strings present** | None of §4.1–§4.2 banned strings/punctuation appear in the rendered DOM. | Grep DOM text for each banned token (`Oops`, `Sorry`, `Please`, `404`, `500`, stack-trace braces, etc.); all matches must be zero. |
| E12 | **Curly apostrophe preserved** | `couldn't` renders with `U+2019`, not `U+0027`. | Inspect `<h1>` text content; character-code check. |
| E13 | **No `role="alert"` / `role="status"`** | Screen carries neither live-region role. | DOM inspection; confirm absent. |
| E14 | **Focus order** | Tab order: breadcrumb link → `Try again` → `Back to Family Vault`. | Tab from page load; confirm sequence. |
| E15 | **Touch target ≥ 44 px** | Both CTAs meet the minimum. | Inspect rendered height of each `<button>`. |
| E16 | **No error-digest exposure** | `error.digest` never appears in the rendered DOM. | Force a digest-bearing error; grep DOM for the digest string. |
| E17 | **No stack-trace exposure** | `error.stack` / `error.message` never appear in the DOM. | Force a known-message error (e.g. throw `new Error("TEST_STACK_LEAK_SENTINEL")`); grep DOM. |
| E18 | **`ZodError` path** | When `page.tsx` throws a `ZodError` (shape drift), the same screen renders — v1 does not differentiate. | Inject a DTO mismatch; confirm identical boundary render. |
| E19 | **Layout — max-width narrower than shell** | `<main>` renders at `max-w-2xl` (narrower than happy-path `max-w-6xl`). | Inspect `<main>`'s class list. |
| E20 | **Layout — no skeleton, no avatar, no illustration** | Card contains only `<h1>`, `<p>`, and the two-button CTA row. | Visual inspection + DOM-node count. |

PD-856 may add scenarios (device matrix, screen-reader walk-through, backend-outage simulation in staging, etc.); the gates above are the minimum contract.

---

## Appendix A — Verbatim copy table

The canonical source. The `ERROR_COPY` constant in `src/app/(protected)/family-vault/[profileId]/error.tsx` must match this table exactly. Drift is the PD-856 E2 regression target.

| Key | Verbatim text | Encoding notes |
|---|---|---|
| `heading` | `We couldn't load this profile` | **Curly apostrophe** `U+2019` in `couldn't`; escape as `\u2019` or paste the raw character — never `'` (U+0027) |
| `subline` | `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.` | Plain ASCII; preserve the comma before `or` and the `Family Vault` proper-noun carve-out |
| `retryLabel` | `Try again` | Plain ASCII; sentence case; no trailing period |
| `vaultLabel` | `Back to Family Vault` | Plain ASCII; identical to §B §3.3 (intentional) |
| `breadcrumbVault` | `Family Vault` | Plain ASCII; identical to §B §3.4 (intentional) |
| `breadcrumbCurrent` | `Profile error` | Plain ASCII; compressed echo of the heading (§3.6 rule) |

---

## Appendix B — Retirement note (PD-864 §6 supersession)

The following PD-864 §6 rows are **retired** by this document:

| PD-864 §6 row | PD-855 §C successor | Status |
|---|---|---|
| `error.h1` | §3.1 | Retired; text unchanged |
| `error.subline` | §3.2 | Retired; text unchanged |
| `error.retry` | §3.3 | Retired; text unchanged |
| `error.vault` | §3.4 | Retired; text unchanged |

PD-864 §6's `breadcrumb.familyVault` row is **not** superseded by this document (shared with §B and the happy-path page). The consolidated guide (§F) will re-unify breadcrumb ownership across states — the `Family Vault` root crumb then has a single authoritative home.

---

## Appendix C — Divergences from §B at a glance

For readers cross-referencing the two page-chrome failure-state specs:

| Property | §B (not-found) | §C (error, this doc) |
|---|---|---|
| Component kind | Server component | Client component (`"use client"`) |
| CTA count | One | Two |
| Primary CTA | `Back to Family Vault` (vault nav) | `Try again` (reset) |
| Secondary CTA | — | `Back to Family Vault` (vault nav) |
| Primary variant | `primary` | `primary` |
| Secondary variant | — | `outline` |
| `reset()` contract | n/a | Required (React error-boundary contract) |
| Dev observability | None | `console.error("[profile-detail] segment error", error)` in `useEffect` |
| Breadcrumb echo rule | Verbatim-echo (`Profile not found` ↔ `Profile not found`) | Compressed-echo (`We couldn't load this profile` → `Profile error`) |
| Failure transience | Not transient | Often transient |
| Auto-retry | n/a | Out of scope at v1 (§5.2) |
| Default focus | Natural Tab order | Natural Tab order (no auto-focus at v1; §6.4) |
| User-facing telemetry | Zero | Zero |

All other structural and tonal conventions carry through unchanged from §B.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-21 | PD-855 §C | Initial publication. Ratified PD-864 §6's four provisional strings verbatim (`We couldn't load this profile`, `Something went wrong on our side. Try again in a moment, or head back to the Family Vault.`, `Try again`, `Back to Family Vault`) with rejected-alternatives rationale for each (§3.1–§3.4); authored one new string for the terminal breadcrumb (`Profile error`, compressed-echo rule, §3.6); ratified the shared `Family Vault` breadcrumb (§3.5). Introduced the **compressed-echo breadcrumb rule** (§3.6) that generalises §B's verbatim-echo rule for longer headings. Documented the dual-CTA rationale (§2.1 — primary retry + secondary vault escape) and its three-way rejection chain (single retry, single vault, full-bleed system-error page). Published tone gates (§4 — inherited §B bans + error-specific additions: no `Oops`/`Sorry`/`Please`, no HTTP-status leaks, no stack traces in DOM, no error-digest exposure, no support-channel copy at v1, no connection-blame), interaction contract (§5 — `reset()` behaviour invariants, no auto-retry at v1 with deferral note, zero user-facing telemetry with dev-observability breadcrumb preserved, no error-kind differentiation at v1), accessibility scaffolding (§6 — dual-CTA focus order, no auto-focus on primary at v1 with deferral rationale, no `role="alert"` rationale, breakdown from §B), and twenty-point acceptance gate (§7 — trigger paths for both `ApiError` and `ZodError`, verbatim copy, compressed-echo verification, single-h1, dual-CTA render, `reset()` verification, navigation checks, zero user-facing telemetry with dev-observability breadcrumb presence, banned-strings absence, curly-apostrophe encoding, no live-region roles, focus order, touch-target sizes, no digest/stack-trace exposure, ZodError equivalence, layout parity). Appendix A is the verbatim copy table PD-856 will consume as the drift-catcher. Appendix B retires PD-864 §6's `error.*` rows. Appendix C indexes all divergences from §B for cross-spec navigation. |
