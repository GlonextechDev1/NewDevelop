"use client";

/**
 * Health Basics Section (PD-887 / PD-3783)
 *
 * The second section in the profile-detail content stack — the "what
 * matters clinically, at a glance" surface. Lives inside
 * `<ProfileDetailShell>`'s `sections` slot at registry priority 15
 * (`health-basics`), between Personal information (10) and Medical
 * records (20).
 *
 * Spec: docs/usability/pd-887-health-basics-section-copy.md
 *       (§1 surface shape — Option A inherited from PD-883; §2 per-
 *        field spec; §3 empty-state regimes — Live / Live-zero /
 *        Absent three-branch; §4 tone gates + section-scoped banned
 *        additions; §5 interaction surface — read-only @ v1 with
 *        Insurance tap-stub; §6 telemetry — Shape B, single event
 *        `view-insurance-stub`; §7 25-point acceptance gate)
 *
 * Composition (PD-887 §1.3):
 *   <Card>
 *     <CardContent>
 *       <dl>
 *         {list fields}        — Allergies, Conditions, Medications
 *         {provider row}        — Primary provider (+ optional facets)
 *         {placeholder row}     — Insurance (tap-stub)
 *       </dl>
 *       {stub message conditionally}
 *     </CardContent>
 *   </Card>
 *
 * Why a single client component (same rationale as PD-884's
 * `PersonalInformationSection`):
 *   - The Insurance row is the only interactive surface today and it
 *     owns timer state. Splitting into a server parent + a thin client
 *     island would break the `<dl>` semantic container.
 *   - Mirrors `PersonalInformationSection.tsx` (PD-884) verbatim for
 *     section-family uniformity. PD-884 ADR-6 applies.
 *
 * Field regimes (PD-887 §3):
 *   - Regime B (Optional, three-branch) : Allergies, Conditions,
 *     Medications, Primary provider.
 *     - Live     : non-empty array / present provider → render value.
 *     - Live-zero: `[]` only (list fields) → "None recorded".
 *     - Absent   : `undefined` → "Not yet recorded".
 *   - Regime C (Placeholder-only)       : Insurance.
 *     - Always em-dash + "Not yet on file" + Placeholder badge + stub.
 *
 * Placeholder pattern (PD-887 §5.2):
 *   - Em-dash `—` (U+2014) is the only acceptable placeholder value.
 *   - Tap fires `view-insurance-stub` telemetry **and** reveals a
 *     6-second `<div role="status">` inline message below the `<dl>`.
 *     Re-tapping resets the timer. Cleanup on unmount.
 *   - ≤1 `role="status"` descendant of the `<Card>` at any moment.
 *
 * Telemetry (PD-887 §6 — Shape B):
 *   - Single event id (`view-insurance-stub`) lives in
 *     `HEALTH_BASICS_ACTION_IDS` (sibling to hero, summary, and
 *     personal-info enums). Fires synchronously on tap, BEFORE
 *     `setActiveStub` + `setTimeout`.
 *
 * Editing (PD-887 §5.1):
 *   - Section is **read-only at v1**. Editor lands with PD-904 on the
 *     hero's `Edit profile` button. No section-level Edit button.
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { Card, CardContent } from "@/components/ui/Card";
import CollapsibleSection from "@/components/ui/CollapsibleSection";
import {
  type HealthBasicsActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type {
  DetailProfile,
  PrimaryProvider,
} from "@/lib/profile-detail/types";

import {
  HEALTH_BASICS_COPY,
  interpolate,
} from "./health-basics-copy";

const STUB_MESSAGE_DURATION_MS = 6000;

interface HealthBasicsSectionProps {
  profile: DetailProfile;
}

/* ── Field row primitives (kept inline — surface-local UI only) ────────── */

const ROW_CLASS =
  "flex flex-col gap-tight border-b border-border/40 py-sm last:border-b-0 last:pb-0 first:pt-0";
const LABEL_CLASS =
  "text-xs font-semibold uppercase tracking-wider text-muted-foreground";
const VALUE_LIVE_CLASS = "text-sm font-medium text-foreground";
const VALUE_EMPTY_CLASS = "text-sm font-medium text-muted-foreground";
const MICRO_LINE_CLASS = "text-xs text-foreground-secondary";
const FACET_CLASS = "text-xs text-foreground-secondary";

interface ListFieldRowProps {
  label: string;
  values: string[] | undefined;
  microLineLiveZero: string;
  microLineAbsent: string;
  placeholderValue: string;
  ariaLabelLive: string;
  ariaLabelLiveZero: string;
  ariaLabelAbsent: string;
}

/**
 * Renders a list-shaped Regime-B field (Allergies / Conditions /
 * Medications). Three render branches distinguished by the value of
 * `values`:
 *   - `values === undefined` → Absent branch (em-dash + absent micro-line).
 *   - `values === []`        → Live-zero branch (em-dash + live-zero micro-line).
 *   - non-empty array        → Live branch (`<ul>` of `<li>` items).
 */
function ListFieldRow({
  label,
  values,
  microLineLiveZero,
  microLineAbsent,
  placeholderValue,
  ariaLabelLive,
  ariaLabelLiveZero,
  ariaLabelAbsent,
}: ListFieldRowProps) {
  if (values === undefined) {
    return (
      <div className={ROW_CLASS} aria-label={ariaLabelAbsent}>
        <dt className={LABEL_CLASS}>{label}</dt>
        <dd className="m-0 flex flex-col gap-tight">
          <span className={VALUE_EMPTY_CLASS}>{placeholderValue}</span>
          <span className={MICRO_LINE_CLASS}>{microLineAbsent}</span>
        </dd>
      </div>
    );
  }

  if (values.length === 0) {
    return (
      <div className={ROW_CLASS} aria-label={ariaLabelLiveZero}>
        <dt className={LABEL_CLASS}>{label}</dt>
        <dd className="m-0 flex flex-col gap-tight">
          <span className={VALUE_EMPTY_CLASS}>{placeholderValue}</span>
          <span className={MICRO_LINE_CLASS}>{microLineLiveZero}</span>
        </dd>
      </div>
    );
  }

  return (
    <div className={ROW_CLASS} aria-label={ariaLabelLive}>
      <dt className={LABEL_CLASS}>{label}</dt>
      <dd className="m-0">
        <ul className="m-0 flex flex-col gap-tight list-none p-0">
          {values.map((item, i) => (
            <li key={`${item}-${i}`} className={VALUE_LIVE_CLASS}>
              {item}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

interface ProviderFieldRowProps {
  label: string;
  provider: PrimaryProvider | undefined;
  facetPhoneLabel: string;
  facetEmailLabel: string;
  microLineAbsent: string;
  placeholderValue: string;
  ariaLabelLive: string;
  ariaLabelAbsent: string;
}

/**
 * Renders the Primary provider row. Two render branches:
 *   - `provider === undefined` → Absent branch (em-dash + micro-line).
 *   - provider present         → Live branch: name as primary value,
 *                                optional `Phone` / `Email` facets
 *                                below (one per line, facet label
 *                                then value separated by a space).
 *                                Absent facets render nothing.
 */
function ProviderFieldRow({
  label,
  provider,
  facetPhoneLabel,
  facetEmailLabel,
  microLineAbsent,
  placeholderValue,
  ariaLabelLive,
  ariaLabelAbsent,
}: ProviderFieldRowProps) {
  if (!provider) {
    return (
      <div className={ROW_CLASS} aria-label={ariaLabelAbsent}>
        <dt className={LABEL_CLASS}>{label}</dt>
        <dd className="m-0 flex flex-col gap-tight">
          <span className={VALUE_EMPTY_CLASS}>{placeholderValue}</span>
          <span className={MICRO_LINE_CLASS}>{microLineAbsent}</span>
        </dd>
      </div>
    );
  }

  return (
    <div className={ROW_CLASS} aria-label={ariaLabelLive}>
      <dt className={LABEL_CLASS}>{label}</dt>
      <dd className="m-0 flex flex-col gap-tight">
        <span className={VALUE_LIVE_CLASS}>{provider.name}</span>
        {provider.phone && (
          <span className={FACET_CLASS}>
            {facetPhoneLabel} {provider.phone}
          </span>
        )}
        {provider.email && (
          <span className={FACET_CLASS}>
            {facetEmailLabel} {provider.email}
          </span>
        )}
      </dd>
    </div>
  );
}

interface InsuranceFieldRowProps {
  label: string;
  value: string;
  microLine: string;
  badge: string;
  ariaLabel: string;
  onTap: () => void;
}

/**
 * Interactive Insurance placeholder row wrapped in a `<button>`.
 * Regime C at v1 (placeholder-only). Tap reveals the stub message +
 * telemetry. 44×44 px minimum touch target meets WCAG 2.5.5 via
 * `min-h-[44px]`.
 *
 * The `Placeholder` badge (uppercase, inline to the right of the
 * label) is the only uppercase token in the section; it signals "this
 * is an unbuilt slot" without leaking a ticket ID into the DOM.
 */
function InsuranceFieldRow({
  label,
  value,
  microLine,
  badge,
  ariaLabel,
  onTap,
}: InsuranceFieldRowProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onTap}
      className="group block w-full min-h-[44px] rounded-sm border-b border-border/40 py-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 last:border-b-0 last:pb-0 first:pt-0 hover:bg-foreground-muted/30"
    >
      <div className="flex flex-col gap-tight">
        <div className="flex items-center gap-xs">
          <dt className={LABEL_CLASS}>{label}</dt>
          <span className="rounded-sm bg-border/60 px-xs py-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {badge}
          </span>
        </div>
        <dd className="m-0 flex flex-col gap-tight">
          <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground-secondary">
            {value}
          </span>
          <span className={MICRO_LINE_CLASS}>{microLine}</span>
        </dd>
      </div>
    </button>
  );
}

/* ── The section ───────────────────────────────────────────────────────── */

export default function HealthBasicsSection({
  profile,
}: HealthBasicsSectionProps) {
  const [activeStub, setActiveStub] =
    useState<HealthBasicsActionId | null>(null);
  const stubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStubTap = useCallback(
    (action: HealthBasicsActionId) => {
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

  const allergiesCopy = HEALTH_BASICS_COPY.fields.allergies;
  const conditionsCopy = HEALTH_BASICS_COPY.fields.conditions;
  const medicationsCopy = HEALTH_BASICS_COPY.fields.medications;
  const providerCopy = HEALTH_BASICS_COPY.fields.primaryProvider;
  const insuranceCopy = HEALTH_BASICS_COPY.fields.insurance;
  const defensiveValue = HEALTH_BASICS_COPY.defensiveEmpty.value;

  const insuranceAriaLabel = interpolate(insuranceCopy.ariaTemplate, {
    firstName: profile.firstName,
  });
  const stubMessage =
    activeStub === "view-insurance-stub"
      ? interpolate(insuranceCopy.stubMessage, {
          firstName: profile.firstName,
        })
      : null;

  return (
    <Card>
      <CardContent className="flex flex-col gap-md p-lg">
        <CollapsibleSection
          title="Clinical highlights"
          triggerLabel="Clinical highlights"
          hint="Allergies, conditions, and medications"
          tone="subtle"
          defaultOpen
        >
          <dl className="m-0 flex flex-col">
            <ListFieldRow
              label={allergiesCopy.label}
              values={profile.allergies}
              microLineLiveZero={allergiesCopy.microLineLiveZero}
              microLineAbsent={allergiesCopy.microLineAbsent}
              placeholderValue={defensiveValue}
              ariaLabelLive={interpolate(allergiesCopy.ariaTemplateLive, {
                value: (profile.allergies ?? []).join(", "),
              })}
              ariaLabelLiveZero={interpolate(
                allergiesCopy.ariaTemplateLiveZero,
                { firstName: profile.firstName },
              )}
              ariaLabelAbsent={interpolate(allergiesCopy.ariaTemplateAbsent, {
                firstName: profile.firstName,
              })}
            />
            <ListFieldRow
              label={conditionsCopy.label}
              values={profile.conditions}
              microLineLiveZero={conditionsCopy.microLineLiveZero}
              microLineAbsent={conditionsCopy.microLineAbsent}
              placeholderValue={defensiveValue}
              ariaLabelLive={interpolate(conditionsCopy.ariaTemplateLive, {
                value: (profile.conditions ?? []).join(", "),
              })}
              ariaLabelLiveZero={interpolate(
                conditionsCopy.ariaTemplateLiveZero,
                { firstName: profile.firstName },
              )}
              ariaLabelAbsent={interpolate(conditionsCopy.ariaTemplateAbsent, {
                firstName: profile.firstName,
              })}
            />
            <ListFieldRow
              label={medicationsCopy.label}
              values={profile.medications}
              microLineLiveZero={medicationsCopy.microLineLiveZero}
              microLineAbsent={medicationsCopy.microLineAbsent}
              placeholderValue={defensiveValue}
              ariaLabelLive={interpolate(medicationsCopy.ariaTemplateLive, {
                value: (profile.medications ?? []).join(", "),
              })}
              ariaLabelLiveZero={interpolate(
                medicationsCopy.ariaTemplateLiveZero,
                { firstName: profile.firstName },
              )}
              ariaLabelAbsent={interpolate(
                medicationsCopy.ariaTemplateAbsent,
                { firstName: profile.firstName },
              )}
            />
          </dl>
        </CollapsibleSection>

        <CollapsibleSection
          title="Care team & coverage"
          triggerLabel="Care team & coverage"
          hint="Primary provider and insurance"
          tone="subtle"
        >
          <dl className="m-0 flex flex-col">
            <ProviderFieldRow
              label={providerCopy.label}
              provider={profile.primaryProvider}
              facetPhoneLabel={providerCopy.facetPhone}
              facetEmailLabel={providerCopy.facetEmail}
              microLineAbsent={providerCopy.microLineAbsent}
              placeholderValue={defensiveValue}
              ariaLabelLive={interpolate(providerCopy.ariaTemplateLive, {
                value: profile.primaryProvider?.name ?? defensiveValue,
              })}
              ariaLabelAbsent={interpolate(providerCopy.ariaTemplateAbsent, {
                firstName: profile.firstName,
              })}
            />
            <InsuranceFieldRow
              label={insuranceCopy.label}
              value={insuranceCopy.placeholderValue}
              microLine={insuranceCopy.microLine}
              badge={insuranceCopy.badge}
              ariaLabel={insuranceAriaLabel}
              onTap={() => handleStubTap("view-insurance-stub")}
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
