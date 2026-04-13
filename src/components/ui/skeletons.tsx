import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════════════════════════════════
   Composed skeleton loading components (PD-259)
   ─────────────────────────────────────────────────────────────────────────
   Higher-level skeletons that mirror real UI shapes.
   All compose the base <Skeleton> primitive from PD-253.
   ═══════════════════════════════════════════════════════════════════════ */

// ── Page Header Skeleton (PD-260) ──────────────────────────────────────────

export interface PageHeaderSkeletonProps {
  /** Show a breadcrumb placeholder row */
  breadcrumb?: boolean;
  /** Show a description line below the title */
  description?: boolean;
  className?: string;
}

export function PageHeaderSkeleton({
  breadcrumb = true,
  description = false,
  className,
}: PageHeaderSkeletonProps) {
  return (
    <div className={cn("flex flex-col gap-tight", className)}>
      {breadcrumb && <Skeleton className="h-3 w-40" />}
      <div className="flex items-center gap-tight">
        <Skeleton className="h-7 w-56 sm:w-72" />
      </div>
      {description && <Skeleton className="h-4 w-64 sm:w-96" />}
    </div>
  );
}

// ── Card Skeleton (PD-262) ─────────────────────────────────────────────────

export interface CardSkeletonProps {
  /** Show a header bar (title + optional action) */
  header?: boolean;
  /** Number of content lines to render */
  lines?: number;
  /** Show a footer placeholder */
  footer?: boolean;
  className?: string;
}

export function CardSkeleton({
  header = true,
  lines = 3,
  footer = false,
  className,
}: CardSkeletonProps) {
  return (
    <Card className={className}>
      {header && (
        <CardHeader className="flex-row items-center justify-between gap-sm">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-6 w-16 rounded-pill" />
        </CardHeader>
      )}
      <CardContent className="flex flex-col gap-sm">
        {Array.from({ length: lines }, (_, i) => (
          <Skeleton
            key={i}
            className={cn("h-4", i === lines - 1 ? "w-3/5" : "w-full")}
          />
        ))}
      </CardContent>
      {footer && (
        <div className="flex items-center border-t border-border/50 px-md py-tight">
          <Skeleton className="h-3.5 w-24" />
        </div>
      )}
    </Card>
  );
}

// ── Table Row Skeleton (PD-263) ────────────────────────────────────────────

export interface TableRowSkeletonProps {
  /** Number of rows */
  rows?: number;
  /** Number of columns per row */
  columns?: number;
  className?: string;
}

export function TableRowSkeleton({
  rows = 5,
  columns = 4,
  className,
}: TableRowSkeletonProps) {
  return (
    <div className={cn("flex flex-col", className)} role="status" aria-label="Loading table">
      {/* Header row */}
      <div className="flex gap-md border-b border-border/50 px-md py-tight">
        {Array.from({ length: columns }, (_, i) => (
          <Skeleton
            key={`h-${i}`}
            className={cn(
              "h-3",
              i === 0 ? "w-1/4" : "flex-1",
            )}
          />
        ))}
      </div>
      {/* Data rows */}
      {Array.from({ length: rows }, (_, r) => (
        <div
          key={r}
          className="flex gap-md border-b border-border/30 px-md py-sm last:border-b-0"
        >
          {Array.from({ length: columns }, (_, c) => (
            <Skeleton
              key={`${r}-${c}`}
              className={cn(
                "h-4",
                c === 0 ? "w-1/4" : "flex-1",
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── List Item Skeleton (PD-264) ────────────────────────────────────────────

export interface ListSkeletonProps {
  /** Number of list items */
  rows?: number;
  /** Show a leading circle (avatar / icon) */
  avatar?: boolean;
  className?: string;
}

export function ListSkeleton({
  rows = 4,
  avatar = true,
  className,
}: ListSkeletonProps) {
  return (
    <div className={cn("flex flex-col gap-md", className)} role="status" aria-label="Loading list">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-tight">
          {avatar && <Skeleton circle className="size-10 shrink-0" />}
          <div className="flex flex-1 flex-col gap-xs">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
