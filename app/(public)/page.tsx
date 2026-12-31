import { SpaceHome } from "@/components/reference/space-home";
import { SpaceShell } from "@/components/reference/space-shell";
import { getSiteSettings } from "@/lib/site/site-settings";

export default async function Home() {
  const settings = await getSiteSettings();
  const appDownloadUrl = settings.appDownloadUrl ?? "https://taekyar-web.vercel.app";
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl}>
      <SpaceHome appDownloadUrl={appDownloadUrl} />
    </SpaceShell>
  );
}
