/**
 * Health Timeline Section (PD-902)
 *
 * The fourth section in the profile-detail content stack — the
 * chronological clinical-events surface. Lives inside
 * `<ProfileDetailShell>`'s `sections` slot at registry priority 30
 * (`health-timeline`), between Medical records (20) and Profile
 * notes (35).
 *
 * Spec: docs/usability/pd-902-tab-shell-panels-copy.md
 *       (§1.1 + §2.2 — Health timeline copy block;
 *        §3 — Regime C at section scale, re-ratified;
 *        §4.1 + §4.2 — shared + per-panel bans;
 *        §5 — zero interactive affordances;
 *        §6 — no telemetry at v1;
 *        §7 — 17-point acceptance gate)
 *
 * Composition (PD-902 §1.3 — identical across Regime-C panels):
 *   <Card>
 *     <CardContent>
 *       <div flex>                   — horizontal flow row
 *         <p>{intro}</p>
 *         <span>{Placeholder}</span>
 *       </div>
 *       <ul>
 *         <li>{facet 1}</li>         — Appointments, admissions...
 *         <li>{facet 2}</li>         — Medication changes and...
 *         <li>{facet 3}</li>         — Entries anchored to the...
 *         <li>{facet 4}</li>         — Context a provider would...
 *       </ul>
 *     </CardContent>
 *   </Card>
 *
 * Why a server component:
 *   - Zero interactive surfaces at v1 (PD-902 §5.1).
 *   - Matches the PD-890 declarative-stub lineage.
 *
 * Regime (PD-902 §3.1):
 *   - Regime C at section scale — every fixture renders identically.
 *
 * Telemetry (PD-902 §6 — explicit non-stance):
 *   - None at v1. The nav-click id `view-section-health-timeline`
 *     already shipped under PD-899.
 *
 * Editing (PD-902 §5.3):
 *   - Read-only at v1. No Add-a-timeline-entry affordance.
 *
 * SectionStub retirement (PD-902 Appendix C):
 *   - Pre-PD-902, `health-timeline` routed through `SectionStub`.
 *     Post-PD-902, the registry points here.
 */

import { Card, CardContent } from "@/components/ui/Card";
import type { DetailProfile } from "@/lib/profile-detail/types";

import { HEALTH_TIMELINE_COPY } from "./health-timeline-copy";

interface HealthTimelineSectionProps {
  profile: DetailProfile;
}

const INTRO_CLASS = "text-sm leading-relaxed text-foreground-secondary";
const BADGE_CLASS =
  "shrink-0 rounded-sm bg-border/60 px-xs py-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground";
const LIST_CLASS = "mt-sm flex flex-col gap-tight";
const ITEM_CLASS = "text-xs leading-relaxed text-foreground-secondary";

export default function HealthTimelineSection(
  _props: HealthTimelineSectionProps,
) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-sm">
        <div className="flex items-start justify-between gap-sm">
          <p className={INTRO_CLASS}>{HEALTH_TIMELINE_COPY.intro}</p>
          <span className={BADGE_CLASS}>{HEALTH_TIMELINE_COPY.badge}</span>
        </div>
        <ul className={LIST_CLASS}>
          {HEALTH_TIMELINE_COPY.facets.map((facet) => (
            <li key={facet} className={ITEM_CLASS}>
              {facet}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
