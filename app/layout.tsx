import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { preload } from "react-dom";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/site/site";
import { getSiteSettings } from "@/lib/site/site-settings";
import { AppBackground } from "@/components/shared/app-background";
import { ScrollReset } from "@/components/layout/scroll-reset";
import { AppProviders } from "@/components/providers/app-providers";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings.defaultSeoTitle ?? settings.siteTitle;
  const description = settings.defaultSeoDescription ?? settings.siteDescription;
  const ogImage = settings.ogImage.url
    ? [{ url: settings.ogImage.url, ...(settings.ogImage.alt ? { alt: settings.ogImage.alt } : {}) }]
    : undefined;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${settings.siteName}`,
    },
    description,
    ...(settings.favicon.url ? { icons: { icon: settings.favicon.url } } : {}),
    openGraph: {
      siteName: settings.siteName,
      locale: "fa_IR",
      type: "website",
      ...(ogImage ? { images: ogImage } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      ...(ogImage ? { images: ogImage } : {}),
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  preload("/api/fonts/dastkhat", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn(
        "h-full antialiased font-sans",
        geistMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.taekyarTheme=localStorage.getItem('taekyar-theme')==='dark'?'dark':'light'}catch{document.documentElement.dataset.taekyarTheme='light'}",
          }}
        />
        <Suspense fallback={null}>
          <ScrollReset />
        </Suspense>
        <AppProviders>
          <AppBackground>{children}</AppBackground>
        </AppProviders>
      </body>
    </html>
  );
}
