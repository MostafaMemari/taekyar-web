import { SpaceShell } from "@/components/reference/space-shell";
import { NotFoundContent } from "@/components/shared/not-found-content";
import { Section } from "@/components/shared/section";

export const metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SpaceShell appDownloadUrl="https://taekyar-web.vercel.app">
      <main>
        <Section>
          <NotFoundContent />
        </Section>
      </main>
    </SpaceShell>
  );
}
