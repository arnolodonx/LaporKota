import { Skeleton } from "@/components/ui/Skeleton";

export default function LaporLoading() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-6">
      <div className="max-w-[680px] space-y-6">
        <Skeleton className="h-9 w-72" />
        <Skeleton className="h-[520px] w-full" />
      </div>
    </div>
  );
}
