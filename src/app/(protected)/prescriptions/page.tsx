import PageShell from "@/components/ui/PageShell";

export default function PrescriptionsPage() {
  return (
    <PageShell
      kicker="Medications"
      title="Prescriptions"
      description="View and manage prescription records."
      badge="Placeholder"
      plannedSections={[
        {
          title: "Active Prescriptions",
          description: "Current medications with dosage, frequency, prescribing provider, and refill dates.",
        },
        {
          title: "Prescription History",
          description: "Archive of past prescriptions sorted by date and family member.",
        },
        {
          title: "Refill Reminders",
          description: "Upcoming refill dates and medication reminders.",
        },
      ]}
    />
  );
}
