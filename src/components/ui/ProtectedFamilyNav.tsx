"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  FAMILY_NAV_MAX_VISIBLE,
  isNavGroupActive,
  type NavGroup,
  NAVIGATION,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

/* ── Sub-menu dropdown for groups with 2+ visible items ────────────────── */

function NavGroupDropdown({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const active = isNavGroupActive(group, pathname);
  const visibleItems = group.items.filter((i) => !i.hidden);
  const FirstIcon = visibleItems[0]?.icon;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex shrink-0 touch-manipulation items-center gap-xs whitespace-nowrap rounded-full px-md py-2 text-sm font-semibold transition-colors",
          active
            ? "bg-surface-mint text-secondary ring-1 ring-inset ring-secondary/10"
            : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
        )}
      >
        {FirstIcon && (
          <FirstIcon size={14} className="shrink-0 opacity-70" />
        )}
        {group.label}
        <ChevronDown
          size={12}
          className={cn(
            "shrink-0 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-orientation="vertical"
            initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
            className="absolute left-0 top-[calc(100%+4px)] z-[60] w-[min(240px,calc(100vw-2rem))] rounded-lg border border-border bg-card py-xs shadow-lg"
          >
            {visibleItems.map(({ label, href, icon: Icon, badge }) => {
              const itemActive =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex w-full items-center gap-sm px-tight py-sm text-left text-sm font-medium transition-colors",
                    itemActive
                      ? "bg-surface-mint text-secondary"
                      : "text-foreground hover:bg-teal-pale/50",
                  )}
                >
                  <Icon size={14} className="shrink-0 opacity-60" />
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className="rounded-full bg-teal-pale px-sm py-xs text-[10px] font-bold text-secondary">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Overflow "More" dropdown for groups beyond the visible cap ─────────── */

function OverflowMenu({
  groups,
  pathname,
}: {
  groups: NavGroup[];
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const anyActive = groups.some((g) => isNavGroupActive(g, pathname));

  return (
    <div className="relative flex shrink-0 items-center" ref={wrapRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-9 items-center gap-xs rounded-full px-sm text-sm font-semibold transition-colors",
          anyActive
            ? "bg-surface-mint text-secondary ring-1 ring-inset ring-secondary/10"
            : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
        )}
      >
        <MoreHorizontal className="size-4 shrink-0" />
        <span className="hidden sm:inline">More</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
            className="absolute right-0 top-[calc(100%+4px)] z-[60] w-[min(260px,calc(100vw-2rem))] rounded-lg border border-border bg-card py-xs shadow-lg"
          >
            {groups.map((group) => {
              const visibleItems = group.items.filter((i) => !i.hidden);
              return (
                <div key={group.label}>
                  <p className="px-tight pb-xs pt-sm text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </p>
                  {visibleItems.map(({ label, href, icon: Icon, badge }) => {
                    const itemActive =
                      pathname === href || pathname.startsWith(`${href}/`);
                    return (
                      <Link
                        key={href}
                        href={href}
                        role="menuitem"
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex w-full items-center gap-sm px-tight py-sm text-left text-sm font-medium transition-colors",
                          itemActive
                            ? "bg-surface-mint text-secondary"
                            : "text-foreground hover:bg-teal-pale/50",
                        )}
                      >
                        <Icon
                          size={14}
                          className="shrink-0 opacity-60"
                        />
                        <span className="flex-1">{label}</span>
                        {badge && (
                          <span className="rounded-full bg-teal-pale px-sm py-xs text-[10px] font-bold text-secondary">
                            {badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main horizontal nav ───────────────────────────────────────────────── */

export default function ProtectedFamilyNav() {
  const pathname = usePathname() ?? "";
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  const primaryGroups = NAVIGATION.slice(0, FAMILY_NAV_MAX_VISIBLE);
  const overflowGroups = NAVIGATION.slice(FAMILY_NAV_MAX_VISIBLE);

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const el = activeRef.current;
      const left = el.offsetLeft - container.offsetLeft - 12;
      container.scrollTo({ left, behavior: "smooth" });
    }
  }, [pathname]);

  return (
    <div
      className="relative z-20 flex min-h-11 shrink-0 items-stretch border-b pl-[max(0px,env(safe-area-inset-left))] pr-[max(0px,env(safe-area-inset-right))]"
      style={{
        background: "color-mix(in srgb, var(--color-card) 72%, transparent)",
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        borderColor: "color-mix(in srgb, var(--color-border) 40%, transparent)",
      }}
    >
      <div
        ref={scrollRef}
        className="flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="navigation"
        aria-label="Primary navigation"
      >
        <div className="flex min-h-11 min-w-min items-stretch gap-xs px-sm py-xs sm:gap-sm sm:px-md">
          {primaryGroups.map((group) => {
            const visibleItems = group.items.filter((i) => !i.hidden);
            if (visibleItems.length === 0) return null;

            if (visibleItems.length === 1) {
              const item = visibleItems[0]!;
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={group.label}
                  ref={active ? activeRef : undefined}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 touch-manipulation items-center gap-xs self-center whitespace-nowrap rounded-full px-md py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-surface-mint text-secondary ring-1 ring-inset ring-secondary/10"
                      : "text-foreground-secondary hover:bg-teal-pale/60 hover:text-secondary",
                  )}
                >
                  <Icon size={14} className="shrink-0 opacity-70" />
                  {item.label}
                </Link>
              );
            }

            return (
              <NavGroupDropdown
                key={group.label}
                group={group}
                pathname={pathname}
              />
            );
          })}
        </div>
      </div>

      {overflowGroups.length > 0 && (
        <div className="flex shrink-0 items-center border-l px-sm sm:px-tight" style={{ borderColor: "color-mix(in srgb, var(--color-border) 40%, transparent)" }}>
          <OverflowMenu groups={overflowGroups} pathname={pathname} />
        </div>
      )}
    </div>
  );
}
