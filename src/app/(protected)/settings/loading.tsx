import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function SettingsLoading() {
  return (
    <div className="w-full">
      <PageHeaderSkeleton description />
      <div className="mt-2xl space-y-4">
        <CardSkeleton header lines={3} />
        <CardSkeleton header lines={3} />
        <CardSkeleton header lines={3} />
        <CardSkeleton header lines={3} />
      </div>
    </div>
  );
}
