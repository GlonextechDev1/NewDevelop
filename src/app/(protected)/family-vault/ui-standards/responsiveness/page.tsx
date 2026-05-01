import {
  Laptop,
  Monitor,
  MonitorSmartphone,
  Smartphone,
  Tablet,
} from "lucide-react";

import { FamilyVaultSectionHeader } from "@/components/family-vault/FamilyVaultLayout";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const BREAKPOINTS = [
  {
    title: "Desktop",
    range: "1440px and wider",
    body: "Full protected shell, rich card grids, profile right rail, and standards side navigation.",
    icon: Monitor,
  },
  {
    title: "Smaller laptop",
    range: "1024px to 1366px",
    body: "Most likely to reveal cramped sidebars, sticky rails, and dense two-column cards.",
    icon: Laptop,
  },
  {
    title: "Tablet",
    range: "768px to 1024px",
    body: "Stack complex panels, keep route pills scrollable, and avoid pseudo-desktop density.",
    icon: Tablet,
  },
  {
    title: "Mobile fallback",
    range: "360px to 430px",
    body: "No horizontal overflow, large tap targets, safe-area padding, readable cards, and fit-to-screen drawers.",
    icon: Smartphone,
  },
] as const;

const SURFACES = [
  "Family Vault landing",
  "Profile overview",
  "Profile section screens",
  "Independent transfer",
  "UI standards hub",
  "Create Profile drawer",
] as const;

export default function FamilyVaultResponsivenessStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="responsiveness">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-surface-mint/50 to-secondary/10">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div>
              <Badge variant="trust" dot className="mb-md">
                PD-954 baseline
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Week 2 screens across real breakpoints
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                This screen is the product-readable checkpoint for the
                responsiveness pass. It keeps device classes, key surfaces, and
                acceptance rules visible while the QA document records findings.
              </p>
            </div>
            <div className="flex items-center justify-center rounded-3xl border border-border/70 bg-card/80 p-lg">
              <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-secondary/10 text-secondary ring-1 ring-secondary/15">
                <MonitorSmartphone size={52} aria-hidden="true" />
              </span>
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Breakpoint checklist"
            description="Each device class gets a focused pass, but all share the same no-overflow, readable-hierarchy, and usable-action baseline."
          />
          <div className="grid gap-md md:grid-cols-2 2xl:grid-cols-4">
            {BREAKPOINTS.map((breakpoint) => {
              const Icon = breakpoint.icon;

              return (
                <Card key={breakpoint.title} className="border-border/70">
                  <CardContent className="flex h-full flex-col gap-sm p-lg">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary ring-1 ring-secondary/15">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {breakpoint.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {breakpoint.range}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-foreground-secondary">
                        {breakpoint.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <FamilyVaultSectionHeader
            title="Week 2 surfaces"
            description="These are the screens and components covered by the PD-954 QA matrix."
          />
          <Card>
            <CardContent className="grid gap-sm p-lg sm:grid-cols-2 xl:grid-cols-3">
              {SURFACES.map((surface) => (
                <div
                  key={surface}
                  className="rounded-2xl border border-border/70 bg-card px-md py-sm text-sm font-semibold text-foreground"
                >
                  {surface}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </FamilyVaultStandardsShell>
  );
}
