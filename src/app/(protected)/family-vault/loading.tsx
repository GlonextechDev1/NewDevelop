import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/skeletons";

export default function FamilyVaultLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton header lines={3} />
        <CardSkeleton header lines={3} />
        <CardSkeleton header lines={3} />
      </div>
    </div>
  );
}
