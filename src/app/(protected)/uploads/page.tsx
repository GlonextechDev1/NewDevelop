import { Suspense } from "react";

import { Skeleton } from "@/components/ui/Skeleton";
import UploadsWorkspace from "@/components/uploads/UploadsWorkspace";

function UploadsWorkspaceFallback() {
  return (
    <div className="mx-auto flex w-full flex-col gap-lg">
      <Skeleton className="h-[26rem] rounded-[2rem]" />
      <div className="grid gap-lg xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-lg">
          <Skeleton className="h-72 rounded-[2rem]" />
          <Skeleton className="h-44 rounded-[2rem]" />
          <Skeleton className="h-64 rounded-[2rem]" />
        </div>
        <div className="flex flex-col gap-lg">
          <Skeleton className="h-80 rounded-[2rem]" />
          <Skeleton className="h-56 rounded-[2rem]" />
        </div>
      </div>
    </div>
  );
}

export default function UploadsPage() {
  return (
    <div className="mx-auto w-full max-w-full">
      <Suspense fallback={<UploadsWorkspaceFallback />}>
        <UploadsWorkspace />
      </Suspense>
    </div>
  );
}
