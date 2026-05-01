# PD-925 — Suggested Next Actions Panel: Microcopy & Guidance

> **Parent story:** [PD-920 — Task 10.3 — Build "Suggested Next Actions" Panel](https://glonextech.atlassian.net/browse/PD-920) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-925 — Write Microcopy and Guidance for Suggested Next Actions Panel](https://glonextech.atlassian.net/browse/PD-925). **Spec authored first** per the convention established by PD-870 (hero), PD-876 (cards row), PD-883 (personal info), PD-887 (health basics), PD-890 (profile notes), PD-896 (tab navigation). Companion subtasks: [PD-923](https://glonextech.atlassian.net/browse/PD-923) (visual clarity & accessibility — consumes §2, §5, §7 of this doc), [PD-924](https://glonextech.atlassian.net/browse/PD-924) (UI implementation — consumes Appendix A verbatim), [PD-922](https://glonextech.atlassian.net/browse/PD-922) (action handler integration — consumes Appendix B verbatim), [PD-921](https://glonextech.atlassian.net/browse/PD-921) (cross-device QA — audits against §8 acceptance gate), [PD-926](https://glonextech.atlassian.net/browse/PD-926) (implementation reference — close-out doc that consumes everything below).
>
> **Spec sources cited inline:**
>
> - [`docs/architecture/pd-864-profile-detail-page-structure.md`](../architecture/pd-864-profile-detail-page-structure.md) — the **structural ADR** for the parent route. Owns the slot-composition pattern (ADR-2) and the section-registry contract (ADR-3) this panel sits *outside* of (the panel is a sibling to the section stack, like Quick Action Strip and Recent Activity Panel).
> - [`docs/architecture/pd-867-profile-detail-implementation.md`](../architecture/pd-867-profile-detail-implementation.md) — the **route's** implementation reference. Owns the `getProfileById` → `toDetailProfile` data path. The panel consumes only `profile.id`, `profile.firstName`, and `profile.profileType` from that path; no new fetches.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy (no `Coming soon`, no toasts, no modals for unbuilt workflows), the em-dash sentinel `—` (U+2014) convention, and the closed-enum-per-surface telemetry pattern. The hero has 5 actions, this panel has 4 — both share the verb-first imperative-description register.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical tone-gate register** (§5 — no exclamation marks, no emojis, sentence case, present-active). Every later copy spec cites it; this doc does too.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the **Shape B** telemetry precedent (closed enum per surface, union-widened into `ProfileDetailActionId`) that this panel ratifies for the **eighth** time (sequence: PD-872 → PD-876 → PD-883 → PD-887 → PD-896 → PD-911 → PD-918 → **PD-924**).
> - [`docs/usability/pd-914-quick-action-strip-accessibility.md`](./pd-914-quick-action-strip-accessibility.md) — the **closest sibling spec**. Owns the page-level workflow-tile pattern this panel re-uses with a forward-looking semantic instead of an anytime-action semantic. §1.2 of that doc's vertical-zone diagram is *amended* by this doc to insert a fifth zone (see §1.2 below).
> - [`docs/usability/pd-917-recent-activity-accessibility.md`](./pd-917-recent-activity-accessibility.md) — the **immediate-sibling spec**. Recent Activity is the look-back surface; this panel is the look-forward surface. The two coexist as a paired pair-of-bookends around the section stack's entry point. Owns the pure-server-component-with-typed-`Link` precedent this panel inherits.
> - [`docs/architecture/pd-916-recent-activity-implementation.md`](../architecture/pd-916-recent-activity-implementation.md) — the **panel implementation reference**. Owns the v1 server-component posture (no client-side state, no `onClick` telemetry handlers — telemetry forward-declared but unemitted at v1). This panel inherits that posture verbatim (see §6.1 — telemetry seam present, runtime emission deferred until live action-state lands).
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns: the banned-strings master list (§F §7), the registry-length-parity invariant (§F §8), and the "no ticket IDs in DOM" rule (§F §3.6). Appendix C below files three additions to the §F §7 banned-string list.
> - [`src/lib/profile-detail/hero-telemetry.ts`](../../src/lib/profile-detail/hero-telemetry.ts) — the **telemetry seam**. Currently carries 7 closed enums; Appendix D forward-declares the 8th (`SUGGESTED_NEXT_ACTIONS_ACTION_IDS`).
> - [WAI-ARIA APG — "Group"](https://www.w3.org/TR/wai-aria-1.2/#group), [WAI-ARIA — `aria-label`](https://www.w3.org/TR/wai-aria-1.2/#aria-label) — the a11y references for the chosen pattern. PD-923 will codify the full ARIA contract; this doc forward-declares the strings it consumes.
>
> **Reading order.** A first-time author on the suggested-next-actions panel should read **PD-864 → PD-870 → PD-914 → PD-917 → PD-925 (this doc) → PD-923 (next) → the file you are about to edit**. PD-864 explains *why the panel lives in the `sections` slot, not the `nav` slot*; PD-870 explains *the original 5-action hero cluster — the panel borrows its tile-shape and its tone gates*; PD-914 explains *the closest workflow-tile sibling — the panel diverges from it on semantics (forward-looking vs anytime) but inherits its responsive grid*; PD-917 explains *the pure-server-component panel posture this panel inherits*; PD-925 (this doc) tells you *exactly what each tile says, why those four actions were chosen, what the v1 destinations are, and which telemetry id each tap will eventually emit*; PD-923 will tell you *how the panel announces itself to assistive technology and which WCAG clauses the acceptance gate cites*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & guidance spec (this doc) | In progress | [PD-925](https://glonextech.atlassian.net/browse/PD-925) | — |
| Visual clarity & accessibility spec | Not started | [PD-923](https://glonextech.atlassian.net/browse/PD-923) | §2 — Action inventory · §5 — Tone gates · §7 — Action lifecycle · §8 — Acceptance gate (informational items) |
| UI implementation | Not started | [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — Surface placement · §3 — Surface shape · §4 — Composition graph · Appendix A — verbatim copy constant · Appendix D — telemetry seam amendment |
| Action handler integration | Not started | [PD-922](https://glonextech.atlassian.net/browse/PD-922) | Appendix B — destination map · §6 — Telemetry emission contract |
| Cross-device test plan | Not started | [PD-921](https://glonextech.atlassian.net/browse/PD-921) | §8 — Acceptance gate · Appendix E — Per-fixture render matrix |
| Implementation reference doc | Not started | [PD-926](https://glonextech.atlassian.net/browse/PD-926) | (consumes everything below as the spec source) |

---

## §1 — Surface placement & shape

### §1.1 Slot activation

The `<ProfileDetailShell>` component (PD-865) exposes an opaque `sections` slot. The profile page (`src/app/(protected)/family-vault/[profileId]/page.tsx`) composes that slot today as a React fragment in this order:

```
sections={
  <>
    <ProfileSummaryCards profile={profile} />
    <QuickActionStrip profile={profile} />
    <RecentActivityPanel profile={profile} />
    {sections.map(({ id, label, description, Component }) => …)}
  </>
}
```

PD-924 inserts `<SuggestedNextActionsPanel profile={profile} />` **after** `<RecentActivityPanel>` and **before** the `sections.map(…)` iteration. The result:

```
sections={
  <>
    <ProfileSummaryCards profile={profile} />
    <QuickActionStrip profile={profile} />
    <RecentActivityPanel profile={profile} />
    <SuggestedNextActionsPanel profile={profile} />   ← PD-924; this doc's subject
    {sections.map(({ id, label, description, Component }) => …)}
  </>
}
```

No shell edits. No registry edits (the panel is a sibling to the section stack, not a registry entry — same posture as Quick Action Strip and Recent Activity Panel). One-line prop import + one-line child insertion in `page.tsx`.

### §1.2 Visual hierarchy on the detail page (amends PD-914 §1.2)

PD-914 §1.2 documented four vertical zones (Navigation → Identity → Context → Dispatch → Content). This spec **amends that diagram** to insert a fifth zone — *Direction* — between Recent Activity and the section stack:

```
┌────────────────────────────────────────────────┐
│  Breadcrumb                                     │  Navigation
├────────────────────────────────────────────────┤
│  ProfileHero              [5 hero actions]      │  Identity
├────────────────────────────────────────────────┤
│  ProfileSummaryCards (5 context cards)          │  Context
├────────────────────────────────────────────────┤
│  ◀ QuickActionStrip (5 workflow tiles) ▶        │  Dispatch       (anytime actions)
├────────────────────────────────────────────────┤
│  RecentActivityPanel (4 stream rows)            │  Look-back      (what happened)
├────────────────────────────────────────────────┤
│  SuggestedNextActionsPanel (4 next-action tiles)│  ← THIS DOC.    Direction (what's next)
├────────────────────────────────────────────────┤
│  Section: Personal information                   │
│  Section: Health basics                          │
│  Section: Medical records                        │  Content
│  Section: Health timeline                        │
│  Section: Profile notes                          │
│  Section: Shared access                          │
└────────────────────────────────────────────────┘
```

The five interior zones — **Identity → Context → Dispatch → Look-back → Direction** — read as a coherent narrative arc:

1. **Identity** (hero) tells the user *who this profile is*.
2. **Context** (summary cards) tells them *what state it's in*.
3. **Dispatch** (strip) lets them *initiate any anytime workflow*.
4. **Look-back** (recent activity) tells them *what happened recently*.
5. **Direction** (this panel) tells them *what to do next*.

The Direction zone is the editorial delivery mechanism for the parent AC — *"profile detail becomes action-guided, not passive"*. Without it, the page hands users a context dump and trusts them to derive their own next step; with it, the page closes its top-of-fold narrative with a concrete prompt.

### §1.3 Why "after Recent Activity, before sections" and not elsewhere

Three other placements were considered and rejected:

| Placement | Verdict | Rationale |
|---|---|---|
| Above Quick Action Strip (between Summary Cards and Strip) | Rejected | Forces direction *before* dispatch and look-back are established. A user who hasn't yet seen recent activity has no context for whether the suggestion is still relevant; suggestions ahead of context produce false-positive nudges. |
| Between Strip and Recent Activity | Rejected | Splits the look-back/look-forward pairing. The two panels work as bookends; interleaving Strip between them breaks the editorial cadence. |
| As a hero-anchored sticky surface | Rejected | Over-engineers; conflicts with the existing hero cluster's identity-anchored 5-action set; turns a one-shot prompt into a persistent visual demand which contradicts the parent AC's *"action-guided"* (not *"action-nagging"*) framing. |
| **After Recent Activity, before sections (chosen)** | Accepted | Respects the narrative arc; closes the top-of-fold block with a concrete next step before the user descends into deep content; lets users opt in to the prompt rather than be confronted with it; mirrors the page-level "look-back / look-forward" pairing pattern. |

### §1.4 Strip vs panel — coexistence guarantee

The Quick Action Strip (PD-911) and this panel both display action tiles. They coexist with distinct semantics — the same way the hero cluster and the strip coexist (PD-914 §1.3):

| | **Quick Action Strip** (PD-911) | **Suggested Next Actions Panel** (PD-924, this doc) |
|---|---|---|
| Semantic | Anytime workflow dispatch (whatever you want, whenever) | Forward-looking next-step prompt (what we recommend you do *next*) |
| Action count | 5 (fixed v1) | 4 (fixed v1) |
| Audience model | Profile-agnostic — same 5 tiles render for every profile | Profile-agnostic at v1; profile-aware in v2 (suppress tiles whose completion criterion is already met — see §7.2) |
| Layout | horizontal-scroll mobile · 2/3/5-col grid up | horizontal-scroll mobile · 2/2/4-col grid up |
| Visual weight | All 5 tiles identical ghost-card weight | All 4 tiles identical ghost-card weight; **section heading + intro line** above the grid (the strip has neither — it's headerless) |
| Telemetry prefix | `strip-*` | `next-action-*` |
| Stub tiles | 1 of 5 (`Manage profile`) | 0 of 4 (every action navigates at v1 — see §2.4) |

Both surfaces are page-level (sit outside the section registry). Both consume only `profile.id`, `profile.firstName`, and `profile.profileType`. Neither is registry-driven. Neither knows about the other.

### §1.5 Composition graph

```
<section id="suggested-next-actions" aria-labelledby="suggested-next-actions-heading">
  ↳ <h2 id="suggested-next-actions-heading">Suggested next steps</h2>
  ↳ <p>{intro}</p>                                    ← interpolated with {firstName}
  ↳ <SuggestedNextActionsPanel profile={…} />
       ↳ <Card>
            ↳ <CardContent>
                 ↳ <div role="group" aria-label="Suggested next steps for {firstName}">
                      ↳ <Link><Tile tile={tiles[0]} /></Link>   ← Upload first immunization record
                      ↳ <Link><Tile tile={tiles[1]} /></Link>   ← Add allergy information
                      ↳ <Link><Tile tile={tiles[2]} /></Link>   ← Request records from GP
                      ↳ <Link><Tile tile={tiles[3]} /></Link>   ← Link insurance information
```

Each `<Tile>` is a server-rendered presentational component (no `useState`, no `onClick`). The component is a **pure server component** at v1 — same posture as Recent Activity Panel (PD-916). Telemetry is forward-declared in Appendix D but **not emitted at runtime at v1** — emission lands when the panel upgrades to a client component to surface live completion-state (§7.2). PD-924 ships v1 only.

The `<h2>` + intro `<p>` live in the panel component itself (not in `page.tsx`'s registry-iteration loop) because the panel is *not* a registry entry — see §1.4. The DOM `id="suggested-next-actions"` is **deliberately not** prefixed with `section-` to avoid colliding with `getOrderedProfileSections()`'s `section-${id}` scheme (PD-864 §6).

---

## §2 — Action inventory

The panel renders exactly four tiles, in a fixed order:

| # | Label | Description (under label) | Icon (`lucide-react`) | Type | v1 destination | Telemetry id |
|---|---|---|---|---|---|---|
| 1 | Upload first immunization record | Start the immunisation history | `Syringe` | navigate | `/uploads?profileId=…&profileName=…&type=immunization` | `next-action-upload-immunization` |
| 2 | Add allergy information | Capture known allergies | `AlertTriangle` | navigate | `/timeline?profileId=…&profileName=…&type=allergy` | `next-action-add-allergy` |
| 3 | Request records from GP | Ask the registered GP for records | `Stethoscope` | navigate | `/requests?profileId=…&profileName=…&template=gp` | `next-action-request-gp` |
| 4 | Link insurance information | Add carrier and policy details | `BadgeCheck` | navigate | `/uploads?profileId=…&profileName=…&type=insurance` | `next-action-link-insurance` |

### §2.1 Order is fixed across breakpoints

The same 1 → 2 → 3 → 4 order renders on every viewport. This mirrors PD-870 §4.7's fixed-order rule for the hero cluster and PD-914 §2.1 for the strip. The order itself is editorially significant — it walks from *most concrete one-shot* (Upload first immunization record) to *most ambient set-and-forget* (Link insurance information):

| Action | Effort | Concreteness |
|---|---|---|
| 1. Upload first immunization record | One file, one record → tangible win | Highest |
| 2. Add allergy information | Short typed entry, ≤ 30 seconds | High |
| 3. Request records from GP | Triggers an outbound email; result lands later | Medium |
| 4. Link insurance information | A multi-field form, one-time then forgotten | Lowest (most ambient) |

Sequencing high-concreteness first ratifies the parent AC's *"action-guided, not passive"* framing — the user sees a quick-win prompt before a deep-form prompt. Reordering would invert the friction gradient.

### §2.2 4-tile cap (closed inventory at v1)

The v1 inventory is **fixed at 4 tiles** as listed. Three rationales:

1. **Source-of-truth alignment.** The parent ticket's description enumerates exactly four examples ("Upload first immunization record · Add allergy information · Request records from GP · Link insurance information"). Treating those as canonical seed v1 inventory honours the ticket's intent.
2. **Tile-grid arithmetic.** A 4-tile grid maps cleanly to 4-col desktop, 2 × 2 tablet, horizontal-scroll mobile. A 5-tile grid would require a 5-col desktop layout (matching the strip's 5-col arithmetic) but the strip already owns that visual weight on the page; matching it would visually conflate the two panels (§1.4 says they should be visually adjacent but semantically distinct).
3. **Editorial pressure.** Five suggestions reads as a checklist; four reads as a curated set. The panel is a curator, not a checklist.

Adding a 5th tile in a future ticket requires a new microcopy spec (extending this one), a telemetry-enum widening (Appendix D), and an acceptance-gate sweep (§8). The protocol is documented in §7.4.

### §2.3 Why these four (and not, e.g., "Add a primary contact" or "Set emergency information")

Two candidate actions were considered and rejected:

| Candidate | Verdict | Rationale |
|---|---|---|
| Add a primary contact | Rejected | Already covered by the hero cluster's identity-establishment surface; including it here would be a duplicate prompt. |
| Set emergency information | Rejected | Editorially close to "Link insurance information" but materially less actionable at v1 — there is no `/profile/{id}/emergency` route and the underlying model is not yet defined. A stub would dilute the AC. |

The four chosen actions all meet three editorial gates:

- **Each has a v1 destination that exists today.** No tile is a declarative stub — every tap actually goes somewhere (see §2.4).
- **Each has a measurable completion criterion.** A v2 upgrade can suppress completed tiles (see §7.2) without a model rewrite.
- **Each is profile-agnostic at v1.** The same four tiles make sense for every profile in `_mocks/profile-fixtures.ts` (Sophia, Margaret, James). Profile-type-specific suggestions are deferred to v3.

### §2.4 Zero stubs at v1 — deliberate divergence from Quick Action Strip

The Quick Action Strip has **one** declarative-stub tile (`Manage profile`, PD-914 §2.2). This panel has **zero**. Rationale:

The strip's stub is acceptable because the strip's primary semantic is *anytime workflow dispatch* — having one tile that doesn't dispatch yet is a tolerable surface anomaly. The panel's primary semantic is *forward-looking next-step prompt* — a tile whose "next step" is *"the team is still building the next step"* contradicts the panel's framing. So this panel commits to **all-real-destinations** at v1. If a future suggestion has no destination, it does not enter this panel until its destination is built.

This commitment is a load-bearing acceptance-gate item (§8 item 4).

### §2.5 Destination-route forward-declaration

Two of the four destinations carry query parameters whose routing logic is **not yet implemented** in the destination pages at v1:

| Destination URL | Param | Destination's v1 behaviour | v2 upgrade |
|---|---|---|---|
| `/uploads?…&type=immunization` | `type=immunization` | Param ignored; renders the generic uploads page | The uploads page reads `type` and pre-selects an "Immunisation" tag in the new-record form |
| `/timeline?…&type=allergy` | `type=allergy` | Param ignored; renders the generic timeline page | The timeline page reads `type` and pre-fills an "Allergy" event type in the new-event form |
| `/requests?…&template=gp` | `template=gp` | Param ignored; renders the generic requests page | The requests page reads `template` and pre-fills a GP-template request body |
| `/uploads?…&type=insurance` | `type=insurance` | Param ignored; renders the generic uploads page | The uploads page reads `type` and pre-selects an "Insurance" tag in the new-record form |

Forward-declaring the params is the same pattern used by `mode=records` on the strip's Share Records destination (PD-914 §1.3 / Appendix C). The URL is committed at v1; the destination's branching is a future upgrade. Three benefits:

1. **No URL-shape rewrite later.** The destinations gain branching transparently; PD-922 doesn't need to revise the handler module.
2. **Analytics segmentation works today.** Search-engine query logs and dev-tools network panels show the typed intent immediately, even before the destinations branch.
3. **Cross-doc citation chain stays clean.** PD-922 cites this section's Appendix B; that appendix is the single source of truth for the destination map.

The "destinations don't yet branch on the type/template params" gap is documented as a known limitation (§9 item 2).

---

## §3 — Surface shape

### §3.1 Card-with-header pattern

The panel renders one `<Card>` (solid border, default chrome — matching `RecentActivityPanel` from PD-917). Inside the card:

1. **Section heading** (`<h2>`) — `Suggested next steps`. Lives outside the card, above it, in the section wrapper (§1.5 composition graph). The heading is the page-level entry point; the card is the visual container for the tiles.
2. **Intro paragraph** — single register-setting sentence interpolating `{firstName}`. Lives outside the card, between the heading and the card. (See §5.1 for the verbatim copy.)
3. **Tile group** — 4-tile responsive grid inside the card. `role="group"` with an aria-label (PD-923 will codify the contract; this doc forward-declares the strings).

The two surfaces that have section heading + intro pattern in the page already are **the registry-driven sections** (Personal information, Health basics, etc.). Quick Action Strip and Recent Activity Panel do *not* have a heading — they are *ambient* page surfaces. This panel sits between the two patterns: it has a heading (asserts a clear semantic territory) but is *not* a registry entry (it's a one-off, not a graduated content section). The heading-without-registry pattern is unique to this panel; §1.5 documents the deliberate `id="suggested-next-actions"` (no `section-` prefix) that prevents collision with the registry's id scheme.

### §3.2 Tile shape

Each tile is a vertical stack:

```
┌────────────────────────────┐
│  [icon]                    │  ← lucide-react icon, aria-hidden
│                            │
│  Upload first              │  ← label (1–4 words, sentence case)
│  immunization record       │
│                            │
│  Start the                 │  ← description (3–6 words, imperative)
│  immunisation history      │
└────────────────────────────┘
```

The icon sits top-left (not centred) so the label's first character anchors the tile's reading rectangle; this matches the strip's tile shape (PD-914 §2). Label and description are left-aligned. No CTA button — the entire tile is the link target (`<Link>` wrapping the tile).

### §3.3 Responsive grid

```
/* 0 ≤ w < 640 px  (mobile)      */ horizontal-scroll pill row; tiles shrink-0, min-w-[12rem]
/* 640 ≤ w < 1024 px (tablet)    */ 2-col grid (2 × 2)
/* 1024 ≤ w (desktop)            */ 4-col grid (1 × 4)
```

The mobile and desktop layouts differ from the strip (which uses 2/3/5-col splits) because the panel has 4 tiles instead of 5, and 4-col desktop is cleaner than 5-col-with-an-orphan-row. The mobile horizontal-scroll posture is identical (so muscle memory transfers between the two surfaces).

`min-w-[12rem]` on mobile is wider than the strip's `min-w-[9.5rem]` because the panel's labels are longer (e.g. "Upload first immunization record" is 4 words vs the strip's "Upload document" at 2 words). The wider minimum keeps mobile labels on ≤ 2 lines.

### §3.4 No tooltip, no disclosure, no hover-only affordance

Same posture as PD-914 §3.8 — descriptions render permanently next to the label, never in a tooltip, never hidden behind hover, never revealed by a disclosure chevron. PD-923 will ratify the rationale (touch-device hover unreachability + screen-reader aria-label sufficiency); this doc forward-declares the stance so PD-924's build doesn't accidentally introduce a tooltip surface.

---

## §4 — Composition graph (forward declaration for PD-924)

The full DOM tree PD-924 will produce:

```html
<section id="suggested-next-actions" aria-labelledby="suggested-next-actions-heading" class="scroll-mt-2xl">
  <h2 id="suggested-next-actions-heading" class="mb-tight text-base font-bold text-foreground sm:text-lg">
    Suggested next steps
  </h2>
  <p class="mb-sm text-sm text-foreground-secondary">
    A short list of next moves to keep {firstName}'s vault current.
  </p>
  <Card>
    <CardContent>
      <div role="group" aria-label="Suggested next steps for {firstName}" class="…responsive-grid…">
        <a href="/uploads?profileId=…&profileName=…&type=immunization" aria-label="Upload {firstName}'s first immunisation record">
          <article class="…tile…">
            <Syringe aria-hidden="true" class="…icon…" />
            <span class="…label…">Upload first immunization record</span>
            <span class="…description…">Start the immunisation history</span>
          </article>
        </a>
        <a href="/timeline?profileId=…&profileName=…&type=allergy" aria-label="Add allergy information to {firstName}'s timeline">
          <article class="…tile…">
            <AlertTriangle aria-hidden="true" class="…icon…" />
            <span class="…label…">Add allergy information</span>
            <span class="…description…">Capture known allergies</span>
          </article>
        </a>
        <a href="/requests?profileId=…&profileName=…&template=gp" aria-label="Request records from {firstName}'s GP">
          <article class="…tile…">
            <Stethoscope aria-hidden="true" class="…icon…" />
            <span class="…label…">Request records from GP</span>
            <span class="…description…">Ask the registered GP for records</span>
          </article>
        </a>
        <a href="/uploads?profileId=…&profileName=…&type=insurance" aria-label="Link insurance information for {firstName}">
          <article class="…tile…">
            <BadgeCheck aria-hidden="true" class="…icon…" />
            <span class="…label…">Link insurance information</span>
            <span class="…description…">Add carrier and policy details</span>
          </article>
        </a>
      </div>
    </CardContent>
  </Card>
</section>
```

Notes for PD-924's build:

- The section element wraps the heading, intro, and card. PD-916's Recent Activity Panel uses the same wrapper-shape; this doc inherits that posture.
- Each tile is wrapped in a single `<a>` (Next.js `<Link>` server-component variant) — the *whole tile* is the click target. No nested CTA button. The `<article>` inside is purely structural.
- `aria-hidden="true"` on every icon (decorative; the aria-label already describes the action — same posture as PD-914 §3.3).
- `aria-label` on the `<a>` is interpolated from `ariaTemplate` in the copy module (Appendix A). The visible label + description are sighted-user affordances only — same posture as PD-914 §3.2.
- No `useState`, no `onClick`, no `"use client"` directive. Pure server component (PD-916 precedent).

PD-923 will ratify the full ARIA contract, the keyboard contract, the focus-visible contract, and the WCAG-citation acceptance gate. PD-925 (this doc) forward-declares the strings and the structural shape only.

---

## §5 — Tone gates & per-string verdict

### §5.1 Inherited gates

From PD-833 §5 / PD-870 §1.2 / PD-914 §4.1:

| # | Gate | Applies to |
|---|---|---|
| 1 | No exclamation marks | Heading, intro, labels, descriptions, aria-templates |
| 2 | No emojis | All strings |
| 3 | Sentence case (capitalise first word only; proper nouns excepted) | Heading, intro, labels, descriptions |
| 4 | Present-active register (imperative verb-first for descriptions) | Descriptions |
| 5 | Em-dash `—` (U+2014) for clause joins, not hyphen | (Vacuous — no clause-joins in this doc's strings) |
| 6 | Curly apostrophe `'` (U+2019) for possessives at runtime | Aria-templates (e.g. `Sophia's`) — interpolated from `firstName` + `'s` literal |
| 7 | No banned strings: "Coming soon", "TBA", "TODO", "WIP", "Click here" | All strings |
| 8 | No `your` in clinical prose | All strings |

### §5.2 Additional gates specific to this panel

| # | Gate | Rationale |
|---|---|---|
| 9 | Descriptions are 3–6 words, single imperative phrase | Visual-scan parity across 4 tiles; matches the strip's gate (PD-914 §4.2 #9) for cross-panel consistency |
| 10 | Labels are 1–5 words | Tile visual balance; the panel's labels are *deliberately* allowed one extra word vs the strip (PD-914 §4.2 #10 caps at 4) because the seed inventory contains "Upload first immunization record" (4 words); reserving a 5-word ceiling leaves room for one more cardinal-numeric or first-time qualifier in future actions |
| 11 | Aria-templates include `{firstName}` exactly once | Every announcement identifies the target profile; zero instances would be ambiguous in multi-profile contexts; same gate as PD-914 §4.2 #11 |
| 12 | The panel heading must include "next" or "next step" (in some grammatical form) | The heading is the AC's editorial delivery line; surfacing the look-forward semantic in the heading itself is the editorial test of compliance with *"action-guided, not passive"* |
| 13 | Intro line must reference both `{firstName}` and a forward-temporal cue ("next", "current", "stay current", etc.) | Same rationale as #12 — the intro is the second editorial reinforcement of the look-forward semantic; the temporal cue distinguishes the panel from Recent Activity (which is past-temporal) |
| 14 | "Immunisation" uses British spelling in body copy; the action *label* uses American spelling ("Upload first immunization record") because the parent ticket's description does | Tone-gate parity with the parent ticket's wording is more important than spelling-locale uniformity at v1; the label is a quoted-from-ticket fragment, the body intro/description are author-controlled prose. **Known divergence is documented** (§9 item 5); a future locale pass can normalise. |

### §5.3 Per-string verdict

Every string PD-924 will render. Each string carries the gate-list it passes.

| String | Verbatim | Gate pass | Note |
|---|---|---|---|
| `heading` | `Suggested next steps` | ✓ 1–8, 10, 12 | 3 words; sentence case; "next steps" satisfies #12 |
| `introTemplate` | `A short list of next moves to keep {firstName}'s vault current.` | ✓ 1–8, 11, 13 | 12 words; "next moves" + "current" = forward-temporal cue (#13); curly apostrophe interpolated at runtime via `firstName + "'s"` literal |
| `groupAriaTemplate` | `Suggested next steps for {firstName}` | ✓ 1–8, 11 | Mirrors the heading + first-name. Group label fires once on entry per ARIA group semantics (PD-923 will ratify). |
| `tiles[0].label` | `Upload first immunization record` | ✓ 1–4, 10, 14 | 4 words; sentence case; "Upload" is imperative; American spelling preserved per ticket |
| `tiles[0].description` | `Start the immunisation history` | ✓ 1–4, 9, 14 | 4 words; "Start" is imperative; British spelling in body |
| `tiles[0].ariaTemplate` | `Upload {firstName}'s first immunisation record` | ✓ 1–8, 11 | British spelling in aria-label (sighted user reads label, screen-reader user hears aria-label — fork is acceptable; the screen-reader announcement is body-copy register, not ticket-quote register) |
| `tiles[1].label` | `Add allergy information` | ✓ 1–4, 10 | 3 words; "Add" is imperative |
| `tiles[1].description` | `Capture known allergies` | ✓ 1–4, 9 | 3 words; "Capture" is imperative |
| `tiles[1].ariaTemplate` | `Add allergy information to {firstName}'s timeline` | ✓ 1–8, 11 | "to {firstName}'s timeline" surfaces the destination context (timeline) so the screen-reader user knows where the action lands; matches PD-914's ariaTemplate pattern |
| `tiles[2].label` | `Request records from GP` | ✓ 1–4, 10 | 4 words; "Request" is imperative; "GP" capitalised as a proper-noun acronym (sentence case exception) |
| `tiles[2].description` | `Ask the registered GP for records` | ✓ 1–4, 9 | 6 words (at the §5.2 #9 ceiling); "Ask" is imperative |
| `tiles[2].ariaTemplate` | `Request records from {firstName}'s GP` | ✓ 1–8, 11 | "{firstName}'s GP" places the GP in the profile's possessive — useful disambiguation in caregiver / shared-vault contexts |
| `tiles[3].label` | `Link insurance information` | ✓ 1–4, 10 | 3 words; "Link" is imperative |
| `tiles[3].description` | `Add carrier and policy details` | ✓ 1–4, 9 | 5 words; "Add" is imperative |
| `tiles[3].ariaTemplate` | `Link insurance information for {firstName}` | ✓ 1–8, 11 | "for {firstName}" reads cleaner than "to {firstName}'s ..." here — insurance is *for* a person, *to* a place; preposition matches semantic |

All 15 strings pass all applicable gates. No tone-gate patches need to be filed against any other doc as part of this audit.

### §5.4 Strings deliberately *not* shipped

The panel does **not** ship any of the following at v1:

| Candidate string | Status | Rationale |
|---|---|---|
| Stub message for any tile | Not shipped | All four tiles navigate to real destinations; zero stubs (§2.4). |
| "Coming soon" / "More suggestions on the way" footer | Not shipped | Banned by tone gate #7. The 4-tile cap at v1 is the canonical answer; a "more coming" footer would drag the closed-inventory commitment (§2.2) into ambiguity. |
| Per-tile completion-state badge ("Done", "0/1", "✓") | Not shipped | v1 is profile-agnostic (§2.3); completion-aware behaviour is deferred to v2 (§7.2). Shipping a "Done" badge at v1 would force a per-tile completion check the v1 server component cannot make. |
| Per-tile dismiss / X button | Not shipped | A dismiss affordance implies persistent per-user state (which tiles has *this* user dismissed?). v1 has no per-user-per-tile state model. v2 may add dismissibility if telemetry suggests strong demand. |
| "Why am I seeing this?" disclosure | Not shipped | The 4 tiles are profile-agnostic at v1, so the answer is *"every profile sees these four"* — a disclosure with that answer would be editorial filler. At v2 (when suggestions become profile-aware), this disclosure may become useful and is worth re-considering. |

The not-shipped list is a load-bearing acceptance-gate item — PD-924's build must not introduce any of these surfaces, and PD-921's QA will verify their absence.

---

## §6 — Telemetry contract (forward declaration)

### §6.1 Eighth surface enum

`SUGGESTED_NEXT_ACTIONS_ACTION_IDS` will be the **eighth** closed enum in `src/lib/profile-detail/hero-telemetry.ts`, following:

1. `HERO_ACTION_IDS` (PD-872) — hero cluster
2. `SUMMARY_CARD_ACTION_IDS` (PD-876) — summary row
3. `PERSONAL_INFO_ACTION_IDS` (PD-883) — Personal Information section
4. `HEALTH_BASICS_ACTION_IDS` (PD-887) — Health Basics section
5. `SECTION_NAV_ACTION_IDS` (PD-896) — Section navigation
6. `QUICK_ACTION_STRIP_ACTION_IDS` (PD-911) — Quick Action Strip
7. `RECENT_ACTIVITY_ACTION_IDS` (PD-918) — Recent Activity Panel
8. **`SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (PD-924; this doc forward-declares)** — **suggested next actions panel**

The full enum has exactly 4 ids:

```typescript
export const SUGGESTED_NEXT_ACTIONS_ACTION_IDS = [
  "next-action-upload-immunization",
  "next-action-add-allergy",
  "next-action-request-gp",
  "next-action-link-insurance",
] as const;
```

`ProfileDetailActionId` widens to include `SuggestedNextActionsActionId` (Appendix D).

### §6.2 Id-prefix convention

All four panel ids start with `next-action-`. The prefix is mandatory and exists for three reasons (mirroring PD-914 §6.2):

1. **Analytics disambiguation when the panel and other surfaces share a destination.** `/uploads?type=immunization` (this panel) and `/uploads?profileId=…` (the strip's `Upload document`) both land on the uploads page; analytics needs to tell them apart by emitter id, not destination URL.
2. **Code-review guardrail** — a new panel action must extend `SUGGESTED_NEXT_ACTIONS_ACTION_IDS`, which forces a touch on `hero-telemetry.ts`. A reviewer immediately sees any misapplied id.
3. **Future surface growth** — when / if the panel gains a v2 completion-aware variant, the `next-action-` prefix scales (`next-action-completion-shown`, `next-action-completion-dismissed`, etc.) without colliding with any other surface's ids.

### §6.3 No `-stub` suffixes

Unlike the strip (5 ids, 1 with `-stub` suffix) and the hero (6 ids, 2 with `-stub`), the panel has zero `-stub`-suffixed ids. This is the direct corollary of §2.4 (zero stub tiles at v1). If a future action enters the panel as a stub, its id will carry the `-stub` suffix per the established convention; until that happens, the suffix is absent.

### §6.4 v1 emission stance — declared, not emitted

The panel is a pure server component at v1 (§1.5 / §3.1). Server components cannot subscribe to `onClick` handlers — every tile is a plain `<Link>` whose activation is a browser-default navigation. **No telemetry is emitted at runtime at v1.** The enum is forward-declared in `hero-telemetry.ts` so that:

- PD-921's QA matrix has a stable reference for *what the v2 emissions will be* (Appendix E will reference these ids when filing the v2-watch scenarios).
- PD-926's implementation reference can document the full action-id surface even though only the URL emission (server-rendered href) lands in v1.
- The eventual v2 client-component upgrade widens emission without any id rename.

This mirrors PD-918's stance for Recent Activity Panel — the four `recent-activity-*` ids are forward-declared in the same `hero-telemetry.ts` and unemitted at v1. The panel's PD-924 build copies that posture verbatim.

### §6.5 Non-stance: no scroll, no hover, no time-on-surface

v1 emits **none** of:

- Scroll-into-view events.
- Hover events.
- Time-the-panel-was-visible events.
- Dwell-time / read-time events.
- Per-tile-render events ("the panel rendered the upload-immunization tile to user X").

These are all v2-or-later concerns. Same discipline as every prior surface enum (PD-914 §6.4 / PD-918 §6.4).

---

## §7 — Action lifecycle (proposed v1 stance)

### §7.1 Visibility rule (v1)

All four tiles render for every profile, regardless of whether the action's completion criterion is already met. A profile that already has 12 immunisation records still sees the "Upload first immunization record" tile.

This is a deliberate v1 simplification. Three reasons:

1. **Server component constraint.** v1 is a pure server component (§1.5). Per-tile completion checks would need a per-tile data fetch (or a single bulk fetch), which is feasible but expands v1's scope past the parent ticket's intent ("build the panel"). Deferring to v2 keeps v1 lean.
2. **No user harm.** A user whose immunisation record set is already populated will tap the tile, land on `/uploads?type=immunization`, see their existing records, and either add another one or back out. No data loss, no confusion.
3. **Editorial intent.** The parent AC says *"profile detail becomes action-guided, not passive"*. Even when the immunisation record exists, suggesting "Upload first immunization record" still makes editorial sense as a recommendation to keep the record set fresh — the four tiles are *evergreen* recommendations, not one-shot quests.

§7.2 documents the v2 upgrade path that adds completion-awareness.

### §7.2 v2 upgrade path (deferred — out of scope for PD-924)

A future ticket may upgrade the panel to a client component that:

- Reads per-action completion state from the profile's data (e.g. `profile.records.immunisations.length > 0` for tile #1).
- Suppresses tiles whose completion criterion is met.
- If 0 tiles remain visible, renders an empty-state message ("All caught up — no suggested next steps right now.").
- Emits a new `next-action-all-complete` telemetry event when the empty-state renders.
- Optionally emits per-tile-render events (`next-action-shown-{action}`) when v2 telemetry budget allows.

The v2 upgrade is **not** part of PD-924. PD-925 (this doc) ratifies that v1 ships profile-agnostic and that the v2 upgrade does not require a microcopy revision (the four labels, descriptions, and aria-templates remain valid in both regimes; only the conditional rendering changes).

### §7.3 v3 upgrade path (deferred — exploratory)

A further future ticket may make the inventory itself profile-aware:

- A `child` profile sees "Upload first immunization record" + "Add allergy information" + "Request records from paediatrician" + "Link insurance information" (paediatric-template instead of GP-template).
- A `care-managed` profile sees "Upload care plan" + "Add medication list" + "Request records from GP" + "Link insurance information" (care-template instead of immunisation-template).
- A `self` profile sees the v1 default 4-tile inventory.

The v3 upgrade requires a microcopy revision (new strings) and would be filed as a new doc PD-925-v2 that supersedes Appendix A's verbatim copy constant. PD-925 (this doc) v1 explicitly declines to anticipate the v3 vocabulary because per-profile-type editorial decisions need their own validation pass.

### §7.4 Adding / removing actions

Closed enum at v1; protocol for additions or removals:

1. **New microcopy spec amendment.** Either revise this doc (PD-925-v1.x) or file a successor doc (PD-925-v2). Either way, Appendix A's copy constant is regenerated as the new authoritative source.
2. **Telemetry-enum widening.** Append the new id to `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (Appendix D's diff plan applies). `-stub` suffix if the new action's destination doesn't yet exist.
3. **Acceptance-gate sweep.** Re-run §8's checklist against the new tile inventory; PD-921's matrix expands by one row per added tile.
4. **Banned-string sweep.** Append the new label/description/aria-template strings to PD-855 §F §7's banned-string allowlist (Appendix C).
5. **Cross-doc cascade.** Notify PD-3023 (the family-importance refinement protocol — DG-P5 covers cross-cluster coordination) so the panel's evolving vocabulary stays aligned with the broader app's family-importance hierarchy.

The 5-step protocol mirrors PD-914 §2.2's "what happens when a new strip tile is proposed" pattern.

### §7.5 Deprecation of an action

If a future action is removed (e.g. immunisation record uploads merge into a more general flow):

1. The id stays in `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` for **at least one full release cycle** so analytics dashboards can detect the drop-off cleanly.
2. The microcopy spec carries a "deprecated as of PD-XXX" note for the same release cycle.
3. After the release cycle, the id can be removed via a `hero-telemetry.ts` enum-narrowing PR + Appendix A copy-constant prune.

This staged-removal pattern matches the `-stub` lifecycle pattern from PD-914 §6.3.

---

## §8 — Acceptance gate

22 items. Every item is testable and has a binary pass/fail. PD-921's QA matrix audits each item across the device/browser/AT matrix.

**Surface placement (3)**

1. The panel renders in the `sections` slot of `<ProfileDetailShell>`, **after** `<RecentActivityPanel>` and **before** the registry-iteration `sections.map(…)` loop.
2. The panel is rendered inside its own `<section id="suggested-next-actions" aria-labelledby="suggested-next-actions-heading">` wrapper. The id does **not** carry the `section-` prefix used by registry entries (collision-avoidance — §1.5).
3. The panel is *not* registered in `PROFILE_SECTIONS` and does *not* appear in the `<ProfileSectionNav>` left-rail registry-driven navigation.

**Visual clarity (5)**

4. Four tiles render in the fixed order: Upload first immunization record → Add allergy information → Request records from GP → Link insurance information.
5. Zero declarative-stub tiles render — every tap navigates to a real destination at v1 (§2.4). No `role="status"` inline message appears for any tile activation.
6. Each tile shows icon above a label above a single-line description (label may wrap to 2 lines on mobile; description should fit on one line on every viewport ≥ 320 px wide).
7. The panel renders a section heading (`<h2>` with text "Suggested next steps") above the card, and a single-sentence intro paragraph between the heading and the card, in that order.
8. The panel's tile grid responds: horizontal-scroll on mobile (< 640 px), 2 × 2 grid on tablet (640–1023 px), 1 × 4 grid on desktop (≥ 1024 px). The same 4 tiles appear at every breakpoint.

**ARIA contract (forward-declared; PD-923 ratifies) (4)**

9. The tile container has `role="group"` with `aria-label="Suggested next steps for {firstName}"` (firstName interpolated from `profile.firstName`).
10. Each tile's wrapping `<a>` carries an `aria-label` interpolated from the `ariaTemplate` field in the copy module.
11. Every icon inside a tile has `aria-hidden="true"`.
12. The heading element is a real `<h2>`, contributes to the page's heading-outline, and is referenced by the section's `aria-labelledby`.

**Telemetry (forward-declared; PD-924 emission deferred) (3)**

13. The `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` constant exists in `src/lib/profile-detail/hero-telemetry.ts` with exactly four ids: `next-action-upload-immunization`, `next-action-add-allergy`, `next-action-request-gp`, `next-action-link-insurance`.
14. `ProfileDetailActionId` widens to include `SuggestedNextActionsActionId` (Appendix D verbatim).
15. **No** `console.info("[hero-action]", …)` emission fires from the panel at v1 (the panel is a server component; there is no `onClick` to attach an emitter to).

**Tone (3)**

16. Every string rendered by the component matches Appendix A verbatim (no stray capitalisation, no missing `{firstName}` interpolation, no extraneous punctuation).
17. The label `Upload first immunization record` is rendered exactly as written (American spelling preserved per ticket; §5.2 #14).
18. The description `Start the immunisation history` is rendered exactly as written (British spelling in body; §5.2 #14). The simultaneous American/British spelling on the same tile is **not** a regression — it is a deliberate documented divergence.

**Out-of-scope verification (PD-921 also audits these as not-shipped surfaces) (4)**

19. **No** "more suggestions" footer renders. (See §5.4.)
20. **No** per-tile completion-state badge or "Done" indicator renders. (See §5.4.)
21. **No** per-tile dismiss / X button renders. (See §5.4.)
22. **No** "Why am I seeing this?" disclosure renders. (See §5.4.)

PD-921 will translate this 22-item list into per-fixture × per-viewport scenarios; PD-923 will overlay WCAG-citation acceptance items on top of items 9–12.

---

## §9 — Known limitations & explicit non-stance

1. **Profile-agnostic at v1.** Every profile sees the same four tiles regardless of completion state (§7.1). A profile with 12 immunisation records still sees "Upload first immunization record". The completion-aware upgrade is deferred to v2 (§7.2).
2. **Destination pages do not yet branch on the type/template query parameters.** `/uploads?type=immunization` lands on the generic uploads page; the type pre-selection lands in a future destination upgrade (§2.5). The URLs are committed at v1 so analytics can segment immediately and the destinations can read the params transparently when they ship.
3. **No per-profile-type variation in inventory or copy at v1.** A `child` profile, a `care-managed` profile, and a `self` profile all see the same four tiles (§7.3). Per-profile-type vocabulary is a v3 concern.
4. **No telemetry emission at v1.** The eight ids are forward-declared in `hero-telemetry.ts` and unemitted. A user activating a tile triggers a server-rendered `<a>` navigation only; no `[hero-action]` console event fires (§6.4). v2 client-component upgrade widens emission.
5. **American-spelling label, British-spelling body.** The label `Upload first immunization record` (American) and the description `Start the immunisation history` (British) coexist on tile #1 — a deliberate trade-off between *quote the parent ticket verbatim* and *match body-copy locale conventions* (§5.2 #14). A future locale-pass will normalise; v1 ships the divergence to keep ticket-traceability cleanly auditable.
6. **No empty-state / "all caught up" message at v1.** Because the panel is profile-agnostic at v1, every profile sees four tiles unconditionally; the empty-state is only meaningful in the v2 completion-aware regime (§7.2).
7. **`Stethoscope` icon vs `BadgeCheck` icon — one is more clinical, the other is more administrative.** The mismatch is deliberate: tile #3 (Request records from GP) is clinical-adjacent; tile #4 (Link insurance) is administrative. Reading the icon column top-to-bottom (`Syringe` → `AlertTriangle` → `Stethoscope` → `BadgeCheck`) traces a clinical-to-administrative gradient that mirrors the friction gradient in §2.1.
8. **No keyboard shortcut to the panel.** A user with a screen reader who wants to jump to the panel must navigate sequentially from the top of the page. Same v2-eligible enhancement as PD-914 §8 item 4.
9. **No animation on tile hover or focus.** Same posture as PD-914 §5.4 / PD-918's reduced-motion stance — colour transitions only, no opacity / scale / translate animations. Reduced-motion is satisfied trivially.
10. **`Suggested next steps` heading vs panel vs ticket title** — the doc, ticket, and panel use three slightly different phrases:
    - **Ticket title:** "Suggested Next Actions Panel"
    - **Panel heading:** "Suggested next steps"
    - **Constant name:** `SUGGESTED_NEXT_ACTIONS_COPY` / `SUGGESTED_NEXT_ACTIONS_ACTION_IDS`
    - **Component name:** `SuggestedNextActionsPanel` / file `suggested-next-actions-copy.ts`
    The panel heading uses *steps* (instead of *actions*) because *"Suggested next actions"* in the heading would visually echo the Quick Action Strip's "Quick actions" phrasing too closely; *"steps"* differentiates the panel's editorial register and reinforces the look-forward narrative beat. The constant and component names retain *"actions"* to match ticket / file conventions and avoid a code-symbol-vs-ticket-title divergence at the code layer.

---

## Appendix A — Verbatim microcopy constant

This is the authoritative source PD-924 will mirror, line-for-line, in `src/components/profile-detail/suggested-next-actions-copy.ts`. If the two diverge, PD-921's microcopy-parity scenario will flag it.

```typescript
/**
 * Suggested Next Actions Panel — Microcopy Constant (PD-920 / PD-924)
 *
 * Single source of truth for every string the page-level Suggested
 * Next Actions Panel renders: the section heading, the intro line,
 * the four action labels, the per-action descriptions, the ARIA
 * templates, and the group label.
 *
 * Sibling to `quick-action-strip-copy.ts` (PD-911) and
 * `recent-activity-copy.ts` (PD-918). The three surfaces coexist on
 * the profile detail page with complementary semantics — Quick
 * Action Strip is anytime workflow dispatch, Recent Activity Panel
 * is look-back, this panel is look-forward / next-step prompt.
 *
 * Spec: PD-925 — Suggested Next Actions Panel: Microcopy & Guidance
 *       (`docs/usability/pd-925-suggested-next-actions-copy.md`).
 *       Appendix A is the authoritative reflection.
 *
 * Tone gates inherited from PD-870 §1.2 / PD-833 §5 / PD-914 §4.1.
 * Panel-specific gates are documented in PD-925 §5.2.
 *
 * If you change a string here, update PD-925 §5.3 + Appendix A in
 * the same change so the QA microcopy-parity scenario (PD-921)
 * keeps passing.
 */

export const SUGGESTED_NEXT_ACTIONS_COPY = {
  heading: "Suggested next steps",
  introTemplate:
    "A short list of next moves to keep {firstName}'s vault current.",
  groupAriaTemplate: "Suggested next steps for {firstName}",
  tiles: [
    {
      id: "upload-immunization",
      label: "Upload first immunization record",
      description: "Start the immunisation history",
      ariaTemplate: "Upload {firstName}'s first immunisation record",
    },
    {
      id: "add-allergy",
      label: "Add allergy information",
      description: "Capture known allergies",
      ariaTemplate: "Add allergy information to {firstName}'s timeline",
    },
    {
      id: "request-gp",
      label: "Request records from GP",
      description: "Ask the registered GP for records",
      ariaTemplate: "Request records from {firstName}'s GP",
    },
    {
      id: "link-insurance",
      label: "Link insurance information",
      description: "Add carrier and policy details",
      ariaTemplate: "Link insurance information for {firstName}",
    },
  ],
} as const;

export type SuggestedNextActionsCopy = typeof SUGGESTED_NEXT_ACTIONS_COPY;
```

The apostrophes in every `ariaTemplate` are U+0027 (straight apostrophe in the template, interpolated unchanged via the `interpolate` helper from `profile-hero-copy.ts`). If authoring locale-specific copy in a future PR, the curly apostrophe (U+2019) can be adopted — the helper is Unicode-safe.

The `tiles` array is an **ordered tuple** at v1, not an unordered set — index 0 is the first-rendered tile, index 3 is the last. PD-924's render iterates the array in declaration order; reordering the array is the one-line edit to reorder the panel.

---

## Appendix B — Destination map (precondition for PD-922)

PD-922 (action handler integration) authors `src/components/profile-detail/suggested-next-actions-handlers.ts` — sibling to `quick-action-strip-handlers.ts`. The handler module is a pure URL builder; same posture as the strip's handler (PD-914 Appendix C).

The full v1 destination map:

| Tile id | Route | Query params (in addition to `profileId` + `profileName`) |
|---|---|---|
| `upload-immunization` | `/uploads` | `type=immunization` |
| `add-allergy` | `/timeline` | `type=allergy` |
| `request-gp` | `/requests` | `template=gp` |
| `link-insurance` | `/uploads` | `type=insurance` |

The handler module's expected shape:

```typescript
export interface SuggestedNextActionsHrefs {
  /** "Upload first immunization record" -> `/uploads?profileId=…&profileName=…&type=immunization` */
  uploadImmunization: string;
  /** "Add allergy information" -> `/timeline?profileId=…&profileName=…&type=allergy` */
  addAllergy: string;
  /** "Request records from GP" -> `/requests?profileId=…&profileName=…&template=gp` */
  requestGp: string;
  /** "Link insurance information" -> `/uploads?profileId=…&profileName=…&type=insurance` */
  linkInsurance: string;
}

export function buildSuggestedNextActionsHrefs(
  profile: DetailProfile,
): SuggestedNextActionsHrefs {
  const base = new URLSearchParams({
    profileId: profile.id,
    profileName: profile.firstName,
  });

  const uploadImmunization = new URLSearchParams(base);
  uploadImmunization.set("type", "immunization");

  const addAllergy = new URLSearchParams(base);
  addAllergy.set("type", "allergy");

  const requestGp = new URLSearchParams(base);
  requestGp.set("template", "gp");

  const linkInsurance = new URLSearchParams(base);
  linkInsurance.set("type", "insurance");

  return {
    uploadImmunization: `${ROUTES.uploads}?${uploadImmunization.toString()}`,
    addAllergy: `${ROUTES.timeline}?${addAllergy.toString()}`,
    requestGp: `${ROUTES.requests}?${requestGp.toString()}`,
    linkInsurance: `${ROUTES.uploads}?${linkInsurance.toString()}`,
  };
}
```

Encoding is delegated to `URLSearchParams` so unusual first names round-trip cleanly through the destination pages' `useSearchParams()` reads (same posture as PD-914 / `buildQuickActionStripHrefs`).

The four tiles map to **three** destination routes (`/uploads` × 2, `/timeline` × 1, `/requests` × 1). The `/uploads` route serves both immunisation and insurance — the destination's eventual branching reads `type=immunization` vs `type=insurance` to select the appropriate pre-selected tag in its new-record form (§2.5).

---

## Appendix C — PD-855 §F §7 banned-string allowlist additions

PD-855 §F §7 maintains the master list of banned strings + their allowlisted exceptions. This doc files three additions to the allowlist:

| String | Why allowlisted | Where it appears |
|---|---|---|
| `next steps` (lowercase, in body) | Required by §5.2 #12 to surface the panel's look-forward semantic; "next" is otherwise on the watch list as a lazy filler word | Heading: `Suggested next steps` · Group ARIA: `Suggested next steps for {firstName}` |
| `next moves` (lowercase, in body) | Required by §5.2 #13 as the forward-temporal cue; "moves" is otherwise off the standard tone register | Intro: `A short list of next moves to keep {firstName}'s vault current.` |
| `vault current` (lowercase, in body) | Required by §5.2 #13's forward-temporal cue requirement; `vault` is the product noun, `current` is the temporal adjective; combination is allowlisted only as a closing fragment of an intro line, not as a generic register | Intro: `…to keep {firstName}'s vault current.` |

These three additions narrow the §F §7 master ban with **panel-scoped** exceptions only — they do NOT relax the ban for other surfaces. A future surface that wants to use any of these phrases must file its own §F §7 amendment justifying the surface-specific need.

The banned-string master list itself remains unchanged by this doc — no new bans are added; only three allowlist entries.

---

## Appendix D — `hero-telemetry.ts` amendment (forward declaration)

PD-924 will land the following diff in `src/lib/profile-detail/hero-telemetry.ts`. The diff is **append-only** to `ProfileDetailActionId` and adds one new closed enum + one new type alias:

```typescript
/**
 * Closed enumeration of every event the page-level Suggested Next
 * Actions panel (PD-920 / PD-924) can emit. Sibling to the seven
 * existing surface enums per PD-876 §6.3 **Shape B** — the panel
 * owns its own narrow enum rather than re-using the strip's or
 * recent-activity's ids, because the panel's action semantics
 * diverge (the panel is forward-looking next-step prompt; the strip
 * is anytime workflow dispatch; recent-activity is look-back).
 *
 * V1 note: the panel is rendered as a server component at v1 (pure
 * Link CTAs with no client-side state or interactive handlers).
 * These ids are forward-declared here so PD-921 (cross-device QA)
 * and PD-926 (implementation reference) have a stable surface to
 * reference, and so the future client upgrade (when completion-
 * aware tile suppression lands and tap telemetry begins emitting)
 * has a pre-wired event schema. Until that upgrade the enum has
 * no emitters at runtime — same posture as RECENT_ACTIVITY_ACTION_IDS
 * and intentional per PD-925 §6.4.
 *
 *   - `next-action-upload-immunization`: Upload first immunization
 *                                        record tile tapped (navigates
 *                                        to `/uploads?…&type=immunization`).
 *                                        Analytics can diff this
 *                                        against the strip's
 *                                        `strip-upload-document` to
 *                                        measure which entry surface
 *                                        users prefer for typed-vs-
 *                                        untyped upload intents.
 *   - `next-action-add-allergy`        : Add allergy information tile
 *                                        tapped (navigates to
 *                                        `/timeline?…&type=allergy`).
 *   - `next-action-request-gp`         : Request records from GP tile
 *                                        tapped (navigates to
 *                                        `/requests?…&template=gp`).
 *                                        Distinct from the strip's
 *                                        `strip-request-provider-records`
 *                                        — that surface initiates a
 *                                        generic provider request;
 *                                        this one is GP-templated.
 *   - `next-action-link-insurance`     : Link insurance information
 *                                        tile tapped (navigates to
 *                                        `/uploads?…&type=insurance`).
 *                                        Distinct from PD-887's
 *                                        `view-insurance-stub` — that
 *                                        is a section-row stub; this
 *                                        is a real upload destination.
 */
export const SUGGESTED_NEXT_ACTIONS_ACTION_IDS = [
  "next-action-upload-immunization",
  "next-action-add-allergy",
  "next-action-request-gp",
  "next-action-link-insurance",
] as const;

export type SuggestedNextActionsActionId =
  (typeof SUGGESTED_NEXT_ACTIONS_ACTION_IDS)[number];

export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId
  | RecentActivityActionId
  | SuggestedNextActionsActionId;   // ← eighth surface widened in
```

Shape B precedent chain: PD-872 → PD-876 → PD-883 → PD-887 → PD-896 → PD-911 → PD-918 → **PD-924 (consumes this doc's forward declaration)**.

No existing ids change. No existing types change beyond the union widening. No call sites change.

---

## Appendix E — Per-fixture render matrix (PD-921 input)

The panel is profile-agnostic at v1 (§7.1) — every fixture renders all four tiles identically. PD-921's QA matrix exercises every fixture × viewport cell to verify this invariant.

| Fixture | Viewport | Expected tiles | Telemetry emission expected |
|---|---|---|---|
| `self` (Sophia) | 375 × 667 (iPhone SE) | 4, horizontal-scroll | None (v1 server component) |
| `self` (Sophia) | 768 × 1024 (iPad mini portrait) | 4, 2 × 2 grid | None |
| `self` (Sophia) | 1280 × 800 (laptop) | 4, 1 × 4 grid | None |
| `margaret` (care-managed) | 375 × 667 | 4, horizontal-scroll | None |
| `margaret` (care-managed) | 1280 × 800 | 4, 1 × 4 grid | None |
| `james` (child) | 375 × 667 | 4, horizontal-scroll | None |
| `james` (child) | 1280 × 800 | 4, 1 × 4 grid | None |

Notes for PD-921:

- The panel does **not** vary by `profileType`. All three fixtures render all four tiles identically. This is the v1 invariant; per-profile-type variation lands at v3 (§7.3).
- The expected telemetry emission column is **None** for every cell — at v1 there is no `onClick` handler to call `trackHeroAction`. PD-921 should explicitly verify the absence of `[hero-action]` console events when tiles are tapped (negative test).
- The aria-label on each tile is interpolated with the fixture's `firstName` — Sophia's tiles read "Upload Sophia's first immunisation record" etc.; Margaret's tiles read "Upload Margaret's first immunisation record" etc.; James's tiles read "Upload James's first immunisation record" etc. PD-921 should verify the interpolation per fixture.

PD-923's accessibility scenarios will overlay keyboard, screen-reader, and contrast scenarios on top of this matrix.

---

## Appendix F — Cross-doc cascade register

This doc creates the following downstream cascades. PD-926 (implementation reference) will close out the cascade list once the build, handlers, QA, and visual-clarity-a11y subtasks land.

| Document / file | Edit type | What changes | Owner subtask |
|---|---|---|---|
| `src/lib/profile-detail/hero-telemetry.ts` | Append-only | Add `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (4 ids) + `SuggestedNextActionsActionId` type alias + widen `ProfileDetailActionId` union | PD-924 |
| `src/components/profile-detail/suggested-next-actions-copy.ts` | New file | Verbatim copy from Appendix A | PD-924 |
| `src/components/profile-detail/SuggestedNextActionsPanel.tsx` | New file | Pure server component matching §4 composition graph | PD-924 |
| `src/components/profile-detail/suggested-next-actions-handlers.ts` | New file | URL builder matching Appendix B | PD-922 |
| `src/components/profile-detail/index.ts` | Append-only | Re-export `SuggestedNextActionsPanel` | PD-924 |
| `src/app/(protected)/family-vault/[profileId]/page.tsx` | One-line edit | Insert `<SuggestedNextActionsPanel profile={profile} />` after `<RecentActivityPanel profile={profile} />` (§1.1) | PD-924 |
| `docs/architecture/pd-867-profile-detail-implementation.md` | Section addition | Add a section documenting the new panel — same shape as the existing PD-911 / PD-918 panel sections (PD-867 is the route's implementation reference; the eighth surface follows the seven existing ones) | PD-926 |
| `docs/usability/pd-855-page-microcopy-guide.md` | Three allowlist entries | Append the three §F §7 allowlist entries from Appendix C | PD-926 |
| `docs/usability/pd-914-quick-action-strip-accessibility.md` §1.2 | Diagram amendment | Append the *Direction* zone to the vertical-zone diagram (§1.2 of this doc shows the amended version) | PD-926 |
| `docs/usability/pd-917-recent-activity-accessibility.md` §1.2 | Diagram amendment | Same — append the *Direction* zone | PD-926 |
| `docs/architecture/pd-916-recent-activity-implementation.md` | Cross-link | Add a "see also" link pointing to PD-925 / the panel — the two are siblings under the look-back/look-forward pairing | PD-926 |

The `pd-867`, `pd-914`, `pd-917`, `pd-916` edits are **deferred to PD-926** because they are descriptive close-out updates that should reflect the *shipped* state of the panel; filing them now would create a window where the docs reference a panel that does not yet exist. PD-926's first task is to walk this register top-to-bottom and apply each edit.

---

## Appendix G — Changelog

| Date | Change | Owner |
|---|---|---|
| 2026-04-26 | PD-925 v1 authored; spec frozen for PD-923 / PD-924 / PD-922 / PD-921 / PD-926 consumption | PD-925 |


