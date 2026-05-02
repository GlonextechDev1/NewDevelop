import {
  Bot,
  Building2,
  CheckCircle2,
  FileText,
  Inbox,
  type LucideIcon,
} from "lucide-react";
import type { BadgeProps } from "@/components/ui/Badge";

export type IncomingVaultItemKind =
  | "provider-file"
  | "unreviewed-document"
  | "ai-scan-pack"
  | "confirmation-needed";

export type IncomingVaultItemStatus =
  | "new"
  | "needs-review"
  | "ai-separated"
  | "awaiting-confirmation";

export interface IncomingVaultWorkflowArea {
  id: IncomingVaultItemKind;
  title: string;
  description: string;
  icon: LucideIcon;
  uploadTemplate: string;
}

export interface IncomingVaultItem {
  id: string;
  kind: IncomingVaultItemKind;
  status: IncomingVaultItemStatus;
  title: string;
  source: string;
  receivedLabel: string;
  ownerLabel: string;
  documentCount: number;
  summary: string;
}

export interface IncomingVaultStatusMeta {
  label: string;
  description: string;
  badgeVariant: NonNullable<BadgeProps["variant"]>;
}

export interface IncomingVaultPageData {
  workflowAreas: IncomingVaultWorkflowArea[];
  items: IncomingVaultItem[];
}

export const INCOMING_VAULT_STATUS_META: Record<
  IncomingVaultItemStatus,
  IncomingVaultStatusMeta
> = {
  new: {
    label: "New",
    description: "New incoming item that has not been reviewed yet",
    badgeVariant: "info",
  },
  "needs-review": {
    label: "Needs Review",
    description: "Item needs category, owner, or record matching review",
    badgeVariant: "warning",
  },
  "ai-separated": {
    label: "AI Separated",
    description: "AI has separated a scan pack and needs confirmation",
    badgeVariant: "trust",
  },
  "awaiting-confirmation": {
    label: "Awaiting Confirmation",
    description: "Item needs user confirmation before filing",
    badgeVariant: "staging",
  },
};

export const INCOMING_VAULT_WORKFLOW_AREAS: IncomingVaultWorkflowArea[] = [
  {
    id: "provider-file",
    title: "Inbound Provider Files",
    description:
      "Review records delivered by clinics, labs, hospitals, and connected provider channels before filing them into the vault.",
    icon: Building2,
    uploadTemplate: "provider-file",
  },
  {
    id: "unreviewed-document",
    title: "Unreviewed Documents",
    description:
      "Triage uploaded documents that still need owner confirmation, category assignment, or record matching.",
    icon: Inbox,
    uploadTemplate: "unreviewed-document",
  },
  {
    id: "ai-scan-pack",
    title: "AI-Separated Scan Packs",
    description:
      "Confirm multi-page scan packs after AI separates them into visits, labs, prescriptions, and supporting files.",
    icon: Bot,
    uploadTemplate: "ai-scan-pack",
  },
  {
    id: "confirmation-needed",
    title: "Awaiting User Confirmation",
    description:
      "Resolve items that need a final human decision before they can become trusted health history.",
    icon: CheckCircle2,
    uploadTemplate: "confirmation-needed",
  },
];

const incomingVaultSeedItems: IncomingVaultItem[] = [
  {
    id: "cardiology-provider-file",
    kind: "provider-file",
    status: "new",
    title: "Cardiology visit packet",
    source: "St. Jude Medical Center",
    receivedLabel: "Received today",
    ownerLabel: "Self",
    documentCount: 3,
    summary:
      "Provider-submitted visit note, echocardiogram summary, and discharge instructions awaiting vault routing.",
  },
  {
    id: "manual-lab-upload",
    kind: "unreviewed-document",
    status: "needs-review",
    title: "External lab PDF",
    source: "Manual upload",
    receivedLabel: "Received yesterday",
    ownerLabel: "Dependent 1",
    documentCount: 1,
    summary:
      "Uploaded lab report needs category confirmation and profile matching before it becomes a timeline event.",
  },
  {
    id: "family-scan-pack",
    kind: "ai-scan-pack",
    status: "ai-separated",
    title: "Family scan pack",
    source: "Mobile scanner",
    receivedLabel: "Received Apr 18",
    ownerLabel: "Multiple profiles",
    documentCount: 8,
    summary:
      "AI separated a multi-page scan into possible prescriptions, visit notes, and insurance documents.",
  },
  {
    id: "insurance-confirmation",
    kind: "confirmation-needed",
    status: "awaiting-confirmation",
    title: "Insurance claim attachment",
    source: "Guardian Health Plan",
    receivedLabel: "Received Apr 16",
    ownerLabel: "Self",
    documentCount: 2,
    summary:
      "Claim documents need confirmation before linking to the cardiology consultation record.",
  },
];

export function getIncomingVaultPageData(): IncomingVaultPageData {
  return {
    workflowAreas: INCOMING_VAULT_WORKFLOW_AREAS,
    items: incomingVaultSeedItems,
  };
}

export function getIncomingVaultItemKindIcon(
  kind: IncomingVaultItemKind,
): LucideIcon {
  return (
    INCOMING_VAULT_WORKFLOW_AREAS.find((area) => area.id === kind)?.icon ??
    FileText
  );
}
