import { BeltsSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function BeltsLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری کمربندها…" />
      <BeltsSkeleton />
    </>
  );
}
