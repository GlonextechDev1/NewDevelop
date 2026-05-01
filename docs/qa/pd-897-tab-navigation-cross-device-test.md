# PD-897 — Profile Section Navigation Cross-Device / Cross-Browser QA Plan

> **Parent story:** [PD-894 — Build Profile-Level Tab Navigation](https://glonextech.atlassian.net/browse/PD-894) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-897 — Test Tab Navigation Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-897)
> **Sibling subtasks already shipped under PD-894:** [PD-896 — Write Microcopy and Guidance for Tab Navigation](https://glonextech.atlassian.net/browse/PD-896) (verbatim `TAB_NAVIGATION_COPY` constant + five load-bearing ADRs + 25-point acceptance gate + URL hash scheme + telemetry contract Shape B + tone-gate harden + Appendix E per-fixture uniformity) · [PD-895 — Implement Tab Navigation Component](https://glonextech.atlassian.net/browse/PD-895) (client-component scaffold `ProfileSectionNav.tsx` + `tab-navigation-copy.ts` module + barrel re-exports + page `nav` slot activation) · [PD-899 — Integrate Tab Switching Logic](https://glonextech.atlassian.net/browse/PD-899) (deep-link hash reader + `IntersectionObserver` scrollspy + `replaceState`-on-scroll / `pushState`-on-click + reduced-motion fallback + click-only telemetry + `SECTION_NAV_ACTION_IDS` enum + `ProfileDetailActionId` union widening) · [PD-898 — Document Tab Navigation Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-898) (implementation reference + 6 inline ADRs + 5 extension recipes + 11-seam testing reference + registry-length-parity invariant extended to 4 terms).
>
> **Artefact under test:**
>
> - The navigation surface in `src/components/profile-detail/ProfileSectionNav.tsx` — a **client component** (`"use client"`; see PD-896 §3.1 ADR-1 + PD-898 ADR-1 for the browser-API rationale) that renders `<nav aria-label="Profile sections"><ul role="list"><li><a href="#section-<id>" aria-current?="location" onClick={…}>{Icon} {label}</a></li>×6</ul></nav>`, owns `activeId` `useState`, a `suppressScrollspyUntilRef`, a mount-only deep-link-reader `useEffect`, and a scrollspy `useEffect` that registers an `IntersectionObserver` with `rootMargin: "-30% 0px -70% 0px"`. Composed into the page via `page.tsx` passing `nav={<ProfileSectionNav profile={profile} />}` to `<ProfileDetailShell>`; activates the shell's pre-reserved `nav` slot (PD-864 ADR-2) and engages the responsive grid (`md:grid-cols-[220px_1fr]` / `lg:grid-cols-[260px_1fr]`, sticky-top positioning) that the shell already carries.
> - The microcopy constant in `src/components/profile-detail/tab-navigation-copy.ts` — `TAB_NAVIGATION_COPY` verbatim from PD-896 Appendix A: `landmarkLabel: "Profile sections"` (the `aria-label` applied to both the shell's `<aside>` and the nav's `<nav>` landmarks; see ADR-2 of PD-898) and `ariaCurrent: "location"` (the literal value applied to `aria-current` on the active item). No `interpolate` re-export (no interpolation sites).
> - The telemetry enum in `src/lib/profile-detail/hero-telemetry.ts` — six new ids in `SECTION_NAV_ACTION_IDS` (1:1 with `PROFILE_SECTIONS`: `view-section-personal-information`, `view-section-health-basics`, `view-section-medical-records`, `view-section-health-timeline`, `view-section-profile-notes`, `view-section-shared-access`) + `SectionNavActionId` type alias + widened `ProfileDetailActionId` union. Emission rule: click-only (PD-896 §3.1 ADR-5).
> - The barrel re-exports in `src/components/profile-detail/index.ts` — four new re-exports: `ProfileSectionNav` (default), `ProfileSectionNavProps` (type), `TAB_NAVIGATION_COPY` (value), `TabNavigationCopy` (type).
> - The page activation in `src/app/(protected)/family-vault/[profileId]/page.tsx` — one import line (`ProfileSectionNav` added to the `@/components/profile-detail` destructure) and one prop pass (`nav={<ProfileSectionNav profile={profile} />}` on `<ProfileDetailShell>`).
>
> **Deliberately NOT touched** (per PD-896 §3.1 ADR-2 + Appendix D + PD-898 §1 + ADR-6, re-verified under this plan):
>
> - `src/components/profile-detail/ProfileDetailShell.tsx` — shell is unchanged; the `nav` slot was pre-reserved at PD-865 with the responsive grid CSS baked in.
> - `src/components/profile-detail/section-registry.ts` — unchanged; the navigation is a read-only consumer of `getOrderedProfileSections()`.
> - `src/app/(protected)/family-vault/[profileId]/loading.tsx` — unchanged; no nav placeholder during the suspense window. Section-skeleton count remains 6.
> - `src/lib/profile-detail/types.ts` / `dto/profile.ts` / `mappers/profile.ts` / `_mocks/profile-fixtures.ts` — unchanged; the navigation is fixture-agnostic and reads no new domain fields.
>
> **Design & specs:** [`docs/usability/pd-896-tab-navigation-copy.md`](../usability/pd-896-tab-navigation-copy.md) — §1 surface placement (shell's `nav` slot, sticky desktop rail 220/260 px, horizontal mobile pill row) · §2 item inventory (registry-derived, explicit rejection of PD-894's 7-item "suggested tabs" list) · §3 interaction model (§3.1 five ADRs; §3.2 reduced-motion; §3.3 URL hash scheme + canonical cleaning) · §4 tone and guidance gates (extends PD-855 / PD-870 / PD-883 / PD-887 with three hardened additions: no `your`, no imperative verbs, no `Tab <N>` / `Coming soon`) · §5 ARIA contract (`aria-label="Profile sections"` on both landmarks, `aria-current="location"` on the active item, `aria-hidden="true"` on icons) · §6 telemetry contract (Shape B enum 1:1 with registry; click-only emission) · §8 deep-linking (`#section-<id>`, canonical URL cleaning for first entry) · §9 25-point acceptance gate. Appendix A (verbatim `TAB_NAVIGATION_COPY` constant) is the microcopy parity truth; Appendix B is the telemetry-enum growth rule; Appendix D is the closed-prop-surface rationale; Appendix E ratifies per-fixture uniformity.
>
> **Operational reference:** [`docs/architecture/pd-898-tab-navigation-implementation.md`](../architecture/pd-898-tab-navigation-implementation.md) §1 (file inventory — 5 landed files + 4 deliberately-not-touched layer files), §2 (request lifecycle — client hydration → deep-link reader → scrollspy observer → click / scroll / back-forward / reload-with-hash), §5 (testing-seam reference — 11 seams traced 1:1 to the scenarios below), §7 (six load-bearing ADRs), §8 (verified-contract summary — 17 source-checkable claims already passed under PD-895 + PD-899; 25 physical-device claims owned by this plan).
>
> **Companion plans to mirror:** [`docs/qa/pd-891-profile-notes-section-cross-device-test.md`](./pd-891-profile-notes-section-cross-device-test.md) (PD-897's closest sibling — same device / browser / AT matrix baseline, same severity bands, same environment setup; PD-891 shipped the zero-interactive-surface section contract, which PD-897 **inverts** — the navigation is the most interactive surface in Part 1 of the profile detail page) · [`docs/qa/pd-888-health-basics-section-cross-device-test.md`](./pd-888-health-basics-section-cross-device-test.md) (PD-891's primary precedent; PD-897 inherits its telemetry-payload-shape contract, its uppercase-token-announcement test pattern — applied to `aria-current` instead of the `Placeholder` badge, and its client-component-rendering verification pattern) · [`docs/qa/pd-881-personal-info-section-cross-device-test.md`](./pd-881-personal-info-section-cross-device-test.md) (PD-897 inherits its `role="status"`-free inspection pattern, inverted — the navigation has no live region either) · [`docs/qa/pd-868-profile-detail-cross-device-test.md`](./pd-868-profile-detail-cross-device-test.md) (the parent-route QA plan; PD-897 inherits its environments matrix, its landmark inventory baseline, and its severity definitions).
>
> **The load-bearing differences from PD-891:**
>
> 1. **PD-897 verifies behaviour, not just a static render.** PD-891's §4 was 10 scenarios, all structural / visual / a11y. PD-897's §4 is 14 scenarios, five of which (S5 scrollspy band, S6 history rule, S7 deep-link reload, S8 reduced motion, S9 click-only telemetry) test **runtime behaviour** that only manifests on physical devices with a live JS environment.
> 2. **PD-897 verifies a client-component contract** (`"use client"` → a hydrated client chunk must ship; the `ProfileSectionNav` module reference must appear in the Flight payload). PD-891 verified the opposite (server-only, no client chunk).
> 3. **PD-897 is the fourth propagation of the registry-length-parity invariant** (PD-3267 was first, PD-3783 second, PD-3837 third). PD-897 does **not** grow the invariant — the navigation is a read-side consumer of the registry. But the invariant now extends to a **four-term chain** (PD-898 ADR-6 + §5): `PROFILE_SECTIONS.length (6) === loading.tsx skeleton count (6) === nav item count (6) === SECTION_NAV_ACTION_IDS.length (6)`. PD-897 re-verifies the chain at its new fourth term.
> 4. **PD-897 hardens the banned-string sweep** with three additions specific to navigation (per PD-896 §4): no `your` / `Your` (inherited from PD-887/890), no imperative verbs (`Go to`, `Jump to`, `Click to view`), no `Tab <N>` / `Coming soon` / "current" body copy. The landmark label `Profile sections` and the six registry labels are the only strings that should appear in the rendered navigation.
> 5. **PD-897 verifies the absence of a WAI-ARIA Tabs widget** (PD-896 §3.1 ADR-2 + PD-898 ADR-2). No `role="tablist"`, no `role="tab"`, no `role="tabpanel"`, no roving `tabindex`, no arrow-key handler on the nav container. A rogue `role="tablist"` is Severity High — it would break screen-reader traversal and the AT announcement contract.
> 6. **PD-897 verifies a history-API contract**. `replaceState` on scroll-driven `activeId` updates; `pushState` on explicit clicks; canonical URL cleaning (no hash) when the first registry entry is the active section via scroll. Verified via DevTools → Application → Session Storage (no — wrong panel), **via DevTools → Console observing `history.length` before/after action** + explicit back-button rewind tests.
> 7. **PD-897 verifies reduced-motion respect** in a way no prior Part 1 QA plan has. Operating-system-level `prefers-reduced-motion: reduce` → both click-driven and deep-link-driven scrolls use `behavior: 'auto'` (instant). Without the setting, both use `behavior: 'smooth'`. The setting flip is an **OS-level toggle** (System Settings → Accessibility → Display on macOS; Settings → Ease of Access → Display on Windows; Settings → Accessibility → Motion on iOS; Settings → Accessibility → Remove animations on Android) — this plan explicitly documents the per-OS flip path.

---

## 1. Purpose

Validate that the Profile Section Navigation is **registry-faithful, landmark-correct, scrollspy-accurate, history-respectful, deep-link-reliable, reduced-motion-friendly, click-telemetry-only, visually-uniform, keyboard-navigable, and microcopy-parity-preserved** across the device / browser / assistive-tech matrix — with particular attention to:

- **Registry-parity sweep** (PD-896 §1.5 — *parity gate*; PD-898 ADR-6 + §5 — *four-term invariant*). The rendered `<ul>` must have exactly six `<li>` children, in registry order (`personal-information`, `health-basics`, `medical-records`, `health-timeline`, `profile-notes`, `shared-access`), each matching the label and icon from `getOrderedProfileSections()`. Any drift — a missing item, an extra item, an out-of-order item, a wrong label, a wrong icon — is Severity High under S1.

- **Landmark a11y sweep** (PD-896 §5 — *ARIA contract gate*; PD-898 ADR-2). Exactly **two** landmarks with the accessible name `Profile sections`: the shell's `<aside aria-label="Profile sections">` (complementary role) wrapping the component, and the component's `<nav aria-label="Profile sections">` (navigation role). Both are visible in screen-reader rotor. Exactly **one** element has `aria-current="location"` at any given scroll position. Every `<Icon>` inside a nav item carries `aria-hidden="true"`. The `<ul>` carries `role="list"` (Safari `list-style: none` fix). No `role="tablist"`, no `role="tab"`, no `role="tabpanel"`, no roving `tabindex` anywhere in the subtree.

- **Scrollspy-band sweep** (PD-896 §3.1 ADR-3 — *scrollspy gate*; PD-898 ADR-3). The active-state indicator flips when a section's top crosses into the middle 40 % of the viewport (`rootMargin: "-30% 0px -70% 0px"` translates to: the observer considers sections "intersecting" only when they overlap the band from 30 % below the top of the viewport to 30 % above the bottom). When multiple sections intersect, the **topmost** wins (sort by `boundingClientRect.top`). The click-suppression window (600 ms / `CLICK_SUPPRESS_WINDOW_MS`) prevents flicker during smooth-scroll — intermediate sections crossed en route to a click target must **not** light up the indicator. Any eager-flip (indicator changes before the next section reaches the band), lag-flip (indicator stays on the previous section after the band crossing), or flicker (indicator visibly oscillates during smooth-scroll to a distant target) is Severity High.

- **History-rule sweep** (PD-896 §3.3 — *history gate*; PD-898 ADR-4). Scroll-driven `activeId` updates call `history.replaceState` — pressing back after a long scroll returns the user to the previous entry URL, not to each intermediate section. Click-driven `activeId` updates call `history.pushState` — pressing back after a click rewinds one nav step. The canonical URL has **no hash** when the first registry entry (`personal-information`) is the active section via scroll — the default landing state matches the canonical URL. A history-length explosion (scroll creates multiple back-entries) or a missing push (click doesn't create a back-entry) is Severity High.

- **Deep-link reload sweep** (PD-896 §3.3 — *deep-link gate*). Loading the page with `/family-vault/<id>#section-health-timeline` (or any other valid `#section-<id>`) must (a) seed `activeId` from the hash on mount, (b) scroll the matching section to the top under the sticky topbar (via `requestAnimationFrame` to let the sticky-offset CSS settle), (c) **not** emit a telemetry event on mount (deep-link is not "user tapped"), (d) respect `prefers-reduced-motion` for the scroll behaviour, (e) fall back cleanly to the first-section default when the hash is malformed (e.g. `#section-does-not-exist`, `#wrong-prefix-personal-information`, plain `#personal-information` without the prefix). Any fallback regression (page errors / `activeId` undefined / scroll fires for an unresolvable hash) is Severity High.

- **Reduced-motion sweep** (PD-896 §3.2 ADR-3 reduced-motion clause — *motion-preference gate*). With OS-level `prefers-reduced-motion: reduce` set, both `el.scrollIntoView({ behavior: … })` call sites use `'auto'` (instant jump); without it, both use `'smooth'`. The flip is read once per action via `prefersReducedMotion()` — toggling the OS setting mid-session without reloading the page may require a second action to see the new behaviour (the function is called lazily inside the click handler and deep-link effect, not captured at mount). The setting must be verified per OS:
  - **macOS**: System Settings → Accessibility → Display → Reduce motion.
  - **Windows**: Settings → Ease of Access → Display → Show animations in Windows (toggle OFF).
  - **iOS**: Settings → Accessibility → Motion → Reduce Motion.
  - **Android**: Settings → Accessibility → Text and display → Remove animations.

- **Click-only telemetry sweep** (PD-896 §3.1 ADR-5 + §6 — *telemetry emission gate*; PD-898 ADR-5). Every explicit click on a nav item must emit exactly one `[hero-action] { action: 'view-section-<id>', profileId, profileType, at }` breadcrumb to `console.info`. Scroll-driven `activeId` changes must emit **zero** events. Deep-link-on-mount must emit **zero** events. Back / forward navigation must emit **zero** events (the resulting scroll fires the observer, but the observer path does not emit). Any emission from a non-click path is Severity High (it would triple analytics event volume); any missing emission on click is Severity High (analytics dashboard would under-count).

- **Modifier-keyed click sweep** (PD-896 §3.1 ADR-4 + "Modifier-keyed clicks fall through" clause — *native-affordance gate*). Cmd-click (macOS) / Ctrl-click (Windows / Linux) / middle-click must open the target in a new tab (native browser behaviour; the handler's guard bypasses `preventDefault`). Shift-click must open in a new window on browsers that support it. Alt-click / Option-click must trigger the browser's download / save-link-as prompt. None of these paths must emit a telemetry event (the handler returns before `trackHeroAction`). A `preventDefault` regression on modifier-keyed clicks is Severity High.

- **Responsive-layout sweep** (PD-896 §1.1 — *responsive gate*). At mobile viewports (< 768 px), the nav renders as a horizontal pill row above the sections stack (via the shell's single-column layout — `hasNav` still true, but the grid collapses to `flex flex-col gap-lg`). At desktop viewports (≥ 768 px), the nav renders as a vertical sticky rail to the left of the sections stack (220 px at `md:`, 260 px at `lg:`). Sticky positioning: `md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))]`. Per-item: 44 px minimum touch-target height at mobile (via `py-sm px-md`); left-border accent slot at desktop (`md:border-l-4 md:border-transparent` baseline, `md:border-secondary` when active). Any breakpoint where the layout fails (rail wraps, pill row overflows without scroll, sticky-top breaks) is Severity High.

- **Hydration-safety sweep** (PD-898 ADR-1 — *SSR→CSR gate*). The initial SSR payload contains the shell's `<aside aria-label="Profile sections">` + the `ProfileSectionNav` client-reference seam ($Lxxx) with the `profile` prop serialised. The nav's `<nav><ul><li>` DOM renders on hydration. No `Text content did not match` warning in the console during hydration — the client's initial `activeId` (first registry entry) matches the server's implicit no-active baseline (deterministic via `useState(() => sections[0].id)`). A hydration warning is Severity High (breaks SSR streaming contract).

- **Tone-gate harden sweep** (PD-896 §4 — *tone gates gate*). The sweep inherits PD-891's bans (`your` / `Your`, lowercase `placeholder`, `Coming soon`, `TBD`, `N/A`, imperative verbs, `!`, emoji, ASCII `--`, ASCII `'`) and adds **three hardened items** specific to navigation:
  - **`Tab <N>`** (e.g. `Tab 1`, `Tab 2`) — banned. The navigation is not a tabs widget (PD-896 §3.1 ADR-2); calling its items "tabs" to users is drift from the landmark-semantic contract.
  - **Imperative verbs in labels** (`Go to`, `Jump to`, `Click to view`, `Open`, `Navigate to`) — banned. The labels are **noun phrases** naming the destination (`Personal information`, `Health basics`, …), not instructions. Imperatives leak from incorrect mental models of the widget.
  - **`current` as a body word** — banned. The active state is signalled via `aria-current="location"` and visual chrome only; no visible text says "current" or "currently viewing."

- **Client-component rendering AC sweep** (PD-898 ADR-1 — *CSR-only gate*; inverted from PD-891 which verified SSR-only for Profile Notes). The navigation must render in the client bundle — open DevTools → Network, filter to JS chunks, reload, and confirm a chunk containing the module reference for `ProfileSectionNav` does ship. The SSR HTML payload will **not** contain the `<nav>` / `<ul>` / `<a>` tags directly because Next.js 14's streaming SSR serialises client components as Flight-payload seams (`$L<id>`) that resolve on the client during hydration. This is expected — verify only via DevTools → Elements (after hydration) that the nav tree exists, and via the presence of `aria-label="Profile sections"` twice in the post-hydration DOM (once on the `<aside>`, once on the `<nav>`).

- **Microcopy parity sweep across the rendered DOM** (PD-896 Appendix A — *parity gate*). The two string literals owned by `TAB_NAVIGATION_COPY` (`Profile sections`, `location`) must render verbatim. The six registry labels (`Personal information`, `Health basics`, `Medical records`, `Health timeline`, `Profile notes`, `Shared access`) must render verbatim. No label variant (e.g. `Personal Information` with title case, `Personal Info` with abbreviation, `Personal Information ` with trailing space).

### The UX contract being validated

Each bullet below is a discrete assertion PD-895 + PD-899's close-outs claimed would hold at ship. Each is tagged with a letter (C1, C2, …) for cross-reference in §4 scenarios and §5 findings. The 25 contract items map 1:1 to PD-896 §9's 25-point acceptance gate.

1. **C1** The navigation renders inside the shell's pre-reserved `nav` slot on `/family-vault/[profileId]`; the `hasNav` branch of `<ProfileDetailShell>` is active (outer grid = `md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]`).
2. **C2** The navigation is a `<nav aria-label="Profile sections">` containing a `<ul role="list">` with exactly six `<li>` children.
3. **C3** Each `<li>` contains an `<a href="#section-<id>">{Icon}{label}</a>` — `id` / `label` / `Icon` derive from the registry entry. No hardcoded labels, no hardcoded icons.
4. **C4** Items render in registry-priority order: Personal information, Health basics, Medical records, Health timeline, Profile notes, Shared access.
5. **C5** The shell's `<aside>` wrapping the component carries `aria-label="Profile sections"`. Both landmarks coexist; both are announced in screen-reader rotor.
6. **C6** Exactly one `<a>` carries `aria-current="location"` at any given scroll position. Initial value (post-hydration, pre-scroll) = first registry entry (`personal-information`).
7. **C7** Every `<Icon>` element carries `aria-hidden="true"`.
8. **C8** Scroll triggers the `IntersectionObserver` (rootMargin `-30% 0px -70% 0px`, threshold 0). When multiple sections intersect, the topmost wins. `activeId` updates; `aria-current="location"` moves; URL hash is **replaced** (not pushed).
9. **C9** Canonical URL rule: when the first registry entry is the active section via scroll, the URL has **no hash** (the hash is dropped by setting `url.hash = ""` and calling `replaceState`).
10. **C10** Click on a nav item (primary-button, no modifier): `preventDefault()` fires; `activeId` updates optimistically; target section scrolls into view (`block: 'start'`); history is **pushed** with the new hash; telemetry emits `view-section-<id>` once.
11. **C11** Click with modifier (Cmd / Ctrl / Shift / Alt / middle-click): handler returns early; default browser behaviour proceeds (open in new tab / new window / download); telemetry does **not** emit.
12. **C12** Smooth-scroll during click-to-scroll is suppressed for `CLICK_SUPPRESS_WINDOW_MS` (600 ms) against the observer — intermediate sections crossed en route do **not** flicker the active indicator.
13. **C13** Reduced motion respected: with `prefers-reduced-motion: reduce` OS setting, both click-scroll and deep-link-scroll use `behavior: 'auto'` (instant jump). Without it, both use `behavior: 'smooth'`.
14. **C14** Deep-link reload: loading `/family-vault/<id>#section-<any-valid-id>` seeds `activeId` from the hash on mount; target section scrolls into view via `requestAnimationFrame`; no telemetry event emits.
15. **C15** Deep-link malformed hash: `#section-does-not-exist`, `#wrong-prefix-personal-information`, or `#personal-information` (no `section-` prefix) — fall back to first-section default; no error, no scroll fires, no telemetry.
16. **C16** Back / forward: browser navigates to previous / next URL (with or without hash); the resulting scroll fires the observer; `activeId` updates via the normal scroll path; no bespoke `hashchange` listener is required.
17. **C17** Telemetry emission is **click-only**. Scroll-driven, deep-link-driven, and back-forward-driven `activeId` changes emit **zero** events.
18. **C18** The registry-length-parity invariant (four terms) holds at N = 6: `PROFILE_SECTIONS.length === 6`; `loading.tsx` skeleton `Array.from({ length: 6 }, …)` === 6; rendered `<li>` count === 6; `SECTION_NAV_ACTION_IDS.length === 6`.
19. **C19** No `role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`, arrow-key handler, or any WAI-ARIA Tabs-pattern artefact anywhere in the nav subtree.
20. **C20** Mobile (< 768 px): nav renders as a horizontal pill row above the sections stack; each item ≥ 44 × 44 px touch target; horizontal scroll (`overflow-x-auto`) when items overflow.
21. **C21** Desktop (≥ 768 px): nav renders as a vertical sticky rail left of the sections stack; rail width = 220 px (`md:`) or 260 px (`lg:`); sticky-top = `calc(var(--protected-topnav-height,4rem) + var(--space-md))`; active item has left-border accent (`md:border-l-4 md:border-secondary`).
22. **C22** Focus-visible: `Tab` / `Shift-Tab` traverses the six items in DOM order. Each item's focus ring uses `ring-2 ring-secondary ring-offset-2 ring-offset-background`. `Enter` on a focused item activates it (same code path as click). `Space` does **not** activate (native `<a>` behaviour — only `Enter` activates links).
23. **C23** Hydration: SSR payload contains the shell's `<aside aria-label="Profile sections">` + the `ProfileSectionNav` client-reference seam. No `Text content did not match` hydration warning. After hydration, the DOM contains exactly two `aria-label="Profile sections"` attributes.
24. **C24** Microcopy parity: the two `TAB_NAVIGATION_COPY` strings and the six registry labels render verbatim. No label variant, no trailing whitespace, no title-case drift.
25. **C25** Tone-gate sweep: no `your` / `Your`, no imperative verbs in labels, no `Tab <N>`, no `Coming soon`, no `current` as body text, no `!`, no emoji, no ASCII `--`, no ASCII `'` in the nav's rendered text content.

### PD-894 parent AC mapping

| PD-894 acceptance criterion | PD-897 contract item(s) | Covered by scenarios |
|-----------------------------|-------------------------|----------------------|
| *tab nav renders on every profile-detail route* | C1, C2, C18 | S1, S2 |
| *items match canonical sections* | C3, C4, C24 | S1, S4 |
| *active item reflects current reading position* | C6, C8, C12 | S5 |
| *deep-linking works* | C14, C15, C16 | S7 |
| *assistive tech access preserved* | C5, C6, C7, C19, C22 | S10, S11 |
| *touch / responsive layout correct* | C20, C21 | S12 |
| *switching logic can be expanded later* | C17, C18 | S8, S9 |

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

**Minimum ship gate:** every P0 cell passes every must-hold check in §4. P1 / P2 failures can ship with follow-up tickets if the workaround is acceptable — moderator's call.

> **Why iPad portrait vs landscape is the riskiest breakpoint for this ticket** — the shell's grid switches from single-column (< 768 px) to `md:grid-cols-[220px_1fr]` at 768 px (iPad portrait) and to `lg:grid-cols-[260px_1fr]` at 1024 px (iPad landscape). The iPad is the only device in the matrix that crosses both thresholds within a single-device rotation. At 768 px the rail is narrowest and the active-state left-border accent is most visually contested; at 1024 px the rail is widest and sticky-top must still respect the topnav height precisely. Verify in both orientations that (a) the rail does not wrap to the bottom of the page, (b) the sticky-top offset keeps the rail clear of the topnav, (c) rotating mid-scroll does not lose the active indicator, (d) the section headings remain reachable by tapping their nav items in both orientations.
>
> **Why iPhone narrow-portrait (320 px) is the second-riskiest viewport** — at 320 px, the horizontal pill row has the tightest budget for six items. The fifth and sixth items must be reachable via horizontal scroll (`overflow-x-auto`); none of the items must wrap to a second row; each item's touch target must still be ≥ 44 × 44 px. Verify with the DevTools device mode at 320 × 568 px viewport and confirm: (a) exactly six pills visible (some may be cut off at the right edge), (b) horizontal scrolling reveals the hidden pills, (c) tapping any pill smoothly scrolls the page to the matching section, (d) the active indicator remains on-screen as the user scrolls the pill row (or if it goes off-screen, it's not a regression — just a scoped limitation; noted under §6).
>
> **Why Android TalkBack is P0 alongside iOS VoiceOver** — the landmark-doubling (aside + nav, both with `aria-label="Profile sections"`) is the most AT-sensitive contract this surface carries. TalkBack has historical quirks with duplicate landmark labels across different roles; VoiceOver has the opposite quirk (it sometimes collapses a `complementary` + `navigation` pair into one). Both must be verified separately.
>
> **Why Firefox is P1 not P0** — the `IntersectionObserver` with fractional `rootMargin` percentage values (`"-30% 0px -70% 0px"`) has slightly different rounding behaviour across engines at sub-pixel viewports. Firefox's load is one tester per OS to confirm the scrollspy band triggers at the same scroll positions as Chrome / Safari / Edge.

### Assistive-tech matrix (the screen-reader test-of-record — see S10)

| Class | OS | Screen reader |
|---|---|---|
| Desktop | Windows 10/11 | NVDA (latest) — **P0** |
| Desktop | Windows 10/11 | JAWS (latest) — P1 |
| Desktop | macOS 14+ | VoiceOver — **P0** |
| Mobile | iOS 17+ | VoiceOver — **P0** |
| Mobile | Android 13+ | TalkBack — **P0** |

### Known platform risks worth probing first

- **The landmark-doubling (`<aside aria-label="Profile sections">` + `<nav aria-label="Profile sections">`) is the most AT-sensitive contract.** PD-896 §5.1 + PD-898 ADR-2 ratify the coexistence (two different landmark roles sharing a label). Screen-reader rotor should list both as separate entries:
  - NVDA (NVDA+F7 → Landmarks): `Profile sections navigation` and `Profile sections complementary` — two rows.
  - VoiceOver macOS (VO+U → Landmarks): `Profile sections, navigation` and `Profile sections, complementary` — two rows.
  - VoiceOver iOS (rotor → Landmarks): two entries with the same label.
  - TalkBack Android (Explore by touch → landmarks): two callouts.
  - JAWS (INS+F6 → Landmarks): two rows.
  - If any AT collapses them into one row or announces only one, that's a known-AT-behavior footnote — not a ship blocker, but log under §5.
  - If any AT errors or skips the landmark entirely, Severity High.

- **The `aria-current="location"` value is the active-state contract.** AT announcement should include the phrase "current location" on VoiceOver, "current" on NVDA, "current page" or "current location" on TalkBack, "current" on JAWS. The value `"location"` is deliberately chosen over `"page"` (the nav anchors are in-page scroll jumps, not page-level navigation) per PD-896 §5.1. If AT announces "current page" instead of "current location," that's an AT-side mapping quirk, not a content regression — log under §5 but not a blocker.

- **Scrollspy accuracy is empirically tuned**. The `-30% / -70%` band is set to feel responsive without flickering. At fast scroll velocities (flick gestures on mobile, scroll-wheel rapid spins on desktop) the observer may show 3-4 active-state changes per second — this is correct behaviour; a stuck indicator would be the regression. If the indicator feels laggy (>1s behind scroll position) or eager (flips to the next section before it's clearly in view), that's a band-tuning discussion — log under §5 with device + browser + viewport height for triage.

- **History-length probing is the cleanest way to verify the `replaceState` / `pushState` split.** Before any interaction: `history.length === N` (from DevTools Console). Scroll through all six sections: `history.length === N` still (because `replaceState` doesn't grow the stack). Click on one nav item: `history.length === N + 1`. Click on a different nav item: `history.length === N + 2`. Press back: URL reverts to the previous hash; active indicator updates via scroll path. A `history.length` growth during scroll is Severity High (scroll is pushing instead of replacing).

- **Deep-link reload race**: PD-898 ADR-3 documents a 600 ms click-suppression window during deep-link-initiated scroll to prevent the observer from overriding the deep-link's target with a mid-flight intermediate section. On slow devices (Android 13 entry-level, iPhone SE), the smooth-scroll may take slightly longer than 600 ms; if so, the observer may fire once after suppression lifts and flip the active indicator back. Verify on the slowest P0 device in the matrix — if flip happens, raise the window (file a follow-up).

- **Reduced-motion OS toggle path** is per-device. See §1's reduced-motion sweep paragraph for the per-OS settings menu. On iOS and Android, the setting is global and persistent; on macOS and Windows, it's global and persistent. Browser-level preferences (Firefox's `privacy.resistFingerprinting`, Chrome's `chrome://settings/performance`) do **not** expose `prefers-reduced-motion` toggles directly — the OS setting is the only reliable lever.

- **Modifier-keyed clicks cross-browser matrix**: the exact keys differ per OS. Cmd+click on macOS == Ctrl+click on Windows / Linux (opens in new tab). Shift+click opens in new window on Chrome / Firefox, in a new background tab on Safari. Middle-click (mouse wheel click) opens in a new background tab on all desktops. Ctrl+Shift+click opens in foreground new tab. The handler's guard (`event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0`) covers all cases; verify each per browser.

- **Click-only telemetry probe**: DevTools → Console → filter by "hero-action". Before any interaction: 0 events. Scroll through all sections: 0 events. Deep-link reload with `#section-shared-access`: 0 events. Back / forward: 0 events. Click one nav item: 1 event, matching the clicked item's id. A `[hero-action]` event from a non-click path is Severity High.

- **Client-bundle chunk inspection**: DevTools → Network → filter JS → reload. Expect a chunk containing `ProfileSectionNav` (either named directly or lumped into an `app/(protected)/family-vault/[profileId]/page` chunk). The SSR HTML response body (right-click → View page source) will **not** contain the `<nav>` / `<ul>` / `<a>` tags directly — it contains the React Flight payload with a `$L<id>` seam for the client component. This is expected per PD-898 ADR-1. If the HTML response contains the nav DOM directly, that's a Severity Medium finding (suggests `"use client"` was silently removed or the component was server-rendered by another path — neither should happen without a migration doc).

- **Banned-string rendered-DOM sweep**: DevTools → Console → run the probe in §3.4. The sweep catches `Tab <N>`, imperative verbs in labels (`Go to`, `Jump to`, `Click to view`), `current` as body copy (the word should only appear in HTML attributes via `aria-current`), `Coming soon`, `TBD`, `your` / `Your`. Any match in the rendered nav subtree is Severity High.

- **Reduced-motion empirical verification**: enable the OS-level reduced-motion setting, reload, click any nav item other than the first. Expect: instant jump (no smooth-scroll animation). Disable the OS setting, reload, click any nav item other than the first. Expect: smooth-scroll animation (~300-600ms). If smooth-scroll fires despite the setting, the `prefersReducedMotion()` helper or the setting is mis-read — Severity Medium.

---

## 3. Pre-test setup

### Environment

- Ship-candidate build (NOT the dev HMR loop) served over local network or staging. Run `npm run build && npm run start` to generate the production bundle before starting the session.
- `.env.local` (or `.env`) sets `NEXT_PUBLIC_USE_MOCK_API=true` (the default) and leaves `NEXT_PUBLIC_API_BASE_URL` unset. PD-897 is mock-mode-only.
- URL: navigate to `/family-vault` first to confirm the family-vault grid renders, then navigate to detail pages via the 8 fixture routes in §3.3.
- For fixture-neutrality (S2), visit each of the 7 canonical fixtures + 1 synthesised ID and visually confirm the nav renders identically (six items, same labels, same icons). Only the active-state position may differ across fixtures if the user lands with a different `#section-<id>` hash — in the default landing state (no hash), all eight fixtures show the first item as active.
- For scrollspy verification (S5), the viewport height matters — the `-30% / -70%` band is relative to viewport. At 900 px viewport height the band is 360 px tall (30% to 70% of 900); at 600 px viewport the band is 240 px tall (30% to 70% of 600). Shorter bands flip faster; verify at both tall (desktop 1080p) and short (mobile portrait) viewports.
- For history-rule re-verification (S6), open DevTools → Console before each test and run `history.length` to record the starting value.

### Tester kit

- Printed or on-laptop copy of this plan + the PD-896 microcopy spec + the PD-898 implementation reference + the PD-891 sibling QA plan + the PD-855 §F §8 invariant reference.
- One findings spreadsheet per session — columns in §5.
- For mobile: ability to record the screen (iOS Control Center recorder / Android screen recorder). **Audio off** (no PII risk from muttering).
- DevTools accessible on every desktop browser — required for the landmark-count verification (S10), the banned-strings sweep (S13), the network chunk inspection (S14), the history-length probing (S6), the telemetry probe (S9), and the deep-link URL manipulation (S7).
- React DevTools browser extension installed — required for inspecting `<ProfileSectionNav>` state (the `activeId` in `useState`, the `suppressScrollspyUntilRef`), confirming `getOrderedProfileSections().length === 6`, and inspecting effect dependency arrays.
- A second device of a different OS class (Windows + macOS, or iPhone + Android) — required for the reduced-motion OS-flip verification (S8) and the landmark-doubling cross-AT verification (S10).
- Screen reader of the active OS class (NVDA / VoiceOver / TalkBack). VoiceOver iOS and TalkBack Android both ship with the OS — no install needed.

### The id-shape matrix (profile-input variations) — tuned for PD-897

The navigation is fixture-neutral (PD-896 Appendix E — per-fixture uniformity ratified). The id-shape matrix is **flat** — every shape exercises the same six-item registry-driven render, with the only per-fixture difference being the telemetry payload's `profileId` + `profileType` values.

| Shape | URL | Canonical fixture | Purpose |
|---|---|---|---|
| A | `/family-vault/self` | `self` (You, profileType = `self`) | The self-profile telemetry edge — `profileType: 'self'` in the emitted event payload. |
| B | `/family-vault/sophia` | `sophia` (profileType = `daughter`) | Typical-relationship telemetry edge. |
| C | `/family-vault/james` | `james` (profileType = `spouse`) | Mixed-data telemetry edge. |
| D | `/family-vault/margaret` | `margaret` (profileType = `parent`) | Parent-relationship telemetry edge. |
| E | `/family-vault/uncle-robert` | `uncle-robert` (profileType = `other`) | Extended-family telemetry edge. |
| F | `/family-vault/son-ethan` | `son-ethan` (profileType = `son`) | Son-relationship telemetry edge. |
| G | `/family-vault/baby-liam` | `baby-liam` (profileType = `son`) | Young-child telemetry edge (profileType matches son-ethan). |
| H | `/family-vault/random-xyz-99` | Synthesised | Any id not in the canonical seven. `isNewlyCreated` branch from PD-865. Telemetry `profileId` should match the URL segment. |

All eight shapes should render an **identical** navigation. The telemetry events emitted on click will have different `profileId` and `profileType` values per shape — verify on shapes A, B, and H (the three most-distinct profileTypes).

### Accessibility inspector setup

- **Chrome DevTools → Elements panel:** after hydration on `/family-vault/sophia`, the nav subtree should show, in DOM order: `<aside aria-label="Profile sections" class="md:sticky md:top-[…] md:self-start">` (shell-owned) → `<nav aria-label="Profile sections" class="w-full">` (component-owned) → `<ul role="list" class="flex flex-row gap-sm overflow-x-auto md:flex-col md:gap-xs md:overflow-visible">` → six `<li class="shrink-0 md:shrink">` children, each containing `<a href="#section-<id>" class="[…]">` with `<svg>` (the Lucide icon, carrying `aria-hidden="true"`) and `<span class="overflow-hidden text-ellipsis">{label}</span>`. The first `<a>` has `aria-current="location"` in the default landing state. **No `<button>`, no `role="tab"`, no `role="tablist"`, no `tabIndex="-1"`, no `role="tabpanel"`** anywhere in the subtree.

- **Chrome DevTools → Accessibility pane:** for the nav on shape **B** (`sophia`), the accessibility tree should show: `complementary: Profile sections` (the shell's `<aside>`) containing `navigation: Profile sections` (the component's `<nav>`) containing `list: 6 items` (the `<ul>`) and six `listitem` children, each containing a `link: <label>` with the active one marked `current: location`. Icons show as `graphics-symbol` hidden from AT (via `aria-hidden`).

- **Chrome DevTools → Accessibility pane → Landmarks tab:** PD-897 extends the PD-891 baseline (9 landmarks) by **adding 0** (the aside landmark was already counted in PD-868's base; PD-897 only adds the `<nav>` inside it). Wait — re-verify: PD-868's base included the shell's breadcrumb `<nav>`, the page `<main>`, the hero `<section region>`, the summary cards `<section region>`, and placeholder counts for the six registry-driven sections. Now: `<nav: Breadcrumb>` + `<main>` + `<region: Sophia Williams>` + `<region: Profile summary>` + 6 × `<region: section-label>` + `<complementary: Profile sections>` (shell aside) + `<navigation: Profile sections>` (component nav) = **12 landmarks**. Pre-PD-897 count was 9 (no aside, no component nav); post-PD-895 count was 11 (aside + section regions × 6 + other 4); **post-PD-897 count = 12**. Any count divergence is worth logging.

- **Chrome DevTools → Console — JS probe for tab-navigation state:**

  ```javascript
  // Run on /family-vault/sophia post-hydration. Run on other fixtures too; result should be identical (fixture-neutrality).

  // Shell aside + component nav — both with aria-label="Profile sections"
  const asides = document.querySelectorAll('aside[aria-label="Profile sections"]');
  console.assert(asides.length === 1, `expected 1 <aside> landmark; got ${asides.length}`);
  const navs = document.querySelectorAll('nav[aria-label="Profile sections"]');
  console.assert(navs.length === 1, `expected 1 <nav> landmark; got ${navs.length}`);

  const nav = navs[0];
  console.assert(asides[0].contains(nav), 'component nav must be inside the shell aside');

  // <ul role="list"> with six <li> children in registry order
  const list = nav.querySelector('ul[role="list"]');
  console.assert(list, 'missing <ul role="list">');
  const items = list.querySelectorAll('li');
  console.assert(items.length === 6, `expected 6 <li> children; got ${items.length}`);

  const EXPECTED_LABELS = [
    'Personal information',
    'Health basics',
    'Medical records',
    'Health timeline',
    'Profile notes',
    'Shared access',
  ];
  const EXPECTED_IDS = [
    'personal-information',
    'health-basics',
    'medical-records',
    'health-timeline',
    'profile-notes',
    'shared-access',
  ];
  items.forEach((li, i) => {
    const a = li.querySelector('a');
    console.assert(a, `item ${i} missing <a>`);
    console.assert(
      a.getAttribute('href') === `#section-${EXPECTED_IDS[i]}`,
      `item ${i} href mismatch — got "${a.getAttribute('href')}"`,
    );
    const label = a.querySelector('span')?.textContent?.trim();
    console.assert(
      label === EXPECTED_LABELS[i],
      `item ${i} label mismatch — expected "${EXPECTED_LABELS[i]}" got "${label}"`,
    );
    const icon = a.querySelector('svg');
    console.assert(icon, `item ${i} missing <svg> icon`);
    console.assert(
      icon.getAttribute('aria-hidden') === 'true',
      `item ${i} icon missing aria-hidden="true"`,
    );
  });

  // Exactly one aria-current="location"
  const current = nav.querySelectorAll('[aria-current="location"]');
  console.assert(current.length === 1, `expected exactly 1 aria-current; got ${current.length}`);

  // No WAI-ARIA Tabs-pattern artefacts
  const forbiddenRoles = ['tablist', 'tab', 'tabpanel'];
  forbiddenRoles.forEach((role) => {
    const found = nav.querySelectorAll(`[role="${role}"]`);
    console.assert(found.length === 0, `forbidden role="${role}" found in nav (count=${found.length})`);
  });
  const tabIndexed = nav.querySelectorAll('[tabindex]');
  console.assert(tabIndexed.length === 0, `no <element tabindex="…"> expected in nav; got ${tabIndexed.length}`);

  // Banned strings in rendered nav text content
  const text = nav.textContent;
  const bannedPatterns = [
    /\byour\b/i,              // addressing the user
    /\bgo to\b/i,              // imperative
    /\bjump to\b/i,            // imperative
    /\bclick to\b/i,           // imperative
    /\bcoming soon\b/i,        // placeholder phrasing
    /\btab \d+/i,              // "Tab 1", "Tab 2" — drift to tabs pattern
    /\bcurrent(ly viewing)?\b/i, // visible current-state text (should be AT-only via aria-current)
  ];
  bannedPatterns.forEach((pattern) => {
    console.assert(!pattern.test(text), `banned string matched: ${pattern}`);
  });

  // History-length starting point (record; used in S6)
  console.info('[QA] history.length at baseline:', history.length);
  ```

- **Telemetry breadcrumb inspection:**
  ```javascript
  // Before any interaction. Should be zero [hero-action] entries from this session if you just reloaded.
  // Wrap console.info so the probe catches emissions. Run once.
  const _origInfo = console.info.bind(console);
  window.__telemetryEvents = [];
  console.info = (...args) => {
    if (args[0] === '[hero-action]') window.__telemetryEvents.push(args[1]);
    return _origInfo(...args);
  };
  console.info('[QA] telemetry probe installed; interact and then inspect window.__telemetryEvents');
  ```
  After each scenario step, inspect `window.__telemetryEvents` to count and classify emitted events. Clear between steps with `window.__telemetryEvents.length = 0`.

### Scroll-position probe

For scrollspy-band verification (S5), record the scroll position at which the active-indicator flips between adjacent sections. Use:

```javascript
window.addEventListener('scroll', () => {
  const active = document.querySelector('nav[aria-label="Profile sections"] [aria-current="location"]');
  const y = window.scrollY;
  const id = active?.getAttribute('href')?.replace(/^#section-/, '') ?? '(none)';
  if (!window.__lastActive || window.__lastActive !== id) {
    console.log(`[QA] scrollY=${y} active=${id} (was ${window.__lastActive ?? 'none'})`);
    window.__lastActive = id;
  }
}, { passive: true });
```

Scroll smoothly; each time the active indicator flips, a line will print with the scroll position. Compare the scroll positions against the section's DOM top (`document.getElementById('section-<id>').getBoundingClientRect().top + scrollY`) — the flip should occur when the section's top is ~30 % below the viewport top (PD-896 §3.1 ADR-3 band).

---

## 4. Scenarios

### S1 — Registry-parity and structural correctness (P0)

**Pre-state:** shape B (`sophia`); desktop Chrome; viewport 1280 × 800. Page loaded, hydration complete, no interaction yet.

**Steps:**
1. Open DevTools → Console; paste the JS probe from §3.4.
2. Confirm all `console.assert` calls pass (no failed-assertion output in the console).
3. Confirm `history.length` baseline is recorded.
4. In the Elements panel, expand the `<aside aria-label="Profile sections">` → `<nav>` → `<ul>` → six `<li>` subtree. Manually compare each `<li>` to the expected label / href / icon.

**Must hold:** C1, C2, C3, C4, C19, C24. `<li>` count === 6; labels match; hrefs match `#section-<id>`; icons present with `aria-hidden="true"`; no `role="tablist"` / `role="tab"` / `tabIndex`; first item has `aria-current="location"`.

**Severity if regressed:** Registry-count divergence, label drift, missing `aria-current`, rogue `role="tablist"` — Severity High.

### S2 — Fixture neutrality (P0)

**Pre-state:** shape B `sophia` loaded in one tab; shape A `self` loaded in another.

**Steps:**
1. Side-by-side visual compare — the nav rails are pixel-identical (modulo the active indicator if the user deep-linked to different hashes, which they shouldn't have without explicit action).
2. Repeat for shapes C (`james`), D (`margaret`), E (`uncle-robert`), F (`son-ethan`), G (`baby-liam`), H (`random-xyz-99`).

**Must hold:** The nav renders identically across all 8 fixtures. No per-fixture label / icon / order divergence.

**Severity if regressed:** Any divergence — Severity High. The navigation is a closed read-side consumer of the registry; fixture-dependent rendering means a leak.

### S3 — Landmark-doubling, ARIA, and hydration (P0)

**Pre-state:** shape B; fresh reload.

**Steps:**
1. Open DevTools → Console before the page reload; clear console.
2. Reload. Watch the console for hydration warnings (particularly `Warning: Text content did not match` or `Warning: Prop … did not match`).
3. After hydration, in DevTools → Accessibility pane → Landmarks tab, confirm both `complementary: Profile sections` (shell aside) and `navigation: Profile sections` (component nav) are present.
4. Run `document.querySelectorAll('[aria-label="Profile sections"]').length` — expected: 2.
5. Confirm the `<aside>` is the parent of the `<nav>` (shell → component nesting).
6. Hover each nav item; confirm no tooltip appears from the browser (no `title` attribute pollution).
7. Click into the nav; cycle Tab / Shift-Tab through the six items; confirm focus-visible ring (`ring-2 ring-secondary ring-offset-2`) appears on each.

**Must hold:** C5, C7, C22, C23. No hydration warnings. Two landmarks with the same accessible name but different roles. Focus ring visible and consistent.

**Severity if regressed:** Hydration warning, missing landmark, missing focus ring — Severity High. Duplicate `aria-label` on same-role elements would also be Severity High (but the spec deliberately uses different roles).

### S4 — Microcopy parity (P0)

**Pre-state:** shape B; nav hydrated.

**Steps:**
1. Inspect each of the six nav items' visible text. Match verbatim to:
   - `Personal information` (sentence case; NOT `Personal Information`, NOT `Personal Info`).
   - `Health basics` (sentence case).
   - `Medical records` (sentence case).
   - `Health timeline` (sentence case).
   - `Profile notes` (sentence case).
   - `Shared access` (sentence case).
2. Inspect the `aria-label` on both landmarks — literal `Profile sections` (sentence case; NOT `Profile Sections` or `Sections`).
3. Inspect the `aria-current` value on the active item — literal string `location` (NOT `page`, NOT `true`).

**Must hold:** C24. All strings exact.

**Severity if regressed:** Label variant / casing drift — Severity High (changes AT announcement).

### S5 — Scrollspy band accuracy (P0)

**Pre-state:** shape B; viewport 1280 × 800; scrolled to top; active = `personal-information`.

**Steps:**
1. Install the scroll-position probe from §3.4.
2. Smooth-scroll down slowly via the scroll wheel (or trackpad two-finger gesture at slow speed). Observe the active indicator flip as each section reaches the scrollspy band.
3. Record the scroll position at each flip against the matching section's DOM top. The flip should occur when the section's top is approximately 30 % of the viewport height below the top — i.e. at scroll position `sectionTop + viewportHeight × 0.3`.
4. Scroll back up; observe the same flips in reverse at the same positions.
5. Repeat with a short viewport (800 × 600) and a tall viewport (1440 × 900) — the band width scales with viewport height.
6. Do a fast flick-scroll all the way to the bottom; confirm the indicator settles on `shared-access` without flickering back to an earlier section.

**Must hold:** C8. Flip positions correspond to the `-30% / -70%` band. Topmost intersecting section wins. No stuck indicator, no laggy indicator.

**Severity if regressed:** Indicator stuck on a single section during scroll — Severity High. Indicator flipping through intermediate sections on fast-scroll but not settling — Severity High. Indicator lagging >1s behind — Severity Medium.

### S6 — History rule (`replaceState` on scroll / `pushState` on click) (P0)

**Pre-state:** shape B; fresh reload (URL has no hash).

**Steps:**
1. DevTools → Console: record `history.length`. Call this `H0`.
2. Smooth-scroll all the way through all six sections, then back to top. Record `history.length` again. Must equal `H0` (scroll used `replaceState` throughout).
3. URL bar: confirm the URL has no hash after the scroll returned to top (canonical cleaning for `personal-information`).
4. Scroll to the middle (so an intermediate section like `health-timeline` is active). Confirm URL hash === `#section-health-timeline`.
5. Now click the `shared-access` nav item. Confirm URL hash === `#section-shared-access`. `history.length` === `H0 + 1`.
6. Click `personal-information`. Confirm URL hash cleans to no-hash (pushState with url.hash = '', per ADR-4 — actually the click handler always sets `url.hash = "section-<id>"`, so for `personal-information` the hash becomes `#section-personal-information` on click even though scroll would drop it). Log whether the canonical-cleaning-on-scroll vs pushed-hash-on-click distinction creates inconsistent URLs in this edge; it's correct per ADR-4 but should be visually sanity-checked.
7. Press back. URL reverts to `#section-shared-access` (the pre-click entry). The scroll path animates to shared-access, and the observer updates the active indicator accordingly.
8. Press back again. URL reverts to `#section-health-timeline`. Observer updates active indicator.
9. Press back once more. URL reverts to the no-hash canonical URL. Observer updates active indicator to `personal-information`.

**Must hold:** C8, C9, C10, C16. `history.length` never grows during scroll; grows by exactly 1 per explicit click. Back/forward replays nav steps in reverse.

**Severity if regressed:** `history.length` grows during scroll (scroll pushing instead of replacing) — Severity High. Missing push on click — Severity High. Hash drift between scroll and click on first section — Severity Medium (design-intent per ADR-4, worth validating with PM on ship day).

### S7 — Deep-link reload (P0)

**Pre-state:** fresh tab.

**Steps:**
1. Navigate directly to `/family-vault/sophia#section-health-timeline`. Confirm the page loads with Health timeline scrolled to the top under the sticky topbar (not at the very top of the page), and the active indicator is on `Health timeline`.
2. Confirm no telemetry event emitted (probe `window.__telemetryEvents.length === 0`).
3. Navigate to `/family-vault/sophia#section-shared-access`. Confirm the page loads with Shared access in view.
4. Navigate to `/family-vault/sophia#section-does-not-exist` (malformed — id not in registry). Confirm: page loads, active indicator falls back to first registry entry (`personal-information`), no scroll fires, no console errors.
5. Navigate to `/family-vault/sophia#wrong-prefix-personal-information` (malformed — missing `section-` prefix). Confirm: same fallback as above.
6. Navigate to `/family-vault/sophia#personal-information` (malformed — missing the `section-` prefix). Confirm: same fallback.
7. Navigate to `/family-vault/sophia` (no hash). Confirm: default landing — `personal-information` active, page scrolled to top.

**Must hold:** C14, C15. Valid deep-links scroll to the target; invalid deep-links fall back cleanly; no telemetry emission in either path.

**Severity if regressed:** Deep-link doesn't scroll (smooth-scroll fails / sticky-offset miscalculation) — Severity High. Invalid hash causes console error — Severity High. Telemetry fires on deep-link — Severity High.

### S8 — Reduced-motion (P0)

**Pre-state:** shape B; macOS; System Settings → Accessibility → Display → Reduce motion **OFF**.

**Steps:**
1. Confirm reduce-motion OFF via DevTools Console: `window.matchMedia('(prefers-reduced-motion: reduce)').matches === false`.
2. Click `Health timeline`. Expect smooth-scroll animation (~300-600 ms).
3. Flip OS setting to ON: System Settings → Accessibility → Display → Reduce motion.
4. Re-verify via DevTools: `window.matchMedia('(prefers-reduced-motion: reduce)').matches === true`.
5. Click `Shared access`. Expect **instant jump** (no animation).
6. Reload the page at `/family-vault/sophia#section-profile-notes` (reduce-motion still ON). Expect instant jump on mount.
7. Flip OS setting back to OFF; reload at the same URL. Expect smooth-scroll on mount.
8. Repeat on Windows (Settings → Ease of Access → Display → Show animations in Windows).
9. Repeat on iOS (Settings → Accessibility → Motion → Reduce Motion).
10. Repeat on Android (Settings → Accessibility → Text and display → Remove animations).

**Must hold:** C13. Both click-scroll and deep-link-scroll respect the OS setting.

**Severity if regressed:** Smooth-scroll fires despite reduce-motion ON — Severity Medium. Instant jump fires despite reduce-motion OFF — Severity Low (functional regression, user experience nuance).

### S9 — Click-only telemetry (P0)

**Pre-state:** shape B; telemetry probe from §3.4 installed; `window.__telemetryEvents.length === 0`.

**Steps:**
1. Scroll from top through all six sections, then back to top. Inspect `window.__telemetryEvents.length` — must be 0.
2. Reload with `/family-vault/sophia#section-health-timeline`. After mount, inspect events — must be 0.
3. Click `Shared access`. Inspect events — expect exactly 1: `{ action: 'view-section-shared-access', profileId: 'sophia', profileType: 'daughter', at: <ISO timestamp> }`.
4. Click `Personal information`. Expect 2 total events now.
5. Press back. URL reverts; scroll animates; active indicator updates via observer path. Events count — must still be 2 (back/forward does not emit).
6. Press forward. Same — count still 2.
7. Repeat on shape A (`self` — profileType `self`) and shape H (`random-xyz-99` — synthesised). Verify `profileId` and `profileType` in the payloads match the URL / mapper output.

**Must hold:** C17. Zero emissions on scroll, deep-link, back / forward. Exactly one emission per explicit click, with correct payload.

**Severity if regressed:** Any non-click emission — Severity High. Missing click emission — Severity High. Wrong `profileId` or `profileType` in payload — Severity Medium.

### S10 — Screen-reader traversal (P0)

**Pre-state:** shape B; NVDA on Windows or VoiceOver on macOS / iOS or TalkBack on Android.

**Steps:**
1. Jump to the nav via landmark rotor (NVDA+F7 → Landmarks → `Profile sections navigation`; VoiceOver VO+U → Landmarks → `Profile sections, navigation`).
2. Enter the nav; use Tab / arrow / swipe right to traverse the six items.
3. Confirm each item is announced as a link with its label and no extraneous text. Example: "Personal information, link" (NVDA); "Personal information, link" (VoiceOver); "Personal information, link, double-tap to activate" (TalkBack).
4. Confirm the first item is announced with "current, location" or equivalent per AT (NVDA: "current"; VoiceOver: "current location"; TalkBack: "current location" or "current item"; JAWS: "current").
5. Activate the third item (`Medical records`) via Enter (NVDA / VoiceOver / JAWS) or double-tap (TalkBack / VoiceOver iOS).
6. Confirm the page scrolls (if reduce-motion is off, AT may announce the motion; if on, instant).
7. Re-enter the nav; confirm the third item is now announced with "current, location" and no other item is.
8. Repeat on VoiceOver iOS and TalkBack Android.

**Must hold:** C5, C6, C7, C19, C22. Landmark reachable via rotor. Links announced correctly with labels. Active item announced with "current location" or equivalent. No `tab` / `tablist` announcement.

**Severity if regressed:** Missing landmark in rotor — Severity High. Links announced with wrong role (button, tab) — Severity High. "Current" announcement missing or on wrong item — Severity High.

### S11 — Keyboard navigation (P0)

**Pre-state:** shape B; desktop Chrome; no screen reader.

**Steps:**
1. Click into the address bar to reset focus; press Tab repeatedly. Confirm the focus-visible ring lands on the first nav item (Personal information) after traversing the topnav / breadcrumb / hero CTAs.
2. Press Tab five more times. Focus ring moves through the six items in DOM order.
3. Press Shift+Tab five times. Focus ring returns in reverse order.
4. Press Enter on the focused (currently Personal information) item. Page scrolls to Personal information (already there — no-op). Telemetry emits once.
5. Tab to Health basics; press Enter. Page smooth-scrolls; telemetry emits; active indicator moves.
6. Tab to Shared access; press Space. **Expect:** no action (native `<a>` semantic — only Enter activates).
7. Press Esc. No special behaviour (no modal, no drawer).

**Must hold:** C22. Six items keyboard-traversable in DOM order. Enter activates; Space does not.

**Severity if regressed:** Focus skipping items — Severity High. Space activating (indicates wrong semantic — button instead of link) — Severity Medium. Arrow keys activating (indicates WAI-ARIA Tabs pattern drift) — Severity High.

### S12 — Responsive layout (P0)

**Pre-state:** shape B; DevTools device mode.

**Steps:**
1. Set viewport to 320 × 568 (iPhone SE portrait). Confirm: nav is a horizontal pill row above the sections; all six pills are rendered (may overflow with horizontal scroll). Each pill is ≥ 44 × 44 px. Horizontal scroll reveals hidden pills.
2. Set viewport to 375 × 812 (iPhone 13 Pro portrait). Same as above.
3. Set viewport to 768 × 1024 (iPad portrait). Confirm: grid flips to `md:grid-cols-[220px_1fr]`. Nav becomes a vertical sticky rail on the left (220 px wide). Sections stack to the right. Active item has a left-border accent.
4. Set viewport to 1024 × 768 (iPad landscape). Confirm: grid flips to `lg:grid-cols-[260px_1fr]`. Rail is 260 px wide.
5. Set viewport to 1440 × 900 (desktop). Confirm: rail is 260 px. Sticky behaviour: scroll the page; rail stays pinned at `top = var(--protected-topnav-height) + var(--space-md)`.
6. At 1440 × 900, scroll through all six sections; confirm the rail's active indicator updates as each section reaches the scrollspy band (crosses from S5).
7. Rotate iPad simulator mid-scroll (portrait → landscape). Confirm the rail persists, the active indicator persists, and the scroll position is preserved (may jump slightly due to reflow).

**Must hold:** C20, C21. Mobile pill row horizontally scrollable; desktop rail vertical and sticky; breakpoint flip at 768 px and 1024 px.

**Severity if regressed:** Rail wrapping to the bottom — Severity High. Pills wrapping to a second row — Severity High. Sticky-top not respecting topnav height — Severity Medium.

### S13 — Tone-gate and banned-string sweep (P0)

**Pre-state:** shape B; nav hydrated.

**Steps:**
1. Run the banned-string block in the JS probe (§3.4 — the `bannedPatterns.forEach` loop).
2. Manually scan the rendered nav text for: `your`, `Your`, `Go to`, `Jump to`, `Click to`, `Coming soon`, `Tab 1`, `Tab 2`, `current`, `currently`, `!`, emoji, `--` (ASCII double-dash), `'` (ASCII straight apostrophe in body text).
3. Inspect the `aria-label` on both landmarks — confirm `Profile sections` (sentence case, no trailing spaces).
4. Inspect the `aria-current` attribute — confirm value `location` exactly.

**Must hold:** C25. No banned strings in rendered DOM or aria attributes.

**Severity if regressed:** Any match — Severity High.

### S14 — Client-bundle chunk presence + SSR payload shape (P1)

**Pre-state:** fresh reload of shape B.

**Steps:**
1. Right-click → View page source. Confirm the HTML response body contains:
   - `Profile sections` (the aria-label literal — appears in the Flight payload JSON).
   - A `$L<id>` seam corresponding to the `ProfileSectionNav` client reference.
   - `md:grid-cols-[220px_1fr]` (shell's `hasNav` branch active).
   - **Does not** contain `<nav aria-label="Profile sections">` as a raw tag (client components are not rendered to raw HTML in Next.js 14 streaming SSR).
2. DevTools → Network → Filter JS. Reload. Confirm a chunk loads containing `ProfileSectionNav` (search chunks for the string).
3. DevTools → Elements (after hydration). Confirm the `<nav aria-label="Profile sections">` is now present in the live DOM.

**Must hold:** C23. SSR payload contains the shell wrapping + Flight seam; client bundle ships the component; post-hydration DOM contains the nav.

**Severity if regressed:** Nav not rendering post-hydration — Severity High (complete broken surface). Nav rendering in raw SSR HTML — Severity Medium (suggests `"use client"` was silently removed or the component is in the server graph; would also likely cause hydration warnings).

### S15 — Modifier-keyed click fallthrough (P1)

**Pre-state:** shape B; desktop Chrome.

**Steps:**
1. Cmd+click (macOS) or Ctrl+click (Windows) on `Shared access`. Confirm: a new background tab opens at `/family-vault/sophia#section-shared-access`. Telemetry does **not** emit (`window.__telemetryEvents.length` unchanged).
2. Shift+click on `Medical records`. Confirm: a new window / tab opens at the corresponding URL. No telemetry emission.
3. Middle-click (mouse-wheel press) on `Health basics`. Confirm: new background tab. No telemetry emission.
4. Alt+click (macOS: Option+click) on `Profile notes`. Confirm: browser may trigger a download prompt (depending on Chrome version). No telemetry emission.
5. Repeat on Safari macOS and Firefox Windows (where modifier behaviour differs slightly).

**Must hold:** C11. Modifier keys bypass the handler's `preventDefault`; native behaviour proceeds; no telemetry.

**Severity if regressed:** `preventDefault` firing on modifier-keyed click — Severity High.

### S16 — Registry-length-parity invariant re-verification (P0)

**Pre-state:** fresh reload with Network throttled to `Slow 3G`.

**Steps:**
1. During the suspense window, count the dashed-border placeholder cards in the sections area. Must equal 6.
2. After hydration, count the `<li>` children in the nav. Must equal 6.
3. In DevTools Console, check `getOrderedProfileSections()` length via React DevTools inspection of `<ProfileDetailShell>`'s `sections` prop — must equal 6.
4. Check the `SECTION_NAV_ACTION_IDS` enum length by clicking each nav item in turn and counting distinct `view-section-*` ids emitted — must equal 6.

**Must hold:** C18. Four-term chain holds at N = 6.

**Severity if regressed:** Any term diverges — Severity High.

---

## 5. Findings template

| Field | Notes |
|---|---|
| **Scenario** | S1 / S2 / … / S16 |
| **Contract** | C1 / C2 / … / C25 |
| **Device + OS + browser + viewport** | e.g. iPhone 13 Pro / iOS 17.2 / Safari / 375 × 812 portrait |
| **Assistive tech (if any)** | VoiceOver iOS / NVDA Windows / TalkBack Android / JAWS Windows / none |
| **Steps to reproduce** | Numbered |
| **Expected** | From §1 / §4 |
| **Actual** | What the tester saw |
| **Severity** | High / Medium / Low (definitions below) |
| **Screenshot / recording** | Path to capture |
| **Jira follow-up** | Link once filed |

### Severity definitions

- **High** — ship-blocker. Contract items C1–C25 require this to hold. Missing landmark, wrong ARIA, broken scrollspy, telemetry regression, hydration warning, layout collapse.
- **Medium** — ship-acceptable with follow-up. Visual polish, minor AT quirk, smooth-scroll-over-reduce-motion, client chunk missing but nav functional.
- **Low** — polish. Glyph fallback on stripped-down Windows fonts, brief cosmetic jitter during rapid viewport resize, landmark-rotor ordering that differs from expected but doesn't break navigation.

---

## 6. Sign-off / exit criteria

**Ship gate:**
- Every **P0** cell in the device / browser / AT matrix passes every Severity-High check for every scenario S1–S13 and S16.
- **P1** Severity-High failures may ship with a filed follow-up ticket **only if** the workaround is documented and the moderator accepts.
- **P2** failures are logged and deferred by default.

**Plan-author sign-off:**
- [ ] §1 contract items C1–C25 trace 1:1 to PD-896 §9 acceptance gates.
- [ ] §2 matrix mirrors PD-891 / PD-888 environment baseline.
- [ ] §3 setup includes the JS probes for state, telemetry, and scroll-position tracking.
- [ ] §4 scenarios cover structural (S1–S4), behavioural (S5–S9), accessibility (S10–S11), responsive (S12), gate-sweep (S13, S16), and platform-risk (S14–S15) concerns.
- [ ] §5 findings template ready for tester population.

**Physical-device execution status:**
- **Pending.** The automated / source-level gates are verified (PD-895 + PD-899 close-out comments capture them). Physical-device cross-browser execution is owed by the assignee before PD-894 parent roll-up. Log each cell's pass / fail in a shared spreadsheet linked from the PD-897 Jira ticket.

**Moderator sign-off (post-execution):**
- [ ] Every P0 cell green on scenarios S1–S13 and S16.
- [ ] P1 cells green or followed-up.
- [ ] Findings spreadsheet attached to PD-897 Jira.
- [ ] PD-897 transitioned to Done.

---

## 7. Regression gates for future tickets

Tickets that extend or retire this surface must re-run the subset of PD-897 scenarios listed below. The full plan runs only on (a) the first post-PD-894 ticket that touches `ProfileSectionNav.tsx`, `tab-navigation-copy.ts`, or `hero-telemetry.ts`, or (b) any ticket that mutates the `PROFILE_SECTIONS` registry shape.

| Future ticket class | Scenarios to re-run | Reason |
|---|---|---|
| **PD-898 §3 Recipe A** — add a new registry entry | S1 (new item count), S5 (scrollspy of new section), S7 (deep-link for new id), S9 (new telemetry id), S13 (banned-strings in new label), S16 (invariant at N = 7) | Five of the six sides of the invariant chain mutate. |
| **PD-898 §3 Recipe C** — upgrade to WAI-ARIA Tabs pattern | Full plan | Full semantic / keyboard / telemetry rewrite. |
| **PD-898 §3 Recipe D** — wire analytics vendor | S9 only | Telemetry payload shape is preserved; only the sink changes. |
| **PD-898 §3 Recipe E** — add tablet drawer variant | S3 (new landmark if any), S12 (new breakpoint behaviour), S10 / S11 (keyboard + AT of disclosure pattern) | Layout + AT contract extension. |
| **Copy amendment** to `TAB_NAVIGATION_COPY` | S4, S13 | Microcopy parity. |

---

## 8. Change log

| Date | Change | Ticket |
|---|---|---|
| 2026-04-21 | Authored. Initial plan covering PD-895 (presentational scaffold) + PD-899 (switching logic). | PD-897 |

Future edits should append a row here and cite the ticket that motivated the change.
