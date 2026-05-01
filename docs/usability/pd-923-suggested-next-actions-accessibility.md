# PD-923 — Suggested Next Actions Panel: Visual Clarity & Accessibility

> **Parent story:** [PD-920 — Task 10.3 — Build "Suggested Next Actions" Panel](https://glonextech.atlassian.net/browse/PD-920) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-923 — Ensure Visual Clarity and Accessibility of Suggested Next Actions Panel](https://glonextech.atlassian.net/browse/PD-923).
> **Sibling subtasks under PD-920:** [PD-925 — Write Microcopy and Guidance](https://glonextech.atlassian.net/browse/PD-925) (Done; this doc consumes its strings + action inventory + telemetry seam verbatim) · [PD-924 — Implement Suggested Next Actions Panel Functionality](https://glonextech.atlassian.net/browse/PD-924) (Not started; consumes both this doc and PD-925) · [PD-922 — Integrate Action Handlers](https://glonextech.atlassian.net/browse/PD-922) (Not started; consumes PD-925 Appendix B and this doc's CTA-activation contract) · [PD-921 — Test Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-921) (Not started; audits against §7 acceptance gate + Appendix E + Appendix F) · [PD-926 — Document Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-926) (Not started; close-out reference).
>
> **Authoring order.** Spec authored **before** the build, the canonical spec-first sequence — the same convention used for PD-870 (hero), PD-876 (cards row), PD-883 (personal info), PD-887 (health basics), PD-890 (profile notes), PD-896 (tab navigation). PD-923 is the *second* of two specs (PD-925 microcopy was first) that PD-924's build consumes verbatim. This is the **forward-looking** a11y spec — not retroactive (vs PD-914 / PD-917 which formalised already-shipped surfaces). The reverse ordering would risk the build making ad-hoc a11y decisions before this contract is frozen; freezing the contract first means PD-924 can implement against a complete spec without re-deriving WCAG citations.
>
> **Server-component posture.** Inherited verbatim from PD-925 §1.5 / §3.1 / §6.4 — the panel ships as a pure server component at v1 (no `useState`, no `onClick`, no `"use client"` directive; four plain `<Link>` CTAs and one `role="group"` wrapper). Telemetry forward-declared in `hero-telemetry.ts` (PD-925 Appendix D) but **unemitted at runtime at v1**. Same posture as Recent Activity Panel (PD-917 / PD-918). PD-921 will explicitly verify the no-emission invariant.
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-925-suggested-next-actions-copy.md`](./pd-925-suggested-next-actions-copy.md) — the **microcopy spec**. Owns every string the panel renders (heading, intro, group ARIA label, four labels, four descriptions, four CTA aria-templates), the closed 4-tile inventory, the friction-gradient ordering, the destination map, and the eighth-surface telemetry enum forward-declaration. This doc is the load-bearing pre-condition; do not read PD-923 (this doc) without reading PD-925 first.
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns the `interpolate(template, vars)` helper and the curly apostrophe (U+2019) convention. The aria-template strings PD-923 consumes are interpolated through this helper at render time.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical tone-gate register**. PD-925 ratifies tone-gate compliance; this doc inherits it without re-auditing.
> - [`docs/usability/pd-914-quick-action-strip-accessibility.md`](./pd-914-quick-action-strip-accessibility.md) — the **closest sibling a11y spec**. Establishes the page-level workflow-tile a11y pattern this panel re-uses with a forward-looking semantic. Owns the `role="group"` over-`role="toolbar"` ADR (§3.1), the per-tile aria-label override pattern (§3.2), the tab-order-without-roving-tabindex pattern (§3.4), and the WCAG-citation acceptance-gate shape this doc inherits.
> - [`docs/usability/pd-917-recent-activity-accessibility.md`](./pd-917-recent-activity-accessibility.md) — the **immediate-sibling a11y spec**. Establishes the server-component-with-typed-`Link` a11y posture this panel inherits verbatim. Owns the `<section aria-labelledby>` + `role="group"` cluster pattern (§3.1), the heading-level ADR (§3.5), the no-emitters-at-v1 telemetry stance (§6.1), and the keyboard / screen-reader announcement matrix shape (Appendix F).
> - [`docs/usability/pd-896-tab-navigation-copy.md`](./pd-896-tab-navigation-copy.md) — the **tab navigation spec**. Establishes the interactive-surface acceptance gate, the keyboard-contract pattern, and the closed-prop-surface discipline this doc inherits.
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the **consolidated page guide**. Owns the banned-strings master list (§F §7) — PD-925 Appendix C added three panel-scoped allowlist entries; this doc does not amend the list further.
> - [WAI-ARIA APG — "Group"](https://www.w3.org/TR/wai-aria-1.2/#group), [WAI-ARIA — `aria-label`](https://www.w3.org/TR/wai-aria-1.2/#aria-label), [WAI-ARIA — `aria-labelledby`](https://www.w3.org/TR/wai-aria-1.2/#aria-labelledby) — the a11y references for the chosen pattern. **Not** the WAI-ARIA Toolbar / Menu / Listbox / Grid patterns (§3.1 ADR-1 documents the rejection rationale).
> - [WCAG 2.1 — 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html), [WCAG 2.1 — 1.4.3 Contrast (Minimum) (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html), [WCAG 2.1 — 2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), [WCAG 2.1 — 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html), [WCAG 2.1 — 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html), [WCAG 2.1 — 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html), [WCAG 2.1 — 4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html) — the seven explicit WCAG clauses the acceptance gate (§7) cites.
>
> **Reading order.** A first-time author on this panel should read **PD-864 → PD-870 → PD-914 → PD-917 → PD-925 → PD-923 (this doc) → the file you are about to edit**. PD-864 explains *why the panel lives in the `sections` slot, not the `nav` slot*; PD-870 explains *the tone-gate scaffold and the `interpolate()` convention*; PD-914 explains *the workflow-tile a11y pattern this panel inherits with a forward-looking twist*; PD-917 explains *the server-component-`<Link>` posture this panel copies verbatim*; PD-925 tells you *what every string says and why those four actions were chosen*; PD-923 (this doc) tells you *exactly what each tile announces, what WCAG clauses it satisfies, which keys activate each tile, what the focus-ring contract looks like, and how the surface behaves on every viewport / theme / assistive-technology cell*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Visual clarity & accessibility spec (this doc) | In progress | [PD-923](https://glonextech.atlassian.net/browse/PD-923) | — |
| Microcopy & guidance spec | **Done** | [PD-925](https://glonextech.atlassian.net/browse/PD-925) | §2 — Action inventory · §4 — Tone gates · §6 — Telemetry contract · Appendix B — verbatim copy · Appendix C — destination map · Appendix D — telemetry amendment |
| UI implementation | Not started | [PD-924](https://glonextech.atlassian.net/browse/PD-924) | §1 — Surface placement · §3 — Semantics & ARIA contract · §5 — Responsive behaviour · Appendix A — component props |
| Action handler integration | Not started | [PD-922](https://glonextech.atlassian.net/browse/PD-922) | §3.6 — Click-to-activate contract · Appendix C — destination map (cross-reference) |
| Cross-device test plan | Not started | [PD-921](https://glonextech.atlassian.net/browse/PD-921) | §7 — Acceptance gate · Appendix E — Per-fixture × per-viewport render matrix · Appendix F — Keyboard & screen-reader matrix |
| Implementation reference doc | Not started | [PD-926](https://glonextech.atlassian.net/browse/PD-926) | (consumes everything below + PD-925 as the spec source) |

This doc files **zero audit patches** because it is authored against a not-yet-built component. Audit patches against PD-924's build (if any) will be filed by PD-921 during cross-device QA.

---

## §1 — Surface placement & shape

This section is **a cross-reference** to PD-925 §1 plus a small a11y-specific addendum. PD-925 owns the placement decision; this doc owns the a11y consequences of that placement.

### §1.1 Slot activation (cross-reference)

PD-925 §1.1 ratifies the placement: the panel is inserted into `<ProfileDetailShell>`'s `sections` slot, **after** `<RecentActivityPanel>` and **before** the registry-iteration `sections.map(…)` loop. PD-924 will land that one-line edit in `src/app/(protected)/family-vault/[profileId]/page.tsx`. PD-923 (this doc) does not re-author the placement; it ratifies the **a11y consequence** of the placement decision in §1.2.

### §1.2 Heading-outline impact

The panel renders a real `<h2>` (heading text: `Suggested next steps`, per PD-925 §5.3). This `<h2>` enters the page's heading-outline alongside the six registry-driven section headings (`Personal information`, `Health basics`, `Medical records`, `Health timeline`, `Profile notes`, `Shared access`). The full page outline becomes:

```
<h1>{firstName}'s profile</h1>                    ← from <ProfileHero>
  <h2>Recent activity</h2>                         ← from <RecentActivityPanel> (PD-917)
  <h2>Suggested next steps</h2>                    ← from <SuggestedNextActionsPanel> (this doc) ← NEW
  <h2>Personal information</h2>                    ← from registry
  <h2>Health basics</h2>                           ← from registry
  <h2>Medical records</h2>                         ← from registry
  <h2>Health timeline</h2>                         ← from registry
  <h2>Profile notes</h2>                           ← from registry
  <h2>Shared access</h2>                           ← from registry
```

The Quick Action Strip, in contrast, renders **no** visible heading (PD-914 §1.2 documents the deliberate asymmetry — the strip is a pure dispatcher, not a content region). So the heading-outline is one tighter than the visual-zone count: 8 `<h2>`s for 9 visible page-level zones.

This satisfies [WCAG 2.4.6 Headings and Labels (AA)](https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html) — every page-level region with a topic carries a heading; assistive-technology users navigating by `H` (NVDA / JAWS) or rotor (VoiceOver) jump cleanly between the 8 zones.

### §1.3 Landmark-outline impact

The panel itself is **not** a landmark. It is wrapped in a plain `<section>` element with `aria-labelledby` (which makes the section a `region` landmark in the AT layer, but only because of the `aria-labelledby` — without it, `<section>` is not exposed as a landmark per the [HTML AAM spec](https://www.w3.org/TR/html-aam-1.0/)).

The page's landmark outline becomes:

```
<header>                                             ← from <ProfileDetailShell>
  ↳ navigation: Breadcrumb                           ← <nav aria-label="Breadcrumb">
<main>                                               ← from <ProfileDetailShell>
  ↳ region: Recent activity                          ← from <RecentActivityPanel> (PD-917)
  ↳ region: Suggested next steps                     ← ← from this doc ← NEW
  ↳ region: Personal information                     ← from registry section wrapper
  ↳ region: Health basics                            ← from registry
  ↳ region: Medical records                          ← from registry
  ↳ region: Health timeline                          ← from registry
  ↳ region: Profile notes                            ← from registry
  ↳ region: Shared access                            ← from registry
  ↳ navigation: Profile sections                     ← <ProfileSectionNav> aria-label
```

Eight `region` landmarks inside `<main>` plus one inside `<header>` and one outside. This is at the high end of "reasonable landmark density" (NVDA's documentation suggests ≤ 10 regions per page); we land at exactly 10 regions. PD-921's screen-reader scenarios will verify the rotor navigation is clean and not noisy at this density.

Alternative landmark roles considered for the panel:

| Candidate role | Verdict | Rationale |
|---|---|---|
| `<aside>` | Rejected | Implies tangential; the panel's editorial intent is *primary* (the AC-delivery surface — see PD-925 §1.2). |
| `<nav>` | Rejected | Conflicts with the existing `<ProfileSectionNav>` which legitimately owns the `nav` landmark for the profile-detail page. A second `nav` would dilute the navigation-rotor experience. |
| `<form>` | Rejected | The panel contains no form controls; tiles are `<a>` not `<button>`-with-form-action. |
| `<article>` | Rejected | Implies independently distributable content; the panel is contextually bound to the profile. |
| **`<section aria-labelledby>` (chosen)** | Accepted | Clean `region` landmark per HTML AAM; matches PD-917's choice for Recent Activity Panel; consistent with the registry-driven sections' wrapper pattern. |

### §1.4 No interaction with the section-navigation rail

`<ProfileSectionNav>` (PD-896) renders a left-rail tab-style navigation list of the six registry-driven sections. The Suggested Next Actions Panel **does not appear** in that rail because it is not a registry entry. This is a deliberate decision — `ProfileSectionNav` is the navigation surface for *deep content sections*, and the panel is a *page-level digest surface* (same posture as the strip and Recent Activity Panel, neither of which appears in the rail).

A user wanting to jump to the panel via keyboard does so via:

- The page-level region rotor (NVDA `D`, VoiceOver `Ctrl+Cmd+L`).
- The page-level heading rotor (NVDA `H`, VoiceOver `Ctrl+Cmd+H`).
- Sequential `Tab` from the surface above (Recent Activity Panel's last CTA).

A keyboard shortcut to the panel is **not** added at v1. PD-921 §8 item 8 (cross-reference: PD-925 §9 item 8) documents this as a v2-eligible enhancement — same posture as the strip and Recent Activity Panel.

---

## §2 — Action inventory (cross-reference to PD-925 §2)

This section is intentionally short. PD-925 §2 owns the closed 4-tile inventory:

| # | Label | Description | Telemetry id |
|---|---|---|---|
| 1 | Upload first immunization record | Start the immunisation history | `next-action-upload-immunization` |
| 2 | Add allergy information | Capture known allergies | `next-action-add-allergy` |
| 3 | Request records from GP | Ask the registered GP for records | `next-action-request-gp` |
| 4 | Link insurance information | Add carrier and policy details | `next-action-link-insurance` |

All four tiles **navigate** at v1 (zero stubs — PD-925 §2.4). The destination map lives in PD-925 Appendix B; the URL builder shape lives there too. PD-923 (this doc) does not re-author either.

The a11y consequence of the zero-stub commitment: every tile is an `<a>` element (rendered by Next.js `<Link>`). There are **no** `<button>` elements in the panel at v1. This simplifies the keyboard-activation contract (§3.6) — `Enter` activates, `Space` does not, on every tile.

PD-925 §2.1's friction-gradient ordering (most concrete first → most ambient last) is preserved verbatim. The DOM order matches the visual order at every breakpoint (§5.1 / §5.2 — no reordering between viewports, no roving-tabindex, no hidden tiles).

---

## §3 — Semantics & ARIA contract

The load-bearing section. Eight ADRs codify the panel's a11y contract. PD-924 implements against them verbatim; PD-921 audits against them; any divergence is a bug, not an alternative interpretation.

### §3.1 ADR-1 — `<section aria-labelledby>` outer wrapper + `role="group"` inner cluster

**Decision:** the panel is wrapped in two distinct semantic containers, each with a different role:

```html
<section id="suggested-next-actions"
         aria-labelledby="suggested-next-actions-heading">     ← outer: region landmark
  <h2 id="suggested-next-actions-heading">Suggested next steps</h2>
  <p>{intro}</p>
  <Card>
    <CardContent>
      <div role="group"
           aria-label="Suggested next steps for {firstName}">    ← inner: ARIA group
        <a …>tile 1</a>
        <a …>tile 2</a>
        <a …>tile 3</a>
        <a …>tile 4</a>
      </div>
    </CardContent>
  </Card>
</section>
```

**Why two containers and not one?**

- The outer `<section aria-labelledby>` becomes a `region` landmark per [HTML AAM](https://www.w3.org/TR/html-aam-1.0/) and supplies the page-level *navigable destination*. Its accessible name is the visible `<h2>` text (`Suggested next steps`). A user navigating by region rotor lands on this region by name.
- The inner `role="group"` supplies the per-tile-group *announcement context*. Its accessible name is interpolated with `{firstName}` (`Suggested next steps for Sophia`), which the heading alone does not include. A user navigating into the tile group hears the personalised context once on entry, then each tile's aria-label per focus-change.

This is the same two-container pattern used by `<RecentActivityPanel>` (PD-917 §3.1). The pattern is load-bearing: collapsing to a single container would either lose the personalised group announcement (heading-only naming) or leak landmark noise into every tile (`region`-on-the-grid would announce the heading on every focus-enter into the panel).

**Why not `<aside>`, `<nav>`, `<form>`, or `<article>`?** Documented in §1.3.

**Why not WAI-ARIA Toolbar / Menu / Listbox / Grid?**

| Pattern | Verdict | Rationale |
|---|---|---|
| `role="toolbar"` | Rejected | Toolbar requires arrow-key navigation between children with home/end wrapping. The four tiles are independent links reachable via Tab — overriding Tab's natural cycle with a roving-tabindex contract would surprise users; the implementation overhead is disproportionate to the benefit. |
| `role="menu"` | Rejected | Menu implies a pop-up / transient surface opened from a menubar or menubutton. The panel is always-visible. Not a fit. |
| `role="listbox"` | Rejected | Listbox implies selection (one of N is "active"); the tiles are commands, not selectable items. |
| `role="grid"` | Rejected | Grid implies a 2D selection / navigation pattern (arrow keys move between cells). Same surprise-Tab problem as toolbar. |
| **`role="group"` (chosen)** | Accepted | Per WAI-ARIA: "a set of user interface objects that is not intended to be included in a page summary". Matches the panel exactly — four related tiles clustered for proximity and announcement context, but each individually reachable and each carrying its own semantic purpose. |

ADR-1 mirrors PD-914 §3.1 / PD-917 §3.1 — three workflow-tile surfaces in a row using the same pattern.

### §3.2 ADR-2 — Per-tile `aria-label` overrides visible label + description

**Decision:** each `<a>` tile carries an `aria-label` interpolated from `ariaTemplate` (PD-925 Appendix A). The aria-label is the canonical announcement; the visible `label` + `description` are sighted-user affordances only.

Example — the Upload first immunization record tile:

| Surface | Content |
|---|---|
| Visible label | `Upload first immunization record` |
| Visible description | `Start the immunisation history` |
| Screen-reader announcement (`aria-label`) | `Upload Sophia's first immunisation record` |

The aria-label intentionally:

1. **Includes `{firstName}` exactly once** — a screen-reader user navigating in via the region rotor still hears the personalised target on focus, even if they skipped the group announcement.
2. **Uses British spelling for `immunisation`** — the body-copy register is British (PD-925 §5.2 #14 documents the deliberate American/British divergence). The aria-label is body-copy register, not ticket-quote register. The visible label retains the ticket's American spelling.
3. **Uses the curly apostrophe `'` (U+2019)** in `Sophia's` — the `interpolate(template, vars)` helper from `profile-hero-copy.ts` (PD-870) converts the literal `'s` to `'s` at runtime. PD-924's build invokes this helper exactly as the strip and Recent Activity Panel do.

**Why not `aria-labelledby` pointing at the visible label + description spans?** That would double-announce (label then description) and would not include the `{firstName}` interpolation cleanly. The single coherent aria-label announcement describes *what the tile does for whom* in one phrase, which is the most useful screen-reader experience for a command surface.

**Why not let the implicit `<a>` accessible name (= text content) carry the announcement?** Because the text content is two-line (label + description) which most ATs concatenate into a long messy string ("Upload first immunization record Start the immunisation history"). The explicit aria-label sidesteps this and delivers a clean, designed announcement.

ADR-2 mirrors PD-914 §3.2 / PD-917 §3.2.

### §3.3 ADR-3 — Icons are always `aria-hidden="true"`

**Decision:** every lucide-react icon in every tile carries `aria-hidden="true"`.

The icon is decorative; the aria-label already describes the action. Reading the icon's accessible name (e.g. "syringe-icon") on top of the aria-label would be redundant noise. ATs receiving the `aria-hidden` skip the icon entirely; sighted users see it as a visual anchor only.

The four icons (PD-925 §2):

| Tile | Icon | Decorative role |
|---|---|---|
| 1 | `Syringe` | Clinical signifier — anchors the upload-immunisation visual |
| 2 | `AlertTriangle` | Caution signifier — anchors the allergy-info visual |
| 3 | `Stethoscope` | Clinical-adjacent signifier — anchors the GP-records visual |
| 4 | `BadgeCheck` | Administrative signifier — anchors the insurance visual |

The icon-meaning gradient (clinical → administrative, top-to-bottom) is documented in PD-925 §9 item 7 and is purely visual; ATs do not consume it.

ADR-3 mirrors PD-914 §3.3 / PD-917 §3.3.

### §3.4 ADR-4 — Tab order follows DOM order; four independent stops

**Decision:** the four tiles appear in tab order in the same left-to-right (or top-to-bottom on mobile) visual order. There is **no roving-tabindex**; Tab cycles through all four tiles, then exits the panel into the first focusable element of the section stack below.

| Step | Focus position |
|---|---|
| Tab from `<RecentActivityPanel>`'s last CTA | Tile 1 (Upload first immunization record) |
| Tab × 4 | Cycles tiles 1 → 2 → 3 → 4 |
| Tab after tile 4 | Exits panel; lands on first focusable inside `<ProfileSectionNav>` |
| Shift+Tab from tile 1 | Lands back on `<RecentActivityPanel>`'s last CTA |

This is the natural behaviour of `role="group"` (the chosen pattern in §3.1). `role="toolbar"` would have required roving-tabindex (one focusable child at a time); §3.1 explains why we rejected that.

ADR-4 mirrors PD-914 §3.4 / PD-917 §3.4.

### §3.5 ADR-5 — `<h2>` heading level matches sibling surfaces

**Decision:** the heading "Suggested next steps" renders as a real `<h2>` element, with the same Tailwind class signature as the registry-driven section headings: `mb-tight text-base font-bold text-foreground sm:text-lg`.

This places the panel at the same heading level as the six registry-driven sections + Recent Activity Panel — eight `<h2>` siblings under the page-level `<h1>` from `<ProfileHero>`. Heading-outline view in dev tools / SR rotor:

```
H1: Sophia's profile
  H2: Recent activity
  H2: Suggested next steps         ← this doc
  H2: Personal information
  H2: Health basics
  H2: Medical records
  H2: Health timeline
  H2: Profile notes
  H2: Shared access
```

Why not `<h3>` (subordinate to a parent `<h2>`)? Because there is no parent `<h2>` — the panel is a top-level page region, not a sub-section of a larger region. A `<h3>` here would imply a missing `<h2>`, which would fail [WCAG 1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html).

ADR-5 mirrors PD-917 §3.5. The Quick Action Strip (PD-911 / PD-914) deliberately has **no** visible heading — the strip is an action dispatcher, not a content region. The asymmetry is intentional and documented in PD-914 §3.5.

### §3.6 ADR-6 — v1 server-component CTA posture; click-to-activate is browser-default

**Decision:** the panel is a pure server component at v1 (no `useState`, no `onClick`, no `"use client"` directive). Each tile is a Next.js `<Link prefetch={false}>` rendered as a server-side `<a>`. **Activation is browser-default** — the user clicks / taps / presses Enter, the browser navigates, no client handler fires.

Three consequences:

1. **No telemetry emission at v1.** The `next-action-*` ids are forward-declared in `hero-telemetry.ts` (PD-925 Appendix D) but unemitted at runtime. `[hero-action]` console events do **not** fire when tiles are tapped. This is the same posture as Recent Activity Panel (PD-917 §3.6 / §6.1). PD-921 will explicitly verify the no-emission invariant as a negative test.
2. **No JavaScript dependency.** The panel renders + activates correctly with JS disabled (server-rendered HTML + browser-default `<a>` activation). This is a strict accessibility win — users on assistive-technology-restricted browsers / NoScript / privacy-focused setups still get the panel.
3. **`prefetch={false}`** — same posture as the strip (PD-914) and Recent Activity Panel (PD-917). Background route resolution would warm destinations the user may never tap; given the panel surfaces forward-looking *suggestions*, the prefetch hit-rate is expected to be low and the bandwidth cost would be wasted.

When / if a future ticket flips the panel to a client component (e.g. to surface live completion-aware tile suppression — PD-925 §7.2), the call-site shape becomes:

```tsx
onClick={() => trackHeroAction("next-action-upload-immunization", { profileId, profileType })}
```

…mirroring the hero / strip / summary-cards shape verbatim. **No id rename. No URL change. No microcopy change.** PD-925's eighth-surface enum already exists; the client upgrade just adds the four call sites.

ADR-6 mirrors PD-917 §3.6 — the canonical server-component panel posture.

### §3.7 ADR-7 — Focus ring is visible on all four tiles

**Decision:** each `<a>` tile carries the standard focus-visible class set:

```
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-ring
focus-visible:ring-offset-2
focus-visible:ring-offset-background
```

The ring is **2 px**, colour `--ring` (the design system's `ring` token, secondary-teal at v1), with a **2 px offset** from the tile edge. Same ring used by every other interactive element on the profile-detail page (hero buttons, summary cards, strip tiles, Recent Activity CTAs, section nav items).

This satisfies [WCAG 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html). PD-921 will verify the ring is visible on every fixture × viewport × theme cell (Appendix E + Appendix F).

The ring is rendered via `:focus-visible` (not `:focus`), so:

- **Mouse click** on a tile does *not* render the ring (mouse users get hover state instead).
- **Keyboard Tab / Shift+Tab** to a tile renders the ring.
- **Programmatic focus** (e.g. via `Element.focus()`) renders the ring.

The `:focus-visible` heuristic is browser-default; no custom logic is needed. Browsers without `:focus-visible` support fall back to `:focus` (unstyled at v1; this is a known minor limitation — see §8 item 4).

ADR-7 mirrors PD-914 §3.7 / PD-917 §3.7.

### §3.8 ADR-8 — No tooltip, no disclosure, no hover-only affordance

**Decision:** the description text renders permanently next to the label — never in a tooltip, never hidden behind hover, never revealed by a disclosure chevron. Same for the icon: always visible, never hover-revealed.

Three rejections:

1. **Tooltip.** A tooltip would make the description unreachable on touch devices (no hover) and inaccessible to screen-reader users (the aria-label already carries the full announcement). Rejected.
2. **Disclosure chevron.** A "More info" disclosure would add a second focusable child per tile (the disclosure trigger), bloating the tab cycle from 4 to 8 stops. Rejected.
3. **Hover-only "active" state.** A description that only renders on hover would be a sighted-user-only affordance. Touch and keyboard users would never see it. Rejected.

The permanent-description posture is the simplest, most accessible choice. The trade-off is denser tile content; PD-925 §3.2 and §5.2 show how the responsive grid handles the density (mobile horizontal-scroll with `min-w-[12rem]`; desktop 4-col grid with comfortable breathing room).

ADR-8 mirrors PD-914 §3.8 / PD-917 §3.8.

---

## §4 — Tone gates (cross-reference to PD-925 §5)

PD-925 §5 owns the full tone-gate audit (8 inherited gates + 6 panel-specific gates + 15-string verdict table). This doc does not re-author. Three tone-gate items are surfaced here only because they have a direct a11y consequence:

### §4.1 The aria-label apostrophe is curly (U+2019)

Every aria-template in PD-925 Appendix A contains a literal `'` followed by `s` (e.g. `Upload {firstName}'s first immunisation record`). The `interpolate(template, vars)` helper from `profile-hero-copy.ts` (PD-870) preserves the curly apostrophe when interpolating `firstName`. So the rendered aria-label for Sophia is `Upload Sophia's first immunisation record` with a curly apostrophe — never `Sophia's` with a straight apostrophe.

Why this matters for a11y: some screen readers announce `'` (U+2019, curly) and `'` (U+0027, straight) differently. NVDA + eSpeak announces both as "apostrophe" by default; VoiceOver announces the curly variant cleanly and may pause on the straight variant on certain voices; JAWS at default verbosity skips both. Standardising on the curly apostrophe gives the most consistent cross-AT experience. PD-921's microcopy-parity scenario will spot-check the rendered apostrophes.

### §4.2 No emoji, no exclamation marks (anywhere — including aria-labels)

PD-925 §5.1 gate #1 + #2 forbid both. The a11y consequence: screen readers announce emojis and exclamation marks verbosely (NVDA reads "exclamation mark"; VoiceOver reads emoji names like "syringe medical icon"). A surface free of both reads cleanly across every AT.

PD-921 will explicitly verify the absence as part of the §7 acceptance gate.

### §4.3 The deliberate American/British spelling fork

Tile 1 has the visible label `Upload first immunization record` (American spelling, ticket-verbatim) and the body description `Start the immunisation history` (British spelling, body-copy register). PD-925 §9 item 5 documents this as a deliberate v1 trade-off.

The a11y consequence: the aria-label uses British spelling (`Upload {firstName}'s first immunisation record`). Screen-reader users hear British; sighted users see American on the label and British on the description. This is editorially mixed but a11y-consistent (the AT register is uniform). PD-921 will verify the aria-label spelling matches PD-925 Appendix A.

---

## §5 — Responsive behaviour

### §5.1 Breakpoint grid (cross-reference + a11y addendum to PD-925 §3.3)

PD-925 §3.3 ratifies the responsive grid:

```
/* 0 ≤ w < 640 px  (mobile)   */ horizontal-scroll pill row; tiles min-w-[12rem]
/* 640 ≤ w < 1024 px (tablet) */ 2-col grid (2 × 2)
/* 1024 ≤ w (desktop)         */ 4-col grid (1 × 4)
```

The a11y addendum: at every breakpoint, the **DOM order** of the four tiles matches the **visual order** (1 → 2 → 3 → 4). No CSS-grid `order` property is used, no `flex-direction: column-reverse`, no source-vs-visual divergence. ATs traverse tiles in the same order keyboard users tab through them and screen-reader users hear them; the visual order on every viewport matches both.

This satisfies [WCAG 1.3.2 Meaningful Sequence (A)](https://www.w3.org/WAI/WCAG21/Understanding/meaningful-sequence.html) — DOM-order = reading-order = focus-order.

### §5.2 Mobile horizontal-scroll a11y posture

At viewport widths below 640 px, the four tiles render as a horizontal-scroll pill row (PD-925 §3.3 / §1.4 ratifies this; same posture as the strip — PD-914 §5.2). The a11y consequences:

1. **Tab-focus auto-scrolls** off-screen tiles into view via browser default. A keyboard user tabbing through the four tiles sees each tile come into view as it gains focus. No custom JS is needed — the browser's `Element.focus()` triggers `scrollIntoView()` semantics on the focusable inside the scrolling container.
2. **Touch-scroll** works via native iOS / Android momentum scroll. No custom touch handlers; no scroll-snap (avoids the carousel-anti-pattern of trapping users on snap points).
3. **Screen-reader swipe** works via the AT's per-element navigation (NVDA browse mode, VoiceOver Item Chooser, TalkBack swipe-right). The `role="group"` ARIA wrapper announces once on entry; each tile then announces on focus. The horizontal-scroll layout is invisible to ATs — they treat it as a normal four-element list.
4. **Scrollbar chrome** is suppressed via `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` for visual quiet (matching the strip's posture). Sighted users on touch devices don't lose anything (they already use momentum scroll); sighted users on desktop browsers that report mobile-equivalent viewports (rare) lose the visual scroll cue but still get touch / wheel scroll. PD-921 Scenario 3 will verify the auto-scroll on a small-viewport probe.

PD-921 will verify the no-trap invariant: a keyboard user reaching the panel via Tab can always exit via Tab through to the next surface; there is no scroll-trap, no focus-trap, no `tabindex="-1"` on a tile that would skip it.

### §5.3 Tile min-target size (WCAG 2.5.5 AAA)

`min-h-[5.5rem]` (88 px) × `min-w-[12rem]` (192 px) on mobile. On tablet, the 2-col grid sets each tile to ≥ ~310 px wide × ~88 px tall. On desktop, the 4-col grid sets each tile to ≥ ~250 px wide × ~88 px tall.

Every viewport satisfies [WCAG 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html) by a comfortable margin (44 × 44 CSS pixels minimum; the panel's smallest tile is ~192 × 88 px = ~4 × the AAA floor).

Why AAA target size matters even though the panel is officially AA-targeted: the four tiles are forward-looking *suggestions*; missed taps drop the user out of the recommended-flow funnel. Generous targets reduce miss-rate, which directly serves the parent AC (`action-guided, not passive`).

ADR-7 (focus ring) and AAA target size combined satisfy a wider range of motor-control needs than the AA minimum requires. This is a deliberate over-spec for accessibility — same posture as PD-914 §5.3 / PD-917 §5.3.

### §5.4 Reduced-motion stance

The component's only animation is `transition-colors duration-150` on hover and focus (icon background + border color). Colour transitions are **explicitly exempt** from `prefers-reduced-motion: reduce` per [WCAG 2.3.3 Animation from Interactions (AAA) guidance notes](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html). No additional reduced-motion handling is needed.

What the panel **does not** do:

- No fade-in / fade-out on render.
- No translate / slide / scale on hover.
- No opacity-pulse or attention-seeking animation.
- No scroll-snap on the mobile horizontal-scroll row.

This means users with `prefers-reduced-motion: reduce` see exactly the same panel as users without — there is nothing to degrade. PD-921 will verify the no-animation invariant.

### §5.5 High-contrast-mode stance

The panel uses token-driven colours exclusively (`bg-card`, `text-foreground`, `border-border`, `text-muted-foreground`, `text-foreground-secondary`, `text-secondary`, `ring-ring`). These tokens map cleanly to system colours under:

- **Windows High Contrast Mode** (legacy Edge / Firefox).
- **`forced-colors: active` media query** (modern Edge / Chrome / Firefox / Safari).

The `aria-hidden` icons remain rendered (icon visibility is independent of contrast mode); their `currentColor` fill follows the system foreground colour. The focus ring (`focus-visible:ring-2`) inherits the system focus colour via the `ring-ring` token — the system's `Highlight` colour at runtime.

What the panel **does not** do:

- No `forced-colors: active` media query is added at v1. The token-driven colour palette is sufficient.
- No icon SVG fills are hard-coded to a specific hex value (which would override the system colour in forced-colors mode).
- No `background-image` is used (which would not adapt to system colours).

PD-921 Scenario 12 will verify on Windows High Contrast Mode + Firefox; Scenario 13 will verify on `forced-colors: active` + Chrome.

### §5.6 Colour-contrast verification (WCAG 1.4.3 AA)

Every text element in the panel must satisfy [WCAG 1.4.3 Contrast (Minimum) (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html):

- **Normal text** (< 18 pt or < 14 pt bold): contrast ratio ≥ 4.5 : 1.
- **Large text** (≥ 18 pt or ≥ 14 pt bold): contrast ratio ≥ 3 : 1.

The panel's text elements:

| Element | Token | Expected ratio against `bg-card` |
|---|---|---|
| `<h2>` heading text | `text-foreground` (semibold) | ≥ 4.5 : 1 (large-text-eligible at sm:text-lg, but verify against AA normal) |
| Intro `<p>` text | `text-foreground-secondary` | ≥ 4.5 : 1 |
| Tile label text | `text-foreground` (semibold) | ≥ 4.5 : 1 |
| Tile description text | `text-muted-foreground` | ≥ 4.5 : 1 |

The tokens are the same ones used by the strip and Recent Activity Panel; PD-914 §7 contrast assertions and PD-917 §7 contrast assertions both pass against the same token palette. PD-921 will spot-check the panel's text-on-card ratios on light theme + dark theme + Windows High Contrast as a regression guard.

The focus ring (`ring-ring` against `bg-card`) must satisfy ≥ 3 : 1 contrast (non-text adjacent-element ratio). Same token, same ratio as the strip; verified pass at PD-914 §7.

---

## §6 — Telemetry contract (cross-reference to PD-925 §6)

PD-925 §6 owns the telemetry contract. This doc cross-references the parts that have an a11y consequence:

### §6.1 v1 emission stance — declared, not emitted

The panel is a pure server component (§3.6). The eight `next-action-*` ids are forward-declared in `hero-telemetry.ts` but unemitted at runtime. PD-921's acceptance gate item §7 / Telemetry / 13 explicitly verifies that **no** `[hero-action]` console event fires when tiles are tapped at v1.

The a11y consequence: there is no JavaScript dependency for navigation. Users on no-script / restricted-script / AT-restricted browsers can navigate the panel as effectively as fully-scripted users. This is a strict accessibility win.

### §6.2 v2 client upgrade — same a11y posture

When / if PD-925 §7.2's v2 upgrade lands (completion-aware tile suppression + tap telemetry), the a11y contract in §3 of this doc remains valid verbatim. The client upgrade adds:

- A `useEffect` to read profile completion state (or moves data to RSC + props).
- Conditional rendering (suppress completed tiles).
- An empty-state announcement (`role="status"` informational; PD-925 §5.4 forward-declares the not-shipped strings — the v2 upgrade unfreezes that).
- Per-tile `onClick={() => trackHeroAction(…)}`.

None of these change the §3 ARIA contract. The v2 upgrade is a11y-isomorphic to v1.

PD-924 ships v1 only. PD-923 (this doc) does not anticipate the v2 a11y posture (since the v2 strings and rules are not yet authored).

---

## §7 — Acceptance gate

The load-bearing section. **30 binary-pass items** organised into seven categories. Every item is testable, every item has a single owner ticket, and every assertion in the visual / ARIA / keyboard / contrast categories cites the WCAG clause it satisfies. PD-921's QA matrix audits each item across the device / browser / AT cells. PD-924's build is judged complete only when all 30 items pass.

This section **supersedes** PD-925 §8 — the items in PD-925 §8 were forward-declared and pending PD-923's WCAG citations. The full list lives here; PD-925 §8 is now read as the contract-shape forward-declaration that this section finalises.

**Surface placement (3) — WCAG 1.3.1 Info and Relationships (A)**

1. The panel renders in the `sections` slot of `<ProfileDetailShell>`, **after** `<RecentActivityPanel>` and **before** the registry-iteration `sections.map(…)` loop. *(WCAG 1.3.1)*
2. The panel is rendered inside its own `<section id="suggested-next-actions" aria-labelledby="suggested-next-actions-heading">` wrapper. The id does **not** carry the `section-` prefix used by registry entries. *(WCAG 1.3.1 + 4.1.2)*
3. The panel is *not* registered in `PROFILE_SECTIONS` and does *not* appear in `<ProfileSectionNav>`'s registry-driven left-rail navigation. *(WCAG 1.3.1)*

**Visual clarity (5) — WCAG 1.4.3 Contrast (Minimum) (AA), 1.4.11 Non-text Contrast (AA)**

4. Four tiles render in the fixed order: Upload first immunization record → Add allergy information → Request records from GP → Link insurance information.
5. Zero declarative-stub tiles render — every tile is an `<a>` element wrapping browser-default activation; no `<button>` element exists in the panel; no `role="status"` inline status message renders for any tile activation.
6. Each tile shows icon above a label above a single-line description. Label may wrap to 2 lines on mobile; description fits on one line on every viewport ≥ 320 px wide.
7. The panel renders an `<h2>` heading "Suggested next steps" above the card and a single-sentence intro paragraph between the heading and the card.
8. Heading text contrast ratio ≥ 4.5 : 1 against `bg-card`; intro text ≥ 4.5 : 1; tile label text ≥ 4.5 : 1; tile description text ≥ 4.5 : 1; focus ring (`ring-ring`) ≥ 3 : 1 against `bg-card` (non-text adjacent-element contrast). *(WCAG 1.4.3 + 1.4.11)*

**ARIA contract (7) — WCAG 1.3.1 Info and Relationships (A) + 4.1.2 Name, Role, Value (A)**

9. The outer `<section>` carries `aria-labelledby="suggested-next-actions-heading"` and exposes a `region` landmark with accessible name "Suggested next steps". *(WCAG 1.3.1 + 4.1.2)*
10. The inner tile container is a `<div role="group" aria-label="Suggested next steps for {firstName}">` with `firstName` interpolated from `profile.firstName` via `interpolate()`. *(WCAG 1.3.1 + 4.1.2)*
11. The `<h2>` heading element exists, contributes to the page heading-outline, has `id="suggested-next-actions-heading"`, and is referenced by the section's `aria-labelledby`. *(WCAG 2.4.6 + 4.1.2)*
12. Each `<a>` tile carries an `aria-label` interpolated from the `ariaTemplate` field in PD-925 Appendix A; no tile carries the implicit text-content accessible name. *(WCAG 4.1.2)*
13. Every icon inside a tile (one `<Syringe>`, one `<AlertTriangle>`, one `<Stethoscope>`, one `<BadgeCheck>`) carries `aria-hidden="true"`. *(WCAG 1.3.1)*
14. Screen readers (NVDA + Chromium, JAWS + Chromium, VoiceOver + Safari macOS, VoiceOver + Safari iOS, TalkBack + Chrome Android) announce the group label once on entering the group, then each tile's aria-label on focus-change. The visible description is **not** double-announced. *(WCAG 4.1.2; verified in Appendix F)*
15. The DOM order of the four tiles matches the visual order at every breakpoint. No `order` CSS property, no source/visual divergence. *(WCAG 1.3.2 Meaningful Sequence (A); Appendix E verifies per-viewport)*

**Keyboard contract (5) — WCAG 2.1.1 Keyboard (A) + 2.4.7 Focus Visible (AA)**

16. Sequential `Tab` from `<RecentActivityPanel>`'s last CTA lands focus on tile 1 (Upload first immunization record). *(WCAG 2.1.1)*
17. `Tab × 4` cycles focus through tiles 1 → 2 → 3 → 4 in DOM order, with a visible focus ring on each tile. *(WCAG 2.1.1 + 2.4.7)*
18. `Tab` after tile 4 exits the panel and lands on the first focusable element of `<ProfileSectionNav>` (the tab-rail's first nav item). *(WCAG 2.1.1)*
19. `Enter` on any tile activates the tile's link (browser navigates to `href`). `Space` does **not** activate the link (HTML spec — `<a>` does not respond to Space). *(WCAG 2.1.1)*
20. Focus-visible ring (`focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`) renders on every tile on keyboard focus and is visible against light theme + dark theme + Windows High Contrast Mode + `forced-colors: active`. *(WCAG 2.4.7)*

**Target size (1) — WCAG 2.5.5 Target Size (AAA)**

21. Each tile's hit-target box is ≥ 44 × 44 CSS pixels on every viewport (panel's smallest tile is `min-h-[5.5rem]` × `min-w-[12rem]` = 88 × 192 px on mobile, comfortably above the AAA floor). *(WCAG 2.5.5)*

**Telemetry (3) — non-WCAG; ratifies PD-925 §6**

22. The `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` constant exists in `src/lib/profile-detail/hero-telemetry.ts` with exactly four ids: `next-action-upload-immunization`, `next-action-add-allergy`, `next-action-request-gp`, `next-action-link-insurance` (PD-925 Appendix D verbatim).
23. `ProfileDetailActionId` widens to include `SuggestedNextActionsActionId` (PD-925 Appendix D verbatim).
24. **No** `console.info("[hero-action]", …)` emission fires from the panel at v1. PD-921 verifies as a negative test (dev-tools console probe shows no event when each tile is tapped).

**Tone (3) — ratifies PD-925 §5**

25. Every string rendered by the component matches PD-925 Appendix A verbatim (no stray capitalisation, no missing `{firstName}` interpolation, no extraneous punctuation, no straight apostrophe `'`).
26. The label `Upload first immunization record` is rendered exactly as written (American spelling preserved per ticket; PD-925 §5.2 #14).
27. The aria-label `Upload {firstName}'s first immunisation record` uses British spelling on `immunisation` (PD-925 §5.3 row 6) — the deliberate divergence from the visible label is documented and not a regression.

**Out-of-scope verification (3) — ratifies PD-925 §5.4 not-shipped strings**

28. **No** "more suggestions" footer renders.
29. **No** per-tile completion-state badge, "Done" indicator, dismiss / X button, or "Why am I seeing this?" disclosure renders.
30. **No** tooltip element renders on hover or focus for any tile.

PD-921's QA matrix translates this 30-item list into per-fixture × per-viewport × per-AT scenarios. Appendix E (per-fixture render matrix) and Appendix F (keyboard / SR matrix) supply the cell coverage. Items 1–8, 22–30 are surface-only and do not need AT verification; items 9–21 require at least one screen-reader cell.

---

## §8 — Known limitations

This section augments PD-925 §9 with a11y-specific limitations. The 10 limitations from PD-925 §9 remain canonical; the four below are unique to the a11y posture.

1. **`:focus-visible` browser support fallback is unstyled.** Browsers without `:focus-visible` support (legacy Safari < 15.4, Firefox < 85) fall back to `:focus` with no custom styling, which means the focus ring may not render at all on those browsers. This affects < 0.5 % of v1 traffic per current browser-version analytics. The fallback is *not* visually invisible (the browser's default focus-outline still applies — usually a 2 px black or blue outline), so a11y is satisfied by the browser default. PD-921 will spot-check on Safari 15.0 / Firefox 80 if those configs appear in the device matrix; if missed, this is a known v1 limitation.
2. **No keyboard shortcut to the panel.** A user with a screen reader who wants to jump to the panel must navigate sequentially via Tab from the top of the page, or via the region rotor (NVDA `D`, VoiceOver `Ctrl+Cmd+L`), or via the heading rotor (NVDA `H`, VoiceOver `Ctrl+Cmd+H`). A hypothetical `Alt+5` keyboard shortcut (matching the 6th vertical zone in §1.2) is a v2-eligible enhancement — same posture as PD-914 §8 item 4 and PD-917 §8 (no shortcut at v1).
3. **No live-region announcement on render.** When the panel renders for the first time on page load, no `aria-live` region announces it. This is intentional — the page's heading outline + region landmark suffice for navigation; a render-time announcement would compete with the hero / summary cards / strip / Recent Activity Panel announcements and would create AT noise. ATs that auto-announce regions on page load (NVDA in browse mode) handle this transparently.
4. **No reduced-data stance.** The panel renders the same four icons + four labels + four descriptions regardless of the user's `prefers-reduced-data` setting (a CSS Media Queries Level 5 query — implementation-pending across browsers). Icons are decorative SVGs at < 1 KB each; the data weight is negligible. If `prefers-reduced-data` becomes widely supported, a future ticket may consider suppressing the icons (the aria-labels already carry the semantics). Not a v1 concern.
5. **`forced-colors: active` not explicitly tested with a CSS query.** v1 relies on Tailwind tokens that respect system colours via the design-system palette. PD-921 will verify forced-colors mode renders correctly on the 6 P0 device/browser/AT cells; if any cell fails, a `@media (forced-colors: active)` block can be added in a follow-up patch.
6. **Screen-reader announcement order on iOS Safari + VoiceOver may interleave with adjacent Recent Activity Panel.** When a user swipes through the page on iOS VoiceOver, the announcement order is: Recent Activity heading → Recent Activity description → Recent Activity tiles 1–4 → **Suggested next steps heading** → Suggested next steps intro → Suggested next steps tiles 1–4 → first registry section heading. The two regions are adjacent in DOM order so the announcements are sequential, not interleaved — this is the expected behaviour. PD-921 will explicitly verify the no-interleave invariant.

---

## Appendix A — Component props API (closed surface)

```tsx
interface SuggestedNextActionsPanelProps {
  profile: DetailProfile;
}
```

The panel reads only these fields from `profile`:

| Field | Usage | Required |
|---|---|---|
| `profile.id` | URL builder (`buildSuggestedNextActionsHrefs` — PD-925 Appendix B); embedded in every tile's `href` as `profileId` query param | yes |
| `profile.firstName` | Interpolated into the intro line, the `role="group"` aria-label, and four tile aria-labels via `interpolate()` (PD-870); embedded in every URL as `profileName` query param | yes |
| `profile.profileType` | **Unused at v1**; reserved for future per-profile-type variation in v3 (PD-925 §7.3) | no |

No other `DetailProfile` fields are read. The panel is **registry-agnostic** (no `PROFILE_SECTIONS` import), **page-layout-agnostic** (no assumption about siblings above or below), and **shell-agnostic** (no assumption about the surrounding `<ProfileDetailShell>`). Drop-in reusability is the explicit v1 contract — same posture as the strip (PD-914 Appendix A) and Recent Activity Panel (PD-917 Appendix A).

---

## Appendix B — Verbatim microcopy (cross-reference to PD-925 Appendix A)

PD-925 Appendix A is the authoritative source. Every string the panel renders is mirrored verbatim from `src/components/profile-detail/suggested-next-actions-copy.ts` (which PD-924 will author by copying PD-925 Appendix A line-for-line). PD-921's microcopy-parity scenario asserts byte equality between PD-925 Appendix A and the rendered DOM (post-interpolation for the four template strings: `introTemplate`, `groupAriaTemplate`, and the four `tiles[*].ariaTemplate`s).

This doc does **not** duplicate PD-925 Appendix A. If the two ever diverge, PD-925 Appendix A is the authoritative version and this doc defers.

---

## Appendix C — Destination map (cross-reference to PD-925 Appendix B)

PD-925 Appendix B is the authoritative source. The four-tile destination map:

| Tile id | Route | Query (additional to `profileId` + `profileName`) |
|---|---|---|
| `upload-immunization` | `/uploads` | `type=immunization` |
| `add-allergy` | `/timeline` | `type=allergy` |
| `request-gp` | `/requests` | `template=gp` |
| `link-insurance` | `/uploads` | `type=insurance` |

PD-922 will author `src/components/profile-detail/suggested-next-actions-handlers.ts` with the `buildSuggestedNextActionsHrefs(profile)` function — shape forward-declared in PD-925 Appendix B. PD-923 (this doc) does not re-author the handler; the a11y consequence is documented in §3.6 (server-component CTA posture).

The four URLs forward-declare query params (`type`, `template`) the destination pages do not yet branch on (PD-925 §2.5 documents this as a known limitation); the params are committed at v1 so analytics segmentation works immediately.

---

## Appendix D — `hero-telemetry.ts` amendment (cross-reference to PD-925 Appendix D)

PD-925 Appendix D is the authoritative source. The amendment is **append-only** — adds `SUGGESTED_NEXT_ACTIONS_ACTION_IDS` (4 ids) + `SuggestedNextActionsActionId` type alias + widens `ProfileDetailActionId` to include the eighth surface.

### §D.1 No runtime emitters at v1

Same posture as `RECENT_ACTIVITY_ACTION_IDS` (PD-917 §D.1) — the four ids exist as a closed tuple; zero call sites invoke `trackHeroAction(id, context)` at v1; a `grep` for `"next-action-"` across the repo returns only the enum declaration, the JSDoc, PD-925 Appendix D, and this Appendix D.

The future client upgrade (PD-925 §7.2) will add four call sites; the enum itself does not need to be re-shaped.

### §D.2 Analytics dashboard segmentation

The analytics dashboard can segment traffic by surface by importing each enum separately and matching `SUGGESTED_NEXT_ACTIONS_ACTION_IDS.includes(id)`. The `next-action-` prefix also enables a cheaper substring match for "show only this surface". When the v2 emission upgrade lands, dashboards can immediately compare:

- `next-action-upload-immunization` (panel) vs `strip-upload-document` (strip) — typed-vs-untyped upload intent.
- `next-action-request-gp` (panel) vs `strip-request-provider-records` (strip) — GP-templated-vs-generic request intent.

The two-surface comparison is the analytical payoff for the eight-enum closed-surface discipline.

---

## Appendix E — Per-fixture × per-viewport render matrix (PD-921 input)

The panel is profile-agnostic at v1 (PD-925 §7.1) — every fixture renders all four tiles identically. PD-921's QA matrix exercises every fixture × viewport cell to verify the invariant.

| Fixture | `firstName` | Viewport | Expected tiles | Expected heading | Expected intro | Expected group `aria-label` | Expected first CTA `aria-label` |
|---|---|---|---|---|---|---|---|
| `self` (Sophia) | `Sophia` | 375 × 667 (iPhone SE) | 4, horizontal-scroll | `Suggested next steps` | `A short list of next moves to keep Sophia's vault current.` | `Suggested next steps for Sophia` | `Upload Sophia's first immunisation record` |
| `self` (Sophia) | `Sophia` | 768 × 1024 (iPad mini portrait) | 4, 2 × 2 grid | `Suggested next steps` | (same) | (same) | (same) |
| `self` (Sophia) | `Sophia` | 1280 × 800 (laptop) | 4, 1 × 4 grid | (same) | (same) | (same) | (same) |
| `margaret` (care-managed) | `Margaret` | 375 × 667 | 4, horizontal-scroll | (same) | `A short list of next moves to keep Margaret's vault current.` | `Suggested next steps for Margaret` | `Upload Margaret's first immunisation record` |
| `margaret` (care-managed) | `Margaret` | 1280 × 800 | 4, 1 × 4 grid | (same) | (same) | (same) | (same) |
| `james` (child) | `James` | 375 × 667 | 4, horizontal-scroll | (same) | `A short list of next moves to keep James's vault current.` | `Suggested next steps for James` | `Upload James's first immunisation record` |
| `james` (child) | `James` | 1280 × 800 | 4, 1 × 4 grid | (same) | (same) | (same) | (same) |

### §E.1 Edge-case fixtures (synthesise if not present)

| Fixture | `firstName` | Viewport | Expected behaviour |
|---|---|---|---|
| Unicode name | e.g. `Zoé` | any | Heading: `Suggested next steps`. Intro: `…to keep Zoé's vault current.` Group ARIA: `Suggested next steps for Zoé`. Tile 1 ARIA: `Upload Zoé's first immunisation record`. URL: `profileName=Zo%C3%A9` (URL-encoded). |
| Ampersand name | e.g. `A&B` | any | Heading + intro + ARIA same as standard. URL: `profileName=A%26B` (URL-encoded). |
| Long name (≥ 20 chars) | e.g. `Alessandro-Maximilian` | 375 × 667 | Heading + intro + ARIA same as standard. Intro line may wrap to 2 lines on mobile; verify legibility. |

### §E.2 Negative-test cells

| Test | Expected outcome |
|---|---|
| Tap any tile | Browser navigates to `href`; **no** `[hero-action]` console event fires (server-component v1 posture) |
| `Space` on any tile (focused) | **No** activation; focus stays on the tile (HTML spec — `<a>` does not respond to Space) |
| Hover over any tile | Visual hover state activates; **no** tooltip renders; **no** description-revealing animation; **no** announcement to screen readers |
| Render on a fixture with `profile.profileType = 'care-managed'` | All four tiles render; no per-profile-type suppression at v1 (v3 concern — PD-925 §7.3) |

---

## Appendix F — Keyboard & screen-reader matrix (PD-921 input)

| Assistive tech | Region landmark name | Heading announcement | Group focus-enter announcement | Per-tile focus announcement (tile 1) | Per-tile focus announcement (tile 4) |
|---|---|---|---|---|---|
| NVDA + Chromium | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `group: Suggested next steps for {firstName}` | `link: Upload {firstName}'s first immunisation record` | `link: Link insurance information for {firstName}` |
| NVDA + Firefox | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `group: Suggested next steps for {firstName}` | (same as Chromium) | (same as Chromium) |
| JAWS + Chromium | `region: Suggested next steps` | `heading level 2: Suggested next steps` | `grouping: Suggested next steps for {firstName}` | `link: Upload {firstName}'s first immunisation record` | `link: Link insurance information for {firstName}` |
| VoiceOver + Safari (macOS) | `Suggested next steps, region` | `Suggested next steps, heading level 2` | `Suggested next steps for {firstName}, group` | `Upload {firstName}'s first immunisation record, link` | `Link insurance information for {firstName}, link` |
| VoiceOver + Safari (iOS) | `Suggested next steps, region` | `Suggested next steps, heading level 2` | (group rotor option if enabled) | `Upload {firstName}'s first immunisation record, link` | `Link insurance information for {firstName}, link` |
| TalkBack + Chrome (Android) | (landmark rotor option) | `heading 2: Suggested next steps` | `group: Suggested next steps for {firstName}` | `link: Upload {firstName}'s first immunisation record` | `link: Link insurance information for {firstName}` |

### §F.1 Key operations (expected)

| Key | Action |
|---|---|
| `Tab` / `Shift+Tab` | Navigate between tiles in DOM order (1 → 2 → 3 → 4 / 4 → 3 → 2 → 1) |
| `Enter` on a focused tile | Activates the tile's link; browser navigates to `href` |
| `Space` on a focused tile | **No-op** (HTML spec: `<a>` does not respond to Space) |
| NVDA `H` / JAWS `H` / VoiceOver `Ctrl+Cmd+H` | Jumps to the `<h2>` heading |
| NVDA `R` / JAWS `R` / VoiceOver `Ctrl+Cmd+L` (regions rotor) | Jumps to the `<section>` landmark by name "Suggested next steps" |
| NVDA `D` / VoiceOver `Ctrl+Cmd+L` | Same as above (region rotor) |

### §F.2 Cells that must pass (P0)

PD-921 must verify the following six cells before declaring PD-921 complete:

| # | Cell | Rationale |
|---|---|---|
| 1 | NVDA + Chromium on Windows 11 | Highest-volume desktop AT |
| 2 | JAWS + Chromium on Windows 11 | Enterprise-AT baseline |
| 3 | VoiceOver + Safari on macOS Sonoma | Apple ecosystem desktop AT |
| 4 | VoiceOver + Safari on iOS 17 | Mobile Apple AT |
| 5 | TalkBack + Chrome on Android 14 | Mobile Google AT |
| 6 | NVDA + Firefox on Windows 11 | Cross-engine regression guard |

Cells beyond these six are P1 (verify time permitting; failures are reported but not blocking). PD-921 may add cells based on user-base analytics if pre-launch data suggests an underrepresented combination.

### §F.3 Screen-reader text equivalents (per WCAG 4.1.2 Name, Role, Value)

For every tile, the screen-reader announcement must include all three of:

1. **Action verb** (`Upload`, `Add`, `Request`, `Link`).
2. **Profile possessive context** (`{firstName}'s` or `for {firstName}`).
3. **Action object** (`first immunisation record`, `allergy information`, `records from GP`, `insurance information`).

PD-925 §5.3 ratifies that all four aria-templates satisfy this triad. PD-921 verifies the rendered output matches.

---

## Appendix G — Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-923 | 2026-04-26 | Initial spec authored forward-looking against the not-yet-built panel. Consumes PD-925 §1, §2, §5, §6, Appendices A / B / D verbatim. Adds 8-ADR ARIA contract (§3), 6-section responsive a11y posture (§5), and 30-item WCAG-cited acceptance gate (§7) for PD-924 / PD-922 / PD-921 / PD-926 to consume. Files zero audit patches (no shipped surface to audit yet). |

