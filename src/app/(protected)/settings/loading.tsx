import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/skeletons";

export default function SettingsLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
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
