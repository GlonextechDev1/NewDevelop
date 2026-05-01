# PD-917 — Recent Activity Panel: Visual Clarity, Accessibility & Microcopy

> **Parent story:** [PD-915 — Task 10.2 — Build "Recent Activity" Panel](https://glonextech.atlassian.net/browse/PD-915).
> **This subtask:** [PD-917 — Ensure Visual Clarity and Accessibility of Recent Activity Panel](https://glonextech.atlassian.net/browse/PD-917).
> **Sibling subtasks under PD-915:** [PD-918 — Write Microcopy and Guidance for Recent Activity Panel](https://glonextech.atlassian.net/browse/PD-918) (Done; absorbed Build + Microcopy + Telemetry enum + Handlers + Page composition + Loading skeleton) · [PD-916 — Document Recent Activity Implementation and Usage](https://glonextech.atlassian.net/browse/PD-916) (Not started; consumes this spec) · [PD-919 — Test Recent Activity Panel Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-919) (Not started; audits against §7 acceptance gate).
>
> **Load-bearing decision.** PD-915 shipped without dedicated Build or Telemetry-seam subtasks (same anomaly as PD-910 / PD-900). PD-918 absorbed all three; this doc **retroactively formalises the tone gates and a11y contract** PD-918 implemented, so PD-916 + PD-919 audit a frozen surface with a published spec. This mirrors the PD-914 pattern for the Quick Action Strip — see §8 for why that retroactive-spec ordering is acceptable.
>
> **Server-component posture.** Unlike the Quick Action Strip (PD-911, client component; interactive stub-timer) and the Profile Context Summary Cards (PD-876, client component; interactive stub slot), the Recent Activity panel is a **server component** at v1 — four plain `<Link>` CTAs, no internal state, no telemetry emitters. The telemetry enum is forward-declared in `hero-telemetry.ts` so PD-916 / PD-919 have a stable schema to cite and so a future client upgrade (when live counts arrive) inherits the events without a rename. This doc ratifies that posture in §3.6, §6.1, and §8.
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy, the em-dash sentinel `—` (U+2014) convention, and the 5-action tone-gate scaffold this doc extends.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical tone-gate register** (§5 — no exclamation marks, no emojis, sentence case, present-active). Every later copy spec cites it; this doc does too.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the telemetry **Shape B** precedent (closed-enum per surface, union-widened into `ProfileDetailActionId`) that PD-918's `RECENT_ACTIVITY_ACTION_IDS` ratifies for the seventh time.
> - [`docs/usability/pd-914-quick-action-strip-accessibility.md`](./pd-914-quick-action-strip-accessibility.md) — the **immediate precedent**. Establishes the retroactive-spec-after-absorbed-Build pattern this doc follows, and the visible-and-SR-friendly ARIA-label override convention (§3.2) that the panel's CTAs inherit.
> - [`docs/usability/pd-896-tab-navigation-copy.md`](./pd-896-tab-navigation-copy.md) — the **tab navigation spec**. Establishes the interactive-surface acceptance gate, the keyboard-contract pattern, and the closed-prop-surface discipline this doc inherits.
> - [`src/components/profile-detail/recent-activity-copy.ts`](../../src/components/profile-detail/recent-activity-copy.ts) — the **microcopy module** authored by PD-918. Appendix B of this doc is the authoritative verbatim reflection; if the two diverge, PD-919's microcopy-parity scenario will flag it.
> - [`src/components/profile-detail/RecentActivityPanel.tsx`](../../src/components/profile-detail/RecentActivityPanel.tsx) — the **component** authored by PD-918. This doc's §3 is the authoritative ARIA contract; if the two diverge, PD-919's a11y scenarios will flag it.
> - [`src/components/profile-detail/recent-activity-handlers.ts`](../../src/components/profile-detail/recent-activity-handlers.ts) — the **URL builder** authored by PD-918. Appendix C ratifies its 4-destination map.
> - [`src/lib/profile-detail/hero-telemetry.ts`](../../src/lib/profile-detail/hero-telemetry.ts) — the **telemetry seam**. PD-918 added the seventh closed enum `RECENT_ACTIVITY_ACTION_IDS` (4 ids, forward-declared with no emitters at v1) and widened `ProfileDetailActionId`. Appendix D ratifies.
> - [WAI-ARIA APG — "Group"](https://www.w3.org/TR/wai-aria-1.2/#group), [WAI-ARIA — `aria-label`](https://www.w3.org/TR/wai-aria-1.2/#aria-label), [WAI-ARIA — `aria-labelledby`](https://www.w3.org/TR/wai-aria-1.2/#aria-labelledby) — the a11y references for the chosen pattern.
> - [WCAG 2.1 — 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html), [WCAG 2.1 — 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html), [WCAG 2.1 — 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html), [WCAG 2.1 — 1.4.3 Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) — the four explicit WCAG clauses the acceptance gate (§7) cites.
>
> **Reading order.** A first-time author on the recent activity panel should read **PD-864 → PD-870 → PD-914 → PD-917 (this doc) → the file you are about to edit**. PD-864 explains *why the profile-detail page is a slot-composed shell and why the panel lives inside the `sections` slot, not the `nav` slot*; PD-870 explains *the tone-gate scaffold and the `interpolate()` convention*; PD-914 explains *the quick action strip that the panel sits directly beneath, and the coexistence-not-duplication contract between initiate-surfaces and reflect-surfaces*; PD-917 (this doc) tells you *exactly what each stream announces, what WCAG clauses it satisfies, which keys activate each CTA, and which telemetry event will fire once the client upgrade lands*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Visual clarity & accessibility spec (this doc) | In progress | [PD-917](https://glonextech.atlassian.net/browse/PD-917) | — |
| Component implementation | **Done** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1 — Surface placement · §2 — Stream inventory · §3.1–§3.4 — Semantics & ARIA contract · §4 — Tone gates · Appendix A — Component props · Appendix B — Verbatim copy · Appendix C — Destination map · Appendix D — Telemetry amendment |
| Microcopy module | **Done** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §4 — Tone gates · Appendix B |
| Handler seam | **Done** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §3.6 — Click-to-activate contract · Appendix C |
| Telemetry enum (forward-declared, no emitters at v1) | **Done** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §6 — Telemetry contract · Appendix D |
| Page composition & loading skeleton | **Done** | Absorbed into [PD-918](https://glonextech.atlassian.net/browse/PD-918) | §1.1 — Slot activation · §5.1 — Breakpoint grid |
| Implementation reference doc | Not started | [PD-916](https://glonextech.atlassian.net/browse/PD-916) | (consumes everything below as the spec source) |
| Cross-device test plan | Not started | [PD-919](https://glonextech.atlassian.net/browse/PD-919) | §7 — Acceptance gate · Appendix E — Per-fixture & per-viewport render matrix · Appendix F — Keyboard & screen-reader matrix |
| **`recent-activity-copy.ts` tone-gate patch** (PD-917 audit) | **Filed by this doc** — see §4.5 | PD-917 → PD-918 | `landmark.description`: `"A quick look at what has happened on {firstName}'s profile lately."` → `"The latest uploads, requests, provider responses, and shares for {firstName}."` (concrete enumeration + remove filler "lately", present-tense) |
| **`RecentActivityPanel.tsx` arrow patch** (PD-917 audit) | **Filed by this doc** — see §4.5 | PD-917 → PD-918 | CTA tail glyph: Unicode `→` (U+2192) → `<ArrowRight size={14} aria-hidden="true" />` from `lucide-react` (visual parity with hero + strip + summary cards) |
| **`RecentActivityPanel.tsx` group-class cleanup** (PD-917 audit) | **Filed by this doc** — see §4.5 | PD-917 → PD-918 | Removed unused `group` Tailwind class and `transition-colors duration-150` from `ROW_BASE_CLASS` (no `group-hover:` / `group-focus:` children consumed it — dead CSS) |

---

## §1 — Surface placement & shape

### §1.1 Slot activation

The `<ProfileDetailShell>` component (PD-865) exposes an opaque `sections` slot. The profile page (`src/app/(protected)/family-vault/[profileId]/page.tsx`) composes that slot as a React fragment whose children render in-order. The panel lands **between** the Quick Action Strip and the registry-driven section stack:

```
sections={
  <>
    <ProfileSummaryCards profile={profile} />
    <QuickActionStrip profile={profile} />
    <RecentActivityPanel profile={profile} />   ← PD-918; this doc's subject
    {sections.map(({ id, label, description, Component }) => (
      <section id={`section-${id}`} aria-labelledby={`section-${id}-heading`}>
        <h2 id={`section-${id}-heading`}>{label}</h2>
        <p>{description}</p>
        <Component profile={profile} />
      </section>
    ))}
  </>
}
```

The panel is **not** a registry entry. It does not appear in `PROFILE_SECTIONS` (the `getOrderedProfileSections()` array), it is not a nav target, and its presence does not change the registry-length-parity invariant (PD-855 §F §8 — `PROFILE_SECTIONS.length === N=6`). This deliberate separation keeps the nav's N-item rail decoupled from page-level digest surfaces.

### §1.2 Visual hierarchy on the detail page

From top-to-bottom the detail page is:

1. Breadcrumb.
2. `<ProfileHero>` — identity card (PD-869 subtree).
3. `<ProfileSummaryCards>` — 5-card current-state summary (PD-876).
4. `<QuickActionStrip>` — 4+1 workflow-initiation tiles (PD-910/911).
5. **`<RecentActivityPanel>` — 4-row timeline-reflection digest (PD-915/918). ← this doc.**
6. `<ProfileSectionNav>` + the 6-section stack (PD-864 → PD-3837).

The panel's visual weight is intentionally lighter than the Quick Action Strip above it (muted-foreground empty-state values, no hover-lift, no stub timer) so the strip remains the page's primary *initiate* affordance and the panel reads as a passive *reflect* digest.

### §1.3 Strip vs panel — coexistence guarantee

| Surface | Semantic | Element | State | Destinations |
|---|---|---|---|---|
| `QuickActionStrip` (PD-911) | Initiate | `<button>` for stub + `<Link>` for navigate | Interactive (stub timer on `Manage profile`) | Uploads, Timeline, Requests, Shares (mode=records), Manage (stub) |
| `RecentActivityPanel` (PD-918) | Reflect | `<Link>` only (all 4 CTAs navigate) | **Passive** (no state, no timer, no emitters at v1) | Uploads (filter=recent), Requests (filter=recent), Requests (filter=responses), Shares (filter=recent) |

The two surfaces share **two** route families (`/uploads`, `/requests`, `/shares`) but carry disjoint query shapes:

* Strip's `shareRecords` → `/shares?…&mode=records` (initiate).
* Panel's `shares` CTA → `/shares?…&filter=recent` (review).

The destination page keys its UI off the query; absence defaults to the hero's profile-access flow. This preserves backward compatibility with pre-PD-910/PD-915 links.

Telemetry prefixes distinguish them at the analytics layer (`strip-…` vs `recent-activity-…`) — see §6 and Appendix D.

---

## §2 — Stream inventory

Four streams, fixed order across every breakpoint:

| # | Stream | Icon (lucide) | Label | Empty value | Description | CTA | Destination |
|---|---|---|---|---|---|---|---|
| 1 | Uploads | `Upload` | `Uploads` | `No recent uploads` | `Files added to this profile appear here.` | `View all uploads` | `/uploads?…&filter=recent` |
| 2 | Requests | `Inbox` | `Requests` | `No recent requests` | `Record requests you've sent appear here.` | `View all requests` | `/requests?…&filter=recent` |
| 3 | Provider responses | `FileSearch` | `Provider responses` | `No recent provider responses` | `Clinics' replies to record requests land here.` | `View provider responses` | `/requests?…&filter=responses` |
| 4 | Shares | `Share2` | `Shares` | `No recent shares` | `Records shared with trusted contacts show here.` | `View all shares` | `/shares?…&filter=recent` |

### §2.1 Order is fixed across breakpoints

Reading order matches the chronological workflow an average guardian performs: upload (create) → request (pull) → response (receive) → share (distribute). DOM order is identical at 1-column (mobile), 2-column (tablet), and 4-column (desktop); grid flow reshapes the grid but not the sequence.

### §2.2 Why no fifth stub row

The panel deliberately has no `Manage-profile`-style declarative-stub seam. Every stream CTA routes to a real destination at v1 (the `filter=recent` / `filter=responses` queries are soft hints the destination page may interpret as "sort by newest first" — see Appendix C). Empty-state handling is delegated to the destination page; the panel itself never renders a "Coming soon" message (banned by PD-864 §6 + PD-870 Appendix A).

### §2.3 Why Requests and Provider responses share a route

Both the `Requests` and `Provider responses` streams link to the `/requests` page, differentiated only by a `filter` query. The destination page (future) keys its UI off `filter=recent` vs `filter=responses` and may surface the same underlying list with different sort orders or facet filters. We treat these as semantically distinct streams — the user's mental model ("what I've asked for" vs "what clinics have sent back") diverges from the route's data model — so the two streams render as separate rows with separate telemetry ids, even though the destination route overlaps.

---

## §3 — Semantics & ARIA contract

### §3.1 ADR-1 — `<section aria-labelledby>` + `role="group"` cluster

The outer wrapper is an HTML `<section>` with `aria-labelledby="recent-activity-heading"` pointing at the visible `<h2>`. The inner grid carries `role="group"` + `aria-label="Recent activity for {firstName}"` so SRs announce the personalised context when focus enters the cluster (the `<h2>` alone doesn't include the first name).

Rejected alternatives:

* **`<aside>`** — wrong semantic. "Aside" implies tangentially related to the main flow; this panel *is* the main flow for the "profile activity" dimension.
* **`<nav>`** — rejected. The nav landmark is reserved for the tab rail + section nav (PD-896). A second nav would confuse landmark-navigation users.
* **WAI-ARIA Listbox / Grid** — rejected. The rows are not selectable collection items; they're content blocks with a trailing CTA.

### §3.2 ADR-2 — Per-CTA `aria-label` overrides visible label

Each CTA's visible text is short and category-descriptive ("View all uploads"). The `aria-label` rewrites this into a fully contextualised phrase ("View all uploads for Margaret") so that SR users landing on the link via Tab or link-list navigation hear the possessive context without needing the heading's `aria-labelledby` to fire first. Precedent: PD-914 §3.2.

The `{firstName}'s` → `{firstName}` substitution is intentional — English possessive on a short name reads awkward in CTA contexts ("View all uploads for Margaret" > "View all Margaret's uploads" when read as the first utterance). The heading/description region carries the possessive; the CTA does not.

### §3.3 ADR-3 — Icons are always `aria-hidden="true"`

Both the stream-row icon (e.g. `Upload`) and the CTA trailing arrow (`ArrowRight`) carry `aria-hidden="true"`. Screen readers announce only the text content. This matches PD-911 §3.3 and PD-876 §6.

### §3.4 ADR-4 — Tab order follows DOM order; four stops

Each `<Link>` CTA is a single tab stop. Four stops in this panel, in order: Uploads → Requests → Provider responses → Shares. The passive content (icon, label, empty value, description) is not focusable.

### §3.5 ADR-5 — `<h2>` level chosen to match sibling surfaces

The heading "Recent activity" renders as `<h2>`, matching the registry-driven section headings below (`mb-tight text-base font-bold text-foreground sm:text-lg`). This gives the panel equal weight to the six sections in the heading outline, which matches user mental model ("this is one of the profile's major regions"). The QuickActionStrip above does **not** render a visible heading — it is semantically an action dispatcher, not a content region, so the asymmetry is intentional.

### §3.6 ADR-6 — v1 is server-side; CTAs are `<Link>` with no `onClick`

The panel is a pure server component. Each CTA is a plain `<Link prefetch={false}>`; there are no click handlers, no analytics-emit shims, no `onClick`. The telemetry enum is forward-declared (§6.1); when a future ticket flips the file to `"use client"` and adds live count feeds, the emit call sites will land in one pass with a pre-frozen event schema.

`prefetch={false}` is used (same as strip and summary cards) so background route resolution doesn't warm destinations the user may never tap.

### §3.7 ADR-7 — Focus ring is visible on all four CTAs

Each CTA inherits a `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background` set. The ring is 2px, colour `--ring` (secondary-teal), with a 2px background offset. Min-target box is `min-h-[44px] inline-flex items-center` so WCAG 2.5.5 AAA Target Size (44×44 CSS pixels) is satisfied even when the link text collapses to a single word on narrow viewports.

### §3.8 ADR-8 — No hover-lift, no tooltip, no disclosure

Rows do not lift on hover. The CTA underlines on hover but the row chrome does not change. This reinforces the panel's reflect-only semantics: hovering a stream does not suggest deeper interaction, only the CTA does. Matches PD-914 §3.8.

---

## §4 — Tone gates (per-string audit)

### §4.1 Inherited gates

All gates from PD-833 §5, PD-870 §1.2, and PD-914 §4.1 apply:

* No exclamation marks (anywhere — including ARIA labels).
* No emojis.
* Sentence case for labels and CTAs.
* Present-active register; CTA verbs are imperative.
* Em-dash (U+2014) for clause joins, never the hyphen `-` or en-dash `–`.
* Curly apostrophe (U+2019) in possessives; straight `'` is banned.
* Third-person possessive `{firstName}'s` — never second-person `your` in the clinical register.
* `Coming soon` is banned (PD-864 §6 + PD-870 Appendix A). The panel does not use any deferral-copy.

### §4.2 Additional gates specific to the panel

* **Empty-state values are factual, not apologetic.** `No recent uploads` — statement. Never `You haven't uploaded anything yet` (second-person + apologetic) or `Nothing to show here` (vague). Matches the PD-876 §5 placeholder pattern.
* **Descriptions are informative predictions, not status statements.** "`Files added to this profile appear here.`" — tells the user what will appear once the feed is populated. Not "`This is where files go`" (deictic) or "`No files yet`" (redundant with the empty-state value).
* **CTAs are imperative verbs.** `View all uploads` — imperative. Not `All uploads` (noun) or `See uploads list` (weaker verb).
* **`Provider responses` uses plural, not possessive.** `Clinics' replies to record requests…` — plural possessive on `Clinics'` (curly apostrophe after the `s`). Not `Clinic's` (singular) because responses come from multiple clinics.

### §4.3 Per-string verdict

| Slot | String | Verdict | Notes |
|---|---|---|---|
| `landmark.heading` | `Recent activity` | ✅ | Sentence case; no filler words. |
| `landmark.description` | `The latest uploads, requests, provider responses, and shares for {firstName}.` | ✅ (post §4.5 patch) | Concrete enumeration; present-tense; matches the 4 streams 1:1. Pre-patch: `A quick look at what has happened on {firstName}'s profile lately.` (rejected — vague filler "lately", passive "has happened"). |
| `landmark.groupAriaTemplate` | `Recent activity for {firstName}` | ✅ | SR hears "Recent activity for Margaret" on focus-enter. |
| `uploads.label` | `Uploads` | ✅ | Plural noun; sentence case. |
| `uploads.emptyValue` | `No recent uploads` | ✅ | Factual. |
| `uploads.description` | `Files added to this profile appear here.` | ✅ | Future-tense prediction; factual. |
| `uploads.cta` | `View all uploads` | ✅ | Imperative; possessive-free. |
| `uploads.ctaAriaTemplate` | `View all uploads for {firstName}` | ✅ | CTA aria override per §3.2. |
| `requests.label` | `Requests` | ✅ | Plural noun. |
| `requests.emptyValue` | `No recent requests` | ✅ | Factual. |
| `requests.description` | `Record requests you've sent appear here.` | ✅ | `you've` uses U+2019 curly apostrophe. Second-person "you've" is acceptable here because it describes the user's action history, not clinical context (PD-914 §4.2 carve-out applies symmetrically). |
| `requests.cta` | `View all requests` | ✅ | Imperative. |
| `requests.ctaAriaTemplate` | `View all record requests for {firstName}` | ✅ | `record requests` disambiguates from `requests for help` / other meanings. |
| `providerResponses.label` | `Provider responses` | ✅ | Plural noun-phrase; sentence case. |
| `providerResponses.emptyValue` | `No recent provider responses` | ✅ | Factual. |
| `providerResponses.description` | `Clinics' replies to record requests land here.` | ✅ | Plural possessive with U+2019 curly apostrophe; "land here" is active voice. |
| `providerResponses.cta` | `View provider responses` | ✅ | Imperative; no `all` (provider responses are a filter, not an exhaustive list). |
| `providerResponses.ctaAriaTemplate` | `View provider responses for {firstName}` | ✅ | Matches visible CTA pattern. |
| `shares.label` | `Shares` | ✅ | Plural noun. |
| `shares.emptyValue` | `No recent shares` | ✅ | Factual. |
| `shares.description` | `Records shared with trusted contacts show here.` | ✅ | Third-person passive ("records shared") keeps the clinical register — the user's action is indirect. |
| `shares.cta` | `View all shares` | ✅ | Imperative. |
| `shares.ctaAriaTemplate` | `View all shares for {firstName}` | ✅ | Matches pattern. |

### §4.4 Stream descriptions — recurring shape

All four descriptions follow **`{category} {past-participle|adjective} {here|appear here|land here|show here}.`**:

* Uploads  — `Files added to this profile appear here.`
* Requests — `Record requests you've sent appear here.`
* Provider responses — `Clinics' replies to record requests land here.`
* Shares   — `Records shared with trusted contacts show here.`

The trailing verb varies (`appear` / `land` / `show`) deliberately — rhythm variation keeps the visual scan interesting without breaking the templating contract. If PD-919 QA flags a pattern-parity preference, flatten to all `appear here.` in a follow-up patch.

### §4.5 Audit patches filed by this doc

Three patches surfaced during the §4.3 + §3.x audit and landed as part of PD-917 (see git log / PR diff):

1. **`recent-activity-copy.ts` → `landmark.description`.** Replaced `A quick look at what has happened on {firstName}'s profile lately.` with `The latest uploads, requests, provider responses, and shares for {firstName}.` (§4.3 entry). **Rationale:** vague filler "lately" removed; passive "has happened" replaced with concrete enumeration; the enumeration matches the 4 streams 1:1, giving SR and sighted users a scannable preview.
2. **`RecentActivityPanel.tsx` → CTA trailing arrow.** Replaced Unicode `→` (U+2192) inside an `aria-hidden` span with `<ArrowRight size={14} aria-hidden="true" />` from `lucide-react`. **Rationale:** visual parity with the strip (PD-911), hero (PD-871), summary cards (PD-876) — every other action surface on the page uses `lucide-react` icons exclusively. The Unicode glyph rendered slightly different across OS fonts (macOS Safari rendered a heavier arrow than Chromium/Windows); a vector icon removes the variance.
3. **`RecentActivityPanel.tsx` → dead `group` Tailwind class.** Removed the `group` class and `transition-colors duration-150` from `ROW_BASE_CLASS`. **Rationale:** no `group-hover:` / `group-focus:` children consumed the `group` selector — it was dead CSS leftover from copy-paste. The `transition-colors` transition targeted a non-changing colour (the row's background never shifts).

---

## §5 — Responsive behaviour

### §5.1 Breakpoint grid

| Viewport | Grid | Rows per row | Notes |
|---|---|---|---|
| `<640px` (mobile) | `grid-cols-1` | 1 | Full-width rows stack vertically. |
| `≥640px <1024px` (tablet) | `sm:grid-cols-2` | 2 | Two balanced columns. |
| `≥1024px` (desktop) | `lg:grid-cols-4` | 4 | One row per stream, scannable at a glance. |

No breakpoint uses 3 columns; the 4 streams are an indivisible unit and asymmetric balancing reads worse than tight 2×2 or linear 1×4.

### §5.2 No horizontal scroll on mobile

Unlike the Quick Action Strip (which scrolls horizontally on `<640px` per PD-914 §5.2), the panel stacks vertically. The 4 streams have more content per row (icon + label + value + description + CTA) so horizontal scroll would require narrower tiles than the tile content could fit without wrapping. The vertical stack also reinforces the panel's reflect-digest semantic — lists of recent items conventionally stack, not scroll.

### §5.3 CTA min-target

Every CTA carries `min-h-[44px]`. The visible text + `ArrowRight` icon sets a natural height below 44px at base font size, so the `min-h` enforces the target-size floor. `inline-flex items-center` keeps the glyph vertically centred inside the 44px box.

### §5.4 Reduced-motion stance

The panel has no animations. No scroll-snap, no hover-lift, no fade. Users with `prefers-reduced-motion: reduce` see the same panel as everyone else — there's nothing to degrade.

### §5.5 High-contrast-mode stance

The panel uses token-driven colours exclusively (`bg-card/60`, `border-border/60`, `text-muted-foreground`, `text-foreground-secondary`, `text-secondary`). On Windows High Contrast Mode, Edge maps these to system colours automatically via CSS forced-colors. The `aria-hidden` icons remain rendered (glyph visibility is independent of contrast mode); the empty-state value and description text are promoted to system colours. No explicit `forced-colors` media query is needed at v1.

---

## §6 — Telemetry contract

### §6.1 Shape B precedent; forward-declared with no emitters at v1

`hero-telemetry.ts` now exports `RECENT_ACTIVITY_ACTION_IDS` as the seventh closed-enum on the file:

* `HERO_ACTION_IDS` (PD-872, 6 ids)
* `SUMMARY_CARD_ACTION_IDS` (PD-876, 5 ids)
* `PERSONAL_INFO_ACTION_IDS` (PD-883, 1 id)
* `HEALTH_BASICS_ACTION_IDS` (PD-887, 1 id)
* `SECTION_NAV_ACTION_IDS` (PD-896, 6 ids)
* `QUICK_ACTION_STRIP_ACTION_IDS` (PD-911, 5 ids)
* **`RECENT_ACTIVITY_ACTION_IDS` (PD-918, 4 ids — this doc's subject).**

The `ProfileDetailActionId` union widens to cover all seven surfaces. `trackHeroAction(action, context)` accepts any of them.

**v1 posture: no runtime emitters.** The panel is a server component; `<Link>` CTAs don't have `onClick` handlers; no telemetry breadcrumb fires on tap at v1. This is intentional and documented in the enum's JSDoc in `hero-telemetry.ts`. Rationale: until the live-count feeds land the panel is reflect-only empty-state rendering — tapping a CTA is pure navigation intent without stream-specific data to attribute. When the future client upgrade lands, the call-site pattern is:

```tsx
onClick={() => trackHeroAction("recent-activity-view-uploads", { profileId, profileType })}
```

…mirroring the hero / strip / summary-cards shape verbatim.

### §6.2 Id prefix convention

Every id begins with `recent-activity-…`. This analytics-segmentation prefix follows the `strip-…` precedent from PD-911 §6.2 and keeps dashboard filters a single substring match away from "show only this surface".

### §6.3 No `-stub` suffix needed

None of the panel's 4 ids carries a `-stub` suffix because the panel has no declarative-stub seam (§2.2). Every CTA is a live-navigation id. If a future ticket adds a stub row (e.g. "Starred activity" before the feature lands), the new id will carry the `-stub` suffix per the PD-911 convention.

### §6.4 Non-stance: scroll, hover, time-on-surface

The panel does not emit scroll depth, hover ingress, or dwell time. Per PD-914 §6.4: high-volume surfaces generate noise; v1 tracks only tap intent.

---

## §7 — Acceptance gate

The panel passes PD-917 when **every** assertion below holds on Chrome 124+, Safari 17+, Firefox 126+, across the 375px / 768px / 1440px viewport triplet, on a profile with a non-empty `firstName`. PD-919 asserts these scenarios; this list is the specification it audits.

**Rendering:**

* `<section>` landmark is present; its accessible name is `Recent activity` (via `aria-labelledby`).
* The `<h2 id="recent-activity-heading">` has visible text `Recent activity`.
* The landmark description renders below the heading with text `The latest uploads, requests, provider responses, and shares for {firstName}.` (interpolated).
* The inner grid carries `role="group"` and `aria-label="Recent activity for {firstName}"`.
* Exactly 4 stream rows render, in the order Uploads → Requests → Provider responses → Shares.

**Per stream (for each of 4):**

* The icon is present and `aria-hidden="true"`.
* The label text matches Appendix B row verbatim.
* The empty-state value text matches Appendix B row verbatim and carries `text-muted-foreground`.
* The description text matches Appendix B row verbatim.
* The CTA is a `<Link>` with `prefetch={false}`.
* The CTA's `href` matches Appendix C row verbatim (with encoded `profileId` and `profileName`).
* The CTA's `aria-label` matches Appendix B row verbatim (interpolated).
* The CTA's min-height is ≥ 44px at base font-size.
* The trailing `ArrowRight` icon is present and `aria-hidden="true"`.

**Keyboard (for each of 4 CTAs in DOM order):**

* Tab moves focus to the CTA.
* A visible focus ring (`--ring` colour, 2px, 2px offset) renders.
* `Enter` activates the link; browser navigates to `href`.
* `Space` does **not** activate the link (native `<a>` behaviour).

**Contrast (WCAG 2.1 AA — 4.5:1 minimum for body text):**

* Heading text on card background: ≥ 4.5:1.
* Empty-state value on card background: ≥ 4.5:1.
* Description text on card background: ≥ 4.5:1.
* CTA link text on card background: ≥ 4.5:1.
* Focus ring against card background: ≥ 3:1.

**Microcopy-parity (PD-919 scenario):**

* Every string rendered on the page matches `recent-activity-copy.ts` byte-for-byte (post-interpolation for the three template strings).
* No exclamation mark appears on the panel.
* No emoji appears on the panel.
* No `Coming soon` / `Not yet` / `Not available` phrase appears on the panel.
* All apostrophes are U+2019 (curly), not U+0027 (straight).

**Telemetry (v1 non-stance):**

* Tapping any CTA does **not** emit `[hero-action]` log (server-side navigation — no client handler to fire).
* `RECENT_ACTIVITY_ACTION_IDS` exists as a closed tuple in `hero-telemetry.ts` with exactly 4 ids (see Appendix D).
* Every id is prefixed `recent-activity-…`.
* The `ProfileDetailActionId` union contains `RecentActivityActionId`.

---

## §8 — Known limitations

1. **No live counts at v1.** Every row renders the empty-state value regardless of actual profile state. This is deferred to a future ticket that will wire `useProfileUploads(profileId)`, `useProfileRequests(profileId)`, `useProfileResponses(profileId)`, `useProfileShares(profileId)` hooks (or their RSC equivalents). When those land, the component flips to `"use client"`, consumes the hook results, and maps each stream to either the empty-state branch or a `<ul>`-rendered list of recent entries. The microcopy module, tone gates, and ARIA contract remain unchanged; only `RecentActivityPanel.tsx` churns.
2. **Server-component-at-v1 suppresses tap telemetry.** Per §6.1, `recent-activity-…` ids won't fire until the client upgrade. PD-919 QA explicitly validates the non-fire; it will be re-scoped to validate the fire once the upgrade lands.
3. **Destination pages' `filter=recent` / `filter=responses` contracts are not yet enforced.** V1 just appends the query; there is no guarantee the destination page (e.g. `/uploads`) currently keys its UI off it. A future ticket will wire the destination pages' `useSearchParams()` reads and then flag panel-sourced navigations for analytics.
4. **No deep-link anchor.** The section does not carry an `id` attribute or `scroll-mt-*` modifier; external links like `#recent-activity` will not auto-scroll cleanly. If a future surface needs to link to the panel, file a follow-up to add `id="recent-activity"` + `scroll-mt-2xl` (matching the registry section pattern) on the `<section>`.
5. **No per-type disablement.** The handler (`buildRecentActivityHrefs`) accepts `profileType` implicitly via the `DetailProfile` prop but does not currently branch on it. When guardian-managed profiles grow a "view-only" or "limited share" regime, this is the seam to wire.
6. **Retroactive spec.** Per the Load-bearing decision, this doc was authored **after** PD-918 shipped the component. PD-919 audits the resulting surface against the spec in this doc; if the two diverge, the doc is authoritative and the code is the bug.

---

## Appendix A — Component props API (closed surface)

```tsx
interface RecentActivityPanelProps {
  profile: DetailProfile;
}
```

The panel reads only these fields from `profile`:

| Field | Usage | Required |
|---|---|---|
| `profile.id` | URL builder (`buildRecentActivityHrefs`) | yes |
| `profile.firstName` | Interpolation into `landmark.description`, `landmark.groupAriaTemplate`, and 4 CTA `aria-template`s; URL builder query `profileName` | yes |
| `profile.profileType` | Unused at v1; reserved for future per-type disablement (§8.5) | no |

No other `DetailProfile` fields are read. The panel is drop-in reusable under any scaffold that can supply a `DetailProfile`-shaped object.

---

## Appendix B — Verbatim microcopy

The source-of-truth module is `src/components/profile-detail/recent-activity-copy.ts`. The following is a verbatim mirror; PD-919's microcopy-parity scenario asserts byte equality.

```ts
export const RECENT_ACTIVITY_COPY = {
  landmark: {
    heading: "Recent activity",
    description:
      "The latest uploads, requests, provider responses, and shares for {firstName}.",
    groupAriaTemplate: "Recent activity for {firstName}",
  },
  streams: {
    uploads: {
      label: "Uploads",
      emptyValue: "No recent uploads",
      description: "Files added to this profile appear here.",
      cta: "View all uploads",
      ctaAriaTemplate: "View all uploads for {firstName}",
    },
    requests: {
      label: "Requests",
      emptyValue: "No recent requests",
      description: "Record requests you've sent appear here.",
      cta: "View all requests",
      ctaAriaTemplate: "View all record requests for {firstName}",
    },
    providerResponses: {
      label: "Provider responses",
      emptyValue: "No recent provider responses",
      description: "Clinics' replies to record requests land here.",
      cta: "View provider responses",
      ctaAriaTemplate: "View provider responses for {firstName}",
    },
    shares: {
      label: "Shares",
      emptyValue: "No recent shares",
      description: "Records shared with trusted contacts show here.",
      cta: "View all shares",
      ctaAriaTemplate: "View all shares for {firstName}",
    },
  },
} as const;
```

All apostrophes (`you've`, `Clinics'`) are U+2019 curly. All em-dashes are U+2014 (there are none in the current copy; this constraint is reserved for future additions).

---

## Appendix C — Destination map (ratifies PD-918)

The builder is `buildRecentActivityHrefs(profile)` in `recent-activity-handlers.ts`. For `profile = { id: "margaret", firstName: "Margaret", … }`:

| Stream | Output href | Notes |
|---|---|---|
| Uploads | `/uploads?profileId=margaret&profileName=Margaret&filter=recent` | `filter=recent` is a soft hint for the destination page's sort. |
| Requests | `/requests?profileId=margaret&profileName=Margaret&filter=recent` | Same route family, same filter, same semantics as Uploads. |
| Provider responses | `/requests?profileId=margaret&profileName=Margaret&filter=responses` | Same `/requests` route as Requests, different filter. Destination page keys its UI off `filter`. |
| Shares | `/shares?profileId=margaret&profileName=Margaret&filter=recent` | Distinct from the strip's `Share records` (which carries `mode=records`). |

All params encoded via `URLSearchParams`, so names with `&`, `?`, spaces, or unicode round-trip cleanly through the destination page's `useSearchParams()` reads.

### §C.1 Disjoint from the strip's destinations

The Quick Action Strip's `shareRecords` destination is `/shares?profileId=…&profileName=…&mode=records` (initiate). The panel's `shares` destination is `/shares?profileId=…&profileName=…&filter=recent` (review). The two query shapes are disjoint — absence of either defaults the destination page to its hero-originated profile-access UI, preserving backward compatibility.

---

## Appendix D — `hero-telemetry.ts` amendment (ratifies PD-918)

PD-918 added the seventh closed-enum and widened the union. Verbatim:

```ts
export const RECENT_ACTIVITY_ACTION_IDS = [
  "recent-activity-view-uploads",
  "recent-activity-view-requests",
  "recent-activity-view-provider-responses",
  "recent-activity-view-shares",
] as const;

export type RecentActivityActionId =
  (typeof RECENT_ACTIVITY_ACTION_IDS)[number];

export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId
  | RecentActivityActionId;
```

### §D.1 No runtime emitters at v1

Unlike the six prior enums, `RECENT_ACTIVITY_ACTION_IDS` has **zero call sites** that invoke `trackHeroAction(id, context)` at v1. This is intentional (§6.1, §8.2): the panel is a server component; `<Link>` CTAs rely on server-side navigation without a client handler. A grep for `"recent-activity-"` across the repo returns only the enum declaration, the JSDoc, and this document.

The future client upgrade will add four call sites; the enum requires no re-shape.

### §D.2 Analytics dashboard segmentation

The analytics dashboard can segment traffic by surface by importing each enum separately and matching `HERO_ACTION_IDS.includes(id)`, `QUICK_ACTION_STRIP_ACTION_IDS.includes(id)`, `RECENT_ACTIVITY_ACTION_IDS.includes(id)`, etc. The `recent-activity-…` prefix also enables a cheaper substring match for "show only this surface".

---

## Appendix E — Per-fixture & per-viewport render matrix (PD-919 input)

| Fixture | Profile | `firstName` | Expected heading description | Expected group `aria-label` | Expected first CTA `aria-label` |
|---|---|---|---|---|---|
| Margaret | `margaret` | `Margaret` | `The latest uploads, requests, provider responses, and shares for Margaret.` | `Recent activity for Margaret` | `View all uploads for Margaret` |
| James | `james` | `James` | `The latest uploads, requests, provider responses, and shares for James.` | `Recent activity for James` | `View all uploads for James` |
| Baby Liam | `baby-liam` | `Liam` | `The latest uploads, requests, provider responses, and shares for Liam.` | `Recent activity for Liam` | `View all uploads for Liam` |
| Sophia | `sophia` | `Sophia` | `The latest uploads, requests, provider responses, and shares for Sophia.` | `Recent activity for Sophia` | `View all uploads for Sophia` |
| Self | `self` | (user's own name) | (interpolated) | (interpolated) | (interpolated) |
| Uncle Robert | `uncle-robert` | `Robert` | `The latest uploads, requests, provider responses, and shares for Robert.` | `Recent activity for Robert` | `View all uploads for Robert` |
| Son Ethan | `son-ethan` | `Ethan` | `The latest uploads, requests, provider responses, and shares for Ethan.` | `Recent activity for Ethan` | `View all uploads for Ethan` |
| Edge (unicode) | e.g. synthesized `zoé` | `Zoé` | `The latest uploads, requests, provider responses, and shares for Zoé.` | `Recent activity for Zoé` | `View all uploads for Zoé` |
| Edge (ampersand) | e.g. synthesized `A&B` | `A&B` | `The latest uploads, requests, provider responses, and shares for A&B.` | `Recent activity for A&B` | `View all uploads for A&B` — href's `profileName` query-param is encoded as `A%26B` |

Viewport breakpoints to verify each fixture against: 375px (iPhone SE baseline), 768px (iPad portrait), 1440px (laptop).

---

## Appendix F — Keyboard & screen-reader matrix (PD-919 input)

| Assistive tech | Landmark landed on | Heading announcement | Focus-enter group announcement | Per-CTA announcement |
|---|---|---|---|---|
| NVDA + Chromium | `region: Recent activity` | `heading level 2: Recent activity` | `group: Recent activity for {firstName}` | `link: View all uploads for {firstName}` |
| NVDA + Firefox | `region: Recent activity` | `heading level 2: Recent activity` | `group: Recent activity for {firstName}` | `link: View all uploads for {firstName}` |
| JAWS + Chromium | `region: Recent activity` | `heading level 2: Recent activity` | `grouping: Recent activity for {firstName}` | `link: View all uploads for {firstName}` |
| VoiceOver + Safari (macOS) | `Recent activity, region` | `Recent activity, heading level 2` | `Recent activity for {firstName}, group` | `View all uploads for {firstName}, link` |
| VoiceOver + Safari (iOS) | `Recent activity, region` | `Recent activity, heading level 2` | (group rotor option if enabled) | `View all uploads for {firstName}, link` |
| TalkBack + Chrome (Android) | (landmark rotor option) | `heading 2: Recent activity` | `group: Recent activity for {firstName}` | `link: View all uploads for {firstName}` |

Key operations (expected):

* `Tab` / `Shift+Tab` — navigate between CTAs (DOM order).
* `Enter` on a CTA — activates the link; page navigates.
* `Space` on a CTA — **no-op** (native `<a>` behaviour).
* NVDA `H` / JAWS `H` / VoiceOver `Ctrl+Cmd+H` — jumps to the `<h2>` heading.
* NVDA `R` / JAWS `R` / VoiceOver `Ctrl+Cmd+L` (regions rotor) — jumps to the `<section>` landmark.

---

## Appendix G — Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-917 | 2026-04-19 | Initial retroactive spec. Ratifies PD-918 component + copy + handlers + telemetry enum. Files three audit patches (§4.5): `landmark.description` re-write, CTA arrow → `ArrowRight` icon, dead `group` Tailwind class cleanup. |
