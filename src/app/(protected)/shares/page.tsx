import { Share2 } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import PageShell from "@/components/ui/PageShell";

export default function SharesPage() {
  return (
    <PageShell
      kicker="Access"
      title="Shares"
      description="View and manage records shared with others."
    >
      <EmptyState
        icon={Share2}
        title="No active shares"
        message="When you share records with healthcare providers or family members, they'll appear here with access details and expiry dates."
      />
    </PageShell>
  );
}
