import {
  CalendarDays,
  Download,
  Filter,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";

import { uploadsHref } from "@/config/routes";
import { Button } from "@/components/ui/Button";

import { TimelineProfileChips } from "./TimelineProfileChips";
import type {
  TimelineFilterOption,
  TimelineProfileOption,
} from "./timeline-data";

interface TimelineHeaderProps {
  profiles: TimelineProfileOption[];
  timeframe: string[];
  filters: TimelineFilterOption[];
}

export function TimelineHeader({
  profiles,
  timeframe,
  filters,
}: TimelineHeaderProps) {
  const activeProfile =
    profiles.find((profile) => profile.active) ?? profiles[0];
  const activeCategories = filters.filter((filter) => filter.active);
  const categoryLabel =
    activeCategories.length > 0
      ? activeCategories.map((filter) => filter.label).join(", ")
      : "All categories";
  const dateRangeLabel =
    timeframe.length > 0 ? timeframe.join(" - ") : "Select date range";

  return (
    <header
      className="glass-sm p-lg rounded-3xl shadow-sm"
      aria-labelledby="timeline-page-title"
    >
      <div className="gap-lg flex flex-col">
        <div className="gap-md flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="gap-md flex flex-col sm:flex-row sm:items-center">
            <h1
              id="timeline-page-title"
              className="font-display text-foreground text-4xl font-extrabold tracking-[-0.025em] sm:text-5xl"
            >
              Timeline
            </h1>
            <div className="bg-border/70 hidden h-10 w-px sm:block" />
            <TimelineProfileChips profiles={profiles} />
          </div>

          <div
            className="gap-sm flex flex-col sm:flex-row sm:items-center"
            aria-label="Timeline actions"
          >
            <Button asChild size="md" className="w-full sm:w-auto">
              <Link href={uploadsHref({ startUpload: true })}>
                <Plus size={16} aria-hidden="true" />
                Add Health Event
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-center sm:w-auto"
              aria-label="Export timeline record"
            >
              <Download size={16} aria-hidden="true" />
              Export Record
            </Button>
          </div>
        </div>

        <div
          className="gap-sm grid md:grid-cols-3"
          role="group"
          aria-labelledby="timeline-filters-heading"
          aria-describedby="timeline-filters-description"
        >
          <div className="sr-only">
            <h2 id="timeline-filters-heading">Timeline filters</h2>
            <p id="timeline-filters-description">
              Filter controls are prepared for profile, date range, and category
              filtering. Current values are shown in each control.
            </p>
          </div>
          <button
            type="button"
            className="glass gap-sm px-md py-sm hover:border-primary/30 focus-visible:outline-primary flex min-w-0 items-center rounded-2xl border border-transparent text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label={`Profile filter: ${activeProfile?.label ?? "All profiles"}`}
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            <SlidersHorizontal
              size={16}
              className="text-primary shrink-0"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="text-muted-foreground block text-[10px] font-bold tracking-[0.1em] uppercase">
                Profile
              </span>
              <span className="text-foreground block truncate text-sm font-semibold">
                {activeProfile?.label ?? "All profiles"}
              </span>
            </span>
          </button>

          <button
            type="button"
            className="glass gap-sm px-md py-sm hover:border-primary/30 focus-visible:outline-primary flex min-w-0 items-center rounded-2xl border border-transparent text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label={`Date range filter: ${dateRangeLabel}`}
            aria-haspopup="dialog"
            aria-expanded="false"
          >
            <CalendarDays
              size={16}
              className="text-primary shrink-0"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="text-muted-foreground block text-[10px] font-bold tracking-[0.1em] uppercase">
                Date Range
              </span>
              <span className="text-foreground block truncate text-sm font-semibold">
                {dateRangeLabel}
              </span>
            </span>
          </button>

          <button
            type="button"
            className="glass gap-sm px-md py-sm hover:border-primary/30 focus-visible:outline-primary flex min-w-0 items-center rounded-2xl border border-transparent text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label={`Category filter: ${categoryLabel}`}
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            <Filter
              size={16}
              className="text-primary shrink-0"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="text-muted-foreground block text-[10px] font-bold tracking-[0.1em] uppercase">
                Category
              </span>
              <span className="text-foreground block truncate text-sm font-semibold">
                {categoryLabel}
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
