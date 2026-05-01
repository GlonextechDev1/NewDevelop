# PD-903 — Tab Shell Panels Cross-Device Test Plan

> **Parent story:** [PD-900 — Task 9.8 Build Tab Shell Panels](https://glonextech.atlassian.net/browse/PD-900) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-903 — Test Tab Shell Panels Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-903)
> **Sibling subtasks under PD-900:** [PD-902 — Microcopy & Guidance (build absorbed)](https://glonextech.atlassian.net/browse/PD-902) (Done) · [PD-901 — Implementation doc](https://glonextech.atlassian.net/browse/PD-901) (Done).
>
> **Scope:** Cross-device and cross-browser QA for the three Regime-C shell panels PD-902 shipped and PD-901 documented:
>
> - `MedicalRecordsSection.tsx` (registry priority 20 / icon `FileText`)
> - `HealthTimelineSection.tsx` (registry priority 30 / icon `Activity`)
> - `SharedAccessSection.tsx` (registry priority 40 / icon `Users`)
>
> **Sibling QA plans:**
>
> - **[`docs/qa/pd-891-profile-notes-section-cross-device-test.md`](./pd-891-profile-notes-section-cross-device-test.md)** — PD-903's closest sibling. PD-891 tested the first Regime-C-at-section-scale panel (Profile notes). PD-903 extends that plan to three additional panels. The device/browser/AT matrix and the fixture grid are reused verbatim; the contract items are triplicated with per-panel parameters.
> - [`docs/qa/pd-897-tab-navigation-cross-device-test.md`](./pd-897-tab-navigation-cross-device-test.md) — tests the `ProfileSectionNav` tab navigation. PD-903 intersects with PD-897 on the registry-length-parity invariant (N = 6) and the scrollspy interoperability across all six sections. PD-897 owns the scrollspy mechanics; PD-903 owns the "does the scrollspy still reach the three new PD-902 panels" regression check.
>
> **Authoring-time references:**
>
> - [`docs/usability/pd-902-tab-shell-panels-copy.md`](../usability/pd-902-tab-shell-panels-copy.md) — microcopy & interaction spec. Every contract item C1–Cn traces back to a PD-902 §7 gate point.
> - [`docs/architecture/pd-901-tab-shell-panels-implementation.md`](../architecture/pd-901-tab-shell-panels-implementation.md) — implementation reference. The V1–V15 verified-contract invariants are re-exercised here as regression gates.

---

## Preamble — Load-bearing differences from PD-891

This plan is **not** a copy-paste of PD-891 with `ProfileNotes` find-and-replaced to `MedicalRecords`. Seven decisions diverge materially; authors reviewing PD-903 against PD-891 should read this preamble before scanning the scenario list.

### L1 — Three panels in one plan, not one

PD-891 covered a single section. PD-903 covers three. Contract items are **triplicated** (one per panel) where the panel is the unit of variation; **shared** where the invariant is cross-panel. The triplicated set uses the suffix convention `-MR` / `-HT` / `-SA` (Medical Records / Health Timeline / Shared Access) to disambiguate per-panel assertions from cross-panel ones.

### L2 — `SectionStub` retirement regression gate is novel

Before PD-902, three registry entries rendered `SectionStub` in production. After PD-902, zero do. PD-903 explicitly tests that `"Section not yet implemented."` does **not** appear anywhere in the rendered DOM for any of the 8 fixture shapes — a novel regression gate that had no precedent to inherit.

### L3 — Badge-count tests must now expect 4, not 1

PD-891 verified **one** `Placeholder` badge (Profile notes only). PD-903 verifies **four** `Placeholder` badges (the three PD-902 panels + the PD-890 Profile notes panel). A future ticket adding a fifth Regime-C panel must amend the badge-count expectation before PD-903 re-runs.

### L4 — Cross-panel invariants sit alongside per-panel contract items

PD-891 had one-scale contract items. PD-903 has two scales:
- **Per-panel** contract items (17 × 3 = 51), suffixed `-MR` / `-HT` / `-SA`.
- **Cross-panel** contract items (CP1–CP8), not suffixed, verifying registry-level invariants.

The scenario list is organised so that per-panel scenarios fire all three assertions in a single sweep, and cross-panel scenarios fire once.

### L5 — Scrollspy interoperability with three new panels is a dedicated scenario

PD-897 tested scrollspy across the six sections that existed at that time (three stub, three bespoke). PD-903 re-tests that scrollspy correctly recognises the new DOM roots of the three PD-902 panels — the root `<section id="section-<id>">` wrapper is unchanged, but a regression in `IntersectionObserver` registration (e.g., a panel's Card escaping its `<section>` wrapper due to a future refactor) would manifest here first. Scenario S11 is new to PD-903 and has no PD-891 antecedent.

### L6 — Per-panel hardened-ban sweeps are distinct

PD-891 ran a single banned-string sweep against one panel's DOM. PD-903 runs three banned-string sweeps — one per panel — each with its own PD-902 §4.2 per-panel guard (`patient`, `upload`, `your records` for Medical records; `history` as synonym, clinical-register words, `your timeline` for Health timeline; `loved ones`, `permission` as synonym, bare `admin`/`owner`, `your family` for Shared access). A pure Profile-notes-style sweep would miss all three drift vectors.

### L7 — QA sign-off requires **three** distinct panel screenshots per fixture, not one

PD-891 captured one panel screenshot per fixture across 8 fixtures = 8 screenshots per device/browser cell. PD-903 captures **three** panel screenshots per fixture across 8 fixtures = **24 screenshots per device/browser cell**. With 6 P0 cells, the screenshot corpus is 144 images (vs PD-891's 48). QA execution budget is sized accordingly.

---

## 1. Contract items

### 1.1 Per-panel contract items (C1–C17 × three panels)

The 17 acceptance gate points from PD-902 §7 are re-exercised per panel. Each item carries a `-MR` / `-HT` / `-SA` suffix indicating the target panel.

For each of the three panels (Medical records / Health timeline / Shared access):

| ID | Assertion | Source check | Severity on fail |
|---|---|---|---|
| C1 | `<PANEL>Section.tsx` exists and default-exports a server component. | Source read. | Blocker |
| C2 | Signature is `function <PANEL>Section({ profile }: { profile: DetailProfile })`. | Source read (`_props` prefix acceptable). | Blocker |
| C3 | Returns one `<Card>` containing one `<CardContent>` with `className="flex flex-col gap-sm"`. | DevTools DOM inspect. | Blocker |
| C4 | `<CardContent>` contains exactly two direct children. | DevTools DOM inspect. | High |
| C5 | First child is a flex `<div>` holding one `<p>` (intro) + one `<span>` (badge). | DevTools DOM inspect. | High |
| C6 | Second child is a `<ul>` with exactly four `<li>` children in registry-spec order. | DevTools DOM inspect. | Blocker |
| C7 | Intro `<p>` text matches PD-902 §2.X `intro` string verbatim (including U+2014). | DOM string match. | Blocker |
| C8 | Four `<li>` text contents match PD-902 §2.X `facets` tuple verbatim, in order, with no terminal punctuation. | DOM string match. | Blocker |
| C9 | Badge `<span>` text content is `Placeholder` (capital P, rest lowercase at source). | DOM string match. | High |
| C10 | Badge `<span>` styles produce an uppercase-rendered pill: `uppercase`, `rounded-sm`, `bg-border/60`, `px-xs py-0`, `text-[10px]`, `font-semibold`, `tracking-wider`, `text-muted-foreground`. | DevTools computed-style inspect. | Medium |
| C11 | Card contains zero interactive elements (`<button>`, `<a>`, `role="button"`, `tabIndex`, `onClick`, `role="status"`, `contenteditable`, `<input>`, `<textarea>`, `<select>`, `<form>`). | DevTools DOM inspect. | Blocker |
| C12 | Card contains zero `<h2>` / `<h3>` / `<h4>` elements (the page-owned `<h2>` is a sibling of the Card, not a descendant). | DevTools DOM inspect. | High |
| C13 | Component is a server component (no `"use client"` directive in source; panel not serialised as `$L<id>` in React Flight payload). | Source read + view-source inspect. | Medium |
| C14 | Copy module `<panel>-copy.ts` exists and exports the `<PANEL>_COPY` constant + `<PANEL>Copy` type. | Source read. | Blocker |
| C15 | Barrel `index.ts` re-exports the default component, the copy constant, and the copy type. | Source read. | High |
| C16 | Registry `section-registry.ts` `Component:` field for the matching entry points to the new component, not `SectionStub`. | Source read. | Blocker |
| C17 | Banned-string sweep passes: none of PD-902 §4.1 shared bans or §4.2 per-panel hardened bans appear in the panel's rendered DOM. | DevTools text-search. | Blocker |

**Total per-panel contract items: 17 × 3 = 51.**

### 1.2 Cross-panel contract items (CP1–CP8)

Invariants that assert across all three panels and the registry as a whole. Asserted once per fixture (not per panel).

| ID | Assertion | Source check | Severity on fail |
|---|---|---|---|
| CP1 | `PROFILE_SECTIONS.length === 6` after PD-902. | `section-registry.ts` source read. | Blocker |
| CP2 | No registry entry routes through `SectionStub` after PD-902. | `section-registry.ts` source read. | Blocker |
| CP3 | `SectionStub.tsx` remains in the repo and barrel-re-exported (rollback safety). | Source read. | High |
| CP4 | 4-term registry-length-parity invariant holds at N = 6 (`PROFILE_SECTIONS.length === loadingSkeletons === navItems === SECTION_NAV_ACTION_IDS.length`). | Mixed. | Blocker |
| CP5 | `ProfileSectionNav` lists all six sections in the correct order; active-indicator scrollspy flips correctly as the user scrolls through each of the three new panels (PD-897 S5 contract re-verified). | Browser interactive. | High |
| CP6 | The page renders with no hydration warnings (React DevTools + browser console). | Browser console inspect. | High |
| CP7 | Zero new client-bundle chunks ship for the three new panels (they are server components). | Network panel inspect. | Medium |
| CP8 | `"Section not yet implemented."` (SectionStub sentinel) does not appear anywhere in the rendered DOM for any fixture. | DevTools text-search. | Blocker |

**Total cross-panel contract items: 8.**

**Grand total contract items: 51 + 8 = 59.**

---

## 2. Device / browser / AT matrix

Reused verbatim from PD-891 §2 and PD-897 §2 for matrix-parity across Day-9-Part-1 QA plans. Six P0 cells; three P1 cells; the remainder deferred.

### 2.1 P0 cells (blocking for PD-903 sign-off)

| # | Platform | Device profile | Browser | Assistive tech |
|---|---|---|---|---|
| P0-1 | macOS 14 | MacBook Pro 14" (1512×982 logical) | Chrome 132 | VoiceOver (native) |
| P0-2 | macOS 14 | MacBook Pro 14" (1512×982 logical) | Safari 17 | VoiceOver (native) |
| P0-3 | Windows 11 | Desktop 1920×1080 | Chrome 132 | NVDA 2024.3 |
| P0-4 | Windows 11 | Desktop 1920×1080 | Edge 132 | Narrator |
| P0-5 | iOS 17 | iPhone 14 (390×844 logical) | Mobile Safari | VoiceOver (native) |
| P0-6 | Android 14 | Pixel 8 (412×915 logical) | Chrome 132 | TalkBack |

### 2.2 P1 cells (non-blocking; schedule best-effort)

| # | Platform | Device profile | Browser | Assistive tech |
|---|---|---|---|---|
| P1-1 | macOS 14 | MacBook Pro 14" (1512×982 logical) | Firefox 132 | VoiceOver (native) |
| P1-2 | Windows 11 | Desktop 1920×1080 | Firefox 132 | NVDA 2024.3 |
| P1-3 | iPad OS 17 | iPad Pro 11" (1194×834 logical) | Mobile Safari | VoiceOver |

### 2.3 Deferred (not in PD-903 sign-off)

Samsung Internet, UC Browser, Opera, older iOS/Android versions, Windows 10. These are handled by the Day-11 device-lab sweep and are out of scope for Part 1 Day-9 stories.

---

## 3. Platform-specific risks

Called out pre-test so findings triage is faster on the day.

### 3.1 Safari — CSS `flex items-start justify-between`

PD-902 uses `flex items-start justify-between gap-sm` on the intro row. Safari < 16.4 has known interaction bugs between `items-start` and flex wrap; the min-supported Safari 17 should be unaffected, but if the badge drops below the intro on narrow viewports (< 360px) on Mobile Safari, this is the culprit. Manual wrap check required on P0-5.

### 3.2 NVDA — Reading the uppercase-chrome badge

The `Placeholder` badge is rendered uppercase via CSS `text-transform: uppercase`. NVDA 2024.3 sometimes announces uppercase CSS-chrome text letter-by-letter ("P-L-A-C-E-H-O-L-D-E-R") depending on the verbosity level. Expected: at default verbosity, NVDA announces the word-form "placeholder". Any letter-by-letter announcement on P0-3 is Severity Medium (not Blocker) because it matches the PD-891 finding for the Profile notes badge.

### 3.3 TalkBack — `<ul>` navigation

TalkBack on Android does not always announce `<li>` boundaries when swiping through a section. Expected: each facet item is a distinct stop. Any merge of two facets into a single TalkBack stop on P0-6 is Severity High.

### 3.4 iOS Safari — `scroll-mt-2xl` jump after deep-link

The page-owned `<section id="section-<id>">` wrappers carry `scroll-mt-2xl`. iOS Safari's hash-navigation routinely lands 2–4 px below the intended scroll offset when the page has streaming content. Expected within-tolerance: the intro paragraph fully visible with the page-owned `<h2>` slightly above the fold. Any landing that places the intro below the fold or fully above the `<h2>` is Severity Medium.

### 3.5 Windows Narrator — `<section role="region">` landmark

PD-897 verified the `<section>` landmarks were announced by Narrator. PD-902 does not change the landmark structure; Narrator should continue to announce "Medical records, region" / "Health timeline, region" / "Shared access, region". Any announcement that drops the region role is Severity Blocker and indicates a regression outside PD-902's scope.

---

## 4. Pre-test setup

### 4.1 Probe setup

Run `npm run dev`; open `http://localhost:3000/family-vault/self` in each P0 cell's browser. Open DevTools (or the platform equivalent); load the three probes below into the Console.

### 4.2 Probe A — per-panel acceptance gate

Paste into Console on any fixture URL. Produces a 3-row summary of the per-panel gate.

```js
(() => {
  const panels = ["medical-records", "health-timeline", "shared-access"];
  const rows = panels.map((id) => {
    const section = document.getElementById(`section-${id}`);
    if (!section) return { id, exists: false };
    const card = section.querySelector('[class*="rounded-card"]') ?? section.querySelector(':scope > :not(h2):not(p)');
    const badges = Array.from(section.querySelectorAll('span'));
    const placeholderBadge = badges.find((b) => b.textContent?.trim() === 'Placeholder');
    const items = section.querySelectorAll('li');
    const interactive = section.querySelectorAll('button, a, [role="button"], input, textarea, select, form, [tabindex]');
    const subHeadings = section.querySelectorAll('h3, h4');
    const ps = section.querySelectorAll('p');
    return {
      id,
      exists: true,
      placeholderBadge: !!placeholderBadge,
      placeholderUppercase: placeholderBadge ? getComputedStyle(placeholderBadge).textTransform === 'uppercase' : null,
      facetCount: items.length,
      interactiveDescendants: interactive.length,
      subHeadings: subHeadings.length,
      introParagraphs: ps.length,
    };
  });
  console.table(rows);
})();
```

Expected row (each panel):

| id | exists | placeholderBadge | placeholderUppercase | facetCount | interactiveDescendants | subHeadings | introParagraphs |
|---|---|---|---|---|---|---|---|
| medical-records | true | true | true | 4 | 0 | 0 | ≥ 1 (page-owned description `<p>` + intro `<p>`) |
| health-timeline | true | true | true | 4 | 0 | 0 | ≥ 1 |
| shared-access | true | true | true | 4 | 0 | 0 | ≥ 1 |

### 4.3 Probe B — banned-string sweep

Paste into Console; logs any offending token per panel.

```js
(() => {
  const shared = ["!", "--", "Coming soon", "Coming in v2", "TBD", "N/A", "No data", "Not provided", "Missing", "Unknown", "Optional", "loved ones", "dear ones"];
  const perPanel = {
    "medical-records": ["patient", "upload", "import", "download", "your records"],
    "health-timeline": ["history", "diagnosis", "prognosis", "aetiology", "pathology", "your timeline"],
    "shared-access": ["permission", "your family", "admin"],
  };
  const wordBans = ["your"];
  const results = {};
  Object.keys(perPanel).forEach((id) => {
    const section = document.getElementById(`section-${id}`);
    const text = section?.textContent ?? "";
    const introAndFacets = Array.from(section?.querySelectorAll("p, li") ?? []).map((n) => n.textContent).join(" ");
    const bans = [...shared, ...perPanel[id]];
    const hits = bans.filter((w) => introAndFacets.toLowerCase().includes(w.toLowerCase()));
    const wordHits = wordBans.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(introAndFacets));
    results[id] = { hits, wordHits };
  });
  console.table(results);
})();
```

Expected: `hits: []` and `wordHits: []` for all three panels. (Note: the page-owned description above each panel is excluded from the sweep because it's scoped to the `<section>` wrapper but not a panel-body element; however, `section.textContent` does include it. The probe scopes to `<p>` and `<li>` inside the section, which includes both the description and the intro — acceptable because the descriptions are PD-865 v1-seed strings that were audited there.)

### 4.4 Probe C — SectionStub-sentinel regression

Paste into Console:

```js
(() => {
  const sentinel = "Section not yet implemented.";
  const hit = document.body.textContent?.includes(sentinel);
  console.log(`SectionStub sentinel in DOM: ${hit ? "YES — REGRESSION" : "no (expected)"}`);
})();
```

Expected: `SectionStub sentinel in DOM: no (expected)`. Any `YES` is Severity Blocker.

---

## 5. Scenarios

### S1 — Happy path desktop (P0-1, P0-3): three panels render verbatim for `/family-vault/self`

**Pre:** Dev server running, `/family-vault/self` loaded, Probe A/B/C pasted.

**Steps:**
1. Scroll to `#section-medical-records`; run Probe A.
2. Scroll to `#section-health-timeline`; run Probe A.
3. Scroll to `#section-shared-access`; run Probe A.
4. Run Probe B.
5. Run Probe C.

**Expected:** Probe A produces the expected 3-row table. Probe B produces empty-hits rows for all three. Probe C reports `no (expected)`. Each panel's intro `<p>` matches PD-902 §2.X verbatim (eyeball check for the em-dash).

**Asserts:** C1–C17 for all three panels; CP1, CP2, CP5, CP8.

### S2 — Mobile portrait (P0-5, P0-6): panels stack below hero, badge stays inline

**Pre:** Mobile Safari / Chrome, portrait orientation, `/family-vault/self`.

**Steps:**
1. Scroll through all three panels.
2. Verify the `Placeholder` badge stays on the same row as the intro paragraph on each panel.
3. Verify each panel's `<ul>` renders four `<li>` bullets with no horizontal scroll.

**Expected:** Panels stack vertically; badges inline with intro; no horizontal scroll on any viewport width ≥ 320 px. Any badge drop to a new row below the intro on 320–412 px widths is Severity Medium (the `gap-sm justify-between` flex row is expected to keep them paired because intro copy wraps first).

**Asserts:** C3, C5, C10 for all three panels.

### S3 — Fixture uniformity (one cell per P0): all 8 shapes render identically

**Pre:** One P0 cell; pre-open 8 tabs with the fixture URLs from PD-891 §3.3.

**Steps:**
1. Visit each of the 8 fixture URLs in sequence.
2. Run Probe A on each.
3. Screenshot each panel on each fixture (3 panels × 8 fixtures = 24 screenshots).

**Expected:** Probe A produces the same row per panel regardless of fixture. The 8 screenshots per panel are pixel-identical (modulo anti-aliasing noise).

**Asserts:** C7, C8 (copy is fixture-invariant) for all three panels; the Regime-C section-scale stance from PD-902 §3.

### S4 — Scrollspy flips through each of the three new panels (P0-1, P0-3)

**Pre:** `/family-vault/self` loaded.

**Steps:**
1. Scroll from top to bottom of the page.
2. Watch the active indicator in `ProfileSectionNav`.
3. Verify the indicator flips to `medical-records` when that panel enters the `-30%/-70%` band, then to `health-timeline`, then to `shared-access` (and to intermediate `health-basics` / `profile-notes` as expected).

**Expected:** Each of the six sections receives an active-indicator flip during the scroll. No missed sections; no flicker through intermediate sections.

**Asserts:** CP5 (scrollspy interop). Cross-references PD-897 S5.

### S5 — Deep-link to each of the three new panels (P0-1, P0-2, P0-3)

**Pre:** Dev server running.

**Steps:**
1. Hard-reload `http://localhost:3000/family-vault/self#section-medical-records`. Verify the Medical records `<h2>` lands with a ~2xl scroll margin above it (the page-owned heading visible, intro below).
2. Repeat for `#section-health-timeline`.
3. Repeat for `#section-shared-access`.

**Expected:** Each hard-reload lands on the correct panel with the `<h2>` fully visible. iOS Safari may land 2–4 px off — within tolerance per §3.4.

**Asserts:** CP5; integrates with PD-897's deep-link contract.

### S6 — Reduced motion (P0-1 + `prefers-reduced-motion: reduce`)

**Pre:** Enable reduced motion in macOS System Settings → Accessibility → Display → Reduce Motion.

**Steps:**
1. Navigate between panels via `ProfileSectionNav`.
2. Observe the scroll behaviour.

**Expected:** Scroll is instant (not smooth). Panels render identically to non-reduced-motion — there are no entrance animations to suppress because the panels are static.

**Asserts:** PD-897 reduced-motion contract re-verified; no PD-903-specific failures expected.

### S7 — VoiceOver (P0-1, P0-2, P0-5): read each panel end-to-end

**Pre:** VoiceOver enabled.

**Steps:**
1. VO+U to open the rotor; navigate to Landmarks.
2. Select `Medical records, region` — VoiceOver reads the section heading, description, intro, badge, and four facets in order.
3. Repeat for `Health timeline, region` and `Shared access, region`.

**Expected:** The badge is announced as `placeholder` (case-flat) either as part of the intro flow or as a distinct item depending on VO settings. The four facets are announced in order without merging.

**Asserts:** CP5; implicit accessibility of C10 (uppercase chrome does not prevent announcement).

### S8 — NVDA (P0-3): browse-mode Tab traversal skips panel bodies

**Pre:** NVDA 2024.3 running in browse mode.

**Steps:**
1. Tab from the `ProfileSectionNav` active link.
2. Observe Tab stops as NVDA moves through the page.

**Expected:** Tab traversal flows from the last `ProfileSectionNav` link to the next interactive surface on the page (breadcrumb, footer, or the page's next focusable element) **without stopping inside any of the three panel bodies**. The three panels are landmark-navigable (D key) but not Tab-navigable (no focusable descendants).

**Asserts:** C11 for all three panels.

### S9 — TalkBack (P0-6): swipe through facet list on Medical records

**Pre:** TalkBack enabled on Pixel 8.

**Steps:**
1. Swipe to `Medical records, region`.
2. Swipe to the intro paragraph.
3. Swipe to the `Placeholder` badge.
4. Swipe through each of the four `<li>` facets.

**Expected:** Each facet is a distinct swipe stop. Any merged facets are Severity High per §3.3.

**Asserts:** C6, C8 for Medical records (representative; repeat spot-check for the other two panels but do not block sign-off on the full 3-panel sweep here).

### S10 — Banned-string regression (P0-1): run Probe B after any late copy edit

**Pre:** Any copy change proposed during QA cycle.

**Steps:**
1. Re-run Probe B against all three panels.

**Expected:** Empty hits arrays. Any hit is a Blocker.

**Asserts:** C17 for all three panels.

### S11 — `SectionStub` sentinel regression (P0-1): cross-fixture sweep

**Pre:** 8 fixture URLs pre-staged.

**Steps:**
1. Visit each fixture.
2. Run Probe C on each.

**Expected:** Every fixture reports `no (expected)`. Any `YES — REGRESSION` indicates a registry revert or a code-path leak.

**Asserts:** CP2, CP8.

### S12 — Client-bundle footprint (P0-3): verify no new chunks

**Pre:** Chrome DevTools Network tab, preserve log, disable cache, hard reload `/family-vault/self`.

**Steps:**
1. Record the list of JavaScript chunks loaded.
2. Compare against the pre-PD-902 baseline (captured under PD-891 S12).

**Expected:** Zero new chunks attributable to PD-902. Specifically, no chunk names containing `MedicalRecords`, `HealthTimeline`, or `SharedAccess` as root identifiers. The three panels are server components; they do not emit client chunks.

**Asserts:** CP7.

### S13 — Em-dash audit (P0-1): verify U+2014 rendering

**Pre:** Any panel intro visible.

**Steps:**
1. Select the em-dash in each panel's intro paragraph.
2. Copy to clipboard.
3. Paste into a Unicode inspector (e.g., DevTools `JSON.stringify`).

**Expected:** Each em-dash is U+2014 (`\u2014`), not ASCII `--` (two U+002D).

**Asserts:** C7 glyph-level gate for all three panels.

### S14 — Registry-length-parity invariant re-audit (P0-3): N = 6 at four terms

**Pre:** Source tree access.

**Steps:**
1. Count `priority:` occurrences in `section-registry.ts` → expect 6.
2. Count `SkeletonCard` elements in `loading.tsx` → expect 6.
3. Count nav items in `ProfileSectionNav` via DevTools: `document.querySelectorAll('[aria-label="Profile sections"] li').length` → expect 6.
4. Inspect `SECTION_NAV_ACTION_IDS` in `hero-telemetry.ts` → expect 6 entries.

**Expected:** All four terms equal 6. Any divergence is Severity Blocker.

**Asserts:** CP1, CP4; cross-reference PD-897 S16.

### S15 — Hydration-warning regression (P0-1, P0-2, P0-3, P0-4)

**Pre:** Browser Console visible.

**Steps:**
1. Hard-reload `/family-vault/self`.
2. Scroll through all six sections.
3. Watch the Console for hydration warnings.

**Expected:** Zero hydration warnings. Any `Hydration failed` / `Text content did not match` / `Expected server HTML` warning is Severity High.

**Asserts:** CP6.

### S16 — SectionStub still compilable (dev-only)

**Pre:** Source tree access.

**Steps:**
1. Confirm `src/components/profile-detail/SectionStub.tsx` exists.
2. Confirm `src/components/profile-detail/index.ts` re-exports `SectionStub`.
3. (Optional) Run a spike `import SectionStub from '@/components/profile-detail'` in a throwaway dev route; verify tsc accepts the import.

**Expected:** Rollback path remains viable per PD-902 Appendix C.

**Asserts:** CP3.

---

## 6. Findings template

Log every finding against the schema below. One finding per row in the PD-903 findings sheet.

| Field | Example |
|---|---|
| Finding ID | `PD-903-F01` |
| Discovered under | `S9` (TalkBack facet swipe) |
| P0 cell | `P0-6` (Android 14 / Pixel 8 / Chrome 132 / TalkBack) |
| Contract item | `C6-MR` |
| Panel(s) | Medical records (also verify Health timeline / Shared access) |
| Severity | High |
| Summary | `TalkBack merges facets 2 + 3 into a single swipe stop` |
| Reproducer | `1. Enable TalkBack. 2. Open /family-vault/self. 3. Swipe to Medical records region. 4. Swipe through facets.` |
| Expected | 4 distinct swipe stops. |
| Observed | 3 distinct swipe stops (facets 2 + 3 announced together). |
| Attachments | Screen-recording MP4. |
| Proposed fix | Add `role="list"` to `<ul>` and `role="listitem"` to `<li>` to force TalkBack to boundary-split. |
| Ticket | New sub-task under PD-903 if Blocker/High; otherwise log to Day-9 QA backlog. |

---

## 7. Sign-off criteria

PD-903 may transition to Done when **all** of the following hold:

### 7.1 P0 coverage

All 6 P0 cells have completed scenarios S1–S16, with a screenshot corpus captured (3 panels × 8 fixtures × 6 cells = 144 images).

### 7.2 Severity gates

- **Zero Blocker** findings outstanding.
- **Zero High** findings outstanding OR each High finding has an explicit PM-approved waiver ticketed against a follow-up subtask.
- Medium / Low findings may be logged to the Day-9 QA backlog without blocking sign-off.

### 7.3 Contract items

All 59 contract items (51 per-panel + 8 cross-panel) marked Pass / Fail in the findings sheet. Any Fail maps to a Finding ID.

### 7.4 Regression gates

- Scrollspy / deep-link / reduced-motion / keyboard-traversal behaviour from PD-897 re-verified against the three new panels (S4, S5, S6, S8).
- Registry-length-parity invariant (N = 6 at 4 terms) re-verified (S14).
- `SectionStub` sentinel regression gate passes across all 8 fixtures (S11).
- No hydration warnings (S15).
- No new client-bundle chunks (S12).

### 7.5 Sign-off sheet

The findings-sheet maintainer countersigns a PD-903 Jira comment with:
- P0 cells exercised (enumerated).
- Contract items Pass / Fail counts (expected: 59 Pass / 0 Fail at sign-off).
- Open Findings count by severity.
- Link to the screenshot corpus.

---

## 8. Regression gates for future tickets

| Future ticket | Must re-run |
|---|---|
| PD-904 (PART 2 seventh section) | S14 (N = 7); Probe A extended; badge-count expectation bumped to 5. |
| Promoting any of the three PD-902 panels out of Regime C | All per-panel C1–C17 for that panel; S3 fixture uniformity (expected to fail per design — per-fixture variation is the goal); re-audit C11 (new interactive surfaces expected). |
| Any `SectionStub` re-introduction to the registry | CP2 / CP8 invert; re-audit S11 expectations. |
| Any change to `ProfileSectionNav` nav-item rendering | S4, S14; CP5. |
| Any change to `loading.tsx` skeleton count | S14, CP4. |

---

## Change log

| Date | Change | Ticket |
|---|---|---|
| 2026-04-21 | Authored. Cross-device QA plan for the three Regime-C shell panels shipped under PD-902 and documented under PD-901; 59 contract items (51 per-panel + 8 cross-panel); 16 scenarios (S1–S16); 6 P0 cells / 3 P1 cells; 7 load-bearing differences from PD-891 called out in the preamble. | PD-903 |

Future edits should append a row here and cite the ticket that motivated the change.
