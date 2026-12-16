import { describe, it, expect } from "vitest";
import { renderSeoSitemap } from "../../supabase/functions/_shared/seo-sitemap";

describe("public article sitemaps", () => {
  it("includes the public directory but excludes protected account pages", () => {
    const xml = renderSeoSitemap([]);
    expect(xml).toContain("https://singletape.lovable.app/articles</loc>");
    for (const path of ["/earn", "/admin", "/chat", "/recharge", "/profile"]) {
      expect(xml).not.toContain(`https://singletape.lovable.app${path}</loc>`);
    }
  });
  it("preserves page-specific update dates and does not invent missing dates", () => {
    const xml = renderSeoSitemap([{ slug: "updated-guide", updated_at: "2026-10-13T12:00:00Z" }, { slug: "undated-guide", updated_at: null }], true);
    expect(xml).toContain("updated-guide</loc><lastmod>2026-10-13</lastmod>");
    expect(xml).toContain("undated-guide</loc></url>");
  });
  it("includes every supplied published article beyond one response limit", () => {
    const pages = Array.from({ length: 1101 }, (_, i) => ({ slug: `guide-${i}`, updated_at: null }));
    const xml = renderSeoSitemap(pages, true);
    expect(xml.match(/<url>/g)).toHaveLength(1101);
    expect(xml).toContain("/guide-1100</loc>");
    expect(xml).not.toContain("/articles</loc>");
  });
  it("encodes article paths without breaking XML", () => {
    expect(renderSeoSitemap([{ slug: "a&b", updated_at: null }], true)).toContain("/a%26b</loc>");
  });
});