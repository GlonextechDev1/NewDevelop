/**
 * Profile Hero — Action Telemetry Seam (PD-872)
 *
 * One-line, dependency-free wrapper that every Quick Action button
 * invokes when tapped (including the disabled-Share case, so we can
 * measure how often users hit the disabled state and decide later
 * whether to surface a non-share alternative).
 *
 * v1 implementation just `console.info`s a structured breadcrumb. The
 * destination is a pluggable seam, not a vendor binding: when an
 * analytics provider (Segment, Posthog, custom backend endpoint, …) is
 * adopted, the body of `trackHeroAction` gets the dispatch and every
 * call site stays untouched. PD-867's known-limitations doc already
 * tags telemetry as a v2 concern; this seam discharges its v1 obligation.
 *
 * Why a free function rather than a hook:
 *   - Action handlers fire imperatively (`onClick`), not declaratively;
 *     no React state needs to participate.
 *   - Keeping it hook-free means the helper can be called from
 *     non-React contexts in the future (route-handler post-action
 *     server-side mirror, e.g.) without a re-shape.
 *
 * Why an enum-style action ID list:
 *   - Forces every analytics dimension addition through a code review
 *     touch on this file.
 *   - The QA scenario (PD-873) and the analytics dashboard (future)
 *     can both import `HERO_ACTION_IDS` and stay in lockstep with the
 *     producer side.
 */
import type { ProfileType } from "@/components/family-vault/FamilyProfileCard";

/**
 * Closed enumeration of every event the Hero surface can emit. New
 * actions added by future tickets must extend this list (and update the
 * QA matrix in PD-873 / the analytics dashboard schema).
 *
 *   - `upload-record`              : Upload record button tapped (navigates).
 *   - `add-health-event`           : Add health event button tapped (navigates).
 *   - `request-records`            : Request records button tapped (navigates).
 *   - `share-profile`              : Share profile button tapped on an enabled
 *                                    profile (navigates).
 *   - `share-profile-blocked`      : Share profile tapped on a profile where
 *                                    the rule disables it (no navigation).
 *                                    Useful for measuring user friction with
 *                                    the guardian-managed restriction.
 *   - `edit-profile-stub`          : Edit profile tapped while the in-place
 *                                    editor is unbuilt (renders the 6-second
 *                                    stub message). Becomes obsolete the
 *                                    moment the real editor lands; until
 *                                    then it's a usefulness signal for that
 *                                    PR's prioritisation.
 */
export const HERO_ACTION_IDS = [
  "upload-record",
  "add-health-event",
  "request-records",
  "share-profile",
  "share-profile-blocked",
  "edit-profile-stub",
] as const;

export type HeroActionId = (typeof HERO_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the Profile Context Summary Cards
 * surface (PD-876 / PD-3267) can emit. Sibling to `HERO_ACTION_IDS` per
 * PD-876 §6.3 **Shape B** (no rename of the existing exports — keeps
 * PD-874's hero-implementation doc valid and avoids a churn-y rename
 * across the PD-869 subtree).
 *
 *   - `view-documents`         : Documents card tapped (live or live-zero,
 *                                navigates to `/uploads?profileId=…`).
 *   - `view-activity`          : Recent activity card tapped (live or
 *                                live-zero, navigates to `/timeline?…`).
 *   - `view-medications-stub`  : Active medications card tapped while the
 *                                data source is unbuilt (renders the
 *                                6-second stub message). Becomes obsolete
 *                                the moment the real data lands.
 *   - `view-providers-stub`    : Linked providers card tapped while the
 *                                data source is unbuilt. Same treatment
 *                                as `view-medications-stub`.
 *   - `view-requests`          : Pending requests card tapped. Note: this
 *                                card wears the placeholder visual
 *                                treatment (em-dash value) but navigates
 *                                to a real destination — so the event id
 *                                does NOT carry the `-stub` suffix.
 */
export const SUMMARY_CARD_ACTION_IDS = [
  "view-documents",
  "view-activity",
  "view-medications-stub",
  "view-providers-stub",
  "view-requests",
] as const;

export type SummaryCardActionId = (typeof SUMMARY_CARD_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the Personal Information section
 * (PD-883 / PD-882) can emit. Sibling to `HERO_ACTION_IDS` and
 * `SUMMARY_CARD_ACTION_IDS` per PD-883 §6.3 **Shape B** — the section
 * owns its own narrow enum rather than re-using the hero or summary
 * surfaces' ids.
 *
 * V1 emits exactly one event because the section is read-only at v1
 * (the in-place editor lands with PD-904). The Optional identifiers
 * row is the sole interactive surface today.
 *
 *   - `view-identifiers-stub`  : Optional identifiers row tapped while
 *                                the identifier model is unbuilt
 *                                (renders the 6-second stub message).
 *                                Becomes obsolete the moment the real
 *                                model + editor land; until then it's
 *                                a usefulness signal for that PR's
 *                                prioritisation.
 */
export const PERSONAL_INFO_ACTION_IDS = ["view-identifiers-stub"] as const;

export type PersonalInfoActionId = (typeof PERSONAL_INFO_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the Health Basics section
 * (PD-887 / PD-3783) can emit. Sibling to `HERO_ACTION_IDS`,
 * `SUMMARY_CARD_ACTION_IDS`, and `PERSONAL_INFO_ACTION_IDS` per
 * PD-887 §6 **Shape B** — the section owns its own narrow enum
 * rather than re-using hero, summary, or personal-info ids.
 *
 * V1 emits exactly one event because the section is read-only at v1
 * (editing lands with PD-904) and only the Insurance row is
 * interactive (all clinical fields are read-only at v1 per PD-887
 * §5.1). When Insurance is modelled end-to-end in a future ticket
 * this enum shrinks to zero and can be removed.
 *
 *   - `view-insurance-stub`  : Insurance row tapped while the
 *                              insurance model is unbuilt (renders
 *                              the 6-second stub message). Becomes
 *                              obsolete the moment the real model +
 *                              editor land; until then it's a
 *                              usefulness signal for that PR's
 *                              prioritisation.
 */
export const HEALTH_BASICS_ACTION_IDS = ["view-insurance-stub"] as const;

export type HealthBasicsActionId =
  (typeof HEALTH_BASICS_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the Profile Section Navigation
 * (PD-896 / PD-895 / PD-899) can emit. Sibling to the four existing
 * surface enums per PD-896 §6 **Shape B** — the navigation owns its
 * own narrow enum rather than re-using hero, summary, personal-info,
 * or health-basics ids.
 *
 * V1 emits exactly one event per registry entry because the navigation
 * is registry-driven (PD-896 §1.5) and every tap is a navigation-intent
 * signal. The enum has exactly one id per `PROFILE_SECTIONS` entry; if
 * the registry grows, this enum grows by the same count in the same PR.
 *
 *   - `view-section-personal-information`  : Personal information nav
 *                                            item tapped (in-page scroll
 *                                            + hash update).
 *   - `view-section-health-basics`         : Health basics nav item tapped.
 *   - `view-section-medical-records`       : Medical records nav item tapped.
 *   - `view-section-health-timeline`       : Health timeline nav item tapped.
 *   - `view-section-profile-notes`         : Profile notes nav item tapped.
 *   - `view-section-shared-access`         : Shared access nav item tapped.
 *
 * PD-896 §3.1 ADR-5: the navigation does NOT emit on scrollspy-driven
 * active-state changes; only on explicit user-initiated clicks /
 * activations. Tracking scroll position would be event-noise at
 * analytics volume.
 */
export const SECTION_NAV_ACTION_IDS = [
  "view-section-personal-information",
  "view-section-health-basics",
  "view-section-medical-records",
  "view-section-health-timeline",
  "view-section-profile-notes",
  "view-section-shared-access",
] as const;

export type SectionNavActionId = (typeof SECTION_NAV_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the page-level Quick Action Strip
 * (PD-910 / PD-911) can emit. Sibling to the five existing surface
 * enums per PD-876 §6.3 **Shape B** — the strip owns its own narrow
 * enum rather than re-using the hero's `HERO_ACTION_IDS`, because the
 * strip's action semantics diverge from the hero's (see PD-910 planning
 * comment: the two surfaces share 3 destinations but have distinct
 * analytics intent — hero is identity-dispatch, strip is
 * workflow-dispatch; analytics needs to tell them apart).
 *
 *   - `strip-upload-document`         : Upload document tile tapped
 *                                       (navigates to `/uploads?…`).
 *                                       Analytics can diff this against
 *                                       `upload-record` (the hero's
 *                                       sibling) to measure which entry
 *                                       surface users prefer for the
 *                                       same destination.
 *   - `strip-add-health-event`        : Add health event tile tapped
 *                                       (navigates to `/timeline?…`).
 *   - `strip-request-provider-records`: Request provider records tile
 *                                       tapped (navigates to `/requests?…`).
 *   - `strip-share-records`           : Share records tile tapped
 *                                       (navigates to `/shares?…&mode=records`).
 *                                       Distinct from the hero's
 *                                       `share-profile` — that surface
 *                                       shares profile access; this
 *                                       surface shares record content.
 *   - `strip-manage-profile-stub`     : Manage profile tile tapped while
 *                                       the management surface is
 *                                       unbuilt (renders the 6-second
 *                                       stub message, same pattern as
 *                                       hero's `edit-profile-stub`).
 *                                       Becomes obsolete the moment the
 *                                       management surface lands; until
 *                                       then it's a usefulness signal
 *                                       for that PR's prioritisation.
 */
export const QUICK_ACTION_STRIP_ACTION_IDS = [
  "strip-upload-document",
  "strip-add-health-event",
  "strip-request-provider-records",
  "strip-share-records",
  "strip-manage-profile-stub",
] as const;

export type QuickActionStripActionId =
  (typeof QUICK_ACTION_STRIP_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the page-level Recent Activity
 * panel (PD-915 / PD-918) can emit. Sibling to the six existing
 * surface enums per PD-876 §6.3 **Shape B** — the panel owns its own
 * narrow enum rather than re-using the summary cards' or strip's ids,
 * because the panel's action semantics diverge (summary cards
 * summarise counts; strip initiates workflows; panel surfaces
 * timeline-adjacent lists).
 *
 * V1 note: the panel is rendered as a server component at v1 (pure
 * Link CTAs with no client-side state or interactive handlers). These
 * ids are forward-declared here so the QA (PD-919) and architecture
 * (PD-916) docs have a stable surface to reference, and so the future
 * client upgrade (when live counts land and CTAs grow telemetry
 * emission) has a pre-wired event schema. Until that upgrade the
 * enum has no emitters at runtime — this is intentional and
 * documented in PD-916.
 *
 *   - `recent-activity-view-uploads`           : Uploads stream CTA
 *                                                tapped (navigates to
 *                                                `/uploads?…&filter=recent`).
 *   - `recent-activity-view-requests`          : Requests stream CTA
 *                                                tapped (navigates to
 *                                                `/requests?…&filter=recent`).
 *   - `recent-activity-view-provider-responses`: Provider responses
 *                                                stream CTA tapped
 *                                                (navigates to
 *                                                `/requests?…&filter=responses`).
 *                                                Distinct from
 *                                                `recent-activity-view-requests`
 *                                                — same route, different
 *                                                filter, different intent.
 *   - `recent-activity-view-shares`            : Shares stream CTA
 *                                                tapped (navigates to
 *                                                `/shares?…&filter=recent`).
 *                                                Distinct from the
 *                                                strip's `strip-share-records`
 *                                                — that surface initiates
 *                                                a new share; this one
 *                                                reviews past shares.
 */
export const RECENT_ACTIVITY_ACTION_IDS = [
  "recent-activity-view-uploads",
  "recent-activity-view-requests",
  "recent-activity-view-provider-responses",
  "recent-activity-view-shares",
] as const;

export type RecentActivityActionId =
  (typeof RECENT_ACTIVITY_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the page-level Suggested Next
 * Actions Panel (PD-920 / PD-924) can emit. Sibling to the seven
 * existing surface enums per PD-876 §6.3 **Shape B** — the panel owns
 * its own narrow enum rather than re-using the strip's, summary cards',
 * or recent-activity ids, because the panel's action semantics diverge
 * (strip is anytime workflow dispatch; summary cards summarise current
 * state; recent activity reflects look-back; this panel is a
 * look-forward "next move" prompt).
 *
 * V1 note: the panel is rendered as a server component at v1 (pure
 * Link CTAs with no client-side state or interactive handlers). These
 * ids are forward-declared here so the QA (PD-921), accessibility
 * (PD-923), and microcopy (PD-925) docs have a stable surface to
 * reference, and so the future client upgrade (when tile relevance
 * gains data inputs and CTAs grow telemetry emission) has a pre-wired
 * event schema. Until that upgrade the enum has no emitters at runtime
 * — this is intentional and documented in PD-925 §1.5.
 *
 *   - `next-action-upload-immunization` : Upload first immunization
 *                                         record tile tapped (navigates
 *                                         to `/uploads?type=immunization`).
 *                                         Distinct from the hero's
 *                                         `upload-record` and the
 *                                         strip's `strip-upload-document`
 *                                         — same `/uploads` route family
 *                                         but a typed flow; analytics
 *                                         needs to distinguish "upload
 *                                         anything" from "upload
 *                                         immunisation specifically".
 *   - `next-action-add-allergy`         : Add allergy information tile
 *                                         tapped (navigates to
 *                                         `/timeline?type=allergy`).
 *                                         Distinct from the hero's
 *                                         `add-health-event` and the
 *                                         strip's `strip-add-health-event`
 *                                         — same `/timeline` route family
 *                                         but typed to allergies.
 *   - `next-action-request-gp`          : Request records from GP tile
 *                                         tapped (navigates to
 *                                         `/requests?template=gp`).
 *                                         Distinct from the hero's
 *                                         `request-records` and the
 *                                         strip's `strip-request-provider-records`
 *                                         — pre-keyed to the GP request
 *                                         template.
 *   - `next-action-link-insurance`      : Link insurance information
 *                                         tile tapped (navigates to
 *                                         `/uploads?type=insurance`).
 *                                         Sibling to the health-basics
 *                                         `view-insurance-stub` but
 *                                         semantically different — that
 *                                         id signals interest in the
 *                                         insurance editor (currently a
 *                                         stub); this id signals a
 *                                         linking workflow.
 */
export const SUGGESTED_NEXT_ACTIONS_ACTION_IDS = [
  "next-action-upload-immunization",
  "next-action-add-allergy",
  "next-action-request-gp",
  "next-action-link-insurance",
] as const;

export type SuggestedNextActionsActionId =
  (typeof SUGGESTED_NEXT_ACTIONS_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the page-level Release Key Status
 * Card (PD-928 / PD-929) can emit. Sibling to the eight existing
 * surface enums per PD-876 §6.3 **Shape B** — the card owns its own
 * narrow enum rather than re-using the suggested-next-actions or
 * quick-action-strip ids, because the card's action semantics diverge:
 * the strip and the panel are workflow-dispatch and look-forward
 * respectively; the card is a *status read* whose forward-declared ids
 * correspond to the possible future "view release key details"
 * surfaces (one per visible state) — analytics needs to tell them
 * apart.
 *
 * V1 note: the card is rendered as a server component at v1, with **no
 * focusable descendants and no CTAs** (PD-932 §3.4). These ids are
 * forward-declared so the QA (PD-931), accessibility (PD-933), and
 * microcopy (PD-932) docs have a stable surface to reference, and so
 * the future client upgrade (when the release / handover mechanism
 * lands and the card grows per-state CTAs) has a pre-wired event
 * schema. Until that upgrade the enum has no emitters at runtime —
 * this is intentional and documented in PD-932 §8.2.
 *
 *   - `release-status-view-child-managed`             : Child managed
 *                                                       state's CTA
 *                                                       tapped (future).
 *   - `release-status-view-future-release-eligible`   : Release Key set
 *                                                       state's CTA
 *                                                       tapped (future).
 *                                                       The signature
 *                                                       state per
 *                                                       PD-932 §3.5.
 *   - `release-status-view-adult-transfer-possible`   : Handover planned
 *                                                       state's CTA
 *                                                       tapped (future).
 *   - `release-status-view-independent-already`       : Self-managed
 *                                                       state's CTA
 *                                                       tapped (future).
 *   - `release-status-view-privately-managed`         : Privately
 *                                                       managed state's
 *                                                       CTA tapped
 *                                                       (future).
 *
 * Forward-declared (commented out): `release-status-view-transfer-pending`
 * — add when the upstream `transferPending` state ships (PD-932 §6.3).
 */
export const RELEASE_KEY_STATUS_CARD_ACTION_IDS = [
  "release-status-view-child-managed",
  "release-status-view-future-release-eligible",
  "release-status-view-adult-transfer-possible",
  "release-status-view-independent-already",
  "release-status-view-privately-managed",
  // "release-status-view-transfer-pending",
] as const;

export type ReleaseKeyStatusCardActionId =
  (typeof RELEASE_KEY_STATUS_CARD_ACTION_IDS)[number];

/**
 * Independent transfer placeholder surface (PD-940). Kept narrow so the
 * route and entry CTA share one enum without overloading release-card ids.
 *
 *   - `independent-transfer-entry-navigate` : User followed the entry link
 *                                           from the Release Key Status Card
 *                                           to `/family-vault/…/independent-transfer`.
 */
export const INDEPENDENT_TRANSFER_ACTION_IDS = [
  "independent-transfer-entry-navigate",
] as const;

export type IndependentTransferActionId =
  (typeof INDEPENDENT_TRANSFER_ACTION_IDS)[number];

/**
 * Closed enumeration of every event the page-level Release Key Detail
 * Drawer (PD-934 / PD-935 / PD-939) can emit. Sibling to the nine
 * existing surface enums per PD-876 §6.3 **Shape B** — the drawer
 * owns its own narrow enum rather than re-using the
 * `RELEASE_KEY_STATUS_CARD_ACTION_IDS` (which are forward-declared
 * for the card's *own* future per-state CTAs and remain unemitted at
 * v1 per PD-932 §3.4 / PD-929 ADR-4).
 *
 * 10th telemetry surface in the profile-detail page family. Two ids
 * active at v1 (open + close emit on every drawer interaction); six
 * forward-declared (5 per-pillar `*-pillar-read-*` ids gated on a
 * future IntersectionObserver activation; 1 lens-read id with the
 * same gate; 0 CTA ids — Recipe B activation is a separate ticket).
 *
 * The pillar-read ids derive their slug from the pillar's `id` field
 * in `RELEASE_KEY_DETAIL_COPY.pillars` (PD-939 Appendix A.1) —
 * reordering or renaming pillars requires a synchronised edit here.
 *
 *   - `release-detail-open`        : Drawer opened from the
 *                                    `Learn about Release Keys` trigger
 *                                    on the Release Key Status Card
 *                                    (PD-939 §6.1 — single state-
 *                                    agnostic trigger surface at v1).
 *   - `release-detail-close`       : Drawer closed via any path
 *                                    (close button, Escape, backdrop
 *                                    click). The Drawer component's
 *                                    built-in `onClose` covers all
 *                                    three paths.
 *
 * Forward-declared (commented out — see PD-939 Appendix C.1):
 *   - `release-detail-pillar-read-what-release-means`
 *   - `release-detail-pillar-read-what-changes-when-released`
 *   - `release-detail-pillar-read-privacy`
 *   - `release-detail-pillar-read-continuity`
 *   - `release-detail-pillar-read-independence`
 *   - `release-detail-lens-read`
 *
 * The 5 forward-declared CTA ids
 * (`release-detail-cta-set-key`, `…-plan-handover`,
 * `…-view-handover-plan`) belong to PD-939 Appendix E (Recipe B
 * activation, v2). Not declared here at v1.
 */
export const RELEASE_KEY_DETAIL_ACTION_IDS = [
  "release-detail-open",
  "release-detail-close",
  // "release-detail-pillar-read-what-release-means",
  // "release-detail-pillar-read-what-changes-when-released",
  // "release-detail-pillar-read-privacy",
  // "release-detail-pillar-read-continuity",
  // "release-detail-pillar-read-independence",
  // "release-detail-lens-read",
] as const;

export type ReleaseKeyDetailActionId =
  (typeof RELEASE_KEY_DETAIL_ACTION_IDS)[number];

/**
 * Union of every action id the profile-detail page can emit. Helper
 * functions in this module accept the union so call sites can stay
 * simple (one helper, one analytics consumer). The analytics dashboard
 * can still segment by surface by importing `HERO_ACTION_IDS`,
 * `SUMMARY_CARD_ACTION_IDS`, `PERSONAL_INFO_ACTION_IDS`,
 * `HEALTH_BASICS_ACTION_IDS`, `SECTION_NAV_ACTION_IDS`,
 * `QUICK_ACTION_STRIP_ACTION_IDS`, `RECENT_ACTIVITY_ACTION_IDS`,
 * `SUGGESTED_NEXT_ACTIONS_ACTION_IDS`,
 * `RELEASE_KEY_STATUS_CARD_ACTION_IDS`, `INDEPENDENT_TRANSFER_ACTION_IDS`,
 * and `RELEASE_KEY_DETAIL_ACTION_IDS` separately and matching on inclusion.
 */
export type ProfileDetailActionId =
  | HeroActionId
  | SummaryCardActionId
  | PersonalInfoActionId
  | HealthBasicsActionId
  | SectionNavActionId
  | QuickActionStripActionId
  | RecentActivityActionId
  | SuggestedNextActionsActionId
  | ReleaseKeyStatusCardActionId
  | ReleaseKeyDetailActionId
  | IndependentTransferActionId;

export interface HeroActionContext {
  /** Stable id of the profile the action was invoked from. */
  profileId: string;
  /**
   * `profileType` is included so the analytics consumer can segment
   * "Edit profile tapped" by relationship without joining back to the
   * profile table. Cheap denormalisation, high analytical value.
   */
  profileType: ProfileType;
  /**
   * Optional state the user was viewing when the action fired. Added
   * by PD-935 / PD-939 §C.1 for the Release Key Detail Drawer's
   * `release-detail-open` event so analytics can answer *"which
   * release-readiness state drives the most explainer opens?"*. The
   * value is the resolved `VisibleStatusCardStateId` from PD-932's
   * card resolver; kept as a permissive `string` here so non-card
   * callers can use it for other context dimensions later without a
   * type widening.
   *
   * Optional — the 9 prior surfaces never set this. Omission is
   * indistinguishable from absence in the emitted breadcrumb (the
   * field is suppressed when undefined).
   */
  fromState?: string;
}

/**
 * Emit a Hero action telemetry breadcrumb.
 *
 * v1: `console.info('[hero-action]', { action, profileId, profileType, at, ...fromState })`.
 *
 * The `at` ISO timestamp is captured here (not at call site) so every
 * event is timestamped consistently regardless of which handler emitted
 * it. Useful when reading dev-server logs in QA scenarios.
 *
 * Side-effect-only: returns `void`. Callers must never await the result.
 */
export function trackHeroAction(
  action: ProfileDetailActionId,
  context: HeroActionContext,
): void {
  if (typeof console === "undefined") return;
  console.info("[hero-action]", {
    action,
    profileId: context.profileId,
    profileType: context.profileType,
    ...(context.fromState !== undefined && { fromState: context.fromState }),
    at: new Date().toISOString(),
  });
}
