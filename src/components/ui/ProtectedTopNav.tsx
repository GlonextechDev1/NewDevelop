import { Bell, MoreHorizontal, Search, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/logo.svg";
import { ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";

const iconBtn =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text-mid transition-colors hover:bg-teal-pale hover:text-teal-dark";

/**
 * Static prototype top bar for the protected app shell (PD-190). Not wired to
 * real search, notifications, or account APIs — placeholders only.
 *
 * **Regions (left → right):**
 * - **Logo** — `logo.svg` + “P-P NEXUS” (text hidden below `sm` to save width; link has `aria-label`).
 * - **Search** — Read-only field with icon (`md+`). Below `md`, a search icon button stands in for the same slot.
 * - **Notifications** — Bell icon button, no action.
 * - **Ellipsis** — More-horizontal icon button, no action.
 * - **Avatar** — Circular teal badge with user icon, no action.
 *
 * **Conventions:** All non-logo controls use `type="button"` and explicit
 * `aria-label` values ending in “(placeholder)” where applicable. Replace
 * this component when implementing real global search and account menus.
 */
export default function ProtectedTopNav() {
  return (
    <header
      className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-bg-white px-3 sm:gap-3 sm:px-6"
      role="banner"
    >
      <Link
        href={ROUTES.dashboard}
        className="flex min-w-0 shrink-0 items-center gap-2 rounded-lg outline-offset-2"
        aria-label="P-P NEXUS home"
      >
        <Image
          src={logo}
          alt=""
          width={28}
          height={28}
          className="shrink-0"
          priority
        />
        <span className="hidden truncate text-sm font-extrabold tracking-wider text-teal-dark sm:inline">
          P-P NEXUS
        </span>
      </Link>

      <div className="relative hidden min-w-0 flex-1 md:block">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-gray"
          aria-hidden
        />
        <input
          type="search"
          readOnly
          tabIndex={-1}
          placeholder="Search records, providers…"
          aria-label="Search (placeholder)"
          className={cn(
            "w-full max-w-xl rounded-lg border border-border bg-bg-page py-2 pr-3 pl-9 text-sm text-text-dark",
            "placeholder:text-text-gray",
            "outline-none",
          )}
        />
      </div>

      <button
        type="button"
        aria-label="Search (placeholder)"
        className={cn(iconBtn, "md:hidden")}
      >
        <Search className="size-[18px]" strokeWidth={2} />
      </button>

      <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
        <button
          type="button"
          aria-label="Notifications (placeholder)"
          className={iconBtn}
        >
          <Bell className="size-[18px]" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="More options (placeholder)"
          className={iconBtn}
        >
          <MoreHorizontal className="size-[18px]" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="Account (placeholder)"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-pale text-teal-dark transition-colors hover:bg-teal-mid/20"
        >
          <User className="size-[18px]" strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
