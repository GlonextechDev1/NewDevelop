import { ListSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function PrescriptionsLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <ListSkeleton rows={4} />
      </div>
    </div>
  );
}
