import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { renderSeoSitemap, type PublishedSeoEntry } from "../_shared/seo-sitemap.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseKey) throw new Error("Missing configuration");
    const supabase = createClient(supabaseUrl, supabaseKey);

    const pages: PublishedSeoEntry[] = [];
    let offset = 0;
    while (true) {
      const { data, error } = await supabase.from("seo_pages").select("slug, updated_at")
        .eq("status", "published").order("slug").range(offset, offset + 499);
      if (error) throw error;
      if (!data?.length) break;
      pages.push(...data);
      offset += data.length;
    }

    return new Response(renderSeoSitemap(pages, true), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=1800",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (e) {
    console.error("sitemap-seo error:", e);
    return new Response("Error generating SEO sitemap", { status: 500, headers: corsHeaders });
  }
});
