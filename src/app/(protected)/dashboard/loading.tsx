import { Skeleton } from "@/components/ui/Skeleton";
import { CardSkeleton } from "@/components/ui/Skeletons";

export default function DashboardLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      {/* Greeting */}
      <div className="mb-xl flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Skeleton className="h-8 w-72" />
          <Skeleton className="mt-xs h-4 w-56" />
        </div>
        <div className="flex gap-sm">
          <Skeleton className="h-8 w-24 rounded-pill" />
          <Skeleton className="h-8 w-32 rounded-pill" />
          <Skeleton className="h-8 w-28 rounded-pill" />
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-xl grid gap-md sm:grid-cols-3">
        <CardSkeleton header={false} lines={3} />
        <CardSkeleton header={false} lines={3} />
        <CardSkeleton header={false} lines={3} />
      </div>

      {/* Timeline */}
      <div className="mb-xl">
        <Skeleton className="mb-md h-5 w-36" />
        <div className="flex gap-md">
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-lg" />
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-lg" />
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-lg" />
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid gap-md lg:grid-cols-[1fr_380px]">
        <div>
          <Skeleton className="mb-md h-5 w-44" />
          <CardSkeleton header={false} lines={4} />
        </div>
        <div>
          <Skeleton className="mb-md h-5 w-36" />
          <div className="flex flex-col gap-md">
            <CardSkeleton header={false} lines={4} />
            <CardSkeleton header={false} lines={3} />
          </div>
        </div>
      </div>
    </div>
  );
}
