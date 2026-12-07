import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Button } from "#/components/ui/button/button";
import { SegmentedControl } from "#/components/ui/segmented-control/segmented-control";
import type { SortBy } from "#/features/news/api/news-api";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { visuallyHidden } from "#/styles/utilities.css";
import { SORT_OPTIONS } from "../../sort-options";
import {
  endOfResults,
  loadMore,
  searchResultsControls,
  searchResultsTitle,
} from "./search-results.css";

export interface SearchResultsProps {
  query: string;
  sortBy: SortBy;
  onSortChange: (sortBy: SortBy) => void;
}

export function SearchResults({ query, sortBy, onSortChange }: SearchResultsProps) {
  const {
    data: results,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useSuspenseInfiniteQuery(searchQueryOptions({ q: query, sortBy }));

  // The load more button unmounts after the last page; if it had focus, hand it to the end message.
  function focusEndOfResults(element: HTMLParagraphElement | null) {
    if (element && document.activeElement === document.body) element.focus();
  }

  return (
    <div>
      <h1 className={searchResultsTitle}>Results for “{query}”</h1>
      <div className={searchResultsControls}>
        <SegmentedControl
          label="Sort by"
          options={SORT_OPTIONS}
          value={sortBy}
          onValueChange={onSortChange}
        />
      </div>

      <ArticleList articles={results.articles} />

      <p className={visuallyHidden} aria-live="polite">
        Showing {results.articles.length} of {results.totalResults} results
      </p>

      {hasNextPage && (
        <div className={loadMore}>
          <Button
            variant="outline"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            focusableWhenDisabled
          >
            {isFetchingNextPage ? "Loading…" : "Load more results"}
          </Button>
        </div>
      )}

      {!hasNextPage && results.articles.length > 0 && (
        <p ref={focusEndOfResults} tabIndex={-1} className={endOfResults}>
          You’ve reached the end. You’re all caught up!
        </p>
      )}
    </div>
  );
}
