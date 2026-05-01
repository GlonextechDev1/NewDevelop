import { Compass, Keyboard, MousePointerClick, PanelsTopLeft } from "lucide-react";

import { FamilyVaultSectionHeader } from "@/components/family-vault/FamilyVaultLayout";
import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { getOrderedProfileSections } from "@/components/profile-detail/section-registry";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import RoutePillNav from "@/components/ui/RoutePillNav";
import { ROUTES } from "@/config/routes";

const TAB_RULES = [
  {
    title: "Route-backed, not ARIA tabs",
    body: "Each pill is a real link to a screen. Do not use tablist semantics unless content switches in place.",
    icon: PanelsTopLeft,
  },
  {
    title: "One active item",
    body: "The current route owns aria-current='page'. Overview can include approved nested flows.",
    icon: MousePointerClick,
  },
  {
    title: "Keyboard and overflow",
    body: "Horizontal overflow stays scrollable; each link keeps a visible focus ring and a 40px+ tap area.",
    icon: Keyboard,
  },
] as const;

export default function FamilyVaultTabStandardsPage() {
  const previewProfileId = "profile-preview";
  const sections = getOrderedProfileSections();
  const items = [
    {
      href: ROUTES.familyVaultProfile(previewProfileId),
      label: "Overview",
      active: true,
    },
    ...sections.map((section) => ({
      href: ROUTES.familyVaultProfileSection(previewProfileId, section.id),
      label: section.label,
    })),
  ];

  return (
    <FamilyVaultStandardsShell activeId="tabs">
      <div className="flex flex-col gap-xl">
        <Card className="overflow-hidden bg-gradient-to-br from-card via-surface-mint/60 to-card">
          <CardContent className="grid gap-lg p-lg lg:grid-cols-[minmax(0,1fr)_320px] lg:p-xl">
            <div>
              <Badge variant="trust" dot className="mb-md">
                PD-950 route shell
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Tabs are screen navigation
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
                Profile workspace tabs are Next.js routes driven by the section
                registry. The shared `RoutePillNav` keeps active, focus, and
                overflow behavior consistent wherever Family Vault needs route
                pills.
              </p>
            </div>
            <div className="flex items-center justify-center rounded-3xl border border-border/70 bg-card/80 p-lg">
              <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-secondary/10 text-secondary ring-1 ring-secondary/15">
                <Compass size={52} aria-hidden="true" />
              </span>
            </div>
          </CardContent>
        </Card>

        <section>
          <FamilyVaultSectionHeader
            title="Live route-pill preview"
            description="The same primitive is now used by the profile workspace tab shell."
          />
          <Card>
            <CardContent className="p-lg">
              <RoutePillNav
                items={items}
                label="Profile areas preview"
                className="mb-0"
              />
            </CardContent>
          </Card>
        </section>

        <section>
          <FamilyVaultSectionHeader
            title="Behavior rules"
            description="Use these rules before introducing another Family Vault tab-like surface."
          />
          <div className="grid gap-md md:grid-cols-3">
            {TAB_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <Card key={rule.title} className="border-border/70">
                  <CardContent className="flex h-full flex-col gap-sm p-lg">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary ring-1 ring-secondary/15">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold text-foreground">
                      {rule.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-secondary">
                      {rule.body}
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
