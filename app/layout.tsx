import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono, Lalezar } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/site/site";
import { getSiteSettings } from "@/lib/site/site-settings";
import { AppBackground } from "@/components/shared/app-background";

const vazirmatn = localFont({
  src: "../fonts/vazirmatn/Vazirmatn-Variable.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["arabic", "latin"],
  weight: "400",
  display: "swap",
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
  return (
    <html
      lang="fa"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={cn(
        "h-full antialiased font-sans",
        vazirmatn.variable,
        lalezar.variable,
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
        <AppBackground>{children}</AppBackground>
      </body>
    </html>
  );
}
