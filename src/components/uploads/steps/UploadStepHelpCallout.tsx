"use client";

import { type LucideIcon } from "lucide-react";
import { type ReactNode, useId } from "react";

/**
 * Reusable “trust” panel for per-step help (PD-1005). Exposes a landmark region
 * for assistive tech without hiding guidance behind modals.
 */
export function UploadStepHelpCallout({
  children,
  icon: Icon,
  title,
}: {
  children: ReactNode;
  icon: LucideIcon;
  title: string;
}) {
  const titleId = useId();
  return (
    <section
      className="rounded-2xl border border-trust/20 bg-trust/5 p-sm sm:p-md"
      aria-labelledby={titleId}
    >
      <div className="flex gap-sm">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-trust/15 text-trust"
          aria-hidden
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p id={titleId} className="text-xs font-bold text-foreground">
            {title}
          </p>
          <div className="mt-xs text-xs leading-relaxed text-foreground-secondary">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
