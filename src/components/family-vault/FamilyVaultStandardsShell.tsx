import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import PageShell from "@/components/ui/PageShell";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";

import {
  FAMILY_VAULT_STANDARDS_OVERVIEW,
  FAMILY_VAULT_STANDARDS_SCREENS,
  type FamilyVaultStandardsScreenId,
  getFamilyVaultStandardsScreen,
} from "./ui-standards-copy";

interface FamilyVaultStandardsShellProps {
  activeId?: FamilyVaultStandardsScreenId;
  children: ReactNode;
}

export default function FamilyVaultStandardsShell({
  activeId,
  children,
}: FamilyVaultStandardsShellProps) {
  const active = activeId ? getFamilyVaultStandardsScreen(activeId) : null;
  const Icon = active?.icon ?? FAMILY_VAULT_STANDARDS_OVERVIEW.heroIcon;
  const title = active?.title ?? FAMILY_VAULT_STANDARDS_OVERVIEW.title;
  const description =
    active?.summary ?? FAMILY_VAULT_STANDARDS_OVERVIEW.description;
  const kicker = active?.kicker ?? FAMILY_VAULT_STANDARDS_OVERVIEW.kicker;
  const iconClass =
    active?.accentClass ?? "bg-trust/10 text-trust ring-trust/15";

  return (
    <PageShell
      kicker={kicker}
      title={title}
      description={description}
      breadcrumbs={[
        { label: "Family vault", href: ROUTES.familyVault },
        { label: "UI standards", href: ROUTES.familyVaultUiStandards },
        ...(active ? [{ label: active.shortTitle }] : []),
      ]}
      maxWidth="7xl"
      actions={
        active ? (
          <Badge variant="trust" dot>
            {active.jira}
          </Badge>
        ) : undefined
      }
    >
      <div className="grid gap-xl xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <Card className="overflow-hidden border-border/70 xl:sticky xl:top-[calc(var(--protected-topnav-height,4rem)+1rem)]">
            <CardContent className="flex flex-col gap-md p-md">
              <div className="flex items-center gap-sm rounded-2xl bg-surface-mint/70 p-sm">
                <span
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1",
                    iconClass,
                  )}
                >
                  <Icon size={26} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    PD-947
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    Refactor standards
                  </p>
                </div>
              </div>

              <nav
                aria-label="Family Vault UI standards"
                className="grid grid-cols-1 gap-xs sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col"
              >
                <Link
                  href={ROUTES.familyVaultUiStandards}
                  className={cn(
                    "flex min-h-11 items-center justify-between rounded-xl px-sm py-xs text-sm font-medium transition-colors",
                    !activeId
                      ? "bg-surface-mint text-secondary"
                      : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
                  )}
                >
                  Overview
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                {FAMILY_VAULT_STANDARDS_SCREENS.map((screen) => {
                  const ScreenIcon = screen.icon;
                  const href = ROUTES.familyVaultUiStandardsScreen(screen.id);
                  const current = activeId === screen.id;

                  return (
                    <Link
                      key={screen.id}
                      href={href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-sm rounded-xl px-sm py-xs text-sm font-medium transition-colors",
                        current
                          ? "bg-surface-mint text-secondary"
                          : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1",
                          screen.accentClass,
                        )}
                      >
                        <ScreenIcon size={16} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {screen.shortTitle}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {screen.jira}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </PageShell>
  );
}
