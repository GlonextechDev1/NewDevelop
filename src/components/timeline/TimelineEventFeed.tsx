import {
  CalendarClock,
  FlaskConical,
  Pill,
  Stethoscope,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { ROUTES } from "@/config/routes";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { TimelineEventCard } from "./TimelineEventCard";
import type { TimelineEvent } from "./timeline-data";

interface TimelineEventFeedProps {
  eraLabel: string;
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

export function TimelineEventFeed({
  eraLabel,
  events,
}: TimelineEventFeedProps) {
  const hasEvents = events.length > 0;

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
        <div className="relative" role="list">
          {/* Vertical spine, anchored under the node column on sm+. */}
          <span
            className="from-accent/55 via-primary/30 to-primary/10 absolute top-6 bottom-6 left-[11px] hidden w-px bg-gradient-to-b shadow-[0_0_16px_rgba(0,180,216,0.22)] sm:block"
            aria-hidden="true"
          />

          <div className="space-y-lg">
            {events.map((event) => (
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
              <CalendarClock size={30} />
            </span>

            <div className="gap-xs flex flex-col items-center">
              <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
                Timeline preview
              </p>
              <h3 className="font-display text-foreground text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                No timeline events in view
              </h3>
              <p className="text-foreground-secondary max-w-md text-sm leading-relaxed">
                Selected entries are hidden from this preview. Sync or upload a
                record to start building your health spine.
              </p>
            </div>

            <div className="gap-sm flex flex-col items-center sm:flex-row">
              <Button asChild variant="primary" size="md">
                <Link href={ROUTES.uploads}>
                  <Upload size={16} aria-hidden="true" />
                  Upload a record
                </Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link href={ROUTES.familyVault}>Open vault</Link>
              </Button>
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
