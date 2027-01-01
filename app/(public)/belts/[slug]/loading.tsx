import { BeltsSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function BeltDetailLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری کمربند…" />
      <BeltsSkeleton />
    </>
  );
}
