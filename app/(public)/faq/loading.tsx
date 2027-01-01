import { FaqSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function FaqLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری پرسش های متداول…" />
      <FaqSkeleton />
    </>
  );
}
