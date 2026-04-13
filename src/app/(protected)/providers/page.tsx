import PageShell from "@/components/ui/PageShell";
import SectionCard from "@/components/ui/SectionCard";

export default function ProvidersPage() {
  return (
    <PageShell
      title="Providers"
      description="Manage your connected healthcare providers."
      badge="Placeholder"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <SectionCard
          title="Connected Providers"
          headerActions={
            <span className="text-xs text-text-mid">0 connected</span>
          }
        >
          <p className="text-sm text-text-mid">
            List of linked healthcare providers with contact info and shared
            records count.
          </p>
        </SectionCard>

        <SectionCard title="Add Provider">
          <p className="text-sm text-text-mid">
            Search and connect to a new healthcare provider.
          </p>
        </SectionCard>

        <SectionCard
          title="Pending Invitations"
          footer={
            <p className="text-xs text-text-gray">
              Invitations expire after 14 days.
            </p>
          }
        >
          <p className="text-sm text-text-mid">
            Providers who have been invited but haven&apos;t accepted yet.
          </p>
        </SectionCard>
      </div>
    </PageShell>
  );
}
