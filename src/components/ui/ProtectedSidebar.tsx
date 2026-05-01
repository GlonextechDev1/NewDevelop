"use client";

import { Phone, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAVIGATION } from "@/config/navigation";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";

interface ProtectedSidebarProps {
  onNavigate?: () => void;
}

export default function ProtectedSidebar({
  onNavigate,
}: ProtectedSidebarProps) {
  const pathname = usePathname() ?? "";

  const allItems = NAVIGATION.flatMap((group) =>
    group.items.filter((item) => !item.hidden),
  );

  return (
    <div className="flex h-full flex-col">
      <Link
        href={ROUTES.dashboard}
        className="mb-lg block shrink-0 px-tight"
        onClick={onNavigate}
      >
        <span className="text-base font-extrabold tracking-wider text-secondary">
          P-P Nexus
        </span>
        <span className="mt-px block text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Ethereal Guardian
        </span>
      </Link>

      <div className="mb-md rounded-lg border border-border/70 bg-surface-mint/40 p-tight">
        <p className="text-[9px] font-bold uppercase tracking-widest text-secondary">
          Guardian
        </p>
        <p className="text-[11px] font-semibold text-foreground">Elite verified</p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">Full vault access</p>
      </div>

      <nav className="flex min-h-0 flex-1 flex-col gap-px overflow-y-auto pr-0.5">
        {allItems.map(({ label, href, icon: Icon, badge }) => {
          const active =
            pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-sm rounded-r-lg border-l-[3px] py-2.5 pl-3 pr-tight text-sm font-medium transition-colors",
                active
                  ? "border-secondary bg-surface-mint text-secondary"
                  : "border-transparent text-foreground-secondary hover:border-secondary/25 hover:bg-teal-pale/40 hover:text-secondary",
              )}
            >
              <Icon size={16} className="shrink-0 opacity-70" />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="rounded-full bg-surface-mint px-sm py-xs text-[10px] font-bold text-secondary ring-1 ring-inset ring-secondary/10">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto shrink-0 border-t border-border pt-md">
        <button
          type="button"
          className="mb-md flex w-full items-center justify-center gap-sm rounded-pill bg-error px-tight py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-error/90"
        >
          <Phone size={14} />
          Emergency access
        </button>

        <div className="flex items-center gap-sm px-tight pb-xs">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-pale text-secondary">
            <User size={14} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground">
              Bruno Silva
            </p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Patient #8821
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
