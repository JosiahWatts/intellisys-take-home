import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Button } from "#/components/ui/button/button";
import { SegmentedControl } from "#/components/ui/segmented-control/segmented-control";
import { StatusMessage } from "#/components/ui/status-message/status-message";
import type { SortBy } from "#/features/news/api/news-api.types";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { visuallyHidden } from "#/styles/utilities.css";
import { SORT_OPTIONS } from "../../sort-options";
import { BrowseTopStoriesLink } from "../browse-top-stories-link/browse-top-stories-link";
import {
  endOfResults,
  loadMore,
  loadMoreError,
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
    isFetchNextPageError,
  } = useSuspenseInfiniteQuery(searchQueryOptions({ q: query, sortBy }));

  // The load more button unmounts after the last page; if it had focus, hand it to the end message.
  function focusEndOfResults(element: HTMLParagraphElement | null) {
    if (element && document.activeElement === document.body) element.focus();
  }

  if (results.articles.length === 0) {
    return (
      <StatusMessage
        icon="searchX"
        title={`No results for “${query}”`}
        description="Check the spelling or try a broader term."
      >
        <BrowseTopStoriesLink />
      </StatusMessage>
    );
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
          {isFetchNextPageError && (
            <p role="alert" className={loadMoreError}>
              Couldn't load more results.
            </p>
          )}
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

      {!hasNextPage && (
        <p ref={focusEndOfResults} tabIndex={-1} className={endOfResults}>
          You've reached the end. You're all caught up!
        </p>
      )}
    </div>
  );
}
