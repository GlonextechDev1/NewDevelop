import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PlannedSection {
  title: string;
  description: string;
}

export type PageMaxWidth =
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "4xl"
  | "6xl"
  | "7xl"
  | "full";

export interface PageShellProps {
  /** Eyebrow label (e.g. Health Vault, Workspace) — matches Stitch kicker. */
  kicker?: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  actions?: ReactNode;
  plannedSections?: PlannedSection[];
  maxWidth?: PageMaxWidth;
  children?: ReactNode;
  className?: string;
}

const MAX_WIDTH_CLASS: Record<PageMaxWidth, string> = {
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
  full: "max-w-full",
};

export default function PageShell({
  kicker,
  title,
  description,
  breadcrumbs,
  badge,
  actions,
  plannedSections,
  maxWidth = "full",
  children,
  className,
}: PageShellProps) {
  return (
    <div
      className={`mx-auto w-full ${MAX_WIDTH_CLASS[maxWidth]}${className ? ` ${className}` : ""}`}
    >
      {kicker && (
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {kicker}
        </p>
      )}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="mb-tight flex flex-wrap items-center gap-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-sm">
              {i > 0 && <span aria-hidden="true">&rsaquo;</span>}
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="transition-colors hover:text-secondary"
                >
                  {crumb.label}
                </a>
              ) : (
                <span>{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="mb-2xl flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-tight">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            {badge && (
              <Badge variant="warning" dot className="shrink-0">
                {badge}
              </Badge>
            )}
          </div>
          <p className="mt-xs text-sm text-foreground-secondary">{description}</p>
        </div>

        {actions && (
          <div className="flex shrink-0 items-center gap-sm">{actions}</div>
        )}
      </div>

      {children}

      {plannedSections && plannedSections.length > 0 && (
        <div className="mt-2xl grid gap-tight sm:grid-cols-2">
          {plannedSections.map((section) => (
            <div
              key={section.title}
              className="rounded-lg border border-dashed border-border bg-card p-md"
            >
              <p className="mb-xs text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {section.title}
              </p>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                {section.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
