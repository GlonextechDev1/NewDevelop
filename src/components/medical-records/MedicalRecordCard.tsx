"use client";

import {
  CalendarDays,
  FileText,
  Layers3,
  MoreHorizontal,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { formatUploadCategory } from "@/components/uploads/uploads-copy";
import { getUploadLifecycleStatusConfig } from "@/components/uploads/upload-status";
import { cn } from "@/lib/utils";

import type {
  MedicalRecordCardProps,
  MedicalRecordCardRecord,
  MedicalRecordThumbnail,
} from "./MedicalRecordCard.types";
import { getMedicalRecordCardVariantConfig } from "./record-variants";

function sourceLabel(record: MedicalRecordCardRecord): string {
  const sourceParts = [record.source?.provider, record.source?.facility].filter(
    Boolean,
  );
  return record.source?.label ?? sourceParts.join(" · ");
}

function pagesLabel(count?: number): string {
  if (typeof count !== "number" || count <= 0) return "Pages pending";
  return `${count} page${count === 1 ? "" : "s"}`;
}

function Thumbnail({ thumbnail }: { thumbnail?: MedicalRecordThumbnail }) {
  const Icon = thumbnail?.icon ?? FileText;

  return (
    <span
      className="bg-primary/[0.08] text-primary ring-primary/10 relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl ring-1"
      aria-hidden={
        thumbnail?.kind === "image" && thumbnail.alt ? undefined : true
      }
    >
      {thumbnail?.kind === "image" && thumbnail.imageUrl ? (
        <Image
          src={thumbnail.imageUrl}
          alt={thumbnail.alt ?? ""}
          fill
          className="object-cover"
          sizes="48px"
        />
      ) : (
        <Icon size={22} aria-hidden="true" />
      )}
    </span>
  );
}

export default function MedicalRecordCard({
  record,
  view = "card",
  density = "comfortable",
  className,
  titleAction,
  openLabel,
  onOpen,
}: MedicalRecordCardProps) {
  const status = getUploadLifecycleStatusConfig(record.status);
  const StatusIcon = status.icon;
  const variant = record.variant
    ? getMedicalRecordCardVariantConfig(record.variant)
    : null;
  const VariantIcon = variant?.icon;
  const source = sourceLabel(record);
  const compact = density === "compact";
  const hasActions = Boolean(record.actions?.length);
  const resolvedOpenLabel = openLabel ?? `Open ${record.title}`;
  const articleLabel = variant
    ? `${record.title} medical record. State: ${variant.label}.`
    : `${record.title} medical record`;

  const content = (
    <>
      <div className="gap-sm flex items-start">
        {variant ? (
          <span
            className={cn(
              "mt-1 h-10 w-1 shrink-0 rounded-full",
              variant.accentClassName,
            )}
            aria-hidden="true"
          />
        ) : null}
        <Thumbnail thumbnail={record.thumbnail} />
        <div className="min-w-0 flex-1">
          <div className="gap-sm flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-foreground truncate text-sm font-bold">
                {record.title}
              </p>
              {record.description && !compact ? (
                <p className="text-foreground-secondary mt-1 line-clamp-2 text-xs leading-relaxed">
                  {record.description}
                </p>
              ) : null}
              {variant && !compact ? (
                <p className="text-muted-foreground mt-1 text-[11px] leading-relaxed">
                  State:{" "}
                  <span className="text-foreground-secondary font-semibold">
                    {variant.label}
                  </span>
                  {" · "}
                  {variant.description}
                </p>
              ) : null}
            </div>
            {titleAction}
          </div>

          <div className="mt-xs flex flex-wrap items-center gap-1.5">
            <span className="border-primary/15 bg-primary/[0.06] text-primary rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-[0.07em] uppercase">
              <span className="sr-only">Category: </span>
              {formatUploadCategory(record.category)}
            </span>
            {variant && VariantIcon ? (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-[0.07em] uppercase",
                  variant.badgeClassName,
                )}
                title={variant.description}
                aria-label={`${variant.label}. ${variant.description}`}
              >
                <VariantIcon size={12} aria-hidden="true" />
                {variant.shortLabel}
              </span>
            ) : null}
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-[0.07em] uppercase",
                status.badgeClassName,
              )}
              title={status.description}
              aria-label={`${status.label}. ${status.description}`}
            >
              <StatusIcon size={12} aria-hidden="true" />
              {status.shortLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-sm text-foreground-secondary grid gap-2 text-xs sm:grid-cols-2">
        <MetaItem
          icon={UserRound}
          label="Profile"
          value={
            record.owner.relationship
              ? `${record.owner.name} · ${record.owner.relationship}`
              : record.owner.name
          }
        />
        <MetaItem
          icon={FileText}
          label="Source"
          value={source || "Source pending"}
        />
        <MetaItem
          icon={CalendarDays}
          label="Date"
          value={record.recordDate ?? record.uploadedAt ?? "Date pending"}
        />
        <MetaItem
          icon={Layers3}
          label="Pages"
          value={pagesLabel(record.pagesCount)}
        />
      </div>
      {hasActions ? (
        <div
          className="border-border/60 mt-sm pt-sm flex flex-wrap items-stretch gap-1.5 border-t sm:items-center sm:justify-end"
          aria-label={`Actions for ${record.title}`}
        >
          {record.href ? (
            <Link
              href={record.href}
              aria-label={resolvedOpenLabel}
              className="border-border/70 bg-background text-foreground-secondary hover:border-primary/30 hover:text-foreground focus-visible:outline-primary inline-flex min-h-8 flex-1 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-none"
            >
              Open record
            </Link>
          ) : onOpen ? (
            <button
              type="button"
              aria-label={resolvedOpenLabel}
              onClick={() => onOpen(record)}
              className="border-border/70 bg-background text-foreground-secondary hover:border-primary/30 hover:text-foreground focus-visible:outline-primary inline-flex min-h-8 flex-1 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-none"
            >
              Open record
            </button>
          ) : null}
          {record.actions?.map((action) => (
            <RecordActionButton
              key={action.id}
              action={action}
              record={record}
            />
          ))}
        </div>
      ) : null}
    </>
  );

  const baseClass = cn(
    "group bg-card/80 transition-all",
    view === "row"
      ? "rounded-2xl border px-md py-sm hover:border-primary/25 hover:bg-primary/[0.03]"
      : "rounded-[20px] border p-md shadow-sm hover:border-primary/25 hover:shadow-md",
    variant?.cardClassName ?? "border-primary/10",
    (onOpen || record.href) && !hasActions && "cursor-pointer",
    className,
  );

  const interactiveClass =
    "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2";

  if (record.href && !hasActions) {
    return (
      <Link
        href={record.href}
        aria-label={resolvedOpenLabel}
        className={cn(baseClass, interactiveClass, "block")}
      >
        {content}
      </Link>
    );
  }

  if (onOpen && !hasActions) {
    return (
      <button
        type="button"
        aria-label={resolvedOpenLabel}
        onClick={() => onOpen(record)}
        className={cn(baseClass, interactiveClass, "w-full text-left")}
      >
        {content}
      </button>
    );
  }

  return (
    <article className={baseClass} aria-label={articleLabel}>
      {content}
    </article>
  );
}

function RecordActionButton({
  action,
  record,
}: {
  action: NonNullable<MedicalRecordCardRecord["actions"]>[number];
  record: MedicalRecordCardRecord;
}) {
  const Icon = action.icon ?? MoreHorizontal;
  const label = action.loading ? `${action.label} in progress` : action.label;
  return (
    <button
      type="button"
      aria-label={action.ariaLabel ?? `${action.label} for ${record.title}`}
      disabled={action.disabled || action.loading}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        action.onSelect?.(record);
      }}
      className="border-border/70 bg-background text-foreground-secondary hover:border-primary/30 hover:text-foreground focus-visible:outline-primary disabled:text-muted-foreground inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 sm:flex-none"
    >
      <Icon size={13} aria-hidden="true" />
      {label}
    </button>
  );
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <Icon
        size={13}
        className="text-muted-foreground shrink-0"
        aria-hidden="true"
      />
      <span className="text-muted-foreground shrink-0 text-[10px] font-bold tracking-[0.08em] uppercase">
        {label}
      </span>
      <span className="text-foreground-secondary min-w-0 truncate font-semibold">
        {value}
      </span>
    </div>
  );
}
