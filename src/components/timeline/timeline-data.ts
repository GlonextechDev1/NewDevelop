import {
  BadgePlus,
  ClipboardPlus,
  FileUp,
  FlaskConical,
  HeartPulse,
  Hospital,
  ShieldCheck,
  Pill,
  Syringe,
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
  | "hospital-stay"
  | "vaccine"
  | "insurance-event"
  | "uploaded-document";

export interface TimelineProfileOption {
  id: string;
  label: string;
  active: boolean;
}

export type TimelineChipTone = "primary" | "success" | "warning" | "trust";

export interface TimelineEventAction {
  id: string;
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
  /** Provider, facility, or source system associated with the event. */
  source: string;
  dateLabel: string;
  /** Optional override for the category label derived from kind. */
  tag?: string;
  /** Optional override for the category icon derived from kind. */
  icon?: LucideIcon;
  /** Optional descriptive paragraph. Some rows (e.g. prescriptions) may omit this. */
  summary?: string;
  /** Legacy single action path; prefer quickActions for new timeline cards. */
  action?: TimelineEventAction;
  /** Optional reusable quick actions shown in the event card footer. */
  quickActions?: TimelineEventAction[];
  /** Optional pill-shaped chip with a leading colored dot (e.g. medication name). */
  chip?: TimelineEventChip;
  /** Optional override for the icon tone derived from kind. */
  toneClassName?: string;
  /** Future owner label for grouped-by-profile cards. */
  profileOwner?: string;
  /** Future linked document count for card metadata/actions. */
  linkedDocumentsCount?: number;
}

export interface TimelineCategoryMeta {
  label: string;
  description: string;
  icon: LucideIcon;
  toneClassName: string;
}

export const TIMELINE_CATEGORY_META: Record<
  TimelineEventKind,
  TimelineCategoryMeta
> = {
  consultation: {
    label: "Consult",
    description: "Clinical consultation event",
    icon: Stethoscope,
    toneClassName: "text-primary",
  },
  diagnosis: {
    label: "Dx",
    description: "Diagnosis event",
    icon: ClipboardPlus,
    toneClassName: "text-warning",
  },
  "lab-result": {
    label: "Lab",
    description: "Laboratory result event",
    icon: FlaskConical,
    toneClassName: "text-secondary",
  },
  prescription: {
    label: "Med",
    description: "Prescription event",
    icon: Pill,
    toneClassName: "text-trust",
  },
  procedure: {
    label: "Procedure",
    description: "Medical procedure event",
    icon: BadgePlus,
    toneClassName: "text-primary",
  },
  "hospital-stay": {
    label: "Hospital Stay",
    description: "Hospital stay event",
    icon: Hospital,
    toneClassName: "text-error",
  },
  vaccine: {
    label: "Vaccine",
    description: "Vaccine event",
    icon: Syringe,
    toneClassName: "text-success",
  },
  "insurance-event": {
    label: "Insurance",
    description: "Insurance event",
    icon: ShieldCheck,
    toneClassName: "text-trust",
  },
  "uploaded-document": {
    label: "Upload",
    description: "Uploaded standalone document event",
    icon: FileUp,
    toneClassName: "text-secondary",
  },
};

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
      summary:
        "Annual cardiac stress test and echocardiogram completed. All functional parameters remain within optimal elite thresholds. Next checkup recommended in 12 months.",
      profileOwner: "Self",
      linkedDocumentsCount: 2,
      quickActions: [
        { id: "view-record", label: "View Record", href: "#" },
        { id: "view-documents", label: "View Documents", href: "#" },
      ],
    },
    {
      id: "metabolic-panel",
      kind: "lab-result",
      title: "Comprehensive Metabolic Panel",
      source: "NEXUS Central Labs",
      dateLabel: "Sep 28, 2024",
      summary: "42 biomarkers analyzed. Cholesterol ratios improved by 14%.",
      profileOwner: "Self",
      linkedDocumentsCount: 1,
      quickActions: [
        { id: "view-report", label: "View Report", href: "#" },
        { id: "share", label: "Share", href: "#" },
      ],
    },
    {
      id: "prescription",
      kind: "prescription",
      title: "Prescription Renewal",
      source: "Dr. A. Vance",
      dateLabel: "Sep 15, 2024",
      chip: { label: "Atorvastatin 20mg", tone: "success" },
      profileOwner: "Self",
      linkedDocumentsCount: 0,
      quickActions: [{ id: "view-record", label: "View Record", href: "#" }],
    },
    {
      id: "procedure",
      kind: "procedure",
      title: "Dermatology Procedure",
      source: "Northbank Outpatient Clinic",
      dateLabel: "Aug 04, 2024",
      summary:
        "Minor excision completed with no complications. Follow-up wound review scheduled.",
      profileOwner: "Self",
      linkedDocumentsCount: 3,
      quickActions: [
        { id: "view-record", label: "View Record", href: "#" },
        { id: "view-documents", label: "View Documents", href: "#" },
      ],
    },
    {
      id: "hospital-stay",
      kind: "hospital-stay",
      title: "Overnight Observation",
      source: "St. Jude Medical Center",
      dateLabel: "Jul 18, 2024",
      summary:
        "Observation stay completed after dehydration episode. Discharged stable with follow-up instructions.",
      profileOwner: "Self",
      linkedDocumentsCount: 4,
      quickActions: [
        { id: "view-discharge", label: "View Discharge", href: "#" },
        { id: "share", label: "Share", href: "#" },
      ],
    },
    {
      id: "vaccine",
      kind: "vaccine",
      title: "Influenza Vaccine",
      source: "NEXUS Partner Pharmacy",
      dateLabel: "Jun 02, 2024",
      summary:
        "Seasonal influenza vaccine administered and immunization record updated.",
      profileOwner: "Self",
      linkedDocumentsCount: 1,
      quickActions: [{ id: "view-record", label: "View Record", href: "#" }],
    },
    {
      id: "insurance-event",
      kind: "insurance-event",
      title: "Claim Approved",
      source: "Guardian Health Plan",
      dateLabel: "May 20, 2024",
      chip: { label: "Approved", tone: "success" },
      summary:
        "Cardiology consultation claim processed and linked to the original visit record.",
      profileOwner: "Self",
      linkedDocumentsCount: 1,
      quickActions: [{ id: "view-claim", label: "View Claim", href: "#" }],
    },
    {
      id: "uploaded-document",
      kind: "uploaded-document",
      title: "Standalone Document Upload",
      source: "Manual Upload",
      dateLabel: "Apr 12, 2024",
      summary:
        "External medical PDF uploaded to the vault and awaiting structured classification.",
      profileOwner: "Self",
      linkedDocumentsCount: 1,
      quickActions: [
        { id: "open-document", label: "Open Document", href: "#" },
        { id: "classify", label: "Classify", href: "#" },
      ],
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
