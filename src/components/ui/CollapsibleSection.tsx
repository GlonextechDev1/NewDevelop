"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, type LucideIcon } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useId,
  useState,
} from "react";

import { duration } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CollapsibleSectionProps {
  /** Label rendered as the heading text. */
  title: string;
  /** Optional short helper line under the title (one short sentence). */
  hint?: string;
  /** Optional decorative icon shown left of the title. */
  icon?: LucideIcon;
  /** Default open state on mount. */
  defaultOpen?: boolean;
  /** Force the trigger label (e.g. "Why this matters"). Defaults to title. */
  triggerLabel?: string;
  /** Show “Show more” / “Show less” next to the chevron (in addition to aria). */
  showMoreLabel?: boolean;
  /** Tighter card padding. */
  compact?: boolean;
  /** Right-aligned trailing chrome (badge, count). Not part of the trigger. */
  trailing?: ReactNode;
  /** Tone — `subtle` removes the surrounding card chrome (used inside cards). */
  tone?: "card" | "subtle";
  className?: string;
  children: ReactNode;
}

/**
 * Progressive-disclosure container with a chevron-toggled body. Uses
 * Framer Motion to animate height; respects reduced motion.
 */
export default function CollapsibleSection({
  title,
  hint,
  icon: Icon,
  defaultOpen = false,
  triggerLabel,
  showMoreLabel = false,
  compact = false,
  trailing,
  tone = "subtle",
  className,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const panelId = useId();
  const toggle = useCallback(() => setOpen((v) => !v), []);

  const wrapperClass = cn(
    tone === "card"
      ? cn(
          "rounded-card border border-border/60 bg-card/60",
          compact ? "p-3 sm:p-3.5" : "p-md",
        )
      : "border-t border-border/40 pt-sm",
    className,
  );

  return (
    <div className={wrapperClass}>
      <div className="flex items-center justify-between gap-sm">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
          className={cn(
            "group/ctrl flex min-h-9 w-full min-w-0 flex-1 items-center gap-2 rounded-md text-left",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
          )}
        >
          {Icon && (
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-mint text-secondary"
            >
              <Icon size={14} strokeWidth={2.25} />
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-medium text-foreground">
              {triggerLabel ?? title}
            </span>
            {hint && (
              <span className="text-xs leading-snug text-foreground-secondary sm:text-sm">
                {hint}
              </span>
            )}
          </span>
          {showMoreLabel && (
            <span
              className="shrink-0 text-xs font-medium text-secondary"
              aria-hidden
            >
              {open ? "Show less" : "Show more"}
            </span>
          )}
          <ChevronDown
            size={16}
            strokeWidth={2.25}
            aria-hidden="true"
            className={cn(
              "shrink-0 text-muted-foreground transition-transform duration-200 ease-out",
              open && "rotate-180",
            )}
          />
        </button>
        {trailing && <div className="shrink-0">{trailing}</div>}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: reduce ? duration.fast : duration.normal,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="overflow-hidden"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? duration.fast : duration.normal, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={cn("pt-2", compact && "pt-1.5")}
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
