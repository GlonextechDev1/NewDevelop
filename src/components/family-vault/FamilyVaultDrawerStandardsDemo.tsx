"use client";

import { PanelTop } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";

const WIDTHS = [
  {
    id: "sm",
    title: "Small",
    description: "Confirmations, focused settings, short read-only details.",
  },
  {
    id: "md",
    title: "Medium",
    description: "Default explanatory drawers like Release Key detail.",
  },
  {
    id: "lg",
    title: "Large",
    description: "Multi-step Family Vault forms like Create Profile.",
  },
] as const;

export default function FamilyVaultDrawerStandardsDemo() {
  const [openWidth, setOpenWidth] = useState<(typeof WIDTHS)[number]["id"] | null>(
    null,
  );
  const active = WIDTHS.find((item) => item.id === openWidth);

  return (
    <>
      <div className="grid gap-md md:grid-cols-3">
        {WIDTHS.map((item) => (
          <Card key={item.id} className="border-border/70">
            <CardContent className="flex h-full flex-col gap-sm p-lg">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                <PanelTop size={28} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  {item.title} drawer
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                  {item.description}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                className="mt-auto"
                onClick={() => setOpenWidth(item.id)}
              >
                Preview {item.id}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Drawer
        open={openWidth !== null}
        onClose={() => setOpenWidth(null)}
        width={openWidth ?? "md"}
        title={active ? `${active.title} drawer` : "Drawer"}
        description={active?.description}
      >
        <div className="flex flex-col gap-md p-lg">
          <p className="text-sm leading-relaxed text-foreground-secondary">
            This preview uses the same `Drawer` primitive as the Create Profile
            wizard and Release Key detail. Escape, backdrop click, close button,
            focus trap, and focus return all route through one component.
          </p>
          <div className="rounded-2xl border border-border/70 bg-surface-mint/60 p-md">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Standard body spacing
            </p>
            <p className="mt-2 text-sm text-foreground">
              Use `p-lg` inside drawer content unless a form step owns a clearly
              separated header/body/footer layout.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-sm border-t border-border/60 pt-md">
            <Button type="button" variant="ghost" onClick={() => setOpenWidth(null)}>
              Cancel
            </Button>
            <Button type="button" onClick={() => setOpenWidth(null)}>
              Done
            </Button>
          </div>
        </div>
      </Drawer>
    </>
  );
}
