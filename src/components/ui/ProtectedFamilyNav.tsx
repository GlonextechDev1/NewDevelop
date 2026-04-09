"use client";

import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FAMILY_NAV_MAX_VISIBLE,
  isNavGroupActive,
  NAVIGATION,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * Static prototype horizontal “family” navigation (PD-194). Renders the first
 * {@link FAMILY_NAV_MAX_VISIBLE} groups from `NAVIGATION` as links (label =
 * group title, href = first visible item in the group). Remaining groups are
 * not listed inline; use the trailing overflow control (non-functional
 * placeholder) for a future “more families” menu.
 *
 * **Scrolling:** The primary row is `overflow-x-auto` with scrollbars hidden
 * for a clean bar; content remains scrollable via touch/trackpad on narrow
 * widths or long labels.
 *
 * **Active state:** Driven by `usePathname` and {@link isNavGroupActive} so
 * nested routes (e.g. `/family-vault/[id]`) keep the correct family highlighted.
 *
 * **Customization:** Change `FAMILY_NAV_MAX_VISIBLE` or `NAVIGATION` order in
 * `navigation.ts`; replace the overflow `<button>` when implementing a real menu.
 */
export default function ProtectedFamilyNav() {
  const pathname = usePathname() ?? "";
  const primaryGroups = NAVIGATION.slice(0, FAMILY_NAV_MAX_VISIBLE);
  const overflowGroups = NAVIGATION.slice(FAMILY_NAV_MAX_VISIBLE);

  return (
    <div className="flex min-h-12 shrink-0 items-stretch border-b border-border bg-bg-white">
      <div
        className="flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="navigation"
        aria-label="Family navigation"
      >
        <div className="flex min-h-12 min-w-min items-stretch gap-0.5 px-2 py-1 sm:gap-1 sm:px-4">
          {primaryGroups.map((group) => {
            const first = group.items.find((item) => !item.hidden);
            if (!first) return null;
            const active = isNavGroupActive(group, pathname);
            return (
              <Link
                key={group.label}
                href={first.href}
                className={cn(
                  "flex shrink-0 items-center self-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-teal-pale text-teal-dark shadow-sm"
                    : "text-text-mid hover:bg-teal-pale/70 hover:text-teal-dark",
                )}
              >
                {group.label}
              </Link>
            );
          })}
        </div>
      </div>

      {overflowGroups.length > 0 && (
        <div className="flex shrink-0 items-center border-l border-border bg-bg-white px-2 sm:px-3">
          <button
            type="button"
            aria-label={`More navigation (${overflowGroups.length} items, placeholder)`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-text-mid transition-colors hover:bg-teal-pale hover:text-teal-dark"
          >
            <MoreHorizontal className="size-4 shrink-0" />
            <span className="hidden sm:inline">More</span>
          </button>
        </div>
      )}
    </div>
  );
}
