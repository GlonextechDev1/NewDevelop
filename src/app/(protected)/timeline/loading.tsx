import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/skeletons";

export default function TimelineLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl space-y-4">
        <CardSkeleton header lines={2} />
        <CardSkeleton header lines={4} />
      </div>
    </div>
  );
}
