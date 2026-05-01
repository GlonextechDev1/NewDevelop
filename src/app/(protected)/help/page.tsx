import PageShell from "@/components/ui/PageShell";

export default function HelpPage() {
  return (
    <PageShell
      kicker="Support"
      title="Help"
      description="FAQs, support resources, and contact information."
      badge="Placeholder"
      plannedSections={[
        {
          title: "FAQ",
          description: "Frequently asked questions about the platform and clinical records.",
        },
        {
          title: "Contact Support",
          description: "Submit a support ticket or reach the team via email and chat.",
        },
        {
          title: "Guides",
          description: "Step-by-step tutorials for common tasks like uploading and sharing records.",
        },
      ]}
    />
  );
}
