"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* ── Types ───────────────────────────────────────────────────────────────── */

export interface ViewOption<T extends string = string> {
  value: T;
  icon: LucideIcon;
  label: string;
}

export interface ViewToggleProps<T extends string = string> {
  options: ViewOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;
  className?: string;
}

/* ── Component ───────────────────────────────────────────────────────────── */

export function ViewToggle<T extends string = string>({
  options,
  value,
  onChange,
  layoutId = "view-toggle-indicator",
  className,
}: ViewToggleProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label="View mode"
      className={cn(
        "inline-flex items-center gap-px rounded-lg border border-border/50 bg-card/80 p-0.5",
        className,
      )}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.label}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative flex h-7 w-8 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground-secondary",
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-md bg-teal-pale shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              />
            )}
            <Icon size={14} className="relative z-10" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
