import PageShell from "@/components/ui/PageShell";

interface RequestDetailPageProps {
  params: Promise<{ requestId: string }>;
}

export default async function RequestDetailPage({
  params,
}: RequestDetailPageProps) {
  const { requestId } = await params;

  return (
    <PageShell
      kicker="Records request"
      title="Request Detail"
      description={`Viewing request ${requestId}`}
      badge="Placeholder"
      breadcrumbs={[
        { label: "Requests", href: "/requests" },
        { label: "Detail" },
      ]}
      plannedSections={[
        {
          title: "Request Status",
          description: "Current status, provider info, submission date, and expected response.",
        },
        {
          title: "Request Details",
          description: "Requested records, family member, reason, and any notes.",
        },
        {
          title: "Activity Log",
          description: "Timeline of status changes, messages, and provider responses.",
        },
        {
          title: "Received Documents",
          description: "Files uploaded by the provider in response to this request.",
        },
      ]}
    />
  );
}
