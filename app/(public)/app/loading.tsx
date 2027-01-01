import { CardGridSkeleton, HeroSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function AppLoading() {
  return (
    <div className="wrap ref-page">
      <LoadingLabel label="در حال بارگذاری اپ تک یار…" />
      <HeroSkeleton actions />
      <CardGridSkeleton count={4} gridClassName="ref-grid-2" />
    </div>
  );
}
