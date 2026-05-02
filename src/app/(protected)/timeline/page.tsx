import { TimelineEventFeed } from "@/components/timeline/TimelineEventFeed";
import { TimelineHeader } from "@/components/timeline/TimelineHeader";
import { TimelineRefinePanel } from "@/components/timeline/TimelineRefinePanel";
import { TimelineViewSwitcher } from "@/components/timeline/TimelineViewSwitcher";
import { getTimelinePageData } from "@/components/timeline/timeline-data";

export default function TimelinePage() {
  const { profiles, timeframe, eraLabel, events, filters } =
    getTimelinePageData();

  return (
    <div className="bg-radial-accent-soft gap-2xl relative mx-auto flex w-full max-w-7xl flex-col">
      <TimelineHeader
        profiles={profiles}
        timeframe={timeframe}
        filters={filters}
      />
      <TimelineViewSwitcher />

      <section className="gap-xl grid xl:grid-cols-[minmax(0,1fr)_340px]">
        <main className="min-w-0">
          <TimelineEventFeed
            eraLabel={eraLabel}
            events={events}
            filters={filters}
            totalEventCount={events.length}
          />
        </main>

        <aside className="xl:sticky xl:top-[calc(var(--protected-topnav-height,4rem)+1rem)] xl:self-start">
          <TimelineRefinePanel timeframe={timeframe} filters={filters} />
        </aside>
      </section>
    </div>
  );
}
