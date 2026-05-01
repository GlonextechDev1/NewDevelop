import { Skeleton } from "@/components/ui/Skeleton";
import { CardSkeleton } from "@/components/ui/Skeletons";

export default function UploadsLoading() {
  return (
    <div className="w-full">
      <Skeleton className="h-[26rem] rounded-[2rem]" />
      <div className="mt-lg grid gap-lg xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-lg">
          <CardSkeleton header={false} lines={6} />
          <CardSkeleton header={false} lines={4} />
          <CardSkeleton header={false} lines={5} />
        </div>
        <div className="flex flex-col gap-lg">
          <CardSkeleton header={false} lines={7} />
          <CardSkeleton header={false} lines={5} />
        </div>
      </div>
    </div>
  );
}
