import { LoadingLabel, TechniqueSkeleton } from "@/components/reference/public-skeletons";
import { SpaceShell } from "@/components/reference/space-shell";

export default function TechniqueLoading() {
  return (
    <SpaceShell appDownloadUrl="">
      <LoadingLabel label="در حال بارگذاری صفحه فن…" />
      <TechniqueSkeleton />
    </SpaceShell>
  );
}
