import { createFileRoute } from "@tanstack/react-router";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { SearchResults } from "#/features/search/components/search-results/search-results";
import { typography } from "#/styles/tokens/typography.css";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: ({ context, deps }) => {
    if (!deps.q) return;
    return context.queryClient.query(searchQueryOptions({ q: deps.q }));
  },
  component: SearchView,
});

function SearchView() {
  const { q } = Route.useSearch();

  if (!q) {
    return <h1 className={typography.pageTitle}>Search news</h1>;
  }

  return <SearchResults query={q} />;
}
