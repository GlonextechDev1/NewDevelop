import { Circle } from "lucide-react";

import type { TimelineProfileOption } from "./timeline-data";

interface TimelineProfileChipsProps {
  profiles: TimelineProfileOption[];
}

function getInitials(label: string): string {
  return label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TimelineProfileChips({ profiles }: TimelineProfileChipsProps) {
  return (
    <div
      className="gap-xs flex flex-wrap"
      role="list"
      aria-label="Timeline profile scope"
    >
      {profiles.map((profile) => (
        <span
          key={profile.id}
          role="listitem"
          aria-current={profile.active ? "true" : undefined}
          className={
            profile.active
              ? "glass gap-sm pl-xs pr-md py-xs text-primary-deep border-primary/20 inline-flex items-center rounded-full border text-sm font-semibold shadow-sm"
              : "glass-sm text-foreground-secondary gap-sm pl-xs pr-md py-xs hover:border-primary/40 hover:text-foreground inline-flex items-center rounded-full border border-transparent text-sm font-medium transition-colors"
          }
        >
          {profile.active ? (
            <span
              className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white uppercase shadow-inner"
              aria-hidden="true"
            >
              {getInitials(profile.label)}
            </span>
          ) : (
            <Circle
              size={16}
              aria-hidden="true"
              className="text-muted-foreground"
            />
          )}
          {profile.label}
        </span>
      ))}
    </div>
  );
}
