export type PublishedSeoEntry = { slug: string; updated_at: string | null };
const ORIGIN = "https://singletape.lovable.app";
const PUBLIC_PATHS = ["/", "/articles", "/onboarding", "/reels", "/privacy", "/terms", "/refund"];

export function renderSeoSitemap(pages: PublishedSeoEntry[], articlesOnly = false): string {
  const entries = articlesOnly ? [] : PUBLIC_PATHS.map(path => `  <url><loc>${ORIGIN}${path}</loc></url>`);
  for (const page of pages) {
    // The stored update is page-specific; never substitute the generation date.
    const date = page.updated_at?.slice(0, 10);
    const lastmod = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? `<lastmod>${date}</lastmod>` : "";
    entries.push(`  <url><loc>${ORIGIN}/${encodeURIComponent(page.slug)}</loc>${lastmod}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`;
}