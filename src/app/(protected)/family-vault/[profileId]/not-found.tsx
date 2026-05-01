/**
 * Profile Detail — Not Found (PD-865)
 *
 * Per-segment 404 file. Next.js App Router renders this when `page.tsx`
 * calls `notFound()` (i.e. the resolver returned `null`). Provides a
 * soft state with a single primary CTA back to the family vault.
 *
 * In v1 the only id that triggers this state is the reserved
 * `NOT_FOUND_TEST_ID` sentinel exported from
 * `@/lib/profile-detail/types` (PD-868 QA hook). PD-866 will trigger
 * this state for any unknown id once the real backend lookup lands.
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 *       (ADR-4 — framework-native not-found state; §6 — copy)
 */
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";

const NOT_FOUND_COPY = {
  heading: "Profile not found",
  subline:
    "We couldn\u2019t find a profile with that ID. It may have been removed, or the link may be incorrect.",
  ctaLabel: "Back to Family Vault",
  breadcrumbVault: "Family Vault",
  breadcrumbCurrent: "Profile not found",
} as const;

export default function ProfileDetailNotFound() {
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
          {NOT_FOUND_COPY.breadcrumbVault}
        </a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">{NOT_FOUND_COPY.breadcrumbCurrent}</span>
      </nav>

      <Card>
        <CardContent className="flex flex-col items-start gap-md p-lg">
          <h1 className="text-xl font-bold text-foreground sm:text-2xl">
            {NOT_FOUND_COPY.heading}
          </h1>
          <p className="text-sm text-foreground-secondary">
            {NOT_FOUND_COPY.subline}
          </p>
          <Button asChild variant="primary" size="md">
            <Link href={ROUTES.familyVault}>{NOT_FOUND_COPY.ctaLabel}</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
