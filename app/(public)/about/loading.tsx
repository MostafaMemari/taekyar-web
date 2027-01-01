import { AboutSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function AboutLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری درباره تک یار…" />
      <AboutSkeleton />
    </>
  );
}
