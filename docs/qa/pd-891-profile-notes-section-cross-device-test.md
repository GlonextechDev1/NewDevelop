# PD-891 — Profile Notes / Care Notes Section Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-889 — Build Profile Notes / Care Notes Placeholder](https://glonextech.atlassian.net/browse/PD-889) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-891 — Test Profile Notes / Care Notes Placeholder Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-891)
> **Sibling subtasks already shipped under PD-889:** [PD-890 — Write Microcopy and Guidance for Profile Notes / Care Notes](https://glonextech.atlassian.net/browse/PD-890) (verbatim copy constant + four-facet preview + section-scale Regime C rationale + hardened tone gates + 17-point acceptance gate) · [PD-3837 — Build Profile Notes / Care Notes Placeholder Section UI](https://glonextech.atlassian.net/browse/PD-3837) (server component + copy module + section-registry insertion + registry-length-parity propagation + barrel re-exports) · [PD-892 — Document Profile Notes / Care Notes Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-892) (implementation reference + 5 inline ADRs + PD-864 §5 v1-seed amendment).
>
> **Artefact under test:**
>
> - The profile-notes surface in `src/components/profile-detail/ProfileNotesSection.tsx` — a **server component** (no `"use client"` directive; see PD-892 ADR-1 for the divergence-from-siblings rationale) that renders one `<Card>` containing one `<CardContent>` with (a) a horizontal flex row containing an intro `<p>` and an uppercase `Placeholder` `<span>` badge, and (b) a `<ul>` of four `<li>` facet items. Composed into the page via the section registry's `profile-notes` entry (priority 35) and rendered by `src/app/(protected)/family-vault/[profileId]/page.tsx` inside the registry-mapping fragment, beneath the page-level `<h2>Profile notes</h2>` and description, between Health timeline (priority 30) and Shared access (priority 40).
> - The microcopy constant in `src/components/profile-detail/profile-notes-copy.ts` — `PROFILE_NOTES_COPY` verbatim from PD-890 Appendix A: `intro` (one sentence with a `\u2014` em-dash), `facets` (four-item tuple), `badge` (`"Placeholder"` — capital P; uppercase rendering is CSS). No `interpolate` re-export (no interpolation sites at v1).
> - The section-registry wiring in `src/components/profile-detail/section-registry.ts` — new 5th-sorted entry (`id: 'profile-notes'`, `label: 'Profile notes'`, `description: 'Family notes, reminders, and care observations — a place for the details that matter.'` with em-dash encoded as `\u2014`, `icon: StickyNote` from `lucide-react`, `priority: 35`, `Component: ProfileNotesSection`) inserted between `health-timeline` (priority 30) and `shared-access` (priority 40).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — three new re-exports: `ProfileNotesSection` (default), `PROFILE_NOTES_COPY`, `ProfileNotesCopy`.
> - The registry-length-parity propagation in `src/app/(protected)/family-vault/[profileId]/loading.tsx` — section-skeleton count bumped from 5 to 6 (PD-855 §F §8 invariant; third propagation after PD-3267's cards-row addition and PD-3783's Health Basics insertion).
>
> **Deliberately NOT touched** (per PD-890 §6.1 explicit non-stance, re-verified under PD-892 §1.2):
>
> - `src/lib/profile-detail/types.ts` — no `Note` type; no `notes?: Note[]` field on `DetailProfile`. The `profile` prop is declared for shape parity with sibling sections but unused.
> - `src/lib/dto/profile.ts` — no notes-shaped DTO.
> - `src/lib/mappers/profile.ts` — no `toNote` / `toNotes` helpers.
> - `src/lib/api/_mocks/profile-fixtures.ts` — no per-fixture variation (every profile renders the same card).
> - `src/lib/profile-detail/hero-telemetry.ts` — no `PROFILE_NOTES_ACTION_IDS` enum; no union widening on `ProfileDetailActionId`.
>
> **Design & specs:** [`docs/usability/pd-890-profile-notes-section-copy.md`](../usability/pd-890-profile-notes-section-copy.md) — §1 surface placement (priority 35 between timeline and shared-access; `StickyNote` icon choice) · §2 section contents (intro + four-facet preview + `Placeholder` badge) · §3 empty-state regime (Regime C at **section scale** — first section-level occurrence; extended from row scale per PD-887 Insurance) · §4 tone and guidance gates (extends PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 + PD-883 §4 + PD-887 §4 with two hardened Profile-Notes-scoped additions: no `your`, no lowercase `placeholder` as body word) · §5 interaction surface (zero interactive affordances at v1; no tap-to-reveal, no CTAs, no "notify me") · §6 telemetry contract (explicit non-stance — no events at v1; Shape B enum lands with the first interactive surface when Recipe A / B / C of PD-892 §3 eventually lands) · §7 17-point acceptance gate. Appendix A (verbatim `PROFILE_NOTES_COPY` constant) is the microcopy parity truth.
>
> **Operational reference:** [`docs/architecture/pd-892-profile-notes-section-implementation.md`](../architecture/pd-892-profile-notes-section-implementation.md) §1 (file inventory — 4 landed files + the 5 deliberately-not-touched layer files), §2 (request lifecycle — server component, no state, zero user interaction), §5 (testing seam reference — 7 seams traced 1:1 to the scenarios below), §7 (verified-contract summary — 12 source-checkable claims already passed under PD-3837, 4 physical-device claims owned by this plan), §8 (ADRs 1–5). PD-891 inherits PD-855 §D L7 / L20 and §E G5 / G6 / G7 / G17 gates as **registry-length-parity re-verification** owed by any subtask that mutates `PROFILE_SECTIONS.length`.
>
> **Companion plans to mirror:** [`docs/qa/pd-888-health-basics-section-cross-device-test.md`](./pd-888-health-basics-section-cross-device-test.md) (PD-891's closest sibling — same device / browser / AT matrix, same severity bands, same environment setup; PD-888 shipped the row-scale Regime C mechanic under Insurance and introduced the uppercase `Placeholder` badge PD-891 re-verifies at section scale) · [`docs/qa/pd-881-personal-info-section-cross-device-test.md`](./pd-881-personal-info-section-cross-device-test.md) (PD-888's primary precedent; PD-891 inherits its section-landmark inventory addition pattern, extended by one for the new Profile notes region) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (the parent-route QA plan; PD-891 inherits its environments matrix, its landmark inventory baseline, and its severity definitions).
>
> **The load-bearing differences from PD-888:**
>
> 1. **PD-891 has zero regime branching to verify.** PD-888's correctness story was 12 render paths (4 Regime-B fields × 3 branches + 1 Regime-C row). PD-891's correctness story is **one render path** — every profile renders the identical card. Zero fixture-dependent state.
> 2. **PD-891 has zero interactive surface.** No tap-stub, no telemetry, no timer, no `role="status"` live region, no `setState`. The plan's §4 scenarios are therefore microcopy / structure / visual / a11y — no interaction mechanics.
> 3. **PD-891 is the second QA plan to re-verify the uppercase `Placeholder` badge** (PD-888 introduced it at row scale). The badge's rendering risk is identical; the semantic signal is at a different scope.
> 4. **PD-891 is the third propagation of the registry-length-parity invariant** (PD-3267 was first, PD-3783 was second). Skeleton count is now 6.
> 5. **PD-891 hardens the banned-string sweep** with two additions over PD-888 (per PD-890 §4): `your` / `Your` in body copy (banned because Profile Notes sets register for a future editor; addressing the user prematurely undermines the descriptive voice) and lowercase `placeholder` as a body word (the `Placeholder` badge is the only surface where `placeholder` is an acceptable source string in this section; other uses are drift signals).
> 6. **PD-891 verifies a server-component contract** (no `"use client"` → zero client-bundle contribution for this section; no hydration payload for the section's subtree). PD-888 verified a client-component contract (`"use client"` + state + effects).

---

## 1. Purpose

Validate that the Profile Notes section is **microcopy-faithful, fixture-neutral, non-interactive by construction, accessible, registry-length-parity-consistent, and visually uniform with its sibling sections** across the device / browser / assistive-tech matrix — with particular attention to:

- **Microcopy parity sweep** (PD-890 Appendix A — *parity gate*). Every rendered string must match `PROFILE_NOTES_COPY` verbatim: the `intro` sentence (note the `\u2014` em-dash between `here` and `a lightweight`), each of the four `facets` strings (including the `\u2019` curly apostrophe in facet 3's `don\u2019t`), and the `Placeholder` badge (capital P, uppercase via CSS). Any drift — a missing word, a straight ASCII apostrophe, a double-hyphen where an em-dash belongs, a stray full stop at the end of a facet item — is Severity High under S10.

- **Fixture-neutrality AC sweep** (PD-890 §3.3 — *section-scale Regime C gate*). Every profile fixture renders the identical card. There is no Live / Live-zero / Absent branching, no per-fixture copy variation, no `{firstName}`-like interpolation. A rendered DOM that differs across fixtures (other than the page-owned `<h2>` / `<p>` above the card, which come from the registry entry and are fixture-neutral anyway) is Severity High — the regime wasn't built; re-read PD-892 ADR-2 and fix.

- **Zero-interactive-surface AC sweep** (PD-890 §5.1 — *non-interaction gate*). The card contains no `<button>`, `<a>`, `role="button"`, `tabIndex`, `onClick`, `role="status"`, `contenteditable`, `<input>`, `<textarea>`, `<select>`, `<form>`. Tab / Shift-Tab must skip the card entirely — focus must flow from the page-owned `<h2>Profile notes</h2>` straight to the next interactive surface on the page (in v1, that's the breadcrumb or footer nav; no within-section focus stops). Space / Enter / Esc do nothing when the card has arbitrary descendant focus (there shouldn't be any). Any focus stop inside the card is Severity High.

- **Heading-hierarchy AC sweep** (PD-892 §2 — *a11y structure gate*). Exactly one `<h2>` per registry entry, owned by `page.tsx`, not the section. After PD-3837 landed, the page carries **six** `<h2>` elements (Personal information, Health basics, Medical records, Health timeline, Profile notes, Shared access) plus any hero-level headings. The section body must carry **zero** `<h2>` / `<h3>` / `<h4>` elements — there are no sub-divisions of the card. A rogue heading inside the section body is Severity High.

- **Registry-length-parity re-verification** (PD-855 §F §8 — *invariant gate*; third propagation per PD-892 ADR-5). `PROFILE_SECTIONS.length` must equal 6. The `loading.tsx` skeleton `Array.from({ length: 6 }, …)` literal must also equal 6. During the suspense window (via `Slow 3G` throttle), exactly **six** dashed-border placeholder cards must render in the section-stack area. A count of 5 (the pre-PD-3837 value) or 7 (an accidental off-by-one) is Severity High. The invariant is **not** TypeScript-enforced; this scenario is the runtime guard.

- **Card-uniformity AC sweep** (PD-892 §5 — *visual parity gate*). The Profile Notes card uses the same `<Card>` / `<CardContent>` primitives as Personal Information and Health Basics — same `glass rounded-card shadow-sm` chrome, same `p-md` content padding, same outer dimensions at each breakpoint. Measuring the card's bounding box at the six P0 breakpoints and comparing against Personal Information's equivalent: the width should match to the pixel (same max-width clamp from the page container), the height will differ (different content), the border-radius should match, the drop-shadow should match. Any chrome divergence is Severity Medium.

- **Badge rendering AC sweep** (PD-887 precedent re-verified at section scale). The `Placeholder` badge must render with `bg-border/60` background, `text-[10px]` font-size, `font-semibold` weight, `uppercase` text-transform, `tracking-wider` letter-spacing, `text-muted-foreground` colour, `rounded-sm` corners, `px-xs py-0` padding. The underlying source string is `Placeholder` (capital P, rest lowercase) — the CSS handles the visual uppercase. Assistive tech must announce **"Placeholder"** (mixed case, one word), NOT **"P-L-A-C-E-H-O-L-D-E-R"** (letter-by-letter spelling — which would happen if the source string were `PLACEHOLDER` in all caps). The badge is the **only** uppercase-visual token in the section and the second badge in the profile-detail page (PD-888's Insurance badge was the first).

- **Banned-string hardened sweep** (PD-890 §4.3, §4.4 — *tone-gate harden gate*). The sweep inherits PD-888's bans (`Coming soon`, `Coming in v2`, `Future release`, `TBD`, `N/A`, `Empty`, `None`, `No data`, `Not provided`, `Missing`, `Unknown`, `Optional`, `Click here`, `Tap here`, `Loading...`, imperative verbs `Add` / `Edit` / `Manage` / `Remove`, `!`, emoji, ASCII `--`, ASCII `'` in body prose) and adds **two new hardened items** specific to Profile Notes:
  - **`your` / `Your`** — banned in body copy. Rationale: Profile Notes sets register for a future editor; addressing the user prematurely ("your notes", "your reminders") undermines the descriptive voice. Already banned in Health Basics (PD-887 §4.3); PD-891 re-verifies the ban here.
  - **`placeholder` (lowercase, as a body word)** — banned. The `Placeholder` badge (capital P in source, uppercase CSS in chrome) is the **only** acceptable surface for the word `placeholder` in this section. Body copy that says "This is a placeholder" or "placeholder content" is drift and must be caught.

- **Em-dash glyph parity** (inherits PD-888's font-stack risk). The intro sentence contains **one** em-dash (U+2014) between `here` and `a lightweight`; the registry description (rendered above the card, page-owned) contains **one** em-dash between `observations` and `a place`. Inspect the rendered text nodes — both em-dashes must be U+2014, not a hyphen-minus (`-`), not a non-breaking hyphen (U+2011), not an en-dash (U+2013). Font-fallback glyph regressions (em-dash rendering as the `.notdef` square on stripped-down enterprise Windows builds) are Severity Low.

- **Curly apostrophe glyph parity** (inherits PD-887's typography risk). Facet 3 (`Details that don\u2019t fit in a clinical field`) contains one curly apostrophe (U+2019). Inspect the rendered text node — the glyph must be U+2019, not ASCII U+0027 straight apostrophe. Font-fallback regressions for U+2019 are rare but possible on stripped-down Windows builds without ClearType-friendly fonts; Severity Low if found.

- **Server-component rendering AC sweep** (PD-892 ADR-1 — *SSR-only gate*). The section must render in the initial SSR payload (view-source should show the intro, the four facets, and the badge verbatim). No client-side hydration contribution is expected for this section's subtree — verify by opening DevTools → Network, filtering to JS chunks, and confirming no `profile-notes-*.js` chunk ships in the client bundle (the section's module lives server-side only). A client chunk for this section is Severity Medium (not ship-blocking but suggests a silent `"use client"` was added; fix before merging future changes).

- **Section-landmark inventory re-verification** (extends PD-888's 8-landmark baseline). Post-PD-3837, the page's landmark count is **9** (`main`, `nav: Breadcrumb`, `region: <firstName> <lastName>` from the hero, `region: Profile summary` from PD-877, and 6× `region: <section label>` from the section stack — Personal information, Health basics, Medical records, Health timeline, **Profile notes** (new), Shared access). A landmark count of 10 means a new landmark crept into the section component (Severity High). A count of 8 means the Profile notes outer `<section>` lost its `aria-labelledby` (Severity High).

### The UX contract being validated

Each bullet below is a discrete assertion PD-3837's close-out claimed would hold at ship. Each is tagged with a letter (C1, C2, …) for cross-reference in §4 scenarios and §5 findings. The 17 contract items map 1:1 to PD-890 §7's 17-point acceptance gate.

1. **C1** The section renders inside a single `<Card>` → `<CardContent>` on the `/family-vault/[profileId]` page.
2. **C2** The page-owned `<h2 id="section-profile-notes-heading">Profile notes</h2>` appears above the card; the page-owned `<p>Family notes, reminders, and care observations — a place for the details that matter.</p>` follows immediately below.
3. **C3** The card contains two sub-regions: a horizontal flex row (intro `<p>` + `Placeholder` `<span>` badge) and a `<ul>` with four `<li>` facet items.
4. **C4** The intro `<p>` contains exactly the PD-890 Appendix A `intro` string, character-for-character, including one `\u2014` em-dash and no other non-ASCII characters.
5. **C5** The four `<li>` items render the four-item `facets` tuple in order, one string per `<li>`, with no terminal punctuation.
6. **C6** The `<span>` badge renders the source string `Placeholder` (capital P, rest lowercase) with CSS `text-transform: uppercase` visual chrome. Assistive tech announces "Placeholder" (one word, mixed case).
7. **C7** The rendered card is **identical** across all 7 canonical fixture routes (`self`, `sophia`, `james`, `margaret`, `uncle-robert`, `son-ethan`, `baby-liam`) and at least one synthesised ID (e.g. `random-xyz-99`). No per-fixture copy variation.
8. **C8** The card contains zero interactive elements: no `<button>`, `<a>`, `role="button"`, `tabIndex` attribute, `onClick` handler (source-level audit), `contenteditable`, `<input>`, `<textarea>`, `<select>`, or `<form>`. Tab / Shift-Tab skip the card; Space / Enter / Esc have no effect inside it.
9. **C9** The card contains zero `role="status"` descendants — there is no live region in the section at v1.
10. **C10** The section body contains zero `<h2>` / `<h3>` / `<h4>` elements. The page-owned `<h2>` is the only heading associated with this section.
11. **C11** The card's visual chrome (background, border-radius, drop-shadow, outer dimensions at each breakpoint) matches Personal Information's and Health Basics's cards — uses the same `<Card>` primitive.
12. **C12** `PROFILE_SECTIONS.length === 6`. `loading.tsx`'s skeleton `Array.from({ length: 6 }, …)` literal equals 6. During a slow-network suspense window, exactly 6 dashed-border placeholder cards render.
13. **C13** The section is the **fifth** card in the rendered stack (beneath Personal information, Health basics, Medical records, Health timeline; above Shared access).
14. **C14** The registry entry uses `icon: StickyNote` from `lucide-react`. The icon is not visible in v1 (Block C tab nav — PD-893 — consumes it later) but the import / registry field must be correct for the forward-compatibility envelope.
15. **C15** The em-dash in the intro (between `here` and `a lightweight`) is U+2014. The curly apostrophe in facet 3 (`don\u2019t`) is U+2019. No ASCII `--` or `'` appear in the section's rendered text.
16. **C16** The banned-string sweep passes: none of `Coming soon`, `TBD`, `N/A`, `Empty`, `None`, `No data`, `Not provided`, `Missing`, `Unknown`, `your`, `Your`, `!`, imperative verbs (`Add`, `Edit`, `Manage`, `Remove`), emoji, `placeholder` (lowercase as a body word) appear inside the section body.
17. **C17** Screen-reader traversal of the section announces the `<h2>`, then the `<p>` description, then the intro `<p>`, then the `Placeholder` badge, then each `<li>` facet item in order — no skipped content, no duplicated announcements, no double-reading of the badge.

### PD-889 parent AC mapping

| PD-889 acceptance criterion | PD-891 contract item(s) | Covered by scenarios |
|-----------------------------|-------------------------|----------------------|
| *notes block exists and fits design language* | C1, C2, C11, C13 | S1, S7 |
| *renders on every profile-detail route* | C7, C13 | S1, S2 |
| *read-only, no interactive affordance at v1* | C8, C9 | S3 |
| *registry-length parity holds* | C12 | S8 |
| *tone gates and microcopy parity preserved* | C4, C5, C6, C15, C16 | S4, S10 |
| *assistive-tech access preserved* | C6, C10, C17 | S9 |

---

## 2. Device / Browser matrix

**Target coverage (P0 = must test; P1 = should test; P2 = nice-to-have):**

| Class | Device / OS | Browser | Priority |
|---|---|---|---|
| Desktop | Windows 10/11 | Chrome (latest) | **P0** |
| Desktop | Windows 10/11 | Edge (latest) | **P0** |
| Desktop | Windows 10/11 | Firefox (latest) | P1 |
| Desktop | macOS 14+ | Safari (latest) | **P0** |
| Desktop | macOS 14+ | Chrome (latest) | P1 |
| Mobile | iOS 17+ iPhone | Safari | **P0** |
| Mobile | iOS 17+ iPhone | Chrome (uses WebKit) | P1 |
| Mobile | Android 13+ | Chrome | **P0** |
| Mobile | Android 13+ | Samsung Internet | P2 |
| Tablet | iPad (iOS 17+) | Safari — **portrait + landscape** | **P0** |
| Tablet | Android tablet | Chrome | P2 |

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1/P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

> **Why iPhone narrow-portrait (320 px) is the riskiest viewport for this ticket** — the badge + intro `<p>` are on the same flex row with `justify-between`. At 320 px, the intro wraps to multiple lines while the badge anchors to the top-right of the row. The badge must **not** be pushed to its own line below the intro (which would indicate a flex-shrink regression), and the intro's wrapping lines must **not** collide with the badge's vertical column. Verify by setting the viewport to 320 px and inspecting the `Placeholder` badge's top-right anchor — it should sit flush with the first line of the intro.
>
> **Why iPad portrait + landscape is P0** (inherits PD-888's list-content-reflow rationale): the four-item `<ul>` and the intro prose are the section's primary content density. At 1024 px landscape vs. 768 px portrait, the card's width differs by ~256 px — the intro's line-break points and the `<li>` items' wrap points both shift. Verify in both orientations that (a) no `<li>` overflows the card's right edge, (b) the intro wraps cleanly with no orphaned one-word lines, (c) the badge stays anchored top-right without overlapping the intro's first line.
>
> **Why Edge is P0 alongside Chrome on Windows** (inherits PD-888's em-dash rendering risk, scaled down): the em-dash appears in two places on this surface (the intro sentence + the page-owned registry description). A font-fallback regression that renders either em-dash as a thin hyphen-width glyph is Severity Medium.
>
> **Why Firefox is P1 not P0**: there's no URL-encoding contract, no tap-stub, no interactive surface. Firefox's load is one tester per OS to confirm the curly apostrophe (U+2019) in facet 3 (`don\u2019t`) renders correctly.

### Assistive-tech matrix (the screen-reader test-of-record — see S9)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The `Placeholder` badge is the only uppercase-visual token in the section** (second occurrence in the profile-detail page after PD-888's Insurance badge). Its rendering risks: (a) the CSS `text-transform: uppercase` applies visual uppercase; the underlying string is sentence-case `Placeholder` — AT must announce **"Placeholder"** (one word, mixed case), NOT **"P-L-A-C-E-H-O-L-D-E-R"** (letter-by-letter). If AT spells it out, the source string was accidentally rendered as all-caps (drift from PD-890 Appendix A). (b) The badge's background (`bg-border/60`) must render visibly against the surrounding card chrome — a colour-token regression that makes the badge invisible silently removes the Placeholder semantic. (c) The badge must stay on the same horizontal row as the intro's first line at every breakpoint, anchored top-right via the `justify-between` parent flex — verify at 320 px specifically.

- **Fixture neutrality is the **load-bearing** correctness test for this ticket.** Walking all 7 canonical fixtures + 1 synthesised must yield 8 identical `<Card>` renders for this section. A copy divergence on any one fixture is drift from PD-890 §3.3 and Severity High. The quickest way to verify: load `/family-vault/sophia` in one tab and `/family-vault/baby-liam` in another, side-by-side, and visually compare the Profile notes card — the two must be pixel-identical (modulo anti-aliasing noise) in the card body area. Any difference means either (a) the component accidentally reads a per-fixture field, (b) a future ticket introduced a variation without updating PD-890, or (c) a CSS scope leak is picking up on a per-fixture `<body>` class.

- **The section ships zero client-bundle code.** Because `ProfileNotesSection.tsx` has no `"use client"` directive (PD-892 ADR-1), the component's module is server-only. Verify by opening DevTools → Network, reloading, and grepping the Network tab for `profile-notes` — no JS chunks named for this section should appear. (The section's string content appears in the SSR HTML payload and the RSC Flight stream, but not as a hydrated client chunk.) If a chunk does appear, either a future ticket promoted the component to a client component (and didn't update PD-892 ADR-1), or a sibling file imported `ProfileNotesSection` into a client boundary (which also pulls it client-side). Severity Medium; log and investigate.

- **The registry-length-parity invariant re-verification** (PD-855 §F §8). The `loading.tsx` skeleton count must be 6 (post-PD-3837 bump). Throttle the network to `Slow 3G` in DevTools → Network panel, navigate to any fixture URL, and count the dashed-border placeholder cards in the section-stack area during the suspense window. Count of 6 = pass; count of 5 = invariant violated (the bump was reverted or the literal drifted). Also verify `getOrderedProfileSections().length === 6` via the React DevTools inspection of the `page.tsx` component (the `sections` prop passed to `<ProfileDetailShell>` should have 6 entries in order).

- **The section's `<ul>` is a **bullet-visible** list at v1** (divergence from PD-888's `list-none` Allergies / Conditions / Medications lists). The Profile Notes `<ul>` uses the default Tailwind `<ul>` styling — no `list-none` utility applied. Verify via DevTools → Computed tab: `list-style-type` should be `disc` (or `circle` in some browser defaults), and each `<li>` should render with a visible bullet. If `list-style-type` is `none` or the bullets are hidden behind a negative `text-indent`, the section body looks like a prose blob without the scannable structure PD-890 §2.2 calls for. Severity Medium.

- **NVDA elements list** (`NVDA + F7`): filter by `Headings` → 7 on success (PD-888's 6 + the new Profile notes h2). Filter by `Buttons` → 2 from section stubs (Optional identifiers from PD-881 + Insurance from PD-888) plus PD-877 card buttons plus hero buttons — no button from Profile Notes. Filter by `Form fields` → 0 (every section is read-only). Filter by `Lists` → 1 new list from Profile Notes (the `<ul>` with four facet items) plus any from Health Basics' Live list fields.

- **VoiceOver iOS rotor → Lists**: should include the Profile Notes `<ul>` as an unordered list with 4 items. The rotor should read it as "list, 4 items"; arrow-down through the items reads each facet in order.

- **TalkBack DOM-order traversal across the section**: swiping right from the page-level `<h2>Profile notes</h2>` heading lands on the `<p>` registry description, then the intro `<p>`, then announces the `Placeholder` badge, then the first `<li>` facet, then the remaining three `<li>` facets in order. No button announcement (no interactive descendants). The next swipe-right after the fourth facet should land on the next section's `<h2>Shared access</h2>`, not looping back inside the Profile Notes card.

- **Microcopy parity sweep across the rendered DOM** (PD-890 Appendix A is the truth). Open `/family-vault/sophia` and run the DevTools console probe (§3.4). Every string (intro, facets, badge) must match the constant exactly. Drift here is silent — the page will still render, but copy review (PD-855) will flag a regression weeks later. PD-891 catches it on the test pass.

- **Em-dash glyph parity across the font stack** (inherits PD-888's risk). Two em-dashes per rendered card (one in the page-owned description, one in the intro). Both must be U+2014; a regression that renders either as a thin hyphen or the `.notdef` square is Severity Low (polish issue, not ship-blocking).

- **Curly apostrophe glyph parity** (inherits PD-887's risk). One curly apostrophe per rendered card (facet 3's `don\u2019t`). Must be U+2019; ASCII U+0027 is drift from PD-890 Appendix A.

- **Reduced-motion baseline**: the section has no hover transitions, no focus rings (there are no focusable descendants), no entrance / exit animations. Under `prefers-reduced-motion: reduce`, the section should be indistinguishable from the default. No specific reduced-motion check required — verify only that the motion matrix didn't accidentally sprout a surprise animation.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging, so we test what users get. Run `npm run build && npm run start` to generate the production bundle before starting the session.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-891 is mock-mode-only; the real-backend QA pass lands when the backend lands.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the 8 fixture routes in §3.3. Because S6 tests the wizard → Success → primary CTA → section round-trip (inherited from PD-888 S15), also walk the wizard once per session to refresh the synthesised-profile path.
- For fixture-neutrality (S2), visit each of the 7 canonical fixtures + 1 synthesised ID (`random-xyz-99` or any UUID not in the canonical seven) and visually compare each Profile Notes card against Sophia's. Any copy or structural divergence is Severity High.
- For registry-length-parity re-verification (S8), throttle the network to `Slow 3G` in DevTools → Network panel to extend the suspense window; **six** dashed-border placeholder cards should be visible during the loading state.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-890 microcopy spec + the PD-892 implementation reference + the PD-888 sibling QA plan + the PD-855 §F §8 invariant reference.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the landmark count verification (S9), the banned-strings sweep (S10), the heading verification (S9), the network throttle for loading-parity (S8), the microcopy parity probe (S10), and the client-bundle absence check (S11).
- React DevTools browser extension installed — required for inspecting `<ProfileNotesSection>` props (verify the `profile` prop is passed but unused), confirming `getOrderedProfileSections().length === 6`, AND for the fixture-neutrality inspection in S2.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the curly-apostrophe glyph parity check (S10 sub-leg).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — tuned for PD-891

Because Profile Notes is fixture-neutral (PD-890 §3.3), the id-shape matrix is **flatter** than PD-888's shape-A-through-H taxonomy — every shape exercises the same single render path. The matrix exists for fixture-neutrality verification (S2) and synthesised-profile parity (S6), not for regime branching.

| Shape | URL | Canonical fixture | Purpose |
|---|---|---|---|
| A | `/family-vault/self` | `self` (You) | The self-profile edge. ARIA `firstName` interpolation sites upstream (hero, Personal info) substitute `You` — but Profile Notes has no interpolation, so the render is identical to every other fixture. |
| B | `/family-vault/sophia` | `sophia` (Sophia Williams) | The "rich data everywhere" fixture from prior surfaces. Profile Notes renders the same placeholder card. |
| C | `/family-vault/james` | `james` (James "Khan") | Mixed-Live fixture. Same placeholder card. |
| D | `/family-vault/margaret` | `margaret` (Margaret) | Live-zero-allergies fixture. Same placeholder card. |
| E | `/family-vault/uncle-robert` | `uncle-robert` (Robert) | Multi-item list + provider partial-phone fixture. Same placeholder card. |
| F | `/family-vault/son-ethan` | `son-ethan` (Ethan) | Live-zero-medications fixture (PD-887 §2.7 coverage-gap fix). Same placeholder card. |
| G | `/family-vault/baby-liam` | `baby-liam` (Liam) | Four-Absent fixture. Same placeholder card. |
| H | `/family-vault/random-xyz-99` | Synthesised | Any id not in the canonical seven. Exercises the `isNewlyCreated` branch from PD-865. Same placeholder card. |

All eight shapes should render an **identical** Profile Notes card body. The page-owned `<h2>` / `<p>` / breadcrumb / hero / summary cards / sibling sections will vary per fixture — that's expected and covered by the sibling QA plans. Only the Profile Notes card is under test here, and it should not vary.

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** the profile-notes section should show, in DOM order: `<section id="section-profile-notes" aria-labelledby="section-profile-notes-heading">` (page-owned wrapper) → `<h2 id="section-profile-notes-heading">Profile notes</h2>` → `<p>Family notes, reminders, and care observations \u2014 a place for the details that matter.</p>` → `<div className="glass rounded-card shadow-sm">` (the `<Card>`) → `<div className="p-md flex flex-col gap-sm">` (the `<CardContent>`) → a horizontal flex `<div className="flex items-start justify-between gap-sm">` containing `<p>` (the intro) and `<span>` (the badge) → `<ul className="mt-sm flex flex-col gap-tight">` containing four `<li>` elements. **No `<button>`, no `<a>`, no `role="status"`, no `tabIndex`** anywhere in the subtree.
- **Chrome DevTools → Accessibility pane:** for the active section on shape **B** (`sophia`), the Accessibility tree should show: `region: Profile notes` (the page-owned `<section>`), and inside it `heading: Profile notes (level 2)` (the page-owned `<h2>`), then inside the `<Card>` the `<ul>` as `list: 4 items` and each `<li>` as `listitem: <facet text>`. The `Placeholder` `<span>` shows as `text: Placeholder` (no implicit role). No button, no live region.
- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-891 inherits PD-888's 8-landmark inventory and **adds one** (`region: Profile notes`). Total landmarks on success: **9** (`main`, `nav: Breadcrumb`, `region: Sophia Williams` from the hero, `region: Profile summary` from PD-877, and 6× `region: <section label>` from the section stack — Personal information, Health basics, Medical records, Health timeline, **Profile notes** (new), Shared access). Count of 10 means a new landmark crept into the section component (Severity High); count of 8 means the outer `<section>` lost its `aria-labelledby` (Severity High).
- **Chrome DevTools → Console — JS probe for profile-notes-surface state:**
  ```javascript
  // Run on /family-vault/sophia. Result should be identical on any fixture (fixture-neutrality).
  const section = document.querySelector('section[id="section-profile-notes"]');
  console.assert(section, 'profile-notes section landmark missing');

  // Page-owned h2 — exists, correct text
  const h2 = section.querySelector('h2#section-profile-notes-heading');
  console.assert(h2, 'profile-notes <h2> missing');
  console.assert(h2.textContent === 'Profile notes', `h2 text mismatch — got "${h2.textContent}"`);

  // Page-owned description — exists, correct text (note the em-dash, U+2014)
  const desc = section.querySelector('p');
  const EXPECTED_DESC = 'Family notes, reminders, and care observations \u2014 a place for the details that matter.';
  console.assert(
    desc && desc.textContent === EXPECTED_DESC,
    `profile-notes description mismatch — got "${desc?.textContent}"`
  );

  // Card + CardContent
  const card = section.querySelector('div.glass.rounded-card');
  console.assert(card, 'profile-notes Card missing');
  const content = card.firstElementChild;
  console.assert(content, 'profile-notes CardContent missing');

  // Horizontal flex row: intro <p> + Placeholder <span> badge
  const flexRow = content.firstElementChild;
  console.assert(
    flexRow && flexRow.classList.contains('flex') && flexRow.classList.contains('justify-between'),
    'profile-notes intro flex row missing or wrong layout'
  );
  const intro = flexRow.querySelector('p');
  const EXPECTED_INTRO = 'Notes live here \u2014 a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.';
  console.assert(
    intro && intro.textContent === EXPECTED_INTRO,
    `intro text mismatch — got "${intro?.textContent}"`
  );
  const badge = flexRow.querySelector('span');
  console.assert(badge, 'Placeholder badge <span> missing');
  console.assert(badge.textContent.trim() === 'Placeholder', `badge text mismatch — got "${badge.textContent}"`);
  const badgeStyles = window.getComputedStyle(badge);
  console.assert(
    badgeStyles.textTransform === 'uppercase',
    `badge CSS text-transform mismatch — got "${badgeStyles.textTransform}"`
  );

  // <ul> with four <li> facet items in order
  const list = content.querySelector('ul');
  console.assert(list, 'profile-notes <ul> missing');
  console.assert(list.children.length === 4, `facet count — got ${list.children.length}`);
  const EXPECTED_FACETS = [
    'Family notes, reminders, and instructions',
    'Caregiver observations and updates',
    'Details that don\u2019t fit in a clinical field',
    'Context that matters between appointments',
  ];
  Array.from(list.children).forEach((li, i) => {
    console.assert(
      li.tagName === 'LI',
      `facet ${i} wrong tag — got ${li.tagName}`
    );
    console.assert(
      li.textContent.trim() === EXPECTED_FACETS[i],
      `facet ${i} text mismatch — expected "${EXPECTED_FACETS[i]}" got "${li.textContent}"`
    );
  });

  // Zero interactive elements
  const interactiveSelectors = [
    'button', 'a', '[role="button"]', '[tabindex]', '[onclick]',
    '[role="status"]', 'input', 'textarea', 'select', 'form',
    '[contenteditable]',
  ];
  for (const sel of interactiveSelectors) {
    const found = card.querySelectorAll(sel);
    console.assert(found.length === 0, `forbidden interactive element found: ${sel} (count=${found.length})`);
  }

  // Zero <h2> / <h3> / <h4> inside the card body
  const rogueHeadings = card.querySelectorAll('h2, h3, h4, h5, h6');
  console.assert(rogueHeadings.length === 0, `rogue heading inside card — count=${rogueHeadings.length}`);

  // Em-dash (U+2014) appears in intro + page-owned description (2 total in the section)
  const emDashCount = (section.textContent.match(/\u2014/g) || []).length;
  console.assert(emDashCount === 2, `em-dash count — got ${emDashCount}, expected 2`);

  // Curly apostrophe (U+2019) appears in facet 3 (exactly 1 in the section)
  const curlyAposCount = (section.textContent.match(/\u2019/g) || []).length;
  console.assert(curlyAposCount === 1, `curly apostrophe count — got ${curlyAposCount}, expected 1`);

  // ASCII straight apostrophe should NOT appear in the card body (banned per PD-890 §4)
  const straightAposCount = (card.textContent.match(/'/g) || []).length;
  console.assert(straightAposCount === 0, `straight apostrophe found in card body — count=${straightAposCount}`);

  // ASCII double-hyphen should NOT appear anywhere (banned per PD-890 §4)
  console.assert(!section.textContent.includes('--'), 'ASCII double-hyphen found — banned');

  console.log('\u2713 Profile notes probe passed on current fixture');
  ```
- **Chrome DevTools → Console — Fixture neutrality probe (run on Sophia, then on baby-liam, compare):**
  ```javascript
  // Run on /family-vault/sophia first; snapshot the card HTML.
  // Then navigate to /family-vault/baby-liam; snapshot again.
  // The two HTML strings should be identical (modulo whitespace).
  const card = document.querySelector('section[id="section-profile-notes"] div.glass.rounded-card');
  // Copy the output and diff across fixtures.
  console.log('Profile notes card HTML on this fixture:');
  console.log(card.outerHTML.replace(/\s+/g, ' ').trim());
  ```
- **Chrome DevTools → Console — Banned-string sweep (paste after loading any fixture):**
  ```javascript
  const section = document.querySelector('section[id="section-profile-notes"]');
  const bannedExact = [
    'Coming soon', 'Coming in v2', 'Future release', 'TBD', 'N/A',
    'Empty', 'No data', 'Not provided', 'Missing', 'Unknown', 'Optional',
    'Click here', 'Tap here', 'Loading...',
  ];
  const sectionText = section.textContent;
  for (const b of bannedExact) {
    console.assert(!sectionText.includes(b), `banned string found: "${b}"`);
  }
  // Exclamation mark sweep
  console.assert(!sectionText.includes('!'), 'exclamation mark found — banned');
  // "your" / "Your" — Profile-Notes-scoped addition per PD-890 §4
  console.assert(!/\byour\b/i.test(sectionText), '"your" found — banned in Profile Notes');
  // Imperative verbs at sentence start — heuristic check
  const imperatives = ['Add ', 'Edit ', 'Manage ', 'Remove ', 'Delete ', 'Save ', 'Update '];
  for (const v of imperatives) {
    console.assert(!sectionText.includes(v), `imperative verb found: "${v}"`);
  }
  // "placeholder" (lowercase) as body word — banned; the "Placeholder" badge (capital P) is exempt
  const loweredText = sectionText.replace(/Placeholder/g, '');  // remove the badge's mentions first
  console.assert(
    !/\bplaceholder\b/i.test(loweredText),
    '"placeholder" (lowercase) found in body text — banned'
  );
  console.log('\u2713 Profile notes banned-string sweep passed');
  ```

### Expected screen-reader announcements (spot-sample reference — verified in S9)

| AT | Action | Expected announcement (paraphrased — exact wording varies by AT) |
|---|---|---|
| NVDA | `H` to Profile notes heading | `Profile notes, heading, level 2` |
| NVDA | Arrow-down through the section on any fixture | `Profile notes` → `Family notes, reminders, and care observations [em-dash] a place for the details that matter.` → `Notes live here [em-dash] a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.` → `Placeholder` → `list with 4 items` → `Family notes, reminders, and instructions` → `Caregiver observations and updates` → `Details that don't fit in a clinical field` (AT renders U+2019 as the natural apostrophe) → `Context that matters between appointments` → `out of list` → next section's h2 |
| VoiceOver macOS | Rotor → Landmarks | `region: Profile notes` appears between `region: Health timeline` and `region: Shared access` |
| VoiceOver macOS | Rotor → Headings | `Profile notes (level 2)` appears — total headings count = 7 (6 section + 1 hero) |
| VoiceOver macOS | Rotor → Lists | `list: 4 items` for Profile Notes `<ul>` |
| VoiceOver iOS | Rotor → Landmarks | 9 landmarks visible (see §3.4); Profile notes lands in slot 8 of 9 (before Shared access) |
| TalkBack | Swipe-right from Profile notes h2 | announces h2 → description → intro → `Placeholder` → each facet in order → first `<h2>` of next section |

---

## 4. Scenarios

### S1 — Section rendering + composition (C1, C2, C3, C13) — **surface AC test**

For each P0 device, on shape **B** (`sophia`) as the reference fixture:

1. Navigate from `/family-vault` to `/family-vault/sophia` (via direct URL-bar entry).
2. Wait for the section to paint.
3. Inspect the rendered profile-notes section via DevTools Elements panel.
4. Run the DevTools console probe from §3.4 (first snippet).

**Must hold:**
- The outer `<section id="section-profile-notes">` exists with `aria-labelledby="section-profile-notes-heading"`.
- The page-owned `<h2>Profile notes</h2>` and `<p>` description render above the card.
- The card is the **fifth** card in the stack (after Personal info, Health basics, Medical records, Health timeline; before Shared access). Confirm by scrolling and counting cards from the top of the section stack.
- The card structure is `<Card> → <CardContent> → <div flex> <p> + <span>] <ul>[4 × <li>]`.
- The DevTools console probe logs `\u2713 Profile notes probe passed` with zero `console.assert` failures.

Any `console.assert` failure or a card at the wrong stack position is **Severity High**.

### S2 — Fixture-neutrality sweep (C7) — **section-scale Regime C gate**

On one P0 desktop (Chrome or Safari), walk shapes A → B → C → D → E → F → G → H in sequence:

1. Navigate to the shape's URL (§3.3).
2. Run the fixture-neutrality probe from §3.4 (second snippet) to snapshot the card's HTML.
3. Record the normalised HTML string in a scratch file.
4. After all 8 shapes, diff the 8 recorded strings.

**Must hold:** all 8 strings are **byte-identical** (modulo whitespace normalisation the probe already applies).

Any inter-fixture difference in the card body — a different facet count, a different intro, a different badge text, an extra DOM node — is **Severity High**.

### S3 — Zero-interactive-surface AC sweep (C8, C9) — **non-interaction gate**

For each P0 device, on shape **B**:

1. Load the page. Let it settle.
2. **Keyboard leg:** place focus on the page-owned `<h2>Profile notes</h2>` heading (click it or Tab from above). Press `Tab`. Observe where focus lands.
3. Press `Tab` again. Observe.
4. Press `Shift+Tab` to go back. Observe.
5. Press `Space`, `Enter`, `Esc` while focus is on any of the surrounding elements. Observe.
6. **Touch leg (mobile P0 cells):** tap the intro `<p>`, the `Placeholder` badge, each of the four `<li>` items, and the surrounding card background. Observe.
7. **Source-level leg:** open DevTools → Elements, expand the card, verify no `<button>`, `<a>`, `[role="button"]`, `[tabindex]`, `[onclick]`, `[role="status"]`, `<input>`, `<textarea>`, `<select>`, `<form>`, `[contenteditable]` exist in the card's subtree.

**Must hold:**
- Focus never lands inside the card. After pressing `Tab` on the `<h2>`, focus jumps past the card to the next interactive surface on the page (the next section's `<h2>` is **not** interactive; focus should therefore jump to the first interactive surface after the section stack, e.g. a footer link).
- No visual focus ring appears on any descendant of the card.
- Tapping the card or any descendant has no effect — no ripple, no message, no navigation, no console event.
- Source audit finds zero interactive elements inside the card.

Any focus stop, visible focus ring inside the card, any tap-emitted console event, or any source-level interactive element is **Severity High**.

### S4 — Microcopy parity sweep (C4, C5, C6, C15) — **parity gate**

For one P0 desktop (Chrome, ideally), on shape **B**:

1. Run the DevTools console probe from §3.4 (first snippet, the full one) — it already checks the intro string, all four facet strings, the badge string, the em-dash count (2), the curly apostrophe count (1), the zero ASCII straight apostrophes, the zero ASCII double-hyphens.
2. Cross-reference each assertion against Appendix A of this plan.
3. For the badge specifically: use DevTools → Elements → select the `<span>`, and confirm the source `textContent` is `"Placeholder"` (capital P, rest lowercase) while the computed style's `text-transform` is `uppercase`.

**Must hold:** zero `console.assert` failures. The source `textContent` for the badge is `Placeholder` (mixed case), not `PLACEHOLDER` (all caps).

Any drift — missing character, wrong glyph (ASCII vs Unicode), all-caps source string, extra facet, missing facet — is **Severity High**.

### S5 — Card-uniformity visual sweep (C11) — **visual parity gate**

For one P0 desktop (macOS Safari, ideally), at the standard desktop viewport (≥1024 px wide):

1. Open `/family-vault/sophia`.
2. Scroll so both the Personal information card and the Profile notes card are in view.
3. Use DevTools → Elements → hover each card's outer `<div class="glass rounded-card shadow-sm">` and measure the bounding box widths.
4. Compare: (a) card widths, (b) border-radius (`border-radius: var(--radius-card)`), (c) drop-shadow (`box-shadow: var(--shadow-sm)` equivalent), (d) background (`background-color` at `var(--glass)`).

**Must hold:** Profile Notes card matches Personal Information's and Health Basics's cards to the pixel on width, with identical chrome (border-radius, drop-shadow, background).

Any divergence in card chrome is **Severity Medium**.

### S6 — Synthesised profile parity (C7) — **synthesised-fallback AC test**

On one P0 device (iPhone P0, ideally):

1. Navigate to `/family-vault/completely-random-id-99`.
2. Confirm the page renders with the `isNewlyCreated` banner on the hero (inherited from PD-865).
3. Inspect the Profile notes card. Compare visually and structurally against Sophia's (from memory or a screenshot).
4. Optionally: walk the family-vault wizard, reach the Success state, and tap the primary CTA to land at a freshly-synthesised profile. Confirm Profile notes renders identically on that fixture too.

**Must hold:** Profile Notes renders the same card on a synthesised profile as on Sophia. No special "welcome" copy, no "add your first note" affordance, no change in facets.

Any divergence is **Severity High** (fixture-neutrality broken for synthesised profiles).

### S7 — Landscape layout + vertical-stack sweep (C11) — **layout AC test**

On every P0 device (mobile + tablet in particular):

1. Load `/family-vault/sophia` in **portrait**.
2. Confirm:
    - The intro `<p>` wraps cleanly inside the flex row.
    - The `Placeholder` badge stays anchored to the top-right of the flex row (not pushed to its own line).
    - The four `<li>` facet items stack vertically, each on its own line, wrap-safe.
    - The card's right edge does not clip any content.
3. Rotate to **landscape** (mobile + tablet).
4. Re-inspect: the card width should grow, the intro's line-break points should shift, the `<li>` items should now fit on fewer lines per item, the badge should stay anchored top-right.
5. At 320 px viewport (iPhone SE 1st gen, or DevTools device toolbar → iPhone SE):
    - Confirm the badge + first line of intro fit on one row without overlap.
    - Confirm no horizontal scroll on the page.

**Must hold:** no horizontal scroll at 320 px, no clipping at any breakpoint, badge always top-right of the flex row, facets always vertically stacked with each item on its own visual line (wrap-safe within each line).

A wrapped badge, a clipped facet, or horizontal scroll at 320 px is **Severity Medium**.

### S8 — Registry-length-parity re-verification (C12) — **PD-855 §F §8 regression guard**

On one P0 desktop (Chrome, ideally):

1. Open `/family-vault` first (establish baseline page paint).
2. Open DevTools → Network, set throttling to `Slow 3G`.
3. Navigate to `/family-vault/sophia` via URL bar.
4. During the suspense window, count the dashed-border placeholder cards rendered in the section-stack area of the page. Expected: **6**.
5. After resolution, count the rendered `<Card>` elements in the section-stack area. Expected: **6**.
6. Open React DevTools → Components → find the `page.tsx` server component (or the Profile Detail page frame) → inspect the value passed to `<ProfileDetailShell>`'s `sections` prop. The mapper produces 6 `<section>` wrappers.
7. Evaluate `PROFILE_SECTIONS` in the runtime context by importing it into a scratch page or by inspection. `PROFILE_SECTIONS.length === 6` must hold.
8. Undo the network throttle.

**Must hold:**
- Skeleton count during suspense = 6.
- Rendered section count after resolution = 6.
- `PROFILE_SECTIONS.length === 6`.

Count of 5 (bump reverted), count of 7 (off-by-one), or mismatch between suspense skeleton count and rendered count is **Severity High**.

### S9 — Heading hierarchy + landmark inventory + screen-reader announcement (C10, C17) — **a11y structure + announcement test of record**

On every AT row of the matrix (NVDA + VoiceOver macOS + VoiceOver iOS + TalkBack), on shape **B**:

1. **Heading-hierarchy leg:** open the AT's headings-list / rotor → Headings mode. Count the `<h2>` elements on the page.
    - NVDA: `NVDA + F7` → filter `Headings` → count. Expected: **7** (6 section + 1 hero).
    - VoiceOver macOS / iOS: rotor → Headings → count.
    - TalkBack: reading controls → Headings → swipe through.
2. **Landmark-inventory leg:** open the AT's landmarks list.
    - Expected: **9** (inherited from PD-888's 8 + new `region: Profile notes`).
3. **Announcement leg:** navigate the AT from the `Profile notes` heading through the section. Use the expected-announcement matrix in §3.5 as the reference.
4. Record which announcements match, partial-match, or diverge from the matrix.

**Must hold:**
- Exactly 7 `<h2>` on the page.
- Exactly 9 landmarks.
- The section body contains **zero** `<h2>` / `<h3>` / `<h4>` elements (confirm via DevTools Elements panel in parallel).
- The AT announces the `<h2>` once, the description once, the intro once, the badge once, the `<ul>` list semantic, then each of the four facets in order. No skipped content, no duplicated announcements.
- TalkBack swipe-right from the last `<li>` lands on `Shared access` `<h2>`, **not** looping back inside the Profile Notes card.

A 6 or 8 heading count, a 8 or 10 landmark count, a skipped or duplicated announcement, a rogue `<h3>` inside the card, or a TalkBack loop is **Severity High**.

### S10 — Banned-string sweep (C16) — **microcopy safety net + hardened tone-gate test**

On one P0 desktop (Chrome, ideally), on shape **B**:

1. Run the banned-string sweep probe from §3.4 (third snippet).
2. Manually inspect the rendered card for any of:
    - Exclamation marks anywhere in the card text.
    - Emoji anywhere in the card text.
    - `your` / `Your` as a standalone word (body copy; PD-890 §4 hardened ban).
    - `placeholder` (lowercase, outside the badge) as a body word (PD-890 §4 hardened ban; the badge is exempt).
    - Imperative verbs at sentence start (`Add`, `Edit`, `Manage`, `Remove`, `Delete`, `Save`, `Update`, `Share`, `Start`) — the descriptive voice excludes CTAs.
    - ASCII `--` anywhere (em-dashes must be U+2014).
    - ASCII `'` inside body text (apostrophes must be U+2019).

**Must hold:** the probe logs `\u2713 Profile notes banned-string sweep passed` with zero assertion failures. Manual inspection finds no banned tokens.

Any banned token is **Severity High** — copy drift from PD-890 Appendix A.

### S11 — Server-component rendering + no client-bundle contribution (C14) — **SSR-only gate**

On one P0 desktop (Chrome, ideally):

1. Open `/family-vault/sophia` and wait for the page to load fully.
2. Right-click → View Source. `Ctrl+F` for `Notes live here`. The intro string should appear in the initial HTML payload verbatim.
3. `Ctrl+F` for `Family notes, reminders, and instructions`. The first facet string should appear.
4. `Ctrl+F` for `Placeholder` within the `section-profile-notes` subtree. The badge source string should appear.
5. Open DevTools → Network, reload. Filter by `JS`. Sort by name. Search for `profile-notes` in the file paths.
6. Expected: **no** JS chunk is named after the section (no `profile-notes-section-*.js`, no `profile-notes-copy-*.js`, no dedicated chunk at all). The module lives server-side.
7. Compare against a sibling client-component section (e.g. `health-basics-section-*.js` should appear in the chunks). Confirm the divergence: Health Basics has a client chunk; Profile Notes does not.

**Must hold:** Profile Notes strings are in the SSR HTML. No client JS chunk for the Profile Notes section.

A missing string in SSR is **Severity High** (hydration or rendering path broken). A client chunk appearing is **Severity Medium** (silent `"use client"` regression; investigate).

---

## 5. Findings spreadsheet columns

Per PD-888 inheritance. One row per finding. Columns:

| Column | Description |
|---|---|
| `id` | QA finding id. Prefix `PD-891-F` + monotonic counter (e.g. `PD-891-F001`). |
| `severity` | `High` / `Medium` / `Low` per §5 severity bands. |
| `device` | Device class + OS (e.g. `iPhone 14 Pro / iOS 17.4`). |
| `browser` | Browser + version (e.g. `Safari 17.4`). |
| `screen_reader` | If applicable (`NVDA 2024.1` / `VoiceOver iOS 17.4` / `TalkBack` / `n/a`). |
| `shape` | Shape letter from §3.3 (e.g. `B`) + URL for deeplinking. |
| `scenario` | Scenario id from §4 (e.g. `S2` / `S9 part 2`). |
| `ac` | UX contract ids from §1 (e.g. `C4, C16`). |
| `title` | 6–10 word summary (e.g. `Facet 3 renders ASCII apostrophe instead of curly`). |
| `steps` | Numbered reproduction steps from a fresh page load. |
| `expected` | Link to the UX contract / Appendix A row / scenario must-hold. |
| `actual` | What the tester observed. |
| `evidence` | Screenshot / screen recording / console log. |
| `notes` | Anything else (e.g. only reproduces on Safari, happens on reload only, etc.). |

### Severity bands (inherits PD-888)

- **High** — ship-blocking. Section renders wrong content, wrong copy (cross-reference Appendix A), a11y structure regression (missing landmark, wrong heading count, list semantics lost, rogue heading inside card), interactive element found inside the card (source or DOM), fixture-neutrality broken, registry-length-parity invariant violated, banned string found, SSR payload missing.
- **Medium** — degrades UX but doesn't block. Card chrome divergence, badge wrapped to its own line at 320 px, font-fallback em-dash glyph renders as thin hyphen, a silent `"use client"` regression surfaces as an unexpected client JS chunk.
- **Low** — polish. Em-dash renders as `.notdef` square on a stripped-down enterprise Windows build, curly-apostrophe glyph mismatch on an ancient OS variant, VoiceOver list-phrasing differs across AT versions.

---

## 6. Acceptance gate

PD-891 passes when, across every P0 device × shape cell:

- **S1** (section rendering + composition) — green.
- **S2** (fixture-neutrality sweep across all 8 shapes) — green for every cell.
- **S3** (zero-interactive-surface — keyboard + touch + source audit) — green.
- **S4** (microcopy parity sweep against PD-890 Appendix A) — green.
- **S5** (card-uniformity visual sweep) — green.
- **S6** (synthesised profile parity) — green on at least one P0 device.
- **S7** (portrait + landscape + 320 px layout) — green on every mobile / tablet P0 cell.
- **S8** (registry-length-parity re-verification) — skeleton count = 6, `PROFILE_SECTIONS.length === 6`.
- **S9** (heading hierarchy + landmark inventory + screen-reader announcement) — 7 headings, 9 landmarks, green on at least one AT per platform class.
- **S10** (banned-string sweep + hardened tone gates) — zero banned tokens found.
- **S11** (server-component rendering + no client-bundle contribution) — strings in SSR payload, no Profile Notes JS chunk.

Severity-High findings are ship-blocking and must be triaged + fixed or waived before PD-891 transitions to Done. Severity-Medium findings can ship with a follow-up ticket per the moderator's call. Severity-Low findings log directly to the Design-feedback tab without blocking the transition.

---

## Appendix A — Microcopy parity table

Every string below is sourced verbatim from `PROFILE_NOTES_COPY` in `src/components/profile-detail/profile-notes-copy.ts`, which is in turn sourced verbatim from PD-890 Appendix A. Any divergence between the rendered DOM and this table is a Severity-High finding under S4.

| Location | Expected string |
|---|---|
| Page-owned `<h2>` | `Profile notes` |
| Page-owned `<p>` description | `Family notes, reminders, and care observations \u2014 a place for the details that matter.` |
| Intro `<p>` (card body) | `Notes live here \u2014 a lightweight place for the detail that does not belong in a clinical field but still matters at a glance.` |
| Facet 1 `<li>` | `Family notes, reminders, and instructions` |
| Facet 2 `<li>` | `Caregiver observations and updates` |
| Facet 3 `<li>` | `Details that don\u2019t fit in a clinical field` |
| Facet 4 `<li>` | `Context that matters between appointments` |
| `Placeholder` badge `<span>` | Source `textContent`: `Placeholder` (capital P, rest lowercase). CSS `text-transform: uppercase`. |

**Glyph requirements:**

- Em-dashes (count 2 per section — intro + page-owned description): U+2014. ASCII `--` banned.
- Curly apostrophe (count 1 per section — facet 3): U+2019. ASCII `'` banned.

**Banned in this section (inherited + hardened):**

- From PD-888 inheritance: `Coming soon`, `Coming in v2`, `Future release`, `TBD`, `N/A`, `Empty`, `None`, `No data`, `Not provided`, `Missing`, `Unknown`, `Optional`, `Click here`, `Tap here`, `Loading...`, `Loading`, imperative verbs (`Add`, `Edit`, `Manage`, `Remove`, `Delete`, `Save`, `Update`, `Share`, `Start`, `Create`, `Submit`), `!`, emoji, ASCII `--`, ASCII `'` in body prose.
- Hardened by PD-890 §4: `your` / `Your` (any case as a standalone word), `placeholder` (lowercase, as a body word — the `Placeholder` badge is exempt).

---

## Appendix B — Per-fixture matrix (fixture-neutrality reference for S2)

Every row renders an identical Profile Notes card body. The `Expected card body` column is the **same** for all 8 rows — this table exists to affirm the invariant, not to enumerate differences.

| Shape | URL | Fixture first name | Expected card body |
|---|---|---|---|
| A | `/family-vault/self` | You | intro + 4 facets + `Placeholder` badge (all from Appendix A) |
| B | `/family-vault/sophia` | Sophia | same as A |
| C | `/family-vault/james` | James (nickname Khan) | same as A |
| D | `/family-vault/margaret` | Margaret | same as A |
| E | `/family-vault/uncle-robert` | Robert | same as A |
| F | `/family-vault/son-ethan` | Ethan | same as A |
| G | `/family-vault/baby-liam` | Liam | same as A |
| H | `/family-vault/random-xyz-99` | Newly created | same as A |

**Divergence signals:** if any fixture's card body differs from A's in any way (extra word, missing facet, different badge text, extra interactive affordance, different layout), the regime was not built to spec — Severity High. The only differences that are **expected** across fixtures are upstream of the card (the hero, the summary cards, the Personal Information section, the Health Basics section) — all out of scope for this ticket.

---

## Appendix C — Change log

| Date | Ticket | Change |
|---|---|---|
| 2026-04-21 | PD-891 | Plan authored. 11 scenarios (S1–S11), 17 contract items (C1–C17), 3 appendices. Ready for physical execution. |
