/**
 * Profile Detail — Error Boundary (PD-866)
 *
 * Per-segment error boundary. Next.js App Router renders this when
 * `page.tsx` (or any sibling server component) throws — most commonly
 * an `ApiError` from `getProfileById` when the backend is unreachable
 * or returns a non-2xx status, or a `ZodError` if the response shape
 * drifts from the DTO contract.
 *
 * Tone matches `not-found.tsx` (PD-865 §6) — soft, declarative, single
 * primary action — so an unexpected failure doesn't change the user's
 * sense of the surface.
 *
 * The `reset()` callback is the App Router's built-in retry mechanism:
 * it re-mounts the segment and re-runs the server component. For
 * transient backend blips this lets the user recover without losing
 * their place in the family vault.
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 *       (ADR-4 — `error.tsx` deferred to PD-866; landing here)
 */
"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";

const ERROR_COPY = {
  heading: "We couldn\u2019t load this profile",
  subline:
    "Something went wrong on our side. Try again in a moment, or head back to the Family Vault.",
  retryLabel: "Try again",
  vaultLabel: "Back to Family Vault",
  breadcrumbVault: "Family Vault",
  breadcrumbCurrent: "Profile error",
} as const;

interface ProfileDetailErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProfileDetailError({
  error,
  reset,
}: ProfileDetailErrorProps) {
  useEffect(() => {
    console.error("[profile-detail] segment error", error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-2xl">
      <nav
        aria-label="Breadcrumb"
        className="mb-tight flex flex-wrap items-center gap-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        <a
          href={ROUTES.familyVault}
          className="transition-colors hover:text-secondary"
        >
          {ERROR_COPY.breadcrumbVault}
        </a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">{ERROR_COPY.breadcrumbCurrent}</span>
      </nav>

      <Card>
        <CardContent className="flex flex-col items-start gap-md p-lg">
          <h1 className="text-xl font-bold text-foreground sm:text-2xl">
            {ERROR_COPY.heading}
          </h1>
          <p className="text-sm text-foreground-secondary">
            {ERROR_COPY.subline}
          </p>
          <div className="flex flex-wrap items-center gap-sm">
            <Button onClick={reset} variant="primary" size="md">
              {ERROR_COPY.retryLabel}
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href={ROUTES.familyVault}>{ERROR_COPY.vaultLabel}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
