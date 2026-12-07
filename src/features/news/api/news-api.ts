import type { ArticleFeed } from "../types";
import { mockNewsResponse } from "./mock-data";
import { toArticleFeed } from "./news-mappers";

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

  async search(_: SearchParams): Promise<ArticleFeed> {
    return toArticleFeed(mockNewsResponse);
  }

  async getTopHeadlines(): Promise<ArticleFeed> {
    return toArticleFeed(mockNewsResponse);
  }
}

export const newsApi = new NewsApi();
