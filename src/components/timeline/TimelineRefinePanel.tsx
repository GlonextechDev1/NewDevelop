import { CalendarDays, Check, Circle } from "lucide-react";

import { Badge } from "@/components/ui/Badge";

import type { TimelineFilterOption } from "./timeline-data";

interface TimelineRefinePanelProps {
  timeframe: string[];
  filters: TimelineFilterOption[];
}

export function TimelineRefinePanel({
  timeframe,
  filters,
}: TimelineRefinePanelProps) {
  return (
    <section
      className="glass p-lg rounded-3xl shadow-md"
      aria-labelledby="timeline-refine-heading"
    >
      <div className="mb-md flex items-center justify-between">
        <h2
          id="timeline-refine-heading"
          className="font-display text-foreground text-xl font-bold tracking-[-0.01em]"
        >
          Refine Timeline
        </h2>
        <button
          type="button"
          className="text-primary hover:text-primary-deep text-[11px] font-bold tracking-[0.1em] uppercase transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="gap-lg flex flex-col">
        <div>
          <p className="text-muted-foreground mb-sm text-[10px] font-bold tracking-[0.1em] uppercase">
            Timeframe
          </p>
          <div className="gap-sm grid sm:grid-cols-2 xl:grid-cols-2">
            {timeframe.map((label) => (
              <div
                key={label}
                className="glass-sm text-foreground gap-sm px-md py-sm flex items-center rounded-2xl text-sm font-medium"
              >
                <CalendarDays
                  size={16}
                  aria-hidden="true"
                  className="text-primary"
                />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-muted-foreground mb-sm text-[10px] font-bold tracking-[0.1em] uppercase">
            Event Classification
          </p>
          <div className="space-y-sm" role="list">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                aria-pressed={filter.active}
                disabled={filter.muted}
                className={
                  filter.active
                    ? "glass-sm border-primary/25 bg-primary/[0.06] px-md py-sm focus-visible:outline-primary flex w-full items-center justify-between rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    : "glass-sm border-border/40 px-md py-sm hover:border-primary/25 hover:bg-primary/[0.03] focus-visible:outline-primary disabled:hover:border-border/40 flex w-full items-center justify-between rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                }
              >
                <span
                  className={`gap-sm flex items-center text-sm font-medium ${
                    filter.muted ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {filter.active ? (
                    <span className="bg-primary flex h-5 w-5 items-center justify-center rounded-full text-white">
                      <Check size={13} aria-hidden="true" />
                    </span>
                  ) : (
                    <Circle size={20} aria-hidden="true" />
                  )}
                  {filter.label}
                </span>
                <Badge variant="outline" className="glass-sm">
                  <span className="sr-only">{filter.label} count: </span>
                  {filter.count}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
