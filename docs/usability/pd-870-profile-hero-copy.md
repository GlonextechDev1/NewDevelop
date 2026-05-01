# PD-870 — Profile Hero Header: Microcopy & Guidance

> **Parent story:** [PD-869 — Task 9.2 Build Profile Hero Header](https://glonextech.atlassian.net/browse/PD-869) (under [PD-851 — DAY 9 Profile Detail Page Part 1](https://glonextech.atlassian.net/browse/PD-851))
> **Subtask:** [PD-870 — Write Microcopy and Guidance for Profile Hero Header](https://glonextech.atlassian.net/browse/PD-870)
> **Downstream tickets:**
> - [PD-871 — Implement Profile Hero Header UI Components](https://glonextech.atlassian.net/browse/PD-871)
> - [PD-872 — Integrate Quick Action Button Functionality](https://glonextech.atlassian.net/browse/PD-872)
> - [PD-873 — Test Profile Hero Header Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-873)
> - [PD-874 — Document Profile Hero Header Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-874)
>
> **Upstream context:**
> - [PD-864 — Profile detail page structure design](../architecture/pd-864-profile-detail-page-structure.md) (ADR-2 — `hero` slot; ADR-6 — h1 lives in hero; §6 — banned strings)
> - [PD-867 — Profile detail implementation reference](../architecture/pd-867-profile-detail-implementation.md) (file inventory + extension recipes that PD-871 will follow)
> - PD-865 (shipped) — `ProfileHero.tsx` already renders avatar, h1, relationship, release-readiness pill, "Just created" pill, freshly-created note. **PD-869 extends this surface; it does not replace it.**
> - PD-866 (shipped) — DTO + mapper + TanStack Query layer. PD-871 will extend `ProfileDto` and `DetailProfile` to surface `age` + `dob` (currently missing — see §3).
> - [PD-833 — Release Key intro copy](./pd-833-release-key-intro-copy.md) §5 — wizard tone rules. **No exclamation marks. No emojis. Sentence case. Present-active register.** The hero inherits these rules verbatim.
> - [PD-806 — Skip-for-now design](../architecture/pd-806-skip-for-now-design.md) — declarative-only precedent. The hero's unbuilt actions reuse this pattern (see §6).
> - [PD-849 — Success state copy](./pd-849-success-state-copy.md) §4 — three-CTA prioritisation pattern (one primary, secondary supporting). Sets the precedent for action priority signalling that the hero extends to a five-action cluster.
>
> **Sibling microcopy docs (tone anchors):** `RELEASE_READINESS_COPY` (`src/components/family-vault/release-readiness-copy.ts`), `SUCCESS_STATE_COPY`, `REVIEW_STEP_COPY`, `HEALTH_STEP_COPY`, `CONTROL_STEP_COPY` — all module-level constants in `CreateProfileWizard.tsx`. The new `PROFILE_HERO_COPY` constant proposed in this spec slots into the same convention but lives in `src/components/profile-detail/` because the hero is detail-page-scoped, not wizard-scoped.

This document is the **single source of truth** for the Profile Hero Header's microcopy, surface-shape, action-priority, and tone. PD-871 (UI build) consumes the strings, surface-shape decision, and age/DOB display rules. PD-872 (integration) consumes the action specs and v1/v2 destination decisions. PD-873 (cross-device QA) uses the verbatim copy table for microcopy-parity scenarios. PD-874 (docs) preserves the decisions here as ADR-style entries with implementation notes.

---

## 1. What PD-869 must deliver

Verbatim from the PD-869 ticket:

> *This should include:*
> - *profile avatar*
> - *full name*
> - *relationship label*
> - *age / DOB summary*
> - *control / release status*
> - *quick action buttons*
>
> *Quick Actions: Upload Record, Add Health Event, Request Records, Share Profile, Edit Profile*
>
> **AC:** *profile page immediately feels functional and important*

### 1.1 Three governing observations

1. **The hero is a partial-ship, not a greenfield.** PD-865 already landed `ProfileHero.tsx` with the avatar, h1 name (`#profile-hero-heading`), relationship sub-line, release-readiness pill cluster, and the freshly-created note. The PD-869 work is **additive**, not a rebuild. Treating it as a rebuild would risk re-litigating decisions PD-865 already made (e.g., where the h1 lives, how the avatar gradient is derived, whether the "Just created" pill renders next to or below the readiness pill). Those decisions stand. PD-869 only adds the missing pieces.
2. **The AC is a tone gate, not a structural gate.** *"Feels functional and important"* is the test. Functional = every visible button has a deterministic outcome (tap → navigate, tap → open, or tap → declarative-stub explained inline). Important = the hero anchors the page and the actions visually communicate that this profile has agency in the system. **Important is not bombastic.** No exclamation marks, no celebratory copy ("Welcome back!"), no decorative chrome that doesn't serve an action. The wizard tone rules (PD-833 §5) carry through unchanged.
3. **The five quick actions are not equal.** The PD-869 ticket lists them in a flat bullet list, but in practice they have very different v1 readiness profiles: *Upload Record* and *Add Health Event* hit existing routes (`/uploads`, `/timeline`); *Request Records* and *Share Profile* hit existing routes (`/requests`, `/shares`); *Edit Profile* has no destination today. Pretending they're all equivalent (5 identical buttons in a row) would either ship a button that lies (Edit Profile that does nothing) or downgrade the AC ("feels functional" fails on the inert button). The microcopy decisions in §4 + the declarative-only pattern in §6 resolve this without removing any of the five actions from the surface.

### 1.2 Already-shipped inventory (PD-865)

| Element | Source | Verbatim today |
|---|---|---|
| Avatar (gradient + initials) | `ProfileHero.tsx` lines 33–39 | derived from `avatarGradient` + `avatarInitials` |
| Display name (h1) | `ProfileHero.tsx` lines 42–47 | `formatDisplayName(profile)` (firstName + optional lastName) |
| Relationship + nickname sub-line | `ProfileHero.tsx` lines 48–56 | `{relationship} · "nickname"` |
| `Protected` pill | `ProfileHero.tsx` lines 59–61 | `Protected` |
| Release-readiness pill | `ProfileHero.tsx` lines 62–66 | `RELEASE_READINESS_COPY.states[state].summary` |
| `Just created` pill | `ProfileHero.tsx` lines 67–71 | `Just created` |
| Newly-created note | `ProfileHero.tsx` lines 73–78 | `This profile was just created. Add details to bring it to life.` |

### 1.3 Gap inventory (what PD-871/872 must add)

| Element | Status | Owner |
|---|---|---|
| `age` field on `DetailProfile` | ❌ missing | PD-871 (mapper + DTO extension) |
| `dob` field on `DetailProfile` | ❌ missing | PD-871 (mapper + DTO extension) |
| Age / DOB sub-line render | ❌ missing | PD-871 (consumes §3 contract) |
| Quick Action button cluster | ❌ missing | PD-871 (UI), PD-872 (handlers) |
| `PROFILE_HERO_COPY` constant module | ❌ missing | PD-871 (consumes §4 + Appendix B) |
| Disabled / declarative-only action wiring | ❌ missing | PD-872 (consumes §6) |

---

## 2. Surface-shape decision

The five Quick Action buttons need a home. Four shapes were plausible. The decision is **Option C** (sibling card directly below the identity card, both inside the hero slot). The other three were rejected for the reasons in the verdict table.

| # | Shape | What it looks like | Verdict |
|---|---|---|---|
| **A** | **Inline row inside the hero card** — five buttons rendered as the bottom row of `ProfileHero.tsx`'s `Card` | Identity stack (avatar + name + pills + note) and Quick Actions live in one card with a divider between them | ❌ Visually crowded on mobile (the pill row already wraps to 2 lines on `sm`); pushes the "Just created" note below the action cluster which inverts the read order (note explains the *current state*; actions are *next steps*); makes the card too tall for the AC's "anchor" reading |
| **B** | **Separate row above the section nav slot** — Quick Actions become a sibling of the `hero` slot, not part of it | The shell's `hero` slot stays identity-only; a new shell slot or a section-registry entry hosts the actions | ❌ Breaks the `aria-labelledby="profile-hero-heading"` boundary in `ProfileDetailShell.tsx` lines 80–85 — the `<section>` that wraps the hero would no longer cleanly contain the actions; either the actions land outside the heading-labelled section (loses landmark association) or the section grows to include the action cluster (loses the hero's identity focus). Also requires changing `ProfileDetailShellProps` which is out of scope for PD-869. |
| **C** | **Sibling card directly below the identity card, both inside the hero slot** — `ProfileHero` returns a fragment of two stacked Cards: identity card (current PD-865 surface) on top, Quick Actions card below; both inside the `aria-labelledby` section | Visual: two cards with `gap-md` between them; landmark: same `<section aria-labelledby>` boundary; component: one new `ProfileHeroQuickActions.tsx` rendered by `ProfileHero.tsx` as its second child | ✅ **Shipped** |
| **D** | **Sticky utility bar pinned to the top of the page** — Quick Actions render as a horizontal bar above the breadcrumb that follows on scroll | Visual: persistent action ribbon; landmark: own `<nav>` or `<aside>` outside the hero | ❌ Conflates "page chrome" with "profile-scoped actions" (the actions only make sense in the context of the displayed profile; pinning them as page chrome would suggest they're always-available); over-engineered for v1; collides with the existing `protected-topnav` sticky offset (CSS var `--protected-topnav-height` already eats vertical space at the top) |

**Why Option C wins (in one sentence):** keeps the section-landmark contract from PD-864 ADR-6 intact, lets the identity stack stay clean and visually heroic, gives the Quick Actions their own card so action priority can be expressed through layout (not just colour), and is the smallest possible diff to `ProfileDetailShell.tsx` (zero — only `ProfileHero.tsx` changes its return shape).

### 2.1 What Option C implies (the contract for PD-871)

- `ProfileHero.tsx` returns a `<>fragment</>` containing two `<Card>` siblings: the existing identity card (no changes), and a new `<ProfileHeroQuickActions />` card below it.
- The new file `src/components/profile-detail/ProfileHeroQuickActions.tsx` owns the action cluster. It is a **client component** (`"use client"`) because the action handlers (PD-872) need event handlers; the identity card stays a server component.
- The `ProfileHero` component stays a server component. It composes the client `ProfileHeroQuickActions` as a child — Next.js handles the boundary.
- The two cards are visually separated by the parent shell's section's vertical rhythm (`gap-md`), not by an explicit divider inside one card. This is the same pattern used by the family-vault page's hero + grid stack.

---

## 3. Age / DOB display contract

The PD-869 ticket lists *"age / DOB summary"* as a single bullet. In practice these are two values with three render-state branches.

### 3.1 Render rules

```
profile.age present, profile.dob present  →  "{age} years · Born {Mon D, YYYY}"
profile.age present, profile.dob absent   →  "{age} years"
profile.age absent,  profile.dob present  →  "Born {Mon D, YYYY}"
profile.age absent,  profile.dob absent   →  (sub-line not rendered)
```

The age / DOB sub-line renders **immediately below the relationship sub-line** (currently lines 48–56 of `ProfileHero.tsx`). Same `<p>` tag style (`text-sm text-foreground-secondary`); `mt-xs` spacing.

### 3.2 Format rules

- **Age unit string is `years` (lowercase, plural always)** — never `yrs`, never `years old`. The plural reads correctly for any non-zero integer; for `age === 1` we still render `1 years` because the design grammar treats *years* as a unit label, not a count noun. (Verified against PD-833 §5 register: present-active and unit-label-as-unit-string is consistent with the wizard's `Step 3 of 5` rather than `Step 3 out of 5`.) **Edge case:** `age === 0` (under-1-year-old infants) renders `Less than 1 year` instead — see §3.3.
- **DOB format is `Born {Month} {D}, {YYYY}`** — full month name, no leading zero on the day, four-digit year. Example: `Born Mar 14, 1984` → renders as `Born March 14, 1984`. Implementation hint: `Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(dob))` produces this exactly. The locale is hardcoded to `en-US` in v1 (matches the rest of the wizard and family-vault); locale-aware formatting is a v2 concern documented in the PD-867 known-limitations section.
- **Separator between age and DOB is a middle dot with surrounding spaces (`{nbsp}·{nbsp}`)** — same separator pattern used by the existing relationship + nickname sub-line on line 52 of `ProfileHero.tsx`. Reuse the `{" · "}` literal verbatim for visual parity.

### 3.3 Edge cases

| Case | Input | Render | Rationale |
|---|---|---|---|
| Standard adult | `age=42, dob="1984-03-14"` | `42 years · Born March 14, 1984` | Default path |
| Adult, no DOB | `age=42, dob=null` | `42 years` | Many seeded profiles in `_mocks/profile-fixtures.ts` have null DOB |
| Under 1 year | `age=0, dob="2025-09-12"` | `Less than 1 year · Born September 12, 2025` | Avoids the awkward `0 years` literal; matches how parents describe infant ages |
| Centenarian | `age=104, dob="1921-08-02"` | `104 years · Born August 2, 1921` | No upper bound special-case; the format scales |
| Future DOB (data error) | `age=-2, dob="2027-01-01"` | `(sub-line not rendered)` | Defensive: a negative age or future DOB is upstream data corruption; rendering nothing is safer than rendering nonsense. The mapper (PD-871) computes `age` from `dob` server-side; if upstream returns garbage, the sub-line silently disappears. No error state surfaced to the user — a 42-year-old briefly seeing nothing is better than seeing `-2 years` |
| DOB only, no age | `age=null, dob="1984-03-14"` | `Born March 14, 1984` | Year-only scenarios get covered by the DTO's `dob: string \| null` shape — if backend returns just `"1984"`, the mapper renders it as `Born January 1, 1984` (the default JS Date parse for year-only strings). PD-871 defensively guards against year-only input by falling back to `Born 1984` when the parsed date's month/day are both `0/1`. Explicit format guard is in Appendix B note B.4 |

### 3.4 Why both, not one

Other surfaces in the product render only `age` (family-vault grid card) or only `dob` (legal/identity surfaces — none in v1). The hero is the **identity surface** — it's the one place where both values together communicate "this is the human you're managing health for." Showing only age reads as clinical; showing only DOB reads as legal-form-ish. The middle-dot composition reads as natural-language identity.

The `· Born` prefix is what makes the DOB read as natural. `42 years · March 14, 1984` would read as *the date of something else that happened*. `42 years · Born March 14, 1984` reads as a single identity claim.

---

## 4. The five Quick Action specs

For each action: **label** (verbatim, sentence case), **ARIA label** (verbose form for screen readers), **icon** (lucide-react name), **intent** (navigate / declarative-stub / open-modal), **v1 destination**, **v2 destination**, **disabled-state copy** (if any).

### 4.1 Action 1 — Upload Record

| Field | Value |
|---|---|
| Label | `Upload record` |
| ARIA label | `Upload a health record for {profile.firstName}` |
| Icon | `Upload` (lucide-react) |
| Intent | `navigate` |
| v1 destination | `ROUTES.uploads` (`/uploads`) — global uploads page; profile-scoping is a v2 enhancement |
| v2 destination | `/uploads?profile={profile.id}` (uploads page filters to this profile) — owned by the future uploads team |
| Disabled? | Never disabled in v1 — the destination always exists |
| v1 priority | **Primary** (see §4.6) |

**Why primary:** Upload is the highest-frequency action a user performs on the detail page (per the PD-846 trust message: *"upload records, track health events, and securely share with caregivers"* — upload comes first). It's also the only action that creates new data; the others manipulate existing state.

### 4.2 Action 2 — Add Health Event

| Field | Value |
|---|---|
| Label | `Add health event` |
| ARIA label | `Add a health event to {profile.firstName}'s timeline` |
| Icon | `CalendarPlus` (lucide-react) |
| Intent | `navigate` |
| v1 destination | `ROUTES.timeline` (`/timeline`) — global timeline page |
| v2 destination | `/timeline?profile={profile.id}&action=add` (timeline page opens its add-event drawer pre-scoped to this profile) |
| Disabled? | Never disabled in v1 |
| v1 priority | Secondary |

**Why secondary, not primary:** Add Health Event is a higher-cognitive-cost action than Upload (the user has to compose / type the event; Upload is a drag-drop-go path). On a hero that the user just landed on, the primary action should reflect the most-likely intent, which for return visits is "I have a new document to file" not "I'm composing a structured event." Add Health Event stays prominent (secondary) but not primary.

### 4.3 Action 3 — Request Records

| Field | Value |
|---|---|
| Label | `Request records` |
| ARIA label | `Request records from a provider for {profile.firstName}` |
| Icon | `FileSearch` (lucide-react) |
| Intent | `navigate` |
| v1 destination | `ROUTES.requests` (`/requests`) — global requests inbox |
| v2 destination | `/requests/new?profile={profile.id}` (request flow pre-scoped to this profile) |
| Disabled? | Never disabled in v1 |
| v1 priority | Tertiary |

**Why tertiary, not secondary:** Request Records is a *workflow-initiating* action (user goes elsewhere to fill a multi-step form). It's lower-frequency and higher-friction than Upload / Add Event. It belongs in the action cluster (the AC requires it) but earns its place behind the two more-common actions.

### 4.4 Action 4 — Share Profile

| Field | Value |
|---|---|
| Label | `Share profile` |
| ARIA label | `Share {profile.firstName}'s profile securely with a caregiver or provider` |
| Icon | `Share2` (lucide-react) |
| Intent | `navigate` |
| v1 destination | `ROUTES.shares` (`/shares`) — global shares management |
| v2 destination | `/shares/new?profile={profile.id}` (share flow pre-scoped to this profile) |
| Disabled? | **Disabled when `profile.profileType === "care-managed"` AND `profile.releaseReadinessState === "childManaged"`** — see §4.4.1 |
| v1 priority | Tertiary |

#### 4.4.1 Why Share Profile can be disabled

A share grants a third party access to the profile's data. For a **child** (where the parent is the legal guardian) and for a **care-managed** profile (where access is already actively gated by the parent / caregiver), creating a *new* share without a guardian-flow review step is product-unsafe. Rather than ship the guardian-flow review step in v1 (out of scope), v1 disables the Share Profile action on those two profile shapes.

The disabled-state copy:

```
Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.
```

This copy renders as a tooltip on hover/focus of the disabled button. The button still renders (the AC requires all five actions to be visible) but the click handler is a no-op and the visual state communicates unavailability.

The string `Manage sharing from the guardian's profile` is a *deferral statement*, not a `Coming soon` lie — the guardian's profile *does* have an unrestricted Share Profile action available in v1; the user can act on this guidance immediately.

### 4.5 Action 5 — Edit Profile

| Field | Value |
|---|---|
| Label | `Edit profile` |
| ARIA label | `Edit {profile.firstName}'s profile details` |
| Icon | `Pencil` (lucide-react) |
| Intent | `declarative-stub` |
| v1 destination | None — see §6 |
| v2 destination | Opens an in-place edit drawer (parallel to the Create Profile wizard); the drawer is owned by a future Block (likely PD-880-ish) |
| Disabled? | Never disabled in v1 — but tap behaviour is declarative-only |
| v1 priority | Tertiary |

**Why declarative-stub, not disabled:** A disabled Edit Profile button reads as *"this profile cannot be edited,"* which is functionally false (the user *can* edit, they just have to do it through a different surface today — the wizard's Edit-from-Review path covers some fields). A declarative-stub button reads as *"editing exists, the in-place flow is in progress"* — which is true. The stub's behaviour is specified in §6.

### 4.6 Action priority summary

| Action | Priority | Rendered as |
|---|---|---|
| Upload Record | **Primary** | `<Button variant="primary">` with filled background |
| Add Health Event | Secondary | `<Button variant="secondary">` with subtle background |
| Request Records | Tertiary | `<Button variant="ghost">` with no background, only icon + label |
| Share Profile | Tertiary | `<Button variant="ghost">` |
| Edit Profile | Tertiary | `<Button variant="ghost">` |

The 1+1+3 hierarchy mirrors PD-849's three-CTA pattern (one primary + two supporting) but extends it to five — same principle: the user's eye lands on primary first, then sweeps the secondaries. Three identical-priority tertiaries are acceptable because they're visually compact (icon + short label) and the user reaches them by sweeping past the primary, not by choosing among five equal-weight options.

### 4.7 Layout

- **Mobile (`< 640px`):** vertical stack, primary action on top, full-width buttons. Order: Upload → Add Event → Request → Share → Edit.
- **Tablet (`640px–1024px`):** primary + secondary on top row (50/50), three tertiaries on second row (33/33/33).
- **Desktop (`≥ 1024px`):** all five inline in one row; primary takes natural width (no flex-grow), secondaries and tertiaries share the remaining row.

Order is **fixed** across breakpoints (Upload, Add Event, Request, Share, Edit). Reordering by breakpoint would break the user's muscle memory across devices.

---

## 5. Tone & language rules

### 5.1 Inherited (PD-833 §5)

These rules apply unchanged to the hero:

- **No exclamation marks.** Anywhere. Including ARIA labels.
- **No emojis.** Anywhere. Visual decoration is the icon system's job, not the copy's.
- **Sentence case for labels.** `Upload record`, not `Upload Record`. The PD-869 ticket spells the actions in title case ("Upload Record", "Add Health Event"); we depart from the ticket to honour the wizard convention. PD-873 will reflect this departure in the QA plan's microcopy-parity scenario.
- **Present-active register.** `Upload record` (verb-first, present-active), not `Records can be uploaded` (passive) or `Uploading records` (gerund).

### 5.2 Hero-specific additions

- **Action labels are 2–3 words max.** Single-word labels (`Upload`) read as system-actions, not user-actions; four-word labels (`Upload a health record`) crowd the button at narrow widths. Two-word and three-word labels hit the readability sweet spot.
- **The word *Manage* is banned in action labels.** `Manage records`, `Manage sharing`, `Manage profile` — all reject. `Manage` is a non-action verb (it doesn't tell the user *what specifically* will happen on tap). Use the specific verb instead: `Upload`, `Add`, `Share`, `Edit`. *Manage* is acceptable in the disabled-state tooltip body (`Manage sharing from the guardian's profile`) where it's pointing at a different surface, not naming the action.
- **ARIA labels include the profile's first name.** `Upload a health record for Sophia` — gives screen readers context that the page-level `<h1>` would otherwise have to provide via association. The first name is short enough to repeat in five ARIA labels without becoming verbose.
- **Disabled-state copy never uses *Coming soon*.** Banned per PD-864 §6; see §6 for the declarative-only alternative.

---

## 6. Disabled / unbuilt action pattern

This section governs the v1 behaviour of `Edit Profile` (§4.5) and any future hero action whose v1 destination doesn't exist.

### 6.1 The pattern (extends PD-806's Skip-for-now precedent)

Three constraints, two from PD-806 and one new for v1 hero context:

1. **The action button still renders.** The AC requires all five actions to be visible. Hiding `Edit Profile` because its destination isn't built would silently drop a documented capability; users would have no way to know the surface exists at all.
2. **The label never lies.** `Edit profile` is what the button does (eventually). It is not labelled `Coming soon`, `Edit profile (coming soon)`, `Coming in v2`, or any variant. Banned strings list (Appendix A) enforces this.
3. **The tap has a deterministic outcome.** Clicking a button that does *visibly nothing* is the worst possible UX — the user doesn't know if they missed, if it's broken, or if they need to wait. The declarative-stub pattern requires a visible response on tap.

### 6.2 Declarative-stub mechanics for `Edit Profile`

**On tap:**

1. The button's onClick handler fires `console.info("[ProfileHeroQuickActions] Edit Profile invoked for", profile.id)` (logged for engineering; invisible to users).
2. A non-blocking inline message appears below the action cluster:

   ```
   In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.
   ```

3. The message persists for 6 seconds, then fades out. Only one stub message renders at a time (re-tapping resets the timer).
4. The message uses the existing `Card` chrome with subtle styling — it is *not* a toast, *not* a modal, *not* an alert. It's a quiet acknowledgment.

**Why this and not a toast:** Toasts are reserved for transient confirmation of *completed actions* (per the design system's tonal hierarchy). Edit Profile's stub is not a confirmation — it's a deferral explanation. A toast would communicate "your edit succeeded" which is the opposite of what happened. The inline card on the hero says "we heard you, here's what's available today."

**Why the message body and not just a tooltip:** Tooltips are discovered on hover/focus, not on tap. The whole point of the declarative-stub pattern is that the user *did tap* — they've already committed the gesture. They deserve a tap-response, not a hover-response.

### 6.3 Future scope for declarative-stub

When PD-880-ish ships the in-place edit drawer, the only change is to `ProfileHeroQuickActions.tsx`'s `Edit Profile` onClick handler — the label, ARIA, icon, and surface position do not change. The stub message renders nothing once the v2 destination exists.

---

## 7. Acceptance gate

PD-871 / PD-872 / PD-873 must verify against this checklist before transitioning to Done. The checklist mirrors the parity gate established in PD-849 §7.

### 7.1 PD-871 (UI implementation) parity gate

- [ ] `DetailProfile` extended with `age?: number` and `dob?: string` (defensive optional types — the upstream resolver may not always populate them).
- [ ] `ProfileDto` schema (`src/lib/dto/profile.ts`) extended with `age` and `dob` matching PD-866's snake_case convention (`age: z.number().int().nullable()`, `dob: z.string().nullable()`).
- [ ] `toDetailProfile` mapper updated to surface both fields with the under-1-year guard from §3.3.
- [ ] `ProfileHero.tsx` renders the age / DOB sub-line per §3.1 with the format from §3.2.
- [ ] `src/components/profile-detail/ProfileHeroQuickActions.tsx` exists as a `"use client"` component.
- [ ] `ProfileHero.tsx` returns a fragment of two cards: identity (unchanged from PD-865) + Quick Actions.
- [ ] All five action labels match Appendix B verbatim.
- [ ] All five ARIA labels match Appendix B verbatim, with `{firstName}` interpolated from the prop.
- [ ] Action priority styling matches §4.6 (primary / secondary / ghost variants).
- [ ] Layout matches §4.7 across the three breakpoints.
- [ ] Mock fixtures (`src/lib/api/_mocks/profile-fixtures.ts`) seed `age` + `dob` for at least four of the seven canonical profiles (one with both, one with age-only, one with dob-only, one with neither — gives PD-873 fixtures for every render-state branch).

### 7.2 PD-872 (integration) parity gate

- [ ] `Upload Record` → `Link` to `ROUTES.uploads` (no query params in v1).
- [ ] `Add Health Event` → `Link` to `ROUTES.timeline`.
- [ ] `Request Records` → `Link` to `ROUTES.requests`.
- [ ] `Share Profile` → conditional: enabled `Link` to `ROUTES.shares` for adult profiles; disabled `<button>` (with tooltip body from §4.4.1) for `child` and `care-managed` profiles whose readiness state is `childManaged`.
- [ ] `Edit Profile` → declarative-stub per §6.2 (button + 6-second inline card + console.info).
- [ ] Disabled `Share Profile` button uses `aria-disabled="true"` (not just `disabled` — keyboard focus must reach it for the tooltip to read).
- [ ] All `Link` actions render with `prefetch={false}` per the family-vault grid convention (avoids prefetching the entire global uploads/timeline route just because the user landed on a profile).

### 7.3 PD-873 (cross-device QA plan) parity gate

- [ ] Microcopy-parity scenario lists every string from Appendix B verbatim and tests for any deviation.
- [ ] Banned-strings sweep extends Appendix A.
- [ ] Disabled `Share Profile` scenario covers both seeded child + seeded care-managed fixtures.
- [ ] Declarative-stub scenario covers `Edit Profile`'s tap → message → fadeout cycle (with a reduced-motion variant that disables the fade).
- [ ] Age / DOB rendering scenario covers all four branches from §3.1 (using the four mock fixtures from PD-871's parity gate).
- [ ] Action priority scenario verifies the 1+1+3 visual hierarchy on all three breakpoints.

### 7.4 PD-874 (documentation) parity gate

- [ ] Documents the `PROFILE_HERO_COPY` constant location, shape, and consumer list.
- [ ] Documents the declarative-stub pattern as a reusable extension recipe for future hero actions.
- [ ] Documents the age / DOB display contract for future locale work (v2 i18n).
- [ ] Cross-links to this doc, PD-864, and PD-867.

---

## Appendix A — Banned strings (extends PD-864 §6)

In addition to the strings already banned by PD-864 §6 on the detail page (`Coming soon`, `coming soon`, `TODO`, `TBD`, `FIXME`, `Profile #<id>`, `Loading…`):

- `Coming in v2`, `Coming in version 2`, `Future release`, `Soon` — variants of the banned `Coming soon` family. Catch all temporal-deferral language.
- `Manage` as the **first word of an action label** (e.g., `Manage records`, `Manage profile`, `Manage sharing`). Allowed in body copy and tooltip explanations where it points at a different surface.
- `Click here`, `Tap here`, `Click to upload`, `Tap to upload` — gesture-instructional copy. The button's affordance is the gesture instruction; the label is for what happens *after* the gesture.
- `Upload Record`, `Add Health Event`, `Request Records`, `Share Profile`, `Edit Profile` — the **title-case** versions of the action labels. The PD-869 ticket spells them title case; we ship sentence case. Banning the title-case strings prevents future contributors from re-introducing them by copying from the ticket.
- `Welcome back`, `Hello again`, `Hi {firstName}` — celebratory / greeting copy. The hero is an identity surface, not a greeting card.
- `Edit (coming soon)`, `Edit (in progress)`, `Edit — beta` — parenthetical-state-suffix labels. The declarative-stub pattern in §6 covers the deferral; the label itself stays clean.
- `0 years` — under-1-year-old infants render `Less than 1 year` per §3.3.
- `Born on {date}`, `DOB: {date}`, `Date of birth: {date}` — variants of the DOB sub-line. The shipped string is `Born {Mon D, YYYY}` per §3.2.
- `Years old` (as in `42 Years Old`) — title-case + redundant qualifier. Shipped string is `42 years` per §3.2.

---

## Appendix B — Verbatim copy table (ready for `PROFILE_HERO_COPY`)

This is the canonical string table. PD-871 should copy it into `src/components/profile-detail/profile-hero-copy.ts` (note: not inside `ProfileHero.tsx` directly — separate module so it can be imported by PD-873's QA plan and PD-874's docs without dragging the hero component into their import graph).

```typescript
export const PROFILE_HERO_COPY = {
  ageDob: {
    yearsUnit: "years",
    underOneYear: "Less than 1 year",
    bornPrefix: "Born",
    separator: " · ",
  },
  actions: {
    uploadRecord: {
      label: "Upload record",
      ariaTemplate: "Upload a health record for {firstName}",
    },
    addHealthEvent: {
      label: "Add health event",
      ariaTemplate: "Add a health event to {firstName}'s timeline",
    },
    requestRecords: {
      label: "Request records",
      ariaTemplate: "Request records from a provider for {firstName}",
    },
    shareProfile: {
      label: "Share profile",
      ariaTemplate:
        "Share {firstName}'s profile securely with a caregiver or provider",
      disabledTooltip:
        "Share is unavailable for guardian-managed profiles. Manage sharing from the guardian's profile.",
    },
    editProfile: {
      label: "Edit profile",
      ariaTemplate: "Edit {firstName}'s profile details",
      stubMessage:
        "In-place editing is on the way. For now, you can edit some details by re-opening the wizard from Family Vault.",
    },
  },
} as const;

export type ProfileHeroCopy = typeof PROFILE_HERO_COPY;
```

### Appendix B notes

- **B.1** — `ariaTemplate` uses the literal token `{firstName}` for interpolation. PD-871 should provide a small `interpolate(template, { firstName })` helper, not `String.replace` directly (the helper centralises the future locale-aware case where `firstName` may need transformation). A 4-line helper is enough.
- **B.2** — `separator` is `" · "` with surrounding regular spaces (not non-breaking). PD-865's existing relationship sub-line uses regular spaces, and the hero's wrapping behaviour is correct on narrow viewports — keeping parity preserves that behaviour.
- **B.3** — `disabledTooltip` and `stubMessage` are **full sentences** (start with capital, end with period). All other strings (labels) are noun-phrases (no terminal punctuation). This is the same convention PD-833 / PD-849 use.
- **B.4** — The DOB format string is **not** in the constant — it's a `Intl.DateTimeFormat` call site. PD-871 should add a `formatBornDate(dob: string): string` helper next to `formatDisplayName` in `ProfileHero.tsx` (or in a sibling `format.ts` if more formatters land later). The helper guards against year-only input by checking the parsed Date's month + day; if both are January 1st *and* the input string was 4 characters, fall back to `"Born {YYYY}"`.
- **B.5** — Profile-type → Share-disabled mapping is computed in `ProfileHeroQuickActions.tsx`, not in this constant. Constant stays presentation-only; behaviour stays in the component.

---

## Change log

| Date | Jira | Change |
|---|---|---|
| 2026-04-19 | PD-870 | Initial draft. Surface-shape decision (Option C — sibling card inside hero slot). Five action specs with priority hierarchy. Age / DOB display contract with 6 edge cases. Declarative-stub pattern for `Edit Profile`. Banned-strings extension. Verbatim copy table for `PROFILE_HERO_COPY`. |
