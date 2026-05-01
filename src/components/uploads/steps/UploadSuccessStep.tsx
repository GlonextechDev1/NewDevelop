"use client";

import Link from "next/link";
import { useId } from "react";
import {
  CheckCircle2,
  Clock3,
  FileSearch,
  RotateCcw,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/config/routes";

import { formatUploadFileSize } from "../formatUploadFileSize";

export interface UploadSuccessStepProps {
  files: File[];
  profileId: string | null;
  profileName: string | null;
  onUploadAnother: () => void;
}

export function UploadSuccessStep({
  files,
  profileId,
  profileName,
  onUploadAnother,
}: UploadSuccessStepProps) {
  const headingId = useId();
  const summaryId = useId();
  const fileCount = files.length;
  const totalFileSize = files.reduce((total, file) => total + file.size, 0);
  const profileHref = profileId
    ? ROUTES.familyVaultProfile(profileId)
    : ROUTES.familyVault;
  const recordHref = profileId
    ? ROUTES.familyVaultProfileSection(profileId, "medical-records")
    : ROUTES.uploads;
  const timelineHref = profileId
    ? ROUTES.familyVaultProfileSection(profileId, "health-timeline")
    : ROUTES.timeline;

  return (
    <section
      className="space-y-md text-center"
      aria-labelledby={headingId}
      aria-describedby={summaryId}
    >
      <div className="bg-primary/10 text-primary mx-auto flex h-16 w-16 items-center justify-center rounded-full">
        <CheckCircle2 size={34} aria-hidden="true" />
      </div>

      <div className="space-y-xs mx-auto max-w-xl">
        <p
          className="text-muted-foreground text-xs font-bold tracking-[0.16em] uppercase"
          role="status"
          aria-live="polite"
        >
          Upload submitted
        </p>
        <h3 id={headingId} className="text-foreground text-2xl font-bold">
          Your upload is in the secure intake queue.
        </h3>
        <p
          id={summaryId}
          className="text-foreground-secondary text-sm leading-relaxed"
        >
          {fileCount} file{fileCount === 1 ? "" : "s"}{" "}
          {fileCount === 1 ? "has" : "have"} been added for processing
          {profileName ? ` under ${profileName}'s profile` : ""}. You can jump
          to the record area, continue uploading, or open the related timeline.
        </p>
      </div>

      <dl className="border-border/70 bg-card/80 p-md gap-sm mx-auto grid max-w-xl rounded-2xl border text-left sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
            Files
          </dt>
          <dd className="text-foreground mt-1 text-sm font-bold">
            {fileCount}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
            Total size
          </dt>
          <dd className="text-foreground mt-1 text-sm font-bold">
            {formatUploadFileSize(totalFileSize)}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
            Destination
          </dt>
          <dd className="text-foreground mt-1 truncate text-sm font-bold">
            {profileName || "General intake"}
          </dd>
        </div>
      </dl>

      <div className="gap-sm mx-auto grid max-w-xl sm:grid-cols-2">
        <Button asChild className="min-h-11 w-full">
          <Link
            href={recordHref}
            aria-label={
              profileName
                ? `View ${profileName}'s medical records`
                : "View uploads record area"
            }
          >
            <FileSearch size={16} aria-hidden="true" />
            View Record
          </Link>
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 w-full"
          leftIcon={RotateCcw}
          onClick={onUploadAnother}
          aria-label="Upload another medical record"
        >
          Upload Another
        </Button>
        <Button asChild variant="outline" className="min-h-11 w-full">
          <Link
            href={timelineHref}
            aria-label={
              profileName
                ? `Go to ${profileName}'s health timeline`
                : "Go to health timeline"
            }
          >
            <Clock3 size={16} aria-hidden="true" />
            Go to Timeline
          </Link>
        </Button>
        <Button asChild variant="outline" className="min-h-11 w-full">
          <Link
            href={profileHref}
            aria-label={
              profileName
                ? `Open ${profileName}'s profile`
                : "Open Family Vault profiles"
            }
          >
            <UserRound size={16} aria-hidden="true" />
            Open Profile
          </Link>
        </Button>
      </div>
    </section>
  );
}
