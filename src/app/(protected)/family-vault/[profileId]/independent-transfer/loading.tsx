import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Loading state for the independent-transfer placeholder (PD-942) — light
 * skeleton sized for PageShell + one hero card.
 */
export default function IndependentTransferLoading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-2xl"
    >
      <div className="mb-1">
        <Skeleton className="h-3 w-20" />
      </div>
      <nav
        className="mb-tight flex flex-wrap gap-2"
        aria-hidden="true"
      >
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-2" />
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-2" />
        <Skeleton className="h-3 w-40" />
      </nav>
      <div className="mb-2xl">
        <Skeleton className="h-8 w-3/4 max-w-md" />
        <Skeleton className="mt-2 h-4 w-full" />
        <Skeleton className="mt-1 h-4 w-2/3" />
      </div>
      <Card className="border-l-4 border-l-primary/20">
        <CardContent className="flex flex-col gap-md p-lg sm:p-xl">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-6 w-4/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-12 w-48 rounded-pill" />
        </CardContent>
      </Card>
    </div>
  );
}
