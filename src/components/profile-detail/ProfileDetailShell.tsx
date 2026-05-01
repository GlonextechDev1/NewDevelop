/**
 * Profile Detail — Shell (PD-865)
 *
 * The structural skeleton for `/family-vault/[profileId]`. Pure layout:
 * named slots, responsive grid, accessibility landmarks. No state, no
 * effects, no event handlers — server component on purpose (ADR-1).
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 *       (ADR-2 — named-slot composition; ADR-5 — responsive layout;
 *        ADR-6 — accessibility scaffolding)
 */
import type { ReactNode } from "react";

import type { BreadcrumbItem } from "@/components/ui/PageShell";

export interface ProfileDetailShellProps {
  /** Anchored navigation back to the family vault. Always rendered. */
  breadcrumbs: BreadcrumbItem[];

  /**
   * Profile identity surface — avatar + name (`<h1>`) + relationship +
   * status pills. Required: the page-level heading lives in this slot
   * (ADR-6).
   */
  hero: ReactNode;

  /**
   * Section / tab navigation chrome. `null` in v1 — Block C (PD-893)
   * fills this slot when its tab nav lands. When `null` the layout
   * collapses to a single column on all breakpoints.
   */
  nav?: ReactNode;

  /**
   * The content stack. The page assembles this slot from the section
   * registry; the shell renders it as-is.
   */
  sections: ReactNode;

  /** Trust message + back-to-vault affordance. Optional. */
  footer?: ReactNode;
}

export default function ProfileDetailShell({
  breadcrumbs,
  hero,
  nav,
  sections,
  footer,
}: ProfileDetailShellProps) {
  const hasNav = nav != null;

  return (
    <main className="mx-auto w-full max-w-6xl">
      {breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="mb-tight flex flex-wrap items-center gap-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          {breadcrumbs.map((crumb, i) => (
            <span key={`${crumb.label}-${i}`} className="flex items-center gap-sm">
              {i > 0 && <span aria-hidden="true">&rsaquo;</span>}
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="transition-colors hover:text-secondary"
                >
                  {crumb.label}
                </a>
              ) : (
                <span aria-current={i === breadcrumbs.length - 1 ? "page" : undefined}>
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>
      )}

      <section
        aria-labelledby="profile-hero-heading"
        className="mb-xl"
      >
        {hero}
      </section>

      <div
        className={
          hasNav
            ? "grid gap-lg md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]"
            : "flex flex-col gap-lg"
        }
      >
        {hasNav && (
          <aside
            aria-label="Profile sections"
            className="md:sticky md:top-[calc(var(--protected-topnav-height,4rem)+var(--space-md))] md:self-start"
          >
            {nav}
          </aside>
        )}

        <div className="flex min-w-0 flex-col gap-lg">
          {sections}
        </div>
      </div>

      {footer && (
        <footer className="mt-2xl">
          {footer}
        </footer>
      )}
    </main>
  );
}
