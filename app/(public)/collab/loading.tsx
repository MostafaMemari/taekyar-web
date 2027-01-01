import { CollabSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function CollabLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری همکاری…" />
      <CollabSkeleton />
    </>
  );
}
