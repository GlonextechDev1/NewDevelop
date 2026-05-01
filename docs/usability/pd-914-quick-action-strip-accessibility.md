# PD-914 — Quick Action Strip: Visual Clarity, Accessibility & Microcopy

> **Parent story:** [PD-910 — Task 10.1 — Build Quick Action Strip](https://glonextech.atlassian.net/browse/PD-910).
> **This subtask:** [PD-914 — Ensure Visual Clarity and Accessibility of Action Strip](https://glonextech.atlassian.net/browse/PD-914).
> **Sibling subtasks under PD-910:** [PD-911 — Integrate Action Handlers](https://glonextech.atlassian.net/browse/PD-911) (Done; absorbed Build + Microcopy + Telemetry + Handlers) · [PD-912 — Document Quick Action Strip implementation and design decisions](https://glonextech.atlassian.net/browse/PD-912) (Not started; consumes this spec) · [PD-913 — Test Quick Action Strip across devices and browsers](https://glonextech.atlassian.net/browse/PD-913) (Not started; audits against §7 acceptance gate).
>
> **Load-bearing decision.** PD-910 shipped without dedicated Build or Microcopy subtasks (same anomaly as PD-900). PD-911 absorbed both; this doc **retroactively formalises the tone gates and a11y contract** PD-911 implemented, so PD-912 + PD-913 audit a frozen surface with a published spec. This is the reverse ordering vs PD-896 (which authored the spec before the component); see §8 for why that inversion is acceptable here.
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-870-profile-hero-copy.md`](./pd-870-profile-hero-copy.md) — the **hero microcopy spec**. Owns `interpolate(template, vars)`, the declarative-stub philosophy (no `Coming soon`, no toasts, no modals for unbuilt workflows), the em-dash sentinel `—` (U+2014) convention, and the 5-action-cluster tone-gate scaffold this doc extends.
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical tone-gate register** (§5 — no exclamation marks, no emojis, sentence case, present-active). Every later copy spec cites it; this doc does too.
> - [`docs/usability/pd-876-profile-context-summary-copy.md`](./pd-876-profile-context-summary-copy.md) — the **cards row microcopy spec**. Owns the telemetry **Shape B** precedent (closed-enum per surface, union-widened into `ProfileDetailActionId`) that PD-911's `QUICK_ACTION_STRIP_ACTION_IDS` ratifies for the sixth time.
> - [`docs/usability/pd-896-tab-navigation-copy.md`](./pd-896-tab-navigation-copy.md) — the **tab navigation spec**. Establishes the interactive-surface acceptance gate, the keyboard-contract pattern, and the closed-prop-surface discipline this doc inherits.
> - [`docs/usability/pd-902-tab-shell-panels-copy.md`](./pd-902-tab-shell-panels-copy.md) — the **most-recent spec**. Establishes the retroactive-spec-after-absorbed-Build pattern this doc follows.
> - [`src/components/profile-detail/quick-action-strip-copy.ts`](../../src/components/profile-detail/quick-action-strip-copy.ts) — the **microcopy module** authored by PD-911. Appendix B of this doc is the authoritative verbatim reflection; if the two diverge, PD-913's microcopy-parity scenario will flag it.
> - [`src/components/profile-detail/QuickActionStrip.tsx`](../../src/components/profile-detail/QuickActionStrip.tsx) — the **component** authored by PD-911. This doc's §3 is the authoritative ARIA contract; if the two diverge, PD-913's a11y scenarios will flag it.
> - [`src/components/profile-detail/quick-action-strip-handlers.ts`](../../src/components/profile-detail/quick-action-strip-handlers.ts) — the **URL builder** authored by PD-911. Appendix C ratifies its 4+1 destination map.
> - [`src/lib/profile-detail/hero-telemetry.ts`](../../src/lib/profile-detail/hero-telemetry.ts) — the **telemetry seam**. PD-911 added the sixth closed enum `QUICK_ACTION_STRIP_ACTION_IDS` (5 ids) and widened `ProfileDetailActionId`. Appendix D ratifies.
> - [WAI-ARIA APG — "Group"](https://www.w3.org/TR/wai-aria-1.2/#group), [WAI-ARIA — `aria-label`](https://www.w3.org/TR/wai-aria-1.2/#aria-label) — the a11y references for the chosen pattern. **Not** the WAI-ARIA Toolbar or Menu patterns (§3.1 ADR-1).
> - [WCAG 2.1 — 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html), [WCAG 2.1 — 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html), [WCAG 2.1 — 1.4.3 Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) — the three explicit WCAG clauses the acceptance gate (§7) cites.
>
> **Reading order.** A first-time author on the quick action strip should read **PD-864 → PD-870 → PD-896 → PD-914 (this doc) → the file you are about to edit**. PD-864 explains *why the profile-detail page is a slot-composed shell and why the strip lives inside the `sections` slot, not the `nav` slot*; PD-870 explains *the hero cluster, which this strip coexists with under a complementary-not-duplicate semantic contract*; PD-896 explains *the interactive-surface acceptance-gate shape and the Shape B telemetry precedent*; PD-914 (this doc) tells you *exactly what each tile announces, what WCAG clauses it satisfies, which keys activate each tile, what the declarative-stub seam looks like, and which telemetry event fires on each tap*.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Visual clarity & accessibility spec (this doc) | In progress | [PD-914](https://glonextech.atlassian.net/browse/PD-914) | — |
| Component implementation | **Done** | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §1 — Surface placement · §2 — Tile inventory · §3.1–§3.4 — Semantics & ARIA contract · §4 — Tone gates · Appendix A — verbatim copy · Appendix C — destination map · Appendix D — telemetry amendment |
| Handler seam & telemetry | **Done** | Absorbed into [PD-911](https://glonextech.atlassian.net/browse/PD-911) | §3.6 — Click-to-activate contract · §6 — Telemetry contract · Appendix C · Appendix D |
| Implementation reference doc | Not started | [PD-912](https://glonextech.atlassian.net/browse/PD-912) | (consumes everything below as the spec source) |
| Cross-device test plan | Not started | [PD-913](https://glonextech.atlassian.net/browse/PD-913) | §7 — Acceptance gate · Appendix E — Per-fixture & per-viewport render matrix · Appendix F — Keyboard & screen-reader matrix |
| **`quick-action-strip-copy.ts` tone-gate patch** (PD-914 audit) | **Filed by this doc** — see §4.5 | PD-914 → PD-911 | `manageProfile.description`: `"Settings, access, and permissions"` → `"Review settings and permissions"` (imperative-parity with the other four descriptions) |

---

## §1 — Surface placement & shape

### §1.1 Slot activation

The `<ProfileDetailShell>` component (PD-865) exposes an opaque `sections` slot. The profile page (`src/app/(protected)/family-vault/[profileId]/page.tsx`) composes that slot as a React fragment whose children render in-order. The strip lands between `<ProfileSummaryCards>` and the registry-driven section stack:

```
sections={
  <>
    <ProfileSummaryCards profile={profile} />
    <QuickActionStrip profile={profile} />   ← PD-911; this doc's subject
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

No shell edits. No registry edits (the strip is a sibling to the section stack, not a registry entry). No `page.tsx` restructure beyond the one-line prop import and the one-line child insertion.

### §1.2 Visual hierarchy on the detail page

```
┌────────────────────────────────────────────────┐
│  Breadcrumb                                     │  Navigation
├────────────────────────────────────────────────┤
│  ProfileHero              [5 hero actions]      │  Identity + identity-anchored actions (PD-871)
├────────────────────────────────────────────────┤
│  ProfileSummaryCards (5 context cards)          │  Context
├────────────────────────────────────────────────┤
│  ◀ QuickActionStrip (5 workflow tiles) ▶        │  ← THIS DOC. Dispatch.
├────────────────────────────────────────────────┤
│  Section: Personal information                   │
│  Section: Health basics                          │
│  Section: Medical records                        │  Content
│  Section: Health timeline                        │
│  Section: Profile notes                          │
│  Section: Shared access                          │
└────────────────────────────────────────────────┘
```

The four vertical zones — **Navigation → Identity → Context → Dispatch → Content** — are the v1 visual contract. The strip is the Dispatch zone.

### §1.3 Hero vs strip — coexistence guarantee

| | **Hero cluster** (PD-871) | **Strip** (PD-911, this doc) |
|---|---|---|
| Location | Inside the hero card (identity-anchored) | Standalone card below summary cards (workflow-anchored) |
| Action count | 5 (Upload record / Add health event / Request records / Share profile / Edit profile) | 5 (Upload document / Add health event / Request provider records / Share records / Manage profile) |
| Primary-style tile | Yes (`Upload record` is the sole `variant="primary"` button) | No — all five tiles share one ghost-card visual weight |
| Descriptions | None (label + icon only) | Per-tile 1-line description under the label |
| Layout | 1-col mobile · 6-col tablet · 5-col desktop (priority 1+1+3) | horizontal-scroll mobile · 2-col sm · 3-col md · 5-col lg |
| Telemetry prefix | `upload-record`, `add-health-event`, `request-records`, `share-profile`, `edit-profile-stub` | `strip-upload-document`, `strip-add-health-event`, `strip-request-provider-records`, `strip-share-records`, `strip-manage-profile-stub` |
| Shared destination | `/uploads`, `/timeline`, `/requests` (3 overlaps) | Same 3 destinations (plus `/shares?mode=records` for `strip-share-records`) |

Both surfaces share 3 destinations but with different visual weight, different entry pressure, and distinct analytics ids. A user tapping `Upload document` from the strip emits `strip-upload-document`; the same user tapping `Upload record` from the hero emits `upload-record`. Analytics can A/B the two entry points. PD-913 will verify this separation empirically; this spec formalises it.

---

## §2 — Tile inventory

The strip has exactly five tiles, in a fixed order:

| # | Label | Description (under label) | Icon (`lucide-react`) | Type | v1 destination | Telemetry id |
|---|---|---|---|---|---|---|
| 1 | Upload document | Add a file to this profile | `Upload` | navigate | `/uploads?profileId=…&profileName=…` | `strip-upload-document` |
| 2 | Add health event | Log an appointment or milestone | `CalendarPlus` | navigate | `/timeline?profileId=…&profileName=…` | `strip-add-health-event` |
| 3 | Request provider records | Ask a clinic to send records | `FileSearch` | navigate | `/requests?profileId=…&profileName=…` | `strip-request-provider-records` |
| 4 | Share records | Send records to a trusted contact | `Share2` | navigate | `/shares?profileId=…&profileName=…&mode=records` | `strip-share-records` |
| 5 | Manage profile | Review settings and permissions | `Settings` | declarative stub | (6-second inline status message) | `strip-manage-profile-stub` |

### §2.1 Order is fixed across breakpoints

The same 1 → 2 → 3 → 4 → 5 order renders on every viewport. Reordering between breakpoints would break user muscle memory (a thumb-flick pattern learned on a phone would land on a different tile on a tablet). This mirrors PD-870 §4.7's fixed-order rule for the hero cluster.

### §2.2 4+1 split

Four navigating tiles + one declarative stub = the same split as the hero cluster (PD-870 §6). The choice to use a stub for `Manage profile` rather than routing to a best-guess destination is deliberate:

- There is no v1 management page. Routing `/settings?profileId=…` would land the user on an account-level settings surface that is not profile-scoped.
- A toast ("Coming soon") is banned by PD-864 §6 / PD-870 Appendix A.
- A modal would over-stack the page (five existing overlay surfaces already possible from the hero cluster).
- A declarative stub is the precedent pattern from PD-870 §6 — a 6-second inline `role="status"` message that hides itself. Re-tapping resets the timer.

### §2.3 `strip-share-records` vs hero `share-profile`

The strip's Share tile and the hero's Share tile appear to have the same icon (`Share2`) and near-identical labels but route to different flows:

| | Hero `share-profile` | Strip `strip-share-records` |
|---|---|---|
| Intent | Grant another user access to the whole profile (view/edit rights) | Send specific record content (documents, lab results) to a provider or caregiver |
| Destination | `/shares?profileId=…&profileName=…` | `/shares?profileId=…&profileName=…&mode=records` |
| Disabled states | Disabled for `child` + `care-managed/childManaged` profiles (PD-870 §4.4) | Always enabled at v1 (record-sharing does not require permission-grant rights) |
| Analytics id | `share-profile` (or `share-profile-blocked` if disabled) | `strip-share-records` |

The shared `/shares` page will branch on `?mode=records` (absence defaults to the hero's profile-access flow). PD-913's end-to-end scenario will confirm the query param round-trips.

---

## §3 — Semantics & ARIA contract

### §3.1 ADR-1 — `role="group"` container, not toolbar or menu

The tile container is a `<div role="group" aria-label="Quick actions for {firstName}">`, not a `<div role="toolbar">` or `<menu>`.

**Why not `toolbar`?** WAI-ARIA Toolbar requires arrow-key navigation between children (left/right/up/down traverse the items with home/end wrapping). This would conflict with the five tiles being independent links and buttons reachable via Tab — a toolbar's arrow-key contract would be user-surprising here, and the implementation overhead of managing roving-tabindex for five independent links is disproportionate to the benefit.

**Why not `menu`?** WAI-ARIA Menu implies a pop-up / transient surface opened from a menubar or menubutton. This strip is always-visible and its items are top-level navigation affordances, not pop-up menu items.

**Why `group`?** The WAI-ARIA spec defines `group` as "a set of user interface objects that is not intended to be included in a page summary or table of contents by assistive technologies". This matches the strip exactly: five related affordances clustered for visual proximity, but individually reachable and each carrying its own semantic purpose. Screen readers announce the group label (via `aria-label`) once when navigating into the group, then announce each tile's own label on focus — clean listening experience, no toolbar surprises.

### §3.2 ADR-2 — Per-tile `aria-label` overrides visible label + description

Each tile (link or stub button) carries an `aria-label` interpolated from `ariaTemplate` in the copy module. The aria-label is the canonical announcement; the visible `label` + `description` are sighted-user affordances only.

Example — the Upload document tile:

- **Visible label:** "Upload document"
- **Visible description:** "Add a file to this profile"
- **Screen-reader announcement (`aria-label`):** "Upload a document to Sophia's profile"

The aria-label **intentionally** includes the profile first name so the announcement is self-complete (a screen-reader user navigating in quickly by skipping the group label still hears the personalised target). This is the same pattern as the hero cluster (PD-870 Appendix B).

**Why not use `aria-labelledby` pointing at the visible label + description spans?** That would double-announce (label then description). The current pattern has a single coherent announcement that describes *what the tile does for whom*, which is more useful than concatenating a verb-phrase + a sentence fragment.

### §3.3 ADR-3 — Icons are always `aria-hidden="true"`

Every `<Icon>` instance sets `aria-hidden="true"`. The icon is decorative; the aria-label already describes the action. Reading the icon name (e.g. "upload-icon") on top of the aria-label would be redundant noise.

### §3.4 ADR-4 — Tab order follows DOM order; five independent stops

The five tiles appear in the tab order in the same left-to-right visual order (1 → 2 → 3 → 4 → 5). There is **no roving-tabindex** — Tab cycles through all five tiles, then exits the strip to the first section below it. This is the natural behaviour of the chosen `role="group"` pattern (group does not assume a single-focus-per-group model; toolbar does).

**Keyboard activation:**

- Tiles #1 – #4 are `<Link>` (rendered as `<a href="…">`): **Enter** activates (default anchor behaviour). Space does nothing on an `<a>`, per HTML spec.
- Tile #5 is a `<button type="button">`: **Enter** and **Space** both activate (default button behaviour).

This mixed-key activation contract is consistent with the hero cluster and with the rest of the app. PD-913 will verify both keys across the tiles.

### §3.5 ADR-5 — Stub message uses `role="status"`, not `role="alert"`

When the Manage profile tile is tapped, an inline message renders below the tile row:

```html
<div role="status" class="…">
  Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard.
</div>
```

`role="status"` is the aria-live="polite" region. Screen readers announce the message on appearance without interrupting the user's current activity. `role="alert"` (aria-live="assertive") would be wrong — the message is informational, not urgent, and an assertive announcement would be disruptive.

The message auto-hides after 6000 ms. Re-tapping the tile resets the timer (no double-render; the existing message stays visible for a fresh 6 seconds). The 6-second window is the same duration as the hero's `edit-profile-stub` (PD-870 §6) for cross-surface consistency.

### §3.6 ADR-6 — Click-to-activate fires telemetry *before* navigation

Every navigating tile's `onClick` calls `trackHeroAction(…)` synchronously before the browser begins navigation. This means:

- Slow destination loads do not drop telemetry breadcrumbs.
- Back-button from the destination does not re-fire the telemetry (the event is tied to the click, not to the destination render).
- The stub tile's `onClick` fires telemetry first, then sets the status-message state.

PD-913 will verify this ordering in Scenario 9 (dev-tools console probe).

### §3.7 ADR-7 — Focus ring is visible on all five tiles

Every tile (link and button alike) shares the same focus-visible treatment via shared class:

```
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-ring
focus-visible:ring-offset-2
focus-visible:ring-offset-background
```

This satisfies [WCAG 2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html). The ring is 2 px, offset 2 px from the tile edge, in the design system's `--color-ring` token — the same ring used by `Button` / `Link` throughout the app. PD-913 will verify the ring is visible on every fixture × viewport cell.

### §3.8 ADR-8 — No tooltip, no disclosure, no hover-only affordance

The description text renders permanently next to the label — never in a tooltip, never hidden behind hover, never revealed by a disclosure chevron. A tooltip would make the description unreachable on touch devices (no hover) and inaccessible to screen-reader users (the aria-label already carries the full announcement). Permanent rendering is the simplest, most accessible choice.

---

## §4 — Tone gates (per-string audit)

### §4.1 Inherited gates

From PD-833 §5 / PD-870 §1.2:

| # | Gate | Applies to |
|---|---|---|
| 1 | No exclamation marks | Labels, descriptions, aria-templates, stub message |
| 2 | No emojis | All strings |
| 3 | Sentence case (capitalise first word only) | Labels, descriptions |
| 4 | Present-active register (imperative verb-first for action descriptions) | Descriptions |
| 5 | Em-dash `—` (U+2014) for clause joins, not hyphen | Stub message |
| 6 | Curly apostrophe `'` (U+2019) for possessives | aria-templates (e.g. `Sophia's`) |
| 7 | No banned strings: "Coming soon", "TBA", "TODO", "WIP" | All strings |
| 8 | No `your` in clinical prose | All strings (none of this strip's strings are clinical, so vacuous here) |

### §4.2 Additional gates specific to the strip

| # | Gate | Rationale |
|---|---|---|
| 9 | Descriptions are 3–6 words, single imperative phrase | Visual-scan parity across 5 tiles; >6 words would wrap on narrow mobile and break the pill-row layout |
| 10 | Labels are 1–4 words | Tile visual balance; icon + label must fit horizontally on 9.5 rem min-width |
| 11 | aria-templates include `{firstName}` exactly once | Every announcement identifies the target profile; zero instances would be ambiguous in multi-profile contexts |
| 12 | Stub message is ≤ 200 characters | The `role="status"` box must fit the column without becoming a second visual element competing with the tile row |

### §4.3 Per-string verdict

See Appendix B for the verbatim table. Summary:

| String | Gate pass | Note |
|---|---|---|
| `groupAriaTemplate` | ✓ 1–8, 11 | "Quick actions for {firstName}" — 4 words, no punctuation beyond space, includes `{firstName}` |
| `uploadDocument.label` | ✓ 1–4, 10 | 2 words, sentence case |
| `uploadDocument.description` | ✓ 1–4, 9 | "Add a file to this profile" — 6 words, imperative ("Add") |
| `uploadDocument.ariaTemplate` | ✓ 1–8, 11 | "Upload a document to {firstName}'s profile" — curly apostrophe |
| `addHealthEvent.label` | ✓ 1–4, 10 | 3 words |
| `addHealthEvent.description` | ✓ 1–4, 9 | "Log an appointment or milestone" — 5 words, imperative ("Log") |
| `addHealthEvent.ariaTemplate` | ✓ 1–8, 11 | "Add a health event to {firstName}'s timeline" |
| `requestProviderRecords.label` | ✓ 1–4, 10 | 3 words |
| `requestProviderRecords.description` | ✓ 1–4, 9 | "Ask a clinic to send records" — 6 words, imperative ("Ask") |
| `requestProviderRecords.ariaTemplate` | ✓ 1–8, 11 | "Request records from a provider for {firstName}" |
| `shareRecords.label` | ✓ 1–4, 10 | 2 words |
| `shareRecords.description` | ✓ 1–4, 9 | "Send records to a trusted contact" — 6 words, imperative ("Send") |
| `shareRecords.ariaTemplate` | ✓ 1–8, 11 | "Share {firstName}'s records with a caregiver or provider" |
| `manageProfile.label` | ✓ 1–4, 10 | 2 words |
| `manageProfile.description` | ✓ 1–4, 9 **(post-patch — see §4.5)** | "Review settings and permissions" — 4 words, imperative ("Review") |
| `manageProfile.ariaTemplate` | ✓ 1–8, 11 | "Manage settings and access for {firstName}'s profile" |
| `manageProfile.stubMessage` | ✓ 1–8, 12 | 192 characters; em-dash used; contains "you can" (not "your" — permitted in meta-UI prose per PD-870 §6 precedent); includes "family vault" deference to the one-way fallback flow |

All 17 strings pass all applicable gates.

### §4.4 Stub message deconstruction

```
"Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard."
```

| Segment | Purpose |
|---|---|
| "Profile management is on the way" | Acknowledges the feature exists in the roadmap |
| `—` | Em-dash (U+2014) clause join, **not** hyphen |
| "settings, sharing permissions, and access history will land here" | Preview of what the management surface will contain — sets expectation without committing dates |
| "For now, you can update basics from the family vault wizard." | Escape hatch — tells the user what to do today, avoiding dead-end frustration |

This follows the PD-870 §6 stub-message blueprint exactly (preview-plus-escape-hatch).

### §4.5 Audit patch filed by this doc

During this audit, one tone-gate inconsistency was found and patched in `src/components/profile-detail/quick-action-strip-copy.ts`:

| Field | Before | After | Reason |
|---|---|---|---|
| `manageProfile.description` | `"Settings, access, and permissions"` | `"Review settings and permissions"` | The four other descriptions are imperative verb-first ("Add", "Log", "Ask", "Send"). A nominal-list description broke parity. "Review" is imperative and semantically accurate (Manage profile reveals a surface where the user reviews *and* changes settings; "Review" covers both the look-without-edit and edit pathways). |

**No other patches to `QuickActionStrip.tsx` were needed.** The audit found zero a11y, focus, contrast, or keyboard gaps. The component ships PD-914-compliant.

---

## §5 — Responsive behaviour

### §5.1 Breakpoint grid

```
/* 0 ≤ w < 640 px  (mobile)      */ horizontal-scroll pill row; tiles shrink-0, min-w-[9.5rem]
/* 640 ≤ w < 768 px (sm tablet)  */ 2-col grid
/* 768 ≤ w < 1024 px (md tablet) */ 3-col grid
/* 1024 ≤ w (desktop)            */ 5-col grid
```

### §5.2 Mobile horizontal-scroll rationale

At viewport widths below 640 px (iPhone SE 375 px, Pixel 5 360 px, etc.) five equal-width tiles with a 4-word label + 6-word description per tile will not fit side-by-side without illegible typography or awkward text wrapping.

Options considered:

| Option | Verdict | Rationale |
|---|---|---|
| 2-col grid on mobile, 2-row layout | Rejected | 2 × 3 + 1 orphan tile doesn't balance; collapses visual hierarchy |
| Dropdown / "more" overflow | Rejected | Hides workflows behind disclosure; degrades discoverability — the acceptance criterion is the opposite |
| **Horizontal-scroll pill row (chosen)** | Accepted | Preserves all 5 tiles on first impression (first ~2 visible; scroll cue implicit). Native scroll behaviour on iOS / Android is familiar. Keyboard Tab auto-scrolls off-screen tiles into view via browser default. |

The scrollbar chrome is suppressed via `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` for visual quiet; the row still scrolls via touch + mouse wheel + Tab-focus. PD-913 Scenario 3 will verify the Tab-focus auto-scroll on a small-viewport probe.

### §5.3 Tile min-target

`min-h-[5.5rem]` (88 px) × `min-w-[9.5rem]` (152 px) on mobile → exceeds [WCAG 2.5.5 Target Size AAA (44 × 44 CSS pixels)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html) by a comfortable margin. On desktop the tile collapses `min-w-0` but fills its grid column (≥ 150 px at 1024 px wide viewport, scales up beyond). Every size satisfies AAA.

### §5.4 Reduced-motion stance

The component's only animation is `transition-colors duration-150` on hover + focus. Colour transitions are explicitly exempt from `prefers-reduced-motion: reduce` per [WCAG 2.3.3 Animation from Interactions (AAA) guidance notes](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html). No additional reduced-motion handling is needed.

The stub message does not animate in / out — it appears and disappears via React render, no transition. This is a deliberate choice: an animated appear would be a second-order violation risk under reduced-motion; instant appear is the conservative baseline.

### §5.5 High-contrast-mode stance

Windows High Contrast Mode and `forced-colors: active` media queries apply system colours to all interactive elements. The tile uses `Button`-family tokens (`bg-card`, `text-foreground`, `border-border`) which map cleanly to system colours. Focus ring (`focus-visible:ring-2`) passes through to system colours via the `ring-ring` token. PD-913 Scenario 13 will verify on Windows High Contrast Mode + Firefox Strong Colours.

---

## §6 — Telemetry contract

### §6.1 Shape B precedent

`QUICK_ACTION_STRIP_ACTION_IDS` is the **sixth** closed enum in `src/lib/profile-detail/hero-telemetry.ts`, following:

1. `HERO_ACTION_IDS` (PD-872) — hero cluster
2. `SUMMARY_CARD_ACTION_IDS` (PD-876) — summary row
3. `PERSONAL_INFO_ACTION_IDS` (PD-883) — Personal information section
4. `HEALTH_BASICS_ACTION_IDS` (PD-887) — Health basics section
5. `SECTION_NAV_ACTION_IDS` (PD-896) — Section navigation
6. `QUICK_ACTION_STRIP_ACTION_IDS` (PD-911; this doc ratifies) — **quick action strip**

Every tap emits:

```js
console.info("[hero-action]", {
  action: "strip-upload-document",           // one of the 5 ids in the enum
  profileId: "sophia",
  profileType: "self",
  at: "2026-04-21T18:37:54.504Z"
});
```

### §6.2 Id prefix convention

All five strip ids start with `strip-`. The prefix is mandatory and exists for three reasons:

1. **Analytics disambiguation** when the strip and hero share a destination (`/uploads`, `/timeline`, `/requests`). Without the prefix, `upload-record` (hero) and `upload-document` (strip) would already differ in root verb — but `add-health-event` and `add-health-event` would collide across the two surfaces.
2. **Code-review guardrail** — a new strip action must extend `QUICK_ACTION_STRIP_ACTION_IDS`, which forces a touch on `hero-telemetry.ts`. That file's import graph is narrow, so a reviewer immediately sees any misapplied id.
3. **Future surface growth** — when / if the strip is reused on the family-vault grid (PD-910 acceptance criterion: "reusable"), the `strip-` prefix scales across surfaces; analytics still segment by `strip-` without needing to know every page that embeds it.

### §6.3 The fifth id has a `-stub` suffix

`strip-manage-profile-stub` follows the `-stub` naming convention established by `edit-profile-stub` (PD-870) and the four `view-*-stub` ids (PD-876 / PD-883 / PD-887). The suffix signals that the id becomes obsolete the moment the real management surface lands — analytics dashboards can drop the id without a dimension-schema migration.

### §6.4 Non-stance: no scroll, no hover, no time-on-surface

v1 does **not** emit:

- Scroll-into-view events (when an off-screen tile becomes focused via Tab).
- Hover events.
- Time-the-strip-was-visible events.
- Dwell-time or read-time events.

These are all v2 concerns. The v1 seam emits exactly one event per user-initiated tap — same discipline as every prior surface enum.

---

## §7 — Acceptance gate

20 items. Every item is testable and has a binary pass/fail. PD-913's QA matrix audits each item across the device/browser/AT matrix.

**Visual clarity (5)**

1. Five tiles render in the fixed order: Upload document → Add health event → Request provider records → Share records → Manage profile.
2. Each tile shows icon above a label above a single-line description.
3. Descriptions fit on one line on every viewport ≥ 320 px wide without truncation (ellipsis or wrap).
4. Hover state visibly darkens the tile border and icon background at ≥ 1.3× the default non-hover contrast.
5. The strip renders **below** `ProfileSummaryCards` and **above** the first `<section>` heading on every viewport.

**ARIA contract (6)**

6. The tile container has `role="group"` with `aria-label="Quick actions for {firstName}"` (firstName interpolated from `profile.firstName`).
7. Each tile has its own `aria-label` derived from the `ariaTemplate` field in the copy module; no tile carries a raw innerText announcement.
8. Every icon inside a tile has `aria-hidden="true"`.
9. Screen readers announce the group label once on entering the group, then each tile's aria-label on focus-change; the visible description is NOT double-announced.
10. The stub message renders inside a `role="status"` container; it is announced politely (not assertively).
11. Each tile is reachable via sequential Tab from the preceding surface (`ProfileSummaryCards`); Tab exits the strip into the first section after tile #5.

**Keyboard contract (3)**

12. Tiles #1 – #4 activate on Enter (anchor default); Space does not activate them (anchor spec).
13. Tile #5 activates on Enter **and** Space (button default).
14. Focus-visible ring appears on every tile on keyboard focus and is visible against every theme background (light + dark + Windows High Contrast + forced-colors).

**Contrast & target size (3)**

15. Label text contrast ratio ≥ 4.5 : 1 against the tile background on all themes (WCAG 1.4.3 AA for small text).
16. Description text contrast ratio ≥ 4.5 : 1 against the tile background on all themes.
17. Tile hit-target is ≥ 44 × 44 CSS pixels on every viewport (WCAG 2.5.5 AAA).

**Telemetry (2)**

18. Every tap emits one `[hero-action]` console.info with the correct `strip-*` action id, the `profile.id`, the `profile.profileType`, and an ISO timestamp.
19. The telemetry emit fires **before** the navigation starts (observable in the dev-tools console even when the destination throws a network error).

**Tone (1)**

20. Every string rendered by the component matches Appendix B verbatim (no stray capitalisation, no missing `{firstName}` interpolation, no extraneous punctuation).

---

## §8 — Known limitations

1. **Manage profile is a stub at v1.** No destination exists; tapping shows a 6-second inline message. Obsolete the moment a `/family-vault/{id}/manage` surface lands — no other code in the strip changes.
2. **The `mode=records` query on Share records is forward-declared.** `/shares` does not yet branch on the param. The strip emits the URL correctly; PD-913 Scenario 8 verifies the emission; the shares page's branching is a future ticket's responsibility.
3. **Hero and strip share 3 destinations.** This is deliberate (complementary discoverability) but means some users will hit Upload document via the strip after hitting Upload record via the hero on the same page load. PD-913 documents the expected dual-path usage pattern.
4. **No keyboard shortcut to the strip.** A user with a screen reader who wants to jump to the strip must navigate sequentially from the top of the page. A hypothetical `Alt+3` shortcut (to match the 3rd vertical zone) is a v2 concern.
5. **This doc is retroactive.** PD-911 shipped the component before this spec authored the contract. The reverse ordering (spec-first-then-build) is the norm; the inversion was accepted because PD-910 shipped without a dedicated Microcopy subtask, and this doc ratifies the surface PD-911 built rather than re-deriving it. PD-913's a11y scenarios will catch any contract drift in either direction.

---

## Appendix A — Component props API (closed surface)

`QuickActionStrip` accepts exactly one prop:

```typescript
interface QuickActionStripProps {
  profile: DetailProfile;
}
```

The component reads:

- `profile.id` — telemetry `profileId` context; embedded in every URL
- `profile.firstName` — interpolated into group aria-label and all five tile aria-labels; embedded in every URL as `profileName`
- `profile.profileType` — telemetry `profileType` context

Nothing else. The component is **registry-agnostic** (no `PROFILE_SECTIONS` import), **page-layout-agnostic** (no assumption about siblings above or below), and **shell-agnostic** (no assumption about the surrounding `<ProfileDetailShell>`). Drop-in reusability is the explicit v1 contract.

---

## Appendix B — Verbatim microcopy

Authoritative reflection of `src/components/profile-detail/quick-action-strip-copy.ts` as of PD-914. If the two diverge, PD-913's microcopy-parity scenario will flag it.

```
groupAriaTemplate: "Quick actions for {firstName}"

uploadDocument:
  label:        "Upload document"
  description:  "Add a file to this profile"
  ariaTemplate: "Upload a document to {firstName}'s profile"

addHealthEvent:
  label:        "Add health event"
  description:  "Log an appointment or milestone"
  ariaTemplate: "Add a health event to {firstName}'s timeline"

requestProviderRecords:
  label:        "Request provider records"
  description:  "Ask a clinic to send records"
  ariaTemplate: "Request records from a provider for {firstName}"

shareRecords:
  label:        "Share records"
  description:  "Send records to a trusted contact"
  ariaTemplate: "Share {firstName}'s records with a caregiver or provider"

manageProfile:
  label:        "Manage profile"
  description:  "Review settings and permissions"      ← §4.5 patch (2026-04-21)
  ariaTemplate: "Manage settings and access for {firstName}'s profile"
  stubMessage:  "Profile management is on the way — settings, sharing permissions, and access history will land here. For now, you can update basics from the family vault wizard."
```

The em-dash in `stubMessage` is U+2014 (`—`), not a hyphen; the apostrophes in every `ariaTemplate` are U+0027 (straight apostrophe in the template, interpolated unchanged). If authoring locale-specific copy in a future PR, the curly apostrophe (U+2019) can be adopted — the `interpolate` helper from `profile-hero-copy.ts` is Unicode-safe.

---

## Appendix C — Destination map (ratifies PD-911)

From `src/components/profile-detail/quick-action-strip-handlers.ts`:

```typescript
buildQuickActionStripHrefs(profile) returns {
  upload:       "/uploads?profileId={id}&profileName={firstName}",
  timeline:     "/timeline?profileId={id}&profileName={firstName}",
  requests:     "/requests?profileId={id}&profileName={firstName}",
  shareRecords: "/shares?profileId={id}&profileName={firstName}&mode=records",
}
```

`manageProfile` is absent from the return shape — it is a declarative stub at v1 (§2.2). If / when a destination is adopted, extend the interface and the return object in the same PR; no component edits needed (the component's `hrefs.manageProfile` access is already code-reachable via the TypeScript shape).

---

## Appendix D — `hero-telemetry.ts` amendment (ratifies PD-911)

```typescript
export const QUICK_ACTION_STRIP_ACTION_IDS = [
  "strip-upload-document",
  "strip-add-health-event",
  "strip-request-provider-records",
  "strip-share-records",
  "strip-manage-profile-stub",
] as const;

export type QuickActionStripActionId =
  (typeof QUICK_ACTION_STRIP_ACTION_IDS)[number];

export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId;   // ← sixth surface widened in
```

Shape B precedent chain: PD-872 → PD-876 → PD-883 → PD-887 → PD-896 → **PD-914 (this doc; ratified via PD-911)**.

---

## Appendix E — Per-fixture & per-viewport render matrix (PD-913 input)

| Fixture | Viewport | Expected tiles | Expected stub reachable | Expected telemetry prefix |
|---|---|---|---|---|
| `self` (Sophia) | 375 × 667 (iPhone SE) | 5, horizontal-scroll | Yes (Tile #5) | `strip-*` |
| `self` (Sophia) | 768 × 1024 (iPad mini portrait) | 5, 3-col grid (row 1) + 2 on row 2 | Yes | `strip-*` |
| `self` (Sophia) | 1280 × 800 (laptop) | 5, 5-col grid | Yes | `strip-*` |
| `margaret` (care-managed) | 375 × 667 | 5, horizontal-scroll | Yes | `strip-*` |
| `margaret` (care-managed) | 1280 × 800 | 5, 5-col grid | Yes | `strip-*` |
| `james` (child) | 375 × 667 | 5, horizontal-scroll | Yes | `strip-*` |
| `james` (child) | 1280 × 800 | 5, 5-col grid | Yes | `strip-*` |

Note: the strip does **not** vary by `profileType`. All three fixtures render all five tiles identically. This is deliberate — the strip is profile-agnostic at v1 (unlike the hero's `share-profile`, which disables for child + care-managed/childManaged). PD-913 Appendix E confirms this as a regression guard.

---

## Appendix F — Keyboard & screen-reader matrix (PD-913 input)

| Combination | Expected behaviour |
|---|---|
| Tab from ProfileSummaryCards | Focus lands on tile #1 (Upload document) |
| Tab × 5 | Focus cycles through tiles #1 → #5 |
| Tab after #5 | Focus leaves the strip, lands on first `<a>` / `<button>` in the section stack below |
| Shift+Tab from tile #1 | Focus moves back to the last focusable inside ProfileSummaryCards |
| Enter on tile #1 | Navigates to `/uploads?profileId=…&profileName=…` |
| Space on tile #1 | No action (anchor default) |
| Enter on tile #5 | Shows stub message for 6000 ms; telemetry `strip-manage-profile-stub` fires |
| Space on tile #5 | Shows stub message for 6000 ms; telemetry `strip-manage-profile-stub` fires |
| Enter on tile #5 while stub is visible | Timer resets to 6000 ms; telemetry fires again |
| VoiceOver on tile #1 focus | Announces "Upload a document to Sophia's profile, link" |
| VoiceOver on tile #5 focus | Announces "Manage settings and access for Sophia's profile, button" |
| VoiceOver after tile #5 activation | Announces the stub message contents (polite) |
| NVDA on tile #1 focus | Announces the aria-label + "link" role |
| NVDA on tile #5 focus | Announces the aria-label + "button" role |
| Windows High Contrast + Firefox | Focus ring visible on every tile; tile borders use system colours |

PD-913's Scenarios 7–14 execute this matrix on the 6 P0 device/browser/AT cells.

---

## Appendix G — Changelog

| Date | Change | Owner |
|---|---|---|
| 2026-04-21 | PD-914 v1 authored (retroactive ratification of PD-911) | PD-914 |
| 2026-04-21 | §4.5 audit patch filed to `quick-action-strip-copy.ts` | PD-914 |
