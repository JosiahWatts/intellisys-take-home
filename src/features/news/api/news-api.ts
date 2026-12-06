import { mockNewsResponse } from "./mock-data";

export type SearchParams = {
  q: string;
  sortBy?: "relevancy" | "popularity" | "publishedAt";
  page?: number;
  pageSize?: number;
};

export type NewsApiArticle = {
  author: string;
  title: string;
  source: {
    id: string;
    name: string;
  };
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  content: string;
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

  async search(_: SearchParams): Promise<NewsApiResponse> {
    return new Promise((res) => {
      res(mockNewsResponse);
    });
  }

  async getTopHeadlines(): Promise<NewsApiResponse> {
    return new Promise((res) => {
      res(mockNewsResponse);
    });
  }
}

export const newsApi = new NewsApi();
