import {
  PageHeaderSkeleton,
  TableRowSkeleton,
} from "@/components/ui/Skeletons";

export default function SharesLoading() {
  return (
    <div className="w-full">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <TableRowSkeleton rows={6} columns={4} />
      </div>
    </div>
  );
}
