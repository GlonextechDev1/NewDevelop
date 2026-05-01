import { Chrome, Keyboard, MonitorSmartphone, ShieldCheck } from "lucide-react";

import { FamilyVaultSectionHeader } from "@/components/family-vault/FamilyVaultLayout";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const TEST_AREAS = [
  {
    title: "Mobile / tablet / desktop",
    body: "Check header wrapping, side nav stacking, cards, route pills, and drawer max heights.",
    icon: MonitorSmartphone,
  },
  {
    title: "Keyboard-only",
    body: "Tab through route pills, field examples, drawer triggers, close paths, and CTA cards.",
    icon: Keyboard,
  },
  {
    title: "Browser spot-check",
    body: "Chrome and Edge required; Safari if available for drawer scroll and sticky nav behavior.",
    icon: Chrome,
  },
  {
    title: "Reduced motion",
    body: "Confirm no interaction depends on animation and transitions remain calm.",
    icon: ShieldCheck,
  },
] as const;

export default function FamilyVaultTestingStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="testing">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-card to-warning/10">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div>
              <Badge variant="warning" dot className="mb-md">
                PD-952 quality gate
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Refactor checks before release
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                Testing covers the new standards route family and the refactored
                production surfaces: create-profile fields, Family Vault grids,
                profile tabs, and shared drawers.
              </p>
            </div>
            <div className="rounded-3xl border border-border/70 bg-card/80 p-md">
              <div className="grid grid-cols-2 gap-sm">
                {TEST_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div
                      key={area.title}
                      className="flex aspect-square items-center justify-center rounded-2xl bg-warning/10 text-warning ring-1 ring-warning/15"
                    >
                      <Icon size={30} aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Manual matrix"
            description="The QA document mirrors these cards and captures the acceptance record."
          />
          <div className="grid gap-md md:grid-cols-2">
            {TEST_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <Card key={area.title} className="border-border/70">
                  <CardContent className="flex h-full gap-md p-lg">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-warning/10 text-warning ring-1 ring-warning/15">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {area.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                        {area.body}
                      </p>
                    </div>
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
