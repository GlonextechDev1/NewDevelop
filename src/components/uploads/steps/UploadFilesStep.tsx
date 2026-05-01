"use client";

import { CloudUpload, Lightbulb } from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  type RefObject,
  useId,
  useState,
} from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

import { formatUploadFileSize } from "../formatUploadFileSize";
import {
  type UploadMethod,
  UPLOAD_ALLOWED_EXTENSIONS,
  UPLOAD_MAX_BYTES,
  UPLOADS_COPY,
} from "../uploads-copy";
import UploadBestResultsPanel from "../UploadBestResultsPanel";
import { UploadStepHelpCallout } from "./UploadStepHelpCallout";

const help = UPLOADS_COPY.uploadRecord.help;
const ACCEPTED_FILE_TYPES = UPLOAD_ALLOWED_EXTENSIONS.map((ext) =>
  ext.replace(/^\./, "").toUpperCase(),
);
const MAX_UPLOAD_MB = Math.floor(UPLOAD_MAX_BYTES / (1024 * 1024));

export function UploadFilesStep({
  fileInputId,
  fileInputRef,
  sourceMethod,
  files,
  rejectedFileErrors,
  filesStepError,
  onFileChange,
  onDrop,
  onDropZoneKeyDown,
  onRemoveFile,
  onBrowseClick,
}: {
  fileInputId: string;
  fileInputRef: RefObject<HTMLInputElement | null>;
  sourceMethod: UploadMethod | null;
  files: File[];
  rejectedFileErrors: string[];
  /** Shown when the user tries to continue without any accepted files (PD-1004). */
  filesStepError: string | null;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  onDropZoneKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
  onRemoveFile: (index: number) => void;
  onBrowseClick: () => void;
}) {
  const fileListLabelId = useId();
  const acceptedGuidanceId = useId();
  const sizeGuidanceId = useId();
  const multipleGuidanceId = useId();
  const [isDragActive, setIsDragActive] = useState(false);

  function handleDragEnter(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragActive(true);
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragActive(true);
  }

  function handleDragLeave(e: DragEvent<HTMLDivElement>) {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setIsDragActive(false);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    setIsDragActive(false);
    onDrop(e);
  }

  return (
    <div className="space-y-md">
      <p
        className="text-foreground-secondary text-xs leading-relaxed sm:text-sm"
        id="upload-record-file-instructions"
      >
        {UPLOADS_COPY.uploadRecord.fileHelp}
      </p>
      <UploadStepHelpCallout icon={Lightbulb} title={help.filesTitle}>
        <ul className="text-foreground-secondary list-inside list-disc space-y-1">
          {help.filesTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </UploadStepHelpCallout>
      <UploadBestResultsPanel />
      <div
        aria-label="Accepted file guidance"
        className="gap-sm grid md:grid-cols-[minmax(0,1fr)_auto_minmax(11rem,0.55fr)]"
      >
        <div
          id={acceptedGuidanceId}
          className="border-primary/10 bg-primary/[0.03] p-sm rounded-2xl border"
        >
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.12em] uppercase">
            Accepted files
          </p>
          <ul
            className="mt-xs flex flex-wrap gap-1.5"
            aria-label="Accepted file extensions"
          >
            {ACCEPTED_FILE_TYPES.map((type) => (
              <li
                key={type}
                className="rounded-md border border-[#0f6e56]/20 bg-[#e1f5ee] px-2 py-0.5 text-[10px] font-bold tracking-[0.07em] text-[#0f6e56] uppercase"
              >
                {type}
              </li>
            ))}
          </ul>
        </div>
        <div
          id={sizeGuidanceId}
          className="border-primary/10 bg-primary/[0.03] p-sm rounded-2xl border sm:min-w-[9rem]"
        >
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.12em] uppercase">
            File size
          </p>
          <p className="mt-xs text-foreground text-sm font-semibold">
            Up to {MAX_UPLOAD_MB}MB each
          </p>
          <p className="text-muted-foreground mt-0.5 text-[11px]">
            Larger exports can be zipped.
          </p>
        </div>
        <div
          id={multipleGuidanceId}
          className="border-primary/10 bg-primary/[0.03] p-sm rounded-2xl border"
        >
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.12em] uppercase">
            {UPLOADS_COPY.uploadRecord.multipleFilesTitle}
          </p>
          <p className="mt-xs text-foreground text-sm font-semibold">
            {UPLOADS_COPY.uploadRecord.selectedFilesCount(files.length)}
          </p>
          <p className="text-muted-foreground mt-0.5 text-[11px] leading-snug">
            {UPLOADS_COPY.uploadRecord.multipleFilesHelp}
          </p>
        </div>
      </div>
      <p id="upload-drop-kb" className="sr-only">
        When this area is focused, press Enter or Space to open the file
        chooser, in addition to using Browse files.
      </p>
      <div
        role="button"
        aria-label={UPLOADS_COPY.uploadRecord.a11yDropzoneLabel}
        aria-describedby={`upload-record-file-instructions upload-drop-kb ${acceptedGuidanceId} ${sizeGuidanceId} ${multipleGuidanceId}`}
        aria-invalid={filesStepError ? true : undefined}
        tabIndex={0}
        title={UPLOADS_COPY.uploadRecord.fileQuickHint}
        onClick={onBrowseClick}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onKeyDown={onDropZoneKeyDown}
        className={cn(
          "p-md focus-visible:outline-primary sm:p-lg cursor-pointer rounded-2xl border border-dashed text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2",
          isDragActive
            ? "border-secondary bg-surface-mint/80 ring-secondary/20 shadow-md ring-2"
            : "border-secondary/30 bg-surface-mint/40 hover:border-secondary/50 hover:bg-surface-mint/60",
        )}
      >
        <span
          className={cn(
            "mb-sm text-secondary ring-secondary/15 mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform",
            isDragActive ? "bg-secondary/15 scale-105" : "bg-secondary/10",
          )}
        >
          <CloudUpload size={24} aria-hidden="true" />
        </span>
        <p className="text-foreground text-sm font-semibold">
          {isDragActive
            ? UPLOADS_COPY.uploadRecord.dropActiveLabel
            : UPLOADS_COPY.uploadRecord.dropLabel}
        </p>
        <p className="mt-xs text-foreground-secondary text-xs">
          {sourceMethod
            ? `Path: ${sourceMethod.title}.`
            : "General intake from Upload Record."}
        </p>
        <div className="mt-md flex justify-center">
          <span className="bg-primary px-md inline-flex min-h-11 items-center justify-center rounded-lg text-sm font-semibold text-white shadow-sm">
            {UPLOADS_COPY.uploadRecord.addFiles}
          </span>
          <input
            id={fileInputId}
            ref={fileInputRef}
            type="file"
            multiple
            className="sr-only"
            tabIndex={-1}
            accept={UPLOAD_ALLOWED_EXTENSIONS.join(",")}
            aria-label={UPLOADS_COPY.uploadRecord.addFiles}
            onChange={onFileChange}
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {UPLOADS_COPY.uploadRecord.selectedFilesCount(files.length)}
      </p>

      {filesStepError && (
        <div
          role="alert"
          aria-live="assertive"
          className="border-error/40 bg-error/10 p-sm text-error rounded-2xl border text-xs font-semibold"
        >
          {filesStepError}
        </div>
      )}

      {rejectedFileErrors.length > 0 && (
        <div
          role="alert"
          aria-live="assertive"
          className="border-warning-border bg-warning-subtle p-sm text-warning-foreground rounded-2xl border text-xs font-semibold"
        >
          {UPLOADS_COPY.uploadRecord.fileValidationPartial}
          <ul className="mt-xs list-inside list-disc text-left font-medium">
            {rejectedFileErrors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {files.length > 0 && (
        <div>
          <p
            id={fileListLabelId}
            className="mb-sm text-muted-foreground text-xs font-bold tracking-[0.16em] uppercase"
          >
            {UPLOADS_COPY.uploadRecord.fileListHeading}
          </p>
          <ul
            className="gap-sm flex max-h-[min(12rem,40vh)] flex-col overflow-y-auto overscroll-contain sm:max-h-48"
            aria-labelledby={fileListLabelId}
          >
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="gap-sm border-border/70 bg-card/80 px-sm py-sm flex items-center justify-between rounded-xl border"
              >
                <div className="min-w-0">
                  <p className="text-foreground truncate text-sm font-semibold">
                    {file.name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {formatUploadFileSize(file.size)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="min-h-10 min-w-10 shrink-0"
                  onClick={() => onRemoveFile(i)}
                  aria-label={`${UPLOADS_COPY.uploadRecord.removeFile} ${file.name}`}
                >
                  {UPLOADS_COPY.uploadRecord.removeFile}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
