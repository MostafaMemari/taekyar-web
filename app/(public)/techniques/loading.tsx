import { LoadingLabel, TechniquesSkeleton } from "@/components/reference/public-skeletons";

export default function TechniquesLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری فن ها…" />
      <TechniquesSkeleton />
    </>
  );
}
