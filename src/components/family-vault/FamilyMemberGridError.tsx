/**
 * FamilyMemberGridError — inline error state for the family-vault grid.
 *
 * Rendered by the family-vault page when `useFamilyProfiles().isError`
 * is true (e.g. backend unreachable, schema parse failure). Stays
 * **inline** — same vertical position as the grid would occupy — so
 * the page chrome (header, summary, quick actions, trust panel) keeps
 * rendering and the user doesn't lose context.
 *
 * Tone matches `app/(protected)/family-vault/[profileId]/error.tsx`
 * (calm, declarative, single primary action) per the family-vault
 * surface conventions established in PD-865/PD-866.
 *
 * `onRetry` wires to the TanStack Query refetch — calling it triggers
 * the same network round-trip without unmounting the page.
 */
"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const ERROR_COPY = {
  heading: "We couldn\u2019t load your family profiles",
  subline:
    "Something went wrong on our side. Try again in a moment — your data is safe.",
  retryLabel: "Try again",
} as const;

export interface FamilyMemberGridErrorProps {
  onRetry: () => void;
}

export default function FamilyMemberGridError({
  onRetry,
}: FamilyMemberGridErrorProps) {
  return (
    <section
      role="alert"
      aria-live="polite"
      aria-label="Family profiles failed to load"
      className="mb-xl"
    >
      <Card>
        <CardContent className="flex flex-col items-start gap-md p-lg">
          <h2 className="text-base font-bold text-foreground">
            {ERROR_COPY.heading}
          </h2>
          <p className="text-sm text-foreground-secondary">
            {ERROR_COPY.subline}
          </p>
          <Button onClick={onRetry} variant="primary" size="md">
            {ERROR_COPY.retryLabel}
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
