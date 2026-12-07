import type { ArticleFeed } from "../types";
import { getMockSearchResponse, mockNewsResponse } from "./mock-data";
import { toArticleFeed } from "./news-mappers";

export const SEARCH_PAGE_SIZE = 20;

/** NewsAPI's free tier refuses to page past the first 100 results. */
export const MAX_SEARCH_RESULTS = 100;

const MOCK_LATENCY_MS = 400;

export type SortBy = "relevancy" | "popularity" | "publishedAt";

export type SearchParams = {
  q: string;
  sortBy?: SortBy;
  page?: number;
  pageSize?: number;
};

export type NewsApiArticle = {
  author: string | null;
  title: string;
  source: {
    id: string | null;
    name: string;
  };
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
};

export type NewsApiResponse =
  | {
      status: "ok";
      totalResults: number;
      articles: NewsApiArticle[];
    }
  | {
      status: "error";
      error: string;
      message: string;
    };

class NewsApi {
  private readonly BASE_URL = "https://newsapi.org/v2/";
  private readonly API_KEY = "";
  private readonly DEFAULT_COUNTRY = "us";

  async search({ page = 1, pageSize = SEARCH_PAGE_SIZE }: SearchParams): Promise<ArticleFeed> {
    await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
    return toArticleFeed(getMockSearchResponse(page, pageSize));
  }

  async getTopHeadlines(): Promise<ArticleFeed> {
    return toArticleFeed(mockNewsResponse);
  }
}

export const newsApi = new NewsApi();
