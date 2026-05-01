import PageShell from "@/components/ui/PageShell";

interface ProviderUploadPageProps {
  params: Promise<{ token: string }>;
}

export default async function ProviderUploadPage({
  params,
}: ProviderUploadPageProps) {
  const { token } = await params;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-8 sm:py-12">
      <div className="w-full max-w-lg">
        <PageShell
          kicker="Secure transfer"
          title="Provider Upload"
          description={`Upload clinical records using token ${token}`}
          badge="Placeholder"
          plannedSections={[
            {
              title: "Token Validation",
              description: "Verify the upload token is valid and hasn't expired.",
            },
            {
              title: "Upload Form",
              description: "Drag-and-drop area for the provider to upload clinical documents.",
            },
            {
              title: "Confirmation",
              description: "Success message and upload receipt after submission.",
            },
          ]}
        />
      </div>
    </div>
  );
}
