import { ContactSkeleton, LoadingLabel } from "@/components/reference/public-skeletons";

export default function ContactLoading() {
  return (
    <>
      <LoadingLabel label="در حال بارگذاری تماس…" />
      <ContactSkeleton />
    </>
  );
}
