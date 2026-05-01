"use client";

import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  FileStack,
  Info,
  MapPin,
  NotebookText,
  Pencil,
  Tag,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useId } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { formatUploadFileSize } from "../formatUploadFileSize";
import {
  CATEGORY_OPTIONS,
  formatUploadCategory,
  type UploadCategory,
  type UploadUrgencyFlag,
  UPLOADS_COPY,
} from "../uploads-copy";
import { UploadStepHelpCallout } from "./UploadStepHelpCallout";

const help = UPLOADS_COPY.uploadRecord.help;

function formatReviewDate(value: string): string {
  if (!value) return "Not provided";

  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function ReviewSummaryCard({
  icon: Icon,
  label,
  value,
  description,
  tone = "bg-card/80",
  onEdit,
  editLabel,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  description?: string;
  tone?: string;
  onEdit?: () => void;
  editLabel?: string;
}) {
  return (
    <div className={`${tone} border-border/70 p-sm rounded-2xl border`}>
      <div className="gap-sm flex items-start">
        <span className="bg-background text-primary border-border/70 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border">
          <Icon size={16} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="gap-xs flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
                {label}
              </p>
              <p className="text-foreground mt-0.5 truncate text-sm font-bold">
                {value}
              </p>
            </div>
            {onEdit ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                leftIcon={Pencil}
                className="h-8 shrink-0 px-2 text-[11px]"
                onClick={onEdit}
                aria-label={editLabel ?? `Edit ${label.toLowerCase()}`}
              >
                Edit
              </Button>
            ) : null}
          </div>
          {description ? (
            <p className="text-foreground-secondary mt-1 text-xs leading-relaxed">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function UploadReviewStep({
  profileName,
  profileRelationship,
  category,
  provider,
  facility,
  serviceDate,
  notes,
  urgencyFlag,
  files,
  onEditStep,
}: {
  profileName: string | null;
  profileRelationship?: string;
  category: UploadCategory;
  provider: string;
  facility: string;
  serviceDate: string;
  notes: string;
  urgencyFlag: UploadUrgencyFlag;
  files: File[];
  onEditStep?: (step: "profile" | "files" | "categorize" | "metadata") => void;
}) {
  const intakeContextHeadingId = useId();
  const reviewFileListHeadingId = useId();
  const categoryOption = CATEGORY_OPTIONS.find((c) => c.value === category);
  const CategoryIcon = categoryOption?.icon ?? Tag;
  const totalFileSize = files.reduce((total, file) => total + file.size, 0);
  const providerFacility = [provider.trim(), facility.trim()]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-md">
      <p className="text-foreground-secondary text-xs leading-relaxed sm:text-sm">
        {UPLOADS_COPY.uploadRecord.reviewHelp}
      </p>
      <UploadStepHelpCallout icon={Info} title={help.reviewTitle}>
        <p>{help.reviewBody}</p>
        <ul className="mt-sm list-inside list-disc space-y-1">
          {help.reviewTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </UploadStepHelpCallout>
      <div
        className="border-border/70 bg-card/80 p-md rounded-2xl border"
        role="region"
        aria-labelledby={intakeContextHeadingId}
      >
        <p
          id={intakeContextHeadingId}
          className="text-muted-foreground text-xs font-bold tracking-[0.16em] uppercase"
        >
          {UPLOADS_COPY.uploadRecord.reviewSummary}
        </p>
        <div className="mt-sm gap-sm grid md:grid-cols-2">
          <ReviewSummaryCard
            icon={profileName ? CheckCircle2 : UserRound}
            label="Upload destination"
            value={
              profileRelationship && profileName
                ? `${profileName} · ${profileRelationship}`
                : profileName || "General intake"
            }
            description={
              profileName
                ? "These files will be filed under this Family Vault profile."
                : "These files will enter the general queue and can be assigned later."
            }
            tone={
              profileName
                ? "bg-primary/[0.06] border-primary/25"
                : "bg-warning/10 border-warning/30"
            }
            onEdit={onEditStep ? () => onEditStep("profile") : undefined}
            editLabel="Edit upload destination"
          />
          <ReviewSummaryCard
            icon={CategoryIcon}
            label="Chosen category"
            value={formatUploadCategory(category)}
            description={
              categoryOption?.description ??
              "This category powers record search and filtering."
            }
            onEdit={onEditStep ? () => onEditStep("categorize") : undefined}
            editLabel="Edit chosen category"
          />
          <ReviewSummaryCard
            icon={providerFacility ? MapPin : NotebookText}
            label="Provider and facility"
            value={providerFacility || "Not provided"}
            description="Optional source context for the uploaded record."
            onEdit={onEditStep ? () => onEditStep("metadata") : undefined}
            editLabel="Edit provider and facility"
          />
          <ReviewSummaryCard
            icon={CalendarDays}
            label="Service date"
            value={formatReviewDate(serviceDate)}
            description="The visit, draw, study, or document date when known."
            onEdit={onEditStep ? () => onEditStep("metadata") : undefined}
            editLabel="Edit service date"
          />
        </div>
        <div className="mt-sm gap-sm grid md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="border-border/70 bg-background/70 p-sm rounded-2xl border">
            <div className="gap-xs flex items-start justify-between">
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
                Notes
              </p>
              {onEditStep ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  leftIcon={Pencil}
                  className="h-8 shrink-0 px-2 text-[11px]"
                  onClick={() => onEditStep("metadata")}
                  aria-label="Edit notes"
                >
                  Edit
                </Button>
              ) : null}
            </div>
            <p className="text-foreground-secondary mt-1 text-sm leading-relaxed">
              {notes.trim() || "No notes added."}
            </p>
          </div>
          <div
            className={
              urgencyFlag === "needs-review"
                ? "border-warning/35 bg-warning/10 p-sm rounded-2xl border"
                : "border-border/70 bg-background/70 p-sm rounded-2xl border"
            }
          >
            <div className="gap-xs flex items-center">
              <AlertTriangle
                size={16}
                aria-hidden="true"
                className={
                  urgencyFlag === "needs-review"
                    ? "text-warning"
                    : "text-muted-foreground"
                }
              />
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
                Urgency
              </p>
            </div>
            <p className="text-foreground mt-1 text-sm font-semibold">
              {urgencyFlag === "needs-review"
                ? "Needs faster review"
                : "Standard intake"}
            </p>
          </div>
        </div>
      </div>
      <div role="region" aria-labelledby={reviewFileListHeadingId}>
        <div className="mb-sm flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              id={reviewFileListHeadingId}
              className="text-muted-foreground text-xs font-bold tracking-[0.16em] uppercase"
            >
              {UPLOADS_COPY.uploadRecord.fileListHeading} ({files.length})
            </p>
            <p className="text-foreground-secondary mt-1 text-xs">
              Total upload size: {formatUploadFileSize(totalFileSize)}
            </p>
          </div>
          <div className="gap-xs flex flex-wrap items-center">
            <Badge variant="outline" className="w-fit">
              Ready to submit
            </Badge>
            {onEditStep ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                leftIcon={Pencil}
                className="w-fit"
                onClick={() => onEditStep("files")}
                aria-label="Edit selected files"
              >
                Edit files
              </Button>
            ) : null}
          </div>
        </div>
        <ul className="space-y-sm max-h-[min(10rem,35vh)] overflow-y-auto overscroll-contain sm:max-h-40">
          {files.map((file, i) => (
            <li
              key={`${file.name}-rv-${i}`}
              className="gap-sm border-border/60 bg-card/70 p-sm flex flex-col rounded-2xl border text-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="gap-sm flex max-w-full min-w-0 items-center">
                <span className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <FileStack size={15} aria-hidden="true" />
                </span>
                <span className="text-foreground min-w-0 truncate font-medium">
                  {file.name}
                </span>
              </span>
              <Badge variant="outline" className="shrink-0">
                {formatUploadFileSize(file.size)}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-primary/20 bg-primary/[0.06] p-sm rounded-2xl border">
        <p className="text-foreground text-sm font-semibold">
          Ready for secure upload
        </p>
        <p className="text-foreground-secondary mt-1 text-xs leading-relaxed">
          Select "{UPLOADS_COPY.uploadRecord.startUpload}" to add these files to
          the active upload queue with the review context above.
        </p>
      </div>
    </div>
  );
}
