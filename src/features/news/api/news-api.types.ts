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
      code: string;
      message: string;
    };
