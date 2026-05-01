import { ListSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function PrescriptionsLoading() {
  return (
    <div className="w-full">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <ListSkeleton rows={4} />
      </div>
    </div>
  );
}
