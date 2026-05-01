import { Focus, Keyboard, MousePointer2, PanelTop } from "lucide-react";

import FamilyVaultDrawerStandardsDemo from "@/components/family-vault/FamilyVaultDrawerStandardsDemo";
import { FamilyVaultSectionHeader } from "@/components/family-vault/FamilyVaultLayout";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

const BEHAVIORS = [
  {
    title: "Close paths",
    body: "Close button, Escape, and backdrop click all route through `onClose`.",
    icon: MousePointer2,
  },
  {
    title: "Focus management",
    body: "Focus moves into the panel, stays trapped, and returns to the opener.",
    icon: Focus,
  },
  {
    title: "Keyboard safety",
    body: "Tab loops inside the panel and buttons keep visible focus states.",
    icon: Keyboard,
  },
] as const;

export default function FamilyVaultDrawerStandardsPage() {
  return (
    <FamilyVaultStandardsShell activeId="modals-drawers">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-card to-teal-pale/50">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div>
              <Badge variant="trust" dot className="mb-md">
                PD-951 overlay system
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                One drawer contract for Family Vault
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                The shared Drawer now honors `sm`, `md`, and `lg` widths. The
                Create Profile wizard uses `lg`; Release Key detail keeps the
                default explanatory `md` size.
              </p>
            </div>
            <div className="flex items-center justify-center rounded-3xl border border-border/70 bg-card/80 p-lg">
              <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-primary/10 text-primary ring-1 ring-primary/15">
                <PanelTop size={52} aria-hidden="true" />
              </span>
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Interactive drawer sizes"
            description="Preview the shared width contract and close/focus behavior."
          />
          <FamilyVaultDrawerStandardsDemo />
        </section>

        <section>
          <FamilyVaultSectionHeader
            title="Behavior checklist"
            description="These invariants apply to every modal-like Family Vault surface."
          />
          <div className="grid gap-md md:grid-cols-3">
            {BEHAVIORS.map((behavior) => {
              const Icon = behavior.icon;
              return (
                <Card key={behavior.title} className="border-border/70">
                  <CardContent className="flex h-full flex-col gap-sm p-lg">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold text-foreground">
                      {behavior.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-secondary">
                      {behavior.body}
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
