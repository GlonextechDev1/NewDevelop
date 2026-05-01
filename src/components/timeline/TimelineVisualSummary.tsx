import { Activity } from "lucide-react";

import type {
  TimelineInsightBar,
  TimelineVisualSummaryIcon,
} from "./timeline-data";

interface TimelineVisualSummaryProps {
  insightBars: TimelineInsightBar[];
  visualSummaryIcons: TimelineVisualSummaryIcon[];
}

export function TimelineVisualSummary({
  insightBars,
  visualSummaryIcons,
}: TimelineVisualSummaryProps) {
  return (
    <section
      className="glass p-lg rounded-3xl shadow-md"
      aria-labelledby="timeline-visual-summary-heading"
    >
      <div className="mb-md flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
            Visual Summary
          </p>
          <h2
            id="timeline-visual-summary-heading"
            className="font-display text-foreground mt-xs text-xl font-bold tracking-[-0.01em]"
          >
            Event density
          </h2>
        </div>
        <span
          className="glass-sm text-primary flex h-10 w-10 items-center justify-center rounded-full"
          aria-hidden="true"
        >
          <Activity size={20} />
        </span>
      </div>
      <div className="space-y-sm">
        {insightBars.map((bar) => (
          <div key={bar.id}>
            <div className="mb-xs text-foreground-secondary flex items-center justify-between text-xs font-medium">
              <span>{bar.label}</span>
              <span className="text-muted-foreground font-semibold">
                {bar.value}%
              </span>
            </div>
            <div
              className="bg-teal-pale h-2 overflow-hidden rounded-full"
              role="meter"
              aria-label={`${bar.label} event density`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={bar.value}
            >
              <div
                className={`h-full rounded-full ${bar.className}`}
                style={{ width: `${bar.value}%` }}
                aria-hidden="true"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-lg gap-sm grid grid-cols-3" aria-hidden="true">
        {visualSummaryIcons.map(({ id, icon: Icon }) => (
          <div
            key={id}
            className="glass-sm text-primary flex aspect-square items-center justify-center rounded-2xl"
          >
            <Icon size={24} aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
