"use client";

import { Check, type LucideIcon } from "lucide-react";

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
  /** `aria-label` for the step list; defaults to "Progress" */
  listLabel?: string;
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
  listLabel = "Progress",
  onStepClick,
}: StepProgressProps) {
  return (
    <ol
      aria-label={listLabel}
      className={cn("flex w-full min-w-0 items-start", className)}
    >
      {steps.map((step, i) => {
        const state = getState(i, currentStep);
        const Icon = step.icon;
        const isLast = i === steps.length - 1;
        const isClickable = state === "completed" && !!onStepClick;

        const stepStatusText =
          state === "completed"
            ? " (completed)"
            : state === "active"
              ? " (current)"
              : " (not started)";

        const circle = (
          <span
            aria-hidden
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none sm:h-9 sm:w-9",
              INDICATOR_STYLES[state],
              isClickable && "group-hover:ring-2 group-hover:ring-primary/30",
            )}
          >
            {state === "completed" ? (
              <Check size={18} strokeWidth={2.5} aria-hidden />
            ) : Icon ? (
              <Icon size={18} aria-hidden />
            ) : (
              <span className="text-xs font-bold">{i + 1}</span>
            )}
          </span>
        );

        const labels = !compact && (
          <div className="flex flex-col items-center text-center">
            <span
              className={cn(
                "text-[11px] leading-tight transition-colors duration-300 motion-reduce:transition-none",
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
        );

        return (
          <li
            key={step.id}
            className={cn("flex flex-1 items-start", isLast && "flex-none")}
            aria-current={state === "active" ? "step" : undefined}
          >
            {isClickable ? (
              <button
                type="button"
                onClick={() => onStepClick(i)}
                className={cn(
                  "group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 rounded-lg cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-0 sm:min-w-0 sm:p-0",
                )}
                aria-label={`Step ${i + 1}: ${step.label}${stepStatusText}`}
              >
                {circle}
                {labels}
              </button>
            ) : (
              <div
                className="group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 rounded-lg p-0 sm:min-h-0 sm:min-w-0"
                aria-label={`Step ${i + 1}: ${step.label}${stepStatusText}`}
              >
                {circle}
                {labels}
              </div>
            )}

            {/* Connector line */}
            {!isLast && (
              <div className="relative mx-1 mt-[22px] h-0.5 flex-1 sm:mt-[18px] sm:mx-2">
                {/* Track */}
                <div className="absolute inset-0 rounded-full bg-border/40" />
                {/* Fill */}
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-500 ease-out motion-reduce:transition-none",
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
