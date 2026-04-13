import {
  PageHeaderSkeleton,
  TableRowSkeleton,
} from "@/components/ui/skeletons";

export default function SharesLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <TableRowSkeleton rows={6} columns={4} />
      </div>
    </div>
  );
}
