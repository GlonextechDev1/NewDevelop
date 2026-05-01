import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { UploadCategory } from "@/components/uploads/uploads-copy";
import type { UploadLifecycleStatus } from "@/components/uploads/upload-status";

import type { MedicalRecordCardVariant } from "./record-variants";

export type MedicalRecordCardDensity = "comfortable" | "compact";
export type MedicalRecordCardView = "card" | "row";

export interface MedicalRecordOwner {
  id?: string;
  name: string;
  relationship?: string;
  avatarUrl?: string;
}

export interface MedicalRecordSource {
  provider?: string;
  facility?: string;
  label?: string;
}

export interface MedicalRecordThumbnail {
  kind: "icon" | "image";
  icon?: LucideIcon;
  imageUrl?: string;
  alt?: string;
}

export interface MedicalRecordAction {
  id: string;
  label: string;
  ariaLabel?: string;
  icon?: LucideIcon;
  disabled?: boolean;
  loading?: boolean;
  onSelect?: (record: MedicalRecordCardRecord) => void;
}

export interface MedicalRecordCardRecord {
  id: string;
  title: string;
  category: UploadCategory;
  owner: MedicalRecordOwner;
  source?: MedicalRecordSource;
  recordDate?: string;
  uploadedAt?: string;
  pagesCount?: number;
  status: UploadLifecycleStatus;
  variant?: MedicalRecordCardVariant;
  thumbnail?: MedicalRecordThumbnail;
  href?: string;
  actions?: MedicalRecordAction[];
  description?: string;
}

export interface MedicalRecordCardProps {
  record: MedicalRecordCardRecord;
  view?: MedicalRecordCardView;
  density?: MedicalRecordCardDensity;
  className?: string;
  titleAction?: ReactNode;
  openLabel?: string;
  onOpen?: (record: MedicalRecordCardRecord) => void;
}
