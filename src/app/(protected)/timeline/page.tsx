import PageShell from "@/components/ui/PageShell";
import SectionCard from "@/components/ui/SectionCard";

export default function TimelinePage() {
  return (
    <PageShell
      title="Timeline"
      description="Chronological view of all clinical events and records."
      badge="Placeholder"
    >
      <div className="space-y-4">
        <SectionCard title="Filters">
          <p className="text-sm text-foreground-secondary">
            Filter by family member, date range, event type, and provider.
          </p>
        </SectionCard>

        <SectionCard title="Event Feed">
          <p className="text-sm text-foreground-secondary">
            Vertical timeline of medical events, uploads, and provider
            interactions.
          </p>
        </SectionCard>
      </div>
    </PageShell>
  );
}
