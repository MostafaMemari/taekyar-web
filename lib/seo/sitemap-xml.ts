export interface SitemapXmlUrl {
  loc: string;
  lastmod?: Date | null;
  changeFrequency?: string;
  priority?: number;
  images?: string[];
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function urlSetXml(entries: SitemapXmlUrl[]): string {
  const body = entries
    .map(({ loc, lastmod, changeFrequency, priority, images }) => {
      const lastmodTag = lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : "";
      const changefreqTag = changeFrequency ? `<changefreq>${changeFrequency}</changefreq>` : "";
      const priorityTag = typeof priority === "number" ? `<priority>${priority}</priority>` : "";
      const imageTags = (images ?? []).map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`).join("");
      return `<url><loc>${escapeXml(loc)}</loc>${lastmodTag}${changefreqTag}${priorityTag}${imageTags}</url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(entries: { loc: string; lastmod?: Date | null }[]): string {
  const body = entries
    .map(({ loc, lastmod }) => {
      const lastmodTag = lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : "";
      return `<sitemap><loc>${escapeXml(loc)}</loc>${lastmodTag}</sitemap>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
