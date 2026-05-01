import type { ReactNode } from "react";

import QueryProvider from "@/components/providers/QueryProvider";
import ProtectedShell from "@/components/ui/ProtectedShell";

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <QueryProvider>
      <ProtectedShell>{children}</ProtectedShell>
    </QueryProvider>
  );
}
