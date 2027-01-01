import { DbPageSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function DbPageLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری برگه…" />
      <DbPageSkeleton />
    </>
  );
}
