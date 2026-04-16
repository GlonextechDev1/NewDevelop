import { Skeleton } from "@/components/ui/Skeleton";
import { CardSkeleton } from "@/components/ui/Skeletons";

export default function FamilyVaultLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl" role="status" aria-label="Loading Family Vault">
      {/* Header skeleton */}
      <div className="mb-xl">
        <div className="flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-md">
            <Skeleton className="h-14 w-14 rounded-2xl sm:h-16 sm:w-16" />
            <div className="flex flex-col gap-xs">
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-4 w-72" />
            </div>
          </div>
          <div className="flex items-center gap-sm">
            <Skeleton className="h-10 w-32 rounded-full" />
            <Skeleton className="h-7 w-44 rounded-lg" />
          </div>
        </div>
        {/* Search + filter toolbar */}
        <div className="mt-lg flex flex-col gap-sm sm:flex-row sm:items-center sm:justify-between">
          <Skeleton className="h-10 w-full rounded-lg sm:max-w-sm" />
          <div className="flex items-center gap-sm">
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-16 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Summary cards skeleton */}
      <div className="mb-xl">
        <div className="mb-md flex flex-col gap-xs">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3.5 w-56" />
        </div>
        <div className="grid gap-md grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <CardSkeleton key={`summary-${i}`} header lines={2} />
          ))}
        </div>
      </div>

      {/* Quick actions skeleton */}
      <div className="mb-xl">
        <div className="mb-md flex flex-col gap-xs">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-3.5 w-52" />
        </div>
        <div className="grid gap-md grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <CardSkeleton key={`action-${i}`} header lines={2} />
          ))}
        </div>
      </div>

      {/* Profile grid skeleton */}
      <div className="mb-xl">
        <div className="mb-md flex flex-col gap-xs">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3.5 w-64" />
        </div>
        <div className="grid gap-md grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <CardSkeleton key={`profile-${i}`} header lines={4} footer />
          ))}
        </div>
      </div>

      {/* Trust section skeleton */}
      <div>
        <div className="mb-md flex flex-col gap-xs">
          <Skeleton className="h-5 w-56" />
          <Skeleton className="h-3.5 w-72" />
        </div>
        <div className="grid gap-md grid-cols-1 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, i) => (
            <CardSkeleton key={`trust-${i}`} header={false} lines={3} />
          ))}
        </div>
      </div>
    </div>
  );
}
