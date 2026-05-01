"use client";

import { Lightbulb } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

import {
  UPLOAD_NOTES_MAX_CHARS,
  type UploadRecordMetadataFieldErrors,
  type UploadUrgencyFlag,
  UPLOADS_COPY,
} from "../uploads-copy";
import { UploadStepHelpCallout } from "./UploadStepHelpCallout";

const help = UPLOADS_COPY.uploadRecord.help;

export function UploadMetadataStep({
  providerId,
  providerHintId,
  facilityId,
  facilityHintId,
  serviceDateId,
  serviceDateHintId,
  serviceDateErrorId,
  notesId,
  notesHintId,
  notesErrorId,
  provider,
  facility,
  serviceDate,
  notes,
  urgencyFlag,
  fieldErrors,
  onProviderChange,
  onFacilityChange,
  onServiceDateChange,
  onNotesChange,
  onUrgencyFlagChange,
}: {
  providerId: string;
  providerHintId: string;
  facilityId: string;
  facilityHintId: string;
  serviceDateId: string;
  serviceDateHintId: string;
  serviceDateErrorId: string;
  notesId: string;
  notesHintId: string;
  notesErrorId: string;
  provider: string;
  facility: string;
  serviceDate: string;
  notes: string;
  urgencyFlag: UploadUrgencyFlag;
  fieldErrors: UploadRecordMetadataFieldErrors;
  onProviderChange: (v: string) => void;
  onFacilityChange: (v: string) => void;
  onServiceDateChange: (v: string) => void;
  onNotesChange: (v: string) => void;
  onUrgencyFlagChange: (v: UploadUrgencyFlag) => void;
}) {
  const metadataGroupId = useId();
  const metadataGroupHintId = useId();
  const urgencyLabelId = useId();
  const urgencyHintId = useId();
  const se = fieldErrors.serviceDate;
  const ne = fieldErrors.notes;
  const urgencySelected = urgencyFlag === "needs-review";

  return (
    <div className="space-y-md">
      <p className="text-foreground-secondary text-xs leading-relaxed sm:text-sm">
        {UPLOADS_COPY.uploadRecord.metadataStepHelp}
      </p>
      <UploadStepHelpCallout icon={Lightbulb} title={help.detailsTitle}>
        <p>{help.detailsBody}</p>
      </UploadStepHelpCallout>
      <fieldset className="gap-sm grid" aria-describedby={metadataGroupHintId}>
        <legend
          id={metadataGroupId}
          className="text-foreground-secondary text-xs font-semibold"
        >
          {help.detailsTipsTitle}
        </legend>
        <p id={metadataGroupHintId} className="sr-only">
          All fields in this metadata step are optional. Enter any details you
          know, then continue.
        </p>
        <div className="flex flex-col gap-1.5">
          <label
            className="text-foreground-secondary text-xs font-bold"
            htmlFor={providerId}
          >
            {UPLOADS_COPY.details.providerLabel}
          </label>
          <p
            id={providerHintId}
            className="text-foreground-secondary text-xs leading-relaxed font-medium"
          >
            {help.providerHint}
          </p>
          <input
            id={providerId}
            value={provider}
            onChange={(e) => onProviderChange(e.target.value)}
            placeholder="e.g. Dr. Smith"
            autoComplete="name"
            aria-describedby={providerHintId}
            className={cn(
              "bg-background px-sm text-foreground placeholder:text-muted-foreground min-h-11 w-full min-w-0 rounded-xl border text-base transition-colors outline-none focus:ring-2 sm:text-sm",
              "border-border/70 focus:border-primary focus:ring-primary/20",
            )}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="text-foreground-secondary text-xs font-bold"
            htmlFor={facilityId}
          >
            {UPLOADS_COPY.details.facilityLabel}
          </label>
          <p
            id={facilityHintId}
            className="text-foreground-secondary text-xs leading-relaxed font-medium"
          >
            {help.facilityHint}
          </p>
          <input
            id={facilityId}
            value={facility}
            onChange={(e) => onFacilityChange(e.target.value)}
            placeholder="e.g. General Hospital"
            autoComplete="organization"
            aria-describedby={facilityHintId}
            className="border-border/70 bg-background px-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 min-h-11 w-full min-w-0 rounded-xl border text-base transition-colors outline-none focus:ring-2 sm:text-sm"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="text-foreground-secondary text-xs font-bold"
            htmlFor={serviceDateId}
          >
            {UPLOADS_COPY.details.dateLabel}
          </label>
          <p
            id={serviceDateHintId}
            className="text-foreground-secondary text-xs leading-relaxed font-medium"
          >
            {help.serviceDateHint}
          </p>
          {se && (
            <p
              id={serviceDateErrorId}
              role="alert"
              className="text-error text-[11px] leading-relaxed font-medium"
            >
              {se}
            </p>
          )}
          <input
            id={serviceDateId}
            type="date"
            value={serviceDate}
            onChange={(e) => onServiceDateChange(e.target.value)}
            aria-invalid={se ? true : undefined}
            aria-describedby={
              se
                ? `${serviceDateHintId} ${serviceDateErrorId}`
                : serviceDateHintId
            }
            className={cn(
              "bg-background px-sm text-foreground min-h-11 w-full min-w-0 rounded-xl border text-base transition-colors outline-none focus:ring-2 sm:text-sm",
              se
                ? "border-error/60 focus:border-error focus:ring-error/20"
                : "border-border/70 focus:border-primary focus:ring-primary/20",
            )}
          />
        </div>
        <div className="border-border/70 bg-card/80 p-sm rounded-2xl border">
          <div className="gap-sm flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p
                id={urgencyLabelId}
                className="text-foreground-secondary text-xs font-bold"
              >
                {UPLOADS_COPY.details.urgencyLabel}
              </p>
              <p
                id={urgencyHintId}
                className="text-foreground-secondary mt-1 text-xs leading-relaxed font-medium"
              >
                {help.urgencyHint}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={urgencySelected}
              aria-labelledby={urgencyLabelId}
              aria-describedby={urgencyHintId}
              onClick={() =>
                onUrgencyFlagChange(urgencySelected ? "none" : "needs-review")
              }
              className={cn(
                "px-sm focus-visible:outline-primary min-h-11 w-full rounded-xl border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto",
                urgencySelected
                  ? "border-warning/40 bg-warning/15 text-warning"
                  : "border-border/70 bg-background text-foreground-secondary hover:border-primary/30",
              )}
            >
              {urgencySelected ? "Needs faster review" : "No urgency flag"}
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            className="text-foreground-secondary text-xs font-bold"
            htmlFor={notesId}
          >
            {UPLOADS_COPY.details.notesLabel}
          </label>
          <p
            id={notesHintId}
            className="text-foreground-secondary text-xs leading-relaxed font-medium"
          >
            {help.notesHint}
          </p>
          {ne && (
            <p
              id={notesErrorId}
              role="alert"
              className="text-error text-[11px] leading-relaxed font-medium"
            >
              {ne}
            </p>
          )}
          <textarea
            id={notesId}
            value={notes}
            maxLength={UPLOAD_NOTES_MAX_CHARS}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Add any relevant context..."
            rows={3}
            autoComplete="off"
            aria-invalid={ne ? true : undefined}
            aria-describedby={
              ne ? `${notesHintId} ${notesErrorId}` : notesHintId
            }
            className={cn(
              "bg-background px-sm py-sm text-foreground placeholder:text-muted-foreground min-h-[5.5rem] w-full min-w-0 resize-y rounded-xl border text-base transition-colors outline-none focus:ring-2 sm:text-sm",
              ne
                ? "border-error/60 focus:border-error focus:ring-error/20"
                : "border-border/70 focus:border-primary focus:ring-primary/20",
            )}
          />
          <p className="text-muted-foreground text-[11px]">
            {notes.length.toLocaleString()} /{" "}
            {UPLOAD_NOTES_MAX_CHARS.toLocaleString()} characters
          </p>
        </div>
      </fieldset>
    </div>
  );
}
