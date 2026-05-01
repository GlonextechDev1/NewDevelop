/**
 * Medical Records Section (PD-902)
 *
 * The third section in the profile-detail content stack — the
 * clinical-documents surface. Lives inside `<ProfileDetailShell>`'s
 * `sections` slot at registry priority 20 (`medical-records`),
 * between Health basics (15) and Health timeline (30).
 *
 * Spec: docs/usability/pd-902-tab-shell-panels-copy.md
 *       (§1.1 + §2.1 — Medical records copy block;
 *        §3 — Regime C at section scale, re-ratified;
 *        §4.1 + §4.2 — shared + per-panel bans;
 *        §5 — zero interactive affordances;
 *        §6 — no telemetry at v1;
 *        §7 — 17-point acceptance gate)
 *
 * Composition (PD-902 §1.3 — identical to PD-890 §1.3):
 *   <Card>
 *     <CardContent>
 *       <div flex>                   — horizontal flow row
 *         <p>{intro}</p>
 *         <span>{Placeholder}</span>
 *       </div>
 *       <ul>
 *         <li>{facet 1}</li>         — Clinical documents, lab...
 *         <li>{facet 2}</li>         — Sorted by date, filterable...
 *         <li>{facet 3}</li>         — Attachments linked to the...
 *         <li>{facet 4}</li>         — Visible to anyone granted...
 *       </ul>
 *     </CardContent>
 *   </Card>
 *
 * Why a server component (divergence from `PersonalInformationSection`
 * and `HealthBasicsSection`; matches `ProfileNotesSection`):
 *   - Zero interactive surfaces: no state, no effects, no handlers,
 *     no `role="status"` live region. PD-902 §5.1 rules out
 *     Add-a-record / Upload-document / CTAs.
 *   - Matches the PD-890 declarative-stub lineage.
 *
 * Regime (PD-902 §3.1):
 *   - Regime C at section scale — every fixture renders identically.
 *     No Live / Live-zero / Absent branching.
 *   - PD-902 extends Regime C from 1 section (Profile Notes) to 4
 *     sections (Medical records + Health timeline + Profile notes +
 *     Shared access).
 *
 * Telemetry (PD-902 §6 — explicit non-stance):
 *   - None at v1. No interactive surfaces → no panel-body events.
 *   - The nav-click id `view-section-medical-records` already shipped
 *     under PD-899 in `SECTION_NAV_ACTION_IDS`; it fires when the
 *     user clicks the corresponding nav item, not on panel render.
 *
 * Editing (PD-902 §5.3):
 *   - Read-only at v1. No Add-a-record affordance.
 *
 * SectionStub retirement (PD-902 Appendix C):
 *   - Before PD-902, the `medical-records` registry entry routed
 *     through `SectionStub` (PD-865 v1-seed). After this file lands
 *     and `section-registry.ts` swaps the `Component:` field, this
 *     component is the production render path.
 */

import { Card, CardContent } from "@/components/ui/Card";
import type { DetailProfile } from "@/lib/profile-detail/types";

import { MEDICAL_RECORDS_COPY } from "./medical-records-copy";

interface MedicalRecordsSectionProps {
  profile: DetailProfile;
}

const INTRO_CLASS = "text-sm leading-relaxed text-foreground-secondary";
const BADGE_CLASS =
  "shrink-0 rounded-sm bg-border/60 px-xs py-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground";
const LIST_CLASS = "mt-sm flex flex-col gap-tight";
const ITEM_CLASS = "text-xs leading-relaxed text-foreground-secondary";

export default function MedicalRecordsSection(
  _props: MedicalRecordsSectionProps,
) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-sm">
        <div className="flex items-start justify-between gap-sm">
          <p className={INTRO_CLASS}>{MEDICAL_RECORDS_COPY.intro}</p>
          <span className={BADGE_CLASS}>{MEDICAL_RECORDS_COPY.badge}</span>
        </div>
        <ul className={LIST_CLASS}>
          {MEDICAL_RECORDS_COPY.facets.map((facet) => (
            <li key={facet} className={ITEM_CLASS}>
              {facet}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
