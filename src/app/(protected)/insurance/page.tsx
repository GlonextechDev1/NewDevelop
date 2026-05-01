import PageShell from "@/components/ui/PageShell";

export default function InsurancePage() {
  return (
    <PageShell
      kicker="Coverage"
      title="Insurance"
      description="Manage insurance information and claims."
      badge="Placeholder"
      plannedSections={[
        {
          title: "Insurance Plans",
          description: "Active insurance policies with carrier, plan type, and coverage details.",
        },
        {
          title: "Claims",
          description: "Submitted and pending insurance claims with status tracking.",
        },
        {
          title: "Documents",
          description: "Insurance cards, EOBs, and policy documents.",
        },
      ]}
    />
  );
}
