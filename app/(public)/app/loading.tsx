import { AppSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function AppLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری اپ تک یار…" />
      <AppSkeleton />
    </>
  );
}
