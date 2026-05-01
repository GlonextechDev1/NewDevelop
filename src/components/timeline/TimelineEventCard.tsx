import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";

import type { TimelineChipTone, TimelineEvent } from "./timeline-data";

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
  const Icon = event.icon;
  const chipTone: TimelineChipTone = event.chip?.tone ?? "success";
  const hasFooterRow = Boolean(event.summary || event.action || event.chip);

  return (
    <article
      className="glass pl-md py-md pr-lg sm:py-lg sm:pl-lg sm:pr-xl relative overflow-hidden rounded-3xl shadow-md"
      role="listitem"
      aria-label={`${event.title}, ${event.dateLabel}, ${event.tag}`}
    >
      {/* Left teal accent stripe */}
      <span
        className="from-accent via-primary to-primary-deep absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b shadow-[0_0_14px_rgba(0,180,216,0.35)]"
        aria-hidden="true"
      />

      <div className="gap-md flex flex-col sm:flex-row sm:items-start sm:justify-between">
        <div className="gap-md flex min-w-0 items-start">
          <span
            className={`glass-sm flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${event.toneClassName}`}
            aria-hidden="true"
          >
            <Icon size={22} />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-foreground text-xl font-extrabold tracking-[-0.01em]">
              {event.title}
            </h2>
            <p className="text-foreground-secondary mt-xs text-sm">
              {event.source}
            </p>
          </div>
        </div>
        <div className="gap-sm sm:gap-xs flex flex-row items-center sm:flex-col sm:items-end">
          <p className="text-primary text-[11px] font-bold tracking-[0.05em] uppercase">
            {event.dateLabel}
          </p>
          <Badge variant="info" className="glass-sm">
            {event.tag}
          </Badge>
        </div>
      </div>

      {hasFooterRow ? (
        <div className="border-border/40 mt-md pt-md gap-md flex flex-col border-t sm:flex-row sm:items-center sm:justify-between">
          {event.summary ? (
            <p className="text-foreground-secondary text-sm leading-relaxed">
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

          {event.action ? (
            <Link
              href={event.action.href}
              className="text-primary hover:text-primary-deep gap-xs inline-flex shrink-0 items-center text-sm font-semibold transition-colors"
            >
              {event.action.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
