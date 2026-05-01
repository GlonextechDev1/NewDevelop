import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function HelpLoading() {
  return (
    <div className="w-full">
      <PageHeaderSkeleton description />
      <div className="mt-2xl grid gap-4 sm:grid-cols-2">
        <CardSkeleton header lines={2} />
        <CardSkeleton header lines={2} />
      </div>
    </div>
  );
}
