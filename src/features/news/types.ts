/** App-facing article shape. Raw NewsAPI types stay inside `api/`. */
export type Article = {
  /** NewsAPI has no id; the article URL is unique and stable across refetches. */
  id: string;
  title: string;
  description: string | null;
  url: string;
  imageUrl: string | null;
  author: string | null;
  sourceName: string;
  /** ISO 8601 timestamp, as returned by the API. */
  publishedAt: string;
};

export type ArticleFeed = {
  totalResults: number;
  articles: Article[];
};
