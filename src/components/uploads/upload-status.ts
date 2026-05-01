import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Eye,
  Loader2,
  UploadCloud,
  type LucideIcon,
} from "lucide-react";

import type { UploadStatus } from "./uploads-copy";

export type UploadLifecycleStatus =
  | "idle"
  | "uploading"
  | "processing"
  | "complete"
  | "failed"
  | "needs-review";

export interface UploadLifecycleStatusConfig {
  label: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  badgeClassName: string;
  iconClassName: string;
  progressClassName: string;
  defaultProgress: number;
  isTerminal: boolean;
  isActionable: boolean;
  ariaLive: "off" | "polite" | "assertive";
}

export const UPLOAD_LIFECYCLE_STATUS_CONFIG: Record<
  UploadLifecycleStatus,
  UploadLifecycleStatusConfig
> = {
  idle: {
    label: "Ready to upload",
    shortLabel: "Ready",
    description: "Waiting for files to be added.",
    icon: Clock3,
    badgeClassName: "border-border/60 bg-background text-foreground-secondary",
    iconClassName: "bg-border/20 text-muted-foreground",
    progressClassName: "bg-border",
    defaultProgress: 0,
    isTerminal: false,
    isActionable: false,
    ariaLive: "off",
  },
  uploading: {
    label: "Uploading",
    shortLabel: "Uploading",
    description: "File transfer is in progress.",
    icon: UploadCloud,
    badgeClassName: "border-[#185fa5]/20 bg-[#e6f1fb] text-[#185fa5]",
    iconClassName: "bg-[#e6f1fb] text-[#185fa5]",
    progressClassName: "bg-primary",
    defaultProgress: 12,
    isTerminal: false,
    isActionable: false,
    ariaLive: "polite",
  },
  processing: {
    label: "Processing",
    shortLabel: "Processing",
    description: "The vault is scanning and preparing this file.",
    icon: Loader2,
    badgeClassName: "border-primary/20 bg-primary/10 text-primary",
    iconClassName: "bg-primary/10 text-primary",
    progressClassName: "bg-accent",
    defaultProgress: 88,
    isTerminal: false,
    isActionable: false,
    ariaLive: "polite",
  },
  complete: {
    label: "Upload complete",
    shortLabel: "Done",
    description: "The file is safely in the vault.",
    icon: CheckCircle2,
    badgeClassName: "border-[#0f6e56]/20 bg-[#e1f5ee] text-[#0f6e56]",
    iconClassName: "bg-[#e1f5ee] text-[#0f6e56]",
    progressClassName: "bg-[#0f6e56]",
    defaultProgress: 100,
    isTerminal: true,
    isActionable: false,
    ariaLive: "polite",
  },
  failed: {
    label: "Upload failed",
    shortLabel: "Failed",
    description: "The file did not upload. Try again or remove it.",
    icon: AlertCircle,
    badgeClassName: "border-[#ba1a1a]/20 bg-[#fbe1e1] text-[#ba1a1a]",
    iconClassName: "bg-[#fbe1e1] text-[#ba1a1a]",
    progressClassName: "bg-[#ba1a1a]",
    defaultProgress: 100,
    isTerminal: true,
    isActionable: true,
    ariaLive: "assertive",
  },
  "needs-review": {
    label: "Needs review",
    shortLabel: "Review",
    description: "The file was uploaded but needs a quick review.",
    icon: Eye,
    badgeClassName: "border-[#854f0b]/20 bg-[#faeeda] text-[#854f0b]",
    iconClassName: "bg-[#faeeda] text-[#854f0b]",
    progressClassName: "bg-[#ba7517]",
    defaultProgress: 100,
    isTerminal: true,
    isActionable: true,
    ariaLive: "polite",
  },
};

export type UploadQueueStatus = "uploading" | "done" | "error";

export function toUploadLifecycleStatus(
  status: UploadLifecycleStatus | UploadQueueStatus | UploadStatus,
): UploadLifecycleStatus {
  switch (status) {
    case "done":
      return "complete";
    case "error":
      return "failed";
    case "review":
      return "needs-review";
    default:
      return status;
  }
}

export function getUploadLifecycleStatusConfig(
  status: UploadLifecycleStatus | UploadQueueStatus | UploadStatus,
): UploadLifecycleStatusConfig {
  return UPLOAD_LIFECYCLE_STATUS_CONFIG[toUploadLifecycleStatus(status)];
}

export function getUploadProgressValue({
  status,
  progress,
}: {
  status: UploadLifecycleStatus | UploadQueueStatus | UploadStatus;
  progress?: number | null;
}): number {
  const config = getUploadLifecycleStatusConfig(status);
  if (typeof progress !== "number") return config.defaultProgress;
  if (!Number.isFinite(progress)) return config.defaultProgress;
  return Math.min(100, Math.max(0, Math.round(progress)));
}
