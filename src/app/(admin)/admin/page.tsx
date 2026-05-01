import PageShell from "@/components/ui/PageShell";

export default function AdminPage() {
  return (
    <PageShell
      kicker="Operations"
      title="Admin Panel"
      description="System administration and user management."
      badge="Placeholder"
      plannedSections={[
        {
          title: "User Management",
          description: "View, search, and manage registered users and their roles.",
        },
        {
          title: "System Health",
          description: "API status, database connections, and background job monitoring.",
        },
        {
          title: "Audit Log",
          description: "System-wide activity log for security and compliance review.",
        },
        {
          title: "Configuration",
          description: "Feature flags, system settings, and environment configuration.",
        },
      ]}
    />
  );
}
