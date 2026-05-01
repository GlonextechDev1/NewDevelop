import {
  FlaskConical,
  HeartPulse,
  Pill,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type TimelineEventKind =
  | "consultation"
  | "diagnosis"
  | "lab-result"
  | "prescription"
  | "procedure"
  | "admission"
  | "referral"
  | "milestone";

export interface TimelineProfileOption {
  id: string;
  label: string;
  active: boolean;
}

export type TimelineChipTone = "primary" | "success" | "warning" | "trust";

export interface TimelineEventAction {
  label: string;
  href: string;
}

export interface TimelineEventChip {
  label: string;
  /** Color of the leading dot. Defaults to "success". */
  tone?: TimelineChipTone;
}

export interface TimelineEvent {
  id: string;
  kind: TimelineEventKind;
  title: string;
  source: string;
  dateLabel: string;
  /** Short uppercase classifier shown as a Badge (e.g. "Visit", "Lab", "Med"). */
  tag: string;
  icon: LucideIcon;
  /** Optional descriptive paragraph. Some rows (e.g. prescriptions) may omit this. */
  summary?: string;
  /** Optional inline action ("View Report →") shown at the end of the description row. */
  action?: TimelineEventAction;
  /** Optional pill-shaped chip with a leading colored dot (e.g. medication name). */
  chip?: TimelineEventChip;
  /** Tailwind tokens for the icon container (background + foreground). */
  toneClassName: string;
}

export interface TimelineFilterOption {
  id: string;
  label: string;
  count: number;
  active: boolean;
  muted?: boolean;
}

export interface TimelineInsightBar {
  id: string;
  label: string;
  value: number;
  className: string;
}

export interface TimelineVisualSummaryIcon {
  id: string;
  icon: LucideIcon;
}

export interface TimelinePageData {
  profiles: TimelineProfileOption[];
  timeframe: string[];
  eraLabel: string;
  events: TimelineEvent[];
  filters: TimelineFilterOption[];
  insightBars: TimelineInsightBar[];
  visualSummaryIcons: TimelineVisualSummaryIcon[];
}

const timelinePageSeedData: TimelinePageData = {
  profiles: [
    { id: "self", label: "Self", active: true },
    { id: "dependent-1", label: "Dependent 1", active: false },
  ],
  timeframe: ["Jan 2024", "Present"],
  eraLabel: "Adult Life — 2024",
  events: [
    {
      id: "cardiology",
      kind: "consultation",
      title: "Cardiology Consultation",
      source: "St. Jude Medical Center",
      dateLabel: "Oct 12, 2024",
      tag: "Visit",
      icon: Stethoscope,
      summary:
        "Annual cardiac stress test and echocardiogram completed. All functional parameters remain within optimal elite thresholds. Next checkup recommended in 12 months.",
      toneClassName: "text-primary",
    },
    {
      id: "metabolic-panel",
      kind: "lab-result",
      title: "Comprehensive Metabolic Panel",
      source: "NEXUS Central Labs",
      dateLabel: "Sep 28, 2024",
      tag: "Lab",
      icon: FlaskConical,
      summary: "42 biomarkers analyzed. Cholesterol ratios improved by 14%.",
      action: { label: "View Report", href: "#" },
      toneClassName: "text-primary",
    },
    {
      id: "prescription",
      kind: "prescription",
      title: "Prescription Renewal",
      source: "Dr. A. Vance",
      dateLabel: "Sep 15, 2024",
      tag: "Med",
      icon: Pill,
      chip: { label: "Atorvastatin 20mg", tone: "success" },
      toneClassName: "text-primary",
    },
  ],
  filters: [
    {
      id: "clinical-visits",
      label: "Clinical Visits",
      count: 12,
      active: true,
    },
    { id: "lab-results", label: "Lab Results", count: 8, active: false },
    { id: "medications", label: "Medications", count: 3, active: false },
    {
      id: "procedures",
      label: "Procedures",
      count: 0,
      active: false,
      muted: true,
    },
  ],
  insightBars: [
    { id: "visits", label: "Visits", value: 72, className: "bg-primary" },
    { id: "labs", label: "Labs", value: 54, className: "bg-secondary" },
    { id: "meds", label: "Meds", value: 34, className: "bg-trust" },
  ],
  visualSummaryIcons: [
    { id: "cardiac", icon: HeartPulse },
    { id: "trend", icon: TrendingUp },
    { id: "lab", icon: FlaskConical },
  ],
};

/**
 * Mock timeline data source for PD-1132. Replace this boundary with a real
 * API call when timeline records are backed by persisted medical events.
 */
export function getTimelinePageData(): TimelinePageData {
  return timelinePageSeedData;
}
