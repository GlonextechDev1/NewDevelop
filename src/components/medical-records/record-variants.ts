import {
  Bot,
  CheckCircle2,
  FileQuestion,
  Inbox,
  Loader2,
  Send,
  Share2,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

export type MedicalRecordCardVariant =
  | "uploaded-ready"
  | "processing"
  | "needs-categorization"
  | "ai-separated"
  | "partially-reviewed"
  | "provider-submitted"
  | "shared-externally"
  | "incoming-unsorted";

export interface MedicalRecordCardVariantConfig {
  label: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  badgeClassName: string;
  iconClassName: string;
  cardClassName: string;
  accentClassName: string;
}

export const MEDICAL_RECORD_CARD_VARIANT_CONFIG: Record<
  MedicalRecordCardVariant,
  MedicalRecordCardVariantConfig
> = {
  "uploaded-ready": {
    label: "Uploaded and ready",
    shortLabel: "Ready",
    description: "The record is uploaded and ready to use.",
    icon: CheckCircle2,
    badgeClassName: "border-[#0f6e56]/20 bg-[#e1f5ee] text-[#0f6e56]",
    iconClassName: "bg-[#e1f5ee] text-[#0f6e56]",
    cardClassName: "border-[#0f6e56]/20",
    accentClassName: "bg-[#0f6e56]",
  },
  processing: {
    label: "Processing",
    shortLabel: "Processing",
    description: "The vault is scanning and preparing this record.",
    icon: Loader2,
    badgeClassName: "border-primary/20 bg-primary/10 text-primary",
    iconClassName: "bg-primary/10 text-primary",
    cardClassName: "border-primary/20",
    accentClassName: "bg-primary",
  },
  "needs-categorization": {
    label: "Needs categorization",
    shortLabel: "Categorize",
    description: "Choose the medical category before filing this record.",
    icon: FileQuestion,
    badgeClassName: "border-[#854f0b]/20 bg-[#faeeda] text-[#854f0b]",
    iconClassName: "bg-[#faeeda] text-[#854f0b]",
    cardClassName: "border-[#854f0b]/25",
    accentClassName: "bg-[#ba7517]",
  },
  "ai-separated": {
    label: "AI separated",
    shortLabel: "AI split",
    description: "AI separated this upload into individual records.",
    icon: Bot,
    badgeClassName: "border-secondary/20 bg-secondary/10 text-secondary",
    iconClassName: "bg-secondary/10 text-secondary",
    cardClassName: "border-secondary/20",
    accentClassName: "bg-secondary",
  },
  "partially-reviewed": {
    label: "Partially reviewed",
    shortLabel: "Partial",
    description:
      "Some record details have been reviewed, but more checks remain.",
    icon: UserCheck,
    badgeClassName: "border-warning/25 bg-warning/10 text-warning",
    iconClassName: "bg-warning/10 text-warning",
    cardClassName: "border-warning/25",
    accentClassName: "bg-warning",
  },
  "provider-submitted": {
    label: "Provider submitted",
    shortLabel: "Provider",
    description: "This record was submitted through a provider source.",
    icon: Send,
    badgeClassName: "border-trust/20 bg-trust/10 text-trust",
    iconClassName: "bg-trust/10 text-trust",
    cardClassName: "border-trust/20",
    accentClassName: "bg-trust",
  },
  "shared-externally": {
    label: "Shared externally",
    shortLabel: "Shared",
    description: "This record has been shared outside the private vault.",
    icon: Share2,
    badgeClassName: "border-[#185fa5]/20 bg-[#e6f1fb] text-[#185fa5]",
    iconClassName: "bg-[#e6f1fb] text-[#185fa5]",
    cardClassName: "border-[#185fa5]/20",
    accentClassName: "bg-[#185fa5]",
  },
  "incoming-unsorted": {
    label: "Incoming unsorted",
    shortLabel: "Unsorted",
    description: "This incoming record still needs sorting and review.",
    icon: Inbox,
    badgeClassName: "border-border/60 bg-background text-foreground-secondary",
    iconClassName: "bg-border/20 text-muted-foreground",
    cardClassName: "border-border/70",
    accentClassName: "bg-muted-foreground",
  },
};

export function getMedicalRecordCardVariantConfig(
  variant: MedicalRecordCardVariant,
): MedicalRecordCardVariantConfig {
  return MEDICAL_RECORD_CARD_VARIANT_CONFIG[variant];
}
