import { FamilySkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function TechniqueFamilyLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری خانواده فن…" />
      <FamilySkeleton />
    </>
  );
}
