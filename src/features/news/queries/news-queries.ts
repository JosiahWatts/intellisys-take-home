import { type InfiniteData, infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { MAX_SEARCH_RESULTS, newsApi, SEARCH_PAGE_SIZE, type SearchParams } from "../api/news-api";
import type { Article, ArticleFeed } from "../types";

export const topStoriesQueryOptions = () => {
  return queryOptions({
    queryKey: ["news", "top-stories"],
    queryFn: () => newsApi.getTopHeadlines(),
  });
};

export type SearchQuery = Pick<SearchParams, "q" | "sortBy">;

export type SearchResultsData = ArticleFeed & {
  loadedPages: number;
};

export const searchQueryOptions = (query: SearchQuery) => {
  return infiniteQueryOptions({
    queryKey: ["news", "search", query],
    queryFn: ({ pageParam }) =>
      newsApi.search({ ...query, page: pageParam, pageSize: SEARCH_PAGE_SIZE }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      const reachableResults = Math.min(lastPage.totalResults, MAX_SEARCH_RESULTS);
      const hasMore = lastPageParam * SEARCH_PAGE_SIZE < reachableResults;
      return hasMore && lastPage.articles.length > 0 ? lastPageParam + 1 : undefined;
    },
    select: selectSearchResults,
  });
};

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
