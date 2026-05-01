"use client";

/**
 * Personal Information Section (PD-883 / PD-882)
 *
 * The first section in the profile-detail content stack — the "who is
 * this person" surface that anchors the page's identity context. Lives
 * inside `<ProfileDetailShell>`'s `sections` slot at registry priority
 * 10 (`personal-information`).
 *
 * Spec: docs/usability/pd-883-personal-info-section-copy.md
 *       (§1 surface shape — Option A; §2 per-field spec; §3 empty-state
 *        regimes; §4 tone gates; §5 interaction surface — read-only @ v1
 *        with Optional identifiers tap-stub; §6 telemetry — Shape B;
 *        §7 acceptance gate)
 *
 * Composition (PD-883 §1 — Option A surface shape):
 *   <Card>
 *     <CardContent>
 *       <dl> {five field rows} </dl>
 *       {stub message conditionally}
 *     </CardContent>
 *   </Card>
 *
 * Why a single client component (rather than a server parent + a thin
 * client island for the stub timer):
 *   - The Optional identifiers row is the only interactive surface today
 *     and it owns timer state. Splitting the section into "server
 *     renders 4 read-only rows / client renders 1 stub row" would force
 *     a hand-off across the boundary that breaks the `<dl>` semantics
 *     and the visual rhythm.
 *   - Mirrors `ProfileSummaryCards.tsx` (PD-3267) and
 *     `ProfileHeroQuickActions.tsx` (PD-871) — same precedent.
 *
 * Field optionality regimes (PD-883 §3):
 *   - Required-always-Live    : Name, Relationship       → never empty branch
 *   - Optional-Live-or-Empty  : Date of birth, Gender    → micro-line on empty
 *   - Placeholder-only        : Optional identifiers     → em-dash + tap-stub
 *
 * Placeholder pattern (PD-883 §5.2):
 *   - Em-dash `—` (U+2014) is the only acceptable placeholder value.
 *   - Tap fires `view-identifiers-stub` telemetry **and** shows a
 *     6-second `<div role="status">` inline message at the bottom of
 *     the card. Re-tapping resets the timer. Cleanup on unmount.
 *
 * Telemetry (PD-883 §6 — Shape B):
 *   - Single event id (`view-identifiers-stub`) lives in
 *     `PERSONAL_INFO_ACTION_IDS` (sibling to hero + summary enums).
 *     Fires synchronously on tap, before the message render.
 *
 * Editing (PD-883 §5.1):
 *   - Section is **read-only at v1**. The in-place editor (drawer or
 *     modal) lands with PD-904. No "Edit" button today; no disabled
 *     ghost button (would invite click-through frustration).
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { Card, CardContent } from "@/components/ui/Card";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import {
  type PersonalInfoActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type {
  DetailProfile,
  Gender,
} from "@/lib/profile-detail/types";

import { formatDobAbsolute } from "./format";
import {
  interpolate,
  PERSONAL_INFO_COPY,
} from "./personal-info-copy";

const STUB_MESSAGE_DURATION_MS = 6000;

interface PersonalInformationSectionProps {
  profile: DetailProfile;
}

/* ── Field row primitives (kept inline — surface-local UI only) ────────── */

interface ReadOnlyFieldRowProps {
  label: string;
  value: string;
  microLine?: string;
  ariaLabel: string;
  /**
   * Visual variant for the value text. `live` = default foreground.
   * `empty` = muted-foreground (matches the optional-empty branch's
   * softer treatment per PD-883 §3.1.b).
   */
  variant: "live" | "empty";
}

/**
 * Renders a single `<dt>` / `<dd>` pair plus an optional micro-line.
 * Read-only — used for Name, DOB, Gender, Relationship.
 */
function ReadOnlyFieldRow({
  label,
  value,
  microLine,
  ariaLabel,
  variant,
}: ReadOnlyFieldRowProps) {
  const valueClass =
    variant === "live"
      ? "text-sm font-medium text-foreground"
      : "text-sm font-medium text-muted-foreground";

  return (
    <div
      className="flex flex-col gap-tight border-b border-border/40 py-sm last:border-b-0 last:pb-0 first:pt-0"
      aria-label={ariaLabel}
    >
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="m-0 flex flex-col gap-tight">
        <span className={valueClass}>{value}</span>
        {microLine && (
          <span className="text-xs text-foreground-secondary">
            {microLine}
          </span>
        )}
      </dd>
    </div>
  );
}

interface PlaceholderFieldRowProps {
  label: string;
  value: string;
  microLine: string;
  ariaLabel: string;
  onTap: () => void;
}

/**
 * Interactive `<dt>` / `<dd>` pair wrapped in a `<button>`. Used for
 * Optional identifiers — the v1 placeholder-only field whose tap
 * surfaces the stub message + telemetry. 44×44 px minimum touch
 * target (`min-h-[44px]`) meets WCAG 2.5.5 (AAA target size) without
 * relying on row content padding.
 */
function PlaceholderFieldRow({
  label,
  value,
  microLine,
  ariaLabel,
  onTap,
}: PlaceholderFieldRowProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onTap}
      className="group block w-full min-h-[44px] rounded-sm border-b border-border/40 py-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 last:border-b-0 last:pb-0 first:pt-0"
    >
      <div className="flex flex-col gap-tight">
        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>
        <dd className="m-0 flex flex-col gap-tight">
          <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground-secondary">
            {value}
          </span>
          <span className="text-xs text-foreground-secondary">
            {microLine}
          </span>
        </dd>
      </div>
    </button>
  );
}

/* ── Per-field data resolution (pure, in-component helpers) ────────────── */

interface FieldResolution {
  value: string;
  microLine?: string;
  ariaLabel: string;
  isEmpty: boolean;
}

function resolveName(profile: DetailProfile): FieldResolution {
  const copy = PERSONAL_INFO_COPY.fields.name;
  const defensive = PERSONAL_INFO_COPY.defensiveEmpty;

  if (!profile.firstName) {
    return {
      value: defensive.value,
      microLine: defensive.microLine,
      ariaLabel: interpolate(copy.ariaTemplate, { value: defensive.value }),
      isEmpty: true,
    };
  }

  const baseName = profile.lastName
    ? `${profile.firstName} ${profile.lastName}`
    : profile.firstName;
  const display = profile.nickname
    ? `${profile.firstName} \u201C${profile.nickname}\u201D ${profile.lastName ?? ""}`.trim()
    : baseName;

  return {
    value: display,
    ariaLabel: interpolate(copy.ariaTemplate, { value: display }),
    isEmpty: false,
  };
}

function resolveDob(profile: DetailProfile): FieldResolution {
  const copy = PERSONAL_INFO_COPY.fields.dob;
  const formatted = formatDobAbsolute(profile.dob);

  if (!formatted) {
    return {
      value: PERSONAL_INFO_COPY.defensiveEmpty.value,
      microLine: copy.microLineEmpty,
      ariaLabel: interpolate(copy.ariaTemplateEmpty, {
        firstName: profile.firstName,
      }),
      isEmpty: true,
    };
  }

  return {
    value: formatted,
    ariaLabel: interpolate(copy.ariaTemplateLive, { value: formatted }),
    isEmpty: false,
  };
}

function resolveGender(profile: DetailProfile): FieldResolution {
  const copy = PERSONAL_INFO_COPY.fields.gender;

  if (!profile.gender) {
    return {
      value: PERSONAL_INFO_COPY.defensiveEmpty.value,
      microLine: copy.microLineEmpty,
      ariaLabel: interpolate(copy.ariaTemplateEmpty, {
        firstName: profile.firstName,
      }),
      isEmpty: true,
    };
  }

  const display = PERSONAL_INFO_COPY.gender[profile.gender as Gender];

  return {
    value: display,
    ariaLabel: interpolate(copy.ariaTemplateLive, { value: display }),
    isEmpty: false,
  };
}

function resolveRelationship(profile: DetailProfile): FieldResolution {
  const copy = PERSONAL_INFO_COPY.fields.relationship;
  const defensive = PERSONAL_INFO_COPY.defensiveEmpty;

  if (!profile.relationship) {
    return {
      value: defensive.value,
      microLine: defensive.microLine,
      ariaLabel: interpolate(copy.ariaTemplate, { value: defensive.value }),
      isEmpty: true,
    };
  }

  return {
    value: profile.relationship,
    ariaLabel: interpolate(copy.ariaTemplate, { value: profile.relationship }),
    isEmpty: false,
  };
}

/* ── The section ───────────────────────────────────────────────────────── */

export default function PersonalInformationSection({
  profile,
}: PersonalInformationSectionProps) {
  const [activeStub, setActiveStub] = useState<PersonalInfoActionId | null>(
    null,
  );
  const stubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStubTap = useCallback(
    (action: PersonalInfoActionId) => {
      trackHeroAction(action, {
        profileId: profile.id,
        profileType: profile.profileType,
      });
      if (stubTimerRef.current) {
        clearTimeout(stubTimerRef.current);
      }
      setActiveStub(action);
      stubTimerRef.current = setTimeout(
        () => setActiveStub(null),
        STUB_MESSAGE_DURATION_MS,
      );
    },
    [profile.id, profile.profileType],
  );

  useEffect(() => {
    return () => {
      if (stubTimerRef.current) {
        clearTimeout(stubTimerRef.current);
      }
    };
  }, []);

  const name = resolveName(profile);
  const dob = resolveDob(profile);
  const gender = resolveGender(profile);
  const relationship = resolveRelationship(profile);

  const identifiersCopy = PERSONAL_INFO_COPY.fields.optionalIdentifiers;
  const identifiersAriaLabel = interpolate(identifiersCopy.ariaTemplate, {
    firstName: profile.firstName,
  });
  const stubMessage =
    activeStub === "view-identifiers-stub"
      ? interpolate(identifiersCopy.stubMessage, {
          firstName: profile.firstName,
        })
      : null;

  return (
    <Card>
      <CardContent className="flex flex-col gap-md p-lg">
        <CollapsibleSection
          title="Identity"
          triggerLabel="Identity"
          hint="Name and relationship"
          tone="subtle"
          defaultOpen
        >
          <dl className="m-0 flex flex-col">
            <ReadOnlyFieldRow
              label={PERSONAL_INFO_COPY.fields.name.label}
              value={name.value}
              microLine={name.microLine}
              ariaLabel={name.ariaLabel}
              variant={name.isEmpty ? "empty" : "live"}
            />
            <ReadOnlyFieldRow
              label={PERSONAL_INFO_COPY.fields.relationship.label}
              value={relationship.value}
              microLine={relationship.microLine}
              ariaLabel={relationship.ariaLabel}
              variant={relationship.isEmpty ? "empty" : "live"}
            />
          </dl>
        </CollapsibleSection>

        <CollapsibleSection
          title="Demographics"
          triggerLabel="Demographics"
          hint="Date of birth, gender, and identifiers"
          tone="subtle"
        >
          <dl className="m-0 flex flex-col">
            <ReadOnlyFieldRow
              label={PERSONAL_INFO_COPY.fields.dob.label}
              value={dob.value}
              microLine={dob.microLine}
              ariaLabel={dob.ariaLabel}
              variant={dob.isEmpty ? "empty" : "live"}
            />
            <ReadOnlyFieldRow
              label={PERSONAL_INFO_COPY.fields.gender.label}
              value={gender.value}
              microLine={gender.microLine}
              ariaLabel={gender.ariaLabel}
              variant={gender.isEmpty ? "empty" : "live"}
            />
            <PlaceholderFieldRow
              label={identifiersCopy.label}
              value={identifiersCopy.placeholderValue}
              microLine={identifiersCopy.microLine}
              ariaLabel={identifiersAriaLabel}
              onTap={() => handleStubTap("view-identifiers-stub")}
            />
          </dl>
        </CollapsibleSection>

        {stubMessage && (
          <div
            role="status"
            className="rounded-lg border border-border bg-teal-pale/40 px-md py-sm text-xs text-foreground-secondary"
          >
            {stubMessage}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
