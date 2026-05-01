import { Send } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import PageShell from "@/components/ui/PageShell";

export default function RequestsPage() {
  return (
    <PageShell
      kicker="Records access"
      title="Requests"
      description="Track and manage records requests to healthcare providers."
    >
      <EmptyState
        icon={Send}
        title="No requests yet"
        message="Request medical records from your healthcare providers. We'll track the status and notify you when they arrive."
        ctaLabel="New Request"
        ctaHref="/requests/new"
      />
    </PageShell>
  );
}
