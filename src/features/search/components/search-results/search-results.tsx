import { useSuspenseQuery } from "@tanstack/react-query";
import { SegmentedControl } from "#/components/ui/segmented-control/segmented-control";
import type { SortBy } from "#/features/news/api/news-api";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { SORT_OPTIONS } from "../../sort-options";
import { searchResultsControls, searchResultsTitle } from "./search-results.css";

export interface SearchResultsProps {
  query: string;
  sortBy: SortBy;
  onSortChange: (sortBy: SortBy) => void;
}

export function SearchResults({ query, sortBy, onSortChange }: SearchResultsProps) {
  const { data: results } = useSuspenseQuery(searchQueryOptions({ q: query, sortBy }));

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
    </div>
  );
}
