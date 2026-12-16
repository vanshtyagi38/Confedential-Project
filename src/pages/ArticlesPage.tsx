import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import PageSEO from "@/components/PageSEO";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 24;

const ArticlesPage = () => {
  const [params, setParams] = useSearchParams();
  const rawPage = Number(params.get("page") || 1);
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-articles", page],
    queryFn: async () => {
      const { data, count, error } = await supabase.from("seo_pages")
        .select("slug, title, meta_description", { count: "exact" })
        .eq("status", "published")
        .order("created_at", { ascending: false }).order("slug")
        .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
      if (error) throw error;
      return { pages: data || [], count: count || 0 };
    },
  });
  const path = page === 1 ? "/articles" : `/articles?page=${page}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO title="AI Chat, Privacy & Conversation Guides | SingleTape" description="Explore practical guides to fictional AI friends, anonymous chat privacy, and respectful conversation starters. Educational content for adults 18+." path={path} />
      <header className="border-b border-border px-4 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary">SingleTape</Link>
          <Button asChild size="sm"><Link to="/onboarding">Start Chatting</Link></Button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-3 text-3xl font-bold">Conversation & AI Chat Guides</h1>
        <p className="mb-6 text-muted-foreground">Practical conversation ideas, privacy checklists, and honest guides to fictional AI friends. For adults 18+. SingleTape is not a dating or matchmaking agency.</p>
        {isLoading && <p role="status">Loading guides…</p>}
        {isError && <p role="alert">Guides could not load. Please refresh and try again.</p>}
        {data && <>
          <p className="mb-4 text-sm text-muted-foreground">{data.count} published guides · Page {page}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.pages.map(article => <Link key={article.slug} to={`/${article.slug}`} className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary">
              <h2 className="mb-2 text-lg font-semibold">{article.title}</h2>
              <p className="text-sm text-muted-foreground">{article.meta_description}</p>
            </Link>)}
          </div>
          {data.pages.length === 0 && <p>No guides on this page.</p>}
          <nav aria-label="Guide pages" className="mt-8 flex items-center gap-4">
            {page > 1 && <Link to={page === 2 ? "/articles" : `/articles?page=${page - 1}`} className="font-semibold text-primary underline">Previous guides</Link>}
            {page * PAGE_SIZE < data.count && <Link to={`/articles?page=${page + 1}`} className="font-semibold text-primary underline">Next guides</Link>}
            {data.pages.length === 0 && page > 1 && <Button variant="outline" onClick={() => setParams({})}>Back to first page</Button>}
          </nav>
        </>}
      </main>
      <footer className="flex flex-wrap justify-center gap-4 border-t border-border px-4 py-6 text-sm text-muted-foreground">
        <Link to="/">Home</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/refund">Refund</Link>
      </footer>
    </div>
  );
};

export default ArticlesPage;