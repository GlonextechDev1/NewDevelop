import Link from "next/link";

import { cn } from "@/lib/utils";

export interface RoutePillNavItem {
  href: string;
  label: string;
  active?: boolean;
}

interface RoutePillNavProps {
  items: RoutePillNavItem[];
  label: string;
  className?: string;
}

export default function RoutePillNav({
  items,
  label,
  className,
}: RoutePillNavProps) {
  return (
    <div
      className={cn(
        "mb-lg overflow-x-auto border-b border-border/80 pb-px",
        className,
      )}
    >
      <nav className="flex min-w-0 gap-xs pb-sm" aria-label={label}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 max-w-[220px] shrink-0 items-center truncate rounded-full px-md py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              item.active
                ? "bg-surface-mint font-semibold text-secondary"
                : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
