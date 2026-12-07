import { type InfiniteData, infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { MAX_SEARCH_RESULTS, newsApi, SEARCH_PAGE_SIZE } from "../api/news-api";
import type { SearchParams } from "../api/news-api.types";
import type { Article, ArticleFeed } from "../types";

export const topStoriesQueryOptions = () => {
  return queryOptions({
    queryKey: ["news", "top-stories"],
    queryFn: ({ signal }) => newsApi.getTopHeadlines(signal),
  });
};

export type SearchQuery = Pick<SearchParams, "q" | "sortBy">;
export type SearchResultsData = ArticleFeed & { loadedPages: number };

export const searchQueryOptions = (query: SearchQuery) => {
  return infiniteQueryOptions({
    queryKey: ["news", "search", query],
    queryFn: ({ pageParam, signal }) =>
      newsApi.search({ ...query, page: pageParam, pageSize: SEARCH_PAGE_SIZE }, signal),
    initialPageParam: 1,
    getNextPageParam,
    select: selectSearchResults,
  });
};

function getNextPageParam(lastPage: ArticleFeed, _allPages: ArticleFeed[], lastPageParam: number) {
  const reachableResults = Math.min(lastPage.totalResults, MAX_SEARCH_RESULTS);
  const hasMore = lastPageParam * SEARCH_PAGE_SIZE < reachableResults;

  if (!hasMore || lastPage.articles.length === 0) {
    return undefined;
  }

  return lastPageParam + 1;
}

/** Flattens loaded pages, dropping articles that shifted onto more than one page. */
function selectSearchResults(data: InfiniteData<ArticleFeed, number>): SearchResultsData {
  const seenIds = new Set<string>();
  const articles: Article[] = [];

  for (const page of data.pages) {
    for (const article of page.articles) {
      if (seenIds.has(article.id)) continue;
      seenIds.add(article.id);
      articles.push(article);
    }
  }

  return {
    articles,
    totalResults: data.pages[0]?.totalResults ?? 0,
    loadedPages: data.pages.length,
  };
}
