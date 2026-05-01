/**
 * Profile Detail — Section Registry (PD-865)
 *
 * Each information section that renders inside `<ProfileDetailShell>`'s
 * `sections` slot is a single entry in this registry. The shell is
 * deliberately registry-agnostic; the page reads this list, sorts it by
 * `priority`, and passes the rendered output into the shell. Adding a
 * section in PART 2 (PD-904) is one new entry — no shell edits.
 *
 * Block C (PD-893, navigation tabs) reads the same registry so the tab
 * nav and the section stack cannot disagree at runtime.
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 *       (ADR-3 — Section-registry pattern; §5 — v1 seed)
 */
import {
  Activity,
  FileText,
  Heart,
  type LucideIcon,
  StickyNote,
  User,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";

import HealthBasicsSection from "@/components/profile-detail/HealthBasicsSection";
import HealthTimelineSection from "@/components/profile-detail/HealthTimelineSection";
import MedicalRecordsSection from "@/components/profile-detail/MedicalRecordsSection";
import PersonalInformationSection from "@/components/profile-detail/PersonalInformationSection";
import type { ProfileIllustrationKey } from "@/components/profile-detail/ProfileIllustration";
import ProfileNotesSection from "@/components/profile-detail/ProfileNotesSection";
import SharedAccessSection from "@/components/profile-detail/SharedAccessSection";
import type { DetailProfile } from "@/lib/profile-detail/types";

/* ── Types ───────────────────────────────────────────────────────────────── */

export interface ProfileSectionProps {
  profile: DetailProfile;
}

export interface ProfileSection {
  /**
   * Stable URL-safe id; used as the section's DOM id (`section-${id}`),
   * the registry key, and the future tab-nav hash / query-param value
   * once Block C (PD-893) ships.
   */
  id: string;

  /** Sentence-case label rendered as `<h2>` and as the future tab label. */
  label: string;

  /** Icon used by Block C tab nav (PD-893). Not rendered by `SectionStub` in v1. */
  icon: LucideIcon;

  /**
   * Render order in both the `sections` slot and the future `nav` slot.
   * Lower = earlier. Spaced by 10 so PART 2 can insert without renumbering.
   */
  priority: number;

  /** Optional one-line description. Rendered as section subtitle in v1. */
  description?: string;

  /** Optional decorative illustration key. Rendered next to the heading. */
  illustration?: ProfileIllustrationKey;

  /**
   * The component that renders the section body, given the resolved profile.
   *
   * History:
   *   - PD-865 v1-seed: every entry routed through `SectionStub`.
   *   - PD-880 / PD-885 / PD-889 replaced `personal-information`,
   *     `health-basics`, and `profile-notes` with bespoke components.
   *   - PD-902 replaced the remaining three (`medical-records`,
   *     `health-timeline`, `shared-access`) with bespoke Regime-C
   *     shell panels. After PD-902, no registry entry routes
   *     through `SectionStub`; the module stays for rollback safety
   *     (PD-902 Appendix C).
   */
  Component: ComponentType<ProfileSectionProps>;
}

/* ── v1 seed ─────────────────────────────────────────────────────────────── */

export const PROFILE_SECTIONS: ProfileSection[] = [
  {
    id: "personal-information",
    label: "Personal information",
    icon: User,
    priority: 10,
    description: "Legal name, relationship, demographics, and identifiers.",
    illustration: "personal-information",
    Component: PersonalInformationSection,
  },
  {
    id: "health-basics",
    label: "Health basics",
    icon: Heart,
    priority: 15,
    description: "Allergies, conditions, medications, and your primary care team.",
    illustration: "health-basics",
    Component: HealthBasicsSection,
  },
  {
    id: "medical-records",
    label: "Medical records",
    icon: FileText,
    priority: 20,
    description: "Clinical documents you have uploaded and organized by date.",
    illustration: "medical-records",
    Component: MedicalRecordsSection,
  },
  {
    id: "health-timeline",
    label: "Health timeline",
    icon: Activity,
    priority: 30,
    description: "A chronological record of events, visits, and milestones.",
    illustration: "health-timeline",
    Component: HealthTimelineSection,
  },
  {
    id: "profile-notes",
    label: "Profile notes",
    icon: StickyNote,
    priority: 35,
    description: "Notes and context your care circle should know between visits.",
    illustration: "profile-notes",
    Component: ProfileNotesSection,
  },
  {
    id: "shared-access",
    label: "Shared access",
    icon: Users,
    priority: 40,
    description: "Caregivers, family, and providers who can view this profile.",
    illustration: "shared-access",
    Component: SharedAccessSection,
  },
];

/* ── Selectors ───────────────────────────────────────────────────────────── */

/**
 * Returns the registry sorted by `priority` ascending. Equal priorities
 * preserve registry-source order (stable sort, per ECMAScript spec).
 */
export function getOrderedProfileSections(): ProfileSection[] {
  return [...PROFILE_SECTIONS].sort((a, b) => a.priority - b.priority);
}

/**
 * Lookup by id. Returns `undefined` if no section matches — Block C
 * (PD-893) will use this when resolving the active tab from a URL hash.
 */
export function getProfileSectionById(
  id: string,
): ProfileSection | undefined {
  return PROFILE_SECTIONS.find((s) => s.id === id);
}
