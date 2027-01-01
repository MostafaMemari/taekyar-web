import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="wrap ref-page">
      <NotFoundContent />
    </div>
  );
}
