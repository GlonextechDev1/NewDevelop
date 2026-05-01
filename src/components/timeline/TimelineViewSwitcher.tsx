import {
  CalendarRange,
  Layers3,
  ListTree,
  Tags,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type TimelineViewMode =
  | "chronological"
  | "year"
  | "profile"
  | "category";

export interface TimelineViewSwitcherOption {
  id: TimelineViewMode;
  label: string;
  description: string;
  icon: LucideIcon;
  disabled?: boolean;
}

const VIEW_OPTIONS: TimelineViewSwitcherOption[] = [
  {
    id: "chronological",
    label: "Chronological",
    description: "Current visit-by-visit spine",
    icon: ListTree,
  },
  {
    id: "year",
    label: "By Year",
    description: "Group records into yearly eras",
    icon: CalendarRange,
  },
  {
    id: "profile",
    label: "By Profile",
    description: "Separate events by family member",
    icon: UsersRound,
  },
  {
    id: "category",
    label: "By Category",
    description: "Future medical category timeline",
    icon: Tags,
    disabled: true,
  },
];

interface TimelineViewSwitcherProps {
  activeMode?: TimelineViewMode;
}

export function TimelineViewSwitcher({
  activeMode = "chronological",
}: TimelineViewSwitcherProps) {
  return (
    <section
      className="glass p-md rounded-3xl shadow-sm"
      aria-labelledby="timeline-view-switcher-heading"
      aria-describedby="timeline-view-switcher-description"
    >
      <div className="gap-md flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="gap-xs flex items-start">
          <span
            className="glass-sm text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
            aria-hidden="true"
          >
            <Layers3 size={20} />
          </span>
          <div>
            <h2
              id="timeline-view-switcher-heading"
              className="font-display text-foreground text-lg font-bold tracking-[-0.01em]"
            >
              Timeline View
            </h2>
            <p
              id="timeline-view-switcher-description"
              className="text-foreground-secondary text-sm leading-relaxed"
            >
              Switcher shell for chronological, yearly, profile, and future
              category timelines.
            </p>
          </div>
        </div>

        <div
          className="gap-sm grid sm:grid-cols-2 xl:grid-cols-4"
          role="radiogroup"
          aria-label="Timeline view mode"
        >
          {VIEW_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isActive = option.id === activeMode;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-disabled={option.disabled || undefined}
                disabled={option.disabled}
                className={cn(
                  "glass-sm gap-sm px-md py-sm focus-visible:outline-primary flex min-w-0 items-center rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                  isActive
                    ? "border-primary/35 bg-primary/[0.07] text-foreground"
                    : "text-foreground-secondary hover:border-primary/25 hover:text-foreground border-transparent",
                  option.disabled &&
                    "hover:text-foreground-secondary cursor-not-allowed opacity-55 hover:border-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                    isActive ? "bg-primary text-white" : "text-primary",
                  )}
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {option.label}
                  </span>
                  <span className="text-muted-foreground block truncate text-xs">
                    {option.disabled ? "Future view" : option.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
