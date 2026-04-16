import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-md py-tight sm:px-lg">
        <span className="text-sm font-extrabold tracking-wider text-secondary">
          P-P NEXUS
        </span>
        <Badge variant="warning" className="ml-sm">Admin</Badge>
      </header>
      <main className="mx-auto max-w-5xl p-md sm:p-lg">{children}</main>
    </div>
  );
}
