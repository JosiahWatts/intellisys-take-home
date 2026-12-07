import { createFileRoute } from "@tanstack/react-router";
import type { SortBy } from "#/features/news/api/news-api";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { SearchResults } from "#/features/search/components/search-results/search-results";
import { DEFAULT_SORT, isSortBy } from "#/features/search/sort-options";
import { typography } from "#/styles/tokens/typography.css";

type SearchRouteParams = {
  q: string;
  sortBy?: SortBy;
};

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchRouteParams => ({
    q: typeof search.q === "string" ? search.q : "",
    sortBy: isSortBy(search.sortBy) ? search.sortBy : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q, sortBy: search.sortBy ?? DEFAULT_SORT }),
  loader: ({ context, deps }) => {
    if (!deps.q) return;
    return context.queryClient.infiniteQuery(searchQueryOptions(deps));
  },
  component: SearchView,
});

function SearchView() {
  const { q, sortBy = DEFAULT_SORT } = Route.useSearch();
  const navigate = Route.useNavigate();

  if (!q) {
    return <h1 className={typography.pageTitle}>Search news</h1>;
  }

  return (
    <SearchResults
      query={q}
      sortBy={sortBy}
      onSortChange={(nextSortBy) =>
        navigate({
          search: (prev) => ({
            ...prev,
            sortBy: nextSortBy === DEFAULT_SORT ? undefined : nextSortBy,
          }),
        })
      }
    />
  );
}
