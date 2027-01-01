import { HomeSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";
import { SpaceShell } from "@/components/reference/space-shell";

export default function PublicLoading() {
  return (
    <SpaceShell appDownloadUrl="">
      <LoadingLabel label="در حال بارگذاری صفحه اصلی…" />
      <HomeSkeleton />
    </SpaceShell>
  );
}
