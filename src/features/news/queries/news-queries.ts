import { queryOptions } from "@tanstack/react-query";
import { newsApi, type SearchParams } from "../api/news-api";

export const topStoriesQueryOptions = () => {
  return queryOptions({
    queryKey: ["news", "top-stories"],
    queryFn: () => newsApi.getTopHeadlines(),
  });
};

export const searchQueryOptions = (params: SearchParams) => {
  return queryOptions({
    queryKey: ["news", "search", params],
    queryFn: () => newsApi.search(params),
  });
};
