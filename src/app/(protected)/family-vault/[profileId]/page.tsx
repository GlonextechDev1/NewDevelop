import PageShell from "@/components/ui/PageShell";

interface ProfilePageProps {
  params: Promise<{ profileId: string }>;
}

export default async function FamilyVaultProfilePage({
  params,
}: ProfilePageProps) {
  const { profileId } = await params;

  return (
    <PageShell
      title="Member Profile"
      description={`Viewing health profile ${profileId}`}
      badge="Placeholder"
      breadcrumbs={[
        { label: "Family Vault", href: "/family-vault" },
        { label: "Profile" },
      ]}
      plannedSections={[
        {
          title: "Personal Information",
          description: "Name, date of birth, blood type, allergies, and emergency contacts.",
        },
        {
          title: "Medical Records",
          description: "Uploaded clinical documents sorted by date and category.",
        },
        {
          title: "Health Timeline",
          description: "Chronological view of this member's medical events.",
        },
        {
          title: "Shared Access",
          description: "Providers and family members with access to this profile.",
        },
      ]}
    />
  );
}
