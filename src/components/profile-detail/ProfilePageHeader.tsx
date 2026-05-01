"use client";

import { ChevronDown, Info, type LucideIcon } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { cn } from "@/lib/utils";

import ProfileIllustration, {
  type ProfileIllustrationKey,
} from "./ProfileIllustration";

interface ProfilePageHeaderProps {
  title: string;
  /** Eyebrow label (e.g. "Health Vault"). */
  kicker?: string;
  /** One-sentence description; long copy goes into the `details` slot below. */
  description?: string;
  /** Long, optional secondary copy hidden behind a "Learn more" disclosure. */
  details?: ReactNode;
  /** Trailing chrome (chips, edit button). */
  actions?: ReactNode;
  /** Decorative icon (rendered at large size in a soft container). */
  icon?: LucideIcon;
  /** Decorative SVG illustration (preferred when available). */
  illustration?: ProfileIllustrationKey;
  className?: string;
}

/**
 * Section / page header used inside profile workspace screens. Keeps
 * the visible heading row compact and tucks long descriptions behind a
 * disclosure so the page lands quiet.
 */
export default function ProfilePageHeader({
  title,
  kicker,
  description,
  details,
  actions,
  icon: Icon,
  illustration,
  className,
}: ProfilePageHeaderProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const hasDetails = details !== undefined && details !== null;

  return (
    <header className={cn("mb-lg flex flex-col gap-md", className)}>
      <div className="flex items-start gap-md">
        {illustration ? (
          <div className="hidden shrink-0 sm:block">
            <ProfileIllustration name={illustration} width={96} height={76} />
          </div>
        ) : Icon ? (
          <div
            aria-hidden="true"
            className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-mint text-secondary sm:flex"
          >
            <Icon size={26} strokeWidth={2} />
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          {kicker && (
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {kicker}
            </p>
          )}
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-normal text-foreground-secondary sm:leading-relaxed">
              {description}
            </p>
          )}
          {hasDetails && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm font-medium text-secondary",
                "transition-colors hover:text-secondary/80",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
              )}
            >
              <Info size={14} strokeWidth={2.25} aria-hidden="true" />
              {open ? "Hide details" : "Section details"}
              <ChevronDown
                size={14}
                strokeWidth={2.25}
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-200",
                  open && "rotate-180",
                )}
              />
            </button>
          )}
        </div>

        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      {hasDetails && open && (
        <div
          id={detailsId}
          className="rounded-card border border-border/60 bg-card/60 p-md text-sm leading-normal text-foreground-secondary sm:leading-relaxed"
        >
          {details}
        </div>
      )}
    </header>
  );
}
