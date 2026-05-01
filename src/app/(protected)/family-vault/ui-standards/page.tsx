import Link from "next/link";

import FamilyVaultStandardsShell from "@/components/family-vault/FamilyVaultStandardsShell";
import { FAMILY_VAULT_STANDARDS_SCREENS } from "@/components/family-vault/ui-standards-copy";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";

export default function FamilyVaultUiStandardsOverviewPage() {
  return (
    <FamilyVaultStandardsShell>
      <div className="grid gap-lg md:grid-cols-2 2xl:grid-cols-3">
        {FAMILY_VAULT_STANDARDS_SCREENS.map((screen) => {
          const Icon = screen.icon;

          return (
            <Link
              key={screen.id}
              href={ROUTES.familyVaultUiStandardsScreen(screen.id)}
              className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Card className="h-full overflow-hidden border-border/70 transition-all group-hover:-translate-y-0.5 group-hover:border-secondary/40 group-hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-md p-lg">
                  <div className="flex items-start justify-between gap-sm">
                    <span
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-2xl ring-1",
                        screen.accentClass,
                      )}
                    >
                      <Icon size={30} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface-mint px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
                      {screen.jira}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                      {screen.kicker}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-foreground">
                      {screen.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      {screen.summary}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </FamilyVaultStandardsShell>
  );
}
