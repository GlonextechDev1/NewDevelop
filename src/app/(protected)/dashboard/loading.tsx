import { Skeleton } from "@/components/ui/Skeleton";
import { CardSkeleton } from "@/components/ui/Skeletons";

export default function DashboardLoading() {
  return (
    <div className="w-full space-y-2xl">
      {/* Greeting */}
      <div className="mb-0 flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between">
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
      <div className="mb-0 grid gap-md sm:grid-cols-3">
        <CardSkeleton header={false} lines={3} />
        <CardSkeleton header={false} lines={3} />
        <CardSkeleton header={false} lines={3} />
      </div>

      {/* Timeline */}
      <div className="mb-0">
        <Skeleton className="mb-md h-5 w-36" />
        <div className="flex gap-md">
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-card" />
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-card" />
          <Skeleton className="h-20 min-w-[220px] flex-1 rounded-card" />
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 gap-md lg:grid-cols-12 lg:gap-x-lg">
        <div className="lg:col-span-8">
          <Skeleton className="mb-md h-5 w-44" />
          <CardSkeleton header={false} lines={4} />
        </div>
        <div className="lg:col-span-4">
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
