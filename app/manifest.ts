import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "تک یار | مرجع تکواندو",
    short_name: "تک یار",
    description: "مرجع فارسی تکواندو؛ آموزش فن ها، فرم ها و پومسه، مسیر کمربندها و مقاله های آموزشی.",
    start_url: "/",
    display: "standalone",
    lang: "fa",
    dir: "rtl",
    background_color: "#ffffff",
    theme_color: "#cd2e3a",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
