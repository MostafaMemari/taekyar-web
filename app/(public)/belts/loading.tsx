import { CardGridSkeleton, HeroSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function BeltsLoading() {
  return (
    <div className="wrap ref-page">
      <LoadingLabel label="در حال بارگذاری کمربندها…" />
      <HeroSkeleton stats={3} />
      <CardGridSkeleton count={6} />
    </div>
  );
}
