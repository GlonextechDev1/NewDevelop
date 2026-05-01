/**
 * Profile Notes Section (PD-890 / PD-3837)
 *
 * The sixth section in the profile-detail content stack — the "quick
 * medical memory" surface. Lives inside `<ProfileDetailShell>`'s
 * `sections` slot at registry priority 35 (`profile-notes`), between
 * Health timeline (30) and Shared access (40).
 *
 * Spec: docs/usability/pd-890-profile-notes-section-copy.md
 *       (§1 surface placement — priority 35 between timeline and
 *        shared-access; §2 section contents — intro + four-facet
 *        preview + Placeholder badge; §3 empty-state regime — Regime C
 *        extended from row-scale (PD-887 Insurance) to section-scale;
 *        §4 tone gates + section-scoped banned additions; §5
 *        interaction surface — zero interactive affordances at v1;
 *        §6 telemetry — explicit non-stance (no events at v1); §7
 *        17-point acceptance gate)
 *
 * Composition (PD-890 §1.3):
 *   <Card>
 *     <CardContent>
 *       <div flex>                  — horizontal flow row
 *         <p>{intro}</p>
 *         <span>{Placeholder}</span>  ← small uppercase badge
 *       </div>
 *       <ul>
 *         <li>{facet 1}</li>        — Family notes, reminders...
 *         <li>{facet 2}</li>        — Caregiver observations...
 *         <li>{facet 3}</li>        — Details that don't fit...
 *         <li>{facet 4}</li>        — Context between appointments
 *       </ul>
 *     </CardContent>
 *   </Card>
 *
 * Why a server component (divergence from `PersonalInformationSection`
 * and `HealthBasicsSection`, both of which are `"use client"`):
 *   - The section has **zero interactive surfaces**: no state, no
 *     effects, no handlers, no timers, no `role="status"` live region.
 *     PD-890 §5.1 rules out tap-to-reveal, CTAs, and "Notify me when
 *     available" buttons. Without client-side mechanics, the client
 *     directive would be noise.
 *   - Matches the declarative-stub lineage (PD-806 / PD-829 / PD-835 /
 *     PD-841 / PD-846) which renders descriptive prose without
 *     client-side state.
 *
 * Regime (PD-890 §3.3):
 *   - Regime C at **section scale** — the whole section is a
 *     placeholder; there is no live / live-zero / absent branching.
 *     First occurrence of section-scale Regime C in the profile-detail
 *     stack (PD-887 introduced it at row scale for the Insurance row).
 *   - Every fixture renders identically (PD-890 Appendix C).
 *
 * Telemetry (PD-890 §6.1 — deliberate non-stance):
 *   - None at v1. No interactive surfaces → no events to emit. If a
 *     future ticket promotes Profile Notes to a live section, a
 *     `PROFILE_NOTES_ACTION_IDS` sibling enum lands in one tsc-visible
 *     diff per the Shape B precedent (PD-876 §6.3 / PD-878 ADR-6 /
 *     PD-887 §6.1).
 *
 * Editing (PD-890 §5.1):
 *   - Section is **read-only at v1**. No Add-a-note affordance, no
 *     editor, no form controls. The backing data model is a future
 *     ticket's concern.
 */

import { Card, CardContent } from "@/components/ui/Card";
import type { DetailProfile } from "@/lib/profile-detail/types";

import { PROFILE_NOTES_COPY } from "./profile-notes-copy";

interface ProfileNotesSectionProps {
  profile: DetailProfile;
}

const INTRO_CLASS = "text-sm leading-relaxed text-foreground-secondary";
const BADGE_CLASS =
  "shrink-0 rounded-sm bg-border/60 px-xs py-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground";
const LIST_CLASS = "mt-sm flex flex-col gap-tight";
const ITEM_CLASS = "text-xs leading-relaxed text-foreground-secondary";

export default function ProfileNotesSection(
  _props: ProfileNotesSectionProps,
) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-sm">
        <div className="flex items-start justify-between gap-sm">
          <p className={INTRO_CLASS}>{PROFILE_NOTES_COPY.intro}</p>
          <span className={BADGE_CLASS}>{PROFILE_NOTES_COPY.badge}</span>
        </div>
        <ul className={LIST_CLASS}>
          {PROFILE_NOTES_COPY.facets.map((facet) => (
            <li key={facet} className={ITEM_CLASS}>
              {facet}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
