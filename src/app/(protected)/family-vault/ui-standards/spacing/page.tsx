import { Grid3X3, Layers3, Ruler, Sparkles } from "lucide-react";

import {
  familyVaultGridClass,
  familyVaultMetricGridClass,
  FamilyVaultSectionHeader,
} from "@/components/family-vault";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const DENSITY = [
  {
    label: "Metric",
    use: "Small summaries and counts",
    className: "p-md",
  },
  {
    label: "Action",
    use: "Large tap targets with icon-led copy",
    className: "p-md lg:p-lg",
  },
  {
    label: "Section",
    use: "Longer profile or standards content",
    className: "p-lg xl:p-xl",
  },
] as const;

export default function FamilyVaultSpacingStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="spacing">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-surface-mint/50 to-card">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_340px] lg:p-xl">
            <div className="flex flex-col gap-md">
              <Badge variant="trust" dot className="w-fit">
                PD-948 foundation
              </Badge>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  One rhythm for cards, grids, and sections
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                  Family Vault screens now share section headers and grid
                  density classes so new surfaces inherit the same visual
                  cadence as the profile cards, quick actions, and metric rows.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-sm rounded-3xl border border-border/70 bg-card/80 p-md">
              {[Ruler, Grid3X3, Layers3].map((Icon, index) => (
                <div
                  key={index}
                  className="flex aspect-square items-center justify-center rounded-2xl bg-trust/10 text-trust ring-1 ring-trust/15"
                >
                  <Icon size={30} aria-hidden="true" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Section header contract"
            description="Use the same title, description, and optional actions layout before grids or product panels."
          />
          <Card>
            <CardContent className="p-lg">
              <FamilyVaultSectionHeader
                title="Family Profiles"
                description="Tap any profile to view their complete health world."
                actions={
                  <span className="rounded-full bg-surface-mint px-3 py-1.5 text-xs font-semibold text-secondary">
                    Example action
                  </span>
                }
                className="mb-0"
              />
            </CardContent>
          </Card>
        </section>

        <section>
          <FamilyVaultSectionHeader
            title="Card density presets"
            description="Keep common padding choices visible so new cards do not drift."
          />
          <div className={familyVaultGridClass}>
            {DENSITY.map((item) => (
              <Card key={item.label} className="border-border/70">
                <CardContent className={`flex h-full flex-col gap-sm ${item.className}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                    <Sparkles size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                      {item.use}
                    </p>
                  </div>
                  <code className="mt-auto rounded-lg bg-muted/40 px-2 py-1 text-[11px] text-muted-foreground">
                    {item.className}
                  </code>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <FamilyVaultSectionHeader
            title="Grid rhythm"
            description="Metric rows and action/profile grids use shared class constants."
          />
          <div className="grid gap-md">
            <Card>
              <CardContent className="p-lg">
                <p className="mb-sm text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Metric grid
                </p>
                <div className={familyVaultMetricGridClass}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <div
                      key={index}
                      className="h-20 rounded-2xl border border-border/70 bg-surface-mint/60"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-lg">
                <p className="mb-sm text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Action/profile grid
                </p>
                <div className={familyVaultGridClass}>
                  {Array.from({ length: 4 }, (_, index) => (
                    <div
                      key={index}
                      className="h-28 rounded-2xl border border-border/70 bg-card shadow-sm"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </FamilyVaultStandardsShell>
  );
}
