import { SpaceHome } from "@/components/reference/space-home";
import { SpaceShell } from "@/components/reference/space-shell";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getTechniqueSearchItems } from "@/lib/techniques";

export default async function Home() {
  const [settings, searchItems] = await Promise.all([getSiteSettings(), getTechniqueSearchItems()]);
  const appDownloadUrl = settings.appDownloadUrl ?? "https://taekyar-web.vercel.app";
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl}>
      <SpaceHome appDownloadUrl={appDownloadUrl} searchItems={searchItems} />
    </SpaceShell>
  );
}
