"use client";

import { Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* ── Types ───────────────────────────────────────────────────────────────── */

export interface StepDefinition {
  id: string;
  label: string;
  icon?: LucideIcon;
  description?: string;
}

type StepState = "completed" | "active" | "upcoming";

export interface StepProgressProps {
  steps: StepDefinition[];
  currentStep: number;
  /** Compact mode hides labels on smaller containers */
  compact?: boolean;
  className?: string;
  /** Callback when a completed step is clicked (allows navigation back) */
  onStepClick?: (index: number) => void;
}

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function getState(index: number, current: number): StepState {
  if (index < current) return "completed";
  if (index === current) return "active";
  return "upcoming";
}

const INDICATOR_STYLES: Record<StepState, string> = {
  completed:
    "bg-primary text-white shadow-sm",
  active:
    "bg-primary/10 text-primary ring-2 ring-primary/40 shadow-sm",
  upcoming:
    "bg-border/40 text-muted-foreground",
};

const LABEL_STYLES: Record<StepState, string> = {
  completed: "text-foreground font-semibold",
  active: "text-primary font-bold",
  upcoming: "text-muted-foreground font-medium",
};

/* ── Component ───────────────────────────────────────────────────────────── */

export function StepProgress({
  steps,
  currentStep,
  compact = false,
  className,
  onStepClick,
}: StepProgressProps) {
  return (
    <ol
      aria-label="Progress"
      className={cn("flex w-full items-start", className)}
    >
      {steps.map((step, i) => {
        const state = getState(i, currentStep);
        const Icon = step.icon;
        const isLast = i === steps.length - 1;
        const isClickable = state === "completed" && !!onStepClick;

        return (
          <li
            key={step.id}
            className={cn("flex flex-1 items-start", isLast && "flex-none")}
            aria-current={state === "active" ? "step" : undefined}
          >
            {/* Step node */}
            <button
              type="button"
              disabled={!isClickable}
              onClick={isClickable ? () => onStepClick(i) : undefined}
              className={cn(
                "group flex flex-col items-center gap-1.5",
                isClickable && "cursor-pointer",
                !isClickable && "cursor-default",
              )}
              aria-label={`Step ${i + 1}: ${step.label}${state === "completed" ? " (completed)" : state === "active" ? " (current)" : ""}`}
              tabIndex={isClickable ? 0 : -1}
            >
              {/* Circle indicator */}
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300",
                  INDICATOR_STYLES[state],
                  isClickable && "group-hover:ring-2 group-hover:ring-primary/30",
                )}
              >
                {state === "completed" ? (
                  <Check size={16} strokeWidth={2.5} />
                ) : Icon ? (
                  <Icon size={16} />
                ) : (
                  <span className="text-xs font-bold">{i + 1}</span>
                )}
              </span>

              {/* Label + description */}
              {!compact && (
                <div className="flex flex-col items-center text-center">
                  <span
                    className={cn(
                      "text-[11px] leading-tight transition-colors duration-300",
                      LABEL_STYLES[state],
                    )}
                  >
                    {step.label}
                  </span>
                  {step.description && state === "active" && (
                    <span className="mt-0.5 max-w-[10ch] text-[9px] leading-tight text-foreground-secondary sm:max-w-[14ch]">
                      {step.description}
                    </span>
                  )}
                </div>
              )}
            </button>

            {/* Connector line */}
            {!isLast && (
              <div className="relative mx-1 mt-[18px] h-0.5 flex-1 sm:mx-2">
                {/* Track */}
                <div className="absolute inset-0 rounded-full bg-border/40" />
                {/* Fill */}
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-500 ease-out",
                    state === "completed" ? "w-full" : "w-0",
                  )}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
