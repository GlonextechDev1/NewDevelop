"use client";

import { useId, useRef } from "react";
import { CalendarClock, Grid2X2, List, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type MedicalRecordDisplayMode = "card" | "row" | "timeline";

export interface MedicalRecordDisplayToggleOption {
  value: MedicalRecordDisplayMode;
  label: string;
  description: string;
  icon: LucideIcon;
  disabled?: boolean;
}

export interface MedicalRecordDisplayToggleProps {
  value: MedicalRecordDisplayMode;
  onChange: (value: MedicalRecordDisplayMode) => void;
  className?: string;
  allowTimeline?: boolean;
  label?: string;
}

const BASE_OPTIONS: readonly MedicalRecordDisplayToggleOption[] = [
  {
    value: "card",
    label: "Card",
    description: "Spacious record cards with full context.",
    icon: Grid2X2,
  },
  {
    value: "row",
    label: "List",
    description: "Compact list rows for scanning many records.",
    icon: List,
  },
  {
    value: "timeline",
    label: "Timeline",
    description: "Timeline-optimized preview reserved for a future view.",
    icon: CalendarClock,
    disabled: true,
  },
];

export default function MedicalRecordDisplayToggle({
  value,
  onChange,
  className,
  allowTimeline = false,
  label = "Record display view",
}: MedicalRecordDisplayToggleProps) {
  const descriptionId = useId();
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const options = BASE_OPTIONS.map((option) =>
    option.value === "timeline"
      ? { ...option, disabled: !allowTimeline }
      : option,
  );
  const activeIndex = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );
  const firstEnabledIndex = Math.max(
    options.findIndex((option) => !option.disabled),
    0,
  );
  const lastEnabledIndex = options.reduce(
    (lastIndex, option, index) => (option.disabled ? lastIndex : index),
    firstEnabledIndex,
  );
  const focusableIndex = options[activeIndex]?.disabled
    ? firstEnabledIndex
    : activeIndex;

  const focusOption = (startIndex: number, direction: 1 | -1) => {
    let nextIndex = startIndex;

    for (let step = 0; step < options.length; step += 1) {
      nextIndex = (nextIndex + direction + options.length) % options.length;

      const nextOption = options[nextIndex];

      if (nextOption && !nextOption.disabled) {
        optionRefs.current[nextIndex]?.focus();
        onChange(nextOption.value);
        return;
      }
    }
  };

  return (
    <>
      <p id={descriptionId} className="sr-only">
        Choose how medical records are displayed. Timeline view is reserved for
        a future timeline-optimized preview unless enabled.
      </p>
      <div
        className={cn(
          "border-primary/15 bg-primary/[0.04] grid w-full max-w-full grid-cols-2 items-center gap-0.5 rounded-xl border p-0.5 sm:inline-grid sm:w-auto sm:grid-cols-3",
          className,
        )}
        role="radiogroup"
        aria-label={label}
        aria-describedby={descriptionId}
      >
        {options.map((option, index) => {
          const Icon = option.icon;
          const active = value === option.value;
          return (
            <button
              key={option.value}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              disabled={option.disabled}
              aria-checked={active}
              aria-label={`${option.label} view. ${option.description}`}
              title={option.description}
              tabIndex={index === focusableIndex ? 0 : -1}
              onClick={() => onChange(option.value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  focusOption(index, 1);
                }

                if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  focusOption(index, -1);
                }

                if (event.key === "Home") {
                  event.preventDefault();
                  const firstEnabledOption = options[firstEnabledIndex];
                  optionRefs.current[firstEnabledIndex]?.focus();
                  if (firstEnabledOption) {
                    onChange(firstEnabledOption.value);
                  }
                }

                if (event.key === "End") {
                  event.preventDefault();
                  const lastEnabledOption = options[lastEnabledIndex];
                  optionRefs.current[lastEnabledIndex]?.focus();
                  if (lastEnabledOption) {
                    onChange(lastEnabledOption.value);
                  }
                }
              }}
              className={cn(
                "focus-visible:outline-primary inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                active
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:bg-card/70 hover:text-foreground",
                option.disabled &&
                  "hover:text-muted-foreground cursor-not-allowed opacity-50 hover:bg-transparent",
              )}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{option.label}</span>
              {option.disabled ? (
                <span className="sr-only"> unavailable</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </>
  );
}
