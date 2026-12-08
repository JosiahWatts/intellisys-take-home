import { createFileRoute } from "@tanstack/react-router";
import { StatusMessage } from "#/components/ui/status-message/status-message";
import type { SortBy } from "#/features/news/api/news-api.types";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { BrowseTopStoriesLink } from "#/features/search/components/browse-top-stories-link/browse-top-stories-link";
import { SearchResults } from "#/features/search/components/search-results/search-results";
import { DEFAULT_SORT, isSortBy } from "#/features/search/sort-options";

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
  loader: ({ context, deps, abortController }) => {
    if (!deps.q) return;

    const { queryKey } = searchQueryOptions(deps);
    abortController.signal.addEventListener("abort", () => {
      context.queryClient.cancelQueries({ queryKey, exact: true });
    });

    return context.queryClient.infiniteQuery(searchQueryOptions(deps));
  },
  head: ({ match }) => ({
    meta: [
      {
        title: match.search.q ? `Results for “${match.search.q}” | NewsRoom` : "Search | NewsRoom",
      },
    ],
  }),
  component: SearchView,
});

function SearchView() {
  const { q, sortBy = DEFAULT_SORT } = Route.useSearch();
  const navigate = Route.useNavigate();

  if (!q) {
    return (
      <StatusMessage
        icon="search"
        title="Enter a search term"
        description="Try a topic, a person or a place to find articles."
      >
        <BrowseTopStoriesLink />
      </StatusMessage>
    );
  }

  return (
    <SearchResults
      query={q}
      sortBy={sortBy}
      onSortChange={(nextSortBy) =>
        navigate({
          resetScroll: false,
          search: (prev) => ({
            ...prev,
            sortBy: nextSortBy === DEFAULT_SORT ? undefined : nextSortBy,
          }),
        })
      }
    />
  );
}
