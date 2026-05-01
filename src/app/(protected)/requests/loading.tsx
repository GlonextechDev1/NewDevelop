import { ListSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function RequestsLoading() {
  return (
    <div className="w-full">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <ListSkeleton rows={5} />
      </div>
    </div>
  );
}
