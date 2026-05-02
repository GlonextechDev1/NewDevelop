import {
  CalendarClock,
  ChevronDown,
  FilterX,
  FlaskConical,
  Pill,
  Plus,
  RotateCcw,
  Stethoscope,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { ROUTES, uploadsHref } from "@/config/routes";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { TimelineEventCard } from "./TimelineEventCard";
import type { TimelineEvent, TimelineFilterOption } from "./timeline-data";

interface TimelineEventFeedProps {
  eraLabel: string;
  events: TimelineEvent[];
  filters?: TimelineFilterOption[];
  totalEventCount?: number;
}

interface TimelineEventGroup {
  id: string;
  label: string;
  year: string;
  events: TimelineEvent[];
}

const PREVIEW_TILES = [
  {
    id: "visits",
    icon: Stethoscope,
    label: "Visits",
    hint: "Consultations, follow-ups",
  },
  {
    id: "labs",
    icon: FlaskConical,
    label: "Labs",
    hint: "Panels, biomarkers",
  },
  {
    id: "meds",
    icon: Pill,
    label: "Medications",
    hint: "Prescriptions, renewals",
  },
];

function getEventDate(dateLabel: string): Date | null {
  const parsed = new Date(dateLabel);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getEventTimestamp(dateLabel: string): number {
  return getEventDate(dateLabel)?.getTime() ?? Number.NEGATIVE_INFINITY;
}

function getTimelineEventGroups(events: TimelineEvent[]): TimelineEventGroup[] {
  const groups = new Map<string, TimelineEventGroup>();

  const chronologicalEvents = [...events].sort(
    (eventA, eventB) =>
      getEventTimestamp(eventB.dateLabel) - getEventTimestamp(eventA.dateLabel),
  );

  for (const event of chronologicalEvents) {
    const parsedDate = getEventDate(event.dateLabel);
    const groupKey = parsedDate
      ? `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, "0")}`
      : "undated";
    const label = parsedDate
      ? parsedDate.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : "Date pending";
    const year = parsedDate ? String(parsedDate.getFullYear()) : "Pending";
    const existingGroup = groups.get(groupKey);

    if (existingGroup) {
      existingGroup.events.push(event);
    } else {
      groups.set(groupKey, {
        id: groupKey,
        label,
        year,
        events: [event],
      });
    }
  }

  return Array.from(groups.values()).sort((groupA, groupB) => {
    const latestA = getEventTimestamp(groupA.events[0]?.dateLabel ?? "");
    const latestB = getEventTimestamp(groupB.events[0]?.dateLabel ?? "");

    return latestB - latestA;
  });
}

export function TimelineEventFeed({
  eraLabel,
  events,
  filters = [],
  totalEventCount = events.length,
}: TimelineEventFeedProps) {
  const hasEvents = events.length > 0;
  const activeFilters = filters.filter((filter) => filter.active);
  const activeFilterLabel =
    activeFilters.length > 0
      ? activeFilters.map((filter) => filter.label).join(", ")
      : "the selected filters";
  const isFilteredEmptyState = !hasEvents && totalEventCount > 0;
  const eventGroups = getTimelineEventGroups(events);

  return (
    <section className="relative" aria-labelledby="timeline-feed-heading">
      <h2 id="timeline-feed-heading" className="sr-only">
        Timeline event feed
      </h2>

      <div className="mb-lg gap-sm flex items-center justify-center">
        <div className="bg-border/60 h-px flex-1" />
        <Badge variant="outline" className="glass-sm px-md rounded-full">
          {eraLabel}
        </Badge>
        <div className="bg-border/60 h-px flex-1" />
      </div>

      {hasEvents ? (
        <div className="space-y-xl" role="list">
          {eventGroups.map((group) => (
            <details
              key={group.id}
              className="group relative"
              role="listitem"
              aria-labelledby={`timeline-group-${group.id}`}
              aria-describedby={`timeline-group-${group.id}-description`}
              open
            >
              <p
                id={`timeline-group-${group.id}-description`}
                className="sr-only"
              >
                {group.label} contains {group.events.length} timeline event
                {group.events.length === 1 ? "" : "s"}. This group is expanded.
              </p>
              <summary className="mb-md gap-sm grid cursor-pointer list-none sm:grid-cols-[24px_minmax(0,1fr)] sm:items-center [&::-webkit-details-marker]:hidden">
                <span
                  className="border-primary bg-card ring-accent/20 hidden h-5 w-5 rounded-full border-2 ring-4 sm:block"
                  aria-hidden="true"
                />
                <div className="gap-sm flex w-full min-w-0 flex-wrap items-center justify-between">
                  <div className="gap-sm flex flex-wrap items-center">
                    <h3
                      id={`timeline-group-${group.id}`}
                      className="font-display text-foreground text-xl font-bold tracking-[-0.01em]"
                    >
                      {group.label}
                    </h3>
                    <Badge variant="outline" className="glass-sm rounded-full">
                      {group.events.length} event
                      {group.events.length === 1 ? "" : "s"}
                    </Badge>
                  </div>
                  <span className="glass-sm text-muted-foreground gap-xs px-sm py-xs inline-flex items-center rounded-full text-xs font-semibold">
                    Expanded
                    <ChevronDown
                      size={14}
                      className="transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </summary>

              <div className="relative">
                <span
                  className="from-accent/55 via-primary/30 to-primary/10 absolute top-0 bottom-0 left-[11px] hidden w-px bg-gradient-to-b shadow-[0_0_16px_rgba(0,180,216,0.22)] sm:block"
                  aria-hidden="true"
                />

                <div className="space-y-lg" role="list">
                  {group.events.map((event) => (
                    <div
                      key={event.id}
                      className="gap-md grid sm:grid-cols-[24px_minmax(0,1fr)] sm:items-start"
                    >
                      <span
                        className="border-primary/70 bg-card/70 ring-accent/20 mt-xl hidden h-[14px] w-[14px] shrink-0 rounded-full border-2 ring-2 backdrop-blur-md sm:block"
                        aria-hidden="true"
                      />
                      <TimelineEventCard event={event} />
                    </div>
                  ))}
                </div>
              </div>

              <p
                className="text-muted-foreground mt-sm pl-0 text-[10px] font-bold tracking-[0.1em] uppercase sm:pl-10"
                aria-hidden="true"
              >
                {group.year}
              </p>
            </details>
          ))}
        </div>
      ) : (
        <div
          className="glass px-lg py-2xl sm:px-2xl rounded-3xl shadow-md"
          role="status"
          aria-live="polite"
        >
          <div className="gap-lg mx-auto flex max-w-xl flex-col items-center text-center">
            <span
              className="glass-sm text-primary flex h-16 w-16 items-center justify-center rounded-full shadow-[0_0_24px_rgba(0,180,216,0.22)]"
              aria-hidden="true"
            >
              {isFilteredEmptyState ? (
                <FilterX size={30} />
              ) : (
                <CalendarClock size={30} />
              )}
            </span>

            <div className="gap-xs flex flex-col items-center">
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
                {isFilteredEmptyState
                  ? "Filtered timeline"
                  : "Timeline onboarding"}
              </p>
              <h3 className="font-display text-foreground text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                {isFilteredEmptyState
                  ? "No events match these filters"
                  : "No health history yet"}
              </h3>
              <p className="text-foreground-secondary max-w-md text-sm leading-relaxed">
                {isFilteredEmptyState
                  ? `We could not find timeline events for ${activeFilterLabel}. Try resetting filters or widening the date range to see more history.`
                  : "Your timeline will turn visits, labs, prescriptions, vaccines, and uploaded records into one clear health story for you and your family."}
              </p>
            </div>

            <div className="gap-sm flex flex-col items-center sm:flex-row">
              {isFilteredEmptyState ? (
                <>
                  <Button asChild variant="primary" size="md">
                    <Link href={ROUTES.timeline}>
                      <RotateCcw size={16} aria-hidden="true" />
                      Reset filters
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="md">
                    <Link href={uploadsHref({ startUpload: true })}>
                      <Upload size={16} aria-hidden="true" />
                      Upload record
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="primary" size="md">
                    <Link href={uploadsHref({ startUpload: true })}>
                      <Upload size={16} aria-hidden="true" />
                      Upload first record
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="md">
                    <Link
                      href={uploadsHref({ startUpload: true, type: "event" })}
                    >
                      <Plus size={16} aria-hidden="true" />
                      Add first health event
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>

          <div
            className="border-border/40 mt-2xl pt-lg gap-sm flex items-center justify-center border-t"
            aria-hidden="true"
          >
            <span className="bg-border/60 h-px flex-1" />
            <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
              What appears here
            </p>
            <span className="bg-border/60 h-px flex-1" />
          </div>

          <ul className="mt-lg gap-sm grid grid-cols-1 sm:grid-cols-3">
            {PREVIEW_TILES.map(({ id, icon: Icon, label, hint }) => (
              <li
                key={id}
                className="glass-sm gap-sm p-md flex flex-col items-center rounded-2xl text-center"
              >
                <span
                  className="glass-sm text-primary flex h-10 w-10 items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <p className="text-foreground text-sm font-semibold">{label}</p>
                <p className="text-muted-foreground text-xs leading-snug">
                  {hint}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
