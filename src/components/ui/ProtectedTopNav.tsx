"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  MoreVertical,
  Search,
  Settings,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import logo from "@/assets/logo.svg";
import { SearchInput } from "@/components/ui/SearchInput";
import { ROUTES } from "@/config/routes";
import { getProtectedPageTitle } from "@/lib/page-title";
import { cn, getInitials } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";

/* ── Shared ────────────────────────────────────────────────────────────── */

const iconBtn =
  "relative inline-flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-lg text-foreground-secondary transition-colors hover:bg-white/40 hover:text-secondary";

/* ── Mobile search overlay ─────────────────────────────────────────────── */

function MobileSearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();
  const stableClose = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") stableClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, stableClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-30 flex items-center gap-sm px-tight sm:px-lg"
          style={{
            background:
              "color-mix(in srgb, var(--color-card) 88%, transparent)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
          }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <SearchInput
            ref={inputRef}
            placeholder="Search records, providers…"
            aria-label="Search"
            className="flex-1 border-border bg-white/70 shadow-sm"
          />
          <button
            type="button"
            aria-label="Close search"
            className={iconBtn}
            onClick={stableClose}
          >
            <X className="size-[18px]" strokeWidth={2} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Overflow (ellipsis) menu ──────────────────────────────────────────── */

const overflowItem =
  "flex w-full items-center gap-sm rounded-md px-tight py-sm text-left text-sm font-medium text-foreground transition-colors hover:bg-teal-pale";

function TopNavOverflowMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const menuId = useId();
  const { logout } = useAuth();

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
        aria-controls={menuId}
        className={iconBtn}
        onClick={() => setOpen((o) => !o)}
      >
        <MoreVertical className="size-[18px]" strokeWidth={2} aria-hidden />
        <span className="sr-only">More actions</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-orientation="vertical"
            initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.16,
              ease: "easeOut",
            }}
            className="absolute right-0 top-[calc(100%+6px)] z-[60] w-56 rounded-lg border border-border bg-card py-xs shadow-lg"
          >
            <Link
              href={ROUTES.settings}
              role="menuitem"
              className={overflowItem}
              onClick={() => setOpen(false)}
            >
              <Settings className="size-4 shrink-0 opacity-60" aria-hidden />
              Settings
            </Link>
            <Link
              href={ROUTES.help}
              role="menuitem"
              className={overflowItem}
              onClick={() => setOpen(false)}
            >
              <HelpCircle className="size-4 shrink-0 opacity-60" aria-hidden />
              Help
            </Link>
            <div className="my-xs mx-tight border-t border-border" />
            <button
              type="button"
              role="menuitem"
              className={cn(overflowItem, "w-full text-left text-error hover:bg-error/8")}
              onClick={() => {
                setOpen(false);
                void logout();
              }}
            >
              <LogOut className="size-4 shrink-0 opacity-70" aria-hidden />
              Log out
            </button>
            <div
              className="px-tight py-xs text-[11px] leading-snug text-muted-foreground"
              role="note"
            >
              More actions coming soon.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main top nav bar ──────────────────────────────────────────────────── */

interface ProtectedTopNavProps {
  onMenuClick?: () => void;
}

export default function ProtectedTopNav({ onMenuClick }: ProtectedTopNavProps) {
  const pathname = usePathname() ?? "";
  const pageTitle = getProtectedPageTitle(pathname);
  const { user } = useAuth();
  const reduceMotion = useReducedMotion();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const displayName = user?.name ?? "Account";
  const initials = user ? getInitials(user.name) : "?";

  return (
    <header
      className={cn(
        "relative z-30 flex h-14 shrink-0 items-center border-b px-tight sm:px-lg",
        "pt-[max(0px,env(safe-area-inset-top))]",
      )}
      style={{
        background: "color-mix(in srgb, var(--color-card) 60%, transparent)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderColor: "color-mix(in srgb, var(--color-border) 50%, transparent)",
      }}
      role="banner"
    >
      {/* Soft ambient radials behind the glass */}
      <div
        className="pointer-events-none absolute -left-16 -top-20 size-[260px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(38,168,130,0.22) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-16 right-32 size-[200px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(38,168,130,0.18) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      {/* Subtle animated highlight line at top edge */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        aria-hidden
        initial={false}
        animate={reduceMotion ? {} : { opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.65) 50%, transparent 90%)",
        }}
      />

      {/* Mobile search overlay (sits inside header, above bar content) */}
      <MobileSearchOverlay
        open={mobileSearchOpen}
        onClose={() => setMobileSearchOpen(false)}
      />

      {/* ── Left: hamburger + logo ────────────────────────────────────── */}
      <div className="flex shrink-0 items-center gap-sm">
        {onMenuClick && (
          <button
            type="button"
            aria-label="Open navigation menu"
            className={cn(iconBtn, "md:hidden")}
            onClick={onMenuClick}
          >
            <Menu className="size-5" strokeWidth={2} />
          </button>
        )}

        <Link
          href={ROUTES.dashboard}
          className="flex shrink-0 items-center gap-sm rounded-lg outline-offset-2"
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
          <span className="truncate text-sm font-extrabold tracking-wider text-secondary md:hidden">
            P-P NEXUS
          </span>
        </Link>

        <span className="mx-xs hidden h-5 w-px bg-border/60 sm:block" aria-hidden />

        <p className="hidden max-w-[200px] truncate text-sm font-semibold text-foreground sm:block lg:max-w-xs">
          {pageTitle}
        </p>
      </div>

      {/* ── Center: desktop search ────────────────────────────────────── */}
      <div className="mx-md hidden min-w-0 flex-1 md:flex">
        <SearchInput
          placeholder="Search medical history, documents, or providers…"
          aria-label="Search"
          className="w-full max-w-xl border-border/60 bg-white/50 shadow-sm"
        />
      </div>

      {/* ── Right: actions ────────────────────────────────────────────── */}
      <div className="ml-auto flex shrink-0 items-center gap-xs sm:gap-sm">
        {/* Mobile search trigger */}
        <button
          type="button"
          aria-label="Open search"
          className={cn(iconBtn, "md:hidden")}
          onClick={() => setMobileSearchOpen(true)}
        >
          <Search className="size-[18px]" strokeWidth={2} />
        </button>

        {/* Notifications */}
        <motion.button
          type="button"
          aria-label="Notifications, unread items available"
          className={iconBtn}
          whileHover={reduceMotion ? undefined : { scale: 1.08 }}
          whileTap={reduceMotion ? undefined : { scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <Bell className="size-[18px]" strokeWidth={2} aria-hidden />
          <span className="absolute right-1.5 top-1.5 flex size-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-error opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-error ring-2 ring-white/80" />
          </span>
        </motion.button>

        {/* Ellipsis menu */}
        <TopNavOverflowMenu />

        {/* Avatar with initials + gradient ring */}
        <Link
          href={ROUTES.settings}
          className="group relative shrink-0 rounded-full outline-offset-2"
          aria-label={`Account — ${displayName}`}
          title={displayName}
        >
          <span
            className="absolute -inset-[2px] rounded-full opacity-70 transition-opacity group-hover:opacity-100"
            style={{
              background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
            }}
            aria-hidden="true"
          />
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white shadow-sm transition-transform group-hover:scale-105">
            {initials}
          </span>
        </Link>
      </div>
    </header>
  );
}
