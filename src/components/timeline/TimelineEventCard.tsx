import { ArrowRight, Building2, FileText, UserRound } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";

import {
  TIMELINE_CATEGORY_META,
  type TimelineChipTone,
  type TimelineEvent,
} from "./timeline-data";

interface TimelineEventCardProps {
  event: TimelineEvent;
}

const CHIP_DOT_TONE: Record<TimelineChipTone, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  trust: "bg-trust",
};

export function TimelineEventCard({ event }: TimelineEventCardProps) {
  const titleId = `timeline-event-${event.id}-title`;
  const summaryId = event.summary
    ? `timeline-event-${event.id}-summary`
    : undefined;
  const actionsLabelId = `timeline-event-${event.id}-actions-label`;
  const categoryMeta = TIMELINE_CATEGORY_META[event.kind];
  const Icon = event.icon ?? categoryMeta.icon;
  const tagLabel = event.tag ?? categoryMeta.label;
  const toneClassName = event.toneClassName ?? categoryMeta.toneClassName;
  const profileOwnerLabel = event.profileOwner?.trim();
  const chipTone: TimelineChipTone = event.chip?.tone ?? "success";
  const quickActions =
    event.quickActions ?? (event.action ? [event.action] : []);
  const hasFooterRow = Boolean(
    event.summary || event.chip || quickActions.length > 0,
  );
  const linkedDocumentsCount = event.linkedDocumentsCount ?? 0;
  const documentCountLabel = `${event.linkedDocumentsCount ?? 0} document${
    event.linkedDocumentsCount === 1 ? "" : "s"
  }`;
  const documentCountAriaLabel =
    linkedDocumentsCount === 0
      ? "No linked documents"
      : `${documentCountLabel} linked to this event`;

  return (
    <article
      className="glass pl-md py-md pr-lg sm:py-lg sm:pl-lg sm:pr-xl relative overflow-hidden rounded-3xl shadow-md"
      role="listitem"
      aria-labelledby={titleId}
      aria-describedby={summaryId}
    >
      {/* Left teal accent stripe */}
      <span
        className="from-accent via-primary to-primary-deep absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b shadow-[0_0_14px_rgba(0,180,216,0.35)]"
        aria-hidden="true"
      />

      <div className="gap-md flex flex-col sm:flex-row sm:items-start sm:justify-between">
        <div className="gap-md flex min-w-0 items-start">
          <span
            className={`glass-sm flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${toneClassName}`}
            aria-hidden="true"
          >
            <Icon size={22} />
          </span>
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-display text-foreground text-xl font-extrabold tracking-[-0.01em]"
            >
              {event.title}
            </h2>
            <div
              className="mt-xs gap-sm flex flex-wrap items-center"
              aria-label="Event source and profile"
            >
              <span className="text-foreground-secondary gap-xs inline-flex items-center text-sm">
                <Building2 size={14} aria-hidden="true" />
                {event.source}
              </span>
              {profileOwnerLabel ? (
                <span className="text-muted-foreground gap-xs inline-flex items-center text-xs font-medium">
                  <UserRound size={13} aria-hidden="true" />
                  {profileOwnerLabel}
                </span>
              ) : null}
            </div>
          </div>
        </div>
        <div className="gap-sm sm:gap-xs flex flex-row items-center sm:flex-col sm:items-end">
          <time
            dateTime={event.dateLabel}
            className="text-primary text-[11px] font-bold tracking-[0.05em] uppercase"
          >
            {event.dateLabel}
          </time>
          <Badge
            variant="info"
            className="glass-sm"
            aria-label={`${categoryMeta.description}: ${tagLabel}`}
          >
            {tagLabel}
          </Badge>
        </div>
      </div>

      {hasFooterRow ? (
        <div className="border-border/40 mt-md pt-md gap-md flex flex-col border-t lg:flex-row lg:items-center lg:justify-between">
          {event.summary ? (
            <p
              id={summaryId}
              className="text-foreground-secondary max-w-3xl text-sm leading-relaxed"
            >
              {event.summary}
            </p>
          ) : null}

          {event.chip ? (
            <span className="glass-sm text-foreground gap-xs px-md py-xs inline-flex w-fit items-center rounded-full text-sm font-medium">
              <span
                className={`h-2 w-2 rounded-full ${CHIP_DOT_TONE[chipTone]}`}
                aria-hidden="true"
              />
              {event.chip.label}
            </span>
          ) : null}

          <div
            className="gap-sm flex shrink-0 flex-wrap items-center"
            role="group"
            aria-labelledby={actionsLabelId}
          >
            <span id={actionsLabelId} className="sr-only">
              Event documents and quick actions for {event.title}
            </span>
            <span
              className="glass-sm text-foreground-secondary gap-xs px-sm py-xs inline-flex items-center rounded-full text-xs font-semibold"
              aria-label={documentCountAriaLabel}
            >
              <FileText size={13} aria-hidden="true" />
              {documentCountLabel}
            </span>

            {quickActions.map((action) => (
              <Link
                key={action.id}
                href={action.href}
                className="text-primary hover:text-primary-deep gap-xs inline-flex items-center text-sm font-semibold transition-colors"
                aria-label={`${action.label} for ${event.title}`}
              >
                {action.label}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}
