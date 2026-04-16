"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export interface FloatingActionButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  className?: string;
  /** Position offset from bottom-right corner */
  position?: "bottom-right" | "bottom-center";
  /** Hide when scrolling down, show when scrolling up — future enhancement */
  visible?: boolean;
}

export function FloatingActionButton({
  icon: Icon,
  label,
  onClick,
  className,
  position = "bottom-right",
  visible = true,
}: FloatingActionButtonProps) {
  const reduceMotion = useReducedMotion();

  const positionClasses =
    position === "bottom-center"
      ? "bottom-6 left-1/2 -translate-x-1/2"
      : "bottom-6 right-6";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
      animate={
        visible
          ? { scale: 1, opacity: 1 }
          : { scale: 0, opacity: 0 }
      }
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={cn(
        "fixed z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-colors",
        "bg-primary text-white hover:bg-primary/90",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        "touch-manipulation",
        positionClasses,
        className,
      )}
    >
      <Icon size={24} />
    </motion.button>
  );
}
