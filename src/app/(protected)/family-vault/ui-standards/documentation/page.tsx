import { BookOpen, ClipboardList, GitBranch, ShieldCheck } from "lucide-react";

import { FamilyVaultSectionHeader } from "@/components/family-vault/FamilyVaultLayout";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const DECISIONS = [
  {
    title: "Dedicated standards route family",
    body: "Each PD-947 subtask has a screen that acts as a product-readable reference and a QA target.",
    icon: BookOpen,
  },
  {
    title: "Shared primitives over demos",
    body: "Screens use and document reusable field, layout, route-pill, and drawer primitives that production surfaces also consume.",
    icon: GitBranch,
  },
  {
    title: "Manual QA as acceptance record",
    body: "The QA matrix captures device/browser/a11y checks without introducing a new e2e framework.",
    icon: ClipboardList,
  },
] as const;

export default function FamilyVaultDocumentationStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="documentation">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-surface-mint/40 to-accent/10">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div>
              <Badge variant="trust" dot className="mb-md">
                PD-953 close-out
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Standards that prevent UI drift
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                PD-947 closes with a route map, implementation decisions, and a
                QA record so future Family Vault work can reuse the same
                component language instead of adding one-off patterns.
              </p>
            </div>
            <div className="flex items-center justify-center rounded-3xl border border-border/70 bg-card/80 p-lg">
              <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-accent/10 text-accent ring-1 ring-accent/15">
                <ShieldCheck size={52} aria-hidden="true" />
              </span>
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Decision summary"
            description="The architecture doc captures these standards in ADR-style bullets."
          />
          <div className="grid gap-md md:grid-cols-3">
            {DECISIONS.map((decision) => {
              const Icon = decision.icon;
              return (
                <Card key={decision.title} className="border-border/70">
                  <CardContent className="flex h-full flex-col gap-sm p-lg">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/15">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold text-foreground">
                      {decision.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-secondary">
                      {decision.body}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </FamilyVaultStandardsShell>
  );
}
