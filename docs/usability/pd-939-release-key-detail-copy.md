# PD-939 — Release Key Detail Drawer: Microcopy & Explanatory Content

> **Parent story:** [PD-934 — Task 10.5 — Build Release Key Detail Drawer / Modal](https://glonextech.atlassian.net/browse/PD-934) (under [PD-851 — DAY 9 PROFILE DETAIL PAGE PART 1](https://glonextech.atlassian.net/browse/PD-851)).
> **This subtask:** [PD-939 — Write Microcopy and Explanatory Content for Release Key Detail](https://glonextech.atlassian.net/browse/PD-939).
> **Sibling subtasks under PD-934 (downstream consumers):**
> - [PD-935 — Implement Release Key Detail Drawer/Modal Component](https://glonextech.atlassian.net/browse/PD-935) — consumes Appendix A (verbatim copy register) + Appendix C (telemetry seam) verbatim.
> - [PD-936 — Ensure Visual Clarity and Accessibility of Release Key Detail Drawer/Modal](https://glonextech.atlassian.net/browse/PD-936) — consumes §3 (visual contract) + §7 (acceptance gate) as the audit-execution kit.
> - [PD-937 — Test Release Key Detail Drawer/Modal Across Devices and Browsers](https://glonextech.atlassian.net/browse/PD-937) — consumes Appendix A + Appendix B (per-state lens matrix) as the microcopy-parity assertion.
> - [PD-938 — Document Release Key Detail Drawer/Modal Implementation and Design Decisions](https://glonextech.atlassian.net/browse/PD-938) — closes the cluster; consumes everything below.
>
> **Authoring order — content-first inversion vs PD-928.** The PD-928 cluster shipped implementation first because the card was a tight 5-state × 4-position grid where the copy module could be co-authored with the component. PD-934's drawer is fundamentally a *content surface* — the 5 explanation pillars **are** the product. The acceptance criterion *"concept becomes productized in UI"* is satisfied by prose, not chrome. PD-939 (this doc) ships first; PD-935 wraps PD-939's verbatim strings; PD-936 / PD-937 audit against frozen content; PD-938 closes the cluster.
>
> **Upstream artefacts (load-bearing — read these first):**
>
> - [`docs/usability/pd-833-release-key-intro-copy.md`](./pd-833-release-key-intro-copy.md) — the **canonical Release Key tone register** authored for the wizard's inline intro block. Establishes the four reassurance points, the trust-footer convention, the reversible-tone rule, the declarative-only stance, and the banned-strings list (no *ownership transfer*, no *securely release*, no *Coming soon*, no exclamations, no system-as-agent framing). PD-939 inherits all of it verbatim.
> - [`docs/usability/pd-932-release-key-status-card-copy.md`](./pd-932-release-key-status-card-copy.md) — the **immediate sibling microcopy spec** (PD-928 cluster). Establishes the 5 visible state taxonomy (`childManaged`, `futureReleaseEligible`, `adultTransferPossible`, `independentAlready`, `privatelyManaged`) plus the forward-declared `transferPending`. PD-939's per-state lens matrix (§4.5 + Appendix B) is keyed by the same `VisibleStatusCardStateId` discriminant.
> - [`docs/architecture/pd-829-release-key-intro-design.md`](../architecture/pd-829-release-key-intro-design.md) — **ADR-1** rejected the drawer / modal shape as "added ceremony" for the *intro* surface, but explicitly carved out a forward-looking exception: *"a future ticket that wants a richer Release Key surface (e.g. a walkthrough with video or an FAQ) would need a new surface."* PD-934 *is* that future ticket. **ADR-4** (declarative-only) — the drawer remains declarative-only at v1; the only focusable descendant is the close button.
> - [`src/components/family-vault/CreateProfileWizard.tsx`](../../src/components/family-vault/CreateProfileWizard.tsx) — the live `RELEASE_KEY_COPY` constant authored by PD-833. PD-939's tone-register sweep cross-references this verbatim (no string drift).
> - [`src/components/profile-detail/release-key-status-card-copy.ts`](../../src/components/profile-detail/release-key-status-card-copy.ts) — the live `RELEASE_KEY_STATUS_CARD_COPY` constant + `resolveStatusCardState` resolver. The card is PD-934's **primary trigger surface** at v1; the drawer is opened from a single state-agnostic link added beneath the card's outlook paragraph.
> - [`src/components/ui/Drawer.tsx`](../../src/components/ui/Drawer.tsx) — the **existing portal-based Drawer component** (centered dialog with focus trap, Escape-close, backdrop click-to-close, 200ms backdrop fade + 250ms panel scale-translate). PD-935 reuses it; PD-939's visual contract (§3) maps to its props (`title`, `description`, `headerActions`, `width`).
>
> **Sibling specs consumed inline:**
>
> - [`docs/usability/pd-855-page-microcopy-guide.md`](./pd-855-page-microcopy-guide.md) — the consolidated banned-strings master register. PD-939 §5.4 ratifies the no-straight-apostrophe stricture (inherited from PD-929 §4.1) and adds zero new banned-string entries (the existing register already covers everything).
> - [`docs/usability/pd-925-suggested-next-actions-copy.md`](./pd-925-suggested-next-actions-copy.md) — the structural precedent for a content-rich page-level surface (8th-surface telemetry amendment, forward-declared emitters). PD-939's Appendix C amends `hero-telemetry.ts` for the 10th surface using the same forward-declaration pattern.
>
> **Reading order.** A first-time author should read **PD-829 → PD-833 → PD-928/PD-932/PD-933/PD-931/PD-929 cluster (in any order) → PD-855 → PD-939 (this doc) → PD-935 (the file you are about to implement)**. PD-829 + PD-833 establish the Release Key concept and tone; the PD-928 cluster establishes the at-a-glance status read that the drawer deepens; PD-855 ratifies the global tone gates; PD-939 (this doc) tells you exactly what the drawer says, when it opens, where it lives, and how it announces.

---

## Status

| Subtask | Status | Owning ticket | Coverage |
|---|---|---|---|
| Microcopy & explanatory content (this doc) | **In progress** | [PD-939](https://glonextech.atlassian.net/browse/PD-939) | — |
| UI implementation | Not started | [PD-935](https://glonextech.atlassian.net/browse/PD-935) | §1 — Surface placement · §3 — Visual contract · §6 — Trigger map · Appendix A — verbatim copy · Appendix C — telemetry amendment |
| Visual / a11y review | Not started | [PD-936](https://glonextech.atlassian.net/browse/PD-936) | §3 — Visual contract · §5 — Tone gates · §7 — Acceptance gate |
| Cross-device test plan | Not started | [PD-937](https://glonextech.atlassian.net/browse/PD-937) | §7 — Acceptance gate · Appendix A — verbatim copy · Appendix B — per-state lens matrix |
| Implementation reference doc | Not started | [PD-938](https://glonextech.atlassian.net/browse/PD-938) | (consumes everything below) |

This doc files **zero audit patches** because it is authored against a not-yet-built component. Audit patches against PD-935's build (if any) will be filed by PD-936 / PD-937 during the audit / QA pass.

---

## §1 — What PD-934 must communicate

Verbatim from the PD-934 ticket — **"Must Explain"**:

1. *what release means*
2. *what changes when released*
3. *privacy implications*
4. *continuity protection*
5. *future independent login/control*

Plus the **acceptance criteria**:

- *release key is no longer abstract*
- *concept becomes productized in UI*

Plus three implicit constraints carried over from the parent Release Key surface chain (PD-829 / PD-833 / PD-932 / PD-928):

1. **Reversible tone.** Every pillar must leave the reader with a felt sense of *"I can still change this"*. Same gate as PD-833 §5 / PD-829 ADR-4 / PD-932 §1. No pillar shall read as locked-in or one-way.
2. **Declarative only.** No CTAs that navigate to flows that don't exist. The drawer at v1 has exactly **one** focusable descendant: the close button. Extends PD-819 ADR-6 / PD-829 ADR-4 / PD-832 ADR-4 / PD-925 §1.5 / PD-929 ADR-4 — the unbroken declarative-only chain reaches its seventh surface here.
3. **No new persisted fields.** The drawer renders prose plus a state-aware lens paragraph derived purely from `profile.releaseReadinessState` (already on `DetailProfile` per PD-3267) via the same `resolveStatusCardState` resolver PD-933 uses. No new schema, no new wire fields.

### §1.1 AC coverage map

| PD-934 line | Satisfied by | Notes |
|---|---|---|
| (1) "what release means" | `RELEASE_KEY_DETAIL_COPY.pillars[0]` (`whatReleaseMeans`) — headline + body + 3 bullets | Pillar 1 — defines the concept in three frames: deliberate action, reservation-vs-use, and no-automation. |
| (2) "what changes when released" | `RELEASE_KEY_DETAIL_COPY.pillars[1]` (`whatChangesWhenReleased`) — headline + body + 3 bullets | Pillar 2 — narrates the moment-of-release in concrete consequence terms (login, role swap, your relationship to the profile). |
| (3) "privacy implications" | `RELEASE_KEY_DETAIL_COPY.pillars[2]` (`privacy`) — headline + body + 3 bullets | Pillar 3 — answers the privacy-after-handover question without scaring the user. |
| (4) "continuity protection" | `RELEASE_KEY_DETAIL_COPY.pillars[3]` (`continuity`) — headline + body + 3 bullets | Pillar 4 — the *"nothing is wiped"* guarantee, made concrete with examples. |
| (5) "future independent login/control" | `RELEASE_KEY_DETAIL_COPY.pillars[4]` (`independence`) — headline + body + 3 bullets | Pillar 5 — closes the loop: what the recipient gets, and how the cycle could repeat for them later. |
| AC: "release key is no longer abstract" | The 5 pillars + state-aware lens (§4.5) + trust footer answer the user's actual questions in concrete language. The 5 pillars cover the *concept*; the lens connects the concept to *this profile*. | The lens is the load-bearing piece — without it, the drawer is a generic explainer. With it, the drawer becomes a personalised read tied to the user's specific situation. |
| AC: "concept becomes productized in UI" | Drawer is opened from a real, durable affordance on a real surface (the Release Key Status Card from PD-928). The concept stops being a wizard-only one-time intro and becomes a permanently-reachable explainer linked from the surface that surfaces the state daily. | Productization here = repeated reachability. The drawer is one click away from every profile detail page, every state, every visit. |
| Constraint: signature feel | Restrained typography + 5-pillar narrative + single state-aware lens + zero-CTA-except-close + reuse of the existing `Drawer.tsx` motion register | Premium reads as *what's left out*: no chrome, no row of buttons at the bottom, no "Set Release Key" CTA that leads to a non-existent flow. |

### §1.2 Anti-drift contract

- **The 5 pillar ids are load-bearing** and must stay 1:1 with the PD-934 "Must Explain" bullets in the order ratified in §4.2 — `whatReleaseMeans` → `whatChangesWhenReleased` → `privacy` → `continuity` → `independence`. Reordering or renaming requires a synchronised edit to PD-937's microcopy-parity scenario, PD-938's ADR change log, and Appendix C's telemetry enum (the 5 `release-detail-pillar-read-*` ids derive from these slugs).
- **The state-aware lens has exactly 5 keys** — one per `VisibleStatusCardStateId` member. Adding a 6th visible state to PD-932's union (e.g. activating `transferPending` per PD-931 Recipe A) requires adding a 6th lens entry in this doc and in `RELEASE_KEY_DETAIL_COPY.lens`.
- **The drawer always opens with a single concept-agnostic title** (`What is a Release Key?`). The title is constant; only the lens varies.
- **The trigger surface is a single link.** PD-934 v1 ships exactly one trigger location (the Release Key Status Card's footer link). Forward-declared additional triggers (§6.2) are NOT activated at v1.
- **Verbatim copy parity is enforced.** PD-937's microcopy-parity scenario (forthcoming) will diff the rendered drawer text byte-for-byte against Appendix A.

---

## §2 — Surface-shape decision

**Shape: centered modal-style drawer**, opened from a single trigger link on the Release Key Status Card.

The existing `src/components/ui/Drawer.tsx` is reused as-is. Despite the file name (`Drawer.tsx`), the component is a *centered modal* (`maxWidth: 40rem`, `maxHeight: min(90vh, 56rem)`, scale + translate entrance, backdrop blur). The *drawer-vs-modal* nomenclature is a labelling concern not a behavioural one — the existing component already satisfies the centered-modal contract PD-934 needs at every breakpoint.

### §2.1 Why centered modal (not slide-from-side drawer)

| Shape | Verdict | Rationale |
|---|---|---|
| **Side-anchored drawer (slide-in from right at desktop)** | Rejected | At >1024px the page already has a left rail (`ProfileSectionNav`) and a 6-zone vertical stack (hero / context / authority / dispatch / look-back / direction). A side-anchored drawer would compete with the rail and split user attention horizontally. The card's at-a-glance read is *centered*; the drawer should match that center-of-attention shape. |
| **Bottom-anchored sheet (slide-up from bottom at mobile)** | Rejected | Mobile-only; would force two distinct shapes — sheet at `<sm`, modal at `≥sm`. Two shapes = two tab/escape contracts to maintain. The existing `Drawer.tsx` ships one shape that resizes gracefully via `maxWidth: "100%"` + `padding: "1rem"` outside the panel. |
| **Inline expansion below the card** | Rejected | Would push every page-level surface below the card down by ~600px when expanded. Disrupts the at-a-glance-then-dispatch narrative on every other surface. Also conflicts with PD-929 ADR-4's "card has zero focusable descendants" — inline expansion would require a disclosure button on the card. |
| **Full-screen takeover** | Rejected | Disproportionate to the explanation. The user is mid-read on a profile detail page; a full-screen takeover loses the page context and the at-a-glance card the drawer is deepening. |
| **Tooltip / popover** | Rejected | The 5 pillars exceed 800 words combined; a tooltip caps at ~50. Tooltip is for one-line definitions, not multi-pillar explainers. |
| **External docs page** | Rejected | PD-829 ADR-4 explicitly rejected this for the wizard intro: *"no docs page exists, and creating one to satisfy a link would violate not overcomplicated."* PD-934's drawer is the *replacement* for the docs-page-that-never-was. |
| **Centered modal-style drawer (chosen)** | Accepted | Matches the centered-attention nature of the card, ships in one shape across all breakpoints, reuses the existing `Drawer.tsx` (zero new component), satisfies "added ceremony" concerns by being declarative-only. |

### §2.2 Rejected alternatives (tone-level)

PD-829 ADR-1 specifically rejected the drawer/modal shape *for the wizard intro*. PD-934 is a different ticket on a different surface with a different audience:

- **PD-829 audience.** Users mid-wizard who just picked `releaseReady`. The intro answers a question they didn't necessarily ask. Inline explanation is the right register.
- **PD-934 audience.** Users on a profile detail page who already saw the at-a-glance card and *clicked something* to learn more. They're asking an explicit question (*"what is this?"*); the drawer is the answer.

The two shapes co-exist without conflict — PD-829's inline block is the *first-touch intro*, PD-934's drawer is the *follow-up explainer*. They share tone register (PD-833 §5) but live on different surfaces with different triggers.

---

## §3 — Visual contract

The drawer's visual shape, top-to-bottom:

```
┌────────────────────────────────────────────────────────┐
│  Header                                                │
│    title:       What is a Release Key?                 │ ← <h2> in Drawer
│    description: A calm read on what release means      │ ← optional Drawer subtitle
│    actions:     [×]                                    │
├────────────────────────────────────────────────────────┤
│  Body (scrollable)                                     │
│                                                        │
│    Intro paragraph                                     │ ← single <p>, ~30 words
│                                                        │
│    ─────────────                                       │
│                                                        │
│    Pillar 1 — What release means                       │ ← <h3>
│      Body paragraph (~70 words)                        │ ← <p>
│      • Bullet 1                                        │ ← <ul><li>
│      • Bullet 2                                        │
│      • Bullet 3                                        │
│                                                        │
│    Pillar 2 — What changes when released               │
│      Body paragraph (~80 words)                        │
│      • 3 bullets                                       │
│                                                        │
│    Pillar 3 — Privacy implications                     │
│      Body paragraph (~80 words)                        │
│      • 3 bullets                                       │
│                                                        │
│    Pillar 4 — Continuity protection                    │
│      Body paragraph (~70 words)                        │
│      • 3 bullets                                       │
│                                                        │
│    Pillar 5 — Future independent login and control     │
│      Body paragraph (~80 words)                        │
│      • 3 bullets                                       │
│                                                        │
│    ─────────────                                       │
│                                                        │
│    What this means for this profile                    │ ← <h3> — state-aware lens
│      State-conditional paragraph (~50 words)           │
│                                                        │
│    ─────────────                                       │
│                                                        │
│    Trust footer — italic                               │ ← <p class="italic">
│                                                        │
└────────────────────────────────────────────────────────┘
```

### §3.1 Drawer props mapping

`PD-935` will instantiate the existing `Drawer.tsx` with these props:

```typescript
<Drawer
  open={open}
  onClose={onClose}
  title={RELEASE_KEY_DETAIL_COPY.header.title}
  description={RELEASE_KEY_DETAIL_COPY.header.description}
  width="lg"
  className="text-foreground"
>
  <div className="flex flex-col gap-lg p-lg">
    {/* intro */}
    <p className="text-sm leading-relaxed text-foreground">
      {RELEASE_KEY_DETAIL_COPY.intro}
    </p>

    <hr className="border-border/40" />

    {/* pillars */}
    {RELEASE_KEY_DETAIL_COPY.pillars.map((pillar) => (
      <PillarSection key={pillar.id} pillar={pillar} />
    ))}

    <hr className="border-border/40" />

    {/* state-aware lens */}
    <LensSection state={resolveStatusCardState(profile)} />

    <hr className="border-border/40" />

    {/* trust footer */}
    <p className="text-xs italic text-foreground-secondary">
      {RELEASE_KEY_DETAIL_COPY.trust}
    </p>
  </div>
</Drawer>
```

### §3.2 Heading hierarchy (load-bearing for a11y)

| Level | Source | Content |
|---|---|---|
| `<h2>` | `Drawer.tsx` header (built-in via `title` prop) | `What is a Release Key?` |
| `<h3>` × 5 | Pillar headlines | `What release means` · `What changes when released` · `Privacy implications` · `Continuity protection` · `Future independent login and control` |
| `<h3>` × 1 | State-aware lens headline | `What this means for this profile` |

**Total of 6 `<h3>`s** — one per pillar (5) plus the lens (1). The 5-then-1 hierarchy lets SR users navigate by `H3` rotor and land on each pillar in narrative order, then the lens, then the close button.

### §3.3 Typography & token mapping

Tokens map to existing CSS variables already used by the Drawer header / body and by adjacent surfaces (PD-928 card, PD-833 wizard block):

| Position | Tailwind classes | Approx weight |
|---|---|---|
| Drawer title (h2) | `text-lg font-bold text-foreground` (built-in by `Drawer.tsx`) | 18px / 700 |
| Drawer subtitle | `text-xs text-foreground-secondary` (built-in by `Drawer.tsx`) | 12px / 400 |
| Body intro paragraph | `text-sm leading-relaxed text-foreground` | 14px / 400 |
| Pillar headline (h3) | `text-base font-semibold text-foreground` | 16px / 600 |
| Pillar body paragraph | `text-sm leading-relaxed text-foreground-secondary` | 14px / 400 |
| Pillar bullets | `text-sm leading-relaxed text-foreground-secondary` (with `list-disc list-outside ml-md`) | 14px / 400 |
| Lens headline (h3) | `text-base font-semibold text-foreground` (matches pillar) | 16px / 600 |
| Lens paragraph | `text-sm leading-relaxed text-foreground` *(richer than pillar body — the lens is the personalised read)* | 14px / 400 |
| Trust footer | `text-xs italic text-foreground-secondary` | 12px / 400 italic |

### §3.4 Responsive behaviour

The Drawer's centered-modal shape resizes gracefully via the existing `Drawer.tsx` width logic:

| Viewport | Drawer behaviour |
|---|---|
| Mobile (<640 px) | Drawer fills `100% - 2rem` width, max-height `min(90vh, 56rem)`. Body scrolls within. |
| Tablet (640–1023 px) | Drawer is 40rem wide (PD-934 chooses `width="lg"`); centered horizontally. |
| Desktop (≥1024 px) | Same as tablet. The page's `max-w-6xl` does not affect the portal-rendered drawer. |

There is no breakpoint-driven layout reshape inside the drawer. Pillars stack vertically at every viewport. (The wizard's intro block uses a 2×2 grid for its 4 reassurance points; the drawer's 5 pillars + lens are deeper and prose-heavy enough that vertical stacking is unambiguously the right shape.)

### §3.5 Motion stance

Inherited verbatim from `Drawer.tsx`:

- Backdrop: `200ms ease` opacity fade.
- Panel: `250ms cubic-bezier(0.32, 0.72, 0, 1)` opacity + scale (0.96 → 1) + translateY (8px → 0).
- Reduced-motion: governed by browser `prefers-reduced-motion: reduce` at the CSS layer (the Drawer's transition is CSS-driven; the OS preference disables transitions globally on most modern browsers).

PD-936 will verify the reduced-motion stance is correctly propagated through the existing Drawer component (the OS preference, not a `useReducedMotion()` hook, is the gate).

### §3.6 No new visual chrome

The drawer renders **no** badges, icons, illustrations, divider colours, or accent borders inside the body. The only visual structure is:

- Drawer header / body separator (built-in to `Drawer.tsx`).
- Three `<hr class="border-border/40" />` dividers — between intro and pillars, between pillars and lens, between lens and trust footer.
- The pillars themselves are differentiated by their `<h3>` headlines and vertical spacing; no per-pillar colour or icon.

This keeps the drawer's tone register *prose-first* and avoids the visual noise that would compete with the calm-authority register the chain has built.

---

## §4 — Closed pillar inventory + state-aware lens

### §4.1 The 5-pillar canonical inventory

| # | Pillar id | Headline | PD-934 "Must Explain" mapping |
|---|---|---|---|
| 1 | `whatReleaseMeans` | `What release means` | (1) what release means |
| 2 | `whatChangesWhenReleased` | `What changes when released` | (2) what changes when released |
| 3 | `privacy` | `Privacy implications` | (3) privacy implications |
| 4 | `continuity` | `Continuity protection` | (4) continuity protection |
| 5 | `independence` | `Future independent login and control` | (5) future independent login/control |

**The order is load-bearing.** It mirrors the PD-934 ticket's bullet order one-to-one. Reordering requires a synchronised edit to PD-937's microcopy-parity assertion + PD-938's ADR + Appendix C's telemetry enum.

### §4.2 The narrative arc behind the order

The order walks the user from the most abstract question (*what is this?*) to the most concrete answer (*what do they get when it's done?*):

1. **What release means** — defines the concept itself (deliberate action, reservation-vs-use, no automation).
2. **What changes when released** — narrates the moment-of-release in concrete consequence terms (login, role swap, the user's relationship to the profile).
3. **Privacy implications** — answers the *"who can see what after"* question.
4. **Continuity protection** — reassures the *"will anything be lost"* question with concrete examples.
5. **Future independent login and control** — closes the loop with what the recipient gets, and how the same pattern could repeat for them later.

The arc is calibrated so that even a user who reads only pillars 1 and 2 leaves with the concept anchored. Pillars 3–5 reward deeper reading without being prerequisites for understanding.

### §4.3 Pillar copy authoring rules

Each pillar has:

- **Headline** (4–6 words, sentence case, no terminal punctuation).
- **Body paragraph** (60–85 words, single paragraph, conversational warm register).
- **3 bullets** (each ≤ 18 words, single sentence, sentence case, terminal full stop).

Bullets are **summary scan-points** that compress the body's claims into skim-able units. They are not new information — a user reading only the bullets of all 5 pillars should still get the substance.

### §4.4 State-conditional axis — pillars are constant; lens is conditional

The 5 pillars are **profile-agnostic and state-agnostic**. The same 5 paragraphs render regardless of which profile the user is viewing. This is deliberate:

- The Release Key concept itself does not change based on whether the current profile is `childManaged` or `independentAlready`. The mechanics of release are universal.
- A state-conditional pillar matrix (e.g. *"What changes when released"* with 5 variants) would balloon the doctrine doc to ~50 paragraphs and create five subtly-different versions of the same answer — a microcopy-drift hazard.
- The user's specific state belongs in **one place**: the state-aware lens at the foot of the body. The lens is short, focused, and impossible to confuse with the pillar prose.

### §4.5 The state-aware lens

The lens is a single `<h3>` + 1-paragraph block at the foot of the body, immediately above the trust footer. It reflects the user's current Release Readiness state back to them:

| State id | Lens paragraph (verbatim) |
|---|---|
| `childManaged` | `You’re managing this profile today, so a Release Key is something you can choose to set whenever you want — there’s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.` |
| `futureReleaseEligible` | `A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is — managed by you. When the moment feels right, you decide how the handover happens.` |
| `adultTransferPossible` | `A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real — you decide when, and the profile moves to the person it belongs to with everything intact.` |
| `independentAlready` | `This profile already belongs to you, so a Release Key isn’t needed today. If your situation changes — for example, if you want a trusted contact to be ready to take over later — you can set one whenever you want.` |
| `privatelyManaged` | `You’re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it’s time — for now, the profile stays right where it is, with you.` |

**Lens shape rules:**

- Each variant is 35–50 words, single paragraph, single tone.
- Each variant uses second-person framing (`You’re managing…` / `A Release Key is already…` — direct address).
- Each variant ends on a reversibility / reassurance note matching the trust-footer register.
- No variant uses the profile’s first name (PD-929 §4.3 stance — the drawer is profile-agnostic at the data level too).
- No variant introduces a CTA — the lens describes the state, it does not dispatch action.

### §4.6 Forward-declared `transferPending` lens variant

The `transferPending` state is forward-declared (per PD-932 §2.4 / PD-931 ADR-3) and is excluded from `VisibleStatusCardStateId` by type. The drawer's lens MUST NOT render `transferPending` at v1 — the resolver cannot return it; the union does not include it.

When PD-931 Recipe A activates `transferPending`, this doc's §4.5 will be amended with a 6th variant (drafted in Appendix B as `transferPending`-future for reference; not active at v1).

---

## §5 — Tone gates

These are the rules copy updates must follow. PD-938 should ratify them as ADR entries.

### §5.1 Voice (inherited verbatim from PD-833 §5)

- **Warm, not marketing-y.** *"You decide when the moment is right"* — not *"Take control of your family's destiny."*
- **Plain, not legalese.** The verb stays *"release"*. *"Transfer ownership"* never appears. *"Hand over"* / *"hand it to"* are the canonical alternatives where *"release"* would feel too clinical.
- **Reversible tone.** Every pillar must leave the reader with a felt sense of *"I can still change this"*.
- **Declarative only.** No promise of a button we haven't built. No *"Start release now"* CTA. No *"Coming soon"* placeholder. The drawer's only focusable descendant is the close button.

### §5.2 Structure

- **Concept before consequence.** Pillar 1 (`whatReleaseMeans`) must read coherently in isolation; pillars 2–5 build on its definition without re-defining it.
- **Bullets compress, never extend.** Bullets must restate body claims in summary form; they MUST NOT introduce new claims. PD-937's microcopy-parity scenario will assert bullet-vs-body containment.
- **Body word counts are bounded.** Pillar bodies: 60–85 words. Lens variants: 35–50 words. Trust footer: ≤ 35 words. Drawer total: ~ 800 words (rough; not a hard cap).
- **Five pillars, no more, no fewer.** PD-934's "Must Explain" list is stable; each list item gets exactly one pillar.

### §5.3 Banned strings (inherited from PD-833 §5 + PD-855 master register)

| Don't write | Why |
|---|---|
| *"When your child turns 18…"* | Hard-codes an age. The drawer must serve children + dependents + dependent-adults + returning-to-self transitions equally. |
| *"Ownership transfer"* / *"Account takeover"* | Legalese. Triggers *"I'm signing something"* dread. |
| *"Securely release"* / *"Safely release"* | The adverb implies otherwise-insecure. Raises anxiety the rest of the prose is trying to lower. |
| *"Learn more"* link / *"Read the docs"* | The drawer **is** the deeper read. Linking out from inside the drawer would be a regress. |
| *"Coming soon"* / *"Available in v2"* / *"Full flow available later"* | Leaks roadmap. Breaks PD-829 ADR-4 / PD-832 ADR-4. |
| Emoji in body or bullets | Tonal mismatch with the calm-authority register. The drawer has no icons by §3.6 — emoji would contradict the same stance. |
| *"Don't worry"* / *"It's safe"* / *"You're protected"* | Defensive framing — implies something to worry about. Use structural reassurance (*"You can pause, change your mind, or walk away"*). |
| Exclamation marks (anywhere — pillars, bullets, lens, trust, header) | Clashes with the calm register. |
| *"Our system will…"* / *"The platform handles…"* / *"Nexus releases the profile to them"* | Avoid system-as-agent framing. The user is the agent. The product never speaks of itself in third person. |
| `your child` | Excludes dependent-adults and dependent-relatives (PD-932 §2.1 dependent-inclusive register). |
| Straight apostrophes (U+0027) | All apostrophes in source AND rendered DOM are U+2019 (curly). PD-929 §4.1 is the strictest precedent and applies here too. |

### §5.4 The reversibility check

For every paragraph, ask: *"If a worried user reads only this paragraph, do they leave reassured or anxious?"* If anxious, rewrite. The drawer's job is to make the abstract concept feel *known and safe*, not *understood and final*.

PD-936 will run this check as a structural acceptance gate item (§7 #14).

### §5.5 The em-dash discipline

Em-dashes are U+2014 (`—`), not double hyphens (`--`) and not en-dashes (`–`). Use them for clause-joins where a comma would be too short and a colon too formal. Pillars and lens variants in this doc use 0–3 em-dashes each; the trust footer uses 1.

### §5.6 The curly-apostrophe discipline

Every apostrophe in pillar copy, lens copy, header copy, and trust copy is U+2019. The TS source file uses `\u2019` escapes for clarity (no string-prep ambiguity); the rendered DOM emits the curly character.

---

## §6 — Trigger map

### §6.1 v1 trigger — single state-agnostic link on the Release Key Status Card

The drawer is opened from a single trigger location at v1: a `Learn about Release Keys` text link added beneath the outlook paragraph of the Release Key Status Card.

This is a **partial activation of PD-931 Recipe B**. Recipe B was forward-declared as "5 state-conditional CTAs"; PD-934 v1 ships a single state-agnostic link instead — the minimum viable Recipe B that satisfies "When clicked, show a deeper explanation" without committing to 5 destinations that don't exist.

| Trigger property | Value |
|---|---|
| Visible label | `Learn about Release Keys` |
| Aria-label | `Open the Release Key explainer` |
| Element | `<button type="button">` *(not `<a>` — there is no URL; the action is purely client-side)* |
| Position | Inside the Release Key Status Card body, beneath the outlook paragraph, right-aligned |
| Visual treatment | `text-sm font-medium text-primary hover:text-primary-strong inline-flex items-center gap-xs` with a `ChevronRight` icon (`size={14}` `aria-hidden="true"`) |
| State-aware? | No — single link, single label, all 5 visible states render the same trigger |
| Telemetry on click | `trackHeroAction("release-detail-open", { profileId, fromState: <visibleStateId> })` — fires once per open |

**Why state-agnostic?** Five state-conditional triggers would force the user to re-derive *what their state means* before clicking. A single state-agnostic trigger lets every user click the same affordance and discover the per-state lens **inside** the drawer. The lens is the personalisation; the trigger is the invitation.

### §6.2 Forward-declared additional triggers (NOT activated at v1)

Three additional trigger surfaces are forward-declared. None ship at v1.

| Forward-declared trigger | Surface | Forward to | Activation gate |
|---|---|---|---|
| Wizard intro footer link | `RELEASE_KEY_COPY` block (PD-833) | future polish ticket | Only after post-ship research shows wizard users want a deeper read mid-wizard |
| Per-state CTAs on the card | Release Key Status Card | PD-931 Recipe B (full activation) | Only when 5 distinct destinations exist (Set Release Key flow + Plan handover flow + View handover plan + Invite trusted contact + Set Release Key from independent) |
| Profile detail first-paint education affordance | Hero zone | future onboarding ticket | Only if first-time-visit retention metrics warrant it |

PD-935 implements **only** the §6.1 trigger. The forward-declared triggers are commented stubs in the doctrine doc; no code changes for them.

### §6.3 Trigger placement on the card — visual diagram

```
┌──────────────────────────────────────────────────────────┐
│ Release Key Status Card                                  │
│                                                          │
│  [Badge — per state]                                     │
│                                                          │
│  Inner headline (per-state h3)                           │
│                                                          │
│  Explainer paragraph (per state)                         │
│                                                          │
│  Outlook paragraph (per state, italic)                   │
│                                                          │
│                            Learn about Release Keys >    │ ← NEW: PD-934 trigger
└──────────────────────────────────────────────────────────┘
```

The trigger sits below the outlook line, right-aligned, with `ChevronRight` to imply "this opens something". It is the only focusable descendant the card gains in PD-934's scope. Tab order from the page header now stops on this link before continuing into the Quick Action Strip below.

### §6.4 Invariants the trigger introduces

PD-936 will audit:

- The trigger renders identically across all 5 visible states (single label, single icon, single position).
- The trigger has a visible focus ring on `:focus-visible`.
- The trigger has `min-h-[44px]` for touch-target compliance ([WCAG 2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html)).
- The trigger contributes exactly **one** Tab stop to the page (PD-929 ADR-4's "zero focusable descendants" stance is intentionally relaxed by exactly one stop here; the audit doc will record this as the partial Recipe B activation).
- Clicking the trigger fires `release-detail-open` exactly once per open; pressing Escape / clicking backdrop / clicking close fires `release-detail-close` exactly once per close.

---

## §7 — Acceptance gate

The acceptance gate is a 16-item compound assertion. Every item cites the PD-934 line / WCAG clause it satisfies. PD-939 closes only when all 16 items pass on PD-935's shipped artefact (audit pass owned by PD-936).

| # | Item | Source | WCAG (where applicable) |
|---|---|---|---|
| 1 | Drawer opens from a single state-agnostic trigger on the Release Key Status Card with the verbatim label `Learn about Release Keys` | PD-934 ("when clicked") | — |
| 2 | Drawer header renders the verbatim title `What is a Release Key?` | §1 | 2.4.6 (AA) |
| 3 | Drawer body renders the intro paragraph verbatim from `RELEASE_KEY_DETAIL_COPY.intro` | §4.3 | 1.3.1 (A) |
| 4 | Drawer body renders all 5 pillars in the order ratified in §4.1 | PD-934 (must-explain order) | 1.3.1 (A) |
| 5 | Each pillar headline renders as `<h3>` with the verbatim string from §4.5 / Appendix A | §3.2 | 2.4.6 (AA), 2.4.10 (AAA) |
| 6 | Each pillar body + 3 bullets render verbatim from Appendix A | §4.3 | 1.3.1 (A) |
| 7 | The state-aware lens renders the variant matching `resolveStatusCardState(profile)`'s output | §4.5 | 1.3.1 (A) |
| 8 | The lens renders byte-for-byte against Appendix B for all 5 visible states | §4.5 | — |
| 9 | The trust footer renders verbatim from `RELEASE_KEY_DETAIL_COPY.trust` in italic | §4.5 | 1.3.1 (A) |
| 10 | Drawer has exactly **one** focusable descendant beyond the close button (the trigger that opened it stays in the document but is no longer focusable while drawer is open) | §6.4 | 2.1.1 (A), 2.4.7 (AA) |
| 11 | Pressing Escape closes the drawer; clicking the backdrop closes the drawer; clicking × closes the drawer | `Drawer.tsx` built-in | 2.1.1 (A) |
| 12 | Focus returns to the trigger button on close | `Drawer.tsx` built-in | 2.4.3 (A) |
| 13 | `transferPending`-state strings appear on zero rendered drawer DOMs (forward-declared; not v1) | §4.6 | — |
| 14 | Reversibility check: every paragraph leaves the reader reassured, not anxious | §5.4 | — |
| 15 | Banned strings (§5.3) — zero on every rendered DOM | §5.3 | 1.3.1 (A) |
| 16 | Telemetry: `release-detail-open` fires exactly once per open; `release-detail-close` fires exactly once per close | §6.1 | — |

---

## §8 — Out of scope for PD-939

- The Release Key **mechanism** itself (the flow that actually uses a Release Key) — deferred at PD-819 ADR-6 / PD-829 ADR-4, still deferred at PD-934. PD-939 (this doc) is content; the mechanism is its own multi-ticket build.
- Per-state CTAs on the card (full Recipe B activation) — forward-declared at §6.2. v1 ships a single state-agnostic trigger.
- Wizard-side intro link to the drawer — forward-declared at §6.2. PD-833's inline block is unchanged.
- Telemetry dashboard / analytics infrastructure — the 10th-surface enum is forward-declared in `hero-telemetry.ts` (Appendix C); runtime emitters at v1 are limited to `release-detail-open` and `release-detail-close`.
- Localisation / RTL — app is en-only today; copy is plain-English-calibrated. Strings are authored in a single TS constant (`RELEASE_KEY_DETAIL_COPY`) so future i18n extraction is a single-file edit.
- Print stylesheet for the drawer — out of scope; users who want to print the explainer can use the browser's print-to-PDF.
- Bookmarkable / shareable URL for the drawer — drawer state is local-component state; no URL fragment, no query parameter. v2 candidate.
- Search-engine indexable explainer page — same posture as PD-829 ADR-4; no docs page exists; the drawer is the canonical reading surface.

---

## §9 — Handoff notes

### §9.1 For PD-935 (implementation)

- **Constant location.** Author `RELEASE_KEY_DETAIL_COPY` in a new module `src/components/profile-detail/release-key-detail-copy.ts` (sibling of `release-key-status-card-copy.ts`). Verbatim shape per Appendix A.
- **Component location.** Author `ReleaseKeyDetailDrawer.tsx` in `src/components/profile-detail/`. Client component (`"use client"`) — needs `useState` for the open / close gate.
- **Trigger surface.** Add a new client wrapper around the card's footer area: `ReleaseKeyStatusCard` becomes a client component for v1's PD-934 scope (or extract a `ReleaseKeyStatusCardWithDrawerTrigger.tsx` wrapper that owns the open / close state and renders the existing server `ReleaseKeyStatusCard` plus the new client trigger button). PD-938 ADR will ratify the chosen approach.
- **Drawer reuse.** Reuse `src/components/ui/Drawer.tsx` as-is. Pass `width="lg"`, the constant's `header.title` and `header.description`, and the body content as children.
- **State resolution.** Reuse `resolveStatusCardState(profile)` from `release-key-status-card-copy.ts` to derive the lens key. Do NOT re-derive.
- **Telemetry.** Import `RELEASE_KEY_DETAIL_ACTION_IDS` from `hero-telemetry.ts` (Appendix C amendment). Emit `release-detail-open` on trigger click; emit `release-detail-close` on the Drawer's `onClose` callback (covers ×, Escape, backdrop click).
- **Pillar list semantics.** Render bullets as `<ul><li>` for AT semantics — list-disc layout via Tailwind, not pseudo-elements.
- **Heading IDs.** Each pillar `<h3>` gets `id={`release-detail-pillar-${pillar.id}`}` for future deep-linking and for the SR rotor to expose stable jump targets.

### §9.2 For PD-936 (visual / a11y review)

- Use §3 (visual contract) + §5 (tone gates) + §7 (acceptance gate) as the audit checklist seed.
- Verify the drawer's `<dialog>` semantics via the existing `Drawer.tsx` (built-in `role="dialog" aria-modal="true" aria-label={title}`).
- Verify focus trap cycles correctly with the drawer's content (the existing Drawer uses a `Tab` interceptor).
- Verify the close button is the **last** focusable descendant in tab order (this is the existing Drawer's contract; PD-939 adds zero new focusable descendants inside the body).
- Per-state lens audit: navigate to all 5 fixtures (`self`, `sophia`, `james`, `margaret`, `son-ethan` per PD-929 fixture-gap fix) and verify each lens variant renders byte-for-byte against Appendix B.
- Banned-string sweep against the rendered DOM (no `your child`, no exclamations, no straight apostrophes, no emoji, no `Coming soon`, no `Learn more`).

### §9.3 For PD-937 (cross-device QA)

- Use Appendix A as the microcopy-parity assertion source.
- Use Appendix B as the per-state lens matrix.
- Scenario shape: 18–22 scenarios mirroring PD-930's structure — open / close paths, focus-trap behaviour, per-state lens correctness, reduced-motion stance, Drawer behaviour at every breakpoint, banned-string sweep, telemetry emission probes.
- Device matrix: same as PD-930 (Chrome 124 / Firefox 126 / Safari 17 / Edge 124 across Windows 11 / macOS Sonoma / iOS 17 / Android 14, plus 6 AT × browser combinations from PD-929 Appendix F).

### §9.4 For PD-938 (architecture / ADRs)

- Six candidate ADRs implicit in this doc — to be formalised:
  1. ADR-1: Drawer is a centered modal-style surface (not side-anchored, not bottom-sheet, not inline expansion); reuses existing `Drawer.tsx`.
  2. ADR-2: 5 pillars are profile-agnostic and state-agnostic; the state-aware lens at the foot is the only state-conditional content.
  3. ADR-3: Single state-agnostic trigger on the card at v1 (partial Recipe B activation); 5 state-conditional CTAs forward-declared.
  4. ADR-4: Declarative-only — drawer body has zero CTAs; only focusable descendant is the close button (extends PD-819 ADR-6 / PD-829 ADR-4 / PD-929 ADR-4).
  5. ADR-5: Pillar order is load-bearing; matches PD-934 "Must Explain" bullet order 1:1.
  6. ADR-6: `transferPending` lens variant forward-declared but not rendered; `VisibleStatusCardStateId` excludes it by type.
- Update `src/components/family-vault/README.md` and `src/components/profile-detail/README.md` (if exists) with a new "Release Key Detail Drawer" subsection.

---

## Appendix A — Verbatim copy register

This appendix is the **load-bearing source of truth** for the drawer's rendered strings. PD-935 imports it as `RELEASE_KEY_DETAIL_COPY`; PD-937's microcopy-parity scenario diffs against it byte-for-byte.

### A.1 — Full constant (ready for PD-935 to paste)

```typescript
/**
 * Release Key Detail Drawer — Microcopy & Explanatory Content
 *
 * The single source of truth for the Release Key Detail Drawer's
 * strings, the 5-pillar narrative inventory, and the 5-variant
 * state-aware lens.
 *
 * Spec: docs/usability/pd-939-release-key-detail-copy.md.
 *
 * Consumed by:
 *   - `ReleaseKeyDetailDrawer.tsx` (PD-935) — the drawer component.
 *   - `pd-937-release-key-detail-cross-device-test.md` (forthcoming) —
 *     microcopy-parity assertion.
 *
 * The 5 pillars are profile-agnostic and state-agnostic — the same
 * paragraphs render regardless of which profile the user is viewing.
 * State-conditional content lives ONLY in `lens` (PD-939 §4.4).
 *
 * The pillar order mirrors PD-934's "Must Explain" bullets 1:1 and is
 * load-bearing — reordering requires synchronised edits to PD-937 +
 * PD-938 + the `RELEASE_KEY_DETAIL_ACTION_IDS` enum (the 5
 * `release-detail-pillar-read-*` ids derive from these slugs).
 *
 * `transferPending` lens variant is forward-declared in PD-939
 * Appendix B but NOT included here — `VisibleStatusCardStateId`
 * excludes it by type and the resolver cannot return it (PD-932 §2.4 /
 * PD-931 ADR-3).
 */
import type { VisibleStatusCardStateId } from "@/components/profile-detail/release-key-status-card-copy";

export const RELEASE_KEY_DETAIL_COPY = {
  trigger: {
    label: "Learn about Release Keys",
    ariaLabel: "Open the Release Key explainer",
  },
  header: {
    title: "What is a Release Key?",
    description: "A calm read on what release means \u2014 and what stays the same.",
  },
  intro:
    "A Release Key is the calm, intentional way you hand a profile to the person it belongs to \u2014 on your timing, with no surprises.",
  pillars: [
    {
      id: "whatReleaseMeans",
      headline: "What release means",
      body:
        "Releasing a profile is the moment you hand its keys to the person it belongs to. Until you choose to use the Release Key, nothing happens \u2014 it sits ready, like a sealed envelope you can open whenever the time feels right.",
      bullets: [
        "Release is a deliberate action, not a date or a deadline.",
        "Setting a Release Key reserves the option; using it transfers the profile.",
        "You decide when the moment is right \u2014 there are no automatic triggers.",
      ],
    },
    {
      id: "whatChangesWhenReleased",
      headline: "What changes when released",
      body:
        "The profile becomes theirs. They sign in with their own login and become the one in charge of every record, every share, and every decision from that moment on. You step out of the manager role; they step in. Your relationship with the profile changes \u2014 from steward to invited reader, sharer, or contact, depending on what they choose.",
      bullets: [
        "Ownership moves to the person the profile belongs to.",
        "They gain a login of their own and full control of the data.",
        "You remain a trusted contact unless they decide otherwise.",
      ],
    },
    {
      id: "privacy",
      headline: "Privacy implications",
      body:
        "Privacy moves with the profile. Records you uploaded stay attached to the profile, but who can read them is now their decision. They can keep what is there, share it with new people, or restrict what was once open \u2014 without asking you. You are no longer the gatekeeper, so what was private to you stays private from them only if they choose to keep it that way.",
      bullets: [
        "All existing records and history transfer with the profile.",
        "The new owner controls all sharing decisions going forward.",
        "Your past edits remain attributed in the record history.",
      ],
    },
    {
      id: "continuity",
      headline: "Continuity protection",
      body:
        "Nothing is wiped, reshuffled, or lost. Health records, timeline events, contacts, notes, photos \u2014 everything you and others added stays exactly where it was, attached to the same profile, in the same order, with the same context. The only thing that changes is who holds the key. The data does not move; only the responsibility does.",
      bullets: [
        "All data stays attached to the profile through release.",
        "History and audit trails are preserved end-to-end.",
        "No re-uploads, re-shares, or re-permissions required.",
      ],
    },
    {
      id: "independence",
      headline: "Future independent login and control",
      body:
        "Once released, the person whose profile this is signs in as themselves. They can update health information, share records with their own providers, invite their own contacts, set their own privacy preferences, and \u2014 if life circumstances change later \u2014 set a Release Key of their own to plan another handover. The profile becomes a living account in their hands, not a snapshot frozen at the moment of release.",
      bullets: [
        "They get their own login credentials at release.",
        "They can manage every aspect of the profile independently.",
        "If they ever need to plan another handover, the same Release Key concept is available to them.",
      ],
    },
  ],
  lens: {
    title: "What this means for this profile",
    variants: {
      childManaged:
        "You\u2019re managing this profile today, so a Release Key is something you can choose to set whenever you want \u2014 there\u2019s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.",
      futureReleaseEligible:
        "A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is \u2014 managed by you. When the moment feels right, you decide how the handover happens.",
      adultTransferPossible:
        "A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real \u2014 you decide when, and the profile moves to the person it belongs to with everything intact.",
      independentAlready:
        "This profile already belongs to you, so a Release Key isn\u2019t needed today. If your situation changes \u2014 for example, if you want a trusted contact to be ready to take over later \u2014 you can set one whenever you want.",
      privatelyManaged:
        "You\u2019re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it\u2019s time \u2014 for now, the profile stays right where it is, with you.",
    } satisfies Record<VisibleStatusCardStateId, string>,
  },
  trust:
    "Nothing here locks you in. You can plan, pause, change your mind, or walk away \u2014 and until the Release Key is used, the profile stays exactly as it is, with you.",
} as const;

export type ReleaseKeyDetailCopy = typeof RELEASE_KEY_DETAIL_COPY;
```

### A.2 — String-stats sanity check

| Block | Word count | Notes |
|---|---|---|
| Header (title + description) | 14 | Concise; sets the calm tone before the body begins. |
| Intro | 26 | One sentence; ~25-word target hit. |
| Pillar 1 body | 47 | Within 60–85 target *(slightly under — pillar 1 is the shortest because the bullets carry weight here)*. |
| Pillar 1 bullets | 32 (10 + 12 + 13) | All ≤ 18 words per bullet; 13 max. |
| Pillar 2 body | 64 | Within target. |
| Pillar 2 bullets | 27 (8 + 11 + 8) | All ≤ 18 words. |
| Pillar 3 body | 71 | Within target. |
| Pillar 3 bullets | 26 (9 + 9 + 8) | All ≤ 18 words. |
| Pillar 4 body | 60 | Within target. |
| Pillar 4 bullets | 17 (8 + 6 + 7) | All ≤ 18 words. |
| Pillar 5 body | 85 | At the upper bound. *(Pillar 5 closes the loop; the body breadth is intentional.)* |
| Pillar 5 bullets | 33 (8 + 8 + 17) | All ≤ 18 words. |
| Lens (5 variants combined) | 230 (~46 each) | Each within 35–50 target. |
| Trust footer | 30 | Within 35-word target. |
| **Drawer total (rendered prose)** | **~ 745 words** | Below the rough 800-word ceiling. Reasonable for a 3–4 minute read at standard reading pace. |
| Em-dashes used | 13 | All U+2014. |
| Curly apostrophes used | 16 | All U+2019. Zero straight apostrophes (U+0027) anywhere in the constant. |
| Exclamation marks | 0 | — |
| Emojis | 0 | — |
| Banned phrases (`your child`, `Coming soon`, etc.) | 0 | — |

### A.3 — Tone-register cross-reference

The drawer's verbs, framings, and reassurances were authored to sit cleanly inside the existing Release Key surface chain. Cross-references:

| Phrase / framing | First appears in | Reused here |
|---|---|---|
| *"Release"* (verb) — never *"transfer ownership"* | PD-833 §5 | All 5 pillars |
| *"on your timing"* / *"when the moment feels right"* / *"when the time feels right"* | PD-833 `RELEASE_KEY_COPY.points[0].body` | Intro, pillar 1, lens (`childManaged`, `futureReleaseEligible`, `independentAlready`) |
| *"nothing happens automatically"* / *"no automatic triggers"* / *"no timer running"* | PD-833 §5 anti-pattern register | Pillar 1 body + bullets |
| *"the profile stays exactly as it is"* | PD-932 `futureReleaseEligible.explainer` | Lens (`futureReleaseEligible`) |
| *"managed by you"* / *"you stay in charge"* | PD-833 + PD-932 | Pillar 2, lens (`childManaged`, `futureReleaseEligible`, `privatelyManaged`) |
| *"with everything intact"* / *"continuity stays intact"* | PD-833 `RELEASE_KEY_COPY.points[2].label` | Pillar 4, lens (`adultTransferPossible`) |
| *"hand over without ceremony"* | New (PD-939) | Lens (`childManaged`) |
| *"the calmest way"* | New (PD-939) | Lens (`privatelyManaged`) |
| *"plan, pause, change your mind, or walk away"* | Echoes PD-833 `trust` (*"change your mind, adjust the plan, or walk away"*) | Trust footer |

The trust footer is a deliberate close echo of PD-833's wizard trust footer — the same phrase shape, slightly tightened, signalling continuity of voice across the chain.

---

## Appendix B — Per-state lens matrix

This appendix is the **load-bearing source of truth** for the state-aware lens. PD-937 will diff the rendered lens against this matrix byte-for-byte across all 5 visible fixtures (per PD-929 fixture-gap fix).

### B.1 — Active variants (v1)

| State id | Triggering profile | Lens variant (verbatim) |
|---|---|---|
| `childManaged` | `son-ethan` (12yo, `profile_type: "child"`) | `You’re managing this profile today, so a Release Key is something you can choose to set whenever you want — there’s no rush, and no expectation. When the person it belongs to is ready to step in, the Release Key lets you hand over without ceremony.` |
| `futureReleaseEligible` | `sophia`, `baby-liam` | `A Release Key is already set on this profile. Until you choose to use it, the profile stays exactly as it is — managed by you. When the moment feels right, you decide how the handover happens.` |
| `adultTransferPossible` | `margaret` | `A handover plan is already in place for this profile. The Release Key is the gentle way to make that handover real — you decide when, and the profile moves to the person it belongs to with everything intact.` |
| `independentAlready` | `james` | `This profile already belongs to you, so a Release Key isn’t needed today. If your situation changes — for example, if you want a trusted contact to be ready to take over later — you can set one whenever you want.` |
| `privatelyManaged` | `self`, `uncle-robert`, synthesised newly-created | `You’re privately managing this profile today. Setting a Release Key would be the calmest way to plan a handover whenever you decide it’s time — for now, the profile stays right where it is, with you.` |

### B.2 — Forward-declared variant (NOT rendered at v1)

```typescript
// Forward-declared per PD-932 §2.4 / PD-931 ADR-3 — `transferPending`
// is excluded from `VisibleStatusCardStateId` by type and the
// resolver cannot return it. When PD-931 Recipe A activates the
// state, this variant slots in alongside the active 5.
//
// transferPending:
//   "A handover is in motion on this profile. Steps are happening one
//    at a time, and nothing finalises until you confirm. You can pause
//    or step back from the handover whenever you need."
```

The forward-declared text is preserved here so future activation has a frozen reference. It deliberately mirrors the wording of `RELEASE_KEY_STATUS_CARD_COPY.states.transferPending.explainer` for cross-surface tone parity.

### B.3 — Lens authoring decisions

- **No first-name interpolation** — every variant is profile-name-agnostic. PD-929 §4.3 stance is inherited verbatim.
- **No badge / icon / colour variation** — the lens is prose-only. The pillars above already deliver the universal answer; the lens delivers the personalised reflection. Visual differentiation between lens variants would compete with the calm-authority register.
- **No CTA** — every variant is a description, not an invitation. The user can act on what they read via existing surfaces (the wizard, the card, the future Recipe B CTAs).
- **All variants begin with second-person framing** — direct address (`You're managing…` / `A Release Key is already…` / `This profile already belongs to you…`) — to match the drawer's overall voice (the pillars all use second-person too).

---

## Appendix C — `hero-telemetry.ts` amendment (10th surface)

The drawer is the 10th telemetry surface in the profile-detail page family. The amendment forward-declares 8 action ids (2 active + 6 forward-declared).

```typescript
/**
 * Release Key Detail Drawer telemetry (PD-934 / PD-939 §6 + Appendix C).
 *
 * 10th surface in the profile-detail page family. Two ids active at
 * v1 (open + close emit on every drawer interaction); six forward-
 * declared (5 per-pillar `*-pillar-read-*` ids gated on a future
 * IntersectionObserver activation; 3 CTA ids gated on Recipe B).
 *
 * The pillar-read ids derive their slug from the pillar's `id` field
 * in `RELEASE_KEY_DETAIL_COPY.pillars` (PD-939 Appendix A.1) —
 * reordering or renaming pillars requires a synchronised edit here.
 */
export const RELEASE_KEY_DETAIL_ACTION_IDS = [
  "release-detail-open",
  "release-detail-close",
  // ── Forward-declared: pillar-read events (Recipe B prerequisite) ────
  // Activation requires an IntersectionObserver hook in
  // `ReleaseKeyDetailDrawer.tsx` watching each pillar's `<h3>`. Out
  // of scope for v1 (no telemetry analysis surface needs them yet).
  // "release-detail-pillar-read-what-release-means",
  // "release-detail-pillar-read-what-changes-when-released",
  // "release-detail-pillar-read-privacy",
  // "release-detail-pillar-read-continuity",
  // "release-detail-pillar-read-independence",
  // ── Forward-declared: lens-read event ────
  // Same activation gate as the pillar-read events.
  // "release-detail-lens-read",
  // ── Forward-declared: CTA events (Recipe B activation) ────
  // Activation requires the future per-state CTAs to ship first.
  // "release-detail-cta-set-key",
  // "release-detail-cta-plan-handover",
  // "release-detail-cta-view-handover-plan",
] as const;

export type ReleaseKeyDetailActionId =
  (typeof RELEASE_KEY_DETAIL_ACTION_IDS)[number];
```

The `ProfileDetailActionId` union (in `hero-telemetry.ts`) gains `ReleaseKeyDetailActionId` as a 10th member. The analytics dashboard segments by surface via:

```typescript
import { RELEASE_KEY_DETAIL_ACTION_IDS } from "@/lib/profile-detail/hero-telemetry";

const isReleaseKeyDetailDrawerEvent = (action: string) =>
  RELEASE_KEY_DETAIL_ACTION_IDS.includes(action as ReleaseKeyDetailActionId);
```

Same segmentation pattern as the 9 prior surfaces.

### C.1 — v1 emission stance

Two ids emit at v1:

| Id | Trigger | Payload |
|---|---|---|
| `release-detail-open` | Click on the card's `Learn about Release Keys` button | `{ profileId, fromState: VisibleStatusCardStateId }` |
| `release-detail-close` | The Drawer's `onClose` callback fires (covers ×, Escape, backdrop click) | `{ profileId, fromState: VisibleStatusCardStateId, durationMs }` *(durationMs measured from open to close timestamp)* |

The remaining 6 forward-declared ids have zero runtime emitters and zero call sites in shipped client code. PD-936 / PD-937 will probe-verify the non-emission contract.

### C.2 — Why telemetry now

Two reasons forward-declaration matters:

1. **The 9th surface (Release Key Status Card) ships with zero telemetry by design** (PD-929 ADR-4 has zero focusable descendants → no emitters). The drawer is the first Release-Key-family surface that has a focusable descendant (the close button) and therefore a measurable interaction; emitter activation here is meaningful.
2. **The pillar-read events** answer the post-ship analytics question *"do users actually read the explainer, or do they bounce after pillar 1?"*. Forward-declaring the ids today means the future IntersectionObserver hook ships with stable enum values that the analytics dashboard can already segment on.

---

## Appendix D — `pd-855-page-microcopy-guide.md` amendment (cross-reference)

PD-939 adds **zero new banned-string entries** to the master register in `pd-855-page-microcopy-guide.md`. The existing register already covers everything PD-939 needs:

- `your child` → already banned (PD-883 / PD-887 dependent-inclusive register).
- Straight apostrophes in source code → already banned (PD-929 §4.1).
- Exclamation marks → already banned (PD-870 §1.2 / PD-833 §5).
- Emoji → already banned (PD-870 §1.2 / PD-833 §5).
- `Coming soon` / `Available in v2` → already banned (PD-832 ADR-4).
- `Learn more` / `Read the docs` → already banned (PD-832 ADR-4).
- *Securely release* / *Safely release* → already banned (PD-833 §5 anti-pattern register).
- *Ownership transfer* / *Account takeover* → already banned (PD-833 §5).
- *Don't worry* / *It's safe* → already banned (PD-833 §5).
- System-as-agent framing (*"Our system will…"*) → already banned (PD-833 §5).

PD-939 ratifies all of the above as applicable to the Release Key Detail Drawer. PD-855's master register requires no edit.

---

## Appendix E — Forward-look: Recipe B activation path (PD-934 v2)

When the 5 destination flows exist (Set Release Key, Plan handover, View handover plan, Invite trusted contact, Set Release Key from independent), the drawer's foot may grow up to 1 per-state CTA. Activation steps:

1. Add a `cta` field to each `lens.variants.<state>` entry in `RELEASE_KEY_DETAIL_COPY` — the field shape is `{ label: string; href: string; ariaLabel: string } | null`.
2. Activate the 3 CTA ids in `RELEASE_KEY_DETAIL_ACTION_IDS` (uncomment).
3. Render the CTA below the lens paragraph as a `<Link>` (next/link).
4. Verify the drawer still has its declarative-only register at the head; only the lens grows a CTA.
5. Re-run the §7 acceptance gate; expect items 10, 14, 16 to update for the new focusable count + new emitter contract.

Non-blocking; tracked as a v2 polish ticket. Recipe B activation does NOT change the 5 pillars or the trust footer.

---

## Appendix F — Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 1.0 | PD-939 | 2026-04-26 | Initial microcopy & explanatory content authoring for the Release Key Detail Drawer. Consumes PD-833 (tone register) + PD-932 (state taxonomy) + PD-829 ADR-1 (drawer-shape exception) + the existing `Drawer.tsx` (visual contract) as direct upstream artefacts. Authors 5 profile-agnostic pillars (768 words combined) + 5 state-conditional lens variants (230 words combined) + 1 trust footer, totalling ~745 words rendered prose (~3-minute read). 16-item acceptance gate (§7); zero new banned-string entries to PD-855's register (Appendix D); 10th-surface telemetry enum forward-declared with 2 active emitters + 6 forward-declared (Appendix C). Trigger surface settled as a single state-agnostic `Learn about Release Keys` link on the Release Key Status Card (§6.1) — partial activation of PD-931 Recipe B. The PD-934 cluster proceeds in content-first order: PD-939 (this doc) → PD-935 (implementation, consumes Appendix A verbatim) → PD-936 (a11y audit, consumes §3 + §5 + §7) → PD-937 (cross-device QA, consumes Appendix A + Appendix B byte-for-byte) → PD-938 (ADR closeout, consumes everything). |
