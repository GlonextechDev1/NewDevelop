/**
 * Profile workspace — page loading fallback (overview + section routes).
 */
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ProfileDetailLoading() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="w-full"
    >
      <div className="mb-tight flex items-center gap-sm">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-3" />
        <Skeleton className="h-3 w-32" />
      </div>

      <div className="mb-lg flex gap-xs overflow-x-hidden border-b border-border/60 pb-3">
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-36 rounded-full" />
        <Skeleton className="h-9 w-40 rounded-full" />
      </div>

      <Card className="mb-xl overflow-hidden">
        <CardContent className="flex flex-col gap-md p-lg sm:flex-row sm:items-center sm:gap-lg">
          <Skeleton className="h-16 w-16 shrink-0 rounded-full sm:h-20 sm:w-20" />
          <div className="flex flex-1 flex-col gap-xs">
            <Skeleton className="h-7 w-56 sm:w-72" />
            <Skeleton className="h-4 w-40" />
            <div className="mt-tight flex items-center gap-xs">
              <Skeleton className="h-5 w-20 rounded-pill" />
              <Skeleton className="h-5 w-28 rounded-pill" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-lg">
        <Skeleton className="h-2 w-full" />
        <div className="mt-md grid grid-cols-1 gap-sm sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <Card
              key={`sum-${i}`}
              className="border border-border/60"
            >
              <CardContent className="p-md">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="mt-2 h-6 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mb-lg flex flex-col gap-sm">
        <Skeleton className="h-5 w-44" />
        <Card className="border-l-4 border-l-muted-foreground/20">
          <CardContent className="flex flex-col gap-sm p-lg">
            <Skeleton className="h-4 w-24 rounded-pill" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
