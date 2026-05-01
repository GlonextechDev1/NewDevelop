/**
 * FamilyMemberGridSkeleton — placeholder for the family-vault grid
 * while `useFamilyProfiles` is in its first load.
 *
 * Shape mirrors `FamilyMemberGrid` so the layout doesn't shift when
 * data arrives:
 *   - Section header (title + helper line + view-toggle stub)
 *   - 4-card grid (matches the `lg:grid-cols-4` breakpoint of the
 *     real grid; collapses to 1/2 columns at narrower widths so the
 *     skeleton doesn't oversell row count on mobile)
 *
 * `role="status"` + `aria-label` keeps assistive tech informed about
 * the load. Inner skeletons remain `aria-hidden` (per the `Skeleton`
 * primitive) so the user only hears the overall status once.
 */
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

const PLACEHOLDER_CARD_COUNT = 4;

export default function FamilyMemberGridSkeleton() {
  return (
    <section
      aria-label="Loading family profiles"
      role="status"
      className="mb-xl"
    >
      {/* ── Section Header skeleton ──────────────────────────────────── */}
      <div className="mb-md flex items-end justify-between">
        <div className="flex flex-col gap-2xs">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-64" />
        </div>
        <Skeleton className="h-8 w-24 rounded-pill" />
      </div>

      {/* ── Card grid skeleton ───────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: PLACEHOLDER_CARD_COUNT }, (_, i) => (
          <Card key={`grid-skeleton-${i}`}>
            <CardContent className="flex flex-col gap-sm p-md">
              <div className="flex items-center gap-sm">
                <Skeleton className="h-12 w-12 shrink-0 rounded-2xl" />
                <div className="flex flex-1 flex-col gap-2xs">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
              <div className="mt-tight flex items-center gap-xs">
                <Skeleton className="h-5 w-16 rounded-pill" />
                <Skeleton className="h-5 w-20 rounded-pill" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
