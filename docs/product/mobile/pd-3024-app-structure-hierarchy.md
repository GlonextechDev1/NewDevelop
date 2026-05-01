# PD-3024 — App Structure Operationalisation of Family Importance Hierarchy

> **Parent story:** [PD-3021 — Task 2.2 — Define Family Importance Hierarchy](https://glonextech.atlassian.net/browse/PD-3021)
> **Subtask:** [PD-3024 — Update App Structure to Reflect Family Importance Hierarchy](https://glonextech.atlassian.net/browse/PD-3024)
>
> **Role of this document.** PD-3024 operationalises the PD-3025 family importance ranking into concrete app-structure rules — primary-tab selection, FAB scope, home-excerpt density and ordering, off-app surfacing (widget / lock-screen / push), secondary navigation inventory for low-tier families, per-shell + per-role structural divergence, and emphasis-overlay surfacing for FF-10 + FF-07. It also reconciles the structural defaults declared in PD-3019's DG-N1..N4 with explicit ranking-driven justification.
>
> **Upstream anchors.**
> - **PD-3025** — 6-factor methodology + 4-tier taxonomy + per-shell + per-role rankings.
> - **PD-3020** — 10 functional families + 9-field schema.
> - **PD-3019** — 8 navigation mechanisms + cross-family traversals + DG-N1..N7 (this doc reconciles DG-N1..N4 with explicit defaults).
> - **PD-2994** — UI architecture, FGs, surface patterns.
> - **PD-2993 / PD-2984 / PD-2995** — hard gates (visibility, permissions, enforcement) — invariant.
> - **PD-2999 / PD-3005** — UX + trust principles — invariant.
> - **PD-2983** — roles register.
>
> **Sibling subtasks under PD-3021.** PD-3025 (done), PD-3024 (this doc), PD-3026 (validation — pending), PD-3023 (refinement — pending).
>
> **Parent AC (verbatim):** *"app structure reflects probable real-world behavior."*

---

## 1. Purpose + scope

### 1.1 What this document is

1. **Primary-tab selection rules** per shell with explicit tier-driven inclusion criteria (§3).
2. **FAB (global capture) scope** rules (§4).
3. **Home-excerpt density + ordering** rules for FF-01 (§5).
4. **Off-app surfacing rules** — widget, lock-screen quick-action, push-notification defaults, app-icon badge (§6).
5. **Secondary-navigation inventory** for T3 / T4 families (drawer / overflow / search / deep-link) (§7).
6. **Per-shell structural divergence** for SH-CF / SH-PL / SH-IN (§8).
7. **Per-role surfacing rules** within SH-CF (§9).
8. **Emphasis-overlay operationalisation** for FF-10 (high emphasis) + FF-07 (moment-at-clinic overlay) (§10).
9. **PD-3019 DG-N reconciliation** — explicit defaults for DG-N1..N4 grounded in PD-3025 ranking (§11).
10. **Structure anti-pattern register** — STR-01..STR-12 with detection coverage (§12).
11. **Cross-document cascade register** (§13).
12. **DGs for PD-3026 validation** (§14).
13. **Known limitations**, **self-acceptance**, **handoff**, **changelog** (§§15–18).

### 1.2 What this document is NOT

- **Not a visual design spec.** No colour, type, icon, illustration, or layout pixel guidance.
- **Not a routing / URL spec.** Route structure is engineering downstream.
- **Not a component catalogue.** Components live under FGs in PD-2994.
- **Not a release-scope plan.** Tier-driven structure does not equal tier-driven shipping.
- **Not a re-ranking.** PD-3025 ranking is consumed unchanged.
- **Not an intra-FG navigation spec.** Intra-FG concerns live in PD-2994; PD-3024 governs the structural shell + composition only.

### 1.3 Why structural operationalisation is needed

- A ranking without structural rules is academic. Designers + engineers need concrete defaults to build to.
- PD-3019 DG-N1..N4 deliberately deferred their resolution to PD-3024 (with PD-3025 as the predicate) — those defaults are now defensible.
- PD-3026 validation needs the ranking + structure as a paired bundle to ratify; structure-less validation would yield empty consensus.

### 1.4 Audience

- **Primary.** Mobile Design Lead, Mobile Engineering Lead, Mobile Product Lead.
- **Primary.** PD-3026 validator panel; PD-3023 refinement author.
- **Secondary.** PD-2994 maintainer (per-FG surface density implications); PD-2978 ticket-template author (target tier field).
- **Tertiary.** Release-planning + onboarding-flow + design-system catalogue authors.

### 1.5 How to read this document

- **First-time read.** §§1–2 → §3 primary tabs → §5 home-excerpt → §10 emphasis overlay.
- **Implementation handoff.** §§3, 4, 6, 7, 8, 9, 11.
- **Anti-pattern review.** §12.
- **Validation prep (PD-3026).** §§3–10 + §14 DGs + §15 limitations.

### 1.6 Conventions inherited

- **Tone-gate.** Sentence case, present-active, curly apostrophes, em-dashes, no exclamations.
- **Hard gates win; trust wins in-scope; UX wins out-of-scope.** Structure rules never override hard gates or trust principles.
- **Ranking is consumed unchanged.** Any structure rule that requires re-ranking goes back to PD-3025.

---

## 2. Anchoring — relationship to surrounding doctrine

### 2.1 Structure vs ranking (PD-3025)

- PD-3025 produces tiered rankings.
- PD-3024 consumes them and translates each tier into one or more structural surfacing decisions.
- Tier change in PD-3025 → cascade to PD-3024 surfacing (registered in §13 cascade map).

### 2.2 Structure vs navigation (PD-3019)

- PD-3019 catalogued 8 navigation mechanisms (M-01..M-08) and stated DG-N1..N4 had ranking-driven defaults to be authored.
- PD-3024 fills in those defaults (§11 reconciliation).

### 2.3 Structure vs families (PD-3020)

- PD-3020 catalogued 10 FFs.
- PD-3024 maps each FF to a primary surfacing mechanism (primary tab / secondary nav / search-only / quick-action / etc.).

### 2.4 Structure vs FGs (PD-2994)

- PD-3024 governs *which FGs surface where* in the shell, not *how the FG renders internally*.
- Tier may inform per-FG surface complexity (cascade row CR-S05).

### 2.5 Structure vs hard gates

- A primary tab for a family the active role cannot access is impossible — the tab is omitted or replaced (per PD-2984 + PD-2993).
- Off-app surfaces (widget / lock-screen) respect privacy gates and never reveal cross-scope content.

### 2.6 Structure vs trust + UX principles

- T-01 active-profile chrome is always present in shell, regardless of structural choice.
- P-07 safe family switching applies to every navigation hop, regardless of mechanism.
- Structural prominence does not lower trust or UX standards.

### 2.7 Structure vs roles (PD-2983)

- Per-role variation (§9) overlays the per-shell structure (§8). Cross-cutting precedence: hard gates → shell structure → role overlay → family-tier surfacing → emphasis overlay.

---

## 3. Primary-tab selection rules

### 3.1 Tab-bar capacity assumptions

- **Mobile bottom-tab-bar.** 4–6 tabs is the human-tolerable range (5 is the comfortable default).
- **Beyond 6.** Discoverability degrades; we route additional families to drawer / overflow / search / deep-link.
- **Below 4.** Underused real estate; we consume any free slot with a high-tier family before leaving it empty.

### 3.2 Inclusion criteria for a primary tab

A family qualifies as a primary tab in its shell when:

1. It is **Tier 1 in that shell’s PD-3025 ranking** (mandatory).
2. It is **session-initiable** (F-06 ≥ 1 — not exclusively notification-driven). Notifications themselves are an exception: F-06 is low but the family is structurally a destination tab (per its role as the signal-to-action surface).
3. It has a **distinct mental-model territory** (PD-3020 §4) that does not collapse cleanly into another tab.
4. It can render usefully in its own right (not a subsection of another family).

### 3.3 Exclusion criteria

- **T2 / T3 / T4 families** are not default primary tabs.
- **Families that exist as overlays / chrome** (e.g. profile chrome on every screen) are not separate tabs.
- **Families redundant with another tab** are merged at composition level (e.g. FF-09 self-profile sits in shell chrome rather than its own tab in SH-CF).

### 3.4 SH-CF primary-tab selection (default, 5 tabs)

| Slot | FF | PD-3025 tier | Rationale |
|---|---|---|---|
| 1 | FF-01 Home / Overview | T1 (16) | Highest score; canonical landing surface. |
| 2 | FF-03 Records / Documents | T1 (15) | Second-highest; primary capture + browse + open territory. |
| 3 | FF-02 Family Vault | T1 (14) | Profile-list + multi-member territory. |
| 4 | FF-08 Notifications | T1 (14) | Signal-to-action queue; structural destination despite F-06 = 1. |
| 5 | FF-05 Prescriptions | T1 (13) | Clinical-emphasis family; daily-medication users justify primary slot. |

### 3.5 SH-CF primary-tab — alternate (6 tabs, +FF-04)

- **DG-R6 from PD-3025** keeps DG-N1 from PD-3019 alive in this register.
- Alternate adds **FF-04 Requests & Shares** as slot 6.
- **Trigger to adopt 6-tab.** Only if device / OEM tab-bar gracefully accommodates 6 (Android material 3 default tolerates 5; some custom shells tolerate 6). Defer the decision: PD-3026 ratifies one default.
- **Default for v0.2.** **5 tabs** as in §3.4. FF-04 reaches via summary-excerpt on FF-01 + notification deep-link + cross-family handoff from FF-03 (consistent with PD-3019 §4.4).

### 3.6 SH-PL primary-tab selection (4 tabs)

| Slot | FF | PD-3025 SH-PL tier | Rationale |
|---|---|---|---|
| 1 | FF-07 Providers (provider-side) | T1 | Provider home + caseload. |
| 2 | FF-04 Requests & Shares | T1 | Receive + respond to share requests. |
| 3 | FF-08 Notifications | T1 | Daily provider alerts. |
| 4 | FF-09 Profile / Settings | T2 | Practice-admin + self-profile. |

- **No FF-01 Home / Overview** — the SH-PL home is FF-07 itself; no separate consumer-style home.

### 3.7 SH-IN primary-tab selection (3 tabs)

| Slot | FF | PD-3025 SH-IN tier | Rationale |
|---|---|---|---|
| 1 | FF-09 Profile / Settings (institutional admin) | T1 | Admin workload daily-to-weekly. |
| 2 | FF-07 Providers (institutional view) | T1 | Clinician roster + provider data. |
| 3 | FF-08 Notifications | T2 | Institutional alerts weekly. |

- **3 tabs is intentional** for SH-IN; FF-04 audit access is reachable from FF-09 admin surface.

### 3.8 Tab labelling discipline

- **Sentence case** in user-facing labels: *Home*, *Records*, *Vault*, *Notifications*, *Prescriptions*.
- **Short.** Tab labels max 12 characters to fit standard tab-bar widths.
- **No abbreviations.** *Notifications* not *Notif*.
- **Active-profile chrome** is a separate persistent affordance, not a tab.

### 3.9 Tab order discipline

- Default order: highest-tier-score first → tied scores broken by left-to-right user-task progression (Home → Records → Vault → Notifications → Prescriptions).
- Tab order is locked once shipped; reshuffling without compelling reason violates STR-08 (tab-shuffle anti-pattern, §12).

---

## 4. FAB (global capture) scope

### 4.1 What the FAB does

- Launches **FF-03 capture flow** from any family that hosts it.
- Mechanism is **M-08 quick-action / intent-invocation** per PD-3019 §3.8.

### 4.2 FAB visibility rules

- **Default.** Visible on FF-01 + FF-02 + FF-03 (the three T1 record-adjacent families).
- **Alternate (DG-N4 alternate from PD-3019).** Visible everywhere — increases capture continuity but risks FAB clashing with destructive-action affordances on FF-09 / FF-10.
- **Reject.** Hidden everywhere — rejects PD-3025 F-06 session-initiation signal that capture is high-frequency.

### 4.3 FAB on T2 / T3 / T4 families

- **FF-04 Requests & Shares.** FAB hidden — composer launch is contextual to a record, not a global gesture.
- **FF-05 Prescriptions / FF-06 Insurance.** FAB hidden — capture is FF-03's territory; medication / insurance classification happens within capture form.
- **FF-07 Providers.** FAB hidden — actions here are share-out from an existing record.
- **FF-08 Notifications.** FAB hidden — destination, not a creation surface.
- **FF-09 Profile / Settings.** FAB hidden — settings should not host capture.
- **FF-10 Emergency.** FAB hidden — distinct emergency-action affordance per §10 emphasis overlay.

### 4.4 FAB during cross-family modal launches

- **FAB suppressed** when a modal (M-06) is on screen — modal owns the screen real estate.
- **FAB suppressed** during the active capture flow — it is the launcher, not the in-flow CTA.

### 4.5 FAB-suppression anti-patterns

- FAB visible on FF-09 destructive-action surfaces → STR-09 (FAB collision with destructive-action).
- FAB visible on FF-10 emergency surfaces → STR-09 variant.
- FAB persistent through modal → STR-10 (FAB-over-modal).

### 4.6 FAB labelling + accessibility

- Icon-only with hidden accessible label *"Capture record"* (announced to screen readers).
- **Target size** ≥ 56dp.
- **Position.** Bottom-right with safe-area inset.
- **Long-press.** Reveals quick-pick: *Photo*, *Document*, *Manual entry* (PD-2994 surface pattern reference).

---

## 5. Home-excerpt density + ordering (FF-01)

### 5.1 What FF-01 home composes

FF-01 is a composition surface that excerpts the highest-tier families' recent / pending content. Each excerpt is reachable via M-05 summary-excerpt mechanism (PD-3019 §3.5).

### 5.2 Default excerpt order (SH-CF)

| Position | Excerpt | Source FF | Rationale |
|---|---|---|---|
| 1 | *Needs your attention* | FF-08 Notifications (top 3 unread) | Highest-priority signal. |
| 2 | *Recent records* | FF-03 (last 3 captured / opened) | Tier 1 record-territory continuity. |
| 3 | *Pending shares* | FF-04 (top 2 in-flight) | Cross-family salience even though FF-04 is T2; shares are time-sensitive. |
| 4 | *Medications today* | FF-05 (today’s due / overdue) | Clinical-emphasis daily relevance. |
| 5 | *Family quick-switch* | FF-02 (recent profiles, max 3) | Profile context salience for multi-member families. |

### 5.3 Excerpt density rule

- **Max 5 sections** on home-screen first viewport.
- **Max 3 items per section** before *see all* affordance.
- **Lazy-load** sections beyond first viewport.
- **Empty-state** for sections with 0 items: explicit empty state, not collapsed silent.

### 5.4 Excerpt content discipline

- Each excerpt item must show: **active-profile context**, **scope chip if scope-bound**, **draft/final badge for medical artefacts**, **expiry banner if time-bounded** (per PD-3019 §7 preservation contract).
- Excerpt items are tappable → M-05 to detail surface in target FF.

### 5.5 Off-tier excerpts (T3 / T4)

- **FF-06 Insurance.** Not on home by default (T3, low daily relevance). Reachable via search / drawer.
- **FF-07 Providers.** Not on home by default in SH-CF. Surfaces during *moment-at-clinic* via §10 overlay.
- **FF-09 Profile / Settings.** Not on home; reached via avatar-tap or drawer.
- **FF-10 Emergency.** Not on home as an excerpt (would dilute calm-state); reachable via lock-screen + widget per §10.

### 5.6 Home-excerpt anti-patterns

- More than 5 first-viewport sections → STR-03 (home-overcrowding).
- Off-tier family on home without clear signal → STR-04 (tier violation in composition).
- Excerpt missing trust-state chips → STR-05 (trust-state absence on excerpt) — also ties to XNV-03 from PD-3019.

### 5.7 Per-shell home-excerpt analogue

- **SH-PL FF-07 home.** Excerpt order: *Needs response* → *Caseload today* → *Recent shares* → *Practice settings*.
- **SH-IN FF-09 admin home.** Excerpt order: *Pending admin actions* → *Roster updates* → *Audit alerts*.

---

## 6. Off-app surfacing rules

### 6.1 Widget rules (home-screen widget)

| Widget content | Source FF | Tier rationale |
|---|---|---|
| Today’s medications + due-soon | FF-05 | T1 + clinical emphasis. |
| Pending shares awaiting your action | FF-04 | T2 with high salience for time-bounded items. |
| Emergency reveal | FF-10 | T4 with **high emphasis overlay**. |
| Quick capture launcher | FF-03 (FAB-equivalent off-app) | T1 + F-06 signal. |

- **Max 4 widget content slots.** Quantity matters: too many widgets dilute glanceable value.
- **User-configurable.** Users can opt out of any widget content; emergency widget is opt-out-by-default *off* until the user enables it (privacy + emphasis trade-off; DG-S2 below).

### 6.2 Lock-screen quick-action rules

- **FF-10 Emergency reveal** (emphasis overlay) — accessible without app unlock when configured by user. Most prominent off-app surface.
- **FF-03 capture quick-action** — accessible from lock-screen capture shortcut (camera-button passthrough where OEM permits).
- **No other lock-screen surfaces** — keep the surface uncluttered.

### 6.3 Push-notification default-enabled set

- **FF-08 inbound notification.** Default ON.
- **FF-05 medication-due reminder.** Default ON for users with active prescriptions; OFF otherwise.
- **FF-04 share-in.** Default ON.
- **FF-10 emergency-grant accessed by recipient.** Default ON (informs grantor that the bundle was viewed).
- **FF-02 family-event.** Default OFF (e.g. another family member updated a profile field) — opt-in to avoid noise.
- **FF-09 settings change.** Default OFF.

### 6.4 App-icon badge rules

- **Single counter, not per-family.** Sum of unread FF-08 + pending FF-04 + due FF-05 = badge count.
- **Cap at 99+.** Standard mobile convention.
- **Reset rule.** Badge clears when user opens FF-08 + dismisses or actions all underlying items.

### 6.5 Off-app anti-patterns

- Widget revealing scope-bound content cross-scope → STR-06 (off-app scope leak).
- Push notification revealing record body + scope-sensitive details → STR-07 (push-notification leak).
- Lock-screen surface for non-emphasis family → STR-11 (lock-screen overuse).
- App-icon badge per-family → STR-12 (badge fragmentation).

### 6.6 Off-app surfacing per-shell

- **SH-PL.** Widget: *Pending responses* (FF-04), *Caseload today* (FF-07). Push defaults: FF-04 share-in, FF-08 alerts.
- **SH-IN.** No widget by default (admin shell rarely consumed in widget mode). Push defaults: FF-08 institutional alerts.

---

## 7. Secondary navigation inventory

### 7.1 What "secondary navigation" covers

- Drawer (hamburger menu).
- Overflow (top-right / shell chrome more-menu).
- Global search.
- Deep-link only (no shell affordance, but reachable via URL).

### 7.2 SH-CF secondary nav

| FF | Tier | Mechanism |
|---|---|---|
| FF-04 Requests & Shares | T2 | Drawer + cross-family handoff + summary-excerpt + notification deep-link. (Promoted to primary tab in 6-tab alternate per §3.5.) |
| FF-07 Providers | T2 | Drawer + cross-family handoff (from FF-04 / FF-05 / FF-06). |
| FF-09 Profile / Settings | T3 | Avatar-tap chrome + drawer. |
| FF-06 Insurance | T3 | Drawer + cross-family handoff (from FF-03 capture). |
| FF-10 Emergency | T4 (emphasis) | Drawer + lock-screen + widget + per-profile FF-02 toggle. |

### 7.3 Search

- **Global search** lives in shell chrome (not a tab).
- **Search scope.** Spans all families the active role can access (PD-2984 + PD-2993).
- **Search results clustered by FF.** Each result chip indicates source family.
- **Search is the universal fallback** for any family not directly reachable.

### 7.4 Deep-link reachability

- **Every family has a deep-link addressable root + per-artefact deep-link** (per PD-3019 §6).
- **Deep-link landing follows preservation contract** (PD-3019 §7) regardless of tier.

### 7.5 Drawer ordering

- **Tier-driven order.** T2 first → T3 → T4. Within tier, alphabetical.
- **Pinned sections.** *Settings* is always last (chrome convention).

### 7.6 Secondary-nav anti-patterns

- T1 family in drawer (should be primary tab) → STR-02 (tier-vs-mechanism mismatch).
- T4 family promoted to primary tab without emphasis-overlay justification → STR-08 (tab-overcrowding).
- Search omitting family from results due to ranking (rather than role / scope) → STR-01 (search-scope incorrectness).

---

## 8. Per-shell structural divergence

### 8.1 Why divergence is necessary

- SH-CF, SH-PL, SH-IN serve fundamentally different identities + use patterns.
- A single structure for all three would compromise each.

### 8.2 SH-CF structure (canonical)

- **Primary tabs (5):** FF-01, FF-03, FF-02, FF-08, FF-05.
- **FAB:** FF-03 capture, visible on FF-01 / FF-02 / FF-03.
- **Home (FF-01) excerpts:** per §5.2.
- **Drawer:** FF-04, FF-07, FF-06, FF-10 (emphasis), FF-09 (settings always-last).
- **Off-app:** medication widget, shares widget, emergency widget (opt-in), capture lock-screen.

### 8.3 SH-PL structure

- **Primary tabs (4):** FF-07, FF-04, FF-08, FF-09.
- **No FAB** — provider work-flows do not feature a global capture analogue (provider-authored content is contextual within FF-07 actions).
- **Home (FF-07 caseload).** Excerpts: *Needs response* → *Caseload today* → *Recent shares* → *Practice settings*.
- **Drawer:** FF-03 (read-only shared records), FF-05 (read-only prescription history of patients).
- **Off-app:** *Pending responses* widget, push default = FF-04 share-in.

### 8.4 SH-IN structure

- **Primary tabs (3):** FF-09, FF-07, FF-08.
- **No FAB.**
- **Home (FF-09 admin home).** Excerpts: *Pending admin actions* → *Roster updates* → *Audit alerts*.
- **Drawer:** FF-04 (audit-only).
- **Off-app:** push default = FF-08 institutional alerts only.

### 8.5 Cross-shell structural anchors (invariant)

- **Active-profile / active-shell chrome** in every shell (T-01 binding).
- **Tab-bar position** (bottom on mobile) consistent across shells.
- **Search affordance** consistent across shells.
- **Drawer mechanic** consistent across shells.

---

## 9. Per-role surfacing rules (SH-CF)

### 9.1 Default tabs per role

| Role | Default tabs (5-tab) | Notes |
|---|---|---|
| CF-01 Primary guardian | All 5 default tabs as §3.4. | Full footprint. |
| CF-02 Shared caregiver | All 5 default tabs. | Tabs identical; per-tab content scope-limited. |
| CF-03 Extended family | FF-01, FF-08, FF-02, FF-03 (4-tab variant; FF-05 hidden as not in scope). | FF-05 + FF-04 reachable via drawer + summary-excerpt. |
| CF-04 Specific-scope viewer | FF-01, FF-08, FF-03 (3-tab variant). | Narrow scope; FF-02 + FF-05 not in default tab set. |

### 9.2 Per-role home-excerpt overlay

- **CF-01.** Full §5.2 default.
- **CF-02.** Same as CF-01 with scope-limited filtering on each excerpt.
- **CF-03.** Excerpt set narrows to FF-08 + FF-03 + FF-02 quick-switch.
- **CF-04.** Excerpt set narrows to FF-08 + FF-03 (only the records they have explicit scope on).

### 9.3 Per-role empty-state guidance

- Tab visible to role but no content yet → role-appropriate empty-state copy (governed by content-design cadence; PD-3024 only specifies the structural slot).
- Tab not visible to role → tab is omitted, not greyed out.

### 9.4 Per-role anti-patterns

- Tab visible to a role that cannot access it → STR-01 variant (visibility leak).
- Empty-state revealing existence of cross-scope content → XNV-12 from PD-3019 (cross-scope audit leak).
- Tab greying instead of omission → STR-08 variant (visual confusion).

---

## 10. Emphasis-overlay operationalisation

### 10.1 What an emphasis overlay is

- A surfacing rule that elevates a *low-frequency but critical* family beyond its tier-driven default. Not a tier shift; an overlay.

### 10.2 FF-10 high-emphasis overlay

| Surface | Behaviour |
|---|---|
| Lock-screen quick-action | Visible (when configured by user). |
| Home-screen widget | Available (opt-in). |
| Shell chrome | Persistent *Emergency* affordance accessible from every family with a long-press gesture (DG-S3). |
| Drawer | Listed (T4 family). |
| Search | Indexed. |
| Push notification | Sent to grantor when emergency bundle is accessed by recipient. |

### 10.3 FF-07 moment-at-clinic overlay

- **Trigger.** Calendar-detected clinic appointment within ±2 hours, or user-initiated *I'm at a clinic* gesture (DG-S5).
- **Effect.**
  - FF-07 elevated to home excerpt position 2 (above FF-04 pending shares) for the duration.
  - Quick-pick widget temporarily added: *Insurance card* (FF-06 deep-link) + *Active medications* (FF-05 deep-link).
- **Timeout.** Auto-revert at appointment end + 1 hour.
- **Privacy.** Calendar reading is opt-in; default OFF. Manual gesture is always available.

### 10.4 Emphasis-overlay discipline

- Emphasis overlays are **scoped + temporary**. They never become permanent tier shifts.
- Emphasis overlays **never override hard gates**. Cross-scope content remains hidden regardless of emphasis.
- Each emphasis overlay has a **clear trigger + clear timeout**.

### 10.5 Emphasis-overlay anti-patterns

- Emphasis overlay applied without trigger evidence → STR-08 variant (overlay misuse).
- Emphasis overlay leaking cross-scope content → STR-06 variant (off-app scope leak).
- Emphasis overlay competing with active flow → STR-04 variant (focus-stealing overlay).

---

## 11. PD-3019 DG-N reconciliation (defaults now defensible)

### 11.1 DG-N1 — Primary-tab choice per shell

- **PD-3019 default.** *5-tab SH-CF / 4-tab SH-PL / 3-tab SH-IN.*
- **PD-3024 reconciliation.** **Confirmed** (per §3.4 + §3.6 + §3.7) with explicit ranking-driven justification per slot.
- **DG-R6 from PD-3025** (5 vs 6 tabs SH-CF) remains the live decision; PD-3024 holds at 5.

### 11.2 DG-N2 — Notifications: tab vs bell

- **PD-3019 default.** *Primary tab in SH-CF + SH-PL; bell in SH-IN.*
- **PD-3024 reconciliation.** **Confirmed** (§3.4 + §3.6 + §3.7). FF-08 is T1 in SH-CF + SH-PL → tab; T2 in SH-IN → tab still (because shell only has 3 tabs and FF-08 fills slot 3 at T2 score).

### 11.3 DG-N3 — FF-10 setup entry — modal / dedicated flow / tab

- **PD-3019 default.** *Modal from FF-09 (today); dedicated flow from FF-02 (alt).*
- **PD-3024 reconciliation.** Default = modal from FF-09 *and* dedicated flow from FF-02 (per-profile toggle on profile detail). Both surfaces converge on the same setup flow. FF-10 is not a primary tab regardless.

### 11.4 DG-N4 — Global FAB visibility

- **PD-3019 default.** *Visible in FF-01 + FF-02 + FF-03.*
- **PD-3024 reconciliation.** **Confirmed** (per §4.2). FAB is hidden in FF-04..FF-10 to avoid collision with destructive + scope-sensitive affordances.

### 11.5 DG-N5..N7 (out-of-scope here)

- DG-N5 back-stack on profile switch — covered by PD-3019 §6.5; PD-3024 does not amend.
- DG-N6 ambiguous-shell deep-link — covered by PD-3019 §9.2; PD-3024 does not amend.
- DG-N7 dedicated breadcrumb skin — left to PD-3026 stakeholder choice.

---

## 12. Structure anti-pattern register (STR-01..STR-12)

| ID | Anti-pattern | Detection | Doctrinal binding |
|---|---|---|---|
| STR-01 | Visibility leak (tab / search / excerpt for FF a role cannot access) | design-review, CI (visibility lint) | PD-2984 + PD-2993 |
| STR-02 | Tier-vs-mechanism mismatch (T1 in drawer / T4 promoted as primary tab) | design-review | PD-3025 + this doc |
| STR-03 | Home overcrowding (> 5 first-viewport sections) | design-review | P-03 cognitive load |
| STR-04 | Tier violation in composition (off-tier family in primary slot without justification) | design-review | this doc §5 |
| STR-05 | Trust-state absence on home excerpt | design-review, CI (trust-chip lint) | PD-3019 XNV-03 |
| STR-06 | Off-app scope leak (widget / lock-screen revealing cross-scope content) | design-review, QA, privacy review | PD-2993 + T-04 |
| STR-07 | Push-notification leak (revealing record body / scope-sensitive details) | design-review, privacy review | T-04 |
| STR-08 | Tab-shuffle (reshuffling tab order without compelling reason) | design-review | P-01 |
| STR-09 | FAB collision with destructive-action affordance | design-review | T-05 |
| STR-10 | FAB-over-modal (FAB persistent during modal) | design-review, CI (modal-FAB lint) | P-03 |
| STR-11 | Lock-screen overuse (non-emphasis family on lock-screen) | design-review | T-04 + P-03 |
| STR-12 | Badge fragmentation (per-family badges instead of single counter) | design-review | P-03 |

### 12.1 Detection coverage summary

- **CI-enforceable.** STR-01 visibility lint, STR-05 trust-chip lint, STR-10 modal-FAB lint.
- **Design-review.** All 12 (CI as supplementary).
- **QA + privacy review.** STR-06 off-app scope leak, STR-07 push leak.

---

## 13. Cross-document cascade register

| # | Target | Cascade action | Trigger |
|---|---|---|---|
| CR-S01 | PD-3026 | Validate this doc + PD-3025 as a bundle; resolve DG-S1..DG-S6 + DG-R6 (carried forward). | Immediate (next subtask under PD-3021). |
| CR-S02 | PD-3023 | Refinement protocol consumes §15 limitations + live telemetry + tier shifts. | Follows PD-3026 sign-off. |
| CR-S03 | PD-3019 v0.2 | DG-N1..N4 reconciled (§11); cross-link to PD-3024 §3 + §4. | PD-3019 v0.2 (post-PD-3018 sign-off). |
| CR-S04 | PD-3020 | If validation surfaces a family-definition issue (e.g. FF-06 should fold into FF-03), raise as a PD-3020 amendment, not PD-3024. | On surfacing. |
| CR-S05 | PD-2994 | Per-FG surface density may vary by tier (cascade idea originated in PD-3025; PD-3024 confirms). | PD-2994 v0.3. |
| CR-S06 | PD-2978 ticket template | Tickets declare *target tier* + *surfacing mechanism* (primary tab / drawer / search-only / quick-action / etc.). | Next template cycle. |
| CR-S07 | Release-planning doctrine | Tier 1 families + emphasis-overlay families are release-1 candidates. | Release-planning authoring. |
| CR-S08 | PD-3005 | XNV-style anti-patterns expanded with STR-01..STR-12. | PD-3005 next MINOR. |

---

## 14. Open questions — DGs for PD-3026 validation

| # | Gate | Default | Alternate | Reject |
|---|---|---|---|---|
| DG-S1 | SH-CF tab count — 5 or 6? (Carries DG-R6 from PD-3025 + DG-N1 from PD-3019.) | 5 tabs | 6 tabs (add FF-04) | 4 tabs (drop FF-05 to overflow) |
| DG-S2 | Emergency widget — opt-in by default or opt-out by default? | Opt-in (off by default) | Opt-out (on by default) | Mandatory on (no toggle) |
| DG-S3 | Persistent shell-chrome emergency affordance — long-press gesture or always-visible icon? | Long-press gesture (lower-friction reveal) | Always-visible icon (higher discoverability, more chrome cost) | No persistent affordance |
| DG-S4 | Home composition source order — start with notifications or with records? | Notifications first (signal-to-action) | Records first (continuity + capture proximity) | Family-switch first |
| DG-S5 | Moment-at-clinic overlay trigger — calendar-derived (opt-in), manual gesture, or both? | Both (calendar opt-in + manual always available) | Manual only | Calendar only |
| DG-S6 | App-icon badge composition — sum of FF-08 + FF-04 + FF-05, or just FF-08? | Sum of all three | FF-08 only | No badge |

---

## 15. Known limitations

1. **No empirical pre-launch usability test of the structure.** PD-3026 is doctrinal validation; usability testing (card-sort, tree-test, task-based) follows post-PD-2994 v0.2.
2. **Tab count assumes single-handed mobile usage.** Tablet + foldable variants will need a structural addendum.
3. **Widget + lock-screen vary by OEM.** iOS / Android / Huawei differ; structural rules here are intent-level, not platform-level.
4. **Calendar-derived moment-at-clinic overlay is privacy-sensitive.** §10.3 keeps it opt-in; production may add additional scopes (consent ledger, etc.).
5. **Per-role tab variation may surprise users who change role mid-session.** Tab transitions on role-change need a smooth animation + chrome state reset (engineering concern).
6. **No multi-app-instance support modelled.** Users with both SH-CF + SH-PL identities operate two app instances in v1.
7. **Drawer-vs-overflow choice not codified.** Some platforms favour drawer; others overflow. PD-3024 requires *secondary nav*; surface choice deferred to platform-design layer.
8. **Emphasis overlay competes with low-tier surfacing rules.** When a Tier 4 family is on emphasis overlay, it temporarily occupies real-estate that another mechanism (e.g. drawer position) would otherwise hold; conflict precedence is overlay > tier default.
9. **Onboarding-state structure not modelled.** Pre-vault-creation users have a different structural need; covered separately by onboarding-flow doctrine.
10. **Internationalisation of tab labels not modelled.** §3.8 12-character cap is English-anchored; localisation budget may need to vary.

---

## 16. Self-acceptance gate

1. Purpose + scope + non-goals (§1). ✓
2. Anchoring to PD-3025, PD-3020, PD-3019, PD-2994, hard gates, principles, roles (§2). ✓
3. Primary-tab selection rules per shell with inclusion / exclusion criteria + ordering discipline (§3). ✓
4. FAB scope rules with per-family visibility + suppression discipline (§4). ✓
5. Home-excerpt density + ordering with per-shell analogue + anti-patterns (§5). ✓
6. Off-app surfacing rules — widget, lock-screen, push defaults, app-icon badge — with per-shell variation (§6). ✓
7. Secondary navigation inventory + drawer ordering + search behaviour + deep-link reachability (§7). ✓
8. Per-shell structural divergence with cross-shell anchors (§8). ✓
9. Per-role surfacing rules within SH-CF (§9). ✓
10. Emphasis overlay operationalisation for FF-10 + FF-07 with discipline + anti-patterns (§10). ✓
11. PD-3019 DG-N1..N4 reconciliation with explicit defaults (§11). ✓
12. STR-01..STR-12 structure anti-pattern register with detection coverage (§12). ✓
13. 8-entry cross-document cascade register (§13). ✓
14. 6 DGs for PD-3026 (§14). ✓
15. 10 known limitations (§15). ✓

All 15 checked.

---

## 17. Handoff

### 17.1 To PD-3026 (validation)

- Validate this doc + PD-3025 as a paired bundle.
- Carry forward DG-R6 from PD-3025; resolve alongside DG-S1..DG-S6.
- Mandatory stakeholders: Mobile Product Lead, Design Lead, Mobile Engineering Lead, QA Lead, Accessibility Lead, Clinical Advisor (FF-05 home + clinical-emphasis overlay), Privacy / Compliance Lead (off-app surfacing + emergency overlay + push defaults).

### 17.2 To PD-3023 (refinement)

- §15 limitations + §14 DGs feed the refinement protocol’s evidence-driven re-evaluation cycle.
- Tier shifts in PD-3025 cascade to §3 / §4 / §5 / §6 / §7 / §10 of this doc.

### 17.3 To PD-3019 maintainer

- DG-N1..N4 reconciliation per §11. Apply to PD-3019 v0.2.

### 17.4 To PD-2994 maintainers

- Per-FG surface density may vary by tier (CR-S05). Add tier annotation to per-FG schema in v0.3.

### 17.5 To Mobile Engineering Lead

- §3 tab structure + §4 FAB rules + §6 off-app surfacing rules — concrete defaults for build.
- §9 per-role tab + chrome variation — coordinate with shell-level role state machinery.
- §11 DG-N reconciliation — replace placeholders in PD-3019 implementation pass.

### 17.6 To QA Lead

- Test charter additions: STR-01..STR-12 (CI, design-review, QA + privacy splits per §12.1).
- Per-shell + per-role tab visibility tests.

### 17.7 To Privacy / Compliance Lead

- §6.5 off-app anti-patterns (STR-06, STR-07, STR-11) — review explicitly.
- §10 emphasis overlays (FF-10 + FF-07) — calendar-derived trigger needs explicit consent ledger entry.

### 17.8 To Accessibility Lead

- §3.8 tab labelling discipline + §4.6 FAB target size + accessible label.
- §5.4 home-excerpt trust-state chips need a11y rendering (announcement order, label clarity).

### 17.9 To onboarding

- §§1, 3, 5, 8, 11 are the canonical orientation reading for app-structure authors.

---

## 18. Changelog

| Version | Author | Date | Change |
|---|---|---|---|
| 0.1 | PD-3024 | 2026-04-23 | Initial app-structure operationalisation of PD-3025 family importance hierarchy. §§1–2 purpose + scope + anchoring to PD-3025 ranking, PD-3020 families, PD-3019 navigation, PD-2994 UI architecture, hard gates, UX + trust principles, roles. §3 primary-tab selection rules per shell with inclusion / exclusion criteria, SH-CF default 5-tab (FF-01, FF-03, FF-02, FF-08, FF-05) and 6-tab alternate (+ FF-04), SH-PL 4-tab (FF-07, FF-04, FF-08, FF-09), SH-IN 3-tab (FF-09, FF-07, FF-08), labelling + ordering discipline. §4 FAB global-capture scope: visible on FF-01 + FF-02 + FF-03 in SH-CF, hidden in SH-PL + SH-IN, suppression rules, accessibility specs. §5 home-excerpt density + ordering: 5 default sections (Needs your attention → Recent records → Pending shares → Medications today → Family quick-switch), max-3-items, lazy-load, per-shell analogue. §6 off-app surfacing: widget rules (medications + shares + emergency + capture), lock-screen quick-actions (FF-10 + FF-03 only), push-notification defaults (FF-08 + FF-05 + FF-04 + FF-10), single app-icon badge composition. §7 secondary navigation inventory: drawer + overflow + global search + deep-link, drawer tier-driven ordering. §8 per-shell structural divergence with cross-shell anchors. §9 per-role surfacing rules for CF-01..CF-04 with default tab variations + per-role home-excerpt overlay + empty-state guidance. §10 emphasis overlay operationalisation: FF-10 high-emphasis (lock-screen + widget + persistent shell-chrome affordance + push), FF-07 moment-at-clinic overlay (calendar-derived opt-in + manual trigger + auto-revert). §11 PD-3019 DG-N1..N4 reconciliation with explicit ranking-driven defaults. §12 STR-01..STR-12 structure anti-pattern register with CI / design-review / QA + privacy detection split. §13 8-entry cross-document cascade register. §14 6 DGs (DG-S1..DG-S6 — tab count, emergency widget default, persistent emergency affordance, home composition order, moment-at-clinic trigger, app-icon badge composition). §15 10 known limitations. §16 self-acceptance (15 ✓). §17 handoff to PD-3026 / PD-3023 / PD-3019 / PD-2994 / Mobile Engineering / QA / Privacy / Accessibility / onboarding. |
