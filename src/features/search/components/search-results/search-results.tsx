import { useSuspenseQuery } from "@tanstack/react-query";
import { ArticleList } from "#/features/news/components/article-list/article-list";
import { searchQueryOptions } from "#/features/news/queries/news-queries";
import { searchResultsTitle } from "./search-results.css";

export interface SearchResultsProps {
  query: string;
}

export function SearchResults({ query }: SearchResultsProps) {
  const { data: results } = useSuspenseQuery(searchQueryOptions({ q: query }));

  return (
    <div>
      <h1 className={searchResultsTitle}>Search results for “{query}”</h1>
      <ArticleList articles={results.articles} />
    </div>
  );
}
