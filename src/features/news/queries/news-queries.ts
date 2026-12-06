import { queryOptions } from "@tanstack/react-query";
import { newsApi } from "../api/news-api";

export const topStoriesQueryOptions = () => {
  return queryOptions({
    queryKey: ["news", "top-stories"],
    queryFn: () => newsApi.getTopHeadlines(),
  });
};
