import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface FamilyVaultSectionHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function FamilyVaultSectionHeader({
  title,
  description,
  actions,
  className,
}: FamilyVaultSectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-md flex flex-col gap-sm sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}

export const familyVaultGridClass =
  "grid grid-cols-1 gap-md min-[400px]:grid-cols-2 lg:grid-cols-4";

export const familyVaultMetricGridClass =
  "grid grid-cols-1 gap-md min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
