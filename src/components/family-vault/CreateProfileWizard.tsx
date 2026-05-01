"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlarmClockOff,
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Compass,
  Heart,
  HeartHandshake,
  HeartPulse,
  KeyRound,
  Link as LinkIcon,
  Shield,
  ShieldCheck,
  Sprout,
  User,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { FamilyVaultTextField } from "@/components/family-vault/FamilyVaultField";
import {
  RELEASE_READINESS_COPY,
  type ReleaseReadinessIconHint,
  type ReleaseReadinessState,
} from "@/components/family-vault/release-readiness-copy";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { type StepDefinition, StepProgress } from "@/components/ui/StepProgress";
import { TagInput } from "@/components/ui/TagInput";
import { uploadsHref } from "@/config/routes";

/* ── Types ───────────────────────────────────────────────────────────────── */

export type RelationshipType =
  | "child"
  | "spouse"
  | "parent"
  | "dependent"
  | "self"
  | "other";

/**
 * PD-819 / PD-823 — the four-way "control model" supersedes the legacy
 * three-way `ManagementPath` ("independent" | "managed" | "auto-managed").
 * The rename is intentional: the value now expresses an arc-of-control over
 * time (who manages today, what the handover plan looks like), not just a
 * static binary of who-does-the-work. Keys mirror `CONTROL_STEP_COPY.options`
 * so consumers can index either with the same string.
 */
export type ControlModel =
  | "managed"
  | "sharedLater"
  | "independentLater"
  | "releaseReady";

export type Gender = "male" | "female" | "other" | "prefer-not-to-say" | "";

export interface CreateProfileData {
  relationship: RelationshipType | null;
  /**
   * PD-823 — which arc-of-control the user picked for this profile. Renamed
   * from `managementPath` to track the product language ("control model")
   * and the new 4-way enum. See `CONTROL_STEP_COPY` for the user-facing
   * labels and helper text tied to each value.
   */
  controlModel: ControlModel | null;
  firstName: string;
  lastName: string;
  nickname: string;
  dateOfBirth: string;
  gender: Gender;
  idNumber: string;
  notes: string;
  bloodType: string;
  /**
   * PD-706 — allergies are a list of tags (one per item) rather than a free-text
   * blob. This scans better on Review, makes sharing structured, and invites
   * users to add incrementally without the pressure of writing a sentence.
   */
  allergies: string[];
  /**
   * PD-711 — ongoing conditions as tag list. Each tag is one condition so the
   * Review step and any future sharing surface can enumerate them cleanly.
   */
  conditions: string[];
  /**
   * PD-711 — current medications as tag list. v1 keeps each tag as a single
   * string (name, optionally with dose / frequency inline). Compound structure
   * (name / dose / frequency as separate fields per tag) is deferred; see the
   * ADR in docs/architecture/pd-706-health-basics-design.md.
   */
  medications: string[];
  /** PD-706 — primary care provider (name or clinic, plus contact number). */
  providerName: string;
  providerPhone: string;
  /** PD-706 — insurance / medical aid placeholder fields. */
  insuranceProvider: string;
  insuranceNumber: string;
  canViewRecords: boolean;
  canShareWithProvider: boolean;
  emergencyAccess: boolean;
  notifyOnChanges: boolean;
}

export interface CreateProfileWizardProps {
  open: boolean;
  onClose: () => void;
  onComplete?: (data: CreateProfileData) => void;
}

/* ── Step Definitions ────────────────────────────────────────────────────── */

/**
 * PD-806 / PD-816 — Microcopy for the wizard's "Skip" *navigation chrome*.
 *
 * Scope:
 *   • Strings that live on the wizard shell itself (footer button + step-nav
 *     chip), NOT step-content copy.
 *   • Step-content "skip" copy — the Health step subtitle and the Health step
 *     trust message — stays in `HEALTH_STEP_COPY` because it's *content*, not
 *     navigation chrome. Different ownership, different review cadence.
 *
 * Tone rules (carried from HEALTH_STEP_COPY's PD-710 review):
 *   • Light and skippable — never apologetic, never gating.
 *   • Plain language — "Skip for now", not "Defer entry".
 *   • Promise of recovery uses the canonical phrase "fill it in later" so
 *     screen reader users hear the same words as sighted users will read in
 *     the step subtitle ("…fill it in later"). The trust message intentionally
 *     uses "come back whenever it suits you" — a warmer, longer phrasing that
 *     suits its larger emotional role at the bottom of the form.
 *
 * Adding a new skip surface:
 *   1. Add the string here under a clearly named key.
 *   2. Reference it from the consumer (e.g. `WIZARD_STEPS`, footer JSX).
 *   3. If the string promises recovery, prefer "fill it in later" unless the
 *      surface warrants the longer "come back whenever it suits you" tone.
 */
const WIZARD_SKIP_COPY = {
  /** Footer CTA on skippable steps. Short imperative — the action, not an explanation. */
  buttonLabel: "Skip for now",
  /**
   * `aria-label` for the footer button. Expands the action and promises
   * recovery for screen-reader users who lack the surrounding visual context
   * (the trust message footer is rendered separately in the form body).
   */
  buttonAriaLabel: "Skip this step — you can fill it in later",
  /**
   * `StepDefinition.description` shown beneath the step label in
   * `StepProgress` while the step is active. Tight on space — 2 words is the
   * sweet spot before the layout starts wrapping awkwardly.
   */
  stepChipDescription: "Skip anytime",
} as const;

const WIZARD_STEPS: StepDefinition[] = [
  {
    id: "relationship",
    label: "Relationship",
    icon: Users,
    description: "Who is this for?",
  },
  {
    id: "details",
    label: "Details",
    icon: User,
    description: "Name & basics",
  },
  {
    id: "health",
    label: "Health",
    icon: HeartPulse,
    description: WIZARD_SKIP_COPY.stepChipDescription,
  },
  {
    id: "permissions",
    label: "Control & access",
    icon: KeyRound,
    /**
     * PD-823 — Step 4 now carries two sections: the Control Setup (who
     * manages this profile, and with what arc) plus the Permissions
     * toggles. The chip copy needs to suggest both without crowding; the
     * previous "Access control" read only for permissions.
     */
    description: "Who's in charge?",
  },
  {
    id: "review",
    label: "Review",
    icon: Check,
    description: "Confirm & create",
  },
];

/**
 * PD-806 / PD-813 — explicit "Skip for now" affordance.
 *
 * `SKIPPABLE_STEP_INDICES` is the single source of truth for which steps
 * render the "Skip for now" footer button. The lookup is by index (0-based)
 * to avoid coupling to the step `id` strings — those are user-facing labels
 * and shouldn't drive nav policy.
 *
 * Today: only Step 3 (Health, index 2) is in the set. Permissions (index 3)
 * is not skippable in the same sense — its toggles have safe defaults, so
 * pressing Continue with no interaction is already an act of acceptance, not
 * a skip. Adding "Skip for now" there would muddle that intent.
 *
 * Adding a step here is enough — the footer derives everything else from this
 * set. Removing one is equally safe. See ADR-5 / PD-815 for the supersession
 * note explaining why we now have an explicit Skip affordance after originally
 * rejecting it under PD-706.
 */
const SKIPPABLE_STEP_INDICES: ReadonlySet<number> = new Set([2]);

interface StepContent {
  title: string;
  description: string;
}

/**
 * PD-710 — Microcopy & Field Guidance for Health Basics step.
 * Single source of truth for every string rendered in the Health step, so
 * product / design / localization changes live in one place and PD-708
 * (usability test) + PD-709 (documentation) reference the same copy.
 *
 * Tone rules (from PD-706):
 *   • Light, skippable — no emergency pressure.
 *   • Warm and plain-language — avoid clinical register.
 *   • Every field reinforces "optional" with concrete "it's ok to skip" cues.
 */
const HEALTH_STEP_COPY = {
  step: {
    title: "A few health basics",
    description:
      "Everything here is optional — add only what you have on hand. You can skip this step entirely and fill it in later.",
  },
  fields: {
    bloodType: {
      label: "Blood type",
      helper: "Not sure? Leave it blank — you can update it any time.",
      placeholderEmpty: "Select blood type…",
    },
    allergies: {
      label: "Allergies",
      helper:
        "Medications, foods, insect stings, latex… Press Enter or comma after each one.",
      placeholder: "Type an allergy and press Enter",
      removeAriaLabel: "Remove allergy",
      emptyHint: "None added yet — that's fine.",
    },
    /**
     * PD-714 — tag-shaped schema for ongoing conditions. Mirrors the
     * `allergies` block so `TagInput` consumes the same contract regardless
     * of which field is driving it.
     */
    conditions: {
      label: "Ongoing conditions",
      helper:
        "One condition per tag — things a provider should know about. Press Enter or comma after each.",
      placeholder: "Type a condition and press Enter",
      removeAriaLabel: "Remove condition",
      emptyHint: "None added yet — no pressure.",
    },
    /**
     * PD-714 — tag-shaped schema for current medications. Each tag is a
     * single free-form string (e.g. "Metformin 500 mg twice daily"); helper
     * explicitly permits name-only entries so users aren't gated on recall
     * of dose / frequency. Structured {name,dose,frequency} is a v2 concern
     * (see ADR-2 forward-compat note in `docs/architecture/pd-706-health-basics-design.md`).
     */
    medications: {
      label: "Current medications",
      helper:
        "Names alone are fine — add dose or frequency if you know it. Press Enter or comma after each.",
      placeholder: "Type a medication and press Enter",
      removeAriaLabel: "Remove medication",
      emptyHint: "Nothing added yet — that's fine.",
    },
    primaryProvider: {
      sectionLabel: "Primary care provider",
      sectionHelper:
        "Their day-to-day doctor or clinic — add what you know, skip what you don't.",
      name: {
        label: "Name or clinic",
        placeholder: "e.g. Dr. Adebayo Â· City Medical Centre",
      },
      phone: {
        label: "Phone",
        placeholder: "e.g. +234 801 234 5678",
      },
    },
    insurance: {
      sectionLabel: "Insurance / medical aid",
      sectionHelper:
        "Handy when sharing records with providers — you can add this later.",
      provider: {
        label: "Provider",
        placeholder: "e.g. AXA Mansard Â· Discovery Health",
      },
      number: {
        label: "Member / policy number",
        placeholder: "e.g. AXA-2025-0012345",
      },
    },
  },
  trust:
    "Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you.",
} as const;

/**
 * PD-819 / PD-821 — Microcopy & Field Guidance for the Profile Control Setup
 * step (Step 4, "Permissions / Control Setup" per PD-818 / TASK BLOCK B).
 *
 * Why this constant exists:
 *   Step 4 asks the user to name *how this profile will be managed* — not just
 *   "who has access today" (that's the existing toggles), but the intended
 *   **arc of control over time**. PD-819 specifies four models that a real
 *   carer's life produces:
 *     • managed               — user retains full control (no handoff planned)
 *     • sharedLater           — another caregiver is going to join the loop
 *     • independentLater      — the subject will take the reins (teen â†’ adult)
 *     • releaseReady          — keep it ready to hand off if or when the time comes
 *   The PD-819 AC is literally "control model is visible in *simple human
 *   language*" — so every string here is copy-first, with the UI built around
 *   it in PD-823 (not the other way around).
 *
 * Shape mirrors `HEALTH_STEP_COPY` so wizard contributors see one pattern:
 *   • `section`  — step-level framing (title, description, trust bar).
 *   • `options`  — per-model strings: label, helper, confirmation, reviewLabel.
 *   • `trust`    — the always-visible reassurance that the choice isn't final.
 *
 * Tone rules (carried from PD-710 / PD-714 / PD-816 reviews):
 *   • Plain language, second-person warm — never "the account owner" or
 *     "delegation"; always "you" / "they".
 *   • Every option reinforces that nothing is locked in — the word "later" is
 *     already in two model names, and the helper + trust copy makes clear
 *     that *all four* are changeable.
 *   • No feature promises we can't keep today — "share with a co-caregiver" is
 *     expressed as an **intent** the user is declaring, not a flow we trigger.
 *     PD-823 will confirm we stay declarative-only in v1 (invite / handover
 *     flows belong to a future ticket).
 *   • Two similar-sounding options (independentLater vs. releaseReady) earn
 *     their distinction in the helper copy: independentLater = **expected**
 *     handover on a foreseeable timeline; releaseReady = **possible** handover
 *     without a set expectation.
 *
 * Icon hints are advisory strings — PD-823 pairs them to concrete lucide
 * components via `CONTROL_MODEL_ICONS` below. The decoupling lets copy evolve
 * (rename a hint, pick a different iconography language) without touching
 * this constant.
 *
 * PD-823 resolution log (all deferred items from PD-821 are now landed):
 *   • Type `ControlModel` replaces the legacy `ManagementPath` — keys align
 *     with `options` below.
 *   • Step 1 management-path branch was retired; defaults now fire on
 *     relationship selection via `DEFAULT_CONTROL_MODEL`, and the 4-way
 *     selector lives on Step 4 (Control & access).
 *   • Review renders `options[controlModel].reviewLabel` directly.
 */
const CONTROL_STEP_COPY = {
  section: {
    title: "How will this profile be managed?",
    description:
      "Every profile has one person in charge to start with. Pick the arrangement that fits today — you can move between these as life evolves.",
  },
  options: {
    /**
     * The "I'll run this" path. Default when the user is clearly the primary
     * carer today and doesn't yet see the handoff coming.
     */
    managed: {
      label: "You'll manage everything",
      helper:
        "You keep full control over records, uploads, and who sees what. A good default when you're the primary carer today.",
      confirmation:
        "Got it — you're in the driver's seat. You can bring others in whenever you like.",
      reviewLabel: "You manage this profile",
      iconHint: "ShieldCheck",
    },
    /**
     * The "co-caregiver joins me later" path. User wants to share
     * responsibility with another person (partner, co-parent, sibling) in the
     * future. Today the copy is declarative — we are NOT promising an invite
     * flow ships in v1.
     */
    sharedLater: {
      label: "You'll share care later",
      helper:
        "Start with you in charge, with the plan to bring a co-caregiver — a partner, a co-parent, or a sibling — into the loop down the road.",
      confirmation:
        "Nice — we'll keep it ready for you to add a co-caregiver whenever the moment's right.",
      reviewLabel: "You manage now, co-caregiver joins later",
      iconHint: "Users",
    },
    /**
     * The "they'll take over" path. User EXPECTS the subject of this profile
     * to assume control on a foreseeable timeline (teen approaching adulthood,
     * parent returning to independence after recovery). Distinct from
     * `releaseReady`: the handover is planned, not merely possible.
     */
    independentLater: {
      label: "They'll take the reins one day",
      helper:
        "You're managing this today, with a clear expectation that they'll take charge — like a teen on the path to independence, or a parent returning to self-management.",
      confirmation:
        "Understood — we'll set this up with a handover path in mind. No rush.",
      reviewLabel: "You manage now, they take over later",
      iconHint: "UserCheck",
    },
    /**
     * The "just keep it ready" path. User wants the option to hand off cleanly
     * if or when life calls for it, without committing to a timeline. Distinct
     * from `independentLater`: handover is possible, not expected.
     */
    releaseReady: {
      label: "Hold it ready for them",
      helper:
        "You're managing this today, and you want the door open — so handover is one clean step if the time comes. Useful for adult dependents or situations where independence may return.",
      confirmation:
        "Perfect — we'll keep this profile ready to hand off whenever you need.",
      reviewLabel: "You manage now, ready to release later",
      iconHint: "KeyRound",
    },
  },
  /**
   * The always-visible reassurance bar rendered below the option cards, in
   * the same tonal register as `HEALTH_STEP_COPY.trust`. Larger emotional
   * work than the per-option `confirmation` line — this one speaks to the
   * whole decision, not to the choice just made.
   */
  trust:
    "Every option is adjustable — nothing you choose here locks you in. You can bring others in, hand things over, or take them back whenever the moment's right.",
} as const;

/**
 * PD-829 / PD-833 — Release Key Intro microcopy.
 *
 * Renders as an inline info block below the selected `releaseReady` control
 * card on Step 4 of the Create Profile wizard. Trigger:
 * `controlModel === "releaseReady"` (see PD-833 §3 for why not
 * `independentLater`).
 *
 * The four `points` map 1:1 to the four "UI Should Communicate" bullets in
 * PD-829 — do NOT reorder without updating the AC-coverage map in
 * `docs/usability/pd-833-release-key-intro-copy.md`.
 *
 * Declarative only: no flow is triggered here (PD-819 ADR-6 extends — the
 * release MECHANISM is a separate, deferred ticket).
 */
const RELEASE_KEY_COPY = {
  badge: "Release Key",
  title: "What's a Release Key?",
  description:
    "A Release Key is how a profile you manage becomes one they run — quietly, intentionally, and only when you decide.",
  points: [
    {
      iconHint: "AlarmClockOff",
      label: "It never happens on its own",
      body: "A Release Key won't fire automatically — no timers, no birthday triggers, no surprises. You start it when the time feels right.",
    },
    {
      iconHint: "Compass",
      label: "You stay in charge of how and when",
      body: "Every step is yours to approve, and you can pause or back out at any point. The handover happens the way you want, not the way a system assumes.",
    },
    {
      iconHint: "Link",
      label: "Continuity stays intact",
      body: "Records, history, and privacy settings move over cleanly. The profile stays whole — nothing is wiped, reshuffled, or lost.",
    },
    {
      iconHint: "Sprout",
      label: "Made for life's transitions",
      body: "Built for real-life handovers — a child reaching adulthood, a dependent returning to self-management, or any moment when care moves to the person it belongs to.",
    },
  ],
  trust:
    "Nothing here locks you in. Until the Release Key is used, you can change your mind, adjust the plan, or walk away — the profile stays right where it is, with you.",
} as const;

type ReleaseKeyIconHint = (typeof RELEASE_KEY_COPY)["points"][number]["iconHint"];

const STEP_CONTENT: StepContent[] = [
  {
    title: "Who is this profile for?",
    description:
      "Start by choosing the relationship — this helps us personalize the experience and set sensible defaults.",
  },
  {
    title: "A few personal details",
    description:
      "Only a first name is required — fill in as much or as little as you like. You can always come back and update.",
  },
  {
    title: HEALTH_STEP_COPY.step.title,
    description: HEALTH_STEP_COPY.step.description,
  },
  {
    /**
     * PD-823 — Step 4 opens with the Control Setup section (consuming
     * `CONTROL_STEP_COPY.section`) and ends with Permissions. The title /
     * description pair here speaks to the **whole** step; the Control
     * section has its own `<h3>`-level heading inside the step body, and
     * the Permissions section sits below it under its own heading.
     */
    title: "Control & access",
    description:
      "Choose how this profile is managed, then fine-tune who can see and share its records. Nothing here is locked in — all of it is adjustable from the profile settings later.",
  },
  {
    title: "Looking good — let\u2019s review",
    description:
      "Take a moment to confirm everything looks right, then tap Create Profile to finish.",
  },
];

/* ── Relationship Options ────────────────────────────────────────────────── */

interface RelationshipOption {
  value: RelationshipType;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
  gradient: string;
}

const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  {
    value: "self",
    label: "Myself",
    description: "Track your own health records, medications, and appointments",
    icon: User,
    gradient: "linear-gradient(135deg, var(--color-primary), var(--color-trust))",
  },
  {
    value: "child",
    label: "Child",
    description: "A son, daughter, or minor in your care — you'll manage their records",
    icon: Heart,
    gradient: "linear-gradient(135deg, var(--color-trust), var(--color-primary))",
  },
  {
    value: "parent",
    label: "Parent",
    description: "A mother, father, or elder you help coordinate care for",
    icon: Shield,
    gradient: "linear-gradient(135deg, var(--color-accent), var(--color-secondary))",
  },
  {
    value: "spouse",
    label: "Spouse / Partner",
    description: "A husband, wife, or partner you share health decisions with",
    icon: Users,
    gradient: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
  },
  {
    value: "dependent",
    label: "Dependent",
    description: "An adult dependent, ward, or someone whose care you're legally responsible for",
    icon: UserPlus,
    gradient: "linear-gradient(135deg, var(--color-secondary), var(--color-trust))",
  },
  {
    value: "other",
    label: "Other Family Member",
    description: "Grandparent, sibling, cousin, or anyone else you'd like to track health for",
    icon: HeartHandshake,
    gradient: "linear-gradient(135deg, var(--color-trust), var(--color-accent))",
  },
];

const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  self: "Myself",
  child: "Child",
  parent: "Parent",
  spouse: "Spouse / Partner",
  dependent: "Dependent",
  other: "Other Family Member",
};

interface OwnershipInfo {
  headline: string;
  detail: string;
}

const OWNERSHIP_MESSAGES: Record<RelationshipType, OwnershipInfo> = {
  self: {
    headline: "You\u2019ll have full control",
    detail:
      "This is your personal health profile. You own your records and can choose to share them with providers or family members at any time.",
  },
  child: {
    headline: "You\u2019ll manage this profile",
    detail:
      "As the parent or guardian, you\u2019ll manage their health records and sharing decisions. As they grow, you can gradually grant them independent access.",
  },
  parent: {
    headline: "They retain ownership",
    detail:
      "You\u2019re helping coordinate their care, but they retain ownership of their records. They can manage access independently or share control with you.",
  },
  spouse: {
    headline: "Shared access for both of you",
    detail:
      "You\u2019ll both have access to this profile\u2019s records. Either partner can manage records, upload documents, and adjust sharing permissions.",
  },
  dependent: {
    headline: "You\u2019re the responsible manager",
    detail:
      "As the legal guardian, all record management and sharing decisions go through you. You can delegate access to other caregivers when needed.",
  },
  other: {
    headline: "You\u2019ll manage on their behalf",
    detail:
      "You\u2019ll be the primary manager of this profile. You can grant them direct access at any time, or invite other family members to help coordinate care.",
  },
};

/* \u2500\u2500 Control Model Defaults & Icons (PD-819 / PD-823) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

/**
 * PD-823 — which control model gets pre-selected when a relationship is
 * picked on Step 1. Supersedes the old `AUTO_MANAGEMENT_PATH` (which only
 * covered `self` / `child` / `dependent` and left the rest requiring an
 * explicit Step-1 branching question).
 *
 * Guiding principle: defaults are *safe*, not *predictive*. "Safe" here
 * means the user retains full control unless a relationship has a clear
 * canonical arc:
 *   • `child` â†’ `independentLater` — the PD-819 exemplar case (a teen on
 *     the path to independence); pretending this isn't the expected
 *     trajectory would be hiding the ball.
 *   • Everyone else â†’ `managed` — we start them in the driver's seat, and
 *     let them pick a different arc on Step 4 if they want to.
 *
 * Crucially this is a *default*, not a lock-in. Every relationship can be
 * changed to any of the four models on Step 4, and the trust message on
 * that step reassures users the choice isn't permanent.
 */
const DEFAULT_CONTROL_MODEL: Record<RelationshipType, ControlModel> = {
  self: "managed",
  child: "independentLater",
  parent: "managed",
  spouse: "managed",
  dependent: "managed",
  other: "managed",
};

/**
 * PD-823 — maps a `ControlModel` value to a concrete lucide-react component.
 * Kept separate from `CONTROL_STEP_COPY` so copy changes and icon changes
 * can happen independently. The pairings follow the `iconHint` strings in
 * the copy constant; swapping an icon here is a one-line change.
 */
const CONTROL_MODEL_ICONS: Record<ControlModel, React.ComponentType<{ size?: number }>> = {
  managed: ShieldCheck,
  sharedLater: Users,
  independentLater: UserCheck,
  releaseReady: KeyRound,
};

/**
 * Icon binding for the Release Key intro block (PD-831). Mirrors the
 * icon-copy decoupling pattern established by CONTROL_MODEL_ICONS:
 * `RELEASE_KEY_COPY.points[n].iconHint` is advisory copy; the concrete
 * lucide component is bound here. Swapping an icon is a one-line change.
 *
 * Icon choices (PD-833 §4.2):
 *   - AlarmClockOff — "never happens on its own" (literal no-timer visual)
 *   - Compass       — "you stay in charge" (set the bearing)
 *   - Link          — "continuity stays intact" (unbroken chain)
 *   - Sprout        — "made for life's transitions" (soft growth)
 *
 * All four were chosen to avoid collisions with icons already bound to
 * control-model options (Shield/ShieldCheck, Users, UserCheck, KeyRound).
 */
const RELEASE_KEY_ICONS: Record<
  ReleaseKeyIconHint,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  AlarmClockOff,
  Compass,
  Link: LinkIcon,
  Sprout,
};

/* ── Release Readiness Placeholder States (PD-838 / PD-835) ─────────────── */

/**
 * PD-835 / PD-838 — four named placeholder states derived from
 * `relationship + controlModel`. These are *labels* the future release
 * workflow can anchor to; no mechanism, no CTA, no storage. Extends
 * PD-819 ADR-6 and PD-829 ADR-4 (declarative-only v1).
 *
 * The constant + type now live in
 * `@/components/family-vault/release-readiness-copy` so server
 * components (e.g. `ProfileHero`) can import the data without crossing
 * this file's `"use client"` boundary, which mangles nested-`as const`
 * proxy access on the server. Re-exported here for back-compat.
 *
 * Source of truth for copy, tone rules, state-mapping, and the 24-cell
 * exhaustiveness table:
 *   docs/usability/pd-838-release-readiness-placeholder-copy.md
 */
export {
  RELEASE_READINESS_COPY,
  type ReleaseReadinessIconHint,
  type ReleaseReadinessState,
};

/**
 * Icon-copy decoupling (mirrors PD-819 ADR-5 / PD-829 ADR-5).
 * `states[state].iconHint` is advisory copy; the concrete lucide
 * component is bound here. Swapping an icon is a one-line change.
 *
 * Icon choices (PD-838 §4.3):
 *   - Sprout     — childManaged (transition-in-progress, reused from Release Key)
 *   - KeyRound   — futureReleaseEligible (runtime reflection of `releaseReady` control-model)
 *   - UserCheck  — adultTransferPossible (runtime reflection of `independentLater`)
 *   - User       — independentAlready (plain self glyph)
 *
 * All four icons are already imported by this module; no new lucide
 * pulls are introduced by v1.
 */
export const RELEASE_READINESS_ICONS: Record<
  ReleaseReadinessIconHint,
  React.ComponentType<{  size?:  number; className?: string }>
> = {
  Sprout,
  KeyRound,
  UserCheck,
  User,
};

/**
 * First-match-wins predicate for deriving the release-readiness state.
 * Order is load-bearing — see the 24-cell exhaustiveness table in
 * `docs/usability/pd-838-release-readiness-placeholder-copy.md` §3
 * for the complete decision matrix.
 *
 *   1. `self`             → `independentAlready`  (can't release your own profile)
 *   2. `releaseReady`     → `futureReleaseEligible` (explicit declaration wins)
 *   3. `independentLater` → `adultTransferPossible` (non-child adult handover arc)
 *   4. `child`            → `childManaged`          (remaining child cases)
 *   5. else               → `null`                  (adult + managed/sharedLater — intentional)
 */
export function getReleaseReadinessState(
  profile: Pick<CreateProfileData, "relationship" | "controlModel">,
): ReleaseReadinessState | null {
  const { relationship, controlModel } = profile;
  if (relationship === "self") return "independentAlready";
  if (controlModel === "releaseReady") return "futureReleaseEligible";
  if (controlModel === "independentLater" && relationship !== "child") {
    return "adultTransferPossible";
  }
  if (relationship === "child") return "childManaged";
  return null;
}

/* ── Review Step Microcopy (PD-841 / PD-845) ─────────────────────────────── */

/**
 * Single source of truth for every string rendered on Step 5 (the Review
 * step). Mirrors the `HEALTH_STEP_COPY` / `CONTROL_STEP_COPY` /
 * `RELEASE_KEY_COPY` / `RELEASE_READINESS_COPY` pattern so wizard
 * contributors see one constant-shape across the file.
 *
 * Why this constant exists:
 *   PD-841 ("Build Profile Review Screen") was an audit + polish + formalise
 *   pass. The Review step already existed but rendered a flat stack of
 *   `SummaryRow`s with no section grouping, mixed empty-state copy
 *   (`—` / `Not provided` / `None` / `Not added`), Title-Case label drift
 *   from PD-706 vintage, and a mojibake middle-dot in the Provider /
 *   Insurance joins. PD-845 (microcopy & guidance) ratified a five-section
 *   shape (Identity / Personal details / Health basics / Control & access /
 *   Release readiness) that maps 1:1 to the five PD-841 AC bullets, plus
 *   the empty-state rules and label-casing conventions that this constant
 *   now imports into the renderer.
 *
 * Surface contract:
 *   • `sections.*.heading`     — <h4>-equivalent label rendered above each
 *                                group of `SummaryRow`s.
 *   • `sections.health.skippedLine`
 *                              — single `<p>` rendered inside the Health
 *                                basics section when none of the six health
 *                                rows would otherwise render. Closes the
 *                                loop opened by PD-806's "Skip for now"
 *                                button without resorting to a CTA.
 *   • `sections.release.helper`
 *                              — sub-helper rendered below the Release
 *                                readiness heading. Introduces the *derived*
 *                                state once on Review (the user did not see
 *                                the placeholder vocabulary in Steps 1-4).
 *                                Reserved here, not pulled from
 *                                `RELEASE_READINESS_COPY.intro.helper` per
 *                                PD-838 §6.2 (which keeps the constant's
 *                                helper for future surfaces).
 *   • `sections.release.rowLabel`
 *                              — label for the single `Status` row that
 *                                echoes the header Badge in plain language.
 *   • `rows.*`                 — sentence-case row labels (PD-845 §5.3).
 *                                Replaces the Title-Case drift on First
 *                                Name / Last Name / Date of Birth / Blood
 *                                Type that survived from PD-706.
 *   • `emptyStates.*`          — the only two empty-state strings allowed
 *                                on Review (PD-845 §5.2). The mix of
 *                                `\u2014` and `Not provided` is retired.
 *   • `separators.*`           — real interpunct (U+00B7), replacing the
 *                                pre-existing mojibake `Â·` (U+00C2 +
 *                                U+00B7) on the Provider / Insurance joins.
 *
 * Tone rules (PD-845 §5):
 *   • Plain, declarative, scannable. Every label is a noun phrase; every
 *     value is data; no instructions on Review except the footer CTA.
 *   • Status, not edit affordance. The Back button is the edit path.
 *   • No mechanism, no timer, no promise (extends PD-819 ADR-6 / PD-829
 *     ADR-4 / PD-838 ADR-4).
 *   • No re-explaining helper text from earlier steps.
 *
 * See `docs/usability/pd-845-profile-review-screen-copy.md` §6 for the
 * exact-strings table that PD-844 verifies verbatim.
 */
export const REVIEW_STEP_COPY = {
  sections: {
    identity: { heading: "Identity" },
    personal: { heading: "Personal details" },
    health: {
      heading: "Health basics",
      skippedLine:
        "Skipped for now — you can add health details from the profile any time.",
    },
    control: { heading: "Control & access" },
    release: {
      heading: "Release readiness",
      helper: "What happens next if anything changes.",
      rowLabel: "Status",
    },
  },
  rows: {
    relationship: "Relationship",
    firstName: "First name",
    lastName: "Last name",
    nickname: "Nickname",
    dateOfBirth: "Date of birth",
    gender: "Gender",
    idNumber: "ID / Passport",
    bloodType: "Blood type",
    allergies: "Allergies",
    conditions: "Conditions",
    medications: "Medications",
    primaryProvider: "Primary provider",
    insurance: "Insurance",
    controlModel: "Control model",
    permissions: "Permissions",
    notes: "Notes",
  },
  emptyStates: {
    /**
     * PD-845 §5.2 rule 2 — used on rows that are optional but
     * *expected to be common* and whose absence is meaningful enough
     * to call out (Last name, Date of birth). Sentence case, no
     * terminal period, em-dash never used.
     */
    notAdded: "Not added",
    /**
     * PD-845 §5.2 rule 3 — `None` is a value, not an absence. Used on
     * the Permissions row when no toggles are on.
     */
    permissionsNone: "None",
  },
  separators: {
    /**
     * PD-845 §7 — real interpunct (U+00B7), replaces the pre-existing
     * mojibake `Â·` (U+00C2 + U+00B7) that survived a UTF-8 → Win-1252
     * → UTF-8 round-trip on lines 1922 / 1930 of the prior renderer.
     */
    providerJoin: " \u00b7 ",
    insuranceJoin: " \u00b7 ",
  },
} as const;

/**
 * PD-849 / PD-850 — single source of truth for every string the user sees
 * on the post-submission Success surface. Mirrors `REVIEW_STEP_COPY`
 * (one constant per surface; functions for slots that interpolate
 * `firstName`; static strings for slots that don't).
 *
 * Anti-mojibake protection: the curly apostrophe (U+2019) and em-dash
 * (U+2014) are written as escape sequences so a future UTF-8 → Win-1252
 * round-trip can't poison them with `Â` mojibake the way it did to the
 * Review step's interpunct (PD-845 §7).
 *
 * Tone rules (PD-849 §5):
 *   • Sentence case for headings, CTAs, and prose.
 *   • No exclamation marks (PD-833 §5).
 *   • No emojis.
 *   • Acknowledgment, not celebration: declarative sentences, neutral
 *     verbs (`is ready`, `lives in`, `saved`). Banned: *Congratulations*,
 *     *Welcome*, *Yay*, *You did it*.
 *   • Names the just-created subject by their `firstName` so the success
 *     message is personalised, not system-toned.
 *
 * See `docs/usability/pd-849-success-state-copy.md` §6 for the
 * exact-strings table that PD-847 verifies verbatim.
 */
export const SUCCESS_STATE_COPY = {
  /**
   * PD-849 §3.1 — the success message. Possessive `'s` (U+2019)
   * attributes the profile to its **subject**, not its **author** —
   * works for `self` profiles too (`Sarah's profile is ready.` reads
   * naturally whether Sarah is the user or the user's mother).
   */
  heading: (firstName: string) => `${firstName}\u2019s profile is ready.`,
  subline: "Everything\u2019s saved. Here\u2019s where to go next.",
  ctas: {
    /**
     * PD-849 §3.2 — primary CTA. Names the subject so the user knows
     * exactly where they're going. Lightest commitment of the three —
     * a navigation, not a new task.
     */
    goToProfile: {
      label: (firstName: string) => `Go to ${firstName}\u2019s profile`,
    },
    /**
     * PD-849 §3.2 — secondary CTA. The product's value loop, but a
     * bigger commitment than viewing — outlined variant communicates
     * "important but optional right now".
     */
    uploadFirstRecord: {
      label: "Upload first record",
    },
    /**
     * PD-849 §3.2 — tertiary CTA. Text-link styling because it's a
     * flow-restart, not a flow-progression. Visual weight matches
     * frequency (most users create one profile per session).
     */
    createAnother: {
      label: "Create another profile",
    },
  },
  /**
   * PD-849 §3.3 — closing trust line. Echoes the Review's *"Once
   * created…"* TrustMessage promise without repeating its three verbs
   * (upload/track/share). Em-dash is U+2014.
   */
  trustLine: (firstName: string) =>
    `${firstName}\u2019s profile lives in your Family Vault \u2014 protected and ready when you are.`,
} as const;

const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const GENDER_LABELS: Record<string, string> = {
  male: "Male",
  female: "Female",
  other: "Other",
  "prefer-not-to-say": "Prefer not to say",
};

const BLOOD_TYPES = ["", "A+", "A\u2212", "B+", "B\u2212", "AB+", "AB\u2212", "O+", "O\u2212", "Unknown"];

const INITIAL_DATA: CreateProfileData = {
  relationship: null,
  controlModel: null,
  firstName: "",
  lastName: "",
  nickname: "",
  dateOfBirth: "",
  gender: "",
  idNumber: "",
  notes: "",
  bloodType: "",
  allergies: [],
  conditions: [],
  medications: [],
  providerName: "",
  providerPhone: "",
  insuranceProvider: "",
  insuranceNumber: "",
  canViewRecords: true,
  canShareWithProvider: false,
  emergencyAccess: true,
  notifyOnChanges: true,
};

/* ── Submitted-profile snapshot (PD-849 / PD-850) ────────────────────────── */

/**
 * PD-849 §10.1 / PD-850 — frozen snapshot of a just-submitted profile,
 * captured at the moment the user taps `Create Profile` on Review.
 *
 * The wizard's `formData` cannot survive past submit (the user can tap
 * `Create another profile` on Success, which calls `resetWizard()` and
 * returns them to Step 1). The Success surface still needs to read the
 * just-created profile's `firstName` for personalised microcopy, the
 * derived release-readiness state for the badge cluster, and the
 * synthetic `profileId` for the *Go to profile* CTA's route. This
 * snapshot is the read-only ferry between submit-time and dismiss-time.
 *
 * `profileId` is a `crypto.randomUUID()` synthetic until the create-
 * profile API lands — backend will replace it (PD-849 §9 deferred items).
 */
type SubmittedProfileSnapshot = {
  profileId: string;
  firstName: string;
  lastName: string;
  nickname: string;
  relationship: RelationshipType;
  releaseReadinessState: ReleaseReadinessState | null;
  submittedAt: number;
};

/* ── Validation (PD-691 / PD-688) ────────────────────────────────────────── */

type FieldErrors = Record<string, string>;
type TouchedFields = Record<string, boolean>;

const NAME_PATTERN = /^[\p{Letter}\s'-]+$/u;

const VALIDATION_MESSAGES = {
  firstName: {
    required: "A first name is needed to create the profile",
    tooShort: "First name should be at least 2 characters",
    format:
      "Names can only include letters, spaces, hyphens, or apostrophes",
  },
  lastName: {
    format:
      "Names can only include letters, spaces, hyphens, or apostrophes",
  },
  idNumber: {
    format:
      "SA ID numbers are exactly 13 digits — for passports, include letters",
    checksum:
      "This doesn\u2019t look like a valid SA ID — double-check the number",
    chars: "Only letters and numbers are allowed",
  },
  dateOfBirth: {
    invalid: "Please enter a valid date",
    future: "Date of birth can\u2019t be in the future",
    tooFarPast: "Please check this date — it seems too far in the past",
  },
} as const;

function validateDetailsFields(data: CreateProfileData): FieldErrors {
  const errors: FieldErrors = {};
  const first = data.firstName.trim();
  const last = data.lastName.trim();
  const id = data.idNumber.trim();

  if (!first) {
    errors.firstName = VALIDATION_MESSAGES.firstName.required;
  } else if (first.length < 2) {
    errors.firstName = VALIDATION_MESSAGES.firstName.tooShort;
  } else if (!NAME_PATTERN.test(first)) {
    errors.firstName = VALIDATION_MESSAGES.firstName.format;
  }

  if (last && !NAME_PATTERN.test(last)) {
    errors.lastName = VALIDATION_MESSAGES.lastName.format;
  }

  if (id) {
    const isNumericOnly = /^\d+$/.test(id);
    if (isNumericOnly) {
      if (id.length !== 13) {
        errors.idNumber = VALIDATION_MESSAGES.idNumber.format;
      } else if (!isValidSAIdChecksum(id)) {
        errors.idNumber = VALIDATION_MESSAGES.idNumber.checksum;
      }
    } else if (!/^[a-zA-Z0-9]+$/.test(id)) {
      errors.idNumber = VALIDATION_MESSAGES.idNumber.chars;
    }
  }

  if (data.dateOfBirth) {
    const dob = new Date(data.dateOfBirth + "T00:00:00");
    if (isNaN(dob.getTime())) {
      errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.invalid;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dob > today) {
        errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.future;
      } else {
        const oldest = new Date();
        oldest.setFullYear(oldest.getFullYear() - 150);
        if (dob < oldest) {
          errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.tooFarPast;
        }
      }
    }
  }

  return errors;
}

/** Validates the date portion (YYMMDD) and Luhn checksum of a 13-digit SA ID. */
function isValidSAIdChecksum(id: string): boolean {
  const month = parseInt(id.substring(2, 4), 10);
  const day = parseInt(id.substring(4, 6), 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  let sum = 0;
  for (let i = 0; i < 13; i++) {
    let digit = parseInt(id.charAt(i), 10);
    if (i % 2 !== 0) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

/** Per-step validation gate — returns field errors for the given step index. */
function getStepValidationErrors(
  step: number,
  data: CreateProfileData,
): FieldErrors {
  switch (step) {
    case 0: {
      /**
       * PD-823 — Step 1 only gates on `relationship`. `controlModel` used to
       * be gated here too (via the old Step-1 management-path branch), but
       * that branch retired when the 4-way control selector moved to Step 4.
       * Since a relationship selection now also fires `DEFAULT_CONTROL_MODEL`
       * on every RelationshipType, `controlModel` is guaranteed non-null by
       * the time the user reaches Step 4 — no validation gate is required.
       */
      const e: FieldErrors = {};
      if (!data.relationship) e.relationship = "Please select a relationship";
      return e;
    }
    case 1:
      return validateDetailsFields(data);
    default:
      return {};
  }
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function CreateProfileWizard({
  open,
  onClose,
  onComplete,
}: CreateProfileWizardProps) {
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<CreateProfileData>({ ...INITIAL_DATA });
  const [touched, setTouched] = useState<TouchedFields>({});
  /**
   * PD-849 / PD-850 — when non-null, the wizard renders the post-
   * submission Success surface (`<SuccessState>`) instead of the active
   * step. Set when the user taps `Create Profile` on Review (after the
   * full-form validation sweep passes); cleared when the Drawer is
   * dismissed (via Close X / Escape / outside-click) or when the user
   * taps the *Create another profile* CTA on Success.
   *
   * See `docs/usability/pd-849-success-state-copy.md` §2 (Option B —
   * step replacement inside the same Drawer) for the surface-shape
   * decision this state slot implements.
   */
  const [submittedProfile, setSubmittedProfile] =
    useState<SubmittedProfileSnapshot | null>(null);
  /**
   * PD-849 §8.1 — focus moves to the success heading when the surface
   * mounts so the acknowledgment is the first thing screen readers
   * announce. The `<h3>` is rendered with `tabIndex={-1}` so it can
   * receive programmatic focus without becoming a Tab target.
   */
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const stepContent = STEP_CONTENT[currentStep]!;
  const isLastStep = currentStep === WIZARD_STEPS.length - 1;
  /**
   * PD-813 — true when the current step is in `SKIPPABLE_STEP_INDICES` AND
   * is not the last step. The last-step guard is defensive: if Review is ever
   * marked skippable by accident, the footer Skip button still won't render.
   */
  const isSkippableStep =
    !isLastStep && SKIPPABLE_STEP_INDICES.has(currentStep);

  const detailsErrors = validateDetailsFields(formData);
  const visibleErrors: FieldErrors = {};
  if (currentStep === 1) {
    for (const [key, msg] of Object.entries(detailsErrors)) {
      if (touched[key]) visibleErrors[key] = msg;
    }
  }

  const canAdvance =
    currentStep === 0 ? formData.relationship !== null : true;

  const markTouched = useCallback((field: string) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }, []);

  const resetWizard = useCallback(() => {
    setCurrentStep(0);
    setFormData({ ...INITIAL_DATA });
    setTouched({});
  }, []);

  const revealStepErrors = useCallback(
    (step: number) => {
      if (step === 1) {
        const errors = validateDetailsFields(formData);
        const touchAll: TouchedFields = {};
        for (const key of Object.keys(errors)) touchAll[key] = true;
        setTouched((prev) => ({ ...prev, ...touchAll }));
      }
    },
    [formData],
  );

  const handleNext = useCallback(() => {
    if (isLastStep) {
      for (let i = 0; i < WIZARD_STEPS.length - 1; i++) {
        if (Object.keys(getStepValidationErrors(i, formData)).length > 0) {
          revealStepErrors(i);
          setCurrentStep(i);
          return;
        }
      }
      onComplete?.(formData);
      /**
       * PD-849 / PD-850 — terminal-flow change. The pre-PD-846 behaviour
       * was `resetWizard() → onClose()` immediately, which gave the user
       * zero feedback that submission worked. Instead, freeze a snapshot
       * of the just-submitted profile and flip the wizard into Success-
       * state render mode. `resetWizard()` and `onClose()` defer to
       * `handleClose` (Drawer dismissal) and the *Create another profile*
       * CTA, so `formData.firstName` / the derived release-readiness
       * state can still be read for personalised microcopy.
       *
       * `crypto.randomUUID()` is the synthetic profileId stand-in until
       * the create-profile API lands (PD-849 §9 deferred items). The
       * destination route `/family-vault/[profileId]` already exists;
       * its empty-state behaviour for unknown IDs is out of scope here.
       */
      setSubmittedProfile({
        profileId: crypto.randomUUID(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        nickname: formData.nickname,
        relationship: formData.relationship!,
        releaseReadinessState: getReleaseReadinessState(formData),
        submittedAt: Date.now(),
      });
      return;
    }

    const errors = getStepValidationErrors(currentStep, formData);
    if (Object.keys(errors).length > 0) {
      revealStepErrors(currentStep);
      return;
    }

    setCurrentStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
  }, [isLastStep, currentStep, formData, onComplete, revealStepErrors]);

  const handleBack = useCallback(() => {
    setCurrentStep((s) => Math.max(s - 1, 0));
  }, []);

  /**
   * PD-813 — Skip moves forward without running validation reveal. It's only
   * wired to steps that pass `getStepValidationErrors` trivially (membership
   * is enforced at the call site by `isSkippableStep` — the button isn't
   * rendered for non-skippable steps), so there's nothing to validate. We
   * intentionally do NOT branch into the last-step submit path: the last
   * step (Review) is not skippable, and `isSkippableStep` already guards
   * that. Deliberately no toast / modal — the trust copy already promises
   * "you can come back to it later".
   */
  const handleSkip = useCallback(() => {
    setCurrentStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
  }, []);

  const handleClose = useCallback(() => {
    /**
     * PD-849 §7.4 — Drawer dismissal is the implicit fourth path on the
     * Success surface. Clearing `submittedProfile` here means re-opening
     * the wizard always starts fresh on Step 1, even after the user has
     * just submitted and dismissed without choosing a CTA.
     */
    setSubmittedProfile(null);
    resetWizard();
    onClose();
  }, [onClose, resetWizard]);

  /**
   * PD-849 §7.1 — primary CTA. Navigate to the just-created profile's
   * page, then dismiss the Drawer. Same dismiss semantics as Close X
   * (so the wizard is ready for a fresh open later).
   */
  const handleGoToProfile = useCallback(() => {
    if (!submittedProfile) return;
    router.push(`/family-vault/${submittedProfile.profileId}`);
    handleClose();
  }, [router, submittedProfile, handleClose]);

  /**
   * PD-849 §7.2 — secondary CTA. Navigate to the uploads page with profile
   * context and open the record intake (PD-997).
   */
  const handleUploadFirstRecord = useCallback(() => {
    if (!submittedProfile) return;
    router.push(
      uploadsHref({
        profileId: submittedProfile.profileId,
        startUpload: true,
      }),
    );
    handleClose();
  }, [router, submittedProfile, handleClose]);

  /**
   * PD-849 §7.3 — tertiary CTA. In-Drawer reset to Step 1; the Drawer
   * stays open so the user keeps their "I'm in profile-creation mode"
   * mental model. Explicitly does NOT call `onClose()`.
   */
  const handleCreateAnother = useCallback(() => {
    setSubmittedProfile(null);
    resetWizard();
  }, [resetWizard]);

  /**
   * PD-849 §8.1 — focus management on entry. When `submittedProfile`
   * transitions from `null` → non-null, move focus to the success
   * heading so the acknowledgment is the first thing screen readers
   * announce. The `aria-live="polite"` region wrapping the success
   * message is the belt-and-braces fallback in case focus management
   * has a hiccup under HMR or transition animations.
   */
  useEffect(() => {
    if (submittedProfile) {
      successHeadingRef.current?.focus();
    }
  }, [submittedProfile]);

  const handleStepClick = useCallback(
    (index: number) => {
      if (index < currentStep) {
        setCurrentStep(index);
        return;
      }
      /**
       * Forward jumps must mirror `handleNext`'s last-step behaviour: if any
       * step between `currentStep` and `index` has unresolved errors, park
       * the user on that step and reveal them. Returning silently here was a
       * UX dead-end — the chip click registered as a no-op with no
       * indication of why the wizard refused to advance.
       */
      for (let i = currentStep; i < index; i++) {
        if (Object.keys(getStepValidationErrors(i, formData)).length > 0) {
          revealStepErrors(i);
          setCurrentStep(i);
          return;
        }
      }
      setCurrentStep(index);
    },
    [currentStep, formData, revealStepErrors],
  );

  /* ── Step Renderers ──────────────────────────────────────────────────── */

  const renderRelationshipStep = () => {
    const ownership = formData.relationship
      ? OWNERSHIP_MESSAGES[formData.relationship]
      : null;

    return (
      <>
        <div className="grid gap-sm" role="radiogroup" aria-label="Relationship type">
          {RELATIONSHIP_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = formData.relationship === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${option.label} — ${option.description}`}
                onClick={() =>
                  setFormData((d) => ({
                    ...d,
                    relationship: option.value,
                    /**
                     * PD-823 — pre-select the control model that matches the
                     * relationship's canonical arc. User can change it on
                     * Step 4. Re-picking the same relationship keeps whatever
                     * the user had (don't overwrite a deliberate change).
                     */
                    controlModel:
                      d.relationship === option.value && d.controlModel
                        ? d.controlModel
                        : DEFAULT_CONTROL_MODEL[option.value],
                  }))
                }
                className={`group flex items-center gap-md rounded-xl border-2 p-md text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border/50 hover:border-primary/30 hover:bg-teal-pale/30"
                }`}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ background: option.gradient }}
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">
                    {option.label}
                  </p>
                  <p className="text-xs text-foreground-secondary">
                    {option.description}
                  </p>
                </div>
                {isSelected && (
                  <motion.div
                    initial={reduceMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                    aria-hidden="true"
                  >
                    <Check size={14} />
                  </motion.div>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Ownership Explanation (appears after selection) ── */}
        <AnimatePresence mode="wait">
          {ownership && (
            <motion.div
              key={formData.relationship}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-md flex gap-sm rounded-xl border border-trust/20 bg-trust/5 p-md"
              role="status"
              aria-live="polite"
            >
              <Shield
                size={18}
                className="mt-0.5 shrink-0 text-trust"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground">
                  {ownership.headline}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-foreground-secondary">
                  {ownership.detail}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/*
          PD-823 — the Step-1 "Will they manage their own health records?"
          branch (which only surfaced for parent/spouse/other) retired here.
          The 4-way control-model selector on Step 4 now owns this decision
          for every relationship, and `DEFAULT_CONTROL_MODEL` pre-fills a
          safe default on relationship select. Historical context:
          docs/architecture/pd-706-health-basics-design.md (ADR-5) and the
          PD-823 implementation note in the forthcoming ADR for PD-819.
        */}
      </>
    );
  };

  const renderDetailsStep = () => {
    const selectedRel = formData.relationship
      ? RELATIONSHIP_OPTIONS.find((o) => o.value === formData.relationship)
      : null;
    const avatarInitials =
      (formData.firstName?.[0] ?? "") + (formData.lastName?.[0] ?? "");
    const avatarGradient =
      selectedRel?.gradient ??
      "linear-gradient(135deg, var(--color-primary), var(--color-accent))";
    const AvatarFallbackIcon = selectedRel?.icon ?? User;

    return (
    <div className="flex flex-col gap-lg">
      {/* ── Avatar Upload Slot ── */}
      <div className="flex flex-col items-center gap-xs">
        <div className="group relative">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full text-lg font-bold text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transform-none"
            style={{ background: avatarGradient }}
            aria-hidden="true"
          >
            {avatarInitials.toUpperCase() || (
              <AvatarFallbackIcon size={32} />
            )}
          </div>
          <button
            type="button"
            className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-primary text-white shadow-sm transition-all hover:scale-110 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Upload photo (coming soon)"
            title="Photo upload coming soon"
            onClick={() => {}}
          >
            <Camera size={13} />
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          {avatarInitials
            ? "Photo upload coming soon"
            : "Initials will appear as you type"}
        </p>
      </div>

      <div className="flex flex-col gap-md">
        {/* ── Name fields ── */}
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
          <FormField
            id="cp-first-name"
            label="First Name"
            required
            value={formData.firstName}
            onChange={(v) => setFormData((d) => ({ ...d, firstName: v }))}
            onBlur={() => markTouched("firstName")}
            error={visibleErrors.firstName}
            placeholder="e.g. Sophia"
            autoComplete="given-name"
          />
          <FormField
            id="cp-last-name"
            label="Last Name"
            value={formData.lastName}
            onChange={(v) => setFormData((d) => ({ ...d, lastName: v }))}
            onBlur={() => markTouched("lastName")}
            error={visibleErrors.lastName}
            placeholder="e.g. Williams"
            autoComplete="family-name"
          />
        </div>

        <FormField
          id="cp-nickname"
          label="Nickname / Display Name"
          optional
          value={formData.nickname}
          onChange={(v) => setFormData((d) => ({ ...d, nickname: v }))}
          placeholder="e.g. Soph, Grandma Rose"
          hint="How they like to be called — this is what you'll see in the app"
          autoComplete="nickname"
        />

        {/* ── Date of Birth ── */}
        <div>
          <label
            htmlFor="cp-dob"
            className="mb-1 block text-xs font-bold text-foreground-secondary"
          >
            Date of Birth{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="cp-dob"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) =>
              setFormData((d) => ({ ...d, dateOfBirth: e.target.value }))
            }
            onBlur={() => markTouched("dateOfBirth")}
            aria-describedby={
              visibleErrors.dateOfBirth ? "cp-dob-error" : "cp-dob-hint"
            }
            aria-invalid={visibleErrors.dateOfBirth ? true : undefined}
            className={`w-full rounded-xl border bg-card px-md py-sm text-sm text-foreground transition-colors focus:outline-none focus:ring-2 ${
              visibleErrors.dateOfBirth
                ? "border-error/60 focus:border-error focus:ring-error/20"
                : "border-border/60 focus:border-primary focus:ring-primary/20"
            }`}
          />
          {visibleErrors.dateOfBirth ? (
            <p
              id="cp-dob-error"
              role="alert"
              className="mt-1 text-[11px] font-medium text-error"
            >
              {visibleErrors.dateOfBirth}
            </p>
          ) : (
            <p
              id="cp-dob-hint"
              className="mt-1 text-[11px] text-muted-foreground"
            >
              Helps with age-appropriate health guidance and record matching
            </p>
          )}
        </div>

        {/* ── Gender ── */}
        <div>
          <span className="mb-1.5 block text-xs font-bold text-foreground-secondary">
            Gender{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <div
            className="flex flex-wrap gap-xs"
            role="radiogroup"
            aria-label="Gender"
          >
            {GENDER_OPTIONS.map((opt) => {
              const isSelected = formData.gender === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() =>
                    setFormData((d) => ({
                      ...d,
                      gender: d.gender === opt.value ? "" : opt.value,
                    }))
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/50 text-foreground-secondary hover:border-primary/30 hover:bg-teal-pale/30"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── ID / Passport ── */}
        <FormField
          id="cp-id-number"
          label="ID / Passport Number"
          optional
          value={formData.idNumber}
          onChange={(v) => setFormData((d) => ({ ...d, idNumber: v }))}
          onBlur={() => markTouched("idNumber")}
          error={visibleErrors.idNumber}
          placeholder="e.g. 9201015009088"
          hint="Encrypted and only visible to you — useful for insurance or provider matching"
          autoComplete="off"
        />

        {/* ── Notes ── */}
        <FormTextarea
          id="cp-notes"
          label="Quick Notes"
          optional
          value={formData.notes}
          onChange={(v) => setFormData((d) => ({ ...d, notes: v }))}
          placeholder="Anything helpful to remember — conditions, preferences, context…"
        />
      </div>

      <TrustMessage
        icon={Shield}
        color="trust"
        text="Everything you enter is encrypted end-to-end. Only required fields are marked — skip anything you don't have handy."
      />
    </div>
    );
  };

  const renderHealthStep = () => {
    const { fields, trust } = HEALTH_STEP_COPY;
    return (
      <div className="flex flex-col gap-lg">
        <div className="flex flex-col gap-md">
          <div>
            <label
              htmlFor="cp-blood-type"
              className="mb-1 block text-xs font-bold text-foreground-secondary"
            >
              {fields.bloodType.label}{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <p
              id="cp-blood-type-helper"
              className="mb-1 text-[11px] leading-relaxed text-muted-foreground"
            >
              {fields.bloodType.helper}
            </p>
            <select
              id="cp-blood-type"
              value={formData.bloodType}
              onChange={(e) =>
                setFormData((d) => ({ ...d, bloodType: e.target.value }))
              }
              aria-describedby="cp-blood-type-helper"
              className="w-full rounded-xl border border-border/60 bg-card px-md py-sm text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {BLOOD_TYPES.map((bt) => (
                <option key={bt} value={bt}>
                  {bt || fields.bloodType.placeholderEmpty}
                </option>
              ))}
            </select>
          </div>

          <TagInput
            id="cp-allergies"
            label={fields.allergies.label}
            helperText={fields.allergies.helper}
            placeholder={fields.allergies.placeholder}
            removeAriaLabel={fields.allergies.removeAriaLabel}
            emptyHint={fields.allergies.emptyHint}
            optional
            value={formData.allergies}
            onChange={(v) => setFormData((d) => ({ ...d, allergies: v }))}
          />
          <TagInput
            id="cp-conditions"
            label={fields.conditions.label}
            helperText={fields.conditions.helper}
            placeholder={fields.conditions.placeholder}
            removeAriaLabel={fields.conditions.removeAriaLabel}
            emptyHint={fields.conditions.emptyHint}
            optional
            value={formData.conditions}
            onChange={(v) => setFormData((d) => ({ ...d, conditions: v }))}
          />
          <TagInput
            id="cp-medications"
            label={fields.medications.label}
            helperText={fields.medications.helper}
            placeholder={fields.medications.placeholder}
            removeAriaLabel={fields.medications.removeAriaLabel}
            emptyHint={fields.medications.emptyHint}
            optional
            value={formData.medications}
            onChange={(v) => setFormData((d) => ({ ...d, medications: v }))}
          />

          {/* PD-706 — Primary care provider (placeholder fields, no validation) */}
          <fieldset className="flex flex-col gap-xs rounded-xl border border-border/40 bg-card/40 p-md">
            <legend className="px-1 text-xs font-bold text-foreground-secondary">
              {fields.primaryProvider.sectionLabel}{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </legend>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {fields.primaryProvider.sectionHelper}
            </p>
            <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
              <FormField
                id="cp-provider-name"
                label={fields.primaryProvider.name.label}
                optional
                value={formData.providerName}
                onChange={(v) =>
                  setFormData((d) => ({ ...d, providerName: v }))
                }
                placeholder={fields.primaryProvider.name.placeholder}
                autoComplete="off"
              />
              <FormField
                id="cp-provider-phone"
                label={fields.primaryProvider.phone.label}
                optional
                value={formData.providerPhone}
                onChange={(v) =>
                  setFormData((d) => ({ ...d, providerPhone: v }))
                }
                placeholder={fields.primaryProvider.phone.placeholder}
                autoComplete="tel"
              />
            </div>
          </fieldset>

          {/* PD-706 — Insurance / medical aid (placeholder fields, no validation) */}
          <fieldset className="flex flex-col gap-xs rounded-xl border border-border/40 bg-card/40 p-md">
            <legend className="px-1 text-xs font-bold text-foreground-secondary">
              {fields.insurance.sectionLabel}{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </legend>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {fields.insurance.sectionHelper}
            </p>
            <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
              <FormField
                id="cp-insurance-provider"
                label={fields.insurance.provider.label}
                optional
                value={formData.insuranceProvider}
                onChange={(v) =>
                  setFormData((d) => ({ ...d, insuranceProvider: v }))
                }
                placeholder={fields.insurance.provider.placeholder}
                autoComplete="off"
              />
              <FormField
                id="cp-insurance-number"
                label={fields.insurance.number.label}
                optional
                value={formData.insuranceNumber}
                onChange={(v) =>
                  setFormData((d) => ({ ...d, insuranceNumber: v }))
                }
                placeholder={fields.insurance.number.placeholder}
                autoComplete="off"
              />
            </div>
          </fieldset>
        </div>

        <TrustMessage icon={HeartPulse} color="primary" text={trust} />
      </div>
    );
  };

  const renderPermissionsStep = () => {
    /**
     * PD-823 — `controlModel` is guaranteed non-null here because Step 1
     * fires `DEFAULT_CONTROL_MODEL` on relationship select and Step 1 is
     * the only gate before Step 4. The `?? "managed"` is a belt-and-braces
     * fallback: if someone in the future introduces a way to reach Step 4
     * with a null `controlModel`, the section still renders something
     * coherent instead of crashing on the copy lookup.
     */
    const selectedControl = formData.controlModel ?? "managed";
    const selectedCopy = CONTROL_STEP_COPY.options[selectedControl];

    return (
      <div className="flex flex-col gap-lg">
        {/* ── Control Setup (PD-823) ───────────────────────────────────── */}
        <section className="flex flex-col gap-md" aria-labelledby="control-setup-heading">
          <div className="flex flex-col gap-2xs">
            <h3
              id="control-setup-heading"
              className="text-sm font-bold text-foreground"
            >
              {CONTROL_STEP_COPY.section.title}
            </h3>
            <p className="text-xs leading-relaxed text-foreground-secondary">
              {CONTROL_STEP_COPY.section.description}
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-sm sm:grid-cols-2"
            role="radiogroup"
            aria-labelledby="control-setup-heading"
          >
            {(Object.keys(CONTROL_STEP_COPY.options) as ControlModel[]).map(
              (modelKey) => {
                const copy = CONTROL_STEP_COPY.options[modelKey];
                const Icon = CONTROL_MODEL_ICONS[modelKey];
                const isSelected = selectedControl === modelKey;
                return (
                  <button
                    key={modelKey}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`${copy.label} — ${copy.helper}`}
                    onClick={() =>
                      setFormData((d) => ({ ...d, controlModel: modelKey }))
                    }
                    className={`group flex items-start gap-sm rounded-xl border-2 p-md text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border/50 hover:border-primary/30 hover:bg-teal-pale/30"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground-secondary"
                      }`}
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-foreground">
                        {copy.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-secondary">
                        {copy.helper}
                      </p>
                    </div>
                    {isSelected && (
                      <motion.div
                        initial={reduceMotion ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                        aria-hidden="true"
                      >
                        <Check size={12} />
                      </motion.div>
                    )}
                  </button>
                );
              },
            )}
          </div>

          {/*
            PD-823 — confirmation line mirrors the pattern from the retired
            Step-1 branch (italic, aria-live polite). Keyed by the selected
            model so AnimatePresence re-fires the entrance when the user
            switches models.
          */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`control-confirmation-${selectedControl}`}
              initial={reduceMotion ? false : { opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-[11px] italic text-foreground-secondary"
              role="status"
              aria-live="polite"
            >
              {selectedCopy.confirmation}
            </motion.p>
          </AnimatePresence>

          {/*
            PD-829 / PD-831 — Release Key intro block.
            Renders only when the user has picked `releaseReady`. Shape,
            trigger, and copy decisions live in
            `docs/usability/pd-833-release-key-intro-copy.md`. Same motion
            policy as the confirmation line above (fade + y-translate,
            reduced-motion guarded). The whole block is a polite live
            region so its entrance is announced, but the inner points are
            NOT per-node live regions (that would fire four announcements
            at once on mount).
          */}
          <AnimatePresence>
            {selectedControl === "releaseReady" && (
              <motion.section
                key="release-key-intro"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
                transition={{ duration: 0.25 }}
                role="region"
                aria-labelledby="release-key-intro-heading"
                aria-live="polite"
                className="flex flex-col gap-sm rounded-xl border border-border bg-muted/30 p-md"
              >
                <div className="flex flex-col gap-2xs">
                  <Badge variant="outline" className="self-start">
                    {RELEASE_KEY_COPY.badge}
                  </Badge>
                  <h4
                    id="release-key-intro-heading"
                    className="text-sm font-bold text-foreground"
                  >
                    {RELEASE_KEY_COPY.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-foreground-secondary">
                    {RELEASE_KEY_COPY.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-sm sm:grid-cols-2">
                  {RELEASE_KEY_COPY.points.map((point) => {
                    const Icon =
                      RELEASE_KEY_ICONS[point.iconHint as ReleaseKeyIconHint];
                    return (
                      <li
                        key={point.iconHint}
                        className="flex gap-sm rounded-lg border border-border/60 bg-background p-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                        >
                          <Icon size={16} />
                        </span>
                        <div className="flex flex-col gap-2xs">
                          <p className="text-xs font-bold text-foreground">
                            {point.label}
                          </p>
                          <p className="text-[11px] leading-relaxed text-foreground-secondary">
                            {point.body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <p className="text-[11px] italic leading-relaxed text-foreground-secondary">
                  {RELEASE_KEY_COPY.trust}
                </p>
              </motion.section>
            )}
          </AnimatePresence>

          <TrustMessage
            icon={Shield}
            color="trust"
            text={CONTROL_STEP_COPY.trust}
          />
        </section>

        {/* ── Permissions (pre-existing) ───────────────────────────────── */}
        <section className="flex flex-col gap-md" aria-labelledby="permissions-heading">
          <div className="flex flex-col gap-2xs">
            <h3
              id="permissions-heading"
              className="text-sm font-bold text-foreground"
            >
              Permissions
            </h3>
            <p className="text-xs leading-relaxed text-foreground-secondary">
              Fine-tune who can see and share this profile&apos;s records.
              Defaults are the safest options — adjust anytime from the
              profile settings.
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <PermissionToggle
              id="perm-view"
              label="View health records"
              description="You can see all records, documents, and health events for this profile"
              checked={formData.canViewRecords}
              onChange={(v) => setFormData((d) => ({ ...d, canViewRecords: v }))}
            />
            <PermissionToggle
              id="perm-share"
              label="Share with providers"
              description="Records can be shared with doctors and healthcare providers when needed"
              checked={formData.canShareWithProvider}
              onChange={(v) =>
                setFormData((d) => ({ ...d, canShareWithProvider: v }))
              }
            />
            <PermissionToggle
              id="perm-emergency"
              label="Emergency access"
              description="Critical health info is available to emergency contacts in urgent situations"
              checked={formData.emergencyAccess}
              onChange={(v) => setFormData((d) => ({ ...d, emergencyAccess: v }))}
            />
            <PermissionToggle
              id="perm-notify"
              label="Notify on changes"
              description="Get notified when new records are uploaded or existing ones are modified"
              checked={formData.notifyOnChanges}
              onChange={(v) => setFormData((d) => ({ ...d, notifyOnChanges: v }))}
            />
          </div>
        </section>
      </div>
    );
  };

  const renderReviewStep = () => {
    const selectedRelationship = formData.relationship
      ? RELATIONSHIP_OPTIONS.find((o) => o.value === formData.relationship)
      : null;
    const RelIcon = selectedRelationship?.icon ?? User;
    const initials =
      (formData.firstName?.[0] ?? "") + (formData.lastName?.[0] ?? "");

    /**
     * PD-835 / PD-838 — derive the release-readiness placeholder state from
     * the profile. Returns `null` for adult profiles on `managed` / `sharedLater`
     * (intentional — not every profile belongs to the release workflow).
     * See `docs/usability/pd-838-release-readiness-placeholder-copy.md` §3 for
     * the full decision matrix.
     */
    const releaseReadinessState = getReleaseReadinessState(formData);
    const releaseReadinessCopy = releaseReadinessState
      ? RELEASE_READINESS_COPY.states[releaseReadinessState]
      : null;
    const releaseReadinessDot =
      releaseReadinessCopy !== null &&
      "badgeDot" in releaseReadinessCopy &&
      releaseReadinessCopy.badgeDot === true;

    /**
     * PD-841 / PD-845 §4.3 — `Health basics` section renders the
     * skipped-state line (instead of `SummaryRow`s) when *every* health
     * field is empty. Mirrors the row-suppression predicates below so
     * the section heading + skipped line / row-stack are mutually
     * exclusive — never both, never neither.
     */
    const hasAnyHealth =
      Boolean(formData.bloodType) ||
      formData.allergies.length > 0 ||
      formData.conditions.length > 0 ||
      formData.medications.length > 0 ||
      Boolean(formData.providerName) ||
      Boolean(formData.providerPhone) ||
      Boolean(formData.insuranceProvider) ||
      Boolean(formData.insuranceNumber);

    return (
      <div className="flex flex-col gap-lg">
        <Card className="border border-primary/15">
          <CardContent className="flex items-center gap-md">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
              style={{
                background:
                  selectedRelationship?.gradient ??
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              }}
              aria-hidden="true"
            >
              {initials.toUpperCase() || <RelIcon size={24} />}
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-foreground">
                {formData.firstName} {formData.lastName}
                {formData.nickname && (
                  <span className="ml-1 text-sm font-normal text-foreground-secondary">
                    ({formData.nickname})
                  </span>
                )}
              </p>
              <p className="text-xs text-foreground-secondary">
                {formData.relationship
                  ? RELATIONSHIP_LABELS[formData.relationship]
                  : ""}
              </p>
              {formData.dateOfBirth && (
                <p className="text-[10px] text-muted-foreground">
                  Born: {formData.dateOfBirth}
                </p>
              )}
            </div>
            {/*
              PD-835 / PD-838 — status-pill cluster on the profile-card header.
              The pre-existing "Protected" badge sits alongside an optional
              release-readiness badge; both share a right-aligned, wrapping
              flex container so narrow viewports stack them cleanly.
            */}
            <div className="ml-auto flex flex-wrap items-center justify-end gap-xs">
              <Badge variant="trust" className="text-[9px]" dot>
                Protected
              </Badge>
              {releaseReadinessCopy && (
                <Badge
                  variant={releaseReadinessCopy.badgeVariant}
                  className="text-[9px]"
                  dot={releaseReadinessDot}
                >
                  {releaseReadinessCopy.badge}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/*
          PD-841 / PD-845 — five named sections in AC order
          (Identity → Personal details → Health basics → Control &
          access → Release readiness). Section labels live in
          `REVIEW_STEP_COPY.sections.*.heading`; row labels live in
          `REVIEW_STEP_COPY.rows.*`; empty-states normalised per
          PD-845 §5.2 (hide / "Not added" / meaningful negative —
          the prior `\u2014` and "Not provided" mix is retired).
          See `docs/usability/pd-845-profile-review-screen-copy.md`
          §4 for the section grouping contract.
        */}
        <ReviewSection heading={REVIEW_STEP_COPY.sections.identity.heading}>
          <SummaryRow
            label={REVIEW_STEP_COPY.rows.relationship}
            value={
              formData.relationship
                ? RELATIONSHIP_LABELS[formData.relationship]
                : REVIEW_STEP_COPY.emptyStates.notAdded
            }
          />
        </ReviewSection>

        <ReviewSection heading={REVIEW_STEP_COPY.sections.personal.heading}>
          <SummaryRow
            label={REVIEW_STEP_COPY.rows.firstName}
            value={formData.firstName || REVIEW_STEP_COPY.emptyStates.notAdded}
          />
          <SummaryRow
            label={REVIEW_STEP_COPY.rows.lastName}
            value={formData.lastName || REVIEW_STEP_COPY.emptyStates.notAdded}
          />
          {formData.nickname && (
            <SummaryRow
              label={REVIEW_STEP_COPY.rows.nickname}
              value={formData.nickname}
            />
          )}
          <SummaryRow
            label={REVIEW_STEP_COPY.rows.dateOfBirth}
            value={formData.dateOfBirth || REVIEW_STEP_COPY.emptyStates.notAdded}
          />
          {formData.gender && (
            <SummaryRow
              label={REVIEW_STEP_COPY.rows.gender}
              value={GENDER_LABELS[formData.gender] || formData.gender}
            />
          )}
          {formData.idNumber && (
            <SummaryRow
              label={REVIEW_STEP_COPY.rows.idNumber}
              value={formData.idNumber}
            />
          )}
        </ReviewSection>

        {/*
          Health basics — section heading renders even when every row
          is suppressed, paired with a single explanatory line that
          closes the loop opened by PD-806's "Skip for now" button.
          PD-845 §4.3 + ADR-6.
        */}
        <ReviewSection heading={REVIEW_STEP_COPY.sections.health.heading}>
          {hasAnyHealth ? (
            <>
              {formData.bloodType && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.bloodType}
                  value={formData.bloodType}
                />
              )}
              {formData.allergies.length > 0 && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.allergies}
                  value={formData.allergies.join(", ")}
                />
              )}
              {formData.conditions.length > 0 && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.conditions}
                  value={formData.conditions.join(", ")}
                />
              )}
              {formData.medications.length > 0 && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.medications}
                  value={formData.medications.join(", ")}
                />
              )}
              {(formData.providerName || formData.providerPhone) && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.primaryProvider}
                  value={[formData.providerName, formData.providerPhone]
                    .filter(Boolean)
                    .join(REVIEW_STEP_COPY.separators.providerJoin)}
                />
              )}
              {(formData.insuranceProvider || formData.insuranceNumber) && (
                <SummaryRow
                  label={REVIEW_STEP_COPY.rows.insurance}
                  value={[
                    formData.insuranceProvider,
                    formData.insuranceNumber,
                  ]
                    .filter(Boolean)
                    .join(REVIEW_STEP_COPY.separators.insuranceJoin)}
                />
              )}
            </>
          ) : (
            <p className="px-md py-sm text-xs text-foreground-secondary">
              {REVIEW_STEP_COPY.sections.health.skippedLine}
            </p>
          )}
        </ReviewSection>

        <ReviewSection heading={REVIEW_STEP_COPY.sections.control.heading}>
          {formData.controlModel && (
            <SummaryRow
              label={REVIEW_STEP_COPY.rows.controlModel}
              value={
                CONTROL_STEP_COPY.options[formData.controlModel].reviewLabel
              }
            />
          )}
          <SummaryRow
            label={REVIEW_STEP_COPY.rows.permissions}
            value={
              [
                formData.canViewRecords && "View",
                formData.canShareWithProvider && "Share",
                formData.emergencyAccess && "Emergency",
                formData.notifyOnChanges && "Notify",
              ]
                .filter(Boolean)
                .join(", ") || REVIEW_STEP_COPY.emptyStates.permissionsNone
            }
          />
          {formData.notes && (
            <SummaryRow
              label={REVIEW_STEP_COPY.rows.notes}
              value={formData.notes}
            />
          )}
        </ReviewSection>

        {/*
          Release readiness — section + Status row render only when
          `getReleaseReadinessState(formData) !== null`. The Badge in
          the profile-card header above is the machine-readable
          anchor (PD-838 §2 "one anchor surface"); this row is the
          plain-text echo that satisfies the AC's "summary of …
          future release mode" phrasing literally. Both surfaces
          derive from the same predicate — they cannot disagree.
          PD-845 §4.5 + ADR-5.
        */}
        {releaseReadinessCopy && (
          <ReviewSection
            heading={REVIEW_STEP_COPY.sections.release.heading}
            helper={REVIEW_STEP_COPY.sections.release.helper}
          >
            <SummaryRow
              label={REVIEW_STEP_COPY.sections.release.rowLabel}
              value={releaseReadinessCopy.summary}
            />
          </ReviewSection>
        )}

        <TrustMessage
          icon={Heart}
          color="primary"
          text="Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place."
        />
      </div>
    );
  };

  const stepRenderers = [
    renderRelationshipStep,
    renderDetailsStep,
    renderHealthStep,
    renderPermissionsStep,
    renderReviewStep,
  ];

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <Drawer
      open={open}
      onClose={handleClose}
      title="Create Profile"
      description="Add a family member to your health vault."
      width="lg"
    >
      <div className="flex h-full flex-col">
        {/*
          PD-849 §3.4 / §10.1 — wizard chrome (Step Progress + footer)
          only renders while the user is still inside the active form
          (`submittedProfile === null`). On the Success surface the
          chrome would be incoherent — Step Progress would imply more
          steps to fill in; Back would let the user "un-submit" — so
          both are conditionally hidden. Drawer Close (X) stays visible
          (PD-849 §7.4 — the implicit fourth path).
        */}
        {submittedProfile === null ? (
          <>
            {/* ── Step Progress Indicator ────────────────────────── */}
            <div className="shrink-0 border-b border-border/30 px-md py-md sm:px-lg">
              <StepProgress
                steps={WIZARD_STEPS}
                currentStep={currentStep}
                onStepClick={handleStepClick}
              />
            </div>

            {/* ── Step Content ───────────────────────────────────── */}
            <div className="flex-1 overflow-y-auto px-lg py-lg">
              <motion.div
                key={WIZARD_STEPS[currentStep]!.id}
                initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-lg">
                  <h3 className="text-base font-bold text-foreground">
                    {stepContent.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-foreground-secondary">
                    {stepContent.description}
                  </p>
                </div>

                {stepRenderers[currentStep]!()}
              </motion.div>
            </div>

            {/* ── Footer Navigation ──────────────────────────────── */}
            <div className="shrink-0 border-t border-border/50 px-lg py-md">
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={ArrowLeft}
                  onClick={currentStep === 0 ? handleClose : handleBack}
                  className="touch-manipulation"
                >
                  {currentStep === 0 ? "Cancel" : "Back"}
                </Button>

                <div className="flex items-center gap-sm">
                  <span className="text-[10px] text-muted-foreground">
                    Step {currentStep + 1} of {WIZARD_STEPS.length}
                  </span>
                  {/*
                    PD-813 — explicit "Skip for now" affordance, ghost variant so
                    Continue stays the primary CTA. Renders only on steps in
                    `SKIPPABLE_STEP_INDICES` (today: Health). On click it advances
                    with no validation reveal, no confirmation modal — the wizard
                    already permits skipping; this just names the path so users
                    don't have to infer it from the always-enabled Continue.
                  */}
                  {isSkippableStep && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSkip}
                      className="touch-manipulation"
                      aria-label={WIZARD_SKIP_COPY.buttonAriaLabel}
                    >
                      {WIZARD_SKIP_COPY.buttonLabel}
                    </Button>
                  )}
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleNext}
                    disabled={!canAdvance}
                    className="touch-manipulation"
                  >
                    {isLastStep ? "Create Profile" : "Continue"}
                    {isLastStep ? (
                      <Check size={14} className="ml-1" />
                    ) : (
                      <ArrowRight size={14} className="ml-1" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : (
          /*
            PD-849 §4 — Success surface. Reuses the existing flex-col
            Drawer body. The body is scrollable on its own to keep the
            CTA stack reachable on short viewports; no separate footer
            row (PD-849 §4 — CTAs render in body, not footer, so a 3-CTA
            stack doesn't crowd the footer chrome).
          */
          <div className="flex-1 overflow-y-auto px-lg py-lg">
            <motion.div
              key="success"
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <SuccessState
                submittedProfile={submittedProfile}
                onGoToProfile={handleGoToProfile}
                onUploadFirstRecord={handleUploadFirstRecord}
                onCreateAnother={handleCreateAnother}
                headingRef={successHeadingRef}
              />
            </motion.div>
          </div>
        )}
      </div>
    </Drawer>
  );
}

/* ── Shared Sub-components ───────────────────────────────────────────────── */

function FormField({
  id,
  label,
  required,
  optional,
  hint,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <FamilyVaultTextField
      id={id}
      type="text"
      label={label}
      required={required}
      optional={optional}
      hint={hint}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      placeholder={placeholder}
      autoComplete={autoComplete}
      error={error}
    />
  );
}

function FormTextarea({
  id,
  label,
  optional,
  value,
  onChange,
  placeholder,
  helperText,
  rows = 3,
}: {
  id: string;
  label: string;
  optional?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  /**
   * PD-710 — short guidance rendered between the label and the textarea to
   * reinforce optionality and give the user a concrete frame for what to type.
   */
  helperText?: string;
  rows?: number;
}) {
  const helperId = helperText ? `${id}-helper` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-bold text-foreground-secondary">
        {label}{" "}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </label>
      {helperText && (
        <p id={helperId} className="mb-1 text-[11px] leading-relaxed text-muted-foreground">
          {helperText}
        </p>
      )}
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        aria-describedby={helperId}
        className="w-full resize-none rounded-xl border border-border/60 bg-card px-md py-sm text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function PermissionToggle({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-md rounded-xl border border-border/50 p-md transition-colors hover:bg-teal-pale/20"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-foreground">{label}</p>
        <p className="text-xs text-foreground-secondary">{description}</p>
      </div>
      <div className="relative shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div className="h-6 w-11 rounded-full bg-border/60 transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 peer-focus-visible:ring-offset-2" />
        <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
      </div>
    </label>
  );
}

function TrustMessage({
  icon: Icon,
  color,
  text,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: "trust" | "primary";
  text: string;
}) {
  return (
    <div
      className={`flex items-start gap-xs rounded-lg px-md py-sm ${
        color === "trust" ? "bg-trust/5" : "bg-primary/5"
      }`}
    >
      <Icon
        size={14}
        className={`mt-0.5 shrink-0 ${color === "trust" ? "text-trust" : "text-primary"}`}
        aria-hidden="true"
      />
      <p className="text-[11px] leading-relaxed text-foreground-secondary">
        {text}
      </p>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-md rounded-lg border border-border/30 px-md py-sm">
      <span className="text-[11px] font-bold text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-xs text-foreground">
        {value}
      </span>
    </div>
  );
}

/**
 * PD-841 / PD-845 — section grouping primitive for the Review step.
 *
 * Wraps a stack of `SummaryRow`s under an `<h4>`-level heading so the
 * five AC sections (Identity / Personal details / Health basics /
 * Control & access / Release readiness) read as a clear visual and
 * semantic hierarchy on Review. The optional `helper` slot is
 * reserved for sections whose label needs a one-line introduction —
 * today only the *Release readiness* section uses it, because its
 * state is *derived* (not entered) and the user did not see the
 * placeholder vocabulary anywhere in Steps 1-4.
 *
 * Heading semantics: `<h4>` sits below the Drawer's `<h2>` title and
 * the step's `<h3>` title so screen-reader heading-jump navigation
 * works through Review's section structure.
 *
 * See `docs/usability/pd-845-profile-review-screen-copy.md` §4 + §8
 * for the placement contract and the accessibility guidance.
 */
function ReviewSection({
  heading,
  helper,
  children,
}: {
  heading: string;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2xs">
      <h4 className="text-sm font-semibold text-foreground">{heading}</h4>
      {helper && (
        <p className="text-xs leading-relaxed text-foreground-secondary">
          {helper}
        </p>
      )}
      <div className="mt-2xs flex flex-col gap-xs">{children}</div>
    </section>
  );
}

/**
 * PD-849 / PD-850 — Success surface (Option B: step replacement inside
 * the same Drawer). Renders when `submittedProfile !== null`. Five slots,
 * top → bottom (PD-849 §4):
 *
 *   1. Profile preview card — visual anchor for the just-created subject.
 *      Uses the same primitive shape as Review's profile card (avatar +
 *      name cluster + Protected/release-readiness badges) for continuity.
 *   2. Success message — the acknowledgment moment. `<h3>` is focused on
 *      mount via `headingRef`; the heading + sub-line are wrapped in
 *      `aria-live="polite"` as a fallback announcement path.
 *   3. CTA stack — three actions in primary / secondary / tertiary visual
 *      hierarchy (PD-849 §3.2). Vertically stacked at all viewport sizes
 *      so the tertiary doesn't accidentally get tap-equivalent weight.
 *   4. Closing trust line — `<TrustMessage>` echoing the Review's
 *      *"Once created…"* promise without repeating its three verbs.
 *
 * Tone rules (PD-849 §5): sentence case, no exclamation marks, no
 * emojis, acknowledgment-not-celebration. Every visible string sources
 * from `SUCCESS_STATE_COPY` so PD-847 can verify verbatim.
 *
 * See `docs/usability/pd-849-success-state-copy.md` §4 for the layout
 * reference and §8 for the accessibility guidance.
 */
function SuccessState({
  submittedProfile,
  onGoToProfile,
  onUploadFirstRecord,
  onCreateAnother,
  headingRef,
}: {
  submittedProfile: SubmittedProfileSnapshot;
  onGoToProfile: () => void;
  onUploadFirstRecord: () => void;
  onCreateAnother: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const { firstName, lastName, nickname, relationship, releaseReadinessState } =
    submittedProfile;

  const selectedRelationship = RELATIONSHIP_OPTIONS.find(
    (o) => o.value === relationship,
  );
  const RelIcon = selectedRelationship?.icon ?? User;
  const initials = (firstName?.[0] ?? "") + (lastName?.[0] ?? "");

  /**
   * PD-835 / PD-838 — same release-readiness badge cluster as Review's
   * profile card so the user sees the same visual anchor across the
   * Review → Success transition. The badge cluster is the *single*
   * release-readiness surface on Success (PD-841 ADR-5 — single-anchor-
   * surface preserved; no additional Status row added).
   */
  const releaseReadinessCopy = releaseReadinessState
    ? RELEASE_READINESS_COPY.states[releaseReadinessState]
    : null;
  const releaseReadinessDot =
    releaseReadinessCopy !== null &&
    "badgeDot" in releaseReadinessCopy &&
    releaseReadinessCopy.badgeDot === true;

  return (
    <div className="flex flex-col gap-lg">
      {/* ── Profile preview card (mirrors Review's card) ─────────── */}
      <Card className="border border-primary/15">
        <CardContent className="flex items-center gap-md">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
            style={{
              background:
                selectedRelationship?.gradient ??
                "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
            }}
            aria-hidden="true"
          >
            {initials.toUpperCase() || <RelIcon size={24} />}
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-foreground">
              {firstName} {lastName}
              {nickname && (
                <span className="ml-1 text-sm font-normal text-foreground-secondary">
                  ({nickname})
                </span>
              )}
            </p>
            <p className="text-xs text-foreground-secondary">
              {RELATIONSHIP_LABELS[relationship]}
            </p>
          </div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-xs">
            <Badge variant="trust" className="text-[9px]" dot>
              Protected
            </Badge>
            {releaseReadinessCopy && (
              <Badge
                variant={releaseReadinessCopy.badgeVariant}
                className="text-[9px]"
                dot={releaseReadinessDot}
              >
                {releaseReadinessCopy.badge}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/*
        PD-849 §3.1 + §8.2 — success message. `aria-live="polite"`
        wraps just the message body (heading + sub-line); the CTAs
        below are announced by Tab navigation, not by the live region.
        The heading carries `tabIndex={-1}` so the focus-on-mount
        effect in the parent component can target it without making
        it a Tab stop.
      */}
      <div aria-live="polite" aria-atomic="true">
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="text-lg font-bold text-foreground outline-none"
        >
          {SUCCESS_STATE_COPY.heading(firstName)}
        </h3>
        <p className="mt-1 text-sm text-foreground-secondary">
          {SUCCESS_STATE_COPY.subline}
        </p>
      </div>

      {/*
        PD-849 §3.2 — three CTAs in primary / secondary / tertiary
        visual hierarchy. Vertically stacked so visual weight reads
        as a guided next-step list, not a chooser screen. Each CTA
        is a full-width button to ensure 44×44px touch target on
        mobile (PD-849 §8.7).
      */}
      <div className="flex flex-col gap-sm">
        <Button
          variant="primary"
          size="md"
          onClick={onGoToProfile}
          className="w-full touch-manipulation"
        >
          {SUCCESS_STATE_COPY.ctas.goToProfile.label(firstName)}
        </Button>
        <Button
          variant="secondary"
          size="md"
          onClick={onUploadFirstRecord}
          className="w-full touch-manipulation"
        >
          {SUCCESS_STATE_COPY.ctas.uploadFirstRecord.label}
        </Button>
        <Button
          variant="ghost"
          size="md"
          onClick={onCreateAnother}
          className="w-full touch-manipulation"
        >
          {SUCCESS_STATE_COPY.ctas.createAnother.label}
        </Button>
      </div>

      {/*
        PD-849 §3.3 — closing trust line. Closes the loop the Review's
        *Once created…* TrustMessage opened. Reuses the same
        <TrustMessage> primitive every other wizard step uses for
        bottom-of-screen rhythm continuity.
      */}
      <TrustMessage
        icon={ShieldCheck}
        color="trust"
        text={SUCCESS_STATE_COPY.trustLine(firstName)}
      />
    </div>
  );
}
