import PageShell from "@/components/ui/PageShell";
import SectionCard from "@/components/ui/SectionCard";

export default function SettingsPage() {
  return (
    <PageShell
      kicker="Workspace"
      title="Settings"
      description="Account preferences, security, and notification settings."
      badge="Placeholder"
    >
      <div className="space-y-4">
        <SectionCard title="Profile">
          <p className="text-sm text-foreground-secondary">
            Update your name, email, phone number, and profile picture.
          </p>
        </SectionCard>

        <SectionCard title="Security">
          <p className="text-sm text-foreground-secondary">
            Change password, enable two-factor authentication, manage sessions.
          </p>
        </SectionCard>

        <SectionCard title="Notifications">
          <p className="text-sm text-foreground-secondary">
            Configure email and push notification preferences.
          </p>
        </SectionCard>

        <SectionCard title="Privacy">
          <p className="text-sm text-foreground-secondary">
            Data export, account deletion, and consent management.
          </p>
        </SectionCard>
      </div>
    </PageShell>
  );
}
