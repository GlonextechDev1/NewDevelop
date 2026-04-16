import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/Skeletons";

export default function UploadsLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl">
        <CardSkeleton header={false} lines={5} />
      </div>
    </div>
  );
}
